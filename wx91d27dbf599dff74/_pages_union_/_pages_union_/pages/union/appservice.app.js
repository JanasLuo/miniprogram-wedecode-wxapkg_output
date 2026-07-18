var __wxAppData=__wxAppData||{};var __wxRoute=__wxRoute||"";var __wxRouteBegin=__wxRouteBegin||"";var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __wxAppCurrentFile__=__wxAppCurrentFile__||"";var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};

  try {Object.assign(__wxConfig, {resolveAlias: {"~/*":"/*"}});}catch(e) {console.error('resolveAlias is illegal', e);}
if(typeof globalThis!=="object"){var globalThis={}}var __webnode__;(function(){"use strict";var e={};(function(){e.d=function(r,n){for(var t in n){if(e.o(n,t)&&!e.o(r,t)){Object.defineProperty(r,t,{enumerable:true,get:n[t]})}}}})();(function(){e.o=function(e,r){return Object.prototype.hasOwnProperty.call(e,r)}})();(function(){e.r=function(e){if(typeof Symbol!=="undefined"&&Symbol.toStringTag){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"})}Object.defineProperty(e,"__esModule",{value:true})}})();var r={};e.r(r);e.d(r,{define:function(){return c},require:function(){return O},requireOnce:function(){return S}});var n=globalThis;var t=1;var i=2;var o={};var a={};var u=1;if(globalThis.wxModuleVersion){var s=~~globalThis.wxModuleVersion;globalThis.enableWxModule=u>s}else{globalThis.wxModuleVersion=u;globalThis.enableWxModule=true}var f=function(){return{__wxRoute:n.__wxRoute,__wxAppCurrentFile__:n.__wxAppCurrentFile__,__wxRouteBegin:n.__wxRouteBegin}};var l=function(e){n.__wxRoute=e.__wxRoute;n.__wxAppCurrentFile__=e.__wxAppCurrentFile__;n.__wxRouteBegin=e.__wxRouteBegin};function c(e,r){var n;if((n=o[e])!==null&&n!==void 0&&n.factory){var i=o[e];var a=r.toString();if(!i.factoryString){i.factoryString=i.factory.toString()}if(a!==i.factoryString){o[e]={status:t,factory:r,factoryString:a}}}else{o[e]={status:t,factory:r}}}var _=function(e){var r=e.match(/(.*)\/([^/]+)?$/);return!r||!r[1]?"./":r[1]};var v=function(e){if(!e){return undefined}if(m.subPackages){for(var r=0,n=m.subPackages.length;r<n;r++){if(e.indexOf(m.subPackages[r].root)===0){return m.subPackages[r]}}}return undefined};var d=function(e){var r=[];var n=e.split("/");for(var t=0,i=n.length;t<i;++t){var o=n[t];if(o===""||o==="."){continue}if(o===".."){if(r.length===0){r=null;break}r.pop()}else if(t+1<i&&n[t+1]===".."){t++}else{r.push(o)}}return r};var g=function(e){var r=d(e+"/index.js").join("/");if(o[r])return r;r=d(e).join("/");if(!/\.js$/.test(r))r+=".js";if(o[r])return r;return""};var p=function(e,r,n){var t=e;if(!/\.js$/.test(t))t+=".js";if(typeof t==="string"&&o[t])return t;var i=d(r);if(!i)throw new Error("can not find module : "+n);var a=e.substring(i.join("/").length);var u;var s;while(i.length){s=i.join("/")+"/miniprogram_npm"+a;u=g(s);if(u)break;i.pop()}if(!u){a=a[0]==="/"?a:"/"+a;s="miniprogram_npm"+a;u=g(s)}return u||e};var b=["wx0354ba48aadc0ab2","wxfa43a4a7041a84de"];function h(e,r){var n=e==="__APP__";if(e.slice(-1)!=="/")e+="/";if(m.platform==="devtools"){WeixinJSBridge.invoke("injectSubPackages",{subPackages:[e]},r)}else{__appServiceSDK__.loadSubpackage({name:e,success(){var t=m.subPackages.find((function(r){return r.root===e}));var i=Object.keys(t.plugins||{}).map((function(e){var r=t.plugins[e].provider;var n="__plugin__/"+r;return{plugin_id:r,prefix_path:b.includes(r)?null:n}}));__subContextEngine__.injectEntryFile(n?"":e,i);r()}})}}var w=function(e){var r;var n=(r=m)===null||r===void 0?void 0:r.subPackages;if(!n)n=[];for(var t=0;t<n.length;++t){var i=n[t].root||"";if(i&&i.slice(-1)!=="/"){i+="/"}if(e.slice(0,i.length)===i){return i}}return"__APP__"};var x=false;var y=[];var j=function(e){Object.keys(e).forEach((function(r){var n=r;if(r.endsWith("*")){n=n.slice(0,-1)}var t=e[r];if(e[r].endsWith("*")){t=t.slice(0,-1)}y.push({key:n,value:t})}))};var m=Object.assign({},__wxConfig);if(typeof __wxConfig.onReady==="function"){__wxConfig.onReady((function(){m=Object.assign({},__wxConfig);if(typeof m.resolveAlias==="object"){x=!!Object.keys(m.resolveAlias).length;x&&j(m.resolveAlias)}}))}else{if(typeof m.resolveAlias==="object"){x=!!Object.keys(m.resolveAlias).length;x&&j(m.resolveAlias)}}var k=function(e){var r={key:""};var n=false;y.forEach((function(t){if(e.startsWith(t.key)&&r.key.length<t.key.length){r=t;n=true}}));if(!n){return}var t=e.replace(r.key,r.value);if(t[0]==="/"){t=t.slice(1)}return t};var P=function(e){var r=_(e);var n=function(n,t){var i=r;if(typeof n!=="string"){throw new Error("require args must be a string")}var o;if(n==="/__wx__/private-api"){o=d(n).join("/")}else{if(x){o=k(n)}if(o!==undefined){i="";o=d(o).join("/")}else{o=d(i+"/"+n).join("/")}}if(!o)throw new Error("can not find module : ".concat(o,", require args is ").concat(n));try{var a=p(o,i,n);var u=function(e){return d(e)[0]==="functional-pages"};if(u(a)!==u(e)){Reporter.thirdErrorReport({error:new Error('should not require across "functional-pages" folder'),extend:'at require("'+n+'") in '+e})}if(m.platform==="devtools"&&m.subPackages&&t===undefined){var s=v(a);var f=v(e);if(s&&s!==f){console.warn('Requires "'.concat(n,'" from "').concat(e,'" without a callback may fail in production, since they are in different subPackages'))}}return O(a,undefined,t,n)}catch(e){throw e}};n.async=function(e){return new Promise((function(r){return n(e,r)}))};return n};function O(e,r,n){var u=arguments.length>3&&arguments[3]!==undefined?arguments[3]:"";if(typeof r==="undefined"){r=true}if(typeof e!=="string"){throw new Error("require args must be a string")}var s=o[e];if(!s){var c=e.indexOf("/")===-1?e+"/index.js":e;c="miniprogram_npm/"+c;if(!/\.js$/.test(c))c+=".js";s=o[c]}if(!e.endsWith(".js"))e+=".js";if(!s&&m.platform!=="devtools"&&typeof __subContextEngine__!=="undefined"){var _="/"+e.substr(0,e.length-3)+".appservice.js";var v=f();var d=__subContextEngine__.loadJsFiles([_],null,{waitResult:true});l(v);s=o[e];d&&d(!!s)}if(typeof n==="function"){if(s){setTimeout((function(){return n(O(e))}))}else{var g=w(e);var p=f();h(g,(function(){n(O(e));l(p)}))}return}if(!s){var b="module '".concat(e,"' is not defined, require args is '").concat(u===""?e:u,"'");throw new Error(b)}var x={exports:{}};var y=s.factory;if(!r||a[e]){delete s.exports;s.status=t;a[e]=true;y&&y(P(e),x,x.exports);return x.exports}if(s.status===t){s.exports=x.exports;s.status=i;var j;try{y&&(j=y(P(e),x,x.exports))}catch(e){s.status=t;throw e}s.exports=x.exports!==undefined?x.exports:j}return s.exports}function S(e){return O(e,false)}n.__modules__=o;__webnode__=r})();if(globalThis.enableWxModule!==false){var defineMiniProgramFile=define=__webnode__.define;var requireMiniProgramFile=require=__webnode__.require;requireOnce=__webnode__.requireOnce}	var __wxAppConsole__ = console;definePlugin("plugin://wxf463e50cd384beda", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wxf463e50cd384beda=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wxf463e50cd384beda:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_wxf463e50cd384beda || [];
function gz$gwx_wxf463e50cd384beda_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_1)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_1
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_1);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_1
}
function gz$gwx_wxf463e50cd384beda_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_2)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_2
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!=='],[[7],[3,'pageType']],[1,2]])
Z([[7],[3,'showPurchaseDetail']])
Z([[7],[3,'$compid__3']])
Z([[7],[3,'$compid__4']])
Z([[7],[3,'$compid__5']])
Z([[7],[3,'$compid__6']])
Z([[6],[[7],[3,'couponModal']],[3,'show']])
Z([[7],[3,'$compid__7']])
Z([[7],[3,'loading']])
Z([[7],[3,'$compid__8']])
Z([[7],[3,'$compid__10']])
Z([[7],[3,'$compid__11']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_2);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_2
}
function gz$gwx_wxf463e50cd384beda_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_3)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_3
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_3);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_3
}
function gz$gwx_wxf463e50cd384beda_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_4)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_4
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!=='],[[7],[3,'status']],[1,5]])
Z([3,'barClick'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'couponLeft'])
Z([[7],[3,'anonymousState__temp10']])
Z([[2,'==='],[[7],[3,'type']],[1,5]])
Z([3,'couponRight'])
Z([[7],[3,'anonymousState__temp11']])
Z([[7],[3,'isRecommendNew']])
Z([[2,'&&'],[[7],[3,'isRecommendNew']],[[2,'!'],[[7],[3,'rece_msg']]]])
Z([[2,'!=='],[[7],[3,'expireType']],[1,0]])
Z([[2,'!=='],[[7],[3,'code']],[1,0]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'code']],[1,0]],[[2,'!=='],[[7],[3,'rece_code']],[1,0]]])
Z([[2,'&&'],[[7],[3,'couponId']],[[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'code']],[1,0]],[[2,'!=='],[[7],[3,'rece_code']],[1,0]]],[[7],[3,'rece_msg']]]]])
Z([[7],[3,'anonymousState__temp9']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,0]],[[2,'==='],[[7],[3,'type']],[1,2]]],[[7],[3,'activityEndTime']]],[[7],[3,'currentTime']]],[[2,'<='],[[2,'-'],[[7],[3,'activityEndTime']],[[7],[3,'currentTime']]],[1,86400000]]])
Z([[7],[3,'$compid__16']])
Z([[2,'==='],[[7],[3,'status']],[1,4]])
Z([[7],[3,'$compid__17']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_4);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_4
}
function gz$gwx_wxf463e50cd384beda_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_5)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_5
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'==='],[[7],[3,'containerStatus']],[1,0]])
Z([3,'couponArea'])
Z([[7],[3,'$compid__12']])
Z([[2,'||'],[[2,'==='],[[7],[3,'pageType']],[1,1]],[[2,'==='],[[7],[3,'pageType']],[1,2]]])
Z([[7],[3,'$compid__13']])
Z([[7],[3,'$compid__14']])
Z([[7],[3,'$compid__15']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_5);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_5
}
function gz$gwx_wxf463e50cd384beda_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_6)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_6
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_6);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_6
}
function gz$gwx_wxf463e50cd384beda_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_7)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_7
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'modalVisible']])
Z([3,'content'])
Z([3,'top'])
Z([[2,'&&'],[[6],[[7],[3,'mainInfo']],[3,'recommendCoupon']],[[6],[[6],[[7],[3,'mainInfo']],[3,'recommendCoupon']],[3,'recommendCouponResult']]])
Z([3,'_anonIdx2'])
Z([3,'couponResultItem'])
Z([[7],[3,'loopArray2']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'couponResultItem']],[3,'$original']],[3,'status']],[1,5]])
Z([[2,'!=='],[[6],[[6],[[7],[3,'mainInfo']],[3,'giftCoupon']],[3,'status']],[1,5]])
Z([[2,'!=='],[[6],[[6],[[7],[3,'mainInfo']],[3,'commonCoupon']],[3,'status']],[1,5]])
Z([[7],[3,'showModelDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_7);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_7
}
function gz$gwx_wxf463e50cd384beda_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_8)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_8
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'purchase-content'])
Z([3,'pur-info'])
Z([[7],[3,'isMorePurchaseCount']])
Z([3,'index'])
Z([3,'purInfo'])
Z([[7],[3,'loopArray0']])
Z([[2,'>'],[[6],[[6],[[7],[3,'purInfo']],[3,'$original']],[3,'discount']],[1,0]])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'commonCoupon']],[3,'status']],[1,0]]],[[2,'==='],[[6],[[7],[3,'giftCoupon']],[3,'status']],[1,0]]],[[2,'==='],[[6],[[7],[3,'recommendCoupon']],[3,'status']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_8);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_8
}
function gz$gwx_wxf463e50cd384beda_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_9)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_9
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_9);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_9
}
function gz$gwx_wxf463e50cd384beda_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_10)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_10
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[7],[3,'skuName']],[[7],[3,'imageUrl']]])
Z([3,'anonymousFunc0'])
Z([3,'wares'])
Z([3,'waresRight'])
Z([[2,'&&'],[[7],[3,'giftCoupon']],[[6],[[7],[3,'giftCoupon']],[3,'appCouponAfterPrice']]])
Z([[7],[3,'anonymousState__temp13']])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([[2,'!=='],[[7],[3,'status']],[1,1]])
Z([3,'price-area'])
Z([[7],[3,'hasPurchasePrice']])
Z([[2,'>'],[[7],[3,'purchaseNum']],[1,1]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'skuPurchaseNum']],[1,1]],[[2,'>='],[[7],[3,'unitPrice']],[1,0]]])
Z([[2,'>'],[[7],[3,'skuPurchaseNum']],[1,1]])
Z([[7],[3,'anonymousState__temp14']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasPurchasePrice']],[[2,'!=='],[[7],[3,'status']],[1,1]]],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z([[2,'!'],[[2,'&&'],[[7],[3,'hasPurchasePrice']],[[2,'!=='],[[7],[3,'status']],[1,1]]]])
Z([[2,'||'],[[7],[3,'hasPurchasePrice']],[[7],[3,'isMorePurchaseNum']]])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_10);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_10
}
function gz$gwx_wxf463e50cd384beda_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_11)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_11
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'commonCoupon'])
Z([3,'W_jdgwxcx_cpscouponwares'])
Z([1,360])
Z([[7],[3,'$compid__0']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_11);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_11
}
function gz$gwx_wxf463e50cd384beda_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_12)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_12
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'giftCoupon'])
Z([3,'W_jdgwxcx_cpsgiftcoupon'])
Z([1,360])
Z([[7],[3,'$compid__1']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_12);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_12
}
function gz$gwx_wxf463e50cd384beda_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_13)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_13
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_13);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_13
}
function gz$gwx_wxf463e50cd384beda_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_14)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_14
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_14);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_14
}
function gz$gwx_wxf463e50cd384beda_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_15)return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_15
__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bg'])
Z([[6],[[7],[3,'skuInfo']],[3,'imageUrl']])
Z([[2,'<'],[[6],[[6],[[7],[3,'skuInfo']],[3,'purchasePriceInfo']],[3,'purchasePrice']],[[6],[[7],[3,'skuInfo']],[3,'wlPrice']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_15);return __WXML_GLOBAL__.ops_cached.$gwx_wxf463e50cd384beda_15
}
__WXML_GLOBAL__.ops_set.$gwx_wxf463e50cd384beda=z;
__WXML_GLOBAL__.ops_init.$gwx_wxf463e50cd384beda=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/commonModel/commonModel.wxml','./components/container/container.wxml','./components/countdown/countdown.wxml','./components/coupon/coupon-bar/coupon-bar.wxml','./components/coupon/coupon.wxml','./components/explain/explain.wxml','./components/modal/modal.wxml','./components/purchaseModelDetail/purchaseModelDetail.wxml','./components/style-container/style-container.wxml','./components/wares/wares.wxml','./pages/common-coupon/common-coupon.wxml','./pages/gift-coupon/gift-coupon.wxml','./pages/share/index.wxml','./pages/shop-common/shop-common.wxml','./pages/skuMidPage/skuMidPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
var hG=_v()
_(cF,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var oJ=_n('purchase-model-detail')
_rz(z,oJ,'compid',3,e,s,gg)
_(hG,oJ)
}
var lK=_n('style-container')
_rz(z,lK,'compid',4,e,s,gg)
var aL=_n('coupon')
_rz(z,aL,'compid',5,e,s,gg)
_(lK,aL)
var tM=_n('wares')
_rz(z,tM,'compid',6,e,s,gg)
_(lK,tM)
_(cF,lK)
var oH=_v()
_(cF,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
var eN=_n('common-model')
_rz(z,eN,'compid',8,e,s,gg)
_(oH,eN)
}
var cI=_v()
_(cF,cI)
if(_oz(z,9,e,s,gg)){cI.wxVkey=1
}
var bO=_n('explain')
_(cF,bO)
var oP=_n('modal')
_rz(z,oP,'compid',10,e,s,gg)
_(cF,oP)
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
_(fE,cF)
}
else{fE.wxVkey=2
var xQ=_n('view')
var oR=_n('coupon')
_rz(z,oR,'compid',11,e,s,gg)
_(xQ,oR)
var fS=_n('explain')
_(xQ,fS)
var cT=_n('modal')
_rz(z,cT,'compid',12,e,s,gg)
_(xQ,cT)
_(fE,xQ)
}
fE.wxXCkey=1
fE.wxXCkey=3
fE.wxXCkey=3
}
oD.wxXCkey=1
oD.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_3()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_4()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
var lY=_v()
_(oX,lY)
if(_oz(z,1,e,s,gg)){lY.wxVkey=1
var aZ=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',4,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,5,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,6,e,s,gg)){b3.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
_(aZ,t1)
var o4=_n('view')
_rz(z,o4,'class',7,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,8,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,9,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(o4,f7)
if(_oz(z,10,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o4,c8)
if(_oz(z,11,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(o4,h9)
if(_oz(z,12,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(o4,o0)
if(_oz(z,13,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(o4,cAB)
if(_oz(z,14,e,s,gg)){cAB.wxVkey=1
}
var oBB=_n('view')
_rz(z,oBB,'class',15,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,16,e,s,gg)){lCB.wxVkey=1
var tEB=_n('countdown')
_rz(z,tEB,'compid',17,e,s,gg)
_(lCB,tEB)
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,18,e,s,gg)){aDB.wxVkey=1
var eFB=_n('countdown')
_rz(z,eFB,'compid',19,e,s,gg)
_(aDB,eFB)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
aDB.wxXCkey=3
_(o4,oBB)
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
_(aZ,o4)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
}
oX.wxXCkey=1
oX.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_5()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
var xIB=_v()
_(oHB,xIB)
if(_oz(z,1,e,s,gg)){xIB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',2,e,s,gg)
var cLB=_n('coupon-bar')
_rz(z,cLB,'compid',3,e,s,gg)
_(oJB,cLB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,4,e,s,gg)){fKB.wxVkey=1
var hMB=_n('coupon-bar')
_rz(z,hMB,'compid',5,e,s,gg)
_(fKB,hMB)
}
var oNB=_n('coupon-bar')
_rz(z,oNB,'compid',6,e,s,gg)
_(oJB,oNB)
var cOB=_n('coupon-bar')
_rz(z,cOB,'compid',7,e,s,gg)
_(oJB,cOB)
fKB.wxXCkey=1
fKB.wxXCkey=3
_(xIB,oJB)
}
else{xIB.wxVkey=2
}
xIB.wxXCkey=1
xIB.wxXCkey=3
}
oHB.wxXCkey=1
oHB.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_6()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
}
lQB.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_7()
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
var eTB=_v()
_(tSB,eTB)
if(_oz(z,1,e,s,gg)){eTB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',2,e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',3,e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,4,e,s,gg)){oXB.wxVkey=1
var h1B=_v()
_(oXB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_v()
_(l5B,t7B)
if(_oz(z,8,o4B,c3B,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
return l5B
}
h1B.wxXCkey=2
_2z(z,7,o2B,e,s,gg,h1B,'couponResultItem','_anonIdx2','')
}
var fYB=_v()
_(xWB,fYB)
if(_oz(z,9,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(xWB,cZB)
if(_oz(z,10,e,s,gg)){cZB.wxVkey=1
}
oXB.wxXCkey=1
fYB.wxXCkey=1
cZB.wxXCkey=1
_(bUB,xWB)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,11,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
_(eTB,bUB)
}
eTB.wxXCkey=1
}
tSB.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_8()
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
var o0B=_n('view')
_rz(z,o0B,'class',1,e,s,gg)
var oBC=_n('view')
_rz(z,oBC,'class',2,e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,3,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(oBC,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_v()
_(oHC,aJC)
if(_oz(z,7,cGC,oFC,gg)){aJC.wxVkey=1
var tKC=_v()
_(aJC,tKC)
if(_oz(z,8,cGC,oFC,gg)){tKC.wxVkey=1
}
tKC.wxXCkey=1
}
aJC.wxXCkey=1
return oHC
}
cDC.wxXCkey=2
_2z(z,6,hEC,e,s,gg,cDC,'purInfo','index','')
fCC.wxXCkey=1
_(o0B,oBC)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,9,e,s,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
_(b9B,o0B)
}
b9B.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_9()
var bMC=_v()
_(r,bMC)
if(_oz(z,0,e,s,gg)){bMC.wxVkey=1
var oNC=_n('slot')
_(bMC,oNC)
}
bMC.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_10()
var oPC=_v()
_(r,oPC)
if(_oz(z,0,e,s,gg)){oPC.wxVkey=1
var fQC=_v()
_(oPC,fQC)
if(_oz(z,1,e,s,gg)){fQC.wxVkey=1
var cRC=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oTC=_n('view')
_rz(z,oTC,'class',4,e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,5,e,s,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(oTC,oVC)
if(_oz(z,6,e,s,gg)){oVC.wxVkey=1
}
var lWC=_v()
_(oTC,lWC)
if(_oz(z,7,e,s,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oTC,aXC)
if(_oz(z,8,e,s,gg)){aXC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',9,e,s,gg)
var x3C=_v()
_(b1C,x3C)
if(_oz(z,10,e,s,gg)){x3C.wxVkey=1
var o4C=_v()
_(x3C,o4C)
if(_oz(z,11,e,s,gg)){o4C.wxVkey=1
}
o4C.wxXCkey=1
}
else{x3C.wxVkey=2
var f5C=_v()
_(x3C,f5C)
if(_oz(z,12,e,s,gg)){f5C.wxVkey=1
var c6C=_v()
_(f5C,c6C)
if(_oz(z,13,e,s,gg)){c6C.wxVkey=1
}
c6C.wxXCkey=1
}
else{f5C.wxVkey=2
}
f5C.wxXCkey=1
}
x3C.wxXCkey=1
var o2C=_v()
_(b1C,o2C)
if(_oz(z,14,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
_(aXC,b1C)
}
var tYC=_v()
_(oTC,tYC)
if(_oz(z,15,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(oTC,eZC)
if(_oz(z,16,e,s,gg)){eZC.wxVkey=1
}
cUC.wxXCkey=1
oVC.wxXCkey=1
lWC.wxXCkey=1
aXC.wxXCkey=1
tYC.wxXCkey=1
eZC.wxXCkey=1
_(cRC,oTC)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,17,e,s,gg)){hSC.wxVkey=1
var h7C=_v()
_(hSC,h7C)
if(_oz(z,18,e,s,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
}
hSC.wxXCkey=1
_(fQC,cRC)
}
fQC.wxXCkey=1
}
oPC.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_11()
var c9C=_v()
_(r,c9C)
if(_oz(z,0,e,s,gg)){c9C.wxVkey=1
var o0C=_n('view')
_rz(z,o0C,'class',1,e,s,gg)
var lAD=_mz(z,'launch-app',['pageId',2,'posTop',1],[],e,s,gg)
_(o0C,lAD)
var aBD=_n('container')
_rz(z,aBD,'compid',4,e,s,gg)
_(o0C,aBD)
_(c9C,o0C)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_12()
var eDD=_v()
_(r,eDD)
if(_oz(z,0,e,s,gg)){eDD.wxVkey=1
var bED=_n('view')
_rz(z,bED,'class',1,e,s,gg)
var oFD=_mz(z,'launch-app',['pageId',2,'posTop',1],[],e,s,gg)
_(bED,oFD)
var xGD=_n('container')
_rz(z,xGD,'compid',4,e,s,gg)
_(bED,xGD)
_(eDD,bED)
}
eDD.wxXCkey=1
eDD.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_14()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
var hKD=_n('container')
_rz(z,hKD,'compid',1,e,s,gg)
_(cJD,hKD)
}
cJD.wxXCkey=1
cJD.wxXCkey=3
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx_wxf463e50cd384beda_15()
var cMD=_n('view')
_rz(z,cMD,'class',0,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,1,e,s,gg)){oND.wxVkey=1
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,2,e,s,gg)){lOD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
_(r,cMD)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/commonModel/commonModel.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/commonModel/commonModel.wxml'] = [$gwx_wxf463e50cd384beda, './components/commonModel/commonModel.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/commonModel/commonModel.wxml'] = $gwx_wxf463e50cd384beda( './components/commonModel/commonModel.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/container/container.json'] = {"component":true,"usingComponents":{"purchase-model-detail":"../purchaseModelDetail/purchaseModelDetail","style-container":"../style-container/style-container","coupon":"../coupon/coupon","wares":"../wares/wares","common-model":"../commonModel/commonModel","explain":"../explain/explain","modal":"../modal/modal"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/container/container.wxml'] = [$gwx_wxf463e50cd384beda, './components/container/container.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/container/container.wxml'] = $gwx_wxf463e50cd384beda( './components/container/container.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/countdown/countdown.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/countdown/countdown.wxml'] = [$gwx_wxf463e50cd384beda, './components/countdown/countdown.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/countdown/countdown.wxml'] = $gwx_wxf463e50cd384beda( './components/countdown/countdown.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/coupon/coupon-bar/coupon-bar.json'] = {"component":true,"usingComponents":{"countdown":"../../countdown/countdown"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/coupon/coupon-bar/coupon-bar.wxml'] = [$gwx_wxf463e50cd384beda, './components/coupon/coupon-bar/coupon-bar.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/coupon/coupon-bar/coupon-bar.wxml'] = $gwx_wxf463e50cd384beda( './components/coupon/coupon-bar/coupon-bar.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/coupon/coupon.json'] = {"component":true,"usingComponents":{"coupon-bar":"./coupon-bar/coupon-bar"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/coupon/coupon.wxml'] = [$gwx_wxf463e50cd384beda, './components/coupon/coupon.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/coupon/coupon.wxml'] = $gwx_wxf463e50cd384beda( './components/coupon/coupon.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/explain/explain.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/explain/explain.wxml'] = [$gwx_wxf463e50cd384beda, './components/explain/explain.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/explain/explain.wxml'] = $gwx_wxf463e50cd384beda( './components/explain/explain.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/modal/modal.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/modal/modal.wxml'] = [$gwx_wxf463e50cd384beda, './components/modal/modal.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/modal/modal.wxml'] = $gwx_wxf463e50cd384beda( './components/modal/modal.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/purchaseModelDetail/purchaseModelDetail.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/purchaseModelDetail/purchaseModelDetail.wxml'] = [$gwx_wxf463e50cd384beda, './components/purchaseModelDetail/purchaseModelDetail.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/purchaseModelDetail/purchaseModelDetail.wxml'] = $gwx_wxf463e50cd384beda( './components/purchaseModelDetail/purchaseModelDetail.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/style-container/style-container.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/style-container/style-container.wxml'] = [$gwx_wxf463e50cd384beda, './components/style-container/style-container.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/style-container/style-container.wxml'] = $gwx_wxf463e50cd384beda( './components/style-container/style-container.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/wares/wares.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/wares/wares.wxml'] = [$gwx_wxf463e50cd384beda, './components/wares/wares.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/components/wares/wares.wxml'] = $gwx_wxf463e50cd384beda( './components/wares/wares.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/package.json'] = {"name":"jdunion/unionPluginWx","version":"1.2.0","description":"支持外部传递 source 字段, 以及自定义分享路径","main":"index.js","miniprogram":".","repository":{"type":"git","url":"https://coding.jd.com/JDUnion/unionPlugin.git"},"keywords":["联盟小程序插件","union-plugin-wx"],"author":"yeyuguo","license":"ISC"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/package.wxml'] = [$gwx_wxf463e50cd384beda, './package.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/package.wxml'] = $gwx_wxf463e50cd384beda( './package.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/common-coupon/common-coupon.json'] = {"usingComponents":{"container":"../../components/container/container"},"navigationBarTitleText":"领券更便宜","componentGenerics":{"launch-app":true}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/common-coupon/common-coupon.wxml'] = [$gwx_wxf463e50cd384beda, './pages/common-coupon/common-coupon.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/common-coupon/common-coupon.wxml'] = $gwx_wxf463e50cd384beda( './pages/common-coupon/common-coupon.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/gift-coupon/gift-coupon.json'] = {"usingComponents":{"container":"../../components/container/container"},"navigationBarTitleText":"礼金福利","componentGenerics":{"launch-app":true}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/gift-coupon/gift-coupon.wxml'] = [$gwx_wxf463e50cd384beda, './pages/gift-coupon/gift-coupon.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/gift-coupon/gift-coupon.wxml'] = $gwx_wxf463e50cd384beda( './pages/gift-coupon/gift-coupon.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/share/index.json'] = {"usingComponents":{},"navigationBarTitleText":"活动推广"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/share/index.wxml'] = [$gwx_wxf463e50cd384beda, './pages/share/index.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/share/index.wxml'] = $gwx_wxf463e50cd384beda( './pages/share/index.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/shop-common/shop-common.json'] = {"usingComponents":{"container":"../../components/container/container"},"navigationBarTitleText":"红人轻店铺"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/shop-common/shop-common.wxml'] = [$gwx_wxf463e50cd384beda, './pages/shop-common/shop-common.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/shop-common/shop-common.wxml'] = $gwx_wxf463e50cd384beda( './pages/shop-common/shop-common.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/skuMidPage/skuMidPage.json'] = {"navigationBarTitleText":"商品推广","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#fff","enablePullDownRefresh":false};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/skuMidPage/skuMidPage.wxml'] = [$gwx_wxf463e50cd384beda, './pages/skuMidPage/skuMidPage.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/pages/skuMidPage/skuMidPage.wxml'] = $gwx_wxf463e50cd384beda( './pages/skuMidPage/skuMidPage.wxml' );
		global.__wxAppCode__['plugin-private://wxf463e50cd384beda/plugin.json'] = {"publicComponents":{},"pages":{"common-coupon":"pages/common-coupon/common-coupon","gift-coupon":"pages/gift-coupon/gift-coupon","share":"pages/share/index","skuMidPage":"pages/skuMidPage/skuMidPage"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf463e50cd384beda/plugin.wxml'] = [$gwx_wxf463e50cd384beda, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wxf463e50cd384beda/plugin.wxml'] = $gwx_wxf463e50cd384beda( './plugin.wxml' );
	
				define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(r,e){if(null==this)throw new TypeError('"this" is null or not defined');var t=Object(this),n=t.length>>>0;if(0==n)return!1;for(var i,o,a=0|e,u=Math.max(0<=a?a:n-Math.abs(a),0);u<n;){if((i=t[u])===(o=r)||"number"==typeof i&&"number"==typeof o&&isNaN(i)&&isNaN(o))return!0;u++}return!1}}); 
 			}); 
		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var toPropertyKey=require("./toPropertyKey");function _defineProperty(e,r,t){return(r=toPropertyKey(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}module.exports=_defineProperty; 
 			}); 
		define("@babel/runtime/helpers/objectSpread2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var defineProperty=require("./defineProperty");function ownKeys(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function _objectSpread2(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?ownKeys(Object(t),!0).forEach((function(r){defineProperty(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):ownKeys(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}module.exports=_objectSpread2; 
 			}); 
		define("@babel/runtime/helpers/toPrimitive.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var _typeof=require("./typeof");function _toPrimitive(r,t){if("object"!==_typeof(r)||null===r)return r;var e=r[Symbol.toPrimitive];if(void 0!==e){var i=e.call(r,t||"default");if("object"!==_typeof(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(r)}module.exports=_toPrimitive; 
 			}); 
		define("@babel/runtime/helpers/toPropertyKey.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var _typeof=require("./typeof"),toPrimitive=require("./toPrimitive");function _toPropertyKey(r){var t=toPrimitive(r,"string");return"symbol"===_typeof(t)?t:String(t)}module.exports=_toPropertyKey; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("components/priceContent/priceContent.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0}),exports.NewUserPrice=exports.DefaultPrice=void 0;var t=function(){function e(e,t){for(var a=0;a<t.length;a++){var c=t[a];c.enumerable=c.enumerable||!1,c.configurable=!0,"value"in c&&(c.writable=!0),Object.defineProperty(e,c.key,c)}}return function(t,a,c){return a&&e(t.prototype,a),c&&e(t,c),t}}(),a=require("../../npm/@tarojs/taro-weapp/index.js");function c(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function r(t,a){if(t)return!a||"object"!=e(a)&&"function"!=typeof a?t:a;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}function n(t,a){if("function"!=typeof a&&null!==a)throw new TypeError("Super expression must either be null or a function, not "+e(a));t.prototype=Object.create(a&&a.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),a&&(Object.setPrototypeOf?Object.setPrototypeOf(t,a):t.__proto__=a)}exports.DefaultPrice=function(){function e(){return c(this,e),r(this,(e.__proto__||Object.getPrototypeOf(e)).apply(this,arguments))}return n(e,a.Component),t(e,[{key:"render",value:function(){var e=void 0===(e=(n=this.props).purchasePrice)?"":e,t=n.discount,a=n.price,c=n.inOrderCount30Days,r=n.userType,n=n.couponStyle,o=0<t;return React.createElement(View,{className:(o?"":"no-coupon")+" "+(2===r?"special-adjust-coupon-info":"")},React.createElement(View,{className:"priceCoupon"},React.createElement(View,{className:"price"},React.createElement(View,{className:"text"},"到手价"),React.createElement(View,{className:"yuan"},"￥"),React.createElement(View,{className:"num"},0<=e?e.toFixed(2):"--")),t&&React.createElement(View,{className:"coupon-info"},React.createElement(Image,{className:"coupon-img",src:3===n?"https://storage.360buyimg.com/imgtools/0bf07d2605-c0f19a80-c307-11ed-b08f-234844faa103.png":"https://storage.360buyimg.com/imgtools/9e20d4dfac-ad19cf50-d2ca-11ed-b3db-7f20d4d9a150.png"}),3!==n?React.createElement(Text,{className:"coupon"},React.createElement(Text,null,"￥"),React.createElement(Text,{className:"money"},t)):React.createElement(Text,{className:"coupon coupon-left-padding"},React.createElement(Text,{className:"money"},Number(Number(10*t).toFixed(2)),"折")))),React.createElement(View,{className:"priceComment "+(2===r?"special-adjust-price":"")},o?React.createElement(View,{className:"linePrice"},"￥",a?a.toFixed(2):"--"):null,React.createElement(View,{className:"comment"},"已售",0<c?c+"+":"50+")))}}]),e}(),exports.NewUserPrice=function(){function e(){return c(this,e),r(this,(e.__proto__||Object.getPrototypeOf(e)).apply(this,arguments))}return n(e,a.Component),t(e,[{key:"render",value:function(){var e=this.props.secondPrice;return React.createElement(View,{className:"newer-price"},React.createElement(Image,{className:"newer-img",src:"https://storage.360buyimg.com/imgtools/b9f9d15aa1-19972350-836e-11ed-8b5c-65c91faa9647.png",mode:"widthFix"}),React.createElement(View,{className:"newer-price-info",style:{backgroundImage:"url(https://storage.360buyimg.com/imgtools/135607453f-73a69290-cf90-11ed-852f-75bca1afe312.png)",backgroundRepeat:"no-repeat",backgroundSize:"100% 100%"}},React.createElement(View,{className:"newer-price-text"},"到手价"),React.createElement(View,{className:"newer-price-content"},React.createElement(Text,{className:"newer-discount-icon"},"￥"),React.createElement(Text,{className:"newer-discount"},0<=e?e:"---"))))}}]),e}(); 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("@babel/runtime/helpers/Arrayincludes");var n,e=require("@babel/runtime/helpers/objectSpread2"),o=require("./utils/wxRequestApi"),t=require("./utils/getUnplUnion.js"),i=t.getUnplUnion,u=t.requestUnionLog,r=require("./utils/weixinAppReport.js"),c={config:{navigate:{toProduct:function(){},toPinGou:function(){},toCommonCoupon:function(){},toGiftCoupon:function(){},toLogin:function(){},toUnknownPage:function(){}},customMethods:{env:function(){},getAuthToken:function(){},getUnionToken:function(){}},setJdv:function(){},setUnpl:function(){},customConfig:{},unionLogConfig:{openId:"",wxUnionId:"",sourceAppid:"",jda:"",pin:""}}},a={},s={},d={name:""},g=1,p=2,l=3;function f(e){a=e,m(e),a.log||function(){n||(n=r.init());try{var e=wx.getAccountInfoSync(),o=a.unionLogConfig;n.set({siteId:o.siteId||"JA2018_5131037",account:o.pin||"",openid:o.openId||"",unionid:o.wxUnionId||"",appid:o.sourceAppId||e.miniProgram.appId||""})}catch(n){console.log(n)}}()}function m(n){s=n}var v=["pages/proxy/union/union","pages/jingfenblank/item","pages/union/proxy/proxy","pages/proxyUnion/proxyUnion","pages/login/kepler/proxyUnion/proxyUnion"];function w(n,e){var o=new RegExp("[?&]".concat(e,"=([^&#]+)")).exec(n);return o&&o[1]?o[1]:""}var x=wx.getStorageSync,y=wx.setStorageSync,I=function(e){return n||(n=r.init()),function(){var o;return(o=n)[e].apply(o,arguments)}};module.exports={setLog:I("set"),clickLog:I("pv"),handleLink:function(t){return wx.showToast({title:"加载中...",icon:"loading",duration:5e3,mask:!0}),new Promise((function(u,r){if(!v.includes(c.route))return r({code:100,message:"无法识别"});var s=(a.customConfig||{}).miniProgramUnplSource||"6";(function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(e,t){var i=n.wxUnionId,u=n.wxCode,r=n.openId,c=wx.getStorageSync("union_wx_unionId"),a=wx.getStorageSync("union_wx_openId");!c&&i&&wx.setStorageSync("union_wx_unionId",i),!a&&r&&wx.setStorageSync("union_wx_openId",r),!u||(i||c)&&(r||a)?e({unionId:i||"",openId:r||""}):(0,o.wxRequestApi)("unionWeChat",{funName:"getOpenId",param:{wxCode:u,type:2}}).then((function(n){var o,t,i=(null===(o=n.data)||void 0===o?void 0:o.data)||{},u=i.unionId,r=i.openId;u&&wx.setStorageSync("union_wx_unionId",u),r&&wx.setStorageSync("union_wx_openId",r),e((null==n||null===(t=n.data)||void 0===t?void 0:t.data)||{})})).catch((function(n){e({})}))}))})(t).then((function(o){o&&(t.wxUnionId=o.unionId,t.openId=o.openId),i(e(e({},t),{},{source:s,version:"2.0.2",siteId:"0",successCb:function(e){if(e.data.unpl&&(c.setUnpl&&"function"==typeof c.setUnpl?c.setUnpl(e.data.unpl):a.setUnpl(e.data.unpl)),e.data.jdv)if(d.name)try{n.setJdv(e.data.jdv)}catch(n){console.error(n),c.setJdv&&"function"==typeof c.setJdv?c.setJdv(e.data.jdv):a.setJdv(e.data.jdv)}else c.setJdv&&"function"==typeof c.setJdv?c.setJdv(e.data.jdv):a.setJdv(e.data.jdv);wx.hideLoading();var t=e.data;!function(n){var e=n||{};if(e.linkType===p||e.linkType===l||e.linkType===g){var o=e.url,t=w(o,"utm_campaign").split("_")[1];if(!["2017661153"].includes(t))return void!0;if(!1,e.linkType===p||e.linkType===l){var i=w(o,"q"),u=w(o,"d"),r=w(o,"sku");e.linkType=g,e.skuId=r,e.url="https://item.m.jd.com/product/".concat(r,".html?cpsfrom=wxchannels&q=").concat(i).concat(u?"&d="+u:"")}}}(t);var i=t.ret,s=t.linkType,f=t.url,m=t.skuId,v=t.shareNum,x=void 0===v?2:v,y=t.tk,I=t.proCont;if(o&&o.unionId){var k={cpsWxUnionId:o.unionId};f="".concat(f,"&wxMpInfo=").concat(encodeURIComponent(JSON.stringify(k)))}switch(wx.setStorageSync("shareNum",x),i){case 1:u({ret:i,linkType:s,url:f,skuId:m,tk:y,proCont:I,wxUnionId:o.unionId||"",openId:o.openId||""});break;case 2:r({code:2,message:"二合一无权限"});break;case 0:r({code:0,message:"链接不识别"});break;case-1:r({code:-1,message:"token无权限"});break;case-2:r({code:-2,message:"token错误/token不存在"});break;case-3:r({code:-3,message:"当前小程序ID未备案"})}},failCb:function(n){console.error("获取链接信息失败: ",n),r({code:0,message:"链接不识别"})}}))})).catch((function(n){r({code:0,message:"链接识别异常"})}))}))},unionPluginInit:function(n){c=n,f(n.config)},gotoBuyingDetails:function(n,e){var o,t,i={utm_source:w(n.url,"utm_source"),utm_medium:w(n.url,"utm_medium"),utm_campaign:w(n.url,"utm_campaign"),utm_term:w(n.url,"utm_term")};e("/pages/buyingDetails/buyingDetails?sku="+n.sku+"&fromType=wxapp&source=3_4&appkey="+wx.getStorageSync("jdwcx").wxversion+"&tuanid="+n.tuan_id+"&activeid="+n.active_id+"&unpl="+n.unpl.data+"&source=3_4&appkey="+wx.getStorageSync("jdwcx").wxversion+"&"+(o=i,Object.keys(o).reduce((function(n,e){return"".concat(n).concat(e,"=").concat(o[e],"&")}),t||"").replace(/&$/,"")))},isPinGou:function(n){return new Promise((function(e,o){return e({isPriceValid:!1,sku:n})}))},getStorageSync:x,setStorageSync:y,configUnionLog:m,initUnionPluginWithConfig:f,unionLog:function(n){return console.log("组合推广，plugin/unionLog()"),new Promise((function(o,t){var i=wx.getStorageSync("unpl");if(i)if(s&&s.unionLogConfig){if(!n.refer){n.refer="";var r=getCurrentPages();if(r.length>1){var c=r[r.length-2];null!=c&&null!=c&&c.route&&(ref="https://jingfen.jd.com/unionPluginAutoRefer/"+c.route,n.refer=ref)}}u(e(e(e({},n),s.unionLogConfig),{},{token:s.customMethods.getUnionToken(),unpl:i,successCb:function(n){o(n)},failCb:function(n){console.log("requestUnionLog, fail!, res ="),console.log(n),t(new Error("requestUnionLog, failed！"))}}))}else t(new Error("组合推广前，需要调用configUnionLog"));else t(new Error("组合推广，无unpl不做副点击上报"))}))},userCustomEnv:function(){return a.customMethods.env()},userCustomConfig:function(){return a.customConfig||{}},getAuthToken:function(){return a.customMethods.getAuthToken()},navigate:function(){return a.navigate},getUnionCouponObject:function(){return console.log("Turbo Console Log: getUnionCouponObject -> wx.getStorageSync()",wx.getStorageSync("coupon_share_object")),wx.getStorageSync("coupon_share_object")},setLogPluginName:function(e){d.name=e,r.usePlugin(e),n=r.init()},getLog:function(){return a.log||n}}; 
 			}); 
		define("npm/@tarojs/async-await/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),r="undefined"!=typeof window&&window.Math===Math?window:"object"==("undefined"==typeof global?"undefined":e(global))?global:void 0;r.Promise||(r.Promise=require("../../promise-polyfill/lib/index.js")),r.regeneratorRuntime||(r.regeneratorRuntime=require("../../regenerator-runtime/runtime.js")); 
 			}); 
		define("npm/@tarojs/taro-weapp/dist/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../taro/index.js");function n(t,e){if(null!==t||null!==e){if(null===t||null===e)return!1;if(!Object.is(t,e)){var n=t?Object.keys(t):[],o=e?Object.keys(e):[];if(n.length!==o.length)return!1;for(var r=0;r<n.length;r++){var i=n[r];if(!e.hasOwnProperty(i)||!Object.is(t[i],e[i]))return!1}}}return!0}function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function r(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function i(t,e){for(var n=0;n<e.length;n++){var o=e[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}function a(t,e,n){return e&&i(t.prototype,e),n&&i(t,n),t}function c(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function s(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),e&&function(t,e){(Object.setPrototypeOf||function(t,e){return t.__proto__=e,t})(t,e)}(t,e)}function u(t){return(u=Object.setPrototypeOf?Object.getPrototypeOf:function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function p(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function l(e,n){return!n||"object"!=t(n)&&"function"!=typeof n?p(e):n}function f(t){return function(t){if(Array.isArray(t)){for(var e=0,n=new Array(t.length);e<t.length;e++)n[e]=t[e];return n}}(t)||function(t){if(Symbol.iterator in Object(t)||"[object Arguments]"===Object.prototype.toString.call(t))return Array.from(t)}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance")}()}Object.is=Object.is||function(t,e){return t===e?0!==t||1/t==1/e:t!=t&&e!=e};var d=function(t){for(var e=arguments.length,n=new Array(1<e?e-1:0),o=1;o<e;o++)n[o-1]=arguments[o];t="function"==typeof t?t.bind.apply(t,[null].concat(n)):t,(wx.nextTick||setTimeout)(t)},h="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{};var m=Object.getOwnPropertySymbols,g=Object.prototype.hasOwnProperty,_=Object.prototype.propertyIsEnumerable;function v(t){if(null==t)throw new TypeError("Object.assign cannot be called with null or undefined");return Object(t)}(function(){try{if(!Object.assign)return!1;var t=new String("abc");if(t[5]="de","5"===Object.getOwnPropertyNames(t)[0])return!1;for(var e,n={},o=0;o<10;o++)n["_"+String.fromCharCode(o)]=o;return"0123456789"===Object.getOwnPropertyNames(n).map((function(t){return n[t]})).join("")&&(e={},"abcdefghijklmnopqrst".split("").forEach((function(t){e[t]=t})),"abcdefghijklmnopqrst"===Object.keys(Object.assign({},e)).join(""))}catch(t){return!1}})()&&Object.assign;var y="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";function b(){}var O=function(t,e){return t(e={exports:{}},e.exports),e.exports}((function(t){t.exports=function(){function t(t,e,n,o,r,i){if(i!==y)throw(i=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types")).name="Invariant Violation",i}function e(){return t}var n={array:t.isRequired=t,bool:t,func:t,number:t,object:t,string:t,symbol:t,any:t,arrayOf:e,element:t,instanceOf:e,node:t,objectOf:e,oneOf:e,oneOfType:e,shape:e,exact:e};return n.checkPropTypes=b,n.PropTypes=n}()})),$="object"==o(h)&&h&&h.Object===Object&&h,j="object"==("undefined"==typeof self?"undefined":o(self))&&self&&self.Object===Object&&self,w=$||j||Function("return this")(),C=w.Symbol,P=Object.prototype,S=P.hasOwnProperty,E=P.toString,x=C?C.toStringTag:void 0;var T=function(t){var e=S.call(t,x),n=t[x];try{t[x]=void 0}catch(t){}var o=E.call(t);return e?t[x]=n:delete t[x],o},k=Object.prototype.toString;var R=function(t){return k.call(t)},D=C?C.toStringTag:void 0;var A=function(t){return null==t?void 0===t?"[object Undefined]":"[object Null]":(D&&D in Object(t)?T:R)(t)};function U(t,e){return function(n){return t(e(n))}}var L=U(Object.getPrototypeOf,Object);var F=function(t){return null!=t&&"object"==o(t)},M=Function.prototype,q=Object.prototype,I=M.toString,W=q.hasOwnProperty,N=I.call(Object);var H=function(t){return!(!F(t)||"[object Object]"!=A(t))&&(null===(t=L(t))||"function"==typeof(t=W.call(t,"constructor")&&t.constructor)&&t instanceof t&&I.call(t)==N)};function B(t){if(!t||!H(t))return!1;for(var e in t)if(t.hasOwnProperty(e))return!1;return!0}function z(t){return void 0===t}function Q(t){return"function"==typeof t}function V(t){return Array.isArray(t)}var Y=Object.keys,X=Object.prototype.hasOwnProperty;function G(t,e){for(var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:{},r=3<arguments.length&&void 0!==arguments[3]?arguments[3]:"",i=t.length,a=0;a<i;a++)!function(i){var a,c,s,u=t[i],p=e[i];i="".concat(r,"[").concat(i,"]");u!==p&&(o(u)!==o(p)||"object"!==o(u)||(a=V(u))!==(c=V(p))?n[i]=u:a&&c?u.length<p.length?n[i]=u:G(u,p,n,"".concat(i)):u&&p&&!(Y(u).length<Y(p).length)&&(s=!0,Object.keys(p).some((function(t){if(void 0===u[t]&&void 0!==p[t])return!(s=!1)})),s)?J(u,p,n,"".concat(i,".")):n[i]=u)}(a);return n}function J(t,e){for(var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:{},r=3<arguments.length&&void 0!==arguments[3]?arguments[3]:"",i=Y(t),a=i.length,c=0;c<a;c++)!function(a){a=i[a];var c,s,u=t[a],p=e[a],l="".concat(r).concat(a);u!==p&&(X.call(e,a)&&o(u)===o(p)&&"object"===o(u)&&(a=V(u))===(c=V(p))?a&&c?u.length<p.length?n[l]=u:G(u,p,n,"".concat(l)):u&&p&&(s=!0,Object.keys(p).some((function(t){if(void 0===u[t]&&void 0!==p[t])return!(s=!1)})),s)?J(u,p,n,"".concat(l,".")):n[l]=u:n[l]=u)}(c);return n}function K(t){for(var e,n,o,r=decodeURIComponent,i=t.split("&"),a={},c=0,s=i.length;c<s;++c)(o=i[c]).length&&(o=(n=o.indexOf("="))<0?(e=r(o),""):(e=r(o.slice(0,n)),r(o.slice(n+1))),"string"==typeof a[e]&&(a[e]=[a[e]]),V(a[e])?a[e].push(o):a[e]=o);return a}var Z=(new Date).getTime().toString(),tt=1;function et(){return Z+tt++}var nt=0;var ot=new Map;var rt=0;function it(){return String(rt++)}var at={};function ct(t,e){at[t]=e}function st(t,e){var n=at[t];return e&&delete at[t],n}function ut(t){return t in at}var pt=new(function(){function t(){r(this,t),c(this,"map",{}),c(this,"observers",{})}return a(t,[{key:"set",value:function(){var t,e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},n=1<arguments.length?arguments[1]:void 0;n&&(t=this.observers,this.map[n]||Object.defineProperty(this.map,n,{configurable:!0,get:function(){return this["__".concat(n)]},set:function(e){this["__".concat(n)]=e;var o,r=t[n]&&t[n].component,i=t[n]&&t[n].ComponentClass;r&&i&&r.__isReady&&(o=r.$scope&&r.$scope.data&&r.$scope.data.extraProps||null,i=ht(i.defaultProps,e,r.props,o),r.props=i,d((function(){r._unsafeCallUpdate=!0,bt(r),r._unsafeCallUpdate=!1})))}}),this.map[n]=e)}},{key:"delete",value:function(t){delete this.map[t],delete this.map["__".concat(t)],delete this.observers[t]}}]),t}()),lt=["onPullDownRefresh","onReachBottom","onShareAppMessage","onPageScroll","onTabItemTap","onResize"];function ft(t,e){(e=e.multipleSlots)&&(t.options=function(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{},o=Object.keys(n);(o="function"==typeof Object.getOwnPropertySymbols?o.concat(Object.getOwnPropertySymbols(n).filter((function(t){return Object.getOwnPropertyDescriptor(n,t).enumerable}))):o).forEach((function(e){c(t,e,n[e])}))}return t}({},t.options,{multipleSlots:e}))}function dt(t,e,n){t.methods=t.methods||{};var o=t.methods;e.forEach((function(t){!function(t,e){e[t]||(e[t]=function(e){e&&(e.preventDefault=function(){},e.stopPropagation=function(){},e.currentTarget=e.currentTarget||e.target||{},e.target&&Object.assign(e.target,e.detail),Object.assign(e.currentTarget,e.detail));var n,o=this.$component,r=o,i=-1<t.indexOf("funPrivate"),a=[],c=[],s=!1,u=e.currentTarget.dataset||{},p={},l=e.type.toLocaleLowerCase();return Object.keys(u).forEach((function(t){var e=t.toLocaleLowerCase();/^e/.test(e)&&0<=(e=e.replace(/^e/,"")).indexOf(l)&&(e=e.replace(l,""),/^(a[a-z]|so)$/.test(e))&&(p[e]=u[t])})),e.detail&&e.detail.__arguments&&0<e.detail.__arguments.length&&(a=e.detail.__arguments),n=i?(i=null,"so"in p&&("this"!==p.so&&(i=p.so),s=!0,delete p.so),0<a.length&&(!s&&a[0]&&(r=a[0]),a.shift()),B(p)||(c=Object.keys(p).sort().map((function(t){return p[t]}))),[i].concat(f(c),f(a),[e])):("so"in p&&("this"!==p.so&&(r=p.so),s=!0,delete p.so),0<a.length&&(!s&&a[0]&&(r=a[0]),a.shift()),f(c=B(p)?c:Object.keys(p).sort().map((function(t){return p[t]}))).concat(f(a),[e])),o[t].apply(r,n)})}(t,o)}))}function ht(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:{},n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:{},o=3<arguments.length?arguments[3]:void 0,r=Object.assign({},n,e);if(!B(t))for(var i in t)void 0===r[i]&&(r[i]=t[i]);return o?Object.assign({},r,o):r}function mt(t,n,o){var r,i;o=o||[],"componentDidMount"===n&&(t.$$refs&&0<t.$$refs.length&&(r={},t.$$refs.forEach((function(n){var o;o="component"===n.type?(o=t.$scope.selectComponent("#".concat(n.id)))?o.$component||o:null:wx.createSelectorQuery().in(t.$scope).select("#".concat(n.id)),e.commitAttachRef(n,o,t,r,!0),n.target=o})),t.refs=Object.assign({},t.refs||{},r)),t.$$hasLoopRef)&&((e.Current.current=t)._disableEffect=!0,t._createData(t.state,t.props,!0),t._disableEffect=!1,e.Current.current=null),"componentWillUnmount"===n&&(i=t.$scope.data.compid)&&pt.delete(i),t[n]&&"function"==typeof t[n]&&(i=t[n]).call.apply(i,[t].concat(f(o))),"componentWillMount"===n&&(t._dirty=!1,t._disable=!1,t.state=t.getState()),"componentWillUnmount"===n&&(t._dirty=!0,t._disable=!0,t.$router={params:{},path:""},t._pendingStates=[],t._pendingCallbacks=[],e.detachAllRef(t))}function gt(t,e){this.$component.__isReady||(this.$component.__isReady=!0,e?this.$component.$router.path=function(){var t;return function(t){return"/"===t.charAt(0)?t:"/"+t}((t=(t=getCurrentPages())[t.length-1]).route||t.__route__)}():((e=this.data.compid)&&(pt.observers[e]={component:this.$component,ComponentClass:t}),t=ht(t.defaultProps,pt.map[e],this.$component.props,this.data.extraProps),this.$component.props=t),function(t){var e=t.props,n=(t.__componentWillMountTriggered||t._constructor&&t._constructor(e),yt(t,e,t.state));z(n)||(t.state=n),t._dirty=!1,t._disable=!1,t._isForceUpdate=!1,t.__componentWillMountTriggered||(t.__componentWillMountTriggered=!0,vt(t))||mt(t,"componentWillMount"),Ot(t,e,t.state),t.prevProps=t.props,t.prevState=t.state}(this.$component))}var _t="undefined"==typeof process||!process.env||!1;function vt(t){var e=t.constructor.getDerivedStateFromProps;t=t.getSnapshotBeforeUpdate;return Q(e)||Q(t)}function yt(t,e,n){var o;return Q(t=t.constructor.getDerivedStateFromProps)&&(z(t=t(e,n))?console.warn("getDerivedStateFromProps 没有返回任何内容，这个生命周期必须返回 null 或一个新对象。"):o=Object.assign({},n,t)),o}function bt(t){var e=t.props,n=t.__propTypes,o=(_t&&n&&(z(r=t.constructor.name)&&(r=V(o=t.constructor.toString().match(/^function\s*([^\s(]+)/))?o[0]:"Component"),O.checkPropTypes(n,e,"prop",r)),t.prevProps||e),r=(n=(t.props=o,t.__mounted&&!0===t._unsafeCallUpdate&&!vt(t)&&t.componentWillReceiveProps&&(t._disable=!0,t.componentWillReceiveProps(e),t._disable=!1),t.getState()),t.prevState||n),i=(z(i=yt(t,e,n))||(n=i),!1);t.__mounted&&("function"!=typeof t.shouldComponentUpdate||t._isForceUpdate||!1!==t.shouldComponentUpdate(e,n)?!vt(t)&&Q(t.componentWillUpdate)&&t.componentWillUpdate(e,n):i=!0),t.props=e,t.state=n,t._dirty=!1,t._isForceUpdate=!1,i||Ot(t,o,r),t.prevProps=t.props,t.prevState=t.state}function Ot(t,n,r){function i(){if(l&&(e.invokeEffects(t),t.$$refs&&0<t.$$refs.length&&t.$$refs.forEach((function(n){var o;"component"===n.type&&(o=(o=t.$scope.selectComponent("#".concat(n.id)))?o.$component||o:null)!==n.target&&(e.commitAttachRef(n,o,t,t.refs),n.target=o)})),t.$$hasLoopRef&&((e.Current.current=t)._disableEffect=!0,t._createData(t.state,t.props,!0),t._disableEffect=!1,e.Current.current=null),Q(t.componentDidUpdate))&&t.componentDidUpdate(n,r,c),f.length)for(var o=f.length;0<=--o;)"function"==typeof f[o]&&f[o].call(t)}var a,c,s=t.state,u=void 0===(u=t.props)?{}:u,p=s||{},l=(s=(t._createData&&(t.__isReady&&(function(t){var e,n=t.constructor.contextType;n&&(null===(e=(n=n.context).emiter)?t.context=n._defaultValue:(t._hasContext||(t._hasContext=!0,e.on((function(e){return jt(t)}))),t.context=e.value))}(t),e.Current.current=t,e.Current.index=0,e.invokeEffects(t,!0)),p=t._createData(s,u)||p,t.__isReady)&&(e.Current.current=null),p=Object.assign({},u,p),t.$usedState&&t.$usedState.length&&(a={},t.$usedState.forEach((function(t){var n=e.internal_safe_get(p,t);if(void 0!==n)if("object"===o(n)){if(B(n))return e.internal_safe_set(a,t,n);B(n=function t(e){var n;if(V(e))for(var o=[],r=e.length,i=0;i<r;i++)o.push(t(e[i]));else{if(!H(e))return e;for(var a in o={},e)Q(e[a])||(n=t(e[a]),o[a]=n)}return o}(n))||e.internal_safe_set(a,t,n)}else e.internal_safe_set(a,t,n)})),p=a),p.$taroCompReady=!0,J(p,t.$scope.data)),t.__mounted),f=(l&&(c=function(t,e,n){var o,r=t.getSnapshotBeforeUpdate;return Q(r)?r.call(t,e,n):o}(t,n,r)),[]);t._pendingCallbacks&&t._pendingCallbacks.length&&(f=t._pendingCallbacks,t._pendingCallbacks=[]),0===Object.keys(s).length?i():t.$scope.setData(s,i)}var $t=[];function jt(t){t._dirty||(t._dirty=!0,1!==$t.push(t))||d(wt)}function wt(){var t,e=$t;for($t=[];t=e.pop();)t._dirty&&bt(t)}var Ct=function(){function t(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},n=1<arguments.length?arguments[1]:void 0;r(this,t),c(this,"__computed",{}),c(this,"__props",{}),c(this,"__isReady",!1),c(this,"__mounted",!1),c(this,"nextProps",{}),c(this,"context",{}),c(this,"_dirty",!0),c(this,"_disable",!0),c(this,"_isForceUpdate",!1),c(this,"_pendingStates",[]),c(this,"_pendingCallbacks",[]),c(this,"$componentType",""),c(this,"$router",{params:{},path:""}),c(this,"_afterScheduleEffect",!1),c(this,"_disableEffect",!1),c(this,"hooks",[]),c(this,"effects",[]),c(this,"layoutEffects",[]),this.state={},this.props=e,this.$componentType=n?"PAGE":"COMPONENT",this.$prefix=it(),this.isTaroComponent=this.$componentType&&this.$router&&this._pendingStates}return a(t,[{key:"_constructor",value:function(t){this.props=t||{}}},{key:"_init",value:function(t){this.$scope=t}},{key:"setState",value:function(t,e){t&&(this._pendingStates=this._pendingStates||[]).push(t),Q(e)&&(this._pendingCallbacks=this._pendingCallbacks||[]).push(e),this._disable||jt(this)}},{key:"getState",value:function(){var t=this,e=this._pendingStates,n=this.state,o=this.props,r=Object.assign({},n);return delete r.__data,e.length&&(n=e.concat(),this._pendingStates.length=0,n.forEach((function(e){Q(e)&&(e=e.call(t,r,o)),Object.assign(r,e)}))),r}},{key:"forceUpdate",value:function(t){Q(t)&&(this._pendingCallbacks=this._pendingCallbacks||[]).push(t),this._isForceUpdate=!0,bt(this)}},{key:"$preload",value:function(t,e){var n=st("preload")||{};if("object"===o(t))for(var r in t)n[r]=t[r];else n[t]=e;ct("preload",n)}},{key:"__triggerPropsFn",value:function(t,n){var o,r=t.split("."),i="__event_"+r.shift();i in this?(o=n.shift(),(0<r.length?e.internal_safe_get(this[i],r.join(".")):this[i]).apply(o,n)):(r=t.toLocaleLowerCase(),i={__isCustomEvt:!0,__arguments:n},0<n.length&&(i.value=n.slice(1)),this.$scope.triggerEvent(r,i))}}]),t}(),Pt=function(){function t(){var e;r(this,t);for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];return c(p(p(e=l(this,(e=u(t)).call.apply(e,[this].concat(o))))),"isPureComponent",!0),e}return s(t,Ct),a(t,[{key:"shouldComponentUpdate",value:function(t,e){return!n(this.props,t)||!n(this.state,e)}}]),t}();var St={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t,e,n=this;return this.queue.length&&this.queue.length<=this.MAX_REQUEST?(t=this.queue.shift(),e=t.complete,t.complete=function(){for(var o=arguments.length,r=new Array(o),i=0;i<o;i++)r[i]=arguments[i];e&&e.apply(t,r),n.run()},wx.request(t)):void 0}};var Et=new e.Link((function(t){return function(t){var e,n=(t="string"==typeof(t=t||{})?{url:t}:t).success,o=t.fail,r=t.complete,i=new Promise((function(i,a){t.success=function(t){n&&n(t),i(t)},t.fail=function(t){o&&o(t),a(t)},t.complete=function(t){r&&r(t)},e=St.request(t)}));return i.abort=function(t){return t&&t(),e&&e.abort(),i},i}(t.requestParams)}));function xt(t){var e,n=(e=this.config).designWidth;if(n in(e=e.deviceRatio))return parseInt(t,10)/e[n]+"rpx";throw new Error("deviceRatio 配置中不存在 ".concat(n," 的设置！"))}function Tt(){var t=wx.getSystemInfoSync().platform.toLowerCase();return"android"===t||"devtools"===t}function kt(t){(function(t){var n=Object.assign({},e.onAndSyncApis,e.noPromiseApis,e.otherApis),o={navigateTo:!0,redirectTo:!0,reLaunch:!0};Object.keys(n).forEach((function(n){n in wx?e.onAndSyncApis[n]||e.noPromiseApis[n]?t[n]=function(){for(var t=arguments.length,e=new Array(t),o=0;o<t;o++)e[o]=arguments[o];var r=e.length,i=e.concat(),a=i[r-1];return a&&a.isTaroComponent&&a.$scope&&i.splice(r-1,1,a.$scope),wx[n].apply(wx,i)}:t[n]=function(t){for(var e=arguments.length,r=new Array(1<e?e-1:0),i=1;i<e;i++)r[i-1]=arguments[i];t=t||{};var a,c,s,u,p=null,l=Object.assign({},t);if("string"==typeof t)return r.length?(s=wx)[n].apply(s,[t].concat(r)):wx[n](t);"navigateTo"!==n&&"redirectTo"!==n&&"switchTab"!==n||(s=st(s=-1<(s=l.url?l.url.replace(/^\//,""):"").indexOf("?")?s.split("?")[0]:s))&&(s=new s).componentWillPreload&&(u=et(),c=K((a=-1<(c=l.url.indexOf("?")))?l.url.substring(c+1,l.url.length):""),l.url+=(a?"&":"?")+"".concat("__preload_","=").concat(u),ct(u,s.componentWillPreload(c)),ct("$preloadComponent",s)),o[n]&&(s=K((c=-1<(u=(a=l.url=l.url||"").indexOf("?")))?a.substring(u+1,a.length):""),u=et(),l.url+=(c?"&":"?")+"".concat("__key_","=").concat(u),ct(u,s));var f=new Promise((function(e,o){var i;["fail","success","complete"].forEach((function(r){l[r]=function(i){t[r]&&t[r](i),"success"===r?e("connectSocket"===n?Promise.resolve().then((function(){return Object.assign(p,i)})):i):"fail"===r&&o(i)}})),p=r.length?(i=wx)[n].apply(i,[l].concat(r)):wx[n](l)}));return"uploadFile"!==n&&"downloadFile"!==n||(f.progress=function(t){return p&&p.onProgressUpdate(t),f},f.abort=function(t){return t&&t(),p&&p.abort(),f}),f}:t[n]=function(){console.warn("微信小程序暂不支持 ".concat(n))}}))})(t),t.request=Et.request.bind(Et),t.addInterceptor=Et.addInterceptor.bind(Et),t.cleanInterceptors=Et.cleanInterceptors.bind(Et),t.getCurrentPages=getCurrentPages,t.getApp=getApp,t.requirePlugin=requirePlugin,t.initPxTransform=e.initPxTransform.bind(t),t.pxTransform=xt.bind(t),t.canIUseWebp=Tt,function(t){var e=wx.cloud||{},n={};["init","database","uploadFile","downloadFile","getTempFileURL","deleteFile","callFunction","CloudID"].forEach((function(t){n[t]=e[t]})),t.cloud=n}(t)}var Rt={Component:Ct,PureComponent:Pt,createApp:function(t){var e=new t;return Object.assign({onLaunch:function(t){e.$app=this,e.$app.$router=e.$router={params:t},e.componentWillMount&&e.componentWillMount(),e.componentDidMount&&e.componentDidMount()},onShow:function(t){Object.assign(e.$router.params,t),e.componentDidShow&&e.componentDidShow()},onHide:function(){e.componentDidHide&&e.componentDidHide()},onError:function(t){e.componentDidCatchError&&e.componentDidCatchError(t)},onPageNotFound:function(t){e.componentDidNotFound&&e.componentDidNotFound(t)}},e)},initNativeApi:kt,Events:e.Events,eventCenter:e.eventCenter,getEnv:e.getEnv,createRef:e.createRef,render:e.render,ENV_TYPE:e.ENV_TYPE,internal_safe_get:e.internal_safe_get,internal_safe_set:e.internal_safe_set,internal_inline_style:e.internal_inline_style,createComponent:function(t,n){var o={},r=ht(t.defaultProps),i=new t(r);i._constructor&&i._constructor(r);try{e.Current.current=i,e.Current.index=0,i.state=i._createData()||i.state}catch(o){n?console.warn("[Taro warn] 请给页面提供初始 `state` 以提高初次渲染性能！"):console.warn("[Taro warn] 请给组件提供一个 `defaultProps` 以提高初次渲染性能！"),console.warn(o)}var a={data:Object.assign({},{},i.props,i.state),created:function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{};n&&ut("$preloadComponent")?this.$component=st("$preloadComponent",!0):this.$component=new t({},n),this.$component._init(this),this.$component.render=this.$component._createData,this.$component.__propTypes=t.propTypes,Object.assign(this.$component.$router.params,e)},attached:function(){var e,o,r;n&&({},r=(o=ut(this.data.__key_))?Object.assign({},t.defaultParams,st(this.data.__key_,!0)):function(t){var e,n=1<arguments.length&&void 0!==arguments[1]?arguments[1]:{},o={};for(e in n)o[e]=(e in t?t:n)[e];return o}(this.data,t.defaultParams),ut("preload")&&(e=st("preload",!0),this.$component.$router.preload=e),Object.assign(this.$component.$router.params,r),ut(this.data.__preload_)?this.$component.$preloadData=st(this.data.__preload_,!0):this.$component.$preloadData=null),!o&&n||gt.apply(this,[t,n])},ready:function(){n||this.$component.__mounted||(this.$component.__mounted=!0,mt(this.$component,"componentDidMount"))},detached:function(){var t;V(t=(mt(t=this.$component,"componentWillUnmount"),t.hooks.forEach((function(t){Q(t.cleanup)&&t.cleanup()})),t.$$renderPropsEvents))&&t.forEach((function(t){return e.eventCenter.off(t)}))}};return n?(a.methods=a.methods||{},a.methods.onLoad=function(){this.$component.__isReady||(Object.assign(this.$component.$router.params,0<arguments.length&&void 0!==arguments[0]?arguments[0]:{}),gt.apply(this,[t,n]))},a.methods.onReady=function(){this.$component.__mounted=!0,mt(this.$component,"componentDidMount")},a.methods.onShow=function(){mt(this.$component,"componentDidShow")},a.methods.onHide=function(){mt(this.$component,"componentDidHide")},lt.forEach((function(t){i[t]&&"function"==typeof i[t]&&(a.methods[t]=function(){var e,n=this.$component;if(n[t]&&"function"==typeof n[t])return(e=n[t]).call.apply(e,[n].concat(Array.prototype.slice.call(arguments)))})})),__wxRoute&&ct(__wxRoute,t)):(a.pageLifetimes=a.pageLifetimes||{},a.pageLifetimes.show=function(){mt(this.$component,"componentDidShow")},a.pageLifetimes.hide=function(){mt(this.$component,"componentDidHide")},a.pageLifetimes.resize=function(){mt(this.$component,"onResize")}),function(t,e,n){if(t.properties={},n){t.properties.__key_={type:null,value:null},t.properties.__preload_={type:null,value:null};var o,r=e.defaultParams||{};for(o in r)r.hasOwnProperty(o)&&(t.properties[o]={type:null,value:null})}t.properties.compid={type:null,value:null,observer:function(){gt.apply(this,[e,n])}},t.properties.extraProps={type:null,value:null,observer:function(){var t,n=this;this.$component&&this.$component.__isReady&&(t=ht(e.defaultProps,{},this.$component.props,this.data.extraProps),this.$component.props=t,d((function(){n.$component._unsafeCallUpdate=!0,bt(n.$component),n.$component._unsafeCallUpdate=!1})))}}}(a,t,n),function(t,e){e.behaviors&&(t.behaviors=e.behaviors)}(a,t),function(t,e){for(var n in e)"function"==typeof e[n]&&(t[n]=e[n]);Object.getOwnPropertyNames(e).forEach((function(n){["arguments","caller","length","name","prototype"].indexOf(n)<0&&"function"==typeof e[n]&&(t[n]=e[n])}))}(a,t),function(t,e){e.options&&(t.options=e.options)}(a,t),ft(a,t),t.$$events&&dt(a,t.$$events),t.externalClasses&&t.externalClasses.length&&(a.externalClasses=t.externalClasses),a},internal_get_original:e.internal_get_original,getElementById:function(t,e,n){var o;return t&&(o="component"===n?(o=t.selectComponent(e))?o.$component||o:null:wx.createSelectorQuery().in(t).select(e))||null},propsManager:pt,interceptors:e.interceptors,genCompid:function(t){var n,o;if(e.Current&&e.Current.current&&e.Current.current.$scope)return o=(n=ot.get(t))||String(nt++),n||ot.set(t,o),o},useEffect:e.useEffect,useLayoutEffect:e.useLayoutEffect,useReducer:e.useReducer,useState:e.useState,useRef:e.useRef,useCallback:e.useCallback,useMemo:e.useMemo,useImperativeHandle:e.useImperativeHandle,useContext:e.useContext,createContext:e.createContext,memo:e.memo,shallowEqual:n};kt(Rt),exports.Taro=Rt,exports.default=Rt; 
 			}); 
		define("npm/@tarojs/taro-weapp/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports=require("./dist/index.js").default,module.exports.default=module.exports; 
 			}); 
		define("npm/@tarojs/taro/dist/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof");function t(n){return(t="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(n)}function n(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function r(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function o(e,t,n){return t&&r(e.prototype,t),n&&r(e,n),e}function a(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}Object.defineProperty(exports,"__esModule",{value:!0}),"function"!=typeof Object.assign&&(Object.assign=function(e){if(null==e)throw new TypeError("Cannot convert undefined or null to object");for(var t=Object(e),n=1;n<arguments.length;n++){var r=arguments[n];if(null!=r)for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t}),"function"!=typeof Object.defineProperties&&(Object.defineProperties=function(e,n){if("object"!==t(e)||null===e)throw new TypeError("bad obj");n=Object(n);for(var r=Object.keys(n),o=[],a=0;a<r.length;a++)o.push([r[a],function(e){function n(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function r(e){return"function"==typeof e}if("object"!==t(e)||null===e)throw new TypeError("bad desc");var o={};if(n(e,"enumerable")&&(o.enumerable=!!e.enumerable),n(e,"configurable")&&(o.configurable=!!e.configurable),n(e,"value")&&(o.value=e.value),n(e,"writable")&&(o.writable=!!e.writable),n(e,"get")){var a=e.get;if(!r(a)&&void 0!==a)throw new TypeError("bad get");o.get=a}if(n(e,"set")){if(!r(a=e.set)&&void 0!==a)throw new TypeError("bad set");o.set=a}if(("get"in o||"set"in o)&&("value"in o||"writable"in o))throw new TypeError("identity-confused descriptor");return o}(n[r[a]])]);for(a=0;a<o.length;a++)Object.defineProperty(e,o[a][0],o[a][1]);return e});var i=function e(t){n(this,e),this.state={},this.props=t||{}},c=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,u=/^\w*$/,s=/^\./,f=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,l=/\\(\\)?/g,p=/^\[object .+?Constructor\]$/,h="object"===("undefined"==typeof global?"undefined":t(global))&&global&&global.Object===Object&&global,d="object"===("undefined"==typeof self?"undefined":t(self))&&self&&self.Object===Object&&self,g=h||d||Function("return this")(),v=/^(?:0|[1-9]\d*)$/;var y,b=Array.prototype,m=Function.prototype,_=Object.prototype,S=g["__core-js_shared__"],x=(y=/[^.]+$/.exec(S&&S.keys&&S.keys.IE_PROTO||""))?"Symbol(src)_1."+y:"",w=m.toString,C=_.hasOwnProperty,k=_.toString,A=RegExp("^"+w.call(C).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),E=g.Symbol,P=b.splice,B=V(g,"Map"),T=V(Object,"create"),I=E?E.prototype:void 0,j=I?I.toString:void 0;function O(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function L(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function R(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function D(e,t){for(var n=e.length;n--;)if(U(e[n][0],t))return n;return-1}function M(e,n){for(var r=0,o=(n=function(e,n){var r;return!G(e)&&(!("number"!=(r=t(e))&&"symbol"!=r&&"boolean"!=r&&null!=e&&!Y(e))||u.test(e)||!c.test(e)||null!=n&&e in Object(n))}(n,e)?[n]:W(n)).length;null!=e&&r<o;)e=e[q(n[r++])];return r&&r==o?e:void 0}function N(e){return!(!Q(e)||function(e){return!!x&&x in e}(e))&&(function(e){return"[object Function]"==(e=Q(e)?k.call(e):"")||"[object GeneratorFunction]"==e}(e)||function(e){var t=!1;if(null!=e&&"function"!=typeof e.toString)try{t=!!(e+"")}catch(e){}return t}(e)?A:p).test(function(e){if(null!=e){try{return w.call(e)}catch(e){}try{return e+""}catch(e){}}return""}(e))}function W(e){return G(e)?e:$(e)}function F(e,n){return e=e.__data__,function(e){var n=t(e);return"string"==n||"number"==n||"symbol"==n||"boolean"==n?"__proto__"!==e:null===e}(n)?e["string"==typeof n?"string":"hash"]:e.map}function V(e,t){return N(e=function(e,t){return null==e?void 0:e[t]}(e,t))?e:void 0}O.prototype.clear=function(){this.__data__=T?T(null):{}},O.prototype.delete=function(e){return this.has(e)&&delete this.__data__[e]},O.prototype.get=function(e){var t,n=this.__data__;return T?"__lodash_hash_undefined__"===(t=n[e])?void 0:t:C.call(n,e)?n[e]:void 0},O.prototype.has=function(e){var t=this.__data__;return T?void 0!==t[e]:C.call(t,e)},O.prototype.set=function(e,t){return this.__data__[e]=T&&void 0===t?"__lodash_hash_undefined__":t,this},L.prototype.clear=function(){this.__data__=[]},L.prototype.delete=function(e){var t=this.__data__;return!((e=D(t,e))<0||(e==t.length-1?t.pop():P.call(t,e,1),0))},L.prototype.get=function(e){var t=this.__data__;return(e=D(t,e))<0?void 0:t[e][1]},L.prototype.has=function(e){return-1<D(this.__data__,e)},L.prototype.set=function(e,t){var n=this.__data__,r=D(n,e);return r<0?n.push([e,t]):n[r][1]=t,this},R.prototype.clear=function(){this.__data__={hash:new O,map:new(B||L),string:new O}},R.prototype.delete=function(e){return F(this,e).delete(e)},R.prototype.get=function(e){return F(this,e).get(e)},R.prototype.has=function(e){return F(this,e).has(e)},R.prototype.set=function(e,t){return F(this,e).set(e,t),this};var $=H((function(e){e=function(e){return null==e?"":function(e){var t;return"string"==typeof e?e:Y(e)?j?j.call(e):"":"0"==(t=e+"")&&1/e==-1/0?"-0":t}(e)}(e);var t=[];return s.test(e)&&t.push(""),e.replace(f,(function(e,n,r,o){t.push(r?o.replace(l,"$1"):n||e)})),t}));function q(e){var t;return"string"==typeof e||Y(e)?e:"0"==(t=e+"")&&1/e==-1/0?"-0":t}function H(e,t){if("function"!=typeof e||t&&"function"!=typeof t)throw new TypeError("Expected a function");function n(){var r=arguments,o=t?t.apply(this,r):r[0],a=n.cache;return a.has(o)?a.get(o):(r=e.apply(this,r),n.cache=a.set(o,r),r)}return n.cache=new(H.Cache||R),n}function U(e,t){return e===t||e!=e&&t!=t}H.Cache=R;var G=Array.isArray;function Q(e){var n=t(e);return!!e&&("object"==n||"function"==n)}function Y(e){return"symbol"===t(e)||function(e){return!!e&&"object"===t(e)}(e)&&"[object Symbol]"==k.call(e)}function z(e,n){var r=t(e);return!!(n=null==n?9007199254740991:n)&&("number"==r||"symbol"!=r&&v.test(e))&&-1<e&&e%1==0&&e<n}function K(e,t,n){var r=e[t];C.call(e,t)&&U(r,n)&&(void 0!==n||t in e)||function(e,t,n){"__proto__"==t?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[t]=n}(e,t,n)}function Z(e,t,n){return void 0===(e=null==e?void 0:M(e,t))?n:e}function J(e,t,n){return null==e?e:function(e,t,n,r){if(Q(e))for(var o=(t=W(t)).length,a=o-1,i=-1,c=e;null!=c&&++i<o;){var u,s=q(t[i]),f=n;K(c,s,f=i!=a&&(u=c[s],void 0===(f=r?r(u,s,c):void 0))?Q(u)?u:z(t[i+1])?[]:{}:f),c=c[s]}return e}(e,t,n)}C=Object.prototype.hasOwnProperty;var X=/([A-Z])/g;function ee(e){return"-"+e.toLowerCase()}function te(e){if(null==e)return"";if("string"==typeof e)return e;if(null==e)return"";if(function(e){return null!=e&&"object"===t(e)&&!1===Array.isArray(e)}(e))return Object.keys(e).map((function(t){return function(e){return e.replace(X,ee)}(t).concat(":").concat(e[t])})).join(";");throw new TypeError("style 只能是一个对象或字符串。")}var ne={WEAPP:"WEAPP",WEB:"WEB",RN:"RN",SWAN:"SWAN",ALIPAY:"ALIPAY",TT:"TT",QQ:"QQ"};function re(){return"undefined"!=typeof qq&&qq.getSystemInfo?ne.QQ:"undefined"!=typeof tt&&tt.getSystemInfo?ne.TT:"undefined"!=typeof wx&&wx.getSystemInfo?ne.WEAPP:"undefined"!=typeof swan&&swan.getSystemInfo?ne.SWAN:"undefined"!=typeof my&&my.getSystemInfo?ne.ALIPAY:"undefined"!=typeof global&&global.__fbGenNativeModule?ne.RN:"undefined"!=typeof window?ne.WEB:"Unknown environment"}var oe=null;function ae(e){return null===oe&&(oe=re()),function(e){return e===Object(e)&&"function"!=typeof e}(e)&&e[oe===ne.SWAN?"privateOriginal":"$original"]||e}var ie=function(){function e(t){n(this,e),void 0!==t&&t.callbacks?this.callbacks=t.callbacks:this.callbacks={}}return o(e,[{key:"on",value:function(t,n,r){var o,a,i,c,u;if(n)for(t=t.split(e.eventSplitter),o=this.callbacks;a=t.shift();)(i=(u=o[a])?u.tail:{}).next=c={},i.context=r,i.callback=n,o[a]={tail:c,next:u?u.next:i};return this}},{key:"once",value:function(e,t,n){var r=this;return this.on(e,(function o(){for(var a=arguments.length,i=new Array(a),c=0;c<a;c++)i[c]=arguments[c];t.apply(r,i),r.off(e,o,n)}),n),this}},{key:"off",value:function(t,n,r){var o,a,i,c,u,s;if(a=this.callbacks)if(t||n||r){for(t=t?t.split(e.eventSplitter):Object.keys(a);o=t.shift();)if(i=a[o],delete a[o],i&&(n||r))for(c=i.tail;(i=i.next)!==c;)u=i.callback,s=i.context,(n&&u!==n||r&&s!==r)&&this.on(o,u,s)}else delete this.callbacks;return this}},{key:"trigger",value:function(t){var n,r,o,a,i;if(o=this.callbacks)for(t=t.split(e.eventSplitter),i=[].slice.call(arguments,1);n=t.shift();)if(r=o[n])for(a=r.tail;(r=r.next)!==a;)r.callback.apply(r.context||this,i);return this}}]),e}();function ce(){}function ue(){return{current:null}}function se(e,n,r,o){4<arguments.length&&void 0!==arguments[4]&&arguments[4]&&!n||("refName"in e&&e.refName?o[e.refName]=n:"fn"in e&&"function"==typeof e.fn?e.fn.call(r,n):e.fn&&"object"===t(e.fn)&&"current"in e.fn&&(e.fn.current=n))}function fe(e){e.$$refs&&0<e.$$refs.length&&(e.$$refs.forEach((function(n){"function"==typeof n.fn?n.fn.call(e,null):n.fn&&"object"===t(n.fn)&&"current"in n.fn&&(n.fn.current=null),"target"in n&&delete n.target})),e.refs={})}ie.eventSplitter=/\s+/;var le=function(){function e(t){var r=1<arguments.length&&void 0!==arguments[1]?arguments[1]:[],o=2<arguments.length&&void 0!==arguments[2]?arguments[2]:0;n(this,e),this.index=o,this.requestParams=t,this.interceptors=r}return o(e,[{key:"proceed",value:function(e){if(this.requestParams=e,this.index>=this.interceptors.length)throw new Error("chain 参数错误, 请勿直接修改 request.chain");return this._getNextInterceptor()(this._getNextChain()).catch((function(e){return Promise.reject(e)}))}},{key:"_getNextInterceptor",value:function(){return this.interceptors[this.index]}},{key:"_getNextChain",value:function(){return new e(this.requestParams,this.interceptors,this.index+1)}}]),e}(),pe=function(){function e(t){n(this,e),this.taroInterceptor=t,this.chain=new le}return o(e,[{key:"request",value:function(e){return this.chain.interceptors.push(this.taroInterceptor),this.chain.proceed(function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{},r=Object.keys(n);(r="function"==typeof Object.getOwnPropertySymbols?r.concat(Object.getOwnPropertySymbols(n).filter((function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))):r).forEach((function(t){a(e,t,n[t])}))}return e}({},e))}},{key:"addInterceptor",value:function(e){this.chain.interceptors.push(e)}},{key:"cleanInterceptors",value:function(){this.chain=new le}}]),e}();var he=Object.freeze({timeoutInterceptor:function(e){var t=e.requestParams;return new Promise((function(n,r){var o=setTimeout((function(){o=null,r(new Error("网络链接超时,请稍后再试！"))}),t&&t.timeout||6e4);e.proceed(t).then((function(e){o&&(clearTimeout(o),n(e))})).catch((function(e){o&&clearTimeout(o),r(e)}))}))},logInterceptor:function(e){var t=e.requestParams,n=t.method,r=t.data,o=t.url;return console.log("http ".concat(n||"GET"," --\x3e ").concat(o," data: "),r),e.proceed(t).then((function(e){return console.log("http <-- ".concat(o," result:"),e),e}))}}),de={onSocketOpen:!0,onSocketError:!0,onSocketMessage:!0,onSocketClose:!0,onBackgroundAudioPlay:!0,onBackgroundAudioPause:!0,onBackgroundAudioStop:!0,onNetworkStatusChange:!0,onAccelerometerChange:!0,onCompassChange:!0,onBluetoothAdapterStateChange:!0,onBluetoothDeviceFound:!0,onBLEConnectionStateChange:!0,onBLECharacteristicValueChange:!0,onBeaconUpdate:!0,onBeaconServiceChange:!0,onUserCaptureScreen:!0,onHCEMessage:!0,onGetWifiList:!0,onWifiConnected:!0,setStorageSync:!0,getStorageSync:!0,getStorageInfoSync:!0,removeStorageSync:!0,clearStorageSync:!0,getSystemInfoSync:!0,getExtConfigSync:!0,getLogManager:!0,onMemoryWarning:!0,reportMonitor:!0,reportAnalytics:!0,navigateToSmartGameProgram:!0,getFileSystemManager:!0,getLaunchOptionsSync:!0,onPageNotFound:!0,onError:!0,onAppShow:!0,onAppHide:!0,offPageNotFound:!0,offError:!0,offAppShow:!0,offAppHide:!0},ge={stopRecord:!0,getRecorderManager:!0,pauseVoice:!0,stopVoice:!0,pauseBackgroundAudio:!0,stopBackgroundAudio:!0,getBackgroundAudioManager:!0,createAudioContext:!0,createInnerAudioContext:!0,createVideoContext:!0,createCameraContext:!0,createLivePlayerContext:!0,createLivePusherContext:!0,createMapContext:!0,canIUse:!0,startAccelerometer:!0,stopAccelerometer:!0,startCompass:!0,stopCompass:!0,hideToast:!0,hideLoading:!0,showNavigationBarLoading:!0,hideNavigationBarLoading:!0,createAnimation:!0,createSelectorQuery:!0,createOffscreenCanvas:!0,createCanvasContext:!0,drawCanvas:!0,hideKeyboard:!0,stopPullDownRefresh:!0,createIntersectionObserver:!0,getMenuButtonBoundingClientRect:!0,onWindowResize:!0,offWindowResize:!0,arrayBufferToBase64:!0,base64ToArrayBuffer:!0,getAccountInfoSync:!0,getUpdateManager:!0,createWorker:!0,createRewardedVideoAd:!0,createInterstitialAd:!0},ve={uploadFile:!0,downloadFile:!0,connectSocket:!0,sendSocketMessage:!0,closeSocket:!0,chooseImage:!0,chooseMessageFile:!0,previewImage:!0,getImageInfo:!0,compressImage:!0,saveImageToPhotosAlbum:!0,startRecord:!0,playVoice:!0,setInnerAudioOption:!0,getAvailableAudioSources:!0,getBackgroundAudioPlayerState:!0,playBackgroundAudio:!0,seekBackgroundAudio:!0,chooseVideo:!0,saveVideoToPhotosAlbum:!0,loadFontFace:!0,saveFile:!0,getFileInfo:!0,getSavedFileList:!0,getSavedFileInfo:!0,removeSavedFile:!0,openDocument:!0,setStorage:!0,getStorage:!0,getStorageInfo:!0,removeStorage:!0,clearStorage:!0,navigateBack:!0,navigateTo:!0,redirectTo:!0,switchTab:!0,reLaunch:!0,getLocation:!0,chooseLocation:!0,openLocation:!0,getSystemInfo:!0,getNetworkType:!0,makePhoneCall:!0,scanCode:!0,setClipboardData:!0,getClipboardData:!0,openBluetoothAdapter:!0,closeBluetoothAdapter:!0,getBluetoothAdapterState:!0,startBluetoothDevicesDiscovery:!0,stopBluetoothDevicesDiscovery:!0,getBluetoothDevices:!0,getConnectedBluetoothDevices:!0,createBLEConnection:!0,closeBLEConnection:!0,getBLEDeviceServices:!0,getBLEDeviceCharacteristics:!0,readBLECharacteristicValue:!0,writeBLECharacteristicValue:!0,notifyBLECharacteristicValueChange:!0,startBeaconDiscovery:!0,stopBeaconDiscovery:!0,getBeacons:!0,setScreenBrightness:!0,getScreenBrightness:!0,setKeepScreenOn:!0,vibrateLong:!0,vibrateShort:!0,addPhoneContact:!0,getHCEState:!0,startHCE:!0,stopHCE:!0,sendHCEMessage:!0,startWifi:!0,stopWifi:!0,connectWifi:!0,getWifiList:!0,setWifiList:!0,getConnectedWifi:!0,pageScrollTo:!0,showToast:!0,showLoading:!0,showModal:!0,showActionSheet:!0,setNavigationBarTitle:!0,setNavigationBarColor:!0,setTabBarBadge:!0,removeTabBarBadge:!0,showTabBarRedDot:!0,hideTabBarRedDot:!0,setTabBarStyle:!0,setTabBarItem:!0,showTabBar:!0,hideTabBar:!0,setTopBarText:!0,startPullDownRefresh:!0,canvasToTempFilePath:!0,canvasGetImageData:!0,canvasPutImageData:!0,setBackgroundColor:!0,setBackgroundTextStyle:!0,getExtConfig:!0,login:!0,checkSession:!0,authorize:!0,getUserInfo:!0,checkIsSupportFacialRecognition:!0,startFacialRecognitionVerify:!0,startFacialRecognitionVerifyAndUploadVideo:!0,faceVerifyForPay:!0,requestPayment:!0,showShareMenu:!0,hideShareMenu:!0,updateShareMenu:!0,getShareInfo:!0,chooseAddress:!0,addCard:!0,openCard:!0,openSetting:!0,getSetting:!0,getWeRunData:!0,navigateToMiniProgram:!0,navigateBackMiniProgram:!0,chooseInvoice:!0,chooseInvoiceTitle:!0,checkIsSupportSoterAuthentication:!0,startSoterAuthentication:!0,checkIsSoterEnrolledInDevice:!0,setEnableDebug:!0,ocrIdCard:!0,ocrBankCard:!0,ocrDrivingLicense:!0,ocrVehicleLicense:!0,textReview:!0,textToAudio:!0,imageAudit:!0,advancedGeneralIdentify:!0,objectDetectIdentify:!0,carClassify:!0,dishClassify:!0,logoClassify:!0,animalClassify:!0,plantClassify:!0,setPageInfo:!0,getSwanId:!0,requestPolymerPayment:!0,navigateToSmartProgram:!0,navigateBackSmartProgram:!0,preloadSubPackage:!0};function ye(e){var t=void 0===(t=e.designWidth)?700:t;e=void 0===(e=e.deviceRatio)?{640:1.17,750:1,828:.905}:e;this.config=this.config||{},this.config.designWidth=t,this.config.deviceRatio=e}function be(e,t){return e===t?0!==e||1/e==1/t:e!=e&&t!=t}function me(e){return"function"==typeof e}var _e="function"==typeof Promise?Promise.prototype.then.bind(Promise.resolve()):setTimeout;function Se(e){return void 0===e}function xe(e){return Se(e)||null===e}var we={current:null,index:0};function Ce(e){if(null===we.current)throw new Error("invalid hooks call: hooks can only be called in a stateless component.");var t=we.current.hooks;return e>=t.length&&t.push({}),t[e]}function ke(e){me(e)&&(e=e());var t=Ce(we.index++);return t.state||(t.component=we.current,t.state=[e,function(e){t.state[0]=me(e)?e(t.state[0]):e,t.component._disable=!1,t.component.setState({})}]),t.state}function Ae(e,t,n){me(t)&&(t=t());var r=Ce(we.index++);return r.state||(r.component=we.current,r.state=[Se(n)?t:n(t),function(t){r.state[0]=e(r.state[0],t),r.component._disable=!1,r.component.setState({})}]),r.state}function Ee(e,t){return!(!xe(e)&&!xe(t))||t.some((function(t,n){return!be(t,e[n])}))}function Pe(e,t){(t?e.effects:e.layoutEffects).forEach((function(e){me(e.cleanup)&&e.cleanup();var t=e.effect();me(t)&&(e.cleanup=t)})),t?e.effects=[]:e.layoutEffects=[]}var Be=[];function Te(e,t,n){var r=Ce(we.index++);!we.current._disableEffect&&we.current.__isReady&&Ee(r.deps,t)&&(r.effect=e,r.deps=t,n?(we.current.effects=we.current.effects.concat(r),function(e){e._afterScheduleEffect||(e._afterScheduleEffect=!0,Be.push(e),1===Be.length&&_e((function(){setTimeout((function(){Be.forEach((function(e){e._afterScheduleEffect=!1,Pe(e,!0)})),Be=[]}),0)})))}(we.current)):we.current.layoutEffects=we.current.layoutEffects.concat(r))}function Ie(e,t){Te(e,t,!0)}function je(e,t){Te(e,t)}function Oe(e){var t=Ce(we.index++);return t.ref||(t.ref={current:e}),t.ref}function Le(e,t){var n=Ce(we.index++);return Ee(n.deps,t)&&(n.deps=t,n.callback=e,n.value=e()),n.value}function Re(e,t){return Le((function(){return e}),t)}function De(e,t,n){je((function(){return me(e)?(e(t()),function(){return e(null)}):Se(e)?void 0:(e.current=t(),function(){delete e.current})}),function(e){return Array.isArray(e)}(n)?n.concat([e]):void 0)}function Me(e){var t,n=(e=e.context).emiter;return null===n?e._defaultValue:(Se((t=Ce(we.index++)).context)&&(t.context=!0,t.component=we.current,n.on((function(e){t.component&&(t.component._disable=!1,t.component.setState({}))}))),n.value)}var Ne=function(){function e(t){n(this,e),this.value=t,this.handlers=[]}return o(e,[{key:"on",value:function(e){this.handlers.push(e)}},{key:"off",value:function(e){this.handlers=this.handlers.filter((function(t){return t!==e}))}},{key:"set",value:function(e){var t=this;be(e,this.value)||(this.value=e,this.handlers.forEach((function(e){return e(t.value)})))}}]),e}(),We=0;function Fe(e){var t={emiter:null,_id:"__context_"+We+++"__",_defaultValue:e};return{Provider:function(n){var r=t.emiter;r?r.set(n):t.emiter=new Ne(e)},context:t}}function Ve(e,t){return e.prototype.shouldComponentUpdate=function(e,n){return!be(this.state,n)||(me(t)?!t(this.props,e):!be(this.props,e))},e}var $e=new ie,qe={Component:i,Events:ie,eventCenter:$e,getEnv:re,ENV_TYPE:ne,render:ce,internal_safe_get:Z,internal_safe_set:J,internal_inline_style:te,internal_get_original:ae,noPromiseApis:ge,onAndSyncApis:de,otherApis:ve,initPxTransform:ye,createRef:ue,commitAttachRef:se,detachAllRef:fe,Link:pe,interceptors:he,Current:we,useEffect:Ie,useLayoutEffect:je,useReducer:Ae,useState:ke,useRef:Oe,useCallback:Re,useMemo:Le,useImperativeHandle:De,invokeEffects:Pe,useContext:Me,createContext:Fe,memo:Ve};exports.Component=i,exports.Events=ie,exports.eventCenter=$e,exports.getEnv=re,exports.ENV_TYPE=ne,exports.render=ce,exports.internal_safe_get=Z,exports.internal_safe_set=J,exports.internal_inline_style=te,exports.internal_get_original=ae,exports.noPromiseApis=ge,exports.onAndSyncApis=de,exports.otherApis=ve,exports.initPxTransform=ye,exports.createRef=ue,exports.commitAttachRef=se,exports.detachAllRef=fe,exports.Link=pe,exports.interceptors=he,exports.Current=we,exports.useEffect=Ie,exports.useLayoutEffect=je,exports.useReducer=Ae,exports.useState=ke,exports.useRef=Oe,exports.useCallback=Re,exports.useMemo=Le,exports.useImperativeHandle=De,exports.invokeEffects=Pe,exports.useContext=Me,exports.createContext=Fe,exports.memo=Ve,exports.default=qe; 
 			}); 
		define("npm/@tarojs/taro/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports=require("./dist/index.js").default,module.exports.default=module.exports; 
 			}); 
		define("npm/babel-runtime/regenerator/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports=require("../../regenerator-runtime/runtime-module.js"); 
 			}); 
		define("npm/promise-polyfill/lib/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=setTimeout;function n(){}function o(e){if(!(this instanceof o))throw new TypeError("Promises must be constructed via new");if("function"!=typeof e)throw new TypeError("not a function");this._state=0,this._handled=!1,this._value=void 0,this._deferreds=[],s(e,this)}function r(e,t){for(;3===e._state;)e=e._value;0===e._state?e._deferreds.push(t):(e._handled=!0,o._immediateFn((function(){var n,o=1===e._state?t.onFulfilled:t.onRejected;if(null===o)(1===e._state?i:u)(t.promise,e._value);else{try{n=o(e._value)}catch(n){return void u(t.promise,n)}i(t.promise,n)}})))}function i(t,n){try{if(n===t)throw new TypeError("A promise cannot be resolved with itself.");if(n&&("object"==e(n)||"function"==typeof n)){var r=n.then;if(n instanceof o)return t._state=3,t._value=n,void c(t);if("function"==typeof r)return void s(function(e,t){return function(){e.apply(t,arguments)}}(r,n),t)}t._state=1,t._value=n,c(t)}catch(n){u(t,n)}}function u(e,t){e._state=2,e._value=t,c(e)}function c(e){2===e._state&&0===e._deferreds.length&&o._immediateFn((function(){e._handled||o._unhandledRejectionFn(e._value)}));for(var t=0,n=e._deferreds.length;t<n;t++)r(e,e._deferreds[t]);e._deferreds=null}function f(e,t,n){this.onFulfilled="function"==typeof e?e:null,this.onRejected="function"==typeof t?t:null,this.promise=n}function s(e,t){var n=!1;try{e((function(e){n||(n=!0,i(t,e))}),(function(e){n||(n=!0,u(t,e))}))}catch(e){n||(n=!0,u(t,e))}}o.prototype.catch=function(e){return this.then(null,e)},o.prototype.then=function(e,t){var o=new this.constructor(n);return r(this,new f(e,t,o)),o},o.prototype.finally=function(e){var t=this.constructor;return this.then((function(n){return t.resolve(e()).then((function(){return n}))}),(function(n){return t.resolve(e()).then((function(){return t.reject(n)}))}))},o.all=function(t){return new o((function(n,o){if(!t||void 0===t.length)throw new TypeError("Promise.all accepts an array");var r=Array.prototype.slice.call(t);if(0===r.length)return n([]);for(var i=r.length,u=0;u<r.length;u++)!function t(u,c){try{if(c&&("object"==e(c)||"function"==typeof c)){var f=c.then;if("function"==typeof f)return void f.call(c,(function(e){t(u,e)}),o)}r[u]=c,0==--i&&n(r)}catch(c){o(c)}}(u,r[u])}))},o.resolve=function(t){return t&&"object"==e(t)&&t.constructor===o?t:new o((function(e){e(t)}))},o.reject=function(e){return new o((function(t,n){n(e)}))},o.race=function(e){return new o((function(t,n){for(var o=0,r=e.length;o<r;o++)e[o].then(t,n)}))},o._immediateFn="function"==typeof setImmediate?function(e){setImmediate(e)}:function(e){t(e,0)},o._unhandledRejectionFn=function(e){"undefined"!=typeof console&&console&&console.warn("Possible Unhandled Promise Rejection:",e)},module.exports=o; 
 			}); 
		define("npm/regenerator-runtime/runtime-module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=function(){return this}()||Function("return this")(),r=e.regeneratorRuntime&&0<=Object.getOwnPropertyNames(e).indexOf("regeneratorRuntime"),t=r&&e.regeneratorRuntime;if(e.regeneratorRuntime=void 0,module.exports=require("./runtime.js"),r)e.regeneratorRuntime=t;else try{delete e.regeneratorRuntime}catch(r){e.regeneratorRuntime=void 0} 
 			}); 
		define("npm/regenerator-runtime/runtime.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/typeof");!function(e){var r,n,o,i,a,c,u,h=Object.prototype,s=h.hasOwnProperty,l=(y="function"==typeof Symbol?Symbol:{}).iterator||"@@iterator",f=y.asyncIterator||"@@asyncIterator",p=y.toStringTag||"@@toStringTag",y="object"==("undefined"==typeof module?"undefined":t(module)),d=e.regeneratorRuntime;function g(t,e,u,h){var s,l,f,p;e=e&&e.prototype instanceof v?e:v,e=Object.create(e.prototype),h=new j(h||[]);return e._invoke=(s=t,l=u,f=h,p=n,function(t,e){if(p===i)throw new Error("Generator is already running");if(p===a){if("throw"===t)throw e;return k()}for(f.method=t,f.arg=e;;){var u=f.delegate;if(u&&(u=function t(e,n){var o=e.iterator[n.method];if(o===r){if(n.delegate=null,"throw"===n.method){if(e.iterator.return&&(n.method="return",n.arg=r,t(e,n),"throw"===n.method))return c;n.method="throw",n.arg=new TypeError("The iterator does not provide a 'throw' method")}return c}return"throw"===(o=m(o,e.iterator,n.arg)).type?(n.method="throw",n.arg=o.arg,n.delegate=null,c):(o=o.arg)?o.done?(n[e.resultName]=o.value,n.next=e.nextLoc,"return"!==n.method&&(n.method="next",n.arg=r),n.delegate=null,c):o:(n.method="throw",n.arg=new TypeError("iterator result is not an object"),n.delegate=null,c)}(u,f))){if(u===c)continue;return u}if("next"===f.method)f.sent=f._sent=f.arg;else if("throw"===f.method){if(p===n)throw p=a,f.arg;f.dispatchException(f.arg)}else"return"===f.method&&f.abrupt("return",f.arg);if(p=i,"normal"===(u=m(s,l,f)).type){if(p=f.done?a:o,u.arg!==c)return{value:u.arg,done:f.done}}else"throw"===u.type&&(p=a,f.method="throw",f.arg=u.arg)}}),e}function m(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}function v(){}function w(){}function L(){}function x(t){["next","throw","return"].forEach((function(e){t[e]=function(t){return this._invoke(e,t)}}))}function E(e){var r;this._invoke=function(n,o){function i(){return new Promise((function(r,i){!function r(n,o,i,a){if("throw"===(n=m(e[n],e,o)).type)a(n.arg);else{var c=n.arg;if((o=c.value)&&"object"==t(o)&&s.call(o,"__await"))return Promise.resolve(o.__await).then((function(t){r("next",t,i,a)}),(function(t){r("throw",t,i,a)}));Promise.resolve(o).then((function(t){c.value=t,i(c)}),a)}}(n,o,r,i)}))}return r=r?r.then(i,i):i()}}function b(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function _(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function j(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(b,this),this.reset(!0)}function O(t){if(t){var e,n=t[l];if(n)return n.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length))return e=-1,(n=function n(){for(;++e<t.length;)if(s.call(t,e))return n.value=t[e],n.done=!1,n;return n.value=r,n.done=!0,n}).next=n}return{next:k}}function k(){return{value:r,done:!0}}d?y&&(module.exports=d):((d=e.regeneratorRuntime=y?module.exports:{}).wrap=g,n="suspendedStart",o="suspendedYield",i="executing",a="completed",c={},(e={})[l]=function(){return this},(y=(y=Object.getPrototypeOf)&&y(y(O([]))))&&y!==h&&s.call(y,l)&&(e=y),u=L.prototype=v.prototype=Object.create(e),(w.prototype=u.constructor=L).constructor=w,L[p]=w.displayName="GeneratorFunction",d.isGeneratorFunction=function(t){return!!(t="function"==typeof t&&t.constructor)&&(t===w||"GeneratorFunction"===(t.displayName||t.name))},d.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,L):(t.__proto__=L,p in t||(t[p]="GeneratorFunction")),t.prototype=Object.create(u),t},d.awrap=function(t){return{__await:t}},x(E.prototype),E.prototype[f]=function(){return this},d.AsyncIterator=E,d.async=function(t,e,r,n){var o=new E(g(t,e,r,n));return d.isGeneratorFunction(e)?o:o.next().then((function(t){return t.done?t.value:o.next()}))},x(u),u[p]="Generator",u[l]=function(){return this},u.toString=function(){return"[object Generator]"},d.keys=function(t){var e,r=[];for(e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},d.values=O,j.prototype={constructor:j,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=r,this.done=!1,this.delegate=null,this.method="next",this.arg=r,this.tryEntries.forEach(_),!t)for(var e in this)"t"===e.charAt(0)&&s.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=r)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function n(n,o){return a.type="throw",a.arg=t,e.next=n,o&&(e.method="next",e.arg=r),!!o}for(var o=this.tryEntries.length-1;0<=o;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=s.call(i,"catchLoc"),u=s.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;0<=r;--r){var n=this.tryEntries[r];if(n.tryLoc<=this.prev&&s.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}var i=(o=o&&("break"===t||"continue"===t)&&o.tryLoc<=e&&e<=o.finallyLoc?null:o)?o.completion:{};return i.type=t,i.arg=e,o?(this.method="next",this.next=o.finallyLoc,c):this.complete(i)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),c},finish:function(t){for(var e=this.tryEntries.length-1;0<=e;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),_(r),c}},catch:function(t){for(var e=this.tryEntries.length-1;0<=e;--e){var r,n,o=this.tryEntries[e];if(o.tryLoc===t)return"throw"===(r=o.completion).type&&(n=r.arg,_(o)),n}throw new Error("illegal catch attempt")},delegateYield:function(t,e,n){return this.delegate={iterator:O(t),resultName:e,nextLoc:n},"next"===this.method&&(this.arg=r),c}})}(function(){return this}()||Function("return this")()); 
 			}); 
		define("npm/whatwg-fetch/dist/fetch.umd.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../@babel/runtime/helpers/typeof");!function(e,r){"object"==("undefined"==typeof exports?"undefined":t(exports))&&"undefined"!=typeof module?r(exports):"function"==typeof define&&define.amd?define(["exports"],r):r((void 0).WHATWGFetch={})}(0,(function(e){var r,o,n="undefined"!=typeof globalThis&&globalThis||"undefined"!=typeof self&&self||void 0!==n&&n,i="URLSearchParams"in n,s="Symbol"in n&&"iterator"in Symbol,a="FileReader"in n&&"Blob"in n&&function(){try{return new Blob,!0}catch(t){return!1}}(),h="FormData"in n,u="ArrayBuffer"in n;function f(t){if("string"!=typeof t&&(t=String(t)),/[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(t)||""===t)throw new TypeError('Invalid character in header field name: "'+t+'"');return t.toLowerCase()}function d(t){return"string"!=typeof t?String(t):t}function c(t){var e={next:function(){var e=t.shift();return{done:void 0===e,value:e}}};return s&&(e[Symbol.iterator]=function(){return e}),e}function y(t){this.map={},t instanceof y?t.forEach((function(t,e){this.append(e,t)}),this):Array.isArray(t)?t.forEach((function(t){this.append(t[0],t[1])}),this):t&&Object.getOwnPropertyNames(t).forEach((function(e){this.append(e,t[e])}),this)}function p(t){if(t.bodyUsed)return Promise.reject(new TypeError("Already read"));t.bodyUsed=!0}function l(t){return new Promise((function(e,r){t.onload=function(){e(t.result)},t.onerror=function(){r(t.error)}}))}function b(t){var e=new FileReader,r=l(e);return e.readAsArrayBuffer(t),r}function m(t){var e;return t.slice?t.slice(0):((e=new Uint8Array(t.byteLength)).set(new Uint8Array(t)),e.buffer)}function w(){return this.bodyUsed=!1,this._initBody=function(t){var e;this.bodyUsed=this.bodyUsed,(this._bodyInit=t)?"string"==typeof t?this._bodyText=t:a&&Blob.prototype.isPrototypeOf(t)?this._bodyBlob=t:h&&FormData.prototype.isPrototypeOf(t)?this._bodyFormData=t:i&&URLSearchParams.prototype.isPrototypeOf(t)?this._bodyText=t.toString():u&&a&&(e=t)&&DataView.prototype.isPrototypeOf(e)?(this._bodyArrayBuffer=m(t.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):u&&(ArrayBuffer.prototype.isPrototypeOf(t)||o(t))?this._bodyArrayBuffer=m(t):this._bodyText=t=Object.prototype.toString.call(t):this._bodyText="",this.headers.get("content-type")||("string"==typeof t?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):i&&URLSearchParams.prototype.isPrototypeOf(t)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},a&&(this.blob=function(){var t=p(this);if(t)return t;if(this._bodyBlob)return Promise.resolve(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]));if(this._bodyFormData)throw new Error("could not read FormData body as blob");return Promise.resolve(new Blob([this._bodyText]))},this.arrayBuffer=function(){return this._bodyArrayBuffer?p(this)||(ArrayBuffer.isView(this._bodyArrayBuffer)?Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset,this._bodyArrayBuffer.byteOffset+this._bodyArrayBuffer.byteLength)):Promise.resolve(this._bodyArrayBuffer)):this.blob().then(b)}),this.text=function(){var t,e,r=p(this);if(r)return r;if(this._bodyBlob)return r=this._bodyBlob,e=l(t=new FileReader),t.readAsText(r),e;if(this._bodyArrayBuffer)return Promise.resolve(function(t){for(var e=new Uint8Array(t),r=new Array(e.length),o=0;o<e.length;o++)r[o]=String.fromCharCode(e[o]);return r.join("")}(this._bodyArrayBuffer));if(this._bodyFormData)throw new Error("could not read FormData body as text");return Promise.resolve(this._bodyText)},h&&(this.formData=function(){return this.text().then(A)}),this.json=function(){return this.text().then(JSON.parse)},this}u&&(r=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],o=ArrayBuffer.isView||function(t){return t&&-1<r.indexOf(Object.prototype.toString.call(t))}),y.prototype.append=function(t,e){t=f(t),e=d(e);var r=this.map[t];this.map[t]=r?r+", "+e:e},y.prototype.delete=function(t){delete this.map[f(t)]},y.prototype.get=function(t){return t=f(t),this.has(t)?this.map[t]:null},y.prototype.has=function(t){return this.map.hasOwnProperty(f(t))},y.prototype.set=function(t,e){this.map[f(t)]=d(e)},y.prototype.forEach=function(t,e){for(var r in this.map)this.map.hasOwnProperty(r)&&t.call(e,this.map[r],r,this)},y.prototype.keys=function(){var t=[];return this.forEach((function(e,r){t.push(r)})),c(t)},y.prototype.values=function(){var t=[];return this.forEach((function(e){t.push(e)})),c(t)},y.prototype.entries=function(){var t=[];return this.forEach((function(e,r){t.push([r,e])})),c(t)},s&&(y.prototype[Symbol.iterator]=y.prototype.entries);var E=["DELETE","GET","HEAD","OPTIONS","POST","PUT"];function T(t,e){if(!(this instanceof T))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');var r,o=(e=e||{}).body;if(t instanceof T){if(t.bodyUsed)throw new TypeError("Already read");this.url=t.url,this.credentials=t.credentials,e.headers||(this.headers=new y(t.headers)),this.method=t.method,this.mode=t.mode,this.signal=t.signal,o||null==t._bodyInit||(o=t._bodyInit,t.bodyUsed=!0)}else this.url=String(t);if(this.credentials=e.credentials||this.credentials||"same-origin",!e.headers&&this.headers||(this.headers=new y(e.headers)),this.method=(r=(t=e.method||this.method||"GET").toUpperCase(),-1<E.indexOf(r)?r:t),this.mode=e.mode||this.mode||null,this.signal=e.signal||this.signal,this.referrer=null,("GET"===this.method||"HEAD"===this.method)&&o)throw new TypeError("Body not allowed for GET or HEAD requests");this._initBody(o),"GET"!==this.method&&"HEAD"!==this.method||"no-store"!==e.cache&&"no-cache"!==e.cache||((r=/([?&])_=[^&]*/).test(this.url)?this.url=this.url.replace(r,"$1_="+(new Date).getTime()):this.url+=(/\?/.test(this.url)?"&":"?")+"_="+(new Date).getTime())}function A(t){var e=new FormData;return t.trim().split("&").forEach((function(t){var r;t&&(r=(t=t.split("=")).shift().replace(/\+/g," "),t=t.join("=").replace(/\+/g," "),e.append(decodeURIComponent(r),decodeURIComponent(t)))})),e}function _(t,e){if(!(this instanceof _))throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');e=e||{},this.type="default",this.status=void 0===e.status?200:e.status,this.ok=200<=this.status&&this.status<300,this.statusText=void 0===e.statusText?"":""+e.statusText,this.headers=new y(e.headers),this.url=e.url||"",this._initBody(t)}T.prototype.clone=function(){return new T(this,{body:this._bodyInit})},w.call(T.prototype),w.call(_.prototype),_.prototype.clone=function(){return new _(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new y(this.headers),url:this.url})},_.error=function(){var t=new _(null,{status:0,statusText:""});return t.type="error",t};var v=[301,302,303,307,308];_.redirect=function(t,e){if(-1===v.indexOf(e))throw new RangeError("Invalid status code");return new _(null,{status:e,headers:{location:t}})},e.DOMException=n.DOMException;try{new e.DOMException}catch(c){e.DOMException=function(t,e){this.message=t,this.name=e,e=Error(t),this.stack=e.stack},e.DOMException.prototype=Object.create(Error.prototype),e.DOMException.prototype.constructor=e.DOMException}function g(r,o){return new Promise((function(i,s){var h=new T(r,o);if(h.signal&&h.signal.aborted)return s(new e.DOMException("Aborted","AbortError"));var f=new XMLHttpRequest;function c(){f.abort()}f.onload=function(){var t,e,r={status:f.status,statusText:f.statusText,headers:(t=f.getAllResponseHeaders()||"",e=new y,t.replace(/\r?\n[\t ]+/g," ").split("\r").map((function(t){return 0===t.indexOf("\n")?t.substr(1,t.length):t})).forEach((function(t){var r=(t=t.split(":")).shift().trim();r&&(t=t.join(":").trim(),e.append(r,t))})),e)},o=(r.url="responseURL"in f?f.responseURL:r.headers.get("X-Request-URL"),"response"in f?f.response:f.responseText);setTimeout((function(){i(new _(o,r))}),0)},f.onerror=function(){setTimeout((function(){s(new TypeError("Network request failed"))}),0)},f.ontimeout=function(){setTimeout((function(){s(new TypeError("Network request failed"))}),0)},f.onabort=function(){setTimeout((function(){s(new e.DOMException("Aborted","AbortError"))}),0)},f.open(h.method,function(t){try{return""===t&&n.location.href?n.location.href:t}catch(e){return t}}(h.url),!0),"include"===h.credentials?f.withCredentials=!0:"omit"===h.credentials&&(f.withCredentials=!1),"responseType"in f&&(a?f.responseType="blob":u&&h.headers.get("Content-Type")&&-1!==h.headers.get("Content-Type").indexOf("application/octet-stream")&&(f.responseType="arraybuffer")),!o||"object"!=t(o.headers)||o.headers instanceof y?h.headers.forEach((function(t,e){f.setRequestHeader(e,t)})):Object.getOwnPropertyNames(o.headers).forEach((function(t){f.setRequestHeader(t,d(o.headers[t]))})),h.signal&&(h.signal.addEventListener("abort",c),f.onreadystatechange=function(){4===f.readyState&&h.signal.removeEventListener("abort",c)}),f.send(void 0===h._bodyInit?null:h._bodyInit)}))}g.polyfill=!0,n.fetch||(n.fetch=g,n.Headers=y,n.Request=T,n.Response=_),e.Headers=y,e.Request=T,e.Response=_,e.fetch=g,Object.defineProperty(e,"__esModule",{value:!0})})); 
 			}); 
		define("service/service.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getOpenAppBlackList=void 0;var e,t=u(require("../npm/babel-runtime/regenerator/index.js")),n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n,r=arguments[t];for(n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},r=exports.getOpenAppBlackList=(e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(o,u){try{var a=t[o](u),i=a.value}catch(o){return void n(o)}if(!a.done)return Promise.resolve(i).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(i)}("next")}))}}(t.default.mark((function e(){var n;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.OPEN_APP_BLACK_LIST)return e.abrupt("return",Promise.resolve(r.OPEN_APP_BLACK_LIST));e.next=2;break;case 2:return e.prev=2,n={funName:"queryKvInfo",param:{keyList:["autoOpenAppBlackList","openAppLayerBlackList","clickOpenAppBlackList"]}},e.next=7,o.default.fetch("unionAppConfig",n,!1);case 7:if(n=e.sent,console.log("blackListRes: ",n),n.data)return r.OPEN_APP_BLACK_LIST=n.data,e.abrupt("return",r());e.next=12;break;case 12:e.next=17;break;case 14:e.prev=14,e.t0=e.catch(2),console.log("e: ",e.t0);case 17:return e.abrupt("return",Promise.resolve({}));case 18:case"end":return e.stop()}}),e,this,[[2,14]])}))),function(){return e.apply(this,arguments)}),o=u(require("../utils/index.js"));function u(e){return e&&e.__esModule?e:{default:e}}exports.default={showUnionGiftCoupon:function(e){e=n({},e,{pageClickKey:"MJDAlliance_CheckDetail"});var t=o.default.getQueryString("needRecommendFlag");return t&&"1"===t&&(e.needRecommendFlag=1),o.default.fetch("showUnionGiftCoupon",e,!0,"POST")},getUnionGiftCoupon:function(e){return e=n({},e,{wxtoken:"",pageClickKey:"MJDAlliance_CheckDetail"}),o.default.fetch("getUnionGiftCoupon",e,!0,"POST")},getShopWithSku:function(e){return o.default.fetch("webCelebShop",{funName:"getShopWithSku",param:e,source:20202,version:1},!1)},getSkus:function(e){return o.default.fetch("webCelebShop",{funName:"getSkus",param:e,source:20202,version:1},!1)}}; 
 			}); 
		define("utils/Mmd5.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={Mmd5:function(){var t={hexcase:0,b64pad:"",chrsz:8,core_md5:function(t,h){t[h>>5]|=128<<h%32,t[14+(h+64>>>9<<4)]=h;for(var i=1732584193,r=-271733879,s=-1732584194,d=271733878,n=0;n<t.length;n+=16){var _=i,m=r,e=s,f=d;i=this.md5_ff(i,r,s,d,t[n+0],7,-680876936),d=this.md5_ff(d,i,r,s,t[n+1],12,-389564586),s=this.md5_ff(s,d,i,r,t[n+2],17,606105819),r=this.md5_ff(r,s,d,i,t[n+3],22,-1044525330),i=this.md5_ff(i,r,s,d,t[n+4],7,-176418897),d=this.md5_ff(d,i,r,s,t[n+5],12,1200080426),s=this.md5_ff(s,d,i,r,t[n+6],17,-1473231341),r=this.md5_ff(r,s,d,i,t[n+7],22,-45705983),i=this.md5_ff(i,r,s,d,t[n+8],7,1770035416),d=this.md5_ff(d,i,r,s,t[n+9],12,-1958414417),s=this.md5_ff(s,d,i,r,t[n+10],17,-42063),r=this.md5_ff(r,s,d,i,t[n+11],22,-1990404162),i=this.md5_ff(i,r,s,d,t[n+12],7,1804603682),d=this.md5_ff(d,i,r,s,t[n+13],12,-40341101),s=this.md5_ff(s,d,i,r,t[n+14],17,-1502002290),r=this.md5_ff(r,s,d,i,t[n+15],22,1236535329),i=this.md5_gg(i,r,s,d,t[n+1],5,-165796510),d=this.md5_gg(d,i,r,s,t[n+6],9,-1069501632),s=this.md5_gg(s,d,i,r,t[n+11],14,643717713),r=this.md5_gg(r,s,d,i,t[n+0],20,-373897302),i=this.md5_gg(i,r,s,d,t[n+5],5,-701558691),d=this.md5_gg(d,i,r,s,t[n+10],9,38016083),s=this.md5_gg(s,d,i,r,t[n+15],14,-660478335),r=this.md5_gg(r,s,d,i,t[n+4],20,-405537848),i=this.md5_gg(i,r,s,d,t[n+9],5,568446438),d=this.md5_gg(d,i,r,s,t[n+14],9,-1019803690),s=this.md5_gg(s,d,i,r,t[n+3],14,-187363961),r=this.md5_gg(r,s,d,i,t[n+8],20,1163531501),i=this.md5_gg(i,r,s,d,t[n+13],5,-1444681467),d=this.md5_gg(d,i,r,s,t[n+2],9,-51403784),s=this.md5_gg(s,d,i,r,t[n+7],14,1735328473),r=this.md5_gg(r,s,d,i,t[n+12],20,-1926607734),i=this.md5_hh(i,r,s,d,t[n+5],4,-378558),d=this.md5_hh(d,i,r,s,t[n+8],11,-2022574463),s=this.md5_hh(s,d,i,r,t[n+11],16,1839030562),r=this.md5_hh(r,s,d,i,t[n+14],23,-35309556),i=this.md5_hh(i,r,s,d,t[n+1],4,-1530992060),d=this.md5_hh(d,i,r,s,t[n+4],11,1272893353),s=this.md5_hh(s,d,i,r,t[n+7],16,-155497632),r=this.md5_hh(r,s,d,i,t[n+10],23,-1094730640),i=this.md5_hh(i,r,s,d,t[n+13],4,681279174),d=this.md5_hh(d,i,r,s,t[n+0],11,-358537222),s=this.md5_hh(s,d,i,r,t[n+3],16,-722521979),r=this.md5_hh(r,s,d,i,t[n+6],23,76029189),i=this.md5_hh(i,r,s,d,t[n+9],4,-640364487),d=this.md5_hh(d,i,r,s,t[n+12],11,-421815835),s=this.md5_hh(s,d,i,r,t[n+15],16,530742520),r=this.md5_hh(r,s,d,i,t[n+2],23,-995338651),i=this.md5_ii(i,r,s,d,t[n+0],6,-198630844),d=this.md5_ii(d,i,r,s,t[n+7],10,1126891415),s=this.md5_ii(s,d,i,r,t[n+14],15,-1416354905),r=this.md5_ii(r,s,d,i,t[n+5],21,-57434055),i=this.md5_ii(i,r,s,d,t[n+12],6,1700485571),d=this.md5_ii(d,i,r,s,t[n+3],10,-1894986606),s=this.md5_ii(s,d,i,r,t[n+10],15,-1051523),r=this.md5_ii(r,s,d,i,t[n+1],21,-2054922799),i=this.md5_ii(i,r,s,d,t[n+8],6,1873313359),d=this.md5_ii(d,i,r,s,t[n+15],10,-30611744),s=this.md5_ii(s,d,i,r,t[n+6],15,-1560198380),r=this.md5_ii(r,s,d,i,t[n+13],21,1309151649),i=this.md5_ii(i,r,s,d,t[n+4],6,-145523070),d=this.md5_ii(d,i,r,s,t[n+11],10,-1120210379),s=this.md5_ii(s,d,i,r,t[n+2],15,718787259),r=this.md5_ii(r,s,d,i,t[n+9],21,-343485551),i=this.safe_add(i,_),r=this.safe_add(r,m),s=this.safe_add(s,e),d=this.safe_add(d,f)}return Array(i,r,s,d)},md5_cmn:function(t,h,i,r,s,d){return this.safe_add(this.bit_rol(this.safe_add(this.safe_add(h,t),this.safe_add(r,d)),s),i)},md5_ff:function(t,h,i,r,s,d,n){return this.md5_cmn(h&i|~h&r,t,h,s,d,n)},md5_gg:function(t,h,i,r,s,d,n){return this.md5_cmn(h&r|i&~r,t,h,s,d,n)},md5_hh:function(t,h,i,r,s,d,n){return this.md5_cmn(h^i^r,t,h,s,d,n)},md5_ii:function(t,h,i,r,s,d,n){return this.md5_cmn(i^(h|~r),t,h,s,d,n)},core_hmac_md5:function(t,h){var i=this.str2binl(t);i.length>16&&(i=core_md5(i,t.length*this.chrsz));for(var r=Array(16),s=Array(16),d=0;d<16;d++)r[d]=909522486^i[d],s[d]=1549556828^i[d];var n=core_md5(r.concat(this.str2binl(h)),512+h.length*this.chrsz);return core_md5(s.concat(n),640)},safe_add:function(t,h){var i=(65535&t)+(65535&h);return(t>>16)+(h>>16)+(i>>16)<<16|65535&i},bit_rol:function(t,h){return t<<h|t>>>32-h},str2binl:function(t){for(var h=Array(),i=(1<<this.chrsz)-1,r=0;r<t.length*this.chrsz;r+=this.chrsz)h[r>>5]|=(t.charCodeAt(r/this.chrsz)&i)<<r%32;return h},binl2hex:function(t){for(var h=this.hexcase?"0123456789ABCDEF":"0123456789abcdef",i="",r=0;r<4*t.length;r++)i+=h.charAt(t[r>>2]>>r%4*8+4&15)+h.charAt(t[r>>2]>>r%4*8&15);return i},binl2b64:function(t){for(var h="",i=0;i<4*t.length;i+=3)for(var r=(t[i>>2]>>i%4*8&255)<<16|(t[i+1>>2]>>(i+1)%4*8&255)<<8|t[i+2>>2]>>(i+2)%4*8&255,s=0;s<4;s++)8*i+6*s>32*t.length?h+=this.b64pad:h+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(r>>6*(3-s)&63);return h},binl2rstr:function(t){var h,i="",r=32*t.length;for(h=0;h<r;h+=8)i+=String.fromCharCode(t[h>>5]>>>h%32&255);return i},rstr2hex:function(t){var h,i,r="";for(i=0;i<t.length;i+=1)h=t.charCodeAt(i),r+="0123456789abcdef".charAt(h>>>4&15)+"0123456789abcdef".charAt(15&h);return r},rstr2binl:function(t){var h,i=[];for(i[(t.length>>2)-1]=void 0,h=0;h<i.length;h+=1)i[h]=0;var r=8*t.length;for(h=0;h<r;h+=8)i[h>>5]|=(255&t.charCodeAt(h/8))<<h%32;return i},rawMD5:function(h){return t.rstrMD5(t.str2rstrUTF8(h))},rstrMD5:function(h){return t.binl2rstr(t.core_md5(t.rstr2binl(h),8*h.length))},str2rstrUTF8:function(t){return unescape(encodeURIComponent(t))}};return{hex_md5_old:function(h){return t.binl2hex(t.core_md5(t.str2binl(h),h.length*t.chrsz))},hex_md5:function(h){return t.rstr2hex(t.rawMD5(h))},b64_md5:function(h){return t.binl2hex(t.core_md5(t.str2binl(h),h.length*t.chrsz))},hex_hmac_md5:function(h,i){return t.binl2hex(t.core_hmac_md5(h,i))},b64_hmac_md5:function(h,i){return t.binl2hex(t.core_hmac_md5(h,i))},calcMD5:function(h){return t.binl2hex(t.core_md5(t.str2binl(h),h.length*t.chrsz))}}}}; 
 			}); 
		define("utils/addSign.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./draSend.js"),o=require("./config.js");exports.default=function(n,i){var s=new Object,t=function(){};s=require("./legos.js").default,t=require("./sha256.js").sha256_digest;return Object.keys(o.SIGN_APPID_FUNCTIONID).includes(n)?(s=new s({appId:o.SIGN_APPID_FUNCTIONID[n],debug:!1,onSign:function(o){o=o.code,console.log("signedParams",o),0!==o&&(0,e.CouponWares_getCouponApiSignTokenFail)({code:o})},onRequestTokenRemotely:function(e){e.code,e.message},onRequestToken:function(e){e.code,e.message}}),(n={functionId:n,appid:"u_coupon_mp",body:JSON.stringify(i),client:"wh5",clientVersion:"1.0.0"}).body=t(n.body).toString(),s.sign(n).then((function(){var o=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{};return console.log("signedParams: ",o),o.h5st||(0,e.CouponWares_getCouponApiSignFail)(o),Promise.resolve(o.h5st)})).catch((function(o){return(0,e.CouponWares_getCouponApiSignFail)(o),Promise.resolve()}))):Promise.resolve()}; 
 			}); 
		define("utils/config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ERROR_CODE=exports.PAYMENT_COUPON_EVENT_ID=exports.SIGN_APPID_FUNCTIONID=exports.PID_ERROR_CODE=exports.NO_WAKE_BTN_UA_List=void 0;var e=require("./envUtil.weapp.js");exports.NO_WAKE_BTN_UA_List=["hwlives"],exports.PID_ERROR_CODE=[-29,-57,-58,-59],exports.SIGN_APPID_FUNCTIONID={getUnionFreeCoupon:e.isWeapp?"95a94":"2819f",getUnionGiftCoupon:e.isWeapp?"b6d1a":"e1041",showUnionGiftCoupon:e.isWeapp?"26953":"c2da8",unionSearchMaterial:e.isWeapp?"cbd6d":"745c4",unionSearch:e.isWeapp?"66964":"656f9",unionSearchRecommend:"91a2e"},exports.PAYMENT_COUPON_EVENT_ID={exposure:"paymentCouponExposure",click:"paymentCouponClick"},exports.ERROR_CODE=[-40,-41,-42]; 
 			}); 
		define("utils/draSend.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.CouponWares_VideoError=exports.CouponWares_UnplNotEqual=exports.CouponWares_UnionViceClickLogFail=exports.CouponWares_FailRequest=exports.CouponWares_getCouponApiSignFail=exports.CouponWares_getCouponApiSignTokenFail=exports.CouponWares_PingInitException=exports.CouponWares_RecommendProductExpoException=exports.CouponWares_GoProductDetailException=exports.CouponWares_GetCouponNotSuccess=exports.CouponWares_GetCouponCatchException=exports.CouponWares_ShowCouponNotSuccess=exports.CouponWares_ShowCouponErrStatus=exports.CouponWares_ShowCouponCatchException=exports.CouponWares_AppSetUnplException=void 0;var o=require("./envUtil.weapp.js");exports.CouponWares_AppSetUnplException=function(e){(0,o._jsagentReport)({event_id:"CouponWares_AppSetUnplException",event_param:e})},exports.CouponWares_ShowCouponCatchException=function(e){(0,o._jsagentReport)({event_id:"CouponWares_ShowCouponCatchException",event_param:e})},exports.CouponWares_ShowCouponErrStatus=function(e){(0,o._jsagentReport)({event_id:"CouponWares_ShowCouponErrStatus",event_param:e})},exports.CouponWares_ShowCouponNotSuccess=function(e){(0,o._jsagentReport)({event_id:"CouponWares_ShowCouponNotSuccess",event_param:e})},exports.CouponWares_GetCouponCatchException=function(e){(0,o._jsagentReport)({event_id:"CouponWares_GetCouponCatchException",event_param:e})},exports.CouponWares_GetCouponNotSuccess=function(e){(0,o._jsagentReport)({event_id:"CouponWares_GetCouponNotSuccess",event_param:e})},exports.CouponWares_GoProductDetailException=function(e){(0,o._jsagentReport)({event_id:"CouponWares_GoProductDetailException",event_param:e})},exports.CouponWares_RecommendProductExpoException=function(e){(0,o._jsagentReport)({event_id:"CouponWares_RecommendProductExpoException",event_param:e})},exports.CouponWares_PingInitException=function(e){(0,o._jsagentReport)({event_id:"CouponWares_PingInitException",event_param:e})},exports.CouponWares_getCouponApiSignTokenFail=function(e){(0,o._jsagentReport)({event_id:"CouponWares_getCouponApiSignTokenFail",event_param:e})},exports.CouponWares_getCouponApiSignFail=function(e){(0,o._jsagentReport)({event_id:"CouponWares_getCouponApiSignFail",event_param:e})},exports.CouponWares_FailRequest=function(e){(0,o._jsagentReport)({event_id:"CouponWares_FailRequest",event_param:e})},exports.CouponWares_UnionViceClickLogFail=function(e){(0,o._jsagentReport)({event_id:"CouponWares_UnionViceClickLogFail",event_param:e})},exports.CouponWares_UnplNotEqual=function(e){(0,o._jsagentReport)({event_id:"CouponWares_UnplNotEqualReport",event_param:e})},exports.CouponWares_VideoError=function(e){(0,o._jsagentReport)({event_id:"CouponWares_VideoErrorReport",event_param:e})}; 
 			}); 
		define("utils/envUtil.weapp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.dealNoSku=exports.jdAppVersionDigits=exports.getDeviceInfoJD=exports.isWeapp=exports._jsagentReport=exports.getGiasJsToken=exports.fmInit=void 0;var e,t=require("./handelRisk/getJsToken"),o=(Object.defineProperty(exports,"fmInit",{enumerable:!0,get:function(){return t.fmInit}}),Object.defineProperty(exports,"getGiasJsToken",{enumerable:!0,get:function(){return t.getGiasJsToken}}),require("../npm/@tarojs/taro-weapp/index.js")),r=(e=o)&&e.__esModule?e:{default:e};exports._jsagentReport=function(e){},exports.isWeapp=!0,exports.getDeviceInfoJD=function(){return Promise.reject()},exports.jdAppVersionDigits=function(){return!1},exports.dealNoSku=function(e){var t=1<arguments.length&&void 0!==arguments[1]?arguments[1]:function(){};e||r.default.showModal({content:"网络异常，点击下方按钮刷新",showCancel:!1,confirmColor:"#FF241E",confirmText:"立即刷新",success:function(e){e.confirm&&t()}})}; 
 			}); 
		define("utils/getUnplUnion.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("Mmd5.js");function n(n){var o="";return Object.keys(n).sort().map((function(e){var t=n[e];t?o+=t+"&":delete n[e]})),e.Mmd5().hex_md5(o.substr(0,o.length-1)+"H92jik23L#%jd5gN")}module.exports={getUnplUnion:function(e){var o={};o.jda=e.jda,o.openId=e.openId,o.pin=e.pin,o.siteId=e.siteId,o.source=e.source,o.sourceAppId=e.sourceAppId,o.token=e.token,o.url=decodeURIComponent(e.url),o.version=e.version,o.webType="13",o.wxUnionId=e.wxUnionId,o.jump=e.jump,o.wxScene=e.wxScene,o.openGId=e.openGId,o.sourceOpenId=e.sourceOpenId;var t=(new Date).getTime()+288e5;o.time=t;var d=n(o);o.sign=d,wx.request({url:"https://union-click.jd.com/api",data:o,header:{"Content-Type":"application/json"},method:"GET",success:function(n){"0"!==n.data.linkType&&(wx.setStorage({key:"unpl",data:n.data.unpl}),wx.setStorage({key:"__jdv",data:n.data.jdv})),n.data.url=decodeURIComponent(n.data.url),wx.setStorageSync("res",n),e.successCb(n)},fail:function(n){e.failCb(n)}})},requestUnionLog:function(e){var o,t,d,a,r=";pin="+encodeURIComponent(null!==(o=e.pin)&&void 0!==o?o:"")+";__jda="+(null!==(t=e.jda)&&void 0!==t?t:"")+";unpl="+(null!==(d=e.unpl)&&void 0!==d?d:""),i=e.current_url,u={sku:e.sku,venderId:e.venderId,actUrl:e.actUrl,refer:e.refer,openId:e.openId,wxUnionId:e.wxUnionId,sourceAppid:e.sourceAppid,token:e.token,source:null!==(a=e.source)&&void 0!==a?a:4},s=(new Date).getTime();u.imgv=s;var c=n(u);u.sign=c,wx.request({url:"https://log.jd.com/vice.gif?",data:u,header:{Cookie:r,"Activity-Path":encodeURIComponent(null!=i?i:"")},method:"GET",success:function(n){n&&n.data&&1==n.data.ret?e.successCb(n.data):e.failCb(n)},fail:function(n){e.failCb(n)}})}}; 
 			}); 
		define("utils/handelRisk/fm.min-1.1.2.6.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../@babel/runtime/helpers/typeof"),n=wx,i={},a=null,o={},r=null;try{r=n.getFileSystemManager()}catch(t){console.log(t)}var c=o.inDev?"https://pre-we.jd.com":"https://we.jd.com",f="23IL<N01c7KvwZO56RSTAfghiFyzWJqVabGH4PQdopUrsCuX*xeBjkltDEmn89.-",l=function(){function t(t,e){var n=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(n>>16)<<16|65535&n}function e(e,n,i,a,o,r){return t(function(t,e){return t<<e|t>>>32-e}(t(t(n,e),t(a,r)),o),i)}function n(t,n,i,a,o,r,c){return e(n&i|~n&a,t,n,o,r,c)}function i(t,n,i,a,o,r,c){return e(n&a|i&~a,t,n,o,r,c)}function a(t,n,i,a,o,r,c){return e(n^i^a,t,n,o,r,c)}function o(t,n,i,a,o,r,c){return e(i^(n|~a),t,n,o,r,c)}function r(e){for(var r=1732584193,c=-271733879,f=-1732584194,l=271733878,s=0;s<e.length;s+=16){var u=r,d=c,h=f,g=l;r=n(r,c,f,l,e[s+0],7,-680876936),l=n(l,r,c,f,e[s+1],12,-389564586),f=n(f,l,r,c,e[s+2],17,606105819),c=n(c,f,l,r,e[s+3],22,-1044525330),r=n(r,c,f,l,e[s+4],7,-176418897),l=n(l,r,c,f,e[s+5],12,1200080426),f=n(f,l,r,c,e[s+6],17,-1473231341),c=n(c,f,l,r,e[s+7],22,-45705983),r=n(r,c,f,l,e[s+8],7,1770035416),l=n(l,r,c,f,e[s+9],12,-1958414417),f=n(f,l,r,c,e[s+10],17,-42063),c=n(c,f,l,r,e[s+11],22,-1990404162),r=n(r,c,f,l,e[s+12],7,1804603682),l=n(l,r,c,f,e[s+13],12,-40341101),f=n(f,l,r,c,e[s+14],17,-1502002290),r=i(r,c=n(c,f,l,r,e[s+15],22,1236535329),f,l,e[s+1],5,-165796510),l=i(l,r,c,f,e[s+6],9,-1069501632),f=i(f,l,r,c,e[s+11],14,643717713),c=i(c,f,l,r,e[s+0],20,-373897302),r=i(r,c,f,l,e[s+5],5,-701558691),l=i(l,r,c,f,e[s+10],9,38016083),f=i(f,l,r,c,e[s+15],14,-660478335),c=i(c,f,l,r,e[s+4],20,-405537848),r=i(r,c,f,l,e[s+9],5,568446438),l=i(l,r,c,f,e[s+14],9,-1019803690),f=i(f,l,r,c,e[s+3],14,-187363961),c=i(c,f,l,r,e[s+8],20,1163531501),r=i(r,c,f,l,e[s+13],5,-1444681467),l=i(l,r,c,f,e[s+2],9,-51403784),f=i(f,l,r,c,e[s+7],14,1735328473),r=a(r,c=i(c,f,l,r,e[s+12],20,-1926607734),f,l,e[s+5],4,-378558),l=a(l,r,c,f,e[s+8],11,-2022574463),f=a(f,l,r,c,e[s+11],16,1839030562),c=a(c,f,l,r,e[s+14],23,-35309556),r=a(r,c,f,l,e[s+1],4,-1530992060),l=a(l,r,c,f,e[s+4],11,1272893353),f=a(f,l,r,c,e[s+7],16,-155497632),c=a(c,f,l,r,e[s+10],23,-1094730640),r=a(r,c,f,l,e[s+13],4,681279174),l=a(l,r,c,f,e[s+0],11,-358537222),f=a(f,l,r,c,e[s+3],16,-722521979),c=a(c,f,l,r,e[s+6],23,76029189),r=a(r,c,f,l,e[s+9],4,-640364487),l=a(l,r,c,f,e[s+12],11,-421815835),f=a(f,l,r,c,e[s+15],16,530742520),r=o(r,c=a(c,f,l,r,e[s+2],23,-995338651),f,l,e[s+0],6,-198630844),l=o(l,r,c,f,e[s+7],10,1126891415),f=o(f,l,r,c,e[s+14],15,-1416354905),c=o(c,f,l,r,e[s+5],21,-57434055),r=o(r,c,f,l,e[s+12],6,1700485571),l=o(l,r,c,f,e[s+3],10,-1894986606),f=o(f,l,r,c,e[s+10],15,-1051523),c=o(c,f,l,r,e[s+1],21,-2054922799),r=o(r,c,f,l,e[s+8],6,1873313359),l=o(l,r,c,f,e[s+15],10,-30611744),f=o(f,l,r,c,e[s+6],15,-1560198380),c=o(c,f,l,r,e[s+13],21,1309151649),r=o(r,c,f,l,e[s+4],6,-145523070),l=o(l,r,c,f,e[s+11],10,-1120210379),f=o(f,l,r,c,e[s+2],15,718787259),c=o(c,f,l,r,e[s+9],21,-343485551),r=t(r,u),c=t(c,d),f=t(f,h),l=t(l,g)}return[r,c,f,l]}return{hexMD5:function(t){return function(t){for(var e="0123456789abcdef",n="",i=0;i<4*t.length;i++)n+=e.charAt(t[i>>2]>>i%4*8+4&15)+e.charAt(t[i>>2]>>i%4*8&15);return n}(r(function(t){for(var e=1+(t.length+8>>6),n=new Array(16*e),i=0;i<16*e;i++)n[i]=0;for(var a=0;a<t.length;a++)n[a>>2]|=(255&t.charCodeAt(a))<<a%4*8;return n[r>>2]|=128<<r%4*8,n[16*e-2]=8*t.length,n}(t)))}}}();function s(t){return new Promise((function(e,i){n.getSystemInfo({success:function(n){w({vlv:n.SDKVersion,ve:n.version||"",fs:n.fontSizeSetting||-1,la:n.language||"",br:n.brand||"",mo:n.model||"",pr:n.pixelRatio||-1,pl:n.platform||"",sh:n.screenHeight||"",sw:n.screenWidth||"",sbh:n.statusBarHeight||"",sy:n.system||"",wh:n.windowHeight||"",ww:n.windowWidth||"",bl:n.benchmarkLevel||""},t),e()},fail:function(t){i(t)},complete:function(){}})}))}function u(t){return new Promise((function(e,i){n.getScreenBrightness({success:function(n){w({sbr:n.value},t),e()},fail:function(t){i(t)},complete:function(){}})}))}function d(t){return new Promise((function(e,i){n.getNetworkType({success:function(n){w({nt:n.networkType||""},t),e()},fail:function(t){i(t)},complete:function(){}})}))}function h(t){return new Promise((function(e,i){try{n.getHCEState({success:function(n){w(n&&0==n.errCode?{hh:0}:n.errCode?{hh:n.errCode}:{hh:1},t),e()},fail:function(n){w({hh:1},t),e()}})}catch(n){w({hh:1},t),e()}}))}function g(t,e,i,a,l){var s=function(t){var e=JSON.stringify(t);t=encodeURIComponent(e);var n,i,a,o,r,c="",l="",s="",u=0;do{n=t.charCodeAt(u++),i=t.charCodeAt(u++),l=t.charCodeAt(u++),a=n>>2,o=(3&n)<<4|i>>4,r=(15&i)<<2|l>>6,s=63&l,isNaN(i)?r=s=64:isNaN(l)&&(s=64),c=c+f.charAt(a)+f.charAt(o)+f.charAt(r)+f.charAt(s),n=i=l="",a=o=r=s=""}while(u<t.length);return c+"/"}(t.deviceInfo);n.request({url:c+"/stone/1/"+(null==e||null==e||""==e?"L64RTJ562VJEYNEQN67XMUWSR4UFLOIQHJYZ3MWERRIKJGP24SDSBDS4I4AMVU24Y3Y7A4UPDICN2":e),method:"POST",data:s,success:function(t){if(t.data&&0==t.data.code&&t.data.data){o.expireTime=t.data.data.expireTime||"600000",n.setStorageSync("_we_tk",t.data.data.tk),n.setStorageSync("tk",t.data.data.tk);var e=(new Date).getTime();n.setStorageSync("oldTime",e);var i=t.data.data.tk;try{r&&r.writeFileSync(wx.env.USER_DATA_PATH+"/tk.txt",i,"utf8")}catch(t){console.log(t)}}},fail:function(){},complete:function(t){!function(t,e){if(t&&"function"==typeof t){var i=n.getStorageSync("_we_tk")||n.getStorageSync("tk");e&&e.data?0==e.data.code?t({tk:e.data.data.tk}):t({errMsg:e.data.msg,tk:i}):t({errMsg:e.errMsg,tk:i})}}(a,t)}})}function v(t,e,i){var a=n.getStorageSync("_we_tk")||n.getStorageSync("tk");if(a)t(a,e,i);else try{r?r.readFile({filePath:wx.env.USER_DATA_PATH+"/tk.txt",encoding:"utf8",position:0,success:function(n){t(n.data,e,i)},fail:function(n){t("",e,i)}}):t("",e,i)}catch(t){console.log(t)}}function p(t,e,a){var o=e._data.openid;t?g(e,t,0,a):o||i&&i.codeOff?g(e,"",0,a):n.login({force:!1,success:function(t){g(e,"",t.code,a,t.anonymousCode)},fail:function(){g(e,"",0,a)}})}function m(t,e){(function(t,e){t=t.split("."),e=e.split(".");for(var n=Math.max(t.length,e.length);t.length<n;)t.push("0");for(;e.length<n;)e.push("0");for(var i=0;i<n;i++){var a=parseInt(t[i]),o=parseInt(e[i]);if(a>o)return 1;if(a<o)return-1}return 0})(n.getSystemInfoSync().SDKVersion,"1.9.9")>=0&&!o.canvasOff?function(t,e,i,a,o){var r={st:(new Date).getTime()},c=t._dom.ctx,f=t._data.canvasId;if(!c)return void(a&&a instanceof Function&&a({errMsg:"Canvas creation failed,Please check if canvasId is consistent"}));"android"==(e.pl||"")?c.globalCompositeOperation="xor":c.globalCompositeOperation="multiply";c.rect(0,0,10,10),c.rect(2,2,6,6),c.textBaseline="alphabetic",c.fillStyle="#ff6600",c.fillRect(32,1,62,20),c.fillStyle="#006699",c.fillText("Cwwm aa fjorddbank glbyphs veext qtuiz, 😃",2,15),c.fillStyle="rgba(102, 204, 0, 0.2)",c.font="18pt Arial",c.fillText("Cwwm aa fjorddbank glbyphs veext qtuiz, 😃",4,45),c.fillStyle="rgb(255,0,255)",r.txts=(new Date).getTime();var s=16,u=s,d=s;c.beginPath(),c.arc(u,d,s,0,2*Math.PI,!0),c.closePath(),c.fill(),u=32,d=s,c.fillStyle="rgb(0,255,255)",c.beginPath(),c.arc(u,d,s,0,2*Math.PI,!0),c.closePath(),c.fill(),u=24,d=32,c.fillStyle="rgb(255,255,0)",c.beginPath(),c.arc(u,d,s,0,2*Math.PI,!0),c.closePath(),c.fill(),u=24,d=24,c.fillStyle="rgb(255,0,255)",c.arc(u,d,24,0,2*Math.PI,!0),c.arc(u,d,8,0,2*Math.PI,!0),c.fill(),r.circlet=(new Date).getTime();c.beginPath(),c.textBaseline="top",c.font="14px Arial",c.fillStyle="#000000",c.closePath();for(var h="",g=["cpi","br","mo","pr","pl","sh","sw","hh"],v=0;v<g.length;v++){h=e[g[v]]||"",c.fillText(h,0,15*(v+1))}r.fixedt=(new Date).getTime();var p="";c.draw(!1,(function(){n.canvasToTempFilePath({canvasId:f,x:0,y:0,width:100,height:100,destWidth:100,destHeight:100,fileType:"png",success:function(t){try{r.drawt=(new Date).getTime();var a=n.getFileSystemManager().readFileSync(t.tempFilePath,"base64");p=l.hexMD5(a),r.md5t=(new Date).getTime(),e.cavt=r,i&&i(p)}catch(t){i&&i("")}},fail:function(){i&&i("")},complete:function(t){o&&o(t)}})}))}(t,t.deviceInfo,(function(n){w({ci:n},t),e&&e()})):e&&e()}function S(t){return w({vid:n.getAccountInfoSync().miniProgram.appId},t),Promise.all([s(t),u(t),d(t),h(t)])}var y=function(t,e,n,i){this._data={canvasId:n,openid:t,unionId:e},this._dom={ctx:i}};function w(n,i){"object"===e(n)&&(i.deviceInfo=t(t({},i.deviceInfo),n))}y.prototype={init:function(){var t=(new Date).getTime();this.deviceInfo={},w({sv:"1.1.2.6",clist:t,bk:o.bizKey,unionId:this._data.unionId,cliet:t,oid:this._data.openid,mpt:1},this)},getToken:function(t){var e=this;S(e).then((function(n){w({cliet:(new Date).getTime()},e),o.canvasOff?v(p,e,t):m(e,(function(){v(p,e,t)}))}))}},module.exports={config:function(t,e){i.canvasId="fbfd3ec3c4ab4213b9a09b5c5e769ceb",o.canvasOff=e.canvasOff,o.bizKey=e.bizKey,o.inDev=e.inDev,e.canvasOff||(i.ctx=n.createCanvasContext(i.canvasId,t))},init:function(t){i.openid=t.openid,i.unionId=t.unionId,i.codeOff=t.codeOff,(a=new y(i.openid,i.unionId,i.canvasId,i.ctx)).init()},getEid:function(t){var e=n.getStorageSync("_we_tk")||n.getStorageSync("tk"),i=(new Date).getTime(),r=n.getStorageSync("oldTime");return e?(t({tk:e}),r&&i-r>o.expireTime&&a.getToken(""),e):a&&a.getToken(t)},tkWorker:y}; 
 			}); 
		define("utils/handelRisk/getJsToken.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getGiasJsToken=exports.fmInit=void 0;var e=require("./fm.min-1.1.2.6"),o=(exports.fmInit=function(o){var n=arguments.length>1&&void 0!==arguments[1]&&arguments[1];e.config(o,{bizKey:"bce044c839bb9eb811aad5af18a629e199da4e13",canvasOff:n});var t=wx.getStorageSync("union_wx_openId")||"";e.init({openid:t,codeOff:!!t})},"");exports.getGiasJsToken=function(){return o?Promise.resolve(o):new Promise((function(n,t){try{e.getEid((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("设备指纹token获取结果---：",e);var t={jsToken:e.tk};o=t,n(t)}))}catch(e){console.log("error:获取失败eid token---",e),n({})}}))}; 
 			}); 
		define("utils/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isJDPGApp=exports.isJFApp=exports.isJDLiteApp=exports.isMXXQ=exports.isJDMini=exports.isHarmony=exports.isJDApp=exports.UnionJumpUtil=void 0;var e,t=u(require("../npm/babel-runtime/regenerator/index.js")),n=(e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function o(r,i){try{var u=t[r](i),s=u.value}catch(r){return void n(r)}if(!u.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}(t.default.mark((function e(n,i,u,s){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{n&&a.navigate().toProduct(n,o.default)}catch(e){(0,r.CouponWares_GoProductDetailException)({error:e}),console.log("Turbo Console Log: goProductDetail -> error",e)}case 1:case"end":return e.stop()}}),e,this)}))),function(t,n,o,r){return e.apply(this,arguments)}),o=u((exports.loadScript=y,exports.loadScriptJDApp=function(e){return y("//wq.360buyimg.com/js/common/dest/m_common_merge.min.js?ad_od=1",e)},exports.onGetDeviceInfo=P,require("../npm/@tarojs/taro-weapp/index.js"))),r=require("./draSend.js"),i=require("./envUtil.weapp.js");function u(e){return e&&e.__esModule?e:{default:e}}var s=require("./addSign.js").default,a=exports.UnionJumpUtil={},c=(exports.UnionJumpUtil=a=require("../index.js"),navigator?navigator.userAgent:"");function p(){return"wq"===a.userCustomEnv()?1:2}function d(){return a.userCustomEnv()?a.userCustomEnv():"mp"}function l(e){return e.slice(e.indexOf("?"),e.indexOf("#"))}function g(e){return e=new RegExp("(^|&)"+e+"=([^&]*)(&|$)","i"),null!=(e=l(o.default.getStorageSync("landingpage")).substr(1).match(e))?unescape(e[2]):""}g("jdunion_env");var m=function(){return g("utm_campaign").split("_")[1]},f=function(e,t){var n="",o=m(),r=g("d")||h();n="wq"===d()&&"1002345688"!==o&&"1002758279"!==o?"4"===t?"https://kpl.m.jd.com/product?wareId="+e:"https://item.m.jd.com/product/"+e+".html?PTAG=17047.12.1&from=cps&d="+r:x?"https://free.jd.com/static/cpsCb.html?sku="+e:"https://item.m.jd.com/product/"+e+".html?PTAG=17051.5.1&from=cps&d="+r;return"1001550459"!==o&&"1001550615"!==o||(n+="&"+(g("source_type")?"source_type=":"sourceType=")+"unionvideo"),n},h=function(){var e=window.location.href;if(/u.jd.com/.test(e))return e.substr(17)},v=function(e){var t=document.getElementsByClassName("topTip")[0];t.querySelector("span").innerText=e,t.style.display="block",setTimeout((function(){t.style.display="none"}),2e3)},x=(exports.isJDApp=/^jdapp/i.test(c),exports.isHarmony=/harmony/i.test(c),exports.isJDMini=/^jdmini/i.test(c),exports.isMXXQ=/MXXQAPP/i.test(c));exports.isJDLiteApp=/^jdltapp/i.test(c),exports.isJFApp=/JXJ\/\d/.test(c),exports.isJDPGApp=/^jdpingou/i.test(c);function y(e,t){try{var n=document.createElement("script");n.readyState?n.onreadystatechange=function(){"loaded"!==n.readyState&&"complete"!==n.readyState||(n.onreadystatechange=null,t())}:n.onload=function(){t()},n.src=e,document.getElementsByTagName("head")[0].appendChild(n)}catch(e){console.log("error: ",e)}}function w(e){var t,n=[];for(t in e)n.push(t+"="+encodeURIComponent(e[t]));return n.join("&")}function P(){return(0,i.getGiasJsToken)().then((function(e){return(0,i.getDeviceInfoJD)().then((function(t){return console.log("deviceInfo:---- ",t),Promise.resolve({fpInfo:e,deviceInfo:t})})).catch((function(t){return Promise.resolve({fpInfo:e,deviceInfo:{}})}))}))}var S=function(e){try{var t=e.headers,n=(console.log("resHeader",t),{headerMsg:t.get("X-API-Error-Message"),requestId:t.get("X-API-Request-Id"),statusCode:e.status,signMsg:t.get("X-API-Sign-Message"),signMill:t.get("X-API-Sign-Millis"),crawler:t.get("X-API-Crawler"),scene:t.get("X-API-SCENE-L"),url:e.url,statusText:e.statusText});console.log("errorObj",n),(0,r.CouponWares_FailRequest)({err:JSON.stringify(n)})}catch(e){}};exports.default={autoScale:function(){var e=600<document.body.clientWidth?600:document.body.clientWidth;document.querySelector("html").setAttribute("style","font-size:"+100*e/375+"px")},fetch:function(e,t,n){var r=4<arguments.length&&void 0!==arguments[4]?arguments[4]:"",u=(new Date).getTime(),c=i.isWeapp?"https://api.m.jd.com/api":"'https://api.m.jd.com/api'";return P().then((function(i){var l=i.fpInfo,g=(i=i.deviceInfo,void 0===(g=l.jsToken)?"":g),m=l.fp,f=(l=void 0===(l=l.sdkToken)?"":l,void 0===(f=i.uuid)?"":f),h=void 0===(h=i.oaid)?"":h,v=void 0===(v=i.idfa)?"":v;i=void 0===(i=i.aid)?"":i,"getUnionGiftCoupon"===e&&(t.fp=void 0===m?"-1":m),m=r+"functionId="+e+"&appid=u_coupon_mp&client=wh5&clientVersion=1.0.0&body="+encodeURIComponent(JSON.stringify(t))+"&loginType="+p()+("wq"===d()?"&loginWQBiz=union_promotion":"")+"&_t="+u,g&&(m=m+"&x-api-eid-token="+g),g=w({uuid:f,oaid:h,aid:i,ext:JSON.stringify({idfa:v,sdkToken:l||""})}),c=c+"?"+(m=g?m+"&"+g:m),f="",h="",i="";try{i=a.getLog().getJda(),f=o.default.requirePlugin("loginPlugin").getStorageSync("jdlogin_pt_key"),h=o.default.requirePlugin("loginPlugin").getStorageSync("jdlogin_pt_pin")}catch(i){console.log("JDU: error",i)}function x(){return o.default.request({url:c,header:{Cookie:"pt_pin="+encodeURIComponent(P)+";pt_key="+y+";__jda="+j+";unpl="+_+";wq_auth_token="+a.getAuthToken()}}).then((function(e){return new Promise((function(t,n){200!==e.status&&S(e),t(e.data)}))}))}var y=f||"",P=h||"",_=o.default.getStorageSync("unpl")||"",j=i||o.default.getStorageSync("__jda")||"";return n?s(e,t).then((function(e){return e&&(c=c+"&h5st="+encodeURIComponent(e)),x()})).catch((function(){})):x()}))},showMsgAndJumpSku:function(e,t,n){v(e),setTimeout((function(){location.href=f(t)}),2e3)},getCookie:function(e){return""},getParam:function(){var e={},t=location.search;return t.length<=1||t.substr(1).split("&").forEach((function(t){(t=t.match(/([^=]+)=(.*)/))&&3===t.length&&(e[t[1]]=t[2])})),e},getQueryString:g,getDparam:h,getSkuUrl:f,getEnv:d,getPlatform:function(){return 5},isWeChat:function(){return/MicroMessenger/i.test(c)},showError:v,login:function(e){},imgHeader:"https://img12.360buyimg.com/cms/",dateFormat:function(e){var t=(e=new Date(Number(e))).getFullYear(),n=e.getMonth()+1;return t+"."+(9<n?n:"0"+n)+"."+(9<(e=e.getDate())?e:"0"+e)},getImageUrl:function(e){return"https://img12.360buyimg.com/cms/"+e},goProductDetail:n,throttle:function(e,t){var n=void 0,o=void 0;return function(r){var i=arguments,u=+new Date;n&&u<n+t?(clearTimeout(o),o=setTimeout((function(){n=u}),t)):(n=u,e.apply(this,i))}},isWxMp:function(){return new Promise((function(e,t){-1!==c.toLocaleLowerCase().indexOf("micromessenger")&&wx&&wx.miniProgram&&wx.miniProgram.getEnv?wx.miniProgram.getEnv((function(n){(n.miniprogram?e:t)()})):t()}))},getPathName:function(){return window.location.pathname},getUrlSearch:l,getUnionId:m,timestampFormat:function(e,t){var n,o={"M+":(e=new Date(e)).getMonth()+1,"d+":e.getDate(),"h+":e.getHours(),"m+":e.getMinutes(),"s+":e.getSeconds(),"q+":Math.floor((e.getMonth()+3)/3),S:e.getMilliseconds()};for(n in/(y+)/.test(t)&&(t=t.replace(RegExp.$1,(e.getFullYear()+"").substr(4-RegExp.$1.length))),o)new RegExp("("+n+")").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?o[n]:("00"+o[n]).substr((""+o[n]).length)));return t},paramToStr:w}; 
 			}); 
		define("utils/legos.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("../@babel/runtime/helpers/Arrayincludes");var e=require("../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),n="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)};function r(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}var a="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{};function i(e){var t={exports:{}};return e(t,t.exports),t.exports}var o=function(e){var t;return e.__esModule?e:(t=Object.defineProperty({},"__esModule",{value:!0}),Object.keys(e).forEach((function(n){var r=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,r.get?r:{enumerable:!0,get:function(){return e[n]}})})),t)}(Object.freeze({__proto__:null,default:{}})),c=i((function(e,t){function r(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=63<r?String.fromCharCode(43^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}var i,c,s=[r("[JYXN"),r("tNoJ_J"),r("tOJ_J"),r("HDEHJ_"),r("tEoJ_JiR_NX"),r("XBLiR_NX"),r("HDEHJ_")],u=Function.prototype.call,h=[70,49,80,23,65,79,41,60,112,54,62,67,11,87,76,0,28,76,1,23,54,54,17,80,28,88,2,76,3,23,54,80,28,86,88,4,23,88,5,38,20,4,80,81,13,74,71,87,80,0,9,4,2,119,83,83,91,32];function f(){var e=["AJa0DMzW","oda5odmXmLj2sNfPqW","ntaWmZm3we5eBuDh","mtm4nuvtuuTTza","otK1oteWmezfDwLTvq","B2jQzwn0","mJm5mKjYv21jtq","Aw5PDa","otDMrvvlzgy","tMf0AxzLignYExb0BYbTB2r1BguGy291BgqGBM90igjLihvZzwqGDg8Gz2v0ihnLy3vYzsbYyw5KB20GBNvTyMvYlG","C3rYAw5N","ntrQBfLhu3m","Dg9tDhjPBMC","twfSzM9YBwvKifvurI04igrHDge","mti1ntjtr2HVy3i","mJm2nti4ENrxAxjz","nZG1otK2nenHs255DW"];return(f=function(){return e})()}function l(e,t){var n=f();return(l=function(t,r){var a=n[t-=107],i=(t=(void 0===l.cgQuBL&&(l.ERfqLm=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,l.cgQuBL=!0),t+n[0].substring(0,2)),e[t]);return i?a=i:(a=l.ERfqLm(a),e[t]=a),a})(e,t)}for(var g=l,p=f();;)try{if(572060==+parseInt(g(110))*(parseInt(g(108))/2)+parseInt(g(113))/3*(-parseInt(g(117))/4)+-parseInt(g(122))/5*(-parseInt(g(116))/6)+-parseInt(g(118))/7+parseInt(g(120))/8+parseInt(g(121))/9+parseInt(g(123))/10)break;p.push(p.shift())}catch(e){p.push(p.shift())}i=a,c=function(){var e=e||function(t){var r;if(!(r=!(r=!(r="undefined"!=typeof window&&window.crypto?window.crypto:r)&&"undefined"!=typeof window&&window.msCrypto?window.msCrypto:r)&&void 0!==a&&a.crypto?a.crypto:r))try{r=o}catch(e){}var i=Object.create||function(e){return y.prototype=e,e=new y,y.prototype=null,e},c={},f=c.lib={},g=f.Base={extend:function(e){var t=l,n=i(this);return e&&n.mixIn(e),n.hasOwnProperty(t(109))&&this.init!==n.init||(n.init=function(){n.$super.init.apply(this,arguments)}),(n.init.prototype=n).$super=this,n},create:function(){var e=this.extend();return e.init.apply(e,arguments),e},init:function(){},mixIn:function(e){var t,n=l;for(t in e)e.hasOwnProperty(t)&&(this[t]=e[t]);e.hasOwnProperty(n(114))&&(this.toString=e.toString)},clone:function(){return this.init.prototype.extend(this)}},p=f.WordArray=g.extend({init:function(e,t){e=this.words=e||[],this.sigBytes=null!=t?t:4*e.length},toString:function(e){return(e||d).stringify(this)},concat:function(e){var t=this.words,n=e.words,r=this.sigBytes,a=e.sigBytes;if(this.clamp(),r%4)for(var i=0;i<a;i++){var o=n[i>>>2]>>>24-i%4*8&255;t[r+i>>>2]|=o<<24-(r+i)%4*8}else for(i=0;i<a;i+=4)t[r+i>>>2]=n[i>>>2];return this.sigBytes+=a,this},clamp:function(){var e=this.words,n=this.sigBytes;e[n>>>2]&=4294967295<<32-n%4*8,e.length=t.ceil(n/4)},clone:function(){var e=g.clone.call(this);return e.words=this.words.slice(0),e},random:function(e){for(var t=[],n=0;n<e;n+=4)t.push(function(){var e=l;if(r){if("function"==typeof r.getRandomValues)try{return r.getRandomValues(new Uint32Array(1))[0]}catch(e){}if("function"==typeof r.randomBytes)try{return r.randomBytes(4).readInt32LE()}catch(e){}}throw new Error(e(111))}());return new p.init(t,e)}}),v=c.enc={},d=v.Hex={stringify:function(e){for(var t=e.words,n=e.sigBytes,r=[],a=0;a<n;a++){var i=t[a>>>2]>>>24-a%4*8&255;r.push((i>>>4).toString(16)),r.push((15&i).toString(16))}return r.join("")},parse:function(e){for(var t=e.length,n=[],r=0;r<t;r+=2)n[r>>>3]|=parseInt(e.substr(r,2),16)<<24-r%8*4;return new p.init(n,t/2)}};function y(){}v.Utils={toWordArray:function(t){for(var n=[],r=0;r<t.length;r++)n[r>>>2]|=t[r]<<24-r%4*8;return e.lib.WordArray.create(n,t.length)},fromWordArray:function(e){for(var t=new Uint8Array(e.sigBytes),n=0;n<e.sigBytes;n++)t[n]=e.words[n>>>2]>>>24-n%4*8&255;return t}};var b=v.Latin1={stringify:function(e){for(var t=e.words,n=e.sigBytes,r=[],a=0;a<n;a++){var i=t[a>>>2]>>>24-a%4*8&255;r.push(String.fromCharCode(i))}return r.join("")},parse:function(e){for(var t=e.length,n=[],r=0;r<t;r++)n[r>>>2]|=(255&e.charCodeAt(r))<<24-r%4*8;return new p.init(n,t)}},k=v.Utf8={stringify:function(e){var t=l;try{return decodeURIComponent(escape(b.stringify(e)))}catch(e){throw new Error(t(115))}},parse:function(e){return b.parse(unescape(encodeURIComponent(e)))}},m=f.BufferedBlockAlgorithm=g.extend({reset:function(){this._data=new p.init,this._nDataBytes=0},_append:function(e){for(var t,r,a=u,i=h,o=[],c=0;;)switch(i[c++]){case 17:e=o[o.length-1];break;case 20:o[o.length-2][s[i[c++]]]=o[o.length-1],o[o.length-2]=o[o.length-1],o.length--;break;case 23:o.push(e);break;case 28:o.push(this);break;case 38:r=o.pop(),o[o.length-1]+=r;break;case 41:o.push(null);break;case 49:t=o[o.length-1];break;case 54:null!=o[o.length-2]?o[o.length-3]=a.call(o[o.length-3],o[o.length-2],o[o.length-1]):(r=o[o.length-3],o[o.length-3]=r(o[o.length-1])),o.length-=2;break;case 60:o.push(i[c++]);break;case 62:r=o.pop(),o[o.length-1]=o[o.length-1]==r;break;case 65:o[o.length-1]=n(o[o.length-1]);break;case 67:o[o.length-1]?(++c,--o.length):c+=i[c];break;case 70:o.push(l);break;case 76:o.push(o[o.length-1]),o[o.length-2]=o[o.length-2][s[i[c++]]];break;case 79:o.push(t);break;case 80:o.pop();break;case 81:return;case 86:o.push(o[o.length-1]);break;case 87:o.push(k);break;case 88:o[o.length-1]=o[o.length-1][s[i[c++]]]}},_process:function(e){var n,r=this._data,a=r.words,i=r.sigBytes,o=this.blockSize,c=i/(4*o),s=(e?t.ceil(c):t.max((0|c)-this._minBufferSize,0))*o;e=t.min(4*s,i);if(s){for(var u=0;u<s;u+=o)this._doProcessBlock(a,u);n=a.splice(0,s),r.sigBytes-=e}return new p.init(n,e)},_eData:function(e){for(var t,n=u,r=h,a=[],i=44;;)switch(r[i++]){case 2:a.push(r[i++]);break;case 4:a.push(null);break;case 9:a.push(t);break;case 13:a.push(l);break;case 32:return;case 71:a.pop();break;case 74:t=a[a.length-1];break;case 80:a.push(a[a.length-1]),a[a.length-2]=a[a.length-2][s[6+r[i++]]];break;case 83:null!=a[a.length-2]?a[a.length-3]=n.call(a[a.length-3],a[a.length-2],a[a.length-1]):a[a.length-3]=(0,a[a.length-3])(a[a.length-1]),a.length-=2;break;case 87:a.push(e);break;case 91:return a.pop()}},clone:function(){var e=g.clone.call(this);return e._data=this._data.clone(),e},_minBufferSize:0}),C=(f.Hasher=m.extend({cfg:g.extend(),init:function(e){this.cfg=this.cfg.extend(e),this.reset()},reset:function(){m.reset.call(this),this._doReset()},update:function(e){return this._append(e),this._process(),this},finalize:function(e){return e&&this._append(e),this._doFinalize()},blockSize:16,_createHelper:function(e){return function(t,n){return new e.init(n).finalize(t)}},_createHmacHelper:function(e){return function(t,n){return new C.HMAC.init(e,n).finalize(t)}}}),c.algo={});return c}(Math);return e},"object"===l(107)?e.exports=c():i.CryptoJS=c()})),s=i((function(e,t){var n;e.exports=(n=c,function(e){var t=n,r=(i=t.lib).WordArray,a=i.Hasher,i=t.algo,o=[],c=[];function s(e){return 4294967296*(e-(0|e))|0}for(var u=2,h=0;h<64;)!function(t){for(var n=e.sqrt(t),r=2;r<=n;r++)if(!(t%r))return;return 1}(u)||(h<8&&(o[h]=s(e.pow(u,.5))),c[h]=s(e.pow(u,.3333333333333333)),h++),u++;var f=[];i=i.SHA256=a.extend({_doReset:function(){this._hash=new r.init(o.slice(0))},_doProcessBlock:function(e,t){for(var n=this._hash.words,r=n[0],a=n[1],i=n[2],o=n[3],s=n[4],u=n[5],h=n[6],l=n[7],g=0;g<64;g++){f[g]=g<16?0|e[t+g]:(((p=f[g-15])<<25|p>>>7)^(p<<14|p>>>18)^p>>>3)+f[g-7]+(((p=f[g-2])<<15|p>>>17)^(p<<13|p>>>19)^p>>>10)+f[g-16];var p=r&a^r&i^a&i,v=l+((s<<26|s>>>6)^(s<<21|s>>>11)^(s<<7|s>>>25))+(s&u^~s&h)+c[g]+f[g];l=h,h=u,u=s,s=o+v|0,o=i,i=a,a=r,r=v+(((r<<30|r>>>2)^(r<<19|r>>>13)^(r<<10|r>>>22))+p)|0}n[0]=n[0]+r|0,n[1]=n[1]+a|0,n[2]=n[2]+i|0,n[3]=n[3]+o|0,n[4]=n[4]+s|0,n[5]=n[5]+u|0,n[6]=n[6]+h|0,n[7]=n[7]+l|0},_doFinalize:function(){var t=this._data,n=t.words,r=8*this._nDataBytes,a=8*t.sigBytes;return n[a>>>5]|=128<<24-a%32,n[14+(64+a>>>9<<4)]=e.floor(r/4294967296),n[15+(64+a>>>9<<4)]=r,t.sigBytes=4*n.length,this._process(),this._hash},clone:function(){var e=a.clone.call(this);return e._hash=this._hash.clone(),e}});t.SHA256=a._createHelper(i),t.HmacSHA256=a._createHmacHelper(i)}(Math),n.SHA256)})),u=(i((function(e,t){function r(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=63<r?String.fromCharCode(6^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}var i,o,s=[r("ohor"),r("Yngunct"),r("vgtuc"),r("cMc#y"),r("djiemUo|c"),r("uoaD#yrcu"),r("`ohgjo|c"),r("ejgkv"),r("ejihc"),r("YiMc#y"),r("YoMc#y"),r("qitbu"),r("tcucr"),r("uvjor"),"",r("ujoec"),"pop",r("engtEibcGr"),r("`tikEngtEibc"),r("vsun"),r("eihegr"),r("lioh")],u=Function.prototype.call,h=[83,65,46,92,88,67,0,90,54,20,1,39,46,70,14,68,60,44,421,33,91,31,11,26,48,2,92,48,3,70,33,33,57,46,88,67,4,64,46,25,44,-8504,44,-4077,93,44,12585,93,41,37,46,70,67,5,23,63,31,7,88,48,6,70,33,57,46,70,48,7,52,46,92,70,48,8,52,20,9,87,46,92,70,48,8,52,20,10,17,46,96,67,11,50,46,66,67,11,34,46,44,-9664,44,7051,93,44,2613,93,75,46,29,33,56,89,99,79,44,1258651001,44,-414417502,93,44,705323329,93,10,84,46,8,89,99,79,44,228610199,44,484626574,93,44,196285713,93,10,84,46,2,46,89,25,27,21,-36,96,66,23,20,5,20,5,46,92,48,12,52,46,86,18,44,0,13,1,58,36,74,70,44,2,26,8991,26,-271,14,26,-8720,14,26,1390,26,6672,14,26,-8058,14,35,52,74,70,44,2,26,-9137,26,7288,14,26,1853,14,58,92,74,37,0,90,74,33,40,86,44,3,1,44,4,26,-5472,26,-8938,14,26,14410,14,58,71,74,99,44,5,26,3627,26,5203,14,26,-8672,14,53,80,58,42,74,62,44,6,91,58,74,86,93,26,8416,26,-8319,14,26,-97,14,41,30,-51,62,44,7,84,58,90,74,62,44,8,13,1,58,89,11];function f(){var e=["ntG1tKnurwrP","C3rYAw5N","mte5nJyWmwHNvhbouq","mtyXndK5nLffrwPzAa","ndi0mdKWwvP1Denm","ntiWnJHyDLfOu2K","B2jQzwn0","mZq2mtaWntjfv3fhzue","mtfTqvLlzum","mta0rgjXv2Xp","mJfsruPdwKq","otzSAMPuyMm","mJGWodq3D3Hvtxnw","lI9JB3jL","mtqXnZqWr0ThvMfy"];return(f=function(){return e})()}function l(e,t){var n=f();return(l=function(t,r){var a=n[t-=419],i=(t=(void 0===l.rcnpFb&&(l.pHkSTD=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,l.rcnpFb=!0),t+n[0].substring(0,2)),e[t]);return i?a=i:(a=l.pHkSTD(a),e[t]=a),a})(e,t)}for(var g=l,p=f();;)try{if(694814==+parseInt(g(422))+parseInt(g(425))/2*(-parseInt(g(430))/3)+-parseInt(g(423))/4+-parseInt(g(424))/5*(parseInt(g(431))/6)+-parseInt(g(432))/7*(parseInt(g(429))/8)+parseInt(g(420))/9*(-parseInt(g(419))/10)+parseInt(g(428))/11*(parseInt(g(427))/12))break;p.push(p.shift())}catch(e){p.push(p.shift())}i=a,o=function(e){var t=e.lib.Base,r=e.enc.Utf8;e.algo.HMAC=t.extend({init:function(e,t){for(var a,i,o,c,f,g,p,v,d,y=u,b=h,k=[],m=0;;)switch(b[m++]){case 2:k.push(v++);break;case 8:k.push(p);break;case 10:d=k.pop(),k[k.length-1]^=d;break;case 14:k[k.length-1]=n(k[k.length-1]);break;case 17:f=k[k.length-1];break;case 20:k[k.length-2][s[b[m++]]]=k[k.length-1],k[k.length-2]=k[k.length-1],k.length--;break;case 21:k.pop()?m+=b[m]:++m;break;case 23:k.push(o);break;case 25:k.push(i);break;case 26:k.push(r);break;case 27:d=k.pop(),k[k.length-1]=k[k.length-1]<d;break;case 29:m+=b[m];break;case 31:k[k.length-1]?(++m,--k.length):m+=b[m];break;case 33:null!=k[k.length-2]?k[k.length-3]=y.call(k[k.length-3],k[k.length-2],k[k.length-1]):k[k.length-3]=(d=k[k.length-3])(k[k.length-1]),k.length-=2;break;case 34:p=k[k.length-1];break;case 37:o=k[k.length-1];break;case 39:e=k[k.length-1];break;case 41:d=k.pop(),k[k.length-1]*=d;break;case 44:k.push(b[m++]);break;case 46:k.pop();break;case 48:k.push(k[k.length-1]),k[k.length-2]=k[k.length-2][s[b[m++]]];break;case 50:g=k[k.length-1];break;case 52:null!=k[k.length-1]?k[k.length-2]=y.call(k[k.length-2],k[k.length-1]):k[k.length-2]=(d=k[k.length-2])(),k.length--;break;case 54:k[k.length-2]=new k[k.length-2],--k.length;break;case 56:k.push(g);break;case 57:t=k[k.length-1];break;case 60:k.push(null);break;case 63:d=k.pop(),k[k.length-1]=d<k[k.length-1];break;case 64:i=k[k.length-1];break;case 65:a=k[k.length-1];break;case 66:k.push(f);break;case 67:k[k.length-1]=k[k.length-1][s[b[m++]]];break;case 68:k.push(a);break;case 70:k.push(t);break;case 75:v=k[k.length-1];break;case 79:k[k.length-2]=k[k.length-2][k[k.length-1]],k.length--;break;case 83:k.push(l);break;case 84:k[k.length-3][k[k.length-2]]=k[k.length-1],k[k.length-3]=k[k.length-1],k.length-=2;break;case 86:return;case 87:c=k[k.length-1];break;case 88:k.push(e);break;case 89:k.push(v);break;case 90:k.push(void 0);break;case 91:d=k.pop(),k[k.length-1]=k[k.length-1]==d;break;case 92:k.push(this);break;case 93:d=k.pop(),k[k.length-1]+=d;break;case 96:k.push(c);break;case 99:k.push(k[k.length-2]),k.push(k[k.length-2])}},reset:function(){var e=this._hasher;e.reset(),e.update(this._iKey)},update:function(e){return this._hasher.update(e),this},eKey:function(e){for(var t,n,r,a,i,o,c,f=u,l=h,g=[],p=161;;)switch(l[p++]){case 1:null!=g[g.length-1]?g[g.length-2]=f.call(g[g.length-2],g[g.length-1]):g[g.length-2]=(c=g[g.length-2])(),g.length--;break;case 11:return;case 13:g.push(s[13+l[p++]]);break;case 14:c=g.pop(),g[g.length-1]+=c;break;case 18:g.push(e);break;case 26:g.push(l[p++]);break;case 30:g.pop()?p+=l[p]:++p;break;case 33:p+=l[p];break;case 35:g[g.length-4]=f.call(g[g.length-4],g[g.length-3],g[g.length-2],g[g.length-1]),g.length-=3;break;case 36:t=g[g.length-1];break;case 37:g.push(new Array(l[p++]));break;case 41:c=g.pop(),g[g.length-1]=c<g[g.length-1];break;case 42:o=g[g.length-1];break;case 44:g.push(g[g.length-1]),g[g.length-2]=g[g.length-2][s[13+l[p++]]];break;case 52:n=g[g.length-1];break;case 53:g.push(i);break;case 58:null!=g[g.length-2]?g[g.length-3]=f.call(g[g.length-3],g[g.length-2],g[g.length-1]):g[g.length-3]=(c=g[g.length-3])(g[g.length-1]),g.length-=2;break;case 62:g.push(a);break;case 70:g.push(t);break;case 71:i=g[g.length-1];break;case 74:g.pop();break;case 80:c=g.pop(),g[g.length-1]-=c;break;case 84:g.push(r);break;case 86:g.push(n);break;case 89:return g.pop();case 90:a=g[g.length-1];break;case 91:g.push(o);break;case 92:r=g[g.length-1];break;case 93:g[g.length-1]=g[g.length-1].length;break;case 99:g.push(String)}},finalize:function(e){var t=this._hasher;e=t.finalize(e);return t.reset(),t.finalize(this._oKey.clone().concat(e))}})},"object"===l(426)?e.exports=o(c):o(i.CryptoJS)})),i((function(e,t){e.exports=c.HmacSHA256}))),h=i((function(e,t){function n(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=63<r?String.fromCharCode(37^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}var r,i,o=[n("IDVQlKA@]jC"),n("VPGVQW"),n("FJKFDQ")],s=Function.prototype.call,u=[75,62,80,91,70,0,13,23,32,221,74,74,52,80,37,32,-2259,32,-9702,94,32,11961,94,55,71,12,91,70,1,13,23,32,221,74,78,74,50,91,70,2,13,23,32,220,74,74,50,93];function h(){var e=["mZiXntiYwvr4uKHl","ndC5mtu2mfnxrNL1Dq","mJe5nJu0oxHzDNj6tW","AJa0DMzW","zw52q29SBgvJDa","B2jQzwn0","mteXotC1mNL1B21MyW","mJK3mtG5mKHcyMznBW","lI9JB3jL","ndC5nZeWoen3r1H1wa","nJyWoty2ELbluKLs"];return(h=function(){return e})()}function f(e,t){var n=h();return(f=function(t,r){var a=n[t-=213],i=(t=(void 0===f.PmGMQp&&(f.gAdugS=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,f.PmGMQp=!0),t+n[0].substring(0,2)),e[t]);return i?a=i:(a=f.gAdugS(a),e[t]=a),a})(e,t)}for(var l=f,g=h();;)try{if(626467==-parseInt(l(217))+-parseInt(l(223))/2+parseInt(l(219))/3+parseInt(l(215))/4+-parseInt(l(218))/5+parseInt(l(216))/6+parseInt(l(213))/7)break;g.push(g.shift())}catch(e){g.push(g.shift())}r=a,i=function(e){for(var t=Math,n=e,r=(i=n.lib).WordArray,a=i.Hasher,i=n.algo,c=[],h=0;h<64;h++)c[h]=4294967296*t.abs(t.sin(h+1))|0;function l(e,t,n,r,a,i,o){return((e=e+(t&n|~t&r)+a+o)<<i|e>>>32-i)+t}function g(e,t,n,r,a,i,o){return((e=e+(t&r|n&~r)+a+o)<<i|e>>>32-i)+t}function p(e,t,n,r,a,i,o){return((e=e+(t^n^r)+a+o)<<i|e>>>32-i)+t}function v(e,t,n,r,a,i,o){return((e=e+(n^(t|~r))+a+o)<<i|e>>>32-i)+t}return i=i.MD5=a.extend({_doReset:function(){this._hash=new r.init([1732584193,4023233417,2562383102,271733878])},_doProcessBlock:function(e,t){for(var n=0;n<16;n++){var r=t+n,a=e[r];e[r]=16711935&(a<<8|a>>>24)|4278255360&(a<<24|a>>>8)}var i=this._hash.words,o=e[t+0],s=e[t+1],u=e[t+2],h=e[t+3],f=e[t+4],d=e[t+5],y=e[t+6],b=e[t+7],k=e[t+8],m=e[t+9],C=e[t+10],w=e[t+11],_=e[t+12],B=e[t+13],x=e[t+14],z=e[t+15],A=l(i[0],S=i[1],I=i[2],D=i[3],o,7,c[0]),D=l(D,A,S,I,s,12,c[1]),I=l(I,D,A,S,u,17,c[2]),S=l(S,I,D,A,h,22,c[3]);A=l(A,S,I,D,f,7,c[4]),D=l(D,A,S,I,d,12,c[5]),I=l(I,D,A,S,y,17,c[6]),S=l(S,I,D,A,b,22,c[7]),A=l(A,S,I,D,k,7,c[8]),D=l(D,A,S,I,m,12,c[9]),I=l(I,D,A,S,C,17,c[10]),S=l(S,I,D,A,w,22,c[11]),A=l(A,S,I,D,_,7,c[12]),D=l(D,A,S,I,B,12,c[13]),I=l(I,D,A,S,x,17,c[14]),A=g(A,S=l(S,I,D,A,z,22,c[15]),I,D,s,5,c[16]),D=g(D,A,S,I,y,9,c[17]),I=g(I,D,A,S,w,14,c[18]),S=g(S,I,D,A,o,20,c[19]),A=g(A,S,I,D,d,5,c[20]),D=g(D,A,S,I,C,9,c[21]),I=g(I,D,A,S,z,14,c[22]),S=g(S,I,D,A,f,20,c[23]),A=g(A,S,I,D,m,5,c[24]),D=g(D,A,S,I,x,9,c[25]),I=g(I,D,A,S,h,14,c[26]),S=g(S,I,D,A,k,20,c[27]),A=g(A,S,I,D,B,5,c[28]),D=g(D,A,S,I,u,9,c[29]),I=g(I,D,A,S,b,14,c[30]),A=p(A,S=g(S,I,D,A,_,20,c[31]),I,D,d,4,c[32]),D=p(D,A,S,I,k,11,c[33]),I=p(I,D,A,S,w,16,c[34]),S=p(S,I,D,A,x,23,c[35]),A=p(A,S,I,D,s,4,c[36]),D=p(D,A,S,I,f,11,c[37]),I=p(I,D,A,S,b,16,c[38]),S=p(S,I,D,A,C,23,c[39]),A=p(A,S,I,D,B,4,c[40]),D=p(D,A,S,I,o,11,c[41]),I=p(I,D,A,S,h,16,c[42]),S=p(S,I,D,A,y,23,c[43]),A=p(A,S,I,D,m,4,c[44]),D=p(D,A,S,I,_,11,c[45]),I=p(I,D,A,S,z,16,c[46]),A=v(A,S=p(S,I,D,A,u,23,c[47]),I,D,o,6,c[48]),D=v(D,A,S,I,b,10,c[49]),I=v(I,D,A,S,x,15,c[50]),S=v(S,I,D,A,d,21,c[51]),A=v(A,S,I,D,_,6,c[52]),D=v(D,A,S,I,h,10,c[53]),I=v(I,D,A,S,C,15,c[54]),S=v(S,I,D,A,s,21,c[55]),A=v(A,S,I,D,k,6,c[56]),D=v(D,A,S,I,z,10,c[57]),I=v(I,D,A,S,y,15,c[58]),S=v(S,I,D,A,B,21,c[59]),A=v(A,S,I,D,f,6,c[60]),D=v(D,A,S,I,w,10,c[61]),I=v(I,D,A,S,u,15,c[62]),S=v(S,I,D,A,m,21,c[63]),i[0]=i[0]+A|0,i[1]=i[1]+S|0,i[2]=i[2]+I|0,i[3]=i[3]+D|0},_doFinalize:function(){var e=this._data,n=e.words,r=8*this._nDataBytes,a=8*e.sigBytes,i=(n[a>>>5]|=128<<24-a%32,t.floor(r/4294967296));n[15+(64+a>>>9<<4)]=16711935&(i<<8|i>>>24)|4278255360&(i<<24|i>>>8),n[14+(64+a>>>9<<4)]=16711935&(r<<8|r>>>24)|4278255360&(r<<24|r>>>8),e.sigBytes=4*(n.length+1),this._process();for(var o=(i=this._hash).words,c=0;c<4;c++){var s=o[c];o[c]=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8)}return i},_eData:function(e){for(var t,n,r,a=s,i=u,c=[],h=0;;)switch(i[h++]){case 13:c.push(t);break;case 23:c.push(null);break;case 32:c.push(i[h++]);break;case 37:c.push(n);break;case 50:return c.pop();case 52:n=c[c.length-1];break;case 55:r=c.pop(),c[c.length-1]=c[c.length-1]===r;break;case 62:t=c[c.length-1];break;case 70:c.push(c[c.length-1]),c[c.length-2]=c[c.length-2][o[i[h++]]];break;case 71:c.pop()?++h:h+=i[h];break;case 74:null!=c[c.length-2]?c[c.length-3]=a.call(c[c.length-3],c[c.length-2],c[c.length-1]):c[c.length-3]=(r=c[c.length-3])(c[c.length-1]),c.length-=2;break;case 75:c.push(f);break;case 78:c[c.length-1]=c[c.length-1].length;break;case 80:c.pop();break;case 91:c.push(e);break;case 93:return;case 94:r=c.pop(),c[c.length-1]+=r}},clone:function(){var e=a.clone.call(this);return e._hash=this._hash.clone(),e}}),n.MD5=a._createHelper(i),n.HmacMD5=a._createHmacHelper(i),e.MD5},"object"===f(222)?e.exports=i(c):i(r.CryptoJS)})),f=i((function(e,t){e.exports=c.enc.Hex})),l=i((function(e,t){e.exports=c.enc.Utf8})),g=i((function(e,t){function n(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=63<r?String.fromCharCode(35^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}var r,i,o=["enc",n("vWJOP"),n("EQLNtLQGbQQBZ"),n("POJ@F"),n("@BOO"),n("SQLWLWZSF"),n("SVPK"),n("BSSOZ"),n("WLtLQGbQQBZ"),n("TLQGP"),n("PJDaZWFP"),n("|NBS1"),n("@OBNS"),n("@KBQbW"),.75,n("QFUFQPF"),n("ILJM"),""],s=Function.prototype.call,u=[80,20,0,20,1,31,2,42,68,18,97,16,0,20,3,31,4,93,68,71,97,16,0,33,97,3,20,5,20,6,31,7,36,66,19,97,6,-5946,6,3613,27,6,2336,27,36,73,6,-3018,6,-4081,27,6,7102,27,58,38,77,97,6,-9843,6,-4662,27,6,14505,27,45,97,72,9,36,31,6,79,68,97,44,97,5,79,59,88,-12,16,0,53,97,36,73,6,-8222,6,-49,27,6,8272,27,38,24,97,72,47,3,20,5,20,6,31,7,65,36,31,3,46,6,6458,6,-6733,27,6,277,27,38,46,6,-4180,6,-7985,27,6,12166,27,27,19,19,97,46,6,-3244,6,7981,27,6,-4734,27,38,24,97,46,6,-6353,6,-1247,27,6,7600,27,10,88,-57,80,20,0,20,1,31,8,65,68,63,97,34,20,9,67,97,34,20,10,22,97,62,11,99,97,34,31,12,49,97,16,0,91,97,6,-5083,6,-4778,27,6,9861,27,50,97,72,302,75,35,6,2,87,85,6,-3483,6,-9739,27,6,13246,27,35,6,294,6,217,27,6,-507,27,58,6,-7506,6,-5091,27,6,12605,27,41,38,87,6,9291,6,2224,27,6,-11260,27,23,92,97,75,35,6,-2709,6,-2543,27,6,5253,27,27,6,-7642,6,-3893,27,6,11537,27,87,85,6,3317,6,-5190,27,6,1897,27,35,6,-7540,6,-7876,27,6,15417,27,27,6,5954,6,-9778,27,6,3828,27,58,6,-5606,6,813,27,6,4801,27,41,38,87,6,-5603,6,9978,27,6,-4120,27,23,1,97,75,35,6,-3787,6,-8138,27,6,11927,27,27,6,823,6,-7798,27,6,6977,27,87,85,6,-9090,6,-2763,27,6,11877,27,35,6,-5169,6,7370,27,6,-2199,27,27,6,-4682,6,-7798,27,6,12484,27,58,6,4835,6,4183,27,6,-9010,27,41,38,87,6,-4901,6,9426,27,6,-4270,27,23,64,97,56,6,3854,6,-313,27,6,-3525,27,7,25,6,4024,6,6070,27,6,-10086,27,7,55,47,55,43,97,6,5648,6,473,27,6,-6121,27,83,97,72,42,29,31,6,32,31,13,57,6,-6703,6,4230,27,6,2479,27,6,2678,6,-9683,27,6,7008,27,4,38,41,87,6,-258,6,-1393,27,6,1714,27,23,68,68,97,9,97,4,6,-2473,6,2466,27,6,11,27,59,11,18,35,4,6,-3233,6,-4723,27,6,7956,27,90,14,27,41,27,76,59,88,-71,35,6,3,27,50,97,35,76,59,88,-305,16,0,26,97,6,-6365,6,4249,27,6,2116,27,82,97,72,41,3,20,5,20,6,31,7,94,29,31,3,39,39,6,-4246,6,4336,27,6,-86,27,27,19,31,15,49,19,97,39,6,4988,6,3626,27,6,-8610,27,27,82,97,39,29,73,59,88,-45,94,31,16,90,17,68,12,8];function h(e,t){var n=f();return(h=function(t,r){var a=n[t-=176],i=(t=(void 0===h.IaUhLp&&(h.NqjHYQ=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,h.IaUhLp=!0),t+n[0].substring(0,2)),e[t]);return i?a=i:(a=h.NqjHYQ(a),e[t]=a),a})(e,t)}function f(){var e=["mtCXEwzxwwHt","m3fks0vwyG","otq0mJaWyKDXA0zJ","B2jQzwn0","qujdrevgr0HjsKTmtu5puffsu1rvvLDywvPHyMnKzwzNAgLQA2XTBM9WCxjZDhv2D3H5EJaXmJm0nty3odKRlZ0","ndy5mde0nZbpEuDcwgC","mtftug15Au8","n2fWqujUBq","mJaYota3nMDftK1cDq","nteXnJi0CMHkz25t","ndyYnta1Chngu051","v1zvvfnsuvbptK1ms0PjseDgrurdqKeTxZK4nZy1ndmYmtb6ExH3DNv0C3jXCg9UBwXRAMLOz2zLzgnIyvPzwa","mZi1ndy0nLroDwXptq","lI9JB3jL","mtuYndK5nuzdt0j4ra"];return(f=function(){return e})()}for(var l=h,g=f();;)try{if(914507==-parseInt(l(184))+parseInt(l(182))/2*(-parseInt(l(190))/3)+-parseInt(l(176))/4+-parseInt(l(188))/5+-parseInt(l(186))/6*(parseInt(l(181))/7)+parseInt(l(183))/8*(-parseInt(l(189))/9)+parseInt(l(179))/10*(parseInt(l(180))/11))break;g.push(g.shift())}catch(e){g.push(g.shift())}r=a,i=function(e){return t=h,n=e.lib.WordArray,e.enc.Base64={stringify:function(e){var t=e.words,n=e.sigBytes,r=this._map;e.clamp();for(var a=[],i=0;i<n;i+=3)for(var o=(t[i>>>2]>>>24-i%4*8&255)<<16|(t[i+1>>>2]>>>24-(i+1)%4*8&255)<<8|t[i+2>>>2]>>>24-(i+2)%4*8&255,c=0;c<4&&i+.75*c<n;c++)a.push(r.charAt(o>>>6*(3-c)&63));var s=r.charAt(64);if(s)for(;a.length%4;)a.push(s);return a.join("")},parse:function(e){var t=e.length,r=this._map;if(!(a=this._reverseMap))for(var a=this._reverseMap=[],i=0;i<r.length;i++)a[r.charCodeAt(i)]=i;for(var o,c=r.charAt(64),s=(c&&-1!==(c=e.indexOf(c))&&(t=c),e),u=t,h=a,f=[],l=0,g=0;g<u;g++)g%4&&(o=h[s.charCodeAt(g-1)]<<g%4*2|h[s.charCodeAt(g)]>>>6-g%4*2,f[l>>>2]|=o<<24-l%4*8,l++);return n.create(f,l)},encode:function(t){for(var n,r,a,i,c,h,f,l,g,p,v,d,y,b,k,m,C,w,_,B,x,z=s,A=u,D=[],I=0;;)switch(A[I++]){case 1:k=D[D.length-1];break;case 3:D.push(Array);break;case 4:D.push(w);break;case 5:D.push(c);break;case 6:D.push(A[I++]);break;case 7:x=D.pop(),D[D.length-1]<<=x;break;case 8:return;case 9:D.push(w++);break;case 10:x=D.pop(),D[D.length-1]=D[D.length-1]>=x;break;case 11:D[D.length-1]?(++I,--D.length):I+=A[I];break;case 12:return D.pop();case 16:D.push(new Array(A[I++]));break;case 18:n=D[D.length-1];break;case 19:D[D.length-4]=z.call(D[D.length-4],D[D.length-3],D[D.length-2],D[D.length-1]),D.length-=3;break;case 20:D[D.length-1]=D[D.length-1][o[A[I++]]];break;case 22:p=D[D.length-1];break;case 23:x=D.pop(),D[D.length-1]&=x;break;case 24:f=D[D.length-1];break;case 25:D.push(k);break;case 26:_=D[D.length-1];break;case 27:x=D.pop(),D[D.length-1]+=x;break;case 29:D.push(d);break;case 31:D.push(D[D.length-1]),D[D.length-2]=D[D.length-2][o[A[I++]]];break;case 32:D.push(v);break;case 33:a=D[D.length-1];break;case 34:D.push(l);break;case 35:D.push(y);break;case 36:D.push(a);break;case 38:x=D.pop(),D[D.length-1]-=x;break;case 39:D.push(B);break;case 41:x=D.pop(),D[D.length-1]*=x;break;case 42:D.push(t);break;case 43:C=D[D.length-1];break;case 44:D.push(c++);break;case 45:c=D[D.length-1];break;case 46:D.push(f);break;case 47:D.push(m);break;case 49:null!=D[D.length-1]?D[D.length-2]=z.call(D[D.length-2],D[D.length-1]):(x=D[D.length-2],D[D.length-2]=x()),D.length--;break;case 50:y=D[D.length-1];break;case 53:h=D[D.length-1];break;case 55:x=D.pop(),D[D.length-1]|=x;break;case 56:D.push(b);break;case 57:D.push(C);break;case 58:x=D.pop(),D[D.length-1]%=x;break;case 59:x=D.pop(),D[D.length-1]=D[D.length-1]<x;break;case 62:D.push(this[o[A[I++]]]);break;case 63:l=D[D.length-1];break;case 64:m=D[D.length-1];break;case 65:D.push(h);break;case 66:D.push(r);break;case 67:g=D[D.length-1];break;case 68:null!=D[D.length-2]?D[D.length-3]=z.call(D[D.length-3],D[D.length-2],D[D.length-1]):(x=D[D.length-3],D[D.length-3]=x(D[D.length-1])),D.length-=2;break;case 71:r=D[D.length-1];break;case 72:I+=A[I];break;case 73:D[D.length-1]=D[D.length-1].length;break;case 75:D.push(g);break;case 76:D.push(p);break;case 77:i=D[D.length-1];break;case 79:D.push(i);break;case 80:D.push(e);break;case 82:B=D[D.length-1];break;case 83:w=D[D.length-1];break;case 85:D[D.length-2]=D[D.length-2][D[D.length-1]],D.length--;break;case 87:x=D.pop(),D[D.length-1]>>>=x;break;case 88:D.pop()?I+=A[I]:++I;break;case 90:D.push(o[A[I++]]);break;case 91:d=D[D.length-1];break;case 92:b=D[D.length-1];break;case 93:D.push(n);break;case 94:D.push(_);break;case 97:D.pop();break;case 99:v=D[D.length-1]}},_map1:t(185),_map:t(178)},e.enc.Base64;var t,n},"object"===h(177)?e.exports=i(c):i(r.CryptoJS)})),p=(i((function(e,t){var n,r,a,i,o;e.exports=(o=(n=e=c).lib,r=o.WordArray,a=o.Hasher,o=n.algo,i=[],o=o.SHA1=a.extend({_doReset:function(){this._hash=new r.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(e,t){for(var n=this._hash.words,r=n[0],a=n[1],o=n[2],c=n[3],s=n[4],u=0;u<80;u++){u<16?i[u]=0|e[t+u]:(h=i[u-3]^i[u-8]^i[u-14]^i[u-16],i[u]=h<<1|h>>>31);var h=(r<<5|r>>>27)+s+i[u];h+=u<20?1518500249+(a&o|~a&c):u<40?1859775393+(a^o^c):u<60?(a&o|a&c|o&c)-1894007588:(a^o^c)-899497514,s=c,c=o,o=a<<30|a>>>2,a=r,r=h}n[0]=n[0]+r|0,n[1]=n[1]+a|0,n[2]=n[2]+o|0,n[3]=n[3]+c|0,n[4]=n[4]+s|0},_doFinalize:function(){var e=this._data,t=e.words,n=8*this._nDataBytes,r=8*e.sigBytes;return t[r>>>5]|=128<<24-r%32,t[14+(64+r>>>9<<4)]=Math.floor(n/4294967296),t[15+(64+r>>>9<<4)]=n,e.sigBytes=4*t.length,this._process(),this._hash},clone:function(){var e=a.clone.call(this);return e._hash=this._hash.clone(),e}}),n.SHA1=a._createHelper(o),n.HmacSHA1=a._createHmacHelper(o),e.SHA1)})),i((function(e,t){var n,r,a,i,o,s;e.exports=(r=(i=(n=e=c).lib).Base,a=i.WordArray,o=(i=n.algo).MD5,s=i.EvpKDF=r.extend({cfg:r.extend({keySize:4,hasher:o,iterations:1}),init:function(e){this.cfg=this.cfg.extend(e)},compute:function(e,t){for(var n,r=this.cfg,i=r.hasher.create(),o=a.create(),c=o.words,s=r.keySize,u=r.iterations;c.length<s;){n&&i.update(n),n=i.update(e).finalize(t),i.reset();for(var h=1;h<u;h++)n=i.finalize(n),i.reset();o.concat(n)}return o.sigBytes=4*s,o}}),n.EvpKDF=function(e,t,n){return s.create(n).compute(e,t)},e.EvpKDF)})),i((function(e,t){function r(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=63<r?String.fromCharCode(44^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}var i,o,s=["cfg",r("ITXIBH"),r("sTJC^AaCHI"),r("IgIU"),r("sGIU"),r("^I_IX"),"enc",r("yXE@_"),r("J^CA{C^Hm^^MU"),r("_@EOI"),r("OM@@"),r("^IZI^_I"),r("#p^CXCXU#pI"),r("#pY_D"),r("M#p#p@U"),r("XC{C^Hm^^MU")],u=Function.prototype.call,h=[72,72,91,0,23,1,48,61,58,0,63,72,39,58,2,63,72,72,23,3,83,61,58,4,63,72,23,5,79,63,55,55,79,0,79,1,47,2,53,15,54,51,10,0,79,3,47,4,74,15,3,51,10,0,60,51,58,6,88,-1501,88,2722,46,88,-1220,46,50,90,51,98,65,58,47,3,27,88,7163,88,2710,46,88,-9857,46,50,88,-4762,88,4194,46,88,569,46,46,27,88,2944,88,9763,46,88,-12706,46,46,21,71,51,35,47,5,57,34,51,16,79,6,79,7,47,8,41,92,21,51,27,88,-5351,88,-7517,46,88,12884,46,50,90,51,27,88,-2119,88,8963,46,88,-6844,46,37,87,-75,55,79,0,79,1,47,9,41,15,17,73];function f(e,t){var n=l();return(f=function(t,r){var a=n[t-=311],i=(t=(void 0===f.CvIJdQ&&(f.PQBIlp=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,f.CvIJdQ=!0),t+n[0].substring(0,2)),e[t]);return i?a=i:(a=f.PQBIlp(a),e[t]=a),a})(e,t)}function l(){var e=["C3rYAw5N","lI9JB3jL","mJK5odK3neLtvLDZBG","mtbwzgLQCvK","mtuXmZG2ouzcELLVBq","mteXowrftLDNqq","B2jQzwn0","mti3nta5m2T1seDWrq","ndG1nJe1nKHzrgrOCa","mteWBeznq1LO","odm4otzOB2vku2W","mtqWtLbewwTv","mtqWmtqZmdHvwMHbquG","lI9LDNbRzgy","otu4nfHVDxfQBq","zMX1C2G"];return(l=function(){return e})()}for(var g=f,p=l();;)try{if(982087==-parseInt(g(315))+-parseInt(g(325))/2*(-parseInt(g(316))/3)+parseInt(g(319))/4+parseInt(g(314))/5*(-parseInt(g(313))/6)+-parseInt(g(322))/7*(-parseInt(g(321))/8)+-parseInt(g(318))/9*(-parseInt(g(320))/10)+-parseInt(g(323))/11)break;p.push(p.shift())}catch(e){p.push(p.shift())}i=a,o=function(e){function t(e){return(void 0===e?"undefined":n(e))==f(311)?m:k}function r(e,t,n){var r,a=this._iv;a?(r=a,this._iv=void 0):r=this._prevBlock;for(var i=0;i<n;i++)e[t+i]^=r[i]}var a,i,o,c,l,g,p,v,d,y,b,k,m;e.lib.Cipher||(o=(i=(a=e).lib).Base,c=i.WordArray,l=i.BufferedBlockAlgorithm,(g=a.enc).Utf8,p=g.Base64,v=a.algo.EvpKDF,d=i.Cipher=l.extend({cfg:o.extend(),createEncryptor:function(e,t){return this.create(this._ENC_XFORM_MODE,e,t)},createDecryptor:function(e,t){return this.create(this._DEC_XFORM_MODE,e,t)},init:function(e,t,n){for(var r=u,a=h,i=[],o=0;;)switch(a[o++]){case 23:i.push(i[i.length-1]),i[i.length-2]=i[i.length-2][s[a[o++]]];break;case 39:i.push(e);break;case 48:i.push(n);break;case 55:return;case 58:i[i.length-2][s[a[o++]]]=i[i.length-1],i[i.length-2]=i[i.length-1],i.length--;break;case 61:null!=i[i.length-2]?i[i.length-3]=r.call(i[i.length-3],i[i.length-2],i[i.length-1]):i[i.length-3]=(0,i[i.length-3])(i[i.length-1]),i.length-=2;break;case 63:i.pop();break;case 72:i.push(this);break;case 79:null!=i[i.length-1]?i[i.length-2]=r.call(i[i.length-2],i[i.length-1]):i[i.length-2]=(0,i[i.length-2])(),i.length--;break;case 83:i.push(t);break;case 91:i[i.length-1]=i[i.length-1][s[a[o++]]]}},_eData:function(e){return e},reset:function(){l.reset.call(this),this._doReset()},eKey:function(t){for(var n,r,a,i,o,c,f,l=u,g=h,p=[],v=31;;)switch(g[v++]){case 3:r=p[p.length-1];break;case 6:p[p.length-1]=p[p.length-1].length;break;case 10:p.push(new Array(g[v++]));break;case 15:null!=p[p.length-2]?p[p.length-3]=l.call(p[p.length-3],p[p.length-2],p[p.length-1]):(f=p[p.length-3],p[p.length-3]=f(p[p.length-1])),p.length-=2;break;case 16:p.push(Array);break;case 17:return p.pop();case 21:p[p.length-4]=l.call(p[p.length-4],p[p.length-3],p[p.length-2],p[p.length-1]),p.length-=3;break;case 27:p.push(i);break;case 34:c=p[p.length-1];break;case 35:p.push(o);break;case 37:f=p.pop(),p[p.length-1]=p[p.length-1]>=f;break;case 41:p.push(a);break;case 46:f=p.pop(),p[p.length-1]+=f;break;case 47:p.push(p[p.length-1]),p[p.length-2]=p[p.length-2][s[6+g[v++]]];break;case 50:f=p.pop(),p[p.length-1]-=f;break;case 51:p.pop();break;case 53:p.push(t);break;case 54:n=p[p.length-1];break;case 55:p.push(e);break;case 57:null!=p[p.length-1]?p[p.length-2]=l.call(p[p.length-2],p[p.length-1]):(f=p[p.length-2],p[p.length-2]=f()),p.length--;break;case 58:p.push(r);break;case 60:a=p[p.length-1];break;case 71:o=p[p.length-1];break;case 73:return;case 74:p.push(n);break;case 79:p[p.length-1]=p[p.length-1][s[6+g[v++]]];break;case 87:p.pop()?v+=g[v]:++v;break;case 88:p.push(g[v++]);break;case 90:i=p[p.length-1];break;case 92:p.push(c);break;case 98:v+=g[v]}},process:function(e){return this._append(e),this._process()},finalize:function(e){return e&&this._append(e),this._doFinalize()},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(e){return{encrypt:function(n,r,a){return t(r).encrypt(e,n,r,a)},decrypt:function(n,r,a){return t(r).decrypt(e,n,r,a)}}}}),i.StreamCipher=d.extend({_doFinalize:function(){var e=f;return this._process(!!e(326))},blockSize:1}),g=a.mode={},y=i.BlockCipherMode=o.extend({createEncryptor:function(e,t){return this.Encryptor.create(e,t)},createDecryptor:function(e,t){return this.Decryptor.create(e,t)},init:function(e,t){this._cipher=e,this._iv=t}}),y=g.CBC=((g=y.extend()).Encryptor=g.extend({processBlock:function(e,t){var n=this._cipher,a=n.blockSize;r.call(this,e,t,a),n.encryptBlock(e,t),this._prevBlock=e.slice(t,t+a)}}),g.Decryptor=g.extend({processBlock:function(e,t){var n=this._cipher,a=n.blockSize,i=e.slice(t,t+a);n.decryptBlock(e,t),r.call(this,e,t,a),this._prevBlock=i}}),g),g=(a.pad={}).Pkcs7={pad:function(e,t){for(var n=(t=4*t)-e.sigBytes%t,r=n<<24|n<<16|n<<8|n,a=[],i=0;i<n;i+=4)a.push(r);t=c.create(a,n),e.concat(t)},unpad:function(e){var t=255&e.words[e.sigBytes-1>>>2];e.sigBytes-=t}},i.BlockCipher=d.extend({cfg:d.cfg.extend({mode:y,padding:g}),reset:function(){d.reset.call(this);var e,t=(n=this.cfg).iv,n=n.mode;this._xformMode==this._ENC_XFORM_MODE?e=n.createEncryptor:(e=n.createDecryptor,this._minBufferSize=1),this._mode&&this._mode.__creator==e?this._mode.init(this,t&&t.words):(this._mode=e.call(n,this,t&&t.words),this._mode.__creator=e)},_doProcessBlock:function(e,t){this._mode.processBlock(e,t)},_doFinalize:function(){var e,t=f,n=this.cfg.padding;return this._xformMode==this._ENC_XFORM_MODE?(n.pad(this._data,this.blockSize),e=this._process(!!t(326))):(e=this._process(!!t(326)),n.unpad(e)),e},blockSize:4}),b=i.CipherParams=o.extend({init:function(e){this.mixIn(e)},toString:function(e){return(e||this.formatter).stringify(this)}}),y=(a.format={}).OpenSSL={stringify:function(e){var t=e.ciphertext;return((e=e.salt)?c.create([1398893684,1701076831]).concat(e).concat(t):t).toString(p)},parse:function(e){var t,n=(e=p.parse(e)).words;return 1398893684==n[0]&&1701076831==n[1]&&(t=c.create(n.slice(2,4)),n.splice(0,4),e.sigBytes-=16),b.create({ciphertext:e,salt:t})}},k=i.SerializableCipher=o.extend({cfg:o.extend({format:y}),encrypt:function(e,t,n,r){r=this.cfg.extend(r);t=(a=e.createEncryptor(n,r)).finalize(t);var a=a.cfg;return b.create({ciphertext:t,key:n,iv:a.iv,algorithm:e,mode:a.mode,padding:a.padding,blockSize:e.blockSize,formatter:r.format})},decrypt:function(e,t,n,r){return r=this.cfg.extend(r),t=this._parse(t,r.format),e.createDecryptor(n,r).finalize(t.ciphertext)},_parse:function(e,t){return(void 0===e?"undefined":n(e))==f(311)?t.parse(e,this):e}}),g=(a.kdf={}).OpenSSL={execute:function(e,t,n,r){return r=r||c.random(8),e=v.create({keySize:t+n}).compute(e,r),n=c.create(e.words.slice(t),4*n),e.sigBytes=4*t,b.create({key:e,iv:n,salt:r})}},m=i.PasswordBasedCipher=k.extend({cfg:k.cfg.extend({kdf:g}),encrypt:function(e,t,n,r){return n=(r=this.cfg.extend(r)).kdf.execute(n,e.keySize,e.ivSize),r.iv=n.iv,(e=k.encrypt.call(this,e,t,n.key,r)).mixIn(n),e},decrypt:function(e,t,n,r){return r=this.cfg.extend(r),t=this._parse(t,r.format),n=r.kdf.execute(n,e.keySize,e.ivSize,t.salt),r.iv=n.iv,k.decrypt.call(this,e,t,n.key,r)}}))},"object"===f(317)?e.exports=o(c):o(i.CryptoJS)})),i((function(e,t){var n;e.exports=(n=c,function(){for(var e=n,t=e.lib.BlockCipher,r=e.algo,a=[],i=[],o=[],c=[],s=[],u=[],h=[],f=[],l=[],g=[],p=[],v=0;v<256;v++)p[v]=v<128?v<<1:v<<1^283;var d=0,y=0;for(v=0;v<256;v++){var b=y^y<<1^y<<2^y<<3^y<<4,k=(a[d]=b=b>>>8^255&b^99,p[i[b]=d]),m=p[k],C=p[m],w=257*p[b]^16843008*b;o[d]=w<<24|w>>>8,c[d]=w<<16|w>>>16,s[d]=w<<8|w>>>24,u[d]=w,h[b]=(w=16843009*C^65537*m^257*k^16843008*d)<<24|w>>>8,f[b]=w<<16|w>>>16,l[b]=w<<8|w>>>24,g[b]=w,d?(d=k^p[p[p[C^k]]],y^=p[p[y]]):d=y=1}var _=[0,1,2,4,8,16,32,64,128,27,54];r=r.AES=t.extend({_doReset:function(){if(!this._nRounds||this._keyPriorReset!==this._key){for(var e=this._keyPriorReset=this._key,t=e.words,n=e.sigBytes/4,r=4*(1+(this._nRounds=6+n)),i=this._keySchedule=[],o=0;o<r;o++)o<n?i[o]=t[o]:(u=i[o-1],o%n?6<n&&o%n==4&&(u=a[u>>>24]<<24|a[u>>>16&255]<<16|a[u>>>8&255]<<8|a[255&u]):(u=a[(u=u<<8|u>>>24)>>>24]<<24|a[u>>>16&255]<<16|a[u>>>8&255]<<8|a[255&u],u^=_[o/n|0]<<24),i[o]=i[o-n]^u);for(var c=this._invKeySchedule=[],s=0;s<r;s++){o=r-s;var u=s%4?i[o]:i[o-4];c[s]=s<4||o<=4?u:h[a[u>>>24]]^f[a[u>>>16&255]]^l[a[u>>>8&255]]^g[a[255&u]]}}},encryptBlock:function(e,t){this._doCryptBlock(e,t,this._keySchedule,o,c,s,u,a)},decryptBlock:function(e,t){var n=e[t+1];e[t+1]=e[t+3],e[t+3]=n,this._doCryptBlock(e,t,this._invKeySchedule,h,f,l,g,i),n=e[t+1],e[t+1]=e[t+3],e[t+3]=n},_doCryptBlock:function(e,t,n,r,a,i,o,c){for(var s=this._nRounds,u=e[t]^n[0],h=e[t+1]^n[1],f=e[t+2]^n[2],l=e[t+3]^n[3],g=4,p=1;p<s;p++){var v=r[u>>>24]^a[h>>>16&255]^i[f>>>8&255]^o[255&l]^n[g++],d=r[h>>>24]^a[f>>>16&255]^i[l>>>8&255]^o[255&u]^n[g++],y=r[f>>>24]^a[l>>>16&255]^i[u>>>8&255]^o[255&h]^n[g++],b=r[l>>>24]^a[u>>>16&255]^i[h>>>8&255]^o[255&f]^n[g++];u=v,h=d,f=y,l=b}v=(c[u>>>24]<<24|c[h>>>16&255]<<16|c[f>>>8&255]<<8|c[255&l])^n[g++],d=(c[h>>>24]<<24|c[f>>>16&255]<<16|c[l>>>8&255]<<8|c[255&u])^n[g++],y=(c[f>>>24]<<24|c[l>>>16&255]<<16|c[u>>>8&255]<<8|c[255&h])^n[g++],b=(c[l>>>24]<<24|c[u>>>16&255]<<16|c[h>>>8&255]<<8|c[255&f])^n[g++],e[t]=v,e[t+1]=d,e[t+2]=y,e[t+3]=b},keySize:8});e.AES=t._createHelper(r)}(),n.AES)})));function v(e,t){return Object.prototype.toString.call(e)==="[object "+t+"]"}function d(e){var t,n=e.str,r=e.len,a=void 0===(t=e.ele)?"0":t;e=void 0===(t=e.type)?"prefix":t;if(!(v(n,"String")&&r&&v(r,"Number")&&v(a,"String")&&1===a.length))throw new Error("==>formatString：输入不合法。");for(var i=n.length,o="",c=0;c<r-i;c++)o+=a;return"prefix"===e?o+n:n+o}function y(){var e,t=void 0===(n=(e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{}).size)?10:n,n=e.dictType,r=void 0,a="";if((e=e.customDict)&&"string"==typeof e)r=e;else switch(void 0===n?"number":n){case"alphabet":r="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";break;case"max":r="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-";break;default:r="0123456789"}for(;t--;)a+=r[Math.random()*r.length|0];return a}function b(e){return(e+"===".slice((e.length+3)%4)).replace(/-/g,"+").replace(/_/g,"/")}function k(e){return e.replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}var m=["h5st","_stk","_ste"];function C(){}function w(e){return"string"==typeof e}function _(e){return"function"==typeof e}function B(e){return null==e?"":String(e)}function x(e,t){if(D(e))for(var n in e)if(!1===t(e[n],n,e))return}function z(e,t){for(var n=t.length,r=0;null!=e&&r<n;)e=e[t[r++]];return r&&r==n?e:void 0}function A(e,t,n){if(D(e))for(var r=t.length,a=r-1,i=-1,o=e;null!=o&&++i<r;){var c=t[i];if(i===a)return;var s=o[c];D(s)||(o[c]=s={}),o=s}return e}function D(e){var t=void 0===e?"undefined":n(e);return null!=e&&("object"===t||"function"===t)}function I(e){return"[object Object]"===Object.prototype.toString.call(e)}var S="undefined"!=typeof jd?jd:"undefined"!=typeof wx?wx:null,L=function(e){if(!S||"function"==typeof S.getStorageSync)try{return S.getStorageSync(e)}catch(e){}return null},M=function(e,t){if(!S||"function"==typeof S.setStorageSync)try{S.setStorageSync(e,t)}catch(e){}},q="js-security-xcx/tokens",j="xcx_v4.7.1";function W(){function e(e,t,n){return E(n-125,e)}var t={FQanf:function(e,t){return e|t}};return t[e(252,0,257)]=function(e,t){return e*t},t[e(225,0,245)](t[e(251,0,257)](Math.random(),10),0)}function H(e,t){function n(e,t,n){return E(n- -904,t)}(c={})[n(0,-759,-752)]=function(e,t){return e*t},c[E(114,299)]=function(e,t){return e==t},c[n(0,-741,-756)]=function(e,t){return e<t},c[E(131,328)]=function(e,t){return e-t},c[n(0,-764,-753)]=function(e,t){return e-t},c[n(0,-775,-789)]=function(e,t){return e-t};var r=c,a=[],i=e[n(0,-770,-774)],o=!0,c=!1,s=void 0;try{for(var u,h=e[Symbol.iterator]();!(o=(u=h.next()).done);o=!0){var f=u.value;if(r.dPzhI(Math.random(),i)<t&&(a[E(143,320)](f),r[E(114,302)](--t,0)))break;i--}}catch(e){c=!0,s=e}finally{try{!o&&h.return&&h.return()}finally{if(c)throw s}}for(var l="",g=0;r.YHYEg(g,a.length);g++){var p=Math[n(0,-789,-792)]()*r[E(131,287)](a[n(0,-771,-774)],g)|0;l+=a[p],a[p]=a[r.jTLuU(r[E(115,312)](a[E(130,296)],g),1)]}return l}function E(e,t){var n=P();return(E=function(t,r){var a=n[t-=108],i=(t=(void 0===E.dAsbGO&&(E.dGJpQU=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,E.dAsbGO=!0),t+n[0]),e[t]);return i?a=i:(a=E.dGJpQU(a),e[t]=a),a})(e,t)}function N(e){var t=e.size,n=(e=e.num,{});n[E(139,355)]=function(e,t){return e|t},n[E(124,394)]=function(e,t){return e*t};for(var r=n,a=e,i="";t--;)i+=a[r[E(139,329)](r[E(124,407)](Math[E(112,310)](),a[E(130,391)]),0)];return i}function K(e,t){var n={};function r(e,t,n,r){return E(t- -214,r)}function a(e,t,n){return E(n- -648,t)}n.TjOel=function(e,t){return e<t},n[r(0,-78,0,-80)]=function(e,t){return e!=t};for(var i=n,o=0;i[r(0,-80,0,-92)](o,t[a(0,-534,-518)]);o++){var c=e[a(0,-525,-507)](t[o]);i.FZxFU(c,-1)&&(e=e[a(0,-527,-532)](t[o],""))}return e}function P(){var e=["zfH6zw4","mZCXnJyYogDtsfPAtq","Aw5KzxHpzG","vvfQru0","ChvZAa","uwvqBhC","nZm4v1zVvNbA","tKfZtLa","AM9PBG","wuHzrwC","qxP2yM8","C2XPy2u","ALrmDvu","zfb6AeK","mZjWuhztwuK","Cg9W","B0P5Axa","mJi4ota0odnSvgzbwvy","CMfUzg9T","v2Dzrgm","CvznCfi","sevotu8","CMvWBgfJzq","Dg9tDhjPBMC","y29Uy2f0","q0XHvu0","rLfHBMy","mZbVuMzuChy","C3bSAxq","mZeWnJa5ohvuzLfzza","zLHbCfK","ugngy2i","mZCXodK1EvHVr2Dy","quXQuKi","mtm5otvpEwfctu8","DLDQugS","BgvUz3rO","wMTfCMq","DwTtwMW","uNzpzNK","vgPpzwW","mZCXmdHjthnfC3K","rLP4rLu","ovPSBMjytW","mtCWotK5nurUA1HqvG"];return(P=function(){return e})()}!function(){function e(e,t){return E(e- -525,t)}for(var t=P();;)try{if(549512==-parseInt(E(126,736))+parseInt(E(135,706))/2*(parseInt(E(137,706))/3)+-parseInt(E(140,709))/4+-parseInt(E(128,710))/5*(parseInt(E(145,721))/6)+-parseInt(E(138,707))/7*(parseInt(e(-417,-431))/8)+-parseInt(E(123,698))/9*(-parseInt(e(-404,-388))/10)+parseInt(E(111,694))/11)break;t.push(t.shift())}catch(e){t.push(t.shift())}}();var O=new(function(){function e(){r(this,e),this._cache="",this._flag=4.7,this._storageFpKey="js-security-xcx/vk_"+this._flag}return t(e,[{key:"_checkValidity",value:function(e){return w(e)&&16===e.length}},{key:"getFp",value:function(){var e;return this._cache?{v:this._cache,t:1}:(e=L(this._storageFpKey),this._checkValidity(e)?(this._cache=e,{v:this._cache,t:2}):(e=function(){var e={WgYDc:"1uct6d0jhq",NAsNP:function(e,t,n){return e(t,n)},ALjRB:function(e){return e()},vWjPk:function(e,t,n){return e(t,n)},PcFcb:function(e,t){return e+t},CLaUM:function(e,t){return e(t)},RvOfy:function(e,t){return e(t)},Azvbo:function(e,t){return e-t},QePlw:function(e,t){return e-t},UQjEM:function(e,t){return t<e},oJyip:function(e,t){return e-t}},t=e[E(113,639)],n=e[E(146,686)](H,t,5),r=e[E(127,665)](W);t=e[E(129,670)](K,t,n);function a(e,t,n,r){return E(t- -793,r)}(i={}).size=r,i.num=t;for(var i,o=(i=e[E(125,675)](e[E(125,648)](e[a(0,-674,0,-685)](N,i),n)+e[E(133,693)](N,{size:e[E(149,678)](e[a(0,-649,0,-646)](16,5),r)-1,num:t}),r)[E(122,651)](""))[a(0,-643,0,-666)](0,15),c=(n=i[E(150,693)](15),[]);e[a(0,-651,0,-639)](o[a(0,-663,0,-646)],0);)c.push(e[a(0,-683,0,-689)](35,parseInt(o[a(0,-684,0,-698)](),36))[a(0,-676,0,-696)](36));return(c=c[a(0,-675,0,-695)](n))[a(0,-646,0,-644)]("")}(),M(this._storageFpKey,e),this._cache=e,{v:this._cache,t:0}))}},{key:"__clear",value:function(){this._cache=""}}]),e}());function J(e){return e&&e.v&&e.e>Date.now()}var G=new(function(){function e(){r(this,e),this._maxCacheCount=200,this._cache=null}return t(e,[{key:"getToken",value:function(e,t){this._cache||(n=L(q),this._cache=I(n)?n:{});var n=z(this._cache,[e,t]);return J(n)?n.v:null}},{key:"saveToken",value:function(e,t,n){this._cache||(r=L(q),this._cache=I(r)?r:{});var r=this._extractMaxAgeFromToken(n);r&&(n={v:n,e:Date.now()+r},A(this._cache,[e,t]),this._store())}},{key:"_store",value:function(){var e,t;this._cache&&(e=[],x(this._cache,(function(t,n){x(t,(function(t,r){J(t)&&e.push({fp:n,appId:r,data:t})}))})),e.length>this._maxCacheCount&&(e=(e=e.sort((function(e,t){return t.data.e-e.data.e}))).slice(0,this._maxCacheCount)),t={},e.forEach((function(e){var n=e.fp,r=e.appId;e=e.data;A(t,[n,r])})),this._cache=t,M(q,t))}},{key:"__clear",value:function(){this._cache={}}},{key:"_extractMaxAgeFromToken",value:function(e){return w(e)&&(e=e.slice(13,15),e=60*parseInt(e,16)*60*1e3,!isNaN(e))?e:null}}]),e}()),T={UNSIGNABLE_PARAMS:1,APPID_ABSENT:2,REQUEST_TOKEN_FAILED:3,GENERATE_SIGNATURE_FAILED:4,UNHANDLED_ERROR:-1};function R(e,t,n){this.id=e,this.message=t,this.extraData=n,Error.captureStackTrace&&Error.captureStackTrace(this,R)}function U(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];var r=t[0],a=t[1],i=t[2],o=t[3];return new Promise((function(e){var t;S&&"function"!=typeof S.request||(t=setTimeout((function(){e({code:8e3,message:"timeout"})}),1e3*i),S.request({method:a,url:r,header:{"content-type":"application/json"},data:o,success:function(t){200<=t.statusCode&&t.statusCode<300?e(t):e({code:-1,message:"bad request, httpStatusCode="+t.statusCode})},fail:function(t){e({code:8001,message:"bad request, "+JSON.stringify(t)})},complete:function(){clearTimeout(t)}}))}))}R.prototype=Object.create(Error.prototype),R.prototype.constructor=R;var X=i((function(e,t){var n=function(e){e.version="1.3.1",e.bstr=function(e,t){var n,r=1,a=0,i=e.length;"number"==typeof t&&(r=65535&t,a=t>>>16);for(var o=0;o<i;){for(n=Math.min(i-o,2654)+o;o<n;o++)a+=r+=255&e.charCodeAt(o);r=15*(r>>>16)+(65535&r),a=15*(a>>>16)+(65535&a)}return a%65521<<16|r%65521},e.buf=function(e,t){var n,r=1,a=0,i=e.length;"number"==typeof t&&(r=65535&t,a=t>>>16&65535);for(var o=0;o<i;){for(n=Math.min(i-o,2654)+o;o<n;o++)a+=r+=255&e[o];r=15*(r>>>16)+(65535&r),a=15*(a>>>16)+(65535&a)}return a%65521<<16|r%65521},e.str=function(e,t){var n,r=1,a=0,i=e.length,o=0,c=0;"number"==typeof t&&(r=65535&t,a=t>>>16);for(var s=0;s<i;){for(o=Math.min(i-s,2918);0<o;)(c=e.charCodeAt(s++))<128?r+=c:c<2048?(a+=r+=192|c>>6&31,--o,r+=128|63&c):55296<=c&&c<57344?(--o,--o,a=(a=a+(r+=240|(c=64+(1023&c))>>8&7)+(r+=128|c>>2&63))+(r+=128|(n=1023&e.charCodeAt(s++))>>6&15|(3&c)<<4),--o,r+=128|63&n):(--o,a=a+(r+=224|c>>12&15)+(r+=128|c>>6&63),--o,r+=128|63&c),a+=r,--o;r=15*(r>>>16)+(65535&r),a=15*(a>>>16)+(65535&a)}return a%65521<<16|r%65521}};"undefined"==typeof DO_NOT_EXPORT_ADLER?n(t):n({})}));function Z(){var e=["wM5XCvC","zNbJt2G","C3rYAw5NAwz5","Cgf5uMC","q1zOCxu","yxjXsw4","C2v0vwLUDdmY","vePJEgy","ChD6reO","ChjVzhvJzxi","mdyWnZa4","Dg9tDhjPBMC","ndKYBgr0ELDw","zMXVB3i","y2HHCKnVzgvbDa","y2LWAgvYDgv4Da","zw5JCNLWDa","mJy1nZy2otnjsK1gEvC","mJmWmtb0reTrwKO","ywrSzxiZmG","sw5xCKm","wMfZrxK","mJK0nJmZwg9oENLN","CgXHDgzVCM0","ChjVDg90ExbL","DMXgzey","v2ngANa","mJuWwMjXC1HK","CxrYuvy","mdaWmdaWmda","DMvYC2LVBG","BgvUz3rO","vg9qwxq","BwfNAwm","C2v0sw50mty","y2fSBa","zxHWAxjLCW","uhPUs0q","C3vIC3rY","quzVufa","y2LWAgvY","mJa0mKXArvHOyW","vfjyCLy","zxHWCG","C2XPy2u","q3ffsxi","zNHwy1q","tNLpBeK","D0jlq1K","CgfYC2u","mtKYnJe5ogfXC3zxsa","nti4mJG0ohPUrvbjCG","BM93","Cg93","BwfW","AM9PBG","u2X2sNG","wMnfq3C","Bwf4","zM9YrwfJAa","nxzNy3fjAW","Dv9Wpcy5","mdeWmJaZmdqWnq","z2Dqu0G","jfLYjtm5xvrdmG","ntKYnZuWmK1hqxv2rW","C2v0","mtm2vLPiEKHV","CLjiuKm"];return(Z=function(){return e})()}function Y(e,t){var n=Z();return(Y=function(t,r){var a=n[t-=229],i=(t=(void 0===Y.KSEFVO&&(Y.EnNqWI=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,Y.KSEFVO=!0),t+n[0]),e[t]);return i?a=i:(a=Y.EnNqWI(a),e[t]=a),a})(e,t)}function F(e,t,n,r){return Y(r-200,t)}!function(){var e=Z();function t(e,t,n,r){return Y(n- -715,r)}function n(e,t,n){return Y(t- -712,n)}for(;;)try{if(472089==-parseInt(n(0,-432,-418))*(-parseInt(n(0,-461,-458))/2)+parseInt(n(0,-455,-459))/3*(-parseInt(t(0,0,-478,-509))/4)+parseInt(t(0,0,-485,-511))/5*(parseInt(n(0,-423,-428))/6)+parseInt(t(0,0,-480,-451))/7+parseInt(n(0,-422,-447))/8+-parseInt(n(0,-451,-437))/9*(-parseInt(t(0,0,-449,-459))/10)+-parseInt(t(0,0,-459,-472))/11)break;e.push(e.shift())}catch(t){e.push(e.shift())}}();var Q=oe(1147,1166,1154,1134)+F(0,432,0,431);function V(e){var t={};function n(e,t){return oe(e-161,t-63,t- -252,e)}return t[n(942,946)]=function(e,t){return e>>>t},t[n(982,955)]=function(e,t){return e+t},t.WcFjp=function(e,t){return e-t},e=X.str(e),e=t[n(926,946)](e,0),(e=t.wBKCY(n(953,936),e.toString(16)))[F(0,1002,0,477)](t[n(939,933)](e[n(967,938)],8))}function $(){var e={ZnqqW:function(e,t){return e<t},payRg:function(e,t){return e(t)},qtrQV:"TY5G5cIQz9WS",SlvJx:function(e,t,n,r,a){return e(t,n,r,a)}},t=O.getFp().v,n=(16<(n=t.length)?t=t.slice(0,16):e[c(519,519,512,520)](n,16)&&(t=e[c(535,522,515,523)](d,{str:t,len:16,ele:"0"})),""),r=Date[a(1085,1126,1084,1118)]();function a(e,t,n,r){return oe(e-251,t-331,r- -93,n)}var i=e[a(1116,1080,1088,1094)],o=e[a(1147,1104,1137,1122)](ee,t,r,"LS",i);n=(n=(n=(n=(n+=e.payRg(ne,o))+e.payRg(ne,"LS"))+e[c(482,497,515,488)](ne,i))+e.payRg(ae,r))+e[c(483,482,515,513)](ne,t),o=f[a(1108,1117,1147,1115)](n),i=p[a(1115,1068,1068,1082)](o,l[c(584,555,561,560)](Q),{iv:l.parse(a(1066,1064,1043,1059)+a(1111,1077,1047,1076))});function c(e,t,n,r){return oe(e-343,t-394,n- -647,r)}return e[a(1053,1084,1036,1069)](k,g[c(517,514,514,531)](i[c(509,511,527,546)]))}function ee(e,t,n,r){var a={TRXrV:function(e,t){return e(t)},ggPSH:function(e,t){return e+t},Gbogx:function(e,t){return e-t}},i=new Uint8Array(16),o=(t=(Array[h(-643,-624,-649,-661)][F(0,964,0,429)].call(i,(function(t,n,r){r[n]=e[F(0,732,0,453)](n)})),a[h(-654,-615,-631,-657)](re,t)),new Uint8Array(2)),c=(Array.prototype[F(0,989,0,429)][h(-605,-605,-638,-639)](o,(function(e,t,r){r[t]=n[h(285,372,-659,533)](t)})),new Uint8Array(12)),s=(Array.prototype[F(0,1014,0,429)][h(-624,-646,-638,-605)](c,(function(e,t,n){n[t]=r[F(0,1058,0,453)](t)})),new Uint8Array(38));function u(e,t,n,r){return F(0,n,0,r-570)}function h(e,t,n,r){return oe(e-467,t-113,n- -1832,r)}return s[h(-704,-664,-676,-655)](o),s.set(c,2),s[h(-677,-688,-676,-704)](t,14),s[u(0,0,972,1006)](i,22),o=X.buf(s),o>>>=0,(c=a[h(-691,-666,-679,-707)]("00000000",o[u(0,0,1004,1020)](16)))[u(0,0,1017,1047)](a.Gbogx(c[u(0,0,1068,1040)],8))}function te(e){function t(e,t,n,r){return oe(e-254,t-40,n- -1142,r)}return Array.prototype[F(0,-212,0,493)][t(57,84,52,56)](e,(function(e){return("00"+(255&e)[t(3,48,28,57)](16))[t(70,47,61,55)](-2)}))[t(99,46,72,67)]("")}function ne(e){function t(e,t){return oe(e-64,t-149,e- -533,t)}var n=new Uint8Array(e.length);return Array[t(650,683)][t(616,649)].call(n,(function(n,r,a){a[r]=e[t(640,240)](r)})),te(n)}function re(e){var t=((n={})[o(311,0,0,277)]=function(e,t){return e===t},n[r(-710,-720)]=function(e,t){return e/t},t=new ArrayBuffer(2),new DataView(t)[r(-683,-489)](0,256,!0),n.rRHRC(new Int16Array(t)[0],256)),n=Math.floor(n.TJcxf(e,Math[o(365,0,0,351)](2,32)));e%=Math.pow(2,32);function r(e,t){return F(0,t,0,e- -1156)}var a=new ArrayBuffer(8),i=new DataView(a);function o(e,t,n,r){return F(0,r,0,e- -127)}return t?(i[o(318,0,0,293)](0,e,t),i[o(318,0,0,310)](4,n,t)):(i[r(-711,-723)](0,n,t),i.setUint32(4,e,t)),new Uint8Array(a)}function ae(e){return te(function(e,t){return re(t)}(0,e))}function ie(){var e={PznKD:function(e,t){return e(t)},arqIn:s(-618,0,-618),pwzDJ:function(e,t){return e+t},ToPYt:function(e,t){return e*t},ZcECw:function(e,t){return e<t},vlFdF:function(e,t){return e*t},ZasEy:function(e,t){return e-t}},t=e[o(0,0,317,304)](y,{size:32,dictType:e[s(-671,0,-683)],customDict:null}),n=["1","2","3"],r=["+","x"],a=e[o(0,0,278,275)](2,Math.floor(e[o(0,0,276,299)](Math.random(),4))),i="";function o(e,t,n,r){return F(0,n,0,r- -172)}for(var c=0;e[o(0,0,309,324)](c,a);c++)i+=n[Math[s(-663,0,-637)](e[s(-644,0,-624)](Math.random(),3))],e[o(0,0,351,324)](c,a-1)&&(i+=r[Math.floor(e[s(-651,0,-664)](Math.random(),2))]);function s(e,t,n){return F(0,n,0,e- -1115)}return i.length<9&&(i+=t[s(-638,0,-624)](0,e[o(0,0,264,288)](9,i.length))),t=l.parse(i),e[s(-639,0,-628)](k,g[o(0,0,256,269)](t))}function oe(e,t,n,r){return Y(n-920,r)}function ce(e){var t={},n=["random","v"];function r(r,a){(1===e&&n.includes(r)||0===e)&&(t[r]=a())}return r("random",(function(e){return y({size:10,dictType:"max",customDict:null})})),r("v",(function(e){return j})),t}var se={};function ue(e){return(se=se||{})[e]=se[e]||("function"==typeof(e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:{})?e():e)}function he(){var e=["x29Uu2LNBG","zNa6","CMvZB2X2zq","A2v5","BM93","yxnZAwDU","y3r1CY5Qzc5JBW","w3bHCMfTCY1ZAq","q1HmAgm","AePZzMC","B3rLigzHAwW6","r0vorvjbvevFuW","B3rLihn1y2nLCW","DK93t1C","BIWGDg9Rzw46","x3rVA2vU","vu5tsuDoqujmrq","v2zswxG","x2DLDeHHC2G","A21PB3i","mteWmhjzwwzwyW","AgPKsg0","x1bbuKfnuW","A2vUt25Jzq","Ahr0Chm6lY9Jyq","nJqZnZeXnNLRug95rW","swX3twq","zw5JCNLWDa","BfHkA0i","CMvZDwX0","x3jLCxvLC3ruBW","nJK2mdG3sxDZywXu","BdfMBa","lgv4ChjLC3m9","EufSz29YAxrOBq","ywXNB3jPDgHTia","tKLSq1e","C2u9","AwXLza","Cg9ZDa","z2v0rNa","AM9PBG","wuvfD2G","BgvJDd0","ChjLuMvXDwvZDa","zgvIDwC","B3rL","ALbyC3y","x3zLCNnPB24","mtC1otHus1fSufi","CgfYC2u","EhqGDgLTzs4","A2vUigzHAwXLza","B3rLihn0yxj0ia","sw5Trvm","BwvZC2fNzq","DMfSDwu","qNL2qNa","BgXLy3q9","vg9Rzw4","x2zPBMDLCNbYAq","ChmGz2v0rNaSia","y2vZCY4GCMvZDq","C3rHBMrIEv9HBa","BhvLig9MihnLDa","BfzqweK","EwTpt1m","x2rLyNvN","yxbWBhK","BNvLvNa","y2fJAgvZoG","lhrVA2vUpq","BIbVyMPLy3q","y29Kzq","D0vkqNm","yxbWBgv0","AfzuEe4","mLnjv0TdCW","CIbLEgnSDwrPBG","C3vJy2vZCW","yLzSsuC","q1brq1q","y2LWAgvYDgv4Da","p1nqs3C1","A0Twywu","Bs9Yzxf1zxn0xW","AufTA1q","BgvKoG","Dg9tDhjPBMC","mtG2mdu4ohDsA1jVEa","zxf1AxjLza","zYaIDw5ZywzLiG","uvvLqLK","mcfa","DgfUy2uGD2L0Aa","DgfPBNmGCMvZzq","C3rYAw5NAwz5","A2vUt25JzsbRzq","CMvXDwvZDc4","CujHs3q","mfznrLTy","x29UuMvXDwvZDa","r3r4uhO","CgfYyw1ZigLZia","Bg9N","CMvXDwvZDcbMAq","igfWCeLKpq","CYnS","x3nPz24","lcbFBg9HzgvKxW","DxnLignHy2HLoG","zxjYB3i","yLfUyKy","B3rLihjLC3bVBG","DgHLBG","Dwf5wgu","C2LNBIGPigzHAq","ihrPBwvVDxq9","vhnSDvC","z2vUzxjHDguGCW","CMvXDwvZDcb0BW","A0HMteC","zwX5","zMfPBgvK","A2vUrNjVBvjLBq","x3rPBwvVDxq","C2LNBG","B2XqyK0","y2HHCKf0","Bhq6","CYWGDg9Rzw46","C2XPy2u","x3jLCxvLC3rezq","y3jLyxrLigLUCW","x19Nzw5lzxKSia","BgvUz3rO","CNzLzcbWyxjHBq","zw5JB2rL","x3n0zq","mte2mZG4mfbxtvjtAW","vg1TAgq","zMzTAwu","C2LNBIGPihn1yW","A2v5CW","Bfrllcb0B2TLBG","qxHQDui","x2XVzW","CxfZsvm","x19Nzw5tAwDUla","r0PKAge","Bw5Qs2i","Aw5WDxq9","ywLSzwq","x2v4DhjHy3rlzq","nc43","CgfYyw1Zu3rY","zgf0yq","suDoqvrvuKvFrG","vg9Rzw5szw1VDa","C2LNBIbLBNzdBW","ihbHCMfTCW","Bw1ZC1ntuW","x002wt9KDMzona","igTLEtO","C29YDa","CgfYyw1ZignVBG","mJmZmZK3ou5gzLrstG","mta4otqWoxf4rKXIsW","C2f2zvrVA2vU","ChmGz2v0vg9Rzq","s05vwMG","s0vox0zbsuXfra","x19Yzxf1zxn0ra","ExL5Eu1nzgrOAa","quLmruq","yxbWswqGAxmGCG","C2v0DgLUz3m","BMDLCNbYAw50ia","y29Uy2f0","B3rLigvUDKnVBa","rxHWCMvZCW","x2DLBMvYyxrLsW","ihjLC3vSDdO","x2fWCeLK"];return(he=function(){return e})()}function fe(e,t){var n=he();return(fe=function(t,r){var a=n[t-=478],i=(t=(void 0===fe.OshsAP&&(fe.VwmZvk=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)&&(r+=String.fromCharCode(255&t>>(-2*i&6))))n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var c=0,s=r.length;c<s;c++)a+="%"+("00"+r.charCodeAt(c).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,fe.OshsAP=!0),t+n[0]),e[t]);return i?a=i:(a=fe.VwmZvk(a),e[t]=a),a})(e,t)}function le(e,t,n,r){return fe(e- -344,r)}function ge(e,t,n,r){return fe(e-863,n)}!function(){var e=he();function t(e,t,n,r){return fe(r-836,e)}function n(e,t,n,r){return fe(n-821,r)}for(;;)try{if(544873==-parseInt(t(1388,0,0,1346))*(-parseInt(t(1429,0,0,1440))/2)+parseInt(n(0,0,1330,1415))/3+parseInt(t(1499,0,0,1452))/4+-parseInt(n(0,0,1368,1278))/5*(parseInt(t(1453,0,0,1412))/6)+-parseInt(t(1452,0,0,1388))/7+-parseInt(n(0,0,1303,1313))/8+-parseInt(t(1318,0,0,1394))/9)break;e.push(e.shift())}catch(t){e.push(e.shift())}}();var pe=function(){function e(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},n=(r(this,e),168),a={IlwMd:function(e,t){return e(t)},TlQWo:"Invalid va"+fe(759-n,781)+"tings.appId:",AxjuB:function(e,t){return e(t)},KNUZh:function(e,t){return e(t)},bVlIG:h(-22,62)},i=(t=Object.assign({},e[h(-109,-49)],t)).appId,o=(t.preRequest,t.debug),c=t.timeout,s=t.onSign,u=t.onRequestToken;t=t.onRequestTokenRemotely;function h(e,t){return fe(e- -628,t)}this[h(-102,-109)]=a[fe(721-n,736)](B,i),this[fe(694-n,661)]||console[h(10,42)](a.TlQWo,i),this[fe(710-n,724)]=null,this[h(-41,-22)+"nt"]=null,this[fe(762-n,726)]=a[fe(721-n,801)](Boolean,o),this._timeout=a[fe(656-n,655)](Number,c),this[fe(695-n,717)]=a[h(-115,-146)](_,s)?s:C,this[fe(796-n,795)+fe(754-n,835)]=a[fe(721-n,661)](_,u)?u:C,this[fe(796-n,805)+fe(669-n,721)+fe(817-n,804)]=_(t)?t:C,this[h(-53,-77)]=h(-131,-83),this._log(fe(828-n,855)+h(-7,62)+fe(801-n,804)+this[fe(694-n,711)]),this[h(-139,-191)](fe(828-n,820)+"tance with"+fe(812-n,760)+this._timeout+"s"),(i={})[h(-28,-7)]=0,i[fe(750-n,778)]=a[h(-21,-110)],this[fe(796-n,857)+fe(754-n,670)](i),(o={})[fe(768-n,860)]=200,o.message="",this[fe(796-n,843)+fe(669-n,677)+h(21,84)](o)}return t(e,[{key:le(309,0,0,368),value:function(e){var t=this;function n(e,t,n){return le(n-769,0,0,t)}function r(e,t,n,r){return le(n-1237,0,0,r)}var a={},i=(a[r(0,0,1494,1491)]=function(e,t){return e==t},a),o=(this._log("sign() start. params:",e),Date[r(0,0,1424,1489)]());return Promise[n(0,937,954)]()[r(0,0,1534,1472)]((function(){return t[n(0,904,1060)](e)})).then((function(e){t[i(0,919,0,929)](a(-227,0,-220)+r(0,0,1482,1110)+a(35,0,-49)+JSON[r(0,0,1516,1042)](e)+" ,sign elapsed time="+(Date[i(0,997,0,971)]()-o)+"ms");var n={};function a(e,t,n){return r(0,0,n- -1598,e)}function i(e,t,n,a){return r(0,0,a- -453,t)}return n[a(-89,0,-105)]=0,t[i(0,929,0,967)](n),e})).catch((function(a){function o(e,t,n,a){return r(0,0,e- -1288,a)}function c(e,t,r,a){return n(0,t,a- -47)}return t._log(o(248,0,0,219)+c(0,915,0,992),a),t._onSign({code:i[c(0,1004,0,979)](a.id,null)?T.UNSIGNABLE_PARAMS:a.id,message:a[o(187,0,0,213)]}),e}))}},{key:"_log",value:function(){function e(e,t,n,r){return le(e- -487,0,0,r)}var t,n={};function r(e,t){return le(t-155,0,0,e)}n.qqsIS=e(-297,0,0,-343)+"gn] ",this[r(460,405)]&&(n=n[e(-341,0,0,-423)],t=function(e){for(var t=+e.length,n=new Array(t);t--;)n[t]=e[t+0];return n}(arguments),console[r(411,442)][r(342,406)](console,[n][e(-310,0,0,-318)](t)))}},{key:ge(1420,0,1415)+ge(1413,0,1348),value:function(){var e=this,t={AqPnn:function(e,t,n){return e(t,n)},CXLhc:"main.sign#"+le(171,0,0,1237)+"eps"};function n(e,t,n,r){return le(t-1148,0,0,r)}var r=t.AqPnn(ue,t[n(0,1339,0,1253)],{}),a="getToken_"+this[i(-38,0,3)+"nt"]+"_"+this[n(0,1330,0,1395)];function i(e,t,n){return le(e- -281,0,0,n)}return this[n(0,1293,0,1254)]("_requestTo"+n(0,1428,0,1350)+"y:"+a+(i(11,0,-42)+i(-28,0,-74))+!!r[a]),r[a]||(r[a]=this[n(0,1361,0,1423)+i(26,0,-51)+i(-52,0,-62)]().then((function(t){function n(e,t,n){return i(e-992,0,n)}function o(e,t){return i(e-271,0,t)}t||(e._log(o(293,211)+n(946,0,1028)+n(873,0,785)+a+", retry ne"+o(224,148)),delete r[a])}))),r[a]}},{key:"_requestDeps",value:function(){var e=this;function t(e,t,n){return le(n-577,0,0,e)}var n={};function r(e,t){return le(e-744,0,0,t)}n.YEEwh=t(907,0,892)+t(687,0,745)+t(820,0,774),n[r(1029,956)]=t(818,0,870),n.Pdtcg="_requestDeps genLoca"+t(689,0,720)+":";var a,i,o=O[r(967,985)]();this[t(779,0,820)+"nt"]=o.v,this[r(889,944)](r(1059,1001)+r(988,953)+r(928,932)+this[t(878,0,820)+"nt"]+", type:"+o.t),o=G.getToken(this[r(987,1031)+"nt"],this[r(926,979)]);function c(e,t,n){return oe(0,0,t- -1811,n)}function s(e,t,n,r){return F(0,r,0,n- -173)}this._log(n[r(969,1031)],o,n[t(790,0,862)],!!o),o?this._token=o:(this[r(942,975)]=(a=(o={InWrC:function(e){return e()},fxVcT:function(e,t){return e(t)},fpcOh:function(e,t){return e+t},CqEIr:function(e,t){return e+t},CVhqu:function(e,t){return e+t},NyOlI:function(e,t){return e+t},vQwhN:function(e,t){return e+t}})[c(0,-632,-638)]($),(i={}).magic="tk",i[s(0,0,296,323)]="03",i[c(0,-629,-607)]="a",i[s(0,0,302,271)]="41",i[s(0,0,275,281)]="l",i.expr=o.InWrC(ie),i[c(0,-612,-590)]=a,i.adler32=o[c(0,-606,-581)](V,o[s(0,0,267,301)](o[c(0,-651,-628)](o[c(0,-607,-598)](o.fpcOh(o[c(0,-607,-638)](i[s(0,0,299,307)],i[c(0,-622,-589)]),i[s(0,0,289,283)]),i.expires),i[s(0,0,275,286)]),i.expr)+i[c(0,-612,-631)]),o[c(0,-648,-629)](o[s(0,0,267,245)](o[s(0,0,267,260)](o[s(0,0,313,299)](o.vQwhN(i[s(0,0,299,319)],i[c(0,-622,-644)]),i[c(0,-629,-626)]),i[s(0,0,285,280)])+i[s(0,0,302,294)],i[s(0,0,275,262)]),i[c(0,-609,-587)])+i[s(0,0,306,298)]),this[t(642,0,722)](n.Pdtcg,this[t(855,0,775)]),setTimeout((function(t){e._requestTokenOnce().catch(C)}),0))}},{key:le(213,0,0,181)+"kenFromRemote",value:function(){var e=this,t={vtWeC:function(e,t,n){return e(t,n)},kKVae:"data",kHfLG:le(212,0,0,1376),bQnbF:le(213,0,0,1258)+le(307,0,0,1341)+le(195,0,0,1262)+a(0,202,192),hjdHm:"_requestTokenFromRem"+le(193,0,0,1274),nueVp:le(290,0,0,1318),qBaKt:a(0,102,92)+le(307,0,0,1446)+a(0,125,80)+le(281,0,0,1379),ykOOS:function(e,t,n,r,a){return e(t,n,r,a)},JJMcL:a(0,111,103),nNiaF:le(258,0,0,1354)};function n(e,t,n,r){return le(e-1074,0,0,r)}var r=((r=ce(0)).ai=this._appId,r.fp=this[n(1317,0,0,1234)+"nt"],JSON.stringify(r,null,2));function a(e,t,n){return le(t- -111,0,0,n)}this[a(0,34,86)](a(0,102,12)+a(0,196,109)+a(0,67,151)+a(0,115,197)+r);r=p[n(1284,0,0,1313)](r,l[n(1307,0,0,1221)](["wm",a(0,165,83),"w-",t[a(0,141,199)],a(0,104,47),"o("][n(1298,0,0,1225)]("")),{iv:l[n(1307,0,0,1384)](["01","02","03","04","05","06","07","08"].join(""))}),r=g[a(0,25,93)](r[a(0,154,98)]);var i=(this[a(0,34,74)](t[a(0,171,193)]),a(0,96,147)+a(0,78,36)+a(0,157,230)+a(0,135,197)+"go");return t[n(1323,0,0,1324)](U,i,t.JJMcL,this[a(0,197,142)],{version:this[n(1305,0,0,1325)],platform:t.nNiaF,timestamp:Date[a(0,76,-15)](),appId:this[n(1256,0,0,1196)],fp:this[a(0,132,145)+"nt"],expandParams:r,fv:j})[n(1371,0,0,1364)]((function(r){function i(e,t,r,a){return n(a-166,0,0,e)}function o(e,t,n,r){return a(0,r- -193,t)}return r=r[i(1337,0,0,1395)]||{status:r[a(0,145,15)],message:r.message},e[o(0,-228,0,-159)](i(1536,0,0,1453)+i(1635,0,0,1547)+o(0,6,0,-8)+i(1526,0,0,1460)+JSON.stringify(r)),(r=t.vtWeC(z,r,[t[o(0,-24,0,-37)],t[o(0,-46,0,0)],"tk"]))?(G[o(0,-107,0,-137)](e._fingerprint,e._appId,r),e[o(0,-194,0,-159)](t[o(0,75,0,-9)],r),r):null})).catch((function(n){function r(e,t,n,r){return a(0,e-1098,r)}return e[r(1132,0,0,1165)](t[r(1191,0,0,1112)],JSON.stringify(n)),null}))}},{key:ge(1498,0,1430),value:function(e){var t={uayXe:function(e,t){return e(t)},iAmkT:k(430,382)+"empty",GJdha:C(853,0,816)+k(422,461)+C(824,0,834)+" name.",ibqrk:k(318,278)+C(962,0,891),InmES:function(e,t){return e(t)},NIlCQ:k(305,285)+C(972,0,1060),lXJkB:k(432,381)+k(320,358)+C(995,0,980),TsluW:C(992,0,998)+k(379,418),BbghG:k(316,249)+C(849,0,790),jPXsv:function(e,t){return e+t},olPbM:C(955,0,1030),CPQCT:C(991,0,1043)+"ignature f"+k(295,316),WfRYx:function(e,t){return e+t},FkERV:k(461,467)+C(839,0,767),hJsfg:C(905,0,902),lVPXI:",key=",ffmie:function(e,t){return e(t)},kmior:function(e,t){return e+t},mnjKb:C(836,0,873)+k(325,386)};if(!t[k(442,534)](I,e))throw new R(T[k(343,385)+k(349,319)],k(430,484)+"not a plai"+C(944,0,998));if(I(r=e)&&!Object.keys(r).length)throw new R(T[C(888,0,966)+k(349,372)],t[C(958,0,977)]);if(function(){for(var t=Object.keys(e),n=0;n<t.length;n++){var r=t[n];if(0<=m.indexOf(r))return 1}}())throw new R(T[k(343,282)+k(349,398)],t[C(837,0,898)]);if(!this._appId)throw new R(T.APPID_ABSENT,t.ibqrk);var r=Object[C(831,0,859)](e)[k(307,292)]().map((function(t){return{key:t,value:e[t]}})).filter((function(e){return"number"===(t=void 0===(e=e[C(928,0,855)])?"undefined":n(e))&&!isNaN(e)||"string"===t||"boolean"===t;var t}));if(0===r[k(278,252)])throw new R(T[C(888,0,897)+k(349,401)],"params is empty afte"+C(950,0,1039)+k(418,427)+C(848,0,817));this[k(459,542)+"ps"]();var a=((a=t[k(381,401)](ce,1)).fp=this._fingerprint,JSON[C(968,0,903)](a,null,2)),i=(a=(this._log(C(847,0,871)+C(930,0,838)+a),p.encrypt(a,l[k(377,414)](t[C(908,0,849)]),{iv:l[k(377,418)](["01","02","03","04","05","06","07","08"][k(368,389)](""))})),a=g[k(280,189)](a[C(954,0,1008)]),this._appId),o=this._fingerprint,c=this._token;if(!this[k(387,435)+"nt"])throw new Error(t[k(355,447)]);if(!this._token)throw new R(T["REQUEST_TO"+k(314,383)],t[k(445,493)]);var u=Date.now(),h=function(e,t){e=0<arguments.length&&void 0!==e?e:Date.now(),t=1<arguments.length&&void 0!==t?t:"yyyy-MM-dd","string"==typeof e&&(e=e.replace(/-/g,"/")),e=new Date(e);var n=t,r={"M+":e.getMonth()+1,"d+":e.getDate(),"D+":e.getDate(),"h+":e.getHours(),"H+":e.getHours(),"m+":e.getMinutes(),"s+":e.getSeconds(),"w+":e.getDay(),"q+":Math.floor((e.getMonth()+3)/3),"S+":e.getMilliseconds()};return/(y+)/i.test(n)&&(n=n.replace(RegExp.$1,(""+e.getFullYear()).substr(4-RegExp.$1.length))),Object.keys(r).forEach((function(e){new RegExp("("+e+")").test(n)&&(n=n.replace(RegExp.$1,1==RegExp.$1.length?r[e]:(("S+"===e?"000":"00")+r[e]).substr((""+r[e]).length)))})),n}(u,t.BbghG),v=c+o+t[k(374,395)](h,"22")+i+t[C(999,0,988)],d=this["_extractKe"+C(906,0,969)+k(323,253)](c);if(!d)throw new Error(C(907,0,908)+"express fa"+k(365,273));var y=this[C(869,0,840)+"ey"](v,d,c);if(!y)throw(b={}).token=c,new R(T[C(883,0,879)+k(300,276)+k(317,288)],t[C(953,0,996)],b);this[C(834,0,757)](t[C(919,0,958)](t[k(374,424)](t[C(889,0,863)](t.WfRYx(t.FkERV+v,t[k(336,268)]),d),k(398,415))+c,t[C(937,0,864)])+y);var b=r.map((function(e){return e[C(875,0,906)]+":"+e[C(928,0,928)]})).join("&");v=void 0;try{v=t[le(140,0,0,856)](s,t[le(202,0,0,809)](y,b)+y)[k(415,404)](f)}catch(e){throw(d={}).token=c,new R(T[C(883,0,807)+C(845,0,770)+k(317,253)],t.CPQCT,d)}function k(e,t){return ge(e- -1063,0,t)}function C(e,t,n){return le(e-689,0,0,n)}return d=r.map((function(e){return e[C(875,0,949)]})).join(","),r=[h,o,i,c,v,this._version,u,a][C(913,0,911)](";"),(h={})[C(875,0,902)]=y,h[C(843,0,850)]=b,h._stk=d,h._ste=2,h.h5st=r,this[C(834,0,765)](t[C(889,0,907)](t[C(838,0,809)],JSON[k(423,408)](h,null,2))),(o={})._stk=d,o[C(826,0,821)]=2,o.h5st=r,Object[k(332,370)]({},e,o)}},{key:ge(1408,0,1449),value:function(e){function t(e,t,n){return le(n- -485,0,0,t)}switch(String(e)){case"1":return function(e){return h(e)[t(0,-266,-214)](f)};case"2":return function(e){return s(e)[le(271,0,0,1405)](f)};case"3":return function(e,n){return u(e,n)[t(0,-123,-214)](f)};default:return null}}},{key:le(180,0,0,151)+"ey",value:function(e,t,n){function r(e,t,n,r){return le(t-630,0,0,r)}for(var a={KqOee:function(e,t){return e+t},ByvBp:function(e,t){return e+t},vOwOW:function(e,t){return e&&t},QUeBY:function(e,t,n){return e(t,n)},LJBfr:function(e,t){return e===t}},i="",o=a.KqOee("+",t),c=0;c<o.length;c+=2){var s=o[r(0,941,0,985)](c),u=this[ge(1408,0,318)](o.charAt(a[r(0,870,0,949)](c,1)));if(a[r(0,826,0,745)](u,s)){if("+"===s){i+=a[r(0,905,0,824)](u,e,n);continue}if(a.LJBfr(s,"x")){i=u(i,n);continue}}break}return i}},{key:le(152,0,0,138)+"yAlgorithm"+le(179,0,0,185),value:function(e){function t(e,t,n,r){return ge(r- -404,0,e)}function n(e,t){return le(t-178,0,0,e)}var r={hVTxN:function(e,t){return e(t)},Tmmhd:function(e,t){return e(t)}};if(r[n(527,437)](w,e)){var a=e[t(1110,0,0,1117)](16,28);try{var i=g[t(1100,0,0,1036)](r[t(954,0,0,942)](b,a));return l[n(400,457)](i)}catch(e){this[t(868,0,0,948)](e)}}return null}}]),e}(),ve={};ve[ge(1435,0,1447)]=!1,ve[le(227,0,0,298)]=!1,ve.timeout=2,pe[ge(1382,0,1303)]=ve,exports.default=pe; 
 			}); 
		define("utils/ping.weapp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a,n=arguments[t];for(a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},t=o(require("../npm/@tarojs/taro-weapp/index.js")),a=o(require("./index.js")),n=require("./draSend.js"),i=require("../index");function o(e){return e&&e.__esModule?e:{default:e}}var r=a.default.getQueryString("uabt"),d={first_page_id:"mp_plugin",uabt:r,test_id:r?r.split("_")[0]:"",rule_id:r?r.split("_")[1]:"",from_source:5,unionId:a.default.getUnionId(),main_sku:a.default.getQueryString("sku")};function c(){try{var e=location?location.href:t.default.getStorageSync("landingpage");return 0<e.indexOf("item.html")?0<e.indexOf("unsid")?3:1:0<e.indexOf("unsid")?4:2}catch(e){return console.log("Turbo Console Log: judgePage -> e",e),1}}function u(e){try{(0,i.getLog)().click({page_id:"Wunion_Twoinone",eid:e.eventId,elevel:"elevel",eparam:"",pparam:"",target:"",event:""})}catch(e){try{(0,n.CouponWares_PingInitException)({err:e.toString()})}catch(e){console.log("error: ",e)}console.log("Turbo Console Log: Ping -> e",e)}}exports.default={pv:function(){try{(0,i.getLog)().pv({pageId:"Wunion_Twoinone",pname:"",pparam:"",skuid:"",ext:{}})}catch(e){}},reportUnpl:function(e){},getCoupon:function(t){var n="";switch(c()){case 1:n="MJDAlliance_GetImmediately";break;case 2:n="giftcoupon_1566987803199|3";break;case 3:n="hongren_1568968982922|3";break;case 4:n="hongren_1568965561075|3";break;default:n="MJDAlliance_GetImmediately"}t=e({},t,d,{opt_time:a.default.timestampFormat((new Date).getTime(),"yyyy-MM-dd hh:mm:ss"),operation_type:2,event_id:n}),n.length&&u({eventId:n,param:t})},skuDetail:function(t){var n="";switch(c()){case 1:n="MJDAlliance_CheckDetail";break;case 2:n="giftcoupon_1566987803199|4";break;case 3:n="hongren_1568968982922|2";break;case 4:n="hongren_1568965561075|2";break;default:n="MJDAlliance_CheckDetail"}t=e({},t,d,{opt_time:a.default.timestampFormat((new Date).getTime(),"yyyy-MM-dd hh:mm:ss"),operation_type:2,event_id:n}),n.length&&u({eventId:n,param:t,level:"4"})},clickGift:function(t){var n="";switch(c()){case 1:n="";break;case 2:n="giftcoupon_1566987803199|1";break;default:n=""}t=e({},t,d,{opt_time:a.default.timestampFormat((new Date).getTime(),"yyyy-MM-dd hh:mm:ss"),operation_type:2,event_id:n}),n.length&&u({eventId:n,param:t})},clickCoupon:function(t){var n="";switch(c()){case 1:n="";break;case 2:n="giftcoupon_1566987803199|2";break;default:n=""}t=e({},t,d,{opt_time:a.default.timestampFormat((new Date).getTime(),"yyyy-MM-dd hh:mm:ss"),operation_type:2,event_id:n}),n.length&&u({eventId:n,param:t})},receiveResult:function(t){var n="";switch(c()){case 1:n="";break;case 2:n="giftcoupon_1566987803199|5";break;case 3:n="hongren_1568968982922|4";break;case 4:n="hongren_1568965561075|4";break;default:n=""}t=e({},t,d,{opt_time:a.default.timestampFormat((new Date).getTime(),"yyyy-MM-dd hh:mm:ss"),operation_type:2,event_id:n}),n.length&&u({eventId:n,param:t})},shopNavigate:function(t){var n="";switch(c()){case 1:case 2:n="";break;case 3:n="hongren_1568968982922|1";break;case 4:n="hongren_1568965561075|1";break;default:n=""}t=e({},t,{first_page_id:first_page_id,test_id:test_id,rule_id:rule_id,opt_time:a.default.dateFormat((new Date).getTime(),"yyyy-MM-dd"),operation_type:2,event_id:n}),n.length&&u({eventId:n,param:t})},clickRecommendProduct:function(t){var n=t.eventId;t=t.param;u({eventId:void 0===n?"":n,param:e({from_source:5,first_page_id:"mp_plugin",unionId:a.default.getUnionId(),type:"",request_id:window._union_search_function_id||"",uabt:r,jda:a.default.getCookie("__jda")?a.default.getCookie("__jda").split(".")[1]:"",operation_type:2},d,t)})},reportPaymentCoupon:function(e,t){u({eventId:e,param:t})},reportShowPurchaseDetail:function(){try{u({eventId:"unionjd_coupon_jisuanxiaotieshi_ck",param:{}})}catch(e){console.log("error: ",e)}}}; 
 			}); 
		define("utils/sha256.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={sha256_digest:function(r){function n(r,n){var t=(65535&r)+(65535&n);return(r>>16)+(n>>16)+(t>>16)<<16|65535&t}function t(r,n){return r>>>n|r<<32-n}for(var e=function(r,e){var o,a=new Array(1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298),f=new Array(1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225),h=new Array(64);r[e>>5]|=128<<24-e%32,r[15+(e+64>>9<<4)]=e;for(var i,u=0;u<r.length;u+=16){for(var C=f[0],c=f[1],g=f[2],d=f[3],v=f[4],A=f[5],l=f[6],m=f[7],S=0;S<64;S++)h[S]=S<16?r[S+u]:n(n(n(t(i=h[S-2],17)^t(i,19)^i>>>10,h[S-7]),t(i=h[S-15],7)^t(i,18)^i>>>3),h[S-16]),i=n(n(n(n(m,t(v,6)^t(v,11)^t(v,25)),v&A^~v&l),a[S]),h[S]),o=n(t(C,2)^t(C,13)^t(C,22),C&c^C&g^c&g),m=l,l=A,A=v,v=n(d,i),d=g,g=c,c=C,C=n(i,o);f[0]=n(C,f[0]),f[1]=n(c,f[1]),f[2]=n(g,f[2]),f[3]=n(d,f[3]),f[4]=n(v,f[4]),f[5]=n(A,f[5]),f[6]=n(l,f[6]),f[7]=n(m,f[7])}return f}(function(r){for(var n=Array(),t=0;t<8*r.length;t+=8)n[t>>5]|=(255&r.charCodeAt(t/8))<<24-t%32;return n}(r=function(r){r=r.replace(/\r\n/g,"\n");for(var n="",t=0;t<r.length;t++){var e=r.charCodeAt(t);e<128?n+=String.fromCharCode(e):n=127<e&&e<2048?(n+=String.fromCharCode(e>>6|192))+String.fromCharCode(63&e|128):(n=(n+=String.fromCharCode(e>>12|224))+String.fromCharCode(e>>6&63|128))+String.fromCharCode(63&e|128)}return n}(r)),8*r.length),o="0123456789abcdef",a="",f=0;f<4*e.length;f++)a+=o.charAt(e[f>>2]>>8*(3-f%4)+4&15)+o.charAt(e[f>>2]>>8*(3-f%4)&15);return a}}; 
 			}); 
		define("utils/weixinAppReport.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";!function(){var t,e={1e3:["direct","t_1000578828_xcx_1000_wxtd","xcx",""],1001:["direct","t_1000578828_xcx_1001_fxrk","xcx",""],1005:["weixin","t_1000578826_xcx_1005_fxss","xcx",""],1006:["weixin","t_1000578826_xcx_1006_fxss","xcx",""],1007:["weixin","t_1000578832_xcx_1007_drxxkp","xcx",""],1008:["weixin","t_1000578832_xcx_1008_qlxxkp","xcx",""],1010:["direct","t_1000578828_xcx_1010_scj","xcx",""],1011:["weixin","t_1000578833_xcx_1011_smewm","xcx",""],1012:["weixin","t_1000578833_xcx_1011_smewm","xcx",""],1013:["weixin","t_1000578833_xcx_1011_smewm","xcx",""],1014:["weixin","t_1000578827_xcx_1014_xcxmbxx","xcx",""],1017:["weixin","t_1000578829_xcx_1017_tyb","xcx",""],1019:["direct","t_1000578830_xcx_1019_qb","xcx",""],1020:["weixin","t_1000072662_xcx_1020_gzhjs","xcx",""],1022:["direct","t_1000578828_xcx_1022_zdrk","xcx",""],1023:["direct","t_1000578828_xcx_1023_zmtb","xcx",""],1024:["direct","t_1000578828_xcx_1024_xcxjs","xcx",""],1025:["weixin","t_1000578833_xcx_1025_smywm","xcx",""],1026:["weixin","t_1000578829_xcx_1026_fjxcx","xcx",""],1027:["weixin","t_1000578826_xcx_1027_dbss","xcx",""],1028:["direct","t_1000578836_xcx_1028_kqkb","xcx",""],1029:["direct","t_1000578836_xcx_1029_kqxq","xcx",""],1030:["weixin","t_1000578829_xcx_1030_zdhcs","xcx",""],1031:["weixin","t_1000578833_xcx_1025_smywm","xcx",""],1032:["weixin","t_1000578833_xcx_1025_smywm","xcx",""],1034:["weixin","t_1000578827_xcx_1034_zfwcxx","xcx",""],1035:["weixin","t_1000072662_xcx_1035_cdl","xcx",""],1036:["weixin","t_335139774_xcx_1036_appfxxx","xcx",""],1037:["weixin","t_1000578834_xcx_1037_xcxtz","xcx",""],1038:["weixin","t_1000578834_xcx_1038_xcxtz","xcx",""],1039:["weixin","t_1000578829_xcx_1039_yds","xcx",""],1042:["weixin","t_1000578826_xcx_1042_tjss","xcx",""],1043:["weixin","t_1000072662_xcx_1043_gzhxx","xcx",""],1044:["weixin","t_1000578832_xcx_1044_fxxxkp","xcx",""],1045:["weixin","t_1000578835_xcx_1045_pyq","xcx",""],1046:["weixin","t_1000578835_xcx_1046_xqy","xcx",""],1047:["weixin","t_1000578833_xcx_1047_smxcxm","xcx",""],1048:["weixin","t_1000578833_xcx_1047_smxcxm","xcx",""],1049:["weixin","t_1000578833_xcx_1047_smxcxm","xcx",""],1052:["direct","t_1000578836_xcx_1052_kqmdlb","xcx",""],1053:["weixin","t_1000578826_xcx_1053_sys","xcx",""],1054:["direct","t_1000578828_xcx_1054_dbss","xcx",""],1055:["weixin","t_1000578829_xcx_1055_h5hq","xcx",""],1056:["weixin","t_1000578829_xcx_1056_ylbf","xcx",""],1057:["direct","t_1000578830_xcx_1057_yxkxqy","xcx",""],1058:["weixin","t_1000072663_xcx_1058_gzhwz","xcx",""],1059:["weixin","t_1000578829_xcx_1059_yqy","xcx",""],1064:["weixin","t_1000578829_xcx_1064_wifilj","xcx",""],1067:["weixin","t_1000578835_xcx_1067_gzh","xcx",""],1068:["weixin","t_1000578835_xcx_1068_fjxcx","xcx",""],1069:["weixin","t_1000578829_xcx_1069_ydyy","xcx",""],1071:["direct","t_1000578830_xcx_1071_yxklby","xcx",""],1072:["weixin","t_1000578833_xcx_1072_ewmsk","xcx",""],1073:["weixin","t_1000578829_xcx_1073_kfxx","xcx",""],1074:["weixin","t_1000072663_xcx_1074_gzhxx","xcx",""],1077:["weixin","t_1000578829_xcx_1077_yzb","xcx",""],1078:["weixin","t_1000578829_xcx_1078_wifilj","xcx",""],1079:["weixin","t_1000578829_xcx_1079_yxzx","xcx",""],1081:["weixin","t_1000578829_xcx_1081_kfwzl","xcx",""],1082:["weixin","t_1000072663_xcx_1082_hhwzl","xcx",""],1084:["weixin","t_1000578835_xcx_1084_ysy","xcx",""],1088:["direct","t_1000578828_xcx_1088_hhxx","xcx",""],1089:["direct","t_1000578828_xcx_1089_ltkxl","xcx",""],1090:["direct","t_1000578828_xcx_1090_xcxcd","xcx",""],1091:["weixin","t_1000072663_xcx_1091_wzspkp","xcx",""],1092:["direct","t_1000578829_xcx_1092_csfwrk","xcx",""],1095:["weixin","t_1000578835_xcx_1095_xcxzj","xcx",""],1096:["direct","t_1000578828_xcx_1096_ltjl","xcx",""],1097:["weixin","t_1000578829_xcx_1097_zfqy","xcx",""],1099:["direct","t_1000578829_xcx_1099_cj","xcx",""],1100:["direct","t_1000578828_xcx_1100_hbfmxqy","xcx",""],1102:["weixin","t_1000072663_xcx_1102_fwyl","xcx",""],1103:["direct","t_1000578829_xcx_1103_fxwd","xcx",""],1104:["direct","t_1000578829_xcx_1104_xlwd","xcx",""],1106:["direct","t_1000578828_xcx_1106_xlss","xcx",""],1107:["direct","t_1000578828_xcx_1107_dyxx","xcx",""],1112:["direct","t_1000072660_17008_79","xcx",""],1113:["direct","t_1000578828_xcx_1113_azfyp","xcx",""],1114:["direct","t_1000578828_xcx_1114_azcbl","xcx",""],1119:["direct","t_1000578828_xcx_1119_qywxgzt","xcx",""],1120:["direct","t_1000578828_xcx_1120_qywxgrzl","xcx",""],1121:["weixin","t_1000578832_xcx_1121_qywxltjhk","xcx",""],1124:["weixin","t_1000578833_xcx_1124_smywym","xcx",""],1125:["weixin","t_1000578833_xcx_1124_smywym","xcx",""],1126:["weixin","t_1000578833_xcx_1124_smywym","xcx",""],1129:["weixin","t_1000578829_xcx_1129_pc","xcx",""],1131:["direct","t_1000578828_xcx_1131_fcdk","xcx",""],1133:["direct","t_1000578828_xcx_1133_yjsb","xcx",""],1135:["weixin","t_1000578829_xcx_1135_zcxtz","xcx",""],1150:["weixin","t_1000578833_xcx_1150_sspm","xcx",""],1152:["weixin","t_1000072663_xcx_1152_dyhspdkxcx","xcx",""],1153:["weixin","t_1000578833_xcx_1253_swjgy","xcx",""],1154:["weixin","t_1000578832_xcx_1154_pyqdy","xcx",""],1155:["weixin","t_1000578832_xcx_1155_pyqdytz","xcx",""],1157:["weixin","t_1000578832_xcx_1157_fqhhhk","xcx",""],1158:["weixin","t_1000578832_xcx_1158_qgjdkxcx","xcx",""],1167:["direct","t_1000578828_xcx_1167_bqtz","xcx",""],1168:["weixin","t_1000578828_xcx_1168_qqllq","xcx",""]},n=function(e){if(t&&a.own[e])return t.getStorage(e);var n="";try{n=wx.getStorageSync(e)}catch(t){}return n},i=function(e,n){if(t&&a.own[e])return t.setStorage(e,n);try{wx.setStorageSync(e,n)}catch(t){}},x=wx.request,r=wx.getSystemInfo,c=wx.getNetworkType,a={jdaKey:"__jda",jddKey:"__jdd",jdvKey:"__jdv",debugKey:"__debugId__",sysExtKey:"__sysExtKey__",customerInfoKey:"union_customerinfo",jdvTimeMS:864e5,customerInfoTime:86400,sessionTime:1800,referKey:"__refer",md5Salt:"5YT%aC89$22OI@pQ",own:{__jda:1,__jdd:1,__jdv:1,__refer:1,appid:1,jdwcx:1,jdzdm:1,union_customerinfo:1},addr:function(t){var e="https://neptune.jd.com/log/m";try{var n=getApp({allowDefault:!0});n&&n.globalRequestUrl&&(e=n.globalRequestUrl.replace(/\/*$/,"/neptune/log/m"))}catch(t){}return t?"https://luna.jd.com/debuglog/xapp":e}},_=0;function s(t){t=t||"tr-"+_++,this.name=t,this.logCache=[],this.env=[],this.ext={},this.isReady=s.isWxDataReady,s.loggerList&&s.loggerList instanceof Array&&s.loggerList.push(this),s.isInitJda||(s.initJda(),s.isInitJda=!0)}s.loggerList=[],s.dependList={sysinfo:0,netType:0},s.isWxDataReady=!1,s.instance=!1,s.getInstance=function(){return s.instance||(s.instance=new s)},s.getMulInstance=function(t){return new s(t)},s.dataReady=function(t){if(!s.isWxDataReady){for(var e in s.dependList[t]=1,s.dependList)if(!s.dependList[e])return;s.isWxDataReady=!0,e=0;for(var n=s.loggerList.length;e<n;e++)s.loggerList[e].ready();delete s.loggerList}},s.pr=s.prototype,s.pr.ready=function(){this.isReady=!0;for(var t=this.logCache.length,e=0;e<t;e++)this.sendData.apply(this,this.logCache[e])},s.pr.sendData=function(t,e,n){var i;(i="pv"==e?this.initPvData(n):"cl"==e?this.initClickData(n):"cd"==e?this.initShoppingData(n):"od"==e?this.initOrderData(n):"sr"==e?this.initPageUnloadData(n):"ep"==e?this.initExposureData(n):n).tpc=t,i.report_ts=o()/1e3,i.token=s.md5(i.report_ts+a.md5Salt),i.data[0].typ=e,i.data[0].debugId=this.env[B]||"",this.request(i,"sr"==e||"cl"==e)},s.pr.send=function(t,e,n){this.isReady?this.sendData.apply(this,arguments):this.logCache.push(arguments)},s.pr.request=function(t,e){var n=!1,i=!!this.env[B];if(x({url:a.addr(i)+"?std="+t.std,data:t,method:"POST",header:{"content-type":"application/json"},success:function(t){n=!0}}),e)for(var r=o()+100;o()<r||n;);},s.pr.exports=function(){var t=this;return{set:function(e){t.setData(e)},pv:function(e){t.lastPvTime&&o()-t.lastPvTime<100||(t.lastPvTime=o(),t.setData(e),t.setupPageview(!0),t.send("wx_app.000000","pv",e))},click:function(e){t.send("wx_app.000001","cl",e)},exposure:function(e){t.send("wx_app.000005","ep",e)},autoClick:function(e){var n,i=e.target.dataset,x=e.currentTarget.dataset;if(i&&i.eid?n=i:x&&x.eid&&(n=x),n){var r={eid:n.eid,elevel:n.elevel,eparam:n.eparam,pname:n.pname,pparam:n.pparam,target:n.target,event:e};t.send("wx_app.000001","cl",r)}},addToCart:function(e){t.send("wx_app.000002","cd",e)},order:function(e){t.send("wx_app.000003","od",e)},pageUnload:function(e){t.send("wx_app.000004","sr",e)},getSeries:function(){return t.env[C]||(t.setupPageview(),t.env[C]=!0),JSON.stringify(t.getSeriesData())},urlAddSeries:function(t){var e=(t||"").indexOf("#"),n="wxappSeries="+encodeURIComponent(this.getSeries());return e>-1?e===t.length-1?t+n:t+"&"+n:t+"#"+n},setMParam:function(e){return t.setMParam(e)},getJda:function(){return n(a.jdaKey)},getJdv:function(){return n(a.jdvKey)},getStorage:function(t){return n(t)},setStorage:function(t,e){return i(t,e)},setJdv:function(t){return t&&5===t.split("|").length&&i(a.jdvKey,t+"|"+o())}}},function(t){function e(t,e,n,i,x,r){return c((a=c(c(e,t),c(i,r)))<<(_=x)|a>>>32-_,n);var a,_}function n(t,n,i,x,r,c,a){return e(n&i|~n&x,t,n,r,c,a)}function i(t,n,i,x,r,c,a){return e(n&x|i&~x,t,n,r,c,a)}function x(t,n,i,x,r,c,a){return e(n^i^x,t,n,r,c,a)}function r(t,n,i,x,r,c,a){return e(i^(n|~x),t,n,r,c,a)}function c(t,e){var n=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(n>>16)<<16|65535&n}s.md5=function(t){return function(t){for(var e,n="0123456789abcdef",i="",x=0;x<t.length;x++)e=t.charCodeAt(x),i+=n.charAt(e>>>4&15)+n.charAt(15&e);return i}(function(t){return function(t){for(var e="",n=0;n<32*t.length;n+=8)e+=String.fromCharCode(t[n>>5]>>>n%32&255);return e}(function(t,e){t[e>>5]|=128<<e%32,t[14+(e+64>>>9<<4)]=e;for(var a=1732584193,_=-271733879,s=-1732584194,o=271733878,d=0;d<t.length;d+=16){var p=a,u=_,h=s,l=o;_=r(_=r(_=r(_=r(_=x(_=x(_=x(_=x(_=i(_=i(_=i(_=i(_=n(_=n(_=n(_=n(_,s=n(s,o=n(o,a=n(a,_,s,o,t[d+0],7,-680876936),_,s,t[d+1],12,-389564586),a,_,t[d+2],17,606105819),o,a,t[d+3],22,-1044525330),s=n(s,o=n(o,a=n(a,_,s,o,t[d+4],7,-176418897),_,s,t[d+5],12,1200080426),a,_,t[d+6],17,-1473231341),o,a,t[d+7],22,-45705983),s=n(s,o=n(o,a=n(a,_,s,o,t[d+8],7,1770035416),_,s,t[d+9],12,-1958414417),a,_,t[d+10],17,-42063),o,a,t[d+11],22,-1990404162),s=n(s,o=n(o,a=n(a,_,s,o,t[d+12],7,1804603682),_,s,t[d+13],12,-40341101),a,_,t[d+14],17,-1502002290),o,a,t[d+15],22,1236535329),s=i(s,o=i(o,a=i(a,_,s,o,t[d+1],5,-165796510),_,s,t[d+6],9,-1069501632),a,_,t[d+11],14,643717713),o,a,t[d+0],20,-373897302),s=i(s,o=i(o,a=i(a,_,s,o,t[d+5],5,-701558691),_,s,t[d+10],9,38016083),a,_,t[d+15],14,-660478335),o,a,t[d+4],20,-405537848),s=i(s,o=i(o,a=i(a,_,s,o,t[d+9],5,568446438),_,s,t[d+14],9,-1019803690),a,_,t[d+3],14,-187363961),o,a,t[d+8],20,1163531501),s=i(s,o=i(o,a=i(a,_,s,o,t[d+13],5,-1444681467),_,s,t[d+2],9,-51403784),a,_,t[d+7],14,1735328473),o,a,t[d+12],20,-1926607734),s=x(s,o=x(o,a=x(a,_,s,o,t[d+5],4,-378558),_,s,t[d+8],11,-2022574463),a,_,t[d+11],16,1839030562),o,a,t[d+14],23,-35309556),s=x(s,o=x(o,a=x(a,_,s,o,t[d+1],4,-1530992060),_,s,t[d+4],11,1272893353),a,_,t[d+7],16,-155497632),o,a,t[d+10],23,-1094730640),s=x(s,o=x(o,a=x(a,_,s,o,t[d+13],4,681279174),_,s,t[d+0],11,-358537222),a,_,t[d+3],16,-722521979),o,a,t[d+6],23,76029189),s=x(s,o=x(o,a=x(a,_,s,o,t[d+9],4,-640364487),_,s,t[d+12],11,-421815835),a,_,t[d+15],16,530742520),o,a,t[d+2],23,-995338651),s=r(s,o=r(o,a=r(a,_,s,o,t[d+0],6,-198630844),_,s,t[d+7],10,1126891415),a,_,t[d+14],15,-1416354905),o,a,t[d+5],21,-57434055),s=r(s,o=r(o,a=r(a,_,s,o,t[d+12],6,1700485571),_,s,t[d+3],10,-1894986606),a,_,t[d+10],15,-1051523),o,a,t[d+1],21,-2054922799),s=r(s,o=r(o,a=r(a,_,s,o,t[d+8],6,1873313359),_,s,t[d+15],10,-30611744),a,_,t[d+6],15,-1560198380),o,a,t[d+13],21,1309151649),s=r(s,o=r(o,a=r(a,_,s,o,t[d+4],6,-145523070),_,s,t[d+11],10,-1120210379),a,_,t[d+2],15,718787259),o,a,t[d+9],21,-343485551),a=c(a,p),_=c(_,u),s=c(s,h),o=c(o,l)}return Array(a,_,s,o)}(function(t){var e,n=Array(t.length>>2);for(e=0;e<n.length;e++)n[e]=0;for(e=0;e<8*t.length;e+=8)n[e>>5]|=(255&t.charCodeAt(e/8))<<e%32;return n}(t),8*t.length))}(function(t){for(var e,n,i="",x=-1;++x<t.length;)e=t.charCodeAt(x),n=x+1<t.length?t.charCodeAt(x+1):0,55296<=e&&e<=56319&&56320<=n&&n<=57343&&(e=65536+((1023&e)<<10)+(1023&n),x++),e<=127?i+=String.fromCharCode(e):e<=2047?i+=String.fromCharCode(192|e>>>6&31,128|63&e):e<=65535?i+=String.fromCharCode(224|e>>>12&15,128|e>>>6&63,128|63&e):e<=2097151&&(i+=String.fromCharCode(240|e>>>18&7,128|e>>>12&63,128|e>>>6&63,128|63&e));return i}(t)))}}();var o=function(){return(new Date).getTime()},d=function(){return o()+""+parseInt(2147483647*Math.random())},p=function(t){return"[object Object]"=={}.toString.call(t)},u=function(t,e){if(p(t)&&p(e))for(var n in e)t[n]=e[n]},h=function(t){var e=[];if(p(t))for(var n in t)"m_param"!==n&&e.push(n+"="+t[n]);return e.join("&")},l=function(t){if(p(t))for(var e in t)return!1;return!0},f=0,v=f++,g=f++,m=f++,w=f++,y=f++,j=f++,D=f++,k=f++,P=f++,C=f++,I=f++,S=f++,b=f++,q=f++,K=f++,z=f++,R=f++,A=f++,T=f++,U=f++,L=f++,E=f++,J=f++,M=f++,O=f++,W=f++,N=f++,X=f++,$=f++,Y=f++,F=f++,H=f++,Q=f++,V=f++,B=f++;s.pr.getData=function(t){for(var e={},n=0,i=t.length;n<i;n++){var x=t[n];e[x[0]]=this.env[x[1]]||""}return e};var G=null;s.pr.getPname=function(t){return(t=t||{}).pname||this.env[U]||this.env[b]||this.env[z]||""},s.pr.getPparam=function(t){return(t=t||{}).pparam||this.env[L]||this.env[q]||this.env[R]||""},s.pr.getUrl=function(){return this.env[b]||this.env[z]||""},s.pr.getUrlParam=function(){return this.env[q]||this.env[R]||""},s.pr.setupPageview=function(t){var x,r,c,_=this.env,u=o(),f=parseInt(u/1e3),v=n(a.jdaKey),C=n(a.jddKey),S=n(a.jdvKey),b=n(a.debugKey);_[I]=!0;try{var q=(dt=getCurrentPages())[dt.length-1];_[z]=q.route||q.__route__||"";var T=p(q.options)?q.options:{};_[R]=h(T)||"",_[A]=T,this.setMParam((this.env[K]||{}).m_param||T.m_param)}catch(t){}_[P]=!1,x=f,r=_,(c=(C||"").split(".")).length>1?r[P]=r[P]||1*c[1]+a.sessionTime<x:r[P]=!0;var U,L,M,O,W,Y,F,H,Z,tt,et,nt,it,xt,rt=function(t,n,i){var x=(t||"").split("|"),r="",c="",_="",s="",o=!0;x.length>=6&&n-x[5]<=a.jdvTimeMS&&(r=x[1],c=x[2],_=x[3],s=x[4],o=!1);var d=l(i[K])?i[A]:i[K],p=[];if(G&&e[G]){var u=e[G];p[0]=u[0],p[1]=encodeURIComponent(u[1]),p[2]=encodeURIComponent(u[2])||"none",p[3]=encodeURIComponent(u[3])||"-",G=null}d&&d.utm_source&&(p[0]=encodeURIComponent(d.utm_source),p[1]=encodeURIComponent(d.utm_campaign||"")||c,p[2]=encodeURIComponent(d.utm_medium||"")||_,p[3]=encodeURIComponent(d.utm_term||"")||s,s=p[3],o=!0);var h=!1;p.length>0&&"direct"!=p[0]?h=(p[0]!==r||p[1]!==c||p[2]!==_)&&"referral"!==p[2]:p.length>0&&"direct"==p[0]&&("direct"===r||!r)&&(h=p[1]!==c||p[2]!==_||p[3]!==s);var f="";return h&&(r=p[0]||r,c=p[1]||c,_=p[2]||_,s=p[3]||s),(o||h)&&(f=[1,r||"direct",c||"-",_||"none",s||"-",n].join("|")),i[P]=i[P]||h,f}(S,u,_),ct=(tt=f,et=_,nt=t,xt=1,(it=(C||"").split(".")).length>1?(et[P]=et[P]||1*it[1]+a.sessionTime<tt,xt=(et[P]?1:nt?1*it[0]+1:1*it[0])||1):et[P]=!0,et[j]=xt,xt+"."+tt),at=(U=f,L=_,H=1,Z=1,(F=(v||"").split(".")).length>5?(H=F[0]||H,M=F[1]||d(),O=F[2]||U,L[P]?(W=F[4]||U,Y=U,Z=1*F[5]+1||1):(W=F[3]||U,Y=F[4]||U,Z=1*F[5]||1)):(M=d(),O=W=Y=U,Z=1),L[Q]=H,L[g]=M,L[m]=O,L[w]=W,L[y]=Y,L[D]=Z,[H,M,O,W,Y,Z].join("."));i(a.jddKey,ct),i(a.jdaKey,at),rt&&i(a.jdvKey,rt),_[k]=rt||S,s.setAppData(),function(t){if(t[V]&&t[V].pv_sid&&t[V].pv_seq){var e=1*t[V].pv_sid,n=1*t[V].pv_seq;e>99999999||(e>t[D]||e==t[D]&&n>=t[j])&&(t[D]=e,t[j]=n+1)}}(_);var _t,st,ot=function(t,e,n){var i=l(n[K])?n[A]:n[K],x="",r="";if(i&&i.customerinfo)x=i.customerinfo,r=e;else{var c=t instanceof Array?t:[];2==c.length&&e-c[1]<a.customerInfoTime&&(x=c[0],r=c[1])}return n[$]=x,x?[x,r]:[]}(n(a.customerInfoKey),f,_);i(a.customerInfoKey,ot),_t=this.env,(st=n("jdwcx")||n("jdzdm"))&&(st.unionid&&(_t[N]=st.unionid),st.wxversion&&(_t[X]=st.wxversion));try{q=(dt=getCurrentPages())[dt.length-1];var dt,pt=p(q.options)?q.options:{},ut=decodeURIComponent(pt.scene),ht=new RegExp("(^|&)"+a.debugKey+"=([^&]*)(&|$)"),lt=ut.match(ht),ft=pt[a.debugKey];null!=lt&&(ft=lt[2]),ft?(i(a.debugKey,ft),b=ft):_[P]&&(i(a.debugKey,""),b=""),_[B]=b}catch(t){}if(_[P])_[E]="",_[J]="";else{var vt=n(a.referKey);_[E]=vt[0],_[J]=vt[1]}i(a.referKey,[this.getUrl(),this.getUrlParam()])},s.pr.initMulcommonData=function(){var t=s.instance&&s.instance.env||[],e={account:M,siteId:v,appid:O,openid:W,unionid:N};for(var n in e)this.env[e[n]]=this.env[e[n]]||t[e[n]]},s.pr.initPvData=function(t){this.pageLoadTime=o(),this.maxClickDeep=0,t=t||{};var e=this.baseEnv(),n=e.data[0];return n.page_id=this.env[T]||"",n.pname=this.getPname(t),n.pparam=this.getPparam(t),n.sku=this.env[Y]||"",n.shp=this.env[F]||"",n.tit=this.env[S]||"",n.ldt=this.env[H]||"",u(n.ext,t.ext),e},s.pr.initClickData=function(t){var e,n=this.baseEnv(),i=n.data[0];if(i.eid=t.eid||"",i.eparam=t.eparam||"",i.elevel=t.elevel||"",i.page_id=t.pageId||this.env[T]||"",i.pname=this.getPname(t),i.pparam=this.getPparam(t),i.tar=t.target||"",i.x=0,i.y=0,e=t.event,p(e)&&e.type&&e.target){var x=t.event,r=x.touches;if((!r||r.length<1)&&(r=x.changedTouches),r&&r.length>0){i.x=parseInt(r[0].pageX);var c=parseInt(r[0].pageY);i.y=c,c>this.maxClickDeep&&(this.maxClickDeep=c)}}return u(i.ext,t.ext),n},s.pr.initExposureData=s.pr.initClickData,s.pr.initShoppingData=function(t){var e=this.baseEnv(),n=e.data[0];return n.eid=t.eid||"",n.eparam=t.eparam||"",n.elevel=t.elevel||"",n.page_id=t.pageId||this.env[T]||"",n.pname=this.getPname(t),n.pparam=this.getPparam(t),n.sku_list=t.shoppingList?JSON.stringify(t.shoppingList):"",u(n.ext,t.ext),e},s.pr.initOrderData=function(t){var e=this.baseEnv(),n=e.data[0];return n.eid=t.eid||"",n.eparam=t.eparam||"",n.elevel=t.elevel||"",n.page_id=t.pageId||this.env[T]||"",n.pname=this.getPname(t),n.pparam=this.getPparam(t),n.sku_list=t.orderList?JSON.stringify(t.orderList):"",n.order_total_fee=t.total||0,n.sale_ord_id=t.orderid||"",u(n.ext,t.ext),e},s.pr.initPageUnloadData=function(t){var e=((o()-this.pageLoadTime)/1e3).toFixed(3),n=this.baseEnv(),i=n.data[0];return t=t||{},i.page_id=t.pageId||this.env[T]||"",i.pname=this.getPname(t),i.pparam=this.getPparam(t),i.alive_seconds=e,i.click_deep=this.maxClickDeep,u(i.ext,t.ext),n},function(){s.wxDat={};var t=s.wxDat;r({success:function(e){e&&(t.dvc=e.model,t.pixelRatio=(e.pixelRatio||"")+"",t.scr=parseInt(e.windowWidth)+"x"+parseInt(e.windowHeight),t.lang=e.language,t.wxver=e.version,t.sdkver=e.SDKVersion||"")},complete:function(){s.dataReady("sysinfo")}}),c({success:function(e){e&&(t.net=e.networkType)},complete:function(){s.dataReady("netType")}})}(),s.pr.setData=function(t){t=p(t)?t:{};var e=p(t.urlParam)?t.urlParam:{},i={skuid:[Y],shopid:[F],title:[S],loadtime:[H],url:[b],urlParam:[q,h],pname:[U],pparam:[L],pageId:[T]},x={account:[M],siteId:[v],appid:[O],openid:[W],unionid:[N]};for(var r in this.ext={},this.env[K]=e,this.setMParam(e.m_param),i){var c=i[r];this.env[c[0]]=t[r]?c[1]?c[1](t[r]):t[r]:"",delete t[r]}for(var r in x)c=x[r],this.env[c[0]]=t[r]?c[1]?c[1](t[r]):t[r]:this.env[c[0]]||"",delete t[r];for(var r in t)"ext"!==r&&(this.ext[r]=t[r]);this.env[O]||(this.env[O]=n("appid"))},s.appDat={},s.setAppData=function(t){try{var e={},x=n(a.sysExtKey);for(var r in u(e,x),u(e,t),e)s.appDat[r]=e[r];i(a.sysExtKey,e)}catch(t){}},s.clearAppData=function(){s.appDat={},function(t){try{wx.removeStorageSync(t)}catch(t){}}(a.sysExtKey)},s.scene=null,s.setScene=function(t){s.scene=t,G=t},s.pr.setMParam=function(t){try{var e=JSON.parse(t);this.env[V]=p(e)?e:{}}catch(t){this.env[V]={}}},s.pr.baseEnv=function(){n(a.jddKey).split("."),this===s.instance?this.env[I]||this.setupPageview():this.initCommon||(this.initMulcommonData(),this.initCommon=!0);var t=this.env,e=s.wxDat,i={cli:"wx-app",std:t[v]||"WXAPP-JA2016-1",uuid:t[g]||"",scr:e.scr||"",dvc:e.dvc||"",lang:e.lang||"",appkey:t[X]||"",appid:t[O]||"",openid:t[W]||"",unionid:t[N]||"",gender:e.gender||"",city:e.city||"",province:e.province||"",country:e.country||"",wxver:e.wxver||"",data:[]},x=[["realUrl",z],["realParam",R],["ref",E],["rpr",J],["seq",j],["vts",D],["pin",M],["fst",m],["pst",w],["vct",y]],r=this.getData(x);return r.jsver="WX2.1.4",r.net=e.net||"",r.lat=e.lat||"",r.lon=e.lon||"",r.speed=e.speed||"",r.accuracy=e.accuracy||"",r.pixelRatio=e.pixelRatio||"",r.jdv=t[k]||"",r.customerInfo=t[$]||"",r.ctp=this.getUrl(),r.par=this.getUrlParam(),r.unpl=n("unpl")||"",r.scene=s.scene||"",r.sdkver=e.sdkver||"",r.ext={},r.std_param=s.appDat,u(r.ext,this.ext),u(r.ext,s.appDat),i.data.push(r),i},s.pr.getSeriesData=function(){var t=this.env,e={uuid:t[g]||"",std:t[v]||"WXAPP-JA2016-1",seq:t[j],vts:t[D]};return t[X]&&(e.appkey=t[X]),t[O]&&(e.appid=t[O]),t[B]&&(e.debugId=t[B]),e},s.initJda=function(){var t=n(a.jdaKey);if(!t){var e=o();t=[1,d(),e,e,e,0].join("."),i(a.jdaKey,t)}return t},module.exports={init:function(t){return s.getInstance().exports()},instance:function(t){return s.getMulInstance(t).exports()},usePlugin:function(e){if(e)try{t=requirePlugin(e)}catch(t){}},setAppData:function(t){s.setAppData(t)},clearAppData:function(){s.clearAppData()},setScene:function(t){s.setScene(t)}}}(); 
 			}); 
		define("utils/wxRequestApi.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ELKSendError=function(e){},exports.ELKSendEvent=function(e){},exports.wxRequestApi=function(t,o){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"GET",r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:2,c=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},a=arguments.length>5?arguments[5]:void 0,u={functionId:t,appid:a||"u",_t:(new Date).getTime(),body:"POST"===i?JSON.stringify(o):o,loginType:r,client:"wh5",clientVersion:"1.0.0"};1===r&&(u.loginWQBiz="union_promotion");return(0,e.getGiasJsToken)().then((function(e){var o=e.jsToken,a=void 0===o?"":o;return a&&(u["x-api-eid-token"]=a),new Promise((function(e,o){var a=1===r&&c.getAuthToken?"".concat(c.getAuthToken()):"",d=function(){var n={Cookie:"".concat(1===r?"wq_auth_token="+a:"",";shshshfpb=")};"POST"===i&&(n["content-type"]="application/x-www-form-urlencoded"),wx.request({url:"https://api.m.jd.com/api",data:u,method:i,header:n,success:function(n){200==n.data.code||0===n.data.code?e(n):o(n)},fail:function(e){console.log(e)}})};n(t,u.body).then((function(e){e&&(u.h5st=e),d()})).catch((function(){d()}))}))}))};var e=require("./handelRisk/getJsToken"),n=require("./addSign").default;(0,e.fmInit)({},!0); 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/commonModel/commonModel.js';global.__wxRouteBegin = true; 	define("components/commonModel/commonModel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t,o,r,n=function(){function e(e,t){for(var o=0;o<t.length;o++){var r=t[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,o,r){return o&&e(t.prototype,o),r&&e(t,r),t}}(),i=require("../../npm/@tarojs/taro-weapp/index.js");(r=i)&&r.__esModule;function a(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function c(t,o){if(t)return!o||"object"!=e(o)&&"function"!=typeof o?t:o;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}o=t=function(){function t(){var e,o;a(this,t);for(var r=arguments.length,n=Array(r),i=0;i<r;i++)n[i]=arguments[i];return(e=o=c(this,(o=t.__proto__||Object.getPrototypeOf(t)).call.apply(o,[this].concat(n)))).$usedState=["content","hideRecommendModal","__fn_onClick"],o.customComponents=[],c(o,e)}return function(t,o){if("function"!=typeof o&&null!==o)throw new TypeError("Super expression must either be null or a function, not "+e(o));t.prototype=Object.create(o&&o.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),o&&(Object.setPrototypeOf?Object.setPrototypeOf(t,o):t.__proto__=o)}(t,i.Component),n(t,[{key:"_constructor",value:function(e){(function e(t,o,r){null===t&&(t=Function.prototype);var n=Object.getOwnPropertyDescriptor(t,o);return void 0!==n?"value"in n?n.value:void 0!==(n=n.get)?n.call(r):void 0:null!==(n=Object.getPrototypeOf(t))?e(n,o,r):void 0})(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix;var e=this.__props.content;return Object.assign(this.__state,{content:e}),this.__state}},{key:"funPrivateGPgmf",value:function(){return this.props.hideRecommendModal.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),t}(),t.$$events=["funPrivateGPgmf"],t.$$componentPath="components/commonModel/commonModel";var p=o;exports.default=p,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(p)); 
 			}); 	require("components/commonModel/commonModel.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/container/container.js';global.__wxRouteBegin = true; 	define("components/container/container.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var o,t,n=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t,n=arguments[o];for(t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},i=function(){function e(e,o){for(var t=0;t<o.length;t++){var n=o[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(o,t,n){return t&&e(o.prototype,t),n&&e(o,n),o}}(),a=require("../../npm/@tarojs/taro-weapp/index.js"),r=_(a),s=_(require("../../utils/ping.weapp.js")),c=require("../../utils/envUtil.weapp.js"),u=require("../../utils/draSend.js"),p=require("../../utils/index.js"),l=_(p),d=require("../../utils/config.js"),m=_(require("../../service/service.js"));function _(e){return e&&e.__esModule?e:{default:e}}function f(e,o){if(!(e instanceof o))throw new TypeError("Cannot call a class as a function")}function h(o,t){if(o)return!t||"object"!=e(t)&&"function"!=typeof t?o:t;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}var g="1.0.3",C=(t=o=function(){function o(){var e,t;f(this,o);for(var i=arguments.length,a=Array(i),_=0;_<i;_++)a[_]=arguments[_];return(e=t=h(this,(e=o.__proto__||Object.getPrototypeOf(o)).call.apply(e,[this].concat(a)))).$usedState=["$compid__3","$compid__4","$compid__5","$compid__6","$compid__7","$compid__8","$compid__9","$compid__10","$compid__11","pageType","loading","mainInfo","container","couponModal","skuFinalPriceInfo","showPurchaseDetail"],t.showUnionGiftCoupon=function(){t.loadingContainer();var e={sku:l.default.getQueryString("sku"),q:l.default.getQueryString("q"),d:l.default.getQueryString("d"),platform:l.default.getPlatform(),qdPageId:"JA2019_2732071",proType:l.default.getQueryString("proType"),mdClickId:d.PAYMENT_COUPON_EVENT_ID.exposure};m.default.showUnionGiftCoupon(e).then((function(o){var n,i,a,m,_,f,h,g;t.setState({loading:!1}),console.log("展示接口返回了！",o),0===o.code?(t.normalContainer(),i=(g=o.data).skuInfo,n=void 0===i?{}:i,i=void 0===(i=g.giftCoupon)?{}:i,a=void 0===(a=g.commonCoupon)?{}:a,f=g.recommendCoupon,m=void 0===f?{}:f,g.loginType,f=g.skuFinalPriceInfo,_=void 0===f?{}:f,f=g.userType,g=g.deliverPrizeInfo,h=void 0===g?{}:g,console.log("skuFinalPriceInfo: ",_),i&&0!==Object.keys(i).length&&-1001!==i.code&&(1!==i.limitOrganization||"4"===l.default.getQueryString("tuType")&&"wq"===l.default.getEnv())||(i={status:5}),a&&0!==Object.keys(a).length||(a={status:5}),m&&0!==Object.keys(m).length||(m={status:5}),_&&200!==_.code&&(_={couponList:[]}),5!==(h=h&&0!==Object.keys(h).length?h:{status:5}).status&&s.default.reportPaymentCoupon(d.PAYMENT_COUPON_EVENT_ID.exposure,{yxfk:"CPSPageCouponIssuance*用户增长部_CPS二合一页面发券*JA2019_2732071"}),c.handleOpenApp&&(0,c.handleOpenApp)(n),(1===(g=t.props.pageType)&&5==i.status&&5===a.status||0===g&&5===a.status)&&(t.errorContainer(),(0,u.CouponWares_ShowCouponErrStatus)({param:e,res:o}),g=i.code&&d.PID_ERROR_CODE.includes(i.code)?"code="+i.code:void 0,l.default.goProductDetail(n.skuId,l.default.getQueryString("tuType"),g),(0,c.dealNoSku)(n.skuId,t.showUnionGiftCoupon)),t.setState({mainInfo:{skuInfo:n,giftCoupon:i,commonCoupon:a,recommendCoupon:m,skuFinalPriceInfo:_,userType:f,deliverPrizeInfo:h}},(function(){m&&5!==m.status||_&&_.purchasePrice||h&&5!==h.status||setTimeout((function(){t.callBackFunc()}),200);var e=n.skuName,o=n.imageUrl,i=(n.couponAfterPrice,"https://u.jd.com/"+l.default.getQueryString("d")),a=(o=l.default.imgHeader+"s300x300_"+o,(s=p.UnionJumpUtil.userCustomConfig&&p.UnionJumpUtil.userCustomConfig()||{}).miniProgramUnplSource),s=s.miniProgramSharePath;a="13"===a&&s?s:"/pages/proxy/union/union";r.default.setStorageSync("union_share_obj",{title:e,path:a+"?spreadUrl="+i,imageUrl:o})}))):(601===o.code&&(o.msg="抱歉，您当前无可以领取的优惠~"),(0,u.CouponWares_ShowCouponNotSuccess)({param:e,res:o}),t.errorContainer(o.msg))})).catch((function(o){t.setState({loading:!1}),(0,u.CouponWares_ShowCouponCatchException)({err:o.toString(),param:e}),console.log("Turbo Console Log: Data -> showUnionGiftCoupon -> err",o),t.errorContainer("抱歉，您当前无可领取的优惠券..")}))},t.errorContainer=function(e){t.setState({container:n({},t.state.container,{containerStatus:1,errorMsg:e})})},t.loadingContainer=function(){t.setState({container:n({},t.state.container,{containerStatus:2})})},t.normalContainer=function(){t.setState({container:n({},t.state.container,{containerStatus:0})})},t.receiveCoupon=function(e,o,i,a){t.setState({mainInfo:n({},t.state.mainInfo,{commonCoupon:n({},t.state.mainInfo.commonCoupon,{rece_code:e.rece_code,rece_msg:e.rece_msg}),recommendCoupon:n({},t.state.mainInfo.recommendCoupon,{recommendCouponResult:i}),giftCoupon:n({},t.state.mainInfo.giftCoupon,{rece_code:o.rece_code,rece_msg:o.rece_msg}),deliverPrizeInfo:n({},t.state.mainInfo.deliverPrizeInfo,{rece_code:a.rece_code,rece_msg:a.rece_msg})})},(function(){t.showModal()}))},t.showModal=function(){t.setState({container:n({},t.state.container,{modalVisible:!0})})},t.hideModal=function(){t.setState({container:n({},t.state.container,{modalVisible:!1})})},t.hideRecommendModal=function(){t.setState({couponModal:{show:!1}})},t.showRecommendModal=function(e){t.setState({couponModal:n({show:!0},e)})},t.checkModelTip=function(e){t.setState({container:n({},t.state.container,{showModelDetail:e})})},t.dataCallback=function(e){t.callBackFunc=e},t.showPurchaseDetailModel=function(){s.default.reportShowPurchaseDetail(),t.setState({showPurchaseDetail:!0})},t.hidePurchaseDetail=function(){t.setState({showPurchaseDetail:!1})},t.customComponents=["PurchaseModelDetail","StyleContainer","Coupon","Wares","CommonModel","Explain","Modal"],h(t,e)}return function(o,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+e(t));o.prototype=Object.create(t&&t.prototype,{constructor:{value:o,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(o,t):o.__proto__=t)}(o,a.Component),i(o,[{key:"_constructor",value:function(e){(function e(o,t,n){null===o&&(o=Function.prototype);var i=Object.getOwnPropertyDescriptor(o,t);return void 0!==i?"value"in i?i.value:void 0!==(i=i.get)?i.call(n):void 0:null!==(i=Object.getPrototypeOf(o))?e(i,t,n):void 0})(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,e),this.state={mainInfo:{skuInfo:{},giftCoupon:{type:2},commonCoupon:{type:1},recommendCoupon:{},deliverPrizeInfo:{type:1},skuFinalPriceInfo:{},userType:0},container:{containerStatus:1,errorMsg:"抱歉当前无可用优惠券！",modalVisible:!1,showModelDetail:!0},couponModal:{show:!1,content:""},skuFinalPriceInfo:{},showPurchaseDetail:!1,loading:!0},this.$$refs=[]}},{key:"componentWillReceiveProps",value:function(e){console.log(e)}},{key:"componentWillUnmount",value:function(){}},{key:"componentWillMount",value:function(){(0,c.fmInit)(this.$scope),console.log("@@当前代码版本@@："+g),l.default.getPlatform(),this.showUnionGiftCoupon(),this.callBackFunc=function(){console.log("this is a empty functions")}}},{key:"componentDidMount",value:function(){s.default.pv(),s.default.reportUnpl()}},{key:"componentDidShow",value:function(){}},{key:"componentDidHide",value:function(){}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,o=(0,a.genCompid)(e+"$compid__3"),t=(0,a.genCompid)(e+"$compid__4"),i=(0,a.genCompid)(e+"$compid__5"),r=(0,a.genCompid)(e+"$compid__6"),s=(0,a.genCompid)(e+"$compid__7"),c=(0,a.genCompid)(e+"$compid__8"),u=(0,a.genCompid)(e+"$compid__9"),p=(0,a.genCompid)(e+"$compid__10"),l=(e=(0,a.genCompid)(e+"$compid__11"),this.__props.pageType);return this.__state.mainInfo.userType,this.__state.mainInfo.skuInfo&&this.__state.mainInfo.skuInfo.playUrl,this.__state.loading,a.propsManager.set(n({},this.__state,{callBackFunc:this.callBackFunc,hidePurchaseDetail:this.hidePurchaseDetail,skuFinalPriceInfo:this.__state.mainInfo.skuFinalPriceInfo}),o),a.propsManager.set(n({},this.__state.container),t),a.propsManager.set(n({pageType:l},this.__state,{hideModal:this.hideModal,showRecommendModal:this.showRecommendModal,dataCallback:this.dataCallback,receiveCoupon:this.receiveCoupon,checkModelTip:this.checkModelTip}),i),a.propsManager.set(n({},this.__state,{showPurchaseDetailModel:this.showPurchaseDetailModel}),r),a.propsManager.set({hideRecommendModal:this.hideRecommendModal,content:this.__state.couponModal.content},s),a.propsManager.set(n({},this.__state),c),a.propsManager.set(n({},this.__state),u),a.propsManager.set(n({pageType:l},this.__state,{hideModal:this.hideModal,dataCallback:this.dataCallback,receiveCoupon:this.receiveCoupon}),p),a.propsManager.set(n({},this.__state),e),Object.assign(this.__state,{$compid__3:o,$compid__4:t,$compid__5:i,$compid__6:r,$compid__7:s,$compid__8:c,$compid__9:u,$compid__10:p,$compid__11:e,pageType:l}),this.__state}}]),o}(),o.$$events=[],o.$$componentPath="components/container/container",t);exports.default=C,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(C)); 
 			}); 	require("components/container/container.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/countdown/countdown.js';global.__wxRouteBegin = true; 	define("components/countdown/countdown.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var e,n,o,r=function(){function t(t,e){for(var n=0;n<e.length;n++){var o=e[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}return function(e,n,o){return n&&t(e.prototype,n),o&&t(e,o),e}}(),i=require("../../npm/@tarojs/taro-weapp/index.js");(o=i)&&o.__esModule;function a(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function s(e,n){if(e)return!n||"object"!=t(n)&&"function"!=typeof n?e:n;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}n=e=function(){function e(){var t,n;a(this,e);for(var o=arguments.length,r=Array(o),i=0;i<o;i++)r[i]=arguments[i];return(t=n=s(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp","result","timer","isEnd","beginTime","endTime"],n.startCountDown=function(){var t=setInterval((function(){n.state.result<=1e3?(clearInterval(n.state.timer),window&&window.location.reload()):n.setState({result:n.state.result-1e3})}),1e3);n.setState({timer:t})},n.customComponents=[],s(n,t)}return function(e,n){if("function"!=typeof n&&null!==n)throw new TypeError("Super expression must either be null or a function, not "+t(n));e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),n&&(Object.setPrototypeOf?Object.setPrototypeOf(e,n):e.__proto__=n)}(e,i.Component),r(e,[{key:"_constructor",value:function(t){(function t(e,n,o){null===e&&(e=Function.prototype);var r=Object.getOwnPropertyDescriptor(e,n);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(o):void 0:null!==(r=Object.getPrototypeOf(e))?t(r,n,o):void 0})(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.state={result:0,timer:{},isEnd:!1},this.$$refs=[]}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix;var t=c(this.__state.result);return Object.assign(this.__state,{anonymousState__temp:t}),this.__state}},{key:"componentDidMount",value:function(){var t=this,e=(n=this.props).beginTime,n=n.endTime;n=Number(n)-Number(e);this.setState({result:n},(function(){t.startCountDown()}))}},{key:"componentDidUpdate",value:function(){var t,e,n=this;this.state.isEnd&&(t=(e=this.props).beginTime,e=e.endTime,this.setState({result:e-t,isEnd:!1},(function(){n.startCountDown()})))}}]),e}(),e.$$events=[],e.$$componentPath="components/countdown/countdown";var u=n;function c(t){var e=Math.floor(t/24/1e3/60/60),n=Math.floor(t/1e3/60/60-24*e),o=Math.floor(t/1e3/60-1440*e-60*n);return(e?e+"天":"")+(9<n?n:"0"+n)+":"+(9<o?o:"0"+o)+":"+(9<(t=Math.floor(t/1e3-86400*e-3600*n-60*o))?t:"0"+t)}exports.default=u,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(u)); 
 			}); 	require("components/countdown/countdown.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/coupon/coupon-bar/coupon-bar.js';global.__wxRouteBegin = true; 	define("components/coupon/coupon-bar/coupon-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t,o,n=function(){function e(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,o,n){return o&&e(t.prototype,o),n&&e(t,n),t}}(),r=require("../../../npm/@tarojs/taro-weapp/index.js"),i=(p(r),p(require("../../../utils/index.js"))),u=require("../../../utils/envUtil.weapp.js"),a=p(require("../../../utils/ping.weapp.js")),s=(require("../../priceContent/priceContent.js"),require("../../../utils/config.js"));function p(e){return e&&e.__esModule?e:{default:e}}function c(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function m(t,o){if(t)return!o||"object"!=e(o)&&"function"!=typeof o?t:o;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}var l="“乐享嘉年华”是一款由京东联盟发起的抽奖活动，随机邀请京东登陆用户参与，抽奖结果每天更新，以实际领取结果为准，奖品范围包含京东红包、限品类东券等，活动最终解释权归京东所有",_=(o=t=function(){function t(){var e,o;c(this,t);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=o=m(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","$compid__16","$compid__17","status","type","isWeapp","isRecommendNew","rece_msg","expireType","code","rece_code","couponId","activityEndTime","currentTime","isDiscountCoupon","msg","couponInfo","venderName","getUnionGiftCoupon","showRecommendModal"],o._computeFont=function(e){return 13<(e=String(e).length)?"min":10<e?"mid":""},o.barClick=function(){0===o.props.couponInfo.status&&o.props.getUnionGiftCoupon(),1===o.props.couponInfo.type?a.default.clickCoupon():a.default.clickGift()},o.showModel=function(e){e.stopPropagation(),console.log("this.props: ",o.props.showRecommendModal),o.props.showRecommendModal({content:l}),console.log("this.props: ",o.props)},o.customComponents=["Countdown"],m(o,e)}return function(t,o){if("function"!=typeof o&&null!==o)throw new TypeError("Super expression must either be null or a function, not "+e(o));t.prototype=Object.create(o&&o.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),o&&(Object.setPrototypeOf?Object.setPrototypeOf(t,o):t.__proto__=o)}(t,r.Component),n(t,[{key:"_constructor",value:function(e){(function e(t,o,n){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,o);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(n):void 0:null!==(r=Object.getPrototypeOf(t))?e(r,o,n):void 0})(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(0,r.genCompid)(e+"$compid__16"),o=(e=(0,r.genCompid)(e+"$compid__17"),(w=(C=this.__props).couponInfo).code),n=w.msg,a=w.rece_code,p=w.rece_msg,c=w.discount,m=(w.couponType,w.type),l=w.couponStyle,_=w.quota,d=w.beginTime,y=w.endTime,f=w.currentTime,g=w.addDays,h=w.status,v=w.expireType,b=w.activityBeginTime,T=w.activityEndTime,S=w.couponTitle,w=(w.giftInfo,w.limitPlatform,w.limitOrganization,w.couponId),C=C.venderName,O=[3,4].includes(m),j=3===l,k=(l=5!==h?"couponBar "+this._getBgClassName(m,l)+" "+(w||s.ERROR_CODE.includes(o)||0!==h&&1!==h&&4!==h?"disabled":""):null,c=5!==h?j?Number(Number(10*c).toFixed(2)):c||"- -":null,_=5!==h?this._getQuotaStr(m,_):null,!this._getHighDiscount()||0===o&&0!==a&&p?null:this._getHighDiscount()),x=5!==h?"bold "+this._computeFont(this._getVenderName(m,C))+" "+(5===m?"pay-coupon-info":""):null,D=(C=5!==h?this._getVenderName(m,C):null,O&&!p?this._getCouponTypeStr(m):null);g=0!==v?1===v?Number(g)?"领取之日起"+(g||" - - ")+"天有效":"领取之后当天有效":d?i.default.dateFormat(d)+"-"+i.default.dateFormat(y):"- -":null,d=5!==h?"label "+this._statusMap(h)+" "+(0===a?"received":""):null,y=S&&(-1<S.indexOf("新人")||-1<S.indexOf("拉新")),S=this._getHighDiscount()&&!(0===o&&0!==a&&p);return r.propsManager.set({beginTime:f,endTime:T},t),r.propsManager.set({beginTime:f,endTime:b},e),Object.assign(this.__state,{anonymousState__temp:l,anonymousState__temp2:c,anonymousState__temp3:_,anonymousState__temp4:k,anonymousState__temp5:x,anonymousState__temp6:C,anonymousState__temp7:D,anonymousState__temp8:g,anonymousState__temp9:d,anonymousState__temp10:y,anonymousState__temp11:S,$compid__16:t,$compid__17:e,status:h,type:m,isWeapp:u.isWeapp,isRecommendNew:O,rece_msg:p,expireType:v,code:o,rece_code:a,couponId:w,activityEndTime:T,currentTime:f,isDiscountCoupon:j,msg:n}),this.__state}},{key:"_getHighDiscount",value:function(){var e=void 0===(e=this.props.couponInfo.discountDesc)?"{}":e;return console.log("discountDesc: ",e),JSON.parse(e).high||""}},{key:"_statusMap",value:function(e){var t=this.props.couponInfo,o=t.activityEndTime,n=t.currentTime,r=t.type,i=t.couponId;switch(e){case 0:return o-n<=864e5&&2===r?"bar":"";case 1:return i?"badreceived":"received";case 2:case 5:case 6:case 7:return"soldout";case 8:return"nofresh";case 3:return"ended";case 4:return"bar";default:return""}}},{key:"_getQuotaStr",value:function(e,t){switch(e){case 3:return"无门槛使用";case 5:return"无门槛支付券";default:return"满"+(t||"- -")+"可用"}}},{key:"_getCouponTypeStr",value:function(e){switch(e){case 3:return"全品类可用";case 4:return"限品类东券";default:return""}}},{key:"_getBgClassName",value:function(e,t){if(3===t)return"discountCoupon";switch(e){case 2:return"pink";case 3:return"recommendRed";case 4:return"recommendCoupon";case 5:return"paymentCoupon";default:return""}}},{key:"_getVenderName",value:function(e,t){switch(e){case 2:return"京享礼金";case 3:case 4:return'"乐享嘉年华"活动用户专属';case 5:return this.props.couponInfo.couponTitle||("BT"===this.props.couponInfo.prizeType?"京东白条券":"京东支付券");default:return t}}}]),t}(),t.$$events=["barClick","showModel"],t.defaultProps={couponInfo:{code:0,msg:"",rece_code:0,rece_msg:"",discount:0,couponType:1,couponKind:1,couponStyle:0,type:1,quota:0,beginTime:0,endTime:0,currentTime:0,addDays:0,status:-1,expireType:5,activityBeginTime:0,activityEndTime:0,discountDesc:"{}"},venderName:"专享福利券"},t.$$componentPath="components/coupon/coupon-bar/coupon-bar",o);exports.default=_,Component(require("../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(_)); 
 			}); 	require("components/coupon/coupon-bar/coupon-bar.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/coupon/coupon.js';global.__wxRouteBegin = true; 	define("components/coupon/coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var o=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var e,t,n=Object.assign||function(o){for(var e=1;e<arguments.length;e++){var t,n=arguments[e];for(t in n)Object.prototype.hasOwnProperty.call(n,t)&&(o[t]=n[t])}return o},i=function(){function o(o,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(o,n.key,n)}}return function(e,t,n){return t&&o(e.prototype,t),n&&o(e,n),e}}(),r=require("../../npm/@tarojs/taro-weapp/index.js"),u=m(r),a=m(require("../../utils/ping.weapp.js")),c=require("../../utils/draSend.js"),p=require("../../utils/index.js"),s=m(p),d=require("../../utils/envUtil.weapp.js"),l=m(require("../../service/service.js")),f=require("../../utils/config.js");function m(o){return o&&o.__esModule?o:{default:o}}function g(o,e){if(!(o instanceof e))throw new TypeError("Cannot call a class as a function")}function _(e,t){if(e)return!t||"object"!=o(t)&&"function"!=typeof t?e:t;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}var C=(t=e=function(){function e(){var o,t;g(this,e);for(var i=arguments.length,r=Array(i),m=0;m<i;m++)r[m]=arguments[m];return(o=t=_(this,(o=e.__proto__||Object.getPrototypeOf(e)).call.apply(o,[this].concat(r)))).$usedState=["anonymousState__temp","$compid__12","$compid__13","$compid__14","$compid__15","containerStatus","pageType","isJDApp","isJDMini","giftCoupon","commonCoupon","undefined","errorMsg","mainInfo","container","showRecommendModal","dataCallback","checkModelTip","receiveCoupon","hideModal"],t.getUnionGiftCoupon=function(){a.default.getCoupon();var o=t.props,e=((r=(v=o.mainInfo).skuInfo).type,r.purchaseNum),i=r.skuId,r=v.giftCoupon,m=v.recommendCoupon,g=void 0===(g=(C=v.skuFinalPriceInfo).couponList)?[]:g,_=C.purchasePrice,C=C.purchaseNum,v=v.deliverPrizeInfo,y=o.pageType,O=(5!==v.status&&a.default.reportPaymentCoupon(f.PAYMENT_COUPON_EVENT_ID.click,{yxfk:"CPSPageCouponIssuance*用户增长部_CPS二合一页面发券*点击领取"}),{sku:s.default.getQueryString("sku"),q:s.default.getQueryString("q"),d:s.default.getQueryString("d"),platform:s.default.getPlatform(),giftInfo:r.giftInfo||"",priceType:0<_?2:1,purchaseNum:1<C?C:e,qdPageId:"JA2019_2732071",mdClickId:f.PAYMENT_COUPON_EVENT_ID.click}),P=[];m&&m.recommendCouponUrl&&P.push(m),g&&g.length&&g.map((function(o){o.recommendCouponUrl&&P.push(o)})),v&&5!==v.status&&v.recommendCouponUrl&&P.push(v),O.recommendCouponUrl=P.map((function(o){return o.recommendCouponUrl})),l.default.getUnionGiftCoupon(O).then((function(o){var e,r,l,m,g;console.log("领券接口返回了！",o),0===o.code?(e=(g=o.data).giftCoupon,r=g.commonCoupon,g=void 0===(g=g.recommendCouponList)?[]:g,e&&0!==Object.keys(e).length&&-1001!==e.code&&!f.PID_ERROR_CODE.includes(e.code)||(e={status:5}),r&&0!==Object.keys(r).length&&!f.PID_ERROR_CODE.includes(e.code)||(r={status:5}),l=(g=g.map((function(o,e){return o&&0!==Object.keys(o).length&&!f.PID_ERROR_CODE.includes(o.code)||(o={status:5}),n({},P[e],{rece_code:o.code,rece_msg:o.msg},o)}))).find((function(o){return 5===o.couponType})),t.props.checkModelTip(!0),t.props.receiveCoupon({rece_code:r.code,rece_msg:r.msg},{rece_code:e.code,rece_msg:e.msg},g,{rece_code:l&&l.code,rece_msg:l&&l.msg}),a.default.receiveResult(),m=t.props.mainInfo,p.isJDApp||p.isJDMini||1!==y||1!==m.giftCoupon.limitPlatform||0!==e.code&&1!==m.giftCoupon.status?setTimeout((function(){t.props.hideModal();var o=m.giftCoupon.code&&f.PID_ERROR_CODE.includes(m.giftCoupon.code)?"code="+m.giftCoupon.code:void 0;s.default.goProductDetail(i,s.default.getQueryString("tuType"),o,m.deliverPrizeInfo?m.deliverPrizeInfo.customSkuDetailUrl:"")}),2e3):(t.props.checkModelTip(!1),setTimeout((function(){t.props.hideModal(),5!==m.commonCoupon.status&&1!==m.commonCoupon.status&&0!==r.code||"wq"!==s.default.getEnv()&&(0,d.clickOpenApp)()}),2e3))):-2===o.code?(g="plugin-private://wxf463e50cd384beda/pages/"+h(y)+"/"+h(y)+"?isMainBack=1",p.UnionJumpUtil.navigate().toLogin(g,u.default)):((0,c.CouponWares_GetCouponNotSuccess)({param:O,res:o}),601===o.code&&(o.msg="抱歉，您当前无可以领取的优惠~"),u.default.showToast({title:o.msg||"抱歉，您当前无可以领取的优惠~~",icon:"none",duration:2e3}))})).catch((function(o){403===o.status&&u.default.showToast({title:"抱歉，您当前无可以领取的优惠~~",icon:"none",duration:2e3}),(0,c.CouponWares_GetCouponCatchException)({err:o.toString(),param:O}),console.log("Turbo Console Log: Coupon -> getUnionGiftCoupon -> err",o)}))},t.goProductDetail=function(){var o=(e=t.props.mainInfo).skuInfo,e=void 0===(e=e.deliverPrizeInfo)?{}:e;s.default.goProductDetail(o.skuId,s.default.getQueryString("tuType"),"",e.customSkuDetailUrl)},t.autoReceive=function(){var o=0<arguments.length&&void 0!==arguments[0]&&arguments[0];console.log("展示接口返回后,再执行自动领券"),(o||(void 0===u.default.getStorageSync("isMainBack").data?u.default.getStorageSync("isMainBack"):u.default.getStorageSync("isMainBack").data))&&(u.default.setStorageSync("isMainBack",!1),t.getUnionGiftCoupon())},t.customComponents=["CouponBar"],_(t,o)}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+o(t));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}(e,r.Component),i(e,[{key:"_constructor",value:function(o){(function o(e,t,n){null===e&&(e=Function.prototype);var i=Object.getOwnPropertyDescriptor(e,t);return void 0!==i?"value"in i?i.value:void 0!==(i=i.get)?i.call(n):void 0:null!==(i=Object.getPrototypeOf(e))?o(i,t,n):void 0})(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,o),this.$$refs=[]}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var o=this.$prefix,e=(0,r.genCompid)(o+"$compid__12"),t=(0,r.genCompid)(o+"$compid__13"),n=(0,r.genCompid)(o+"$compid__14"),i=(o=(0,r.genCompid)(o+"$compid__15"),(s=(_=this.__props).mainInfo).skuInfo),u=s.giftCoupon,a=s.commonCoupon,c=s.recommendCoupon,s=s.deliverPrizeInfo,l=(m=_.container).containerStatus,m=m.errorMsg,g=_.pageType,_=_.showRecommendModal,C=(console.log("Turbo Console Log: Coupon -> render -> this.props",this.__props),this.anonymousFunc0=d.clickOpenApp,0===a.status&&!f.ERROR_CODE.includes(a.code)||0===u.status||c&&0===c.status);return r.propsManager.set({showRecommendModal:_,couponInfo:c,getUnionGiftCoupon:this.getUnionGiftCoupon},e),r.propsManager.set({couponInfo:u,getUnionGiftCoupon:this.getUnionGiftCoupon},t),r.propsManager.set({couponInfo:a,getUnionGiftCoupon:this.getUnionGiftCoupon,venderName:i.venderName||"专享福利券"},n),r.propsManager.set({couponInfo:s,getUnionGiftCoupon:this.getUnionGiftCoupon},o),Object.assign(this.__state,{anonymousState__temp:C,$compid__12:e,$compid__13:t,$compid__14:n,$compid__15:o,containerStatus:l,pageType:g,isJDApp:p.isJDApp,isJDMini:p.isJDMini,giftCoupon:u,commonCoupon:a,undefined:void 0,errorMsg:m}),this.__state}},{key:"componentDidMount",value:function(){this.props.dataCallback(this.autoReceive.bind(this))}},{key:"anonymousFunc0",value:function(o){}}]),e}(),e.$$events=["goProductDetail","anonymousFunc0","getUnionGiftCoupon"],e.defaultProps={mainInfo:{giftCoupon:{},commonCoupon:{},skuInfo:{venderName:"专享福利券"},deliverPrizeInfo:{}},container:{containerStatus:0,errorMsg:""},pageType:0},e.$$componentPath="components/coupon/coupon",t);function h(o){switch(o){case 0:return"common-coupon";case 1:return"gift-coupon";case 2:return"shop-common";default:return"common-coupon"}}exports.default=C,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(C)); 
 			}); 	require("components/coupon/coupon.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/explain/explain.js';global.__wxRouteBegin = true; 	define("components/explain/explain.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var e,r,o,n=function(){function t(t,e){for(var r=0;r<e.length;r++){var o=e[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}return function(e,r,o){return r&&t(e.prototype,r),o&&t(e,o),e}}(),i=require("../../npm/@tarojs/taro-weapp/index.js");(o=i)&&o.__esModule;function a(t){if(null==t)throw new TypeError("Cannot destructure undefined")}function u(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(e,r){if(e)return!r||"object"!=t(r)&&"function"!=typeof r?e:r;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}r=e=function(){function e(){var t,r;u(this,e);for(var o=arguments.length,n=Array(o),i=0;i<o;i++)n[i]=arguments[i];return(t=r=p(this,(r=e.__proto__||Object.getPrototypeOf(e)).call.apply(r,[this].concat(n)))).$usedState=[],r.customComponents=[],p(r,t)}return function(e,r){if("function"!=typeof r&&null!==r)throw new TypeError("Super expression must either be null or a function, not "+t(r));e.prototype=Object.create(r&&r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),r&&(Object.setPrototypeOf?Object.setPrototypeOf(e,r):e.__proto__=r)}(e,i.Component),n(e,[{key:"_constructor",value:function(t){(function t(e,r,o){null===e&&(e=Function.prototype);var n=Object.getOwnPropertyDescriptor(e,r);return void 0!==n?"value"in n?n.value:void 0!==(n=n.get)?n.call(o):void 0:null!==(n=Object.getPrototypeOf(e))?t(n,r,o):void 0})(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix,a(this.__props),Object.assign(this.__state,{}),this.__state}}]),e}(),e.$$events=[],e.defaultProps={},e.$$componentPath="components/explain/explain";var s=r;exports.default=s,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(s)); 
 			}); 	require("components/explain/explain.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/modal/modal.js';global.__wxRouteBegin = true; 	define("components/modal/modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var o=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var e,t,n,r=function(){function o(o,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(o,n.key,n)}}return function(e,t,n){return t&&o(e.prototype,t),n&&o(e,n),e}}(),a=require("../../npm/@tarojs/taro-weapp/index.js");(n=a)&&n.__esModule;function u(o,e){if(!(o instanceof e))throw new TypeError("Cannot call a class as a function")}function c(e,t){if(e)return!t||"object"!=o(t)&&"function"!=typeof t?e:t;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}var s="https://storage.360buyimg.com/imgtools/30f0b36559-715d6e90-fe9a-11ec-b9f9-fb8f9ab71be1.png",i="https://storage.360buyimg.com/imgtools/feb701ca86-716b0320-fe9a-11ec-841b-b1ff878401f3.png",p="https://img14.360buyimg.com/imagetools/jfs/t1/110366/32/5598/1294/5e3ce3ddEda77ef92/b730751cf7c1cbcd.png",l="https://storage.360buyimg.com/imgtools/ecf37e3606-bac260a0-1cc5-11ee-8950-8f580ffa2ff8.png",m=(t=e=function(){function e(){var o,t;u(this,e);for(var n=arguments.length,r=Array(n),a=0;a<n;a++)r[a]=arguments[a];return(o=t=c(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","mainInfo","loopArray2","modalVisible","recommendRedIcon","recommendCouponIcon","deliverPrizeIcon","commonCouponIcon","showModelDetail","container"],t.customComponents=[],c(t,o)}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+o(t));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}(e,a.Component),r(e,[{key:"_constructor",value:function(o){(function o(e,t,n){null===e&&(e=Function.prototype);var r=Object.getOwnPropertyDescriptor(e,t);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(n):void 0:null!==(r=Object.getPrototypeOf(e))?o(r,t,n):void 0})(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,o),this.$$refs=[]}},{key:"_createData",value:function(){var o,e=this,t=(n=(o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix,this.__props)).container).modalVisible,n=n.showModelDetail,r=(o=o.mainInfo).commonCoupon&&3===o.commonCoupon.couponStyle,u=(console.log("Turbo Console Log: Modal -> render -> this.props",this.__props),5!==o.giftCoupon.status?"right "+this._couponStyleMap(o.giftCoupon.rece_code):null),c=5!==o.giftCoupon.status?this._couponStatusMap(o.giftCoupon.rece_code):null,m=(r=5!==o.commonCoupon.status?r?Number(10*o.commonCoupon.discount).toFixed(2)+"折":"￥"+(o.commonCoupon.discount||0):null,5!==o.commonCoupon.status?"right "+this._couponStyleMap(o.commonCoupon.rece_code):null),f=5!==o.commonCoupon.status?this._couponStatusMap(o.commonCoupon.rece_code):null,_=t?o.recommendCoupon.recommendCouponResult.map((function(o,t){return{$loopState__temp2:5!==(o={$original:(0,a.internal_get_original)(o)}).$original.status?e._couponTypeDesc(o.$original):null,$loopState__temp4:5!==o.$original.status?"right "+e._couponStyleMap(o.$original.rece_code):null,$loopState__temp6:5!==o.$original.status?e._couponStatusMap(o.$original.rece_code):null,$original:o.$original}})):[];return Object.assign(this.__state,{anonymousState__temp7:u,anonymousState__temp8:c,anonymousState__temp9:r,anonymousState__temp10:m,anonymousState__temp11:f,mainInfo:o,loopArray2:_,modalVisible:t,recommendRedIcon:i,recommendCouponIcon:s,deliverPrizeIcon:l,commonCouponIcon:p,showModelDetail:n}),this.__state}},{key:"_couponStatusMap",value:function(o){switch(o){case 0:return"领取成功";case 8:case 11:return"已结束";case 14:case 15:return"已领过，不可重复领";case 17:return"已抢光";default:return"领取失败"}}},{key:"_couponTypeDesc",value:function(o){switch(o.couponStyle){case 3:return Number(10*o.discount).toFixed(2)+"折";case 0:case 28:return"优惠券￥"+(o.discount||0);default:return(5===o.type?"支付立减券":3===o.type?"活动红包":"活动券")+"￥"+(o.discount||0)}}},{key:"_couponStyleMap",value:function(o){switch(o){case 0:return"other";case 8:case 11:default:return"fail"}}}]),e}(),e.$$events=[],e.defaultProps={container:{modalVisible:!1,showModelDetail:!0},mainInfo:{giftCoupon:{status:5},commonCoupon:{status:5},recommendCoupon:{status:5}}},e.$$componentPath="components/modal/modal",t);exports.default=m,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(m)); 
 			}); 	require("components/modal/modal.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/purchaseModelDetail/purchaseModelDetail.js';global.__wxRouteBegin = true; 	define("components/purchaseModelDetail/purchaseModelDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var o,t,n,r=function(){function e(e,o){for(var t=0;t<o.length;t++){var n=o[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(o,t,n){return t&&e(o.prototype,t),n&&e(o,n),o}}(),i=require("../../npm/@tarojs/taro-weapp/index.js");(n=i)&&n.__esModule;function u(e,o){if(!(e instanceof o))throw new TypeError("Cannot call a class as a function")}function s(o,t){if(o)return!t||"object"!=e(t)&&"function"!=typeof t?o:t;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}var a={2:"Plus价",3:"令牌价",4:"山姆价",7:"粉丝价",8:"新人价",9:"学生价",10:"陪伴计划价",11:"预售价",13:"门店价",14:"店铺会员价",15:"企业会员价",18:"首单新人价",19:"一号店会员价",20:"企业新人",21:"进口新客价"},c=(t=o=function(){function o(){var e,t;u(this,o);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=t=s(this,(t=o.__proto__||Object.getPrototypeOf(o)).call.apply(t,[this].concat(r)))).$usedState=["loopArray0","isMorePurchaseCount","purchaseList","couponList","commonCoupon","giftCoupon","recommendCoupon","purchasePrice","purchaseNum","mainInfo","hidePurchaseDetail","callBackFunc","__fn_onClick"],t.customComponents=[],s(t,e)}return function(o,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+e(t));o.prototype=Object.create(t&&t.prototype,{constructor:{value:o,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(o,t):o.__proto__=t)}(o,i.Component),r(o,[{key:"_constructor",value:function(e){(function e(o,t,n){null===o&&(o=Function.prototype);var r=Object.getOwnPropertyDescriptor(o,t);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(n):void 0:null!==(r=Object.getPrototypeOf(o))?e(r,t,n):void 0})(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"_createData",value:function(){var e=this,o=(u=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix,this.__props.mainInfo)).giftCoupon,t=u.commonCoupon,n=u.recommendCoupon,r=u.skuFinalPriceInfo,u=u.deliverPrizeInfo,s=(r=r||{}).purchasePrice,c=void 0===(c=r.couponList)?[]:c,p=r.basisPriceType,l=r.thresholdPrice,f=r.promotionBenefit,h=r.couponBenefit,d=r.plusSuperBenefit,m=r.hbPrice,_=r.purchaseNum,y=(r=r.deliverPrice,u=(u||{}).prizeType,1<_&&0<=s);l=[{discount:y?l*_:l,des:a[p]||"京东价",numDes:y?"拍"+_+"件总价":""},{discount:f,des:"促销"},{discount:h,des:"优惠券"},{discount:d,des:"超级补贴"},{discount:m,des:"红包"},{discount:r,des:"BT"===u?"白条券":"支付券"}],this.anonymousFunc0=function(){console.log("this.props: ",e.__props),e.__props.hidePurchaseDetail(),e.__props.callBackFunc(!0)},p=l.map((function(e,o){return{$loopState__temp2:0<(e={$original:(0,i.internal_get_original)(e)}).$original.discount?Number(e.$original.discount).toFixed(2):null,$original:e.$original}}));return Object.assign(this.__state,{loopArray0:p,isMorePurchaseCount:y,purchaseList:l,couponList:c,commonCoupon:t,giftCoupon:o,recommendCoupon:n,purchasePrice:s,purchaseNum:_}),this.__state}},{key:"funPrivateSDiEQ",value:function(){return this.props.hidePurchaseDetail.apply(void 0,Array.prototype.slice.call(arguments,1))}},{key:"anonymousFunc0",value:function(e){}}]),o}(),o.$$events=["funPrivateSDiEQ","anonymousFunc0"],o.defaultProps={mainInfo:{giftCoupon:{},commonCoupon:{},recommendCoupon:{},skuFinalPriceInfo:{}}},o.$$componentPath="components/purchaseModelDetail/purchaseModelDetail",t);exports.default=c,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(c)); 
 			}); 	require("components/purchaseModelDetail/purchaseModelDetail.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/style-container/style-container.js';global.__wxRouteBegin = true; 	define("components/style-container/style-container.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var e,r,o,n=function(){function t(t,e){for(var r=0;r<e.length;r++){var o=e[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}return function(e,r,o){return r&&t(e.prototype,r),o&&t(e,o),e}}(),a=require("../../npm/@tarojs/taro-weapp/index.js");(o=a)&&o.__esModule;function i(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function s(e,r){if(e)return!r||"object"!=t(r)&&"function"!=typeof r?e:r;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}r=e=function(){function e(){var t,r;i(this,e);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(t=r=s(this,(r=e.__proto__||Object.getPrototypeOf(e)).call.apply(r,[this].concat(n)))).$usedState=["containerStatus","children"],r.customComponents=[],s(r,t)}return function(e,r){if("function"!=typeof r&&null!==r)throw new TypeError("Super expression must either be null or a function, not "+t(r));e.prototype=Object.create(r&&r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),r&&(Object.setPrototypeOf?Object.setPrototypeOf(e,r):e.__proto__=r)}(e,a.Component),n(e,[{key:"_constructor",value:function(t){(function t(e,r,o){null===e&&(e=Function.prototype);var n=Object.getOwnPropertyDescriptor(e,r);return void 0!==n?"value"in n?n.value:void 0!==(n=n.get)?n.call(o):void 0:null!==(n=Object.getPrototypeOf(e))?t(n,r,o):void 0})(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix;var t=((t=this.__props).children,t.containerStatus);return Object.assign(this.__state,{containerStatus:t}),this.__state}}]),e}(),e.$$events=[],e.defaultProps={containerStatus:0},e.$$componentPath="components/style-container/style-container";var c=r;exports.default=c,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(c)); 
 			}); 	require("components/style-container/style-container.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/components/wares/wares.js';global.__wxRouteBegin = true; 	define("components/wares/wares.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t,o,n=function(){function e(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,o,n){return o&&e(t.prototype,o),n&&e(t,n),t}}(),r=require("../../npm/@tarojs/taro-weapp/index.js"),u=(i(r),i(require("../../utils/index.js"))),a=i(require("../../utils/ping.weapp.js"));function i(e){return e&&e.__esModule?e:{default:e}}function s(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function l(t,o){if(t)return!o||"object"!=e(o)&&"function"!=typeof o?t:o;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}var p="https://storage.360buyimg.com/imgtools/a0d7355ea5-55f85970-c3cb-11ed-852f-75bca1afe312.png",c="https://storage.360buyimg.com/imgtools/0bf07d2605-c0f19a80-c307-11ed-b08f-234844faa103.png",m=(o=t=function(){function t(){var e,o;s(this,t);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=o=l(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp13","anonymousState__temp14","loopArray1","skuName","imageUrl","Util","giftCoupon","status","hasPurchasePrice","purchaseNum","skuPurchaseNum","unitPrice","couponList","$anonymousCallee__0","isMorePurchaseNum","customSkuDetailUrl","prizeType","hasCouponAfterPrice","commentNum","venderName","mainInfo","showPurchaseDetailModel"],o.goProduct=function(e){a.default.skuDetail({sku_info:[{sku_id:e}]});var t=o.props.mainInfo.deliverPrizeInfo;u.default.goProductDetail(e,u.default.getQueryString("tuType"),"",t?t.customSkuDetailUrl:"")},o.customComponents=[],l(o,e)}return function(t,o){if("function"!=typeof o&&null!==o)throw new TypeError("Super expression must either be null or a function, not "+e(o));t.prototype=Object.create(o&&o.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),o&&(Object.setPrototypeOf?Object.setPrototypeOf(t,o):t.__proto__=o)}(t,r.Component),n(t,[{key:"_constructor",value:function(e){(function e(t,o,n){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,o);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(n):void 0:null!==(r=Object.getPrototypeOf(t))?e(r,o,n):void 0})(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"_createData",value:function(){function e(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},t=e.couponStyle,o=e.discount,n=void 0===o?"":o,r=void 0===(o=e.quota)?"":o,u="",a=p,i="";switch(t){case 0:u="￥"+n;break;case 3:u=10*n+"折",a=c,i="#F55635";break;case 28:u="满"+r+"减"+n}return{text:u,bgImg:a,color:i}}var t=this,o=(y=((P=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix,this.__props.mainInfo)).skuInfo,P.skuInfo)).imageUrl,n=y.skuName,a=void 0===(a=y.commentNum)?"x":a,i=y.price,s=y.couponAfterPrice,l=(y.type,y.status),m=void 0===(m=y.venderName)?"":m,f=void 0===(f=y.purchaseNum)?1:f,_=void 0===(_=y.unitPrice)?"":_,d=y.skuId,y=P.giftCoupon,g=void 0===(h=(b=P.skuFinalPriceInfo).couponList)?[]:h,h=void 0===(h=b.purchasePrice)?-1:h,b=void 0===(b=b.purchaseNum)?1:b,v=void 0===(v=(P=P.deliverPrizeInfo).prizeType)?"":v,P=void 0===(P=P.customSkuDetailUrl)?"":P,N=0<=h,k=0<=Number(s)&&Number(s)!==Number(i),S=1<b||1<f,x=(this.anonymousFunc0=function(){return t.goProduct(d)},y&&y.appCouponAfterPrice?Number(y.appCouponAfterPrice).toFixed(2):null),$=y&&y.appLimitOrganizationCouponAfterPrice&&"wq"===u.default.getEnv()?Number(y.appLimitOrganizationCouponAfterPrice).toFixed(2):null,w=(h=1!==l&&N?Number(h).toFixed(2)||"--":null,1!==l&&1<f&&0<=_?Number(_).toFixed(2)||"--":null),F=(s=1!==l?k?Number(s).toFixed(2):i?Number(i).toFixed(2):"--":null,!(N||k||S)||P&&7<=Number(i).toFixed(2).length?null:i?Number(i).toFixed(2):"- -"),O=(this.anonymousFunc1=function(e){e.stopPropagation(),e.stopPropagation(),t.__props.showPurchaseDetailModel()},y&&y.appLimitOrganizationCouponAfterPrice&&"wq"===u.default.getEnv()),C=(i=(N||k||S)&&!(P&&7<=Number(i).toFixed(2).length),N&&1!==l&&0<g.length?g.slice(0,3):[]),j=N&&1!==l&&0<g.length?g.slice(0,3).map((function(t,o){return t={$original:(0,r.internal_get_original)(t)},{$loopState__temp8:N&&1!==l&&0<g.length?(0,r.internal_inline_style)({backgroundImage:"url("+e(t.$original).bgImg+")"}):null,$loopState__temp10:N&&1!==l&&0<g.length?(0,r.internal_inline_style)({borderColor:e(t.$original).color,color:e(t.$original).color}):null,$loopState__temp12:N&&1!==l&&0<g.length?e(t.$original).text:null,$original:t.$original}})):[];return Object.assign(this.__state,{anonymousState__temp:x,anonymousState__temp2:$,anonymousState__temp3:h,anonymousState__temp4:w,anonymousState__temp5:s,anonymousState__temp6:F,anonymousState__temp13:O,anonymousState__temp14:i,loopArray1:j,skuName:n,imageUrl:o,Util:u.default,giftCoupon:y,status:l,hasPurchasePrice:N,purchaseNum:b,skuPurchaseNum:f,unitPrice:_,couponList:g,$anonymousCallee__0:C,isMorePurchaseNum:S,customSkuDetailUrl:P,prizeType:v,hasCouponAfterPrice:k,commentNum:a,venderName:m}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){e.stopPropagation()}}]),t}(),t.$$events=["anonymousFunc0","anonymousFunc1"],t.defaultProps={mainInfo:{skuInfo:{imageUrl:"",skuName:"",commentNum:"x",price:0,status:0,couponAfterPrice:0,type:0,skuId:null},skuFinalPriceInfo:{},deliverPrizeInfo:{}}},t.$$componentPath="components/wares/wares",o);exports.default=m,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(m)); 
 			}); 	require("components/wares/wares.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/pages/shop-common/shop-common.js';global.__wxRouteBegin = true; 	define("pages/shop-common/shop-common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t,o,n,r=function(){function e(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,o,n){return o&&e(t.prototype,o),n&&e(t,n),t}}(),a=require("../../npm/@tarojs/taro-weapp/index.js"),i=(n=a)&&n.__esModule?n:{default:n};function p(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function u(t,o){if(t)return!o||"object"!=e(o)&&"function"!=typeof o?t:o;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}o=t=function(){function t(){var e,o;p(this,t);for(var n=arguments.length,r=Array(n),a=0;a<n;a++)r[a]=arguments[a];return(e=o=u(this,(o=t.__proto__||Object.getPrototypeOf(t)).call.apply(o,[this].concat(r)))).$usedState=["$compid__2"],o.config={navigationBarTitleText:"红人轻店铺"},o.customComponents=["Container"],u(o,e)}return function(t,o){if("function"!=typeof o&&null!==o)throw new TypeError("Super expression must either be null or a function, not "+e(o));t.prototype=Object.create(o&&o.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),o&&(Object.setPrototypeOf?Object.setPrototypeOf(t,o):t.__proto__=o)}(t,a.Component),r(t,[{key:"_constructor",value:function(e){(function e(t,o,n){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,o);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(n):void 0:null!==(r=Object.getPrototypeOf(t))?e(r,o,n):void 0})(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"componentWillReceiveProps",value:function(e){}},{key:"componentWillMount",value:function(){this.$router.params.landingpage&&i.default.setStorageSync("landingpage",decodeURIComponent(this.$router.params.landingpage))}},{key:"componentWillUnmount",value:function(){}},{key:"componentDidShow",value:function(){}},{key:"componentDidHide",value:function(){}},{key:"onshareAppMessage",value:function(){var e=i.default.getStorageSync("union_share_obj");if(e)return e}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix;e=(0,a.genCompid)(e+"$compid__2");return a.propsManager.set({pageType:2},e),Object.assign(this.__state,{$compid__2:e}),this.__state}}]),t}(),t.$$events=[],t.$$componentPath="pages/shop-common/shop-common";var c=o;exports.default=c,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(c,!0)); 
 			}); 	require("pages/shop-common/shop-common.js");
 		global.__wxRoute = '__plugin__/wxf463e50cd384beda/pages/common-coupon/common-coupon';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/pages/common-coupon/common-coupon.js';	define("pages/common-coupon/common-coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t,n,o,r=function(){function e(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,n,o){return n&&e(t.prototype,n),o&&e(t,o),t}}(),a=require("../../npm/@tarojs/taro-weapp/index.js"),i=(o=a)&&o.__esModule?o:{default:o};function u(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function c(t,n){if(t)return!n||"object"!=e(n)&&"function"!=typeof n?t:n;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}n=t=function(){function t(){var e,n;u(this,t);for(var o=arguments.length,r=Array(o),a=0;a<o;a++)r[a]=arguments[a];return(e=n=c(this,(n=t.__proto__||Object.getPrototypeOf(t)).call.apply(n,[this].concat(r)))).$usedState=["$compid__0"],n.config={navigationBarTitleText:"领券更便宜",componentGenerics:{"launch-app":!0}},n.customComponents=["Container"],c(n,e)}return function(t,n){if("function"!=typeof n&&null!==n)throw new TypeError("Super expression must either be null or a function, not "+e(n));t.prototype=Object.create(n&&n.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),n&&(Object.setPrototypeOf?Object.setPrototypeOf(t,n):t.__proto__=n)}(t,a.Component),r(t,[{key:"_constructor",value:function(e){(function e(t,n,o){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,n);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(o):void 0:null!==(r=Object.getPrototypeOf(t))?e(r,n,o):void 0})(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"componentWillReceiveProps",value:function(e){}},{key:"componentWillUnmount",value:function(){}},{key:"componentWillMount",value:function(){this.$router.params.landingpage&&i.default.setStorageSync("landingpage",decodeURIComponent(this.$router.params.landingpage)),"1"===this.$router.params.isMainBack?i.default.setStorageSync("isMainBack",!0):i.default.setStorageSync("isMainBack",!1)}},{key:"componentDidShow",value:function(){i.default.setNavigationBarTitle({title:"领券更便宜"})}},{key:"componentDidHide",value:function(){}},{key:"onShareAppMessage",value:function(){var e=i.default.getStorageSync("union_share_obj");if(e)return e}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix;e=(0,a.genCompid)(e+"$compid__0");return a.propsManager.set({pageType:0},e),Object.assign(this.__state,{$compid__0:e}),this.__state}}]),t}(),t.$$events=[],t.$$componentPath="pages/common-coupon/common-coupon";var p=n;exports.default=p,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(p,!0)); 
 			}); 
	require("pages/common-coupon/common-coupon.js");
 		global.__wxRoute = '__plugin__/wxf463e50cd384beda/pages/gift-coupon/gift-coupon';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/pages/gift-coupon/gift-coupon.js';	define("pages/gift-coupon/gift-coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t,n,o,r=function(){function e(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,n,o){return n&&e(t.prototype,n),o&&e(t,o),t}}(),a=require("../../npm/@tarojs/taro-weapp/index.js"),i=(o=a)&&o.__esModule?o:{default:o};function u(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(t,n){if(t)return!n||"object"!=e(n)&&"function"!=typeof n?t:n;throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}n=t=function(){function t(){var e,n;u(this,t);for(var o=arguments.length,r=Array(o),a=0;a<o;a++)r[a]=arguments[a];return(e=n=p(this,(n=t.__proto__||Object.getPrototypeOf(t)).call.apply(n,[this].concat(r)))).$usedState=["$compid__1"],n.config={navigationBarTitleText:"礼金福利",componentGenerics:{"launch-app":!0}},n.customComponents=["Container"],p(n,e)}return function(t,n){if("function"!=typeof n&&null!==n)throw new TypeError("Super expression must either be null or a function, not "+e(n));t.prototype=Object.create(n&&n.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),n&&(Object.setPrototypeOf?Object.setPrototypeOf(t,n):t.__proto__=n)}(t,a.Component),r(t,[{key:"_constructor",value:function(e){(function e(t,n,o){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,n);return void 0!==r?"value"in r?r.value:void 0!==(r=r.get)?r.call(o):void 0:null!==(r=Object.getPrototypeOf(t))?e(r,n,o):void 0})(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"componentWillReceiveProps",value:function(e){}},{key:"componentWillMount",value:function(){this.$router.params.landingpage&&i.default.setStorageSync("landingpage",decodeURIComponent(this.$router.params.landingpage)),"1"===this.$router.params.isMainBack?i.default.setStorageSync("isMainBack",!0):i.default.setStorageSync("isMainBack",!1)}},{key:"componentWillUnmount",value:function(){}},{key:"componentDidShow",value:function(){i.default.setNavigationBarTitle({title:"礼金福利"})}},{key:"componentDidHide",value:function(){}},{key:"onShareAppMessage",value:function(){var e=i.default.getStorageSync("union_share_obj");if(e)return e}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix;e=(0,a.genCompid)(e+"$compid__1");return a.propsManager.set({pageType:1},e),Object.assign(this.__state,{$compid__1:e}),this.__state}}]),t}(),t.$$events=[],t.$$componentPath="pages/gift-coupon/gift-coupon";var c=n;exports.default=c,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(c,!0)); 
 			}); 
	require("pages/gift-coupon/gift-coupon.js");
 		global.__wxRoute = '__plugin__/wxf463e50cd384beda/pages/share/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/pages/share/index.js';	define("pages/share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var a=require("../../utils/wxRequestApi");Page({data:{title:"",imgUrl:"",bigImgUrl:"",params:{}},onLoad:function(t){var i=this;this.setData({params:t||{}}),(0,a.wxRequestApi)("getUnionActivity",{id:t.union_page_id}).then((function(a){console.log("res: -----123",a);var t=a.data;200===t.code&&i.setData({title:t.data.shareInfo.title,imgUrl:t.data.shareInfo.pic,bigImgUrl:t.data.shareInfo.bigPic,miniProgramPic:t.data.shareInfo.miniProgramPic||t.data.shareInfo.pic})}))},onShareAppMessage:function(){var a=this.data.params,t=a.spreadUrl,i=void 0===t?"":t,e=a.d,r=void 0===e?"":e,o={title:this.data.title,path:"/pages/union/proxy/proxy?spreadUrl=".concat(i||"https://u.jd.com/".concat(r)),imageUrl:"https://img10.360buyimg.com/imagetools/".concat(this.data.miniProgramPic)};return console.log("JDU: onShareAppMessage -> shareObj",o),o}}); 
 			}); 
	require("pages/share/index.js");
 		global.__wxRoute = '__plugin__/wxf463e50cd384beda/pages/skuMidPage/skuMidPage';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wxf463e50cd384beda/pages/skuMidPage/skuMidPage.js';	define("pages/skuMidPage/skuMidPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../@babel/runtime/helpers/defineProperty"),a=require("../../utils/wxRequestApi"),i=require("../../utils/handelRisk/getJsToken"),o=(e=require("../../index.js"))&&e.__esModule?e:{default:e};var n={};try{var s=require("../../utils/weixinAppReport.js");n=s.init()}catch(e){console.log("小程序埋点初始化异常",e)}Page({data:{skuInfo:{},imageUrl:"",canvasToImage:"",couponBg:"",couponTextImg:"",couponPriceImg:""},onLoad:function(e){var t=e.skuId,a=e.spreadUrl;this.setData({skuId:t,spreadUrl:a}),(0,i.fmInit)(this),this.getSkuInfo(t);try{n.set({url:"/skuMidPage/skuMidPage",urlParam:e,skuid:t,title:"单品分享中间页",appid:"wxf463e50cd384beda",pageId:"skuMidPage"}),n.pv()}catch(e){console.log("error:pv上报--- ",e)}},getSkuInfo:function(e){var t=this,i={funName:"search",param:{keyWord:e}};e&&(0,a.wxRequestApi)("unionSearchGoods",i,"GET",1,o.default,"u_coupon_mp").then((function(e){var a=e.data.result.skuPage.result[0]||{};t.setData({skuInfo:a},(function(){t.downImgs()}))})).catch((function(e){if(420===e.data.code){var a="plugin-private://wxf463e50cd384beda/pages/skuMidPage/skuMidPage?spreadUrl=".concat(t.data.spreadUrl,"&skuId=").concat(t.data.skuId);o.default.navigate().redirectToLogin&&o.default.navigate().redirectToLogin(a,wx)}}))},downImgs:function(){var e,a,i,o=this;((null===(e=this.data.skuInfo)||void 0===e||null===(a=e.purchasePriceInfo)||void 0===a||null===(i=a.unionCouponList)||void 0===i?void 0:i.length)>0?[{name:"imageUrl",url:"https://img10.360buyimg.com/imagetools/"+this.data.skuInfo.imageUrl},{name:"couponBg",url:"https://img10.360buyimg.com/imagetools/jfs/t1/180374/2/9753/5020/60cb460bEadbaf88a/2a7068dba2e2199e.png"},{name:"couponTextImg",url:"https://img10.360buyimg.com/imagetools/jfs/t1/181360/13/9709/2418/60cb460bEac0679db/3a841c805f77f35b.png"},{name:"couponPriceImg",url:"https://img10.360buyimg.com/imagetools/s70x30_jfs/t1/227281/26/25324/5968/66b0e0d0F1d2646dc/6cdad4637a57c2e7.png"}]:[{name:"imageUrl",url:"https://img10.360buyimg.com/imagetools/"+this.data.skuInfo.imageUrl}]).forEach((function(e,a){wx.getImageInfo({src:e.url,success:function(i){o.setData(t({},e.name,i.path),(function(){a>=3&&setTimeout((function(){var e,t,a;(null===(e=o.data.skuInfo)||void 0===e||null===(t=e.purchasePriceInfo)||void 0===t||null===(a=t.unionCouponList)||void 0===a?void 0:a.length)>0&&o.drawQrcode()}),500)}))}})}))},drawQrcode:function(){var e,t,a,i,o=this,n=wx.createCanvasContext("canvas");n.save(),n.setFillStyle("pink"),n.fillRect(0,0,375,300),n.drawImage(this.data.imageUrl,0,0,375,300),n.setFillStyle("#fff"),n.fillRect(0,202,375,88),n.drawImage(this.data.couponBg,0,234.5,375,65.5);var s,u=null===(e=this.data.skuInfo.purchasePriceInfo)||void 0===e||null===(t=e.unionCouponList)||void 0===t?void 0:t[0],r=this.handleCouponPrice(u);s=3===u.couponStyle?r.includes(".")?150:50*String(r).length:30+28*String(r).length,n.drawImage(this.data.couponTextImg,s,252,62,43),n.drawImage(this.data.couponPriceImg,10,208,52,23),n.setFontSize(15),n.setFillStyle("#fff"),n.fillText("￥",10,286),n.setFontSize(49),n.setFillStyle("#fff"),n.fillText(r,21,286),n.setFontSize(10),n.setFillStyle("#FF1246"),n.fillText("￥",61,228),n.setFontSize(23),n.setFillStyle("#FF1246"),n.fillText(Number(null===(a=this.data.skuInfo.purchasePriceInfo)||void 0===a?void 0:a.purchasePrice).toFixed(2),71,228),n.setFontSize(15),n.setFillStyle("#666");var l,c=150;Number(null===(i=this.data.skuInfo.purchasePriceInfo)||void 0===i?void 0:i.purchasePrice)>1e3&&(c+=20*(Number(null===(l=this.data.skuInfo.purchasePriceInfo)||void 0===l?void 0:l.purchasePrice).toFixed(2).length-6));n.fillText("京东价:",c,226),n.setFontSize(15),n.setFillStyle("#666"),n.fillText(this.data.skuInfo.wlPrice,c+50,226),n.moveTo(c+51,221),n.lineTo(c+51+9*this.data.skuInfo.wlPrice.toString().length,221),n.stroke(),n.draw(!0,(function(){o.savePicture()}))},savePicture:function(){var e=this;wx.canvasToTempFilePath&&wx.canvasToTempFilePath({canvasId:"canvas",success:function(t){e.setData({canvasToImage:t.tempFilePath})},fail:function(){wx.showToast({title:"保存失败",icon:"none",duration:2e3})}})},gotodetail:function(){wx.navigateTo({url:"/pages/union/proxy/proxy?spreadUrl=".concat(encodeURIComponent(this.data.spreadUrl))})},onShareAppMessage:function(){var e,t;return(null===(e=this.data.skuInfo.purchasePriceInfo)||void 0===e||null===(t=e.unionCouponList)||void 0===t?void 0:t.length)>0?{title:"【领券更便宜】"+this.data.skuInfo.skuName,desc:"值得您一看的京东好物",path:"/pages/union/proxy/proxy?spreadUrl=".concat(encodeURIComponent(this.data.spreadUrl)),imageUrl:this.data.canvasToImage,success:function(){wx.navigateBackMiniProgram({extraData:{},success:function(e){}})}}:{title:this.data.skuInfo.skuName,desc:"值得您一看的京东好物",path:"/pages/union/proxy/proxy?spreadUrl=".concat(encodeURIComponent(this.data.spreadUrl)),imageUrl:this.data.skuInfo.imageUrl}},handleCouponPrice:function(e){return 3===(null==e?void 0:e.couponStyle)?Number((10*(null==e?void 0:e.discount)).toFixed(2))+"折":null==e?void 0:e.discount}}); 
 			}); 
	require("pages/skuMidPage/skuMidPage.js");
 	
			;global.publishDomainComponents({"plugin://wxf463e50cd384beda/common-coupon":"plugin-private://wxf463e50cd384beda/pages/common-coupon/common-coupon","plugin://wxf463e50cd384beda/gift-coupon":"plugin-private://wxf463e50cd384beda/pages/gift-coupon/gift-coupon","plugin://wxf463e50cd384beda/share":"plugin-private://wxf463e50cd384beda/pages/share/index","plugin://wxf463e50cd384beda/skuMidPage":"plugin-private://wxf463e50cd384beda/pages/skuMidPage/skuMidPage",});
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wxf463e50cd384beda");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx34 || [];
function gz$gwx34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_1)return __WXML_GLOBAL__.ops_cached.$gwx34_1
__WXML_GLOBAL__.ops_cached.$gwx34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'taro_tmpl'])
Z([[6],[[7],[3,'root']],[3,'cn']])
Z([3,'sid'])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[1,'']]])
Z([3,'tmpl_0_container'])
Z([3,'tmpl_0_catch-view'])
Z([[6],[[7],[3,'i']],[3,'animation']])
Z([3,'eh'])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[6],[[7],[3,'i']],[3,'cl']])
Z([[6],[[7],[3,'i']],[3,'sid']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'hoverClass']]],[1,'none']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'hoverStartTime']]],[1,50]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'hoverStayTime']]],[1,400]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'hoverStopPropagation']]],[1,false]]])
Z([[2,'||'],[[6],[[7],[3,'i']],[3,'uid']],[[6],[[7],[3,'i']],[3,'sid']]])
Z([[6],[[7],[3,'i']],[3,'st']])
Z([[6],[[7],[3,'i']],[3,'cn']])
Z(z[2])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[[7],[3,'l']]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'e']],[[5],[[2,'+'],[[7],[3,'cid']],[1,1]]]])
Z([3,'tmpl_0_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_rich-text'])
Z([3,'tmpl_0_static-text'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'decode']]],[1,false]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'selectable']]],[1,false]]])
Z([[6],[[7],[3,'i']],[3,'space']])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'userSelect']]],[1,false]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_button'])
Z([[6],[[7],[3,'i']],[3,'appParameter']])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[6],[[7],[3,'i']],[3,'businessId']])
Z(z[17])
Z(z[18])
Z([[6],[[7],[3,'i']],[3,'disabled']])
Z([[6],[[7],[3,'i']],[3,'formType']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'hoverClass']]],[1,'button-hover']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'hoverStartTime']]],[1,20]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'hoverStayTime']]],[1,70]]])
Z(z[22])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'lang']]],[[7],[3,'en']]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'loading']]],[1,false]]])
Z([[6],[[7],[3,'i']],[3,'name']])
Z([[6],[[7],[3,'i']],[3,'openType']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'plain']]],[1,false]]])
Z([[6],[[7],[3,'i']],[3,'sendMessageImg']])
Z([[6],[[7],[3,'i']],[3,'sendMessagePath']])
Z([[6],[[7],[3,'i']],[3,'sendMessageTitle']])
Z([[6],[[7],[3,'i']],[3,'sessionFrom']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'showMessageCard']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'size']]],[1,'default']]])
Z(z[24])
Z([[6],[[7],[3,'i']],[3,'type']])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_input'])
Z([[8],'i',[[7],[3,'i']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'c']],[[5],[[5],[[7],[3,'i']]],[1,'tmpl_0_']]])
Z([3,'tmpl_0_input_focus'])
Z([3,'tmpl_0_input_blur'])
Z([3,'tmpl_0_scroll-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'bounces']]],[1,true]]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'enableBackToTop']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'enableFlex']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'enhanced']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'fastDeceleration']]],[1,false]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'lowerThreshold']]],[1,50]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'pagingEnabled']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'refresherBackground']]],[1,'#FFF']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'refresherDefaultStyle']]],[1,'black']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'refresherEnabled']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'refresherThreshold']]],[1,45]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'refresherTriggered']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'scrollAnchoring']]],[1,false]]])
Z([[6],[[7],[3,'i']],[3,'scrollIntoView']])
Z([[6],[[7],[3,'i']],[3,'scrollLeft']])
Z([[6],[[7],[3,'i']],[3,'scrollTop']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'scrollWithAnimation']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'scrollX']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'scrollY']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'showScrollbar']]],[1,true]]])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'upperThreshold']]],[1,50]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_swiper'])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'autoplay']]],[1,false]]])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'circular']]],[1,false]]])
Z(z[17])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'current']]],[1,0]]])
Z(z[18])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'displayMultipleItems']]],[1,1]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'duration']]],[1,500]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'easingFunction']]],[1,'default']]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'indicatorActiveColor']]],[1,'#000000']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'indicatorColor']]],[1,'rgba(0, 0, 0, .3)']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'indicatorDots']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'interval']]],[1,5000]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'nextMargin']]],[1,'0px']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'previousMargin']]],[1,'0px']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'snapToEdge']]],[1,false]]])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'vertical']]],[1,false]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_swiper-item'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[23])
Z([[6],[[7],[3,'i']],[3,'itemId']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'skipHiddenItemLayout']]],[1,false]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_static-image'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_image'])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'lazyLoad']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'mode']]],[1,'scaleToFill']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'showMenuByLongpress']]],[1,false]]])
Z([[6],[[7],[3,'i']],[3,'src']])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'webp']]],[1,false]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_#text'])
Z(z[4])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,0]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,0]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_1_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_static-text'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_scroll-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[152])
Z(z[17])
Z(z[18])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[23])
Z(z[160])
Z(z[161])
Z(z[162])
Z(z[163])
Z(z[164])
Z(z[165])
Z(z[166])
Z(z[167])
Z(z[168])
Z(z[169])
Z(z[170])
Z(z[171])
Z(z[172])
Z(z[173])
Z(z[174])
Z(z[24])
Z(z[176])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_swiper'])
Z(z[182])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[192])
Z(z[17])
Z(z[194])
Z(z[18])
Z(z[196])
Z(z[197])
Z(z[198])
Z(z[23])
Z(z[200])
Z(z[201])
Z(z[202])
Z(z[203])
Z(z[204])
Z(z[205])
Z(z[206])
Z(z[24])
Z(z[208])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_swiper-item'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[23])
Z(z[218])
Z(z[219])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,1]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,1]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_2_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_static-text'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_scroll-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[152])
Z(z[17])
Z(z[18])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[23])
Z(z[160])
Z(z[161])
Z(z[162])
Z(z[163])
Z(z[164])
Z(z[165])
Z(z[166])
Z(z[167])
Z(z[168])
Z(z[169])
Z(z[170])
Z(z[171])
Z(z[172])
Z(z[173])
Z(z[174])
Z(z[24])
Z(z[176])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_swiper'])
Z(z[182])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[192])
Z(z[17])
Z(z[194])
Z(z[18])
Z(z[196])
Z(z[197])
Z(z[198])
Z(z[23])
Z(z[200])
Z(z[201])
Z(z[202])
Z(z[203])
Z(z[204])
Z(z[205])
Z(z[206])
Z(z[24])
Z(z[208])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_swiper-item'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[23])
Z(z[218])
Z(z[219])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,2]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,2]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_3_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_static-text'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_scroll-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[152])
Z(z[17])
Z(z[18])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[23])
Z(z[160])
Z(z[161])
Z(z[162])
Z(z[163])
Z(z[164])
Z(z[165])
Z(z[166])
Z(z[167])
Z(z[168])
Z(z[169])
Z(z[170])
Z(z[171])
Z(z[172])
Z(z[173])
Z(z[174])
Z(z[24])
Z(z[176])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_swiper'])
Z(z[182])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[192])
Z(z[17])
Z(z[194])
Z(z[18])
Z(z[196])
Z(z[197])
Z(z[198])
Z(z[23])
Z(z[200])
Z(z[201])
Z(z[202])
Z(z[203])
Z(z[204])
Z(z[205])
Z(z[206])
Z(z[24])
Z(z[208])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_swiper-item'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[23])
Z(z[218])
Z(z[219])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,3]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,3]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_4_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_static-text'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,4]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,4]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_5_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_static-text'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,5]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,5]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_6_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,6]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,6]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_7_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,7]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,7]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_8_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,8]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,8]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_9_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,9]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,9]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_10_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,10]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,10]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_11_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,11]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,11]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_12_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,12]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,12]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_13_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,13]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,13]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_14_catch-view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_static-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_pure-view'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_view'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_text'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[73])
Z(z[23])
Z(z[75])
Z(z[76])
Z(z[24])
Z(z[78])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,14]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,14]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_15_container'])
Z([[2,'==='],[[6],[[7],[3,'i']],[3,'nn']],[1,'#text']])
Z(z[126])
Z(z[251])
Z([[7],[3,'i']])
Z([[7],[3,'l']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_1);return __WXML_GLOBAL__.ops_cached.$gwx34_1
}
__WXML_GLOBAL__.ops_set.$gwx34=z;
__WXML_GLOBAL__.ops_init.$gwx34=true;
var nv_require=function(){var nnm={"p_./pages/union/component/unionActivity/utils.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/union/component/unionActivity/base.wxml']={};
f_['./pages/union/component/unionActivity/base.wxml']['xs'] =f_['./pages/union/component/unionActivity/utils.wxs'] || nv_require("p_./pages/union/component/unionActivity/utils.wxs");
f_['./pages/union/component/unionActivity/base.wxml']['xs']();

f_['./pages/union/component/unionActivity/utils.wxs'] = nv_require("p_./pages/union/component/unionActivity/utils.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_a:(function (nv_l,nv_n,nv_s){var nv_a = ["view","catch-view","cover-view","static-view","pure-view","block","text","static-text","slot","slot-view","label","form","scroll-view","swiper","swiper-item"];var nv_b = ["static-text","slot","slot-view","label","form","scroll-view","swiper","swiper-item"];if (nv_a.nv_indexOf(nv_n) === -1){nv_l = 0};if (nv_b.nv_indexOf(nv_n) > -1){var nv_u = nv_s.nv_split(',');var nv_depth = 0;for(var nv_i = 0;nv_i < nv_u.nv_length;nv_i++){if (nv_u[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] === nv_n)nv_depth++;};nv_l = nv_depth};return('tmpl_' + nv_l + '_' + nv_n)}),nv_b:(function (nv_a,nv_b){return(nv_a === undefined ? nv_b:nv_a)}),nv_c:(function (nv_i,nv_prefix){var nv_s = nv_i.nv_focus !== undefined ? 'focus':'blur';return(nv_prefix + nv_i.nv_nn + '_' + nv_s)}),nv_d:(function (nv_i,nv_v){return(nv_i === undefined ? nv_v:nv_i)}),nv_e:(function (nv_n){return('tmpl_' + nv_n + '_container')}),nv_f:(function (nv_l,nv_n){var nv_b = ["static-text","slot","slot-view","label","form","scroll-view","swiper","swiper-item"];if (nv_b.nv_indexOf(nv_n) > -1){if (nv_l)nv_l += ',';;nv_l += nv_n};return(nv_l)}),});return nv_module.nv_exports;}

var x=['./pages/union/component/unionActivity/base.wxml'];d_[x[0]]={}
d_[x[0]]["taro_tmpl"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':taro_tmpl'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,4,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,3,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],4,18)
return cF
}
oB.wxXCkey=2
_2z(z,1,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',6,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,28,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,27,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],11,20)
return hG
}
xC.wxXCkey=2
_2z(z,25,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,33,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,32,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],19,20)
return cF
}
oB.wxXCkey=2
_2z(z,30,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,38,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,37,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],27,20)
return cF
}
oB.wxXCkey=2
_2z(z,35,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',40,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,62,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,61,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],35,20)
return hG
}
xC.wxXCkey=2
_2z(z,59,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_rich-text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_rich-text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_static-text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_static-text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,68,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,67,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],47,20)
return cF
}
oB.wxXCkey=2
_2z(z,65,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',70,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,82,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,81,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],55,20)
return hG
}
xC.wxXCkey=2
_2z(z,79,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_button"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_button'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'button',['appParameter',84,'bindchooseavatar',1,'bindcontact',2,'binderror',3,'bindgetphonenumber',4,'bindgetuserinfo',5,'bindlaunchapp',6,'bindlongpress',7,'bindopensetting',8,'bindtap',9,'bindtouchcancel',10,'bindtouchend',11,'bindtouchmove',12,'bindtouchstart',13,'businessId',14,'class',15,'data-sid',16,'disabled',17,'formType',18,'hoverClass',19,'hoverStartTime',20,'hoverStayTime',21,'hoverStopPropagation',22,'id',23,'lang',24,'loading',25,'name',26,'openType',27,'plain',28,'sendMessageImg',29,'sendMessagePath',30,'sendMessageTitle',31,'sessionFrom',32,'showMessageCard',33,'size',34,'style',35,'type',36],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,124,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,123,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],63,20)
return hG
}
xC.wxXCkey=2
_2z(z,121,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_input"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_input'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,127,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,126,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],69,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_input_focus"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_input_focus'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_input_blur"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_input_blur'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_scroll-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_scroll-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',131,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,180,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,179,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],83,20)
return hG
}
xC.wxXCkey=2
_2z(z,177,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_swiper"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_swiper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['autoplay',182,'bindanimationfinish',1,'bindchange',2,'bindlongpress',3,'bindtap',4,'bindtouchcancel',5,'bindtouchend',6,'bindtouchmove',7,'bindtouchstart',8,'bindtransition',9,'circular',10,'class',11,'current',12,'data-sid',13,'displayMultipleItems',14,'duration',15,'easingFunction',16,'id',17,'indicatorActiveColor',18,'indicatorColor',19,'indicatorDots',20,'interval',21,'nextMargin',22,'previousMargin',23,'snapToEdge',24,'style',25,'vertical',26],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,212,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,211,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],91,20)
return hG
}
xC.wxXCkey=2
_2z(z,209,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_swiper-item"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_swiper-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper-item',['bindtap',214,'class',1,'data-sid',2,'id',3,'itemId',4,'skipHiddenItemLayout',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,223,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,222,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],99,20)
return hG
}
xC.wxXCkey=2
_2z(z,220,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_static-image"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_static-image'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,228,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,227,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],107,20)
return cF
}
oB.wxXCkey=2
_2z(z,225,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_image"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_image'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['binderror',230,'bindload',1,'bindlongpress',2,'bindtap',3,'bindtouchcancel',4,'bindtouchend',5,'bindtouchmove',6,'bindtouchstart',7,'class',8,'data-sid',9,'id',10,'lazyLoad',11,'mode',12,'showMenuByLongpress',13,'src',14,'style',15,'webp',16],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,250,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,249,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],115,20)
return hG
}
xC.wxXCkey=2
_2z(z,247,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_#text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_#text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_0_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,254,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,253,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],125,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',256,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,278,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,277,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],131,20)
return hG
}
xC.wxXCkey=2
_2z(z,275,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,283,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,282,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],139,20)
return cF
}
oB.wxXCkey=2
_2z(z,280,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,288,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,287,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],147,20)
return cF
}
oB.wxXCkey=2
_2z(z,285,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',290,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,312,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,311,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],155,20)
return hG
}
xC.wxXCkey=2
_2z(z,309,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_static-text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_static-text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,317,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,316,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],163,20)
return cF
}
oB.wxXCkey=2
_2z(z,314,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',319,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,331,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,330,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],171,20)
return hG
}
xC.wxXCkey=2
_2z(z,328,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_scroll-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_scroll-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',333,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,382,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,381,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],179,20)
return hG
}
xC.wxXCkey=2
_2z(z,379,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_swiper"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_swiper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['autoplay',384,'bindanimationfinish',1,'bindchange',2,'bindlongpress',3,'bindtap',4,'bindtouchcancel',5,'bindtouchend',6,'bindtouchmove',7,'bindtouchstart',8,'bindtransition',9,'circular',10,'class',11,'current',12,'data-sid',13,'displayMultipleItems',14,'duration',15,'easingFunction',16,'id',17,'indicatorActiveColor',18,'indicatorColor',19,'indicatorDots',20,'interval',21,'nextMargin',22,'previousMargin',23,'snapToEdge',24,'style',25,'vertical',26],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,414,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,413,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],187,20)
return hG
}
xC.wxXCkey=2
_2z(z,411,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_swiper-item"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_swiper-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper-item',['bindtap',416,'class',1,'data-sid',2,'id',3,'itemId',4,'skipHiddenItemLayout',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,425,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,424,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],195,20)
return hG
}
xC.wxXCkey=2
_2z(z,422,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_1_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,428,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,427,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],201,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',430,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,452,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,451,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],207,20)
return hG
}
xC.wxXCkey=2
_2z(z,449,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,457,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,456,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],215,20)
return cF
}
oB.wxXCkey=2
_2z(z,454,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,462,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,461,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],223,20)
return cF
}
oB.wxXCkey=2
_2z(z,459,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',464,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,486,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,485,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],231,20)
return hG
}
xC.wxXCkey=2
_2z(z,483,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_static-text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_static-text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,491,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,490,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],239,20)
return cF
}
oB.wxXCkey=2
_2z(z,488,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',493,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,505,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,504,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],247,20)
return hG
}
xC.wxXCkey=2
_2z(z,502,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_scroll-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_scroll-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',507,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,556,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,555,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],255,20)
return hG
}
xC.wxXCkey=2
_2z(z,553,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_swiper"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_swiper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['autoplay',558,'bindanimationfinish',1,'bindchange',2,'bindlongpress',3,'bindtap',4,'bindtouchcancel',5,'bindtouchend',6,'bindtouchmove',7,'bindtouchstart',8,'bindtransition',9,'circular',10,'class',11,'current',12,'data-sid',13,'displayMultipleItems',14,'duration',15,'easingFunction',16,'id',17,'indicatorActiveColor',18,'indicatorColor',19,'indicatorDots',20,'interval',21,'nextMargin',22,'previousMargin',23,'snapToEdge',24,'style',25,'vertical',26],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,588,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,587,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],263,20)
return hG
}
xC.wxXCkey=2
_2z(z,585,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_swiper-item"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_swiper-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper-item',['bindtap',590,'class',1,'data-sid',2,'id',3,'itemId',4,'skipHiddenItemLayout',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,599,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,598,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],271,20)
return hG
}
xC.wxXCkey=2
_2z(z,596,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_2_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,602,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,601,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],277,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',604,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,626,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,625,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],283,20)
return hG
}
xC.wxXCkey=2
_2z(z,623,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,631,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,630,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],291,20)
return cF
}
oB.wxXCkey=2
_2z(z,628,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,636,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,635,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],299,20)
return cF
}
oB.wxXCkey=2
_2z(z,633,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',638,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,660,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,659,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],307,20)
return hG
}
xC.wxXCkey=2
_2z(z,657,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_static-text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_static-text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,665,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,664,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],315,20)
return cF
}
oB.wxXCkey=2
_2z(z,662,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',667,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,679,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,678,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],323,20)
return hG
}
xC.wxXCkey=2
_2z(z,676,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_scroll-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_scroll-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',681,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,730,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,729,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],331,20)
return hG
}
xC.wxXCkey=2
_2z(z,727,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_swiper"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_swiper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['autoplay',732,'bindanimationfinish',1,'bindchange',2,'bindlongpress',3,'bindtap',4,'bindtouchcancel',5,'bindtouchend',6,'bindtouchmove',7,'bindtouchstart',8,'bindtransition',9,'circular',10,'class',11,'current',12,'data-sid',13,'displayMultipleItems',14,'duration',15,'easingFunction',16,'id',17,'indicatorActiveColor',18,'indicatorColor',19,'indicatorDots',20,'interval',21,'nextMargin',22,'previousMargin',23,'snapToEdge',24,'style',25,'vertical',26],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,762,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,761,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],339,20)
return hG
}
xC.wxXCkey=2
_2z(z,759,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_swiper-item"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_swiper-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper-item',['bindtap',764,'class',1,'data-sid',2,'id',3,'itemId',4,'skipHiddenItemLayout',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,773,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,772,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],347,20)
return hG
}
xC.wxXCkey=2
_2z(z,770,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_3_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,776,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,775,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],353,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_4_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',778,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,800,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,799,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],359,20)
return hG
}
xC.wxXCkey=2
_2z(z,797,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_4_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,805,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,804,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],367,20)
return cF
}
oB.wxXCkey=2
_2z(z,802,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_4_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,810,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,809,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],375,20)
return cF
}
oB.wxXCkey=2
_2z(z,807,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_4_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',812,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,834,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,833,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],383,20)
return hG
}
xC.wxXCkey=2
_2z(z,831,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_static-text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_4_static-text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,839,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,838,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],391,20)
return cF
}
oB.wxXCkey=2
_2z(z,836,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_4_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',841,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,853,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,852,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],399,20)
return hG
}
xC.wxXCkey=2
_2z(z,850,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_4_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,856,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,855,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],405,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_5_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',858,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,880,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,879,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],411,20)
return hG
}
xC.wxXCkey=2
_2z(z,877,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_5_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,885,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,884,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],419,20)
return cF
}
oB.wxXCkey=2
_2z(z,882,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_5_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,890,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,889,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],427,20)
return cF
}
oB.wxXCkey=2
_2z(z,887,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_5_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',892,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,914,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,913,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],435,20)
return hG
}
xC.wxXCkey=2
_2z(z,911,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_static-text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_5_static-text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,919,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,918,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],443,20)
return cF
}
oB.wxXCkey=2
_2z(z,916,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_5_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',921,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,933,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,932,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],451,20)
return hG
}
xC.wxXCkey=2
_2z(z,930,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_5_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,936,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,935,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],457,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_6_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',938,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,960,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,959,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],463,20)
return hG
}
xC.wxXCkey=2
_2z(z,957,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_6_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,965,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,964,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],471,20)
return cF
}
oB.wxXCkey=2
_2z(z,962,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_6_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,970,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,969,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],479,20)
return cF
}
oB.wxXCkey=2
_2z(z,967,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_6_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',972,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,994,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,993,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],487,20)
return hG
}
xC.wxXCkey=2
_2z(z,991,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_6_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',996,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1008,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1007,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],495,20)
return hG
}
xC.wxXCkey=2
_2z(z,1005,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_6_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1011,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1010,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],501,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_7_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1013,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1035,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1034,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],507,20)
return hG
}
xC.wxXCkey=2
_2z(z,1032,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_7_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1040,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1039,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],515,20)
return cF
}
oB.wxXCkey=2
_2z(z,1037,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_7_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1045,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1044,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],523,20)
return cF
}
oB.wxXCkey=2
_2z(z,1042,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_7_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1047,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1069,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1068,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],531,20)
return hG
}
xC.wxXCkey=2
_2z(z,1066,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_7_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1071,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1083,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1082,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],539,20)
return hG
}
xC.wxXCkey=2
_2z(z,1080,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_7_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1086,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1085,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],545,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_8_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1088,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1110,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1109,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],551,20)
return hG
}
xC.wxXCkey=2
_2z(z,1107,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_8_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1115,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1114,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],559,20)
return cF
}
oB.wxXCkey=2
_2z(z,1112,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_8_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1120,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1119,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],567,20)
return cF
}
oB.wxXCkey=2
_2z(z,1117,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_8_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1122,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1144,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1143,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],575,20)
return hG
}
xC.wxXCkey=2
_2z(z,1141,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_8_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1146,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1158,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1157,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],583,20)
return hG
}
xC.wxXCkey=2
_2z(z,1155,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_8_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1161,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1160,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],589,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_9_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1163,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1185,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1184,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],595,20)
return hG
}
xC.wxXCkey=2
_2z(z,1182,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_9_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1190,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1189,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],603,20)
return cF
}
oB.wxXCkey=2
_2z(z,1187,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_9_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1195,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1194,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],611,20)
return cF
}
oB.wxXCkey=2
_2z(z,1192,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_9_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1197,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1219,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1218,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],619,20)
return hG
}
xC.wxXCkey=2
_2z(z,1216,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_9_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1221,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1233,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1232,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],627,20)
return hG
}
xC.wxXCkey=2
_2z(z,1230,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_9_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1236,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1235,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],633,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_10_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1238,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1260,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1259,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],639,20)
return hG
}
xC.wxXCkey=2
_2z(z,1257,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_10_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1265,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1264,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],647,20)
return cF
}
oB.wxXCkey=2
_2z(z,1262,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_10_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1270,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1269,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],655,20)
return cF
}
oB.wxXCkey=2
_2z(z,1267,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_10_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1272,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1294,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1293,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],663,20)
return hG
}
xC.wxXCkey=2
_2z(z,1291,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_10_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1296,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1308,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1307,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],671,20)
return hG
}
xC.wxXCkey=2
_2z(z,1305,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_10_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1311,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1310,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],677,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_11_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1313,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1335,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1334,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],683,20)
return hG
}
xC.wxXCkey=2
_2z(z,1332,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_11_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1340,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1339,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],691,20)
return cF
}
oB.wxXCkey=2
_2z(z,1337,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_11_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1345,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1344,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],699,20)
return cF
}
oB.wxXCkey=2
_2z(z,1342,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_11_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1347,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1369,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1368,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],707,20)
return hG
}
xC.wxXCkey=2
_2z(z,1366,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_11_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1371,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1383,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1382,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],715,20)
return hG
}
xC.wxXCkey=2
_2z(z,1380,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_11_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1386,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1385,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],721,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_12_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1388,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1410,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1409,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],727,20)
return hG
}
xC.wxXCkey=2
_2z(z,1407,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_12_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1415,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1414,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],735,20)
return cF
}
oB.wxXCkey=2
_2z(z,1412,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_12_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1420,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1419,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],743,20)
return cF
}
oB.wxXCkey=2
_2z(z,1417,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_12_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1422,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1444,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1443,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],751,20)
return hG
}
xC.wxXCkey=2
_2z(z,1441,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_12_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1446,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1458,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1457,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],759,20)
return hG
}
xC.wxXCkey=2
_2z(z,1455,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_12_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1461,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1460,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],765,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_13_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1463,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1485,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1484,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],771,20)
return hG
}
xC.wxXCkey=2
_2z(z,1482,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_13_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1490,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1489,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],779,20)
return cF
}
oB.wxXCkey=2
_2z(z,1487,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_13_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1495,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1494,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],787,20)
return cF
}
oB.wxXCkey=2
_2z(z,1492,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_13_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1497,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1519,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1518,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],795,20)
return hG
}
xC.wxXCkey=2
_2z(z,1516,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_13_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1521,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1533,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1532,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],803,20)
return hG
}
xC.wxXCkey=2
_2z(z,1530,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_13_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1536,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1535,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],809,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_catch-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_14_catch-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1538,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1560,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1559,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],815,20)
return hG
}
xC.wxXCkey=2
_2z(z,1557,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_static-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_14_static-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1565,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1564,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],823,20)
return cF
}
oB.wxXCkey=2
_2z(z,1562,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_pure-view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_14_pure-view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1570,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1569,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],831,20)
return cF
}
oB.wxXCkey=2
_2z(z,1567,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_view"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_14_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1572,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1594,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1593,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],839,20)
return hG
}
xC.wxXCkey=2
_2z(z,1591,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_text"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_14_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1596,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1608,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1607,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],847,20)
return hG
}
xC.wxXCkey=2
_2z(z,1605,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_14_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1611,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1610,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],853,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_15_container"]=function(e,s,r,gg){
var z=gz$gwx34_1()
var b=x[0]+':tmpl_15_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/union/component/unionActivity/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1613,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,1615,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,1614,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],858,18)
}
else{oB.wxVkey=2
var hG=_mz(z,'comp',['i',1616,'l',1],[],e,s,gg)
_(oB,hG)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx34_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/union/component/unionActivity/base.wxml'] = [$gwx34, './pages/union/component/unionActivity/base.wxml'];else __wxAppCode__['pages/union/component/unionActivity/base.wxml'] = $gwx34( './pages/union/component/unionActivity/base.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/component/unionActivity/lodash.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.union_webpackJsonp=wx.union_webpackJsonp||[]).push([[6],Array(25).concat([function(t,n,r){var o=r(213),e=1,u=4;t.exports=function(t){return o(t,e|u)}},,,,,,,,,,,,,,,,function(t,n,r){var o=r(42),e=r(175),u=r(177),i="Expected a function",c=Math.max,f=Math.min;t.exports=function(t,n,r){function a(n){var r=d,o=y;return d=y=void 0,O=n,h=t.apply(o,r)}function s(t){return O=t,g=setTimeout(l,n),w?a(t):h}function p(t){var r=t-O,o=n-(t-_);return A?f(o,j-r):o}function v(t){var r=t-_,o=t-O;return void 0===_||r>=n||r<0||A&&o>=j}function l(){var t=e();if(v(t))return x(t);g=setTimeout(l,p(t))}function x(t){return g=void 0,m&&d?a(t):(d=y=void 0,h)}function b(){var t=e(),r=v(t);if(d=arguments,y=this,_=t,r){if(void 0===g)return s(_);if(A)return clearTimeout(g),g=setTimeout(l,n),a(_)}return void 0===g&&(g=setTimeout(l,n)),h}var d,y,j,h,g,_,O=0,w=!1,A=!1,m=!0;if("function"!=typeof t)throw new TypeError(i);return n=u(n)||0,o(r)&&(w=!!r.leading,A="maxWait"in r,j=A?c(u(r.maxWait)||0,n):j,m="trailing"in r?!!r.trailing:m),b.cancel=function(){void 0!==g&&clearTimeout(g),O=0,d=_=y=g=void 0},b.flush=function(){return void 0===g?h:x(e())},b}},function(t,n,r){var o=r(36).default;t.exports=function(t){var n=o(t);return null!=t&&("object"==n||"function"==n)}},,,,,,,,,,,,,function(t,n,r){var o=r(146),e=r(81);t.exports=function(t,n,r,u){var i=!r;r||(r={});for(var c=-1,f=n.length;++c<f;){var a=n[c],s=u?u(r[a],t[a],a,r,t):void 0;void 0===s&&(s=t[a]),i?e(r,a,s):o(r,a,s)}return r}},,,,,,,function(t,n,r){var o=r(41),e=r(42),u="Expected a function";t.exports=function(t,n,r){var i=!0,c=!0;if("function"!=typeof t)throw new TypeError(u);return e(r)&&(i="leading"in r?!!r.leading:i,c="trailing"in r?!!r.trailing:c),o(t,n,{leading:i,maxWait:n,trailing:c})}},,,function(t,n,r){var o=r(80);t.exports=function(t,n){for(var r=t.length;r--;)if(o(t[r][0],n))return r;return-1}},function(t,n){t.exports=function(t){var n=[];if(null!=t)for(var r in Object(t))n.push(r);return n}},,,,,,,,,,,,,function(t,n,r){var o=r(36).default,e=r(176),u="object"==("undefined"==typeof self?"undefined":o(self))&&self&&self.Object===Object&&self,i=e||u||Function("return this")();t.exports=i},function(t,n){t.exports=function(t,n){return t===n||t!==t&&n!==n}},function(t,n,r){var o=r(189);t.exports=function(t,n,r){"__proto__"==n&&o?o(t,n,{configurable:!0,enumerable:!0,value:r,writable:!0}):t[n]=r}},function(t,n){t.exports=function(t,n){return function(r){return t(n(r))}}},,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,function(t,n,r){function o(t){var n=-1,r=null==t?0:t.length;for(this.clear();++n<r;){var o=t[n];this.set(o[0],o[1])}}var e=r(184),u=r(185),i=r(186),c=r(187),f=r(188);o.prototype.clear=e,o.prototype.delete=u,o.prototype.get=i,o.prototype.has=c,o.prototype.set=f,t.exports=o},function(t,n,r){var o=r(81),e=r(80);t.exports=function(t,n,r){(void 0!==r&&!e(t[n],r)||void 0===r&&!(n in t))&&o(t,n,r)}},function(t,n,r){(function(t){var o=r(36).default,e=r(79),u="object"==o(n)&&n&&!n.nodeType&&n,i=u&&"object"==o(t)&&t&&!t.nodeType&&t,c=i&&i.exports===u?e.Buffer:void 0,f=c?c.allocUnsafe:void 0;t.exports=function(t,n){if(n)return t.slice();var r=t.length,o=f?f(r):new t.constructor(r);return t.copy(o),o}}).call(this,r(131)(t))},function(t,n){t.exports=function(t,n){var r=-1,o=t.length;for(n||(n=Array(o));++r<o;)n[r]=t[r];return n}},function(t,n,r){var o=r(197),e=r(139),u=r(198);t.exports=function(t){return"function"!=typeof t.constructor||u(t)?{}:o(e(t))}},function(t,n,r){var o=r(82)(Object.getPrototypeOf,Object);t.exports=o},function(t,n){var r=Array.isArray;t.exports=r},function(t,n,r){var o=r(142),e=r(42),u="[object AsyncFunction]",i="[object Function]",c="[object GeneratorFunction]",f="[object Proxy]";t.exports=function(t){if(!e(t))return!1;var n=o(t);return n==i||n==c||n==u||n==f}},function(t,n){var r=Object.prototype.toString;t.exports=function(t){return r.call(t)}},function(t,n,r){var o=r(36).default;t.exports=function(t){return null!=t&&"object"==o(t)}},function(t,n){t.exports=function(){return!1}},function(t,n){t.exports=function(t,n){if(("constructor"!==n||"function"!=typeof t[n])&&"__proto__"!=n)return t[n]}},function(t,n,r){var o=r(81),e=r(80),u=Object.prototype.hasOwnProperty;t.exports=function(t,n,r){var i=t[n];u.call(t,n)&&e(i,r)&&(void 0!==r||n in t)||o(t,n,r)}},function(t,n,r){var o=r(82)(Object.keys,Object);t.exports=o},,,,,,,,,,,,,function(t,n,r){var o=r(183),e=r(206)(function(t,n,r){o(t,n,r)});t.exports=e},,,,,,,,,,,,,,,function(t,n,r){var o=r(79);t.exports=function(){return o.Date.now()}},function(t,n,r){(function(n){var o=r(36).default,e="object"==(void 0===n?"undefined":o(n))&&n&&n.Object===Object&&n;t.exports=e}).call(this,r(77))},function(t,n){t.exports=function(t){return t}},,,,,,function(t,n,r){function o(t,n,r,p,v){t!==n&&i(n,function(i,a){if(v||(v=new e),f(i))c(t,n,a,r,o,p,v);else{var l=p?p(s(t,a),i,a+"",t,n,v):void 0;void 0===l&&(l=i),u(t,a,l)}},a)}var e=r(134),u=r(135),i=r(191),c=r(193),f=r(42),a=r(66),s=r(145);t.exports=o},function(t,n){t.exports=function(){this.__data__=[],this.size=0}},function(t,n,r){var o=r(65),e=Array.prototype.splice;t.exports=function(t){var n=this.__data__,r=o(n,t);return!(r<0||(r==n.length-1?n.pop():e.call(n,r,1),--this.size,0))}},function(t,n,r){var o=r(65);t.exports=function(t){var n=this.__data__,r=o(n,t);return r<0?void 0:n[r][1]}},function(t,n,r){var o=r(65);t.exports=function(t){return o(this.__data__,t)>-1}},function(t,n,r){var o=r(65);t.exports=function(t,n){var r=this.__data__,e=o(r,t);return e<0?(++this.size,r.push([t,n])):r[e][1]=n,this}},function(t,n,r){var o=r(190),e=function(){try{var t=o(Object,"defineProperty");return t({},"",{}),t}catch(t){}}();t.exports=e},function(t,n){t.exports=function(t,n){return null==t?void 0:t[n]}},function(t,n,r){var o=r(192)();t.exports=o},function(t,n){t.exports=function(t){return function(n,r,o){for(var e=-1,u=Object(n),i=o(n),c=i.length;c--;){var f=i[t?c:++e];if(!1===r(u[f],f,u))break}return n}}},function(t,n,r){var o=r(135),e=r(136),u=r(194),i=r(137),c=r(138),f=r(199),a=r(140),s=r(200),p=r(144),v=r(141),l=r(42),x=r(203),b=r(204),d=r(145),y=r(205);t.exports=function(t,n,r,j,h,g,_){var O=d(t,r),w=d(n,r),A=_.get(w);if(A)o(t,r,A);else{var m=g?g(O,w,r+"",t,n,_):void 0,T=void 0===m;if(T){var F=a(w),E=!F&&p(w),k=!F&&!E&&b(w);m=w,F||E||k?a(O)?m=O:s(O)?m=i(O):E?(T=!1,m=e(w,!0)):k?(T=!1,m=u(w,!0)):m=[]:x(w)||f(w)?(m=O,f(O)?m=y(O):l(O)&&!v(O)||(m=c(w))):T=!1}T&&(_.set(w,m),h(m,w,j,g,_),_.delete(w)),o(t,r,m)}}},function(t,n,r){var o=r(195);t.exports=function(t,n){var r=n?o(t.buffer):t.buffer;return new t.constructor(r,t.byteOffset,t.length)}},function(t,n,r){var o=r(196);t.exports=function(t){var n=new t.constructor(t.byteLength);return new o(n).set(new o(t)),n}},function(t,n,r){var o=r(79).Uint8Array;t.exports=o},function(t,n,r){var o=r(42),e=Object.create,u=function(){function t(){}return function(n){if(!o(n))return{};if(e)return e(n);t.prototype=n;var r=new t;return t.prototype=void 0,r}}();t.exports=u},function(t,n){t.exports=function(){return!1}},function(t,n){t.exports=function(){return!1}},function(t,n,r){var o=r(201),e=r(143);t.exports=function(t){return e(t)&&o(t)}},function(t,n,r){var o=r(141),e=r(202);t.exports=function(t){return null!=t&&e(t.length)&&!o(t)}},function(t,n){var r=9007199254740991;t.exports=function(t){return"number"==typeof t&&t>-1&&t%1==0&&t<=r}},function(t,n,r){var o=r(142),e=r(139),u=r(143),i="[object Object]",c=Function.prototype,f=Object.prototype,a=c.toString,s=f.hasOwnProperty,p=a.call(Object);t.exports=function(t){if(!u(t)||o(t)!=i)return!1;var n=e(t);if(null===n)return!0;var r=s.call(n,"constructor")&&n.constructor;return"function"==typeof r&&r instanceof r&&a.call(r)==p}},function(t,n){t.exports=function(){return!1}},function(t,n,r){var o=r(55),e=r(66);t.exports=function(t){return o(t,e(t))}},function(t,n,r){var o=r(207),e=r(212);t.exports=function(t){return o(function(n,r){var o=-1,u=r.length,i=u>1?r[u-1]:void 0,c=u>2?r[2]:void 0;for(i=t.length>3&&"function"==typeof i?(u--,i):void 0,c&&e(r[0],r[1],c)&&(i=u<3?void 0:i,u=1),n=Object(n);++o<u;){var f=r[o];f&&t(n,f,o,i)}return n})}},function(t,n,r){var o=r(208),e=r(209),u=r(211);t.exports=function(t,n){return u(e(t,n,o),t+"")}},function(t,n){t.exports=function(t){return t}},function(t,n,r){var o=r(210),e=Math.max;t.exports=function(t,n,r){return n=e(void 0===n?t.length-1:n,0),function(){for(var u=arguments,i=-1,c=e(u.length-n,0),f=Array(c);++i<c;)f[i]=u[n+i];i=-1;for(var a=Array(n+1);++i<n;)a[i]=u[i];return a[n]=r(f),o(t,this,a)}}},function(t,n){t.exports=function(t,n,r){switch(r.length){case 0:return t.call(n);case 1:return t.call(n,r[0]);case 2:return t.call(n,r[0],r[1]);case 3:return t.call(n,r[0],r[1],r[2])}return t.apply(n,r)}},function(t,n){t.exports=function(t){return t}},function(t,n){t.exports=function(){return!1}},function(t,n,r){function o(t,n,r,W,z,B){var D,I=n&T,G=n&F,J=n&E;if(r&&(D=z?r(t,W,z,B):r(t)),void 0!==D)return D;if(!O(t))return t;var C=h(t);if(C){if(D=d(t),!I)return s(t,D)}else{var L=b(t),N=L==P||L==S;if(g(t))return a(t,I);if(L==U||L==k||N&&!z){if(D=G||N?{}:j(t),!I)return G?v(t,f(D,t)):p(t,c(D,t))}else{if(!M[L])return z?t:{};D=y(t,L,I)}}B||(B=new e);var R=B.get(t);if(R)return R;B.set(t,D),w(t)?t.forEach(function(e){D.add(o(e,n,r,e,t,B))}):_(t)&&t.forEach(function(e,u){D.set(u,o(e,n,r,u,t,B))});var V=J?G?x:l:G?m:A,q=C?void 0:V(t);return u(q||t,function(e,u){q&&(u=e,e=t[u]),i(D,u,o(e,n,r,u,t,B))}),D}var e=r(134),u=r(214),i=r(146),c=r(215),f=r(216),a=r(136),s=r(137),p=r(217),v=r(219),l=r(221),x=r(222),b=r(223),d=r(224),y=r(225),j=r(138),h=r(140),g=r(144),_=r(226),O=r(42),w=r(227),A=r(147),m=r(66),T=1,F=2,E=4,k="[object Arguments]",P="[object Function]",S="[object GeneratorFunction]",U="[object Object]",M={};M[k]=M["[object Array]"]=M["[object ArrayBuffer]"]=M["[object DataView]"]=M["[object Boolean]"]=M["[object Date]"]=M["[object Float32Array]"]=M["[object Float64Array]"]=M["[object Int8Array]"]=M["[object Int16Array]"]=M["[object Int32Array]"]=M["[object Map]"]=M["[object Number]"]=M[U]=M["[object RegExp]"]=M["[object Set]"]=M["[object String]"]=M["[object Symbol]"]=M["[object Uint8Array]"]=M["[object Uint8ClampedArray]"]=M["[object Uint16Array]"]=M["[object Uint32Array]"]=!0,M["[object Error]"]=M[P]=M["[object WeakMap]"]=!1,t.exports=o},function(t,n){t.exports=function(t,n){for(var r=-1,o=null==t?0:t.length;++r<o&&!1!==n(t[r],r,t););return t}},function(t,n,r){var o=r(55),e=r(147);t.exports=function(t,n){return t&&o(n,e(n),t)}},function(t,n,r){var o=r(55),e=r(66);t.exports=function(t,n){return t&&o(n,e(n),t)}},function(t,n,r){var o=r(55),e=r(218);t.exports=function(t,n){return o(t,e(t),n)}},function(t,n){t.exports=function(){return[]}},function(t,n,r){var o=r(55),e=r(220);t.exports=function(t,n){return o(t,e(t),n)}},function(t,n){t.exports=function(){return[]}},function(t,n,r){var o=r(82)(Object.keys,Object);t.exports=o},function(t,n){t.exports=function(t){var n=[];if(null!=t)for(var r in Object(t))n.push(r);return n}},function(t,n){var r=Object.prototype.toString;t.exports=function(t){return r.call(t)}},function(t,n){var r=Object.prototype.hasOwnProperty;t.exports=function(t){var n=t.length,o=new t.constructor(n);return n&&"string"==typeof t[0]&&r.call(t,"index")&&(o.index=t.index,o.input=t.input),o}},function(t,n){t.exports=function(t){return t}},function(t,n){t.exports=function(){return!1}},function(t,n){t.exports=function(){return!1}}])]);
},{isPage:false,isComponent:false,currentFile:'pages/union/component/unionActivity/lodash.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/component/unionActivity/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};!function(t){function r(e){for(var r,o,u=e[0],i=e[1],p=e[2],c=0,y=[];c<u.length;c++)o=u[c],Object.prototype.hasOwnProperty.call(f,o)&&f[o]&&y.push(f[o][0]),f[o]=0;for(r in i)Object.prototype.hasOwnProperty.call(i,r)&&(t[r]=i[r]);for(a&&a(e);y.length;)y.shift()();return l.push.apply(l,p||[]),n()}function n(){for(var e,t=0;t<l.length;t++){for(var r=l[t],n=!0,u=1;u<r.length;u++){var i=r[u];0!==f[i]&&(n=!1)}n&&(l.splice(t--,1),e=o(o.s=r[0]))}return e}function o(e){if(u[e])return u[e].exports;var r=u[e]={i:e,l:!1,exports:{}};return t[e].call(r.exports,r,r.exports,o),r.l=!0,r.exports}var u={},f={0:0},l=[];o.m=t,o.c=u,o.d=function(e,t,r){o.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(t,r){if(1&r&&(t=o(t)),8&r)return t;if(4&r&&"object"===(void 0===t?"undefined":e(t))&&t&&t.__esModule)return t;var n=Object.create(null);if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:t}),2&r&&"string"!=typeof t)for(var u in t)o.d(n,u,function(e){return t[e]}.bind(null,u));return n},o.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return o.d(t,"a",t),t},o.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},o.p="/";var i=wx.union_webpackJsonp=wx.union_webpackJsonp||[],p=i.push.bind(i);i.push=r,i=i.slice();for(var c=0;c<i.length;c++)r(i[c]);var a=p;n()}([]);
},{isPage:false,isComponent:false,currentFile:'pages/union/component/unionActivity/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/component/unionActivity/taro.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.union_webpackJsonp=wx.union_webpackJsonp||[]).push([[1],{1:function(e,t,n){n.d(t,"a",function(){return a}),n.d(t,"b",function(){return l}),n.d(t,"c",function(){return c}),n.d(t,"d",function(){return i}),n.d(t,"e",function(){return u}),n.d(t,"f",function(){return s}),n.d(t,"g",function(){return o}),n.d(t,"h",function(){return r});var r="view",i="rich-text",o="text",a="button",c="input",u="swiper",s="swiper-item",l="image"},10:function(e,t,n){n.r(t),function(e,r,i){function o(e,t,n,r){var i,o=arguments.length,a=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,n):r;if("object"===("undefined"==typeof Reflect?"undefined":Object(Ae.a)(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,n,r);else for(var c=e.length-1;c>=0;c--)(i=e[c])&&(a=(o<3?i(a):o>3?i(t,n,a):i(t,n))||a);return o>3&&a&&Object.defineProperty(t,n,a),a}function a(e,t){return function(n,r){t(n,r,e)}}function c(e,t){if("object"===("undefined"==typeof Reflect?"undefined":Object(Ae.a)(Reflect))&&"function"==typeof Reflect.metadata)return Reflect.metadata(e,t)}function u(e){return 1===e.nodeType}function s(e){return 3===e.nodeType}function l(e){return e.nodeName===st}function d(e){var t=Object.keys(e.props).find(function(e){return!(/^(class|style|id)$/.test(e)||e.startsWith("data-"))});return Boolean(t)}function f(e,t){for(var n,r=!1;(null===e||void 0===e?void 0:e.parentElement)&&e.parentElement._path!==Re;){if(null===(n=e.parentElement.__handlers[t])||void 0===n?void 0:n.length){r=!0;break}e=e.parentElement}return r}function h(e){switch(e){case $e:return"st";case ze:return We;case He:return"cl";default:return e}}function p(){return Ct.container.get(kt)}function v(){return Ct.container.get(yt)}function b(){return Ct.container.get(Ot)}function g(){return Ct.container.get(jt)}function m(){return v()(_e.Document)()}function y(e){var t,n,r,i,o=e.nodeName;if(s(e))return i={},Object(Te.a)(i,"v",e.nodeValue),Object(Te.a)(i,"nn",o),i;var a=(t={},Object(Te.a)(t,"nn",o),Object(Te.a)(t,"sid",e.sid),t),c=e.props,u=e.hooks.getSpecialNodes();for(var f in e.uid!==e.sid&&(a.uid=e.uid),!e.isAnyEventBinded()&&u.indexOf(o)>-1&&(a.nn="static-".concat(o),o!==Ke||d(e)||(a.nn=Qe)),c){var h=Object(Ie.s)(f);f.startsWith("data-")||f===He||f===$e||f===ze||h===ct||(a[h]=c[f]),o===Ke&&h===ct&&!1!==c[f]&&(a.nn=ut)}var p=e.childNodes;return(p=p.filter(function(e){return!l(e)})).length>0?a.cn=p.map(y):a.cn=[],""!==e.className&&(a.cl=e.className),""!==e.cssText&&"swiper-item"!==o&&(a.st=e.cssText),null===(r=(n=e.hooks).modifyHydrateData)||void 0===r||r.call(n,a),a}function O(e,t){e.records.push(t),At||(At=!0,Promise.resolve().then(function(){At=!1,Tt.forEach(function(e){return e.callback(e.takeRecords())})}))}function j(e){Tt.forEach(function(t){for(var n=t.options,r=e.target;r;r=r.parentNode){if(Pt(t.target,r)&&xt(e,n)){O(t,e);break}if(!n.subtree)break}})}function k(e,t,n){!n&&Rt.push(e),t.forEach(function(t){Rt.push(e+t),e===Lt&&Rt.push("Webkit"+t)})}function w(e,t){var n=this[t],r=this.cssText;e&&this._usedStyleProp.add(t),n!==e&&(this._value[t]=e,this._element.enqueueUpdate({path:"".concat(this._element._path,".","st"),value:this.cssText}),It.record({type:"attributes",target:this._element,attributeName:"style",oldValue:r}))}function C(e){return/^--/.test(e)}function E(){return!0}function S(e,t){for(var n=[],r=null!==t&&void 0!==t?t:E,i=e;i;)1===i.nodeType&&r(i)&&n.push(i),i=T(i,e);return n}function T(e,t){var n=e.firstChild;if(n)return n;var r=e;do{if(r===t)return null;var i=r.nextSibling;if(i)return i;r=r.parentElement}while(r);return null}function P(e,t){var n,r=e,i="";if(t.slice(1).some(function(e,o){var a=e.replace(/^\[(.+)\]$/,"$1").replace(/\bcn\b/g,"childNodes");if(r=r[a],Object(Ie.n)(r))return!0;if(r.nodeName===Xe){var c=mt.get(r.sid);c&&(n=c,i=t.slice(o+2).join("."))}}),n)return{customWrapper:n,splitedPath:i}}function x(e,t){if("string"==typeof e)return new cn(e,{bubbles:!0,cancelable:!0});var n=new cn(e.type,{bubbles:!0,cancelable:!0},e);for(var r in e)r!==tt&&r!==et&&r!==nt&&r!==it&&(n[r]=e[r]);return n.type===rt&&(null===t||void 0===t?void 0:t.nodeName)===Ze&&(n[ot]=13),n}function A(e){var t,n,r=p();null===(t=r.modifyMpEvent)||void 0===t||t.call(r,e),e.currentTarget||(e.currentTarget=e.target);var i=e.currentTarget,o=(null===(n=i.dataset)||void 0===n?void 0:n.sid)||i.id||"",a=m().getElementById(o);if(a){var c=function(){var t,n=x(e,a);null===(t=r.modifyTaroEvent)||void 0===t||t.call(r,n,a),a.dispatchEvent(n)};if(Object(Ie.j)(r.batchedEventUpdates)){var u=e.type;!r.isBubbleEvents(u)||!f(a,u)||u===at&&a.props.catchMove?r.batchedEventUpdates(function(){un[u]&&(un[u].forEach(function(e){return e()}),delete un[u]),c()}):(un[u]||(un[u]=[])).push(c)}else c()}}function I(){return{index:0,column:0,line:0}}function N(e,t,n){for(var r=e.index,i=e.index=r+n,o=r;o<i;o++)"\n"===t.charAt(o)?(e.line++,e.column=0):e.column++}function _(e,t,n){return N(e,t,n-e.index)}function B(e){return{index:e.index,line:e.line,column:e.column}}function L(e){return ln.test(e)}function R(e){return dn.test(e)}function M(e){var t=e.toLowerCase();return!!tn.html.skipElements.has(t)}function D(e,t){for(;;){var n=e.indexOf("<",t);if(-1===n)return n;var r=e.charAt(n+1);if("/"===r||"!"===r||fn.test(r))return n;t=n+1}}function F(e,t,n){if(!L(n.charAt(e)))return!1;for(var r=n.length,i=e-1;i>t;i--){var o=n.charAt(i);if(!L(o)){if(R(o))return!1;break}}for(var a=e+1;a<r;a++){var c=n.charAt(a);if(!L(c))return!R(c)}}function U(e,t){for(var n=Object.create(null),r=e.split(","),i=0;i<r.length;i++)n[r[i]]=!0;return t?function(e){return!!n[e.toLowerCase()]}:function(e){return!!n[e]}}function q(e){var t=e.charAt(0),n=e.length-1;return('"'===t||"'"===t)&&t===e.charAt(n)?e.slice(1,n):e}function V(e){if(!e.parentElement)return null;var t=e.previousSibling;return t?1===t.nodeType?t:V(t):null}function z(e){return e.sort(function(e,t){var n=W(e.selectorList),r=W(t.selectorList);if(n!==r)return n-r;var i=H(e.selectorList),o=H(t.selectorList);return i!==o?i-o:$(e.selectorList)-$(t.selectorList)})}function W(e){return e.reduce(function(e,t){return e+(t.id?1:0)},0)}function H(e){return e.reduce(function(e,t){return e+t.class.length+t.attrs.length},0)}function $(e){return e.reduce(function(e,t){return e+(t.tag?1:0)},0)}function G(e,t){var n=yn[e];if(n)for(var r=t.length-1;r>=0;){var i=t[r].tagName;if(i===e)break;if(n&&n.includes(i))return!0;r--}return!1}function K(e){return tn.html.renderHTMLTag?e:pn[e]?pn[e]:vn(e)?e:gn(e)?"view":bn(e)?"text":"view"}function J(e){var t=e.indexOf("=");return-1===t?[e]:[e.slice(0,t).trim(),e.slice(t+"=".length).trim()]}function Q(e,t,n,r){return e.filter(function(e){return"comment"!==e.type&&("text"!==e.type||""!==e.content)}).map(function(e){if("text"===e.type){var i=t.createTextNode(e.content);return Object(Ie.j)(tn.html.transformText)&&(i=tn.html.transformText(i,e)),null===r||void 0===r||r.appendChild(i),i}var o=t.createElement(K(e.tagName));o.h5tagName=e.tagName,null===r||void 0===r||r.appendChild(o),tn.html.renderHTMLTag||(o.className="h5-".concat(e.tagName));for(var a=0;a<e.attributes.length;a++){var c=J(e.attributes[a]),u=Object(ge.a)(c,2),s=u[0],l=u[1];if("class"===s)o.className+=" "+q(l);else{if("o"===s[0]&&"n"===s[1])continue;o.setAttribute(s,null==l||q(l))}}var d=n.styleTagParser,f=n.descendantList.slice(),h=d.matchStyle(e.tagName,o,f);return o.setAttribute("style",h+o.style.cssText),Q(e.children,t,{styleTagParser:d,descendantList:f},o),Object(Ie.j)(tn.html.transformElement)?tn.html.transformElement(o,e):o})}function Y(e,t){var n=new mn;e=n.extractStyle(e);var r={tagName:"",children:[],type:"element",attributes:[]};return Z({tokens:new hn(e).scan(),options:tn,cursor:0,stack:[r]}),Q(r.children,t,{styleTagParser:n,descendantList:Array(n.styles.length).fill(0)})}function Z(e){for(var t=e.tokens,n=e.stack,r=e.cursor,i=t.length,o=n[n.length-1].children;r<i;){var a=t[r];if("tag-start"===a.type){var c=t[++r];r++;var u=c.content.toLowerCase();if(a.close){for(var s=n.length,l=!1;--s>-1;)if(n[s].tagName===u){l=!0;break}for(;r<i&&"tag-end"===t[r].type;)r++;if(l){n.splice(s);break}}else{var d=tn.html.closingElements.has(u);if(d&&(d=!G(u,n)),d)for(var f=n.length-1;f>0;){if(u===n[f].tagName){n.splice(f),o=n[f-1].children;break}f-=1}for(var h=[],p=void 0;r<i&&"tag-end"!==(p=t[r]).type;)h.push(p.content),r++;r++;var v=[],b={type:"element",tagName:c.content,attributes:h,children:v};if(o.push(b),!(p.close||tn.html.voidElements.has(u))){n.push({tagName:u,children:v});var g={tokens:t,cursor:r,stack:n};Z(g),r=g.cursor}}}else o.push(a),r++}e.cursor=r}function X(e,t,n){for(;e.firstChild;)e.removeChild(e.firstChild);for(var r=Y(t,n()),i=0;i<r.length;i++)e.appendChild(r[i])}function ee(e,t){Object.defineProperty(e,"innerHTML",{configurable:!0,enumerable:!0,set:function(e){X.call(this,this,e,t)},get:function(){return""}})}function te(e){Object.keys(Ie.e).forEach(function(t){if(t in wt){var n=wt[t],r=Ie.e[t];Object(Ie.h)(r)?r.forEach(function(t){return e.bind(n).toFunction(t)}):e.isBound(n)?e.rebind(n).toFunction(r):e.bind(n).toFunction(r)}})}function ne(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=_n.bind(e).to(t);return n.single&&(r=r.inSingletonScope()),n.name&&(r=r.whenTargetNamed(n.name)),r}function re(){var e=_n.get(wt.TaroElementFactory)(_e.Document)(),t=e.createElement.bind(e),n=t(Me),r=t(De),i=t(Fe),o=t(Ue);o.id=Ue;var a=t(qe);return e.appendChild(n),n.appendChild(r),n.appendChild(i),i.appendChild(a),a.appendChild(o),e.documentElement=n,e.head=r,e.body=i,e.createEvent=x,e}function ie(e){return e.style}function oe(e,t){var n,r;null===(r=(n=p()).mergePageInstance)||void 0===r||r.call(n,$n.get(t),e),$n.set(t,e)}function ae(e){return $n.get(e)}function ce(e){return null==e?"":"/"===e.charAt(0)?e:"/"+e}function ue(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),i=2;i<n;i++)r[i-2]=arguments[i];var o=$n.get(e);if(null!=o){var a=p().getLifecycle(o,t);if(Object(Ie.h)(a))return a.map(function(e){return e.apply(o,r)})[0];if(Object(Ie.j)(a))return a.apply(o,r)}}function se(e){if(null==e)return"";var t=Object.keys(e).map(function(t){return t+"="+e[t]}).join("&");return""===t?t:"?"+t}function le(e,t){var n=e.indexOf("?");return"".concat(n>-1?e.substring(0,n):e).concat(se(t))}function de(e){return e+"."+dt}function fe(e){return e+"."+ft}function he(e){return e+"."+ht}function pe(e,t,n,r){function i(e){var t=e.route||e.__route__||e.$taroPath;Vn.router={params:e.$taroParams,path:ce(t),$taroPath:e.$taroPath,onReady:de(d),onShow:fe(d),onHide:he(d)}}var o,a,c,u,s,l,d=null!==t&&void 0!==t?t:"taro_page_".concat(Gn()),f=p(),h=Object(ge.a)(f.getMiniLifecycleImpl().page,6),v=h[0],b=h[1],g=h[2],m=h[3],y=h[4],O=h[5],j=null,k=!1,w=[],C=(o={},Object(Te.a)(o,v,function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1?arguments[1]:void 0;l=new Promise(function(e){s=e}),nn.start(Le),Vn.page=this,this.config=r||{};var a=Object.assign({},n,{$taroTimestamp:Date.now()}),c=this.$taroPath=le(d,a);null==this.$taroParams&&(this.$taroParams=a),i(this);var u=function(){Vn.app.mount(e,c,function(){j=Ln.getElementById(c),Object(Ie.f)(null!==j,"没有找到页面实例。"),ue(c,lt,t.$taroParams),s(),j.ctx=t,j.performUpdate(!0,o)})};k?w.push(u):u()}),Object(Te.a)(o,b,function(){var e=this.$taroPath;ue(e,b),k=!0,Vn.app.unmount(e,function(){k=!1,$n.delete(e),j&&(j.ctx=null,j=null),w.length&&(w.forEach(function(e){return e()}),w=[])})}),Object(Te.a)(o,g,function(){ue(this.$taroPath,dt),Fn(function(){return Hn.trigger(de(d))}),this.onReady.called=!0}),Object(Te.a)(o,m,function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};l.then(function(){Vn.page=e,i(e),ue(e.$taroPath,ft,t),Fn(function(){return Hn.trigger(fe(d))})})}),Object(Te.a)(o,y,function(){Vn.page===this&&(Vn.page=null,Vn.router=null),ue(this.$taroPath,ht),Hn.trigger(he(d))}),o);return O.forEach(function(e){C[e]=function(){return ue.apply(void 0,[this.$taroPath,e].concat(Array.prototype.slice.call(arguments)))}}),(e.onShareAppMessage||(null===(a=e.prototype)||void 0===a?void 0:a.onShareAppMessage)||e.enableShareAppMessage)&&(C.onShareAppMessage=function(e){var t=null===e||void 0===e?void 0:e.target;if(t){var n=t.id,r=Ln.getElementById(n);r&&(t.dataset=r.dataset)}return ue(this.$taroPath,"onShareAppMessage",e)}),(e.onShareTimeline||(null===(c=e.prototype)||void 0===c?void 0:c.onShareTimeline)||e.enableShareTimeline)&&(C.onShareTimeline=function(){return ue(this.$taroPath,"onShareTimeline")}),C.eh=A,Object(Ie.n)(n)||(C.data=n),null===(u=f.modifyPageObject)||void 0===u||u.call(f,C),C}function ve(e,t,n){var r=null!==t&&void 0!==t?t:"taro_component_".concat(Gn()),i=null,o={attached:function(){var t,n=this;nn.start(Le);var o=le(r,{id:(null===(t=this.getPageId)||void 0===t?void 0:t.call(this))||Gn()});Vn.app.mount(e,o,function(){i=Ln.getElementById(o),Object(Ie.f)(null!==i,"没有找到组件实例。"),n.$taroInstances=$n.get(o),ue(o,lt),i.ctx=n,i.performUpdate(!0)})},detached:function(){var e=le(r,{id:this.getPageId()});Vn.app.unmount(e,function(){$n.delete(e),i&&(i.ctx=null)})},methods:{eh:A}};return Object(Ie.n)(n)||(o.data=n),[pt,vt,bt].forEach(function(t){var n;o[t]=null!==(n=e[t])&&void 0!==n?n:Ie.b}),o}function be(e){var t=e===Xe,n=t?{attached:function(){var e,t=null===(e=this.data.i)||void 0===e?void 0:e.sid;Object(Ie.m)(t)&&mt.set(t,this)},detached:function(){var e,t=null===(e=this.data.i)||void 0===e?void 0:e.sid;Object(Ie.m)(t)&&mt.delete(t)}}:Ie.b;return Object.assign({properties:{i:{type:Object,value:Object(Te.a)({},"nn",Ke)},l:{type:String,value:""}},options:{addGlobalClass:!0,virtualHost:!t},methods:{eh:A}},n)}n.d(t,"Current",function(){return Vn}),n.d(t,"ElementNames",function(){return _e}),n.d(t,"Events",function(){return Wn}),n.d(t,"FormElement",function(){return on}),n.d(t,"MutationObserver",function(){return It}),n.d(t,"SERVICE_IDENTIFIER",function(){return wt}),n.d(t,"SVGElement",function(){return an}),n.d(t,"Style",function(){return Zt}),n.d(t,"TaroElement",function(){return en}),n.d(t,"TaroEvent",function(){return cn}),n.d(t,"TaroNode",function(){return _t}),n.d(t,"TaroRootElement",function(){return rn}),n.d(t,"TaroText",function(){return Bt}),n.d(t,"addLeadingSlash",function(){return ce}),n.d(t,"cancelAnimationFrame",function(){return Un}),n.d(t,"container",function(){return _n}),n.d(t,"createComponentConfig",function(){return ve}),n.d(t,"createDocument",function(){return re}),n.d(t,"createEvent",function(){return x}),n.d(t,"createPageConfig",function(){return pe}),n.d(t,"createRecursiveComponentConfig",function(){return be}),n.d(t,"document",function(){return Ln}),n.d(t,"eventCenter",function(){return Hn}),n.d(t,"eventHandler",function(){return A}),n.d(t,"eventSource",function(){return St}),n.d(t,"getComputedStyle",function(){return ie}),n.d(t,"getCurrentInstance",function(){return zn}),n.d(t,"getPageInstance",function(){return ae}),n.d(t,"hydrate",function(){return y}),n.d(t,"incrementId",function(){return gt}),n.d(t,"injectPageInstance",function(){return oe}),n.d(t,"navigator",function(){return Mn}),n.d(t,"nextTick",function(){return Kn}),n.d(t,"now",function(){return Bn}),n.d(t,"options",function(){return tn}),n.d(t,"processPluginHooks",function(){return te}),n.d(t,"requestAnimationFrame",function(){return Fn}),n.d(t,"safeExecute",function(){return ue}),n.d(t,"stringify",function(){return se}),n.d(t,"window",function(){return qn}),n(130);var ge=n(5),me=n(152),ye=n(29),Oe=n(35),je=n(26),ke=n(153),we=n(40),Ce=n(32),Ee=n(33),Se=n(129),Te=n(24),Pe=n(21),xe=n(22),Ae=n(19),Ie=n(8),Ne=n(15);!function(e){!function(t){t(function(e,t){return function(n,r){Object(Ie.j)(e[n])||Object.defineProperty(e,n,{configurable:!0,writable:!0,value:r}),t&&t(n,r)}}(e))}(function(e){function t(e,t){for(var n=e.length-1;n>=0;--n){var r=(0,e[n])(t);if(!f(r)&&!h(r)){if(!w(r))throw new TypeError;t=r}}return t}function n(e,t,n,r){for(var i=e.length-1;i>=0;--i){var o=(0,e[i])(t,n,r);if(!f(o)&&!h(o)){if(!v(o))throw new TypeError;r=o}}return r}function r(e,t,n){var r=z.get(e);if(f(r)){if(!n)return;r=new q,z.set(e,r)}var i=r.get(t);if(f(i)){if(!n)return;i=new q,r.set(t,i)}return i}function i(e,t,n){if(o(e,t,n))return!0;var r=A(t);return!h(r)&&i(e,r,n)}function o(e,t,n){var i=r(t,n,!1);return!f(i)&&m(i.has(e))}function a(e,t,n){if(o(e,t,n))return c(e,t,n);var r=A(t);return h(r)?void 0:a(e,r,n)}function c(e,t,n){var i=r(t,n,!1);if(!f(i))return i.get(e)}function u(e,t,n,i){r(n,i,!0).set(e,t)}function s(e,t){var n=l(e,t),r=A(e);if(null===r)return n;var i=s(r,t);if(i.length<=0)return n;if(n.length<=0)return i;for(var o=new V,a=[],c=0,u=n;c<u.length;c++){var d=u[c],f=o.has(d);f||(o.add(d),a.push(d))}for(var h=0,p=i;h<p.length;h++)d=p[h],(f=o.has(d))||(o.add(d),a.push(d));return a}function l(e,t){var n=[],i=r(e,t,!1);if(f(i))return n;for(var o=S(i.keys()),a=0;;){var c=P(o);if(!c)return n.length=a,n;var u=T(c);try{n[a]=u}catch(e){try{x(o)}finally{throw e}}a++}}function d(e){if(null===e)return 1;switch(Object(Ae.a)(e)){case"undefined":return 0;case"boolean":return 2;case"string":return 3;case"symbol":return 4;case"number":return 5;case"object":return null===e?1:6;default:return 6}}function f(e){return void 0===e}function h(e){return null===e}function p(e){return"symbol"===Object(Ae.a)(e)}function v(e){return Object(Ie.l)(e)?null!==e:Object(Ie.j)(e)}function b(e,t){switch(d(e)){case 0:case 1:case 2:case 3:case 4:case 5:return e}var n=3===t?"string":5===t?"number":"default",r=E(e,B);if(void 0!==r){var i=r.call(e,n);if(v(i))throw new TypeError;return i}return g(e,"default"===n?"number":n)}function g(e,t){if("string"===t){var n=e.toString;if(k(n)){var r=n.call(e);if(!v(r))return r}var i=e.valueOf;if(k(i)&&(r=i.call(e),!v(r)))return r}else{if(i=e.valueOf,k(i)&&(r=i.call(e),!v(r)))return r;var o=e.toString;if(k(o)&&(r=o.call(e),!v(r)))return r}throw new TypeError}function m(e){return!!e}function y(e){return""+e}function O(e){var t=b(e,3);return p(t)?t:y(t)}function j(e){return Array.isArray?Array.isArray(e):e instanceof Object?e instanceof Array:"[object Array]"===Object.prototype.toString.call(e)}function k(e){return Object(Ie.j)(e)}function w(e){return Object(Ie.j)(e)}function C(e){switch(d(e)){case 3:case 4:return!0;default:return!1}}function E(e,t){var n=e[t];if(void 0!==n&&null!==n){if(!k(n))throw new TypeError;return n}}function S(e){var t=E(e,L);if(!k(t))throw new TypeError;var n=t.call(e);if(!v(n))throw new TypeError;return n}function T(e){return e.value}function P(e){var t=e.next();return!t.done&&t}function x(e){var t=e.return;t&&t.call(e)}function A(e){var t=Object.getPrototypeOf(e);if(!Object(Ie.j)(e)||e===U)return t;if(t!==U)return t;var n=e.prototype,r=n&&Object.getPrototypeOf(n);if(null==r||r===Object.prototype)return t;var i=r.constructor;return Object(Ie.j)(i)?i===e?t:i:t}function I(e){return e.__=void 0,delete e.__,e}var N=Object.prototype.hasOwnProperty,_=Object(Ie.j)(Symbol),B=_&&!Object(Ie.n)(Symbol.toPrimitive)?Symbol.toPrimitive:"@@toPrimitive",L=_&&!Object(Ie.n)(Symbol.iterator)?Symbol.iterator:"@@iterator",R=Object(Ie.j)(Object.create),M={__proto__:[]}instanceof Array,D=!R&&!M,F={create:R?function(){return I(Object.create(null))}:M?function(){return I({__proto__:null})}:function(){return I({})},has:D?function(e,t){return N.call(e,t)}:function(e,t){return t in e},get:D?function(e,t){return N.call(e,t)?e[t]:void 0}:function(e,t){return e[t]}},U=Object.getPrototypeOf(Function),q=Map,V=Set,z=new(Object(Ie.j)(WeakMap)?WeakMap:function(){function e(){var e;do{e="@@WeakMap@@"+i()}while(F.has(a,e));return a[e]=!0,e}function t(e,t){if(!N.call(e,c)){if(!t)return;Object.defineProperty(e,c,{value:F.create()})}return e[c]}function n(e,t){for(var n=0;n<t;++n)e[n]=255*Math.random()|0;return e}function r(e){return Object(Ie.j)(Uint8Array)?Object(Ie.n)(crypto)?Object(Ie.n)(msCrypto)?n(new Uint8Array(e),e):msCrypto.getRandomValues(new Uint8Array(e)):crypto.getRandomValues(new Uint8Array(e)):n(new Array(e),e)}function i(){var e=r(o);e[6]=79&e[6]|64,e[8]=191&e[8]|128;for(var t="",n=0;n<o;++n){var i=e[n];4!==n&&6!==n&&8!==n||(t+="-"),i<16&&(t+="0"),t+=i.toString(16).toLowerCase()}return t}var o=16,a=F.create(),c=e();return function(){function n(){this._key=e()}return n.prototype.has=function(e){var n=t(e,!1);return void 0!==n&&F.has(n,this._key)},n.prototype.get=function(e){var n=t(e,!1);return void 0!==n?F.get(n,this._key):void 0},n.prototype.set=function(e,n){return t(e,!0)[this._key]=n,this},n.prototype.delete=function(e){var n=t(e,!1);return void 0!==n&&delete n[this._key]},n.prototype.clear=function(){this._key=e()},n}()}());e("decorate",function(e,r,i,o){if(f(i)){if(!j(e))throw new TypeError;if(!w(r))throw new TypeError;return t(e,r)}if(!j(e))throw new TypeError;if(!v(r))throw new TypeError;if(!v(o)&&!f(o)&&!h(o))throw new TypeError;return h(o)&&(o=void 0),i=O(i),n(e,r,i,o)}),e("metadata",function(e,t){return function(n,r){if(!v(n))throw new TypeError;if(!f(r)&&!C(r))throw new TypeError;u(e,t,n,r)}}),e("defineMetadata",function(e,t,n,r){if(!v(n))throw new TypeError;return f(r)||(r=O(r)),u(e,t,n,r)}),e("hasMetadata",function(e,t,n){if(!v(t))throw new TypeError;return f(n)||(n=O(n)),i(e,t,n)}),e("hasOwnMetadata",function(e,t,n){if(!v(t))throw new TypeError;return f(n)||(n=O(n)),o(e,t,n)}),e("getMetadata",function(e,t,n){if(!v(t))throw new TypeError;return f(n)||(n=O(n)),a(e,t,n)}),e("getOwnMetadata",function(e,t,n){if(!v(t))throw new TypeError;return f(n)||(n=O(n)),c(e,t,n)}),e("getMetadataKeys",function(e,t){if(!v(e))throw new TypeError;return f(t)||(t=O(t)),s(e,t)}),e("getOwnMetadataKeys",function(e,t){if(!v(e))throw new TypeError;return f(t)||(t=O(t)),l(e,t)}),e("deleteMetadata",function(e,t,n){if(!v(t))throw new TypeError;f(n)||(n=O(n));var i=r(t,n,!1);if(f(i))return!1;if(!i.delete(e))return!1;if(i.size>0)return!0;var o=z.get(t);return o.delete(n),o.size>0||z.delete(t),!0})})}(Reflect||(Reflect={}));var _e,Be="小程序 setData",Le="页面初始化",Re="root",Me="html",De="head",Fe="body",Ue="app",qe="container",Ve="#document",ze="id",We="uid",He="class",$e="style",Ge="focus",Ke="view",Je="static-view",Qe="pure-view",Ye="value",Ze="input",Xe="custom-wrapper",et="target",tt="currentTarget",nt="type",rt="confirm",it="timeStamp",ot="keyCode",at="touchmove",ct="catchMove",ut="catch-view",st="comment",lt="onLoad",dt="onReady",ft="onShow",ht="onHide",pt="options",vt="externalClasses",bt="behaviors",gt=function(){var e=0;return function(){return(e++).toString()}},mt=new Map,yt="1",Ot="4",jt="5",kt="6",wt={TaroElement:"0",TaroElementFactory:yt,TaroText:"2",TaroTextFactory:"3",TaroNodeImpl:Ot,TaroElementImpl:jt,Hooks:kt,onRemoveAttribute:"7",getMiniLifecycle:"8",getLifecycle:"9",getPathIndex:"10",getEventCenter:"11",isBubbleEvents:"12",getSpecialNodes:"13",eventCenter:"14",modifyMpEvent:"15",modifyTaroEvent:"16",modifyDispatchEvent:"17",batchedEventUpdates:"18",mergePageInstance:"19",createPullDownComponent:"20",getDOMNode:"21",initNativeApi:"22",modifyHydrateData:"23",modifySetAttrPayload:"24",modifyRmAttrPayload:"25",onAddEvent:"26",patchElement:"27",modifyPageObject:"28"};!function(e){e.Element="Element",e.Document="Document",e.RootElement="RootElement",e.FormElement="FormElement"}(_e||(_e={}));var Ct={container:null},Et=function(){function e(){Object(Pe.a)(this,e),this.__handlers={},this.hooks=p()}return Object(xe.a)(e,[{key:"addEventListener",value:function(e,t,n){var r,i;if(e=e.toLowerCase(),null===(i=(r=this.hooks).onAddEvent)||void 0===i||i.call(r,e,t,n,this),"regionchange"===e)return this.addEventListener("begin",t,n),void this.addEventListener("end",t,n);Boolean(n);var o=!1;if(Object(Ie.l)(n)&&(Boolean(n.capture),o=Boolean(n.once)),o){this.addEventListener(e,function n(){t.apply(this,arguments),this.removeEventListener(e,n)},Object.assign(Object.assign({},n),{once:!1}))}else{var a=t;(t=function(){a.apply(this,arguments)}).oldHandler=a;var c=this.__handlers[e];Object(Ie.h)(c)?c.push(t):this.__handlers[e]=[t]}}},{key:"removeEventListener",value:function(e,t){if(e=e.toLowerCase(),t){var n=this.__handlers[e];if(Object(Ie.h)(n)){var r=n.findIndex(function(e){if(e===t||e.oldHandler===t)return!0});n.splice(r,1)}}}},{key:"isAnyEventBinded",value:function(){var e=this.__handlers,t=Object.keys(e).find(function(t){return e[t].length});return Boolean(t)}}]),e}();Et=o([Object(Ne.d)(),c("design:paramtypes",[])],Et);var St=new(function(e){function t(){return Object(Pe.a)(this,t),n.apply(this,arguments)}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"removeNode",value:function(e){var t=e.sid,n=e.uid;this.delete(t),n!==t&&n&&this.delete(n)}},{key:"removeNodeTree",value:function(e){var t=this;this.removeNode(e),e.childNodes.forEach(function(e){return t.removeNodeTree(e)})}}]),t}(Object(Se.a)(Map))),Tt=[],Pt=function(e,t){return!!e&&e.sid===(null===t||void 0===t?void 0:t.sid)},xt=function(e,t){var n=t.characterData,r=t.characterDataOldValue,i=t.attributes,o=t.attributeOldValue,a=t.childList;switch(e.type){case"characterData":return!!n&&(r||(e.oldValue=null),!0);case"attributes":return!!i&&(o||(e.oldValue=null),!0);case"childList":return!!a}},At=!1,It=function(){function e(t){Object(Pe.a)(this,e),this.core={observe:Ie.q,disconnect:Ie.q,takeRecords:Ie.q}}return Object(xe.a)(e,[{key:"observe",value:function(){var e;(e=this.core).observe.apply(e,arguments)}},{key:"disconnect",value:function(){this.core.disconnect()}},{key:"takeRecords",value:function(){return this.core.takeRecords()}}],[{key:"record",value:function(e){j(e)}}]),e}(),Nt=gt(),_t=function(e){function t(){var e;return Object(Pe.a)(this,t),(e=n.call(this)).parentNode=null,e.childNodes=[],e._getElement=v(),e.hydrate=function(e){return function(){return y(e)}},b().bind(Object(we.a)(e)),e.uid="_n_".concat(Nt()),e.sid=e.uid,St.set(e.sid,Object(we.a)(e)),e}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"_empty",value:function(){for(;this.firstChild;){var e=this.firstChild;e.parentNode=null,this.childNodes.shift(),St.removeNodeTree(e)}}},{key:"updateChildNodes",value:function(e){var t=this;this.enqueueUpdate({path:"".concat(this._path,".").concat("cn"),value:e?function(){return[]}:function(){return t.childNodes.filter(function(e){return!l(e)}).map(y)}})}},{key:"_root",get:function(){var e;return(null===(e=this.parentNode)||void 0===e?void 0:e._root)||null}},{key:"findIndex",value:function(e){var t=this.childNodes.indexOf(e);return Object(Ie.f)(-1!==t,"The node to be replaced is not a child of this node."),t}},{key:"_path",get:function(){var e=this.parentNode;if(e){var t=e.childNodes.filter(function(e){return!l(e)}).indexOf(this),n=this.hooks.getPathIndex(t);return"".concat(e._path,".").concat("cn",".").concat(n)}return""}},{key:"nextSibling",get:function(){var e=this.parentNode;return(null===e||void 0===e?void 0:e.childNodes[e.findIndex(this)+1])||null}},{key:"previousSibling",get:function(){var e=this.parentNode;return(null===e||void 0===e?void 0:e.childNodes[e.findIndex(this)-1])||null}},{key:"parentElement",get:function(){var e=this.parentNode;return 1===(null===e||void 0===e?void 0:e.nodeType)?e:null}},{key:"firstChild",get:function(){return this.childNodes[0]||null}},{key:"lastChild",get:function(){var e=this.childNodes;return e[e.length-1]||null}},{key:"textContent",set:function(e){var t=this._getElement(_e.Document)().createTextNode(e);It.record({type:"childList",target:this,removedNodes:this.childNodes.slice(),addedNodes:""===e?[]:[t]}),this._empty(),""===e?this.updateChildNodes(!0):(this.appendChild(t),this.updateChildNodes())}},{key:"insertBefore",value:function(e,t,n){var r=this;if("document-fragment"===e.nodeName)return e.childNodes.reduceRight(function(e,t){return r.insertBefore(t,e),t},t),e;if(e.remove({cleanRef:!1}),e.parentNode=this,t){var i=this.findIndex(t);this.childNodes.splice(i,0,e)}else this.childNodes.push(e);return!t||n?this.enqueueUpdate({path:e._path,value:this.hydrate(e)}):this.updateChildNodes(),It.record({type:"childList",target:this,addedNodes:[e],removedNodes:n?[t]:[],nextSibling:n?t.nextSibling:t||null,previousSibling:e.previousSibling}),e}},{key:"appendChild",value:function(e){return this.insertBefore(e)}},{key:"replaceChild",value:function(e,t){if(t.parentNode===this)return this.insertBefore(e,t,!0),t.remove({doUpdate:!1}),t}},{key:"removeChild",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.cleanRef,r=t.doUpdate;!1!==n&&!1!==r&&It.record({type:"childList",target:this,removedNodes:[e],nextSibling:e.nextSibling,previousSibling:e.previousSibling});var i=this.findIndex(e);return this.childNodes.splice(i,1),e.parentNode=null,!1!==n&&St.removeNodeTree(e),!1!==r&&this.updateChildNodes(),e}},{key:"remove",value:function(e){var t;null===(t=this.parentNode)||void 0===t||t.removeChild(this,e)}},{key:"hasChildNodes",value:function(){return this.childNodes.length>0}},{key:"enqueueUpdate",value:function(e){var t;null===(t=this._root)||void 0===t||t.enqueueUpdate(e)}},{key:"ownerDocument",get:function(){return this._getElement(_e.Document)()}}]),t}(Et),Bt=function(e){function t(){var e;return Object(Pe.a)(this,t),e=n.apply(this,arguments),e.nodeType=3,e.nodeName="#text",e}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"textContent",get:function(){return this._value},set:function(e){It.record({target:this,type:"characterData",oldValue:this._value}),this._value=e,this.enqueueUpdate({path:"".concat(this._path,".","v"),value:e})}},{key:"nodeValue",get:function(){return this._value},set:function(e){this.textContent=e}},{key:"data",get:function(){return this._value},set:function(e){this.textContent=e}}]),t}(_t=o([Object(Ne.d)(),c("design:paramtypes",[])],_t));Bt=o([Object(Ne.d)()],Bt);var Lt="webkit",Rt=["all","appearance","blockOverflow","blockSize","bottom","clear","contain","content","continue","cursor","direction","display","filter","float","gap","height","inset","isolation","left","letterSpacing","lightingColor","markerSide","mixBlendMode","opacity","order","position","quotes","resize","right","rowGap","tabSize","tableLayout","top","userSelect","verticalAlign","visibility","voiceFamily","volume","whiteSpace","widows","width","zIndex","pointerEvents"],Mt="Color",Dt="Style",Ft="Width",Ut="Image",qt="Size",Vt=[Mt,Dt,Ft],zt=["FitLength","FitWidth",Ut],Wt=[].concat(zt,["Radius"]),Ht=[].concat(Vt,zt),$t=["EndRadius","StartRadius"],Gt=["Bottom","Left","Right","Top"],Kt=["End","Start"],Jt=["Content","Items","Self"],Qt=["BlockSize","Height","InlineSize",Ft],Yt=["After","Before"];k("borderBlock",Vt),k("borderBlockEnd",Vt),k("borderBlockStart",Vt),k("outline",[].concat(Vt,["Offset"])),k("border",[].concat(Vt,["Boundary","Break","Collapse","Radius","Spacing"])),k("borderFit",["Length",Ft]),k("borderInline",Vt),k("borderInlineEnd",Vt),k("borderInlineStart",Vt),k("borderLeft",Ht),k("borderRight",Ht),k("borderTop",Ht),k("borderBottom",Ht),k("textDecoration",[Mt,Dt,"Line"]),k("textEmphasis",[Mt,Dt,"Position"]),k("scrollMargin",Gt),k("scrollPadding",Gt),k("padding",Gt),k("margin",[].concat(Gt,["Trim"])),k("scrollMarginBlock",Kt),k("scrollMarginInline",Kt),k("scrollPaddingBlock",Kt),k("scrollPaddingInline",Kt),k("gridColumn",Kt),k("gridRow",Kt),k("insetBlock",Kt),k("insetInline",Kt),k("marginBlock",Kt),k("marginInline",Kt),k("paddingBlock",Kt),k("paddingInline",Kt),k("pause",Yt),k("cue",Yt),k("mask",["Clip","Composite",Ut,"Mode","Origin","Position","Repeat",qt,"Type"]),k("borderImage",["Outset","Repeat","Slice","Source","Transform",Ft]),k("maskBorder",["Mode","Outset","Repeat","Slice","Source",Ft]),k("font",["Family","FeatureSettings","Kerning","LanguageOverride","MaxSize","MinSize","OpticalSizing","Palette",qt,"SizeAdjust","Stretch",Dt,"Weight","VariationSettings"]),k("transform",["Box","Origin",Dt]),k("background",[Mt,Ut,"Attachment","BlendMode","Clip","Origin","Position","Repeat",qt]),k("listStyle",[Ut,"Position","Type"]),k("scrollSnap",["Align","Stop","Type"]),k("grid",["Area","AutoColumns","AutoFlow","AutoRows"]),k("gridTemplate",["Areas","Columns","Rows"]),k("overflow",["Block","Inline","Wrap","X","Y"]),k("transition",["Delay","Duration","Property","TimingFunction"]),k("color",["Adjust","InterpolationFilters","Scheme"]),k("textAlign",["All","Last"]),k("page",["BreakAfter","BreakBefore","BreakInside"]),k("animation",["Delay","Direction","Duration","FillMode","IterationCount","Name","PlayState","TimingFunction"]),k("flex",["Basis","Direction","Flow","Grow","Shrink","Wrap"]),k("offset",[].concat(Yt,Kt,["Anchor","Distance","Path","Position","Rotate"])),k("perspective",["Origin"]),k("clip",["Path","Rule"]),k("flow",["From","Into"]),k("align",["Content","Items","Self"],!0),k("alignment",["Adjust","Baseline"],!0),k("borderStart",$t,!0),k("borderEnd",$t,!0),k("borderCorner",["Fit",Ut,"ImageTransform"],!0),k("borderTopLeft",Wt,!0),k("borderTopRight",Wt,!0),k("borderBottomLeft",Wt,!0),k("borderBottomRight",Wt,!0),k("column",["s","Count","Fill","Gap","Rule","RuleColor","RuleStyle","RuleWidth","Span",Ft],!0),k("break",[].concat(Yt,["Inside"]),!0),k("wrap",[].concat(Yt,["Flow","Inside","Through"]),!0),k("justify",Jt,!0),k("place",Jt,!0),k("max",[].concat(Qt,["Lines"]),!0),k("min",Qt,!0),k("line",["Break","Clamp","Grid","Height","Padding","Snap"],!0),k("inline",["BoxAlign",qt,"Sizing"],!0),k("text",["CombineUpright","GroupAlign","Height","Indent","Justify","Orientation","Overflow","Shadow","SpaceCollapse","SpaceTrim","Spacing","Transform","UnderlinePosition","Wrap"],!0),k("shape",["ImageThreshold","Inside","Margin","Outside"],!0),k("word",["Break","Spacing","Wrap"],!0),k("object",["Fit","Position"],!0),k("box",["DecorationBreak","Shadow","Sizing","Snap"],!0),k(Lt,["LineClamp","BoxOrient","TextFillColor","TextStroke","TextStrokeColor","TextStrokeWidth"],!0);var Zt=function(){function e(t){Object(Pe.a)(this,e),this._element=t,this._usedStyleProp=new Set,this._value={}}return Object(xe.a)(e,[{key:"setCssVariables",value:function(e){var t=this;this.hasOwnProperty(e)||Object.defineProperty(this,e,{enumerable:!0,configurable:!0,get:function(){return t._value[e]||""},set:function(n){w.call(t,n,e)}})}},{key:"cssText",get:function(){var e=this,t=[];return this._usedStyleProp.forEach(function(n){var r=e[n];if(r){var i=C(n)?n:Object(Ie.t)(n);0!==i.indexOf("webkit")&&0!==i.indexOf("Webkit")||(i="-".concat(i)),t.push("".concat(i,": ").concat(r,";"))}}),t.join(" ")},set:function(e){var t=this;if(null==e&&(e=""),this._usedStyleProp.forEach(function(e){t.removeProperty(e)}),""!==e)for(var n=e.split(";"),r=0;r<n.length;r++){var i=n[r].trim();if(""!==i){var o=i.split(":"),a=Object(ke.a)(o),c=a[0],u=a.slice(1).join(":");Object(Ie.n)(u)||this.setProperty(c.trim(),u.trim())}}}},{key:"setProperty",value:function(e,t){"-"===e[0]?this.setCssVariables(e):e=Object(Ie.s)(e),Object(Ie.n)(t)||(null===t||""===t?this.removeProperty(e):this[e]=t)}},{key:"removeProperty",value:function(e){if(e=Object(Ie.s)(e),!this._usedStyleProp.has(e))return"";var t=this[e];return this[e]="",this._usedStyleProp.delete(e),t}},{key:"getPropertyValue",value:function(e){return this[e=Object(Ie.s)(e)]||""}}]),e}();!function(e){for(var t={},n=0;n<Rt.length;n++)!function(e){var r=Rt[n];t[r]={get:function(){return this._value[r]||""},set:function(e){w.call(this,e,r)}}}();Object.defineProperties(e.prototype,t)}(Zt);var Xt=function(e){function t(e,r){var i,o;return Object(Pe.a)(this,t),o=n.call(this),e.trim().split(/\s+/).forEach(Object(Oe.a)((i=Object(we.a)(o),Object(je.a)(t.prototype)),"add",i).bind(Object(we.a)(o))),o.el=r,o}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"value",get:function(){return Object(ye.a)(this).filter(function(e){return""!==e}).join(" ")}},{key:"add",value:function(e){return Object(Oe.a)(Object(je.a)(t.prototype),"add",this).call(this,e),this._update(),this}},{key:"length",get:function(){return this.size}},{key:"remove",value:function(e){Object(Oe.a)(Object(je.a)(t.prototype),"delete",this).call(this,e),this._update()}},{key:"toggle",value:function(e){Object(Oe.a)(Object(je.a)(t.prototype),"has",this).call(this,e)?Object(Oe.a)(Object(je.a)(t.prototype),"delete",this).call(this,e):Object(Oe.a)(Object(je.a)(t.prototype),"add",this).call(this,e),this._update()}},{key:"replace",value:function(e,n){Object(Oe.a)(Object(je.a)(t.prototype),"delete",this).call(this,e),Object(Oe.a)(Object(je.a)(t.prototype),"add",this).call(this,n),this._update()}},{key:"contains",value:function(e){return Object(Oe.a)(Object(je.a)(t.prototype),"has",this).call(this,e)}},{key:"toString",value:function(){return this.value}},{key:"_update",value:function(){this.el.className=this.value}}]),t}(Object(Se.a)(Set)),en=function(e){function t(){var e,r,i;return Object(Pe.a)(this,t),(e=n.call(this)).props={},e.dataset=Ie.b,g().bind(Object(we.a)(e)),e.nodeType=1,e.style=new Zt(Object(we.a)(e)),null===(i=(r=e.hooks).patchElement)||void 0===i||i.call(r,Object(we.a)(e)),e}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"_stopPropagation",value:function(e){for(var t=this;t=t.parentNode;){var n=t.__handlers[e.type];if(Object(Ie.h)(n))for(var r=n.length;r--;)n[r]._stop=!0}}},{key:"id",get:function(){return this.getAttribute(ze)},set:function(e){this.setAttribute(ze,e)}},{key:"className",get:function(){return this.getAttribute(He)||""},set:function(e){this.setAttribute(He,e)}},{key:"cssText",get:function(){return this.getAttribute($e)||""}},{key:"classList",get:function(){return new Xt(this.className,this)}},{key:"children",get:function(){return this.childNodes.filter(u)}},{key:"attributes",get:function(){var e=this.props,t=Object.keys(e),n=this.style.cssText;return t.map(function(t){return{name:t,value:e[t]}}).concat(n?{name:$e,value:n}:[])}},{key:"textContent",get:function(){for(var e="",t=this.childNodes,n=0;n<t.length;n++)e+=t[n].textContent;return e},set:function(e){Object(me.a)(Object(je.a)(t.prototype),"textContent",e,this,!0)}},{key:"hasAttribute",value:function(e){return!Object(Ie.n)(this.props[e])}},{key:"hasAttributes",value:function(){return this.attributes.length>0}},{key:"focus",get:function(){return function(){this.setAttribute(Ge,!0)}},set:function(e){this.setAttribute(Ge,e)}},{key:"blur",value:function(){this.setAttribute(Ge,!1)}},{key:"setAttribute",value:function(e,t){var n,r,i=this.nodeName===Ke&&!d(this)&&!this.isAnyEventBinded();switch(e!==$e&&It.record({target:this,type:"attributes",attributeName:e,oldValue:this.getAttribute(e)}),e){case $e:this.style.cssText=t;break;case ze:this.uid!==this.sid&&St.delete(this.uid),t=String(t),this.props[e]=this.uid=t,St.set(t,this);break;default:this.props[e]=t,e.startsWith("data-")&&(this.dataset===Ie.b&&(this.dataset=Object.create(null)),this.dataset[Object(Ie.s)(e.replace(/^data-/,""))]=t)}e=h(e);var o={path:"".concat(this._path,".").concat(Object(Ie.s)(e)),value:Object(Ie.j)(t)?function(){return t}:t};null===(r=(n=this.hooks).modifySetAttrPayload)||void 0===r||r.call(n,this,e,o),this.enqueueUpdate(o),this.nodeName===Ke&&(Object(Ie.s)(e)===ct?this.enqueueUpdate({path:"".concat(this._path,".","nn"),value:t?ut:this.isAnyEventBinded()?Ke:Je}):i&&d(this)&&this.enqueueUpdate({path:"".concat(this._path,".","nn"),value:Je}))}},{key:"removeAttribute",value:function(e){var t,n,r,i,o=this.nodeName===Ke&&d(this)&&!this.isAnyEventBinded();if(It.record({target:this,type:"attributes",attributeName:e,oldValue:this.getAttribute(e)}),e===$e)this.style.cssText="";else{if(null===(n=(t=this.hooks).onRemoveAttribute)||void 0===n?void 0:n.call(t,this,e))return;if(!this.props.hasOwnProperty(e))return;delete this.props[e]}e=h(e);var a={path:"".concat(this._path,".").concat(Object(Ie.s)(e)),value:""};null===(i=(r=this.hooks).modifyRmAttrPayload)||void 0===i||i.call(r,this,e,a),this.enqueueUpdate(a),this.nodeName===Ke&&(Object(Ie.s)(e)===ct?this.enqueueUpdate({path:"".concat(this._path,".","nn"),value:this.isAnyEventBinded()?Ke:d(this)?Je:Qe}):o&&!d(this)&&this.enqueueUpdate({path:"".concat(this._path,".","nn"),value:Qe}))}},{key:"getAttribute",value:function(e){var t=e===$e?this.style.cssText:this.props[e];return null!==t&&void 0!==t?t:""}},{key:"getElementsByTagName",value:function(e){var t=this;return S(this,function(n){return n.nodeName===e||"*"===e&&t!==n})}},{key:"getElementsByClassName",value:function(e){return S(this,function(t){var n=t.classList;return e.trim().split(/\s+/).every(function(e){return n.has(e)})})}},{key:"dispatchEvent",value:function(e){var t=e.cancelable,n=this.__handlers[e.type];if(!Object(Ie.h)(n))return!1;for(var r=n.length;r--;){var i=n[r],o=void 0;if(i._stop?i._stop=!1:(this.hooks.modifyDispatchEvent(e,this),o=i.call(this,e)),(!1===o||e._end)&&t&&(e.defaultPrevented=!0),e._end&&e._stop)break}return e._stop?this._stopPropagation(e):e._stop=!0,null!=n}},{key:"addEventListener",value:function(e,n,r){var i=this.nodeName,o=this.hooks.getSpecialNodes();!this.isAnyEventBinded()&&o.indexOf(i)>-1&&this.enqueueUpdate({path:"".concat(this._path,".","nn"),value:i}),Object(Oe.a)(Object(je.a)(t.prototype),"addEventListener",this).call(this,e,n,r)}},{key:"removeEventListener",value:function(e,n){Object(Oe.a)(Object(je.a)(t.prototype),"removeEventListener",this).call(this,e,n);var r=this.nodeName,i=this.hooks.getSpecialNodes();!this.isAnyEventBinded()&&i.indexOf(r)>-1&&this.enqueueUpdate({path:"".concat(this._path,".","nn"),value:d(this)?"static-".concat(r):"pure-".concat(r)})}}]),t}(_t);en=o([Object(Ne.d)(),c("design:paramtypes",[])],en);var tn={prerender:!0,debug:!1},nn=new(function(){function e(){Object(Pe.a)(this,e),this.recorder=new Map}return Object(xe.a)(e,[{key:"start",value:function(e){tn.debug&&this.recorder.set(e,Date.now())}},{key:"stop",value:function(e){if(tn.debug){var t=Date.now()-this.recorder.get(e);console.log("".concat(e," 时长： ").concat(t,"ms"))}}}]),e}()),rn=function(e){function t(){var e;return Object(Pe.a)(this,t),e=n.call(this),e.updatePayloads=[],e.updateCallbacks=[],e.pendingUpdate=!1,e.ctx=null,e.nodeName=Re,e}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"_path",get:function(){return Re}},{key:"_root",get:function(){return this}},{key:"enqueueUpdate",value:function(e){this.updatePayloads.push(e),!this.pendingUpdate&&this.ctx&&this.performUpdate()}},{key:"performUpdate",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],n=arguments.length>1?arguments[1]:void 0;this.pendingUpdate=!0;var r=this.ctx;setTimeout(function(){nn.start(Be);for(var i=Object.create(null),o=new Set(t?["root.cn.[0]","root.cn[0]"]:[]);e.updatePayloads.length>0;){var a=e.updatePayloads.shift(),c=a.path,u=a.value;c.endsWith("cn")&&o.add(c),i[c]=u}for(var s in i)!function(e){o.forEach(function(t){e.includes(t)&&e!==t&&delete i[e]});var t=i[e];Object(Ie.j)(t)&&(i[e]=t())}(s);if(Object(Ie.j)(n))return n(i);e.pendingUpdate=!1;var l={},d=new Map;if(t)l=i;else for(var f in i){var h=f.split("."),p=P(e,h);if(p){var v=p.customWrapper,b=p.splitedPath;d.set(v,Object.assign(Object.assign({},d.get(v)||{}),Object(Te.a)({},"i.".concat(b),i[f])))}else l[f]=i[f]}var g=d.size,m=Object.keys(l).length>0,y=g+(m?1:0),O=0,j=function(){++O===y&&(nn.stop(Be),e.flushUpdateCallback(),t&&nn.stop(Le))};g&&d.forEach(function(e,t){t.setData(e,j)}),m&&r.setData(l,j)},0)}},{key:"enqueueUpdateCallback",value:function(e,t){this.updateCallbacks.push(function(){t?e.call(t):e()})}},{key:"flushUpdateCallback",value:function(){var e=this.updateCallbacks;if(e.length){var t=e.slice(0);this.updateCallbacks.length=0;for(var n=0;n<t.length;n++)t[n]()}}}]),t}(en);rn=o([Object(Ne.d)(),c("design:paramtypes",[])],rn);var on=function(e){function t(){return Object(Pe.a)(this,t),n.apply(this,arguments)}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"value",get:function(){var e=this.props[Ye];return null==e?"":e},set:function(e){this.setAttribute(Ye,e)}},{key:"dispatchEvent",value:function(e){if(e.mpEvent){var n=e.mpEvent.detail.value;"change"===e.type?this.props.value=n:e.type===Ze&&(this.value=n)}return Object(Oe.a)(Object(je.a)(t.prototype),"dispatchEvent",this).call(this,e)}}]),t}(en),an=function(e){function t(){return Object(Pe.a)(this,t),n.apply(this,arguments)}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t)}(en),cn=function(){function e(t,n,r){Object(Pe.a)(this,e),this._stop=!1,this._end=!1,this.defaultPrevented=!1,this.timeStamp=Date.now(),this.type=t.toLowerCase(),this.mpEvent=r,this.bubbles=Boolean(n&&n.bubbles),this.cancelable=Boolean(n&&n.cancelable)}return Object(xe.a)(e,[{key:"stopPropagation",value:function(){this._stop=!0}},{key:"stopImmediatePropagation",value:function(){this._end=this._stop=!0}},{key:"preventDefault",value:function(){this.defaultPrevented=!0}},{key:"target",get:function(){var e,t,n=this.cacheTarget;if(n)return n;var r=Object.create((null===(e=this.mpEvent)||void 0===e?void 0:e.target)||null),i=m().getElementById(r.id);for(var o in r.dataset=null!==i?i.dataset:Ie.b,null===(t=this.mpEvent)||void 0===t?void 0:t.detail)r[o]=this.mpEvent.detail[o];return this.cacheTarget=r,r}},{key:"currentTarget",get:function(){var e,t,n,r,i=this.cacheCurrentTarget;if(i)return i;var o=m(),a=Object.create((null===(e=this.mpEvent)||void 0===e?void 0:e.currentTarget)||null),c=o.getElementById(a.id),u=o.getElementById((null===(n=null===(t=this.mpEvent)||void 0===t?void 0:t.target)||void 0===n?void 0:n.id)||null);if(null===c||c&&c===u)return this.cacheCurrentTarget=this.target,this.target;for(var s in a.dataset=c.dataset,null===(r=this.mpEvent)||void 0===r?void 0:r.detail)a[s]=this.mpEvent.detail[s];return this.cacheCurrentTarget=a,a}}]),e}(),un={};Ie.b;var sn=Ie.b,ln=/\s/,dn=/=/,fn=/[A-Za-z0-9]/,hn=function(){function e(t){Object(Pe.a)(this,e),this.tokens=[],this.position=I(),this.html=t}return Object(xe.a)(e,[{key:"scan",value:function(){for(var e=this.html,t=this.position,n=e.length;t.index<n;){var r=t.index;if(this.scanText(),t.index===r)if(e.startsWith("!--",r+1))this.scanComment();else{var i=this.scanTag();M(i)&&this.scanSkipTag(i)}}return this.tokens}},{key:"scanText",value:function(){var e=this.html,t=this.position,n=D(e,t.index);if(n!==t.index){-1===n&&(n=e.length);var r=B(t),i=e.slice(t.index,n);_(t,e,n);var o=B(t);this.tokens.push({type:"text",content:i,position:{start:r,end:o}})}}},{key:"scanComment",value:function(){var e=this.html,t=this.position,n=B(t);N(t,e,4);var r=e.indexOf("--\x3e",t.index),i=r+3;-1===r&&(r=i=e.length);var o=e.slice(t.index,r);_(t,e,i),this.tokens.push({type:"comment",content:o,position:{start:n,end:B(t)}})}},{key:"scanTag",value:function(){this.scanTagStart();var e=this.scanTagName();return this.scanAttrs(),this.scanTagEnd(),e}},{key:"scanTagStart",value:function(){var e=this.html,t=this.position,n="/"===e.charAt(t.index+1),r=B(t);N(t,e,n?2:1),this.tokens.push({type:"tag-start",close:n,position:{start:r}})}},{key:"scanTagEnd",value:function(){var e=this.html,t=this.position,n="/"===e.charAt(t.index);N(t,e,n?2:1);var r=B(t);this.tokens.push({type:"tag-end",close:n,position:{end:r}})}},{key:"scanTagName",value:function(){for(var e=this.html,t=this.position,n=e.length,r=t.index;r<n;){var i=e.charAt(r);if(!(L(i)||"/"===i||">"===i))break;r++}for(var o=r+1;o<n;){var a=e.charAt(o);if(!!(L(a)||"/"===a||">"===a))break;o++}_(t,e,o);var c=e.slice(r,o);return this.tokens.push({type:"tag",content:c}),c}},{key:"scanAttrs",value:function(){for(var e=this.html,t=this.position,n=this.tokens,r=t.index,i=null,o=r,a=[],c=e.length;r<c;){var u=e.charAt(r);if(i)u===i&&(i=null),r++;else{if("/"===u||">"===u){r!==o&&a.push(e.slice(o,r));break}F(r,o,e)?(r!==o&&a.push(e.slice(o,r)),o=r+1,r++):"'"===u||'"'===u?(i=u,r++):r++}}_(t,e,r);for(var s=a.length,l="attribute",d=0;d<s;d++){var f=a[d];if(f.includes("=")){var h=a[d+1];if(h&&h.startsWith("=")){if(h.length>1){var p=f+h;n.push({type:l,content:p}),d+=1;continue}var v=a[d+2];if(d+=1,v){var b=f+"="+v;n.push({type:l,content:b}),d+=1;continue}}}if(f.endsWith("=")){var g=a[d+1];if(g&&!g.includes("=")){var m=f+g;n.push({type:l,content:m}),d+=1;continue}var y=f.slice(0,-1);n.push({type:l,content:y})}else n.push({type:l,content:f})}}},{key:"scanSkipTag",value:function(e){for(var t=this.html,n=this.position,r=e.toLowerCase(),i=t.length;n.index<i;){var o=t.indexOf("</",n.index);if(-1===o){this.scanText();break}if(_(n,t,o),r===this.scanTag().toLowerCase())break}}}]),e}(),pn={img:"image",iframe:"web-view"},vn=U(Object.keys(Ie.g).map(function(e){return e.toLowerCase()}).join(","),!0),bn=U("a,i,abbr,iframe,select,acronym,slot,small,span,bdi,kbd,strong,big,map,sub,sup,br,mark,mark,meter,template,canvas,textarea,cite,object,time,code,output,u,data,picture,tt,datalist,var,dfn,del,q,em,s,embed,samp,b",!0),gn=U("address,fieldset,li,article,figcaption,main,aside,figure,nav,blockquote,footer,ol,details,form,p,dialog,h1,h2,h3,h4,h5,h6,pre,dd,header,section,div,hgroup,table,dl,hr,ul,dt",!0),mn=function(){function e(){Object(Pe.a)(this,e),this.styles=[]}return Object(xe.a)(e,[{key:"extractStyle",value:function(e){var t=this,n=/<style\s?[^>]*>((.|\n|\s)+?)<\/style>/g,r=e;return(r=r.replace(n,function(e,n){var r=n.trim();return t.stringToSelector(r),""})).trim()}},{key:"stringToSelector",value:function(e){for(var t=this,n=e.indexOf("{");n>-1;)!function(){var r=e.indexOf("}"),i=e.slice(0,n).trim(),o=e.slice(n+1,r);o=o.replace(/:(.*);/g,function(e,t){var n=t.trim().replace(/ +/g,"+++");return":".concat(n,";")}),o=o.replace(/ /g,""),o=o.replace(/\+\+\+/g," "),/;$/.test(o)||(o+=";"),i.split(",").forEach(function(e){var n=t.parseSelector(e);t.styles.push({content:o,selectorList:n})}),e=e.slice(r+1),n=e.indexOf("{")}()}},{key:"parseSelector",value:function(e){return e.trim().replace(/ *([>~+]) */g," $1").replace(/ +/g," ").replace(/\[\s*([^[\]=\s]+)\s*=\s*([^[\]=\s]+)\s*\]/g,"[$1=$2]").split(" ").map(function(e){var t=e.charAt(0),n={isChild:">"===t,isGeneralSibling:"~"===t,isAdjacentSibling:"+"===t,tag:null,id:null,class:[],attrs:[]};return e=e.replace(/^[>~+]/,""),e=e.replace(/\[(.+?)\]/g,function(e,t){var r=t.split("="),i=Object(ge.a)(r,2),o=i[0],a=i[1],c=-1===t.indexOf("="),u={all:c,key:o,value:c?null:a};return n.attrs.push(u),""}),""!==(e=e.replace(/([.#][A-Za-z0-9-_]+)/g,function(e,t){return"#"===t[0]?n.id=t.substr(1):"."===t[0]&&n.class.push(t.substr(1)),""}))&&(n.tag=e),n})}},{key:"matchStyle",value:function(e,t,n){var r=this;return z(this.styles).reduce(function(i,o,a){var c=o.content,u=o.selectorList,s=n[a],l=u[s],d=u[s+1];((null===d||void 0===d?void 0:d.isGeneralSibling)||(null===d||void 0===d?void 0:d.isAdjacentSibling))&&(l=d,s+=1,n[a]+=1);var f=r.matchCurrent(e,t,l);if(f&&l.isGeneralSibling)for(var h=V(t);h;){if(h.h5tagName&&r.matchCurrent(h.h5tagName,h,u[s-1])){f=!0;break}h=V(h),f=!1}if(f&&l.isAdjacentSibling){var p=V(t);p&&p.h5tagName?r.matchCurrent(p.h5tagName,p,u[s-1])||(f=!1):f=!1}if(f){if(s===u.length-1)return i+c;s<u.length-1&&(n[a]+=1)}else l.isChild&&s>0&&(n[a]-=1,r.matchCurrent(e,t,u[n[a]])&&(n[a]+=1));return i},"")}},{key:"matchCurrent",value:function(e,t,n){if(n.tag&&n.tag!==e)return!1;if(n.id&&n.id!==t.id)return!1;if(n.class.length)for(var r=t.className.split(" "),i=0;i<n.class.length;i++){var o=n.class[i];if(-1===r.indexOf(o))return!1}if(n.attrs.length)for(var a=0;a<n.attrs.length;a++){var c=n.attrs[a],u=c.all,s=c.key,l=c.value;if(u&&!t.hasAttribute(s))return!1;if(t.getAttribute(s)!==q(l||""))return!1}return!0}}]),e}(),yn={li:["ul","ol","menu"],dt:["dl"],dd:["dl"],tbody:["table"],thead:["table"],tfoot:["table"],tr:["table"],td:["table"]};tn.html={skipElements:new Set(["style","script"]),voidElements:new Set(["!doctype","area","base","br","col","command","embed","hr","img","input","keygen","link","meta","param","source","track","wbr"]),closingElements:new Set(["html","head","body","p","dt","dd","li","option","thead","th","tbody","tr","td","tfoot","colgroup"]),renderHTMLTag:!1};var On=function(){function e(t){Object(Pe.a)(this,e),this.getDoc=function(){return t(_e.Document)()}}return Object(xe.a)(e,[{key:"bind",value:function(e){ee(e,this.getDoc)}}]),e}();On=o([Object(Ne.d)(),a(0,Object(Ne.c)(wt.TaroElementFactory)),c("design:paramtypes",[Function])],On);var jn=function(){function e(){Object(Pe.a)(this,e)}return Object(xe.a)(e,[{key:"bind",value:function(e){}}]),e}();jn=o([Object(Ne.d)()],jn);var kn=function(e){function t(e){var r;return Object(Pe.a)(this,t),r=n.call(this),r._getText=e,r.nodeType=9,r.nodeName=Ve,r}Object(Ce.a)(t,e);var n=Object(Ee.a)(t);return Object(xe.a)(t,[{key:"createElement",value:function(e){var t=this._getElement;return e===Re?t(_e.RootElement)():Ie.d.has(e)?t(_e.FormElement)(e):t(_e.Element)(e)}},{key:"createElementNS",value:function(e,t){return this.createElement(t)}},{key:"createTextNode",value:function(e){return this._getText(e)}},{key:"getElementById",value:function(e){var t=St.get(e);return Object(Ie.n)(t)?null:t}},{key:"querySelector",value:function(e){return/^#/.test(e)?this.getElementById(e.slice(1)):null}},{key:"querySelectorAll",value:function(){return[]}},{key:"createComment",value:function(){var e=this._getText("");return e.nodeName=st,e}}]),t}(en);kn=o([Object(Ne.d)(),a(0,Object(Ne.c)("3")),c("design:paramtypes",[Function])],kn);var wn=new Set(["touchstart","touchmove","touchcancel","touchend","touchforcechange","tap","longpress","longtap","transitionend","animationstart","animationiteration","animationend"]),Cn={app:["onLaunch","onShow","onHide"],page:["onLoad","onUnload","onReady","onShow","onHide",["onPullDownRefresh","onReachBottom","onPageScroll","onResize","onTabItemTap","onTitleClick","onOptionMenuClick","onPopMenuClick","onPullIntercept","onAddToFavorites"]]},En=function(e){return e},Sn=function(e,t){return e[t]},Tn=function(e){return"[".concat(e,"]")},Pn=function(e){return new e},xn=function(e){return wn.has(e)},An=function(){return["view","text","image"]},In=new Ne.b(function(e){function t(t,n){return e(t).toFunction(n)}t("8",En),t("9",Sn),t("10",Tn),t("11",Pn),t("12",xn),t("13",An)}),Nn=function(){function e(){Object(Pe.a)(this,e)}return Object(xe.a)(e,[{key:"getMiniLifecycleImpl",value:function(){return this.getMiniLifecycle(Cn)}},{key:"modifyMpEvent",value:function(e){var t;null===(t=this.modifyMpEventImpls)||void 0===t||t.forEach(function(t){try{t(e)}catch(e){console.warn("[Taro modifyMpEvent hook Error]: ",e)}})}},{key:"modifyTaroEvent",value:function(e,t){var n;null===(n=this.modifyTaroEventImpls)||void 0===n||n.forEach(function(n){return n(e,t)})}},{key:"modifyDispatchEvent",value:function(e,t){var n;null===(n=this.modifyDispatchEventImpls)||void 0===n||n.forEach(function(n){return n(e,t)})}},{key:"initNativeApi",value:function(e){var t;null===(t=this.initNativeApiImpls)||void 0===t||t.forEach(function(t){return t(e)})}},{key:"patchElement",value:function(e){var t;null===(t=this.patchElementImpls)||void 0===t||t.forEach(function(t){return t(e)})}}]),e}();o([Object(Ne.c)("8"),c("design:type",Function)],Nn.prototype,"getMiniLifecycle",void 0),o([Object(Ne.c)("9"),c("design:type",Function)],Nn.prototype,"getLifecycle",void 0),o([Object(Ne.c)("10"),c("design:type",Function)],Nn.prototype,"getPathIndex",void 0),o([Object(Ne.c)("11"),c("design:type",Function)],Nn.prototype,"getEventCenter",void 0),o([Object(Ne.c)("12"),c("design:type",Function)],Nn.prototype,"isBubbleEvents",void 0),o([Object(Ne.c)("13"),c("design:type",Function)],Nn.prototype,"getSpecialNodes",void 0),o([Object(Ne.c)("7"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"onRemoveAttribute",void 0),o([Object(Ne.c)("18"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"batchedEventUpdates",void 0),o([Object(Ne.c)("19"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"mergePageInstance",void 0),o([Object(Ne.c)("28"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"modifyPageObject",void 0),o([Object(Ne.c)("20"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"createPullDownComponent",void 0),o([Object(Ne.c)("21"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"getDOMNode",void 0),o([Object(Ne.c)("23"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"modifyHydrateData",void 0),o([Object(Ne.c)("24"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"modifySetAttrPayload",void 0),o([Object(Ne.c)("25"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"modifyRmAttrPayload",void 0),o([Object(Ne.c)("26"),Object(Ne.f)(),c("design:type",Function)],Nn.prototype,"onAddEvent",void 0),o([Object(Ne.e)("15"),Object(Ne.f)(),c("design:type",Array)],Nn.prototype,"modifyMpEventImpls",void 0),o([Object(Ne.e)("16"),Object(Ne.f)(),c("design:type",Array)],Nn.prototype,"modifyTaroEventImpls",void 0),o([Object(Ne.e)("17"),Object(Ne.f)(),c("design:type",Array)],Nn.prototype,"modifyDispatchEventImpls",void 0),o([Object(Ne.e)("22"),Object(Ne.f)(),c("design:type",Array)],Nn.prototype,"initNativeApiImpls",void 0),o([Object(Ne.e)("27"),Object(Ne.f)(),c("design:type",Array)],Nn.prototype,"patchElementImpls",void 0),Nn=o([Object(Ne.d)()],Nn);var _n=new Ne.a;ne("2",Bt),ne("0",en,{name:_e.Element}),ne("0",rn,{name:_e.RootElement}),ne("0",on,{name:_e.FormElement}),ne("0",kn,{name:_e.Document,single:!0}),ne(Ot,On,{single:!0}),ne(jt,jn,{single:!0}),_n.bind(yt).toFactory(function(e){return function(t){return function(n){var r=e.container.getNamed("0",t);return n&&(r.nodeName=n),r.tagName=r.nodeName.toUpperCase(),r}}}),_n.bind("3").toFactory(function(e){return function(t){var n=e.container.get("2");return n._value=t,n}}),ne(kt,Nn,{single:!0}),_n.load(In),te(_n),Ct.container=_n;var Bn,Ln=re(),Rn="(Macintosh; Intel Mac OS X 10_14_5) AppleWebKit/534.36 (KHTML, like Gecko) NodeJS/v4.1.0 Chrome/76.0.3809.132 Safari/534.36",Mn={appCodeName:"Mozilla",appName:"Netscape",appVersion:"5.0 "+Rn,cookieEnabled:!0,mimeTypes:[],onLine:!0,platform:"MacIntel",plugins:[],product:"Taro",productSub:"20030107",userAgent:"Mozilla/5.0 "+Rn,vendor:"Joyent",vendorSub:""};!function(){var e;"undefined"!=typeof performance&&null!==performance&&performance.now?Bn=function(){return performance.now()}:Date.now?(Bn=function(){return Date.now()-e},e=Date.now()):(Bn=function(){return(new Date).getTime()-e},e=(new Date).getTime())}();var Dn=0,Fn=void 0!==e&&null!==e?e:function(e){var t=Bn(),n=Math.max(Dn+16,t);return setTimeout(function(){e(Dn=n)},n-t)},Un=void 0!==r&&null!==r?r:function(e){clearTimeout(e)},qn={navigator:Mn,document:Ln};[].concat(Object(ye.a)(Object.getOwnPropertyNames(i||sn)),Object(ye.a)(Object.getOwnPropertySymbols(i||sn))).forEach(function(e){"atob"!==e&&(Object.prototype.hasOwnProperty.call(qn,e)||(qn[e]=i[e]))}),qn.requestAnimationFrame=Fn,qn.cancelAnimationFrame=Un,qn.getComputedStyle=ie,qn.addEventListener=Ie.q,qn.removeEventListener=Ie.q,"Date"in qn||(qn.Date=Date),qn.setTimeout=function(){return setTimeout.apply(void 0,arguments)},qn.clearTimeout=function(){return clearTimeout.apply(void 0,arguments)},Ln.defaultView=qn;var Vn={app:null,router:null,page:null},zn=function(){return Vn},Wn=function(){function e(t){var n;Object(Pe.a)(this,e),this.callbacks=null!==(n=null===t||void 0===t?void 0:t.callbacks)&&void 0!==n?n:{}}return Object(xe.a)(e,[{key:"on",value:function(t,n,r){var i,o,a,c;if(!n)return this;t=t.split(e.eventSplitter),this.callbacks||(this.callbacks={});for(var u=this.callbacks;i=t.shift();)(o=(c=u[i])?c.tail:{}).next=a={},o.context=r,o.callback=n,u[i]={tail:a,next:c?c.next:o};return this}},{key:"once",value:function(e,t,n){var r=this;return this.on(e,function i(){for(var o=arguments.length,a=new Array(o),c=0;c<o;c++)a[c]=arguments[c];t.apply(r,a),r.off(e,i,n)},n),this}},{key:"off",value:function(t,n,r){var i,o,a,c,u,s;if(!(o=this.callbacks))return this;if(!(t||n||r))return delete this.callbacks,this;for(t=t?t.split(e.eventSplitter):Object.keys(o);i=t.shift();)if(a=o[i],delete o[i],a&&(n||r))for(c=a.tail;(a=a.next)!==c;)u=a.callback,s=a.context,(n&&u!==n||r&&s!==r)&&this.on(i,u,s);return this}},{key:"trigger",value:function(t){var n,r,i,o;if(!(i=this.callbacks))return this;t=t.split(e.eventSplitter);for(var a=[].slice.call(arguments,1);n=t.shift();)if(r=i[n])for(o=r.tail;(r=r.next)!==o;)r.callback.apply(r.context||this,a);return this}}]),e}();Wn.eventSplitter=/\s+/;var Hn=p().getEventCenter(Wn);_n.bind("14").toConstantValue(Hn);var $n=new Map,Gn=gt(),Kn=function(e,t){var n=Vn.router,r=function(){setTimeout(function(){t?e.call(t):e()},1)};if(null!==n){var i=null,o=n.$taroPath;(null===(i=Ln.getElementById(o))||void 0===i?void 0:i.pendingUpdate)?i.enqueueUpdateCallback(e,t):r()}else r()}}.call(this,n(10).requestAnimationFrame,n(10).cancelAnimationFrame,n(77))},130:function(e,t,n){var r=n(8),i=new Set(["authPrivateMessage","disableAlertBeforeUnload","enableAlertBeforeUnload","getBackgroundFetchData","getGroupEnterInfo","getShareInfo","getWeRunData","join1v1Chat","openVideoEditor","saveFileToDisk","scanItem","setEnable1v1Chat","setWindowSize","sendBizRedPacket","startFacialRecognitionVerify","openCustomerServiceChat","getLocalIPAddress","getUserProfile","editImage"]),o="true",a="false",c="",u="0",s={Progress:{"border-radius":u,"font-size":"16",duration:"30",bindActiveEnd:c},RichText:{space:c,"user-select":a},Text:{"user-select":a},Map:{polygons:"[]",subkey:c,rotate:u,skew:u,"max-scale":"20","min-scale":"3","enable-3D":a,"show-compass":a,"show-scale":a,"enable-overlooking":a,"enable-zoom":o,"enable-scroll":o,"enable-rotate":a,"enable-satellite":a,"enable-traffic":a,setting:"[]",bindLabelTap:c,bindRegionChange:c,bindPoiTap:c},Button:{lang:"en","session-from":c,"send-message-title":c,"send-message-path":c,"send-message-img":c,"app-parameter":c,"show-message-card":a,"business-id":c,bindGetUserInfo:c,bindContact:c,bindGetPhoneNumber:c,bindChooseAvatar:c,bindError:c,bindOpenSetting:c,bindLaunchApp:c},Form:{"report-submit-timeout":u},Input:{"always-embed":a,"adjust-position":o,"hold-keyboard":a,"safe-password-cert-path":"","safe-password-length":"","safe-password-time-stamp":"","safe-password-nonce":"","safe-password-salt":"","safe-password-custom-hash":"","auto-fill":c,bindKeyboardHeightChange:c},Picker:{"header-text":c},PickerView:{"immediate-change":a,bindPickStart:c,bindPickEnd:c},Slider:{color:"'#e9e9e9'","selected-color":"'#1aad19'"},Textarea:{"show-confirm-bar":o,"adjust-position":o,"hold-keyboard":a,"disable-default-padding":a,"confirm-type":"'return'","confirm-hold":a,bindKeyboardHeightChange:c},ScrollView:{"enable-flex":a,"scroll-anchoring":a,"refresher-enabled":a,"refresher-threshold":"45","refresher-default-style":"'black'","refresher-background":"'#FFF'","refresher-triggered":a,enhanced:a,bounces:o,"show-scrollbar":o,"paging-enabled":a,"fast-deceleration":a,bindDragStart:c,bindDragging:c,bindDragEnd:c,bindRefresherPulling:c,bindRefresherRefresh:c,bindRefresherRestore:c,bindRefresherAbort:c},Swiper:{"snap-to-edge":a,"easing-function":"'default'"},SwiperItem:{"skip-hidden-item-layout":a},Navigator:{target:"'self'","app-id":c,path:c,"extra-data":c,version:"'version'"},Camera:{mode:"'normal'",resolution:"'medium'","frame-size":"'medium'",bindInitDone:c,bindScanCode:c},Image:{webp:a,"show-menu-by-longpress":a},LivePlayer:{mode:"'live'","sound-mode":"'speaker'","auto-pause-if-navigate":o,"auto-pause-if-open-native":o,"picture-in-picture-mode":"[]",bindstatechange:c,bindfullscreenchange:c,bindnetstatus:c,bindAudioVolumeNotify:c,bindEnterPictureInPicture:c,bindLeavePictureInPicture:c},Video:{title:c,"play-btn-position":"'bottom'","enable-play-gesture":a,"auto-pause-if-navigate":o,"auto-pause-if-open-native":o,"vslide-gesture":a,"vslide-gesture-in-fullscreen":o,"ad-unit-id":c,"poster-for-crawler":c,"show-casting-button":a,"picture-in-picture-mode":"[]","enable-auto-rotation":a,"show-screen-lock-button":a,"show-snapshot-button":a,"show-background-playback-button":a,"background-poster":c,bindProgress:c,bindLoadedMetadata:c,bindControlsToggle:c,bindEnterPictureInPicture:c,bindLeavePictureInPicture:c,bindSeekComplete:c,bindAdLoad:c,bindAdError:c,bindAdClose:c,bindAdPlay:c},Canvas:{type:c},Ad:{"ad-type":"'banner'","ad-theme":"'white'"},CoverView:{"marker-id":c,slot:c},Editor:{"read-only":a,placeholder:c,"show-img-size":a,"show-img-toolbar":a,"show-img-resize":a,focus:a,bindReady:c,bindFocus:c,bindBlur:c,bindInput:c,bindStatusChange:c,name:c},MatchMedia:{"min-width":c,"max-width":c,width:c,"min-height":c,"max-height":c,height:c,orientation:c},FunctionalPageNavigator:{version:"'release'",name:c,args:c,bindSuccess:c,bindFail:c,bindCancel:c},LivePusher:{url:c,mode:"'RTC'",autopush:a,muted:a,"enable-camera":o,"auto-focus":o,orientation:"'vertical'",beauty:u,whiteness:u,aspect:"'9:16'","min-bitrate":"200","max-bitrate":"1000","audio-quality":"'high'","waiting-image":c,"waiting-image-hash":c,zoom:a,"device-position":"'front'","background-mute":a,mirror:a,"remote-mirror":a,"local-mirror":a,"audio-reverb-type":u,"enable-mic":o,"enable-agc":a,"enable-ans":a,"audio-volume-type":"'voicecall'","video-width":"360","video-height":"640","beauty-style":"'smooth'",filter:"'standard'",animation:c,bindStateChange:c,bindNetStatus:c,bindBgmStart:c,bindBgmProgress:c,bindBgmComplete:c,bindAudioVolumeNotify:c},OfficialAccount:{bindLoad:c,bindError:c},OpenData:{type:c,"open-gid":c,lang:"'en'","default-text":c,"default-avatar":c,bindError:c},NavigationBar:{title:c,loading:a,"front-color":c,"background-color":c,"color-animation-duration":u,"color-animation-timing-func":"'linear'"},PageMeta:{"background-text-style":c,"background-color":c,"background-color-top":c,"background-color-bottom":c,"scroll-top":"''","scroll-duration":"300","page-style":"''","root-font-size":"''",bindResize:c,bindScroll:c,bindScrollDone:c},VoipRoom:{openid:c,mode:"'camera'","device-position":"'front'",bindError:c},AdCustom:{"unit-id":c,"ad-intervals":c,bindLoad:c,bindError:c},PageContainer:{show:a,duration:"300","z-index":"100",overlay:o,position:"'bottom'",round:a,"close-on-slideDown":a,"overlay-style":c,"custom-style":c,bindBeforeEnter:c,bindEnter:c,bindAfterEnter:c,bindBeforeLeave:c,bindLeave:c,bindAfterLeave:c,bindClickOverlay:c},ShareElement:{mapkey:c,transform:a,duration:"300","easing-function":"'ease-out'"},KeyboardAccessory:{}},l={initNativeApi:function(e){Object(r.r)(e,wx,{needPromiseApis:i,modifyApis:function(e){e.delete("lanDebug")}}),e.cloud=wx.cloud,e.getTabBar=function(e){var t;if("function"==typeof(null===e||void 0===e?void 0:e.getTabBar))return null===(t=e.getTabBar())||void 0===t?void 0:t.$taroInstances}}};Object(r.p)(l),Object(r.o)(s)},154:function(e,t,n){function r(e,t){var n,r=t.prototype;return!(null===(n=t.displayName)||void 0===n?void 0:n.includes("Connect"))&&(Object(b.j)(t.render)||!!(null===r||void 0===r?void 0:r.isReactComponent)||r instanceof e.Component)}function i(e){return Object(b.h)(e)?e:e?[e]:[]}function o(e){var t;B.getLifecycle=function(e,t){return t=t.replace(/^on(Show|Hide)$/,"componentDid$1"),e[t]},null===(t=B.modifyMpEventImpls)||void 0===t||t.push(function(e){e.type=e.type.replace(/-/g,"")}),B.batchedEventUpdates=function(t){e.unstable_batchedUpdates(t)},B.mergePageInstance=function(e,t){e&&t&&("constructor"in e||Object.keys(e).forEach(function(n){var r=e[n],o=i(t[n]);t[n]=o.concat(r)}))}}function a(e,t){var n=function(t){function n(){var t;return Object(l.a)(this,n),t=r.apply(this,arguments),t.root=e.createRef(),t.ctx=t.props.getCtx(),t}Object(f.a)(n,t);var r=Object(h.a)(n);return Object(d.a)(n,[{key:"componentDidMount",value:function(){this.ctx.component=this;var e=this.root.current;e.ctx=this.ctx,e.performUpdate(!0)}},{key:"render",value:function(){return u("root",{ref:this.root},this.props.renderComponent(this.ctx))}}]),n}(e.Component),i=function(t){function i(){var e;return Object(l.a)(this,i),e=o.apply(this,arguments),e.state={components:[]},e}Object(f.a)(i,t);var o=Object(h.a)(i);return Object(d.a)(i,[{key:"componentDidMount",value:function(){v.Current.app=this}},{key:"mount",value:function(t,i,o){var a=function(e){return e&&Object(v.injectPageInstance)(e,i)},c=r(e,t)?{ref:a}:{forwardedRef:a,reactReduxForwardedRef:a};g.PageContext===b.b&&(g.PageContext=e.createContext(""));var s={compId:i,element:u(n,{key:i,getCtx:o,renderComponent:function(e){return u(g.PageContext.Provider,{value:i},u(t,Object.assign(Object.assign(Object.assign({},(e.data||(e.data={})).props),c),{$scope:e})))}})};this.setState({components:[].concat(Object(p.a)(this.state.components),[s])})}},{key:"unmount",value:function(e){var t=this.state.components,n=t.findIndex(function(t){return t.compId===e}),r=[].concat(Object(p.a)(t.slice(0,n)),Object(p.a)(t.slice(n+1)));this.setState({components:r})}},{key:"render",value:function(){return this.state.components.map(function(e){return e.element})}}]),i}(e.Component);o(t);var a=v.document.getElementById("app");t.render(u(i,{}),a)}function c(e,t,n,r){function i(e){var t=getCurrentPages(),n=t[t.length-1];if(v.Current.page!==n){v.Current.page=n;var r=n.route||n.__route__,i={params:n.options||{},path:Object(v.addLeadingSlash)(r),$taroPath:e,onReady:"",onHide:"",onShow:""};v.Current.router=i,n.options||Object.defineProperty(n,"options",{enumerable:!0,configurable:!0,get:function(){return this._optionsValue},set:function(e){i.params=e,this._optionsValue=e}})}}var c,l;g.R=t,u=t.createElement,o(s=n);var d={options:r,properties:{props:{type:null,value:null,observer:function(e,t){t&&this.component.forceUpdate()}}},created:function(){v.Current.app||a(t,s)},attached:function(){var t=this,n=this.compId=L();i(n),this.config=r,v.Current.app.mount(e,n,function(){return t})},ready:function(){Object(v.safeExecute)(this.compId,"onReady")},detached:function(){v.Current.app.unmount(this.compId)},pageLifetimes:{show:function(e){Object(v.safeExecute)(this.compId,"onShow",e)},hide:function(){Object(v.safeExecute)(this.compId,"onHide")}},methods:{eh:v.eventHandler}};return(e.onShareAppMessage||(null===(c=e.prototype)||void 0===c?void 0:c.onShareAppMessage)||e.enableShareAppMessage)&&(d.methods.onShareAppMessage=function(e){var t=null===e||void 0===e?void 0:e.target;if(t){var n=t.id,r=v.document.getElementById(n);r&&(t.dataset=r.dataset)}return Object(v.safeExecute)(this.compId,"onShareAppMessage",e)}),(e.onShareTimeline||(null===(l=e.prototype)||void 0===l?void 0:l.onShareTimeline)||e.enableShareTimeline)&&(d.methods.onShareTimeline=function(){return Object(v.safeExecute)(this.compId,"onShareTimeline")}),d}n.d(t,"a",function(){return c}),n(24),n(5);var u,s,l=n(21),d=n(22),f=n(32),h=n(33),p=n(29),v=n(10),b=n(8),g={PageContext:b.b,R:b.b},m=function(e){return function(t){var n=g.R,r=g.PageContext,i=n.useContext(r)||"taro-app",o=n.useRef(t);o.current!==t&&(o.current=t),n.useLayoutEffect(function(){var t=Object(v.getPageInstance)(i),n=!1;null==t&&(n=!0,t=Object.create(null)),t=t;var r=function(){return o.current.apply(o,arguments)};return Object(b.j)(t[e])?t[e]=[t[e],r]:t[e]=[].concat(Object(p.a)(t[e]||[]),[r]),n&&Object(v.injectPageInstance)(t,i),function(){var t=Object(v.getPageInstance)(i),n=t[e];n===r?t[e]=void 0:Object(b.h)(n)&&(t[e]=n.filter(function(e){return e!==r}))}},[])}},y=m("componentDidShow"),O=m("componentDidHide"),j=m("onPullDownRefresh"),k=m("onReachBottom"),w=m("onPageScroll"),C=m("onResize"),E=m("onShareAppMessage"),S=m("onTabItemTap"),T=m("onTitleClick"),P=m("onOptionMenuClick"),x=m("onPullIntercept"),A=m("onShareTimeline"),I=m("onAddToFavorites"),N=m("onReady"),_=Object.freeze({__proto__:null,useDidShow:y,useDidHide:O,usePullDownRefresh:j,useReachBottom:k,usePageScroll:w,useResize:C,useShareAppMessage:E,useTabItemTap:S,useTitleClick:T,useOptionMenuClick:P,usePullIntercept:x,useShareTimeline:A,useAddToFavorites:I,useReady:N,useRouter:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=g.R;return e?v.Current.router:t.useMemo(function(){return v.Current.router},[])},useScope:function(){}}),B=(Object(v.incrementId)(),v.container.get(v.SERVICE_IDENTIFIER.Hooks)),L=Object(v.incrementId)(),R=v.container.get(v.SERVICE_IDENTIFIER.Hooks);R.initNativeApiImpls||(R.initNativeApiImpls=[]),R.initNativeApiImpls.push(function(e){for(var t in _)e[t]=_[t]})},155:function(e,t,n){function r(e){return"o"===e[0]&&"n"===e[1]}function i(e,t,n){var r;for(r in t)r in n||c(e,r,null,t[r]);var i=e instanceof h.FormElement;for(r in n)(t[r]!==n[r]||i&&"value"===r)&&c(e,r,n[r],t[r])}function o(e,t,n,r){var i=t.endsWith("Capture"),o=t.toLowerCase().slice(2);i&&(o=o.slice(0,-7));var a=Object(p.c)(Object(p.s)(e.tagName.toLowerCase()));"click"===o&&a in p.g&&(o="tap"),Object(p.j)(n)?(r||e.addEventListener(o,n,i),"regionchange"===o?(e.__handlers.begin[0]=n,e.__handlers.end[0]=n):e.__handlers[o][0]=n):e.removeEventListener(o,r)}function a(e,t,n){"-"===t[0]&&e.setProperty(t,n.toString()),e[t]=Object(p.k)(n)&&!1===v.test(t)?n+"px":null==n?"":n}function c(e,t,n,i){var c,u,s,l;if("key"===(t="className"===t?"class":t)||"children"===t||"ref"===t);else if("style"===t){var d=e.style;if(Object(p.m)(n))d.cssText=n;else{if(Object(p.m)(i)&&(d.cssText="",i=null),Object(p.l)(i))for(var f in i)n&&f in n||a(d,f,"");if(Object(p.l)(n))for(var h in n)i&&n[h]===i[h]||a(d,h,n[h])}}else if(r(t))o(e,t,n,i);else if("dangerouslySetInnerHTML"===t){var v=null!==(u=null===(c=n)||void 0===c?void 0:c.__html)&&void 0!==u?u:"",b=null!==(l=null===(s=i)||void 0===s?void 0:s.__html)&&void 0!==l?l:"";(v||b)&&b!==v&&(e.innerHTML=v)}else Object(p.j)(n)||(null==n?e.removeAttribute(t):e.setAttribute(t,n))}n.d(t,"a",function(){return w});var u=n(21),s=n(22),l=n(156),d=n.n(l),f=n(87),h=n(10),p=n(8),v=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord/i,b=f.unstable_now,g={createInstance:function(e){return h.document.createElement(e)},createTextInstance:function(e){return h.document.createTextNode(e)},getPublicInstance:function(e){return e},getRootHostContext:function(){return{}},getChildHostContext:function(){return{}},appendChild:function(e,t){e.appendChild(t)},appendInitialChild:function(e,t){e.appendChild(t)},appendChildToContainer:function(e,t){e.appendChild(t)},removeChild:function(e,t){e.removeChild(t)},removeChildFromContainer:function(e,t){e.removeChild(t)},insertBefore:function(e,t,n){e.insertBefore(t,n)},insertInContainerBefore:function(e,t,n){e.insertBefore(t,n)},commitTextUpdate:function(e,t,n){e.nodeValue=n},finalizeInitialChildren:function(e,t,n){return i(e,{},n),!1},prepareUpdate:function(){return p.a},commitUpdate:function(e,t,n,r,o){i(e,r,o)},hideInstance:function(e){e.style.setProperty("display","none")},unhideInstance:function(e,t){var n=t.style,r=(null===n||void 0===n?void 0:n.hasOwnProperty("display"))?n.display:null;r=null==r||Object(p.i)(r)||""===r?"":(""+r).trim(),e.style.display=r},clearContainer:function(e){e.childNodes.length>0&&(e.textContent="")},queueMicrotask:Object(p.n)(Promise)?setTimeout:function(e){return Promise.resolve(null).then(e).catch(function(e){setTimeout(function(){throw e})})},shouldSetTextContent:function(){return!1},prepareForCommit:function(){return null},resetAfterCommit:p.q,commitMount:p.q,now:b,cancelTimeout:clearTimeout,scheduleTimeout:setTimeout,preparePortalMount:p.q,noTimeout:-1,supportsMutation:!0,supportsPersistence:!1,isPrimaryRenderer:!0,supportsHydration:!1},m=d()(g),y=new WeakMap,O=function(){function e(t,n){Object(u.a)(this,e),this.renderer=t,this.internalRoot=t.createContainer(n,0,!1,null)}return Object(s.a)(e,[{key:"render",value:function(e,t){var n=this.renderer,r=this.internalRoot;return n.updateContainer(e,r,null,t),n.getPublicRootInstance(r)}},{key:"unmount",value:function(e){this.renderer.updateContainer(null,this.internalRoot,null,e)}}]),e}(),j=m.batchedUpdates,k=Object(p.j)(Symbol)&&Symbol.for?Symbol.for("react.portal"):60106,w={render:function(e,t,n){var r=y.get(t);if(null!=r)return r.render(e,n);var i=new O(m,t);return y.set(t,i),i.render(e,n)},unstable_batchedUpdates:j,unmountComponentAtNode:function(e){Object(p.f)(e&&[1,8,9,11].includes(e.nodeType),"unmountComponentAtNode(...): Target container is not a DOM element.");var t=y.get(e);return!!t&&(j(function(){t.unmount(function(){y.delete(e)})},null),!0)},findDOMNode:function(e){if(null==e)return null;var t=e.nodeType;return 1===t||3===t?e:m.findHostInstance(e)},createPortal:function(e,t,n){return{$$typeof:k,key:null==n?null:String(n),children:e,containerInfo:t,implementation:null}}}},170:function(e,t,n){function r(e){return"function"==typeof e}function i(e){return void 0===e}function o(e){return"object"===l()(e)}function a(e){o(e)}function c(e){throw new TypeError(e)}function u(e){return function(t){var n=t.designWidth,r=void 0===n?C:n,i=t.deviceRatio,o=void 0===i?E:i;e.config=e.config||{},e.config.designWidth=r,e.config.deviceRatio=o}}n.r(t),n.d(t,"default",function(){return S});var s=n(36),l=n.n(s),d=n(157),f=n.n(d),h=n(127),p=n.n(h),v=n(128),b=n.n(v),g=n(88),m=n.n(g),y=n(10);r(Object.assign)||(Object.assign=function(e){null==e&&c("Cannot convert undefined or null to object");for(var t=Object(e),n=1;n<arguments.length;n++){var r=arguments[n];if(null!=r)for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t}),r(Object.defineProperties)||(Object.defineProperties=function(e,t){a(e)&&c("bad obj"),t=Object(t);for(var n=Object.keys(t),o=[],u=0;u<n.length;u++)o.push([n[u],function(e){function t(e,t){return Object.prototype.hasOwnProperty.call(e,t)}a(e)&&c("bad desc");var n={};if(t(e,"enumerable")&&(n.enumerable=!!e.enumerable),t(e,"configurable")&&(n.configurable=!!e.configurable),t(e,"value")&&(n.value=e.value),t(e,"writable")&&(n.writable=!!e.writable),t(e,"get")){var o=e.get;r(o)||i(o)||c("bad get"),n.get=o}if(t(e,"set")){var u=e.set;r(u)||i(u)||c("bad set"),n.set=u}return("get"in n||"set"in n)&&("value"in n||"writable"in n)&&c("identity-confused descriptor"),n}(t[n[u]])]);for(var s=0;s<o.length;s++)Object.defineProperty(e,o[s][0],o[s][1]);return e});var O={WEAPP:"WEAPP",WEB:"WEB",RN:"RN",SWAN:"SWAN",ALIPAY:"ALIPAY",TT:"TT",QQ:"QQ",JD:"JD"},j=function(){function e(t,n,r){p()(this,e),this.index=r||0,this.requestParams=t,this.interceptors=n||[]}return b()(e,[{key:"proceed",value:function(e){if(this.requestParams=e,this.index>=this.interceptors.length)throw new Error("chain 参数错误, 请勿直接修改 request.chain");var t=this._getNextInterceptor()(this._getNextChain()),n=t.catch(function(e){return Promise.reject(e)});return Object.keys(t).forEach(function(e){return r(t[e])&&(n[e]=t[e])}),n}},{key:"_getNextInterceptor",value:function(){return this.interceptors[this.index]}},{key:"_getNextChain",value:function(){return new e(this.requestParams,this.interceptors,this.index+1)}}]),e}(),k=function(){function e(t){p()(this,e),this.taroInterceptor=t,this.chain=new j}return b()(e,[{key:"request",value:function(e){var t=this.chain,n=this.taroInterceptor;return t.interceptors=t.interceptors.filter(function(e){return e!==n}).concat(n),t.proceed(f()({},e))}},{key:"addInterceptor",value:function(e){this.chain.interceptors.push(e)}},{key:"cleanInterceptors",value:function(){this.chain=new j}}]),e}(),w=Object.freeze({__proto__:null,timeoutInterceptor:function(e){var t,n=e.requestParams,o=new Promise(function(r,i){var o=setTimeout(function(){o=null,i(new Error("网络链接超时,请稍后再试！"))},n&&n.timeout||6e4);(t=e.proceed(n)).then(function(e){o&&(clearTimeout(o),r(e))}).catch(function(e){o&&clearTimeout(o),i(e)})});return!i(t)&&r(t.abort)&&(o.abort=t.abort),o},logInterceptor:function(e){var t=e.requestParams;t.method,t.data,t.url;var n=e.proceed(t),i=n.then(function(e){return e});return r(n.abort)&&(i.abort=n.abort),i}}),C=750,E={640:1.17,750:1,828:.905},S={Behavior:function(e){return e},getEnv:function(){return O.WEAPP},ENV_TYPE:O,Link:k,interceptors:w,Current:y.Current,getCurrentInstance:y.getCurrentInstance,options:y.options,nextTick:y.nextTick,eventCenter:y.eventCenter,Events:y.Events,getInitPxTransform:u};S.initPxTransform=u(S),S.preload=function(e){return function(t,n){e.preloadData=o(t)?t:m()({},t,n)}}(y.Current),S.pxTransform=function(e){return function(t){var n=e.config||{},r=n.designWidth,i=void 0===r?C:r,o=n.deviceRatio,a=void 0===o?E:o;if(!(i in a))throw new Error("deviceRatio 配置中不存在 ".concat(i," 的设置！"));return parseInt(t,10)*a[i]+"rpx"}}(S)},256:function(e,t,n){n.r(t);var r=n(10);Component(Object(r.createRecursiveComponentConfig)())},257:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(10);Component(r.createRecursiveComponentConfig("custom-wrapper"))},7:function(e,t,n){var r=n(10),i=r.container,o=r.SERVICE_IDENTIFIER,a=n(170).default,c=i.get(o.Hooks);"function"==typeof c.initNativeApi&&c.initNativeApi(a),e.exports=a,e.exports.default=e.exports},8:function(e,t,n){function r(e){return"string"==typeof e}function i(e){return void 0===e}function o(e){return null!==e&&"object"===Object(E.a)(e)}function a(e){return!0===e||!1===e}function c(e){return"function"==typeof e}function u(e){return"number"==typeof e}function s(e){return"'".concat(e,"'")}function l(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}function d(e){for(var t="",n=!1,r=0;r<e.length;r++)"-"!==e[r]?(t+=n?e[r].toUpperCase():e[r],n=!1):n=!0;return t}function f(e){return e.charAt(0).toUpperCase()+e.slice(1)}function h(e,t){if(!e)throw new Error(t)}function p(){return W+z++}function v(e){Object.keys(e).forEach(function(t){t in M?Object.assign(M[t],e[t]):M[t]=e[t]})}function b(e){Object.keys(e).forEach(function(t){var n=e[t],r=V[t];V[t]=r?S(r)?r.concat(n):[r,n]:n})}function g(e){return function(){console.warn("小程序暂不支持 ".concat(e))}}function m(e,t){if(["navigateTo","redirectTo","reLaunch","switchTab"].indexOf(e)>-1){var n=(t.url=t.url||"").indexOf("?")>-1,r=p();t.url+=(n?"&":"?")+"".concat("__key_","=").concat(r)}}function y(e){return function(){var t,n=null===(t=e.getSystemInfoSync)||void 0===t?void 0:t.call(e);if(!n)return!1;var r=n.platform.toLowerCase();return"android"===r||"devtools"===r}}function O(e){return function(t){var n,i=(t=t?r(t)?{url:t}:t:{}).success,o=t.fail,a=t.complete,c=new Promise(function(r,c){t.success=function(e){i&&i(e),r(e)},t.fail=function(e){o&&o(e),c(e)},t.complete=function(e){a&&a(e)},n=e.request(t)});return w(n,c),c.abort=function(e){return e&&e(),n&&n.abort(),c},c}}function j(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=n.needPromiseApis||[],i=new Set([].concat(Object(C.a)(r),Object(C.a)(H))),o=["getEnv","interceptors","Current","getCurrentInstance","options","nextTick","eventCenter","Events","preload","webpackJsonp"],a=new Set(n.isOnlyPromisify?r:Object.keys(t).filter(function(e){return-1===o.indexOf(e)}));n.modifyApis&&n.modifyApis(a),a.forEach(function(r){if(i.has(r)){var o=r;e[o]=function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length,i=new Array(r>1?r-1:0),a=1;a<r;a++)i[a-1]=arguments[a];var c=o;if("string"==typeof e)return i.length?t[c].apply(t,[e].concat(i)):t[c](e);if(n.transformMeta){var u=n.transformMeta(c,e);if(c=u.key,e=u.options,!t.hasOwnProperty(c))return g(c)()}var s=null,l=Object.assign({},e);m(c,e);var d=new Promise(function(r,o){l.success=function(t){var i,o;null===(i=n.modifyAsyncResult)||void 0===i||i.call(n,c,t),null===(o=e.success)||void 0===o||o.call(e,t),r("connectSocket"===c?Promise.resolve().then(function(){return s?Object.assign(s,t):t}):t)},l.fail=function(t){var n;null===(n=e.fail)||void 0===n||n.call(e,t),o(t)},l.complete=function(t){var n;null===(n=e.complete)||void 0===n||n.call(e,t)},s=i.length?t[c].apply(t,[l].concat(i)):t[c](l)});return["uploadFile","downloadFile"].includes(c)&&(w(s,d),d.progress=function(e){return null===s||void 0===s||s.onProgressUpdate(e),d},d.abort=function(e){return null===e||void 0===e||e(),null===s||void 0===s||s.abort(),d}),d}}else{var a=r;if(n.transformMeta&&(a=n.transformMeta(r,{}).key),!t.hasOwnProperty(a))return void(e[r]=g(r));c(t[r])?e[r]=function(){for(var e=arguments.length,i=new Array(e),o=0;o<e;o++)i[o]=arguments[o];return n.handleSyncApis?n.handleSyncApis(r,t,i):t[a].apply(t,i)}:e[r]=t[a]}}),!n.isOnlyPromisify&&k(e,t,n)}function k(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};e.canIUseWebp=y(e),e.getCurrentPages=getCurrentPages||g("getCurrentPages"),e.getApp=getApp||g("getApp"),e.env=t.env||{};try{e.requirePlugin=requirePlugin||g("requirePlugin")}catch(t){e.requirePlugin=g("requirePlugin")}var r=n.request||O(t),i=new e.Link(function(e){return r(e.requestParams)});e.request=i.request.bind(i),e.addInterceptor=i.addInterceptor.bind(i),e.cleanInterceptors=i.cleanInterceptors.bind(i),e.miniGlobal=e.options.miniGlobal=t}function w(e,t){if(e&&t){var n=["abort","onHeadersReceived","offHeadersReceived","onProgressUpdate","offProgressUpdate","onChunkReceived","offChunkReceived"];e&&n.forEach(function(n){n in e&&(t[n]=e[n].bind(e))})}}n.d(t,"a",function(){return U}),n.d(t,"b",function(){return F}),n.d(t,"c",function(){return f}),n.d(t,"d",function(){return D}),n.d(t,"e",function(){return V}),n.d(t,"f",function(){return h}),n.d(t,"g",function(){return M}),n.d(t,"h",function(){return S}),n.d(t,"i",function(){return a}),n.d(t,"j",function(){return c}),n.d(t,"k",function(){return u}),n.d(t,"l",function(){return o}),n.d(t,"m",function(){return r}),n.d(t,"n",function(){return i}),n.d(t,"o",function(){return v}),n.d(t,"p",function(){return b}),n.d(t,"q",function(){return q}),n.d(t,"r",function(){return j}),n.d(t,"s",function(){return d}),n.d(t,"t",function(){return l});var C=n(29),E=n(19),S=Array.isArray,T="[]",P="",x="true",A="false",I={bindTouchStart:P,bindTouchMove:P,bindTouchEnd:P,bindTouchCancel:P,bindLongTap:P},N={animation:P,bindAnimationStart:P,bindAnimationIteration:P,bindAnimationEnd:P,bindTransitionEnd:P},_=Object.assign(Object.assign({"hover-class":s("none"),"hover-stop-propagation":A,"hover-start-time":"50","hover-stay-time":"400"},I),N),B={type:P,size:"23",color:P},L=Object.assign({longitude:P,latitude:P,scale:"16",markers:T,covers:P,polyline:T,circles:T,controls:T,"include-points":T,"show-location":P,"layer-style":"1",bindMarkerTap:P,bindControlTap:P,bindCalloutTap:P,bindUpdated:P},I),R={name:P},M={View:_,Icon:B,Progress:{percent:P,"stroke-width":"6",color:s("#09BB07"),activeColor:s("#09BB07"),backgroundColor:s("#EBEBEB"),active:A,"active-mode":s("backwards"),"show-info":A},RichText:{nodes:T},Text:{selectable:A,space:P,decode:A},Button:Object.assign({size:s("default"),type:P,plain:A,disabled:P,loading:A,"form-type":P,"open-type":P,"hover-class":s("button-hover"),"hover-stop-propagation":A,"hover-start-time":"20","hover-stay-time":"70",name:P},I),Checkbox:{value:P,disabled:P,checked:A,color:s("#09BB07"),name:P},CheckboxGroup:{bindChange:P,name:P},Form:{"report-submit":A,bindSubmit:P,bindReset:P,name:P},Input:{value:P,type:s(P),password:A,placeholder:P,"placeholder-style":P,"placeholder-class":s("input-placeholder"),disabled:P,maxlength:"140","cursor-spacing":"0",focus:A,"confirm-type":s("done"),"confirm-hold":A,cursor:"i.value.length","selection-start":"-1","selection-end":"-1",bindInput:P,bindFocus:P,bindBlur:P,bindConfirm:P,name:P},Label:{for:P,name:P},Picker:{mode:s("selector"),disabled:P,range:P,"range-key":P,value:P,start:P,end:P,fields:s("day"),"custom-item":P,name:P,bindCancel:P,bindChange:P,bindColumnChange:P},PickerView:{value:P,"indicator-style":P,"indicator-class":P,"mask-style":P,"mask-class":P,bindChange:P,name:P},PickerViewColumn:R,Radio:{value:P,checked:A,disabled:P,color:s("#09BB07"),name:P},RadioGroup:{bindChange:P,name:P},Slider:{min:"0",max:"100",step:"1",disabled:P,value:"0",activeColor:s("#1aad19"),backgroundColor:s("#e9e9e9"),"block-size":"28","block-color":s("#ffffff"),"show-value":A,bindChange:P,bindChanging:P,name:P},Switch:{checked:A,disabled:P,type:s("switch"),color:s("#04BE02"),bindChange:P,name:P},CoverImage:{src:P,bindLoad:"eh",bindError:"eh"},Textarea:{value:P,placeholder:P,"placeholder-style":P,"placeholder-class":s("textarea-placeholder"),disabled:P,maxlength:"140","auto-focus":A,focus:A,"auto-height":A,fixed:A,"cursor-spacing":"0",cursor:"-1","selection-start":"-1","selection-end":"-1",bindFocus:P,bindBlur:P,bindLineChange:P,bindInput:P,bindConfirm:P,name:P},CoverView:Object.assign({"scroll-top":A},I),MovableArea:{"scale-area":A},MovableView:Object.assign(Object.assign({direction:"none",inertia:A,"out-of-bounds":A,x:P,y:P,damping:"20",friction:"2",disabled:P,scale:A,"scale-min":"0.5","scale-max":"10","scale-value":"1",bindChange:P,bindScale:P,bindHTouchMove:P,bindVTouchMove:P,width:s("10px"),height:s("10px")},I),N),ScrollView:Object.assign(Object.assign({"scroll-x":A,"scroll-y":A,"upper-threshold":"50","lower-threshold":"50","scroll-top":P,"scroll-left":P,"scroll-into-view":P,"scroll-with-animation":A,"enable-back-to-top":A,bindScrollToUpper:P,bindScrollToLower:P,bindScroll:P},I),N),Swiper:Object.assign({"indicator-dots":A,"indicator-color":s("rgba(0, 0, 0, .3)"),"indicator-active-color":s("#000000"),autoplay:A,current:"0",interval:"5000",duration:"500",circular:A,vertical:A,"previous-margin":s("0px"),"next-margin":s("0px"),"display-multiple-items":"1",bindChange:P,bindTransition:P,bindAnimationFinish:P},I),SwiperItem:{"item-id":P},Navigator:{url:P,"open-type":s("navigate"),delta:"1","hover-class":s("navigator-hover"),"hover-stop-propagation":A,"hover-start-time":"50","hover-stay-time":"600",bindSuccess:P,bindFail:P,bindComplete:P},Audio:{id:P,src:P,loop:A,controls:A,poster:P,name:P,author:P,bindError:P,bindPlay:P,bindPause:P,bindTimeUpdate:P,bindEnded:P},Camera:{"device-position":s("back"),flash:s("auto"),bindStop:P,bindError:P},Image:Object.assign({src:P,mode:s("scaleToFill"),"lazy-load":A,bindError:P,bindLoad:P},I),LivePlayer:Object.assign({src:P,autoplay:A,muted:A,orientation:s("vertical"),"object-fit":s("contain"),"background-mute":A,"min-cache":"1","max-cache":"3",bindStateChange:P,bindFullScreenChange:P,bindNetStatus:P},N),Video:Object.assign({src:P,duration:P,controls:x,"danmu-list":P,"danmu-btn":P,"enable-danmu":P,autoplay:A,loop:A,muted:A,"initial-time":"0","page-gesture":A,direction:P,"show-progress":x,"show-fullscreen-btn":x,"show-play-btn":x,"show-center-play-btn":x,"enable-progress-gesture":x,"object-fit":s("contain"),poster:P,"show-mute-btn":A,bindPlay:P,bindPause:P,bindEnded:P,bindTimeUpdate:P,bindFullScreenChange:P,bindWaiting:P,bindError:P},N),Canvas:Object.assign({"canvas-id":P,"disable-scroll":A,bindError:P},I),Ad:{"unit-id":P,"ad-intervals":P,bindLoad:P,bindError:P,bindClose:P},WebView:{src:P,bindMessage:P,bindLoad:P,bindError:P},Block:{},Map:L,Slot:{name:P},SlotView:{name:P}},D=new Set(["input","checkbox","picker","picker-view","radio","slider","switch","textarea"]),F=(new Set(["input","textarea"]),new Set(["progress","icon","rich-text","input","textarea","slider","switch","audio","ad","official-account","open-data","navigation-bar"]),new Map([["view",-1],["catch-view",-1],["cover-view",-1],["static-view",-1],["pure-view",-1],["block",-1],["text",-1],["static-text",6],["slot",8],["slot-view",8],["label",6],["form",4],["scroll-view",4],["swiper",4],["swiper-item",4]]),{}),U=[],q=function(){},V=Object.create(null);Object.prototype.hasOwnProperty;var z=1,W=(new Date).getTime().toString(),H=new Set(["addPhoneContact","authorize","canvasGetImageData","canvasPutImageData","canvasToTempFilePath","checkSession","chooseAddress","chooseImage","chooseInvoiceTitle","chooseLocation","chooseVideo","clearStorage","closeBLEConnection","closeBluetoothAdapter","closeSocket","compressImage","connectSocket","createBLEConnection","downloadFile","exitMiniProgram","getAvailableAudioSources","getBLEDeviceCharacteristics","getBLEDeviceServices","getBatteryInfo","getBeacons","getBluetoothAdapterState","getBluetoothDevices","getClipboardData","getConnectedBluetoothDevices","getConnectedWifi","getExtConfig","getFileInfo","getImageInfo","getLocation","getNetworkType","getSavedFileInfo","getSavedFileList","getScreenBrightness","getSetting","getStorage","getStorageInfo","getSystemInfo","getUserInfo","getWifiList","hideHomeButton","hideShareMenu","hideTabBar","hideTabBarRedDot","loadFontFace","login","makePhoneCall","navigateBack","navigateBackMiniProgram","navigateTo","navigateToBookshelf","navigateToMiniProgram","notifyBLECharacteristicValueChange","hideKeyboard","hideLoading","hideNavigationBarLoading","hideToast","openBluetoothAdapter","openDocument","openLocation","openSetting","pageScrollTo","previewImage","queryBookshelf","reLaunch","readBLECharacteristicValue","redirectTo","removeSavedFile","removeStorage","removeTabBarBadge","requestSubscribeMessage","saveFile","saveImageToPhotosAlbum","saveVideoToPhotosAlbum","scanCode","sendSocketMessage","setBackgroundColor","setBackgroundTextStyle","setClipboardData","setEnableDebug","setInnerAudioOption","setKeepScreenOn","setNavigationBarColor","setNavigationBarTitle","setScreenBrightness","setStorage","setTabBarBadge","setTabBarItem","setTabBarStyle","showActionSheet","showFavoriteGuide","showLoading","showModal","showShareMenu","showTabBar","showTabBarRedDot","showToast","startBeaconDiscovery","startBluetoothDevicesDiscovery","startDeviceMotionListening","startPullDownRefresh","stopBeaconDiscovery","stopBluetoothDevicesDiscovery","stopCompass","startCompass","startAccelerometer","stopAccelerometer","showNavigationBarLoading","stopDeviceMotionListening","stopPullDownRefresh","switchTab","uploadFile","vibrateLong","vibrateShort","writeBLECharacteristicValue"])}}]);
},{isPage:false,isComponent:false,currentFile:'pages/union/component/unionActivity/taro.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/component/unionActivity/vendors.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(n){return typeof n}:function(n){return n&&"function"==typeof Symbol&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n};(wx.union_webpackJsonp=wx.union_webpackJsonp||[]).push([[2],{129:function(n,t,e){function r(n){return-1!==Function.toString.call(n).indexOf("[native code]")}function i(n,t,e){return(i=Object(c.a)()?Reflect.construct.bind():function(n,t,e){var r=[null];r.push.apply(r,t);var i=new(Function.bind.apply(n,r));return e&&Object(u.a)(i,e.prototype),i}).apply(null,arguments)}function o(n){var t="function"==typeof Map?new Map:void 0;return(o=function(n){function e(){return i(n,arguments,Object(a.a)(this).constructor)}if(null===n||!r(n))return n;if("function"!=typeof n)throw new TypeError("Super expression must either be null or a function");if(void 0!==t){if(t.has(n))return t.get(n);t.set(n,e)}return e.prototype=Object.create(n.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),Object(u.a)(e,n)})(n)}e.d(t,"a",function(){return o});var a=e(26),u=e(50),c=e(71)},15:function(n,t,e){function r(){return en++}function i(n){return n instanceof RangeError||n.message===Sn}function o(n){if("function"==typeof n){var t=n;return t.name}return"symbol"===Object(X.a)(n)?n.toString():t=n}function a(n,t,e){var r="",i=e(n,t);return 0!==i.length&&(r="\nRegistered bindings:",i.forEach(function(n){var t="Object";null!==n.implementationType&&(t=d(n.implementationType)),r=r+"\n "+t,n.constraint.metaData&&(r=r+" - "+n.constraint.metaData)})),r}function u(n,t){return null!==n.parentRequest&&(n.parentRequest.serviceIdentifier===t||u(n.parentRequest,t))}function c(n){function t(n,e){void 0===e&&(e=[]);var r=o(n.serviceIdentifier);return e.push(r),null!==n.parentRequest?t(n.parentRequest,e):e}return t(n).reverse().join(" --\x3e ")}function s(n){n.childRequests.forEach(function(n){if(u(n,n.serviceIdentifier)){var t=c(n);throw new Error(hn+" "+t)}s(n)})}function f(n,t){if(t.isTagged()||t.isNamed()){var e="",r=t.getNamedTag(),i=t.getCustomTags();return null!==r&&(e+=r.toString()+"\n"),null!==i&&i.forEach(function(n){e+=n.toString()+"\n"})," "+n+"\n "+n+" - "+e}return" "+n}function d(n){if(n.name)return n.name;var t=n.toString(),e=t.match(/^function\s*([^\s(]+)/);return e?e[1]:"Anonymous function: "+t}function p(n,t,e,r){h(J,n,t,r,e)}function l(n,t,e){h(Y,n.constructor,t,e)}function h(n,t,e,r,i){var o={},a="number"==typeof i,u=void 0!==i&&a?i.toString():e;if(a&&void 0!==e)throw new Error(yn);Reflect.hasOwnMetadata(n,t)&&(o=Reflect.getMetadata(n,t));var c=o[u];if(Array.isArray(c))for(var s=0,f=c;s<f.length;s++){var d=f[s];if(d.key===r.key)throw new Error(an+" "+d.key.toString())}else c=[];c.push(r),o[u]=c,Reflect.defineMetadata(n,o,t)}function y(n){return function(t,e,r){if(void 0===n)throw new Error(ln(t.name));var i=new On(U,n);"number"==typeof r?p(t,e,r,i):l(t,e,i)}}function g(n,t){return b(n,d(t),t,!1)}function b(n,t,e,r){var i=n.getConstructorMetadata(e),o=i.compilerGeneratedMetadata;if(void 0===o){var a=dn+" "+t+".";throw new Error(a)}var u=i.userGeneratedMetadata,c=Object.keys(u),s=0===e.length&&c.length>0,f=c.length>e.length,d=w(r,t,o,u,s||f?c.length:e.length),p=m(n,e);return En(En([],d),p)}function v(n,t,e,r,i){var o=i[n.toString()]||[],a=A(o),u=!0!==a.unmanaged,c=r[n];if((c=a.inject||a.multiInject||c)instanceof Rn&&(c=c.unwrap()),u){var s=c===Object,f=c===Function,d=void 0===c,p=s||f||d;if(!t&&p){var l=pn+" argument "+n+" in class "+e+".";throw new Error(l)}var h=new xn(tn.ConstructorArgument,a.targetName,c);return h.metadata=o,h}return null}function w(n,t,e,r,i){for(var o=[],a=0;a<i;a++){var u=v(a,n,t,e,r);null!==u&&o.push(u)}return o}function m(n,t){for(var e=n.getPropertiesMetadata(t),r=[],i=0,o=Object.keys(e);i<o.length;i++){var a=o[i],u=e[a],c=A(e[a]),s=c.targetName||a,f=c.inject||c.multiInject,d=new xn(tn.ClassProperty,s,f);d.metadata=u,r.push(d)}var p=Object.getPrototypeOf(t.prototype).constructor;if(p!==Object){var l=m(n,p);r=En(En([],r),l)}return r}function _(n,t){var e=Object.getPrototypeOf(t.prototype).constructor;if(e!==Object){var r=b(n,d(e),e,!0),i=r.map(function(n){return n.metadata.filter(function(n){return n.key===G})}),o=[].concat.apply([],i).length,a=r.length-o;return a>0?a:_(n,e)}return 0}function A(n){var t={};return n.forEach(function(n){t[n.key.toString()]=n.value}),{inject:t[U],multiInject:t[L],targetName:t[V],unmanaged:t[G]}}function S(n){return n._bindingDictionary}function T(n,t,e,r,i,o){var a=new On(n?L:U,e),u=new xn(t,r,e,a);if(void 0!==i){var c=new On(i,o);u.metadata.push(c)}return u}function I(n,t,e,r,i){var o=C(e.container,i.serviceIdentifier),a=[];return o.length===In.NoBindingsAvailable&&e.container.options.autoBindInjectable&&"function"==typeof i.serviceIdentifier&&n.getConstructorMetadata(i.serviceIdentifier).compilerGeneratedMetadata&&(e.container.bind(i.serviceIdentifier).toSelf(),o=C(e.container,i.serviceIdentifier)),a=t?o:o.filter(function(n){var t=new Mn(n.serviceIdentifier,e,r,n,i);return n.constraint(t)}),j(i.serviceIdentifier,a,i,e.container),a}function j(n,t,e,r){switch(t.length){case In.NoBindingsAvailable:if(e.isOptional())return t;var i=o(n),u=fn;throw u+=f(i,e),u+=a(r,i,C),new Error(u);case In.OnlyOneBindingAvailable:if(!e.isArray())return t;case In.MultipleBindingsAvailable:default:if(e.isArray())return t;throw i=o(n),u=sn+" "+i,u+=a(r,i,C),new Error(u)}}function O(n,t,e,r,i,o){var a,u;if(null===i){a=I(n,t,r,null,o),u=new Mn(e,r,null,a,o);var c=new Cn(r,u);r.addPlan(c)}else a=I(n,t,r,i,o),u=i.addChildRequest(o.serviceIdentifier,a,o);a.forEach(function(t){var e=null;if(o.isArray())e=u.addChildRequest(t.serviceIdentifier,t,o);else{if(t.cache)return;e=u}if(t.type===nn.Instance&&null!==t.implementationType){var i=g(n,t.implementationType);if(!r.container.options.skipBaseClassChecks){var a=_(n,t.implementationType);if(i.length<a){var c=gn(d(t.implementationType));throw new Error(c)}}i.forEach(function(t){O(n,!1,t.serviceIdentifier,r,e,t)})}})}function C(n,t){var e=[],r=S(n);return r.hasKey(t)?e=r.get(t):null!==n.parent&&(e=C(n.parent,t)),e}function R(n,t,e,r,o,a,u,c){void 0===c&&(c=!1);var f=new jn(t),d=T(e,r,o,"",a,u);try{return O(n,c,o,f,null,d),f}catch(n){throw i(n)&&f.plan&&s(f.plan.rootRequest),n}}function N(n,t,e,r){var i=new xn(tn.Variable,"",t,new On(e,r)),o=new jn(n);return new Mn(t,o,null,[],i)}function x(n,t,e){var r=t.filter(function(n){return null!==n.target&&n.target.type===tn.ClassProperty}),i=r.map(e);return r.forEach(function(t,e){var r="";r=t.target.name.value();var o=i[e];n[r]=o}),n}function E(n,t){return new(n.bind.apply(n,Pn([void 0],t)))}function M(n,t){if(Reflect.hasMetadata($,n)){var e=Reflect.getMetadata($,n);try{t[e.value]()}catch(t){throw new Error(_n(n.name,t.message))}}}function P(n,t,e){var r=null;return r=t.length>0?x(r=E(n,t.filter(function(n){return null!==n.target&&n.target.type===tn.ConstructorArgument}).map(e)),t,e):new n,M(n,r),r}function k(n){return qn(n.plan.rootRequest.requestScope)(n.plan.rootRequest)}function q(){return function(n){if(Reflect.hasOwnMetadata(H,n))throw new Error(on);var t=Reflect.getMetadata(z,n)||[];return Reflect.defineMetadata(H,t,n),n}}function D(){return function(n,t,e){var r=new On(K,!0);"number"==typeof e?p(n,t,e,r):l(n,t,r)}}function W(n){return function(t,e,r){var i=new On(L,n);"number"==typeof r?p(t,e,r,i):l(t,e,i)}}e.d(t,"a",function(){return Xn}),e.d(t,"b",function(){return Zn}),e.d(t,"d",function(){return q}),e.d(t,"c",function(){return y}),e.d(t,"f",function(){return D}),e.d(t,"e",function(){return W});var F={};e.r(F),e.d(F,"NAMED_TAG",function(){return B}),e.d(F,"NAME_TAG",function(){return V}),e.d(F,"UNMANAGED_TAG",function(){return G}),e.d(F,"OPTIONAL_TAG",function(){return K}),e.d(F,"INJECT_TAG",function(){return U}),e.d(F,"MULTI_INJECT_TAG",function(){return L}),e.d(F,"TAGGED",function(){return J}),e.d(F,"TAGGED_PROP",function(){return Y}),e.d(F,"PARAM_TYPES",function(){return H}),e.d(F,"DESIGN_PARAM_TYPES",function(){return z}),e.d(F,"POST_CONSTRUCT",function(){return $}),e.d(F,"NON_CUSTOM_TAG_KEYS",function(){return Q});var B="named",V="name",G="unmanaged",K="optional",U="inject",L="multi_inject",J="inversify:tagged",Y="inversify:tagged_props",H="inversify:paramtypes",z="design:paramtypes",$="post_construct",Q=[U,L,V,G,B,K],X=e(19),Z={Request:"Request",Singleton:"Singleton",Transient:"Transient"},nn={ConstantValue:"ConstantValue",Constructor:"Constructor",DynamicValue:"DynamicValue",Factory:"Factory",Function:"Function",Instance:"Instance",Invalid:"Invalid",Provider:"Provider"},tn={ClassProperty:"ClassProperty",ConstructorArgument:"ConstructorArgument",Variable:"Variable"},en=0,rn=function(){function n(n,t){this.id=r(),this.activated=!1,this.serviceIdentifier=n,this.scope=t,this.type=nn.Invalid,this.constraint=function(n){return!0},this.implementationType=null,this.cache=null,this.factory=null,this.provider=null,this.onActivation=null,this.dynamicValue=null}return n.prototype.clone=function(){var t=new n(this.serviceIdentifier,this.scope);return t.activated=t.scope===Z.Singleton&&this.activated,t.implementationType=this.implementationType,t.dynamicValue=this.dynamicValue,t.scope=this.scope,t.type=this.type,t.factory=this.factory,t.provider=this.provider,t.constraint=this.constraint,t.onActivation=this.onActivation,t.cache=this.cache,t},n}(),on="Cannot apply @injectable decorator multiple times.",an="Metadata key was used more than once in a parameter:",un="NULL argument",cn="Key Not Found",sn="Ambiguous match found for serviceIdentifier:",fn="No matching bindings found for serviceIdentifier:",dn="Missing required @injectable annotation in:",pn="Missing required @inject or @multiInject annotation in:",ln=function(n){return"@inject called with undefined this could mean that the class "+n+" has a circular dependency problem. You can use a LazyServiceIdentifer to  overcome this limitation."},hn="Circular dependency found:",yn="The @inject @multiInject @tagged and @named decorators must be applied to the parameters of a class constructor or a class property.",gn=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];return"The number of constructor arguments in the derived class "+n[0]+" must be >= than the number of constructor arguments of its base class."},bn="Invalid Container constructor argument. Container options must be an object.",vn="Invalid Container option. Default scope must be a string ('singleton' or 'transient').",wn="Invalid Container option. Auto bind injectable must be a boolean",mn="Invalid Container option. Skip base check must be a boolean",_n=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];return"@postConstruct error in class "+n[0]+": "+n[1]},An=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];return"It looks like there is a circular dependency in one of the '"+n[0]+"' bindings. Please investigate bindings withservice identifier '"+n[1]+"'."},Sn="Maximum call stack size exceeded",Tn=function(){function n(){}return n.prototype.getConstructorMetadata=function(n){return{compilerGeneratedMetadata:Reflect.getMetadata(H,n),userGeneratedMetadata:Reflect.getMetadata(J,n)||{}}},n.prototype.getPropertiesMetadata=function(n){return Reflect.getMetadata(Y,n)||[]},n}(),In={MultipleBindingsAvailable:2,NoBindingsAvailable:0,OnlyOneBindingAvailable:1},jn=function(){function n(n){this.id=r(),this.container=n}return n.prototype.addPlan=function(n){this.plan=n},n.prototype.setCurrentRequest=function(n){this.currentRequest=n},n}(),On=function(){function n(n,t){this.key=n,this.value=t}return n.prototype.toString=function(){return this.key===B?"named: "+this.value.toString()+" ":"tagged: { key:"+this.key.toString()+", value: "+this.value+" }"},n}(),Cn=function(){return function(n,t){this.parentContext=n,this.rootRequest=t}}(),Rn=function(){function n(n){this._cb=n}return n.prototype.unwrap=function(){return this._cb()},n}(),Nn=function(){function n(n){this.str=n}return n.prototype.startsWith=function(n){return 0===this.str.indexOf(n)},n.prototype.endsWith=function(n){var t="",e=n.split("").reverse().join("");return t=this.str.split("").reverse().join(""),this.startsWith.call({str:t},e)},n.prototype.contains=function(n){return-1!==this.str.indexOf(n)},n.prototype.equals=function(n){return this.str===n},n.prototype.value=function(){return this.str},n}(),xn=function(){function n(n,t,e,i){this.id=r(),this.type=n,this.serviceIdentifier=e,this.name=new Nn(t||""),this.metadata=new Array;var o=null;"string"==typeof i?o=new On(B,i):i instanceof On&&(o=i),null!==o&&this.metadata.push(o)}return n.prototype.hasTag=function(n){for(var t=0,e=this.metadata;t<e.length;t++)if(e[t].key===n)return!0;return!1},n.prototype.isArray=function(){return this.hasTag(L)},n.prototype.matchesArray=function(n){return this.matchesTag(L)(n)},n.prototype.isNamed=function(){return this.hasTag(B)},n.prototype.isTagged=function(){return this.metadata.some(function(n){return Q.every(function(t){return n.key!==t})})},n.prototype.isOptional=function(){return this.matchesTag(K)(!0)},n.prototype.getNamedTag=function(){return this.isNamed()?this.metadata.filter(function(n){return n.key===B})[0]:null},n.prototype.getCustomTags=function(){return this.isTagged()?this.metadata.filter(function(n){return Q.every(function(t){return n.key!==t})}):null},n.prototype.matchesNamedTag=function(n){return this.matchesTag(B)(n)},n.prototype.matchesTag=function(n){var t=this;return function(e){for(var r=0,i=t.metadata;r<i.length;r++){var o=i[r];if(o.key===n&&o.value===e)return!0}return!1}},n}(),En=function(n,t){for(var e=0,r=t.length,i=n.length;e<r;e++,i++)n[i]=t[e];return n},Mn=function(){function n(n,t,e,i,o){this.id=r(),this.serviceIdentifier=n,this.parentContext=t,this.parentRequest=e,this.target=o,this.childRequests=[],this.bindings=Array.isArray(i)?i:[i],this.requestScope=null===e?new Map:null}return n.prototype.addChildRequest=function(t,e,r){var i=new n(t,this.parentContext,this,e,r);return this.childRequests.push(i),i},n}(),Pn=function(n,t){for(var e=0,r=t.length,i=n.length;e<r;e++,i++)n[i]=t[e];return n},kn=function(n,t,e){try{return e()}catch(e){throw i(e)?new Error(An(n,t.toString())):e}},qn=function n(t){return function(e){e.parentContext.setCurrentRequest(e);var r=e.bindings,i=e.childRequests,a=e.target&&e.target.isArray(),u=!(e.parentRequest&&e.parentRequest.target&&e.target&&e.parentRequest.target.matchesArray(e.target.serviceIdentifier));if(a&&u)return i.map(function(e){return n(t)(e)});var c=null;if(!e.target.isOptional()||0!==r.length){var s=r[0],f=s.scope===Z.Singleton,d=s.scope===Z.Request;if(f&&s.activated)return s.cache;if(d&&null!==t&&t.has(s.id))return t.get(s.id);if(s.type===nn.ConstantValue)c=s.cache,s.activated=!0;else if(s.type===nn.Function)c=s.cache,s.activated=!0;else if(s.type===nn.Constructor)c=s.implementationType;else if(s.type===nn.DynamicValue&&null!==s.dynamicValue)c=kn("toDynamicValue",s.serviceIdentifier,function(){return s.dynamicValue(e.parentContext)});else if(s.type===nn.Factory&&null!==s.factory)c=kn("toFactory",s.serviceIdentifier,function(){return s.factory(e.parentContext)});else if(s.type===nn.Provider&&null!==s.provider)c=kn("toProvider",s.serviceIdentifier,function(){return s.provider(e.parentContext)});else{if(s.type!==nn.Instance||null===s.implementationType){var p=o(e.serviceIdentifier);throw new Error("Invalid binding type: "+p)}c=P(s.implementationType,i,n(t))}return"function"==typeof s.onActivation&&(c=s.onActivation(e.parentContext,c)),f&&(s.cache=c,s.activated=!0),d&&null!==t&&!t.has(s.id)&&t.set(s.id,c),c}}},Dn=function n(t,e){var r=t.parentRequest;return null!==r&&(!!e(r)||n(r,e))},Wn=function(n){return function(t){var e=function(e){return null!==e&&null!==e.target&&e.target.matchesTag(n)(t)};return e.metaData=new On(n,t),e}},Fn=Wn(B),Bn=function(n){return function(t){var e=null;if(null!==t){if(e=t.bindings[0],"string"==typeof n)return e.serviceIdentifier===n;var r=t.bindings[0].implementationType;return n===r}return!1}},Vn=function(){function n(n){this._binding=n}return n.prototype.when=function(n){return this._binding.constraint=n,new Gn(this._binding)},n.prototype.whenTargetNamed=function(n){return this._binding.constraint=Fn(n),new Gn(this._binding)},n.prototype.whenTargetIsDefault=function(){return this._binding.constraint=function(n){return null!==n.target&&!n.target.isNamed()&&!n.target.isTagged()},new Gn(this._binding)},n.prototype.whenTargetTagged=function(n,t){return this._binding.constraint=Wn(n)(t),new Gn(this._binding)},n.prototype.whenInjectedInto=function(n){return this._binding.constraint=function(t){return Bn(n)(t.parentRequest)},new Gn(this._binding)},n.prototype.whenParentNamed=function(n){return this._binding.constraint=function(t){return Fn(n)(t.parentRequest)},new Gn(this._binding)},n.prototype.whenParentTagged=function(n,t){return this._binding.constraint=function(e){return Wn(n)(t)(e.parentRequest)},new Gn(this._binding)},n.prototype.whenAnyAncestorIs=function(n){return this._binding.constraint=function(t){return Dn(t,Bn(n))},new Gn(this._binding)},n.prototype.whenNoAncestorIs=function(n){return this._binding.constraint=function(t){return!Dn(t,Bn(n))},new Gn(this._binding)},n.prototype.whenAnyAncestorNamed=function(n){return this._binding.constraint=function(t){return Dn(t,Fn(n))},new Gn(this._binding)},n.prototype.whenNoAncestorNamed=function(n){return this._binding.constraint=function(t){return!Dn(t,Fn(n))},new Gn(this._binding)},n.prototype.whenAnyAncestorTagged=function(n,t){return this._binding.constraint=function(e){return Dn(e,Wn(n)(t))},new Gn(this._binding)},n.prototype.whenNoAncestorTagged=function(n,t){return this._binding.constraint=function(e){return!Dn(e,Wn(n)(t))},new Gn(this._binding)},n.prototype.whenAnyAncestorMatches=function(n){return this._binding.constraint=function(t){return Dn(t,n)},new Gn(this._binding)},n.prototype.whenNoAncestorMatches=function(n){return this._binding.constraint=function(t){return!Dn(t,n)},new Gn(this._binding)},n}(),Gn=function(){function n(n){this._binding=n}return n.prototype.onActivation=function(n){return this._binding.onActivation=n,new Vn(this._binding)},n}(),Kn=function(){function n(n){this._binding=n,this._bindingWhenSyntax=new Vn(this._binding),this._bindingOnSyntax=new Gn(this._binding)}return n.prototype.when=function(n){return this._bindingWhenSyntax.when(n)},n.prototype.whenTargetNamed=function(n){return this._bindingWhenSyntax.whenTargetNamed(n)},n.prototype.whenTargetIsDefault=function(){return this._bindingWhenSyntax.whenTargetIsDefault()},n.prototype.whenTargetTagged=function(n,t){return this._bindingWhenSyntax.whenTargetTagged(n,t)},n.prototype.whenInjectedInto=function(n){return this._bindingWhenSyntax.whenInjectedInto(n)},n.prototype.whenParentNamed=function(n){return this._bindingWhenSyntax.whenParentNamed(n)},n.prototype.whenParentTagged=function(n,t){return this._bindingWhenSyntax.whenParentTagged(n,t)},n.prototype.whenAnyAncestorIs=function(n){return this._bindingWhenSyntax.whenAnyAncestorIs(n)},n.prototype.whenNoAncestorIs=function(n){return this._bindingWhenSyntax.whenNoAncestorIs(n)},n.prototype.whenAnyAncestorNamed=function(n){return this._bindingWhenSyntax.whenAnyAncestorNamed(n)},n.prototype.whenAnyAncestorTagged=function(n,t){return this._bindingWhenSyntax.whenAnyAncestorTagged(n,t)},n.prototype.whenNoAncestorNamed=function(n){return this._bindingWhenSyntax.whenNoAncestorNamed(n)},n.prototype.whenNoAncestorTagged=function(n,t){return this._bindingWhenSyntax.whenNoAncestorTagged(n,t)},n.prototype.whenAnyAncestorMatches=function(n){return this._bindingWhenSyntax.whenAnyAncestorMatches(n)},n.prototype.whenNoAncestorMatches=function(n){return this._bindingWhenSyntax.whenNoAncestorMatches(n)},n.prototype.onActivation=function(n){return this._bindingOnSyntax.onActivation(n)},n}(),Un=function(){function n(n){this._binding=n}return n.prototype.inRequestScope=function(){return this._binding.scope=Z.Request,new Kn(this._binding)},n.prototype.inSingletonScope=function(){return this._binding.scope=Z.Singleton,new Kn(this._binding)},n.prototype.inTransientScope=function(){return this._binding.scope=Z.Transient,new Kn(this._binding)},n}(),Ln=function(){function n(n){this._binding=n,this._bindingWhenSyntax=new Vn(this._binding),this._bindingOnSyntax=new Gn(this._binding),this._bindingInSyntax=new Un(n)}return n.prototype.inRequestScope=function(){return this._bindingInSyntax.inRequestScope()},n.prototype.inSingletonScope=function(){return this._bindingInSyntax.inSingletonScope()},n.prototype.inTransientScope=function(){return this._bindingInSyntax.inTransientScope()},n.prototype.when=function(n){return this._bindingWhenSyntax.when(n)},n.prototype.whenTargetNamed=function(n){return this._bindingWhenSyntax.whenTargetNamed(n)},n.prototype.whenTargetIsDefault=function(){return this._bindingWhenSyntax.whenTargetIsDefault()},n.prototype.whenTargetTagged=function(n,t){return this._bindingWhenSyntax.whenTargetTagged(n,t)},n.prototype.whenInjectedInto=function(n){return this._bindingWhenSyntax.whenInjectedInto(n)},n.prototype.whenParentNamed=function(n){return this._bindingWhenSyntax.whenParentNamed(n)},n.prototype.whenParentTagged=function(n,t){return this._bindingWhenSyntax.whenParentTagged(n,t)},n.prototype.whenAnyAncestorIs=function(n){return this._bindingWhenSyntax.whenAnyAncestorIs(n)},n.prototype.whenNoAncestorIs=function(n){return this._bindingWhenSyntax.whenNoAncestorIs(n)},n.prototype.whenAnyAncestorNamed=function(n){return this._bindingWhenSyntax.whenAnyAncestorNamed(n)},n.prototype.whenAnyAncestorTagged=function(n,t){return this._bindingWhenSyntax.whenAnyAncestorTagged(n,t)},n.prototype.whenNoAncestorNamed=function(n){return this._bindingWhenSyntax.whenNoAncestorNamed(n)},n.prototype.whenNoAncestorTagged=function(n,t){return this._bindingWhenSyntax.whenNoAncestorTagged(n,t)},n.prototype.whenAnyAncestorMatches=function(n){return this._bindingWhenSyntax.whenAnyAncestorMatches(n)},n.prototype.whenNoAncestorMatches=function(n){return this._bindingWhenSyntax.whenNoAncestorMatches(n)},n.prototype.onActivation=function(n){return this._bindingOnSyntax.onActivation(n)},n}(),Jn=function(){function n(n){this._binding=n}return n.prototype.to=function(n){return this._binding.type=nn.Instance,this._binding.implementationType=n,new Ln(this._binding)},n.prototype.toSelf=function(){if("function"!=typeof this._binding.serviceIdentifier)throw new Error("The toSelf function can only be applied when a constructor is used as service identifier");var n=this._binding.serviceIdentifier;return this.to(n)},n.prototype.toConstantValue=function(n){return this._binding.type=nn.ConstantValue,this._binding.cache=n,this._binding.dynamicValue=null,this._binding.implementationType=null,this._binding.scope=Z.Singleton,new Kn(this._binding)},n.prototype.toDynamicValue=function(n){return this._binding.type=nn.DynamicValue,this._binding.cache=null,this._binding.dynamicValue=n,this._binding.implementationType=null,new Ln(this._binding)},n.prototype.toConstructor=function(n){return this._binding.type=nn.Constructor,this._binding.implementationType=n,this._binding.scope=Z.Singleton,new Kn(this._binding)},n.prototype.toFactory=function(n){return this._binding.type=nn.Factory,this._binding.factory=n,this._binding.scope=Z.Singleton,new Kn(this._binding)},n.prototype.toFunction=function(n){if("function"!=typeof n)throw new Error("Value provided to function binding must be a function!");var t=this.toConstantValue(n);return this._binding.type=nn.Function,this._binding.scope=Z.Singleton,t},n.prototype.toAutoFactory=function(n){return this._binding.type=nn.Factory,this._binding.factory=function(t){return function(){return t.container.get(n)}},this._binding.scope=Z.Singleton,new Kn(this._binding)},n.prototype.toProvider=function(n){return this._binding.type=nn.Provider,this._binding.provider=n,this._binding.scope=Z.Singleton,new Kn(this._binding)},n.prototype.toService=function(n){this.toDynamicValue(function(t){return t.container.get(n)})},n}(),Yn=function(){function n(){}return n.of=function(t,e){var r=new n;return r.bindings=t,r.middleware=e,r},n}(),Hn=function(){function n(){this._map=new Map}return n.prototype.getMap=function(){return this._map},n.prototype.add=function(n,t){if(null===n||void 0===n)throw new Error(un);if(null===t||void 0===t)throw new Error(un);var e=this._map.get(n);void 0!==e?(e.push(t),this._map.set(n,e)):this._map.set(n,[t])},n.prototype.get=function(n){if(null===n||void 0===n)throw new Error(un);var t=this._map.get(n);if(void 0!==t)return t;throw new Error(cn)},n.prototype.remove=function(n){if(null===n||void 0===n)throw new Error(un);if(!this._map.delete(n))throw new Error(cn)},n.prototype.removeByCondition=function(n){var t=this;this._map.forEach(function(e,r){var i=e.filter(function(t){return!n(t)});i.length>0?t._map.set(r,i):t._map.delete(r)})},n.prototype.hasKey=function(n){if(null===n||void 0===n)throw new Error(un);return this._map.has(n)},n.prototype.clone=function(){var t=new n;return this._map.forEach(function(n,e){n.forEach(function(n){return t.add(e,n.clone())})}),t},n.prototype.traverse=function(n){this._map.forEach(function(t,e){n(e,t)})},n}(),zn=function(n,t,e,r){function i(n){return n instanceof e?n:new e(function(t){t(n)})}return new(e||(e=Promise))(function(e,o){function a(n){try{c(r.next(n))}catch(n){o(n)}}function u(n){try{c(r.throw(n))}catch(n){o(n)}}function c(n){n.done?e(n.value):i(n.value).then(a,u)}c((r=r.apply(n,t||[])).next())})},$n=function(n,t){function e(n){return function(t){return r([n,t])}}function r(e){if(i)throw new TypeError("Generator is already executing.");for(;c;)try{if(i=1,o&&(a=2&e[0]?o.return:e[0]?o.throw||((a=o.return)&&a.call(o),0):o.next)&&!(a=a.call(o,e[1])).done)return a;switch(o=0,a&&(e=[2&e[0],a.value]),e[0]){case 0:case 1:a=e;break;case 4:return c.label++,{value:e[1],done:!1};case 5:c.label++,o=e[1],e=[0];continue;case 7:e=c.ops.pop(),c.trys.pop();continue;default:if(a=c.trys,!(a=a.length>0&&a[a.length-1])&&(6===e[0]||2===e[0])){c=0;continue}if(3===e[0]&&(!a||e[1]>a[0]&&e[1]<a[3])){c.label=e[1];break}if(6===e[0]&&c.label<a[1]){c.label=a[1],a=e;break}if(a&&c.label<a[2]){c.label=a[2],c.ops.push(e);break}a[2]&&c.ops.pop(),c.trys.pop();continue}e=t.call(n,c)}catch(n){e=[6,n],o=0}finally{i=a=0}if(5&e[0])throw e[1];return{value:e[0]?e[1]:void 0,done:!0}}var i,o,a,u,c={label:0,sent:function(){if(1&a[0])throw a[1];return a[1]},trys:[],ops:[]};return u={next:e(0),throw:e(1),return:e(2)},"function"==typeof Symbol&&(u[Symbol.iterator]=function(){return this}),u},Qn=function(n,t){for(var e=0,r=t.length,i=n.length;e<r;e++,i++)n[i]=t[e];return n},Xn=function(){function n(n){this._appliedMiddleware=[];var t=n||{};if("object"!==Object(X.a)(t))throw new Error(""+bn);if(void 0===t.defaultScope)t.defaultScope=Z.Transient;else if(t.defaultScope!==Z.Singleton&&t.defaultScope!==Z.Transient&&t.defaultScope!==Z.Request)throw new Error(""+vn);if(void 0===t.autoBindInjectable)t.autoBindInjectable=!1;else if("boolean"!=typeof t.autoBindInjectable)throw new Error(""+wn);if(void 0===t.skipBaseClassChecks)t.skipBaseClassChecks=!1;else if("boolean"!=typeof t.skipBaseClassChecks)throw new Error(""+mn);this.options={autoBindInjectable:t.autoBindInjectable,defaultScope:t.defaultScope,skipBaseClassChecks:t.skipBaseClassChecks},this.id=r(),this._bindingDictionary=new Hn,this._snapshots=[],this._middleware=null,this.parent=null,this._metadataReader=new Tn}return n.merge=function(t,e){function r(n,t){n.traverse(function(n,e){e.forEach(function(n){t.add(n.serviceIdentifier,n.clone())})})}for(var i=[],o=2;o<arguments.length;o++)i[o-2]=arguments[o];var a=new n,u=Qn([t,e],i).map(function(n){return S(n)}),c=S(a);return u.forEach(function(n){r(n,c)}),a},n.prototype.load=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];for(var e=this._getContainerModuleHelpersFactory(),r=0,i=n;r<i.length;r++){var o=i[r],a=e(o.id);o.registry(a.bindFunction,a.unbindFunction,a.isboundFunction,a.rebindFunction)}},n.prototype.loadAsync=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];return zn(this,void 0,void 0,function(){var t,e,r,i,o;return $n(this,function(a){switch(a.label){case 0:t=this._getContainerModuleHelpersFactory(),e=0,r=n,a.label=1;case 1:return e<r.length?(i=r[e],o=t(i.id),[4,i.registry(o.bindFunction,o.unbindFunction,o.isboundFunction,o.rebindFunction)]):[3,4];case 2:a.sent(),a.label=3;case 3:return e++,[3,1];case 4:return[2]}})})},n.prototype.unload=function(){for(var n=this,t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var r=function(n){return function(t){return t.moduleId===n}};t.forEach(function(t){var e=r(t.id);n._bindingDictionary.removeByCondition(e)})},n.prototype.bind=function(n){var t=this.options.defaultScope||Z.Transient,e=new rn(n,t);return this._bindingDictionary.add(n,e),new Jn(e)},n.prototype.rebind=function(n){return this.unbind(n),this.bind(n)},n.prototype.unbind=function(n){try{this._bindingDictionary.remove(n)}catch(t){throw new Error("Could not unbind serviceIdentifier: "+o(n))}},n.prototype.unbindAll=function(){this._bindingDictionary=new Hn},n.prototype.isBound=function(n){var t=this._bindingDictionary.hasKey(n);return!t&&this.parent&&(t=this.parent.isBound(n)),t},n.prototype.isBoundNamed=function(n,t){return this.isBoundTagged(n,B,t)},n.prototype.isBoundTagged=function(n,t,e){var r=!1;if(this._bindingDictionary.hasKey(n)){var i=this._bindingDictionary.get(n),o=N(this,n,t,e);r=i.some(function(n){return n.constraint(o)})}return!r&&this.parent&&(r=this.parent.isBoundTagged(n,t,e)),r},n.prototype.snapshot=function(){this._snapshots.push(Yn.of(this._bindingDictionary.clone(),this._middleware))},n.prototype.restore=function(){var n=this._snapshots.pop();if(void 0===n)throw new Error("No snapshot available to restore.");this._bindingDictionary=n.bindings,this._middleware=n.middleware},n.prototype.createChild=function(t){var e=new n(t||this.options);return e.parent=this,e},n.prototype.applyMiddleware=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];this._appliedMiddleware=this._appliedMiddleware.concat(n);var e=this._middleware?this._middleware:this._planAndResolve();this._middleware=n.reduce(function(n,t){return t(n)},e)},n.prototype.applyCustomMetadataReader=function(n){this._metadataReader=n},n.prototype.get=function(n){return this._get(!1,!1,tn.Variable,n)},n.prototype.getTagged=function(n,t,e){return this._get(!1,!1,tn.Variable,n,t,e)},n.prototype.getNamed=function(n,t){return this.getTagged(n,B,t)},n.prototype.getAll=function(n){return this._get(!0,!0,tn.Variable,n)},n.prototype.getAllTagged=function(n,t,e){return this._get(!1,!0,tn.Variable,n,t,e)},n.prototype.getAllNamed=function(n,t){return this.getAllTagged(n,B,t)},n.prototype.resolve=function(n){var t=this.createChild();return t.bind(n).toSelf(),this._appliedMiddleware.forEach(function(n){t.applyMiddleware(n)}),t.get(n)},n.prototype._getContainerModuleHelpersFactory=function(){var n=this,t=function(n,t){n._binding.moduleId=t},e=function(e){return function(r){var i=n.bind.bind(n)(r);return t(i,e),i}},r=function(t){return function(t){n.unbind.bind(n)(t)}},i=function(t){return function(t){return n.isBound.bind(n)(t)}},o=function(e){return function(r){var i=n.rebind.bind(n)(r);return t(i,e),i}};return function(n){return{bindFunction:e(n),isboundFunction:i(),rebindFunction:o(n),unbindFunction:r()}}},n.prototype._get=function(n,t,e,r,i,o){var a=null,u={avoidConstraints:n,contextInterceptor:function(n){return n},isMultiInject:t,key:i,serviceIdentifier:r,targetType:e,value:o};if(this._middleware){if(void 0===(a=this._middleware(u))||null===a)throw new Error("Invalid return type in middleware. Middleware must return!")}else a=this._planAndResolve()(u);return a},n.prototype._planAndResolve=function(){var n=this;return function(t){var e=R(n._metadataReader,n,t.isMultiInject,t.targetType,t.serviceIdentifier,t.key,t.value,t.avoidConstraints);return k(e=t.contextInterceptor(e))}},n}(),Zn=function(){return function(n){this.id=r(),this.registry=n}}()},152:function(n,t,e){function r(n,t,e,i){return(r="undefined"!=typeof Reflect&&Reflect.set?Reflect.set:function(n,t,e,r){var i,u=Object(o.a)(n,t);if(u){if((i=Object.getOwnPropertyDescriptor(u,t)).set)return i.set.call(r,e),!0;if(!i.writable)return!1}if(i=Object.getOwnPropertyDescriptor(r,t)){if(!i.writable)return!1;i.value=e,Object.defineProperty(r,t,i)}else Object(a.a)(r,t,e);return!0})(n,t,e,i)}function i(n,t,e,i,o){if(!r(n,t,e,i||n)&&o)throw new Error("failed to set property");return e}e.d(t,"a",function(){return i});var o=e(70),a=e(24)},153:function(n,t,e){function r(n){return Object(i.a)(n)||Object(o.a)(n)||Object(a.a)(n)||Object(u.a)()}e.d(t,"a",function(){return r});var i=e(68),o=e(67),a=e(49),u=e(69)},19:function(t,e,r){function i(t){return(i="function"==typeof Symbol&&"symbol"==n(Symbol.iterator)?function(t){return void 0===t?"undefined":n(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":n(t)})(t)}r.d(e,"a",function(){return i})},21:function(n,t,e){function r(n,t){if(!(n instanceof t))throw new TypeError("Cannot call a class as a function")}e.d(t,"a",function(){return r})},22:function(n,t,e){function r(n,t){for(var e=0;e<t.length;e++){var r=t[e];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(n,r.key,r)}}function i(n,t,e){return t&&r(n.prototype,t),e&&r(n,e),Object.defineProperty(n,"prototype",{writable:!1}),n}e.d(t,"a",function(){return i})},24:function(n,t,e){function r(n,t,e){return t in n?Object.defineProperty(n,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):n[t]=e,n}e.d(t,"a",function(){return r})},26:function(n,t,e){function r(n){return(r=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)})(n)}e.d(t,"a",function(){return r})},29:function(n,t,e){function r(n){if(Array.isArray(n))return Object(a.a)(n)}function i(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function o(n){return r(n)||Object(u.a)(n)||Object(c.a)(n)||i()}e.d(t,"a",function(){return o});var a=e(61),u=e(67),c=e(49)},32:function(n,t,e){function r(n,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");n.prototype=Object.create(t&&t.prototype,{constructor:{value:n,writable:!0,configurable:!0}}),Object.defineProperty(n,"prototype",{writable:!1}),t&&Object(i.a)(n,t)}e.d(t,"a",function(){return r});var i=e(50)},33:function(n,t,e){function r(n,t){if(t&&("object"===Object(u.a)(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return Object(c.a)(n)}function i(n){var t=Object(a.a)();return function(){var e,i=Object(o.a)(n);if(t){var a=Object(o.a)(this).constructor;e=Reflect.construct(i,arguments,a)}else e=i.apply(this,arguments);return r(this,e)}}e.d(t,"a",function(){return i});var o=e(26),a=e(71),u=e(19),c=e(40)},35:function(n,t,e){function r(){return(r="undefined"!=typeof Reflect&&Reflect.get?Reflect.get.bind():function(n,t,e){var r=Object(i.a)(n,t);if(r){var o=Object.getOwnPropertyDescriptor(r,t);return o.get?o.get.call(arguments.length<3?n:e):o.value}}).apply(this,arguments)}e.d(t,"a",function(){return r});var i=e(70)},40:function(n,t,e){function r(n){if(void 0===n)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}e.d(t,"a",function(){return r})},49:function(n,t,e){function r(n,t){if(n){if("string"==typeof n)return Object(i.a)(n,t);var e=Object.prototype.toString.call(n).slice(8,-1);return"Object"===e&&n.constructor&&(e=n.constructor.name),"Map"===e||"Set"===e?Array.from(n):"Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?Object(i.a)(n,t):void 0}}e.d(t,"a",function(){return r});var i=e(61)},5:function(n,t,e){function r(n,t){var e=null==n?null:"undefined"!=typeof Symbol&&n[Symbol.iterator]||n["@@iterator"];if(null!=e){var r,i,o=[],a=!0,u=!1;try{for(e=e.call(n);!(a=(r=e.next()).done)&&(o.push(r.value),!t||o.length!==t);a=!0);}catch(n){u=!0,i=n}finally{try{a||null==e.return||e.return()}finally{if(u)throw i}}return o}}function i(n,t){return Object(o.a)(n)||r(n,t)||Object(a.a)(n,t)||Object(u.a)()}e.d(t,"a",function(){return i});var o=e(68),a=e(49),u=e(69)},50:function(n,t,e){function r(n,t){return(r=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,t){return n.__proto__=t,n})(n,t)}e.d(t,"a",function(){return r})},61:function(n,t,e){function r(n,t){(null==t||t>n.length)&&(t=n.length);for(var e=0,r=new Array(t);e<t;e++)r[e]=n[e];return r}e.d(t,"a",function(){return r})},67:function(n,t,e){function r(n){if("undefined"!=typeof Symbol&&null!=n[Symbol.iterator]||null!=n["@@iterator"])return Array.from(n)}e.d(t,"a",function(){return r})},68:function(n,t,e){function r(n){if(Array.isArray(n))return n}e.d(t,"a",function(){return r})},69:function(n,t,e){function r(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}e.d(t,"a",function(){return r})},70:function(n,t,e){function r(n,t){for(;!Object.prototype.hasOwnProperty.call(n,t)&&null!==(n=Object(i.a)(n)););return n}e.d(t,"a",function(){return r});var i=e(26)},71:function(n,t,e){function r(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(n){return!1}}e.d(t,"a",function(){return r})},77:function(t,e,r){(function(e){var r;r=function(){return this}();try{r=r||new Function("return this")()}catch(t){"object"===(void 0===e?"undefined":n(e))&&(r=e)}t.exports=r}).call(this,r(10).window)}}]);
},{isPage:false,isComponent:false,currentFile:'pages/union/component/unionActivity/vendors.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/api/APIs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.API_GATEWAY_DOMAIN="wxa.jd.com";
},{isPage:false,isComponent:false,currentFile:'pages/union/core/api/APIs.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/api/JDReport/JDReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},t=require("./unifyReoprtAdapter.js"),n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../npm_base/cookie/index"));wx.getSetting({success:function(e){console.log(e.authSetting["scope.userLocation"],"获取位置信息"),e.authSetting["scope.userLocation"]&&wx.getLocation({type:"gcj02",success:function(e){var n=e.latitude,o=void 0===n?"":n,i=e.longitude,r=void 0===i?"":i;try{t.logUtil.init().set({latitude:o,longitude:r}),console.log("子午线设置经纬度成功",o,r)}catch(e){console.log("子午线设置经纬度失败",e)}}})}});var o=function(){var e=t.logUtil.init(),o=0,i=getCurrentPages().length,r=getCurrentPages()[i-1]||null;if(r){var a=r&&r.pvTime||null;a&&(a.loadTime?o=a.loadTime/1e3:(a.end=Date.now(),a.loadTime=a.end-a.start,o=a.loadTime/1e3))}return e.set({siteId:"JA2019_5112348",account:n.get("jdpin")||"",loadtime:o,openid:n.get("wxapp_openid")||"",unionid:n.get("wq_unionid")||"",appid:"wx91d27dbf599dff74",sendByBatch:"1"}),e}();exports.default=e({},t.logUtil,{init:function(){return o}});
},{isPage:false,isComponent:false,currentFile:'pages/union/core/api/JDReport/JDReport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/api/JDReport/unifyReoprtAdapter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.logUtil=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./weixinAppReport.js"));!function(){try{var t=wx.getEnterOptionsSync();e.default.setAppData({wxapp_scene:t.scene,query:t.query})}catch(e){console.log(e)}}();exports.logUtil=e.default;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/api/JDReport/unifyReoprtAdapter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/api/JDReport/weixinAppReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";!function(){function t(e){e=e||"tr-"+l++,this.name=e,this.logCache=[],this.env=[],this.ext={},this.isReady=t.isWxDataReady,t.loggerList&&t.loggerList instanceof Array&&t.loggerList.push(this),t.isInitJda||(t.initJda(),t.isInitJda=!0)}function e(t){t&&j(t)&&(h.sendByBatch=t.h5_size&&1!=t.h5_size||t.h5_time&&1!=t.h5_time,v=t.h5_size?+t.h5_size:v,f=t.h5_time?1e3*t.h5_time:f)}function n(t,e){var n;for(n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(t[n],n)}function i(t,e){n(t,function(t,n){e[n]=t})}function x(t){var e,x,r,a={};for(i(t[0],a),e=0;e<t.length;++e)for(r=[],n(a,function(n,i){n!==t[e][i]&&r.push(i)}),x=0;x<r.length;++x)delete a[r[x]];return n(a,function(n,i){for(e=0;e<t.length;++e)delete t[e][i]}),a.data=t,a}function r(){var t=_(h.batchKey);if(t){var e,n=t.data;for(delete t.data,e=0;e<n.length;++e)i(t,n[e]);return n}return[]}var a,c={1e3:["direct","t_1000578828_xcx_1000_wxtd","xcx",""],1001:["direct","t_1000578828_xcx_1001_fxrk","xcx",""],1005:["weixin","t_1000578826_xcx_1005_fxss","xcx",""],1006:["weixin","t_1000578826_xcx_1006_fxss","xcx",""],1007:["weixin","t_1000578832_xcx_1007_drxxkp","xcx",""],1008:["weixin","t_1000578832_xcx_1008_qlxxkp","xcx",""],1010:["direct","t_1000578828_xcx_1010_scj","xcx",""],1011:["weixin","t_1000578833_xcx_1011_smewm","xcx",""],1012:["weixin","t_1000578833_xcx_1011_smewm","xcx",""],1013:["weixin","t_1000578833_xcx_1011_smewm","xcx",""],1014:["weixin","t_1000578827_xcx_1014_xcxmbxx","xcx",""],1017:["weixin","t_1000578829_xcx_1017_tyb","xcx",""],1019:["direct","t_1000578830_xcx_1019_qb","xcx",""],1020:["weixin","t_1000072662_xcx_1020_gzhjs","xcx",""],1022:["direct","t_1000578828_xcx_1022_zdrk","xcx",""],1023:["direct","t_1000578828_xcx_1023_zmtb","xcx",""],1024:["direct","t_1000578828_xcx_1024_xcxjs","xcx",""],1025:["weixin","t_1000578833_xcx_1025_smywm","xcx",""],1026:["weixin","t_1000578829_xcx_1026_fjxcx","xcx",""],1027:["weixin","t_1000578826_xcx_1027_dbss","xcx",""],1028:["direct","t_1000578836_xcx_1028_kqkb","xcx",""],1029:["direct","t_1000578836_xcx_1029_kqxq","xcx",""],1030:["weixin","t_1000578829_xcx_1030_zdhcs","xcx",""],1031:["weixin","t_1000578833_xcx_1025_smywm","xcx",""],1032:["weixin","t_1000578833_xcx_1025_smywm","xcx",""],1034:["weixin","t_1000578827_xcx_1034_zfwcxx","xcx",""],1035:["weixin","t_1000072662_xcx_1035_cdl","xcx",""],1036:["weixin","t_335139774_xcx_1036_appfxxx","xcx",""],1037:["weixin","t_1000578834_xcx_1037_xcxtz","xcx",""],1038:["weixin","t_1000578834_xcx_1038_xcxtz","xcx",""],1039:["weixin","t_1000578829_xcx_1039_yds","xcx",""],1042:["weixin","t_1000578826_xcx_1042_tjss","xcx",""],1043:["weixin","t_1000072662_xcx_1043_gzhxx","xcx",""],1044:["weixin","t_1000578832_xcx_1044_fxxxkp","xcx",""],1045:["weixin","t_1000578835_xcx_1045_pyq","xcx",""],1046:["weixin","t_1000578835_xcx_1046_xqy","xcx",""],1047:["weixin","t_1000578833_xcx_1047_smxcxm","xcx",""],1048:["weixin","t_1000578833_xcx_1047_smxcxm","xcx",""],1049:["weixin","t_1000578833_xcx_1047_smxcxm","xcx",""],1052:["direct","t_1000578836_xcx_1052_kqmdlb","xcx",""],1053:["weixin","t_1000578826_xcx_1053_sys","xcx",""],1054:["direct","t_1000578828_xcx_1054_dbss","xcx",""],1055:["weixin","t_1000578829_xcx_1055_h5hq","xcx",""],1056:["weixin","t_1000578829_xcx_1056_ylbf","xcx",""],1057:["direct","t_1000578830_xcx_1057_yxkxqy","xcx",""],1058:["weixin","t_1000072663_xcx_1058_gzhwz","xcx",""],1059:["weixin","t_1000578829_xcx_1059_yqy","xcx",""],1064:["weixin","t_1000578829_xcx_1064_wifilj","xcx",""],1067:["weixin","t_1000578835_xcx_1067_gzh","xcx",""],1068:["weixin","t_1000578835_xcx_1068_fjxcx","xcx",""],1069:["weixin","t_1000578829_xcx_1069_ydyy","xcx",""],1071:["direct","t_1000578830_xcx_1071_yxklby","xcx",""],1072:["weixin","t_1000578833_xcx_1072_ewmsk","xcx",""],1073:["weixin","t_1000578829_xcx_1073_kfxx","xcx",""],1074:["weixin","t_1000072663_xcx_1074_gzhxx","xcx",""],1077:["weixin","t_1000578829_xcx_1077_yzb","xcx",""],1078:["weixin","t_1000578829_xcx_1078_wifilj","xcx",""],1079:["weixin","t_1000578829_xcx_1079_yxzx","xcx",""],1081:["weixin","t_1000578829_xcx_1081_kfwzl","xcx",""],1082:["weixin","t_1000072663_xcx_1082_hhwzl","xcx",""],1084:["weixin","t_1000578835_xcx_1084_ysy","xcx",""],1088:["direct","t_1000578828_xcx_1088_hhxx","xcx",""],1089:["direct","t_1000578828_xcx_1089_ltkxl","xcx",""],1090:["direct","t_1000578828_xcx_1090_xcxcd","xcx",""],1091:["weixin","t_1000072663_xcx_1091_wzspkp","xcx",""],1092:["direct","t_1000578829_xcx_1092_csfwrk","xcx",""],1095:["weixin","t_1000578835_xcx_1095_xcxzj","xcx",""],1096:["direct","t_1000578828_xcx_1096_ltjl","xcx",""],1097:["weixin","t_1000578829_xcx_1097_zfqy","xcx",""],1099:["direct","t_1000578829_xcx_1099_cj","xcx",""],1100:["direct","t_1000578828_xcx_1100_hbfmxqy","xcx",""],1102:["weixin","t_1000072663_xcx_1102_fwyl","xcx",""],1103:["direct","t_1000578829_xcx_1103_fxwd","xcx",""],1104:["direct","t_1000578829_xcx_1104_xlwd","xcx",""],1106:["direct","t_1000578828_xcx_1106_xlss","xcx",""],1107:["direct","t_1000578828_xcx_1107_dyxx","xcx",""],1112:["direct","t_1000072660_17008_79","xcx",""],1113:["direct","t_1000578828_xcx_1113_azfyp","xcx",""],1114:["direct","t_1000578828_xcx_1114_azcbl","xcx",""],1119:["direct","t_1000578828_xcx_1119_qywxgzt","xcx",""],1120:["direct","t_1000578828_xcx_1120_qywxgrzl","xcx",""],1121:["weixin","t_1000578832_xcx_1121_qywxltjhk","xcx",""],1124:["weixin","t_1000578833_xcx_1124_smywym","xcx",""],1125:["weixin","t_1000578833_xcx_1124_smywym","xcx",""],1126:["weixin","t_1000578833_xcx_1124_smywym","xcx",""],1129:["weixin","t_1000578829_xcx_1129_pc","xcx",""],1131:["direct","t_1000578828_xcx_1131_fcdk","xcx",""],1133:["direct","t_1000578828_xcx_1133_yjsb","xcx",""],1135:["weixin","t_1000578829_xcx_1135_zcxtz","xcx",""],1150:["weixin","t_1000578833_xcx_1150_sspm","xcx",""],1152:["weixin","t_1000072663_xcx_1152_dyhspdkxcx","xcx",""],1153:["weixin","t_1000578833_xcx_1253_swjgy","xcx",""],1154:["weixin","t_1000578832_xcx_1154_pyqdy","xcx",""],1155:["weixin","t_1000578832_xcx_1155_pyqdytz","xcx",""],1157:["weixin","t_1000578832_xcx_1157_fqhhhk","xcx",""],1158:["weixin","t_1000578832_xcx_1158_qgjdkxcx","xcx",""],1167:["direct","t_1000578828_xcx_1167_bqtz","xcx",""],1168:["weixin","t_1000578828_xcx_1168_qqllq","xcx",""]},_=function(t){if(a&&h.own[t])return a.getStorage(t);var e="";try{e=wx.getStorageSync(t)}catch(t){}return e},s=function(t,e){if(a&&h.own[t])return a.setStorage(t,e);try{wx.setStorageSync(t,e)}catch(t){}},o=wx.request,d=wx.getSystemInfo,p=wx.getNetworkType,u=wx.onAppHide,h={jsVer:"WX2.1.5",jdaKey:"__jda",jddKey:"__jdd",jdvKey:"__jdv",jdvSceneKey:"__scene_jdv",rdJdvKey:"cookies",debugKey:"__debugId__",sysExtKey:"__sysExtKey__",customerInfoKey:"union_customerinfo",jdvTimeMS:864e5,customerInfoTime:86400,sessionTime:1800,referKey:"__refer",md5Salt:"5YT%aC89$22OI@pQ",batchKey:"zwx-stream-storage",reportStrategy:"zwx-report-strategy",sendByBatch:!1,own:{__jda:1,__jdd:1,__jdv:1,__refer:1,appid:1,jdwcx:1,jdzdm:1,union_customerinfo:1},addr:function(t){var e="https://neptune.jd.com/log/m";try{var n=getApp({allowDefault:!0});n&&n.globalRequestUrl&&(e=n.globalRequestUrl.replace(/\/*$/,"/neptune/log/m"))}catch(t){}return t?"https://luna.jd.com/debuglog/xapp":e}},l=0;t.loggerList=[],t.dependList={sysinfo:0,netType:0},t.isWxDataReady=!1,t.instance=!1,t.getInstance=function(){return t.instance||(t.instance=new t)},t.getMulInstance=function(e){return new t(e)},t.dataReady=function(e){if(!t.isWxDataReady){for(var n in t.dependList[e]=1,t.dependList)if(!t.dependList[n])return;t.isWxDataReady=!0,n=0;for(var i=t.loggerList.length;n<i;n++)t.loggerList[n].ready();delete t.loggerList}},(t.pr=t.prototype).ready=function(){this.isReady=!0;for(var t=this.logCache.length,e=0;e<t;e++)this.sendData.apply(this,this.logCache[e])},t.pr.sendData=function(e,n,i){var x;(x="pv"==n?this.initPvData(i):"cl"==n?this.initClickData(i,n):"cd"==n?this.initShoppingData(i):"od"==n?this.initOrderData(i):"sr"==n?this.initPageUnloadData(i):"ep"==n?this.initExposureData(i):i).tpc=e,x.report_ts=y()/1e3,x.token=t.md5(x.report_ts+h.md5Salt),x.data[0].typ=n,x.data[0].debugId=this.env[st]||"",this.logByPost(x,x.data[0])},t.pr.send=function(t,e,n){this.isReady?this.sendData.apply(this,arguments):this.logCache.push(arguments)},t.pr.request=function(t,e){var n=!!this.env[st],i="https://neptune.jd.com/log/m/v3?std="+t.std;o({url:e?i:h.addr(n)+"?std="+t.std,data:t,method:"POST",header:{"content-type":"application/json"},success:function(t){}})},t.pr.exports=function(){var t=this;return{set:function(e){t.setData(e)},setCommon:function(e){t.setData(e,!0)},pv:function(e){t.lastPvTime&&y()-t.lastPvTime<100||(t.lastPvTime=y(),t.setData(e),t.setupPageview(!0),t.send("wx_app.000000","pv",e))},click:function(e){t.send("wx_app.000001","cl",e)},exposure:function(e){t.send("wx_app.000005","ep",e)},autoClick:function(e){var n,i=e.target.dataset,x=e.currentTarget.dataset;if(i&&i.eid?n=i:x&&x.eid&&(n=x),n){var r={eid:n.eid,elevel:n.elevel,eparam:n.eparam,pname:n.pname,pparam:n.pparam,target:n.target,event:e};t.send("wx_app.000001","cl",r)}},addToCart:function(e){t.send("wx_app.000002","cd",e)},order:function(e){t.send("wx_app.000003","od",e)},pageUnload:function(e){t.send("wx_app.000004","sr",e)},getSeries:function(){return t.env[J]||(t.setupPageview(),t.env[J]=!0),JSON.stringify(t.getSeriesData())},urlAddSeries:function(t){var e=(t||"").indexOf("#"),n="wxappSeries="+encodeURIComponent(this.getSeries());return-1<e?e===t.length-1?t+n:t+"&"+n:t+"#"+n},setMParam:function(e){return t.setMParam(e)},getJda:function(){return _(h.jdaKey)},getJdv:function(){return _(h.jdvKey)},getStorage:function(t){return _(t)},setStorage:function(t,e){return s(t,e)},setJdv:function(t){return t&&5===t.split("|").length&&s(h.jdvKey,t+"|"+y())}}};var f=1e3,v=10,m=null,g={num:"numberOut",time:"timeOut",pageHide:"pageHide"};t.pr.batchSend=function(e,n){try{if(e.length){s(h.batchKey,null);var i=x(e);i.batch_report_type=n,i.report_ts=y()/1e3,i.token=t.md5(i.report_ts+h.md5Salt),this.request(i,!0)}}catch(e){}},t.pr.logByPost=function(t,e){var n=this;if(!this.env[st]&&h.sendByBatch)try{m||(!function t(e,n){var i=2e3+(1e3*Math.random()<<0),x=f+(100*Math.random()<<0);m=setTimeout(function(){try{n.batchSend(r(),g.time),t(!1,n)}catch(t){}},e?i:x)}(!0,n),u(function(){!function(t){try{clearTimeout(m),m=null,n.batchSend(r(),t)}catch(t){}}(g.pageHide)}));var a={};delete t.report_ts,delete t.token,delete t.data,i(t,a),i(e,a);var c=r().concat(a);c.length>=v?this.batchSend(c,g.num):s(h.batchKey,x(c))}catch(t){}else this.request(t)},function(e){function n(t){return a(c(r(t),8*t.length))}function i(t){for(var e,n=h?"0123456789ABCDEF":"0123456789abcdef",i="",x=0;x<t.length;x++)e=t.charCodeAt(x),i+=n.charAt(e>>>4&15)+n.charAt(15&e);return i}function x(t){for(var e,n,i="",x=-1;++x<t.length;)e=t.charCodeAt(x),n=x+1<t.length?t.charCodeAt(x+1):0,55296<=e&&e<=56319&&56320<=n&&n<=57343&&(e=65536+((1023&e)<<10)+(1023&n),x++),e<=127?i+=String.fromCharCode(e):e<=2047?i+=String.fromCharCode(192|e>>>6&31,128|63&e):e<=65535?i+=String.fromCharCode(224|e>>>12&15,128|e>>>6&63,128|63&e):e<=2097151&&(i+=String.fromCharCode(240|e>>>18&7,128|e>>>12&63,128|e>>>6&63,128|63&e));return i}function r(t){var e,n=Array(t.length>>2);for(e=0;e<n.length;e++)n[e]=0;for(e=0;e<8*t.length;e+=8)n[e>>5]|=(255&t.charCodeAt(e/8))<<e%32;return n}function a(t){for(var e="",n=0;n<32*t.length;n+=8)e+=String.fromCharCode(t[n>>5]>>>n%32&255);return e}function c(t,e){t[e>>5]|=128<<e%32,t[14+(e+64>>>9<<4)]=e;for(var n=1732584193,i=-271733879,x=-1732584194,r=271733878,a=0;a<t.length;a+=16){var c=n,_=i,h=x,l=r;i=p(i=p(i=p(i=p(i=d(i=d(i=d(i=d(i=o(i=o(i=o(i=o(i=s(i=s(i=s(i=s(i,x=s(x,r=s(r,n=s(n,i,x,r,t[a+0],7,-680876936),i,x,t[a+1],12,-389564586),n,i,t[a+2],17,606105819),r,n,t[a+3],22,-1044525330),x=s(x,r=s(r,n=s(n,i,x,r,t[a+4],7,-176418897),i,x,t[a+5],12,1200080426),n,i,t[a+6],17,-1473231341),r,n,t[a+7],22,-45705983),x=s(x,r=s(r,n=s(n,i,x,r,t[a+8],7,1770035416),i,x,t[a+9],12,-1958414417),n,i,t[a+10],17,-42063),r,n,t[a+11],22,-1990404162),x=s(x,r=s(r,n=s(n,i,x,r,t[a+12],7,1804603682),i,x,t[a+13],12,-40341101),n,i,t[a+14],17,-1502002290),r,n,t[a+15],22,1236535329),x=o(x,r=o(r,n=o(n,i,x,r,t[a+1],5,-165796510),i,x,t[a+6],9,-1069501632),n,i,t[a+11],14,643717713),r,n,t[a+0],20,-373897302),x=o(x,r=o(r,n=o(n,i,x,r,t[a+5],5,-701558691),i,x,t[a+10],9,38016083),n,i,t[a+15],14,-660478335),r,n,t[a+4],20,-405537848),x=o(x,r=o(r,n=o(n,i,x,r,t[a+9],5,568446438),i,x,t[a+14],9,-1019803690),n,i,t[a+3],14,-187363961),r,n,t[a+8],20,1163531501),x=o(x,r=o(r,n=o(n,i,x,r,t[a+13],5,-1444681467),i,x,t[a+2],9,-51403784),n,i,t[a+7],14,1735328473),r,n,t[a+12],20,-1926607734),x=d(x,r=d(r,n=d(n,i,x,r,t[a+5],4,-378558),i,x,t[a+8],11,-2022574463),n,i,t[a+11],16,1839030562),r,n,t[a+14],23,-35309556),x=d(x,r=d(r,n=d(n,i,x,r,t[a+1],4,-1530992060),i,x,t[a+4],11,1272893353),n,i,t[a+7],16,-155497632),r,n,t[a+10],23,-1094730640),x=d(x,r=d(r,n=d(n,i,x,r,t[a+13],4,681279174),i,x,t[a+0],11,-358537222),n,i,t[a+3],16,-722521979),r,n,t[a+6],23,76029189),x=d(x,r=d(r,n=d(n,i,x,r,t[a+9],4,-640364487),i,x,t[a+12],11,-421815835),n,i,t[a+15],16,530742520),r,n,t[a+2],23,-995338651),x=p(x,r=p(r,n=p(n,i,x,r,t[a+0],6,-198630844),i,x,t[a+7],10,1126891415),n,i,t[a+14],15,-1416354905),r,n,t[a+5],21,-57434055),x=p(x,r=p(r,n=p(n,i,x,r,t[a+12],6,1700485571),i,x,t[a+3],10,-1894986606),n,i,t[a+10],15,-1051523),r,n,t[a+1],21,-2054922799),x=p(x,r=p(r,n=p(n,i,x,r,t[a+8],6,1873313359),i,x,t[a+15],10,-30611744),n,i,t[a+6],15,-1560198380),r,n,t[a+13],21,1309151649),x=p(x,r=p(r,n=p(n,i,x,r,t[a+4],6,-145523070),i,x,t[a+11],10,-1120210379),n,i,t[a+2],15,718787259),r,n,t[a+9],21,-343485551),n=u(n,c),i=u(i,_),x=u(x,h),r=u(r,l)}return Array(n,i,x,r)}function _(t,e,n,i,x,r){return u((a=u(u(e,t),u(i,r)))<<(c=x)|a>>>32-c,n);var a,c}function s(t,e,n,i,x,r,a){return _(e&n|~e&i,t,e,x,r,a)}function o(t,e,n,i,x,r,a){return _(e&i|n&~i,t,e,x,r,a)}function d(t,e,n,i,x,r,a){return _(e^n^i,t,e,x,r,a)}function p(t,e,n,i,x,r,a){return _(n^(e|~i),t,e,x,r,a)}function u(t,e){var n=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(n>>16)<<16|65535&n}var h=0;t.md5=function(t){return i(n(x(t)))}}();var y=function(){return(new Date).getTime()},w=function(){return y()+""+parseInt(2147483647*Math.random())},j=function(t){return"[object Object]"=={}.toString.call(t)},D=function(t,e){if(j(t)&&j(e))for(var n in e)t[n]=e[n]},S=function(t){var e=[];if(j(t))for(var n in t)"m_param"!==n&&e.push(n+"="+t[n]);return e.join("&")},k=function(t){if(j(t))for(var e in t)return!1;return!0},b=0,P=b++,K=b++,C=b++,I=b++,q=b++,z=b++,R=b++,A=b++,T=b++,U=b++,J=b++,L=b++,E=b++,M=b++,O=b++,B=b++,W=b++,H=b++,N=b++,X=b++,V=b++,$=b++,F=b++,Y=b++,G=b++,Q=b++,Z=b++,tt=b++,et=b++,nt=b++,it=b++,xt=b++,rt=b++,at=b++,ct=b++,_t=b++,st=b++,ot=b++,dt=b++,pt=b++;t.pr.getData=function(t){for(var e={},n=0,i=t.length;n<i;n++){var x=t[n];e[x[0]]=this.env[x[1]]||""}return e};var ut,ht=null,lt=function(t,e,n,i){var x=(t||"").split("|"),r="",a="",_="",s="",o=!0;6<=x.length&&e-x[5]<=h.jdvTimeMS&&(r=x[1],a=x[2],_=x[3],s=x[4],o=!1);var d=k(n[B])?n[N]:n[B],p=[];if(i&&ht&&c[ht]){var u=c[ht];p[0]=u[0],p[1]=encodeURIComponent(u[1]),p[2]=encodeURIComponent(u[2])||"none",p[3]=encodeURIComponent(u[3])||"-",ht=null}d&&d.utm_source&&(p[0]=encodeURIComponent(d.utm_source),p[1]=encodeURIComponent(d.utm_campaign||"")||a,p[2]=encodeURIComponent(d.utm_medium||"")||_,p[3]=encodeURIComponent(d.utm_term||"")||s,s=p[3],o=!0);var l=!1;0<p.length&&"direct"!=p[0]?l=(p[0]!==r||p[1]!==a||p[2]!==_)&&"referral"!==p[2]:0<p.length&&"direct"==p[0]&&("direct"===r||!r)&&(l=p[1]!==a||p[2]!==_||p[3]!==s);var f="";return l&&(r=p[0]||r,a=p[1]||a,_=p[2]||_,s=p[3]||s),(o||l)&&(f=[1,r||"direct",a||"-",_||"none",s||"-",e].join("|")),i||(n[U]=n[U]||l),f};t.pr.getPname=function(t){return(t=t||{}).pname||this.env[V]||this.env[M]||this.env[W]||""},t.pr.getPparam=function(t){return(t=t||{}).pparam||this.env[$]||this.env[O]||this.env[H]||""},t.pr.getUrl=function(){return this.env[M]||this.env[W]||""},t.pr.getUrlParam=function(){return this.env[O]||this.env[H]||""},t.pr.setupPageview=function(e){var n,i,x,r=this.env,a=y(),c=parseInt(a/1e3),o=_(h.jdaKey),d=_(h.jddKey),p=_(h.jdvKey),u=_(h.jdvSceneKey),l=_(h.debugKey);r[L]=!0;try{var f=(ut=getCurrentPages())[ut.length-1];r[W]=f.route||f.__route__||"";var v=j(f.options)?f.options:{};r[H]=S(v)||"",r[N]=v,this.setMParam((this.env[B]||{}).m_param||v.m_param)}catch(e){}r[U]=!1,n=c,i=r,1<(x=(d||"").split(".")).length?i[U]=i[U]||1*x[1]+h.sessionTime<n:i[U]=!0;var m,g,D,b,P,J,E,M,O,X,V,$,Q,Z,tt=lt(p,a,r),xt=lt(u,a,r,!0),rt=(X=c,V=r,$=e,Q=(d||"").split("."),(Z=1)<Q.length?(V[U]=V[U]||1*Q[1]+h.sessionTime<X,Z=(V[U]?1:$?1*Q[0]+1:1*Q[0])||1):V[U]=!0,(V[z]=Z)+"."+X),at=(m=c,g=r,E=(o||"").split("."),O=M=1,5<E.length?(M=E[0]||M,D=E[1]||w(),b=E[2]||m,g[U]?(P=E[4]||m,J=m,O=1*E[5]+1||1):(P=E[3]||m,J=E[4]||m,O=1*E[5]||1)):(D=w(),b=P=J=m,O=1),[g[ct]=M,g[K]=D,g[C]=b,g[I]=P,g[q]=J,g[R]=O].join("."));s(h.jddKey,rt),s(h.jdaKey,at),tt&&s(h.jdvKey,tt),xt&&s(h.jdvSceneKey,xt),r[A]=tt||p,r[T]=xt||u,t.setAppData(),function(t){if(t[_t]&&t[_t].pv_sid&&t[_t].pv_seq){var e=1*t[_t].pv_sid,n=1*t[_t].pv_seq;99999999<e||(e>t[R]||e==t[R]&&n>=t[z])&&(t[R]=e,t[z]=n+1)}}(r);var ot,dt,pt=function(t,e,n){var i=k(n[B])?n[N]:n[B],x="",r="";if(i&&i.customerinfo)x=i.customerinfo,r=e;else{var a=t instanceof Array?t:[];2==a.length&&e-a[1]<h.customerInfoTime&&(x=a[0],r=a[1])}return(n[it]=x)?[x,r]:[]}(_(h.customerInfoKey),c,r);s(h.customerInfoKey,pt),ot=this.env,(dt=_("jdwcx")||_("jdzdm"))&&(dt.unionid&&(ot[et]=dt.unionid),dt.wxversion&&(ot[nt]=dt.wxversion));try{f=(ut=getCurrentPages())[ut.length-1];var ut,ht=j(f.options)?f.options:{},ft=decodeURIComponent(ht.scene),vt=new RegExp("(^|&)"+h.debugKey+"=([^&]*)(&|$)"),mt=ft.match(vt),gt=ht[h.debugKey];null!=mt&&(gt=mt[2]),gt?(s(h.debugKey,gt),l=gt):r[U]&&(s(h.debugKey,""),l=""),r[st]=l}catch(e){}if(r[U])r[F]="",r[Y]="",r[G]="";else{var yt=_(h.referKey);r[F]=yt[0],r[Y]=yt[1],r[G]=yt[2]}s(h.referKey,[this.getUrl(),this.getUrlParam(),""])},t.pr.initMulcommonData=function(){var e=t.instance&&t.instance.env||[],n={account:Q,siteId:P,appid:Z,openid:tt,unionid:et};for(var i in n)this.env[n[i]]=this.env[n[i]]||e[n[i]]},t.pr.initPvData=function(t){this.pageLoadTime=y(),this.maxClickDeep=0,t=t||{};var e=this.baseEnv(),n=e.data[0];return n.page_id=this.env[X]||"",n.pname=this.getPname(t),n.pparam=this.getPparam(t),n.sku=this.env[xt]||"",n.shp=this.env[rt]||"",n.tit=this.env[E]||"",n.ldt=this.env[at]||"",n.ma_et_refer=this.env[G]||"",D(n.ext,t.ext),e},t.pr.initClickData=function(t,e){var n,i=this.baseEnv(),x=i.data[0];if(x.eid=t.eid||"",x.eparam=t.eparam||"",x.elevel=t.elevel||"",x.page_id=t.pageId||this.env[X]||"",x.pname=this.getPname(t),x.pparam=this.getPparam(t),x.tar=t.target||"",x.x=0,x.y=0,n=t.event,j(n)&&n.type&&n.target){var r=t.event,a=r.touches;if((!a||a.length<1)&&(a=r.changedTouches),a&&0<a.length){x.x=parseInt(a[0].pageX);var c=parseInt(a[0].pageY);(x.y=c)>this.maxClickDeep&&(this.maxClickDeep=c)}}if(D(x.ext,t.ext),"cl"===e){var o=_(h.referKey)||[];s(h.referKey,[o[0],o[1],x.eid])}return i},t.pr.initExposureData=t.pr.initClickData,t.pr.initShoppingData=function(t){var e=this.baseEnv(),n=e.data[0];return n.eid=t.eid||"",n.eparam=t.eparam||"",n.elevel=t.elevel||"",n.page_id=t.pageId||this.env[X]||"",n.pname=this.getPname(t),n.pparam=this.getPparam(t),n.sku_list=t.shoppingList?JSON.stringify(t.shoppingList):"",D(n.ext,t.ext),e},t.pr.initOrderData=function(t){var e=this.baseEnv(),n=e.data[0];return n.eid=t.eid||"",n.eparam=t.eparam||"",n.elevel=t.elevel||"",n.page_id=t.pageId||this.env[X]||"",n.pname=this.getPname(t),n.pparam=this.getPparam(t),n.sku_list=t.orderList?JSON.stringify(t.orderList):"",n.order_total_fee=t.total||0,n.sale_ord_id=t.orderid||"",D(n.ext,t.ext),e},t.pr.initPageUnloadData=function(t){var e=((y()-this.pageLoadTime)/1e3).toFixed(3),n=this.baseEnv(),i=n.data[0];return t=t||{},i.page_id=t.pageId||this.env[X]||"",i.pname=this.getPname(t),i.pparam=this.getPparam(t),i.alive_seconds=e,i.click_deep=this.maxClickDeep,D(i.ext,t.ext),n},t.pr.initStrategy=function(t){var n=_(h.reportStrategy);o({url:"https://policy.jd.com/m/log/v2?key=x&item="+t+"&v="+(n&&n.v),method:"GET",header:{"content-type":"application/json"},success:function(t){t&&t.data&&("1"===t.data.code&&e(n),"0"===t.data.code&&(s(h.reportStrategy,t.data),e(t.data)))}})},ut=t.wxDat={},d({success:function(t){t&&(ut.dvc=t.model,ut.pixelRatio=(t.pixelRatio||"")+"",ut.scr=parseInt(t.windowWidth)+"x"+parseInt(t.windowHeight),ut.lang=t.language,ut.wxver=t.version,ut.sdkver=t.SDKVersion||"")},complete:function(){t.dataReady("sysinfo")}}),p({success:function(t){t&&(ut.net=t.networkType)},complete:function(){t.dataReady("netType")}}),t.pr.setData=function(e,n){e=j(e)?e:{};var i=j(e.urlParam)?e.urlParam:{},x={skuid:[xt],shopid:[rt],title:[E],loadtime:[at],url:[M],urlParam:[O,S],pname:[V],pparam:[$],pageId:[X]},r={account:[Q],siteId:[P],appid:[Z],openid:[tt],unionid:[et],sendByBatch:[ot],latitude:[dt],longitude:[pt]};for(var a in r){var c=r[a];this.env[c[0]]=e[a]?c[1]?c[1](e[a]):e[a]:this.env[c[0]]||"",delete e[a]}if(!n){for(var a in this.ext={},this.env[B]=i,this.setMParam(i.m_param),x)c=x[a],this.env[c[0]]=e[a]?c[1]?c[1](e[a]):e[a]:"",delete e[a];for(var a in e)"ext"!==a&&(this.ext[a]=e[a]);this.env[Z]||(this.env[Z]=_("appid")),this.env[ot]&&this.env[P]&&!t.isStrategyReady&&(t.isStrategyReady=!0,this.initStrategy(this.env[P]))}},t.appDat={},t.setAppData=function(e){try{var n={},i=_(h.sysExtKey);for(var x in D(n,i),D(n,e),n)t.appDat[x]=n[x];s(h.sysExtKey,n)}catch(e){}},t.clearAppData=function(){t.appDat={},function(t){try{wx.removeStorageSync(t)}catch(t){}}(h.sysExtKey)},t.scene=null,t.setScene=function(e){ht=t.scene=e},t.pr.setMParam=function(t){try{var e=JSON.parse(t);this.env[_t]=j(e)?e:{}}catch(t){this.env[_t]={}}},t.pr.baseEnv=function(){this===t.instance?this.env[L]||this.setupPageview():this.initCommon||(this.initMulcommonData(),this.initCommon=!0);var e=this.env,n=t.wxDat,i={cli:"wx-app",std:e[P]||"WXAPP-JA2016-1",uuid:e[K]||"",scr:n.scr||"",dvc:n.dvc||"",lang:n.lang||"",appkey:e[nt]||"",appid:e[Z]||"",openid:e[tt]||"",unionid:e[et]||"",gender:n.gender||"",city:n.city||"",province:n.province||"",country:n.country||"",wxver:n.wxver||"",data:[]},x=[["realUrl",W],["realParam",H],["ref",F],["rpr",Y],["seq",z],["vts",R],["pin",Q],["fst",C],["pst",I],["vct",q],["lat",dt],["lon",pt]],r=this.getData(x);return r.jsver=h.jsVer,r.net=n.net||"",r.speed=n.speed||"",r.accuracy=n.accuracy||"",r.pixelRatio=n.pixelRatio||"",r.jdv=e[A]||"",r.customerInfo=e[it]||"",r.ctp=this.getUrl(),r.par=this.getUrlParam(),r.unpl=_("unpl")||"",r.scene=t.scene||"",r.sdkver=n.sdkver||"","JA2019_5112348"===e[P]&&(r.rdJdv=function(){var t="",e=_(h.rdJdvKey);if(e&&e._expire>Date.now()){var n=e._data&&e._data[h.jdvKey];n&&new Date(n.expires)>new Date&&(t=n?n.value:"")}return t}()),r.ext={sceneJdv:e[T]||""},r.std_param=t.appDat,D(r.ext,this.ext),D(r.ext,t.appDat),i.data.push(r),i},t.pr.getSeriesData=function(){var t=this.env,e={uuid:t[K]||"",std:t[P]||"WXAPP-JA2016-1",seq:t[z],vts:t[R]};return t[nt]&&(e.appkey=t[nt]),t[Z]&&(e.appid=t[Z]),t[st]&&(e.debugId=t[st]),e},t.initJda=function(){var t=_(h.jdaKey);if(!t){var e=y();t=[1,w(),e,e,e,0].join("."),s(h.jdaKey,t)}return t},module.exports={init:function(e){return t.getInstance().exports()},instance:function(e){return t.getMulInstance(e).exports()},usePlugin:function(t){if(t)try{a=requirePlugin(t)}catch(t){}},setAppData:function(e){t.setAppData(e)},clearAppData:function(){t.clearAppData()},setScene:function(e){t.setScene(e)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/union/core/api/JDReport/weixinAppReport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/bases/globalPPMSConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(){return new Promise(function(o){(0,e.getMultiPPMS)(a).then(function(e){e&&0!==Object.keys(e).length?(t.setItem(n,e,{expire:"365d"}),getApp({allowDefault:!0}).__global_ppms_data=e,o(e)):t.getItem(n).then(function(e){getApp({allowDefault:!0}).__global_ppms_data=e,o(e)})}).catch(function(){})})};var e=require("../common/biz"),t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../npm_base/storage/index")),a=[];a.push("lwxzah8n4q0coa4doowtf");var n="__global_ppms_cache_data";
},{isPage:false,isComponent:false,currentFile:'pages/union/core/bases/globalPPMSConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/bases/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){return e?/^\/?(http:\/\/wq.jd.com\/wxapp\/)?pages\/h5(_wv)?\/([\w]+\/)?index(\?|$)/.test(t):/^\/?pages\/h5(_wv)?\/([\w]+\/)?index\/?$/.test(t)}function e(t){return/pro\.m\.jd.com\/mini\//.test(t)&&i.ttt}function r(t){try{return decodeURIComponent(t)}catch(e){return t}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isH5Webview=t,exports.chooseH5Webview=function(n){var c=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=n;if(Array.isArray(n)&&(o=n[0]),!o)return o;var s=i.h5||"",a=c.__mcwvt;if(t(o))o=c.url||r(c.encode_url);else if(0==="/pages".indexOf(o))return o;if(e(o))a="ttt";else if(!a){var u=o.match(/(\?|&)__mcwvt=([^&#]*)(#|&|$)/);u&&u[2]&&(a=u[2])}return i[a]&&(s="_wv/"+i[a]),"/pages/h5"+s+"/index"};var i={act:"act",ptcx:"ptcx",mjcx:"mjcx",hdcp:"hdcp",mjgj:"mjgj",sjcp:"sjcp",ywyy:"ywyy",sns:"sns",promote:"promote",cube:"cube",activity:"activity",events:"events",ttt:"ttt"};(0,function(t){return t&&t.__esModule?t:{default:t}}(require("./globalPPMSConfig")).default)().then(function(t){if(t){var e="";if((e=t.lwxzah8n4q0coa4doowtf)&&e[0]){(e=e[0]).discard&&e.discard.split(";").forEach(function(t){if(t&&(t=t.split("-"))&&t[0]&&i[t[0].trim()]){var e="";t[1]&&i[t[1].trim()]&&(e=t[1].trim()),i[t[0].trim()]=e}});var r=e.h5;r&&i[r]&&(i.h5="_wv/"+r)}}});
},{isPage:false,isComponent:false,currentFile:'pages/union/core/bases/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/base64/base64.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.base64decode=exports.base64encode=void 0;var e=require("../../npm_base/base64/index");exports.base64encode=e.encode,exports.base64decode=e.decode;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/base64/base64.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/biz.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getMultiPPMS=void 0;var e=require("./request/request");exports.getMultiPPMS=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!Array.isArray(t)||!t.length)return Promise.resolve({});var r={},n="https://wqs.jd.com/j/="+t.map(function(e){var t="/data/ppms/js/ppms.pagev"+e+".json";return r[t]=e,t}).join(",");return new Promise(function(o,i){e.request.get({url:n}).then(function(e){var n={};(e.body.files||[]).forEach(function(e){var t=r[e.filename];t&&(n[t]=e.content&&e.content.data||[])});var i=[];t.forEach(function(e){n[e]||(n[e]=[],i.push(e))}),o(n)},function(e){i(e)})})};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/biz.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/cookie-v2/cookie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var o={};return Object.keys(e).forEach(function(t){var r=e[t];if("string"!=typeof r&&"number"!=typeof r)console.warn("setCookie fastFormat error 非法value",r);else{var i={};i.key=t,i.value=r,o[t]=i}}),o}function o(e){function o(e){r=!0}var t={},r=!1;if(Object.keys(e).forEach(function(r){var i=e[r];if(r.match(/\./))return o();if(void 0===i.value)return o();i.decode&&(i.value=decodeURIComponent(i.value));var n={};n.key=r,n.value=i.value,n.expires=i.expires,n.maxAge=i.maxAge,t[r]=n}),!r)return t}function t(t){var r=[];if(!t||!t.data)return console.error("setCookie 参数错误:没有数据");var i=void 0;return(i=t.defaultExpires?e(t.data):o(t.data))?(Object.keys(i).forEach(function(e){var o=i[e],t=o.key,n=o.value,s=o.expires,a=o.maxAge;r.push({name:t,value:n,options:{expires:s,maxAge:a}})}),r):(console.error("setCookie数据错误,数据不合法"),[])}function r(e){return e?f.get(e):f.getCookieStr()}function i(e,o){var r=t(e);o?c(r,e.cb):r.length&&f.setCookies(r,e.cb)}function n(e){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};if((0,p.isPlainObject)(e))return i(Object.assign(e,{cb:o}));if(Array.isArray(e)){var r=[];e.forEach(function(e){var o=t(e);o.length&&(r=r.concat(o))}),r.length&&f.setCookies(r,o)}}function s(e){f.del(e)}function a(e,o,t){f.set(e,o,t),u()}function u(){v.default.init().setCommon({account:f.get("jdpin")||"",openid:f.get("wxapp_openid")||"",unionid:f.get("wq_unionid")||""})}function c(e,o){f.setCookies(e,o),u()}Object.defineProperty(exports,"__esModule",{value:!0}),exports.setLoginCookies=exports.setLoginCookie=exports.removeCookie=exports.setCookies=exports.setCookie=exports.getCookie=void 0;var f=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}(require("../../npm_base/cookie/index")),p=require("../../npm_base/object/index"),v=function(e){return e&&e.__esModule?e:{default:e}}(require("../../api/JDReport/weixinAppReport")),k={getCookie:r,setCookie:i,setCookies:n,removeCookie:s,setLoginCookie:a,setLoginCookies:c};exports.default=k,exports.getCookie=r,exports.setCookie=i,exports.setCookies=n,exports.removeCookie=s,exports.setLoginCookie=a,exports.setLoginCookies=c;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/cookie-v2/cookie.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/fe_report/drasdk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r,e){var t={};for(var o in r)e.indexOf(o)>=0||Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o]);return t}function e(r){try{a.init({appid:r,debug:!1,type:"weapp",selfMap:JSON.stringify(p.default)})}catch(r){}}function t(r){if(!r)return null;if(0===Object.keys(r).length)return null;for(var e={},t=Object.keys(r)||[],o=0;o<t.length;o++)e[t[o]]={v:String("object"===n(r[t[o]])?JSON.stringify(r[t[o]]):r[t[o]]).slice(0,200)};return e}function o(r){var e=r||(0,u.getCurrentPageRoute)();return p.default[""+e]?p.default[""+e]:null}Object.defineProperty(exports,"__esModule",{value:!0}),exports.draCustomPerfReport=exports.draCustomInitReport=exports.draCustomErrorReport=exports.draPerf=exports.draLog=exports.draError=exports.initDraSDK=void 0;var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(r){return typeof r}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},a=function(r){if(r&&r.__esModule)return r;var e={};if(null!=r)for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t]);return e.default=r,e}(require("../../libs/drasdk.min.js")),p=function(r){return r&&r.__esModule?r:{default:r}}(require("./reportConfig.js")),u=require("../utils.js");e("wx91d27dbf599dff74"),console.log("烛龙上报初始化啦啦啦");var s=a.performance;exports.initDraSDK=e,exports.draError=function(r,e){try{a.report({code:r,message:e})}catch(r){}},exports.draLog=function(r,e,t,o){try{a.log({bizId:r,opId:e,result:t,logInfo:o})}catch(r){}},exports.draPerf=s,exports.draCustomErrorReport=function(e){var n=e.opId,p=r(e,["opId"]);try{var u=o(p.path||"");if(!u)return console.error("获取页面配置信息失败~请至烛龙平台申请"),!1;var s={bizId:u.bizId,pageId:u.pageId,opId:n,result:-1};p.message&&(s.logInfo=p.message,delete p.message),p.path&&(s.path=p.path),"number"!=typeof p.result&&"string"!=typeof p.result||(s.result=p.result,delete p.result);var i=t(p);i&&(s.pMap=i),a.upGradeLog(s)}catch(r){console.error(r)}},exports.draCustomInitReport=function(r){var e=r.opId,t=r.path;try{var n=o(t||"");if(!n)return console.error("获取页面配置信息失败~请至烛龙平台申请"),!1;var p={bizId:n.bizId,pageId:n.pageId,opId:e};t&&(p.path=t),a.upGradeInit(p)}catch(r){console.error(r)}},exports.draCustomPerfReport=function(r){if(r&&r.path)try{return void a.triggerSelfPerformance(r)}catch(r){console.error("自定义性能耗时必须传入当前路径path")}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/fe_report/drasdk.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/fe_report/reportConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={"pages/union/proxy/proxy":{bizId:"43",pageId:"1"}};module.exports=e;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/fe_report/reportConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/finger-report/fm.min-1.1.2.6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return new Promise(function(e,n){m.getSystemInfo({success:function(n){g({vlv:n.SDKVersion,ve:n.version||"",fs:n.fontSizeSetting||-1,la:n.language||"",br:n.brand||"",mo:n.model||"",pr:n.pixelRatio||-1,pl:n.platform||"",sh:n.screenHeight||"",sw:n.screenWidth||"",sbh:n.statusBarHeight||"",sy:n.system||"",wh:n.windowHeight||"",ww:n.windowWidth||"",bl:n.benchmarkLevel||""},t),e()},fail:function(t){n(t)},complete:function(){}})})}function e(t){return new Promise(function(e,n){m.getScreenBrightness({success:function(n){g({sbr:n.value},t),e()},fail:function(t){n(t)},complete:function(){}})})}function n(t){return new Promise(function(e,n){m.getNetworkType({success:function(n){g({nt:n.networkType||""},t),e()},fail:function(t){n(t)},complete:function(){}})})}function i(t){return new Promise(function(e,n){try{m.getHCEState({success:function(n){g(n&&0==n.errCode?{hh:0}:n.errCode?{hh:n.errCode}:{hh:1},t),e()},fail:function(n){g({hh:1},t),e()}})}catch(n){g({hh:1},t),e()}})}function o(){return m.getAccountInfoSync()}function a(t,e,n,i,o){var a=l(t.deviceInfo);m.request({url:I+"/stone/1/"+(void 0==e||null==e||""==e?"L64RTJ562VJEYNEQN67XMUWSR4UFLOIQHJYZ3MWERRIKJGP24SDSBDS4I4AMVU24Y3Y7A4UPDICN2":e),method:"POST",data:a,success:function(t){if(t.data&&0==t.data.code&&t.data.data){w.expireTime=t.data.data.expireTime||"600000",m.setStorageSync("_we_tk",t.data.data.tk),m.setStorageSync("tk",t.data.data.tk);var e=(new Date).getTime();m.setStorageSync("oldTime",e);var n=t.data.data.tk;try{b.writeFileSync(wx.env.USER_DATA_PATH+"/tk.txt",n,"utf8")}catch(t){console.log(t)}}},fail:function(){},complete:function(t){f(i,t)}})}function r(t,e,n){var i=m.getStorageSync("_we_tk")||m.getStorageSync("tk");if(i)t(i,e,n);else try{b.readFile({filePath:wx.env.USER_DATA_PATH+"/tk.txt",encoding:"utf8",position:0,success:function(i){t(i.data,e,n)},fail:function(i){t("",e,n)}})}catch(t){console.log(t)}}function c(t,e,n){var i=e._data.openid;t?a(e,t,"",n):i||y&&y.codeOff?a(e,"","",n):m.login({force:![],success:function(t){a(e,"",t.code,n,t.anonymousCode)},fail:function(){a(e,"","",n)}})}function f(t,e){if(t&&"function"==typeof t){var n=m.getStorageSync("_we_tk")||m.getStorageSync("tk");t(e&&e.data?0==e.data.code?{tk:e.data.data.tk}:{errMsg:e.data.msg,tk:n}:{errMsg:e.errMsg,tk:n})}}function l(t){var e=JSON.stringify(t);t=encodeURIComponent(e);var n="",i=void 0,o=void 0,a="",r=void 0,c=void 0,f=void 0,l="",s=0;do{r=(i=t.charCodeAt(s++))>>2,c=(3&i)<<4|(o=t.charCodeAt(s++))>>4,f=(15&o)<<2|(a=t.charCodeAt(s++))>>6,l=63&a,isNaN(o)?f=l=64:isNaN(a)&&(l=64),n=n+T.charAt(r)+T.charAt(c)+T.charAt(f)+T.charAt(l),i=o=a="",r=c=f=l=""}while(s<t.length);return n+"/"}function s(t,e){t=t.split("."),e=e.split(".");for(var n=Math.max(t.length,e.length);t.length<n;)t.push("0");for(;e.length<n;)e.push("0");for(var i=0;i<n;i++){var o=parseInt(t[i]),a=parseInt(e[i]);if(o>a)return 1;if(o<a)return-1}return 0}function u(t,e){s(m.getSystemInfoSync().SDKVersion,"1.9.9")>=0&&!w.canvasOff?d(t,t.deviceInfo,function(n){g({ci:n},t),e&&e()}):e&&e()}function d(t,e,n,i,o){var a={st:(new Date).getTime()},r=t._dom.ctx,c=t._data.canvasId;if(r){var f=e.pl||"";r.globalCompositeOperation="android"==f?"xor":"multiply",r.rect(0,0,10,10),r.rect(2,2,6,6),r.textBaseline="alphabetic",r.fillStyle="#ff6600",r.fillRect(32,1,62,20),r.fillStyle="#006699",r.fillText("Cwwm aa fjorddbank glbyphs veext qtuiz, 😃",2,15),r.fillStyle="rgba(102, 204, 0, 0.2)",r.font="18pt Arial",r.fillText("Cwwm aa fjorddbank glbyphs veext qtuiz, 😃",4,45),r.fillStyle="rgb(255,0,255)",a.txts=(new Date).getTime();var l=16,s=l,u=l;r.beginPath(),r.arc(s,u,l,0,2*Math.PI,!![]),r.closePath(),r.fill(),s=32,u=l,r.fillStyle="rgb(0,255,255)",r.beginPath(),r.arc(s,u,l,0,2*Math.PI,!![]),r.closePath(),r.fill(),s=24,u=32,r.fillStyle="rgb(255,255,0)",r.beginPath(),r.arc(s,u,l,0,2*Math.PI,!![]),r.closePath(),r.fill(),s=24,u=24,r.fillStyle="rgb(255,0,255)",r.arc(s,u,24,0,2*Math.PI,!![]),r.arc(s,u,8,0,2*Math.PI,!![]),r.fill(),a.circlet=(new Date).getTime();r.beginPath(),r.textBaseline="top",r.font="14px Arial",r.fillStyle="#000000",r.closePath();for(var d="",h=["cpi","br","mo","pr","pl","sh","sw","hh"],g=0;g<h.length;g++)d=e[h[g]]||"",r.fillText(d,0,15*(g+1));a.fixedt=(new Date).getTime();var v="";r.draw(![],function(){m.canvasToTempFilePath({canvasId:c,x:0,y:0,width:100,height:100,destWidth:100,destHeight:100,fileType:"png",success:function(t){try{a.drawt=(new Date).getTime();var i=m.getFileSystemManager().readFileSync(t.tempFilePath,"base64");v=x.hexMD5(i),a.md5t=(new Date).getTime(),e.cavt=a,n&&n(v)}catch(t){n&&n("")}},fail:function(){n&&n("")},complete:function(t){o&&o(t)}})})}else i&&i instanceof Function&&i({errMsg:"Canvas creation failed,Please check if canvasId is consistent"})}function h(a){return g({vid:o().miniProgram.appId},a),Promise.all([t(a),e(a),n(a),i(a)])}function g(t,e){"object"===(void 0===t?"undefined":p(t))&&(e.deviceInfo=v({},e.deviceInfo,t))}var v=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},p="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},m=wx,y={},S=null,w={},b=wx.getFileSystemManager(),I=w.inDev?"https://pre-we.jd.com":"https://we.jd.com",T="23IL<N01c7KvwZO56RSTAfghiFyzWJqVabGH4PQdopUrsCuX*xeBjkltDEmn89.-",x=function(){function t(t,e){var n=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(n>>16)<<16|65535&n}function e(t,e){return t<<e|t>>>32-e}function n(n,i,o,a,r,c){return t(e(t(t(i,n),t(a,c)),r),o)}function i(t,e,i,o,a,r,c){return n(e&i|~e&o,t,e,a,r,c)}function o(t,e,i,o,a,r,c){return n(e&o|i&~o,t,e,a,r,c)}function a(t,e,i,o,a,r,c){return n(e^i^o,t,e,a,r,c)}function r(t,e,i,o,a,r,c){return n(i^(e|~o),t,e,a,r,c)}function c(e){for(var n=1732584193,c=-271733879,f=-1732584194,l=271733878,s=0;s<e.length;s+=16){var u=n,d=c,h=f,g=l;c=r(c=r(c=r(c=r(c=a(c=a(c=a(c=a(c=o(c=o(c=o(c=o(c=i(c=i(c=i(c=i(c,f=i(f,l=i(l,n=i(n,c,f,l,e[s+0],7,-680876936),c,f,e[s+1],12,-389564586),n,c,e[s+2],17,606105819),l,n,e[s+3],22,-1044525330),f=i(f,l=i(l,n=i(n,c,f,l,e[s+4],7,-176418897),c,f,e[s+5],12,1200080426),n,c,e[s+6],17,-1473231341),l,n,e[s+7],22,-45705983),f=i(f,l=i(l,n=i(n,c,f,l,e[s+8],7,1770035416),c,f,e[s+9],12,-1958414417),n,c,e[s+10],17,-42063),l,n,e[s+11],22,-1990404162),f=i(f,l=i(l,n=i(n,c,f,l,e[s+12],7,1804603682),c,f,e[s+13],12,-40341101),n,c,e[s+14],17,-1502002290),l,n,e[s+15],22,1236535329),f=o(f,l=o(l,n=o(n,c,f,l,e[s+1],5,-165796510),c,f,e[s+6],9,-1069501632),n,c,e[s+11],14,643717713),l,n,e[s+0],20,-373897302),f=o(f,l=o(l,n=o(n,c,f,l,e[s+5],5,-701558691),c,f,e[s+10],9,38016083),n,c,e[s+15],14,-660478335),l,n,e[s+4],20,-405537848),f=o(f,l=o(l,n=o(n,c,f,l,e[s+9],5,568446438),c,f,e[s+14],9,-1019803690),n,c,e[s+3],14,-187363961),l,n,e[s+8],20,1163531501),f=o(f,l=o(l,n=o(n,c,f,l,e[s+13],5,-1444681467),c,f,e[s+2],9,-51403784),n,c,e[s+7],14,1735328473),l,n,e[s+12],20,-1926607734),f=a(f,l=a(l,n=a(n,c,f,l,e[s+5],4,-378558),c,f,e[s+8],11,-2022574463),n,c,e[s+11],16,1839030562),l,n,e[s+14],23,-35309556),f=a(f,l=a(l,n=a(n,c,f,l,e[s+1],4,-1530992060),c,f,e[s+4],11,1272893353),n,c,e[s+7],16,-155497632),l,n,e[s+10],23,-1094730640),f=a(f,l=a(l,n=a(n,c,f,l,e[s+13],4,681279174),c,f,e[s+0],11,-358537222),n,c,e[s+3],16,-722521979),l,n,e[s+6],23,76029189),f=a(f,l=a(l,n=a(n,c,f,l,e[s+9],4,-640364487),c,f,e[s+12],11,-421815835),n,c,e[s+15],16,530742520),l,n,e[s+2],23,-995338651),f=r(f,l=r(l,n=r(n,c,f,l,e[s+0],6,-198630844),c,f,e[s+7],10,1126891415),n,c,e[s+14],15,-1416354905),l,n,e[s+5],21,-57434055),f=r(f,l=r(l,n=r(n,c,f,l,e[s+12],6,1700485571),c,f,e[s+3],10,-1894986606),n,c,e[s+10],15,-1051523),l,n,e[s+1],21,-2054922799),f=r(f,l=r(l,n=r(n,c,f,l,e[s+8],6,1873313359),c,f,e[s+15],10,-30611744),n,c,e[s+6],15,-1560198380),l,n,e[s+13],21,1309151649),f=r(f,l=r(l,n=r(n,c,f,l,e[s+4],6,-145523070),c,f,e[s+11],10,-1120210379),n,c,e[s+2],15,718787259),l,n,e[s+9],21,-343485551),n=t(n,u),c=t(c,d),f=t(f,h),l=t(l,g)}return[n,c,f,l]}function f(t){for(var e="0123456789abcdef",n="",i=0;i<4*t.length;i++)n+=e.charAt(t[i>>2]>>i%4*8+4&15)+e.charAt(t[i>>2]>>i%4*8&15);return n}function l(t){for(var e=1+(t.length+8>>6),n=new Array(16*e),i=0;i<16*e;i++)n[i]=0;for(var o=0;o<t.length;o++)n[o>>2]|=(255&t.charCodeAt(o))<<o%4*8;return n[f>>2]|=128<<f%4*8,n[16*e-2]=8*t.length,n}return{hexMD5:function(t){return f(c(l(t)))}}}(),k=function(t,e,n,i){this._data={canvasId:n,openid:t,unionId:e},this._dom={ctx:i}};k.prototype={init:function(){var t=(new Date).getTime();this.deviceInfo={},g({sv:"1.1.2.6",clist:t,bk:w.bizKey,unionId:this._data.unionId,cliet:t,oid:this._data.openid,mpt:1},this)},getToken:function(t){var e=this;h(e).then(function(n){g({cliet:(new Date).getTime()},e),w.canvasOff?r(c,e,t):u(e,function(){r(c,e,t)})})}},module.exports={config:function(t,e){y.canvasId="fbfd3ec3c4ab4213b9a09b5c5e769ceb",w.canvasOff=e.canvasOff,w.bizKey=e.bizKey,w.inDev=e.inDev,e.canvasOff||(y.ctx=m.createCanvasContext(y.canvasId,t))},init:function(t){y.openid=t.openid,y.unionId=t.unionId,y.codeOff=t.codeOff,(S=new k(y.openid,y.unionId,y.canvasId,y.ctx)).init()},getEid:function(t){var e=m.getStorageSync("_we_tk")||m.getStorageSync("tk"),n=(new Date).getTime(),i=m.getStorageSync("oldTime");return e?(t({tk:e}),i&&n-i>w.expireTime&&S.getToken(""),e):S&&S.getToken(t)},tkWorker:k};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/finger-report/fm.min-1.1.2.6.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/finger-report/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},n=function(){function e(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,n,o){return n&&e(t.prototype,n),o&&e(t,o),t}}(),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../npm_base/cookie/index")),i=function(e){return e&&e.__esModule?e:{default:e}}(require("./fm.min-1.1.2.6")),r=require("../request/request"),f=Symbol("judgeOption"),s=Symbol("userOprInfoReport"),u=Symbol("setDeviceCookie"),c={},a=function(){function a(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e(this,a),this.option=t,this.fmInfo={},this.systemInfo={},this[f]()}return n(a,[{key:"getReportInfo",value:function(e){var n=this;return this.getSystemInfo(),new Promise(function(o){n.getFm(e).then(function(){return n[u]()}).then(function(){o(t({},n.systemInfo,n.fmInfo))})})}},{key:"report",value:function(e){var n=this;return this.getReportInfo(e).then(function(){return n[s]()}).then(function(){return Promise.resolve(t({},n.systemInfo,n.fmInfo))})}},{key:u,value:function(){var e=this.fmInfo.fp,t=this.systemInfo,n=t.deviceName,i=t.deviceVersion,r=t.deviceOS,f=t.deviceOSVersion;return o.set("equipmentId",this.fmInfo["x-api-eid-token"],43200),o.set("fingerprint",e,43200),o.set("deviceName",n,43200),o.set("deviceVersion",i,43200),o.set("deviceOS",r,43200),o.set("deviceOSVersion",f,43200),Promise.resolve()}},{key:f,value:function(){var e={from:"",channel:"jdprogram",appId:"wx91d27dbf599dff74",sceneval:""},t=this.option.from;this.option=Object.assign(e,this.option),t||console.error("from参数未传递")}},{key:"getSystemInfo",value:function(){var e=wx.getSystemInfoSync();return this.systemInfo={deviceName:e.model||"",deviceVersion:e.SDKVersion||"",deviceOS:e.system.split(/\s/)[0]||"",deviceOSVersion:e.system.split(/\s/)[1]||""},this.systemInfo}},{key:"getFm",value:function(e){var t=this;return Promise.race([new Promise(function(n){c.getFmStart=Date.now();var r=!1;"function"==typeof i.default.config&&"function"==typeof i.default.init?(i.default.config(t,{bizKey:"c68b3c68639ae2d76f00dfb51e463e08f251bf09",canvasOff:!0}),i.default.init({openid:o.get("open_id")||o.get("openId")||"",codeOff:!0}),t.fmInfo.fp="c68b3c68639ae2d76f00dfb51e463e08f251bf09",i.default.getEid(function(e){t.fmInfo["x-api-eid-token"]=e&&e.tk||"",e&&e.tk&&(c.getFmEnd=Date.now()),r||(n(t.fmInfo),r=!0,clearTimeout(t.setTime1))}),5310!=t.option.from||e||(t.setTime1=setTimeout(function(){r||(t.fmInfo["x-api-eid-token"]="",t.fmInfo.fp="",n(t.fmInfo),r=!0)},50))):(t.fmInfo["x-api-eid-token"]="",t.fmInfo.fp="",n(t.fmInfo))}),new Promise(function(e){setTimeout(function(){e(t.fmInfo)},2e3)})])}},{key:s,value:function(){var e=this;return new Promise(function(n){var o=t({},e.option,e.systemInfo,e.fmInfo);r.request.get({url:"https://api.m.jd.com/client.action",channel:"http-direct",color:!0,data:{appid:"jxapp",functionId:"fingerprint.report",t:Date.now(),body:JSON.stringify(o)},ump:{bizId:"1432",opId:"9",errBizId:"1432",errOpId:"10",reportHook:function(e){return 0==e.errcode?{code:0}:{code:e.errcode,message:e.msg}}}}).then(function(e){var t=e.body;t&&t.errcode,n()}).catch(function(){n()})})}}]),a}();exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/finger-report/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/global_config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=e.usability,n=e.updateUsabilityStatus;t&&t.sampling&&t.sampling.start&&t.sampling.end&&(0,i.between)(t.sampling.start,t.sampling.end)?p.isIgnoreUsabilityReport=!0:p.isIgnoreUsabilityReport=!1;var o=(s.usability||{}).recovery;n&&o&&o.stopTimestamp&&(p.usabilityReportStartTimestamp=(new Date).getTime()+1*o.stopTimestamp);var r=(s.adaptJx||{}).adaptJxUrl;r&&"1"==r.open&&(p.adaptJxUrlOpen=!0),p.pay=s.pay||{},p.functionTrack=s.functionTrack||{}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.globalConfigUpdate=void 0;var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=require("../npm_base/object/index"),o=require("./request/request.js"),i=require("../npm_base/datetime/index"),r=require("../npm_base/cookie/index"),a=require("../utils/common.js"),s={},p={isIgnoreUsabilityReport:!1,usabilityReportStartTimestamp:0,adaptJxUrlOpen:!1};exports.globalConfigUpdate=function(i){var p=i||getApp({allowDefault:!0})||{},l=(0,a.getIndependentSystemInfo)()||{};return(0,o.request)({url:"https://api.m.jd.com/client.action",channel:"http-direct",color:!0,data:{functionId:"basicConfig",appid:"wx_sm_core",t:Date.now(),screen:l.screenWidth+"*"+l.screenHeight||"",osVersion:(l.system||"").split(" ")[1]||"",clientVersion:p.version||"",client:"11",build:"",networkType:p.networkType||"",d_brand:l.brand||"",d_model:l.model||"",lang:l.language||"",body:JSON.stringify({appId:"e0q8knygpvlnurim_11",userId:(0,r.get)("pin"),hostVersion:l.version,hostClient:{android:"1",ios:"2",harmony:"8"}[l.platform]||"10",miniProgramAppId:"wx91d27dbf599dff74"})}}).then(function(o){var i=o.body.data,r={};i&&Object.keys(i).forEach(function(e){var o=i[e],a={};o&&Object.keys(o).forEach(function(e){var i=o[e],r=e.indexOf(".");if(-1!==r){var s=e.substring(0,r),p=e.substring(r+1);return a[s]="object"===t(a[s])?a[s]:{},void(a[s][p]=i)}"object"!==t(a[e])||"object"!==(void 0===i?"undefined":t(i))?a[e]=a[e]||i:a[e]=(0,n.merge)(a[e],i,!0)}),r[e]=a}),s=r,console.log("[GLOBAL CONFIG] 配置文件更新成功",s),e(s)}).catch(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.warn("[GLOBAL CONFIG] 配置文件拉取失败",e)})};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/global_config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/h5jump.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function a(a){if(Array.isArray(a)){for(var r=0,t=Array(a.length);r<a.length;r++)t[r]=a[r];return t}return Array.from(a)}function r(a,r,t){return r in a?Object.defineProperty(a,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):a[r]=t,a}Object.defineProperty(exports,"__esModule",{value:!0}),exports.switchUrl=void 0;var t=function(){function a(a,r){var t=[],e=!0,p=!1,s=void 0;try{for(var n,i=a[Symbol.iterator]();!(e=(n=i.next()).done)&&(t.push(n.value),!r||t.length!==r);e=!0);}catch(a){p=!0,s=a}finally{try{!e&&i.return&&i.return()}finally{if(p)throw s}}return t}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return a(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),e=Object.assign||function(a){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e])}return a},p=require("../npm_base/cookie/index"),s=require("../npm_base/url/index"),n=function(a){if(a&&a.__esModule)return a;var r={};if(null!=a)for(var t in a)Object.prototype.hasOwnProperty.call(a,t)&&(r[t]=a[t]);return r.default=a,r}(require("./utils.js")),i=require("./request/request.js"),o=require("../bases/util.js"),u=["ptag","pps"],l={"wqitem.jd.com/item/view":{params:{sku:"sku",ptag:"ptag",channelkey:"channelkey",channelvalue:"channelvalue"},url:"/pages/item/detail/detail"},"wq.jd.com/mcoss/wxportal/mainentry":{params:{ptag:"ptag"},url:"/pages/index/index"},"wqs.jd.com/portal/wx/seckill_v2/index.shtml":{params:{ptag:"ptag"},url:"/pages/seckill/index/index"},"wqs.jd.com/portal/wx/seckill_v3/index.shtml":{params:{ptag:"ptag"},url:"/pages/seckill/index/index"},"wqdeal.jd.com/deal/mshopcart/mycart":{params:{ptag:"ptag"},url:"/pages/cart/cart/index"},"wqs.jd.com/portal/wx/category_m.shtml":{params:{ptag:"ptag"},url:"/pages/catemarketing/index/index"},"wqs.jd.com/my/coupon/coupon_center_v3_wx.shtml":{params:{ptag:"ptag"},url:"/pages/couponv4/index/index"},"wqsou.jd.com/search/searchn":{params:{key:"key",ptag:"ptag"},url:"/pages/search/list/list"},"wq.jd.com/search/searchco":{params:{coupon_batch:"batch",coupon_kind:"kind",ptag:"ptag"},url:"/pages/search/subPackages/coupon/coupon"},"wqs.jd.com/my/indexv2.shtml":{params:{ptag:"ptag"},url:"/pages/my/index/index"},"wqs.jd.com/order/orderlist_merge.shtml":{params:{ptag:"ptag"},url:"/pages/order/list/list"},"wqs.jd.com/my/coupon/index.shtml":{params:{ptag:"ptag"},url:"/pages/my_pages/coupon/coupon"},"wqsh.jd.com/promote/201801/bean/index.html":{params:{ptag:"ptag",sid:"sid"},url:"/pages/bean_park/index/index"},"wqsd.jd.com/promote/201801/bean/index.html":{params:{ptag:"ptag",sid:"sid"},url:"/pages/bean_park/index/index"},"wi.jd.com/fcgi-bin/goods_view":{params:{sku:"sku"},url:"/pages/adpage/item/item"},"wqdeal.jd.com/deal/confirmorder/adview":{params:{sku:"sku"},url:"/pages/aditem/index"}},c={"/pages/store/index/index":{params:{venderId:"venderId",ptag:"ptag"},url:"https://wqshop.jd.com/mshop/gethomepage"}},g={"/pages/pingou/index/index":{params:{ptag:"ptag",cateid:"cateid"},url:"https://wqs.jd.com/portal/wx/tuan/pingouv3.shtml"},"/pages/pingou/rule/index":{params:{ptag:"ptag",skuid:"skuid"},url:"https://wqs.jd.com/pingou/rule.shtml"},"/pages/pingou/cate/cate":{params:{ptag:"ptag"},url:"https://wqs.jd.com/wxsq_project/wqvue/pingou_cate/cate.html"},"/pages/pingou_second/search/search":{params:{ptag:"ptag"},url:"https://wqs.jd.com/wxsq_project/wqvue/pingou_search/search.html"},"/pages/pingou/my/my":{params:{ptag:"ptag"},url:"https://wqs.jd.com/pingou/my.shtml"},"/pages/pingou/brand/index":{params:{ptag:"ptag"},url:"https://wqs.jd.com/portal/wx/tuan/pinggou_pinpaituanV2.shtml"},"/pages/pingou_second/brand/index":{params:{ptag:"ptag"},url:"https://wqs.jd.com/portal/wx/tuan/pinggou_pinpaituanV2.shtml"},"/pages/pingou/brand/detail":{params:{ptag:"ptag",sku:"sku",pps:"pps"},url:"https://wqs.jd.com/portal/wx/tuan/pingou_branddetail.shtml"},"/pages/pingou_second/brand/detail":{params:{ptag:"ptag",sku:"sku",pps:"pps"},url:"https://wqs.jd.com/portal/wx/tuan/pingou_branddetail.shtml"},"/pages/pingou_second/index_sectab/index_sectab":{params:{ptag:"ptag",sku:"sku",pps:"pps"},url:"https://wqs.jd.com/wxsq_project/wqvue/index_sectab/index_sectab.html"},"/pages/pingou_second/promote/index":{params:{ptag:"ptag",sku:"sku",pps:"pps"},url:"https://wqs.jd.com/portal/wx/tuan/pingou_active.shtml"},"/pages/pingou_second/bipin/index":{params:{ptag:"ptag",sku:"sku"},url:"https://wqs.jd.com/portal/wx/tuan/pingou_list.shtml"},"/pages/pingou/ziying/ziying":{params:{ptag:"ptag",sku:"sku"},url:"https://wqs.jd.com/portal/wx/tuan/ziyingtuan.shtml"},"/pages/pingou_second/ziying/ziying":{params:{ptag:"ptag",sku:"sku"},url:"https://wqs.jd.com/portal/wx/tuan/ziyingtuan.shtml"}},m=function(a){return a.replace(/^(http:|https:)?\/\//,"")},d=function(a){return a.match(/[^?#]+/)[0]},h=function(a){return a.replace(/\/$/,"")},v=function(a){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t={};if(a&&r.params){var e=a.match(/([^?]*)\??(.*)/)[2],p=n.querystr(e).query;for(var s in r.params)p[s]&&(t[r.params[s]]=p[s]||"")}if(a&&r.wxaPrams)for(var i in r.wxaPrams)t[i]=r.wxaPrams[i];return t},w=function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments[1],t={};if(a&&a.params)for(var e in a.params)e in r&&(t[a.params[e]]=r[e]);return t},f=function(){var a=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").split("?")[1]||"";return n.querystr(a).query},x=function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").split("?")[0]||""},y=function(a){var r=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).v,t="https://wq.360buyimg.com/data/ppms/js/ppms.page"+(void 0===r||r?"v":"")+a+".jsonp";return new Promise(function(a,r){(0,i.request)({url:t,retry:1}).then(function(r){var t=r.body;a(t.data)},function(a){r(a)})})},j=function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!a)return null;var r=h(d(m(a)));if(l[r]){var t=v(a,l[r]),e=f(l[r].url);return{params:Object.assign(t,e),url:x(l[r].url)}}return null},q=function(a){for(var r in a){var t=a[r].params,e=!0,p=!1,s=void 0;try{for(var n,i=u[Symbol.iterator]();!(e=(n=i.next()).done);e=!0){var o=n.value;o in t||(t[o]=o)}}catch(a){p=!0,s=a}finally{try{!e&&i.return&&i.return()}finally{if(p)throw s}}}};q(l);y(34566).then(function(t){var e=(0,p.get)("visitkey").substr(-2);if(0!==(t=t.filter(function(a){var r=Number(a.visitPercent);return 0!==r&&(100===r||!!e&&Number(e)<r)})).length){var i={},o=[];t.forEach(function(t){var e=t.url,p=void 0===e?"":e,u=t.wxappUrl,l=void 0===u?"":u,c=t.key,g=void 0===c?"":c,m=(0,s.parseUrl)(p),d=n.querystr(m.query||"").query;g=g.toLowerCase();for(var h in d)h=h.toLowerCase(),o.includes(h)||o.push(h);var v=g?g.split("|").map(function(a){var t=a.split(":");return r({},t[0],t[1])}):[{}],w=o.length?o.map(function(a){return r({},a,a)}):[{}];i[m.host+"/"+m.path]={params:Object.assign.apply(Object,a(w).concat(a(v))),url:l}}),q(i),Object.assign(l,i)}}).catch(function(a){console.error("ppms 34566: ",a)});exports.switchUrl=function(a,r){var p=void 0,s=void 0;if(c=e({},c,g),(0,o.isH5Webview)(a))if(/^(https?:)?\/\/union-click\.jd\.com(?!\/jump)/.test(r.url))a="/pages/union/proxy/proxy",p={spreadUrl:encodeURIComponent(r.url)};else if(s=/^(?:https?:)?\/\/lp\.jd\.com\/page\/(\d+)\/([^.]+)\.html/.exec(r.url)){var i=t(s,3),u=(i[0],i[1]),l=i[2];if(!l.startsWith("lp_")){var m=n.getUrlParam("lppage",r.url);if(!m)return{url:a,params:r};l="lp_"+m}a="/pages/adpage/lp/lp",p={lppage:encodeURIComponent(u+"/"+l)}}else{var d=j(r.url);d&&(a=d.url,delete r.url,p=Object.assign({},r,d.params))}else if(c[a]){var h=a;a="/pages/h5/index",p={};var v=n.querystr(w(c[h],r));p.url=c[h].url+"?"+v}return{url:a,params:p||r}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/h5jump.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/login/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(o[n]=e[n]);return o.default=e,o}function o(e,o,i){console.info("【getLoginPromise】开始",i,x),"object"===(void 0===e?"undefined":p(e))&&(e=(i=e).forceLogin),"object"===(void 0===o?"undefined":p(o))&&(i=o),i=Object.assign({},{mode:"common",isIgnoreCookie:!1},i),N=Object.assign({},i);var s="forced"===i.mode,u=!!i.halfScreen;if(e&&(s=!0),!s&&!i.isIgnoreCookie&&c(i)&&!u)return console.info("【登录基础库】hasLoginCookie，本地已有登录态"),Promise.resolve(k.SUCCESS);if(!x){b++;var f=void 0;if(0===T?(T=Date.now(),f=0):f=Date.now()-T,console.info("【getLoginPromise】count:"+b+"; first getLoginPromise time:"+T+"; time gap:"+f),f<=21e3&&b>=7)return b=0,T=0,x=null,Promise.reject(k.BEYOND_MAX_LAUNCH_LOGIN_COUNT);f>21e3&&(T=Date.now(),b=1)}return x||(x=new Promise(function(e,o){console.info("【登录基础库】小程序登录开始"),n(),r().then(function(e){return d(e)}).then(function(e){return l(e.code,e.userInfo)}).then(function(e){var o=e.code,r=e.userInfo,i=e.ou;n().then(function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];return R=null,t(o,r,i,u)})}).then(function(e){return a(e)}).then(function(o){x=null,e(o),console.info("【登录基础库】小程序登录成功: ",o),(0,y.globalConfigUpdate)()}).catch(function(e){console.warn("【登录基础库】小程序登录失败:",e),x=null,o(e)})})),x}function n(){if(R)return R;var e=new O.default({from:"1",channel:"jdprogram"});return R=new Promise(function(o){e.getReportInfo().then(function(e){o(e)})})}function r(){return new Promise(function(e,o){wx.login({success:function(o){console.info("wx.login 获取 code 成功"),e(o.code)},fail:function(e){console.warn("wx.login 获取 code 失败: "+e.errMsg),o(e&&e.errMsg&&-1!==e.errMsg.indexOf("meet frequency limit")?k.WX_LOGIN_LIMIT:e&&e.errMsg&&-1!==e.errMsg.indexOf("fail login no response")?k.WX_LOGIN_NO_RESPONSE:e&&e.errMsg&&-1!==e.errMsg.indexOf("login:fail")?k.WX_LOGIN_WITH_LOGIN_FAIL:k.WX_LOGIN_FAIL)}})})}function t(e,o,n,r){return console.info("微信手Q登录开始: "+e),new Promise(function(t,a){var c={code:e,ou:n||"",appid:"wx91d27dbf599dff74",ACRJState:App.ACRJState||""};o&&(c.encrytData=o.encryptedData,c.signature=o.signature,c.rawData=o.rawData,c.iv=o.iv),_.request.get({verifyCode:"9986f",url:"https://wq.jd.com/mlogin/wxapp/login_lt",data:c,color:!1}).then(function(e){i({body:e.body,options:N,resolve:t,reject:a,userInfo:o,isHalfScreen:r})}).catch(function(e){console.warn("wqLogin catch:"+JSON.stringify(e)),a(k.WQ_LOGIN_FAIL)})})}function i(e){var o=e.body,n=void 0===o?{}:o,r=e.options,t=e.resolve,i=e.reject,a=(e.userInfo,e.isHalfScreen),c="silent"===r.mode,u=n.info;if(u){var d=(0,w.getUrl)({defaultValue:h}),l=(0,w.getQuery)(),f=(0,w.getData)(),p=(0,L.isH5Webview)(d),g="pages/login/index"===d,_="pages/my_pages/accountv2/index"===d,y="pages/my_pages/frozenaccount/frozenaccount"===d,O={method:r.navigateType||"navigateTo"},x=f.__report_props__||l||{},N="";for(var b in x)x.hasOwnProperty(b)&&(N?N+="&":N="?",N+=b+"="+x[b]);var T=void 0;g?(T=f.rurl,f.biz&&(T="/pages/h5/index?encode_url="+encodeURIComponent("https://wq.jd.com/pinbind/pintokenredirect?omitH5Params=1&biz="+f.biz+"&url="+encodeURIComponent(encodeURIComponent(T))))):T=y?"/"+h:r.returnUrl?r.returnUrl:0==d.indexOf("pages")?"/"+d+N:d+N;var R={wid:u.wid,wq_uin:u.wid,open_id:wx.isQQXCX?u.qqopenid:u.wxopenid,wxapp_openid:u.openid,unionid:u.unionid,wq_unionid:u.unionid,skey:u.skey,wq_skey:u.skey,pin:u.pin,jdpin:u.pin,pinStatus:u.pinStatus,ou:u.ou};if((-1===[200,201,202,203,204,206,207].indexOf(n.retCode)||_||a)&&s(R,u.maxAge),C.setItem("wqLoginOu",R.ou,{expire:"365d"}).catch(function(){console.warn("wqLogin Ou写 storage 失败")}),u.sfstoken&&wx.setStorage({key:"sfstoken",data:Date.now()+"|"+u.sfstoken}),App.ACRJState="",[0,100,101,102].indexOf(n.retCode)>=0)t(r.isReturnObject?{retCode:n.retCode,loginData:R,returnUrl:T}:0);else{if(p)return i(""+k.WX_LOGIN_NO_NEED+n.retCode),!1;if(c&&P.indexOf(n.retCode)>=0)return void i(n.retCode);if(!c&&r.isNeedErrorToast&&-1===P.indexOf(n.retCode)&&wx.showToast({title:r.errorToastText||"登录出错，请稍后再试~",icon:"none",duration:2e3}),[200,206,207].indexOf(n.retCode)>-1){var A=I.base64encode(encodeURIComponent(n.info.pin)),S=I.base64encode(encodeURIComponent(n.info.alias)),q=n.info.isDefaultAssets,j=I.base64encode(encodeURIComponent(n.info.otherpin)),E=I.base64encode(encodeURIComponent(n.info.otherAlias));return y||m.goto("/pages/my_pages/frozenaccount/frozenaccount",{name:A,rurl:T,isDefaultAssets:q,alias:S,otherPin:j,otehrAlias:E,data:JSON.stringify(R),frozenType:n.retCode},O),void i(n.retCode)}if(201===n.retCode){T=App.accountReturnUrl?App.accountReturnUrl:T;var D={returnUrl:encodeURIComponent(encodeURIComponent(T)),sceneid:521392590,force:1,navBackType:r.navBackType||"redirectTo",loginData:JSON.stringify(R)};return App.accountReturnUrl="",_||m.goto("/pages/my_pages/accountv2/index",D,O),void i(201)}if(202===n.retCode){App.ACRJState=u.ACRJState||"";var F="purl="+encodeURIComponent(T)+"&ptype="+(r.navBackType||"redirectTo");if(r.loginColor){var G=r.loginColor,W=G.biz,B=void 0===W?"":W,M=G.dpin,H=void 0===M?0:M;B&&(F+="&pbiz="+B+"&pdpin="+H)}var X=encodeURIComponent("/pages/my_pages/mid/mid?"+F),z=v.setUrlParamByObject(u.ACRJUrl,{returnurl:encodeURIComponent(v.setUrlParamByObject("https://wxapplogin.m.jd.com/cgi-bin/ml/wxapp_redirect",{jumpType:"redirectTo",returnurl:X}))});return p||m.goto("/pages/h5/index",{encode_url:encodeURIComponent(z)},O),void i(202)}if(204===n.retCode){console.info("跳转登录页（新版）");var J=Date.now()-U>3e3;return J&&(U=Date.now()),!J||p||_||m.goto("/pages/login/index",{rurl:T,pageType:"login",navBackType:r.navBackType||"redirectTo",loginData:JSON.stringify(R),isFromLoginLib204:!0},O),void i(204)}if(28===n.retCode){var Q=Date.now(),K=Q-U>3e3;return K&&(U=Q),!K||p||g||(console.info("跳转登录页"),m.goto("/pages/login/index",{rurl:T,navBackType:r.navBackType||"redirectTo",pageType:"auth"},O)),void i(28)}i(n.retCode)}}else i(k.WQ_LOGIN_EMPTY_RES)}function a(e){var o=N,n={method:o.navigateType||"navigateTo"},r="silent"===o.mode;if(!(o&&o.loginColor||o&&o.isNeedOfficialPin))return Promise.resolve(e);if(r&&!f())return Promise.reject(k.CHECK_OFFICIAL_PIN_ERROR);var t=(0,w.getUrl)({defaultValue:h}),i=(0,w.getQuery)(),a=(0,w.getData)().__report_props__||i||{},s="";for(var u in a)a.hasOwnProperty(u)&&(s?s+="&":s="?",s+=u+"="+a[u]);var d=t+s;if(o&&o.loginColor){var l=o.loginColor;return l.biz=l.biz||"",l.dpin=l.dpin||0,new Promise(function(r,t){_.request.get({url:"https://wq.jd.com/pinbind/GetTokenForWxApp",data:l}).then(function(i){var a=i.body;if(0!=a.retcode)return t(k.CHECK_OFFICIAL_PIN_ERROR),!1;if(1!=l.dpin){if(0==a.action){var c=a.token;return g.setLoginCookie("wq_auth_token",c),r(e),!0}m.goto("/pages/my_pages/accountv2/index",{sceneid:o.loginColor.sceneid||"721194798",ptag:o.loginColor.ptag||"7608.3.2",returnUrl:encodeURIComponent(o.returnUrl||o.loginColor.returnUrl||d),returnText:encodeURIComponent(o.loginColor.returnText||""),navBackType:o.navBackType||"redirectTo"},n)}else{if(0==a.action||1==a.action||2==a.action||3==a.action){var s=a.token;return g.setLoginCookie("wq_auth_token",s),r(e),!0}m.goto("/pages/my_pages/accountv2/index",{sceneid:o.loginColor.sceneid||"721194798",ptag:o.loginColor.ptag||"7608.3.2",returnUrl:encodeURIComponent(o.returnUrl||o.loginColor.returnUrl||d),returnText:encodeURIComponent(o.loginColor.returnText||""),navBackType:o.navBackType||"redirectTo"},n)}t(k.CHECK_OFFICIAL_PIN_FAIL)}).catch(function(e){e.code,e.message;t(k.CHECK_OFFICIAL_PIN_ERROR)})})}return c(o)?Promise.resolve(0):(m.goto("/pages/my_pages/accountv2/index",{sceneid:"721194798",ptag:"7608.3.2",returnUrl:encodeURIComponent(o.returnUrl||d),navBackType:o.navBackType||"redirectTo"},n),Promise.reject(k.CHECK_OFFICIAL_PIN_FAIL))}function c(e){var o=g.getCookie("wq_uin"),n=g.getCookie("wq_skey"),r=g.getCookie("wq_auth_token");return e&&e.loginColor?o&&n&&r&&f():e&&e.isNeedOfficialPin?o&&n&&f():!(!o||!n)}function s(e,o){var n=[];for(var r in e)null!=e[r]&&""!==e[r]?n.push({name:r,value:e[r],options:"wq_skey"===r?{maxAge:+o||7200}:{}}):delete e[r];console.info("【登录基础库】更新登录态cookies",n),g.setLoginCookies(n)}function u(e,o){wx.getUserInfo({success:function(n){o(n&&n.userInfo&&n.encryptedData&&n.iv?{code:e,userInfo:n}:{code:e,userInfo:!1})},fail:function(n){o({code:e,userInfo:!1})}})}function d(e){return new Promise(function(o){try{wx.canIUse("getPrivacySetting")?wx.getPrivacySetting({success:function(n){n.needAuthorization?o({code:e,userInfo:!1}):u(e,o)},fail:function(){return o({code:e,userInfo:!1})}}):u(e,o)}catch(n){o({code:e,userInfo:!1})}})}function l(e,o){return new Promise(function(n,r){C.getItem("wqLoginOu","").then(function(r){n({code:e,userInfo:o,ou:r})}).catch(function(e){return r(e)})})}function f(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=e.isUseParam,n=void 0!==o&&o,r=e.pinStatus,t=void 0===r?"not found":r,i=n?parseInt(t):parseInt(g.getCookie("pinStatus"));return[0,4].indexOf(i)>=0}Object.defineProperty(exports,"__esModule",{value:!0}),exports.doLogin=exports.getLoginPromise=exports.clearLoginPromise=void 0;var p="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},g=e(require("../cookie-v2/cookie")),_=require("../request/request.js"),C=e(require("../../npm_base/storage/index")),m=e(require("../navigator.js")),I=e(require("../base64/base64.js")),v=e(require("../url_utils")),y=require("../../common/global_config.js"),O=function(e){return e&&e.__esModule?e:{default:e}}(require("../finger-report/index")),w=require("../../npm_base/page/index"),L=require("../../bases/util.js"),x=null,N=null,U=0,b=0,T=0,h="pages/index/index",R=null,P=[28,200,201,202,203,204,206,207],k={SUCCESS:0,WX_LOGIN_FAIL:11,WX_LOGIN_LIMIT:12,WX_LOGIN_NO_RESPONSE:14,WX_LOGIN_WITH_LOGIN_FAIL:15,WQ_LOGIN_FAIL:-21,WQ_LOGIN_EMPTY_RES:-22,BEYOND_MAX_LAUNCH_LOGIN_COUNT:33,CHECK_OFFICIAL_PIN_FAIL:52,CHECK_OFFICIAL_PIN_ERROR:53,WX_LOGIN_NO_NEED:54,BAD_JS:-111,UNKNOWN_CODE:-112};exports.clearLoginPromise=function(){x=null},exports.getLoginPromise=o,exports.doLogin=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return"[object Object]"!==Object.prototype.toString.call(e)&&(e={}),e.mode="forced",o(e)};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/login/login.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/navigator.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){}function a(){wx.switchTab({url:"/pages/index/index",success:function(){setTimeout(function(){wx.showModal({content:"抱歉，您访问的页面暂时失联中，请稍候再试",confirmText:"好的",showCancel:!1})},200)}})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.onGotoFail=exports.goto=void 0;var i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=(require("../npm_base/string/index"),function(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(a[i]=e[i]);return a.default=e,a}(require("./utils.js"))),o=require("./h5jump.js"),t=require("./pr.js"),s=require("./originConfig.js"),p=require("../bases/util"),r=(new Map,10);exports.goto=function(){var g=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",d=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};"/pages/pingou/item/item"!=g&&"/pages/item/pingou/pingou"!=g||(g="/pages/item/detail/detail");var c=["/pages/pingou/index/index","/pages/pingou/rule/index","/pages/pingou/official_shop/index","/pages/pingou_second/search/search","/pages/pingou/my/my","/pages/pingou/brand/index","/pages/pingou_second/brand/index","/pages/pingou/brand/detail","/pages/pingou_second/brand/detail","/pages/pingou_second/index_sectab/index_sectab","/pages/pingou_second/promote/index","/pages/pingou_second/bipin/index","/pages/pingou/ziying/ziying","pages/pingou_second/ziying/ziying"],f=(g=g.replace(/^\/pages\/item\/(pingou\/pingou|featured\/featured)/,"/pages/item/detail/detail")).split("?")[0];if(c.includes(f)&&u.skipSwitchUrl&&(u.skipSwitchUrl=!1),"string"==typeof d){var l=[d,{}];u=l[0],d=l[1]}"string"==typeof u&&(u={method:u});Object.assign({},d),Object.assign({},u);var x=u.method||"navigateTo",m=[{url:"/pages/my/account/account",appId:"wx91d27dbf599dff74",source:"app_pingou"},{url:"/pages/my_pages/account/account",appId:"wx91d27dbf599dff74",source:"app_pingou"},{url:"/pages/catemarketing/index/index",appId:"wx91d27dbf599dff74",source:"app_pingou"},{url:"/pages/my/ecard/bind/bind",appId:"wx91d27dbf599dff74",source:"app_pingou"},{url:"/pages/my_pages/ecard/bind/bind",appId:"wx91d27dbf599dff74",source:"app_pingou"},{url:"/pages/my/index/index",appId:"wx91d27dbf599dff74",source:"app_pingou"},{url:"/pages/data_station/index/index",appId:"wx91d27dbf599dff74",source:"app_pingou"}],y=m.findIndex(function(e){return 0==g.indexOf(e.url)}),v=-1!=y?m[y].appId:"wx91d27dbf599dff74",_=-1!=y?m[y].source:"";if("wx91d27dbf599dff74"==v||-1==y){if(/^(https?:)?\/\//i.test(g)?(d.encode_url=encodeURIComponent(g),g=(0,p.chooseH5Webview)(g,d,u)):(0,p.isH5Webview)(g)&&(g=(0,p.chooseH5Webview)(g,d,u)),!u.skipSwitchUrl){var h=(0,o.switchUrl)(g,d);g=h.url,d=h.params}if(["/pages/pingou_second/tuan99v2/tuan99v2","/pages/pingou_second/yiyuanxinren/yiyuanxinren","/pages/pingou_second/laoyaoxin/laoyaoxin"].findIndex(function(e){return 0==g.indexOf(e)})>=0){(0,t.addPr)(g,d);for(var b in d)null!==d[b]&&"object"===i(d[b])&&(d[b]=JSON.stringify(d[b]));var w=g+"?"+n.querystring(d,!1);wx.navigateToMiniProgram({appId:"wxca1fe42a16552094",path:w,envVersion:"release",extraData:u.extraData?u.extraData:{}})}else{if(-1!==g.indexOf("?")){var k=g.split("?");g=k[0],d=Object.assign(n.querystr(k[1]).query,d)}"/pages/item/detail/detail"==g&&d.sku&&d.sku.trim&&(d.sku=d.sku.trim()),(0,t.addPr)(g,d),console.info("[goto] --\x3e "+g+" , params: ",d);var T=!1;[/^\/pages\/ac\/ug_factorysite\//i,/^plugin:\/\/unionBlankPlugin\//i,/^\/pages\/family\//i,/^\/pages\/lps\//i,/^\/pages\/jxpp\//i,/^\/pages\/events\/animal-party\//i,/^\/pages\/fission_coupon\//i,/^\/pages\/adpage\//i,/^\/pages\/item\//i,/^\/pages\/xdfxj\//i,/^\/pages\/activity\/xmmn\/pages\//i,/^\/pages\/dd_purchase\//i,/^\/pages\/catemarketing\//i,/^\/pages\/shopx\//i,/^\/pages\/shopfans\//i,/^\/pages\/content\//i,/^\/pages\/marketing\/entry_task\//i,/^\/pages\/marketing\/user-convergence\/findShop\/pages\/smartTerminal\/smartTerminal\//i,/^\/pages\/marketing\/sub-cate\//i,/^\/pages\/marketing\/residential-group\//i,/^\/pages\/marketing\/orange_shop\//i,/^\/pages\/ac\/get_cash\//i,/^\/pages\/mendianStore\//i,/^\/pages\/prewarehouse\//i,/^\/pages\/ac\/musicWebview\//i,/^\/pages\/farm\/pages\/index\/index/i,/^\/pages\/union\/activity\//i,/^\/pages\/marketing\/palace-of-pleasure\//i,/^\/pages\/gold\/item\//i].forEach(function(e){e.test(g)&&(T=!0)});try{if(!T){var j=(0,s.getOriginConfigCache)();console.log("额外path 正则",j),j.forEach(function(e){e&&e.reg&&new RegExp(e.reg).test(g)&&(T=!0)})}}catch(e){console.log("处理异常了")}d=n.querystring(d,T),"/pages/pingou/official_shop/index"==g&&(g="/pages/pingou_second/official_shop/index",x="navigateTo");var I=["/pages/index/index","/pages/catemarketing/index/index","/pages/third-tab/index","/pages/cart/cart/index","/pages/my/index/index"];"/pages/cart/cart/cart"==g?x="navigateTo":-1!=I.findIndex(function(e){return e==g})&&(x="switchTab"),0!==g.indexOf("/pages/index/index")&&0!==g.indexOf("/pages/pingou/index/index")||(getApp({allowDefault:!0}).navigateToIndexByCode=!0);var O=getCurrentPages();"navigateTo"==x&&O.length>=r-3&&(x="redirectTo"),"navigateToByForce"==x&&(x="navigateTo");var S=O.length>1?O[O.length-2]:"";if(S&&S.data&&S.data.autoNavBack){var q=S.route||S.__route__;("function"==typeof S.canAutoNavBack?S.canAutoNavBack(q,g):q==g)&&(x="navigateBack")}"navigateTo"==x&&O.length==r&&(x="redirectTo");var P=u,B=P.fail,C=void 0===B?a:B,D=P.success,M=void 0===D?e:D;"/pages/pingou_second/search/search"==g&&(g="/pages/search_pg/index/index"),"/pages/my_pages/coupon/coupon"==g&&(g="/pages/my_pages/coupon_jd/coupon"),console.log("首次最终跳转",g+"?"+d),wx[x]({url:g+"?"+d,fail:function(e){C(e)},success:M})}}else{(0,t.addPr)(g,d),_&&(d.source=_);for(var N in d)null!==d[N]&&"object"===i(d[N])&&(d[N]=JSON.stringify(d[N]));var U=g+"?"+n.querystring(d,!1);wx.navigateToMiniProgram({appId:v,path:U,envVersion:"release",extraData:u.extraData?u.extraData:{}})}},exports.onGotoFail=a;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/navigator.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/originConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getOriginConfigCache=function(){try{var o=wx.getStorageSync("_cps__origin_config");return o?JSON.parse(o):[]}catch(o){return[]}},function(){try{var o="develop"===(getApp({allowDefault:!0}).env||wx.getAccountInfoSync().miniProgram.envVersion)?"https://storage.jd.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/beta/HdHsiFhG.json?t="+(new Date).getTime():"https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/HdHsiFhG.json?t="+(new Date).getTime();wx.request({url:o,success:function(o){o&&o.data&&o.data.data&&o.data.data.length&&wx.setStorageSync("_cps__origin_config",JSON.stringify(o.data.data[0].arr||[]))},fail:function(t){console.log(o,t)}})}catch(o){console.log(o)}}();
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/originConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/pay_util/payUtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.setUnpl=void 0;var e=require("../../npm_base/cookie/index");exports.setUnpl=function(t){if(t&&0!=t.length){var n=t[0].unpl;n&&(0,e.set)("unpl",n,{maxAge:1296e3})}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/pay_util/payUtil.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/pr.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.addPr=void 0;var e=function(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r]);return n.default=e,n}(require("./utils.js")),n={"/pages/seckill/index/index":{pr:25,next:["/pages/seckill/category/category","/pages/seckill/brand/brand","/pages/seckill/detail/detail","/pages/seckill/cate/cate"]},"/pages/brand/index":{pr:51,next:["/pages/h5/index"]},"/pages/pingou/index/index":{pr:4,next:["/pages/pingou/tuan99/tuan99","/pages/pingou/ziying/ziying","/pages/pingou/my/my"]}};exports.addPr=function(r,a){var i=e.getPageUrl().route,t=n["/"+i];t&&-1!=t.next.findIndex(function(e){return e==r})&&(a.pr=t.pr)};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/pr.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/error.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=typeof t&&"function"!=typeof t?e:t}function o(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}Object.defineProperty(exports,"__esModule",{value:!0});var r={DEFAULT_ERROR:{code:1,message:"网络繁忙，请稍后再试"},TIMEOUT_ERROR:{code:-10,message:"您的网络有点慢"},CONNECT_ERROR:{code:-20,message:"网络连接发起失败"},STATUS_CODE_ERROR:{code:-30,message:"网络响应状态码异常"},REQUEST_ERROR:{code:-40,message:"网络请求发送失败"},GATEWAY_ERROR:{code:-50,message:"网络连接建立失败"},SEND_MSG_ERROR:{code:-424,message:"网络消息发送失败"}},s={code:-415,message:"网络数据解析失败"},n={code:-1024,message:"域名异常，请求无法完成"},R=function(s){function n(o){e(this,n),"string"==typeof o&&(o={message:o});var s=o,R=s.code,c=void 0===R?r.DEFAULT_ERROR.code:R,a=s.message,i=void 0===a?r.DEFAULT_ERROR.message:a,E=s.detail,O=void 0===E?"NETWORK ERROR":E,p=t(this,(n.__proto__||Object.getPrototypeOf(n)).call(this,i));return p.code=c,p.detail=O,p}return o(n,Error),n}();R.NETWORK=r,R.JSON_ERROR=s,R.SPECIAL_DOMAIN=n,exports.JDError=R,exports.NETWORK=r,exports.JSON_ERROR=s,exports.SPECIAL_DOMAIN=n;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/error.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/http.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.HTTP=void 0;var r=function(){function e(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(r,t,n){return t&&e(r.prototype,t),n&&e(r,n),r}}(),t=require("./queue.js"),n=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("./url.js")),u=require("./error.js"),o=!1,a=function(){function a(){e(this,a)}return r(a,null,[{key:"init",value:function(){this.queue=new t.Queue(this.request.bind(this),10,8500)}},{key:"request",value:function(e,r){var t=e.data,n=e.header,o=e.method,a=void 0===o?"GET":o,i=e.dataType,l=void 0===i?"json":i,c=e.priority,s=e.referer;e.http_uri=e.url,e.speed.httpReq=Date.now(),wx.request({url:e.http_uri,data:t,header:Object.assign({wqreferer:s},n),method:a,dataType:l,success:function(t){var n=t.data,o=t.statusCode,a=t.header;e.speed.httpReqSucc=Date.now();var i={code:o,body:n,header:a};if(200!==o){var l=new u.JDError({code:u.JDError.NETWORK.STATUS_CODE_ERROR.code,message:u.JDError.NETWORK.STATUS_CODE_ERROR.message,detail:o});return r(l,i)}return r(null,i)},fail:function(e){if("REPORT"==c&&/\bUTF-?8\b/i.test(e&&e.errMsg))return r(null,{code:200,body:{},header:n});var t=new u.JDError({code:u.JDError.NETWORK.REQUEST_ERROR.code,message:u.JDError.NETWORK.REQUEST_ERROR.message,detail:e});return r(t)},blocking:function(){r("limiter-blocking",{},function(e){return r=e})}})}},{key:"push",value:function(e){e.channel="http",e.speed.httpPush=Date.now(),this.queue.push(e,this.getHandler.bind(this),"",function(e){return function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments[2];"limiter-blocking"!==r?e(r,t):n&&n(e)}})}},{key:"getHandler",value:function(e,r,t){try{if(e)return r.callback(e,t);var n=t.body,u=t.header;return r.callback(null,{body:n,header:u})}catch(e){console.warn("handler",e)}}},{key:"getURI",value:function(e){return n.toProxyURI(e.url,e.encoding)}},{key:"setDebugMode",value:function(){o=!0,console.warn("[HTTP.setDebugMode] 启用HTTP 直连调试！")}}]),a}();a.init(),exports.HTTP=a;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/http.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/params-sign.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.paramsSign=void 0;var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../npm_base/js-security-jdxcx/index")),t=require("../../libs/sha256.js");exports.paramsSign=function(r){var i=r.verifyCode,s=r.data,u=r.color;try{if(!i||!s||"object"!==(void 0===s?"undefined":o(s)))return Promise.resolve(s);var c=e({},s);return u&&(c={appid:s.appid,client:s.client,clientVersion:s.clientVersion,functionId:s.functionId,t:s.t,sign:s.sign,jsonp:s.jsonp},s&&s.body&&(c.body=(0,t.sha256_digest)(s.body).toString())),new n.default({appId:i,debug:!1,onSign:function(){},onRequestTokenRemotely:function(){},onRequestToken:function(){}}).sign(c)}catch(e){return Promise.resolve(s)}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/params-sign.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/plugins/cache.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}function r(e,r){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!r||"object"!=typeof r&&"function"!=typeof r?e:r}function t(e,r){if("function"!=typeof r&&null!==r)throw new TypeError("Super expression must either be null or a function, not "+typeof r);e.prototype=Object.create(r&&r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),r&&(Object.setPrototypeOf?Object.setPrototypeOf(e,r):e.__proto__=r)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.Cache=void 0;var n=function(){function e(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(r,t,n){return t&&e(r.prototype,t),n&&e(r,n),r}}(),o=require("./plugin.js"),u=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../npm_base/storage/index")),i=function(i){function a(){return e(this,a),r(this,(a.__proto__||Object.getPrototypeOf(a)).apply(this,arguments))}return t(a,o.Plugin),n(a,null,[{key:"request",value:function(e,r){if(e.ignoreCache||!e.expire)return r();var t="Request_"+(e.cacheKey||e.url);u.getItem(t).then(function(t){var n=t.body,o=t.header;return e.cached=!0,e.code=200,e.rawBody=JSON.stringify(n),e.body=n,e.resHeader=o,r()},function(e){return r()})}},{key:"response",value:function(e,r){if(e.error)return r();if(!e.expire)return r();var t="Request_"+(e.cacheKey||e.url);e.handler.clearCache=function(){u.removeItem(t)},r(),e.cached||u.setItem(t,{body:e.body,header:e.resHeader},{expire:e.expire})}}]),a}();exports.Cache=i;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/plugins/cache.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/plugins/dispatcher.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=typeof t&&"function"!=typeof t?e:t}function r(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.Dispatcher=void 0;var n=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),o=require("./plugin.js"),u=require("../http.js"),i=function(i){function c(){return e(this,c),t(this,(c.__proto__||Object.getPrototypeOf(c)).apply(this,arguments))}return r(c,o.Plugin),n(c,null,[{key:"request",value:function(e,t){return e.cached?t():(e.callback=t,u.HTTP.push(e))}},{key:"response",value:function(e,t){t()}}]),c}();exports.Dispatcher=i;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/plugins/dispatcher.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/plugins/plugin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var n=function(){function e(e,n){for(var t=0;t<n.length;t++){var r=n[t];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(n,t,r){return t&&e(n.prototype,t),r&&e(n,r),n}}(),t=function(){function t(){e(this,t)}return n(t,null,[{key:"request",value:function(e,n){n()}},{key:"response",value:function(e,n){n()}}]),t}();exports.Plugin=t;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/plugins/plugin.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/plugins/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=typeof t&&"function"!=typeof t?e:t}function r(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.Report=void 0;var n=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),o=require("./plugin.js"),i=function(i){function u(){return e(this,u),t(this,(u.__proto__||Object.getPrototypeOf(u)).apply(this,arguments))}return r(u,o.Plugin),n(u,null,[{key:"response",value:function(e,t){t()}}]),u}();exports.Report=i;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/plugins/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/plugins/setCookie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}function r(e,r){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!r||"object"!=typeof r&&"function"!=typeof r?e:r}function t(e,r){if("function"!=typeof r&&null!==r)throw new TypeError("Super expression must either be null or a function, not "+typeof r);e.prototype=Object.create(r&&r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),r&&(Object.setPrototypeOf?Object.setPrototypeOf(e,r):e.__proto__=r)}function n(e){if(e.header&&e.header["set-cookie"]&&e.header["set-cookie"].length){var r={};e.header["set-cookie"].forEach(function(e){var t=e.split(";"),n={};n.kvs=t.shift();var o=n.kvs.split("=");if(2!=o.length)return console.error("cookie value error ",n.kvs);t.forEach(function(e){return e.match(/^\s*Expires=/i)?(n.expires=new Date(e.split("=")[1]),n.expires):e.match(/^\s*Max-age=/i)?(n.maxAge=e.split("=")[1],n.maxAge):void 0}),r[o[0]]={key:o[0],value:o[1],expires:n.expires,maxAge:n.maxAge},["pin","jdpin"].indexOf(o[0])>-1&&(r[o[0]].value=decodeURIComponent(o[1].replace(/%u([A-F0-9]{2})([A-F0-9]{2})/g,"%$1%$2")))}),a.setCookie({data:r,cb:e.cb})}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.SetCookie=void 0;var o=function(){function e(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(r,t,n){return t&&e(r.prototype,t),n&&e(r,n),r}}(),i=require("./plugin.js"),a=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../cookie-v2/cookie.js")),u=["wq_uits","jdAddrId","wid","wq_uin","wq_skey","open_id","wxapp_openid","unionid","wq_unionid","pin","jdpin","pinStatus","mcossmd","cartNum","cartLastOpTime"],s=function(a){function s(){return e(this,s),r(this,(s.__proto__||Object.getPrototypeOf(s)).apply(this,arguments))}return t(s,i.Plugin),o(s,null,[{key:"response",value:function(e,r){if(r(),e.resHeader){var t=e.resHeader["set-cookie"]||e.resHeader["Set-Cookie"]||[];if("string"==typeof t&&(t=t.replace(/(Expires=[^;]+),/gi,"$1_").split(",").map(function(e){return e.replace(/(Expires=[^;]+)_/,"$1,")})),!Array.isArray(t))return;var o=(t=t.map(function(e){return e.trim()})).filter(function(e){var r=e.substr(0,e.indexOf("="));return-1!==u.findIndex(function(e){return e===r})});e.resHeader["set-cookie"]=o}n({header:e.resHeader})}}]),s}();exports.SetCookie=s;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/plugins/setCookie.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/process.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e,t){var n=new r.Task(e,t);return n.speed.start=Date.now(),n.requestStart=Date.now(),a(n,function(){n.requestEnd=Date.now();var e={body:n.body,header:n.resHeader,handler:n.handler};return t(n.error,e)})};var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../libs/async.min.js")),r=require("./task.js"),t=require("./plugins/report.js"),n=require("./plugins/setCookie.js"),u=require("./plugins/cache.js"),s=require("./plugins/dispatcher.js"),i=[t.Report,n.SetCookie,u.Cache];i.push(s.Dispatcher);var a=function(r){return function(t,n){e.default.applyEachSeries(r.map(function(e){return e.request.bind(e)}),t,function(){e.default.applyEachSeries(r.slice().reverse().map(function(e){return e.response.bind(e)}),t,function(){n(t)})})}}(i);
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/process.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/queue.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.PRIORITY=exports.Queue=void 0;var r=function(){function e(e,r){for(var t=0;t<r.length;t++){var o=r[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(r,t,o){return t&&e(r.prototype,t),o&&e(r,o),r}}(),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../libs/async.min.js")),o=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("./util.js")),n=require("./error.js"),u=8e3,i={RETRY:0,HIGH:10,NORMAL:20,REPORT:30},a=function(){function a(r){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:5;arguments.length>2&&void 0!==arguments[2]&&arguments[2];e(this,a),this._request=r,this._queue=t.default.priorityQueue(this.worker.bind(this),o)}return r(a,[{key:"push",value:function(e,r,t,o){return e.uniKey&&this._queue.remove(a.testUniKey(e.uniKey)),t=t||e.priority||"NORMAL",t=i[t]||i.NORMAL,this._queue.push(e,t,o?o(this.callback(e,r)):this.callback(e,r))}},{key:"worker",value:function(e,r){e.requestTime=Date.now(),t.default.timeout(this._request,e.timeout||u)(e,r)}},{key:"callback",value:function(e,r){var t=this;return function(o){var u=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e.responseTime=Date.now();var i=u.code,s=u.body,c=u.header;if(e.code=i,e.rawBody=s,e.resHeader=c,!o){var d=a.formatBody(e);return e.body=d,r(e.error,e,{code:i,body:d,header:c})}if("ETIMEDOUT"==o.code&&(o=new n.JDError({code:n.JDError.NETWORK.TIMEOUT_ERROR.code,message:n.JDError.NETWORK.TIMEOUT_ERROR.message,detail:o.code})),e.responseList.push({url:e.url,code:i,rawBody:e.rawBody,resHeader:e.resHeader,requestTime:e.requestTime,responseTime:e.responseTime,channel:e.channel,error:o}),302==i&&c&&c.Location&&/(jd|jingxi)\.com\//.test(c.Location)){e.referrer=e.url;var l=c.Location.trim().replace(/^(http:)?\/\//,"https://");return e.url=l,t.push(e,r,"RETRY")}return"REPORT"!==e.priority&&(o.code!=n.JDError.NETWORK.CONNECT_ERROR.code&&o.code!=n.JDError.NETWORK.GATEWAY_ERROR.code||(e.retryNum=0),e.retryNum)?(e.retryNum-=1,t.push(e,r,"RETRY")):(e.responseList.pop(),e.error=o,r(o,e))}}},{key:"workers",get:function(){return this._queue.workersList()}}],[{key:"testUniKey",value:function(e){return function(r){var t=r.data;r.priority;return t.uniKey==e}}},{key:"formatBody",value:function(e){switch(e.dataType){case"json":"string"!=typeof e.rawBody||e.rawBody.trim()||(e.rawBody="{}"),-1!=e.url.indexOf("/recovery")&&"string"==typeof e.rawBody&&(e.rawBody=e.rawBody.replace(/<!--recovery.*?-->/,""));var r=o.formatJSON(e.rawBody),t=r.error,u=r.data,i=r.timeSpent;return void 0!==i&&(e.speed.jsonParse=i),t?void(e.error=new n.JDError({code:n.JDError.JSON_ERROR.code,message:n.JDError.JSON_ERROR.message,detail:t})):u;case"text":default:return e.rawBody}}}]),a}();exports.Queue=a,exports.PRIORITY=i;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/queue.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(){var e=getApp({allowDefault:!0})||{},t=(0,d.getIndependentSystemInfo)()||{};return{loginType:"11",clientType:"wxapp",client:"ios"==t.platform?"apple":"android",clientVersion:e.version||"",build:"",osVersion:t.system||"",screen:t.screenWidth+"*"+t.screenHeight||"",networkType:e.networkType||"",d_brand:t.brand||"",d_model:t.model||"",lang:t.language||"",uuid:l.get("wq_unionid")||l.get("unionid")}}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:void 0;if(!/^https:\/\//.test(e.url)){var o=/^(http:)?\/\//;if(!o.test(e.url))throw new Error("Invalid Url: "+e.url);e.url=e.url.replace(o,"https://")}return new Promise(function(o,n){var i=e.verifyCode||"",p=e.color||!1;e.data=p?s({},t(),e.data):e.data,(0,u.paramsSign)({color:p,verifyCode:i,data:s({},e.data)}).then(function(t){function u(){(0,a.default)(l,function(e,t){return e?(r&&r(e),n(e)):(r&&r(null,t),o(t))})}var l=e;i&&t.h5st&&(l.data=p?s({},e.data,{h5st:t.h5st,_ste:2}):s({},e.data,{h5st:t.h5st,_stk:t._stk||"",_ste:2})),e.eidReport?c.report(e.eidRequired).then(function(e){l.data=s({},l.data||{},e),u()}):u()})})}function o(e,t,r){"function"==typeof t&&(r=t);var o={};return"object"===(void 0===t?"undefined":i(t))?Object.assign(o,{data:t},{url:e}):"string"==typeof e?Object.assign(o,{url:e}):Object.assign(o,e),{options:o,cb:r}}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"GET";return function(t,n,i){var s=o(t,n,i),a=s.options,u=s.cb;return a.method=e,r(a,u)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.del=exports.put=exports.post=exports.get=exports.request=void 0;var i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},s=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},a=e(require("./process.js")),u=require("./params-sign.js"),p=e(require("../finger-report/index")),l=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../npm_base/cookie/index")),d=require("../../utils/common.js"),c=new p.default({from:5310,channel:"jdprogram"});r.get=n("GET"),r.post=n("POST"),r.put=n("PUT"),r.del=n("DELETE"),exports.request=r;exports.get=n("GET"),exports.post=n("POST"),exports.put=n("PUT"),exports.del=n("DELETE");
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/task.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function r(){}Object.defineProperty(exports,"__esModule",{value:!0}),exports.Task=void 0;var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},o=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),a=require("../../npm_base/string/index"),i=e(require("./util.js")),u=e(require("../cookie-v2/cookie.js")),c=1,l=function(){function e(n){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r;return t(this,e),n.id=Number.isInteger(n.id)?n.id:c++,n.method=n.method||"GET",n.dataType=n.dataType||"json",n.encoding=n.encoding||"UTF8",n.priority=n.priority||"NORMAL",n.retry="number"==typeof n.retry?n.retry:1,n.retryNum=n.retry,n.exchange=void 0===n.exchange||!!n.exchange,n.exchangeFlag=n.exchange,n.responseList=[],n.callback=o,n.handler={clearCache:function(){}},n.speed={},"http-direct"===n.channel&&(n.channel="http",n._httpDirect=!0,n.exchangeFlag=!1),e.handleSpecialURL(n),n.url=e.formatURL(n),n.data=e.formatData(n),n.header=e.getHeader(n),n.referer=e.getReferer(n),n.expire&&!n.cacheKey&&console.warn("[request] 未指定 cacheKey! url: "+n.url+", referer: "+n.referer),n}return o(e,null,[{key:"getToken",value:function(){var e=u.getCookie("wq_skey");return{g_ty:"ls",g_tk:e?(0,a.time33)(e):""}}},{key:"formatURL",value:function(t){var r=t.url,o=t.method,a=t.data,u=t.noToken?null:e.getToken(),c=r.indexOf("?")>-1?"&":"?";return"GET"==o&&"object"===(void 0===a?"undefined":n(a))?r+c+i.toFormData(Object.assign({},a,u||{})):u?r+c+i.toFormData(u):r}},{key:"formatData",value:function(e){var t=e.method,r=e.data,n=e.header,o=void 0===n?{}:n;switch(e.rawData=r,t){case"GET":return"";case"POST":return"application/json"===o["Content-Type"]?r:i.toFormData(r);default:return r}}},{key:"getHeader",value:function(e){var t=e.method,r=e.header,n={Cookie:u.getCookie()};return"POST"==t&&(n["Content-Type"]="application/x-www-form-urlencoded"),Object.assign({},n,r)}},{key:"getReferer",value:function(e){var t=e.header,r=e.useCustomRoute,n="function"==typeof getCurrentPages&&getCurrentPages()||[],o=n[n.length-1]||{},a=void 0;if(r)a=o.customRoute;else{var i=t.referer||"";0===i.indexOf("pages/")&&(a=i,delete t.referer)}return a||(a=o.route||o.__route__||"pages/index/index"),"http://wq.jd.com/wxapp/"+a}},{key:"handleSpecialURL",value:function(e){[/^(https?:)?\/\/api\.m\.jd\.com/].some(function(t){return t.test(e.url)})&&(e.channel="http",e._httpDirect=!0,e.exchangeFlag=!1)}}]),e}();exports.Task=l;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/task.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/url.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=n.exec(t);if(o)return{source:o[0],protocol:o[1],slash:o[2],host:o[3],port:o[4],path:o[5],query:o[6],hash:o[7]}}function o(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").replace(/^(http(s)?:)?\/\//i,"/")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.addUrlParam=exports.toProxyURI=exports.toSocketURI=exports.parse=void 0;var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},e=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(o[r]=t[r]);return o.default=t,o}(require("../../api/APIs")),n=/^(?:([A-Za-z]+):)?(\/{0,3})([0-9.\-A-Za-z]+)(?::(\d+))?(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/,i=[e.API_GATEWAY_DOMAIN];exports.parse=t,exports.toSocketURI=o,exports.toProxyURI=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments[1],u=t(r);if(!u)return r;if(-1!=i.findIndex(function(t){return t==u.host}))return r;var p=o(r);return"GBK"==n?"https://"+e.API_GATEWAY_DOMAIN+"/g2u"+p:"https://"+e.API_GATEWAY_DOMAIN+p},exports.addUrlParam=function(t,o){if(t&&o&&"object"==(void 0===o?"undefined":r(o))){var e=[];for(var n in o)o.hasOwnProperty(n)&&e.push(n+"="+encodeURIComponent(o[n]));if(e[0]){var i=e.join("&");t=t.indexOf("?")>-1?t+"&"+i:t+"?"+i}}return t};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/url.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/request/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r){if("string"!=typeof r)return r;try{r=(r=r.replace(/^\w*\s*\{?\s*\w*\s*\(/,"")).replace(/\);?\s*$|\);?\s*\}$|\)\s*;?\}\s*\w+\s*\(\w*\)\s*\{?[^£]*\}?$/,"")}catch(r){console.error(r.message)}return r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.toFormData=exports.formatJSON=void 0;var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(r){return typeof r}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},o=require("../../npm_base/json/index");exports.formatJSON=function(t){if(!t)return{error:"数据不能为空"};if("object"==(void 0===t?"undefined":e(t)))return{data:t};if("string"==typeof t&&t.match(/^\s*<[!\w]+/))return{error:"数据为 HTML 格式"};var n=r(t);if("string"==typeof n&&n.match(/^[a-zA-Z_0-9]/))return{error:"非法 JSON 格式"};if("object"!=(void 0===n?"undefined":e(n)))try{var s=Date.now();return{data:(0,o.parse)(n),timeSpent:Date.now()-s}}catch(r){return console.error("JSON parse error",r),{error:r.message}}return{error:"非法字符串"}},exports.toFormData=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=[];for(var o in r)e.push(encodeURIComponent(o)+"="+encodeURIComponent(r[o]));return e.join("&")};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/request/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/url_utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getQueryObject=exports.setUrlParamByObject=void 0;var e=require("../npm_base/url/index");exports.setUrlParamByObject=e.addUrlParam,exports.getQueryObject=function(r){return(0,e.parseUrl)(r).queryObj};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/url_utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r,t){return Object.prototype.toString.call(r)==="[object "+t+"]"}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCurrentPageRoute=exports.isType=exports.getRandomIDPro=exports.getUrlParam=exports.formatString=exports.getPageUrl=exports.querystring=exports.querystr=void 0;var t=function(){function r(r,t){var e=[],o=!0,n=!1,i=void 0;try{for(var a,u=r[Symbol.iterator]();!(o=(a=u.next()).done)&&(e.push(a.value),!t||e.length!==t);o=!0);}catch(r){n=!0,i=r}finally{try{!o&&u.return&&u.return()}finally{if(n)throw i}}return e}return function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return r(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),e=require("../npm_base/object/index"),o=require("../npm_base/url/index");exports.querystr=function(r){if((0,e.isPlainObject)(r))return(0,o.objToQuerystring)(r);if("string"==typeof r){var n=r.split("#"),i=t(n,2),a=i[0],u=i[1],s={hash:void 0===u?"":u};return s.query=(0,o.querystringToObj)(a),s}return r},exports.querystring=o.objToQuerystring,exports.getPageUrl=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;if(!r){var t=getCurrentPages();r=t[t.length-1]}var e=r&&(r.route||r.__route__)||"app.js";return{route:e,vurl:"http://wq.jd.com/wxapp/"+e,options:r?r.options:{}}},exports.formatString=function(t){var e=t.str,o=t.len,n=t.ele,i=void 0===n?"0":n,a=t.type,u=void 0===a?"prefix":a;if(!(r(e,"String")&&o&&r(o,"Number")&&r(i,"String")&&1===i.length))throw new Error("==>formatString：输入不合法。");for(var s=e.length,p="",l=0;l<o-s;l++)p+=i;return"prefix"===u?p+e:e+p},exports.getUrlParam=o.getUrlParam,exports.getRandomIDPro=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=r.size,e=void 0===t?10:t,o=r.dictType,n=void 0===o?"number":o,i=r.customDict,a=void 0,u="";if(i&&"string"==typeof i)a=i;else switch(n){case"alphabet":a="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";break;case"max":a="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-";break;case"number":default:a="0123456789"}for(;e--;)u+=a[Math.random()*a.length|0];return u},exports.isType=r,exports.getCurrentPageRoute=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;try{return r||(r=getCurrentPages().pop()),r&&(r.route||r.__route__)||"app.js"}catch(r){}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/libs/async.min.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(n){return typeof n}:function(n){return n&&"function"==typeof Symbol&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n};!function(t,e){"object"==("undefined"==typeof exports?"undefined":n(exports))&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e(t.async=t.async||{})}(void 0,function(t){function e(n,t){t|=0;for(var e=Math.max(n.length-t,0),r=Array(e),u=0;u<e;u++)r[u]=n[t+u];return r}function r(t){var e=void 0===t?"undefined":n(t);return null!=t&&("object"==e||"function"==e)}function u(n){setTimeout(n,0)}function o(n){return function(t){var r=e(arguments,1);n(function(){t.apply(null,r)})}}function i(n){return et(function(t,e){var u;try{u=n.apply(this,t)}catch(n){return e(n)}r(u)&&"function"==typeof u.then?u.then(function(n){c(e,null,n)},function(n){c(e,n.message?n:new Error(n))}):e(null,u)})}function c(n,t,e){try{n(t,e)}catch(n){ot(f,n)}}function f(n){throw n}function a(n){return it&&"AsyncFunction"===n[Symbol.toStringTag]}function l(n){return a(n)?i(n):n}function s(n){return function(t){var r=e(arguments,1),u=et(function(e,r){var u=this;return n(t,function(n,t){l(n).apply(u,e.concat(t))},r)});return r.length?u.apply(this,r):u}}function p(n){var t=pt.call(n,yt),e=n[yt];try{n[yt]=void 0;var r=!0}catch(n){}var u=ht.call(n);return r&&(t?n[yt]=e:delete n[yt]),u}function h(n){return dt.call(n)}function y(n){return null==n?void 0===n?mt:vt:(n=Object(n),gt&&gt in n?p(n):h(n))}function d(n){if(!r(n))return!1;var t=y(n);return t==jt||t==St||t==bt||t==kt}function v(n){return"number"==typeof n&&n>-1&&n%1==0&&n<=Lt}function m(n){return null!=n&&v(n.length)&&!d(n)}function g(){}function b(n){return function(){if(null!==n){var t=n;n=null,t.apply(this,arguments)}}}function j(n,t){for(var e=-1,r=Array(n);++e<n;)r[e]=t(e);return r}function S(t){return null!=t&&"object"==(void 0===t?"undefined":n(t))}function k(n){return S(n)&&y(n)==Et}function L(n,t){return!!(t=null==t?Pt:t)&&("number"==typeof n||Vt.test(n))&&n>-1&&n%1==0&&n<t}function O(n,t){var e=It(n),r=!e&&Ft(n),u=!e&&!r&&zt(n),o=!e&&!r&&!u&&Nt(n),i=e||r||u||o,c=i?j(n.length,String):[],f=c.length;for(var a in n)!t&&!Qt.call(n,a)||i&&("length"==a||u&&("offset"==a||"parent"==a)||o&&("buffer"==a||"byteLength"==a||"byteOffset"==a)||L(a,f))||c.push(a);return c}function w(n){var t=n&&n.constructor;return n===("function"==typeof t&&t.prototype||Gt)}function x(n){if(!w(n))return Ht(n);var t=[];for(var e in Object(n))Jt.call(n,e)&&"constructor"!=e&&t.push(e);return t}function E(n){return m(n)?O(n):x(n)}function A(n){var t=-1,e=n.length;return function(){return++t<e?{value:n[t],key:t}:null}}function T(n){var t=-1;return function(){var e=n.next();return e.done?null:(t++,{value:e.value,key:t})}}function B(n){var t=E(n),e=-1,r=t.length;return function(){var u=t[++e];return e<r?{value:n[u],key:u}:null}}function F(n){if(m(n))return A(n);var t=xt(n);return t?T(t):B(n)}function I(n){return function(){if(null===n)throw new Error("Callback was already called.");var t=n;n=null,t.apply(this,arguments)}}function _(n){return function(t,e,r){function u(n,t){if(f-=1,n)c=!0,r(n);else{if(t===Ot||c&&f<=0)return c=!0,r(null);o()}}function o(){for(;f<n&&!c;){var t=i();if(null===t)return c=!0,void(f<=0&&r(null));f+=1,e(t.value,t.key,I(u))}}if(r=b(r||g),n<=0||!t)return r(null);var i=F(t),c=!1,f=0;o()}}function M(n,t,e,r){_(t)(n,l(e),r)}function U(n,t){return function(e,r,u){return n(e,t,r,u)}}function z(n,t,e){e=b(e||g);var r=0,u=0,o=n.length;for(0===o&&e(null);r<o;r++)t(n[r],r,I(function(n,t){n?e(n):++u!==o&&t!==Ot||e(null)}))}function P(n){return function(t,e,r){return n(Xt,t,l(e),r)}}function V(n,t,e,r){r=r||g,t=t||[];var u=[],o=0,i=l(e);n(t,function(n,t,e){var r=o++;i(n,function(n,t){u[r]=t,e(n)})},function(n){r(n,u)})}function q(n){return function(t,e,r,u){return n(_(e),t,l(r),u)}}function D(n,t){for(var e=-1,r=null==n?0:n.length;++e<r&&!1!==t(n[e],e,n););return n}function R(n,t){return n&&ue(n,t,E)}function C(n,t,e,r){for(var u=n.length,o=e+(r?1:-1);r?o--:++o<u;)if(t(n[o],o,n))return o;return-1}function $(n){return n!==n}function W(n,t,e){for(var r=e-1,u=n.length;++r<u;)if(n[r]===t)return r;return-1}function N(n,t,e){return t===t?W(n,t,e):C(n,$,e)}function Q(n,t){for(var e=-1,r=null==n?0:n.length,u=Array(r);++e<r;)u[e]=t(n[e],e,n);return u}function G(t){return"symbol"==(void 0===t?"undefined":n(t))||S(t)&&y(t)==ie}function H(n){if("string"==typeof n)return n;if(It(n))return Q(n,H)+"";if(G(n))return ae?ae.call(n):"";var t=n+"";return"0"==t&&1/n==-ce?"-0":t}function J(n,t,e){var r=-1,u=n.length;t<0&&(t=-t>u?0:u+t),(e=e>u?u:e)<0&&(e+=u),u=t>e?0:e-t>>>0,t>>>=0;for(var o=Array(u);++r<u;)o[r]=n[r+t];return o}function K(n,t,e){var r=n.length;return e=void 0===e?r:e,!t&&e>=r?n:J(n,t,e)}function X(n,t){for(var e=n.length;e--&&N(t,n[e],0)>-1;);return e}function Y(n,t){for(var e=-1,r=n.length;++e<r&&N(t,n[e],0)>-1;);return e}function Z(n){return n.split("")}function nn(n){return le.test(n)}function tn(n){return n.match(Se)||[]}function en(n){return nn(n)?tn(n):Z(n)}function rn(n){return null==n?"":H(n)}function un(n,t,e){if((n=rn(n))&&(e||void 0===t))return n.replace(ke,"");if(!n||!(t=H(t)))return n;var r=en(n),u=en(t);return K(r,Y(r,u),X(r,u)+1).join("")}function on(n){return n=n.toString().replace(xe,""),n=n.match(Le)[2].replace(" ",""),n=n?n.split(Oe):[],n=n.map(function(n){return un(n.replace(we,""))})}function cn(n,t){var e={};R(n,function(n,t){function r(t,e){var r=Q(u,function(n){return t[n]});r.push(e),l(n).apply(null,r)}var u,o=a(n),i=!o&&1===n.length||o&&0===n.length;if(It(n))u=n.slice(0,-1),n=n[n.length-1],e[t]=u.concat(u.length>0?r:n);else if(i)e[t]=n;else{if(u=on(n),0===n.length&&!o&&0===u.length)throw new Error("autoInject task functions require explicit parameters.");o||u.pop(),e[t]=u.concat(r)}}),oe(e,t)}function fn(){this.head=this.tail=null,this.length=0}function an(n,t){n.length=1,n.head=n.tail=t}function ln(n,t,e){function r(n,t,e){if(null!=e&&"function"!=typeof e)throw new Error("task callback must be a function");if(a.started=!0,It(n)||(n=[n]),0===n.length&&a.idle())return ot(function(){a.drain()});for(var r=0,u=n.length;r<u;r++){var o={data:n[r],callback:e||g};t?a._tasks.unshift(o):a._tasks.push(o)}ot(a.process)}function u(n){return function(t){i-=1;for(var e=0,r=n.length;e<r;e++){var u=n[e],o=N(c,u,0);o>=0&&c.splice(o,1),u.callback.apply(u,arguments),null!=t&&a.error(t,u.data)}i<=a.concurrency-a.buffer&&a.unsaturated(),a.idle()&&a.drain(),a.process()}}if(null==t)t=1;else if(0===t)throw new Error("Concurrency must not be zero");var o=l(n),i=0,c=[],f=!1,a={_tasks:new fn,concurrency:t,payload:e,saturated:g,unsaturated:g,buffer:t/4,empty:g,drain:g,error:g,started:!1,paused:!1,push:function(n,t){r(n,!1,t)},kill:function(){a.drain=g,a._tasks.empty()},unshift:function(n,t){r(n,!0,t)},remove:function(n){a._tasks.remove(n)},process:function(){if(!f){for(f=!0;!a.paused&&i<a.concurrency&&a._tasks.length;){var n=[],t=[],e=a._tasks.length;a.payload&&(e=Math.min(e,a.payload));for(var r=0;r<e;r++){var l=a._tasks.shift();n.push(l),c.push(l),t.push(l.data)}i+=1,0===a._tasks.length&&a.empty(),i===a.concurrency&&a.saturated();var s=I(u(n));o(t,s)}f=!1}},length:function(){return a._tasks.length},running:function(){return i},workersList:function(){return c},idle:function(){return a._tasks.length+i===0},pause:function(){a.paused=!0},resume:function(){!1!==a.paused&&(a.paused=!1,ot(a.process))}};return a}function sn(n,t){return ln(n,1,t)}function pn(n,t,e,r){r=b(r||g);var u=l(e);Ae(n,function(n,e,r){u(t,n,function(n,e){t=e,r(n)})},function(n){r(n,t)})}function hn(){var n=Q(arguments,l);return function(){var t=e(arguments),r=this,u=t[t.length-1];"function"==typeof u?t.pop():u=g,pn(n,t,function(n,t,u){t.apply(r,n.concat(function(n){var t=e(arguments,1);u(n,t)}))},function(n,t){u.apply(r,[n].concat(t))})}}function yn(n){return n}function dn(n,t){return function(e,r,u,o){o=o||g;var i,c=!1;e(r,function(e,r,o){u(e,function(r,u){r?o(r):n(u)&&!i?(c=!0,i=t(!0,e),o(null,Ot)):o()})},function(n){n?o(n):o(null,c?i:t(!1))})}}function vn(n,t){return t}function mn(t){return function(r){var u=e(arguments,1);u.push(function(r){var u=e(arguments,1);"object"==("undefined"==typeof console?"undefined":n(console))&&(r?console.error&&console.error(r):console[t]&&D(u,function(n){console[t](n)}))}),l(r).apply(null,u)}}function gn(n,t,r){function u(n){if(n)return r(n);var t=e(arguments,1);t.push(o),c.apply(this,t)}function o(n,t){return n?r(n):t?void i(u):r(null)}r=I(r||g);var i=l(n),c=l(t);o(null,!0)}function bn(n,t,r){r=I(r||g);var u=l(n);u(function n(o){if(o)return r(o);var i=e(arguments,1);return t.apply(this,i)?u(n):void r.apply(null,[null].concat(i))})}function jn(n,t,e){bn(n,function(){return!t.apply(this,arguments)},e)}function Sn(n,t,e){function r(n){return n?e(n):void i(u)}function u(n,t){return n?e(n):t?void o(r):e(null)}e=I(e||g);var o=l(t),i=l(n);i(u)}function kn(n){return function(t,e,r){return n(t,r)}}function Ln(n,t,e){Xt(n,kn(l(t)),e)}function On(n,t,e,r){_(t)(n,kn(l(e)),r)}function wn(n){return a(n)?n:et(function(t,e){var r=!0;t.push(function(){var n=arguments;r?ot(function(){e.apply(null,n)}):e.apply(null,n)}),n.apply(this,t),r=!1})}function xn(n){return!n}function En(n){return function(t){return null==t?void 0:t[n]}}function An(n,t,e,r){var u=new Array(t.length);n(t,function(n,t,r){e(n,function(n,e){u[t]=!!e,r(n)})},function(n){if(n)return r(n);for(var e=[],o=0;o<t.length;o++)u[o]&&e.push(t[o]);r(null,e)})}function Tn(n,t,e,r){var u=[];n(t,function(n,t,r){e(n,function(e,o){e?r(e):(o&&u.push({index:t,value:n}),r())})},function(n){n?r(n):r(null,Q(u.sort(function(n,t){return n.index-t.index}),En("value")))})}function Bn(n,t,e,r){(m(t)?An:Tn)(n,t,l(e),r||g)}function Fn(n,t){function e(n){return n?r(n):void u(e)}var r=I(t||g),u=l(wn(n));e()}function In(n,t,e,r){r=b(r||g);var u={},o=l(e);M(n,t,function(n,t,e){o(n,t,function(n,r){return n?e(n):(u[t]=r,void e())})},function(n){r(n,u)})}function _n(n,t){return t in n}function Mn(n,t){var r=Object.create(null),u=Object.create(null);t=t||yn;var o=l(n),i=et(function(n,i){var c=t.apply(null,n);_n(r,c)?ot(function(){i.apply(null,r[c])}):_n(u,c)?u[c].push(i):(u[c]=[i],o.apply(null,n.concat(function(){var n=e(arguments);r[c]=n;var t=u[c];delete u[c];for(var o=0,i=t.length;o<i;o++)t[o].apply(null,n)})))});return i.memo=r,i.unmemoized=n,i}function Un(n,t,r){r=r||g;var u=m(t)?[]:{};n(t,function(n,t,r){l(n)(function(n,o){arguments.length>2&&(o=e(arguments,1)),u[t]=o,r(n)})},function(n){r(n,u)})}function zn(n,t){Un(Xt,n,t)}function Pn(n,t,e){Un(_(t),n,e)}function Vn(n,t){if(t=b(t||g),!It(n))return t(new TypeError("First argument to race must be an array of functions"));if(!n.length)return t();for(var e=0,r=n.length;e<r;e++)l(n[e])(t)}function qn(n,t,r,u){pn(e(n).reverse(),t,r,u)}function Dn(n){var t=l(n);return et(function(n,r){return n.push(function(n,t){if(n)r(null,{error:n});else{var u;u=arguments.length<=2?t:e(arguments,1),r(null,{value:u})}}),t.apply(this,n)})}function Rn(n,t,e,r){Bn(n,t,function(n,t){e(n,function(n,e){t(n,!e)})},r)}function Cn(n){var t;return It(n)?t=Q(n,Dn):(t={},R(n,function(n,e){t[e]=Dn.call(this,n)})),t}function $n(n){return function(){return n}}function Wn(t,e,r){function u(){f(function(n){n&&a++<c.times&&("function"!=typeof c.errorFilter||c.errorFilter(n))?setTimeout(u,c.intervalFunc(a)):r.apply(null,arguments)})}var o=5,i=0,c={times:o,intervalFunc:$n(i)};if(arguments.length<3&&"function"==typeof t?(r=e||g,e=t):(function(t,e){if("object"==(void 0===e?"undefined":n(e)))t.times=+e.times||o,t.intervalFunc="function"==typeof e.interval?e.interval:$n(+e.interval||i),t.errorFilter=e.errorFilter;else{if("number"!=typeof e&&"string"!=typeof e)throw new Error("Invalid arguments for async.retry");t.times=+e||o}}(c,t),r=r||g),"function"!=typeof e)throw new Error("Invalid arguments for async.retry");var f=l(e),a=1;u()}function Nn(n,t){Un(Ae,n,t)}function Qn(n,t,e){function r(n,t){var e=n.criteria,r=t.criteria;return e<r?-1:e>r?1:0}var u=l(t);Yt(n,function(n,t){u(n,function(e,r){return e?t(e):void t(null,{value:n,criteria:r})})},function(n,t){return n?e(n):void e(null,Q(t.sort(r),En("value")))})}function Gn(n,t,e){var r=l(n);return et(function(u,o){var i,c=!1;u.push(function(){c||(o.apply(null,arguments),clearTimeout(i))}),i=setTimeout(function(){var t=n.name||"anonymous",r=new Error('Callback function "'+t+'" timed out.');r.code="ETIMEDOUT",e&&(r.info=e),c=!0,o(r)},t),r.apply(null,u)})}function Hn(n,t,e,r){for(var u=-1,o=ar(fr((t-n)/(e||1)),0),i=Array(o);o--;)i[r?o:++u]=n,n+=e;return i}function Jn(n,t,e,r){var u=l(e);ne(Hn(0,n,1),t,u,r)}function Kn(n,t,e,r){arguments.length<=3&&(r=e,e=t,t=It(n)?[]:{}),r=b(r||g);var u=l(e);Xt(n,function(n,e,r){u(t,n,e,r)},function(n){r(n,t)})}function Xn(n,t){var r,u=null;t=t||g,qe(n,function(n,t){l(n)(function(n,o){r=arguments.length>2?e(arguments,1):o,u=n,t(!n)})},function(){t(u,r)})}function Yn(n){return function(){return(n.unmemoized||n).apply(null,arguments)}}function Zn(n,t,r){r=I(r||g);var u=l(t);if(!n())return r(null);u(function t(o){if(o)return r(o);if(n())return u(t);var i=e(arguments,1);r.apply(null,[null].concat(i))})}function nt(n,t,e){Zn(function(){return!n.apply(this,arguments)},t,e)}var tt,et=function(n){return function(){var t=e(arguments),r=t.pop();n.call(this,t,r)}},rt="function"==typeof setImmediate&&setImmediate,ut="object"==("undefined"==typeof process?"undefined":n(process))&&"function"==typeof process.nextTick,ot=o(tt=rt?setImmediate:ut?process.nextTick:u),it="function"==typeof Symbol,ct="object"==("undefined"==typeof global?"undefined":n(global))&&global&&global.Object===Object&&global,ft="object"==("undefined"==typeof self?"undefined":n(self))&&self&&self.Object===Object&&self,at=ct||ft||Function("return this")(),lt=at.Symbol,st=Object.prototype,pt=st.hasOwnProperty,ht=st.toString,yt=lt?lt.toStringTag:void 0,dt=Object.prototype.toString,vt="[object Null]",mt="[object Undefined]",gt=lt?lt.toStringTag:void 0,bt="[object AsyncFunction]",jt="[object Function]",St="[object GeneratorFunction]",kt="[object Proxy]",Lt=9007199254740991,Ot={},wt="function"==typeof Symbol&&Symbol.iterator,xt=function(n){return wt&&n[wt]&&n[wt]()},Et="[object Arguments]",At=Object.prototype,Tt=At.hasOwnProperty,Bt=At.propertyIsEnumerable,Ft=k(function(){return arguments}())?k:function(n){return S(n)&&Tt.call(n,"callee")&&!Bt.call(n,"callee")},It=Array.isArray,_t="object"==(void 0===t?"undefined":n(t))&&t&&!t.nodeType&&t,Mt=_t&&"object"==("undefined"==typeof module?"undefined":n(module))&&module&&!module.nodeType&&module,Ut=Mt&&Mt.exports===_t?at.Buffer:void 0,zt=(Ut?Ut.isBuffer:void 0)||function(){return!1},Pt=9007199254740991,Vt=/^(?:0|[1-9]\d*)$/,qt={};qt["[object Float32Array]"]=qt["[object Float64Array]"]=qt["[object Int8Array]"]=qt["[object Int16Array]"]=qt["[object Int32Array]"]=qt["[object Uint8Array]"]=qt["[object Uint8ClampedArray]"]=qt["[object Uint16Array]"]=qt["[object Uint32Array]"]=!0,qt["[object Arguments]"]=qt["[object Array]"]=qt["[object ArrayBuffer]"]=qt["[object Boolean]"]=qt["[object DataView]"]=qt["[object Date]"]=qt["[object Error]"]=qt["[object Function]"]=qt["[object Map]"]=qt["[object Number]"]=qt["[object Object]"]=qt["[object RegExp]"]=qt["[object Set]"]=qt["[object String]"]=qt["[object WeakMap]"]=!1;var Dt="object"==(void 0===t?"undefined":n(t))&&t&&!t.nodeType&&t,Rt=Dt&&"object"==("undefined"==typeof module?"undefined":n(module))&&module&&!module.nodeType&&module,Ct=Rt&&Rt.exports===Dt&&ct.process,$t=function(){try{return Ct&&Ct.binding("util")}catch(n){}}(),Wt=$t&&$t.isTypedArray,Nt=Wt?function(n){return function(t){return n(t)}}(Wt):function(n){return S(n)&&v(n.length)&&!!qt[y(n)]},Qt=Object.prototype.hasOwnProperty,Gt=Object.prototype,Ht=function(n,t){return function(e){return n(t(e))}}(Object.keys,Object),Jt=Object.prototype.hasOwnProperty,Kt=U(M,1/0),Xt=function(n,t,e){(m(n)?z:Kt)(n,l(t),e)},Yt=P(V),Zt=s(Yt),ne=q(V),te=U(ne,1),ee=s(te),re=function(n){var t=e(arguments,1);return function(){var r=e(arguments);return n.apply(null,t.concat(r))}},ue=function(n){return function(t,e,r){for(var u=-1,o=Object(t),i=r(t),c=i.length;c--;){var f=i[n?c:++u];if(!1===e(o[f],f,o))break}return t}}(),oe=function(n,t,r){function u(n,t){v.push(function(){f(n,t)})}function o(){if(0===v.length&&0===h)return r(null,p);for(;v.length&&h<t;)v.shift()()}function i(n,t){var e=d[n];e||(e=d[n]=[]),e.push(t)}function c(n){D(d[n]||[],function(n){n()}),o()}function f(n,t){if(!y){var u=I(function(t,u){if(h--,arguments.length>2&&(u=e(arguments,1)),t){var o={};R(p,function(n,t){o[t]=n}),o[n]=u,y=!0,d=Object.create(null),r(t,o)}else p[n]=u,c(n)});h++;var o=l(t[t.length-1]);t.length>1?o(p,u):o(u)}}function a(t){var e=[];return R(n,function(n,r){It(n)&&N(n,t,0)>=0&&e.push(r)}),e}"function"==typeof t&&(r=t,t=null),r=b(r||g);var s=E(n).length;if(!s)return r(null);t||(t=s);var p={},h=0,y=!1,d=Object.create(null),v=[],m=[],j={};R(n,function(t,e){if(!It(t))return u(e,[t]),void m.push(e);var r=t.slice(0,t.length-1),o=r.length;return 0===o?(u(e,t),void m.push(e)):(j[e]=o,void D(r,function(c){if(!n[c])throw new Error("async.auto task `"+e+"` has a non-existent dependency `"+c+"` in "+r.join(", "));i(c,function(){0==--o&&u(e,t)})}))}),function(){for(var n=0;m.length;)n++,D(a(m.pop()),function(n){0==--j[n]&&m.push(n)});if(n!==s)throw new Error("async.auto cannot execute tasks due to a recursive dependency")}(),o()},ie="[object Symbol]",ce=1/0,fe=lt?lt.prototype:void 0,ae=fe?fe.toString:void 0,le=RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe23\\u20d0-\\u20f0\\ufe0e\\ufe0f]"),se="\\ud800-\\udfff",pe="[\\u0300-\\u036f\\ufe20-\\ufe23\\u20d0-\\u20f0]",he="\\ud83c[\\udffb-\\udfff]",ye="[^"+se+"]",de="(?:\\ud83c[\\udde6-\\uddff]){2}",ve="[\\ud800-\\udbff][\\udc00-\\udfff]",me="(?:[\\u0300-\\u036f\\ufe20-\\ufe23\\u20d0-\\u20f0]|\\ud83c[\\udffb-\\udfff])?",ge="[\\ufe0e\\ufe0f]?",be=ge+me+("(?:\\u200d(?:"+[ye,de,ve].join("|")+")"+ge+me+")*"),je="(?:"+[ye+pe+"?",pe,de,ve,"[\\ud800-\\udfff]"].join("|")+")",Se=RegExp(he+"(?="+he+")|"+je+be,"g"),ke=/^\s+|\s+$/g,Le=/^(?:async\s+)?(function)?\s*[^\(]*\(\s*([^\)]*)\)/m,Oe=/,/,we=/(=.+)?(\s*)$/,xe=/((\/\/.*$)|(\/\*[\s\S]*?\*\/))/gm;fn.prototype.removeLink=function(n){return n.prev?n.prev.next=n.next:this.head=n.next,n.next?n.next.prev=n.prev:this.tail=n.prev,n.prev=n.next=null,this.length-=1,n},fn.prototype.empty=function(){for(;this.head;)this.shift();return this},fn.prototype.insertAfter=function(n,t){t.prev=n,t.next=n.next,n.next?n.next.prev=t:this.tail=t,n.next=t,this.length+=1},fn.prototype.insertBefore=function(n,t){t.prev=n.prev,t.next=n,n.prev?n.prev.next=t:this.head=t,n.prev=t,this.length+=1},fn.prototype.unshift=function(n){this.head?this.insertBefore(this.head,n):an(this,n)},fn.prototype.push=function(n){this.tail?this.insertAfter(this.tail,n):an(this,n)},fn.prototype.shift=function(){return this.head&&this.removeLink(this.head)},fn.prototype.pop=function(){return this.tail&&this.removeLink(this.tail)},fn.prototype.toArray=function(){for(var n=Array(this.length),t=this.head,e=0;e<this.length;e++)n[e]=t.data,t=t.next;return n},fn.prototype.remove=function(n){for(var t=this.head;t;){var e=t.next;n(t)&&this.removeLink(t),t=e}return this};var Ee,Ae=U(M,1),Te=function(){return hn.apply(null,e(arguments).reverse())},Be=Array.prototype.concat,Fe=function(n,t,r,u){u=u||g;var o=l(r);ne(n,t,function(n,t){o(n,function(n){return n?t(n):t(null,e(arguments,1))})},function(n,t){for(var e=[],r=0;r<t.length;r++)t[r]&&(e=Be.apply(e,t[r]));return u(n,e)})},Ie=U(Fe,1/0),_e=U(Fe,1),Me=function(){var n=e(arguments),t=[null].concat(n);return function(){return arguments[arguments.length-1].apply(this,t)}},Ue=P(dn(yn,vn)),ze=q(dn(yn,vn)),Pe=U(ze,1),Ve=mn("dir"),qe=U(On,1),De=P(dn(xn,xn)),Re=q(dn(xn,xn)),Ce=U(Re,1),$e=P(Bn),We=q(Bn),Ne=U(We,1),Qe=function(n,t,e,r){r=r||g;var u=l(e);ne(n,t,function(n,t){u(n,function(e,r){return e?t(e):t(null,{key:r,val:n})})},function(n,t){for(var e={},u=Object.prototype.hasOwnProperty,o=0;o<t.length;o++)if(t[o]){var i=t[o].key,c=t[o].val;u.call(e,i)?e[i].push(c):e[i]=[c]}return r(n,e)})},Ge=U(Qe,1/0),He=U(Qe,1),Je=mn("log"),Ke=U(In,1/0),Xe=U(In,1),Ye=o(Ee=ut?process.nextTick:rt?setImmediate:u),Ze=function(n,t){var e=l(n);return ln(function(n,t){e(n[0],t)},t,1)},nr=function(n,t){var e=Ze(n,t);return e.push=function(n,t,r){if(null==r&&(r=g),"function"!=typeof r)throw new Error("task callback must be a function");if(e.started=!0,It(n)||(n=[n]),0===n.length)return ot(function(){e.drain()});t=t||0;for(var u=e._tasks.head;u&&t>=u.priority;)u=u.next;for(var o=0,i=n.length;o<i;o++){var c={data:n[o],priority:t,callback:r};u?e._tasks.insertBefore(u,c):e._tasks.push(c)}ot(e.process)},delete e.unshift,e},tr=P(Rn),er=q(Rn),rr=U(er,1),ur=function(n,t){t||(t=n,n=null);var e=l(t);return et(function(t,r){function u(n){e.apply(null,t.concat(n))}n?Wn(n,u,r):Wn(u,r)})},or=P(dn(Boolean,yn)),ir=q(dn(Boolean,yn)),cr=U(ir,1),fr=Math.ceil,ar=Math.max,lr=U(Jn,1/0),sr=U(Jn,1),pr=function(n,t){function r(t){var e=l(n[o++]);t.push(I(u)),e.apply(null,t)}function u(u){return u||o===n.length?t.apply(null,arguments):void r(e(arguments,1))}if(t=b(t||g),!It(n))return t(new Error("First argument to waterfall must be an array of functions"));if(!n.length)return t();var o=0;r([])},hr={applyEach:Zt,applyEachSeries:ee,apply:re,asyncify:i,auto:oe,autoInject:cn,cargo:sn,compose:Te,concat:Ie,concatLimit:Fe,concatSeries:_e,constant:Me,detect:Ue,detectLimit:ze,detectSeries:Pe,dir:Ve,doDuring:gn,doUntil:jn,doWhilst:bn,during:Sn,each:Ln,eachLimit:On,eachOf:Xt,eachOfLimit:M,eachOfSeries:Ae,eachSeries:qe,ensureAsync:wn,every:De,everyLimit:Re,everySeries:Ce,filter:$e,filterLimit:We,filterSeries:Ne,forever:Fn,groupBy:Ge,groupByLimit:Qe,groupBySeries:He,log:Je,map:Yt,mapLimit:ne,mapSeries:te,mapValues:Ke,mapValuesLimit:In,mapValuesSeries:Xe,memoize:Mn,nextTick:Ye,parallel:zn,parallelLimit:Pn,priorityQueue:nr,queue:Ze,race:Vn,reduce:pn,reduceRight:qn,reflect:Dn,reflectAll:Cn,reject:tr,rejectLimit:er,rejectSeries:rr,retry:Wn,retryable:ur,seq:hn,series:Nn,setImmediate:ot,some:or,someLimit:ir,someSeries:cr,sortBy:Qn,timeout:Gn,times:lr,timesLimit:Jn,timesSeries:sr,transform:Kn,tryEach:Xn,unmemoize:Yn,until:nt,waterfall:pr,whilst:Zn,all:De,any:or,forEach:Ln,forEachSeries:qe,forEachLimit:On,forEachOf:Xt,forEachOfSeries:Ae,forEachOfLimit:M,inject:pn,foldl:pn,foldr:qn,select:$e,selectLimit:We,selectSeries:Ne,wrapSync:i};t.default=hr,t.applyEach=Zt,t.applyEachSeries=ee,t.apply=re,t.asyncify=i,t.auto=oe,t.autoInject=cn,t.cargo=sn,t.compose=Te,t.concat=Ie,t.concatLimit=Fe,t.concatSeries=_e,t.constant=Me,t.detect=Ue,t.detectLimit=ze,t.detectSeries=Pe,t.dir=Ve,t.doDuring=gn,t.doUntil=jn,t.doWhilst=bn,t.during=Sn,t.each=Ln,t.eachLimit=On,t.eachOf=Xt,t.eachOfLimit=M,t.eachOfSeries=Ae,t.eachSeries=qe,t.ensureAsync=wn,t.every=De,t.everyLimit=Re,t.everySeries=Ce,t.filter=$e,t.filterLimit=We,t.filterSeries=Ne,t.forever=Fn,t.groupBy=Ge,t.groupByLimit=Qe,t.groupBySeries=He,t.log=Je,t.map=Yt,t.mapLimit=ne,t.mapSeries=te,t.mapValues=Ke,t.mapValuesLimit=In,t.mapValuesSeries=Xe,t.memoize=Mn,t.nextTick=Ye,t.parallel=zn,t.parallelLimit=Pn,t.priorityQueue=nr,t.queue=Ze,t.race=Vn,t.reduce=pn,t.reduceRight=qn,t.reflect=Dn,t.reflectAll=Cn,t.reject=tr,t.rejectLimit=er,t.rejectSeries=rr,t.retry=Wn,t.retryable=ur,t.seq=hn,t.series=Nn,t.setImmediate=ot,t.some=or,t.someLimit=ir,t.someSeries=cr,t.sortBy=Qn,t.timeout=Gn,t.times=lr,t.timesLimit=Jn,t.timesSeries=sr,t.transform=Kn,t.tryEach=Xn,t.unmemoize=Yn,t.until=nt,t.waterfall=pr,t.whilst=Zn,t.all=De,t.allLimit=Re,t.allSeries=Ce,t.any=or,t.anyLimit=ir,t.anySeries=cr,t.find=Ue,t.findLimit=ze,t.findSeries=Pe,t.forEach=Ln,t.forEachSeries=qe,t.forEachLimit=On,t.forEachOf=Xt,t.forEachOfSeries=Ae,t.forEachOfLimit=M,t.inject=pn,t.foldl=pn,t.foldr=qn,t.select=$e,t.selectLimit=We,t.selectSeries=Ne,t.wrapSync=i,Object.defineProperty(t,"__esModule",{value:!0})});
},{isPage:false,isComponent:false,currentFile:'pages/union/core/libs/async.min.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/libs/drasdk.min.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,n){(null==n||n>e.length)&&(n=e.length);for(var t=0,i=Array(n);t<n;t++)i[t]=e[t];return i}function n(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function t(e,n){for(var t=0;t<n.length;t++){var i=n[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,c(i.key),i)}}function i(e,n,i){return n&&t(e.prototype,n),i&&t(e,i),Object.defineProperty(e,"prototype",{writable:!1}),e}function r(e,n,t){return(n=c(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function o(e,n){return function(e){if(Array.isArray(e))return e}(e)||function(e,n){var t=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=t){var i,r,o,a,c=[],u=!0,s=!1;try{if(o=(t=t.call(e)).next,0===n){if(Object(t)!==t)return;u=!1}else for(;!(u=(i=o.call(t)).done)&&(c.push(i.value),c.length!==n);u=!0);}catch(e){s=!0,r=e}finally{try{if(!u&&null!=t.return&&(a=t.return(),Object(a)!==a))return}finally{if(s)throw r}}return c}}(e,n)||s(e,n)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function a(n){return function(n){if(Array.isArray(n))return e(n)}(n)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(n)||s(n)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function c(e){var n=function(e,n){if("object"!=(void 0===e?"undefined":H(e))||!e)return e;var t=e[Symbol.toPrimitive];if(void 0!==t){var i=t.call(e,n);if("object"!=(void 0===i?"undefined":H(i)))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==(void 0===n?"undefined":H(n))?n:n+""}function u(e){return(u="function"==typeof Symbol&&"symbol"==H(Symbol.iterator)?function(e){return void 0===e?"undefined":H(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":void 0===e?"undefined":H(e)})(e)}function s(n,t){if(n){if("string"==typeof n)return e(n,t);var i={}.toString.call(n).slice(8,-1);return"Object"===i&&n.constructor&&(i=n.constructor.name),"Map"===i||"Set"===i?Array.from(n):"Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?e(n,t):void 0}}function l(e,n){var t={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&n.indexOf(i)<0&&(t[i]=e[i]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var r=0;for(i=Object.getOwnPropertySymbols(e);r<i.length;r++)n.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(e,i[r])&&(t[i[r]]=e[i[r]])}return t}function d(){return!(f(wx)||f(App))&&J.isObject(wx)&&J.isFunction(App)}function f(e){return J.isUndefined(e)||J.isNull(e)}function p(e){return!(!f(e)&&(J.isArray(e)?e.length:J.isObject(e)?Object.keys(e).length:e))}function v(e){var n=!1;return h(function(){d()&&(n=wx.canIUse(e))}),n}function h(e,n){try{e()}catch(e){$.warn("global error",e),n&&J.isFunction(n)&&n(e)}}function g(){var e;return h(function(){d()&&(e=wx)},function(){e=window}),e}function y(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:7;switch(arguments.length>1&&void 0!==arguments[1]?arguments[1]:K.Day){case K.Day:return 864e5*e;case K.Hour:return 36e5*e;case K.Minute:return 6e4*e}return y(7,K.Day)}function m(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],n=null;return h(function(){var t=e&&ve(X.system)||{};p(t)?v("getSystemInfoSync")&&(n=wx.getSystemInfoSync(),pe({value:n,expiredNum:3,key:X.system,expiredUnit:K.Day})):n=t}),n}function x(){return new Promise(function(e){h(function(){v("getNetworkType")?wx.getNetworkType({success:function(n){var t=(null==n?void 0:n.networkType)||"unkonwn";e(t),ge(t)},fail:function(){return e("unkonwn")}}):e("unkonwn")},function(){e("unkonwn")})})}function k(){return ve(X.network)||de(G.network)||"unknown"}function w(){var e=X.traceId,n=ve(e)||"";return n||(n=oe(),pe({key:e,value:n,expiredNum:365,expiredUnit:K.Day}),n)}function b(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],n=X.ssid,t=ve(n)||"";return e||(t=ae(),pe({key:n,value:t,expiredNum:1,expiredUnit:K.Day})),t}function I(){var e,n=g(),t=ve(X.sdkParams)||{},i=X.appId,r=X.envVersion,o=(null==t?void 0:t.appid)||(null===(e=null==n?void 0:n.__minsdk)||void 0===e?void 0:e.appid)||ve(i)||"";return h(function(){var e,n;if(!o&&v("getAccountInfoSync")){var t=wx.getAccountInfoSync();o=(null===(e=null==t?void 0:t.miniProgram)||void 0===e?void 0:e.appId)||"";var a=(null===(n=null==t?void 0:t.miniProgram)||void 0===n?void 0:n.envVersion)||"release";pe({value:a,key:r}),pe({value:o,key:i})}}),o}function S(){var e=X.envVersion,n=ve(e)||"";return h(function(){var t;if(!n&&v("getAccountInfoSync")){var i=wx.getAccountInfoSync();n=(null===(t=null==i?void 0:i.miniProgram)||void 0===t?void 0:t.envVersion)||"release",pe({value:n,key:e})}}),n}function _(){var e=X.gpuType,n=ve(e)||"";return h(function(){if(!n&&v("createOffscreenCanvas")){var t=wx.createOffscreenCanvas({type:"webgl",width:0,height:0}).getContext("webgl"),i=t.getExtension("WEBGL_debug_renderer_info");n=t.getParameter(i.UNMASKED_RENDERER_WEBGL),pe({value:n,key:e})}}),n}function E(){var e;if(d()){var n=getCurrentPages()||[];return(null===(e=null==n?void 0:n[n.length-1])||void 0===e?void 0:e.route)||""}return""}function O(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],n=null;return h(function(){var t=e&&ve(X.deviceInfo)||{};p(t)?v("getDeviceInfo")&&(n=wx.getDeviceInfo(),pe({value:n,expiredNum:3,key:X.deviceInfo,expiredUnit:K.Day})):n=t}),n}function P(e,n){var t,i,r=ve(e)||{};(p(r)||(t=n,i=r,Z.stringify(t)!==Z.stringify(i)))&&(pe({key:e,value:n,expiredNum:30,expiredUnit:K.Day}),se.fire("rule.refresh.".concat(e)))}function L(e,n){pe({key:e,value:{data:n,lens:n.length},expiredNum:1,expiredUnit:K.Hour})}function j(e,n,t,i){var r=t||{},o=r.wifiSz,c=r.otherSz,u=r.ret,s="wifi"===(k()||"4g")?+o:+c,l=Oe(e);if(1==u){var d=X.exInfo==e?20:30;l.lens>=s||l.lens>=d?(i.send({data:l.data}),he(e),L(e,[n])):L(e,[].concat(a(l.data),[n]))}}function R(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];e.length>0&&e.forEach(function(e){var n=e.key,t=e.req,i=Oe(n);i.lens&&(t.send({data:i.data}),he(n))})}function T(){h(function(){R([{key:X.logInfo,req:Se},{key:X.exInfo,req:_e},{key:X.newLogInfo,req:Se}]),Pe=!1})}function M(e,n){Ie.send({exMsg:n,sdkType:e,exTime:ne(),platform:"mini",sdkVersion:Y,businessId:I()})}function A(e){var n,t,i=e||{},r=i.code,o=i.message,a=void 0===o?"":o,c=i.pMap,u=void 0===c?{}:c,s=i.params,l=i.requestId,d=i.source,f=i.bizId,v=i.pageId,h=i.opId,g=ke("ex"),y="".concat(a).replace(/(\r\n|\r|\n)+/g," ");if(null===(n=null==g?void 0:g.exSg)||void 0===n?void 0:n.black){var m=Z.parse(null===(t=null==g?void 0:g.exSg)||void 0===t?void 0:t.black)||[];if(!p(m))for(var x=0,k=m.length;x<k;x++){var w=m[x];if(-1!=y.indexOf(w))return}}var b=Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({time:ne(),message:"".concat(a).slice(0,1e3),path:(null==e?void 0:e.path)||E()||""},(r||0==r)&&{code:"".concat(r)}),(f||0==f)&&{bizId:"".concat(f)}),(v||0==v)&&{pageId:"".concat(v)}),(h||0==h)&&{opId:"".concat(h)}),s&&{requestParams:s}),l&&{requestId:"".concat(l)}),d&&{source:d});p(u)||(b.pMap=u),j(X.exInfo,b,g,_e)}function D(e){var n=e||{},t=n.bizId,i=void 0===t?-1:t,r=n.pageId,o=void 0===r?-1:r,c=n.opId,u=void 0===c?-1:c,s=n.logInfo,l=void 0===s?"":s,d=ke("lg"),f={time:ne(),opId:"".concat(u),pageId:"".concat(o),bizId:"".concat(i),logInfo:"".concat(l).slice(0,1e3),path:(null==e?void 0:e.path)||E()||""};!function(e,n,t){var i=(d||{}).ret,r=Oe(e);if(1==i){var o=Z.stringify(r.data||[]).length;if(o>=2e4)return void(Pe||(Pe=!0,A({code:5,message:"自定义异常日志上报超过限制字符数 , ".concat(r.lens)})));L(e,o>0&&o<=2e4?[n].concat(a(r.data)):[n])}}(X.newLogInfo,f)}function N(e){var n=e||{},t=n.bizId,i=void 0===t?-1:t,r=n.pageId,o=void 0===r?-1:r,a=n.opId,c=void 0===a?-1:a,u=n.result,s=n.pMap,l=void 0===s?{}:s,d=n.logInfo,f=void 0===d?"":d,v=n.params,g=n.requestId,y=n.during,m={time:ne(),opId:"".concat(c),pageId:"".concat(o),bizId:"".concat(i),result:"".concat(u),logInfo:"".concat(f).slice(0,1e3),path:(null==e?void 0:e.path)||E()||""};if(void 0!==u){var x={bizId:i,pageId:o,opId:c,message:"".concat(f).slice(0,1e3),requestId:g,during:y,params:v,source:1,path:(null==e?void 0:e.path)||""};l&&!p(l)&&(m.pMap=l,x.pMap=l),A(x)}else delete m.result;!function(e,n,t,i){h(function(){var r=ve(X.newLogInfo).data||[],o=r.findIndex(function(i){return i.bizId==e&&i.pageId==n&&i.opId==t});-1!==o&&(r[o]=Object.assign(Object.assign({},r[o]),i),L(X.newLogInfo,r))})}(i,o,c,m)}function C(e,n,t){var i=arguments.length>3&&void 0!==arguments[3]&&arguments[3];if(!f(e)&&(Object.prototype.hasOwnProperty.call(e,n)||i)){var r=t(e[n]);J.isFunction(r)&&(e[n]=r)}}function U(){if(Page){var e=Page;Page=function(n){var t;return t=n,[Le.onLoad,Le.onShow,Le.onHide,Le.onReady,Le.onUnload].forEach(function(e){C(t,e,function(n){return function(){for(var t=arguments.length,i=new Array(t),r=0;r<t;r++)i[r]=arguments[r];n&&n.apply(this,i);try{$.log("replacePage: ".concat(e)),J.isFunction(Te[e])&&Te[e](i[0]||{}),se.fire.apply(se,["page.".concat(e),this].concat(i))}catch(n){M(we.EX,"PageErr-".concat(e,": ").concat(Z.stringify(n)))}}},!0)}),e.call(this,n)}}else M(we.INIT,"Page is undefined.")}function z(){d()?(function(){if(App){var e=App;App=function(n){return[Ee.onShow,Ee.onHide,Ee.onError,Ee.onLaunch,Ee.onPageNotFound].forEach(function(e){$.log("replaceApp: ".concat(e)),C(n,e,function(n){return function(){for(var t=arguments.length,i=new Array(t),r=0;r<t;r++)i[r]=arguments[r];n&&n.apply(this,i);try{J.isFunction(je[e])&&je[e](i[0]||{}),se.fire.apply(se,["app.".concat(e),this].concat(i))}catch(n){M(we.EX,"AppErr-".concat(e,": ").concat(Z.stringify(n)))}}},!0)}),e(n)}}else M(we.INIT,"App is undefined.")}(),U(),wx?["request","downloadFile","uploadFile"].forEach(function(e){var n=wx[e];Object.defineProperty(wx,e,{writable:!0,enumerable:!0,configurable:!0,value:function(t){for(var i=arguments.length,r=new Array(i>1?i-1:0),o=1;o<i;o++)r[o-1]=arguments[o];var c=function(){if(!t._monitor)try{var n=ne(),i=E(),o={};return Object.keys(t).forEach(function(r){var a=t[r];"function"==typeof a&&(o[r]=function(){for(var o=arguments.length,c=new Array(o),u=0;u<o;u++)c[u]=arguments[u];return se.fire.apply(se,["network.".concat(e,".").concat(r),{time:n,path:i,params:t,pathArr:Ue.getArray()}].concat(c)),a.call.apply(a,[this].concat(c))})}),[Object.assign(Object.assign({},t),o)].concat(r)}catch(n){M(we.EX,"NetErr-".concat(e,": ").concat(Z.stringify(n)))}}()||[t].concat(r);return n.call.apply(n,[this].concat(a(c)))}})}):M(we.INIT,"wx is undefined."),function(){if(Component){var e=Component;Component=function(n){return["attached","detached"].forEach(function(e){C(n,e,function(n){return function(){for(var t=arguments.length,i=new Array(t),r=0;r<t;r++)i[r]=arguments[r];n&&n.apply(this,i),se.fire.apply(se,["component.".concat(e),this].concat(i))}},!0)}),e.call(this,n)}}else M(we.INIT,"Component is undefined.")}()):M(we.INIT,"InitError: Not wx env.")}Object.defineProperty(exports,"__esModule",{value:!0});var q,H="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},F="https://minispeed.m.jd.com",V="".concat(F,"/v3/miniprogram");!function(e){e.SDK="SELF",e.EXCEPT="EX",e.PERFORM="PREF",e.LOG="LOG",e.RULE="RULE"}(q||(q={}));var K,B=r(r(r(r(r({},q.LOG,"".concat(V,"/log")),q.RULE,"".concat(V,"/getRule")),q.PERFORM,"".concat(V,"/speed")),q.SDK,"".concat(F,"/v1/tool/ex")),q.EXCEPT,"".concat(V,"/exception")),X={pin:"jdpin",ssid:"ssid",appId:"appid",envVersion:"envVersion",scene:"scene",traceId:"cuid",network:"network",system:"sysinfo",deviceInfo:"deviceInfo",sdkParams:"sdkopts",pageParams:"pgparams",ex:"exSg",pf:"pfSg",lg:"lgSg",logInfo:"lgifo",newLogInfo:"newLgifo",exInfo:"exifo",openId:"wxapp_openid",appVer:"wxapp_version",gpuType:"gpuType",selfMap:"selfMap",ruleSgId:"ruleSgId",benchmarkLevel:"benchmarkLevel",modelLevel:"modelLevel"},G={network:"network",traceId:"visitkey",scene:"wxapp_scene",openId:"wxapp_openid",appVer:"wxapp_version",pin:["pin","jdpin","pt_pin"]},W=function(e){return function(n){return Object.prototype.toString.call(n)==="[object ".concat(e,"]")}},J={isNull:W("Null"),isArray:W("Array"),isError:W("Error"),isObject:W("Object"),isFunction:W("Function"),isUndefined:W("Undefined"),isWindow:function(e){return"undefined"!=typeof window&&window.addEventListener&&e===window}},Q="1.0.6",$=new(i(function e(){var t=this;n(this,e),this._prefix="mini-sdk@".concat(Q),this._enabled=!1,this._isInint=!1,this._console={},this._enabled=!1,this._isInint=!1,J.isObject(console)&&["log","warn","error"].forEach(function(e){e in console&&(t._console[e]=console[e])}),this.log=this.log.bind(this),this.warn=this.warn.bind(this),this.error=this.error.bind(this),this.setState=this.setState.bind(this)},[{key:"setState",value:function(e){this._isInint||(this._enabled=e,this._isInint=!0)}},{key:"_isEnabled",value:function(){return this._enabled&&!p(this._console)}},{key:"log",value:function(){if(this._isEnabled()){for(var e,n=arguments.length,t=new Array(n),i=0;i<n;i++)t[i]=arguments[i];(e=this._console).log.apply(e,["[".concat(this._prefix," Log]:")].concat(t))}}},{key:"warn",value:function(){if(this._isEnabled()){for(var e,n=arguments.length,t=new Array(n),i=0;i<n;i++)t[i]=arguments[i];(e=this._console).warn.apply(e,["[".concat(this._prefix," Warnings]:")].concat(t))}}},{key:"error",value:function(){if(this._isEnabled()){for(var e,n=arguments.length,t=new Array(n),i=0;i<n;i++)t[i]=arguments[i];(e=this._console).error.apply(e,["[".concat(this._prefix," Error]:")].concat(t))}}}])),Y=Q,Z=i(function e(){n(this,e)},null,[{key:"stringify",value:function(e){var n="";return h(function(){n="string"==typeof e?"".concat(e):J.isError(e)?"".concat(null==e?void 0:e.name,"|").concat(JSON.stringify(null==e?void 0:e.stack)):JSON.stringify(e)},function(t){n=e,$.warn("StringifyErr",e,t)}),n}},{key:"parse",value:function(e){var n={};return h(function(){n="string"==typeof e&&""!==e?JSON.parse(e):e},function(t){n=e,$.warn("ParseErr",e,t)}),n}}]);!function(e){e[e.Day=0]="Day",e[e.Hour=1]="Hour",e[e.Minute=2]="Minute"}(K||(K={}));var ee,ne=function(){return Date.now()},te=function(){function e(){n(this,e),this.clear=this.clear.bind(this),this.getItem=this.getItem.bind(this),this.setItem=this.setItem.bind(this),this.removeItem=this.removeItem.bind(this)}return i(e,[{key:"info",get:function(){var e={keys:[],currentSize:0,limitSize:0};return v("getStorageInfoSync")&&wx.getStorageInfoSync()||e}},{key:"setItem",value:function(n){h(function(){var t=n||{},i=t.value,r=void 0===i?{}:i,o=l(t,["value"]);(null==n?void 0:n.key)&&v("setStorageSync")&&wx.setStorageSync(null==n?void 0:n.key,Z.stringify({_data:r,_expire:e.getExpireTime(o)}))})}},{key:"getItem",value:function(){var n,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return h(function(){if(v("getStorageSync")&&t){var i=wx.getStorageSync(t),r=J.isObject(i)?i:Z.parse(i),o=r._expire,a=void 0===o?0:o,c=r._data,u=void 0===c?"":c;e.isExpired(a)||(n=u)}}),n}},{key:"removeItem",value:function(e){try{v("removeStorageSync")&&wx.removeStorageSync(e)}catch(e){}}},{key:"clear",value:function(){h(function(){v("clearStorageSync")&&wx.clearStorageSync()})}},{key:"length",get:function(){return(this.info.keys||[]).length}}],[{key:"getExpireTime",value:function(e){var n=e||{},t=n.expiredNum,i=void 0===t?7:t,r=n.expiredUnit,o=void 0===r?K.Day:r,a=n.expireTime;return(void 0===a?0:a)||ne()+y(i,o)}},{key:"getExpireUTC",value:function(n){var t="";return h(function(){var i=new Date(e.getExpireTime(n));t=i.toUTCString()},function(){t=new Date(y(7,K.Day)).toUTCString()}),t}},{key:"isExpired",value:function(e){var n=!1;return h(function(){n=ne()>=new Date(e).getTime()}),n}}])}(),ie=i(function e(){var t=this;n(this,e),this._sdkMap=new Map,this._storePrefix="__SDKStore",this._wxStorageIns=new te;var i=g();i._draSdkMap||(i._draSdkMap=new Map),this._sdkMap=i._draSdkMap,this._sdkStore=this._wxStorageIns.getItem(this._storePrefix)||{},p(this._sdkStore)&&this.empty();var r=this._sdkStore||{};new Set(Object.keys(r)).forEach(function(e){Object.prototype.hasOwnProperty.call(r,e)&&t._sdkMap.set(e,r[e])}),this.empty=this.empty.bind(this),this.getItem=this.getItem.bind(this),this.setItem=this.setItem.bind(this),this.removeItem=this.removeItem.bind(this),this.updateExpire=this.updateExpire.bind(this)},[{key:"getItem",value:function(e){if(this._sdkMap.has(e)){var n=this._sdkMap.get(e),t=n.value,i=void 0===t?"":t,r=n.expires,o=void 0===r?0:r;if(!te.isExpired(o))return i;this.removeItem(e)}return null}},{key:"setItem",value:function(e){var n=e||{},t=n.value,i=void 0===t?{}:t,r=n.key,o=void 0===r?"":r,a=l(n,["value","key"]);this._sdkMap.set(o,{value:i,name:o,expires:te.getExpireTime(a)}),this._updateSDKStore()}},{key:"removeItem",value:function(e){this._sdkMap.delete(e),this._updateSDKStore()}},{key:"updateExpire",value:function(e){this._wxStorageIns.setItem({key:this._storePrefix,value:this._sdkStore._data,expireTime:te.getExpireTime(e)})}},{key:"_updateSDKStore",value:function(){var e={};this._sdkMap.forEach(function(n,t){e[t]=Object.assign(Object.assign({},n),{name:t})}),this._wxStorageIns.setItem({value:e,key:this._storePrefix,expireTime:this._sdkStore._expire})}},{key:"empty",value:function(){this._wxStorageIns.setItem({key:this._storePrefix,value:{}})}}]),re=i(function e(){var t=this;n(this,e),this._cookieMap=new Map,this.wxStorageIns=new te,this._cookieStore=this.wxStorageIns.getItem("cookies")||{};var i=this._cookieStore||{};new Set(Object.keys(i)).forEach(function(e){Object.prototype.hasOwnProperty.call(i,e)&&t._cookieMap.set(e,i[e])}),this.getItem=this.getItem.bind(this)},[{key:"update",value:function(){var e=this;try{var n=this.wxStorageIns.getItem("cookies")||{};if(Z.stringify(n)!==Z.stringify(this._cookieStore)){var t=n||{};new Set(Object.keys(t)).forEach(function(n){Object.prototype.hasOwnProperty.call(t,n)&&e._cookieMap.set(n,t[n])})}}catch(e){console.warn("update cookie failed")}}},{key:"getItem",value:function(e){var n,t=this;return this.update(),h(function(){if(t._cookieMap.has(e)){var i=t._cookieMap.get(e),r=i.expires,o=void 0===r?"":r,a=i.value,c=void 0===a?"":a;te.isExpired(o)||(n=c)}}),n}}]),oe=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"xxxxxxxx-xxxx-7xxx-yxxx-xxxxxxxxxxxx",n=ne();return e.replace(/[xy]/g,function(e){var t=(n+16*Math.random())%16|0;return n=Math.floor(n/16),("x"==e?t:3&t|8).toString(16)})},ae=function(){return oe("xxxxxxx818xxxyxxxxxxxxxx")},ce=i(function e(){n(this,e),this._stack=[],this._isProcessing=!1,this._process=Promise.resolve(),this.add=this.add.bind(this),this.empty=this.empty.bind(this),this.getStack=this.getStack.bind(this)},[{key:"add",value:function(e){var n=this;J.isFunction(e)&&(this._stack.push(e),this._isProcessing||(this._isProcessing=!0,this._process.then(function(){return n._running()})))}},{key:"empty",value:function(){this._stack=[]}},{key:"getStack",value:function(){return this._stack}},{key:"_running",value:function(){var e=a(this._stack);this._stack.length=0,this._isProcessing=!1;for(var n=0,t=e.length;n<t;n++)e[n]()}}]),ue={},se={on:function(e,n){(ue[e]=ue[e]||[]).push(n)},off:function(e,n){if(n){var t=ue[e];null==t||t.splice(t.indexOf(n),1)}else delete ue[e]},fire:function(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),i=1;i<n;i++)t[i-1]=arguments[i];var r;null===(r=ue[e])||void 0===r||r.forEach(function(e){try{e.apply(void 0,t)}catch(e){console.error(e)}})}},le=new re,de=function(e){if(!J.isArray(e))return le.getItem(e);for(var n=0,t=e.length;n<t;n++){var i=le.getItem(e[n])||"";if(i)return i}},fe=new ie,pe=fe.setItem,ve=fe.getItem,he=fe.removeItem,ge=function(e){return pe({value:e,expiredNum:10,key:X.network,expiredUnit:K.Minute})},ye=function(e){return pe({value:e,expiredNum:10,key:X.benchmarkLevel,expiredUnit:K.Minute})},me=function(e){return pe({value:e,expiredNum:10,key:X.modelLevel,expiredUnit:K.Minute})},xe={ex:{ret:1,exSg:{black:Z.stringify(["getStorage:fail","getStorageSync:fail","Storage data expired","Callback was already called"])},wifiSz:5,otherSz:5},pf:{ret:0,exSg:{collect:1},wifiSz:10,otherSz:10},lg:{ret:1,exSg:{},wifiSz:5,otherSz:10}},ke=function(e){var n;return null!==(n=ve(X[e]))&&void 0!==n?n:xe[e]};(ee||(ee={})).Plain="text/plain";var we,be=i(function e(t){n(this,e),this.logPrefix="Mini-Req",this.reqQueue=new ce;var i=(t||{}).type,r=void 0===i?q.EXCEPT:i;this.logPrefix="[".concat(r,"-").concat(this.logPrefix,"]"),this.baseUrl=B[r]||B.LOG,this.send=this.send.bind(this)},[{key:"request",value:function(e,n,t){var i=(null==t?void 0:t.header)||{},r=Z.stringify(n);ee.Plain===i["content-type"]&&(r=function(e){e=function(e){for(var n=e.replace(/\r\n/g,"\n"),t="",i=0;i<n.length;i++){var r=n.charCodeAt(i);r<128?t+=String.fromCharCode(r):r>127&&r<2048?(t+=String.fromCharCode(r>>6|192),t+=String.fromCharCode(63&r|128)):(t+=String.fromCharCode(r>>12|224),t+=String.fromCharCode(r>>6&63|128),t+=String.fromCharCode(63&r|128))}return t}(e);for(var n,t,i,r,o,a,c,u="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",s="",l=0;l<e.length;)r=(n=e.charCodeAt(l++))>>2,o=(3&n)<<4|(t=e.charCodeAt(l++))>>4,a=(15&t)<<2|(i=e.charCodeAt(l++))>>6,c=63&i,isNaN(t)?a=c=64:isNaN(i)&&(c=64),s+=u.charAt(r)+u.charAt(o)+u.charAt(a)+u.charAt(c);return s}(r)),this.reqQueue.add(function(){var n=Object.assign(Object.assign({},t),{url:e,data:r,_monitor:!0});wx.request(n)})}},{key:"beforeHandler",value:function(e){var n=I(),t=S(),i=_(),r=+(ve(X.scene)||de(G.scene)||""),o=w(),a=ve(X.openId)||de(G.openId)||"",c=E(),u=b(!0),s=k(),l=m(),d=O(),f=ve(X.appVer)||de(G.appVer)||"",p=function(){var e=ve(X.benchmarkLevel);return null==e?"unkonwn":e}(),v=function(){var e=ve(X.modelLevel);return null==e?"unkonwn":e}(),h=Z.stringify(ve(X.pageParams)||{}),g=l||{},y=g.model,x=void 0===y?"":y,P=g.brand,L=void 0===P?"":P,j=g.system,R=void 0===j?"":j,T=g.version,M=void 0===T?"":T,A=g.platform,D=void 0===A?"":A,N=g.language,C=void 0===N?"":N,U=g.pixelRatio,z=void 0===U?"":U,q=g.screenWidth,H=void 0===q?0:q,F=g.SDKVersion,V=void 0===F?"":F,K=g.screenHeight,B=void 0===K?0:K,W=(d||{}).cpuType;return Object.assign({ssid:u,uuid:o,refer:c,appid:n,model:x,scene:r,brand:L,openId:a,network:s,platform:D,language:C,appVersion:f,screenWidth:H,screenHeight:B,ratio:z,osVersion:R,draSdkVer:Y,wxVersion:M,sdkVersion:V,deviceLevel:p,modelLevel:v,params:"".concat(h).slice(0,1e3),envVersion:t,cpuType:W,gpuType:i},e)}},{key:"send",value:function(e,n,t){try{var i=[],r=(u=X.pin,s=de(G.pin)||ve(u)||"",h(function(){var e,n=g(),t=ve(X.sdkParams)||{},i=(null==t?void 0:t.plugins)||(null===(e=null==n?void 0:n.__minsdk)||void 0===e?void 0:e.plugins)||"";if(!s&&J.isFunction(requirePlugin)&&i&&J.isObject(requirePlugin(i))){var r=requirePlugin(i),o=(null==r?void 0:r.getPtPin())||(null==r?void 0:r.getPtKey())||"";pe({value:o,expiredNum:1,key:u,expiredUnit:K.Hour}),s=o}}),s||"");G.pin.forEach(function(e){i.push("".concat(e,"=").concat(encodeURIComponent(r)))});var o=function(e){return J.isFunction(n)?n(e):void 0},a={fail:function(e){return J.isFunction(t)?t(e):void 0},success:function(e){var n,t,i,r,a,c,u,s,l=e||{},d=l.statusCode,f=void 0===d?-1:d,v=l.data;200==f&&(t=(n=(void 0===v?{}:v)||{}).errCode,i=void 0===t?"-1":t,r=n.sg,a=void 0===r?xe:r,c=n.sgId,u=void 0===c?"":c,s=ve(X.ruleSgId)||"",u&&0==+i&&!p(a)&&u!==s&&(P(X.ex,a.ex),P(X.pf,a.pf),P(X.lg,a.lg),P(X.ruleSgId,u))),o(e)},method:"POST",header:{Cookie:i.join(";"),"content-type":ee.Plain}},c=this.beforeHandler(e);this.request(this.baseUrl,c,a)}catch(e){$.warn("".concat(this.logPrefix," Err"),e)}var u,s}}]),Ie=new be({type:q.SDK}),Se=new be({type:q.LOG}),_e=new be({type:q.EXCEPT});!function(e){e.PERF="perf",e.EX="ex",e.INIT="init",e.OTHER="other"}(we||(we={}));var Ee,Oe=function(e){return ve(e)||{data:[],lens:0}},Pe=!1;!function(e){e.onShow="onShow",e.onHide="onHide",e.onError="onError",e.onLaunch="onLaunch",e.onPageNotFound="onPageNotFound"}(Ee||(Ee={}));var Le,je={onHide:function(){h(function(){R([{key:X.logInfo,req:Se},{key:X.exInfo,req:_e},{key:X.newLogInfo,req:Se}]),Pe=!1})},onError:function(e){var n=(m()||{}).platform;"devtools"!==(void 0===n?"":n)&&A({code:100,message:"".concat(Z.stringify(e))})},onLaunch:function(e){m(),x();var n=(e||{}).scene,t=void 0===n?0:n;t&&pe({value:t,expiredNum:1,key:X.scene,expiredUnit:K.Hour})},onPageNotFound:function(e){A({code:98,message:"".concat(Z.stringify(e))})}};!function(e){e.onLoad="onLoad",e.onShow="onShow",e.onHide="onHide",e.onReady="onReady",e.onUnload="onUnload"}(Le||(Le={}));var Re,Te={onLoad:function(e){e&&pe({value:e,expiredNum:10,key:X.pageParams,expiredUnit:K.Minute}),h(function(){if(ve(X.selfMap)){var e=Z.parse(ve(X.selfMap)),n=E();n&&!p(e["".concat(n)])&&(D({bizId:e["".concat(n)].bizId,pageId:e["".concat(n)].pageId,opId:1}),D({bizId:e["".concat(n)].bizId,pageId:e["".concat(n)].pageId,opId:2}))}})},onHide:T,onUnload:T};!function(e){e.switchTab="switchTab",e.reLaunch="reLaunch",e.redirectTo="redirectTo",e.navigateTo="navigateTo",e.navigateBack="navigateBack"}(Re||(Re={}));var Me,Ae,De,Ne,Ce,Ue=(Me=[],{setArray:function(e){Me.length<5||Me.pop(),Me.unshift(e)},getArray:function(){return Me},delArray:function(e){void 0!==e?0!==e&&(Me.length<=e?Me=[]:Me.splice(Me.length-e,e)):Me.pop()}}),ze=(Ae=["launch","show","load","ready","running"],De=0,function(e){if(e){var n=Ae.indexOf(e);De=n>De?n:De}return Ae[De]}),qe=[],He=function e(){if(0!==qe.length){var n=qe.splice(0,qe.length>30?30:qe.length);$.log("perf send",n),new be({type:q.PERFORM}).send({performanceArr:n.filter(function(e){return"_network_request"!==e.name}),netPerformanceArr:n.filter(function(e){return"_network_request"===e.name}).map(function(e){var n=e.extend||{},t=n.url,i=n.search,r=n.profile;return{path:e.path,url:t,param:i,duration:Object.assign(Object.assign({},r),{start_time:e.time,duration:e.duration})}})}),qe.length>0&&e()}},Fe=function(e){clearTimeout(Ne);var n=ke("pf"),t="1"==="".concat(null==n?void 0:n.ret);e?qe.find(function(n){return n.type===e.type&&n.name===e.name&&n.time===e.time&&n.duration===e.duration&&n.path===e.path})||"_network_request"===e.name&&qe.find(function(n){var t,i,r,o;return(null===(t=n.extend)||void 0===t?void 0:t.url)===(null===(i=e.extend)||void 0===i?void 0:i.url)&&(null===(r=n.extend)||void 0===r?void 0:r.search)===(null===(o=e.extend)||void 0===o?void 0:o.search)})||e.duration<0||(qe.push(Object.assign(Object.assign({},e),{stage:ze()})),qe.length>120&&qe.shift(),t&&(30!==qe.length?qe.length<(("wifi"===k()?n.wifiSz:n.otherSz)||10)||(Ne=setTimeout(function(){He()},1e3)):He())):t&&He()},Ve=function(e,n){var t={},i=function(){Object.keys(t).forEach(function(e){delete t[e]})};return{set:function(r,o){var a;t[r]=o,e.find(function(e){return!t[e]})||(null===(a=n(t))||void 0===a||a)&&i()},reset:i,cache:t}},Ke=function(e,n){var t={},i=function(e){delete t[e]};return{set:function(r,o){var a;o.path&&!t[o.path]&&(t[o.path]={}),t[o.path][r]=o,e.find(function(e){return!t[o.path][e]})||(null===(a=n(t[o.path]))||void 0===a||a)&&i(o.path)},reset:i}},Be=function(e){var n,t=[];return function(i,r){t.push({time:r,size:i}),clearTimeout(n),n=setTimeout(function(){for(var n={time:0,extend:{times:0,size:0}},i=[0,0];i[0]<t.length&&i[1]<t.length;){var r=t[i[0]],o=t[i[1]];if(o.size>n.extend.size&&(n.extend.size=o.size),o.time-r.time<=1e3){var a=i[1]-i[0]+1;a>n.extend.times&&(n.extend.times=a,n.time=r.time),i[1]++}else i[0]++}t=[],Fe(Object.assign({name:"_update_data",duration:Math.round(1e3/n.extend.times),path:e},n))},3e3)}},Xe="network.request.success",Ge="network.request.fail",We="network.downloadFile.success",Je="network.uploadFile.success",Qe=function(e,n){var t=function(t,i){var o,a=t.time,c=t.path,s=t.params,l=t.pathArr,d=i.profile,f=i.exception,p=i.statusCode,v=i.data,h=i.header,g=null==s?void 0:s.url;if(g&&!(null==n?void 0:n.find(function(e){return-1!==g.indexOf(e)}))&&(!(e&&e.length>0)||e.find(function(e){return-1!==g.indexOf(e)}))){var y="object"!==u(s.data)||s.data instanceof ArrayBuffer?"string"==typeof s.data?s.data.split("&"):[]:Object.keys(s.data).map(function(e){var n=s.data[e];if(null!=n&&"object"!==u(n))return"".concat(e,"=").concat(encodeURIComponent(n))}).filter(Boolean),m=null==g?void 0:g.split("?");null===(o=null==m?void 0:m[1])||void 0===o||o.split("&").forEach(function(e){return y.push(e)});var x=y.filter(Boolean).filter(function(e){return e.length<60&&!/^\d{13}$/.test(e.split("=")[1]||"")}).join("&");try{r("success",{path:c,url:null==m?void 0:m[0],pathArr:l,search:x,exception:f,statusCode:p,data:v,requestId:null==h?void 0:h["X-API-Request-Id"],duration:Date.now()-a})}catch(e){M(we.EX,"NetworkError-success: ".concat(Z.stringify(e||"")))}Fe({name:"_network_request",time:a,duration:Date.now()-a,path:c,extend:{profile:d,url:null==m?void 0:m[0],search:x}})}},i=function(t,i){var o,a=t.time,c=t.path,s=t.params,l=i.errno,d=i.errMsg,f=null==s?void 0:s.url;if(f&&!(null==n?void 0:n.find(function(e){return-1!==f.indexOf(e)}))&&(!(e&&e.length>0)||e.find(function(e){return-1!==f.indexOf(e)}))){var p="object"!==u(s.data)||s.data instanceof ArrayBuffer?"string"==typeof s.data?s.data.split("&"):[]:Object.keys(s.data).map(function(e){var n=s.data[e];if(null!=n&&"object"!==u(n))return"".concat(e,"=").concat(encodeURIComponent(n))}).filter(Boolean),v=null==f?void 0:f.split("?");null===(o=null==v?void 0:v[1])||void 0===o||o.split("&").forEach(function(e){return p.push(e)});var h=p.filter(Boolean).filter(function(e){return e.length<60&&!/^\d{13}$/.test(e.split("=")[1]||"")}).join("&");try{r("fail",{path:c,url:null==v?void 0:v[0],search:h,duration:Date.now()-a,errno:l,errMsg:d})}catch(e){M(we.EX,"NetworkError-fail: ".concat(Z.stringify(e||"")))}}},r=function(e,n){var t=(ke("lg")||{}).exSg,i=n||{},r=i.path,a=void 0===r?"":r,c=i.pathArr,u=void 0===c?[]:c,l=i.url,d=void 0===l?"":l,f=i.search,v=void 0===f?"":f,g=i.duration,y=void 0===g?0:g,m=i.requestId,x={requestId:void 0===m?"":m,duration:y};if((null==t?void 0:t.pSg)&&!p(null==t?void 0:t.pSg)&&(d||d.test(/https:\/\/(beta-)?api\.m\.jd\.com\//))&&Object.keys(t.pSg).includes(a)){var k=v.match(/functionId=([^&]*)/);if(k&&t.pSg[a]&&t.pSg[a].length&&0!==t.pSg[a].length){var w=k[1]||"";if(!w.includes("webmonitor")){var b=function(e,n,t,i){var r=e[n].find(function(e){return e.fId==i});if(!r){var o,a=function(e,n){var t="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=s(e))){t&&(e=t);var i=0,r=function(){};return{s:r,n:function(){return i>=e.length?{done:!0}:{done:!1,value:e[i++]}},e:function(e){throw e},f:r}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var o,a=!0,c=!1;return{s:function(){t=t.call(e)},n:function(){var e=t.next();return a=e.done,e},e:function(e){c=!0,o=e},f:function(){try{a||null==t.return||t.return()}finally{if(c)throw o}}}}(t);try{for(a.s();!(o=a.n()).done;){var c=o.value;if(e[c]&&(r=e[c].find(function(e){return e.fId==i})))break}}catch(e){a.e(e)}finally{a.f()}}return r}(t.pSg,a,u,w);b&&(x.bizId=b.bId||"",x.pageId=b.pId||"",x.opId=b.opId||"",x.path=a,D(x),h(function(){if("success"==e){var t=n.statusCode,i=void 0===t?200:t,r=n.data,a=void 0===r?{}:r;if(i<200||i>=400)return x.result=-1,x.pMap={httpCode:{v:String(i)}},x.params=v||"",N(x);var c=(l=b.fSg,f={},h(function(){l.split("&").forEach(function(e){var n=o(e.split("_"),2),t=n[0],i=n[1];i.includes("|")?f[t]=i.split("|"):f[t]=[i]})}),f),u=[],s=Object.keys(c).map(function(e){return{key:e,value:c[e].some(function(n){return n==a[e]})}}).reduce(function(e,n){return n.value||u.push(n.key),{key:"final",value:e.value&&n.value}},{key:"init",value:!0});return x.pMap={duration:{v:String(y)},url:{v:d||""},env:{v:S()||""}},!s.value&&u.length>0&&(x.result=-1,u.map(function(e){x.pMap[e]={v:String(a[e])}}),x.params=v||""),N(x)}var l,f;if("fail"==e){var p=n.errno,g=void 0===p?"-1":p,m=n.errMsg,k=void 0===m?"":m;return x.result=-1,x.pMap={wxErrNo:{v:String(g)},wxErrMsg:{v:String(k)},env:{v:S()||""},url:{v:d||""}},N(x)}}))}}}};return se.on(Xe,t),se.on(Ge,i),se.on(We,t),se.on(Je,t),$.log("network listener start",e,n),function(){se.off(Xe,t),se.off(Ge,i),se.off(We,t),se.off(Je,t),$.log("network listener destory")}},$e={},Ye={start:function(e){var n;$e[e]&&console.warn("performance key already exists, will be reset");var t=getCurrentPages();return $e[e]={path:null===(n=null==t?void 0:t[t.length-1])||void 0===n?void 0:n.route,time:Date.now()},function(){return Ye.end(e)}},end:function(e){var n=$e[e];if(void 0===n)return console.warn("performance key not started, please use performance.start before performance.end"),0;delete $e[e];var t=Date.now()-n.time;return Fe(Object.assign({type:1,name:e,duration:t},n)),t}},Ze=[],en=function(e){var n,t,i,r,o=ke("pf"),a="1"==="".concat(null===(n=null==o?void 0:o.exSg)||void 0===n?void 0:n.collect),c=(null===(t=o.exSg)||void 0===t?void 0:t.entryTypes)||void 0,u=(null===(i=o.exSg)||void 0===i?void 0:i.white)||void 0,s=(null===(r=o.exSg)||void 0===r?void 0:r.black)||void 0;if(a){var d=[{name:"life",runner:function(){return function(){var e,n=Ve(["calcLaunch","appLaunch"],function(e){var n=e.calcLaunch.path;if(n!==e.appLaunch.path)return!1;var t=e.calcLaunch.time;return t&&Fe({name:"_life_app_onLaunch",time:t,duration:e.appLaunch.time-t,path:n}),!0}),t=Ke(["appLaunch","pageReady","pageLoad","pageSelfReady"],function(e){if(e.appLaunch.path!==e.pageSelfReady.path||e.appLaunch.path!==e.pageReady.path||e.appLaunch.path!==e.pageLoad.path)return!1;var n=e.appLaunch.duration,t=e.pageLoad.time,i=e.pageReady.time,r=e.pageSelfReady.time,o=Object.assign(Object.assign({name:"_perf_appLaunch",time:e.appLaunch.startTime,path:e.appLaunch.path||e.appLaunch.packageName||e.appLaunch.uri,duration:r-i+n},e.appLaunch.rest),{extend:{pageLoadTime:t,pageReadyTime:i,pageSelfReadyTime:r}});return Fe(o),!0}),i=Ke(["perfRoute","pageReady","pageLoad","routeSelfReady"],function(e){var n,t;if(e.routeSelfReady.path!==e.perfRoute.path||e.pageReady.path!==e.perfRoute.path||e.pageLoad.path!==e.perfRoute.path)return!1;var i=e.pageReady.time,r=e.pageLoad.time,o=e.routeSelfReady.time,a=null!==(t=null===(n=e.perfRoute)||void 0===n?void 0:n.duration)&&void 0!==t?t:i-e.perfRoute.startTime,c=Object.assign(Object.assign({name:"_perf_route",time:e.perfRoute.startTime,duration:o-i+a,path:e.perfRoute.path},e.perfRoute.rest),{extend:{pageReadyTime:i,pageLoadTime:r,routeSelfReadyTime:o}});return Fe(c),!0}),r=Ve(["calcLaunch","appHide"],function(e){var n=e.calcLaunch.time;return Fe({name:"_life_app_onHide",time:n,duration:e.appHide.time-n,path:e.appHide.path,extend:{launchDuration:e.calcLaunch.duration}}),!0}),o=Ve(["perfRoute","pageLoad"],function(e){var n=e.perfRoute.path;if(n!=e.pageLoad.path)return!1;var t=e.perfRoute.startTime;return t&&Fe({name:"_life_page_onLoad",time:t,duration:e.pageLoad.time-t,path:n}),!0}),a=Ve(["perfRoute","pageReady"],function(e){var n=e.perfRoute.path;if(n!=e.pageReady.path)return!1;var t=e.perfRoute.startTime;return t&&Fe({name:"_life_page_onReady",time:t,duration:e.pageReady.time-t,path:n}),!0}),c=!1,u=!1,s=[{keys:["calc.appLaunch"],callback:function(e){n.set("calcLaunch",e),r.set("calcLaunch",e)}},{keys:["perf.route"],callback:function(e){o.set("perfRoute",e),a.set("perfRoute",e),i.set("perfRoute",e)}},{keys:["perf.appLaunch"],callback:function(e){t.set("appLaunch",e)}},{keys:["app.onLaunch"],callback:function(e,t){var i=t.path;Ce=i,n.set("appLaunch",{path:i,time:Date.now()})}},{keys:["app.onShow"],callback:function(e,n){var t=n.path;ze("show"),!u&&o.set("perfRoute",{path:t,startTime:Date.now()}),!u&&a.set("perfRoute",{path:t,startTime:Date.now()}),!u&&i.set("perfRoute",{path:t,startTime:Date.now()}),u=!0}},{keys:["app.onHide"],callback:function(){e&&clearTimeout(e),!c&&r.set("appHide",{time:Date.now(),path:Ce||""}),c=!0}},{keys:["page.onLoad"],callback:function(e){ze("load"),Ce=null==e?void 0:e.route,o.set("pageLoad",{path:null==e?void 0:e.route,time:Date.now()}),t.set("pageLoad",{path:null==e?void 0:e.route,time:Date.now()}),i.set("pageLoad",{path:null==e?void 0:e.route,time:Date.now()})}},{keys:["page.onReady"],callback:function(e){ze("ready"),a.set("pageReady",{path:null==e?void 0:e.route,time:Date.now()}),t.set("pageReady",{path:null==e?void 0:e.route,time:Date.now()}),i.set("pageReady",{path:null==e?void 0:e.route,time:Date.now()})}},{keys:["page.onHide"],callback:function(n){e=setTimeout(function(){ze("running")})}},{keys:["page.onPageSelfReady"],callback:function(e){t.set("pageSelfReady",{path:e.path||E(),time:Date.now()})}},{keys:["page.onRouteSelfReady"],callback:function(e){i.set("routeSelfReady",{path:e.path||E(),time:Date.now()})}}];return s.forEach(function(e){e.keys.forEach(function(n){se.on(n,e.callback)})}),$.log("life listener start"),function(){s.forEach(function(e){e.keys.forEach(function(n){se.off(n,e.callback)})}),$.log("life listener destory")}}()}},{name:"update",runner:function(){return function(){var e=[],n=function(n){var t=Be(n.route);n.setUpdatePerformanceListener({withDataPaths:!0},function(e){var n=e.dataPaths,i=e.pendingStartTimestamp;t(JSON.stringify(n).replace(/[^\x00-\xff]/g,"01").length,i)}),e.push(n)};se.on("page.onLoad",n);var t=function(n){var t=getCurrentPages().find(function(e){return e.getPageId()===n.getPageId()}),i=null==t?void 0:t.route;if(i){var r=Be("".concat(i,".").concat(n.is));n.setUpdatePerformanceListener({withDataPaths:!0},function(e){var n=e.dataPaths,t=e.pendingStartTimestamp;r(JSON.stringify(n).replace(/[^\x00-\xff]/g,"01").length,t)}),e.push(n)}};return se.on("component.attached",t),$.log("perf update listener start"),function(){se.off("component.attached",t),se.off("page.onLoad",n),e.forEach(function(e){e.setUpdatePerformanceListener({withDataPaths:!0},null)}),$.log("perf update listener destory")}}()}},{name:"perf",runner:function(){return function(e){var n,t;if("undefined"!=typeof wx&&(null===wx||void 0===wx?void 0:wx.getPerformance)){var i=null===(n=wx.getPerformance())||void 0===n?void 0:n.createObserver(function(e){var n=e.getEntries();n.forEach(function(e){var t,i;if(e){if(se.fire("perf.".concat(e.name),e),"route"===e.name&&Ue.setArray(e.path||""),"downloadPackage"===e.name&&(e.packageSize=Math.floor(e.packageSize/1e3)),void 0===e.duration){var r="render"===e.entryType&&(null===(t=n.find(function(n){return"firstRender"===n.name&&n.path===e.path}))||void 0===t?void 0:t.viewLayerReadyTime);if(!r)return;if(e.duration=e.startTime-r,e.startTime=r,e.duration>8e3)return}if(!(e.duration<0)){var o=e.name,a=e.startTime,c=e.duration,u=e.path,s=e.packageName,d=e.uri;e.fileList;var f=l(e,["name","startTime","duration","path","packageName","uri","fileList"]);if("appLaunch"===o){var p=(null===(i=n.find(function(e){return"downloadPackage"===e.name}))||void 0===i?void 0:i.duration)||0,v={name:"_calc_".concat(o),time:Math.floor(a+p),duration:Math.floor(c-p),path:u};Fe(v),se.fire("calc.".concat(o),v)}else"route"!==o&&Fe({name:"_perf_".concat(o),time:Math.floor(a),duration:Math.floor(c),path:u||s||d,extend:f})}}})});return null===(t=null==i?void 0:i.observe)||void 0===t||t.call(i,{entryTypes:e}),$.log("perf observer start",e),function(){null==i||i.disconnect(),$.log("perf observer destory")}}$.warn("wx.getPerformance is not exists")}((null==c?void 0:c.split(","))||(null==e?void 0:e.entryTypes)||["render","script","navigation","loadPackage"])},deps:[c]},{name:"network",runner:function(){return Qe((null==u?void 0:u.split(","))||e.white,(null==s?void 0:s.split(","))||e.black||["neptune.jd.com/log","hermes.jd.com/log","uranus.jd.com/log","h5speed.m.jd.com","blackhole.m.jd.com/getinfo","blackhole-m.m.jd.com/getinfo","gia.jd.com/fcf.html","gias.jd.com/js/m.js","wq.jd.com/webmonitor"])},deps:[u,s]}];void 0===e.update&&(e.update=!1),d.forEach(function(n){var t,i,r,a,c,u,s,l,d=null===(t=o.exSg)||void 0===t?void 0:t[n.name],f=null!==(i=d?"1"===d:d)&&void 0!==i?i:null===(r=e[n.name])||void 0===r||r,p=Ze.find(function(e){return(null==e?void 0:e.name)===n.name});f&&(null===(c=null===(a=null==p?void 0:p.deps)||void 0===a?void 0:a.filter(Boolean))||void 0===c?void 0:c.join(","))===(null===(s=null===(u=n.deps)||void 0===u?void 0:u.filter(Boolean))||void 0===s?void 0:s.join(","))||(p&&Ze.splice(Ze.indexOf(p),1),null===(l=null==p?void 0:p.destory)||void 0===l||l.call(p),p=void 0),f&&!p&&Ze.push({name:n.name,deps:n.deps,destory:n.runner()})})}else Ze.splice(0,Ze.length).forEach(function(e){var n;null===(n=null==e?void 0:e.destory)||void 0===n||n.call(e)})};exports.init=function(e){try{var n=d();if(!n||p(e))return console.warn("MinSDK is not initialized. ".concat(n,";").concat(Z.stringify(e),";")),M(we.INIT,"InitErr: ".concat(n,"|").concat(Z.stringify(e))),{};var t=g();return t.__minsdk&&0!==Object.keys(t.__minsdk).length?(function(e){var n=(e||{}).selfMap,t=void 0===n?"":n;try{var i=ve(X.selfMap);if(t&&i){var r=Z.parse(i),o=Z.parse(t);pe({value:Object.assign(Object.assign({},r),o),key:X.selfMap})}}catch(e){M(we.INIT,"more change InitErr: ".concat(Z.stringify(e)))}}(e),console.warn("MinSDK is already Initialized;"),{}):(function(e,n,t){var i=m(!1),r=O(!1),o=_(),a=I(),c=t||{},u=c.debug,s=void 0!==u&&u,l=c.appid,d=void 0===l?"-1":l,f=c.plugins,p=void 0===f?"":f,v=c.type,h=void 0===v?"weapp":v,g=c.selfMap,y=void 0===g?"":g,x={appid:d,plugins:p,type:n?"weapp":h,debug:(null==i?void 0:i.enableDebug)||!!s},k=Object.assign({version:Y},x);pe({value:x,key:X.sdkParams});try{y&&pe({value:y,key:X.selfMap})}catch(e){M(we.INIT,"InitErr: ".concat(Z.stringify(e)))}$.setState(x.debug),$.log("MinSDK Params"),$.log("MinSDK Params: deviceInfo=".concat(Z.stringify(r),",gpu=").concat(o,",mainId=").concat(a)),Object.assign(e,{__minsdk:k})}(t,n,e),b(),x(),new Promise(function(e){h(function(){v("getDeviceBenchmarkInfo")?wx.getDeviceBenchmarkInfo({success:function(n){console.log("烛龙sdk获取设备信息",n);var t=(null==n?void 0:n.benchmarkLevel)||-1,i=(null==n?void 0:n.modelLevel)||0;ye(t),me(i),e("")},fail:function(){return e("unkonwn")}}):e("unkonwn")},function(){e("unkonwn")})}),z(),function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};en(e);var n=function(){Fe()},t="rule.refresh.".concat(X.pf);se.on(t,function(){en(e)}),se.on("page.onHide",n),se.on("page.onUnload",n),se.on("app.onHide",n)}(e.speed),h(function(){var e=new be({type:q.RULE});Promise.race([new Promise(function(n){return e.send({},n,function(){return n("fail")})}),new Promise(function(e){return setTimeout(function(){return e("timeout")},3e3)})])}),$.log("MinSDK was initialized."),h(function(){v("onNetworkStatusChange")&&wx.onNetworkStatusChange(function(e){ge((null==e?void 0:e.networkType)||"unkonwn")})}),t.__minsdk||{})}catch(n){var i=(null==n?void 0:n.name)||"SDK ERROR: ",r=(null==n?void 0:n.message)||"GLOBAL ERROR.";return M(we.INIT,"<[".concat(Z.stringify(e),"]>|<[").concat(i,"]>").concat(r,"|").concat(null==n?void 0:n.stack,">")),$.warn("".concat(i),n),{version:Y}}},exports.log=function(e){var n=e||{},t=n.bizId,i=void 0===t?-1:t,r=n.opId,o=void 0===r?-1:r,a=n.result,c=void 0===a?-1:a,u=n.logInfo,s=void 0===u?"":u,l=ke("lg"),d={time:ne(),opId:"".concat(o),bizId:"".concat(i),result:"".concat(c),logInfo:"".concat(s).slice(0,1e3),path:E()||""};j(X.logInfo,d,l,Se)},exports.performance=Ye,exports.report=A,exports.setSelfAppVer=function(e){e&&pe({value:e,key:X.appVer,expiredNum:3,expiredUnit:K.Day})},exports.setSelfOpenId=function(e){e&&pe({value:e,key:X.openId})},exports.triggerSelfPerformance=function(e){h(function(){se.fire("page.onPageSelfReady",e),se.fire("page.onRouteSelfReady",e)})},exports.upGradeInit=D,exports.upGradeLog=N;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/libs/drasdk.min.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/libs/sha256.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t,n){var i={},e=i.lib={},r=function(){},s=e.Base={extend:function(t){r.prototype=this;var n=new r;return t&&n.mixIn(t),n.hasOwnProperty("init")||(n.init=function(){n.$super.init.apply(this,arguments)}),n.init.prototype=n,n.$super=this,n},create:function(){var t=this.extend();return t.init.apply(t,arguments),t},init:function(){},mixIn:function(t){for(var n in t)t.hasOwnProperty(n)&&(this[n]=t[n]);t.hasOwnProperty("toString")&&(this.toString=t.toString)},clone:function(){return this.init.prototype.extend(this)}},o=e.WordArray=s.extend({init:function(t,n){t=this.words=t||[],this.sigBytes=void 0!=n?n:4*t.length},toString:function(t){return(t||c).stringify(this)},concat:function(t){var n=this.words,i=t.words,e=this.sigBytes;if(t=t.sigBytes,this.clamp(),e%4)for(var r=0;r<t;r++)n[e+r>>>2]|=(i[r>>>2]>>>24-r%4*8&255)<<24-(e+r)%4*8;else if(65535<i.length)for(r=0;r<t;r+=4)n[e+r>>>2]=i[r>>>2];else n.push.apply(n,i);return this.sigBytes+=t,this},clamp:function(){var n=this.words,i=this.sigBytes;n[i>>>2]&=4294967295<<32-i%4*8,n.length=t.ceil(i/4)},clone:function(){var t=s.clone.call(this);return t.words=this.words.slice(0),t},random:function(n){for(var i=[],e=0;e<n;e+=4)i.push(4294967296*t.random()|0);return new o.init(i,n)}}),a=i.enc={},c=a.Hex={stringify:function(t){var n=t.words;t=t.sigBytes;for(var i=[],e=0;e<t;e++){var r=n[e>>>2]>>>24-e%4*8&255;i.push((r>>>4).toString(16)),i.push((15&r).toString(16))}return i.join("")},parse:function(t){for(var n=t.length,i=[],e=0;e<n;e+=2)i[e>>>3]|=parseInt(t.substr(e,2),16)<<24-e%8*4;return new o.init(i,n/2)}},h=a.Latin1={stringify:function(t){var n=t.words;t=t.sigBytes;for(var i=[],e=0;e<t;e++)i.push(String.fromCharCode(n[e>>>2]>>>24-e%4*8&255));return i.join("")},parse:function(t){for(var n=t.length,i=[],e=0;e<n;e++)i[e>>>2]|=(255&t.charCodeAt(e))<<24-e%4*8;return new o.init(i,n)}},u=a.Utf8={stringify:function(t){try{return decodeURIComponent(escape(h.stringify(t)))}catch(t){throw Error("Malformed UTF-8 data")}},parse:function(t){return h.parse(unescape(encodeURIComponent(t)))}},f=e.BufferedBlockAlgorithm=s.extend({reset:function(){this._data=new o.init,this._nDataBytes=0},_append:function(t){"string"==typeof t&&(t=u.parse(t)),this._data.concat(t),this._nDataBytes+=t.sigBytes},_process:function(n){var i=this._data,e=i.words,r=i.sigBytes,s=this.blockSize,a=r/(4*s);if(n=(a=n?t.ceil(a):t.max((0|a)-this._minBufferSize,0))*s,r=t.min(4*n,r),n){for(var c=0;c<n;c+=s)this._doProcessBlock(e,c);c=e.splice(0,n),i.sigBytes-=r}return new o.init(c,r)},clone:function(){var t=s.clone.call(this);return t._data=this._data.clone(),t},_minBufferSize:0});e.Hasher=f.extend({cfg:s.extend(),init:function(t){this.cfg=this.cfg.extend(t),this.reset()},reset:function(){f.reset.call(this),this._doReset()},update:function(t){return this._append(t),this._process(),this},finalize:function(t){return t&&this._append(t),this._doFinalize()},blockSize:16,_createHelper:function(t){return function(n,i){return new t.init(i).finalize(n)}},_createHmacHelper:function(t){return function(n,i){return new l.HMAC.init(t,i).finalize(n)}}});var l=i.algo={};return i}(Math);!function(n){for(var i=t,e=(s=i.lib).WordArray,r=s.Hasher,s=i.algo,o=[],a=[],c=function(t){return 4294967296*(t-(0|t))|0},h=2,u=0;64>u;){var f;t:{f=h;for(var l=n.sqrt(f),p=2;p<=l;p++)if(!(f%p)){f=!1;break t}f=!0}f&&(8>u&&(o[u]=c(n.pow(h,.5))),a[u]=c(n.pow(h,1/3)),u++),h++}var d=[],s=s.SHA256=r.extend({_doReset:function(){this._hash=new e.init(o.slice(0))},_doProcessBlock:function(t,n){for(var i=this._hash.words,e=i[0],r=i[1],s=i[2],o=i[3],c=i[4],h=i[5],u=i[6],f=i[7],l=0;64>l;l++){if(16>l)d[l]=0|t[n+l];else{var p=d[l-15],g=d[l-2];d[l]=((p<<25|p>>>7)^(p<<14|p>>>18)^p>>>3)+d[l-7]+((g<<15|g>>>17)^(g<<13|g>>>19)^g>>>10)+d[l-16]}p=f+((c<<26|c>>>6)^(c<<21|c>>>11)^(c<<7|c>>>25))+(c&h^~c&u)+a[l]+d[l],g=((e<<30|e>>>2)^(e<<19|e>>>13)^(e<<10|e>>>22))+(e&r^e&s^r&s),f=u,u=h,h=c,c=o+p|0,o=s,s=r,r=e,e=p+g|0}i[0]=i[0]+e|0,i[1]=i[1]+r|0,i[2]=i[2]+s|0,i[3]=i[3]+o|0,i[4]=i[4]+c|0,i[5]=i[5]+h|0,i[6]=i[6]+u|0,i[7]=i[7]+f|0},_doFinalize:function(){var t=this._data,i=t.words,e=8*this._nDataBytes,r=8*t.sigBytes;return i[r>>>5]|=128<<24-r%32,i[14+(r+64>>>9<<4)]=n.floor(e/4294967296),i[15+(r+64>>>9<<4)]=e,t.sigBytes=4*i.length,this._process(),this._hash},clone:function(){var t=r.clone.call(this);return t._hash=this._hash.clone(),t}});i.SHA256=r._createHelper(s),i.HmacSHA256=r._createHmacHelper(s)}(Math),module.exports={sha256_digest:t.SHA256};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/libs/sha256.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/base64/dist/decode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.decode=function(r){var o=void 0,i=void 0,d=void 0,t=void 0,a=void 0,f=void 0,h=void 0;for(f=r.length,a=0,h="";a<f;){do{o=e[255&r.charCodeAt(a++)]}while(a<f&&-1==o);if(-1==o)break;do{i=e[255&r.charCodeAt(a++)]}while(a<f&&-1==i);if(-1==i)break;h+=String.fromCharCode(o<<2|(48&i)>>4);do{if(61==(d=255&r.charCodeAt(a++)))return h;d=e[d]}while(a<f&&-1==d);if(-1==d)break;h+=String.fromCharCode((15&i)<<4|(60&d)>>2);do{if(61==(t=255&r.charCodeAt(a++)))return h;t=e[t]}while(a<f&&-1==t);if(-1==t)break;h+=String.fromCharCode((3&d)<<6|t)}return h};var e=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,-1,-1,-1,63,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-1,-1,-1,-1,-1];
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/base64/dist/decode.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/base64/dist/encode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.encode=function(t){var e=void 0,a=void 0,c=void 0,o=void 0,h=void 0,d=void 0;for(c=t.length,a=0,e="";a<c;){if(o=255&t.charCodeAt(a++),a==c){e+=r.charAt(o>>2),e+=r.charAt((3&o)<<4),e+="==";break}if(h=t.charCodeAt(a++),a==c){e+=r.charAt(o>>2),e+=r.charAt((3&o)<<4|(240&h)>>4),e+=r.charAt((15&h)<<2),e+="=";break}d=t.charCodeAt(a++),e+=r.charAt(o>>2),e+=r.charAt((3&o)<<4|(240&h)>>4),e+=r.charAt((15&h)<<2|(192&d)>>6),e+=r.charAt(63&d)}return e};var r="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/base64/dist/encode.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/base64/dist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.encode=exports.decode=void 0;var e=require("./encode"),o=require("./decode");exports.decode=o.decode,exports.encode=e.encode;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/base64/dist/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/base64/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./dist/index.js");Object.keys(e).forEach(function(t){"default"!==t&&"__esModule"!==t&&Object.defineProperty(exports,t,{enumerable:!0,get:function(){return e[t]}})});
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/base64/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/cookie/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return"array"===Object.prototype.toString.call(e).match(/^\[object\s(.*)\]$/)[1].toLowerCase()}function o(){try{f=u.getItemSync("cookies")||{}}catch(e){console.error("cookie初始化读取失败:",e)}}function t(e){Object.keys(e).forEach(function(o){f[o]=(0,l.clone)(e[o])})}function n(e){var o=f[e];o&&o.expires&&r(o.expires)&&(console.log("发现过期的key",e),delete f[e],i())}function r(e){return"session"!==e&&new Date(e)<=new Date}function i(e){try{if(u.setItemSync("cookies",f),e)return e(null,{})}catch(o){if(console.error("保存cookie出错",o),e)return e(o)}}function c(e,o){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n={name:e,value:t.decode?decodeURIComponent(o):o,expires:(0,a.getExpires)(t)},r={};return r[e]=n,r}function s(e,o){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{var n=getApp();n&&n.setCookie&&(n.setCookie(e,o,t),console.log("首次同步主包成功了",e,o))}catch(e){console.log("首次异常",e)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.setCookies=exports.del=exports.set=exports.get=exports.getCookieStr=exports.initCookie=void 0;var u=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}(require("../storage/index")),l=require("../object/index"),a=require("./lib/get-expires"),f={};o(),exports.initCookie=o,exports.getCookieStr=function(){var e=[];return Object.keys(f).forEach(function(o){e.push(o+"="+encodeURIComponent(f[o].value))}),e.join(";")},exports.get=function(e){if("string"==typeof e){n(e);var o=f[e];return o?o.value:""}return console.warn("获取cookie参数有误"),""},exports.set=function(e,o){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};t(c(e,o,n)),i(n.cb),s(e,o,n)},exports.del=function(o){"string"==typeof o?(delete f[o],i()):e(o)?(o.forEach(function(e){delete f[e]}),i()):console.log("删除cookie 参数错误")},exports.setCookies=function(o){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};e(o)?(o.forEach(function(e){var o=e.name,n=e.value,r=e.options;t(c(o,n,r)),s(o,n,r)}),i(n)):console.log("参数错误")};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/cookie/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/cookie/lib/get-expires.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getExpires=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=+new Date,r=new Date(t+31536e6),n=e.expires,i=e.maxAge;if("number"==typeof i&&i>=0)r=new Date(t+1e3*i);else if(n){"string"==typeof n&&(n=n.replace(/-/g,"/"));var a=new Date(n);a>0&&(r=a)}return r.toGMTString()};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/cookie/lib/get-expires.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/datetime/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.toTimestamp=exports.between=void 0;var t=e(require("./lib/between")),r=e(require("./lib/to-timestamp"));exports.between=t.default,exports.toTimestamp=r.default;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/datetime/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/datetime/lib/between.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,r){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:new Date,u=(0,e.default)(t),n=(0,e.default)(r),o=(0,e.default)(a);if(-1==u||-1==n||-1==o)throw new Error("Datetime.between:Invalid param!");return u<o&&o<n};var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./to-timestamp.js"));
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/datetime/lib/between.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/datetime/lib/to-timestamp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return"object"==(void 0===e?"undefined":t(e))&&"Date"==e.constructor.name}Object.defineProperty(exports,"__esModule",{value:!0});var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.default=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if("number"==typeof t)return t;if(e(t))return t.getTime();if("string"==typeof t){var r=t.match(/^(\d+(?:\.\d+)?)([smhd])$/);if(r){var o=0;switch(r[2]){case"m":o=60*r[1]*1e3;break;case"h":o=60*r[1]*60*1e3;break;case"d":o=24*r[1]*60*60*1e3;break;case"s":default:o=1e3*r[1]}return Date.now()+Math.round(o)}t=t.replace(/[.-]/g,"/");var n=new Date(t).getTime();if(!isNaN(n))return n}return-1};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/datetime/lib/to-timestamp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/env/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={WEAPP:"weapp",JDAPP:"jd",QQAPP:"qq",KWAI:"kwai",BROWSER:"browser",NODE:"node"},n="unknown";"undefined"!=typeof jd&&jd.getSystemInfo?n=e.JDAPP:"undefined"!=typeof ks&&ks.getSystemInfo?n=e.KWAI:"undefined"!=typeof qq&&qq.getSystemInfo?n=e.QQAPP:"undefined"!=typeof wx&&wx.getSystemInfo?n=e.WEAPP:"undefined"!=typeof window&&window.addEventListener?n=e.BROWSER:"undefined"!=typeof global&&global.process&&global.process.cwd&&(n=e.NODE);var o=n===e.WEAPP,t=n===e.JDAPP,r=n===e.QQAPP,i=n===e.BROWSER,d=n===e.NODE,s=n===e.KWAI,p={type:n,isKWAIApp:s,isWxapp:o,isWEApp:o,isJDApp:t,isQQApp:r,isBrowser:i,isNode:d,getGlobal:function(){if(t)return jd;if(s)return ks;if(r)return qq;if(o)return wx;if(i)return window;if(d)return global;throw new Error("Sorry, runtime environment not supported")}};exports.env=p;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/env/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/js-security-jdxcx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e){var t={exports:{}};return e(t,t.exports),t.exports}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Date.now(),t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd";"string"==typeof e&&(e=e.replace(/-/g,"/"));var n=new Date(e),r=t,a={"M+":n.getMonth()+1,"d+":n.getDate(),"D+":n.getDate(),"h+":n.getHours(),"H+":n.getHours(),"m+":n.getMinutes(),"s+":n.getSeconds(),"w+":n.getDay(),"q+":Math.floor((n.getMonth()+3)/3),"S+":n.getMilliseconds()};return/(y+)/i.test(r)&&(r=r.replace(RegExp.$1,(""+n.getFullYear()).substr(4-RegExp.$1.length))),Object.keys(a).forEach(function(e){if(new RegExp("("+e+")").test(r)){var t="S+"===e?"000":"00";r=r.replace(RegExp.$1,1==RegExp.$1.length?a[e]:(""+t+a[e]).substr((""+a[e]).length))}}),r}function r(e,t){return Object.prototype.toString.call(e)==="[object "+t+"]"}function a(e){var t=e.str,n=e.len,a=e.ele,i=void 0===a?"0":a,o=e.type,u=void 0===o?"prefix":o;if(!(r(t,"String")&&n&&r(n,"Number")&&r(i,"String")&&1===i.length))throw new Error("==>formatString：输入不合法。");for(var c=t.length,s="",h=0;h<n-c;h++)s+=i;return"prefix"===u?s+t:t+s}function i(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.size,n=void 0===t?10:t,r=e.dictType,a=void 0===r?"number":r,i=e.customDict,o=void 0,u="";if(i&&"string"==typeof i)o=i;else switch(a){case"alphabet":o="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";break;case"max":o="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-";break;default:o="0123456789"}for(;n--;)u+=o[Math.random()*o.length|0];return u}function o(e){return(e+"===".slice((e.length+3)%4)).replace(/-/g,"+").replace(/_/g,"/")}function u(e){return e.replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}function c(){}function s(e){return"string"==typeof e}function h(e){return"function"==typeof e}function f(e,t){if(g(e))for(var n in e)if(!1===t(e[n],n,e))return}function l(e,t){for(var n=t.length,r=0;null!=e&&r<n;)e=e[t[r++]];return r&&r==n?e:void 0}function p(e,t,n){if(!g(e))return e;for(var r=t.length,a=r-1,i=-1,o=e;null!=o&&++i<r;){var u=t[i];if(i===a)return void(o[u]=n);var c=o[u];g(c)||(c={},o[u]=c),o=c}return e}function g(e){var t=void 0===e?"undefined":J(e);return null!=e&&("object"===t||"function"===t)}function v(e){return"[object Object]"===Object.prototype.toString.call(e)}function d(){function e(e,n,r,a){return k(e- -t,a)}var t=897,n={};return n[e(-567,0,0,-559)]=function(e,t){return e|t},n[e(-567,0,0,-555)](10*Math[e(-580,0,0,-584)](),0)}function y(e,t){function n(e,t,n,r){return k(n-i,e)}function r(e,t,n,r){return k(t- -a,e)}var a=53,i=994,o={};o.hFetK=function(e,t){return e<t},o[r(271,281)]=function(e,t){return e*t},o[r(293,294)]=function(e,t){return e==t},o[n(1287,0,1304)]=function(e,t){return e<t},o[r(259,254)]=function(e,t){return e|t},o[r(280,266)]=function(e,t){return e*t},o[n(1321,0,1302)]=function(e,t){return e-t};var u=o,c=[],s=e[n(1342,0,1332)],h=!0,f=!1,l=void 0;try{for(var p,g=e[Symbol.iterator]();!(h=(p=g.next()).done);h=!0){var v=p.value;if(u.hFetK(u[n(1329,0,1328)](Math[n(1295,0,1311)](),s),t)&&(c[n(1314,0,1306)](v),u[n(1357,0,1341)](--t,0)))break;s--}}catch(e){f=!0,l=e}finally{try{!h&&g.return&&g.return()}finally{if(f)throw l}}for(var d="",y=0;u[n(1312,0,1304)](y,c[n(1353,0,1332)]);y++){var b=u[n(1312,0,1301)](u[n(1322,0,1313)](Math[r(256,264)](),c[n(1333,0,1332)]-y),0);d+=c[b],c[b]=c[u.qXFZe(c[r(285,285)]-y,1)]}return d}function b(e){function t(e,t,n,r){return k(n-702,t)}var n=e.size,r=e.num,a={};a[t(0,1034,1027)]=function(e,t){return e|t},a[t(0,1061,1041)]=function(e,t){return e*t};for(var i=a,o=r,u="";n--;)u+=o[i[t(0,1008,1027)](i[t(0,1046,1041)](Math[t(0,1007,1019)](),o[(c=1242,s=1240,k(c-904,s))]),0)];var c,s;return u}function m(e,t){function n(e,t,n,r){return k(r- -i,e)}function r(e,t,n,r){return k(r- -a,t)}var a=498,i=28,o={};o[n(304,0,0,309)]=function(e,t){return e<t},o.wIgQb=function(e,t){return e!=t};for(var u=o,c=0;u[n(299,0,0,309)](c,t[n(314,0,0,310)]);c++){var s=e.indexOf(t[c]);u[r(0,-166,0,-169)](s,-1)&&(e=e[r(0,-156,0,-162)](t[c],""))}return e}function k(e,t){var n=x();return(k=function(t,r){var a=n[t-=306];void 0===k.foSvFW&&(k.vtksQt=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,k.foSvFW=!0);var i=t+n[0],o=e[i];return o?a=o:(a=k.vtksQt(a),e[i]=a),a})(e,t)}function x(){var e=["otu2mty1rKv5rxDr","D0LNuwi","D0D3AMG","Cg9W","Cwv1EK0","yMvTBuG","qMfPBwe","rejssNO","CMvWBgfJzq","yMjAuLq","BgvUz3rO","rMHHC3m","mZu4ntC1otbgEKH4qxu","C2XPy2u","C3bSAxq","DuDgteS","y1H3Dum","AhjZu0i","ntKWotG4nMvRDevkvq","tLLmwfy","CfDZu2G","qxHhAfO","CvHgwMu","A05Tt3u","wgHMueW","mtHpEeXorwu","ChvZAa","mtiZmZC1nwLTv01eBW","y29Uy2f0","C2L6zq","mtj5q3DRCgW","CMfUzg9T","wMvLvwG","sLDvCui","AM9PBG","otiWnZn6zKj2ug8","mxvJDdzKmgPOCq","mtrMtuPfBva","mtq1mJa2mNfzBK5HqW","AMrRvgK","Dg9tDhjPBMC","mJqXnJq0mhD4BxjtDq"];return(x=function(){return e})()}function _(e){return e&&e.v&&e.e>Date.now()}function C(e,t,n){this.id=e,this.message=t,this.extraData=n,Error.captureStackTrace&&Error.captureStackTrace(this,C)}function w(e,t,n,r){return H(r- -544,n)}function z(){function e(e,t,n,a){return q(n,t-60,a-r)}function t(e,t,r,a){return w(0,0,e,a-n)}var n=418,r=1404,a={YjgWg:function(e){return e()},VhwrQ:function(e,t){return e(t)},lMLOC:function(e,t){return e+t},UZaHM:function(e,t){return e+t},rzYsw:function(e,t){return e+t},UykMh:function(e,t){return e+t},qhRyb:function(e,t){return e+t}},o=a[e(0,1146,1138,1128)](A),c={};return c[t(350,0,0,322)]="tk",c[t(355,0,0,335)]="03",c[t(271,0,0,304)]="a",c[t(354,0,0,334)]="41",c[e(0,1197,1149,1161)]="l",c[t(338,0,0,354)]=function(){function e(e,t,n,r){return q(n,t-a._0x2142a5,e-a._0x278f08)}function t(e,t,n,a){return w(r._0x1a96f5,0,a,e- -r._0x53c273)}var n={_0x16a037:866,_0x13da68:854,_0xc40bf5:831,_0xc74cf4:862,_0x48cb9d:144,_0x3cd026:143,_0x5c47a4:151,_0x4ba1ad:141,_0x47b213:137,_0xf9d7de:119,_0x4acd46:128,_0x44db9d:112,_0x4c7c1d:78,_0x5b9d48:96,_0x3bd71a:114,_0x28506e:853,_0x48bd9b:852,_0x131bc6:851,_0x3a65f9:894,_0x241382:896,_0x4e3384:198,_0x2cbe01:891,_0xd8852c:863,_0x4d840e:156,_0x277d41:173,_0x1477ff:171,_0x4f3d05:182,_0x3d052e:846,_0x21dc39:907,_0x5d1b0a:900,_0x2b4cdc:160,_0x17d56d:179,_0x1974a7:166,_0x48fbf5:113,_0x3d8bc1:122,_0x1d0c5e:132,_0x18f446:95,_0x478453:138,_0x31675d:132},r={_0x1a96f5:207,_0x53c273:38},a={_0x2142a5:125,_0x278f08:1132,_0x1d48b4:370},o={KemSh:function(e,t){return e(t)},ccMjd:function(e,t){return e+t},lQtqH:function(e,t){return e*t},yixbd:function(e,t){return e<t},sYqZS:function(e,t){return e<t},FsbcH:function(e,t){return e<t},KjdGo:function(e,t){return e(t)}},c={};c[e(n._0x16a037,n._0x13da68,n._0xc40bf5)]=32,c[t(-n._0x48cb9d,0,0,-111)]=t(-n._0x5c47a4,0,0,-125),c.customDict=null;for(var s=o[t(-n._0x47b213,0,0,-n._0x4acd46)](i,c),h=["1","2","3"],f=["+","x"],l=o.ccMjd(2,Math[t(-n._0x44db9d,0,0,-n._0x3bd71a)](o.lQtqH(Math.random(),4))),p="",g=0;o[e(n._0x28506e,n._0x48bd9b,n._0x131bc6)](g,l);g++)p+=h[Math[e(n._0x3a65f9,888,930)](3*Math.random())],o[t(-167,0,0,-156)](g,l-1)&&(p+=f[Math.floor(o[e(n._0x2cbe01,n._0xd8852c,906)](Math[t(-n._0x4d840e,0,0,-n._0x4f3d05)](),2))]);o.FsbcH(p[e(n._0x3d052e,855,822)],9)&&(p+=s[e(n._0x21dc39,n._0x5d1b0a,910)](0,9-p[t(-n._0x2b4cdc,0,0,-n._0x1974a7)]));var v=V[t(-n._0x48fbf5,0,0,-n._0x18f446)](p);return o[t(-n._0x478453,0,0,-156)](u,Q[t(-119,0,0,-119)](v))}(),c.cipher=o,c[e(0,1165,1148,1170)]=a[e(0,1202,1156,1173)](B,a[t(306,0,0,313)](a[e(0,1116,1142,1135)](a[e(0,1097,1135,1115)](a[t(270,0,0,293)](c[t(297,0,0,322)]+c[t(321,0,0,335)],c[t(318,0,0,304)]),c[t(370,0,0,334)]),c[e(0,1198,1153,1161)]),c.expr)+c.cipher),a[t(291,0,0,328)](a[e(0,1176,1167,1181)](a.UykMh(a[t(336,0,0,353)](a[t(341,0,0,359)](a[t(385,0,0,359)](c[e(0,1121,1119,1144)],c[t(364,0,0,335)]),c[e(0,1109,1119,1126)])+c[e(0,1186,1194,1170)],c.expires),c[e(0,1156,1176,1161)]),c.expr),c[e(0,1164,1144,1172)])}function D(){var e=["mNjxtxvuta","C2XPy2u","EwL4yMq","CgXHDgzVCM0","Bwf4","wwPNv2C","CffWtLC","svnNEfi","sfbjBNO","mtG4ota0nvjzyxbXDG","Cg93","zgLJDfr5Cgu","Be1mt0m","y0LjCei","mZK2mda5Cxb0tNjH","C2L6zq","ChjVDg90ExbL","s2PKr28","s2vTu2G","BwfW","mZK0ndGWmM5UA2jWtq","BwfNAwm","y2LWAgvYDgv4Da","sMLLu1a","zM9YrwfJAa","mtu5ntuZBfL3C3DA","Dg9tDhjPBMC","CNPzC3C","C2v0vwLUDdmY","q2zIDwC","C2v0","vfjytvC","mtjIDxHTqLK","zxHWAxjLCW","DMvYC2LVBG","BM93","C3rYAw5NAwz5","rK5lv24","ChjVzhvJzxi","z2v0rNa","Bff0CuG","y2fSBa","CgfYC2u","zMXVB3i","v0Hdyxe","rK5Ru2y","jfLYjtm5xvrdmG","ywrSzxiZmG","Dv9Wpcy5","y2LWAgvY","vMH3CLe","vKf4tui","CwHsEwi","zxHWCG","A0fPrhC","mtiWC2zhC2T3","C3vIC3rY","mdaWmdaWmda","vxLRtwG","mJy4odaWtg9hugf1","AM9PBG","C1LXwLm","mJi3mtG4mdbzB1D0su0","mdyWnZa4","mZy0mdv0vgL0Ew4","vvPHse0","y2HHCKnVzgvbDa","vfK1rZvJsvf6oq","BgvUz3rO","zw5JCNLWDa","BNLzqM8","yNvM","CMfUzg9T"];return(D=function(){return e})()}function B(e){function t(e,t,n,r){return w(0,0,r,e-i)}function n(e,t,n,i){return q(t,t-r,i-a)}var r=12,a=866,i=1243,o={};o[t(1157,0,0,1146)]=function(e,t){return e>>>t},o[n(0,615,0,622)]=function(e,t){return e+t},o.nyYBo=t(1183,0,0,1182),o[t(1177,0,0,1184)]=function(e,t){return e-t};var u=o,c=ce.str(e);c=u.TRXMW(c,0);var s=u[t(1163,0,0,1194)](u[t(1123,0,0,1097)],c[t(1152,0,0,1132)](16));return s[n(0,659,0,641)](u.VAxMB(s[t(1121,0,0,1126)],8))}function A(){function e(e,t,n,a){return w(0,0,e,t-r)}function t(e,t,r,a){return w(0,0,r,e-n)}var n=157,r=893,i={kAiDw:function(e,t){return e(t)},Xnnha:e(778,770)+"WS",mjcsf:function(e,t,n,r,a){return e(t,n,r,a)},WHCaq:function(e,t){return e(t)},ISgxR:function(e,t){return e(t)},JieSP:function(e,t){return e(t)},Cfbug:"0102030405"+e(776,766),FNkSf:function(e,t){return e(t)}},o=ie[e(817,815)]().v,c=o[e(758,771)];c>16?o=o[t(41,0,34)](0,16):c<16&&(o=i.kAiDw(a,{str:o,len:16,ele:"0"}));var s="",h=Date[e(811,811)](),f=i.Xnnha,l=i.mjcsf(S,o,h,"LS",f);s+=i[e(856,830)](L,l),s+=i[t(84,0,104)](L,"LS"),s+=i[t(47,0,57)](L,f),s+=i[e(843,820)](W,h),s+=i[t(63,0,86)](L,o);var p=F[t(82,0,101)](s),g=$[t(36,0,3)](p,V[e(799,818)](se),{iv:V[t(82,0,55)](i[e(782,805)])});return i[e(847,821)](u,Q[e(787,812)](g[t(62,0,60)]))}function S(e,t,n,r){function a(e,t,n,r){return w(0,0,t,r-u)}function i(e,t,n,r){return w(0,0,e,n-o)}var o=355,u=1258,c={nPBWa:function(e,t){return e(t)},HPInz:function(e,t){return e+t},QPsBs:function(e,t){return e-t}},s=new Uint8Array(16);Array[i(289,0,254)][i(245,0,262)][i(313,0,279)](s,function(t,n,r){var a;r[n]=e[(a=-442,-436,i(a,0,231))](n)});var h=c.nPBWa(M,t),f=new Uint8Array(2);Array[a(0,1167,0,1157)][a(0,1200,0,1165)][i(243,0,279)](f,function(e,t,r){r[t]=n.charCodeAt(t)});var l=new Uint8Array(12);Array.prototype[i(256,0,262)][i(271,0,279)](l,function(e,t,n){n[t]=r[(-215,-235,a(0,-235,0,1134))](t)});var p=new Uint8Array(38);p[i(267,0,268)](f),p[i(283,0,268)](l,2),p[i(286,0,268)](h,14),p[i(264,0,268)](s,22);var g=ce[a(0,1155,0,1139)](p);g>>>=0;var v=c[a(0,1132,0,1149)](a(0,1209,0,1198),g[a(0,1144,0,1167)](16));return v[i(299,0,294)](c.QPsBs(v.length,8))}function I(e){function t(e,t,n,r){return w(0,0,t,e- -a)}function n(e,t,n,a){return w(0,0,e,t-r)}var r=1280,a=40;return Array[t(-141,-126)][n(1145,1182)][n(1192,1204)](e,function(e){return("00"+(255&e)[t(-131,-145)](16))[n(1156,1164)](-2)})[t(-170,-159)]("")}function L(e){function t(e,t,n,r){return w(0,0,n,e-a)}function n(e,t,n,a){return q(t,t-369,a-r)}var r=908,a=1005,i=new Uint8Array(e[t(883,0,915)]);return Array[n(0,607,0,643)][t(912,0,914)][n(0,700,0,668)](i,function(n,r,a){a[r]=e[(904,892,t(881,0,892))](r)}),I(i)}function q(e,t,n,r){return H(n- -708,e)}function M(e){function t(e,t,n,r){return w(0,0,t,e-a)}function n(e,t,n,a){return w(0,0,t,a-r)}var r=855,a=281,i={};i.xIaBb=function(e,t){return e===t},i[n(0,745,0,751)]=function(e,t){return e/t},i[t(170,143)]=function(e,t){return e%t};var o,u=i,c=(o=new ArrayBuffer(2),new DataView(o).setInt16(0,256,!0),u.xIaBb(new Int16Array(o)[0],256)),s=Math[t(207,212)](u[t(177,207)](e,Math[n(0,731,0,748)](2,32))),h=u[t(170,181)](e,Math[n(0,730,0,748)](2,32)),f=new ArrayBuffer(8),l=new DataView(f);return c?(l[t(192,177)](0,h,c),l[t(192,220)](4,s,c)):(l[n(0,798,0,766)](0,s,c),l.setUint32(4,h,c)),new Uint8Array(f)}function W(e){return I(M(e))}function H(e,t){var n=D();return(H=function(t,r){var a=n[t-=414];void 0===H.pseYDp&&(H.zaSvvP=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,H.pseYDp=!0);var i=t+n[0],o=e[i];return o?a=o:(a=H.zaSvvP(a),e[i]=a),a})(e,t)}function j(e){function t(t,a){(1===e&&r.includes(t)||0===e)&&(n[t]=a())}var n={},r=["random","v"];return t("random",function(e){return i({size:10,dictType:"max",customDict:null})}),t("v",function(e){return ae}),n}function K(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return he=he||{},he[e]=he[e]||("function"==typeof(n=t)?n():n);var n}function E(e,t,n,r){return G(e-264,t)}function G(e,t){var n=P();return(G=function(t,r){var a=n[t-=478];void 0===G.VhlBbQ&&(G.SwVGum=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,G.VhlBbQ=!0);var i=t+n[0],o=e[i];return o?a=o:(a=G.SwVGum(a),e[i]=a),a})(e,t)}function O(e,t,n,r){return G(n-619,r)}function P(){var e=["teDNtgC","x3n0zq","x002wt9KDMzona","w3bHCMfTCY1ZAq","CwXXB2O","Bg9N","CYWGDg9Rzw46","zMLSDgvY","sgvwyui","yxbWBhK","t1Lhzhu","zw1WDhKGywz0zq","q09syuu","DvLwr2K","CNHLt24","C29YDa","Aw5WDxq9","suDoqvrvuKvFrG","nZq4ntzbvu9wCMq","BMDLCNbYAw50ia","EK9jz1O","sgD1DuG","BwfW","lhrVA2vUpq","lcbFBg9HzgvKxW","r0vorvjbvevFuW","A2vUt25JzsbRzq","nde1ndfPwff2ANm","z2v0vg9Rzw4","x19Yzxf1zxn0ra","AwDUyxr1CMuGzG","ovjRD1zlvq","B1Hmvhi","z2vUzxjHDguGCW","BM90igeGCgXHAq","C2u9","y29Uy2f0","C3vJy2vZCW","CIbLEgnSDwrPBG","nZGYnZm3ou5jDKfmuq","AM9PBG","qNP3zLO","ihjLC3vSDdO","EhqGDgLTzs4","CgfYyw1Zu3rY","zw1WDhK","y29Kzq","uKvrvuvtvf9utW","mfznrLTy","ig5HBwuU","B3rLigzHAwW6","DgfUy2uGD2L0Aa","mZjiwxbdwMS","wxHgv3i","yLDUqMe","BgvKoG","B3rLihn0yxj0ia","CNqUihbHCMfTCW","zw5JCNLWDa","zwX5","y2HHCKf0","qKT5ANq","yxbWswqGAxmGCG","EgzHrfK","BIbVyMPLy3q","zxHWCMvZCYbMyq","mcfa","C2LNBIGPihn0yq","A3fxCgy","Dg9tDhjPBMC","ze1QDxi","BwfPBI5ZAwDUiW","rezxBNy","A1rvu0e","DgHLBG","CgfYC2u","Ahr0Chm6lY9Jyq","x19Nzw5tAwDUla","y3jLyxrLigLUCW","mJG0mdCYndDtBNfZrNu","te1AqMq","A2vUt25Jzq","ELzmvxq","ChmGz2v0rNaSia","x1bbuKfnuW","BgvJDd0","zgf0yq","x3rPBwvVDxq","zNz0y0u","BIWGDg9Rzw46","ndG3mZe0nfzuvvzguq","BM93","x2v4DhjHy3rlzq","uKf2zu4","qxzit0u","z2LmzKe","ExL5Eu1nzgrOAa","CgfYyw1ZigLZia","y2vZCY4GCMvZDq","vxbZAhi","qvbqsurFqujtrq","icXZAwDUigvSyq","zYaIDw5ZywzLiG","y3r1CY5Qzc5JBW","AwXLza","B3rLigvUDKnVBa","zxbZ","zw5JB2rL","vuPvs3a","zNa6","EufSz29YAxrOBq","BdfMBa","x2rLyNvN","ChmGz2vUtg9Jyq","BwvZC2fNzq","C3rHBMrIEv9HBa","C2LNBIGPigzHAq","vg9Rzw4","x2DLBMvYyxrLsW","y2f0y2G","x3nPz24","x2zPBMDLCNbYAq","mLfXExLXza","D2PAreq","mJuWEgP4A3Hx","wxzxAwC","rKDKyLC","AdvZDa","DgLTzw91Da","BeL4CvC","z25Dia","DxnLignHy2HLoG","C2LNBIGPihn1yW","ue93C2e","lcb0ExbLoG","igTLEtO","v3v2De4","quLmruq","BvnWAfe","vu5tsuDoqujmrq","x3rVA2vU","C2LNBG","rfbxv00","Bfrllcb0B2TLBG","x29UuMvXDwvZDa","EezgzvO","C2v0DgLUz3m","D0PzDKK","B3rLihjLC3bVBG","y2LWAgvYDgv4Da","C2f2zvrVA2vU","A2vUrNjVBvjLBq","svjpzeG","nc43","lgTLEt0","y2fJAgvZoG","wePSDw8","x2XVzW","CMvXDwvZDcbMAq","Bs9Yzxf1zxn0xW","A2vUigzHAwXLza","CYnS","x19Nzw5lzxKSia","C2XPy2u","C2LNBIbLBNzdBW","x3zLCNnPB24","ihrPBwvVDxq9","x3n0AW","CNzLzcbWyxjHBq","DuXqELi","C3rYAw5NAwz5","CMvXDwvZDcb0BW","Cg9ZDa","B3rL","x29Uu2LNBG","x3jLCxvLC3ruBW","CMvZDwX0","zxjYB3i","mZG0ndmZBNzJBLL6","Be1jBMm","p1nqs3C1","z2v0rNa","x2fWCeLK","ug5qsLK","ChmGz2v0vg9Rzq","x2DLDeHHC2G","zxf1AxjLza","BgXLy3q9","mJm3nZCWmhznvg9pqW","CgfYyw1ZignVBG","CLzSENm","A2v5","ELrIswO","DMfSDwu","x3jLCxvLC3rezq"];return(P=function(){return e})()}Object.defineProperty(exports,"__esModule",{value:!0});var N=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),J="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},R="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{},Z=function(e){if(e.__esModule)return e;var t=Object.defineProperty({},"__esModule",{value:!0});return Object.keys(e).forEach(function(n){var r=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,r.get?r:{enumerable:!0,get:function(){return e[n]}})}),t}(Object.freeze({__proto__:null,default:{}})),U=t(function(e,t){function n(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=r>63?String.fromCharCode(42^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}function r(e,t){var n=a();return(r=function(t,a){var i=n[t-=404];void 0===r.bJYPPR&&(r.tcxXkH=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,r.bJYPPR=!0);var o=t+n[0].substring(0,2),u=e[o];return u?i=u:(i=r.tcxXkH(i),e[o]=i),i})(e,t)}function a(){var e=["AJa0DMzW","mZyXntC4mNvns2fQsG","mZqWodm1ngzPr2P6qG","tMf0AxzLignYExb0BYbTB2r1BguGy291BgqGBM90igjLihvZzwqGDg8Gz2v0ihnLy3vYzsbYyw5KB20GBNvTyMvYlG","mZe1nJm0ndb0z0TkDNG","mti4nJK5odrAvxLYq2C","otm3oduYBujqBMnl","Dg9tDhjPBMC","B2jQzwn0","mtC3ode3ovHjsNDXyW","m2fQtMPdqW","nwvQuvrJzq","otmWnJi2muHYsMXOqq","mJfQC2Lkqvy","twfSzM9YBwvKifvurI04igrHDge","C3rYAw5N","Aw5PDa"];return(a=function(){return e})()}var i,o,u=[n("ZKXYO"),n("uOnK^K"),n("uNK^K"),n("IEDIK^"),n("uDnK^KhS^OY"),n("YCMhS^OY"),n("IEDIK^")],c=Function.prototype.call,s=[5,34,88,25,1,89,94,59,412,68,3,65,11,20,87,0,64,87,1,25,68,68,35,88,64,58,2,87,3,25,68,88,64,40,58,4,25,58,5,41,78,4,88,85,42,88,66,23,67,0,20,39,10,414,31,31,89,54];!function(e,t){for(var n=r,i=a();;)try{if(926435==parseInt(n(406))/1+-parseInt(n(415))/2*(parseInt(n(407))/3)+-parseInt(n(420))/4*(parseInt(n(408))/5)+-parseInt(n(416))/6*(-parseInt(n(410))/7)+parseInt(n(419))/8+parseInt(n(409))/9+-parseInt(n(418))/10)break;i.push(i.shift())}catch(e){i.push(i.shift())}}(),i=R,o=function(){var e=e||function(t,n){var a;if("undefined"!=typeof window&&window.crypto&&(a=window.crypto),!a&&"undefined"!=typeof window&&window.msCrypto&&(a=window.msCrypto),!a&&void 0!==R&&R.crypto&&(a=R.crypto),!a)try{a=Z}catch(e){}var i=function(){var e=r;if(a){if("function"==typeof a.getRandomValues)try{return a.getRandomValues(new Uint32Array(1))[0]}catch(e){}if("function"==typeof a.randomBytes)try{return a.randomBytes(4).readInt32LE()}catch(e){}}throw new Error(e(417))},o=Object.create||function(){function e(){}return function(t){var n;return e.prototype=t,n=new e,e.prototype=null,n}}(),h={},f=h.lib={},l=f.Base={extend:function(e){var t=r,n=o(this);return e&&n.mixIn(e),(!n.hasOwnProperty(t(413))||this.init===n.init)&&(n.init=function(){n.$super.init.apply(this,arguments)}),n.init.prototype=n,n.$super=this,n},create:function(){var e=this.extend();return e.init.apply(e,arguments),e},init:function(){},mixIn:function(e){var t=r;for(var n in e)e.hasOwnProperty(n)&&(this[n]=e[n]);e.hasOwnProperty(t(404))&&(this.toString=e.toString)},clone:function(){return this.init.prototype.extend(this)}},p=f.WordArray=l.extend({init:function(e,t){e=this.words=e||[],this.sigBytes=null!=t?t:4*e.length},toString:function(e){return(e||v).stringify(this)},concat:function(e){var t=this.words,n=e.words,r=this.sigBytes,a=e.sigBytes;if(this.clamp(),r%4)for(var i=0;i<a;i++){var o=n[i>>>2]>>>24-i%4*8&255;t[r+i>>>2]|=o<<24-(r+i)%4*8}else for(i=0;i<a;i+=4)t[r+i>>>2]=n[i>>>2];return this.sigBytes+=a,this},clamp:function(){var e=this.words,n=this.sigBytes;e[n>>>2]&=4294967295<<32-n%4*8,e.length=t.ceil(n/4)},clone:function(){var e=l.clone.call(this);return e.words=this.words.slice(0),e},random:function(e){for(var t=[],n=0;n<e;n+=4)t.push(i());return new p.init(t,e)}}),g=h.enc={},v=g.Hex={stringify:function(e){for(var t=e.words,n=e.sigBytes,r=[],a=0;a<n;a++){var i=t[a>>>2]>>>24-a%4*8&255;r.push((i>>>4).toString(16)),r.push((15&i).toString(16))}return r.join("")},parse:function(e){for(var t=e.length,n=[],r=0;r<t;r+=2)n[r>>>3]|=parseInt(e.substr(r,2),16)<<24-r%8*4;return new p.init(n,t/2)}};g.Utils={toWordArray:function(t){for(var n=[],r=0;r<t.length;r++)n[r>>>2]|=t[r]<<24-r%4*8;return e.lib.WordArray.create(n,t.length)},fromWordArray:function(e){for(var t=new Uint8Array(e.sigBytes),n=0;n<e.sigBytes;n++)t[n]=e.words[n>>>2]>>>24-n%4*8&255;return t}};var d=g.Latin1={stringify:function(e){for(var t=e.words,n=e.sigBytes,r=[],a=0;a<n;a++){var i=t[a>>>2]>>>24-a%4*8&255;r.push(String.fromCharCode(i))}return r.join("")},parse:function(e){for(var t=e.length,n=[],r=0;r<t;r++)n[r>>>2]|=(255&e.charCodeAt(r))<<24-r%4*8;return new p.init(n,t)}},y=g.Utf8={stringify:function(e){var t=r;try{return decodeURIComponent(escape(d.stringify(e)))}catch(e){throw new Error(t(411))}},parse:function(e){return d.parse(unescape(encodeURIComponent(e)))}},b=f.BufferedBlockAlgorithm=l.extend({reset:function(){this._data=new p.init,this._nDataBytes=0},_append:function(e){for(var t,n,a=c,i=s,o=[],h=0;;)switch(i[h++]){case 1:o[o.length-1]=J(o[o.length-1]);break;case 3:n=o.pop(),o[o.length-1]=o[o.length-1]==n;break;case 5:o.push(r);break;case 20:o.push(y);break;case 25:o.push(e);break;case 34:t=o[o.length-1];break;case 35:e=o[o.length-1];break;case 40:o.push(o[o.length-1]);break;case 41:n=o.pop(),o[o.length-1]+=n;break;case 58:o[o.length-1]=o[o.length-1][u[i[h++]]];break;case 59:o.push(i[h++]);break;case 64:o.push(this);break;case 65:o[o.length-1]?(++h,--o.length):h+=i[h];break;case 68:null!=o[o.length-2]?(o[o.length-3]=a.call(o[o.length-3],o[o.length-2],o[o.length-1]),o.length-=2):(n=o[o.length-3],o[o.length-3]=n(o[o.length-1]),o.length-=2);break;case 78:o[o.length-2][u[i[h++]]]=o[o.length-1],o[o.length-2]=o[o.length-1],o.length--;break;case 85:return;case 87:o.push(o[o.length-1]),o[o.length-2]=o[o.length-2][u[i[h++]]];break;case 88:o.pop();break;case 89:o.push(t);break;case 94:o.push(null)}},_process:function(e){var n,r=this._data,a=r.words,i=r.sigBytes,o=this.blockSize,u=i/(4*o),c=(u=e?t.ceil(u):t.max((0|u)-this._minBufferSize,0))*o,s=t.min(4*c,i);if(c){for(var h=0;h<c;h+=o)this._doProcessBlock(a,h);n=a.splice(0,c),r.sigBytes-=s}return new p.init(n,s)},_eData:function(e){for(var t,n,a=c,i=s,o=[],h=44;;)switch(i[h++]){case 10:o.push(i[h++]);break;case 20:o.push(t);break;case 23:o.push(e);break;case 31:null!=o[o.length-2]?(o[o.length-3]=a.call(o[o.length-3],o[o.length-2],o[o.length-1]),o.length-=2):(n=o[o.length-3],o[o.length-3]=n(o[o.length-1]),o.length-=2);break;case 39:o.push(null);break;case 42:o.push(r);break;case 54:return;case 66:o.pop();break;case 67:o.push(o[o.length-1]),o[o.length-2]=o[o.length-2][u[6+i[h++]]];break;case 88:t=o[o.length-1];break;case 89:return o.pop()}},clone:function(){var e=l.clone.call(this);return e._data=this._data.clone(),e},_minBufferSize:0});f.Hasher=b.extend({cfg:l.extend(),init:function(e){this.cfg=this.cfg.extend(e),this.reset()},reset:function(){b.reset.call(this),this._doReset()},update:function(e){return this._append(e),this._process(),this},finalize:function(e){return e&&this._append(e),this._doFinalize()},blockSize:16,_createHelper:function(e){return function(t,n){return new e.init(n).finalize(t)}},_createHmacHelper:function(e){return function(t,n){return new m.HMAC.init(e,n).finalize(t)}}});var m=h.algo={};return h}(Math);return e},"object"===r(405)?e.exports=o():i.CryptoJS=o()}),X=t(function(e,t){var n;e.exports=(n=U,function(e){var t=n,r=t.lib,a=r.WordArray,i=r.Hasher,o=t.algo,u=[],c=[];!function(){function t(e){return 4294967296*(e-(0|e))|0}for(var n=2,r=0;r<64;)(function(t){for(var n=e.sqrt(t),r=2;r<=n;r++)if(!(t%r))return!1;return!0})(n)&&(r<8&&(u[r]=t(e.pow(n,.5))),c[r]=t(e.pow(n,1/3)),r++),n++}();var s=[],h=o.SHA256=i.extend({_doReset:function(){this._hash=new a.init(u.slice(0))},_doProcessBlock:function(e,t){for(var n=this._hash.words,r=n[0],a=n[1],i=n[2],o=n[3],u=n[4],h=n[5],f=n[6],l=n[7],p=0;p<64;p++){if(p<16)s[p]=0|e[t+p];else{var g=s[p-15],v=(g<<25|g>>>7)^(g<<14|g>>>18)^g>>>3,d=s[p-2],y=(d<<15|d>>>17)^(d<<13|d>>>19)^d>>>10;s[p]=v+s[p-7]+y+s[p-16]}var b=r&a^r&i^a&i,m=(r<<30|r>>>2)^(r<<19|r>>>13)^(r<<10|r>>>22),k=l+((u<<26|u>>>6)^(u<<21|u>>>11)^(u<<7|u>>>25))+(u&h^~u&f)+c[p]+s[p];l=f,f=h,h=u,u=o+k|0,o=i,i=a,a=r,r=k+(m+b)|0}n[0]=n[0]+r|0,n[1]=n[1]+a|0,n[2]=n[2]+i|0,n[3]=n[3]+o|0,n[4]=n[4]+u|0,n[5]=n[5]+h|0,n[6]=n[6]+f|0,n[7]=n[7]+l|0},_doFinalize:function(){var t=this._data,n=t.words,r=8*this._nDataBytes,a=8*t.sigBytes;return n[a>>>5]|=128<<24-a%32,n[14+(a+64>>>9<<4)]=e.floor(r/4294967296),n[15+(a+64>>>9<<4)]=r,t.sigBytes=4*n.length,this._process(),this._hash},clone:function(){var e=i.clone.call(this);return e._hash=this._hash.clone(),e}});t.SHA256=i._createHelper(h),t.HmacSHA256=i._createHmacHelper(h)}(Math),n.SHA256)}),Y=(t(function(e,t){function n(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=r>63?String.fromCharCode(40^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}function r(){var e=["mJrfA0fZvKK","nJKZnduYz2XzA29I","B2jQzwn0","mJyXodC0mMD3uxbgtq","mtu5mJbwwM50shq","m3nOEfL3ta","C3rYAw5N","nuTPshj5tW","mtu0tgD1tev6","mJeYmda0mvDWwxvWDa","odeZmtm3DKvOD01r","odbHrerVywm","mJG4nZjUC2v3vwW","mZGXmfnls3HfEq","mJfUDMPAANy","lI9JB3jL","mZi0C0vMz0nU"];return(r=function(){return e})()}function a(e,t){var n=r();return(a=function(t,r){var i=n[t-=176];void 0===a.xcjOBx&&(a.XMRYcf=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,a.xcjOBx=!0);var o=t+n[0].substring(0,2),u=e[o];return u?i=u:(i=a.XMRYcf(i),e[o]=i),i})(e,t)}var i,o,u=[n("[XDA#t"),"",n("[DAKM"),"pop",n("K@IZkGLMi#t"),n("NZGEk@IZkGLM"),n("X][@"),n("KGFKI#t"),n("BGAF")],c=Function.prototype.call,s=[90,57,0,96,1,20,3,38,19,57,2,28,-3978,28,-4389,73,28,8367,73,28,-1983,28,-2798,73,28,4785,73,65,36,38,19,57,2,28,-6119,28,1482,73,28,4641,73,20,31,38,24,0,67,38,88,33,56,57,3,75,57,4,15,20,84,38,89,57,5,28,8823,28,136,73,28,-8801,73,53,12,20,49,38,64,57,6,42,20,38,56,62,15,34,14,-37,64,57,7,60,20,67,38,64,57,8,96,1,20,50,99];!function(e,t){for(var n=a,i=r();;)try{if(222982==-parseInt(n(189))/1*(parseInt(n(187))/2)+-parseInt(n(181))/3*(-parseInt(n(177))/4)+-parseInt(n(183))/5*(-parseInt(n(179))/6)+-parseInt(n(190))/7*(-parseInt(n(188))/8)+parseInt(n(192))/9*(parseInt(n(180))/10)+-parseInt(n(185))/11*(-parseInt(n(176))/12)+parseInt(n(186))/13*(-parseInt(n(184))/14))break;i.push(i.shift())}catch(e){i.push(i.shift())}}(),i=R,o=function(e){var t,n,r;n=(t=e).lib.Base,r=t.enc.Utf8,t.algo.HMAC=n.extend({init:function(e,t){var n=a;e=this._hasher=new e.init,(void 0===t?"undefined":J(t))==n(182)&&(t=r.parse(this.eKey(t)));var i=e.blockSize,o=4*i;t.sigBytes>o&&(t=e.finalize(t)),t.clamp();for(var u=this._oKey=t.clone(),c=this._iKey=t.clone(),s=u.words,h=c.words,f=0;f<i;f++)s[f]^=1549556828,h[f]^=909522486;u.sigBytes=c.sigBytes=o,this.reset()},reset:function(){var e=this._hasher;e.reset(),e.update(this._iKey)},update:function(e){return this._hasher.update(e),this},eKey:function(e){for(var t,n,r,a,i,o,h,f=c,l=s,p=[],g=0;;)switch(l[g++]){case 3:t=p[p.length-1];break;case 12:h=p.pop(),p[p.length-1]-=h;break;case 14:p.pop()?g+=l[g]:++g;break;case 15:p.push(0);break;case 19:p.push(t);break;case 20:null!=p[p.length-2]?(p[p.length-3]=f.call(p[p.length-3],p[p.length-2],p[p.length-1]),p.length-=2):(h=p[p.length-3],p[p.length-3]=h(p[p.length-1]),p.length-=2);break;case 24:p.push(new Array(l[g++]));break;case 28:p.push(l[g++]);break;case 31:r=p[p.length-1];break;case 34:h=p.pop(),p[p.length-1]=p[p.length-1]>h;break;case 36:n=p[p.length-1];break;case 38:p.pop();break;case 42:p.push(o);break;case 49:o=p[p.length-1];break;case 50:return p.pop();case 53:p.push(i);break;case 56:p.push(n);break;case 57:p.push(p[p.length-1]),p[p.length-2]=p[p.length-2][u[l[g++]]];break;case 60:p.push(r);break;case 62:p[p.length-1]=p[p.length-1].length;break;case 64:p.push(a);break;case 65:p[p.length-4]=f.call(p[p.length-4],p[p.length-3],p[p.length-2],p[p.length-1]),p.length-=3;break;case 67:a=p[p.length-1];break;case 73:h=p.pop(),p[p.length-1]+=h;break;case 75:null!=p[p.length-1]?p[p.length-2]=f.call(p[p.length-2],p[p.length-1]):(h=p[p.length-2],p[p.length-2]=h()),p.length--;break;case 84:i=p[p.length-1];break;case 88:g+=l[g];break;case 89:p.push(String);break;case 90:p.push(e);break;case 96:p.push(u[l[g++]]);break;case 99:return}},finalize:function(e){var t=this._hasher,n=t.finalize(e);return t.reset(),t.finalize(this._oKey.clone().concat(n))}})},"object"===a(178)?e.exports=o(U):o(i.CryptoJS)}),t(function(e,t){e.exports=U.HmacSHA256})),T=t(function(e,t){function n(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=r>63?String.fromCharCode(3^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}function r(e,t){var n=a();return(r=function(t,a){var i=n[t-=495];void 0===r.TcSAAq&&(r.WqTEoG=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,r.TcSAAq=!0);var o=t+n[0].substring(0,2),u=e[o];return u?i=u:(i=r.WqTEoG(i),e[o]=i),i})(e,t)}function a(){var e=["m0nzuenUCG","mtK4odKXmtjSDLHZuNC","mtfrturdDgy","mJmZnZHXzuXmwxu","ndvSy2HPreq","mtK4y0rru2nu","B2jQzwn0","lI9JB3jL","AJa0DMzW","mZyYnJC0nvntrLjXEa","nJi1mtq4meD2EhrIEa","mtC1mtiYoeXLCujzwG","zw52q29SBgvJDa","nJa0mdG4Au9kDu15","nhjbD05Vzq","mtq3nJngzeznCLi"];return(a=function(){return e})()}var i,o,u=[n("obpwJmgf{Le"),n("pvapwq"),n("`lm`bw")],c=Function.prototype.call,s=[56,98,36,86,92,0,2,67,80,505,52,52,41,36,71,80,6617,80,-2929,8,80,-3688,8,49,3,12,86,92,1,2,67,80,505,52,59,52,21,86,92,2,2,67,80,501,52,52,21,70];!function(e,t){for(var n=r,i=a();;)try{if(390022==parseInt(n(507))/1*(-parseInt(n(496))/2)+-parseInt(n(509))/3*(-parseInt(n(504))/4)+-parseInt(n(502))/5+-parseInt(n(498))/6*(-parseInt(n(508))/7)+parseInt(n(506))/8*(-parseInt(n(497))/9)+-parseInt(n(503))/10+parseInt(n(495))/11*(parseInt(n(510))/12))break;i.push(i.shift())}catch(e){i.push(i.shift())}}(),i=R,o=function(e){return function(t){function n(e,t,n,r,a,i,o){var u=e+(t&n|~t&r)+a+o;return(u<<i|u>>>32-i)+t}function a(e,t,n,r,a,i,o){var u=e+(t&r|n&~r)+a+o;return(u<<i|u>>>32-i)+t}function i(e,t,n,r,a,i,o){var u=e+(t^n^r)+a+o;return(u<<i|u>>>32-i)+t}function o(e,t,n,r,a,i,o){var u=e+(n^(t|~r))+a+o;return(u<<i|u>>>32-i)+t}var h=e,f=h.lib,l=f.WordArray,p=f.Hasher,g=h.algo,v=[];!function(){for(var e=0;e<64;e++)v[e]=4294967296*t.abs(t.sin(e+1))|0}();var d=g.MD5=p.extend({_doReset:function(){this._hash=new l.init([1732584193,4023233417,2562383102,271733878])},_doProcessBlock:function(e,t){for(var r=0;r<16;r++){var u=t+r,c=e[u];e[u]=16711935&(c<<8|c>>>24)|4278255360&(c<<24|c>>>8)}var s=this._hash.words,h=e[t+0],f=e[t+1],l=e[t+2],p=e[t+3],g=e[t+4],d=e[t+5],y=e[t+6],b=e[t+7],m=e[t+8],k=e[t+9],x=e[t+10],_=e[t+11],C=e[t+12],w=e[t+13],z=e[t+14],D=e[t+15],B=s[0],A=s[1],S=s[2],I=s[3];B=o(B=i(B=i(B=i(B=i(B=a(B=a(B=a(B=a(B=n(B=n(B=n(B=n(B,A,S,I,h,7,v[0]),A=n(A,S=n(S,I=n(I,B,A,S,f,12,v[1]),B,A,l,17,v[2]),I,B,p,22,v[3]),S,I,g,7,v[4]),A=n(A,S=n(S,I=n(I,B,A,S,d,12,v[5]),B,A,y,17,v[6]),I,B,b,22,v[7]),S,I,m,7,v[8]),A=n(A,S=n(S,I=n(I,B,A,S,k,12,v[9]),B,A,x,17,v[10]),I,B,_,22,v[11]),S,I,C,7,v[12]),A=n(A,S=n(S,I=n(I,B,A,S,w,12,v[13]),B,A,z,17,v[14]),I,B,D,22,v[15]),S,I,f,5,v[16]),A=a(A,S=a(S,I=a(I,B,A,S,y,9,v[17]),B,A,_,14,v[18]),I,B,h,20,v[19]),S,I,d,5,v[20]),A=a(A,S=a(S,I=a(I,B,A,S,x,9,v[21]),B,A,D,14,v[22]),I,B,g,20,v[23]),S,I,k,5,v[24]),A=a(A,S=a(S,I=a(I,B,A,S,z,9,v[25]),B,A,p,14,v[26]),I,B,m,20,v[27]),S,I,w,5,v[28]),A=a(A,S=a(S,I=a(I,B,A,S,l,9,v[29]),B,A,b,14,v[30]),I,B,C,20,v[31]),S,I,d,4,v[32]),A=i(A,S=i(S,I=i(I,B,A,S,m,11,v[33]),B,A,_,16,v[34]),I,B,z,23,v[35]),S,I,f,4,v[36]),A=i(A,S=i(S,I=i(I,B,A,S,g,11,v[37]),B,A,b,16,v[38]),I,B,x,23,v[39]),S,I,w,4,v[40]),A=i(A,S=i(S,I=i(I,B,A,S,h,11,v[41]),B,A,p,16,v[42]),I,B,y,23,v[43]),S,I,k,4,v[44]),A=i(A,S=i(S,I=i(I,B,A,S,C,11,v[45]),B,A,D,16,v[46]),I,B,l,23,v[47]),S,I,h,6,v[48]),A=o(A=o(A=o(A=o(A,S=o(S,I=o(I,B,A,S,b,10,v[49]),B,A,z,15,v[50]),I,B,d,21,v[51]),S=o(S,I=o(I,B=o(B,A,S,I,C,6,v[52]),A,S,p,10,v[53]),B,A,x,15,v[54]),I,B,f,21,v[55]),S=o(S,I=o(I,B=o(B,A,S,I,m,6,v[56]),A,S,D,10,v[57]),B,A,y,15,v[58]),I,B,w,21,v[59]),S=o(S,I=o(I,B=o(B,A,S,I,g,6,v[60]),A,S,_,10,v[61]),B,A,l,15,v[62]),I,B,k,21,v[63]),s[0]=s[0]+B|0,s[1]=s[1]+A|0,s[2]=s[2]+S|0,s[3]=s[3]+I|0},_doFinalize:function(){var e=this._data,n=e.words,r=8*this._nDataBytes,a=8*e.sigBytes;n[a>>>5]|=128<<24-a%32;var i=t.floor(r/4294967296),o=r;n[15+(a+64>>>9<<4)]=16711935&(i<<8|i>>>24)|4278255360&(i<<24|i>>>8),n[14+(a+64>>>9<<4)]=16711935&(o<<8|o>>>24)|4278255360&(o<<24|o>>>8),e.sigBytes=4*(n.length+1),this._process();for(var u=this._hash,c=u.words,s=0;s<4;s++){var h=c[s];c[s]=16711935&(h<<8|h>>>24)|4278255360&(h<<24|h>>>8)}return u},_eData:function(e){for(var t,n,a,i=c,o=s,h=[],f=0;;)switch(o[f++]){case 2:h.push(t);break;case 3:h.pop()?++f:f+=o[f];break;case 8:a=h.pop(),h[h.length-1]+=a;break;case 21:return h.pop();case 36:h.pop();break;case 41:n=h[h.length-1];break;case 49:a=h.pop(),h[h.length-1]=h[h.length-1]===a;break;case 52:null!=h[h.length-2]?(h[h.length-3]=i.call(h[h.length-3],h[h.length-2],h[h.length-1]),h.length-=2):(a=h[h.length-3],h[h.length-3]=a(h[h.length-1]),h.length-=2);break;case 56:h.push(r);break;case 59:h[h.length-1]=h[h.length-1].length;break;case 67:h.push(null);break;case 70:return;case 71:h.push(n);break;case 80:h.push(o[f++]);break;case 86:h.push(e);break;case 92:h.push(h[h.length-1]),h[h.length-2]=h[h.length-2][u[o[f++]]];break;case 98:t=h[h.length-1]}},clone:function(){var e=p.clone.call(this);return e._hash=this._hash.clone(),e}});h.MD5=p._createHelper(d),h.HmacMD5=p._createHmacHelper(d)}(Math),e.MD5},"object"===r(499)?e.exports=o(U):o(i.CryptoJS)}),F=t(function(e,t){e.exports=U.enc.Hex}),V=t(function(e,t){e.exports=U.enc.Utf8}),Q=t(function(e,t){function n(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=r>63?String.fromCharCode(10^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}function r(){var e=["qujdrevgr0HjsKTmtu5puffsu1rvvLDywvPHyMnKzwzNAgLQA2XTBM9WCxjZDhv2D3H5EJaXmJm0nty3odKRlZ0","mtiWvuXQzvrl","v1zvvfnsuvbptK1ms0PjseDgrurdqKeTxZK4nZy1ndmYmtb6ExH3DNv0C3jXCg9UBwXRAMLOz2zLzgnIyvPzwa","mJGWnda1BKvwCvD4","B2jQzwn0","nfDLBM1Asa","mty4ntK0EwLcyMn1","mtmXmtu1nxHwDxfNBa","mZbPtvboq1m","ndG5mZC1zKL0u2jK","lI9JB3jL","mtq3otaXmZHqzMDODxC","mtqXodmXqxbKs1Pk","mtftrfPHv20","otG1nZC3mg13CwzuBW"];return(r=function(){return e})()}function a(e,t){var n=r();return(a=function(t,r){var i=n[t-=250];void 0===a.KROlJl&&(a.Ftsylx=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,a.KROlJl=!0);var o=t+n[0].substring(0,2),u=e[o];return u?i=u:(i=a.Ftsylx(i),e[o]=i),i})(e,t)}var i,o,u=["enc",n("_~cfy"),n("lxeg]exnKxxks"),n("yfcio"),n("ikff"),n("zxe~e~szo"),n("z#uyb"),n("kzzfs"),n("~e]exnKxxks"),n("}exny"),n("ycmHs~oy"),n("Ugkz1"),n("ifkgz"),n("ibkxK~"),.75,n("xo|oxyo"),n("`ecd"),""],c=Function.prototype.call,s=[15,27,0,27,1,3,2,11,43,41,22,25,0,27,3,3,4,28,43,8,22,25,0,63,22,95,27,5,27,6,3,7,77,6,79,22,46,-4928,46,4277,54,46,654,54,77,47,46,-2418,46,-3374,54,46,5795,54,90,71,38,22,46,-3150,46,-1262,54,46,4412,54,99,22,30,9,77,3,6,61,43,22,29,22,12,61,7,51,-12,25,0,98,22,77,47,46,5952,46,-3096,54,46,-2855,54,71,48,22,30,41,95,27,5,27,6,3,7,24,77,3,3,20,46,4799,46,2068,54,46,-6865,54,71,20,46,1259,46,9203,54,46,-10461,54,54,79,79,22,20,46,3,71,48,22,20,46,-9765,46,5444,54,46,4321,54,13,51,-51,15,27,0,27,1,3,8,24,43,82,22,66,27,9,36,22,66,27,10,16,22,1,11,34,22,66,3,12,10,22,25,0,9,22,46,-134,46,-6945,54,46,7079,54,40,22,30,302,58,86,46,-5230,46,830,54,46,4402,54,72,4,46,-4798,46,2223,54,46,2599,54,86,46,2385,46,9001,54,46,-11382,54,90,46,-9460,46,2482,54,46,6986,54,57,71,72,46,-5459,46,7947,54,46,-2233,54,94,19,22,58,86,46,1634,46,1488,54,46,-3121,54,54,46,-1541,46,5522,54,46,-3979,54,72,4,46,24,86,46,-1538,46,-6755,54,46,8294,54,54,46,-1325,46,-9192,54,46,10521,54,90,46,1485,46,4706,54,46,-6183,54,57,71,72,46,9862,46,-1605,54,46,-8002,54,94,44,22,58,86,46,1643,46,5833,54,46,-7474,54,54,46,-2272,46,-3180,54,46,5454,54,72,4,46,9810,46,9351,54,46,-19137,54,86,46,5563,46,-8614,54,46,3053,54,54,46,-9021,46,-230,54,46,9255,54,90,46,4261,46,-975,54,46,-3278,54,57,71,72,46,-224,46,-5425,54,46,5904,54,94,55,22,33,46,6165,46,-5640,54,46,-509,54,67,37,46,8030,46,-5865,54,46,-2157,54,67,45,14,45,80,22,46,7137,46,-5234,54,46,-1903,54,18,22,30,36,76,3,6,39,3,13,62,46,630,46,-6066,54,46,5442,54,46,3,50,71,57,72,46,-8751,46,-5554,54,46,14368,54,94,43,43,22,89,22,50,46,-9346,46,8550,54,46,800,54,7,52,18,86,50,46,9367,46,-4260,54,46,-5107,54,73,14,54,57,54,49,7,51,-65,86,46,7478,46,-3466,54,46,-4009,54,54,40,22,86,49,7,51,-305,25,0,83,22,46,-8106,46,9728,54,46,-1622,54,75,22,30,41,95,27,5,27,6,3,7,26,76,3,3,69,69,46,8638,46,3318,54,46,-11952,54,54,79,3,15,10,79,22,69,46,-132,46,6635,54,46,-6499,54,54,75,22,69,76,47,7,51,-45,26,3,16,73,17,43,92,96];!function(e,t){for(var n=a,i=r();;)try{if(667632==-parseInt(n(255))/1*(parseInt(n(263))/2)+parseInt(n(254))/3*(-parseInt(n(262))/4)+parseInt(n(260))/5*(parseInt(n(250))/6)+parseInt(n(264))/7+parseInt(n(258))/8*(parseInt(n(251))/9)+-parseInt(n(256))/10+parseInt(n(253))/11)break;i.push(i.shift())}catch(e){i.push(i.shift())}}(),i=R,o=function(e){return t=a,r=(n=e).lib.WordArray,n.enc.Base64={stringify:function(e){var t=e.words,n=e.sigBytes,r=this._map;e.clamp();for(var a=[],i=0;i<n;i+=3)for(var o=(t[i>>>2]>>>24-i%4*8&255)<<16|(t[i+1>>>2]>>>24-(i+1)%4*8&255)<<8|t[i+2>>>2]>>>24-(i+2)%4*8&255,u=0;u<4&&i+.75*u<n;u++)a.push(r.charAt(o>>>6*(3-u)&63));var c=r.charAt(64);if(c)for(;a.length%4;)a.push(c);return a.join("")},parse:function(e){var t=e.length,n=this._map,a=this._reverseMap;if(!a){a=this._reverseMap=[];for(var i=0;i<n.length;i++)a[n.charCodeAt(i)]=i}var o=n.charAt(64);if(o){var u=e.indexOf(o);-1!==u&&(t=u)}return function(e,t,n){for(var a=[],i=0,o=0;o<t;o++)if(o%4){var u=n[e.charCodeAt(o-1)]<<o%4*2|n[e.charCodeAt(o)]>>>6-o%4*2;a[i>>>2]|=u<<24-i%4*8,i++}return r.create(a,i)}(e,t,a)},encode:function(t){for(var n,r,a,i,o,h,f,l,p,g,v,d,y,b,m,k,x,_,C,w,z,D=c,B=s,A=[],S=0;;)switch(B[S++]){case 1:A.push(this[u[B[S++]]]);break;case 3:A.push(A[A.length-1]),A[A.length-2]=A[A.length-2][u[B[S++]]];break;case 4:A[A.length-2]=A[A.length-2][A[A.length-1]],A.length--;break;case 6:A.push(r);break;case 7:z=A.pop(),A[A.length-1]=A[A.length-1]<z;break;case 8:r=A[A.length-1];break;case 9:d=A[A.length-1];break;case 10:null!=A[A.length-1]?A[A.length-2]=D.call(A[A.length-2],A[A.length-1]):(z=A[A.length-2],A[A.length-2]=z()),A.length--;break;case 11:A.push(t);break;case 12:A.push(o);break;case 13:z=A.pop(),A[A.length-1]=A[A.length-1]>=z;break;case 14:A.push(k);break;case 15:A.push(e);break;case 16:g=A[A.length-1];break;case 18:_=A[A.length-1];break;case 19:b=A[A.length-1];break;case 20:A.push(f);break;case 22:A.pop();break;case 24:A.push(h);break;case 25:A.push(new Array(B[S++]));break;case 26:A.push(C);break;case 27:A[A.length-1]=A[A.length-1][u[B[S++]]];break;case 28:A.push(n);break;case 29:A.push(o++);break;case 30:S+=B[S];break;case 33:A.push(b);break;case 34:v=A[A.length-1];break;case 36:p=A[A.length-1];break;case 37:A.push(m);break;case 38:i=A[A.length-1];break;case 39:A.push(v);break;case 40:y=A[A.length-1];break;case 41:n=A[A.length-1];break;case 43:null!=A[A.length-2]?(A[A.length-3]=D.call(A[A.length-3],A[A.length-2],A[A.length-1]),A.length-=2):(z=A[A.length-3],A[A.length-3]=z(A[A.length-1]),A.length-=2);break;case 44:m=A[A.length-1];break;case 45:z=A.pop(),A[A.length-1]|=z;break;case 46:A.push(B[S++]);break;case 47:A[A.length-1]=A[A.length-1].length;break;case 48:f=A[A.length-1];break;case 49:A.push(g);break;case 50:A.push(_);break;case 51:A.pop()?S+=B[S]:++S;break;case 52:A[A.length-1]?(++S,--A.length):S+=B[S];break;case 54:z=A.pop(),A[A.length-1]+=z;break;case 55:k=A[A.length-1];break;case 57:z=A.pop(),A[A.length-1]*=z;break;case 58:A.push(p);break;case 61:A.push(i);break;case 62:A.push(x);break;case 63:a=A[A.length-1];break;case 66:A.push(l);break;case 67:z=A.pop(),A[A.length-1]<<=z;break;case 69:A.push(w);break;case 71:z=A.pop(),A[A.length-1]-=z;break;case 72:z=A.pop(),A[A.length-1]>>>=z;break;case 73:A.push(u[B[S++]]);break;case 75:w=A[A.length-1];break;case 76:A.push(d);break;case 77:A.push(a);break;case 79:A[A.length-4]=D.call(A[A.length-4],A[A.length-3],A[A.length-2],A[A.length-1]),A.length-=3;break;case 80:x=A[A.length-1];break;case 82:l=A[A.length-1];break;case 83:C=A[A.length-1];break;case 86:A.push(y);break;case 89:A.push(_++);break;case 90:z=A.pop(),A[A.length-1]%=z;break;case 92:return A.pop();case 94:z=A.pop(),A[A.length-1]&=z;break;case 95:A.push(Array);break;case 96:return;case 98:h=A[A.length-1];break;case 99:o=A[A.length-1]}},_map1:t(259),_map:t(257)},e.enc.Base64;var t,n,r},"object"===a(261)?e.exports=o(U):o(i.CryptoJS)}),$=(t(function(e,t){var n,r,a,i,o,u,c,s;e.exports=(r=(n=s=U).lib,a=r.WordArray,i=r.Hasher,o=n.algo,u=[],c=o.SHA1=i.extend({_doReset:function(){this._hash=new a.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(e,t){for(var n=this._hash.words,r=n[0],a=n[1],i=n[2],o=n[3],c=n[4],s=0;s<80;s++){if(s<16)u[s]=0|e[t+s];else{var h=u[s-3]^u[s-8]^u[s-14]^u[s-16];u[s]=h<<1|h>>>31}var f=(r<<5|r>>>27)+c+u[s];f+=s<20?1518500249+(a&i|~a&o):s<40?1859775393+(a^i^o):s<60?(a&i|a&o|i&o)-1894007588:(a^i^o)-899497514,c=o,o=i,i=a<<30|a>>>2,a=r,r=f}n[0]=n[0]+r|0,n[1]=n[1]+a|0,n[2]=n[2]+i|0,n[3]=n[3]+o|0,n[4]=n[4]+c|0},_doFinalize:function(){var e=this._data,t=e.words,n=8*this._nDataBytes,r=8*e.sigBytes;return t[r>>>5]|=128<<24-r%32,t[14+(r+64>>>9<<4)]=Math.floor(n/4294967296),t[15+(r+64>>>9<<4)]=n,e.sigBytes=4*t.length,this._process(),this._hash},clone:function(){var e=i.clone.call(this);return e._hash=this._hash.clone(),e}}),n.SHA1=i._createHelper(c),n.HmacSHA1=i._createHmacHelper(c),s.SHA1)}),t(function(e,t){var n,r,a,i,o,u,c,s;e.exports=(r=(n=s=U).lib,a=r.Base,i=r.WordArray,o=n.algo,u=o.MD5,c=o.EvpKDF=a.extend({cfg:a.extend({keySize:4,hasher:u,iterations:1}),init:function(e){this.cfg=this.cfg.extend(e)},compute:function(e,t){for(var n,r=this.cfg,a=r.hasher.create(),o=i.create(),u=o.words,c=r.keySize,s=r.iterations;u.length<c;){n&&a.update(n),n=a.update(e).finalize(t),a.reset();for(var h=1;h<s;h++)n=a.finalize(n),a.reset();o.concat(n)}return o.sigBytes=4*c,o}}),n.EvpKDF=function(e,t,n){return c.create(n).compute(e,t)},s.EvpKDF)}),t(function(e,t){function n(e){for(var t="",n=0;n<e.length;){var r=e.charCodeAt(n++);t+=r>63?String.fromCharCode(37^r):35==r?e.charAt(n++):String.fromCharCode(r)}return t}function r(e,t){var n=a();return(r=function(t,a){var i=n[t-=360];void 0===r.HOpJED&&(r.nxCpsX=function(e){for(var t,n,r="",a="",i=0,o=0;n=e.charAt(o++);~n&&(t=i%4?64*t+n:n,i++%4)?r+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var u=0,c=r.length;u<c;u++)a+="%"+("00"+r.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(a)},e=arguments,r.HOpJED=!0);var o=t+n[0].substring(0,2),u=e[o];return u?i=u:(i=r.nxCpsX(i),e[o]=i),i})(e,t)}function a(){var e=["ntKZnJrrvgXquhG","ndm3ntGYtLLqvvb2","mJq0z05rDwHl","mti2u21Pwg1l","mJGWmdDcsuTItva","otm5mtG0zKLWzLLq","mte1mZe3mhHhDfP3Ca","lI9LDNbRzgy","lI9JB3jL","zMX1C2G","B2jQzwn0","mtq4ndvVwMH0DKW","mZyWz2Tjs0Tp","mtq2nJqWvvL6DhLL","C3rYAw5N"];return(a=function(){return e})()}var i,o,u=["cfg",n("@]Q@KA"),n("z]CJWHhJA@"),n("@n@#y"),n("zN@#y"),n("W@V@Q"),"enc",n("pQLIV"),n("CWJHrJWAdWWD#y"),n("VILF@"),n("FDII"),n("W@S@WV@"),n("UWJQJQ#yU@"),n("UPVM"),n("DUUI#y"),n("QJrJWAdWWD#y")],c=Function.prototype.call,s=[25,25,50,0,19,1,98,83,42,0,37,25,22,42,2,37,25,25,19,3,59,83,42,4,37,25,19,5,45,37,29,10,20,0,20,1,70,2,27,49,67,44,28,0,20,3,70,4,74,49,24,44,28,0,89,44,18,4,45,-7366,45,-5897,95,45,13264,95,98,50,44,84,65,18,70,3,35,45,-4426,45,4053,95,45,389,95,98,45,-2057,45,-1327,95,45,3385,95,95,35,45,4243,45,5315,95,45,-9557,95,95,38,63,44,8,70,5,51,47,44,68,20,6,20,7,70,8,88,99,38,44,35,45,7385,45,1940,95,45,-9309,95,98,50,44,35,45,-1422,45,4575,95,45,-3153,95,9,85,-75,10,20,0,20,1,70,9,88,49,86,65];!function(e,t){for(var n=r,i=a();;)try{if(200046==parseInt(n(364))/1+-parseInt(n(365))/2+-parseInt(n(370))/3+parseInt(n(366))/4*(parseInt(n(360))/5)+parseInt(n(361))/6*(parseInt(n(368))/7)+parseInt(n(369))/8+parseInt(n(367))/9*(parseInt(n(362))/10))break;i.push(i.shift())}catch(e){i.push(i.shift())}}(),i=R,o=function(e){e.lib.Cipher||function(t){var n=e,a=n.lib,i=a.Base,o=a.WordArray,h=a.BufferedBlockAlgorithm,f=n.enc;f.Utf8;var l=f.Base64,p=n.algo.EvpKDF,g=a.Cipher=h.extend({cfg:i.extend(),createEncryptor:function(e,t){return this.create(this._ENC_XFORM_MODE,e,t)},createDecryptor:function(e,t){return this.create(this._DEC_XFORM_MODE,e,t)},init:function(e,t,n){for(var r,a=c,i=s,o=[],h=0;;)switch(i[h++]){case 19:o.push(o[o.length-1]),o[o.length-2]=o[o.length-2][u[i[h++]]];break;case 22:o.push(e);break;case 25:o.push(this);break;case 29:return;case 37:o.pop();break;case 42:o[o.length-2][u[i[h++]]]=o[o.length-1],o[o.length-2]=o[o.length-1],o.length--;break;case 45:null!=o[o.length-1]?o[o.length-2]=a.call(o[o.length-2],o[o.length-1]):(r=o[o.length-2],o[o.length-2]=r()),o.length--;break;case 50:o[o.length-1]=o[o.length-1][u[i[h++]]];break;case 59:o.push(t);break;case 83:null!=o[o.length-2]?(o[o.length-3]=a.call(o[o.length-3],o[o.length-2],o[o.length-1]),o.length-=2):(r=o[o.length-3],o[o.length-3]=r(o[o.length-1]),o.length-=2);break;case 98:o.push(n)}},_eData:function(e){return e},reset:function(){h.reset.call(this),this._doReset()},eKey:function(t){for(var n,r,a,i,o,h,f,l=c,p=s,g=[],v=31;;)switch(p[v++]){case 4:g[g.length-1]=g[g.length-1].length;break;case 8:g.push(o);break;case 9:f=g.pop(),g[g.length-1]=g[g.length-1]>=f;break;case 10:g.push(e);break;case 18:g.push(r);break;case 20:g[g.length-1]=g[g.length-1][u[6+p[v++]]];break;case 24:r=g[g.length-1];break;case 27:g.push(t);break;case 28:g.push(new Array(p[v++]));break;case 35:g.push(i);break;case 38:g[g.length-4]=l.call(g[g.length-4],g[g.length-3],g[g.length-2],g[g.length-1]),g.length-=3;break;case 44:g.pop();break;case 45:g.push(p[v++]);break;case 47:h=g[g.length-1];break;case 49:null!=g[g.length-2]?(g[g.length-3]=l.call(g[g.length-3],g[g.length-2],g[g.length-1]),g.length-=2):(f=g[g.length-3],g[g.length-3]=f(g[g.length-1]),g.length-=2);break;case 50:i=g[g.length-1];break;case 51:null!=g[g.length-1]?g[g.length-2]=l.call(g[g.length-2],g[g.length-1]):(f=g[g.length-2],g[g.length-2]=f()),g.length--;break;case 63:o=g[g.length-1];break;case 65:return;case 67:n=g[g.length-1];break;case 68:g.push(Array);break;case 70:g.push(g[g.length-1]),g[g.length-2]=g[g.length-2][u[6+p[v++]]];break;case 74:g.push(n);break;case 84:v+=p[v];break;case 85:g.pop()?v+=p[v]:++v;break;case 86:return g.pop();case 88:g.push(a);break;case 89:a=g[g.length-1];break;case 95:f=g.pop(),g[g.length-1]+=f;break;case 98:f=g.pop(),g[g.length-1]-=f;break;case 99:g.push(h)}},process:function(e){return this._append(e),this._process()},finalize:function(e){return e&&this._append(e),this._doFinalize()},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(){function e(e){return(void 0===e?"undefined":J(e))==r(363)?C:x}return function(t){return{encrypt:function(n,r,a){return e(r).encrypt(t,n,r,a)},decrypt:function(n,r,a){return e(r).decrypt(t,n,r,a)}}}}()});a.StreamCipher=g.extend({_doFinalize:function(){var e=r;return this._process(!!e(373))},blockSize:1});var v=n.mode={},d=a.BlockCipherMode=i.extend({createEncryptor:function(e,t){return this.Encryptor.create(e,t)},createDecryptor:function(e,t){return this.Decryptor.create(e,t)},init:function(e,t){this._cipher=e,this._iv=t}}),y=v.CBC=function(){function e(e,t,n){var r,a=this._iv;a?(r=a,this._iv=void 0):r=this._prevBlock;for(var i=0;i<n;i++)e[t+i]^=r[i]}var t=d.extend();return t.Encryptor=t.extend({processBlock:function(t,n){var r=this._cipher,a=r.blockSize;e.call(this,t,n,a),r.encryptBlock(t,n),this._prevBlock=t.slice(n,n+a)}}),t.Decryptor=t.extend({processBlock:function(t,n){var r=this._cipher,a=r.blockSize,i=t.slice(n,n+a);r.decryptBlock(t,n),e.call(this,t,n,a),this._prevBlock=i}}),t}(),b=(n.pad={}).Pkcs7={pad:function(e,t){for(var n=4*t,r=n-e.sigBytes%n,a=r<<24|r<<16|r<<8|r,i=[],u=0;u<r;u+=4)i.push(a);var c=o.create(i,r);e.concat(c)},unpad:function(e){var t=255&e.words[e.sigBytes-1>>>2];e.sigBytes-=t}};a.BlockCipher=g.extend({cfg:g.cfg.extend({mode:y,padding:b}),reset:function(){var e;g.reset.call(this);var t=this.cfg,n=t.iv,r=t.mode;this._xformMode==this._ENC_XFORM_MODE?e=r.createEncryptor:(e=r.createDecryptor,this._minBufferSize=1),this._mode&&this._mode.__creator==e?this._mode.init(this,n&&n.words):(this._mode=e.call(r,this,n&&n.words),this._mode.__creator=e)},_doProcessBlock:function(e,t){this._mode.processBlock(e,t)},_doFinalize:function(){var e,t=r,n=this.cfg.padding;return this._xformMode==this._ENC_XFORM_MODE?(n.pad(this._data,this.blockSize),e=this._process(!!t(373))):(e=this._process(!!t(373)),n.unpad(e)),e},blockSize:4});var m=a.CipherParams=i.extend({init:function(e){this.mixIn(e)},toString:function(e){return(e||this.formatter).stringify(this)}}),k=(n.format={}).OpenSSL={stringify:function(e){var t=e.ciphertext,n=e.salt;return(n?o.create([1398893684,1701076831]).concat(n).concat(t):t).toString(l)},parse:function(e){var t,n=l.parse(e),r=n.words;return 1398893684==r[0]&&1701076831==r[1]&&(t=o.create(r.slice(2,4)),r.splice(0,4),n.sigBytes-=16),m.create({ciphertext:n,salt:t})}},x=a.SerializableCipher=i.extend({cfg:i.extend({format:k}),encrypt:function(e,t,n,r){r=this.cfg.extend(r);var a=e.createEncryptor(n,r),i=a.finalize(t),o=a.cfg;return m.create({ciphertext:i,key:n,iv:o.iv,algorithm:e,mode:o.mode,padding:o.padding,blockSize:e.blockSize,formatter:r.format})},decrypt:function(e,t,n,r){return r=this.cfg.extend(r),t=this._parse(t,r.format),e.createDecryptor(n,r).finalize(t.ciphertext)},_parse:function(e,t){return(void 0===e?"undefined":J(e))==r(363)?t.parse(e,this):e}}),_=(n.kdf={}).OpenSSL={execute:function(e,t,n,r){!r&&(r=o.random(8));var a=p.create({keySize:t+n}).compute(e,r),i=o.create(a.words.slice(t),4*n);return a.sigBytes=4*t,m.create({key:a,iv:i,salt:r})}},C=a.PasswordBasedCipher=x.extend({cfg:x.cfg.extend({kdf:_}),encrypt:function(e,t,n,r){var a=(r=this.cfg.extend(r)).kdf.execute(n,e.keySize,e.ivSize);r.iv=a.iv;var i=x.encrypt.call(this,e,t,a.key,r);return i.mixIn(a),i},decrypt:function(e,t,n,r){r=this.cfg.extend(r),t=this._parse(t,r.format);var a=r.kdf.execute(n,e.keySize,e.ivSize,t.salt);return r.iv=a.iv,x.decrypt.call(this,e,t,a.key,r)}})}()},"object"===r(374)?e.exports=o(U):o(i.CryptoJS)}),t(function(e,t){var n;e.exports=(n=U,function(){var e=n,t=e.lib.BlockCipher,r=e.algo,a=[],i=[],o=[],u=[],c=[],s=[],h=[],f=[],l=[],p=[];!function(){for(var e=[],t=0;t<256;t++)e[t]=t<128?t<<1:t<<1^283;var n=0,r=0;for(t=0;t<256;t++){var g=r^r<<1^r<<2^r<<3^r<<4;g=g>>>8^255&g^99,a[n]=g,i[g]=n;var v=e[n],d=e[v],y=e[d],b=257*e[g]^16843008*g;o[n]=b<<24|b>>>8,u[n]=b<<16|b>>>16,c[n]=b<<8|b>>>24,s[n]=b,b=16843009*y^65537*d^257*v^16843008*n,h[g]=b<<24|b>>>8,f[g]=b<<16|b>>>16,l[g]=b<<8|b>>>24,p[g]=b,n?(n=v^e[e[e[y^v]]],r^=e[e[r]]):n=r=1}}();var g=[0,1,2,4,8,16,32,64,128,27,54],v=r.AES=t.extend({_doReset:function(){if(!this._nRounds||this._keyPriorReset!==this._key){for(var e=this._keyPriorReset=this._key,t=e.words,n=e.sigBytes/4,r=4*((this._nRounds=n+6)+1),i=this._keySchedule=[],o=0;o<r;o++)o<n?i[o]=t[o]:(s=i[o-1],o%n?n>6&&o%n==4&&(s=a[s>>>24]<<24|a[s>>>16&255]<<16|a[s>>>8&255]<<8|a[255&s]):(s=a[(s=s<<8|s>>>24)>>>24]<<24|a[s>>>16&255]<<16|a[s>>>8&255]<<8|a[255&s],s^=g[o/n|0]<<24),i[o]=i[o-n]^s);for(var u=this._invKeySchedule=[],c=0;c<r;c++){if(o=r-c,c%4)var s=i[o];else s=i[o-4];u[c]=c<4||o<=4?s:h[a[s>>>24]]^f[a[s>>>16&255]]^l[a[s>>>8&255]]^p[a[255&s]]}}},encryptBlock:function(e,t){this._doCryptBlock(e,t,this._keySchedule,o,u,c,s,a)},decryptBlock:function(e,t){var n=e[t+1];e[t+1]=e[t+3],e[t+3]=n,this._doCryptBlock(e,t,this._invKeySchedule,h,f,l,p,i),n=e[t+1],e[t+1]=e[t+3],e[t+3]=n},_doCryptBlock:function(e,t,n,r,a,i,o,u){for(var c=this._nRounds,s=e[t]^n[0],h=e[t+1]^n[1],f=e[t+2]^n[2],l=e[t+3]^n[3],p=4,g=1;g<c;g++){var v=r[s>>>24]^a[h>>>16&255]^i[f>>>8&255]^o[255&l]^n[p++],d=r[h>>>24]^a[f>>>16&255]^i[l>>>8&255]^o[255&s]^n[p++],y=r[f>>>24]^a[l>>>16&255]^i[s>>>8&255]^o[255&h]^n[p++],b=r[l>>>24]^a[s>>>16&255]^i[h>>>8&255]^o[255&f]^n[p++];s=v,h=d,f=y,l=b}v=(u[s>>>24]<<24|u[h>>>16&255]<<16|u[f>>>8&255]<<8|u[255&l])^n[p++],d=(u[h>>>24]<<24|u[f>>>16&255]<<16|u[l>>>8&255]<<8|u[255&s])^n[p++],y=(u[f>>>24]<<24|u[l>>>16&255]<<16|u[s>>>8&255]<<8|u[255&h])^n[p++],b=(u[l>>>24]<<24|u[s>>>16&255]<<16|u[h>>>8&255]<<8|u[255&f])^n[p++],e[t]=v,e[t+1]=d,e[t+2]=y,e[t+3]=b},keySize:8});e.AES=t._createHelper(v)}(),n.AES)})),ee=["h5st","_stk","_ste"],te="undefined"!=typeof jd?jd:"undefined"!=typeof wx?wx:null,ne={getItemSync:function(e){if(te&&"function"!=typeof te.getStorageSync)return null;try{return te.getStorageSync(e)}catch(e){}return null},setItemSync:function(e,t){if(!te||"function"==typeof te.setStorageSync)try{te.setStorageSync(e,t)}catch(e){}}},re="js-security-xcx/tokens",ae="xcx_v4.7.1";!function(e,t){function n(e,t,n,r){return k(t-a,e)}function r(e,t,n,r){return k(t- -723,n)}for(var a=414,i=x();;)try{if(843897==-parseInt(r(0,-399,-392))/1+parseInt(n(723,737))/2*(parseInt(r(0,-402,-404))/3)+-parseInt(n(741,730))/4*(parseInt(n(717,727))/5)+parseInt(n(706,725))/6*(-parseInt(r(0,-395,-398))/7)+parseInt(n(760,741))/8+-parseInt(r(0,-377,-356))/9+parseInt(n(733,754))/10)break;i.push(i.shift())}catch(e){i.push(i.shift())}}();var ie=new(function(){function t(){e(this,t),this._cache="",this._flag=4.7,this._storageFpKey="js-security-xcx/vk1_"+this._flag}return N(t,[{key:"_checkValidity",value:function(e){return s(e)&&16===e.length}},{key:"getFp",value:function(){if(this._cache)return{v:this._cache,t:1};var e=ne.getItemSync(this._storageFpKey);if(this._checkValidity(null!=e&&"object"==(void 0===e?"undefined":J(e))?e._data:null))return this._cache=e._data,{v:this._cache,t:2};var t=function(){function e(e,t,n,a){return k(t-r,a)}function t(e,t,r,a){return k(a-n,t)}var n=134,r=5,a={cXwuC:function(e,t,n){return e(t,n)},hrsSB:function(e){return e()},ODEeR:function(e,t,n){return e(t,n)},pWsSh:function(e,t){return e+t},ZeeUh:function(e,t){return e(t)},bemmH:function(e,t){return e(t)},uGFLK:function(e,t){return e-t},kNmOu:function(e,t){return e-t},qeuzM:function(e,t){return e>t},DBRJz:function(e,t){return e-t}},i=t(0,476,0,456),o=a[t(0,496,0,478)](y,i,5),u=a[e(0,350,0,330)](d),c=a.ODEeR(m,i,o),s={};s[e(0,320,0,337)]=u,s.num=c;for(var h=a[e(0,311,0,291)](a.pWsSh(a[e(0,323,0,334)](b,s)+o,a[e(0,338,0,330)](b,{size:a.uGFLK(a[e(0,348,0,340)](a[t(0,454,0,443)](16,5),u),1),num:c})),u)[t(0,455,0,476)](""),f=h[e(0,346,0,325)](0,15),l=h[e(0,346,0,339)](15),p=[];a[e(0,337,0,342)](f[e(0,343,0,355)],0);)p[t(0,436,0,446)](a[e(0,340,0,356)](35,parseInt(f[t(0,478,0,465)](),36))[e(0,331,0,340)](36));return(p=p[t(0,463,0,448)](l))[t(0,472,0,454)]("")}(),n={_expire:Date.now()+31536e6,_data:t};return ne.setItemSync(this._storageFpKey,n),this._cache=t,{v:this._cache,t:0}}},{key:"__clear",value:function(){this._cache=""}}]),t}()),oe=new(function(){function t(){e(this,t),this._maxCacheCount=200,this._cache=null}return N(t,[{key:"getToken",value:function(e,t){if(!this._cache){var n=ne.getItemSync(re);this._cache=v(n)?n:{}}var r=l(this._cache,[e,t]);return _(r)?r.v:null}},{key:"saveToken",value:function(e,t,n){if(!this._cache){var r=ne.getItemSync(re);this._cache=v(r)?r:{}}var a=this._extractMaxAgeFromToken(n);if(a){var i={v:n,e:Date.now()+a};p(this._cache,[e,t],i),this._store()}}},{key:"_store",value:function(){if(this._cache){var e=[];f(this._cache,function(t,n){f(t,function(t,r){_(t)&&e.push({fp:n,appId:r,data:t})})}),e.length>this._maxCacheCount&&(e=e.sort(function(e,t){return t.data.e-e.data.e}),e=e.slice(0,this._maxCacheCount));var t={};e.forEach(function(e){var n=e.fp,r=e.appId,a=e.data;p(t,[n,r],a)}),this._cache=t,ne.setItemSync(re,t)}}},{key:"__clear",value:function(){this._cache={}}},{key:"_extractMaxAgeFromToken",value:function(e){if(s(e)){var t=e.slice(13,15),n=60*parseInt(t,16)*60*1e3;if(!isNaN(n))return n}return null}}]),t}()),ue={UNSIGNABLE_PARAMS:1,APPID_ABSENT:2,REQUEST_TOKEN_FAILED:3,GENERATE_SIGNATURE_FAILED:4,UNHANDLED_ERROR:-1};C.prototype=Object.create(Error.prototype),C.prototype.constructor=C;var ce=t(function(e,t){(function(e){e.version="1.3.1",e.bstr=function(e,t){var n=1,r=0,a=e.length,i=0;"number"==typeof t&&(n=65535&t,r=t>>>16);for(var o=0;o<a;){for(i=Math.min(a-o,2654)+o;o<i;o++)r+=n+=255&e.charCodeAt(o);n=15*(n>>>16)+(65535&n),r=15*(r>>>16)+(65535&r)}return r%65521<<16|n%65521},e.buf=function(e,t){var n=1,r=0,a=e.length,i=0;"number"==typeof t&&(n=65535&t,r=t>>>16&65535);for(var o=0;o<a;){for(i=Math.min(a-o,2654)+o;o<i;o++)r+=n+=255&e[o];n=15*(n>>>16)+(65535&n),r=15*(r>>>16)+(65535&r)}return r%65521<<16|n%65521},e.str=function(e,t){var n=1,r=0,a=e.length,i=0,o=0,u=0;"number"==typeof t&&(n=65535&t,r=t>>>16);for(var c=0;c<a;){for(i=Math.min(a-c,2918);i>0;)(o=e.charCodeAt(c++))<128?n+=o:o<2048?(r+=n+=192|o>>6&31,--i,n+=128|63&o):o>=55296&&o<57344?(r+=n+=240|(o=64+(1023&o))>>8&7,--i,r+=n+=128|o>>2&63,--i,r+=n+=128|(u=1023&e.charCodeAt(c++))>>6&15|(3&o)<<4,--i,n+=128|63&u):(r+=n+=224|o>>12&15,--i,r+=n+=128|o>>6&63,--i,n+=128|63&o),r+=n,--i;n=15*(n>>>16)+(65535&n),r=15*(r>>>16)+(65535&r)}return r%65521<<16|n%65521}})("undefined"==typeof DO_NOT_EXPORT_ADLER?t:{})});!function(e,t){function n(e,t,n,r){return H(t- -i,n)}function r(e,t,n,r){return H(e- -a,n)}for(var a=981,i=863,o=D();;)try{if(420103==-parseInt(r(-529,0,-513))/1*(-parseInt(r(-554,0,-589))/2)+-parseInt(r(-540,0,-522))/3*(parseInt(r(-522,0,-514))/4)+-parseInt(r(-545,0,-564))/5+-parseInt(r(-534,0,-529))/6+-parseInt(n(0,-377,-409))/7*(parseInt(n(0,-381,-354))/8)+-parseInt(n(0,-445,-412))/9+parseInt(n(0,-447,-433))/10)break;o.push(o.shift())}catch(e){o.push(o.shift())}}();var se=q(-229,0,-235)+w(0,0,-55,-69),he={};!function(e,t){function n(e,t,n,r){return G(t- -a,r)}function r(e,t,n,r){return G(e- -836,n)}for(var a=728,i=P();;)try{if(745958==-parseInt(n(0,-78,0,-158))/1*(parseInt(r(-242,0,-180))/2)+parseInt(n(0,-229,0,-285))/3*(-parseInt(r(-312,0,-390))/4)+parseInt(r(-240,0,-189))/5*(parseInt(n(0,-238,0,-283))/6)+-parseInt(r(-325,0,-337))/7+parseInt(n(0,-166,0,-127))/8*(-parseInt(r(-333,0,-410))/9)+-parseInt(n(0,-68,0,-24))/10+parseInt(n(0,-177,0,-193))/11)break;i.push(i.shift())}catch(e){i.push(i.shift())}}();var fe=function(){function t(){function n(e,t,n,r){return G(t- -u,e)}function r(e,t,n,r){return G(r-o,e)}var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e(this,t);var i,o=610,u=687,s={AvHOE:function(e,t){return e(t)},XJluo:function(e,t){return e(t)},rVlzs:n(-57,-62),bWnBa:n(-142,-178)},f=a=Object.assign({},t[n(-115,-69)],a),l=f.appId,p=(f.preRequest,f.debug),g=f.timeout,v=f.onSign,d=f.onRequestToken,y=f.onRequestTokenRemotely;this._appId=null==(i=l)?"":String(i),!this[n(-4,-33)]&&console[n(4,-38)]("Invalid value of settings.appId:",l),this._token=null,this[n(-24,-94)+"nt"]=null,this[r(1183,0,0,1194)]=s.AvHOE(Boolean,p),this[n(-183,-128)]=s[n(-138,-59)](Number,g),this._onSign=s[n(-82,-121)](h,v)?v:c,this[n(-46,-71)+r(1231,0,0,1199)]=s[n(-130,-59)](h,d)?d:c,this[r(1221,0,0,1226)+"TokenRemot"+n(-242,-156)]=h(y)?y:c,this[r(1216,0,0,1247)]=s[n(-85,-25)],this[r(1277,0,0,1239)](r(1131,0,0,1160)+"tance with appId="+this[n(44,-33)]),this[n(30,-58)](r(1074,0,0,1160)+n(-256,-164)+r(1210,0,0,1248)+this[r(1157,0,0,1169)]+"s");var b={};b[n(-239,-169)]=0,b[n(-95,-101)]=s[r(1229,0,0,1136)],this[r(1165,0,0,1226)+n(-89,-98)](b);var m={};m[r(1185,0,0,1128)]=200,m[r(1195,0,0,1196)]="",this[n(-130,-71)+"TokenRemotely"](m)}return N(t,[{key:E(877,900),value:function(e){function t(e,t,n,r){return E(e-o,n)}function n(e,t,n,r){return E(e- -189,t)}var r=this,a=468,i=1339,o=528,u={};u.dTSzq=function(e,t){return e-t},u[t(1459,1548,1527)]=t(1380,1313,1317)+n(602,649),u.DrCTl=function(e,t){return e==t},u.fRwtW=t(1331,0,1351)+t(1321,0,1350)+":";var c=u;this._log(c.fRwtW,e);var s=Date[t(1355,0,1278)]();return Promise.resolve().then(function(){return r[(n=562,a=595,t(n- -822,0,a))](e);var n,a})[n(621,572)](function(e){function n(e,n,r,a){return t(r- -507,0,a)}function a(e,n,r,a){return t(a- -i,0,r)}r[a(0,0,4,82)](n(0,0,889,946)+n(0,0,855,855)+"lt:"+JSON[a(0,0,44,95)](e)+a(0,0,-18,26)+"psed time="+c.dTSzq(Date[a(0,0,88,16)](),s)+"ms");var o={};return o.code=0,r._onSign(o),e})[n(666,603)](function(t){function i(e,t,r,i){return n(e- -a,r)}function o(e,t,r,a){return n(r- -u,t)}var u=385;return r._log(c.LGgLg,t),r[i(253,0,293)]({code:c.DrCTl(t.id,null)?ue[i(218,0,140)+o(0,316,246)]:t.id,message:t[o(0,290,276)]}),e})}},{key:E(893,960),value:function(){function e(e,t,n,a){return O(0,0,e- -r,a)}function t(e,t,r,a){return E(a-n,t)}var n=119,r=1556,a={};a[e(-372,0,0,-457)]=t(0,1089,0,1053)+e(-335,0,0,-422);var i=a;if(this[e(-353,0,0,-265)]){var o=i[e(-372,0,0,-295)],u=function(e,t){t=t||0;for(var n=e.length-t,r=new Array(n);n--;)r[n]=e[n+t];return r}(arguments);console[t(0,971,0,1055)][e(-456,0,0,-487)](console,[o][e(-429,0,0,-509)](u))}}},{key:O(0,0,1266,1344)+E(817,858),value:function(){function e(e,t,n,r){return O(0,0,r- -a,n)}function t(e,t,n,a){return O(0,0,e- -r,n)}var n=this,r=229,a=1064,i={BKyjt:function(e,t,n){return e(t,n)},uYVGi:e(0,0,86,98)+e(0,0,18,56)+t(968,0,983)},o=i[t(923,0,1003)](K,i[e(0,0,138,40)],{}),u="getToken_"+this[t(983,0,1005)+"nt"]+"_"+this._appId;return this[e(0,0,176,184)](t(1037,0,974)+e(0,0,8,53)+"y:"+u+(e(0,0,45,51)+e(0,0,214,182))+!!o[u]),o[u]?o[u]:(o[u]=this["_requestTo"+t(1013,0,1064)+t(1035,0,1051)]()[t(936,0,1023)](function(r){function a(t,n,r,a){return e(0,0,r,n-i)}var i=549;!r&&(n._log(a(0,747,727)+a(0,736,789)+a(0,711,737)+u+", retry ne"+t(458- -447,0,426)),delete o[u])}),o[u])}},{key:"_requestDeps",value:function(){function e(e,t,n,r){return O(0,0,t- -a,r)}function t(e,t,n,r){return E(r-237,e)}var n=this,r=881,a=1141,i={giLfA:e(0,81,0,143),fvtcE:t(1109,1219,1096,1167)+t(1052,1014,1170,1086)+t(1103,1157,1149,1116)+":",UJUKp:function(e,t,n){return e(t,n)}},o=ie[t(1152,1206,1104,1154)]();this._fingerprint=o.v,this._log("_requestDe"+t(1108,1109,988,1056)+t(992,1104,1115,1082)+this[t(1165,1107,1099,1094)+"nt"]+e(0,84,0,5)+o.t);var u=oe[e(0,-22,0,-93)](this[e(0,71,0,-13)+"nt"],this[t(1203,1242,1206,1155)]);this._log(e(0,144,0,114)+t(1182,0,0,1157)+e(0,39,0,4),u,i[e(0,45,0,-48)],!!u),u?this[e(0,90,0,179)]=u:(this[e(0,90,0,50)]=z(),this[e(0,107,0,81)](i[e(0,38,0,-59)],this[e(0,90,0,7)]),i[t(1026,0,0,1081)](setTimeout,function(e){function a(e,n,a,i){return t(e,0,0,a- -r)}n[a(171,0,267)+a(176,0,173)]()[a(180,0,211)](c)},0))}},{key:"_requestTo"+E(887,797)+O(0,0,1264,1306),value:function(){function e(e,t,n,r){return O(0,0,n- -a,t)}function t(e,t,n,r){return E(n- -56,r)}var n=this,r=199,a=1469,i={vqoHh:function(e,t,n){return e(t,n)},CORaE:t(733,705,766,764),kTUSA:e(-284,-211,-202),xfaDY:e(-143,-277,-203)+t(915,734,831,925)+"ote succes"+e(-343,-349,-372),aPmBy:"_requestTokenFromRem"+e(-267,-361,-328),lMInc:function(e,t){return e(t)},dMjur:t(858,930,841,814),zOIgZ:t(798,735,791,774),pIajw:"_requestTo"+e(-199,-209,-227)+t(823,779,736,676)+"request.",BzwfZ:t(839,834,756,720)+e(-303,-247,-275)+e(-287,-211,-219)+t(769,731,795,746)+"go",qlqoj:e(-209,-200,-206)},o=i[t(809,819,859,792)](j,0);o.ai=this[t(957,825,862,836)],o.fp=this[t(822,758,801,806)+"nt"];var u=JSON[t(863,882,850,905)](o,null,2);this[t(746,906,837,770)](t(843,846,855,888)+t(794,925,831,906)+e(0,-283,-273)+t(770,835,765,757)+u);var c=$[e(0,-345,-320)](u,V[e(0,-400,-303)](["wm",t(789,828,746,720),"w-",i[e(0,-373,-308)],i[t(672,797,700,662)],"o("][t(736,766,720,670)]("")),{iv:V.parse(["01","02","03","04","05","06","07","08"][e(0,-271,-338)](""))}),s=Q[e(0,-280,-271)](c[e(0,-161,-229)]);return this[t(0,0,837,812)](i.pIajw),function(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];var r=t[0],a=t[1],i=t[2],o=t[3];return new Promise(function(e){if(te&&"function"!=typeof te.request)e({code:1e4,message:"ctx.request is not a function"});else{var t=setTimeout(function(){e({code:8e3,message:"timeout"})},1e3*i);te.request({method:a,url:r,header:{"content-type":"application/json"},data:o,success:function(t){e(t.statusCode>=200&&t.statusCode<300?t:{code:-1,message:"bad request, httpStatusCode="+t.statusCode})},fail:function(t){e({code:8001,message:"bad request, "+JSON.stringify(t)})},complete:function(){clearTimeout(t)}})}})}(i[e(0,-392,-337)],i[e(0,-216,-179)],this[t(0,0,767,675)],{version:this[t(0,0,845,811)],platform:"applet",timestamp:Date[t(0,0,771,726)](),appId:this._appId,fp:this[t(0,0,801,824)+"nt"],expandParams:s,fv:ae})[t(0,0,754,737)](function(r){function a(t,n,r,a){return e(0,n,t-u)}function o(e,n,r,a){return t(0,0,n-128,a)}var u=276,c=r[a(-16,-30)]||{status:r[a(-56,-68)],message:r.message};n[a(55,61)]("_requestTokenFromRem"+o(0,956,0,956)+o(0,843,0,890)+JSON.stringify(c));var s=i.vqoHh(l,c,[i[o(0,820,0,826)],i[a(-29,6)],"tk"]);return s?(oe[a(48,-38)](n[a(19,-3)+"nt"],n[o(0,990,0,892)],s),n[a(55,59)](i[o(0,871,0,858)],s),s):null})[t(0,0,799,824)](function(t){function a(t,n,a,i){return e(0,a,n-r)}return n[a(0,-22,-22)](i.aPmBy,JSON[a(0,-9,-54)](t)),null})}},{key:O(0,0,1211,1176),value:function(e){function t(e,t,n,r){return E(r-i,e)}function r(e,t,n,r){return O(0,0,e- -a,r)}var a=1161,i=49,o={PnPJY:function(e,t){return e(t)},rxeOn:"params is "+t(771,0,0,819)+t(757,0,0,849),wJYvI:t(836,0,0,882)+t(898,0,0,830),wjZDD:r(119,0,0,114)+"tains rese"+t(880,0,0,953)+t(854,0,0,834),sjjCw:t(755,0,0,847)+t(1067,0,0,971),DPWWM:t(966,0,0,882)+r(-59,0,0,-79)+t(871,0,0,823)+t(886,0,0,887)+" params",YvWig:r(127,0,0,160)+r(-22,0,0,74),OYGdu:r(88,0,0,95)+t(811,0,0,804)+"failed",HeVaB:r(101,0,0,24)+"ken failed",Upshr:function(e,t,n){return e(t,n)},YxFWr:function(e,t){return e+t},DFWnv:t(906,0,0,965),oXLTr:function(e,t){return e+t},tyXKX:"algorithm "+t(760,0,0,850)+t(800,0,0,889),kqWpf:t(795,0,0,818)+t(899,0,0,815)+"ailed",bbfzG:function(e,t){return e+t},lIxqW:function(e,t){return e+t},zVLUt:function(e,t){return e+t},mSphQ:t(992,0,0,947)+t(852,0,0,801),LMZBd:",express=",haoRx:r(-47,0,0,-85),HguuH:r(84,0,0,157),WuvtN:function(e,t){return e(t)},IROdH:function(e,t){return e+t},XkPve:t(943,0,0,862)+r(-28,0,0,51)};if(!o[t(905,0,0,968)](v,e))throw new C(ue[r(69,0,0,32)+t(839,0,0,869)],o[r(-56,0,0,-129)]);if(v(u=e)&&!Object.keys(u).length)throw new C(ue[t(849,0,0,924)+r(14,0,0,106)],o[r(77,0,0,173)]);var u;if(function(e){for(var t=Object.keys(e),n=0;n<t.length;n++){var r=t[n];if(ee.indexOf(r)>=0)return!0}return!1}(e))throw new C(ue[t(936,0,0,924)+r(14,0,0,23)],o[r(53,0,0,-14)]);if(!this._appId)throw new C(ue[r(30,0,0,5)+"NT"],o.sjjCw);var c=Object.keys(e)[t(775,0,0,800)]().map(function(t){return{key:t,value:e[t]}})[t(838,0,0,792)](function(e){return function(e){var t=void 0===e?"undefined":J(e);return"number"===t&&!isNaN(e)||"string"===t||"boolean"===t}(e[r(123,0,0,79)])});if(0===c.length)throw new C(ue[r(69,0,0,11)+r(14,0,0,-70)],o[t(835,0,0,927)]);this[t(1017,0,0,979)+"ps"]();var s=j(1);s.fp=this[t(824,0,0,906)+"nt"];var h=JSON[t(1003,0,0,955)](s,null,2);this[r(87,0,0,134)](r(94,0,0,69)+t(949,0,0,972)+h);var f=$[t(808,0,0,843)](h,V[t(826,0,0,860)](o[r(55,0,0,-12)]),{iv:V[r(5,0,0,-48)](["01","02","03","04","05","06","07","08"].join(""))}),l=Q[r(37,0,0,115)](f[t(890,0,0,934)]),p=this._appId,g=this._fingerprint,d=this._token;if(!this._fingerprint)throw new Error(o[t(847,0,0,795)]);if(!this[t(983,0,0,925)])throw new C(ue[t(927,0,0,832)+"KEN_FAILED"],o[t(716,0,0,793)]);var y=Date[t(870,0,0,876)](),b=o[t(786,0,0,884)](n,y,t(793,0,0,881)+"mmssSSS"),m=o[t(791,0,0,838)](b,"22"),k=o[t(817,0,0,857)],x=o[t(902,0,0,838)](o[t(903,0,0,838)](o.oXLTr(o[r(-38,0,0,22)](d,g),m),p),k),_=this["_extractKe"+t(813,0,0,895)+"Express"](d);if(!_)throw new Error(o.tyXKX);var w=this._generateKey(x,_,d);if(!w){var z={};throw z.token=d,new C(ue[t(888,0,0,810)+t(856,0,0,802)+"AILED"],o[r(-2,0,0,-65)],z)}this[r(87,0,0,24)](o[t(857,0,0,817)](o.bbfzG(o[t(774,0,0,817)](o.YxFWr(o[t(917,0,0,914)](o[r(12,0,0,16)](o[t(968,0,0,923)],x),o[t(829,0,0,865)]),_),o.haoRx),d)+o[r(-49,0,0,-125)],w));var D=c[r(-48,0,0,-103)](function(e){return e.key+":"+e[t(1004,0,0,978)]})[r(-30,0,0,-83)]("&"),B=void 0;try{B=o[t(930,0,0,921)](X,o[r(82,0,0,84)](o[r(59,0,0,-26)](w,D),w)).toString(F)}catch(e){var A={};throw A.token=d,new C(ue[r(-45,0,0,49)+t(896,0,0,802)+r(67,0,0,136)],o[t(834,0,0,853)],A)}var S=c[r(-48,0,0,-45)](function(e){return e[r(121,0,0,151)]}).join(","),I=[b,g,p,d,B,this[t(995,0,0,950)],y,l][r(-30,0,0,42)](";"),L={};L[r(121,0,0,177)]=w,L[r(-26,0,0,-5)]=D,L[r(97,0,0,2)]=S,L._ste=2,L[t(994,0,0,912)]=I,this[t(1037,0,0,942)](o.XkPve+JSON[t(974,0,0,955)](L,null,2));var q={};return q[t(975,0,0,952)]=S,q[r(126,0,0,64)]=2,q.h5st=I,Object.assign({},e,q)}},{key:O(0,0,1276,1373),value:function(e){function t(e,t,r,a){return O(0,0,e- -n,r)}var n=474;switch(String(e)){case"1":return function(e){return T(e)[t(686,0,693)](F)};case"2":return function(e){return X(e).toString(F)};case"3":return function(e,n){return Y(e,n)[t(686,0,613)](F)};default:return null}}},{key:O(0,0,1209,1273)+"ey",value:function(e,t,n){function r(e,t,n,r){return E(e- -i,t)}function a(e,t,n,r){return O(0,0,n- -114,r)}for(var i=436,o={oDWgq:function(e,t){return e+t},zTbIj:function(e,t){return e<t},uLPzR:function(e,t){return e&&t},POwsa:function(e,t){return e===t},FGdbW:function(e,t,n){return e(t,n)}},u="",c=o.oDWgq("+",t),s=0;o[a(0,0,1169,1194)](s,c.length);s+=2){var h=c[r(360,348)](s),f=this._getHash(c[a(0,0,1037,1086)](s+1));if(o[a(0,0,1146,1156)](f,h)){if(o[a(0,0,1110,1118)](h,"+")){u+=o[a(0,0,1103,1046)](f,e,n);continue}if(o[r(433,399)](h,"x")){u=f(u,n);continue}}break}return u}},{key:O(0,0,1183,1192)+"yAlgorithmExpress",value:function(e){function t(e,t,n,r){return E(e-a,t)}function n(e,t,n,a){return O(0,0,a-r,e)}var r=313,a=639,i={dElZq:function(e,t){return e(t)},xFFeZ:function(e,t){return e(t)}};if(i.dElZq(s,e)){var u=e[n(1521,0,0,1567)](16,28);try{var c=Q[n(1508,0,0,1479)](i[t(1520,1565)](o,u));return V.stringify(c)}catch(e){this[t(1532,1538)](e)}}return null}}]),t}(),le={debug:!1,preRequest:!1};le[O(0,0,1219,1309)]=2,fe[O(0,0,1237,1306)]=le,exports.default=fe;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/js-security-jdxcx/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/json/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.parse=void 0;var e=require("./lib/parse");exports.parse=e.parse;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/json/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/json/lib/parse.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r){throw{name:"SyntaxError",message:r+" at position "+p,at:p,text:d}}function e(e){return e&&e!==y&&r("Expected '"+e+"' instead of '"+y+"'"),y=d.charAt(p),p+=1,y}function t(){var t,n="";for("-"===y&&(n="-",e("-"));y>="0"&&y<="9";)n+=y,e();if("."===y)for(n+=".";e()&&y>="0"&&y<="9";)n+=y;if("e"===y||"E"===y)for(n+=y,e(),"-"!==y&&"+"!==y||(n+=y,e());y>="0"&&y<="9";)n+=y,e();if(t=+n,isFinite(t))return t;r("作为数字解析时出错",t)}function n(){for(var r="";y&&(y<=" "||":"!=y);)r+=y,e();return r}function o(){var t,n,o,f="";if("'"===y)for(;e();){if("'"===y)return e(),f;if("\\"===y)if(e(),"u"===y){for(o=0,n=0;n<4&&(t=parseInt(e(),16),isFinite(t));n+=1)o=16*o+t;f+=String.fromCharCode(o)}else if("x"===y){var i=parseInt(e()+e(),16);f+=String.fromCharCode(i)}else{if("string"!=typeof m[y])break;f+=m[y]}else f+=y}r("Bad exstring")}function f(){var t,n,o,f="";if('"'===y)for(;e();){if('"'===y)return e(),f;if("\\"===y)if(e(),"u"===y){for(o=0,n=0;n<4&&(t=parseInt(e(),16),isFinite(t));n+=1)o=16*o+t;f+=String.fromCharCode(o)}else if("x"===y){var i=parseInt(e()+e(),16);f+=String.fromCharCode(i)}else{if("string"!=typeof m[y])break;f+=m[y]}else f+=y}r("Bad string")}function i(){for(;y&&y<=" ";)e()}function u(){switch(y){case"t":return e("t"),e("r"),e("u"),e("e"),!0;case"f":return e("f"),e("a"),e("l"),e("s"),e("e"),!1;case"n":return e("n"),e("u"),e("l"),e("l"),null}r("Unexpected '"+y+"'")}function a(){var t=[];if("["===y){if(e("["),i(),"]"===y)return e("]"),t;for(;y;){if(t.push(c()),i(),"]"===y)return e("]"),t;e(","),i()}}r("Bad array")}function s(){var t,o={};if("{"===y){if(e("{"),i(),"}"===y)return e("}"),o;for(;y;){if(t='"'!==y?n():f(),i(),e(":"),Object.hasOwnProperty.call(o,t)&&console.warn("Duplicate key '"+t+"'"),o[t]=c(),i(),"}"===y)return e("}"),o;if(e(","),i(),"}"===y)return e("}"),o}}r("Bad object")}function c(){switch(i(),y){case"{":return s();case"[":return a();case'"':return f();case"'":return o();case"-":return t();default:return y>="0"&&y<="9"?t():u()}}function l(){var r;if(i(),"{"===y||"["===y)return r=c();for(;y&&"("!==y;)e();if(e(),r=c(),i(),y&&")"===y)for(;y;)e();return r}Object.defineProperty(exports,"__esModule",{value:!0});var p,y,d,b="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(r){return typeof r}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},m={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:"\n",r:"\r",t:"\t"};exports.parse=function(e){if("object"===(void 0===e?"undefined":b(e)))return e;"string"!=typeof e&&r("json解析参数非法");try{var t;return d=e.trim(),p=0,y=" ",t=l(),i(),y&&r("Syntax error"),t}catch(e){console.log("json.parse error",e),r("非法json|jsonp字符串")}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/json/lib/parse.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/object/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.clone=exports.isPlainObject=exports.merge=exports.gets=void 0;var r=e(require("./lib/clone")),t=e(require("./lib/gets")),s=e(require("./lib/merge")),i=e(require("./lib/is-plain-object"));exports.gets=t.default,exports.merge=s.default,exports.isPlainObject=i.default,exports.clone=r.default;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/object/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/object/lib/clone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(o,r){if(null===o)return null;if("object"!==(void 0===o?"undefined":e(o)))return o;if(o.constructor===Date)return new Date(o);if(o.constructor===RegExp)return new RegExp(o);var n=new o.constructor;return Object.keys(o).forEach(function(e){n[e]=r?t(o[e],r):o[e]}),n}Object.defineProperty(exports,"__esModule",{value:!0});var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/object/lib/clone.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/object/lib/gets.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,e,n){if(null==t||"string"!=typeof e)return n;var r=e.split("."),c=[].concat(r);return r.forEach(function(t,e){if(/^(\w+)\[(\w+)\]$/.test(t)){var n=t.match(/^(\w+)\[(\w+)\]$/),r=n[1],i=n[2],o=c.indexOf(t);c.splice(o,1,r,i)}}),c.reduce(function(t,e){var r=void 0===t||null===t||void 0===t[e]?n:t[e];return r instanceof Array?[].concat(r):r instanceof Object?Object.assign({},r):r},t)};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/object/lib/gets.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/object/lib/is-plain-object.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){return"[object Object]"===Object.prototype.toString.call(e)};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/object/lib/is-plain-object.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/object/lib/merge.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(t,n,u){if(!n.length)return t;var a=!0,f=!1,i=void 0;try{for(var l,o=n[Symbol.iterator]();!(a=(l=o.next()).done);a=!0){(function(){var n=l.value;if(!(0,r.default)(n))return"continue";Object.keys(n).reduce(function(t,a){return(0,r.default)(t[a])&&(0,r.default)(n[a])&&u?t[a]=e(t[a],[n[a]],!0):t[a]=n[a],t},t||{})})()}}catch(e){f=!0,i=e}finally{try{!a&&o.return&&o.return()}finally{if(f)throw i}}return t||{}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t){for(var n=arguments.length,u=Array(n>1?n-1:0),a=1;a<n;a++)u[a-1]=arguments[a];var f=!0===u.slice(-1)[0];return(0,r.default)(t)?e(t,u,f):t};var r=function(e){return e&&e.__esModule?e:{default:e}}(require("./is-plain-object"));
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/object/lib/merge.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){var t=getCurrentPages()||[],e=t.length,r={};return e&&t[e-1]&&(r=t[e-1]),r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getUrl=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.vurl,o=void 0!==r&&r,u=e.defaultValue,n=void 0===u?"":u,i=e.vurlPrefix,a=void 0===i?"https://wq.jd.com/wxapp/":i,s=t().__route__||n;return o&&s&&(s=a+s),s},exports.getQuery=function(){return t().options||{}},exports.getData=function(){return t().data||{}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/page/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/storage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return Date.now()}Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkAndClearExpired=exports.checkAndClearAllIfNeeded=exports.clearOut=exports.removeItemSync=exports.getItemSync=exports.setItemSync=exports.removeItem=exports.setItem=exports.getItem=void 0;var t=require("../datetime/index"),r=require("../env/index").env.getGlobal(),n=["cookies","gUserData"],o={__jda:1,__jdd:1,__jdv:1,__refer:1,sfstoken:1,"js-security-xcx/tokens":1,"js-security-xcx/fp":1,_evk_fpx:1},c={setItem:function(e,o){var c=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return new Promise(function(i,s){var a=c.expire;void 0===a&&(a="7d");var d={_expire:(0,t.toTimestamp)("number"==typeof a?a+"s":a),_data:o};-1!=n.findIndex(function(t){return t==e})&&(d._expire=987654321e4),r.setStorage({key:e,data:d,success:function(e){i(e)},fail:function(e){s(e)}})})},getItem:function(t,n){return new Promise(function(o,c){t?r.getStorage({key:t,success:function(i){var s=i.data||{},a=s._expire,d=s._data;a>e()?o(d):(r.removeStorage({key:t,success:function(e){},complete:function(){}}),void 0!==n?o(n):c({errMsg:"Storage data expired :("}))},fail:function(e){void 0!==n?o(n):c(e)}}):n?o(n):c({errMsg:"key is null"})})},removeItem:function(e){return new Promise(function(t,n){r.removeStorage({key:e,success:function(e){t(e)},fail:function(e){n(e)}})})},setItemSync:function(e,n){var o=(arguments.length>2&&void 0!==arguments[2]?arguments[2]:{}).expire;void 0===o&&(o="7d");var c={_expire:(0,t.toTimestamp)("number"==typeof o?o+"s":o),_data:n};try{r.setStorageSync(e,c)}catch(e){}},getItemSync:function(t){var n=void 0;try{n=r.getStorageSync(t)}catch(e){}if(n){if(n._expire>e())return n._data;try{r.removeStorageSync(t)}catch(e){}}},removeItemSync:function(e){try{r.removeStorageSync(e)}catch(e){}},checkAndClearAllIfNeeded:function(){r.getStorageInfo({success:function(e){e.currentSize>.9*e.limitSize&&r.clearStorage()}})},checkAndClearExpired:function(e){r.getStorageInfo({success:function(e){e.keys&&"function"==typeof e.keys.forEach&&e.keys.forEach(function(e){!o[e]&&c.getItem(e)})},complete:function(){e&&e()}})}};exports.getItem=c.getItem,exports.setItem=c.setItem,exports.removeItem=c.removeItem,exports.setItemSync=c.setItemSync,exports.getItemSync=c.getItemSync,exports.removeItemSync=c.removeItemSync,exports.clearOut=c.checkAndClearExpired,exports.checkAndClearAllIfNeeded=c.checkAndClearAllIfNeeded,exports.checkAndClearExpired=c.checkAndClearExpired;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/storage/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/string/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.trim=exports.safeDecodeUrl=exports.time33=exports.getRandomID=void 0;var r=e(require("./lib/trim")),t=e(require("./lib/get-random-id")),o=e(require("./lib/time33")),i=e(require("./lib/safe-decode-url"));exports.getRandomID=t.default,exports.time33=o.default,exports.safeDecodeUrl=i.default,exports.trim=r.default;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/string/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/string/lib/common/escape-string-regexp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=/[|\\{}()[\]^$+*?.]/g;exports.default=function(r){if("string"!=typeof r)throw new TypeError("Expected a string");return r.replace(e,"\\$&")};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/string/lib/common/escape-string-regexp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/string/lib/get-random-id.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"")+Math.random().toString(36).substring(2,15)};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/string/lib/get-random-id.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/string/lib/safe-decode-url.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){try{return/(%[0-9A-F]{2}){2,}/.test(e)?decodeURIComponent(e):unescape(e)}catch(t){return unescape(e)}};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/string/lib/safe-decode-url.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/string/lib/time33.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){for(var t=e.length,r=5381,o=0;o<t;++o)r+=(r<<5)+e.charAt(o).charCodeAt();return""+(2147483647&r)};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/string/lib/time33.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/string/lib/trim.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:/^\s*|\s*$/g;return"string"==typeof t&&(t=(0,e.default)(t),t=new RegExp("^("+t+")+|("+t+")+$","g")),r.replace(t,"")};var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./common/escape-string-regexp"));
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/string/lib/trim.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/npm_base/url/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r){return Array.isArray(r)?r:Array.from(r)}function e(r){var e=r.split("/");return function(r){return null!=r.match("^/")}(r)&&e.shift(),e}function t(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.hash,o=void 0!==n&&n,i=t.lowerCase,u=void 0!==i&&i,a={};if(e){for(var s=(o?e.replace(/^#/,""):e.replace(/^\?/,"")).split("&"),c=0,f=s.length;c<f;c++){var l=r(s[c].split("=")),h=l[0],p=l.slice(1);u?a[h.toLocaleLowerCase()]=(0,d.safeDecodeUrl)(p.join("=")):a[h]=(0,d.safeDecodeUrl)(p.join("="))}return a}return a}function n(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e={};for(var t in r)if(r.hasOwnProperty(t)){var o=r[t];"object"==(void 0===o?"undefined":p(o))?e[t]=n(o):e[t]=(0,d.safeDecodeUrl)(o)}return e}function o(r){return"object"===(void 0===r?"undefined":p(r))?"":"string"!=typeof r?r.toString():r}function i(r){return""===r||(void 0===r||(null===r||(!!Number.isNaN(r)||"object"===(void 0===r?"undefined":p(r))&&Object.keys(r).length<1)))}function u(r){return""===r||(void 0===r||null===r)}function a(r){return!!i(r)||!!i(r.host)}function s(r){if(void 0!==r){for(var e=arguments.length,t=Array(e>1?e-1:0),n=1;n<e;n++)t[n-1]=arguments[n];Object.assign.apply(Object,[r].concat(t))}}function c(r,e){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return void 0!==r?r[e]:t}function f(r){if(function(r){if(i(r))return r;i(r.pathsplit)?r.path="":r.path=r.pathsplit.map(function(r){return o(r)}).join("/"),i(r.queryObj)?r.query="":r.query=Object.entries(r.queryObj).reduce(function(r,e,t){var n=h(e,2),u=n[0],a=n[1];return 0!==t&&(r+="&"),r+=u+"="+(i(a)?"":encodeURIComponent(o(a)))},""),i(r.hashObj)?r.hash="":r.hash=Object.entries(r.hashObj).reduce(function(r,e,t){var n=h(e,2),u=n[0],a=n[1];return 0!==t&&(r+="&"),r+=u+(i(a)?"":"="+encodeURIComponent(o(a)))},"")}(r),a(r))return"";var e="";return e+=i(r.protocol)?"":o(r.protocol)+":",e+=i(r.slash)?"//":""+o(r.slash),e+=i(r.host)?"":""+o(r.host),e+=i(r.port)?"":":"+o(r.port),e+=i(r.path)?"":"/"+o(r.path),e+=i(r.query)?"":"?"+o(r.query),e+=i(r.hash)?"":"#"+o(r.hash)}function l(r){if(u(r))return{};if("object"===(void 0===r?"undefined":p(r)))return{};"string"!=typeof r&&(r=r.toString()),"string"==typeof r&&(r=(0,d.trim)(r));var n=/^(?:([A-Za-z0-9-_.]+):(?=\/\/))?(\/{0,3})([0-9.\-A-Za-z]+)(?::(\d+))?(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/,o=r.match(n);return null==o?{}:{source:o[0],protocol:i(o[1])?"":o[1],slash:i(o[2])?"":o[2],host:i(o[3])?"":o[3],port:i(o[4])?"":o[4],path:i(o[5])?"":""+o[5],pathsplit:i(o[5])?[]:e(o[5]),query:i(o[6])?"":o[6],queryObj:i(o[6])?{}:t(o[6]),_queryLowercaseObj:i(o[6])?{}:t(o[6],{hash:!0,lowerCase:!0}),hash:i(o[7])?"":o[7],hashObj:i(o[7])?{}:t(o[7],{hash:!0}),_hashLowercaseObj:i(o[7])?{}:t(o[7],{hash:!0,lowerCase:!0})}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.objToQuerystring=exports.getUrlParam=exports.querystringToObj=exports.addUrlParam=exports.parseUrl=void 0;var h=function(){function r(r,e){var t=[],n=!0,o=!1,i=void 0;try{for(var u,a=r[Symbol.iterator]();!(n=(u=a.next()).done)&&(t.push(u.value),!e||t.length!==e);n=!0);}catch(r){o=!0,i=r}finally{try{!n&&a.return&&a.return()}finally{if(o)throw i}}return t}return function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return r(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),p="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(r){return typeof r}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},y=require("../env/index"),d=require("../string/index");exports.parseUrl=l,exports.addUrlParam=function(r,e){var t=l(r);return s(t.queryObj,n(e)),f(t)},exports.querystringToObj=function(){var r=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").split("#");return t(h(r,1)[0])},exports.getUrlParam=function(r,e){var t=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];if(void 0===r)return"";if(t&&(r=r.toLocaleLowerCase()),!e&&y.env.isWxapp&&getCurrentPages){var n=getCurrentPages();return n.length>0&&n[n.length-1].$query?n[n.length-1].$query[r]:""}if(!e&&!y.env.isBrowser)return e;u(e)&&y.env.isBrowser&&(e=window.location.href);var o=l(e);return t?i(c(o._queryLowercaseObj,r))?"":c(o._queryLowercaseObj,r):i(c(o.queryObj,r))?"":c(o.queryObj,r)},exports.objToQuerystring=function(r){function e(r,e){return e.map(function(e){return t(r,e)}).join("&")}function t(r,e){return n&&(r=encodeURIComponent(r),e=encodeURIComponent(e)),r+"="+e}var n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return Object.keys(r).filter(function(e){return void 0!==r[e]}).map(function(n){return r[n]&&Array.isArray(r[n])?e(n,r[n]):t(n,r[n])}).join("&")};
},{isPage:false,isComponent:false,currentFile:'pages/union/core/npm_base/url/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/utils/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getIndependentSystemInfo=function(){try{var t=getApp({allowDefault:!0});return t.systemInfo?t.systemInfo:(e||(e=wx.getSystemInfoSync()),e)}catch(e){return{}}},exports.getIndependentScene=function(){try{var e=wx.getEnterOptionsSync().scene;return console.log("独立分包获取场景值",e),e}catch(e){return""}},exports.getIndependentReferrerInfo=function(){try{var e=wx.getEnterOptionsSync().referrerInfo;return console.log("独立分包获取来源信息",e),e}catch(e){return{}}},exports.debounce=function(e,t){var n,r=t||200;return function(){clearTimeout(n);var t=this,o=arguments;n=setTimeout(function(){e.call(t,o)},r)}},exports.throttle=function(e,t){var n=void 0;return function(){var r=this,o=arguments;n||(n=setTimeout(function(){n=null,e.call(r,o)},t))}};var e=void 0;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/utils/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/utils/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){if(o&&o.__esModule)return o;var e={};if(null!=o)for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(e[n]=o[n]);return e.default=o,e}function e(o,e){(arguments.length>2&&void 0!==arguments[2]?arguments[2]:wx).redirectTo({url:(0,l.setUrlParamByObject)(o,e),fail:function(o){console.error(o)}})}function n(o){var e=/(.*)[?&]bd_vid=__click_id__(.*)/,n=o.match(e);return n?[n[1],n[2]?n[2]:""]:[]}Object.defineProperty(exports,"__esModule",{value:!0});var t=o(require("../common/cookie-v2/cookie.js")),r=o(require("../common/pay_util/payUtil.js")),i=o(require("../common/navigator.js")),a=o(require("../common/login/login")),l=require("../common/url_utils"),u=require("../common/utils"),c=function(o){return o&&o.__esModule?o:{default:o}}(require("../api/JDReport/weixinAppReport")),s=require("./grey.js"),d=require("../common/fe_report/drasdk.js"),g=c.default.init(),p={options:{},topLiveId:"",loginColor:{biz:"union_promomtion",dpin:1,returnUrl:""}},m={unionToken:"vOH2kEjDUpqji0BQS9R_7g--",unionLogConfig:{wxUnionId:t.getCookie("unionid"),openId:t.getCookie("wxapp_openid"),sourceAppId:"wx91d27dbf599dff74",jda:t.getCookie("__jda"),pin:t.getCookie("jdpin")},onLoad:function(o,e){Object.assign(p.options,o),p.topLiveId=(0,u.getUrlParam)("topLiveId",decodeURIComponent(o.spreadUrl||o.sUrl||"")),p.loginColor.returnUrl=(0,l.setUrlParamByObject)("/pages/union/proxy/proxy",p.options)},navigate:{toLogin:function(o){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:wx;console.warn("【【【0. 插件的returnPage】】】"+o),e.navigateTo({url:"/pages/union/proxy/proxy?loginReturnUrl="+encodeURIComponent(o),fail:function(o){console.error(o)}})},redirectToLogin:function(o){(arguments.length>1&&void 0!==arguments[1]?arguments[1]:wx).redirectTo({url:"/pages/union/proxy/proxy?loginReturnUrl="+encodeURIComponent(o),fail:function(o){console.error(o)}})},toLoginReturn:function(o){a.clearLoginPromise(),console.warn("【【【1.1 中间页login的returnUrl】】】"+p.loginColor.returnUrl),a.getLoginPromise({mode:"forced",loginColor:{biz:p.loginColor.biz,dpin:0,returnUrl:encodeURIComponent(p.loginColor.returnUrl)},returnUrl:p.loginColor.returnUrl}).then(function(){console.warn("【【【1.2 中间页跳落地页地址】】】"+o),wx.redirectTo({url:o,fail:function(o){console.error(o)}})}).catch(function(o){})},toReturn:function(o){i.goto(o,{},"redirectTo")},toProduct:function(o,n,t,r,a){var u="/pages/gold/item/pages/detail/index",c={};/https:\/\/.*\?/.test(t)&&(c=(0,l.getQueryObject)(t)),o&&(c.sku=o),p.topLiveId&&(c.topLiveId=p.topLiveId),n?e(u,c,n):i.goto(u,c,{method:"navigateTo"===a?"navigateTo":"redirectTo",success:r})},toProductDetail:function(o,e,n,t,r){m.navigate.toProduct(o,null,n,t,r)},toPinGou:function(o,n){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:wx;n=n.replace(/^\/pages.*?\?/,"/pages/pingou/detail/index?"),p.topLiveId&&(n=(0,l.setUrlParamByObject)(n,{topLiveId:p.topLiveId})),e(n,{},t)},toPinGouDetailWithParam:function(o){var e=o.sku,n=o.activeid,t=o.tuanid,r=o.spreadUrl,a=o.cbFn,l={sku:e,tuanid:t,activeid:n,spreadUrl:r,showTitle:!0};p.topLiveId&&(l.topLiveId=p.topLiveId),i.goto("/pages/pingou/detail/index",l,{method:"redirectTo",success:a})},toCommonCoupon:function(o){var e=o.spreadUrl,n=o.currentShare,t=o.url,r=o.cbFn;a.getLoginPromise({mode:"silent",loginColor:p.loginColor,returnUrl:p.loginColor.returnUrl}).catch(function(){}).then(function(){i.goto("plugin://unionBlankPlugin/common-coupon",{spreadUrl:e,currentShare:n,landingpage:t},{method:"redirectTo",success:r})})},toGiftCoupon:function(o){var e=o.spreadUrl,n=o.currentShare,t=o.url,r=o.cbFn;a.getLoginPromise({mode:"silent",loginColor:p.loginColor,returnUrl:p.loginColor.returnUrl}).catch(function(){}).then(function(){i.goto("plugin://unionBlankPlugin/gift-coupon",{spreadUrl:e,currentShare:n,landingpage:t,linkType:3},{method:"redirectTo",success:r})})},toUnknownPage:function(o,e,t,r){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:[],c=arguments[5],d=arguments[6],g=arguments.length>7&&void 0!==arguments[7]?arguments[7]:"";if(/deal\/confirmorder\/main/.test(o)&&p.options.forceItem)i.goto("/pages/pay/index/index",(0,l.getQueryObject)(o),{method:"redirectTo",success:r});else if(o&&o.startsWith("/pages"))i.goto(o,{pagePath:o},{method:"redirectTo",success:r});else{var f=/https?:\/\/jingfen\.jd\.com.*u_act_p=union-activity.*/,v=0==((0,l.getQueryObject)(o)||{}).isToWeappPage;if(o&&f.test(o)&&!v){var h=(0,u.getUrlParam)("union_page_id",o),U=(0,u.getUrlParam)("skuId",o),C=(0,u.getUrlParam)("parentCouponConfigId",o),I=(0,u.getUrlParam)("parentActivityId",o);return console.log("pageId:------ ",h),void i.goto("/pages/union/activity/activity",{pageId:h,skuId:U,parentCouponConfigId:C,parentActivityId:I},{method:"navigateTo"===d?"navigateTo":"redirectTo",success:r})}if(o){if(0==t){var x="",j=this.handleUrlMap(a);if(Object.keys(j).forEach(function(e){o.indexOf(""+e)>-1&&(console.log("---------jumpUrl------,",j[""+e]),x=j[""+e])}),x){var y="";y=/^(http|https):\/\//.test(g)?g:decodeURIComponent(g);var k=decodeURIComponent((0,u.getUrlParam)("to",y)),T=x,_=n(k);if(_.length>0){var P=(_[0]||"").split("?");P[1]&&(T=T.indexOf("?")>0?T+"&"+P[1]:T+"?"+P[1])}return console.log("中间页跳转映射",o,T),i.goto(T,{},{method:"redirectTo",success:r}),!1}}var w=Promise.resolve(!1);return 1===m.customMethods.isJump()&&e&&(w=(0,s.getJumpGreyConfig)(o)),void w.then(function(n){var t=o;if(n&&(t="https://union-click.jd.com/jump?tk="+e,c)){var a={cpsWxUnionId:c};t=t+"&wxMpInfo="+encodeURIComponent(JSON.stringify(a))}console.log("中间页跳转H5最终链接",o,t),i.goto("/pages/h5/index",{encode_url:encodeURIComponent(t)},{method:"navigateTo"===d?"navigateTo":"redirectTo",success:r})})}m.handleError({code:-3,message:"未知的linkType"})}},handleUrlMap:function(o){var e={};return o.map(function(o){o.orginUrl&&o.jumpUrl&&(e[""+o.orginUrl]=o.jumpUrl)}),e}},customMethods:{env:function(){return console.log("JDU: customMethods -> env"),"wq"},isJump:function(){return console.log("JDU: customMethods -> isJump"),1},getAuthToken:function(){console.log("JDU: customMethods -> getAuthToken");var o=t.getCookie("wq_auth_token");return console.log(o),o},getUnionToken:function(){return m.unionToken}},handleError:function(o){var e=o.code,n=o.message;(0,d.draCustomErrorReport)({opId:3,path:"pages/union/proxy/proxy",code:e,message:n}),console.error(e,n),i.goto("/pages/index/index")},handleJDV:function(o){(o=o.split("|")).length<6&&o.push(Date.now()),o=o.join("|"),wx.setStorageSync("__jdv",o),console.log("---cps-set-jdv------,",o),console.log("独立分包同步jdv",o),t.setCookie({data:{__jdv:{value:o,decode:!0,maxAge:86400}}}),getApp({allowDefault:!0}).unionJdv=o},handleUNPL:function(o,e){console.log("独立分包同步unpl",o),r.setUnpl([{skuId:e,unpl:o,ts:(new Date).getTime()}])},setExtraParams:function(o){Object.assign(p,o)},log:g};exports.default=m;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/utils/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/utils/grey.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r){if(isNaN(+e))return!1;var o=t.getCookie("visitkey"),i=parseInt(o.slice(-2))+1;if(100===e||e>0&&e<=100&&i<=e)return!0;if(r&&"string"==typeof r){var n=r.split(";"),a=t.getCookie("pin")||"";if(n.find(function(e){return e===a}))return!0}return!1}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isGreyScale=e,exports.getJumpGreyConfig=function(t){return new Promise(function(o){var i=/^(https?:)?\/\/(.*?\.(com|cn))/,n=t.match(i);if(!n||!n[2])return o(!1);var a=n[2],u=void 0;r.request.get({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev37094.jsonp",ump:{key:"wq.webmonitor.mjcx.pg.getCpsGreyConfig",bizId:"1436",opId:"1",errBizId:"1436",errOpId:"2",reportHook:function(e){return e.data&&e.data[0]?{code:0}:{code:1}}}}).then(function(r){var t=r.body;if(u=!1,t.data&&t.data[0]&&t.data[0].jumpGreyList&&t.data[0].jumpGreyList[0]){var i=t.data[0].jumpGreyList[0];console.log("%c 灰度配置: "+i.greyList+"  | "+i.whiteList,"background: #04be02; color: #fff; border-radius: 2px;");var n=i.greyList.find(function(e){return new RegExp("^"+e.domain+"$").test(a)});u=e(n&&+n.grey||0,i.whiteList),console.log("%c 灰度结果: "+u,"background: #04be02; color: #fff; border-radius: 2px;")}o(u)}).catch(function(){u=!1,console.log("%c 灰度异常，兜底为false","background: #04be02; color: #fff; border-radius: 2px;"),o(u)})})};var r=require("../common/request/request.js"),t=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../common/cookie-v2/cookie.js"));
},{isPage:false,isComponent:false,currentFile:'pages/union/core/utils/grey.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/union/core/utils/zwx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},r=function(e){return e&&e.__esModule?e:{default:e}}(require("../api/JDReport/JDReport")).default.init(),t={pv:function(t){return r.pv(e({pageId:"W_jdgwxcx_cpsproxy"},t))},exposure:function(t){return r.exposure(e({pageId:"W_jdgwxcx_cpsproxy"},t))},click:function(t){return r.click(e({pageId:"W_jdgwxcx_cpsproxy"},t))}};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'pages/union/core/utils/zwx.js'});