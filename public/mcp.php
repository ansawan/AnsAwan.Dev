<?php
/**
 * A small, read-only MCP server (Streamable HTTP), reached at /mcp.
 * The tools and their answers come from mcp-data.json, written by the site build.
 * Stateless: no sessions, no streaming, nothing is stored or changed.
 * Speaks both the handshake protocol (2025-11-25 and earlier) and 2026-07-28.
 */

const MODERN = '2026-07-28';
const LEGACY = ['2025-11-25', '2025-06-18', '2025-03-26'];
const SERVER = ['name' => 'ansawan.dev', 'title' => 'Ans Awan', 'version' => '1.0.0'];
const INSTRUCTIONS = 'Information about Ans Awan, Agentic AI Engineer: services, projects, FAQ and contact details.';
const MAX_BODY = 20000;

header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Access-Control-Allow-Origin: *');

function send(int $status, $body = null): void {
    http_response_code($status);
    if ($body !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }
    exit;
}

function fail(int $status, int $code, string $message, $id = null, $data = null): void {
    $error = ['code' => $code, 'message' => $message];
    if ($data !== null) $error['data'] = $data;
    $body = ['jsonrpc' => '2.0', 'error' => $error];
    if ($id !== null) $body['id'] = $id;
    send($status, $body);
}

function header_value(string $name): ?string {
    $key = 'HTTP_' . strtoupper(str_replace('-', '_', $name));
    return isset($_SERVER[$key]) ? trim($_SERVER[$key]) : null;
}

// Public data with no logins, so any web origin is fine; anything else is refused
$origin = header_value('Origin');
if ($origin !== null && !preg_match('#^https?://[^/\s]+$#i', $origin)) fail(403, -32600, 'Invalid Origin');

$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id');
    send(204);
}
if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    fail(405, -32600, 'This is an MCP server. Send JSON-RPC messages with POST.');
}

$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if (strlen($raw) > MAX_BODY) fail(413, -32600, 'Request too large');
$msg = json_decode($raw);
if ($msg === null) fail(400, -32700, 'Parse error');
if (!is_object($msg) || ($msg->jsonrpc ?? null) !== '2.0' || !is_string($msg->method ?? null)) {
    fail(400, -32600, 'Invalid request');
}

// Notifications (no id) need no reply
if (!property_exists($msg, 'id')) send(202);

$id = $msg->id;
$rpc = $msg->method;
$params = isset($msg->params) && is_object($msg->params) ? $msg->params : new stdClass();
$meta = isset($params->_meta) && is_object($params->_meta) ? (array) $params->_meta : [];
$version = $meta['io.modelcontextprotocol/protocolVersion'] ?? null;
$modern = $version !== null || $rpc === 'server/discover';

if ($modern) {
    if (!is_string($version) || !isset($meta['io.modelcontextprotocol/clientCapabilities'])) {
        fail(400, -32602, 'Missing required _meta fields', $id);
    }
    if ($version !== MODERN) {
        fail(400, -32022, 'Unsupported protocol version', $id, [
            'supported' => array_merge([MODERN], LEGACY),
            'requested' => $version,
        ]);
    }
    $mismatch = header_value('MCP-Protocol-Version') !== $version
        || header_value('Mcp-Method') !== $rpc
        || ($rpc === 'tools/call' && header_value('Mcp-Name') !== ($params->name ?? null));
    if ($mismatch) fail(400, -32020, 'Header mismatch', $id);
}

function reply($id, array $result, bool $modern, bool $cacheable = false): void {
    if ($modern) {
        $result = ['resultType' => 'complete'] + $result;
        if ($cacheable) $result += ['ttlMs' => 3600000, 'cacheScope' => 'public'];
        $result['_meta'] = ['io.modelcontextprotocol/serverInfo' => SERVER];
    }
    send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result ?: new stdClass()]);
}

/** The tool list and answers written by the build. */
function tools(): array {
    $data = json_decode((string) @file_get_contents(__DIR__ . '/mcp-data.json'));
    if (!isset($data->tools)) fail(500, -32603, 'Tool data is missing');
    return $data->tools;
}

$capabilities = ['tools' => new stdClass()];

if (!$modern && $rpc === 'initialize') {
    $asked = $params->protocolVersion ?? null;
    reply($id, [
        'protocolVersion' => in_array($asked, LEGACY, true) ? $asked : LEGACY[0],
        'capabilities' => $capabilities,
        'serverInfo' => SERVER,
        'instructions' => INSTRUCTIONS,
    ], false);
}

if ($modern && $rpc === 'server/discover') {
    reply($id, [
        'supportedVersions' => [MODERN],
        'capabilities' => $capabilities,
        'instructions' => INSTRUCTIONS,
    ], true, true);
}

if (!$modern && $rpc === 'ping') reply($id, [], false);

if ($rpc === 'tools/list') {
    $list = array_map(
        fn($t) => ['name' => $t->name, 'description' => $t->description, 'inputSchema' => $t->inputSchema],
        tools()
    );
    reply($id, ['tools' => $list], $modern, true);
}

if ($rpc === 'tools/call') {
    $name = $params->name ?? null;
    foreach (tools() as $tool) {
        if ($tool->name !== $name) continue;
        $isError = false;
        if (isset($tool->answers)) {
            $slug = $params->arguments->slug ?? '';
            $answers = (array) $tool->answers;
            $isError = !is_string($slug) || !isset($answers[$slug]);
            $text = $isError ? 'Unknown project. Use list_projects to see the valid slugs.' : $answers[$slug];
        } else {
            $text = $tool->text;
        }
        reply($id, ['content' => [['type' => 'text', 'text' => $text]], 'isError' => $isError], $modern);
    }
    fail(200, -32602, 'Unknown tool', $id);
}

fail($modern ? 404 : 200, -32601, 'Method not found', $id);
