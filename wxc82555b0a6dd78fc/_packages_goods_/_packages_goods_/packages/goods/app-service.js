/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx59=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx59:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx59 || [];
function gz$gwx59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_1)return __WXML_GLOBAL__.ops_cached.$gwx59_1
__WXML_GLOBAL__.ops_cached.$gwx59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'t-empty '],[[7],[3,'customClass']]])
Z([3,'image'])
Z([[7],[3,'imageUrl']])
Z([3,'description'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_1);return __WXML_GLOBAL__.ops_cached.$gwx59_1
}
function gz$gwx59_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_2)return __WXML_GLOBAL__.ops_cached.$gwx59_2
__WXML_GLOBAL__.ops_cached.$gwx59_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'t-number-keyboard__background'])
Z([[8],'close',[[8],'en',[1,'onBlur']]])
Z([[2,'?:'],[[7],[3,'transition']],[1,300],[1,0]])
Z([[7],[3,'overlay']])
Z([3,'opacity: 0;'])
Z([3,'bottom'])
Z([[2,'||'],[[7],[3,'title']],[[7],[3,'showClose']]])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'t-number-keyboard'])
Z(z[8])
Z([3,'t-number-keyboard__header'])
Z([[7],[3,'title']])
Z([[7],[3,'showClose']])
Z([3,'t-number-keyboard__body'])
Z([3,'key'])
Z([[7],[3,'keys']])
Z([3,'text'])
Z(z[0])
Z(z[1])
Z([a,[3,'t-number-keyboard__key '],[[6],[[7],[3,'classes']],[3,'key']]])
Z([[6],[[7],[3,'key']],[3,'color']])
Z([[8],'press',[[8],'en',[1,'onPress']]])
Z([[6],[[7],[3,'key']],[3,'text']])
Z([[6],[[7],[3,'key']],[3,'type']])
Z([[6],[[7],[3,'key']],[3,'wider']])
Z([[2,'==='],[[7],[3,'theme']],[1,'custom']])
Z([3,'t-number-keyboard__sidebar'])
Z([[7],[3,'showDeleteKey']])
Z(z[0])
Z(z[1])
Z([a,z[23][1],z[23][2]])
Z(z[25])
Z([1,true])
Z([[7],[3,'deleteButtonText']])
Z([3,'delete'])
Z(z[0])
Z(z[1])
Z([a,z[23][1],z[23][2]])
Z([3,'blue'])
Z([[7],[3,'closeButtonStyle']])
Z(z[25])
Z(z[36])
Z([[7],[3,'closeButtonLoading']])
Z([[7],[3,'closeButtonText']])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_2);return __WXML_GLOBAL__.ops_cached.$gwx59_2
}
function gz$gwx59_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_3)return __WXML_GLOBAL__.ops_cached.$gwx59_3
__WXML_GLOBAL__.ops_cached.$gwx59_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([a,[3,'t-key '],[[6],[[7],[3,'classes']],[3,'key']]])
Z([[7],[3,'customStyle']])
Z([[7],[3,'loading']])
Z([3,'_tic'])
Z([3,'t-key__loading-icon'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'delete']],[[2,'!'],[[7],[3,'text']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'extra']],[[2,'!'],[[7],[3,'text']]]])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx59_3);return __WXML_GLOBAL__.ops_cached.$gwx59_3
}
function gz$gwx59_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_4)return __WXML_GLOBAL__.ops_cached.$gwx59_4
__WXML_GLOBAL__.ops_cached.$gwx59_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'t-uploader__wrapper'])
Z([3,'_tic'])
Z([[7],[3,'previewImage']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'lists']])
Z(z[3])
Z([3,'_p'])
Z([3,'t-uploader__preview'])
Z([[8],'tap',[[9],[[8],'en',[1,'onClickPreview']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z([[6],[[7],[3,'item']],[3,'isImage']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploading']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']]])
Z([3,'t-uploader__mask'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']])
Z(z[1])
Z([3,'t-uploader__mask-icon'])
Z([3,'close'])
Z(z[1])
Z([3,'t-uploader__loading'])
Z([[6],[[7],[3,'item']],[3,'message']])
Z([[2,'&&'],[[7],[3,'deletable']],[[6],[[7],[3,'item']],[3,'deletable']]])
Z(z[7])
Z([3,'t-uploader__preview-delete'])
Z([[8],'tap',[[9],[[8],'en',[1,'deleteItem']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z(z[1])
Z([3,'t-uploader__preview-delete-icon'])
Z([3,'cross'])
Z(z[1])
Z([[7],[3,'isInCount']])
Z(z[7])
Z([a,[3,'t-uploader__slot '],[[7],[3,'slotClass']]])
Z([[8],'tap',[[8],'en',[1,'startUpload']]])
Z([[7],[3,'showUpload']])
Z(z[7])
Z([a,[1,'t-uploader__upload'],[3,' '],[[2,'?:'],[[7],[3,'disabled']],[1,'t-uploader__upload--disabled'],[1,'']]])
Z(z[31])
Z([[7],[3,'previewStyle']])
Z(z[1])
Z([3,'t-uploader__upload-icon'])
Z([[7],[3,'uploadIcon']])
Z([[7],[3,'uploadText']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_4);return __WXML_GLOBAL__.ops_cached.$gwx59_4
}
function gz$gwx59_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_5)return __WXML_GLOBAL__.ops_cached.$gwx59_5
__WXML_GLOBAL__.ops_cached.$gwx59_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([1,false])
Z([1,true])
Z([[9],[[8],'beforeEnter',[[8],'en',[1,'init']]],[[8],'close',[[8],'en',[1,'onClose']]]])
Z([[2,'?:'],[[7],[3,'overlay']],[1,''],[1,'opacity: 0']])
Z([3,'bottom'])
Z(z[4])
Z(z[4])
Z([[7],[3,'show']])
Z([3,'ctc-captcha-pad__content'])
Z([[2,'<'],[[6],[[7],[3,'captcha']],[3,'length']],[1,6]])
Z(z[0])
Z(z[1])
Z(z[4])
Z([3,'ctc-captcha-pad__confirm'])
Z([[7],[3,'themeColor']])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'submit']],[[7],[3,'captcha']]]]]]])
Z(z[12])
Z(z[4])
Z([3,'danger'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'input',[[8],'en',[1,'onInput']]],[[8],'delete',[[8],'en',[1,'onDelete']]]])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx59_5);return __WXML_GLOBAL__.ops_cached.$gwx59_5
}
function gz$gwx59_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_6)return __WXML_GLOBAL__.ops_cached.$gwx59_6
__WXML_GLOBAL__.ops_cached.$gwx59_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([3,'ctc-offline-pay-form'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'ctc-offline-pay-form_container'])
Z([3,'image'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'afterRead',[[8],'en',[1,'onAfterRead']]],[[8],'delete',[[8],'en',[1,'deleteImg']]]])
Z([[7],[3,'fileList']])
Z([1,1])
Z(z[3])
Z(z[3])
Z([3,'plus'])
Z(z[0])
Z(z[1])
Z(z[3])
Z([[7],[3,'themeColor']])
Z([[8],'tap',[[8],'en',[1,'confirm']]])
Z([[7],[3,'confirmButtonDisabled']])
Z(z[3])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_6);return __WXML_GLOBAL__.ops_cached.$gwx59_6
}
function gz$gwx59_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_7)return __WXML_GLOBAL__.ops_cached.$gwx59_7
__WXML_GLOBAL__.ops_cached.$gwx59_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'info-dialog'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([1,true])
Z([[7],[3,'show']])
Z(z[1])
Z(z[2])
Z(z[5])
Z([[2,'||'],[[6],[[7],[3,'themeColors']],[3,'general']],[[7],[3,'buttonColor']]])
Z([3,'info-dialog__button'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z(z[5])
Z([[7],[3,'btnTextStyle']])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_7);return __WXML_GLOBAL__.ops_cached.$gwx59_7
}
function gz$gwx59_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_8)return __WXML_GLOBAL__.ops_cached.$gwx59_8
__WXML_GLOBAL__.ops_cached.$gwx59_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'popupClass']])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'overlayStyle']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'order-action-sheet'])
Z([3,'order-action-sheet__title'])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[7],[3,'showClose']])
Z(z[2])
Z([3,'order-action-sheet__close'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([[7],[3,'useCloseIconSlot']])
Z(z[1])
Z([3,'cross'])
Z([[2,'||'],[[7],[3,'buttonText']],[[7],[3,'useBottomSlot']]])
Z([3,'order-action-sheet__bottom'])
Z([[7],[3,'useBottomSlot']])
Z([3,'bottom'])
Z(z[1])
Z(z[2])
Z([1,true])
Z([[2,'||'],[[7],[3,'color']],[[6],[[7],[3,'themeColors']],[3,'general']]])
Z([3,'order-action-sheet__add'])
Z([[8],'tap',[[8],'en',[1,'onConfirm']]])
Z([[7],[3,'buttonPlain']])
Z(z[26])
Z([[7],[3,'btnTextStyle']])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_8);return __WXML_GLOBAL__.ops_cached.$gwx59_8
}
function gz$gwx59_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_9)return __WXML_GLOBAL__.ops_cached.$gwx59_9
__WXML_GLOBAL__.ops_cached.$gwx59_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_9);return __WXML_GLOBAL__.ops_cached.$gwx59_9
}
function gz$gwx59_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_10)return __WXML_GLOBAL__.ops_cached.$gwx59_10
__WXML_GLOBAL__.ops_cached.$gwx59_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_10);return __WXML_GLOBAL__.ops_cached.$gwx59_10
}
function gz$gwx59_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_11)return __WXML_GLOBAL__.ops_cached.$gwx59_11
__WXML_GLOBAL__.ops_cached.$gwx59_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_11);return __WXML_GLOBAL__.ops_cached.$gwx59_11
}
function gz$gwx59_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_12)return __WXML_GLOBAL__.ops_cached.$gwx59_12
__WXML_GLOBAL__.ops_cached.$gwx59_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_12);return __WXML_GLOBAL__.ops_cached.$gwx59_12
}
function gz$gwx59_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_13)return __WXML_GLOBAL__.ops_cached.$gwx59_13
__WXML_GLOBAL__.ops_cached.$gwx59_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_13);return __WXML_GLOBAL__.ops_cached.$gwx59_13
}
function gz$gwx59_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_14)return __WXML_GLOBAL__.ops_cached.$gwx59_14
__WXML_GLOBAL__.ops_cached.$gwx59_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_14);return __WXML_GLOBAL__.ops_cached.$gwx59_14
}
function gz$gwx59_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_15)return __WXML_GLOBAL__.ops_cached.$gwx59_15
__WXML_GLOBAL__.ops_cached.$gwx59_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_15);return __WXML_GLOBAL__.ops_cached.$gwx59_15
}
function gz$gwx59_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_16)return __WXML_GLOBAL__.ops_cached.$gwx59_16
__WXML_GLOBAL__.ops_cached.$gwx59_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_16);return __WXML_GLOBAL__.ops_cached.$gwx59_16
}
function gz$gwx59_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_17)return __WXML_GLOBAL__.ops_cached.$gwx59_17
__WXML_GLOBAL__.ops_cached.$gwx59_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'channelNotice']]]])
Z([3,'payChannel'])
Z([[6],[[7],[3,'cx']],[3,'channel']])
Z([3,'title'])
Z(z[0])
Z([[7],[3,'channel']])
Z([[2,'?:'],[[6],[[7],[3,'channel']],[3,'available']],[1,''],[1,'opacity: 0.5']])
Z([3,'height: 20px'])
Z([[7],[3,'balanceDesc']])
Z([[7],[3,'channelNotice']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'selected']],[3,'payChannel']],[[6],[[7],[3,'channel']],[3,'payChannel']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'selected']],[3,'ext']]],[[2,'!'],[[6],[[6],[[7],[3,'selected']],[3,'ext']],[3,'instalments']]]]])
Z(z[0])
Z([[6],[[7],[3,'cx']],[3,'center']])
Z([[7],[3,'themeColor']])
Z([3,'success'])
Z([3,'16'])
Z([3,'right-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_17);return __WXML_GLOBAL__.ops_cached.$gwx59_17
}
function gz$gwx59_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_18)return __WXML_GLOBAL__.ops_cached.$gwx59_18
__WXML_GLOBAL__.ops_cached.$gwx59_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[8],'close',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'close']]]]]])
Z([3,'background: transparent'])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'show']])
Z([3,'channel'])
Z([[7],[3,'channels']])
Z([3,'payChannel'])
Z(z[0])
Z(z[1])
Z([[7],[3,'channel']])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([[7],[3,'instalment']])
Z([[7],[3,'selected']])
Z([[7],[3,'themeColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_18);return __WXML_GLOBAL__.ops_cached.$gwx59_18
}
function gz$gwx59_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_19)return __WXML_GLOBAL__.ops_cached.$gwx59_19
__WXML_GLOBAL__.ops_cached.$gwx59_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_19);return __WXML_GLOBAL__.ops_cached.$gwx59_19
}
function gz$gwx59_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_20)return __WXML_GLOBAL__.ops_cached.$gwx59_20
__WXML_GLOBAL__.ops_cached.$gwx59_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([1,false])
Z([3,'pay-login__wrapper'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'pay-login--root'])
Z(z[0])
Z([3,'_p'])
Z([3,'cashier-pre__header-icon cashier-pre__header-icon--right'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'close']]]]]])
Z([3,'close'])
Z([3,'20px'])
Z([3,'pay-login__content'])
Z(z[0])
Z(z[7])
Z([3,'pay-login__input'])
Z([[8],'change',[[8],'en',[1,'onPasswordChange']]])
Z(z[4])
Z(z[3])
Z([3,'请输入登录密码'])
Z([3,'password'])
Z([[7],[3,'password']])
Z(z[0])
Z(z[7])
Z(z[3])
Z([3,'pay-login__btn'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'submit']],[[7],[3,'password']]]]]]])
Z([3,'normal'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_20);return __WXML_GLOBAL__.ops_cached.$gwx59_20
}
function gz$gwx59_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_21)return __WXML_GLOBAL__.ops_cached.$gwx59_21
__WXML_GLOBAL__.ops_cached.$gwx59_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([3,'pay-passer__root'])
Z([[8],'close',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'close']]]]]])
Z([[7],[3,'overlayStyle']])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'pay-passer__content'])
Z(z[0])
Z([[7],[3,'length']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'input',[[8],'en',[1,'onInput']]],[[8],'delete',[[8],'en',[1,'onDelete']]]])
Z(z[2])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx59_21);return __WXML_GLOBAL__.ops_cached.$gwx59_21
}
function gz$gwx59_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_22)return __WXML_GLOBAL__.ops_cached.$gwx59_22
__WXML_GLOBAL__.ops_cached.$gwx59_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'show-list']]]]]])
Z([[6],[[7],[3,'classnames']],[3,'selected']])
Z([3,'_tic'])
Z([[7],[3,'channel']])
Z([3,'margin: 0 3px'])
Z([3,'0.9'])
Z([3,'height: 20px'])
Z(z[3])
Z([3,'#bebfbe'])
Z([3,'margin-left: 4px'])
Z([3,'arrow'])
Z([3,'12'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_22);return __WXML_GLOBAL__.ops_cached.$gwx59_22
}
function gz$gwx59_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_23)return __WXML_GLOBAL__.ops_cached.$gwx59_23
__WXML_GLOBAL__.ops_cached.$gwx59_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'amount']],[1,0]])
Z([3,'_tic'])
Z([[2,'!'],[[7],[3,'filteredChannels']]])
Z([3,'1'])
Z([[2,'+'],[[2,'+'],[1,'cashier-pre__container'],[1,' ']],[[7],[3,'customClass']]])
Z(z[1])
Z([[7],[3,'selected']])
Z(z[1])
Z([3,'_p'])
Z(z[6])
Z([[8],'showList',[[8],'en',[1,'doShowList']]])
Z([[7],[3,'instalment']])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[6],[[7],[3,'dialogOptions']],[3,'cancelButtonText']])
Z([[6],[[7],[3,'dialogOptions']],[3,'confirmButtonText']])
Z([[9],[[9],[[8],'close',[[8],'en',[1,'closeDialog']]],[[8],'confirm',[[8],'en',[1,'onDialogConfirm']]]],[[8],'cancel',[[8],'en',[1,'onDialogCancel']]]])
Z([[6],[[7],[3,'dialogOptions']],[3,'message']])
Z([[7],[3,'showDialog']])
Z([[6],[[7],[3,'dialogOptions']],[3,'showCancelButton']])
Z(z[1])
Z([3,'van-toast'])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[9],[[9],[[9],[[8],'close',[[8],'en',[1,'onPayLoginClose']]],[[8],'change',[[8],'en',[1,'onPayLoginChange']]]],[[8],'submit',[[8],'en',[1,'onPayLoginSubmit']]]],[[8],'forget',[[8],'en',[1,'onPayLoginForget']]]])
Z([[7],[3,'loginPass']])
Z([[7],[3,'mobile']])
Z([[7],[3,'showPayLogin']])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[9],[[9],[[9],[[8],'forgetPass',[[8],'en',[1,'onPayPassForget']]],[[8],'update',[[8],'en',[1,'onPayPassUpdate']]]],[[8],'full',[[8],'en',[1,'onPayPassCheck']]]],[[8],'close',[[8],'en',[1,'onPayPassClose']]]])
Z([[7],[3,'computedHeight']])
Z([3,'background: transparent'])
Z([[7],[3,'payPass']])
Z([[7],[3,'showPayPasser']])
Z(z[1])
Z(z[8])
Z(z[8])
Z([[7],[3,'filteredChannels']])
Z([[9],[[8],'change',[[8],'en',[1,'onChannelChange']]],[[8],'close',[[8],'en',[1,'closeList']]]])
Z(z[39])
Z(z[11])
Z(z[6])
Z([[7],[3,'showList']])
Z([[7],[3,'themeColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_23);return __WXML_GLOBAL__.ops_cached.$gwx59_23
}
function gz$gwx59_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_24)return __WXML_GLOBAL__.ops_cached.$gwx59_24
__WXML_GLOBAL__.ops_cached.$gwx59_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showDanmakuData']],[[6],[[7],[3,'showDanmakuData']],[3,'length']]])
Z([3,'index'])
Z([3,'danmakuInfo'])
Z([[7],[3,'showDanmakuData']])
Z(z[1])
Z([3,'_p'])
Z([3,'comment-item'])
Z([3,'commentItemRef'])
Z([[8],'touchstart',[[8],'en',[1,'handleStart']]])
Z([[2,'==='],[[6],[[7],[3,'danmakuInfo']],[3,'type']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx59_24);return __WXML_GLOBAL__.ops_cached.$gwx59_24
}
function gz$gwx59_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_25)return __WXML_GLOBAL__.ops_cached.$gwx59_25
__WXML_GLOBAL__.ops_cached.$gwx59_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'item-card'])
Z([[8],'tap',[[8],'en',[1,'onCardClick']]])
Z([[2,'+'],[1,'item-card-'],[[6],[[7],[3,'opt']],[3,'alias']]])
Z([3,'item-card__info'])
Z([3,'info-text'])
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'couponList']],[[6],[[6],[[7],[3,'opt']],[3,'couponList']],[3,'length']]])
Z([3,'index'])
Z([3,'coupon'])
Z([[6],[[7],[3,'opt']],[3,'couponList']])
Z(z[7])
Z([3,'_tic'])
Z([3,'info-coupon__item'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[13])
Z([[6],[[7],[3,'coupon']],[3,'preLabel']])
Z([[2,'||'],[[6],[[7],[3,'opt']],[3,'serviceBarTitle']],[[6],[[7],[3,'opt']],[3,'showGuarantee']]])
Z([[6],[[7],[3,'opt']],[3,'showGuarantee']])
Z([3,'info-bottom'])
Z([[6],[[6],[[7],[3,'opt']],[3,'priceInfo']],[3,'price']])
Z([[6],[[7],[3,'opt']],[3,'priceOpt']])
Z(z[11])
Z([[6],[[6],[[7],[3,'opt']],[3,'priceInfo']],[3,'isRangePrice']])
Z([3,'btn'])
Z([[7],[3,'buttons']])
Z([3,'key'])
Z(z[11])
Z(z[0])
Z([[7],[3,'btn']])
Z([a,[1,'info-btns__btn'],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'btn']],[3,'index']],[1,0]],[1,'info-btns__btn--first'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'buttons']],[3,'length']],[1,1]],[1,'info-btns__btn--single'],[1,'']]])
Z([[8],'btnClick',[[8],'en',[1,'handleBtnClick']]])
Z([[7],[3,'isShareTimeLineScene']])
Z([[6],[[7],[3,'btn']],[3,'isFirst']])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([[6],[[7],[3,'btn']],[3,'isLast']])
Z([[6],[[7],[3,'btn']],[3,'isAddCart']])
Z(z[11])
Z([3,'info-btns__btn-icon'])
Z([[7],[3,'showSoldNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_25);return __WXML_GLOBAL__.ops_cached.$gwx59_25
}
function gz$gwx59_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_26)return __WXML_GLOBAL__.ops_cached.$gwx59_26
__WXML_GLOBAL__.ops_cached.$gwx59_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'media-block'])
Z([[7],[3,'mediaStyle']])
Z([3,'_tic'])
Z([[6],[[7],[3,'opt']],[3,'hasVideo']])
Z(z[2])
Z([3,'_p'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([3,'media-block__video'])
Z([3,'media-block__slider'])
Z([[7],[3,'controlStyle']])
Z([[6],[[6],[[7],[3,'opt']],[3,'videoSource']],[3,'coverUrl']])
Z([3,'goodsVideo'])
Z([[9],[[9],[[9],[[8],'videoReady',[[8],'en',[1,'onVideoReady']]],[[8],'timeUpdate',[[8],'en',[1,'onTimeUpdate']]]],[[8],'videoPause',[[8],'en',[1,'onPause']]]],[[8],'videoPlay',[[8],'en',[1,'onPlay']]]])
Z([1,true])
Z([3,'100%'])
Z(z[15])
Z(z[15])
Z([1,false])
Z(z[19])
Z(z[15])
Z(z[19])
Z(z[19])
Z(z[15])
Z([3,'media-block__play-icon'])
Z(z[19])
Z([3,'media-block__slider-btn'])
Z([[6],[[6],[[7],[3,'opt']],[3,'videoSource']],[3,'videoUrl']])
Z([3,'media-block__video-content'])
Z([[7],[3,'videoStyle']])
Z(z[16])
Z([[7],[3,'showPlayIcon']])
Z(z[2])
Z([[2,'>'],[[6],[[7],[3,'pictures']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx59_26);return __WXML_GLOBAL__.ops_cached.$gwx59_26
}
function gz$gwx59_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_27)return __WXML_GLOBAL__.ops_cached.$gwx59_27
__WXML_GLOBAL__.ops_cached.$gwx59_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-nav'])
Z([3,'nav-top'])
Z([[7],[3,'navStyle']])
Z([3,'_p'])
Z([3,'top-nav__item top-nav__back'])
Z([[8],'tap',[[8],'en',[1,'toBack']]])
Z([3,'_tic'])
Z([3,'#fff'])
Z([3,'arrow-left'])
Z([[7],[3,'isFromAllOrTagGoods']])
Z([[7],[3,'showCartIcon']])
Z(z[3])
Z([3,'top-nav__item top-nav__cart'])
Z([[8],'tap',[[8],'en',[1,'toCart']]])
Z(z[6])
Z(z[7])
Z([3,'cart-o'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_27);return __WXML_GLOBAL__.ops_cached.$gwx59_27
}
function gz$gwx59_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_28)return __WXML_GLOBAL__.ops_cached.$gwx59_28
__WXML_GLOBAL__.ops_cached.$gwx59_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z(z[0])
Z(z[0])
Z([3,'share-page'])
Z([[9],[[9],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]])
Z([[7],[3,'sharePageStyle']])
Z([3,'_tic'])
Z([[7],[3,'isFromAllOrTagGoods']])
Z([[7],[3,'isFromList']])
Z([[7],[3,'topNavOpt']])
Z([a,[1,'share-page__goods-list'],[3,' '],[[2,'?:'],[[7],[3,'isLocationing']],[1,'share-page__goods-list-locationing'],[1,'']]])
Z([[7],[3,'goodsListStyle']])
Z([[7],[3,'isShareTimeLineScene']])
Z([3,'index'])
Z([3,'goods'])
Z([[7],[3,'goodsList']])
Z([3,'alias'])
Z([3,'share-page__goods'])
Z([[7],[3,'goodsItemStyle']])
Z([[7],[3,'isFailGoods']])
Z([[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'index']],[[2,'-'],[[7],[3,'currentIndex']],[1,3]]],[[2,'<='],[[7],[3,'index']],[[2,'+'],[[7],[3,'currentIndex']],[1,3]]]],[1,''],[1,'display: none;']])
Z([[6],[[7],[3,'goods']],[3,'absHeight']])
Z(z[6])
Z(z[0])
Z([[7],[3,'currentGoods']])
Z([[8],'imgTouch',[[8],'en',[1,'onImgTouch']]])
Z([[6],[[7],[3,'goods']],[3,'mediaOpt']])
Z([[7],[3,'screenHeight']])
Z([[7],[3,'screenWidth']])
Z(z[21])
Z([[6],[[7],[3,'goods']],[3,'alias']])
Z(z[6])
Z(z[24])
Z([[6],[[7],[3,'goods']],[3,'id']])
Z([[6],[[7],[3,'goods']],[3,'hasVideo']])
Z([[7],[3,'abTraceId']])
Z(z[6])
Z(z[0])
Z(z[0])
Z(z[0])
Z([[9],[[9],[[8],'buttonClick',[[8],'en',[1,'onBtnClick']]],[[8],'cardClick',[[8],'en',[1,'onCardClick']]]],[[8],'rectHeight',[[8],'en',[1,'onRectHeight']]]])
Z([[7],[3,'index']])
Z(z[12])
Z([[6],[[7],[3,'goods']],[3,'cardOpt']])
Z([[7],[3,'pageQuery']])
Z([[7],[3,'themeTag']])
Z([[7],[3,'isLastGoods']])
Z(z[6])
Z([3,'tips-arrow'])
Z([3,'arrow-up'])
Z([3,'24'])
Z([[7],[3,'showBlank']])
Z(z[6])
Z([[2,'&&'],[[7],[3,'sideNavOpt']],[[2,'!'],[[7],[3,'isFailGoods']]]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-2']])
Z(z[6])
Z(z[0])
Z(z[0])
Z(z[12])
Z([[9],[[8],'couponData',[[8],'en',[1,'onCouponData']]],[[8],'popShow',[[8],'en',[1,'onPopShow']]]])
Z([[7],[3,'currentIndex']])
Z([[7],[3,'sideNavOpt']])
Z([[7],[3,'positionObj']])
Z([3,'b28-15'])
Z(z[6])
Z([[7],[3,'showGuide']])
Z([1,1000])
})(__WXML_GLOBAL__.ops_cached.$gwx59_28);return __WXML_GLOBAL__.ops_cached.$gwx59_28
}
function gz$gwx59_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_29)return __WXML_GLOBAL__.ops_cached.$gwx59_29
__WXML_GLOBAL__.ops_cached.$gwx59_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'actions'])
Z([3,'_tic'])
Z([[7],[3,'showComment']])
Z(z[1])
Z([3,'actions__comment-num'])
Z(z[1])
Z([3,'_p'])
Z([[8],'tap',[[9],[[8],'en',[1,'onComment']],[[8],'et',[1,'stop']]]])
Z([3,'comment-o'])
Z([3,'16px'])
Z(z[1])
Z([[7],[3,'showThumb']])
Z(z[1])
Z([3,'actions__thumb-num'])
Z(z[1])
Z(z[6])
Z([[2,'?:'],[[6],[[7],[3,'value']],[3,'isThumb']],[1,'#ee0a24'],[1,'#969799']])
Z([[8],'tap',[[9],[[8],'en',[1,'onThumb']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'thumbName']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_29);return __WXML_GLOBAL__.ops_cached.$gwx59_29
}
function gz$gwx59_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_30)return __WXML_GLOBAL__.ops_cached.$gwx59_30
__WXML_GLOBAL__.ops_cached.$gwx59_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buyer-review'])
Z([[6],[[7],[3,'value']],[3,'isDelete']])
Z([[6],[[7],[3,'value']],[3,'content']])
Z([3,'_tic'])
Z([3,'review-imgs'])
Z([[6],[[7],[3,'value']],[3,'imgList']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_30);return __WXML_GLOBAL__.ops_cached.$gwx59_30
}
function gz$gwx59_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_31)return __WXML_GLOBAL__.ops_cached.$gwx59_31
__WXML_GLOBAL__.ops_cached.$gwx59_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[6],[[7],[3,'item']],[3,'userReBuyModel']])
Z([[6],[[7],[3,'item']],[3,'userLevelModel']])
Z([[7],[3,'shopConfig']])
Z([[6],[[7],[3,'item']],[3,'topBar']])
Z([3,'comment-content__wrapper'])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([1,false])
Z([[6],[[7],[3,'item']],[3,'imgList']])
Z([[6],[[7],[3,'item']],[3,'specification']])
Z([3,'index'])
Z([3,'beforeItem'])
Z([[6],[[7],[3,'item']],[3,'merchantReplyBefore']])
Z(z[11])
Z(z[0])
Z([3,'evaluation-card__merchant-reply'])
Z([[7],[3,'beforeItem']])
Z([[6],[[7],[3,'item']],[3,'buyerReview']])
Z(z[0])
Z([3,'evaluation-card__buyer-review'])
Z(z[18])
Z(z[11])
Z([3,'afterItem'])
Z([[6],[[7],[3,'item']],[3,'merchantReplyAfter']])
Z(z[11])
Z(z[0])
Z(z[16])
Z([[7],[3,'afterItem']])
Z(z[0])
Z([3,'_p'])
Z(z[30])
Z([[9],[[8],'thumb',[[8],'en',[1,'thumb']]],[[8],'comment',[[8],'en',[1,'comment']]]])
Z([1,true])
Z(z[33])
Z([[6],[[7],[3,'item']],[3,'actionBar']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_31);return __WXML_GLOBAL__.ops_cached.$gwx59_31
}
function gz$gwx59_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_32)return __WXML_GLOBAL__.ops_cached.$gwx59_32
__WXML_GLOBAL__.ops_cached.$gwx59_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'top-right'])
Z([1,true])
Z([3,'gooods-comment__popup'])
Z([[8],'close',[[8],'en',[1,'closePop']]])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'goods-comment__header'])
Z(z[0])
Z(z[1])
Z([[8],'tagChange',[[8],'en',[1,'tagChange']]])
Z([[7],[3,'tagIndex']])
Z([[7],[3,'tagList']])
Z([[7],[3,'hasComment']])
Z([[7],[3,'fetching']])
Z(z[0])
Z([3,'fetching'])
Z(z[16])
Z(z[0])
Z(z[1])
Z([[8],'load',[[8],'en',[1,'onLoad']]])
Z([[7],[3,'finished']])
Z([[7],[3,'finishedText']])
Z([[7],[3,'loading']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'evaluations']])
Z([3,'id'])
Z(z[0])
Z(z[1])
Z([[8],'thumbOk',[[8],'en',[1,'thumbOk']]])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[7],[3,'shopConfig']])
Z([[7],[3,'showDefaultCount']])
Z([[2,'!'],[[7],[3,'hasComment']]])
Z(z[0])
Z([3,'暂无评价'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_32);return __WXML_GLOBAL__.ops_cached.$gwx59_32
}
function gz$gwx59_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_33)return __WXML_GLOBAL__.ops_cached.$gwx59_33
__WXML_GLOBAL__.ops_cached.$gwx59_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_33);return __WXML_GLOBAL__.ops_cached.$gwx59_33
}
function gz$gwx59_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_34)return __WXML_GLOBAL__.ops_cached.$gwx59_34
__WXML_GLOBAL__.ops_cached.$gwx59_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'evaluation-summary'])
Z([[2,'&&'],[[7],[3,'showPraiseRate']],[[2,'!=='],[[7],[3,'praiseRate']],[1,0]]])
Z([3,'index'])
Z([3,'tag'])
Z([[7],[3,'tagList']])
Z([3,'tagCode'])
Z([[2,'>'],[[6],[[7],[3,'tag']],[3,'count']],[1,0]])
Z([[7],[3,'showCollapseArrow']])
Z([3,'_p'])
Z([3,'evaluation-summary__arrow'])
Z([[8],'tap',[[8],'en',[1,'toggleCollapse']]])
Z([3,'_tic'])
Z([[2,'?:'],[[7],[3,'collapse']],[1,'arrow-down'],[1,'arrow-up']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_34);return __WXML_GLOBAL__.ops_cached.$gwx59_34
}
function gz$gwx59_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_35)return __WXML_GLOBAL__.ops_cached.$gwx59_35
__WXML_GLOBAL__.ops_cached.$gwx59_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-bar__top'])
Z([[7],[3,'showCustomerReviews']])
Z([3,'top-bar__top__info__block'])
Z([[7],[3,'memberLevel']])
Z([[7],[3,'memberName']])
Z([[7],[3,'isBuyAgain']])
Z([3,'top-bar__top__desc'])
Z([[2,'==='],[[7],[3,'mode']],[1,'evaluation']])
Z([3,'item'])
Z([[7],[3,'stars']])
Z([3,'id'])
Z([3,'_tic'])
Z([3,'star-item'])
Z([[2,'?:'],[[7],[3,'item']],[1,'#ee0a24'],[1,'#dcdee0']])
Z([3,'star'])
Z([[2,'==='],[[7],[3,'mode']],[1,'comment']])
Z([3,'thumb'])
Z([[7],[3,'showDelete']])
Z(z[11])
Z([3,'_p'])
Z([3,'top-bar__top__delete'])
Z([3,'#969799'])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'$emit']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[1,'delete']]]]]])
Z([3,'delete'])
Z([3,'16px'])
Z(z[11])
Z(z[19])
Z([[2,'?:'],[[6],[[7],[3,'value']],[3,'isThumb']],[1,'#ee0a24'],[1,'#969799']])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'$emit']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[1,'thumb']]]]]])
Z([[2,'?:'],[[6],[[7],[3,'value']],[3,'isThumb']],[1,'like'],[1,'like-o']])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx59_35);return __WXML_GLOBAL__.ops_cached.$gwx59_35
}
function gz$gwx59_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_36)return __WXML_GLOBAL__.ops_cached.$gwx59_36
__WXML_GLOBAL__.ops_cached.$gwx59_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'side-nav'])
Z([[7],[3,'navStyle']])
Z([[7],[3,'promotionIcon']])
Z([3,'_p'])
Z([3,'side-nav__item'])
Z([[8],'tap',[[8],'en',[1,'onPromotionClick']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-15']])
Z([3,'_tic'])
Z(z[2])
Z([[7],[3,'rmId']])
Z([[6],[[7],[3,'opt']],[3,'showCustomerReviews']])
Z(z[3])
Z(z[4])
Z([[8],'tap',[[8],'en',[1,'onReviewsClick']]])
Z(z[6])
Z(z[7])
Z(z[9])
Z([[7],[3,'totalCount']])
Z(z[3])
Z(z[4])
Z([[8],'tap',[[8],'en',[1,'onShare']]])
Z([3,'nav-icon'])
Z(z[7])
Z([[7],[3,'showSalesman']])
Z(z[6])
Z(z[7])
Z([3,'goodsData'])
Z([1,21])
Z([[7],[3,'salesIconStyle']])
Z([1,true])
Z([1,false])
Z([3,'b28-4'])
Z([3,'goods'])
Z([1,'text-align: left;'])
Z(z[7])
Z([[2,'?:'],[[6],[[7],[3,'cloudConfig']],[3,'shareIconUrl']],[[6],[[7],[3,'cloudConfig']],[3,'shareIconUrl']],[1,'share']])
Z([3,'32'])
Z([[2,'!'],[[7],[3,'showSalesman']]])
Z(z[7])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[7],[3,'umpCouponList']])
Z([3,'promotion'])
Z([[9],[[9],[[8],'close',[[8],'en',[1,'onClosePromotion']]],[[8],'open',[[8],'en',[1,'showPromotionPop']]]],[[8],'handleShowSubscribeGuide',[[8],'en',[1,'toggleShowSubscribeGuide']]]])
Z([[7],[3,'goodsEstimatePriceData']])
Z([[7],[3,'goodsPromotion']])
Z([[6],[[7],[3,'opt']],[3,'goodsSpe']])
Z([[6],[[6],[[7],[3,'opt']],[3,'shopBaseInfo']],[3,'kdtId']])
Z([1,1])
Z([[7],[3,'promotionActivity']])
Z([[7],[3,'promotionPopShow']])
Z([[7],[3,'showEstimatePrice']])
Z([[7],[3,'showGoodsCoupon']])
Z([[7],[3,'templates']])
Z([[6],[[6],[[7],[3,'opt']],[3,'goodsBaseInfo']],[3,'alias']])
Z(z[7])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'onCloseReviews']]])
Z(z[48])
Z([[7],[3,'reviewData']])
Z([[7],[3,'showReviewsPop']])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx59_36);return __WXML_GLOBAL__.ops_cached.$gwx59_36
}
function gz$gwx59_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_37)return __WXML_GLOBAL__.ops_cached.$gwx59_37
__WXML_GLOBAL__.ops_cached.$gwx59_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'promotionIcon']],[3,'pricePreText']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_37);return __WXML_GLOBAL__.ops_cached.$gwx59_37
}
function gz$gwx59_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_38)return __WXML_GLOBAL__.ops_cached.$gwx59_38
__WXML_GLOBAL__.ops_cached.$gwx59_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comment-icon-wrapper'])
Z([3,'_tic'])
Z([3,'#fff'])
Z([[7],[3,'commentIcon']])
Z([3,'32'])
Z([[2,'>'],[[7],[3,'totalCount']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx59_38);return __WXML_GLOBAL__.ops_cached.$gwx59_38
}
function gz$gwx59_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_39)return __WXML_GLOBAL__.ops_cached.$gwx59_39
__WXML_GLOBAL__.ops_cached.$gwx59_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[7],[3,'popCustomStyle']])
Z([3,'goodsSku'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'close',[[8],'en',[1,'onHideSku']]],[[8],'preview',[[8],'en',[1,'onPreview']]]],[[8],'numChange',[[8],'en',[1,'onNumChange']]]],[[8],'selected',[[8],'en',[1,'onSkuSelected']]]],[[8],'submit',[[8],'en',[1,'doSkuSubmit']]]],[[8],'opened',[[8],'en',[1,'onSkuOpened']]]])
Z([[7],[3,'needIsSleep']])
Z([[7],[3,'showEvent']])
Z([[7],[3,'extraData']])
Z([[7],[3,'skuGoods']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'multiSkuDecision']])
Z([[7],[3,'pointsConfig']])
Z([1,false])
Z([[7],[3,'showSku']])
Z([[7],[3,'skuData']])
Z([[7],[3,'skuConfig']])
Z([[7],[3,'themeTag']])
Z([[7],[3,'zIndex']])
Z([3,'sku-price-extra'])
Z([[6],[[7],[3,'estimatePriceOpt']],[3,'show']])
Z(z[0])
Z([[7],[3,'estimatePriceOpt']])
Z([3,'sku-group-header'])
Z([[6],[[7],[3,'sellingPointOpt']],[3,'show']])
Z(z[0])
Z([[7],[3,'sellingPointOpt']])
Z([3,'sku-group-main'])
Z([[6],[[7],[3,'goodsAttributesOpt']],[3,'show']])
Z(z[0])
Z(z[1])
Z([[8],'change',[[8],'en',[1,'onPluginsChange']]])
Z([[7],[3,'goodsAttributesOpt']])
Z([[6],[[7],[3,'periodBuyOpt']],[3,'show']])
Z(z[0])
Z(z[1])
Z(z[35])
Z([[7],[3,'periodBuyOpt']])
Z([[6],[[7],[3,'ecardOpt']],[3,'show']])
Z(z[0])
Z(z[1])
Z(z[35])
Z([[7],[3,'ecardOpt']])
Z([[6],[[7],[3,'ladderGrouponOpt']],[3,'show']])
Z(z[0])
Z(z[1])
Z(z[35])
Z([[7],[3,'ladderGrouponOpt']])
Z(z[0])
Z([[6],[[7],[3,'couponIntroOpt']],[3,'show']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-8']])
Z(z[0])
Z([3,'b28-23'])
Z([[6],[[7],[3,'couponIntroOpt']],[3,'detail']])
Z(z[54])
Z(z[0])
Z([3,'b28-3'])
Z(z[54])
Z(z[0])
Z([3,'b28-16'])
Z([3,'sku-group-footer'])
Z(z[54])
Z(z[0])
Z(z[63])
Z([3,'sku-footer-info'])
Z(z[37])
Z(z[0])
Z(z[41])
Z([[6],[[7],[3,'couponTipsOpt']],[3,'show']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'visible',[[8],'en',[1,'onCouponVisible']]],[[8],'change',[[8],'en',[1,'onPluginsChange']]]])
Z([[7],[3,'couponTipsOpt']])
Z(z[54])
Z(z[0])
Z(z[60])
})(__WXML_GLOBAL__.ops_cached.$gwx59_39);return __WXML_GLOBAL__.ops_cached.$gwx59_39
}
function gz$gwx59_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_40)return __WXML_GLOBAL__.ops_cached.$gwx59_40
__WXML_GLOBAL__.ops_cached.$gwx59_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_40);return __WXML_GLOBAL__.ops_cached.$gwx59_40
}
function gz$gwx59_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_41)return __WXML_GLOBAL__.ops_cached.$gwx59_41
__WXML_GLOBAL__.ops_cached.$gwx59_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_41);return __WXML_GLOBAL__.ops_cached.$gwx59_41
}
function gz$gwx59_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_42)return __WXML_GLOBAL__.ops_cached.$gwx59_42
__WXML_GLOBAL__.ops_cached.$gwx59_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'formatedImages']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_42);return __WXML_GLOBAL__.ops_cached.$gwx59_42
}
function gz$gwx59_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_43)return __WXML_GLOBAL__.ops_cached.$gwx59_43
__WXML_GLOBAL__.ops_cached.$gwx59_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[1,'goods-btns__button'],[3,' '],[[2,'?:'],[[7],[3,'first']],[1,'button--first'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'last']],[1,'button--last'],[1,'']]])
Z([[7],[3,'disabled']])
Z([[2,'?:'],[[6],[[7],[3,'btn']],[3,'share']],[1,'share'],[1,'']])
Z([a,[1,'goods-btns__action'],z[0][2],[[2,'?:'],[[6],[[7],[3,'btn']],[3,'primary']],[1,'goods-btns__action--primary'],[1,'']],z[0][2],[[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[6],[[7],[3,'btn']],[3,'disabled']]],[1,'goods-btns__action--disabled'],[1,'']]])
Z([[2,'||'],[[7],[3,'disabled']],[[6],[[7],[3,'btn']],[3,'disabled']]])
Z([[6],[[7],[3,'btn']],[3,'style']])
Z([[2,'&&'],[[6],[[7],[3,'btn']],[3,'sub']],[[6],[[6],[[7],[3,'btn']],[3,'sub']],[3,'length']]])
Z([3,'goods-btns__big-col'])
Z([3,'mainIndex'])
Z([3,'mainItem'])
Z([[6],[[7],[3,'btn']],[3,'main']])
Z([3,'text'])
Z([3,'goods-btns_join-group'])
Z([[6],[[7],[3,'mainItem']],[3,'avatar']])
Z([[6],[[7],[3,'mainItem']],[3,'text']])
Z([[7],[3,'isUnRenderAuth']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[2,'!'],[[7],[3,'isUnRenderAuth']]]])
Z([[6],[[7],[3,'btn']],[3,'allowDeny']])
Z([[7],[3,'authTypeList']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'goods-btns__authorize'])
Z([3,'display:block;border:none;'])
Z([[8],'next',[[8],'en',[1,'handleBigButtonClick']]])
Z([[7],[3,'btn']])
Z([[7],[3,'kdtId']])
Z([[2,'==='],[[7],[3,'hasWxUnionId']],[1,false]])
Z([[7],[3,'authScene']])
Z([3,'separate'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_43);return __WXML_GLOBAL__.ops_cached.$gwx59_43
}
function gz$gwx59_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_44)return __WXML_GLOBAL__.ops_cached.$gwx59_44
__WXML_GLOBAL__.ops_cached.$gwx59_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'content']],[[6],[[7],[3,'images']],[3,'length']]])
Z([3,'review-content'])
Z([[7],[3,'content']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'review-imgs'])
Z([[8],'clickOnDisabled',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'click-img-on-disabled']]]]]])
Z([[7],[3,'disablePreview']])
Z([[7],[3,'images']])
Z([[7],[3,'skuDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_44);return __WXML_GLOBAL__.ops_cached.$gwx59_44
}
function gz$gwx59_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_45)return __WXML_GLOBAL__.ops_cached.$gwx59_45
__WXML_GLOBAL__.ops_cached.$gwx59_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'goods-video '],[[2,'?:'],[[7],[3,'isFullscreen']],[1,'goods-video--fullscreen'],[1,'']]])
Z([a,[3,'height:'],[[7],[3,'height']],[3,'; width:'],[[7],[3,'width']]])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z(z[3])
Z(z[3])
Z([a,[3,'goods-video__el video-class '],[[2,'?:'],[[7],[3,'isShowCover']],[1,'goods-video__el--hidden'],[1,'']]])
Z([1,false])
Z(z[8])
Z([3,'imgVideo'])
Z([[9],[[9],[[9],[[8],'play',[[8],'en',[1,'onPlay']]],[[8],'pause',[[8],'en',[1,'onPause']]]],[[8],'ended',[[8],'en',[1,'onEnded']]]],[[8],'timeUpdate',[[8],'en',[1,'onTimeUpdate']]]])
Z([[7],[3,'enableProgressGesture']])
Z(z[10])
Z([[7],[3,'loop']])
Z([[7],[3,'muted']])
Z([3,'contain'])
Z([1,true])
Z([[7],[3,'src']])
Z([[7],[3,'videoStyle']])
Z(z[8])
Z(z[17])
Z(z[17])
Z([[2,'||'],[[2,'!'],[[7],[3,'isStop']]],[[7],[3,'isShowControl']]])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z([a,[3,'goods-video__controls controls-class '],[[2,'?:'],[[2,'!'],[[7],[3,'showControls']]],[1,'goods-video__controls--dim'],[1,'']]])
Z([[7],[3,'controlsStyle']])
Z([[7],[3,'currentTime']])
Z([[9],[[9],[[9],[[9],[[8],'tap',[[9],[[9],[[8],'en',[1,'toggleControls']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[1,true]]]]]],[[8],'progressChange',[[8],'en',[1,'onSeek']]]],[[8],'togglePlay',[[8],'en',[1,'togglePlay']]]],[[8],'toggleMuted',[[8],'en',[1,'toggleMuted']]]],[[8],'toggleFullscreen',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'toggle-fullscreen']]]]]]])
Z([[7],[3,'duration']])
Z([[7],[3,'isFullscreen']])
Z([[7],[3,'isPlaying']])
Z([[7],[3,'isShowFullToggle']])
Z([[7],[3,'isShowPlayToggle']])
Z([[7],[3,'isShowToggle']])
Z(z[15])
Z([[7],[3,'showTime']])
Z([[7],[3,'sliderBtnClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_45);return __WXML_GLOBAL__.ops_cached.$gwx59_45
}
function gz$gwx59_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_46)return __WXML_GLOBAL__.ops_cached.$gwx59_46
__WXML_GLOBAL__.ops_cached.$gwx59_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_46);return __WXML_GLOBAL__.ops_cached.$gwx59_46
}
function gz$gwx59_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_47)return __WXML_GLOBAL__.ops_cached.$gwx59_47
__WXML_GLOBAL__.ops_cached.$gwx59_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'action-buttons'])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'custom-button'])
Z([3,'action-button action-button__first'])
Z([[8],'tap',[[8],'en',[1,'onClear']]])
Z([3,'large'])
Z([3,'warning'])
Z(z[1])
Z(z[2])
Z(z[3])
Z([3,'action-button action-button__last'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z(z[6])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_47);return __WXML_GLOBAL__.ops_cached.$gwx59_47
}
function gz$gwx59_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_48)return __WXML_GLOBAL__.ops_cached.$gwx59_48
__WXML_GLOBAL__.ops_cached.$gwx59_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'themeCSS']])
Z([[6],[[7],[3,'orderPromotions']],[3,'length']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[2,'?:'],[[7],[3,'customClass']],[[7],[3,'customClass']],[1,'long-cell']])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([1,true])
Z([3,'活动优惠'])
Z([[7],[3,'value']])
Z([3,'activity-cell-value'])
Z(z[2])
Z([[2,'!'],[[7],[3,'notUseDialog']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-13']])
Z([[7],[3,'orderPromotions']])
Z(z[2])
Z(z[3])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'rmId']])
Z([[7],[3,'showList']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_48);return __WXML_GLOBAL__.ops_cached.$gwx59_48
}
function gz$gwx59_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_49)return __WXML_GLOBAL__.ops_cached.$gwx59_49
__WXML_GLOBAL__.ops_cached.$gwx59_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'#fff'])
Z([3,'var(--main-text, #fff)'])
Z([3,'知道了'])
Z([3,'activity-dialog'])
Z([3,'var(--main-bg, #323233)'])
Z([[7],[3,'customStyle']])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onClose']]]])
Z([[7],[3,'overlayStyle']])
Z([[7],[3,'show']])
Z([1,false])
Z([[7],[3,'themeColors']])
Z([3,'活动优惠'])
Z([3,'item'])
Z([[7],[3,'formattedActs']])
Z([3,'promotionTypeName'])
Z(z[0])
Z(z[12])
Z([3,'activity-dialog__list-item'])
Z([3,'activity-dialog__list-item--value'])
Z([[6],[[7],[3,'item']],[3,'promotionTypeName']])
Z(z[0])
Z([3,'activity-dialog__tag'])
Z([1,true])
Z([3,'small'])
Z([3,'icon'])
Z([[6],[[7],[3,'item']],[3,'decrease']])
Z([[7],[3,'decreaseTotal']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_49);return __WXML_GLOBAL__.ops_cached.$gwx59_49
}
function gz$gwx59_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_50)return __WXML_GLOBAL__.ops_cached.$gwx59_50
__WXML_GLOBAL__.ops_cached.$gwx59_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([[2,'?:'],[[7],[3,'customClass']],[[7],[3,'customClass']],[1,'long-cell']])
Z([[8],'tap',[[8],'en',[1,'showCouponList']]])
Z([[2,'!'],[[7],[3,'isTTVerifyRetailScene']]])
Z([[7],[3,'title']])
Z([[7],[3,'titleWidth']])
Z([3,'coupon-title-wrap'])
Z([3,'title'])
Z([[2,'>'],[[6],[[7],[3,'chosenCoupons']],[3,'length']],[1,1]])
Z(z[1])
Z([[7],[3,'tagBackgroundColor']])
Z([3,'medium'])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_50);return __WXML_GLOBAL__.ops_cached.$gwx59_50
}
function gz$gwx59_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_51)return __WXML_GLOBAL__.ops_cached.$gwx59_51
__WXML_GLOBAL__.ops_cached.$gwx59_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[1,'t-coupon-list'],[3,' '],[[7],[3,'customClass']]])
Z([3,'t-coupon-list__exchange-bar'])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z([1,false])
Z([1,true])
Z([3,'padding: 0 12px; background-color: transparent;'])
Z([[9],[[8],'change',[[8],'en',[1,'inInputCode']]],[[8],'clear',[[8],'en',[1,'onInputClear']]]])
Z([3,'t-coupon-list__input'])
Z([1,20])
Z([[7],[3,'inputPlaceholder']])
Z([3,'color: #c8c9cc !important;'])
Z([[7],[3,'currentCode']])
Z(z[2])
Z(z[3])
Z([[6],[[7],[3,'themeColors']],[1,'ump-icon']])
Z([3,'t-coupon-list__exchange'])
Z([[8],'tap',[[8],'en',[1,'onClickExchangeButton']]])
Z([[7],[3,'isExchangeButtonDisabled']])
Z(z[6])
Z([3,'danger'])
Z(z[2])
Z(z[5])
Z([[6],[[7],[3,'themeColors']],[1,'icon']])
Z([3,'t-coupon-list__tab'])
Z([3,'tabs'])
Z([1,40])
Z([3,'t-coupon-list__nav'])
Z([3,'coupon-list-tab'])
Z(z[2])
Z(z[29])
Z([[7],[3,'enabledTitleStr']])
Z([[7],[3,'isInCouponOverWhitelist']])
Z([3,'t-coupon-list__tips'])
Z([[7],[3,'showExtraDelivery']])
Z([[2,'==='],[[7],[3,'isRecommendedCoupons']],[1,'notRecommend']])
Z(z[2])
Z(z[3])
Z([3,'customer-button t-coupon-list__tips-button'])
Z([[7],[3,'btnCustomStyle']])
Z([[8],'tap',[[8],'en',[1,'onClickRecommend']]])
Z(z[6])
Z([3,'mini'])
Z([[7],[3,'tabListCls']])
Z([3,'item'])
Z([[7],[3,'coupons']])
Z([3,'id'])
Z(z[2])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-13']])
Z(z[2])
Z(z[3])
Z([[7],[3,'chosenCoupons']])
Z([[7],[3,'themeColor']])
Z([[7],[3,'item']])
Z([[7],[3,'currency']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[8],'onChange',[[8],'en',[1,'onChangeCoupon']]])
Z([[6],[[7],[3,'themeColors']],[1,'ump-price']])
Z([[7],[3,'rmId']])
Z(z[2])
Z(z[3])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[57])
Z(z[58])
Z([3,'b28-5'])
Z(z[5])
Z(z[5])
Z(z[5])
Z(z[5])
Z([[2,'!'],[[6],[[7],[3,'coupons']],[3,'length']]])
Z(z[2])
Z(z[29])
Z([[7],[3,'disabledTitle']])
Z(z[44])
Z(z[45])
Z([[7],[3,'disabledCoupons']])
Z(z[47])
Z(z[2])
Z(z[49])
Z(z[2])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[6])
Z(z[59])
Z(z[2])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[6])
Z(z[69])
Z(z[5])
Z(z[5])
Z(z[5])
Z(z[5])
Z([[2,'!'],[[6],[[7],[3,'disabledCoupons']],[3,'length']]])
Z([[7],[3,'showCloseButton']])
Z(z[2])
Z(z[3])
Z(z[6])
Z([3,'t-coupon-list__close'])
Z([[8],'tap',[[8],'en',[1,'onClickCloseBtn']]])
Z(z[6])
Z([[2,'||'],[[7],[3,'closeButtonText']],[1,'不使用优惠券']])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx59_51);return __WXML_GLOBAL__.ops_cached.$gwx59_51
}
function gz$gwx59_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_52)return __WXML_GLOBAL__.ops_cached.$gwx59_52
__WXML_GLOBAL__.ops_cached.$gwx59_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([a,[1,'t-coupon'],[3,' '],[[2,'?:'],[[7],[3,'disabled']],[1,'t-coupon--disabled'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'noClick']],[1,'t-coupon--noClick'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[2,'<'],[[6],[[7],[3,'coupon']],[3,'id']],[1,0]])
Z([3,'t-coupon__content'])
Z([a,[3,'t-coupon__amount '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'unitDesc']]],[1,'t-coupon-chinese_desc'],[1,'']]])
Z([[7],[3,'isYuanUnit']])
Z([[2,'!'],[[7],[3,'isYuanUnit']]])
Z([3,'t-coupon__body'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[7],[3,'canCheck']]])
Z([3,'_tic'])
Z([[7],[3,'color']])
Z([3,'t-coupon__corner'])
Z([1,18])
Z([[7],[3,'chosen']])
Z([[7],[3,'cornerTag']])
Z([[7],[3,'needNum']])
Z([[6],[[7],[3,'couponLabel']],[3,'hasLabel']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'disabled']],[[6],[[7],[3,'coupon']],[3,'reason']]],[[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[2,'||'],[[6],[[7],[3,'coupon']],[3,'description']],[[7],[3,'extraDescription']]]]])
Z([[2,'&&'],[[7],[3,'disabled']],[[6],[[7],[3,'coupon']],[3,'reason']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[6],[[7],[3,'coupon']],[3,'description']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[7],[3,'extraDescription']]])
})(__WXML_GLOBAL__.ops_cached.$gwx59_52);return __WXML_GLOBAL__.ops_cached.$gwx59_52
}
function gz$gwx59_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_53)return __WXML_GLOBAL__.ops_cached.$gwx59_53
__WXML_GLOBAL__.ops_cached.$gwx59_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'action-sheet'])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'overlayStyle']])
Z([3,'bottom'])
Z([1,true])
Z(z[8])
Z([[7],[3,'show']])
Z([3,'action-sheet__title'])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[7],[3,'showClose']])
Z(z[1])
Z(z[2])
Z([3,'action-sheet__close'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'cross'])
Z([[2,'||'],[[7],[3,'buttonText']],[[7],[3,'useBottomSlot']]])
Z([3,'action-sheet__bottom'])
Z([[7],[3,'useBottomSlot']])
Z(z[7])
Z(z[1])
Z(z[2])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([3,'action-sheet__button'])
Z([[8],'tap',[[8],'en',[1,'onConfirm']]])
Z(z[8])
Z([3,'large'])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_53);return __WXML_GLOBAL__.ops_cached.$gwx59_53
}
function gz$gwx59_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_54)return __WXML_GLOBAL__.ops_cached.$gwx59_54
__WXML_GLOBAL__.ops_cached.$gwx59_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'overlayStyle']])
Z([3,'coupon-list-popup'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'请选择优惠券'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b28-13']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'couponModel']],[3,'chosenCoupons']]]])
Z([[7],[3,'chosenCoupons']])
Z([[7],[3,'availableCoupons']])
Z([3,'coupon-list'])
Z([3,'couponContainer'])
Z([[9],[[8],'change',[[8],'en',[1,'onChange']]],[[8],'exchange',[[8],'en',[1,'onExchange']]]])
Z([[7],[3,'unavailableCoupons']])
Z([[7],[3,'exchanging']])
Z([[7],[3,'exchangeButtonText']])
Z([3,'coupon-list-container'])
Z([[7],[3,'isInCouponOverWhitelist']])
Z([[7],[3,'isRecommendedCoupons']])
Z([3,'coupon-list__list'])
Z([[7],[3,'rmId']])
Z([1,false])
Z(z[27])
Z([[7],[3,'showCouponListGroupType']])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([[7],[3,'themeColors']])
Z(z[9])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'clear',[[8],'en',[1,'onClear']]],[[8],'close',[[8],'en',[1,'onClose']]]])
Z(z[26])
Z([[7],[3,'buttonStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_54);return __WXML_GLOBAL__.ops_cached.$gwx59_54
}
function gz$gwx59_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_55)return __WXML_GLOBAL__.ops_cached.$gwx59_55
__WXML_GLOBAL__.ops_cached.$gwx59_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_55);return __WXML_GLOBAL__.ops_cached.$gwx59_55
}
function gz$gwx59_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_56)return __WXML_GLOBAL__.ops_cached.$gwx59_56
__WXML_GLOBAL__.ops_cached.$gwx59_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_56);return __WXML_GLOBAL__.ops_cached.$gwx59_56
}
function gz$gwx59_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_57)return __WXML_GLOBAL__.ops_cached.$gwx59_57
__WXML_GLOBAL__.ops_cached.$gwx59_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-2']]]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b28-2'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-6']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-6'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-5']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-5'])
Z([1,false])
Z(z[16])
Z(z[16])
Z(z[16])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-8']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-8'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-7']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-7'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-17']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-17'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-14']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-14'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-10']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-10'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-21']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-21'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-11']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-11'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-22']]]])
Z(z[5])
Z(z[6])
Z([3,'b28-22'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b28-0']]])
Z(z[5])
Z(z[6])
Z([3,'b28-0'])
Z(z[5])
Z([3,'van-toast'])
Z([1,true])
Z(z[5])
Z([3,'van-dialog'])
Z(z[58])
})(__WXML_GLOBAL__.ops_cached.$gwx59_57);return __WXML_GLOBAL__.ops_cached.$gwx59_57
}
function gz$gwx59_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_58)return __WXML_GLOBAL__.ops_cached.$gwx59_58
__WXML_GLOBAL__.ops_cached.$gwx59_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_58);return __WXML_GLOBAL__.ops_cached.$gwx59_58
}
__WXML_GLOBAL__.ops_set.$gwx59=z;
__WXML_GLOBAL__.ops_init.$gwx59=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/goods/@y-open/vt/dist/empty/index.wxml','./packages/goods/@y-open/vt/dist/number-keyboard/index.wxml','./packages/goods/@y-open/vt/dist/number-keyboard/key.wxml','./packages/goods/@y-open/vt/dist/uploader/index.wxml','./packages/goods/@y/cashier-tee-components/dist/captcha-pad.wxml','./packages/goods/@y/cashier-tee-components/dist/offline-pay-form.wxml','./packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.wxml','./packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml','./packages/goods/cart/index.wxml','./packages/goods/detail/index.wxml','./packages/goods/groupon/index.wxml','./packages/goods/help-cut/index.wxml','./packages/goods/lucky-draw-group/index.wxml','./packages/goods/points/index.wxml','./packages/goods/present/index.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml','./packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml','./packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.wxml','./packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.wxml','./packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.wxml','./packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.wxml','./packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.wxml','./packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.wxml','./packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.wxml','./packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.wxml','./packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml','./packages/goods/rt/external-modules-local/403e9dd0.wxml','./packages/goods/rt/external-modules-local/7bdf26e6.wxml','./packages/goods/rt/external-modules-local/c9b7702f.wxml','./packages/goods/rt/external-modules-local/ecffd3c0.wxml','./packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml','./packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml','./packages/goods/seckill/end.wxml','./packages/goods/seckill/index.wxml','./packages/goods/share/index.wxml','./packages/goods/tuan/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_n('slot')
_rz(z,oD,'name',1,e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var fE=_n('slot')
_rz(z,fE,'name',3,e,s,gg)
_(oB,fE)
var cF=_n('slot')
_(oB,cF)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx59_2()
var oH=_mz(z,'a',['bind:_init',0,'bind:close',1,'customClass',1,'data-t',2,'duration',3,'overlay',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9,'zIndex',10],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',12,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',14,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,15,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
}
var eN=_n('view')
_rz(z,eN,'class',17,e,s,gg)
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'b',['bind:_init',21,'bind:press',1,'class',2,'color',3,'data-t',4,'text',5,'type',6,'wider',7],[],fS,oR,gg)
_(cT,oV)
return cT
}
oP.wxXCkey=4
_2z(z,19,xQ,e,s,gg,oP,'key','index','text')
var bO=_v()
_(eN,bO)
if(_oz(z,29,e,s,gg)){bO.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',30,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,31,e,s,gg)){oX.wxVkey=1
var lY=_mz(z,'b',['bind:_init',32,'bind:press',1,'class',2,'data-t',3,'large',4,'text',5,'type',6],[],e,s,gg)
_(oX,lY)
}
var aZ=_mz(z,'b',['bind:_init',39,'bind:press',1,'class',2,'color',3,'customStyle',4,'data-t',5,'large',6,'loading',7,'text',8,'type',9],[],e,s,gg)
_(cW,aZ)
oX.wxXCkey=1
oX.wxXCkey=3
_(bO,cW)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(cI,eN)
oJ.wxXCkey=1
_(oH,cI)
_(r,oH)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx59_3()
var e2=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var b3=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,4,e,s,gg)){o4.wxVkey=1
var x5=_mz(z,'a',['bind:_init',5,'customClass',1],[],e,s,gg)
_(o4,x5)
}
else if(_oz(z,7,e,s,gg)){o4.wxVkey=2
}
else if(_oz(z,8,e,s,gg)){o4.wxVkey=3
}
else{o4.wxVkey=4
}
o4.wxXCkey=1
o4.wxXCkey=3
_(e2,b3)
_(r,e2)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx59_4()
var f7=_n('view')
_rz(z,f7,'class',0,e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,2,e,s,gg)){c8.wxVkey=1
var o0=_v()
_(c8,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_mz(z,'view',['bind:tap',7,'class',1,'data-t',2],[],lCB,oBB,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,10,lCB,oBB,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,11,lCB,oBB,gg)){oHB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',12,lCB,oBB,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,13,lCB,oBB,gg)){fKB.wxVkey=1
var hMB=_mz(z,'a',['bind:_init',14,'class',1,'name',2],[],lCB,oBB,gg)
_(fKB,hMB)
}
else{fKB.wxVkey=2
var oNB=_mz(z,'b',['bind:_init',17,'customClass',1],[],lCB,oBB,gg)
_(fKB,oNB)
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,19,lCB,oBB,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
fKB.wxXCkey=3
fKB.wxXCkey=3
cLB.wxXCkey=1
_(oHB,oJB)
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,20,lCB,oBB,gg)){xIB.wxVkey=1
var cOB=_mz(z,'view',['bind:tap',21,'class',1,'data-t',2],[],lCB,oBB,gg)
var oPB=_mz(z,'a',['bind:_init',24,'class',1,'name',2],[],lCB,oBB,gg)
_(cOB,oPB)
_(xIB,cOB)
}
bGB.wxXCkey=1
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
xIB.wxXCkey=3
_(aDB,eFB)
return aDB
}
o0.wxXCkey=4
_2z(z,5,cAB,e,s,gg,o0,'item','index','index')
}
var h9=_v()
_(f7,h9)
if(_oz(z,28,e,s,gg)){h9.wxVkey=1
var aRB=_mz(z,'view',['bind:tap',29,'class',1,'data-t',2],[],e,s,gg)
var tSB=_n('slot')
_(aRB,tSB)
_(h9,aRB)
var lQB=_v()
_(h9,lQB)
if(_oz(z,32,e,s,gg)){lQB.wxVkey=1
var eTB=_mz(z,'view',['bind:tap',33,'class',1,'data-t',2,'style',3],[],e,s,gg)
var oVB=_mz(z,'a',['bind:_init',37,'class',1,'name',2],[],e,s,gg)
_(eTB,oVB)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,40,e,s,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
_(lQB,eTB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
}
c8.wxXCkey=1
c8.wxXCkey=3
h9.wxXCkey=1
h9.wxXCkey=3
_(r,f7)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx59_5()
var oXB=_mz(z,'b',['bind:_init',0,'bind:before-enter',1,'bind:close',1,'closeOnClickOverlay',2,'closeable',3,'data-t',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',11,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,12,e,s,gg)){cZB.wxVkey=1
}
var h1B=_mz(z,'a',['bind:_init',13,'bind:tap',1,'block',2,'class',3,'color',4,'data-t',5,'disabled',6,'round',7,'type',8],[],e,s,gg)
_(fYB,h1B)
var o2B=_mz(z,'c',['bind:_init',22,'bind:delete',1,'bind:input',2,'data-t',3,'overlay',4,'show',5],[],e,s,gg)
_(fYB,o2B)
cZB.wxXCkey=1
_(oXB,fYB)
_(r,oXB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx59_6()
var o4B=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeOnClickOverlay',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',10,e,s,gg)
var a6B=_mz(z,'c',['accept',11,'bind:_init',1,'bind:after-read',2,'bind:delete',3,'data-t',4,'fileList',5,'maxCount',6,'previewFullImage',7,'previewImage',8,'uploadIcon',9],[],e,s,gg)
_(l5B,a6B)
var t7B=_mz(z,'a',['bind:_init',21,'bind:tap',1,'block',2,'color',3,'data-t',4,'disabled',5,'round',6,'type',7],[],e,s,gg)
_(l5B,t7B)
_(o4B,l5B)
_(r,o4B)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx59_7()
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'a',['bind:_init',1,'bind:close',1,'customClass',2,'data-t',3,'round',4,'show',5],[],e,s,gg)
var xAC=_n('slot')
_(o0B,xAC)
var oBC=_mz(z,'b',['bind:_init',7,'bind:tap',1,'block',2,'color',3,'customClass',4,'data-t',5,'round',6,'textStyle',7,'type',8],[],e,s,gg)
_(o0B,oBC)
_(b9B,o0B)
}
b9B.wxXCkey=1
b9B.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx59_8()
var cDC=_v()
_(r,cDC)
if(_oz(z,0,e,s,gg)){cDC.wxVkey=1
var hEC=_mz(z,'c',['bind:_init',1,'bind:close',1,'customClass',2,'customStyle',3,'data-t',4,'overlayStyle',5,'show',6,'zIndex',7],[],e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'class',9,e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',10,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,11,e,s,gg)){lIC.wxVkey=1
}
else{lIC.wxVkey=2
var tKC=_n('slot')
_rz(z,tKC,'name',12,e,s,gg)
_(lIC,tKC)
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,13,e,s,gg)){aJC.wxVkey=1
var eLC=_mz(z,'view',['bind:tap',14,'class',1,'data-t',2],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,17,e,s,gg)){bMC.wxVkey=1
var oNC=_n('slot')
_(bMC,oNC)
}
else{bMC.wxVkey=2
var xOC=_mz(z,'a',['bind:_init',18,'name',1],[],e,s,gg)
_(bMC,xOC)
}
bMC.wxXCkey=1
bMC.wxXCkey=3
_(aJC,eLC)
}
lIC.wxXCkey=1
aJC.wxXCkey=1
aJC.wxXCkey=3
_(oFC,oHC)
var oPC=_n('slot')
_(oFC,oPC)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,20,e,s,gg)){cGC.wxVkey=1
var fQC=_n('view')
_rz(z,fQC,'class',21,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,22,e,s,gg)){cRC.wxVkey=1
var hSC=_n('slot')
_rz(z,hSC,'name',23,e,s,gg)
_(cRC,hSC)
}
else{cRC.wxVkey=2
var oTC=_mz(z,'b',['bind:_init',24,'bind:tap',1,'block',2,'color',3,'customClass',4,'data-t',5,'plain',6,'round',7,'textStyle',8,'type',9],[],e,s,gg)
_(cRC,oTC)
}
cRC.wxXCkey=1
cRC.wxXCkey=3
_(cGC,fQC)
}
cGC.wxXCkey=1
cGC.wxXCkey=3
_(hEC,oFC)
_(cDC,hEC)
}
cDC.wxXCkey=1
cDC.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx59_9()
var oVC=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var lWC=_n('view')
_rz(z,lWC,'style',2,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,3,e,s,gg)){aXC.wxVkey=1
var tYC=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(aXC,tYC)
}
var eZC=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(lWC,eZC)
var b1C=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(lWC,b1C)
aXC.wxXCkey=1
aXC.wxXCkey=3
_(oVC,lWC)
_(r,oVC)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx59_10()
var x3C=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var o4C=_n('view')
_rz(z,o4C,'style',2,e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,3,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(f5C,c6C)
}
var h7C=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(o4C,h7C)
var o8C=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(o4C,o8C)
f5C.wxXCkey=1
f5C.wxXCkey=3
_(x3C,o4C)
_(r,x3C)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx59_11()
var o0C=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'style',2,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,3,e,s,gg)){aBD.wxVkey=1
var tCD=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(aBD,tCD)
}
var eDD=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(lAD,eDD)
var bED=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(lAD,bED)
aBD.wxXCkey=1
aBD.wxXCkey=3
_(o0C,lAD)
_(r,o0C)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx59_12()
var xGD=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oHD=_n('view')
_rz(z,oHD,'style',2,e,s,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,3,e,s,gg)){fID.wxVkey=1
var cJD=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(fID,cJD)
}
var hKD=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oHD,hKD)
var oLD=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oHD,oLD)
fID.wxXCkey=1
fID.wxXCkey=3
_(xGD,oHD)
_(r,xGD)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx59_13()
var oND=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var lOD=_n('view')
_rz(z,lOD,'style',2,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,3,e,s,gg)){aPD.wxVkey=1
var tQD=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(aPD,tQD)
}
var eRD=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(lOD,eRD)
var bSD=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(lOD,bSD)
aPD.wxXCkey=1
aPD.wxXCkey=3
_(oND,lOD)
_(r,oND)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx59_14()
var xUD=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oVD=_n('view')
_rz(z,oVD,'style',2,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,3,e,s,gg)){fWD.wxVkey=1
var cXD=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(fWD,cXD)
}
var hYD=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oVD,hYD)
var oZD=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oVD,oZD)
fWD.wxXCkey=1
fWD.wxXCkey=3
_(xUD,oVD)
_(r,xUD)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx59_15()
var o2D=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var l3D=_n('view')
_rz(z,l3D,'style',2,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,3,e,s,gg)){a4D.wxVkey=1
var t5D=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(a4D,t5D)
}
var e6D=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(l3D,e6D)
var b7D=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(l3D,b7D)
a4D.wxXCkey=1
a4D.wxXCkey=3
_(o2D,l3D)
_(r,o2D)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx59_16()
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx59_17()
var o0D=_mz(z,'c',['bind:_init',0,'bind:tap',1,'data-t',1,'useLabelSlot',2],[],e,s,gg)
var hCE=_mz(z,'view',['class',5,'slot',1],[],e,s,gg)
var cEE=_mz(z,'a',['bind:_init',7,'channel',1,'customStyle',2,'style',3],[],e,s,gg)
_(hCE,cEE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,11,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
_(o0D,hCE)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,12,e,s,gg)){fAE.wxVkey=1
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,13,e,s,gg)){cBE.wxVkey=1
var oFE=_mz(z,'b',['bind:_init',14,'class',1,'color',2,'name',3,'size',4,'slot',5],[],e,s,gg)
_(cBE,oFE)
}
fAE.wxXCkey=1
cBE.wxXCkey=1
cBE.wxXCkey=3
_(r,o0D)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx59_18()
var aHE=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'data-t',2,'overlayStyle',3,'position',4,'round',5,'show',6],[],e,s,gg)
var tIE=_v()
_(aHE,tIE)
var eJE=function(oLE,bKE,xME,gg){
var fOE=_mz(z,'b',['bind:_init',11,'bind:change',1,'channel',2,'data-t',3,'instalment',4,'selected',5,'themeColor',6],[],oLE,bKE,gg)
_(xME,fOE)
return xME
}
tIE.wxXCkey=4
_2z(z,9,eJE,e,s,gg,tIE,'channel','index','payChannel')
_(r,aHE)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx59_19()
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx59_20()
var oRE=_mz(z,'b',['bind:_init',0,'closeOnClickOverlay',1,'customClass',1,'round',2,'show',3],[],e,s,gg)
var cSE=_n('view')
_rz(z,cSE,'class',5,e,s,gg)
var oTE=_mz(z,'a',['bind:_init',6,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(cSE,oTE)
var lUE=_n('view')
_rz(z,lUE,'class',12,e,s,gg)
var aVE=_mz(z,'c',['bind:_init',13,'bind:change',1,'class',2,'data-t',3,'focus',4,'password',5,'placeholder',6,'type',7,'value',8],[],e,s,gg)
_(lUE,aVE)
var tWE=_mz(z,'d',['bind:_init',22,'bind:tap',1,'block',2,'class',3,'data-t',4,'size',5,'type',6],[],e,s,gg)
_(lUE,tWE)
_(cSE,lUE)
_(oRE,cSE)
_(r,oRE)
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx59_21()
var bYE=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeOnClickOverlay',1,'closeable',2,'customClass',3,'data-t',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var oZE=_n('view')
_rz(z,oZE,'class',11,e,s,gg)
var x1E=_mz(z,'c',['bind:_init',12,'length',1],[],e,s,gg)
_(oZE,x1E)
var o2E=_mz(z,'b',['bind:_init',14,'bind:delete',1,'bind:input',2,'data-t',3,'overlay',4,'show',5],[],e,s,gg)
_(oZE,o2E)
_(bYE,oZE)
_(r,bYE)
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx59_22()
var c4E=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var h5E=_n('view')
_rz(z,h5E,'class',2,e,s,gg)
var o6E=_mz(z,'b',['bind:_init',3,'channel',1,'customStyle',2,'scale',3,'style',4],[],e,s,gg)
_(h5E,o6E)
var c7E=_mz(z,'a',['bind:_init',8,'color',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(h5E,c7E)
_(c4E,h5E)
_(r,c4E)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx59_23()
var l9E=_v()
_(r,l9E)
if(_oz(z,0,e,s,gg)){l9E.wxVkey=1
var a0E=_mz(z,'g',['bind:_init',1,'loading',1,'row',2],[],e,s,gg)
var tAF=_n('view')
_rz(z,tAF,'class',4,e,s,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,6,e,s,gg)){eBF.wxVkey=1
var bCF=_mz(z,'c',['bind:_init',7,'bind:show-list',1,'channel',2,'data-t',3,'instalment',4],[],e,s,gg)
_(eBF,bCF)
var oDF=_mz(z,'a',['bind:_init',12,'bind:cancel',1,'bind:close',2,'bind:confirm',3,'cancelButtonText',4,'confirmButtonText',5,'data-t',6,'message',7,'show',8,'showCancelButton',9],[],e,s,gg)
_(eBF,oDF)
var xEF=_mz(z,'b',['bind:_init',22,'data-ref',1],[],e,s,gg)
_(eBF,xEF)
var oFF=_mz(z,'e',['bind:_init',24,'bind:change',1,'bind:close',2,'bind:forget',3,'bind:submit',4,'data-t',5,'login',6,'mobile',7,'show',8],[],e,s,gg)
_(eBF,oFF)
var fGF=_mz(z,'f',['bind:_init',33,'bind:close',1,'bind:forget-pass',2,'bind:full',3,'bind:update',4,'data-t',5,'height',6,'overlayStyle',7,'password',8,'show',9],[],e,s,gg)
_(eBF,fGF)
var cHF=_mz(z,'d',['bind:_init',43,'bind:change',1,'bind:close',2,'channels',3,'data-t',4,'height',5,'instalment',6,'selected',7,'show',8,'themeColor',9],[],e,s,gg)
_(eBF,cHF)
}
else{eBF.wxVkey=2
}
eBF.wxXCkey=1
eBF.wxXCkey=3
_(a0E,tAF)
_(l9E,a0E)
}
l9E.wxXCkey=1
l9E.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx59_24()
var oJF=_v()
_(r,oJF)
if(_oz(z,0,e,s,gg)){oJF.wxVkey=1
var cKF=_v()
_(oJF,cKF)
var oLF=function(aNF,lMF,tOF,gg){
var bQF=_mz(z,'view',['bind:touchstart',5,'class',1,'data-ref',2,'data-t',3],[],aNF,lMF,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,9,aNF,lMF,gg)){oRF.wxVkey=1
}
oRF.wxXCkey=1
_(tOF,bQF)
return tOF
}
cKF.wxXCkey=2
_2z(z,3,oLF,e,s,gg,cKF,'danmakuInfo','index','index')
}
oJF.wxXCkey=1
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx59_25()
var oTF=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'id',2],[],e,s,gg)
var fUF=_n('view')
_rz(z,fUF,'class',4,e,s,gg)
var hWF=_n('view')
_rz(z,hWF,'class',5,e,s,gg)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,6,e,s,gg)){oXF.wxVkey=1
var oZF=_v()
_(oXF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_mz(z,'c',['bind:_init',11,'customClass',1,'hairline',2,'plain',3],[],t3F,a2F,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,15,t3F,a2F,gg)){x7F.wxVkey=1
}
x7F.wxXCkey=1
_(e4F,o6F)
return e4F
}
oZF.wxXCkey=4
_2z(z,9,l1F,e,s,gg,oZF,'coupon','index','index')
}
var cYF=_v()
_(hWF,cYF)
if(_oz(z,16,e,s,gg)){cYF.wxVkey=1
var o8F=_v()
_(cYF,o8F)
if(_oz(z,17,e,s,gg)){o8F.wxVkey=1
}
o8F.wxXCkey=1
}
oXF.wxXCkey=1
oXF.wxXCkey=3
cYF.wxXCkey=1
_(fUF,hWF)
var f9F=_n('view')
_rz(z,f9F,'class',18,e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,19,e,s,gg)){c0F.wxVkey=1
var hAG=_n('view')
var cCG=_mz(z,'d',['_opt',20,'bind:_init',1],[],e,s,gg)
_(hAG,cCG)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,22,e,s,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
_(c0F,hAG)
}
var oDG=_v()
_(f9F,oDG)
var lEG=function(tGG,aFG,eHG,gg){
var oJG=_mz(z,'a',['bind:_init',26,'bind:btn-click',1,'btn',2,'class',3,'data-t',4,'disabled',5,'first',6,'kdtId',7,'last',8],[],tGG,aFG,gg)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,35,tGG,aFG,gg)){xKG.wxVkey=1
var oLG=_mz(z,'b',['bind:_init',36,'class',1],[],tGG,aFG,gg)
_(xKG,oLG)
}
xKG.wxXCkey=1
xKG.wxXCkey=3
_(eHG,oJG)
return eHG
}
oDG.wxXCkey=4
_2z(z,24,lEG,e,s,gg,oDG,'btn','index','key')
c0F.wxXCkey=1
c0F.wxXCkey=3
_(fUF,f9F)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,38,e,s,gg)){cVF.wxVkey=1
}
cVF.wxXCkey=1
_(oTF,fUF)
_(r,oTF)
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx59_26()
var cNG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,3,e,s,gg)){hOG.wxVkey=1
var cQG=_mz(z,'a',['bind:_init',4,'bind:time-update',1,'bind:video-pause',2,'bind:video-play',3,'bind:video-ready',4,'class',5,'controlsClass',6,'controlsStyle',7,'cover',8,'data-ref',9,'data-t',10,'enableProgressGesture',11,'height',12,'isFullScreen',13,'isShowControl',14,'isShowFullToggle',15,'isShowPlayIcon',16,'isShowPlayToggle',17,'isShowToggle',18,'isSupportBgToggle',19,'loop',20,'playIconClass',21,'showTime',22,'sliderBtnClass',23,'src',24,'videoClass',25,'videoStyle',26,'width',27],[],e,s,gg)
_(hOG,cQG)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,32,e,s,gg)){oPG.wxVkey=1
}
oPG.wxXCkey=1
}
else{hOG.wxVkey=2
var oRG=_v()
_(hOG,oRG)
if(_oz(z,34,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
}
hOG.wxXCkey=1
hOG.wxXCkey=3
_(r,cNG)
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx59_27()
var aTG=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var bWG=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var oXG=_mz(z,'a',['bind:_init',6,'color',1,'name',2],[],e,s,gg)
_(bWG,oXG)
_(aTG,bWG)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,9,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,10,e,s,gg)){eVG.wxVkey=1
var xYG=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],e,s,gg)
var oZG=_mz(z,'a',['bind:_init',14,'color',1,'name',2],[],e,s,gg)
_(xYG,oZG)
_(eVG,xYG)
}
tUG.wxXCkey=1
eVG.wxXCkey=1
eVG.wxXCkey=3
_(r,aTG)
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx59_28()
var c2G=_mz(z,'view',['bind:touchend',0,'bind:touchmove',1,'bind:touchstart',1,'class',2,'data-t',3,'style',4],[],e,s,gg)
var o4G=_mz(z,'f',['bind:_init',6,'isFromAllOrTagGoods',1,'isFromList',2,'opt',3],[],e,s,gg)
_(c2G,o4G)
var c5G=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,12,e,s,gg)){o6G.wxVkey=1
}
var t9G=_v()
_(c5G,t9G)
var e0G=function(oBH,bAH,xCH,gg){
var fEH=_mz(z,'view',['class',17,'style',1],[],oBH,bAH,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,19,oBH,bAH,gg)){cFH.wxVkey=1
}
else{cFH.wxVkey=2
var hGH=_n('view')
_rz(z,hGH,'style',20,oBH,bAH,gg)
var oHH=_mz(z,'d',['absHeight',21,'bind:_init',1,'bind:img-touch',2,'current',3,'data-t',4,'opt',5,'screenHeight',6,'screenWidth',7],[],oBH,bAH,gg)
_(hGH,oHH)
var cIH=_mz(z,'g',['absHeight',29,'alias',1,'bind:_init',2,'current',3,'goodsId',4,'hasVideo',5],[],oBH,bAH,gg)
_(hGH,cIH)
var oJH=_mz(z,'e',['abTraceId',35,'bind:_init',1,'bind:button-click',2,'bind:card-click',3,'bind:rect-height',4,'data-t',5,'index',6,'isShareTimeLineScene',7,'opt',8,'pageQuery',9,'themeTag',10],[],oBH,bAH,gg)
_(hGH,oJH)
_(cFH,hGH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
_(xCH,fEH)
return xCH
}
t9G.wxXCkey=4
_2z(z,15,e0G,e,s,gg,t9G,'goods','index','alias')
var l7G=_v()
_(c5G,l7G)
if(_oz(z,46,e,s,gg)){l7G.wxVkey=1
var lKH=_mz(z,'b',['bind:_init',47,'customClass',1,'name',2,'size',3],[],e,s,gg)
_(l7G,lKH)
}
var a8G=_v()
_(c5G,a8G)
if(_oz(z,51,e,s,gg)){a8G.wxVkey=1
}
o6G.wxXCkey=1
l7G.wxXCkey=1
l7G.wxXCkey=3
a8G.wxXCkey=1
_(c2G,c5G)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,53,e,s,gg)){h3G.wxVkey=1
var aLH=_v()
_(h3G,aLH)
if(_oz(z,54,e,s,gg)){aLH.wxVkey=1
var tMH=_mz(z,'a',['bind:_init',55,'bind:coupon-data',1,'bind:pop-show',2,'clickDisabled',3,'data-t',4,'index',5,'opt',6,'positionObj',7,'rmId',8],[],e,s,gg)
_(aLH,tMH)
}
aLH.wxXCkey=1
aLH.wxXCkey=3
}
var eNH=_mz(z,'c',['bind:_init',64,'show',1,'zIndex',2],[],e,s,gg)
_(c2G,eNH)
h3G.wxXCkey=1
h3G.wxXCkey=3
_(r,c2G)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx59_29()
var oPH=_n('view')
_rz(z,oPH,'class',0,e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,2,e,s,gg)){xQH.wxVkey=1
var fSH=_mz(z,'p',['bind:_init',3,'class',1],[],e,s,gg)
_(xQH,fSH)
var cTH=_mz(z,'a',['bind:_init',5,'catch:tap',1,'data-t',2,'name',3,'size',4],[],e,s,gg)
_(xQH,cTH)
}
var oRH=_v()
_(oPH,oRH)
if(_oz(z,11,e,s,gg)){oRH.wxVkey=1
var hUH=_mz(z,'p',['bind:_init',12,'class',1],[],e,s,gg)
_(oRH,hUH)
var oVH=_mz(z,'a',['bind:_init',14,'catch:tap',1,'color',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(oRH,oVH)
}
xQH.wxXCkey=1
xQH.wxXCkey=3
oRH.wxXCkey=1
oRH.wxXCkey=3
_(r,oPH)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx59_30()
var oXH=_n('view')
_rz(z,oXH,'class',0,e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,1,e,s,gg)){lYH.wxVkey=1
}
else{lYH.wxVkey=2
var aZH=_n('view')
var t1H=_v()
_(aZH,t1H)
if(_oz(z,2,e,s,gg)){t1H.wxVkey=1
}
var e2H=_mz(z,'a',['bind:_init',3,'class',1,'images',2],[],e,s,gg)
_(aZH,e2H)
t1H.wxXCkey=1
_(lYH,aZH)
}
lYH.wxXCkey=1
lYH.wxXCkey=3
_(r,oXH)
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx59_31()
var o4H=_n('view')
var x5H=_mz(z,'e',['bind:_init',0,'isBuyAgain',1,'member',1,'shopConfig',2,'value',3],[],e,s,gg)
_(o4H,x5H)
var o6H=_n('view')
_rz(z,o6H,'class',5,e,s,gg)
var c8H=_mz(z,'a',['bind:_init',6,'content',1,'disablePreview',2,'images',3,'skuDesc',4],[],e,s,gg)
_(o6H,c8H)
var h9H=_v()
_(o6H,h9H)
var o0H=function(oBI,cAI,lCI,gg){
var tEI=_mz(z,'d',['bind:_init',15,'class',1,'value',2],[],oBI,cAI,gg)
_(lCI,tEI)
return lCI
}
h9H.wxXCkey=4
_2z(z,13,o0H,e,s,gg,h9H,'beforeItem','index','index')
var f7H=_v()
_(o6H,f7H)
if(_oz(z,18,e,s,gg)){f7H.wxVkey=1
var eFI=_mz(z,'c',['bind:_init',19,'class',1,'value',2],[],e,s,gg)
_(f7H,eFI)
}
var bGI=_v()
_(o6H,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_mz(z,'d',['bind:_init',26,'class',1,'value',2],[],oJI,xII,gg)
_(fKI,hMI)
return fKI
}
bGI.wxXCkey=4
_2z(z,24,oHI,e,s,gg,bGI,'afterItem','index','index')
f7H.wxXCkey=1
f7H.wxXCkey=3
_(o4H,o6H)
var oNI=_mz(z,'b',['bind:_init',29,'bind:comment',1,'bind:thumb',2,'data-t',3,'showComment',4,'showThumb',5,'value',6],[],e,s,gg)
_(o4H,oNI)
_(r,o4H)
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx59_32()
var oPI=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIconPosition',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var bUI=_n('view')
_rz(z,bUI,'class',10,e,s,gg)
var xWI=_mz(z,'c',['bind:_init',11,'bind:tag-change',1,'data-t',2,'tagIndex',3,'tagList',4],[],e,s,gg)
_(bUI,xWI)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,16,e,s,gg)){oVI.wxVkey=1
}
oVI.wxXCkey=1
_(oPI,bUI)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,17,e,s,gg)){lQI.wxVkey=1
var oXI=_mz(z,'van-loading',['bind:_init',18,'class',1],[],e,s,gg)
_(lQI,oXI)
}
var aRI=_v()
_(oPI,aRI)
if(_oz(z,20,e,s,gg)){aRI.wxVkey=1
var fYI=_mz(z,'b',['bind:_init',21,'bind:load',1,'data-t',2,'finished',3,'finishedText',4,'loading',5],[],e,s,gg)
var cZI=_v()
_(fYI,cZI)
var h1I=function(c3I,o2I,o4I,gg){
var a6I=_mz(z,'e',['bind:_init',31,'bind:thumb-ok',1,'data-t',2,'item',3,'itemIndex',4,'shopConfig',5],[],c3I,o2I,gg)
_(o4I,a6I)
return o4I
}
cZI.wxXCkey=4
_2z(z,29,h1I,e,s,gg,cZI,'item','index','id')
_(aRI,fYI)
}
var tSI=_v()
_(oPI,tSI)
if(_oz(z,37,e,s,gg)){tSI.wxVkey=1
}
var eTI=_v()
_(oPI,eTI)
if(_oz(z,38,e,s,gg)){eTI.wxVkey=1
var t7I=_mz(z,'d',['bind:_init',39,'description',1],[],e,s,gg)
_(eTI,t7I)
}
lQI.wxXCkey=1
lQI.wxXCkey=3
aRI.wxXCkey=1
aRI.wxXCkey=3
tSI.wxXCkey=1
eTI.wxXCkey=1
eTI.wxXCkey=3
_(r,oPI)
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx59_33()
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx59_34()
var o0I=_n('view')
_rz(z,o0I,'class',0,e,s,gg)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,1,e,s,gg)){xAJ.wxVkey=1
}
var fCJ=_v()
_(o0I,fCJ)
var cDJ=function(oFJ,hEJ,cGJ,gg){
var lIJ=_v()
_(cGJ,lIJ)
if(_oz(z,6,oFJ,hEJ,gg)){lIJ.wxVkey=1
}
lIJ.wxXCkey=1
return cGJ
}
fCJ.wxXCkey=2
_2z(z,4,cDJ,e,s,gg,fCJ,'tag','index','tagCode')
var oBJ=_v()
_(o0I,oBJ)
if(_oz(z,7,e,s,gg)){oBJ.wxVkey=1
var aJJ=_mz(z,'view',['bind:tap',8,'class',1,'data-t',2],[],e,s,gg)
var tKJ=_mz(z,'a',['bind:_init',11,'name',1],[],e,s,gg)
_(aJJ,tKJ)
_(oBJ,aJJ)
}
xAJ.wxXCkey=1
oBJ.wxXCkey=1
oBJ.wxXCkey=3
_(r,o0I)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx59_35()
var bMJ=_n('view')
_rz(z,bMJ,'class',0,e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,1,e,s,gg)){oNJ.wxVkey=1
var xOJ=_n('view')
_rz(z,xOJ,'class',2,e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,3,e,s,gg)){oPJ.wxVkey=1
}
var fQJ=_v()
_(xOJ,fQJ)
if(_oz(z,4,e,s,gg)){fQJ.wxVkey=1
}
var cRJ=_v()
_(xOJ,cRJ)
if(_oz(z,5,e,s,gg)){cRJ.wxVkey=1
}
oPJ.wxXCkey=1
fQJ.wxXCkey=1
cRJ.wxXCkey=1
_(oNJ,xOJ)
}
var hSJ=_n('view')
_rz(z,hSJ,'class',6,e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,7,e,s,gg)){oTJ.wxVkey=1
var oVJ=_v()
_(oTJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'a',['bind:_init',11,'class',1,'color',2,'name',3],[],tYJ,aXJ,gg)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=4
_2z(z,9,lWJ,e,s,gg,oVJ,'item','index','id')
}
var cUJ=_v()
_(hSJ,cUJ)
if(_oz(z,15,e,s,gg)){cUJ.wxVkey=1
var x3J=_n('view')
_rz(z,x3J,'class',16,e,s,gg)
var o4J=_v()
_(x3J,o4J)
if(_oz(z,17,e,s,gg)){o4J.wxVkey=1
var f5J=_mz(z,'a',['bind:_init',18,'catch:tap',1,'class',2,'color',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(o4J,f5J)
}
var c6J=_mz(z,'a',['bind:_init',25,'catch:tap',1,'color',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(x3J,c6J)
o4J.wxXCkey=1
o4J.wxXCkey=3
_(cUJ,x3J)
}
oTJ.wxXCkey=1
oTJ.wxXCkey=3
cUJ.wxXCkey=1
cUJ.wxXCkey=3
_(bMJ,hSJ)
oNJ.wxXCkey=1
_(r,bMJ)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx59_36()
var o8J=_n('view')
var c9J=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,2,e,s,gg)){o0J.wxVkey=1
var aBK=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,6,e,s,gg)){tCK.wxVkey=1
var eDK=_mz(z,'b',['bind:_init',7,'promotionIcon',1,'rmId',2],[],e,s,gg)
_(tCK,eDK)
}
tCK.wxXCkey=1
tCK.wxXCkey=3
_(o0J,aBK)
}
var lAK=_v()
_(c9J,lAK)
if(_oz(z,10,e,s,gg)){lAK.wxVkey=1
var bEK=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,14,e,s,gg)){oFK.wxVkey=1
var xGK=_mz(z,'a',['bind:_init',15,'rmId',1,'totalCount',2],[],e,s,gg)
_(oFK,xGK)
}
oFK.wxXCkey=1
oFK.wxXCkey=3
_(lAK,bEK)
}
var oHK=_mz(z,'view',['bind:tap',18,'class',1,'data-t',2],[],e,s,gg)
var cJK=_n('view')
_rz(z,cJK,'class',21,e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,23,e,s,gg)){hKK.wxVkey=1
var oLK=_v()
_(hKK,oLK)
if(_oz(z,24,e,s,gg)){oLK.wxVkey=1
var cMK=_mz(z,'c',['bind:_init',25,'getShareOpportunity',1,'guideBindSourceType',2,'iconStyle',3,'isShareStyle',4,'needBindRelation',5,'rmId',6,'scenes',7,'style',8],[],e,s,gg)
_(oLK,cMK)
}
oLK.wxXCkey=1
oLK.wxXCkey=3
}
else{hKK.wxVkey=2
var oNK=_mz(z,'e',['bind:_init',34,'name',1,'size',2],[],e,s,gg)
_(hKK,oNK)
}
hKK.wxXCkey=1
hKK.wxXCkey=3
hKK.wxXCkey=3
_(oHK,cJK)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,37,e,s,gg)){fIK.wxVkey=1
}
fIK.wxXCkey=1
_(c9J,oHK)
o0J.wxXCkey=1
o0J.wxXCkey=3
lAK.wxXCkey=1
lAK.wxXCkey=3
_(o8J,c9J)
var lOK=_mz(z,'d',['bind:_init',38,'bind:close',1,'bind:handleShowSubscribeGuide',2,'bind:open',3,'couponList',4,'data-ref',5,'data-t',6,'goodsEstimatePriceData',7,'goodsPromotion',8,'goodsSpe',9,'kdtId',10,'panelSource',11,'promotionActivity',12,'show',13,'showEstimatePrice',14,'showGoodsCoupon',15,'templates',16],[],e,s,gg)
_(o8J,lOK)
var aPK=_mz(z,'f',['alias',55,'bind:_init',1,'bind:close',2,'data-t',3,'kdtId',4,'reviewData',5,'show',6,'totalCount',7],[],e,s,gg)
_(o8J,aPK)
_(r,o8J)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx59_37()
var eRK=_v()
_(r,eRK)
if(_oz(z,0,e,s,gg)){eRK.wxVkey=1
}
eRK.wxXCkey=1
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx59_38()
var oTK=_n('view')
_rz(z,oTK,'class',0,e,s,gg)
var oVK=_mz(z,'a',['bind:_init',1,'color',1,'name',2,'size',3],[],e,s,gg)
_(oTK,oVK)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,5,e,s,gg)){xUK.wxVkey=1
}
xUK.wxXCkey=1
_(r,oTK)
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx59_39()
var cXK=_mz(z,'f',['bind:_init',0,'bind:close',1,'bind:num-change',1,'bind:opened',2,'bind:preview',3,'bind:selected',4,'bind:submit',5,'customStyle',6,'data-ref',7,'data-t',8,'enterIsSleep',9,'event',10,'extraData',11,'goods',12,'kdtId',13,'multiSkuDecision',14,'pointsConfig',15,'popCloseClear',16,'show',17,'sku',18,'skuConfig',19,'themeTag',20,'zIndex',21],[],e,s,gg)
var hYK=_n('view')
_rz(z,hYK,'slot',23,e,s,gg)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,24,e,s,gg)){oZK.wxVkey=1
var c1K=_mz(z,'n',['bind:_init',25,'opt',1],[],e,s,gg)
_(oZK,c1K)
}
oZK.wxXCkey=1
oZK.wxXCkey=3
_(cXK,hYK)
var o2K=_n('view')
_rz(z,o2K,'slot',27,e,s,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,28,e,s,gg)){l3K.wxVkey=1
var a4K=_mz(z,'m',['bind:_init',29,'opt',1],[],e,s,gg)
_(l3K,a4K)
}
l3K.wxXCkey=1
l3K.wxXCkey=3
_(cXK,o2K)
var t5K=_n('view')
_rz(z,t5K,'slot',31,e,s,gg)
var e6K=_v()
_(t5K,e6K)
if(_oz(z,32,e,s,gg)){e6K.wxVkey=1
var hCL=_mz(z,'g',['bind:_init',33,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(e6K,hCL)
}
var b7K=_v()
_(t5K,b7K)
if(_oz(z,37,e,s,gg)){b7K.wxVkey=1
var oDL=_mz(z,'h',['bind:_init',38,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(b7K,oDL)
}
var o8K=_v()
_(t5K,o8K)
if(_oz(z,42,e,s,gg)){o8K.wxVkey=1
var cEL=_mz(z,'j',['bind:_init',43,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(o8K,cEL)
}
var x9K=_v()
_(t5K,x9K)
if(_oz(z,47,e,s,gg)){x9K.wxVkey=1
var oFL=_mz(z,'k',['bind:_init',48,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(x9K,oFL)
}
var o0K=_v()
_(t5K,o0K)
if(_oz(z,53,e,s,gg)){o0K.wxVkey=1
var lGL=_v()
_(o0K,lGL)
if(_oz(z,54,e,s,gg)){lGL.wxVkey=1
var aHL=_mz(z,'e',['bind:_init',55,'rmId',1,'skuCouponIntroDetail',2],[],e,s,gg)
_(lGL,aHL)
}
lGL.wxXCkey=1
lGL.wxXCkey=3
}
var fAL=_v()
_(t5K,fAL)
if(_oz(z,58,e,s,gg)){fAL.wxVkey=1
var tIL=_mz(z,'a',['bind:_init',59,'rmId',1],[],e,s,gg)
_(fAL,tIL)
}
var cBL=_v()
_(t5K,cBL)
if(_oz(z,61,e,s,gg)){cBL.wxVkey=1
var eJL=_mz(z,'b',['bind:_init',62,'rmId',1],[],e,s,gg)
_(cBL,eJL)
}
e6K.wxXCkey=1
e6K.wxXCkey=3
b7K.wxXCkey=1
b7K.wxXCkey=3
o8K.wxXCkey=1
o8K.wxXCkey=3
x9K.wxXCkey=1
x9K.wxXCkey=3
o0K.wxXCkey=1
o0K.wxXCkey=3
fAL.wxXCkey=1
fAL.wxXCkey=3
cBL.wxXCkey=1
cBL.wxXCkey=3
_(cXK,t5K)
var bKL=_n('view')
_rz(z,bKL,'slot',64,e,s,gg)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,65,e,s,gg)){oLL.wxVkey=1
var xML=_mz(z,'c',['bind:_init',66,'rmId',1],[],e,s,gg)
_(oLL,xML)
}
oLL.wxXCkey=1
oLL.wxXCkey=3
_(cXK,bKL)
var oNL=_n('view')
_rz(z,oNL,'slot',68,e,s,gg)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,69,e,s,gg)){fOL.wxVkey=1
var oRL=_mz(z,'i',['bind:_init',70,'opt',1],[],e,s,gg)
_(fOL,oRL)
}
var cPL=_v()
_(oNL,cPL)
if(_oz(z,72,e,s,gg)){cPL.wxVkey=1
var cSL=_mz(z,'l',['bind:_init',73,'bind:change',1,'bind:visible',2,'data-t',3,'opt',4],[],e,s,gg)
_(cPL,cSL)
}
var hQL=_v()
_(oNL,hQL)
if(_oz(z,78,e,s,gg)){hQL.wxVkey=1
var oTL=_mz(z,'d',['bind:_init',79,'rmId',1],[],e,s,gg)
_(hQL,oTL)
}
fOL.wxXCkey=1
fOL.wxXCkey=3
cPL.wxXCkey=1
cPL.wxXCkey=3
hQL.wxXCkey=1
hQL.wxXCkey=3
_(cXK,oNL)
_(r,cXK)
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx59_40()
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx59_41()
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx59_42()
var eXL=_v()
_(r,eXL)
if(_oz(z,0,e,s,gg)){eXL.wxVkey=1
}
eXL.wxXCkey=1
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx59_43()
var oZL=_mz(z,'button',['class',0,'disabled',1,'openType',1],[],e,s,gg)
var f3L=_mz(z,'view',['class',3,'disabled',1,'style',2],[],e,s,gg)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,6,e,s,gg)){c4L.wxVkey=1
}
var h5L=_n('view')
_rz(z,h5L,'class',7,e,s,gg)
var o6L=_n('slot')
_(h5L,o6L)
var c7L=_v()
_(h5L,c7L)
var o8L=function(a0L,l9L,tAM,gg){
var bCM=_n('view')
_rz(z,bCM,'class',12,a0L,l9L,gg)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,13,a0L,l9L,gg)){oDM.wxVkey=1
}
var xEM=_v()
_(bCM,xEM)
if(_oz(z,14,a0L,l9L,gg)){xEM.wxVkey=1
}
oDM.wxXCkey=1
xEM.wxXCkey=1
_(tAM,bCM)
return tAM
}
c7L.wxXCkey=2
_2z(z,10,o8L,e,s,gg,c7L,'mainItem','mainIndex','text')
_(f3L,h5L)
c4L.wxXCkey=1
_(oZL,f3L)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,15,e,s,gg)){x1L.wxVkey=1
}
var o2L=_v()
_(oZL,o2L)
if(_oz(z,16,e,s,gg)){o2L.wxVkey=1
var oFM=_mz(z,'a',['allowDeny',17,'authTypeList',1,'bind:_init',2,'bind:next',3,'class',4,'customStyle',5,'data-t',6,'dataset',7,'kdtId',8,'needGetUnionId',9,'scene',10,'type',11],[],e,s,gg)
_(o2L,oFM)
}
x1L.wxXCkey=1
o2L.wxXCkey=1
o2L.wxXCkey=3
_(r,oZL)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx59_44()
var cHM=_v()
_(r,cHM)
if(_oz(z,0,e,s,gg)){cHM.wxVkey=1
var hIM=_n('view')
_rz(z,hIM,'class',1,e,s,gg)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,2,e,s,gg)){oJM.wxVkey=1
}
var oLM=_mz(z,'a',['bind:_init',3,'bind:click-on-disabled',1,'class',2,'data-t',3,'disablePreview',4,'images',5],[],e,s,gg)
_(hIM,oLM)
var cKM=_v()
_(hIM,cKM)
if(_oz(z,9,e,s,gg)){cKM.wxVkey=1
}
oJM.wxXCkey=1
cKM.wxXCkey=1
_(cHM,hIM)
}
cHM.wxXCkey=1
cHM.wxXCkey=3
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx59_45()
var aNM=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var ePM=_mz(z,'b',['bind:_init',2,'bind:ended',1,'bind:pause',2,'bind:play',3,'bind:timeUpdate',4,'class',5,'controls',6,'customCache',7,'data-ref',8,'data-t',9,'enableProgressGesture',10,'id',11,'loop',12,'muted',13,'objectFit',14,'playsinline',15,'src',16,'style',17,'vslideGestureInFullscreen',18,'webkitPlaysinline',19,'x5Playsinline',20],[],e,s,gg)
_(aNM,ePM)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,23,e,s,gg)){tOM.wxVkey=1
var bQM=_mz(z,'a',['bind:_init',24,'bind:progress-change',1,'bind:toggle-fullscreen',2,'bind:toggle-muted',3,'bind:toggle-play',4,'catch:tap',5,'class',6,'controlsStyle',7,'currentTime',8,'data-t',9,'duration',10,'isFullscreen',11,'isPlaying',12,'isShowFullToggle',13,'isShowPlayToggle',14,'isShowToggle',15,'muted',16,'showTime',17,'sliderBtnClass',18],[],e,s,gg)
_(tOM,bQM)
}
tOM.wxXCkey=1
tOM.wxXCkey=3
_(r,aNM)
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx59_46()
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx59_47()
var oTM=_n('view')
_rz(z,oTM,'class',0,e,s,gg)
var fUM=_mz(z,'a',['bind:_init',1,'bind:tap',1,'class',2,'customClass',3,'data-t',4,'size',5,'type',6],[],e,s,gg)
_(oTM,fUM)
var cVM=_mz(z,'a',['bind:_init',8,'bind:tap',1,'class',2,'customClass',3,'data-t',4,'size',5,'type',6],[],e,s,gg)
_(oTM,cVM)
_(r,oTM)
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx59_48()
var oXM=_n('view')
_rz(z,oXM,'style',0,e,s,gg)
var cYM=_v()
_(oXM,cYM)
if(_oz(z,1,e,s,gg)){cYM.wxVkey=1
var l1M=_mz(z,'b',['bind:_init',2,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'value',7,'valueClass',8],[],e,s,gg)
_(cYM,l1M)
}
var oZM=_v()
_(oXM,oZM)
if(_oz(z,12,e,s,gg)){oZM.wxVkey=1
var a2M=_v()
_(oZM,a2M)
if(_oz(z,13,e,s,gg)){a2M.wxVkey=1
var t3M=_mz(z,'a',['activities',14,'bind:_init',1,'bind:close',2,'customStyle',3,'data-t',4,'rmId',5,'show',6,'themeColors',7],[],e,s,gg)
_(a2M,t3M)
}
a2M.wxXCkey=1
a2M.wxXCkey=3
}
cYM.wxXCkey=1
cYM.wxXCkey=3
oZM.wxXCkey=1
oZM.wxXCkey=3
_(r,oXM)
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx59_49()
var b5M=_mz(z,'a',['bind:_init',0,'bind:close',1,'bind:confirm',1,'bodyBackgroundColor',2,'btnTextColor',3,'buttonText',4,'class',5,'color',6,'customStyle',7,'data-t',8,'overlayStyle',9,'show',10,'showClose',11,'themeColors',12,'title',13],[],e,s,gg)
var x7M=_v()
_(b5M,x7M)
var o8M=function(c0M,f9M,hAN,gg){
var cCN=_mz(z,'b',['bind:_init',18,'border',1,'class',2,'valueClass',3],[],c0M,f9M,gg)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,22,c0M,f9M,gg)){oDN.wxVkey=1
var aFN=_mz(z,'c',['bind:_init',23,'customClass',1,'round',2,'size',3,'slot',4],[],c0M,f9M,gg)
_(oDN,aFN)
}
var lEN=_v()
_(cCN,lEN)
if(_oz(z,28,c0M,f9M,gg)){lEN.wxVkey=1
}
oDN.wxXCkey=1
oDN.wxXCkey=3
lEN.wxXCkey=1
_(hAN,cCN)
return hAN
}
x7M.wxXCkey=4
_2z(z,16,o8M,e,s,gg,x7M,'item','index','promotionTypeName')
var o6M=_v()
_(b5M,o6M)
if(_oz(z,29,e,s,gg)){o6M.wxVkey=1
}
o6M.wxXCkey=1
_(r,b5M)
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx59_50()
var eHN=_n('view')
var bIN=_v()
_(eHN,bIN)
if(_oz(z,0,e,s,gg)){bIN.wxVkey=1
var oJN=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'center',3,'customClass',4,'data-t',5,'isLink',6,'title',7,'titleWidth',8],[],e,s,gg)
var xKN=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,12,e,s,gg)){oLN.wxVkey=1
var fMN=_mz(z,'b',['bind:_init',13,'color',1,'size',2,'textColor',3],[],e,s,gg)
_(oLN,fMN)
}
oLN.wxXCkey=1
oLN.wxXCkey=3
_(oJN,xKN)
_(bIN,oJN)
}
var cNN=_n('slot')
_(eHN,cNN)
bIN.wxXCkey=1
bIN.wxXCkey=3
_(r,eHN)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx59_51()
var oPN=_n('view')
_rz(z,oPN,'class',0,e,s,gg)
var oRN=_n('view')
_rz(z,oRN,'class',1,e,s,gg)
var lSN=_mz(z,'c',['bind:_init',2,'bind:change',1,'bind:clear',2,'border',3,'clearable',4,'customStyle',5,'data-t',6,'inputClass',7,'maxlength',8,'placeholder',9,'placeholderStyle',10,'value',11],[],e,s,gg)
_(oRN,lSN)
var aTN=_mz(z,'d',['bind:_init',14,'bind:tap',1,'color',2,'customClass',3,'data-t',4,'disabled',5,'plain',6,'type',7],[],e,s,gg)
_(oRN,aTN)
_(oPN,oRN)
var tUN=_mz(z,'f',['bind:_init',22,'border',1,'color',2,'customClass',3,'data-ref',4,'lineWidth',5,'navClass',6,'pid',7],[],e,s,gg)
var eVN=_mz(z,'e',['bind:_init',30,'pid',1,'title',2],[],e,s,gg)
var bWN=_v()
_(eVN,bWN)
if(_oz(z,33,e,s,gg)){bWN.wxVkey=1
var oXN=_n('view')
_rz(z,oXN,'class',34,e,s,gg)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,35,e,s,gg)){xYN.wxVkey=1
}
var oZN=_v()
_(oXN,oZN)
if(_oz(z,36,e,s,gg)){oZN.wxVkey=1
var f1N=_mz(z,'d',['bind:_init',37,'bind:tap',1,'customClass',2,'customStyle',3,'data-t',4,'round',5,'size',6],[],e,s,gg)
_(oZN,f1N)
}
xYN.wxXCkey=1
oZN.wxXCkey=1
oZN.wxXCkey=3
_(bWN,oXN)
}
var c2N=_n('view')
_rz(z,c2N,'class',44,e,s,gg)
var o4N=_v()
_(c2N,o4N)
var c5N=function(l7N,o6N,a8N,gg){
var e0N=_v()
_(a8N,e0N)
if(_oz(z,49,l7N,o6N,gg)){e0N.wxVkey=1
var bAO=_mz(z,'a',['bind:_init',50,'bind:onChange',1,'chosenCoupons',2,'color',3,'coupon',4,'currency',5,'data-index',6,'data-t',7,'priceColor',8,'rmId',9],[],l7N,o6N,gg)
_(e0N,bAO)
var oBO=_mz(z,'b',['bind:_init',60,'bind:onChange',1,'chosenCoupons',2,'color',3,'coupon',4,'currency',5,'data-index',6,'data-t',7,'priceColor',8,'rmId',9,'showGoodsShowcase',10,'showGoodsWish',11,'showMakeupOrder',12,'showVisitGift',13],[],l7N,o6N,gg)
_(e0N,oBO)
}
e0N.wxXCkey=1
e0N.wxXCkey=3
return a8N
}
o4N.wxXCkey=4
_2z(z,46,c5N,e,s,gg,o4N,'item','index','id')
var h3N=_v()
_(c2N,h3N)
if(_oz(z,74,e,s,gg)){h3N.wxVkey=1
}
h3N.wxXCkey=1
_(eVN,c2N)
bWN.wxXCkey=1
bWN.wxXCkey=3
_(tUN,eVN)
var xCO=_mz(z,'e',['bind:_init',75,'pid',1,'title',2],[],e,s,gg)
var oDO=_n('view')
_rz(z,oDO,'class',78,e,s,gg)
var cFO=_v()
_(oDO,cFO)
var hGO=function(cIO,oHO,oJO,gg){
var aLO=_v()
_(oJO,aLO)
if(_oz(z,83,cIO,oHO,gg)){aLO.wxVkey=1
var tMO=_mz(z,'a',['bind:_init',84,'color',1,'coupon',2,'currency',3,'disabled',4,'rmId',5],[],cIO,oHO,gg)
_(aLO,tMO)
var eNO=_mz(z,'b',['bind:_init',90,'color',1,'coupon',2,'currency',3,'disabled',4,'rmId',5,'showGoodsShowcase',6,'showGoodsWish',7,'showMakeupOrder',8,'showVisitGift',9],[],cIO,oHO,gg)
_(aLO,eNO)
}
aLO.wxXCkey=1
aLO.wxXCkey=3
return oJO
}
cFO.wxXCkey=4
_2z(z,80,hGO,e,s,gg,cFO,'item','index','id')
var fEO=_v()
_(oDO,fEO)
if(_oz(z,100,e,s,gg)){fEO.wxVkey=1
}
fEO.wxXCkey=1
_(xCO,oDO)
_(tUN,xCO)
_(oPN,tUN)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,101,e,s,gg)){cQN.wxVkey=1
var bOO=_mz(z,'d',['bind:_init',102,'bind:tap',1,'block',2,'class',3,'data-t',4,'round',5,'text',6,'type',7],[],e,s,gg)
_(cQN,bOO)
}
cQN.wxXCkey=1
cQN.wxXCkey=3
_(r,oPN)
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx59_52()
var xQO=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,3,e,s,gg)){oRO.wxVkey=1
}
var cWO=_n('view')
_rz(z,cWO,'class',4,e,s,gg)
var aZO=_n('view')
_rz(z,aZO,'class',5,e,s,gg)
var t1O=_v()
_(aZO,t1O)
if(_oz(z,6,e,s,gg)){t1O.wxVkey=1
}
var e2O=_v()
_(aZO,e2O)
if(_oz(z,7,e,s,gg)){e2O.wxVkey=1
}
t1O.wxXCkey=1
e2O.wxXCkey=1
_(cWO,aZO)
var b3O=_n('view')
_rz(z,b3O,'class',8,e,s,gg)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,9,e,s,gg)){o4O.wxVkey=1
var o6O=_mz(z,'a',['bind:_init',10,'checkedColor',1,'class',2,'size',3,'value',4],[],e,s,gg)
_(o4O,o6O)
}
var x5O=_v()
_(b3O,x5O)
if(_oz(z,15,e,s,gg)){x5O.wxVkey=1
}
o4O.wxXCkey=1
o4O.wxXCkey=3
x5O.wxXCkey=1
_(cWO,b3O)
var oXO=_v()
_(cWO,oXO)
if(_oz(z,16,e,s,gg)){oXO.wxVkey=1
}
var lYO=_v()
_(cWO,lYO)
if(_oz(z,17,e,s,gg)){lYO.wxVkey=1
}
oXO.wxXCkey=1
lYO.wxXCkey=1
_(xQO,cWO)
var fSO=_v()
_(xQO,fSO)
if(_oz(z,18,e,s,gg)){fSO.wxVkey=1
}
var cTO=_v()
_(xQO,cTO)
if(_oz(z,19,e,s,gg)){cTO.wxVkey=1
}
var hUO=_v()
_(xQO,hUO)
if(_oz(z,20,e,s,gg)){hUO.wxVkey=1
}
var oVO=_v()
_(xQO,oVO)
if(_oz(z,21,e,s,gg)){oVO.wxVkey=1
}
oRO.wxXCkey=1
fSO.wxXCkey=1
cTO.wxXCkey=1
hUO.wxXCkey=1
oVO.wxXCkey=1
_(r,xQO)
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx59_53()
var c8O=_v()
_(r,c8O)
if(_oz(z,0,e,s,gg)){c8O.wxVkey=1
var h9O=_mz(z,'b',['bind:_init',1,'bind:close',1,'class',2,'customStyle',3,'data-t',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var cAP=_n('view')
_rz(z,cAP,'class',11,e,s,gg)
var oBP=_v()
_(cAP,oBP)
if(_oz(z,12,e,s,gg)){oBP.wxVkey=1
}
else{oBP.wxVkey=2
var aDP=_n('slot')
_rz(z,aDP,'name',13,e,s,gg)
_(oBP,aDP)
}
var lCP=_v()
_(cAP,lCP)
if(_oz(z,14,e,s,gg)){lCP.wxVkey=1
var tEP=_mz(z,'c',['bind:_init',15,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(lCP,tEP)
}
oBP.wxXCkey=1
lCP.wxXCkey=1
lCP.wxXCkey=3
_(h9O,cAP)
var eFP=_n('slot')
_(h9O,eFP)
var o0O=_v()
_(h9O,o0O)
if(_oz(z,20,e,s,gg)){o0O.wxVkey=1
var bGP=_n('view')
_rz(z,bGP,'class',21,e,s,gg)
var oHP=_v()
_(bGP,oHP)
if(_oz(z,22,e,s,gg)){oHP.wxVkey=1
var xIP=_n('slot')
_rz(z,xIP,'name',23,e,s,gg)
_(oHP,xIP)
}
else{oHP.wxVkey=2
var oJP=_mz(z,'a',['bind:_init',24,'bind:tap',1,'color',2,'customClass',3,'data-t',4,'round',5,'size',6,'type',7],[],e,s,gg)
_(oHP,oJP)
}
oHP.wxXCkey=1
oHP.wxXCkey=3
_(o0O,bGP)
}
o0O.wxXCkey=1
o0O.wxXCkey=3
_(c8O,h9O)
}
c8O.wxXCkey=1
c8O.wxXCkey=3
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx59_54()
var cLP=_mz(z,'c',['bind:_init',0,'bind:close',1,'customStyle',1,'data-t',2,'overlayStyle',3,'popupClass',4,'show',5,'showClose',6,'title',7],[],e,s,gg)
var hMP=_v()
_(cLP,hMP)
if(_oz(z,9,e,s,gg)){hMP.wxVkey=1
var cOP=_mz(z,'b',['bind:_init',10,'bind:change',1,'bind:exchange',2,'canCouponOverlying',3,'chosenCoupons',4,'coupons',5,'customClass',6,'data-ref',7,'data-t',8,'disabledCoupons',9,'exchangeButtonLoading',10,'exchangeButtonText',11,'id',12,'isInCouponOverWhitelist',13,'isRecommendedCoupons',14,'listClass',15,'rmId',16,'showCloseButton',17,'showCount',18,'showCouponListGroupType',19,'themeColor',20,'themeColors',21],[],e,s,gg)
_(hMP,cOP)
}
var oNP=_v()
_(cLP,oNP)
if(_oz(z,32,e,s,gg)){oNP.wxVkey=1
var oPP=_mz(z,'a',['bind:_init',33,'bind:clear',1,'bind:close',2,'data-t',3,'rmId',4,'style',5],[],e,s,gg)
_(oNP,oPP)
}
hMP.wxXCkey=1
hMP.wxXCkey=3
oNP.wxXCkey=1
oNP.wxXCkey=3
_(r,cLP)
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx59_55()
var aRP=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var tSP=_n('view')
_rz(z,tSP,'style',2,e,s,gg)
var eTP=_v()
_(tSP,eTP)
if(_oz(z,3,e,s,gg)){eTP.wxVkey=1
var bUP=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(eTP,bUP)
}
var oVP=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(tSP,oVP)
var xWP=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(tSP,xWP)
eTP.wxXCkey=1
eTP.wxXCkey=3
_(aRP,tSP)
_(r,aRP)
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx59_56()
var fYP=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var cZP=_n('view')
_rz(z,cZP,'style',2,e,s,gg)
var h1P=_v()
_(cZP,h1P)
if(_oz(z,3,e,s,gg)){h1P.wxVkey=1
var o2P=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(h1P,o2P)
}
var c3P=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(cZP,c3P)
var o4P=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(cZP,o4P)
h1P.wxXCkey=1
h1P.wxXCkey=3
_(fYP,cZP)
_(r,fYP)
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx59_57()
var a6P=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var t7P=_n('view')
_rz(z,t7P,'style',2,e,s,gg)
var e8P=_n('view')
_rz(z,e8P,'class',3,e,s,gg)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,4,e,s,gg)){b9P.wxVkey=1
var tKQ=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(b9P,tKQ)
}
var o0P=_v()
_(e8P,o0P)
if(_oz(z,8,e,s,gg)){o0P.wxVkey=1
var eLQ=_mz(z,'b',['bind:_init',9,'nr',1,'rmId',2],[],e,s,gg)
_(o0P,eLQ)
}
var xAQ=_v()
_(e8P,xAQ)
if(_oz(z,12,e,s,gg)){xAQ.wxVkey=1
var bMQ=_mz(z,'c',['bind:_init',13,'nr',1,'rmId',2,'showGoodsShowcase',3,'showGoodsWish',4,'showMakeupOrder',5,'showVisitGift',6],[],e,s,gg)
_(xAQ,bMQ)
}
var oBQ=_v()
_(e8P,oBQ)
if(_oz(z,20,e,s,gg)){oBQ.wxVkey=1
var oNQ=_mz(z,'d',['bind:_init',21,'nr',1,'rmId',2],[],e,s,gg)
_(oBQ,oNQ)
}
var fCQ=_v()
_(e8P,fCQ)
if(_oz(z,24,e,s,gg)){fCQ.wxVkey=1
var xOQ=_mz(z,'e',['bind:_init',25,'nr',1,'rmId',2],[],e,s,gg)
_(fCQ,xOQ)
}
var cDQ=_v()
_(e8P,cDQ)
if(_oz(z,28,e,s,gg)){cDQ.wxVkey=1
var oPQ=_mz(z,'f',['bind:_init',29,'nr',1,'rmId',2],[],e,s,gg)
_(cDQ,oPQ)
}
var hEQ=_v()
_(e8P,hEQ)
if(_oz(z,32,e,s,gg)){hEQ.wxVkey=1
var fQQ=_mz(z,'g',['bind:_init',33,'nr',1,'rmId',2],[],e,s,gg)
_(hEQ,fQQ)
}
var oFQ=_v()
_(e8P,oFQ)
if(_oz(z,36,e,s,gg)){oFQ.wxVkey=1
var cRQ=_mz(z,'h',['bind:_init',37,'nr',1,'rmId',2],[],e,s,gg)
_(oFQ,cRQ)
}
var cGQ=_v()
_(e8P,cGQ)
if(_oz(z,40,e,s,gg)){cGQ.wxVkey=1
var hSQ=_mz(z,'i',['bind:_init',41,'nr',1,'rmId',2],[],e,s,gg)
_(cGQ,hSQ)
}
var oHQ=_v()
_(e8P,oHQ)
if(_oz(z,44,e,s,gg)){oHQ.wxVkey=1
var oTQ=_mz(z,'j',['bind:_init',45,'nr',1,'rmId',2],[],e,s,gg)
_(oHQ,oTQ)
}
var lIQ=_v()
_(e8P,lIQ)
if(_oz(z,48,e,s,gg)){lIQ.wxVkey=1
var cUQ=_mz(z,'k',['bind:_init',49,'nr',1,'rmId',2],[],e,s,gg)
_(lIQ,cUQ)
}
var aJQ=_v()
_(e8P,aJQ)
if(_oz(z,52,e,s,gg)){aJQ.wxVkey=1
var oVQ=_mz(z,'l',['bind:_init',53,'nr',1,'rmId',2],[],e,s,gg)
_(aJQ,oVQ)
}
b9P.wxXCkey=1
b9P.wxXCkey=3
o0P.wxXCkey=1
o0P.wxXCkey=3
xAQ.wxXCkey=1
xAQ.wxXCkey=3
oBQ.wxXCkey=1
oBQ.wxXCkey=3
fCQ.wxXCkey=1
fCQ.wxXCkey=3
cDQ.wxXCkey=1
cDQ.wxXCkey=3
hEQ.wxXCkey=1
hEQ.wxXCkey=3
oFQ.wxXCkey=1
oFQ.wxXCkey=3
cGQ.wxXCkey=1
cGQ.wxXCkey=3
oHQ.wxXCkey=1
oHQ.wxXCkey=3
lIQ.wxXCkey=1
lIQ.wxXCkey=3
aJQ.wxXCkey=1
aJQ.wxXCkey=3
_(t7P,e8P)
var lWQ=_mz(z,'m',['bind:_init',56,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(t7P,lWQ)
var aXQ=_mz(z,'n',['bind:_init',59,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(t7P,aXQ)
_(a6P,t7P)
_(r,a6P)
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx59_58()
var eZQ=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var b1Q=_n('view')
_rz(z,b1Q,'style',2,e,s,gg)
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,3,e,s,gg)){o2Q.wxVkey=1
var x3Q=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(o2Q,x3Q)
}
var o4Q=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(b1Q,o4Q)
var f5Q=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(b1Q,f5Q)
o2Q.wxXCkey=1
o2Q.wxXCkey=3
_(eZQ,b1Q)
_(r,eZQ)
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/goods/@y-open/vt/dist/empty/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y-open/vt/dist/empty/index.wxml'] = [$gwx59, './packages/goods/@y-open/vt/dist/empty/index.wxml'];else __wxAppCode__['packages/goods/@y-open/vt/dist/empty/index.wxml'] = $gwx59( './packages/goods/@y-open/vt/dist/empty/index.wxml' );
		__wxAppCode__['packages/goods/@y-open/vt/dist/number-keyboard/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./key","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y-open/vt/dist/number-keyboard/index.wxml'] = [$gwx59, './packages/goods/@y-open/vt/dist/number-keyboard/index.wxml'];else __wxAppCode__['packages/goods/@y-open/vt/dist/number-keyboard/index.wxml'] = $gwx59( './packages/goods/@y-open/vt/dist/number-keyboard/index.wxml' );
		__wxAppCode__['packages/goods/@y-open/vt/dist/number-keyboard/key.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y-open/vt/dist/number-keyboard/key.wxml'] = [$gwx59, './packages/goods/@y-open/vt/dist/number-keyboard/key.wxml'];else __wxAppCode__['packages/goods/@y-open/vt/dist/number-keyboard/key.wxml'] = $gwx59( './packages/goods/@y-open/vt/dist/number-keyboard/key.wxml' );
		__wxAppCode__['packages/goods/@y-open/vt/dist/uploader/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y-open/vt/dist/uploader/index.wxml'] = [$gwx59, './packages/goods/@y-open/vt/dist/uploader/index.wxml'];else __wxAppCode__['packages/goods/@y-open/vt/dist/uploader/index.wxml'] = $gwx59( './packages/goods/@y-open/vt/dist/uploader/index.wxml' );
		__wxAppCode__['packages/goods/@y/cashier-tee-components/dist/captcha-pad.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"../../../@y-open/vt/dist/number-keyboard/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y/cashier-tee-components/dist/captcha-pad.wxml'] = [$gwx59, './packages/goods/@y/cashier-tee-components/dist/captcha-pad.wxml'];else __wxAppCode__['packages/goods/@y/cashier-tee-components/dist/captcha-pad.wxml'] = $gwx59( './packages/goods/@y/cashier-tee-components/dist/captcha-pad.wxml' );
		__wxAppCode__['packages/goods/@y/cashier-tee-components/dist/offline-pay-form.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"../../../@y-open/vt/dist/uploader/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y/cashier-tee-components/dist/offline-pay-form.wxml'] = [$gwx59, './packages/goods/@y/cashier-tee-components/dist/offline-pay-form.wxml'];else __wxAppCode__['packages/goods/@y/cashier-tee-components/dist/offline-pay-form.wxml'] = $gwx59( './packages/goods/@y/cashier-tee-components/dist/offline-pay-form.wxml' );
		__wxAppCode__['packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.wxml'] = [$gwx59, './packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.wxml'];else __wxAppCode__['packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.wxml'] = $gwx59( './packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.wxml' );
		__wxAppCode__['packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/packages/async-tee/@y-open/vt/dist/action-sheet/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml'] = [$gwx59, './packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml'];else __wxAppCode__['packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml'] = $gwx59( './packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.wxml' );
		__wxAppCode__['packages/goods/cart/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/cart/index.wxml'] = [$gwx59, './packages/goods/cart/index.wxml'];else __wxAppCode__['packages/goods/cart/index.wxml'] = $gwx59( './packages/goods/cart/index.wxml' );
		__wxAppCode__['packages/goods/detail/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/detail/index.wxml'] = [$gwx59, './packages/goods/detail/index.wxml'];else __wxAppCode__['packages/goods/detail/index.wxml'] = $gwx59( './packages/goods/detail/index.wxml' );
		__wxAppCode__['packages/goods/groupon/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/groupon/index.wxml'] = [$gwx59, './packages/goods/groupon/index.wxml'];else __wxAppCode__['packages/goods/groupon/index.wxml'] = $gwx59( './packages/goods/groupon/index.wxml' );
		__wxAppCode__['packages/goods/help-cut/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/help-cut/index.wxml'] = [$gwx59, './packages/goods/help-cut/index.wxml'];else __wxAppCode__['packages/goods/help-cut/index.wxml'] = $gwx59( './packages/goods/help-cut/index.wxml' );
		__wxAppCode__['packages/goods/lucky-draw-group/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/lucky-draw-group/index.wxml'] = [$gwx59, './packages/goods/lucky-draw-group/index.wxml'];else __wxAppCode__['packages/goods/lucky-draw-group/index.wxml'] = $gwx59( './packages/goods/lucky-draw-group/index.wxml' );
		__wxAppCode__['packages/goods/points/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/points/index.wxml'] = [$gwx59, './packages/goods/points/index.wxml'];else __wxAppCode__['packages/goods/points/index.wxml'] = $gwx59( './packages/goods/points/index.wxml' );
		__wxAppCode__['packages/goods/present/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/present/index.wxml'] = [$gwx59, './packages/goods/present/index.wxml'];else __wxAppCode__['packages/goods/present/index.wxml'] = $gwx59( './packages/goods/present/index.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.json'] = {"component":true,"usingComponents":{"a":"./cashier-icon","b":"/@y-open/vt/dist/icon/index","c":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./channel","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/popup/index","c":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","d":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"../../../@y-open/vt/dist/number-keyboard/index","c":"./numpad","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./cashier-icon","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.wxml' );
		__wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/dialog/index","b":"/packages/async-tee/@y-open/vt/dist/toast/index","c":"./../components/selected","d":"./../components/list","e":"./../components/pay-login","f":"./../components/pay-passer","g":"/packages/async-tee/@y-open/vt/dist/skeleton/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml'] = [$gwx59, './packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml'];else __wxAppCode__['packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml'] = $gwx59( './packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.json'] = {"component":true,"usingComponents":{"a":"./../../../external-modules-local/7bdf26e6","b":"/@y-open/vt/dist/icon/index","c":"/packages/async-tee/@y-open/vt/dist/tag/index","d":"/packages/async-core/@y/dt/src/captain/price/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.json'] = {"component":true,"usingComponents":{"a":"./../../../external-modules-local/ecffd3c0","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../../ext-tee-wsc-goods-side-nav-local/rt/SideNav","b":"/@y-open/vt/dist/icon/index","c":"/@y-open/vt/dist/overlay/index","d":"./../components/media-block/index","e":"./../components/item-card/index","f":"./../components/top-nav/index","g":"./../components/comment/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.json'] = {"component":true,"usingComponents":{"a":"./../../external-modules-local/403e9dd0","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.json'] = {"component":true,"usingComponents":{"a":"./../../external-modules-local/c9b7702f","b":"./ActionBar","c":"./BuyerReview","d":"./MerchantReply","e":"./TopBar","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/list/index","c":"./Summary","d":"../../../@y-open/vt/dist/empty/index","e":"./GoodsReviewItem","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.json'] = {"component":true,"usingComponents":{"a":"./../widgets/rt/ReviewIcon","b":"./../widgets/rt/PromotionIcon","c":"/packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","d":"/packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index","e":"/@y-open/vt/dist/icon/index","f":"./../components/GoodsReviewPopup","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main","b":"/packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget","c":"/packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder","d":"/packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice","e":"/packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index","f":"/@y/gc/components/sku/index","g":"/packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index","h":"/packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index","i":"/packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips","j":"/packages/goods-core/@y/gc/components/sku/extra-components/ecard/index","k":"/packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index","l":"/packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index","m":"/packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index","n":"/packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","c":"_","d":"_","e":"_","g":"_","h":"_","i":"_","j":"_","k":"_","l":"_","m":"_","n":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml'] = [$gwx59, './packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml'] = $gwx59( './packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods/rt/external-modules-local/403e9dd0.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/external-modules-local/403e9dd0.wxml'] = [$gwx59, './packages/goods/rt/external-modules-local/403e9dd0.wxml'];else __wxAppCode__['packages/goods/rt/external-modules-local/403e9dd0.wxml'] = $gwx59( './packages/goods/rt/external-modules-local/403e9dd0.wxml' );
		__wxAppCode__['packages/goods/rt/external-modules-local/7bdf26e6.json'] = {"component":true,"usingComponents":{"a":"/@y/ppt/lib/user-authorize/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/external-modules-local/7bdf26e6.wxml'] = [$gwx59, './packages/goods/rt/external-modules-local/7bdf26e6.wxml'];else __wxAppCode__['packages/goods/rt/external-modules-local/7bdf26e6.wxml'] = $gwx59( './packages/goods/rt/external-modules-local/7bdf26e6.wxml' );
		__wxAppCode__['packages/goods/rt/external-modules-local/c9b7702f.json'] = {"component":true,"usingComponents":{"a":"./403e9dd0","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/external-modules-local/c9b7702f.wxml'] = [$gwx59, './packages/goods/rt/external-modules-local/c9b7702f.wxml'];else __wxAppCode__['packages/goods/rt/external-modules-local/c9b7702f.wxml'] = $gwx59( './packages/goods/rt/external-modules-local/c9b7702f.wxml' );
		__wxAppCode__['packages/goods/rt/external-modules-local/ecffd3c0.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-core/@y/gc/components/image-block/video-controls/index","b":"/@y-open/tu/src/video/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/external-modules-local/ecffd3c0.wxml'] = [$gwx59, './packages/goods/rt/external-modules-local/ecffd3c0.wxml'];else __wxAppCode__['packages/goods/rt/external-modules-local/ecffd3c0.wxml'] = $gwx59( './packages/goods/rt/external-modules-local/ecffd3c0.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../../activity-dialog/rt/index","b":"/@y-open/vt/dist/cell/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../@y/wsc-tee-trade-common/components/OrderActionSheet","b":"/@y-open/vt/dist/cell/index","c":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../../coupon-item/rt/index","b":"/packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem","c":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","d":"/@y-open/vt/dist/button/index.weapp","e":"/@y-open/vt/dist/tab/index","f":"/@y-open/vt/dist/tabs/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/checkbox/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.wxml' );
		__wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../../../rt/CouponListPopupBottom","b":"./../../coupon-container/rt/index","c":"./../ActionSheet","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml'] = [$gwx59, './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml'];else __wxAppCode__['packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml'] = $gwx59( './packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.wxml' );
		__wxAppCode__['packages/goods/seckill/end.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/seckill/end.wxml'] = [$gwx59, './packages/goods/seckill/end.wxml'];else __wxAppCode__['packages/goods/seckill/end.wxml'] = $gwx59( './packages/goods/seckill/end.wxml' );
		__wxAppCode__['packages/goods/seckill/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/seckill/index.wxml'] = [$gwx59, './packages/goods/seckill/index.wxml'];else __wxAppCode__['packages/goods/seckill/index.wxml'] = $gwx59( './packages/goods/seckill/index.wxml' );
		__wxAppCode__['packages/goods/share/index.json'] = {"navigationStyle":"custom","disableScroll":true,"navigationBarTextStyle":"white","usingComponents":{"a":"./../rt/ext-tee-wsc-goods-share-page-container-local/rt/Main","b":"./../../goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget","c":"./../../goods-minor/rt/ext-tee-wsc-goods-popup-container-local/rt/GoodsPopupContainer","d":"./../rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main","e":"./../../goods-minor/rt/sku-order-block-local/rt/SkuOrderPopup","f":"./../../goods-minor/rt/wsc-tee-trade-wxvideo-order-core-local/rt/Main","g":"./../rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget","h":"./../../goods-minor/rt/ext-tee-wsc-im-im-sdk-core-local/rt/Widget","i":"./../rt/wsc-tee-salesman-salesman-share-block-local/rt/Main","j":"./../../async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget","k":"./../../async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main","l":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","m":"./../../async-tee/@y-open/vt/dist/toast/index","n":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","e":"_","f":"_","h":"_","j":"_","k":"_","m":"_","n":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/share/index.wxml'] = [$gwx59, './packages/goods/share/index.wxml'];else __wxAppCode__['packages/goods/share/index.wxml'] = $gwx59( './packages/goods/share/index.wxml' );
		__wxAppCode__['packages/goods/tuan/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods/tuan/index.wxml'] = [$gwx59, './packages/goods/tuan/index.wxml'];else __wxAppCode__['packages/goods/tuan/index.wxml'] = $gwx59( './packages/goods/tuan/index.wxml' );
	
	define("packages/goods/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[16],exports.modules={"042t":function(e,t,o){o.d(t,"a",function(){return i});var a=o("Fcif");function i(){var e=[];return e.push(Object(a.a)({payChannel:"WX_APPLET",payChannelName:"微信支付"},{available:!0})),e}},"0mRD":function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},"0xbc":function(e,t,o){o.d(t,"a",function(){return i}),o.d(t,"b",function(){return s});var a=o("US/N");function i(e){return Object(a.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/getAssetForOrder.json",method:"GET",data:{bookKey:e}})}function s(e){var{bookKey:t,chosenCoupon:o,points:i}=e,s={book_key:t,coupon:{coupon_id:o.id,external_type:o.externalType},point:{points:i.totalPoints}};return Object(a.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/useAsset.json",method:"POST",data:s})}},"19X9":function(e,t,o){o.d(t,"a",function(){return s}),o.d(t,"c",function(){return r}),o.d(t,"b",function(){return n});var a=o("US/N"),i=o("Y32F");function s(e,t){return Object(a.default)({path:"/wscgoods/tee-app/item/multi-danmaku-list.json",data:{itemId:e,alias:t},options:{useCdn:!0},withCredentials:!0})}function r(e){var{storeId:t,kdtId:o,goodsId:s,pageNum:r}=e;return Object(a.default)({path:"/wscgoods/postRecommendResult.json",data:{pageSize:i.l,pageNum:r,storeId:t,kdtId:o,goodsIds:[s],scene:"wsc~g~associate"},method:"POST",withCredentials:!0})}function n(e,t){var o=i.h[e];return Object(a.default)({path:o,data:t,withCredentials:!0})}},"2+Qu":function(e,t){},"3NaZ":function(e,t,o){var a=o("Fcif"),i=o("esrA"),s="@ext-tee-wsc-goods/page-setup-block",r="@ext-tee-wsc-goods/share-page-container",n="@assets-tee-extensions/sku-pay-ways",c="@wsc-tee-salesman/salesman-cube-block",u="@ext-tee-wsc-goods/popup-container",d="@ext-tee-wsc-goods/trade-submit-block",l="@ext-tee-wsc-im/im-message-contact",p="@ext-tee-wsc-im/subscription-message",h="@wsc-tee-trade/trade-buy-ump-block",g="@ext-tee-wsc-ump/trade-buy-ump-data",m="@ext-tee-wsc-goods/combine-goods-block",f="@assets-tee-extensions/cashier-pre",v="@wsc-tee-salesman/salesman-recruit-goods-block",b="@wsc-tee-salesman/salesman-share-block",y="@wsc-tee-decorate/subscribe-message",S="@ext-tee-wsc-goods/goods-extra-block",C="@ext-tee-wsc-goods/preview-image-block",k=Object(i.a)({a:{p:[{routes:["/packages/goods/share/index"],containers:[{contentType:"module",contents:["b28-2","b28-6","b28-5","b28-8","b28-7","b28-17","b28-14","b28-10","b28-21","b28-11","b28-22","b28-0"]}],modules:["b28-1","b28-3","b28-4","b28-9","b28-12","b28-13","b28-15","b28-16","b28-18","b28-19","b28-20","b28-23","b28-24"]}]},m:[["b28-0","@ext-tee-wsc-decorate/page-style",null,{stage:"pre"}],["b28-1",s,{d:{oid:["@wsc-tee-shop/multi-store~yPFckvJB","offlineId"]}},{properties:{unInit:!0}}],["b28-2",r,{p:{checkShowFollow:[["b28-5"]]}}],["b28-3",n,{d:{kdtId:"b28-2",sku:["b28-8","skuData"],goods:["b28-2","goodsBaseInfo"]}}],["b28-4",c,{d:{shareInfo:["b28-6","shareData"],goodsPriceInfo:"b28-2",currentActivity:"b28-2",goodsBaseInfo:"b28-2",goodsSkuData:"b28-2",shopBaseInfo:"b28-2",offlineId:"b28-2"},w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b28-5",u,{d:{kdtId:"b28-2",goodsBaseInfo:"b28-2",marketing:"b28-2",offlineId:"b28-2",shopBaseInfo:"b28-2",shopMpInfo:"b28-2",shopConfig:"b28-2",goodsMetaInfo:"b28-2",goodsActivity:"b28-2",serverStatus:"b28-2",umpActivity:"b28-2",staticConfig:"b28-2",pageFeature:"b28-2",multistore:"b28-2",buyerId:"b28-2",shopMetaInfo:"b28-2",currentActivity:"b28-2",alias:"b28-2"},e:{"sku:show":[["b28-8"]],"sku:hide-after":[["b28-8","sku:hide"]],"sku:submit":[["b28-8","custom:event"]]},w:{UserAuthorizePopup:["@passport-tee/user-authorize~DDdJBmWG","Popup"],ProtocolPopup:"@passport-tee/protocol~Duv5tmrK",PopContent:["b28-24","Main"],CouponList:"b28-5"}},{properties:{showMakeupOrder:!1,showGoodsShowcase:!1,showVisitGift:!1,showGoodsWish:!1},stage:"post"}],["b28-6","@ext-tee-wsc-goods/share-block",{d:{goods:["b28-2","goodsBaseInfo"],kdtId:"b28-2",offlineId:"b28-2",shopMetaInfo:"b28-2",goodsPriceInfo:"b28-2",env:"b28-2",shopConfig:"b28-2",currentActivity:"b28-2",seActivity:"b28-2"},w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b28-7","sku-order-block",{d:{theme:["b28-2","themeColors"],goodsBaseInfo:"b28-2",userInfo:"b28-2",goods:"b28-7",sku:["b28-8","skuData"],skuGoods:["b28-8","goods"],multiSkuDecision:"b28-2",pointsConfig:"b28-2"},e:{"sku:hide":[["b28-8"]]},w:{CouponDialog:["b28-13","CouponList"],Cashier:["b28-18","SingleRow"]}},{stage:"post"}],["b28-8",d,{d:{kdtId:"b28-2",goodsActivity:"b28-2",goodsBaseInfo:"b28-2",goodsPriceInfo:"b28-2",goodsMetaInfo:"b28-2",goodsSkuData:"b28-2",pageFeature:"b28-2",shopConfig:"b28-2",shopBaseInfo:"b28-2",payWays:"b28-2",buyConfig:"b28-2",distribution:"b28-2",multistore:"b28-2",currentActivity:"b28-2",umpActivity:"b28-2",isCoupon:"b28-2",goodsCombineInfo:"b28-2",yzGuarantee:["b28-1","guaranteeData"],pageSwitch:"b28-2",featureSwitch:"b28-2",shopMetaInfo:"b28-2",userGoodsStateParams:"b28-2",marketing:"b28-2",pointsConfig:"b28-2",multiSkuDecision:"b28-2"},e:{"sku:show":[["b28-2"],["b28-5"],["b28-5","sku:show:to-submit"]],"submit:act":[["b28-2"],["b28-5"],["b28-7"]],"sku:hide":[["b28-3"],["b28-5"],["b28-8"]],"sku:preview-click":[["b28-8"],["b28-7","sku:preview"]],"skuOrder:selected":[["b28-7"]],"skuSubmit:act":[["b28-7","submit:act"]]},w:{SkuPayWays:["b28-3","Main"],CombineGoodsBlock:["b28-16","Widget"],SkuPaidCouponIntro:["b28-23","CouponIntro"]},p:{setTradePostData:[["b28-20","setSalesmanTradeData"],["b28-3","setPayWayData"],["b28-7","setSkuOrderData"]],"sku:validate":[["b28-3","installment:validate"]],skuUpdate:[["b28-3","installment:update"]]}}],["b28-9",l,{d:{contact:"b28-7"},w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b28-10","@ext-tee-wsc-im/im-sdk-core",null],["b28-11",p,null],["b28-12","@wsc-tee-trade/trade-buy-misc-pre",{d:{themeColors:"b28-2",shopConfig:"b28-2",order:"b28-7",display:"b28-7",shop:null}}],["b28-13",h,{d:{display:"b28-7",pay:["b28-7","orderPayment"],themeColors:"b28-2",kdtId:"b28-2",plusBuy:"b28-14",order:"b28-7",orderCreation:"b28-7",couponModel:"b28-14",isInCouponOverWhitelist:"b28-14",offlineId:"b28-2",postageModel:"b28-14",shop:null,themeCSS:null},e:{"postagetool:limitInfo":[["b28-14"]],"postagetool:unavailableItem":[["b28-14"]],"submit:act":null},p:{fetchShow:[["b28-17"]],switchPlusBuyGoodsProcess:[["b28-14"]],switchGoods:[["b28-14"]],addAllGoods:[["b28-14"]],fetchSkuData:[["b28-14"]],addCouponProcess:[["b28-14"]],setCouponChosenIdProcess:[["b28-14"]],exchangeCouponPromise:[["b28-14"]],getAddsOnePageDetail:[["b28-14"]],calcPostage:[["b28-14"]],fetchShowByBookKey:[["b28-17"]],resetPostageTool:[["b28-14"]],savePostageTool:[["b28-14"]]}}],["b28-14",g,{d:{state:["b28-7","umpDataState"]}},{stage:"post"}],["b28-15","@ext-tee-wsc-goods/side-nav",{w:{SalesmanIcon:["b28-4","Widget"],SideNav:"b28-15",ReviewIcon:"b28-15",PromotionIcon:"b28-15"}}],["b28-16",m,{d:{goodsCombineInfo:"b28-2"}}],["b28-17","@wsc-tee-trade/wxvideo-order-core",{d:{kdtId:"b28-2"}},{stage:"post"}],["b28-18",f,{d:{themeColors:"b28-2"}}],["b28-19","@ext-tee-assets/prior-use-block",{d:{env:"b28-2",goods:["b28-2","goodsBaseInfo"],goodsPriceInfo:"b28-2",shopConfig:"b28-2",payWays:"b28-2",goodsBaseInfo:"b28-2",umpActivity:"b28-2",goodsActivity:"b28-2",kdtId:"b28-2",buyerId:"b28-2"}}],["b28-20",v,null],["b28-21",b,{d:{kdtId:"b28-2"}},{stage:"normal"}],["b28-22",y,null],["b28-23",S,{d:{goodsBaseInfo:"b28-2",goodsActivity:"b28-2",goodsSkuData:"b28-2",goodsMetaInfo:"b28-2"}}],["b28-24",C,{d:{goodsBaseInfo:"b28-2",goodsPriceInfo:"b28-2",kdtId:"b28-2"},e:{"preview-image":[["b28-7","sku:preview"],["b28-8","sku:preview-click"]]},w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}]],e:[["@ext-tee-wsc-decorate/page-style",{d:"pageStyleCSS;2;pageStyleConfig;2;themeIcon;4;themeCSS;4;appStyleConfig;4"}],[s,{d:"kdtId;2;alias;2;offlineId;0;themeVars;2;themeColors;2;pageVars;2;pageParams;2;clientTemplate;2;serverStatus;2;env;2;pageSwitch;2;shopBaseInfo;2;shopConfig;2;shopMpInfo;2;shopMetaInfo;2;multistore;2;userState;2;buyConfig;2;openAppConfig;2;goodsBaseInfo;2;goodsPriceInfo;2;goodsMetaInfo;2;goodsCombineInfo;2;supplier;2;payWays;2;distribution;2;goodsDetail;2;activityInfo;2;goodsSkuData;2;pageFeature;2;marketActivity;2;memberActivity;2;promotionActivity;2;goodsActivity;2;query;2;buyerId;2;cpsConfigKey;2;goodsExtendInfo;2;retail;2;physicalStores;2;navigationText;2;userInfo;2;userGoodsStateParams;0;isHomePage;2;isTabPage;2;multiSkuDecision;2;marketing;0;logisticsTimeliness;2;isSupportSkuDirectOrder;2;platform;2;userStateSupportSkuDirectOrder;2;featureSwitch;2;staticConfig;2;wholesalerModel;2;pointsConfig;0;umpActivity;0;currentActivity;0;isGroupOn;0;isCoupon;0;buttonUmpTimelimitModel;0;activityInfoForPrice;0;seActivity;0;isNotPresent;0;fansBenefit;0;wecomFansBenefit;0;buyLimitGuideInfo;2;cartCount;2;guaranteeData;2;voucherModelList;2;isGuideNeedPkgShareUrl;0;oid;4;isWxvideoFastBuy;4",e:"goodsSetupReady;goodsSetupInit",el:"page-container:scrollLocked",l:"checkFromChannelsOpenFlow;checkFromShowcase;checkIsChannels;checkIsHalfScreen;checkIsNeedSyncOrderScene;checkIsOpenByLiveBag;checkIsOpenByLiveGoodsShare;checkIsWxvideoLive",lc:"getPlatform;getUserInfo;hasLogin",p:"setShareIcon;updateCartCount;getGoodsDetail",pi:"getGoodsDetailEnterPageParams;autoEnterShop;updateBtnsUI;beforeRefreshCartCount;updateSupportSkuDirectOrder;tee-api:getLocation",li:"beforePageMount;onPullDownRefresh;beforePageCreate;pageDestroyed"},{asyncInit:!0}],[r,{d:"goodsBaseInfo;0;goodsPriceInfo;0;seActivity;0;currentActivity;0;goodsSkuData;0;goodsActivity;0;goodsMetaInfo;0;pageFeature;0;payWays;0;distribution;0;umpActivity;0;isCoupon;0;goodsCombineInfo;0;userGoodsStateParams;0;marketing;0;pointsConfig;0;multiSkuDecision;0;kdtId;0;shopBaseInfo;0;shopMpInfo;0;shopConfig;0;staticConfig;0;buyerId;0;shopMetaInfo;0;userInfo;0;pageSwitch;0;featureSwitch;0;themeColors;0;offlineId;0;alias;0;multistore;0;serverStatus;0;env;0;buyConfig;0;guaranteeData;0;themeVars;4;pageVars;4;themeTag;4",e:"follow:show;submit:act;big-btn:click;sku:show;subscribe:show",w:"Main",wc:"SideNav",p:"updateSupportSkuDirectOrder",pi:"getGoodsDetail;checkShowFollow"}],[n,{d:"payChannels;4;payWaysData;6;kdtId;4;sku;4;goods;4;showCouponTips;4;supportSkuDirectOrder;4",e:"sku:hide;payWaysData:update;installment:selected",el:"sku:num-change;sku:selected;cashier:change",w:"Main;SubmitNotice",p:"installment:update;installment:validate;setPayWayData"}],[c,{d:"salesmanShareData;0;shareInfo;6;goodsPriceInfo;6;currentActivity;4;goodsBaseInfo;4;goodsSkuData;4;shopBaseInfo;4;themeVars;4;customOptionListConfig;4;offlineId;4;isGuideNeedPkgShareUrl;4",e:"share:query;share:optionMenu;salesman:popup:close;salesman:popup:show",el:"floating:nav:update:position",w:"Widget;CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;AssistantPop;CubeFooter;MainFrame;NewBeginPop;PosterPop;PromoteTip;ShareMask;TaxSignPop",wc:"CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;UserAuthorize",lc:"checkIsHalfScreen;getUserInfo",p:"setShareInfo",pi:"createOrUpdateIndependentIcon;beforeGenerateSalesmanGoodsPosterEvent;getFeatureAlias;getCurrentPageType;getSharePath",li:"beforePageMount"}],[u,{d:"openFloatGoods;2;kdtId;4;rootKdtId;4;goodsBaseInfo;4;themeVars;4;marketing;4;offlineId;4;shopBaseInfo;4;shopMpInfo;4;shopConfig;4;goodsMetaInfo;6;goodsActivity;4;serverStatus;4;umpActivity;4;staticConfig;4;pageFeature;4;multistore;4;buyerId;4;shopMetaInfo;4;hasGoodsShowcase;4;currentActivity;4;alias;4;explainVideoFullScreen;4",e:"sku:hide;saleReminderSuccess;sku:show;submit:act;wish:change;sku:show:to-submit;ORDER_PAY_PROMPT:open",el:"goodsSetupReady;page-container:scrollLocked;addCartCompleted;sku:show;sku:hide-after;follow:show;subscribe:show;floating:nav:update:position;btn:click;sku:submit;goods:showcase;question:show;stateChange;wecomBenefit:show;helpcutErr:show;qrcode:show",w:"UmpVisitGift;GiftPop;VisitGift;CouponItem;CouponList",wc:"UserAuthorizePopup;ProtocolPopup;PopContent;UmpVisitGift;SubscribePublic;GiftPop;VisitGift;CouponItem;CouponList;GoodsShowcase",lc:"getUserInfo",p:"checkShowFollow",pi:"createOrUpdateIndependentIcon;requestWechatSubscribeMessagePush"}],["@ext-tee-wsc-goods/share-block",{d:"shareData;2;goods;4;kdtId;4;offlineId;4;shopMetaInfo;4;goodsPriceInfo;4;env;4;shopConfig;4;currentActivity;4;seActivity;4",e:"share:close;page-container:scrollLocked",el:"goodsSetupInit;share:show;share:query;share:item;share:pop;share:optionMenu;share:setPageShareParams",w:"Widget;ActionItem;SharePop",wc:"UserAuthorize;ActionItem;SharePop",lc:"getAuthType;hasLogin",pi:"setShareInfo;setShareActions",li:"onShareAppMessage;onShareTimeline"}],["sku-order-block",{d:"orderCreation;2;display;2;goods;2;umpDataState;2;orderPayment;2;priorUse;2;goodsAlias;0;goodsType;0;address;2;contact;2;skuPayChannel;2;excludePayTools;2;weappPaySuccessPath;2;lockState;2;order;2;themeVars;4;theme;4;payChannels;4;skuHeight;4;goodsBaseInfo;4;userInfo;4;prepareData;4;confirmData;4;orderCreatedData;4;orderCreation;6;display;6;goods;6;sku;6;skuGoods;6;multiSkuDecision;4;skuConfig;6;pointsConfig;6;couponModel;6;orderPayment;6;priorUse;6;goodsAlias;4;goodsType;4;address;6;contact;6;skuPayChannel;6;excludePayTools;6;weappPaySuccessPath;6;lockState;6;order;6;supportSkuDirectOrder;6;skuDirectOrderAbTraceId;4;orderedChosenCoupons;4;appId;4;sellingPointOpt;4;estimatePriceData;4;themeColors;4",e:"onReHeight;sku:hide_order;onShowCouponDialog;onShowActivityList;submit:act;sku:preview;skuOrder:selected",el:"skuBookkey:finish;sku:hide;goodsBook:load;showCouponList;onShowCouponDialog;onShowActivityList;goodsSetupReady;onCouponChange;skuOrder:show",w:"OrderPopExtra;OrderBlock;SkuOrderContactInfo;SkuOrderPayBtn;SkuOrderInfo;SkuOrderPopup",wc:"CouponDialog;CouponCell;ActivityCell;Cashier;AddressList;ContactList;ActivityDialog;OrderPopExtra;OrderBlock;SkuOrderContactInfo;SkuOrderPayBtn;SkuOrderInfo;SkuOrderPopup;TradeBuyPrivacyBill",l:"getHashQuery",lc:"onEvent;setDb",p:"assignCtxData;goToOrderSubPage;goToPaySuccess;goToPayFail;prepareByBookKey;createSkuOrder;startSkuPay;setOrderItemNum;setOrderAddress;setOrderContact;setLockState;prepareInitSkuViewData;setSkuOrderData;onSkuBtnPayAfterRisk",pi:"pay;setOrderInfo;createOrder;fetchShow;fetchShowByBookKey;assignCtxData;goToOrderSubPage;goToPaySuccess;goToPayFail;prepareByBookKey;createSkuOrder;startSkuPay;setOrderItemNum;setOrderAddress;setOrderContact;setLockState",cc:"PrivacyBillRulePopup"}],[d,{d:"goods;0;skuConfig;0;skuData;0;periodBuy;0;ecard;0;ladderGroupOn;0;couponTips;0;supportSkuDirectOrder;2;skuDirectOrderAbTraceId;2;displayData;2;orderData;2;showCouponTips;0;estimatePriceData;0;sellingPointOpt;0;kdtId;4;goodsActivity;4;goodsBaseInfo;4;goodsPriceInfo;4;goodsMetaInfo;4;goodsSkuData;4;pageFeature;4;shopConfig;4;shopBaseInfo;4;payWays;4;buyConfig;4;distribution;4;multistore;4;bigButtons;4;currentActivity;4;umpActivity;4;isCoupon;4;goodsCombineInfo;4;yzGuarantee;4;pageSwitch;4;featureSwitch;4;shopMetaInfo;4;themeVars;4;userGoodsStateParams;4;marketing;4;pointsConfig;4;multiSkuDecision;4;explainVideoFullScreen;4;hasOpenExplainVideo;4;themeTag;4;pageVars;4",e:"sku:selected;sku:preview-click;sku:show;sku:hide;custom:event;subscribe:show;follow:show;ORDER_KEEP:open;trade:finish;skuBookkey:finish;question:show;share:show;inSourcingFissionCoupon:show;qrcode:show;helpcutErr:show;skuOrder:show;sku:num-change",el:"sku:show;submit:act;showNearSku;guaranteeSetupReady;big-btn:click;sku:hide;sku:preview-click;skuOrder:selected;skuSubmit:act;hideVirtualTicketIntro",wc:"SkuPayWays;CombineGoodsBlock;CombineGoodsPlaceholder;SubmitNotice;SkuPaidCouponIntro",p:"addCart",pi:"setTradePostData;beforeCartSubmit;beforeBuy;afterBuy;navigateToTradeBuy;sku:validate;skuUpdate",li:"pageDestroyed"}],[l,{d:"contact;4",w:"MessageContact",wc:"UserAuthorize",lc:"getUserInfo",c:"MessageContactButton"}],["@ext-tee-wsc-im/im-sdk-core",{p:"getImSocketIns"}],[p,{p:"queryWechatSubscribeResult;requestSubscribeMessagePush;getTemplateByScene",c:"SubscribeGuide"}],["@wsc-tee-trade/trade-buy-misc-pre",{d:"displayData;4;orderData;4;themeColors;4;orderFinalPrice;4;shopConfig;4;goods;4;pointDeduction;4;coupon;4;shop;4;pay;4;order;4;orderKeepApply;4;display;4;orderPaid;4;titleText;4;isRetailWeappScene;4",el:"openOrderKeep;closeOrderKeep",w:"PresentGoods;Price;OrderKeepDialog;OrderKeepNavigator;OrderKeep",wc:"Price;OrderKeepDialog",l:"getTradeBuyPageData;getTradeBuyPreFetchQuery",lc:"hexToRgb",p:"navigateToTradeBuy",pi:"navigateToTradeBuy",li:"pageDestroyed"}],[h,{d:"themeTag;4;yunDesignConfig;4;valueCard;4;display;4;pay;4;tradeTag;4;orderFinalPrice;4;prepayCardTotalAmount;4;prepayCardDecrease;4;prepayCardAvailable;4;prepayCardAvailableExclusion;4;themeColors;4;kdtId;4;payAssetActivityTagDesc;4;shopStoredDiscountInfo;4;useStoredCustomerDiscount;4;recommendDetaid;4;goods;4;shop;4;pointDeduction;4;pointsName;4;orderCreated;4;points;4;fansBenefit;4;themeCSS;4;customerCards;4;unavailableCustomerCards;4;displayCard;4;currentAddress;4;displayFreeCard;4;plusBuy;4;order;4;orderCreation;4;couponModel;4;isInCouponOverWhitelist;4;offlineId;4;state;4;postageModel;4;dataLoaded;4;useStoredMemberCustomerDiscount;4;useStoreBalancePayInFull;4;hasHaitaoGoods;4;postage;4;isExistDiscountExcludePrePayCard;4",e:"sku:show;sku:hide;showCouponList;postagetool:show;reward:show",el:"submit:act;showCouponList;postagetool:show;postagetool:limitInfo;postagetool:unavailableItem",w:"BaseBlock;ExtraFees;PrepayCardCell;FansCell;ActivityCell;ActivityDialog;PlusBuy;PlusBuySwipe;PlusBuySwipeItem;PlusBuyCard;CouponCell;CouponItem;CouponList;Postagetool;PostagetoolTip;PostagetoolCard;FansDialog;CouponListPopupBottom;CouponContainer;MembershipCell;PointCell;PointDeductionCell",wc:"BaseBlock;ExtraFees;PrepaidRecommend;UserAuthorize;Price;PlusBuyCard;PlusBuySwipe;PlusBuySwipeItem;PostagetoolCard;FansDialog;PlusBuy;FansCell;PrepayCardCell;CouponListPopupBottom;CouponContainer;CouponItem;MembershipCell;PointCell;PointDeductionCell;CouponCell",p:"closeValueCard;showPrePayCardRecharge;openValueCard;selectCustomerCard;toggleCouponListPopup",pi:"closeValueCard;setPrepayCardCheckStatus;fetchShow;setOrderForbidCoupon;setOrderForbidPreference;setDisableStoredDiscount;setPointDeductionUsed;setCustomCard;setDisplayCard;setPeriodBuyChosenIndex;switchPlusBuyGoodsProcess;switchGoods;addAllGoods;fetchSkuData;addCouponProcess;setCouponChosenIdProcess;exchangeCouponPromise;getAddsOnePageDetail;calcPostage;modifyCacheOrder;fetchShowByBookKey;resetPostageTool;savePostageTool;setUmpActivity;setPointDeductionCost;mutateState;selectCustomerCard;openValueCard;toggleCouponListPopup;setIgnoreVirtualCoupon",cc:"UserAuthorizePopup"}],[g,{d:"couponModel;0;rewardModel;0;grouponModel;0;order;0;plusBuy;0;goods;0;display;0;postageModel;2;orderedChosenCoupons;0;isInCouponOverWhitelist;0;prepareData;4;confirmData;4;state;4;points;4;expressType;4;dataLoaded;4",e:"onCouponChange;postagetool:limitInfo;postagetool:unavailableItem",el:"setGrouponIsChecked",l:"exchangeCoupon",p:"addCouponProcess;setCouponChosenIdProcess;getUmpParamForOrder;fetchUmpPlusBuyProcess;handleExternalCoupon;exchangeCouponPromise;switchPlusBuyGoodsProcess;fetchSkuData;switchGoods;addAllGoods;getAddsOnePageDetail;calcPostage;resetPostageTool;savePostageTool",pi:"mutateState;fetchShow;fetchPromotion",li:"onPageShow"}],["@ext-tee-wsc-goods/side-nav",{d:"umpCouponList;2;commentNumber;2;promotionData;2;goods;4;salesmanShareData;4",e:"share:show",el:"share:close;salesman:popup:close;salesman:popup:show",w:"SideNav;ReviewIcon;PromotionIcon",wc:"SalesmanIcon;SideNav;ReviewIcon;PromotionIcon",pi:"requestSubscribeMessagePush;queryWechatSubscribeResult;getTemplateByScene",cc:"ReviewItemContent;ReviewItemHeader"}],[m,{d:"curList;0;selectedSkuValues;0;showPlaceholder;0;goodsCombineInfo;4;skuData;6",el:"sku:selected",w:"Widget;CombineGoodsPlaceholder"}],["@wsc-tee-trade/wxvideo-order-core",{d:"prepareData;0;confirmData;0;orderCreatedData;0;orderData;0;kdtId;4",e:"onFetchByBookKeyFailed",el:"sku:valid-fail",p:"fetchShow;fetchShowByBookKey;createOrder;setOrderInfo;setLastAddressId;clearOrderData",pi:"hook:afterCreateOrderError;onSkuBtnPayAfterRisk",li:"onPageShow;pageDestroyed;beforePageMount"}],[f,{d:"preferredPayChannel;2;amount;4;biz;4;mobile;4;traceId;4;themeColors;4;excludePayChannels;4;bizExt;4;viewportMargins;4",e:"cashier:change;cashier:pay:success;cashier:pay:fail;cashier:viewport:in;cashier:viewport:out;cashier:ready",w:"SingleRow;CellGroup",p:"pay;requestOrderPayment",pi:"onPaySuccessSync;getIsSyncOrder;onPayItemClick"}],["@ext-tee-assets/prior-use-block",{d:"payChannels;2;payWaysData;2;env;4;goods;4;goodsPriceInfo;4;shopConfig;4;payWays;4;goodsBaseInfo;4;umpActivity;4;goodsActivity;4;kdtId;4;buyerId;4;supportSkuDirectOrder;4;preferredPayChannel;6;themeVars;4",e:"showNearSku;sku:installment",el:"goodsSetupReady;payWaysData:update",w:"Widget",lc:"checkIsNeedSyncOrderScene"}],[v,{p:"setSalesmanTradeData",li:"beforePageMount;pageDestroyed"}],[b,{d:"kdtId;4",e:"share:query",p:"setShareInfo"}],[y,{d:"subscribeData;0;subscribeData;4",p:"requestWechatSubscribeMessagePush",pi:"requestSubscribeMessagePush",cc:"SubscribeGuide"}],[S,{d:"couponIntroDetail;0;goodsBaseInfo;4;goodsActivity;4;goodsSkuData;4;goodsMetaInfo;4",el:"hideVirtualTicketIntro",w:"EcardIntro;CouponIntro",wc:"EcardIntro;CouponIntro"}],[C,{d:"goodsBaseInfo;4;goodsPriceInfo;4;finalBigButtons;4;skuData;4;isNoStock;4;kdtId;4;pageVars;4",e:"clickBigButton;preview-image:updated-current",el:"preview-image",w:"Main;NormalCover",wc:"UserAuthorize"}]]}),P=o("9ZMt"),I=o("rLrQ"),O=o("+I+c"),w=o("9DIb"),D=o.n(w),x=o("NHEX"),T=o.n(x),_=o("YTpr"),A=o("KEq0"),B=o.n(A);var j={price:0,oldPrice:0,priceTitle:"",notShowPriceTitle:!1,soldNum:0,stockNum:0};function E(e){return void 0===e&&(e=[]),e.reduce((e,t)=>Object(a.a)({},e,{[t.skuId]:t}),{})}function M(e,t,o){void 0===o&&(o={});var i=T()(e,"staticData.goodsData",{}),s=T()(t,"showDefaultCartText"),{skuInfo:r,goods:n}=i,c=T()(n,"periodBuyExtra",null),u=function(e,t,o){void 0===e&&(e={}),void 0===t&&(t=null);var{props:i=[],messages:s=[],skus:r=[],hideStock:n=!1,birthdayInfo:c={}}=e,u=[],d=i.map(e=>(e.v=e.v.map(e=>{var{imgUrl:t}=e;return t&&(t=B()(t)),Object(a.a)({},e,{imgUrl:t})}),e)),l=Object(a.a)({},j,{hideStock:n,tree:d,list:u,messages:s,birthdayInfo:c}),p=E(e.skuPrices),h=E(e.skuStocks);if(o.isDisplaySkuPicture&&d.length>0&&(d[0].largeImageMode=!0),t){var g=E(t.skuPrices),m=E(t.skuStocks);u=r.map(e=>{var{skuId:t}=e,o=p[t].price,i=m[t];i&&i.disable&&(i=Object(a.a)({},i,{stockNum:0}));var s=g[t];return s&&s.price>0&&(s=Object(a.a)({},s,{notShowPriceTitle:s.price>=o})),Object(a.a)({},j,e,{oldPrice:o},s,i,{id:t})}),l=Object(a.a)({},l,t.spuStock,t.spuPrice,{collectionId:T()(t,"spuStock.skuId",0),collectionPrice:T()(t,"spuPrice.price",0),oldPrice:T()(e,"spuPrice.price",0),list:u})}else u=r.map(e=>{var{skuId:t}=e;return Object(a.a)({},j,e,{oldPrice:0},p[t],h[t],{id:t})}),l=Object(a.a)({},l,e.spuStock,e.spuPrice,{collectionId:T()(e,"spuStock.skuId",0),collectionPrice:T()(e,"spuPrice.price",0),list:u});var f=1/0,v=0,b=1/0,y=0,S=0===l.list.length;return S?(l.collectionPrice=f=v=l.price,b=y=l.oldPrice||0):(l.stockNum=l.list.reduce((e,t)=>e+(t.stockNum||0),0),l.list.forEach(e=>{e.disable||l.stockNum>0&&0===e.stockNum||(f=Math.min(f,e.price),v=Math.max(v,e.price),b=Math.min(b,e.oldPrice),y=Math.max(y,e.oldPrice))}),l.price=f||v||0,l.oldPrice=b||y||0),l.price=l.price||f||v||0,isFinite(y)||(y=0),l.oldPrice=l.oldPrice||b||y||0,D()(Object(a.a)({},l,{noneSku:S,minPrice:f,maxPrice:v,oldMinPrice:b,oldMaxPrice:y,previewOnClickImage:!1}))}(r,null,n),d=function(e,t){var o,a;return void 0===t&&(t={}),{quota:e.quota||0,quotaUsed:(null==(o=t)||null==(a=o.goodsExtra)?void 0:a.quotaUsed)||e.quotaUsed||0,singleQuota:e.isHaitao||e.isVirtualTicket||e.isVirtualCoupon?100:0,quotaCycle:e.quotaCycle,startSaleNum:e.startSaleNum||1}}(n,o);if(u.limit=d,u.stepperTitle=c?"每期配送数量":s?"购买数量":"数量",n.preSaleInfo){var{preSaleType:l}=n.preSaleInfo,p=_.a[l],h=_.c[l];if(u.priceTags=[{text:p,type:h}],l===_.b.DEPOSIT){var g=function(e,t){var{price:o,minPrice:i,maxPrice:s,list:r}=t,{deposit:n,minDeposit:c,maxDeposit:u,skuDepositModels:d}=e;if(d&&d.length){var l=d.reduce((e,t)=>Object(a.a)({},e,{[t.skuId]:t.deposit}),{});r.forEach(e=>{e.price=l[e.skuId]})}return{price:n||c||u||0,minPrice:c||n,maxPrice:u||n,oldPrice:o,oldMinPrice:i,oldMaxPrice:s,list:r,pricePrefix:"定金"}}(n.preSaleInfo,u);Object.assign(u,g)}}return{goods:u}}var N=o("mQXz"),R=o.n(N),G=o("w2Y9"),F=o.n(G);function L(e,t){var{type:o,goods:i}=e,{umpAlias:s="",umpType:r="",activityId:n="",activityType:c=""}=D()(t),u=R()(t,["ump_alias","ump_type","access_token","app_id","prefetchKey"]),d=function(e){return void 0===e&&(e={}),F.a.add("/pages/goods/detail/index",e)}(Object(a.a)({},u,{umpType:r,umpAlias:s,activityId:n,activityType:c,alias:i.alias})),l=T()(e,"fastbuyFeature.isFastBuy",!1),p=T()(e,"fastbuyFeature.showGoodsShopSign",!0);return Object(a.a)({},i,{type:o,path:d,picture:B()(T()(i,"pictures.0.url","")),pictures:i.pictures||[],video:i.video||{},explainVideo:i.explainVideo||{},sellPoint:i.sellPoint||"",isOutlink:0===i.buyWay,outlinkUrl:i.buyUrl,isHaitao:i.isHaitao||i.isHaiTao,isMedicine:i.isOtcCategory||i.isPrescriptionCategory,isFastBuy:l,verifyStatus:i.verifyStatus||2,showGoodsShopSign:p})}var U=o("Nvad");function V(e,t,o,a){void 0===e&&(e={}),void 0===t&&(t={}),void 0===o&&(o={}),void 0===a&&(a={});var i=t.goods,{minPrice:s,maxPrice:r,stockNum:n,hideStock:c,oldMaxPrice:u,oldMinPrice:d,priceTags:l=[]}=i,{showPrice:p,showOldPrice:h}=Object(U.a)(i),{goods:g}=e,{isDeposit:m,isEnd:f}=o.presale||{},{soldNum:v}=a,b="";return m&&(b="定金"),{showPriceBlock:!0,showOriginPrice:!0,showBanner:m&&!f,price:p,oldPrice:h,priceLabel:b,oldMinPrice:d,oldMaxPrice:u,minPrice:s,maxPrice:r,stockNum:n,hideStock:c,soldNum:null===v?g.soldNum:v,tags:[...l]}}function q(e,t){return Object(a.a)({},e,{name:e.shopName,city:e.city||"",province:e.province||"",address:e.address||"",rootKdtId:t.rootKdtId,phone:e.phone||""})}var W=o("zMoS");function K(e,t){var{goods:o,shopConfig:a}=e,{goodsExtra:i={},pageFeature:s={},soldNum:r=null}=t,{hasPurchaseRight:n=!0,isGoodsCollected:c=!1}=i,u=Object(W.a)(o,"refundModel",{}),d=P.default.getEnv(),l="weapp"===d||"web"===d,{localDelivery:p=1,goodsSupplyReminder:h}=a,g=Object(W.a)(o,"ecardExtra",null),m=Object(W.a)(o,"periodBuyExtra",null),{itemType:f,isDisplay:v}=o,b=!0;(0==+p||g||m||o.isHaitao||+o.isInstallment||o.isCatering)&&(b=!1);var y=l&&1==+h&&"FENXIAO"!==f&&1===v,S={isGoodsCollected:c,isSupportFCode:Object(W.a)(s,"extra.supportFCode",!1),limitBuy:!n,supportItemProps:b,refund:{isSupport:Object(W.a)(u,"isSupportRefund",1),type:u.refundType,interval:u.periodMillSeconds},showStockLackReminder:y};return r&&(S.soldNum=r),S}function H(e,t){var{delivery:o}=e,{customerPostageFree:i}=t,s=Object(W.a)(o,"postage.desc","");return i&&i.isCustomerPostage&&(s="免运费"),Object(a.a)({},o,{postage:s,expressFee:Object(W.a)(o,"express.desc",""),localDeliveryFee:Object(W.a)(o,"localDelivery.desc",""),expressPayMode:Object(W.a)(o,"postage.expressPayMode")})}function z(e){var t="web"===P.default.getEnv(),o=Object(a.a)({},e,{isShowBuyBtn:e.showBuyBtn,isYouzanSecured:e.isYouzanSecured,isSecuredTransactions:e.isSecuredTransactions,showRecommendGoods:t?e.goodsRecommend:e.goodsRecommendForWeapp,showBuyRecord:e.buyRecord,showCustomerReviews:e.customerReviews,evaluationMemberLabel:e.evaluationMemberLabel||0,showBuyerShows:Boolean(e.buyerShow),showPersonalRecommendGoods:e.personalRecommendWindowGoods,isSimplifiedWsc:e.isSimplifiedWsc,supportFreightInsurance:e.freightInsurance,hideShoppingCart:e.hideShoppingCart,hasPhysicalStore:e.teamPhysical,isWeixinPayOrigin:1==+e.weixinPayOrigin,principalCertType:e.principalCertType||0,brandCertType:e.brandCertType||0,goodsDetailBuyRecord:e.goodsDetailBuyRecord||"",goodsDetailBuyRecordMin:+e.goodsDetailBuyRecordMin,goodsDetailSales:e.goodsDetailSales||null,buyBtnConfig:e.buyBtnConfig||null,webImInGoodsConfig:e.webImInGoodsConfig||null,shopOperateDurationYears:e.shopOperateDurationYears||0,shopOperateDurationTagSwitch:e.shopOperateDurationTagSwitch||0,weixinTransactionSecured:e.weixinTransactionSecured,goodsSalesReminder:e.goodsSalesReminder,goodsSupplyReminder:e.goodsSupplyReminder,goodsVideoDanmakuSwitch:1==+e.goodsVideoDanmakuSwitch});try{var i,s=JSON.parse(e.goodsTradeMarquee);s.type=(null==(i=s.type)||null==i.split?void 0:i.split(",").filter(e=>!["",void 0].includes(e)).map(e=>+e))||[],o.goodsTradeMarquee=s}catch(e){}try{var{open:r}=JSON.parse(e.goodsRecommendForYou);o.openRecommendForYou=r}catch(e){}try{var{default:n,label:c=""}=JSON.parse(e.customCartName||"{}");o.showDefaultCartText=!+n,o.cartText=c.substr(0,4)}catch(e){}try{o.goodsFavorableRate=JSON.parse(e.goodsFavorableRate)}catch(e){}try{o.pointsConfig=JSON.parse(e.scrmCreditDiyName)}catch(e){o.pointsConfig={}}return o}var Y=o("noo5");function X(e,t,o,i){var s,{geoLocationData:r,salableStores:n=[]}=t,{status:c,id:u,name:d,hideStore:l,openMultiStoreSwitch:p=0}=e,{city:h="",district:g="",address:m=""}=e.address||{};return o&&(o.showMultiStoreRecommend=!!u&&!i.goods.stockNum),{id:u,name:d,address:""+h+g+m,isMultiStoreEnabled:!!c,openMultiStoreSwitch:p,hideStore:l,distance:r.distance||0,salableStores:(s=n,s&&s.length>0?s.map(e=>Object(a.a)({},e,{query:{oid:e.id},distance:Object(Y.formatDistance)(e.distance)})):[])}}var Q=o("q29p"),J=o.n(Q);function Z(e,t){var{haoTaoItemExtra:o={},isHaitao:i}=e,s=T()(t,"haitaoTariffAmount","");if(i&&o){var r=s||o.tariffAmount;return Object(a.a)({},o,{tariffAmount:r})}return null}function $(e,t){var o=e.ecardExtra||{};if(!e.ecardExtra)return null;var{ecardRules:i,ecardInstructions:s}=function(e,t){var{validityType:o,effectiveType:a,effectiveDelayHours:i,itemValidityDay:s,itemValidityStart:r,itemValidityEnd:n,holidaysAvailable:c,instructions:u}=e||{},d=[],l=["永久有效",s+"天内使用有效",J()(r,"YYYY年MM月DD日")+" - "+J()(n,"YYYY年MM月DD日")+"内使用有效","在所选使用日期内当天有效"];d.push(l[o]||"");var p=["立即生效",i+"小时后生效","次日生效"];d.push(p[a]?"购买后"+p[a]:""),d.push("节假日"+(0===c?"不":"")+"可用");var{isSupport:h,type:g,interval:m}=t.refund;if(h){if(0===g)d.push("未使用卡券随时可申请退款");else if(1===g){var f=Math.floor(m/24/60/60/1e3),v=m%864e5,b=Math.floor(v/60/60/1e3),y=f?f+"天":"",S=b?b+"小时":"";d.push("未使用卡券在过期前"+(y+S)+"随时可以申请退款")}}else d.push("不支持申请退款");u&&d.push(u||"");var C=[...d],k=C.pop(),P=C.join("，");return{ecardRules:d,ecardInstructions:k?[P,"其他说明："+k]:[P]}}(o,t),{itemPreOrderTime:r}=o,n=r?r.split("-"):[],c="",u="";return n.length&&(c=n[0],u=n[1]),Object(a.a)({},o,{isPriceCalendar:3===o.validityType,ecardRules:i,ecardInstructions:s,itemPreOrderTxt:c?(0==+c?"当天":"前"+c+"天")+" "+u:"",itemPreOrderModel:c?{day:c,time:u}:null})}function ee(e){var t=T()(e,"periodBuyExtra",null);return t?{description:t.description,period:t.period,deliveryTimeList:t.deliverTime,periodSku:t.skuExtras,deliverTimeId:"1"}:null}var te=o("NW04"),oe=Object(te.c)({"price-font-family":"Avenir"});function ae(e){var{goods:t}=e,{comboDetailModel:o,comboMark:i={}}=t;return i.isCombo?Object(a.a)({},o,i):{isCombo:!1}}function ie(e){var t,{staticData:o,asyncGoodsData:i,goodsSkuData:s,activitySkuData:r,serverStatus:n}=e,{goodsData:c,shopMetaInfo:u,offlineData:d,shopData:l,isOwnerTeam:p=!1,featureSwitch:h={},apolloSwitch:g}=o,{mpAccount:m}=l,f={buyLimitType:i.buyLimitType,bosWorkFlow:i.bosWorkFlow},v=K(c,i),b=H(c,i),y=function(e){var{goods:t,shopConfig:o}=e,a=Object(W.a)(t,"youzanGuaranteeModel",{});return{on:a.youzanGuarantee||0,style:o.guaranteeShowStyleType,desc:a.guaranteedComponents||[]}}(c),S=null==(t=c.goods)?void 0:t.youzanGuaranteeModelV2,C=function(e){var{pageFeature:t={}}=e;return Object(a.a)({},t,{showBuyBtn:t.showBuyButton,showCartBtn:t.showCartButton,showPointsBtn:t.showPointsButton,showForbidBuyBtn:t.showForbidBuyButton,showGiftBtn:t.showGiftButton,showMiniShopBtn:t.showMiniShopButton,showMiniCartBtn:t.showMiniCartButton,showMiniPointsBtn:t.showMiniPointsButton,showShareBtn:t.showShareButton,showImBtn:t.showImButton})}(i),k=function(e){if(void 0===e&&(e=[]),!Array.isArray(e)||!e.length)return{};var t={};return e.forEach(e=>{t[e.type]=e}),t}(c.extendModelList),P=X(d,i,C,s),I=function(e,t,o,a){var i,{goods:s}=e,{goodsExtra:r,marketing:n,ump:c={}}=t;return{presale:c.presale,waitToSold:c.waitToSold,haitao:Z(s,r),virtualCoupon:s.couponGoodsExtraModel,virtualTicket:$(s,o),periodbuy:ee(s),enjoyBuy:n&&(null==(i=n.outerActivities)?void 0:i.length)}}(c,i,v),O=V(c,s,I,i),w=function(e){var{displayData:t={},platform:o="",pageParams:i,platformSpecialUI:s}=e,{dangerousPlatform:r=[],hideRankingPlatform:n=[],hideShareIcon:c=[]}=s||{};return Object(a.a)({},t,{platform:o,showSku:"true"===i.showsku,isDangerous:r.indexOf(o)>-1,hideShareIcon:c.indexOf(o)>-1,hideRanking:n.indexOf(o)>-1,isMobile:!0})}(o),D=function(e){var{theme:t}=e;return t?{themeColors:t.colors,themeVars:Object(te.c)(t.colors),pageVars:oe}:{themeColors:null,themeVars:te.a,pageVars:oe}}(o),x=function(e){var{goods:t,shopConfig:o}=e;return{cashOnDelivery:!t.isVirtual&&+o.codPay,isInstallment:t.isInstallment,isFreeInterest:t.freeInterest,isPriorUse:o.priorUse}}(c),T=function(e){void 0===e&&(e={});var{appConfig:t}=e,o={appConfig:null,appEngineConfig:null};return t&&(o.appConfig=t),o}(o),_=function(e){var{logistics:t}=e||{};return(null==t?void 0:t.logisticsTimelinessInfo)||{}}(i),A={logined:!0,isAdmin:p};return Object(a.a)({shopMpInfo:m,goodsSkuData:s,activitySkuData:r,goodsMetaInfo:v,goodsPriceInfo:O,distribution:b,guarantee:y,guaranteeData:S,pageFeature:C,offlineId:P.id||0,multistore:P,goodsActivity:I,env:w,pageSwitch:g},D,{payWays:x,serverStatus:n,buyConfig:f,goodsExtendInfo:k,physicalStores:i.physicalStores,openAppConfig:T,userState:A,shopMetaInfo:u,logisticsTimeliness:_,featureSwitch:h})}var se=o("US/N");function re(){return getApp({allowDefault:!0})||{}}function ne(e){return new Promise(t=>{var o=re();e&&o.prefetchCache?t(delete o.prefetchCache[e]):t(!1)})}function ce(e){var t,{prefetchKey:o,fallback:i}=e;return(t=o,new Promise((e,o)=>{var a,i=null==(a=re().prefetchCache)?void 0:a[t];return i&&i.value?i.expiredAt<Date.now()?o("cache is expired"):e(i.value):o("no cache")})).then(e=>(ne(o),Object(a.a)({},e,{__isPrefetched:!0}))).catch(e=>(ne(o),i()))}function ue(e){var t,o=e.subKdtId||e.sub_kdt_id||0,{alias:i,umpAlias:s="",umpType:r="",type:n="",activityType:c="",activityId:u="",oid:d=0}=D()(e);return Object(a.a)({},e,{ump_alias:s,ump_type:r,activityId:u,activityType:(t=c||n,["share_goods","new_goods"].includes(t)?"":t),alias:i,subKdtId:+o,oid:d,fullPresaleSupportCart:"true",platform:"weixin",client:"weapp",isGoodsWeappNative:1,withoutSkuDirectOrder:"1"})}var de={listGoodsSalableStore:!1,hqStoreSearchService:!1};var le=function(e,t){void 0===e&&(e={});var{goodsData:o}=e;"function"==typeof t&&o&&t(e)},pe=(e,t)=>new Promise((o,a)=>{(function(e){var t=ue(e);return Object(se.default)({path:"/wscgoods/tee-app/detail.json",data:t,withCredentials:!0,origin:"h5m",options:{useCdn:!0}})})(e).then(function(e){if(void 0===e&&(e={}),le(e,t),function(e){void 0===e&&(e={});var{needRedirect:t,goodsData:o}=e;return!(!t&&o)}(e))return o(e)}).catch(e=>{}),function(e){var t=()=>Object(se.requestV2)({path:"/wscgoods/tee-app/detail-v2.json",data:ue(e),withCredentials:!0});return ce({prefetchKey:e.prefetchKey||"fetch:lanunch:goodsDetail",fallback:t}).then(e=>null!=e&&e.goodsData?e:t())}(e).then(function(e){void 0===e&&(e={}),le(e,t),o(e)}).catch(e=>a(e))});var he=o("2wjL"),ge=o("2xJD"),me=o("YehF"),fe=o("5Xe+"),ve=o.n(fe),be=o("YeA1"),ye=o("Zf9w"),Se=o("GFyo");function Ce(){var e=getCurrentPages();return"packages/goods/share/index"===e[e.length-1].route}function ke(e,t){var{needRedirect:o,redirectPath:i,metadata:s,goodsData:r}=t;return Ce()?Promise.resolve(t):o?(Object(be.a)().dmc.redirectTo(i,Object(a.a)({},e,s)),Promise.reject({msg:"商品后端重定向 ->"+i,data:{showError:!1}})):Promise.resolve(t)}function Pe(e,t,o){var a;return!(null==o||null==(a=o.shopMetaInfo)||!a.isChainStore)&&!(function(e,t){var{TRADE_MODULE_ORDER:o}=t||{};return(null==ye.c?void 0:Object(ye.c)())&&"TRUE"===o}(0,t)&&!Object(ge.b)(null==o?void 0:o.shopMetaInfo)&&!Object(me.g)(null==o?void 0:o.shopMetaInfo))}function Ie(e,t,o){var{shopMetaInfo:i={}}=o||{},{kdtId:s}=i;if(Pe(0,t,o)){var r=Object(a.a)({},t);return delete r.shopAutoEnter,delete r.subKdtId,delete r.sub_kdt_id,function(e,t){var o=he.a.add(e.env.route,t);return e.dmc.route.createUrl("GoodsDetail",t).then(e=>e.url).catch(()=>o)}(e,r).then(i=>{var[n]=e.process.invoke("autoEnterShop",t,{redirectUrl:i,forceKdtId:s});return n.then(e=>e&&e!==s?pe(Object(a.a)({},r,{subKdtId:e})):Promise.resolve(o))})}return Promise.resolve(o)}function Oe(e,t,o){function a(e,t){var{kdtId:a}=(null==e?void 0:e.shopMetaInfo)||{};a&&Object(se.setKdtId)(a),e&&e.goodsData&&o instanceof Function&&t(e)}return pe(t).then(function(e){return void 0===e&&(e={}),ke(t,e)}).then(i=>(a(i,o),Ie(e,t,i))).then(e=>{var{goodsData:t,shopMetaInfo:i={}}=e||{},{isChainStore:s}=i;return t?(s&&a(e,o),Promise.resolve(e)):Promise.reject({code:301010050,msg:"商品不存在"})})}var we=o("ONqW"),De=o("hcPn");var xe=(e,t)=>t.needGetLocation?Object(De.b)().then(e=>{var{longitude:t,latitude:o}=e;return Promise.resolve({lng:+t,lat:+o})}).catch(()=>Promise.resolve({lng:0,lat:0})):Promise.resolve({lat:0,lng:0});function Te(e,t){var o,{lng:i,lat:s}=t,{goodsData:r,shopData:n,pageParams:c,offlineData:u,shopMetaInfo:d}=e,{alias:l,goods:{id:p},shopConfig:h={},delivery:g={}}=r,{kdtId:m}=n,{id:f}=u||{},{shopType:v,shopRole:b}=d,{supportExpress:y=!0,supportLocalDelivery:S=!0,supportSelfFetch:C=!0}=g,{hideShoppingCart:k=0,freightInsurance:P=1,isGift:I=1,isWebImInGoods:O=1,isWish:w=1,showBuyBtn:D=1,showShopBtn:x=1,showWscWebIm:_=1,scrmCreditDiyName:A="{}",goodsActivityTagsPreposition:B=1}=h,j={};try{j=JSON.parse(A)}catch(e){}var{name:E="积分"}=j,M=Object(a.a)({},c,{alias:l,goodsId:p,kdtId:m,offlineId:f,stockNum:T()(r,"skuInfo.spuStock.stockNum",0),supportExpress:y,supportLocalDelivery:S,supportSelfFetch:C,shopType:v,shopRole:b,pointsName:E,hideShoppingCart:k,freightInsurance:P,isGift:I,isWebImInGoods:O,isWish:w,showBuyBtn:D,showShopBtn:x,showWscWebIm:_,soldOutRecommendSwitch:T()(r,"shop.multiStore.setting.soldOutRecommendSwitch",!1),isFastBuy:T()(r,"fastbuyFeature.isFastBuy",!1),buyBtnConfig:T()(r,"shopConfig.buyBtnConfig",""),goodsActivityTagsPreposition:B,extra:{needUnstartActivityInfo:"true",fullPresaleSupportCart:"true"}});M.extra=Object(a.a)({},M.extra,{shareUserId:null==c?void 0:c.shareUserId,shareGroupId:null==c?void 0:c.shareGroupId});var N=null==(o=Object(we.a)().getLogParams().context)?void 0:o.scene;1177===N&&(M.extra={sceneId:String(N)},u.status&&u.offlineSettings&&u.offlineSettings.separateStock&&(M.extra.independentStock="1"));return Object(a.a)({},M,{lng:i,lat:s})}function _e(e,t){return Promise.resolve().then(()=>xe(0,t.offlineData)).then(e=>{var{lng:o,lat:i}=e;return((e,t)=>{var{lng:o=0,lat:i=0}=t,{offlineData:s={}}=e,r=Te(e,{lng:o,lat:i});return Promise.resolve(e).then(function(t){void 0===t&&(t={});var n=function(e,t){void 0===e&&(e={});var{marketing:o,pageFeature:a,quotaUsed:i,hasPurchaseRight:s,haitaoTariffAmount:r="",salableStores:n,soldNum:c,spuStock:u,skuStocks:d,buyLimitType:l,physicalStores:p,buyLimitGuideInfo:h,bosWorkFlow:g,itemExtendInfo:m={},logistics:f,wholesalerModel:v}=e;return{pageFeature:a,goodsExtra:{quotaUsed:i,hasPurchaseRight:s,haitaoTariffAmount:r,pointsName:t},buyLimitType:l,salableStores:n,soldNum:c,spuStock:u,skuStocks:d,isFastBuy:!1,marketing:o,physicalStores:p,buyLimitGuideInfo:h,bosWorkFlow:g,itemExtendInfo:m,logistics:f,wholesalerModel:v}}(t,r.pointsName),{lng:c,lat:u}=s.address||{},d=Object(Y.calculateDistance)(u,c,i,o);return n.geoLocationData={distance:d,lng:o,lat:i},n.userGoodsStateParams=r,Promise.resolve(Object(a.a)({},e,n))})})(t,{lng:o,lat:i})})}var Ae=o("lgMb"),Be=o("882d"),je=o("TO+A"),Ee=o("Y28S"),Me=o("zjWU"),Ne=function(e,t){void 0===t&&(t="error"),Me.a.end({name:Me.b.goods_detail,type:t,level:"error"===t?"error":"info",extra:{message:e}})},Re=(e,t,o)=>{var{msg:a,data:i={},message:s,deal:r}=e;if(r)return Promise.reject(e);"object"==typeof e&&(e.deal=!0);var{NO_TRY:n}=e,c=a||s||i.msg||i.message||"",u=e.code||i.code,{showError:d=!0}=i||{},l=!0;if(301010050!==u&&5001001!==u&&1001001!==u||(n=!0,l=!1),302===u){var{location:p}=i||{};c="Redirect to "+p,d=!1;var{sl:h,sls:g}=t,m=Object(Ee.c)({sl:h,sls:g});if(p){var f=F.a.add(p,m);return Object(be.a)().dmc.redirectTo(f),void Ne("特殊商品重定向","finish")}l=!1}160900100===u&&(d=!1,c="多网点，需要跳转至网点选择",l=!1),429!==u&&101302001!==u&&101302002!==u||(c="店铺太火爆啦，请稍后重试",l=!1),l&&function(e,t,o){void 0===e&&(e=""),void 0===t&&(t={}),void 0===o&&(o={});var{code:a=0,message:i="",stack:s=""}=t,r=JSON.stringify({title:e,extra:{code:a,message:i,stack:s,info:t,extra:o}});Object(se.default)({path:"/wscgoods/log",method:"GET",data:{logtype:P.default.getEnv(),msg:r,timestamp:+new Date}})}("ext-tee-wsc-goods::page-setup:error",e,{query:t}),e.isClientError&&(c="系统繁忙中，请刷新重试！"),Ne(n?"商品不存在":c||"系统繁忙，请刷新重试",n||u||!d?"finish":"error");var v,b={},y=(getCurrentPages()||[]).length>1,S=c||"系统繁忙，请刷新重试",C=n?"进店逛逛":"刷新";return d&&l&&(v={name:"errorDialog",message:S,extra:e},getApp().logger.requestError(v)),d&&wx.showModal({content:S,showCancel:y,cancelText:"返回",confirmText:C,confirmColor:"#EE0A24",cancelColor:"#323233",success(e){e.confirm?n?Object(be.a)().dmc.switchTab("Home",b):o():e.cancel&&y&&P.default.navigateBack()},fail(){wx.showToast({message:S})}}),Promise.reject(e)},Ge=o("Shdd"),Fe=o("VmHG"),Le=e=>({setUnInit(e){this.unInit=e},initStaticPage(){this.setPointsConfig()},setUserInfo(){null==e.lambdas.getUserInfo||e.lambdas.getUserInfo().then(e=>{this.setCtxData({userInfo:e,buyerId:e.buyerId})})},setCtxData(t,o){var a=this.unInit?this.ctxDataObj:e.data;o?a[o]=t:Object.assign(a,t)},getCtxData(t){var o=this.unInit?this.ctxDataObj:e.data;return t?o[t]:o}}),Ue=o("lCVF"),Ve=o.n(Ue),qe=o("sXPE");var We={state:{points:null,buyLimitGuideInfo:{},shopConfig:{}},getActions:e=>({formatSku(e,t){var o=t.goods,i=qe.g.reduce((t,i)=>{var s=e[i];return s&&(t[i]=Object(a.a)({},o,function(e,t){var{discount:o,spuPrice:{price:i,pointsPrice:s,pointsPriceText:r},skuPrices:n,skuStocks:c,activityInfo:u,type:d,quotaNum:l,quotaUsed:p,spuStock:h={},totalNum:g=t.stockNum}=e,m=1/0,f=0,v=1/0,b=0,y=0,S={};n.length>0&&(n.forEach(e=>{if(e.recommendedPrice){if(e.isVipPriceAdvantage=e.recommendedPrice<e.price,e.isVipPriceAdvantage){var t=e.price-e.recommendedPrice;v=Math.min(v,t),b=Math.max(b,t)}0===y&&(y=e.isVipPriceAdvantage),y=y&&e.isVipPriceAdvantage}S[e.skuId]=Object(a.a)({},e)}),(c||[]).forEach(e=>{Object.assign(S[e.skuId],e)})),(t.list||[]).length||(m=Math.min(m,i),f=Math.max(f,i));var C=(t.list||[]).map(e=>{var o=Object(a.a)({},e,S[e.skuId]||{},{oldPrice:e.price});return t.stockNum>0&&0===o.stockNum||(m=Math.min(m,o.price),f=Math.max(f,o.price)),o}),k=[...(t.priceTags||[])],P=qe.e[d];k.push({text:P,type:d});var I=Object(a.a)({},t.limit);return l&&(I.quota=l,I.quotaUsed=p,I.quotaCycle=0),Object(a.a)({stockNum:g},h,{discount:o,price:i||m||0,pointsPrice:s,pointsPriceText:r,minPrice:m,maxPrice:f,oldPrice:t.price,oldMinPrice:t.minPrice,oldMaxPrice:t.maxPrice,list:C,priceTags:k,limit:I,activityInfo:u,minVipSavedPrice:v,maxVipSavedPrice:b,isAllVipPriceAdvantage:y})}(s,o),{useCustomTags:!1})),t},t);if(i[qe.f.POINTS]){var s=i[qe.f.POINTS];s.showPeriodText=!1,s.buyWayText="兑换",s.limit&&(s.limit.startSaleNum=1)}return i},formatPriceInfo(e,t){var o={tags:t.tags||[]},i=e[qe.f.DISCOUNT];if(i){var{minPrice:s,maxPrice:r,oldMinPrice:n,oldMaxPrice:c,priceTags:u,pointsPriceText:d}=i;Object.assign(o,{price:Ve()({min:s,max:r},"-"),minPrice:s,maxPrice:r,oldPrice:Ve()({min:n,max:c},"-"),oldMinPrice:n,oldMaxPrice:c,pointsPriceText:d,tags:u.filter(e=>[qe.a.CUSTOMER_DISCOUNT,qe.a.GOODS_SCAN].indexOf(e.type)>-1)})}if(e[qe.f.POINTS]){var{pointsPriceText:l}=e[qe.f.POINTS];Object.assign(o,{pointsPriceText:l})}return Object(a.a)({},t,o)},parseMemeberActivies(e){var{marketing:t,sku:o,priceInfo:i,buyLimitGuideInfo:s={}}=e,r=function(e){var{activities:t,orderActivity:o}=e||{},a={},{code:i=0,alias:s="",id:r=0,type:n}=o||{};return(t||[]).forEach(e=>{o&&n===e.type&&(e.activityInfo={activityType:i,activityAlias:s,activityId:r});var t=e.recommendedPriceModel||{};switch(e.type){case qe.a.CUSTOMER_DISCOUNT:1!=+e.discount&&(a[qe.f.DISCOUNT]=e),1===t.recommendedStatus&&(a[qe.f.DISCOUNT_INVITE]=e);break;case qe.a.GOODS_SCAN:a[qe.f.DISCOUNT]=e;break;case qe.a.POINTS:e.activityInfo||(e.activityInfo={activityAlias:"",activityId:e.id,activityType:5}),a[qe.f.POINTS]=e;break;case qe.a.SCRM_CARRIER:a[qe.a.SCRM_CARRIER]=e;}}),a}(t),n=this.formatSku(r,o),c=this.formatPriceInfo(n,i),{supportItemProps:u}=e;return this.points=!!T()(r,qe.f.POINTS,null),this.buyLimitGuideInfo=s,this.points&&(u=!1),this.setCtxData(r,"memberActivity"),this.setCtxData(s,"buyLimitGuideInfo"),Object(a.a)({},e,{sku:n,priceInfo:c,supportItemProps:u,memberActivity:r,buyLimitGuideInfo:s})},setPointsConfig(){this.setCtxData(this.shopConfig.pointsConfig,"pointsConfig")}})},Ke=o("+66q"),He=(e,t)=>{var o=((null==t?void 0:t.activities)||[]).find(t=>t.type===e.type);return o?Object(a.a)({},o.activityInfo,{activityInfo:o.activityInfo},e):e},ze=o("xyw3"),Ye=(e,t,o)=>t===o?Object(ze.a)(e).toYuan():Object(ze.a)(t).toYuan()+"-"+Object(ze.a)(o).toYuan(),Xe=o("3m7Z"),Qe={containerStyle:"display: inline-flex; align-items: center; height: 20px; padding: 0 var(--theme-goods-price-tag-padding, 6px); color: var(--ump-main-text, #ffffff); background: var(--ump-main-bg, #323233); border-radius:1rem;",preStyle:"font-size: 12px;",textStyle:"font-size: 16px; font-family: var(--price-font-family);font-weight: var(--theme-common-price-font-weight) 600; padding: 0;",sufStyle:"font-size: 12px; margin-left: 2px;",umpType:"coupon"},Je=(e,t,o)=>{var i=t.replace("券后￥","").split(" ");return Object(a.a)({},Qe,{preText:e,text:i[0],sufText:i[1]||"",type:o})},Ze=(Ke.f,{[Ke.a.HELPCUT]:e=>{var{activityId:t}=e;return{type:Ke.a.HELPCUT,identification:t}},[Ke.a.INSOURCING_FISSION]:e=>{var{umpAlias:t}=e;return{type:Ke.a.INSOURCING_FISSION,identification:t}},[Ke.a.LUCKYDRAW_GROUP]:e=>{var{activityId:t}=e;return{type:Ke.a.LUCKYDRAW_GROUP,identification:t}},[Ke.a.SECKILL]:e=>{var{umpAlias:t}=e;return{type:Ke.a.SECKILL,identification:t}}}),$e=[Ke.k.SECKILL],et=(e,t,o,i,s,r)=>{var n;n=r.umpSkuData;var{currentActivity:c={},umpActivity:u={}}=e,d=Object.keys(n).reduce((e,o)=>(e[o]=Object(a.a)({},t.goods,n[o],$e.includes(o)?{disableSoldoutSku:!0}:{}),e),t);return i&&(d=((e,t,o,i)=>{var{type:s,isStart:r}=i,n={};return Object.keys(e).forEach(i=>{var c=e[i],{noneSku:u,list:d}=c,{voucherPreferenceCopyWriting:l,couponSkuPrices:p={},couponPreferenceModels:[{isNewcomerVoucher:h=!1}]}=t,g=d,m=c.priceTags||[],f=Array.from(new Set([...(o.tags||[]),...(c.priceTags||[])])),v=f.reduce((e,t)=>Object(a.a)({},e,{[t.type]:t}),{}),b=!!s,{needMergeTag:y={},restTags:S}=(e=>{var t=e.findIndex(e=>Object.keys(Ke.l).indexOf(e.type)>-1),o=[...e.slice(0,t),...e.slice(t+1)];return{needMergeTag:e[t],restTags:o}})(f),C=b?v[s]:y,k=!1,P="券后￥",I="coupon";C&&(k=Object.keys(Ke.l).indexOf(C.type)>-1),k&&b&&(P=Ke.l[C.type],I=C.type);var O=l;h&&(P="新人专享￥",O=l.replace(/新人专享￥|券后￥/g,"")),C=Je(P,O,I);var w=Object(Xe.e)(p);u||(g=d.map(e=>{var{skuId:t}=e;if(!w[t])return e;var o=h?w[t].priceTitle.replace(/新人专享￥/g,""):w[t].priceTitle,s=Je(P,o,I),r=Object(a.a)({},e,{priceTitle:[s],tags:[s],tagsConfig:{[C.type]:s},id:t});return"depositExpansion"===i&&(r.tagsConfig=Object(a.a)({},r.tagsConfig,{[i+"Extra"]:{text:e.priceTitle}})),r})),i!==Ke.a.GROUP_ON&&i!==Ke.a.TIMELIMITED_DISCOUNT||r||(C={text:Ke.m[s]}),n[i]=Object(a.a)({},c,{priceTags:b?[C]:[C,...S],tags:b?[C]:[C,...S],list:g}),Ke.g.indexOf(i)>-1&&(n[i].priceTags=[...m,C],n[i].tags=[C])}),n})(d,u.coupon,o,c)),s&&(d=(e=>{var{goods:t={}}=e,{priceTags:o=[]}=t;return Object(a.a)({},e,{gift:Object(a.a)({},t,{activityInfo:{activityType:99999},priceTags:[...o,{text:"送礼"}],tags:[...o,{text:"送礼"}]})})})(d)),d},tt=[We,{state:{goodsActivity:{},umpActivity:null,alias:"",kdtId:0,query:{},goodsBaseInfo:{},goodsEstimatePriceData:{},marketing:{},currentActivity:{}},getActions:e=>({setActivityInfoForPrice(e){var t,{umpType:o}=e,a=(null==(t=Ze(o))?void 0:t(e))||{};this.setCtxData(a,"activityInfoForPrice")},setUmpShareIcon(e){var t=T()(this.marketing,"activities",[]).find(e=>e.type===Ke.a.SHARE_ENCOURAGE);return t?(Object(we.a)().log({et:"custom",ei:"view_share_activity",en:"分享有礼活动曝光",params:{activityId:t.activityId}}),Object(a.a)({},e,{color:"var(--ump-icon, #323233)",icon:"point-gift",wordStyle:"color: var(--ump-icon, #323233)",animation:!0})):e},parseUmpActivies(t){try{var o,{sku:i={},priceInfo:s={},activity:r={},marketing:n={},pageFeature:c={},ump:u}=t,d=((e,t)=>{var o;o=e.ump;var{umpActivity:a,marketActivity:i,promotionActivity:s}=o,{currentActivity:r}=o,n=["seckill","tuan","fCode","auction"];return Object.keys(a).forEach(t=>{var o="ladderGroupOn"===t?"groupOn":t;Ke.f.indexOf(t)>-1&&n.includes(o)&&(e.pageFeature.showMultiStoreRecommend=!1)}),r=He(r,e.marketing),Object.keys(i).forEach(t=>{i[t]=He(i[t],e.marketing)}),{umpActivity:a,currentActivity:r,marketActivity:i,promotionActivity:s}})(t);this.goodsActivity=r;var l=[],{umpActivity:p,currentActivity:h={}}=d;Object.getOwnPropertyNames(p).forEach(e=>{l.push((e=>{var{type:t="",couponPreferenceModels:o=[],id:a,activityId:i,alias:s,activityAlias:r}=e;switch(t){case Ke.a.COUPON:return{act_id:o.map(e=>e.id).join(","),act_type:t};default:return{act_type:t,act_id:a||i||s||r||""};}})(p[e]))}),e.logger.log({et:"custom",ei:"view_goods",params:{ump_params:l}}),o=u.isCoupon;var{showGiftBtn:g}=c,m=et(d,i,s,o,g,u),f=((e,t,o,i,s)=>{var{currentActivity:r={},umpActivity:n={}}=e,{type:c,subType:u,ladderPrice:d={}}=r,l=u||c;if(!l){if(i){var{coupon:p={}}=n,{voucherPreferenceCopyWriting:h,couponPreferenceModels:[{isNewcomerVoucher:g=!1}]}=p,{tags:m=[]}=o;if(m.forEach((e,t)=>{Object.keys(Ke.l).indexOf(e.type)>-1&&(m[t]=Je(Ke.l[e.type],h,e.type))}),g){var f=h.replace(/新人专享￥|券后￥/g,"");m=[Je("新人专享￥",f,"coupon")]}else 0===m.length&&h&&(m=[Je("券后￥",h,"coupon")]);return Object(a.a)({},o,{tags:m})}return o}var v={},b="ladderGroupOn"===l;if(b){var y=-1,S=-1;Object.keys(d).forEach(e=>{d[e].forEach(e=>{var{skuPrice:t}=e;y=y<0?t:Math.min(y,t),S=S<0?t:Math.max(S,t)})}),v={ladderMinPrice:y,ladderMaxPrice:S}}var C=t[l],{price:k,minPrice:P,maxPrice:I,oldPrice:O,oldMinPrice:w,oldMaxPrice:D,tags:x=[],maxDepositPrice:T,minDepositPrice:_,startPrice:A,stockNum:B}=C,j=!!l&&Ke.i.indexOf(l)>-1,E=o.hideStock||["seckill","helpCut","auction"].indexOf(l)>-1,M=Object(a.a)({hideStock:E,showPriceBlock:!!(()=>{var{presale:e}=s||{};if(!!e){var{preSaleEnd:t}=e,{joinActivityStatus:o}=r;return t<Date.now()&&+o===Ke.d.NOT_PARTICIPATE}return!1})()||!j,price:Ye(k,P,I),minPrice:b?v.ladderMinPrice:P,maxPrice:b?v.ladderMaxPrice:I,originPrice:Ye(O,w,D),depositPrice:Ye(_,_,T),originMinPrice:w,originMaxPrice:D,oldMinPrice:w,oldMaxPrice:D,tags:l===Ke.a.FCODE?[]:x,startPrice:A},v,{stockNum:B}),N={};return l===Ke.a.FCODE&&(N.soldNum=0,N.stockNum=1),Object(a.a)({},o,M,N)})(d,m,s,o,r);this.marketing=n,this.currentActivity=h;var v=T()(n,"activities",[]).find(e=>e.type===Ke.a.FANS_BENEFIT),b=T()(n,"activities",[]).find(e=>e.type===Ke.a.WECOM_FANS_BENEFIT),y=T()(n,"activities",[]).find(e=>e.type===Ke.a.SHARE_ENCOURAGE);return this.setCtxData(Object(a.a)({},d,{fansBenefit:v,wecomFansBenefit:b,isGroupOn:h.type===Ke.a.GROUP_ON,seActivity:y,buttonUmpTimelimitModel:this.marketing.buttonUmpTimelimitModel,isCoupon:o,isNotPresent:h.type!==Ke.a.PRESENT_EXCHANGE,marketing:this.marketing})),Object(a.a)({},t,{umpActivityData:d,sku:m,priceInfo:f})}catch(t){var S;throw t.message=(C="处理营销数据异常",k="parseUmpActivies",P=t.message,"goods-detail_ump_page-setup: "+C+", "+k+", "+P.toString()),null==(S=e.hummer)||S.capture(t),t}var C,k,P}})}].reduce((e,t)=>Object(Ge.b)(e,t),{}),ot={unInit:!1,ctxDataObj:{}};var at=o("q3MX"),it=e=>{try{var t=Object(we.a)(),{kdt_id:o,from_params:i,sl:s}=e,r=t.getLogParams(),{event:n,context:c}=r,{sl:u,from_params:d}=c,l=(()=>{var e,t,o=Object(at.b)({yai:"shop_guide_c",app:"ext-tee-wsc-goods",requestUrl:"https://tj1.youzan.com/v3/js/log"}),a=Object(we.a)();return o.setEvent(null==(e=a.getLogParams())?void 0:e.event),o.setUser(null==(t=a.getLogParams())?void 0:t.user),o})();(s||i||u||d)&&l.log(Object(a.a)({},n,{si:o,et:"view",ei:"customer_visit_with_sl",en:"客户访问带导购标页面",params:{sl:s,fromParams:i,ctxSl:u,ctxFromParams:d,bizChannel:"goods"}}))}catch(e){}},st=o("qTUJ"),rt=["unHandleError"],nt=null,ct=getApp(),{prefetchCache:ut={}}=ct||{},dt=Object.values(ut),lt=Object.keys(ut)||"",pt=dt.length;if(pt&&1===pt&&lt.includes("GoodsDetail")){var ht=dt[0];try{ht.value.then(e=>{e&&e.goodsData&&(nt=e)})}catch(e){}}class gt{constructor(e){var t;this.ctx=e.ctx,this.store=(t=this.ctx,Object(Fe.a)({state:()=>Object(a.a)({},ot,tt.state),getters:Object(a.a)({},tt.getters),actions:Object(a.a)({},Le(t),tt.getActions(t))})),this.store.setUnInit(e.unInit),this.init(e.unInit),this.initCloudData()}onPageHide(){setTimeout(()=>{Me.a.end({isPageHide:!0})})}beforePageCreate(){var{ctx:e}=this;e.logger.setPageAsyncLog(),this.getQuery().then(t=>{var{wecom_chat_id:o}=t;o&&e.logger.setContext({wecom_chat_id:o});var{slg:a=""}=t;((e,t)=>{e.logger.setEvent({params:{slg:t}}),e.logger.setContext({slg:t},t?30:-1)})(e,a)})}beforePageMount(){ct.logger.performance("page","pageload")}pageDestroyed(){this.clearGlobal()}setCtxData(e,t){return this.store.setCtxData(e,t)}getCtxData(e){return this.store.getCtxData(e)}initOid(){Object(be.b)(this,{oid:(e=>{var t=e;return e=>{var o=+e;o&&o!==t&&this.load({oid:o}),t=o}})(this.getOfflineId())})}init(e){if(void 0===e&&(e=!1),this._state={query:{},oid:0,staticData:{},asyncGoodsData:{},goodsSkuData:{goods:null},goodsData:{},userGoodsStateParams:{},isPageScrolled:!1},P.default.setGlobal("GOODS_BIZ_COMPONENTS",null),Object(Be.a)(),this.initOid(),Object(Fe.c)(this,["shopConfig","alias","kdtId","query","goodsBaseInfo"]),Object(be.e)(this,{getGoodsDetail:e=>{var{unHandleError:t}=e,o=Object(O.a)(e,rt);return this.getGoodsDetail(o,t).then(()=>this.getCtxData())}}),!e){Ce()||Me.a.start({name:Me.b.goods_detail,timeout:10});try{nt&&(this.setInitGoodsData(nt),nt=null)}catch(e){Me.a.end({name:Me.b.goods_detail,level:"error",extra:{message:(null==e?void 0:e.message)||(null==e?void 0:e.msg)||"商品数据处理异常"}})}Object(be.d)(this,{"page-container:scrollLocked":e=>{this._state.isPageScrolled=!!e}}),Object(be.e)(this,{setShareIcon:e=>this.store.setUmpShareIcon(e),updateCartCount:()=>this.updateCartCount()}),this.load().then(e=>{this.__isPrefetched&&!this.__isPrefetchReloaded&&(this.__isPrefetchReloaded=!0,this.load()),this.ctx.event.emit("goodsSetupInit",e)}).catch(e=>{var t,o="string"==typeof e;Me.a.end({name:Me.b.goods_detail,level:"error",extra:{message:o?e:(null==e?void 0:e.message)||(null==e?void 0:e.msg)||(null==e||null==(t=e.data)?void 0:t.msg)||"获取商品数据接口失败"}})})}}setInitGoodsData(e){var t,o,i;this._state.staticData=e;var s=M(this._state,e.shopConfig);this._state.goodsSkuData=s;var r=function(e,t){void 0===e&&(e={}),void 0===t&&(t={});var{goodsData:o,pageParams:i,shopData:s,shopMetaInfo:r,staticConfig:n}=e,c=K(o,{}),{price:u}=V(o,t),d=Object.freeze({showPriceBlock:!0,showOriginPrice:!0,price:u});return{goodsBaseInfo:Object(a.a)({firstRenderPriceInfo:d},L(o,i)),shopConfig:z(o.shopConfig),shopData:s,alias:o.alias,kdtId:s.kdtId,distribution:H(o,{}),goodsMetaInfo:c,staticConfig:n,shopBaseInfo:q(Object(a.a)({},o.shop,s),r)}}(e,s);return this.setCtxData(Object(a.a)({},r,{navigationText:r.goodsBaseInfo.title,cpsConfigKey:"cps_goods_recommend_goods_detail"})),function(e){void 0===e&&(e={});var{freightInsurance:t,supportFreightInsurance:o}=e;Object(we.a)().log({et:"custom",ei:"view_freight_insurance_data",en:"包退运费时间",params:{freightInsurance:t,supportFreightInsurance:o,typeFreightInsurance:typeof t}})}(null==r?void 0:r.shopConfig),0!==(null==r||null==(t=r.goodsBaseInfo)||null==(o=t.pictures)?void 0:o.length)&&null!=r&&null!=(i=r.goodsBaseInfo)&&i.pictures||Me.a.end({name:Me.b.goods_detail,type:"finish",extra:{message:"商品主图为空"}}),this.setGlobal(r),e}getQuery(){return this.__getQueryPromise||(this.__getQueryPromise=this.ctx.env.getQueryAsync().then(e=>(e=Object(st.a)(e),this._state.query=e,this.setCtxData(e,"query"),e))),Promise.resolve(this.__getQueryPromise)}setGlobal(e,t){void 0===t&&(t="GOODS_DATA"),P.default.setGlobal(t,Object(a.a)({},P.default.getGlobal(t),e))}clearGlobal(e){void 0===e&&(e="GOODS_DATA"),P.default.setGlobal(e,null)}load(e){this.store.setUserInfo();var{oid:t=this.getOfflineId()}=e||{};return this.getQuery().then(e=>Object(a.a)({},e,{oid:t})).then(e=>this.getGoodsDetail(e).then(e=>(this.updateCartCount(),this.prefetchDetailComponents(this.getCtxData()),this.ctx.process.invokePipe("updateBtnsUI"),e))).catch(e=>{throw"string"==typeof e&&wx.showToast({title:e,icon:"none"}),e})}getGoodsDetail(e,t){void 0===t&&(t=!1);var{ctx:o}=this,i=Object(a.a)({},e);"helpcut"===i.type&&(i.activityType="helpCut");var{alias:s}=e;if(!s||"undefined"===s||"null"===s)return Promise.reject("商品不存在");var{scene:r}=P.default.getAppOptions();return 1154===r&&this.setCtxData(s,"alias"),i.scene=r,function(e,t){var o="goodsDetail-"+t;Object(Se.c)(o).then(i=>{var s={},r={};if(i&&i.data){var{image:n={},title:c="",price:u=""}=i.data;r={goodsBaseInfo:{alias:t,title:c,pictures:[Object(a.a)({},n,{url:B()(n.url,"!260x0.jpg")})]},goodsPriceInfo:{price:u}}}Object(Se.e)(o),Object(Se.c)("goodsDetailRanta").then(o=>{var i=(null==o?void 0:o.data)||null;if(i){var{shopBaseInfo:n,theme:c,env:u,retail:d,kdtId:l,shopConfig:p,showTopBar:h}=i;s={shopBaseInfo:n,shopConfig:p,theme:c,env:u,retail:d,kdtId:l,showTopBar:h},i[t]&&(r=Object(a.a)({},r,ve()(i[t],["goodsBaseInfo","goodsMetaInfo","distribution"])))}Object.assign(e.data,s,r)})})}(o,s),Promise.all([xe(0,e),Oe(o,i)]).then(e=>{var[t,o]=e;this.__isPrefetched=o.__isPrefetched,this.clearGlobal();var a=o;return a=this.formatWeappStaticParams(a,t)}).then(e=>{e=this.setInitGoodsData(e),o.inited(),this.store.initStaticPage();var{shopMetaInfo:{isChainStore:t},pageFeature:a,marketing:i}=e;return t?_e(0,e):e}).then(e=>{try{return this.processUserGoodsStateData(e)}catch(e){var t;throw e.message="[商详页初始化-processUserGoodsStateData] "+e.message,e.isClientError=!0,null==o||null==(t=o.hummer)||t.capture(e),e}}).then(t=>{var a;return this.setGlobal(t),this.updateLocationAsync(t),o.event.emit("goodsSetupReady"),ct.trigger("goods-detail:page-skeleton:visible",!1),null==(a=o.hummer)||a.markRendered("goods-page-setup:ready"),ct.logger.performance("page","pagefinished",!1,o.env.route.substr(1)),it(e),t}).catch(o=>t?Promise.reject(o):Re(o,e,()=>{this.getGoodsDetail(e)})).then(e=>this.getGoodsDetailEnterPageParams(e)).then(e=>(this.parseWeappDataAfter(e),this.getStockRemindStatus(e),this.getRetailInfo(e),this.fetchSkuDirectOrder(e,i),this.setGlobal(e),e)).catch(o=>t?Promise.reject(o):(o.data=o.data||{},o.data.showError=!1,Re(o,e,()=>{this.getGoodsDetail(e)})))}processUserGoodsStateData(e){var t,o,i;void 0===e&&(e={}),this._state.userGoodsStateParams=e.userGoodsStateParams,this._state.asyncGoodsData=e,this._state.serverStatus=this.getServerStatus(e);var s=ie(this._state),{buyConfig:r,goodsActivity:n,goodsSkuData:c,goodsPriceInfo:u,serverStatus:d,pageFeature:l}=s,p=Object(a.a)({},this.getCtxData("goodsMetaInfo"),s.goodsMetaInfo),{supportItemProps:h,showStockLackReminder:g}=p;g&&c&&c.goods&&(c.goods.disableSoldoutSku=!1);var m=Object(a.a)({},e,s),{userGoodsStateParams:f,ump:v,marketing:b}=e,y={marketing:b,activity:n,sku:c,priceInfo:u,buyConfig:r,serverStatus:d,pageFeature:l,supportItemProps:h,buyLimitGuideInfo:e.buyLimitGuideInfo,userGoodsStateParams:f,ump:v},S=this.store.parseMemeberActivies(y),C=this.store.parseUmpActivies(S);p.showStockLackReminder&&null!=(t=C.sku)&&t.goods&&(C.sku.goods.disableSoldoutSku=!1);var k=null==(o=e.itemExtendInfo)?void 0:o.SKU_DECISION,P=Object(a.a)({},s,{goodsSkuData:C.sku,goodsPriceInfo:C.priceInfo,goodsMetaInfo:Object(a.a)({},p,this.getCtxData("goodsMetaInfo"),{supportItemProps:C.supportItemProps}),multiSkuDecision:!k||k.ignoreItem?{}:k,goodsCombineInfo:ae(e.goodsData),wholesalerModel:m.wholesalerModel,voucherModelList:(null==(i=e.goodsData)?void 0:i.voucherModelList)||[],userGoodsStateParams:f,pageParams:m.pageParams});return this.setGlobal(Object(a.a)({},S,C)),this.setCtxData(P),Ce()||setTimeout(()=>{return e=this.getCtxData(),void Object(Se.c)("goodsDetailRanta").then(function(t){void 0===t&&(t={});var{alias:o,kdtId:a,goodsBaseInfo:i,shopBaseInfo:s,shopConfig:r,goodsMetaInfo:n,theme:c,env:u,retail:d,distribution:l,showTopBar:p}=e,h=Object.assign({},t.data),{goodsRecord:g=[]}=h;h.shopBaseInfo=s,h.shopConfig=r,h.theme=c,h.env=u,h.retail=d,h.kdtId=a,h.showTopBar=p,(g=g.filter(e=>e!==o)).push(o),g.length>10&&delete h[g.shift()],h.goodsRecord=g,h[o]={goodsBaseInfo:i,goodsMetaInfo:n,distribution:l},Object(Se.g)("goodsDetailRanta",h)});var e},5e3),Promise.resolve(m)}updateCartCount(){var{shopConfig:e={},pageSwitch:t={}}=this.getCtxData();return+e.hideShoppingCart||!t["cart-count"]?Promise.reject():(this.__updateCartCount||(this.__updateCartCount=this.ctx.process.invokePipe("beforeRefreshCartCount").then(e=>void 0!==e?e:Object(se.default)({path:"/wscgoods/detail-api/cart-count.json",withCredentials:!0})).then(e=>(this.setGlobal({cartCount:e}),this.ctx.data.cartCount=e,this.__updateCartCount=null,e)).catch(e=>{throw this.__updateCartCount=null,e})),this.__updateCartCount)}updateLocationAsync(e){var t;if(e.offlineData.id)e.offlineData.needGetLocation=!0,xe(this.ctx,e.offlineData).then(t=>{var o,{lat:a,lng:i}=t,{lng:s,lat:r}=e.offlineData.address||{},n={distance:Object(Y.calculateDistance)(r,s,a,i),lng:i,lat:a};(e.pageFeature.showMultiStoreRecommend?(o={currentStoreId:e.offlineData.id,lng:i,lat:a,goodsId:e.goodsData.goods.id,kdtId:+e.goodsData.kdtId},de.listGoodsSalableStore?Promise.reject():(de.listGoodsSalableStore=!0,Object(se.default)({path:"/wscgoods/detail-api/list-goods-salable-store.json",data:o,method:"POST",withCredentials:!0}))):Promise.resolve([])).then(t=>{var o=this.getCtxData("multistore")||{};Object.assign(o,X(e.offlineData,{geoLocationData:n,salableStores:t}),{asyncGetLocationFinished:!0}),this.setCtxData(o,"multistore")})});else if((null==(t=e.physicalStores)?void 0:t.shopCount)>0){e.offlineData.needGetLocation=!0;xe(this.ctx,e.offlineData).then(e=>{var{lat:t,lng:o}=e;return new Promise(e=>{var i;Object(se.default)({method:"GET",path:"/wscshopcore/getStoreConfig.json"}).then(s=>{i=s?s.isNewTemplate?s:JSON.parse(s.components)[0]||JSON.parse(s.components):{showType:0},e(Object(a.a)({lat:t,lng:o},i))}).catch(s=>{i={showType:1},e(Object(a.a)({lat:t,lng:o},i))})})}).then(e=>{var t,{lat:o,lng:i,showType:s}=e;(t={showType:s,lon:i,lat:o,storeName:""},Object(se.default)({method:"GET",path:"/wscshopcore/getPhysicalStoreList.json",data:t})).then(e=>{var{items:t}=e,o=t[0],i=this.getCtxData("physicalStores");i.physicalStoreBasicInfoModels.length&&(Object.assign(i.physicalStoreBasicInfoModels[0],{physicalStoreName:null==o?void 0:o.storeName,physicalStoreAddress:null==o?void 0:o.storeAddress,distance:null==o?void 0:o.distance}),this.setCtxData({physicalStores:Object(a.a)({},i)}))})})}}getGoodsDetailEnterPageParams(e){return this.ctx.process.invokePipe("getGoodsDetailEnterPageParams").then(t=>Promise.resolve(Object(a.a)({},e,{goodsEnterPageParams:t})))}fetchSkuDirectOrder(e,t){var o,{goodsExtendInfo:a}=e;if(Object.values(a).some(e=>"SKU_DIRECT_ORDER"===e.type&&e.baseSupportSkuDirectOrder)){var i=T()(e,"goodsData.goods.alias"),{isGoodsWeappNative:s,scene:r,TRADE_MODULE_ORDER:n,from_source:c}=t;(o={alias:i,isGoodsWeappNative:s,scene:r,from_source:c,TRADE_MODULE_ORDER:n},Object(se.default)({path:"/wscgoods/tee-app/sku-direct-order-complete.json",data:o,withCredentials:!0})).then(e=>{var{userStateSupportSkuDirectOrder:t=!1}=e;this.setCtxData(t,"userStateSupportSkuDirectOrder"),this.ctx.process.invokePipe("updateSupportSkuDirectOrder",{alias:i,isSkuDirectOrder:t}),t&&this.ctx.process.invokePipe("updateBtnsUI")})}else this.setCtxData(!1,"userStateSupportSkuDirectOrder")}getOfflineId(){var e=this.getCtxData("oid")||0,{query:t={}}=this._state;return+e||+t.oid||0}getServerStatus(e){var t=+new Date,{serverTimestamp:o=+new Date}=e;return{fetchSuccess:!0,serverDeltaTime:o-t,clientTimestamp:t,serverTimestamp:o}}getStockRemindStatus(e){var{goods:{id:t},skuInfo:{skuStocks:o}}=e.goodsData,{showStockLackReminder:i}=this.getCtxData("goodsMetaInfo");if(i){var s={itemId:t,remindTypeEnum:"ITEM_STOCK_REMIND"},r=[];o&&o.length>0&&(r=o.filter(e=>0===e.stockNum).map(e=>e.skuId),s.skuIds=r.join(",")),Object(se.requestV2)({method:"POST",path:"/wscgoods/hasSaleReminderByBatch.json",data:s,withCredentials:!0}).then(e=>{var t={};o&&o.length>0?r.length>0&&e.forEach((e,o)=>{t[r[o]]=e}):t.hasRemindSpuStock=e,this.setCtxData(Object(a.a)({},this.getCtxData("goodsMetaInfo"),{stockRemindStatus:t}),"goodsMetaInfo"),this.ctx.process.invokePipe("updateBtnsUI")}).catch(e=>{Object(Ae.b)(e,{message:"获取补货提醒状态失败，请稍后重试"})})}}prefetchDetailComponents(e){var{goodsBaseInfo:t,shopBaseInfo:o,env:a}=e,{platform:i,isDangerous:s}=a;if(o.kdtId&&t.alias&&void 0!==i){var r,n={alias:t.alias,isFastBuy:T()(t,"fastbuyFeature.isFastBuy",void 0),platform:i,danger:Number(s),bizName:"itemDetail",queryKeys:"alias,platform",stage:100,teeEnv:P.default.getEnv()},c=(r=n,Object(se.requestUseCdn)({path:"/wscdeco/biz-component/list.json",data:r,withCredentials:!0}));P.default.setGlobal("GOODS_BIZ_COMPONENTS",c)}}onPullDownRefresh(){this._state.isPageScrolled||this.load().then(()=>{Object(je.b)()}).catch(()=>{Object(je.b)()})}getRetailInfo(e){var t=T()(e,"goodsData.goods.alias");7===T()(e,"goodsData.shop.shopType")&&function(e){return Object(se.default)({path:"/v2/showcase/goods/retailSellingShops.json",data:{alias:e}})}(t).then(e=>{if(e.length>0){var t=e[0];this.setCtxData({show:t.stock_num>0,address:t.address},"retail")}})}getPlatform(e){var t,o;null==(t=(o=this.ctx.lambdas).getPlatform)||t.call(o).then(t=>{e.platform=t})}formatWeappStaticParams(e,t){var{lng:o,lat:a}=t;ct.logger.performance("app","pageshow");var i=this.ctx.env.route;ct.logger.performance("page","pageshow",!1,i.substr(1)),this.getPlatform(e);var{lng:s,lat:r}=e.offlineAddress||{},n=Object(Y.calculateDistance)(r,s,a,o);return e.geoLocationData={distance:n,lng:o,lat:a},e.userGoodsStateParams=Te(e,{lng:o,lat:a}),e}parseWeappDataAfter(e){var t=T()(e,"goodsData.goods.id"),o=T()(e,"goodsData.goods.title"),i=T()(e,"goodsEnterPageParams",{});this.ctx.data.isWxvideoFastBuy||this.ctx.logger.setPageInitConfig({pageType:"g",pageId:t,title:o,eventParams:Object(a.a)({},i,{goods_id:t})}),setTimeout(()=>this.logLive(e),2e3)}logLive(e){var{room_id:t,roomId:o}=this._state.query,{goodsData:a={},shopMetaInfo:i={}}=e,{alias:s}=a,{isChainStore:r,kdtId:n,rootKdtId:c}=i,u=t||o;if(u&&s)return Object(se.default)({path:"/wscshop/mplive/collect.json",withCredentials:!0,data:{alias:s,kdtId:r?c:n,roomId:u}})}initCloudData(){}}gt.lambdas={checkFromChannelsOpenFlow:ye.c,checkFromShowcase:ye.d,checkIsChannels:ye.e,checkIsHalfScreen:ye.g,checkIsNeedSyncOrderScene:ye.h,checkIsOpenByLiveBag:ye.i,checkIsOpenByLiveGoodsShare:ye.j,checkIsWxvideoLive:ye.l};var mt=o("e5Fe"),ft=o.n(mt);class vt{constructor(e){this.ctx=e.ctx}}vt.widgets={Main:ft.a};var bt=o("W3qh"),yt=o("NV8i"),St=o("mjlp"),Ct=o("q2rP"),kt=o("9NdL"),Pt=o("Hkr4"),It=o.n(Pt);class Ot{constructor(e){this.ctx=e.ctx}}Ot.widgets={Main:It.a};var wt=o("2Pst"),Dt=o("QNh1"),xt=o("bIWf"),Tt=o("24it"),_t=o.n(Tt),At=o("I5NY"),Bt=o.n(At),jt=o("i9q0"),Et=o.n(jt),Mt=o("A576"),Nt=o.n(Mt),Rt=o("Mrej"),Gt=o.n(Rt),Ft=o("a5jC"),Lt=o.n(Ft),Ut=o("PKOW"),Vt=o("tmLU"),qt=getApp();function Wt(e){var t=Object(a.a)({useVersion2:!0,defaultPointDeductEffect:!0,useNewCoupon:!0,isSupportDefaultSelfFetch:!0,useOrderKeep:!0,isOptimalSolution:!0,isOverlyingCoupon:!0,isNewMemberFlow:!0},e);return qt.getShopInfo().then(e=>(Object(me.e)(e)&&Object.assign(t,{isSupportSpecialPeriodCost:!0}),Object(se.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/prepare-by-book-key.json",data:t})))}class Kt{constructor(e){this.ctx=e.ctx,this.ctx.process.define("navigateToTradeBuy",this.navigateToTradeBuy.bind(this))}navigateToTradeBuy(e){var{navigateParams:t,requestParams:o={}}=e;Object(Ut.e)().then(e=>{var{bookKey:i=""}=t,s=Object(a.a)({bookKey:i},o),r=Object(a.a)({},t);Object(Vt.c)({navigatePath:"trade-buy",navigateCb:t=>{e.order&&(r.prefetchKey=t),Object(Ut.f)({pageType:Ut.b.ORDER,query:r})},prefetchCb:()=>Wt(s)})})}}Kt.lambdas={getTradeBuyPreFetchQuery:function(){var e=qt.tradeBuyPreFetchQuery?Object(a.a)({},qt.tradeBuyPreFetchQuery):null;return qt.tradeBuyPreFetchQuery=null,e},getTradeBuyPageData:async function(e){var{prefetchKey:t,params:o}=e;return Object(Vt.b)({prefetchKey:t,normalFetchCb:()=>Wt(o)})}};class Ht{constructor(e){this.ctx=e.ctx,new Kt(e)}}Ht.lambdas=Object(a.a)({},Kt.lambdas),Ht.widgets={Main:_t.a,PresentGoods:Et.a,Price:Bt.a,OrderKeepDialog:Lt.a,OrderKeepNavigator:Nt.a,OrderKeep:Gt.a};var zt={state:{themeColors:{},points:{usePoints:"",userPoints:"",totalPoints:"",available:"",externalPoint:""},pointsName:"积分"},getters:{themeStyle(){return"--theme-general:"+this.themeColors.general},pointsDescription(){var{points:e,point:t,pointsName:o}=this;return"共"+t+o+"，本单抵扣"+e.totalPoints+o},point(){var{points:e}=this;return e.externalPoint||e.userPoints}},actions:{}},Yt=1,Xt=2,Qt={state:{themeColors:{},isShowPrompt:!1,pointDeduction:{status:0,isUse:!0},pointsName:"积分",orderCreated:!1},getters:{useConditions(){var e=[],{pointsName:t}=this,{minAmount:o,rate:a,maxDeductionAmount:i,maxDeductionType:s,maxDeductionRate:r,pointDeductionRatioType:n,deductionRequiredPoints:c,deductionAmount:u}=this.pointDeduction||{},d=2===n,l=d?c:a,p=d?Math.max(u,o/100):o/100,h=1;return e.push(h++ +"、订单金额大于"+p+"元"),e.push(h++ +"、"+t+"数量大于"+l),s&&s!==Yt||i>0&&e.push(h++ +"、每笔订单最多抵"+i/100+"元"),e.push(h++ +"、部分商品不可用"),e.push(h++ +"、"+t+"不可以抵运费"),s===Xt&&e.push(h++ +"、最高可抵订单金额的"+r+"%"),e},disableValueClass(){var{pointDeduction:e}=this,{status:t}=e||{};return 2===t?"point-deduction__disable--value":""},needLink(){var{pointDeduction:e}=this,{status:t}=e||{};return 3===t},pointPrice(){var{pointDeduction:e}=this,{rate:t,canCostPoints:o,pointDeductionRatioType:a,deductionRequiredPoints:i,deductionAmount:s}=e||{},r=2===a;return"-￥"+(o*((r?s:1)/(r?i:t))).toFixed(2)},pointDesc(){var{pointsName:e,pointDeduction:t}=this,{status:o,userPoint:a,minAmount:i,rate:s,canCostPoints:r,pointDeductionRatioType:n,deductionRequiredPoints:c,deductionAmount:u,isUse:d}=t||{},l=2===n,p=l?c:s;if(!(o&&a&&i&&p))return"";var h=l?Math.max(u,i/100):i/100;switch(o){case 1:return"共"+a+e+"，满"+p+e+"可用";case 2:return"可用"+e+"抵现不足"+h+"元";case 3:return r>0?d?this.pointPrice:""+r+e+"可用":"";default:return"";}}},getActions:function(e){return{showInfoDialog(){this.isShowPrompt=!0},closeInfoDialog(){this.isShowPrompt=!1},onSwitchChange(){if(3===this.pointDeduction.status){var t=!this.pointDeduction.isUse;e.process.invoke("setPointDeductionUsed",t),e.process.invoke("fetchShow",{isUsePointDeduction:t})}}}}},Jt=o("x5Yp"),Zt={NO_DISCOUNT:"暂无会员优惠可用",CANT_USE_IN_STORE:"暂无本店可用",CANT_USE_OVERLAY:"不可与付费卡叠加使用",HAS_MEMBER_DISCOUNT:"有可使用的会员优惠",EMPTY:""},$t={state:{showTips:!1,showMembership:!1,themeColors:{},themeCSS:"",customerCards:{list:[],id:null},display:{openDisplayCard:!1},unavailableCustomerCards:{list:[]},displayCard:{},displayFreeCard:{},orderCreated:!1},getters:{showMembershipCell(){var{EMPTY:e,NO_DISCOUNT:t}=Zt;return(this.hasCustomerCards||this.hasOneDisplayCard||this.hasDisabledCustomerCards)&&![e,t].includes(this.membershipTitle)},showCustomerCardCheck(){return this.hasOneCustomerCards&&!this.hasDisabledCustomerCards},canMembershipLink(){var{customerCards:e,unavailableCustomerCards:t}=this,o=e.list?e.list.length:0,a=t.list?t.list.length:0;return o+a>1||o+a===1&&1===a},isMembershipDisabled(){var{membershipTitle:e}=this,{NO_DISCOUNT:t,CANT_USE_IN_STORE:o,CANT_USE_OVERLAY:a}=Zt;return[t,o,a].includes(e)},chosenCustomCard(){var{list:e=[],id:t}=this.customerCards||{};return e.find(e=>e.id===t)},hasOneDisplayCard(){return!Object(Jt.a)(this.displayCard)||!Object(Jt.a)(this.displayFreeCard)},isMembershipLink(){var{orderCreated:e,customerCards:t,unavailableCustomerCards:o,hasDisabledCustomerCards:a}=this,i=t.list?t.list.length:0,s=o.list?o.list.length:0;return!e&&(i+s>1||i+s===1&&a)},hasDisabledCustomerCards(){var e,t;return!(null==(e=this.unavailableCustomerCards)||null==(t=e.list)||!t.length)},hasCustomerCards(){var e,t;return!(null==(e=this.customerCards)||null==(t=e.list)||!t.length)},hasOneCustomerCards(){var e,t;return 1===(null==(e=this.customerCards)||null==(t=e.list)?void 0:t.length)},displayCustomerCard(){return this.hasOneCustomerCards?this.customerCards.list[0]:this.chosenCustomCard||{}},membershipTitle(){return this.displayCustomerCard.name?this.displayCustomerCard.name:this.display.openDisplayCard?this.hasCustomerCards?Zt.CANT_USE_OVERLAY:"":this.hasCustomerCards?Zt.HAS_MEMBER_DISCOUNT:this.hasDisabledCustomerCards?Zt.CANT_USE_IN_STORE:Zt.NO_DISCOUNT}},getActions:function(e){return{hideMembershipDialog(){this.showMembership=!1},onShowMembershipTips(){this.showTips=!0},onHideMembershipTips(){this.showTips=!1},onClickMembershipCell(){this.showMembership=this.isMembershipLink},onMembershipChangeSwitch(t){if(!this.orderCreated){var o=t?this.customerCards.list[0].id:"";e.process.invoke("setCustomCard",o),t&&this.hasOneDisplayCard&&e.process.invoke("setDisplayCard",!1),e.process.invoke("fetchShow",{setCustomerCard:!0})}},onMembershipSelect(t){var{customerCards:o,orderCreated:a,hasDisplayCard:i}=this,s=o.id;if(a||s===t)this.hideMembershipDialog();else{e.process.invoke("setCustomCard",t),t&&i&&e.process.invoke("setDisplayCard",!1),e.logger.log({et:"custom",ei:"trade_buy_set_member_ship",en:"切换会员优惠",pt:"trade",params:{desc:JSON.stringify(t)}});var[r]=e.process.invoke("fetchShow");r.then(()=>{this.hideMembershipDialog()}).catch(()=>{e.process.invoke("setDisplayCard",s)})}}}}},eo=o("87Y/"),to=o.n(eo),oo={currentAddressData(){return this.currentAddress},hasCurrentAddress(){return!!this.currentAddress.areaCode},hasDisplayCard(){return!Object(Jt.a)(this.displayCard)},hasFreeMemberCard(){return!Object(Jt.a)(this.displayFreeCard)},freecardBenefitInfo(){var{freeCardDesc:e}=this.displayFreeCard;return e||"免费领取会员"},displayCardStyles(){var{general:e="#ee0a24"}=this.themeColors||{},{cardType:t}=this.displayCard,o=1===t;return{themeColor:e,iconColor:o?e:"#1F2231",themeStyle:"\n        padding: 0 12px 8px; background-color: #fff;\n        --theme-color: "+(o?e:"#202332")+";\n        --bg-color: "+(o?to()(e,.06):"#fff3e4")+";\n        --title-color: "+(o?"#111":"#51351d")+";\n        --discount-color: "+(o?e:"#51351d")+";\n        --desc-color: "+(o?"#969799":"rgb(81, 53, 29, .5)")+";\n        --price-color: "+(o?"#333":"#51351d")+";\n        --expiry-date-color: "+(o?"#999":"#A89480")+";\n        --protocol-name-color: "+(o?e:"#51351d")+";\n        --coupon-guide-bg-color: "+(o?"#fff":"#1F2231")+";\n        --coupon-guide-color: "+(o?e:"#FFE6CC")+";\n      ",couponGuideStyle:(this.display.openDisplayCard?"":"animation: coupon-guide-animate 1.8s linear; animation-fill-mode: forwards;")+"\n          transform: scale(0) rotate(4deg);"}}},ao=o("AGZf"),io={state:{themeColors:{},display:{openDisplayCard:!1},displayCard:{},displayFreeCard:{},orderCreated:!1,currentAddress:{},showFreeMemberDialog:!1,agreeTitle:"商家会员卡注册及授权协议",agreeDetail:"",kdtId:0},getters:oo,getActions:function(e){return{postLog(t){e.logger&&e.logger.log(t)},onDisplayCardToggle(t){var{orderCreated:o,display:a}=this;if(!o){var i,{openDisplayCard:s}=a;e.process.invoke("setDisplayCard",!s),!0==!s&&e.process.invoke("setCustomCard",null),e.process.invoke("setIgnoreVirtualCoupon",!t||t.ignoreVirtualCoupon),t.ignoreVirtualCoupon||(i={bigsetCoupon:!0});var[r]=e.process.invoke("fetchShow",i);r.then(()=>{t.conflictTip&&Object(ao.a)(t.conflictTip),!t.ignoreVirtualCoupon&&this.onShowCouponList()}).catch(()=>{e.process.invoke("setDisplayCard",s)})}},onShowVirtualCouponList(t){var o;e.process.invoke("setIgnoreVirtualCoupon",!t||t.ignoreVirtualCoupon),t.ignoreVirtualCoupon||(o={bigsetCoupon:!0});var[a]=e.process.invoke("fetchShow",o);a.then(()=>{!t.ignoreVirtualCoupon&&this.onShowCouponList()})},onRegister(){var t;this.postLog({et:"click",ei:"click_trade_memberfree",en:"下单页入会组件点击",params:{freeCardDesc:(null==(t=this.displayFreeCard)?void 0:t.freeCardDesc)||""}});var{areaCode:o,userName:a}=this.currentAddressData,i=[{attributeId:2,attributeType:1,value:a||"匿名用户"},{attributeId:6,attributeType:1,value:o}];Object(se.requestV2)({path:"/wscuser/scrm/api/benefitcard/join-free-level-member.json",method:"POST",data:{attributeList:i,clickWay:0,sceneType:1,member_src_way:"900"},withCredentials:!0}).then(t=>{if(t){var[o]=e.process.invoke("fetchShow");o.then(()=>{var e;this.postLog({et:"view",ei:"view_trade_memberfreetoast",en:"下单页入会成功",params:{freeCardDesc:(null==(e=this.displayFreeCard)?void 0:e.freeCardDesc)||""}}),Object(ao.a)("注册成功，已为你选择最佳优惠")}).catch(e=>{Object(Ae.b)(e,{message:"注册失败，请稍后重试"})})}}).catch(e=>{Object(Ae.b)(e,{message:"注册失败，请稍后重试"})})},openAgree(e){Object(se.default)({path:"/wscuser/scrm/api/benefitcard/agreement-by-alias.json",method:"GET",data:{alias:e},withCredentials:!0}).then(e=>{var t,{components:o=[]}=e;this.agreeTitle=e.title,this.agreeDetail=(null==(t=o[0])?void 0:t.content)||"",this.showFreeMemberDialog=!0})},handleFreeMemberClose(){this.showFreeMemberDialog=!1}}}},so={state:{pay:{},showList:!1,themeColors:{},themeCSS:"",showActivityDialog:!1,isDirtyActivityDialog:!1},getters:{activityValue(){var e,t=(null==(e=this.pay)?void 0:e.orderPromotions)||[],o=t.reduce((e,t)=>e+t.decrease,0);return o?"-￥"+(o/100).toFixed(2):t.map(e=>e.name).slice(0,3).join("，")},orderPromotions(){var e;return(null==(e=this.pay)?void 0:e.orderPromotions)||[]}},actions:{onActivityDialogClose(){this.showActivityDialog=!1},onActivityCellClick(){this.showActivityDialog=!0,this.isDirtyActivityDialog=!0}}},ro=e=>(e/100).toFixed(2),no={allCoupons(){return this.couponModel.availableCoupons||[]},chosenCoupon(){return this.couponModel.chosenCoupon||{}},chosenCoupons(){var{length:e}=Object.keys(this.chosenCoupon);return this.couponModel.chosenCoupons||e&&[this.chosenCoupon]||[]},allDeliveryCoupons(){return this.couponModel.availableDeliveryCoupons||[]},unavailableDeliveryCoupons(){return this.couponModel.unavailableDeliveryCoupons||[]},chosenDeliveryCoupon(){return this.couponModel.chosenDeliveryCoupon||{}},chosenDeliveryCoupons(){var{length:e}=Object.keys(this.chosenDeliveryCoupon);return this.couponModel.chosenDeliveryCoupons||e&&[this.chosenDeliveryCoupon]||[]},isRecommendedCoupons(){return this.couponModel.isRecommendedCoupons},newCouponValue(){var e=this.chosenCoupons.reduce((e,t)=>{var o,a;return e+(null!=(o=null!=(a=t.value)?a:t.denominations)?o:0)},0);return ro(e)},newDeliveryCouponValue(){var e=this.chosenDeliveryCoupons.reduce((e,t)=>{var o,a;return e+(null!=(o=null!=(a=t.value)?a:t.denominations)?o:0)},0);return ro(e)},hasGoods(){var e,t;return null==(e=this.goods)||null==(t=e.list)?void 0:t.length},isShowCouponCell(){var e,t,o,a=null==(e=this.state)||null==(t=e.coupon)?void 0:t.showCoupon,i=!(null!=(o=this.display)&&o.forbidCoupon);return!!(a&&this.hasGoods&&i)},isShowDeliveryCouponCell(){var e,t,o,a;return!!(null!=this&&null!=(e=this.allDeliveryCoupons)&&e.length||null!=this&&null!=(t=this.unavailableDeliveryCoupons)&&t.length)&&!(!(null==(o=this.state)||null==(a=o.coupon)?void 0:a.showFreightCoupon)||!this.hasGoods)},tagBackgroundColor(){return to()(this.themeColors.general,.2)},availableCoupons(){return this.couponModel.availableCoupons||[]},unavailableCoupons(){return this.couponModel.unavailableCoupons||[]},chosenCouponIndex(){return this.chosenCoupon.id||this.couponModel.chosenId}},co=o("taYb"),uo=o("DXKY"),lo={state:{state:{},couponModel:{},order:{newCouponProcess:!1},goods:{},display:{},themeColors:{},exchangeButtonText:"兑换",exchanging:!1,lastCouponList:[],isInCouponOverWhitelist:!1,showCouponList:!1,couponListDirty:!1,showCouponListGroupType:null},getters:no,getActions:function(e){return{onShowCouponList(t){this.showCouponListGroupType=t,this.showCouponList=!0,this.couponListDirty=!0,e.event.emit("showCouponList",t)},onCouponListClose(){this.showCouponList=!1,this.handleMetuxToast()},onCouponChange(t){e.process.invoke("setCouponChosenIdProcess",t),this.lastCouponList=this.couponModel.availableCoupons||[]},exchangeCoupon(t){var[o]=e.process.invoke("exchangeCouponPromise",t);o.then(t=>{var o=co.a.toCamelCase(t);this.availableCoupons.some(e=>e.id===o.id)?Object(ao.a)("该优惠码你已经拥有，已为你自动选中～"):(e.process.invoke("addCouponProcess",o),Object(ao.a)("兑换成功")),this.couponModel.chosenId!==o.id&&(this.lastCouponList=this.couponModel.availableCoupons||[],e.process.invoke("setCouponChosenIdProcess",o.id)),this.finishExchange()}).catch(e=>{Object(ao.a)(e.msg||"兑换失败"),this.finishExchange()})},onExchange(e){this.exchanging||(this.exchanging=!0,this.exchangeButtonText="验证中...",this.exchangeCoupon(e))},finishExchange(){this.exchanging=!1,this.exchangeButtonText="兑换",uo.a.trigger("finishExchange")},onCouponClear(){this.onChange(-1),this.onClose()},handleMetuxToast(){var e=this.lastCouponList.find(e=>e.id===this.chosenCouponIndex);if(e){var{metuxPromotions:t=[]}=e;t.length>0&&(Object(ao.a)("该优惠券与部分活动不可叠加使用"),e.metuxPromotions=[])}}}}},po=o("mztD"),ho=o("sqpL");function go(e,t){var o,a;if(null==e||null==t)return!1;var i=null==(o=e.plusBuyComponent)?void 0:o.showPlusBuyComponent,s=null==(a=t.exchangeGoodsList)?void 0:a.length;return i&&s}function mo(e,t){var o;return null==e||null==t?[]:(null==(o=e.list)?void 0:o.filter(e=>{var o;return null==(o=t.selected)?void 0:o.some(t=>e.fromTmpAdded&&t.goodsId===e.goodsId)}))||[]}var fo={state:{plusBuy:{},plusSwipe:{closeStatus:!1}},getters:{showPlusBuy(){var{display:e,plusBuy:t}=this;return go(e,t)&&this.plusBuyGoodsList.length},showPlusPop(){var{display:e,plusBuy:t,plusSwipe:o}=this;return go(e,t)&&this.plusBuyGoodsList.length&&t.showExchangeGoodsPop&&!o.closeStatus},plusBuyGoodsList(){var{goods:e,plusBuy:t}=this;return function(e,t){return(t.exchangeGoodsList||[]).map(t=>{var o,i=null==(o=e.list)?void 0:o.find(e=>e.fromTmpAdded&&t.goodsId===e.goodsId);if(!Object(Jt.a)(i))return Object(a.a)({},t,{desc:Object(ho.a)(i),price:(i.payPrice/100).toFixed(2),originalPrice:(i.price/100).toFixed(2),original_Price:i.price,picture:Object(po.a)(i.imgUrl,"!180x180.jpg")});var s=Object(a.a)({},t,{price:(t.exchangePrice/100).toFixed(2),originalPrice:(t.originalPrice/100).toFixed(2),original_Price:t.originalPrice});try{s.picture=Object(po.a)(JSON.parse(t.picture)[0].url,"!500x500.jpg")}catch(e){s.picture=""}return s})}(e,t)},selectedCount(){var{goods:e,plusBuy:t}=this;return function(e,t){return mo(e,t).length}(e,t)},payPrice(){var{goods:e,plusBuy:t}=this;return function(e,t){return(mo(e,t).reduce((e,t)=>e+t.payPrice,0)/100).toFixed(2)}(e,t)}},actions:{closePlusSwipe(){this.plusSwipe.closeStatus=!0}}},vo={state:{prepareData:{},confirmData:null},getters:{hasReward(){return this.state.hasPromotion},promotionInfo(){return this.state.promotionInfo},umpBlockBase(){return this.state.umpBlockBase}},getActions:function(e){return{showRewardPopup(t){e.event.emit("reward:show",{show:t})},confirmBestPrice(){e.process.invoke("setUmpActivity",[])}}}},bo=[{state:{themeTag:{}},getters:{},actions:{}},zt,Qt,$t,io,so,lo,fo,vo].reduce((e,t)=>{return void 0===(o=e)&&(o={}),void 0===(i=t)&&(i={}),{state:Object(a.a)({},o.state,i.state),getters:Object(a.a)({},o.getters,i.getters),actions:Object(a.a)({},o.actions,i.actions)};var o,i},{});function yo(e){if(e.ctx.store)e.store=e.ctx.store;else{var t;e.ctx.store=(t=e.ctx,Object(Fe.a)({state:()=>Object(a.a)({},bo.state),getters:Object(a.a)({},bo.getters),actions:Object(a.a)({},bo.actions,Qt.getActions(t),$t.getActions(t),io.getActions(t),lo.getActions(t),vo.getActions(t),fo.actions)})),e.store=e.ctx.store;e.ctx.process.define("selectCustomerCard",e.store.onMembershipSelect),Object(Fe.c)(e,["themeColors","themeTag","points","pointsName","orderCreated","pointDeduction","themeCSS","customerCards","display","unavailableCustomerCards","displayCard","displayFreeCard","pay","couponModel","order","goods","isInCouponOverWhitelist","plusBuy","currentAddress","state","kdtId"])}}var So=o("WeUg"),Co=o.n(So),ko=o("TelA"),Po=o.n(ko),Io=o("q4as"),Oo=o.n(Io),wo=o("7bM2"),Do=o.n(wo),xo=o("HrZH"),To=o.n(xo),_o=o("6rQq"),Ao=o.n(_o),Bo=o("95vq"),jo=o.n(Bo),Eo=o("DzX8"),Mo=o.n(Eo),No=o("P3QV"),Ro=o.n(No),Go=o("JaXs"),Fo=o.n(Go),Lo=o("YcT1"),Uo=o.n(Lo),Vo=o("rQzi"),qo=o.n(Vo),Wo=o("xd8J"),Ko=o.n(Wo),Ho=o("qcL/"),zo=o.n(Ho),Yo=o("SXMd"),Xo=o.n(Yo),Qo=o("0F3T"),Jo=o.n(Qo),Zo=o("4E5m"),$o=o.n(Zo),ea=o("F2Vs"),ta=o.n(ea),oa=o("lIyG"),aa=o.n(oa),ia=o("NPQ0"),sa=o.n(ia),ra=o("Qy44"),na=o.n(ra),ca=o("l5mb"),ua=o.n(ca),da=o("xHas"),la=o.n(da);class pa{constructor(e){this.ctx=e.ctx,this.unwatchers=[],yo(this),this.initCloudData()}pageDestroyed(){this.unwatchers.forEach(e=>{e()})}initCloudData(){}}pa.widgets={Main:Co.a,BaseBlock:Po.a,ExtraFees:Oo.a,PrepayCardCell:Do.a,FansCell:To.a,ActivityCell:Ao.a,ActivityDialog:jo.a,PlusBuy:Mo.a,PlusBuySwipe:Ro.a,PlusBuySwipeItem:Fo.a,PlusBuyCard:Uo.a,CouponCell:qo.a,CouponList:Ko.a,Postagetool:Xo.a,PostagetoolTip:Jo.a,PostagetoolCard:$o.a,FansDialog:ta.a,CouponItem:aa.a,CouponListPopupBottom:zo.a,CouponContainer:sa.a,MembershipCell:na.a,PointCell:ua.a,PointDeductionCell:la.a};var ha=o("sXzY"),ga=o.n(ha),ma=o("pbke");class fa{constructor(e){this.ctx=e.ctx}}fa.lambdas={exchangeCoupon:ma.a},fa.widgets={Widget:ga.a};var va=o("0pqf"),ba=o.n(va),ya=o("e0Ie"),Sa=o.n(ya),Ca=o("OYJ/"),ka=o.n(Ca);class Pa{constructor(e){this.ctx=e.ctx,this.initCloudData()}setCommentNumber(e){this.commentNumber=e}setPromotionData(e){this.promotionData=e}initCloudData(){}}Pa.widgets={SideNav:ba.a,ReviewIcon:Sa.a,PromotionIcon:ka.a};var Ia=o("1tb9"),Oa=o("vVPF"),wa=o("G/PM"),Da=o.n(wa),xa=o("JRTG"),Ta=o.n(xa);class _a{constructor(e){this.ctx=e.ctx,this.ctx.data.preferredPayChannel=""}}_a.widgets={SingleRow:Da.a,CellGroup:Ta.a};var Aa=o("caDb"),Ba=o("BaeO"),ja=o("1IZP"),Ea=o.n(ja);class Ma{}Ma.widgets={Main:Ea.a};var Na=o("F6Qw"),Ra=o("DXyM"),Ga=o("kqRw"),Fa={config:k,builtinBundle:{"@ext-tee-wsc-decorate/page-style":I.a,"@ext-tee-wsc-goods/page-setup-block":gt,"@ext-tee-wsc-goods/share-page-container":vt,"@assets-tee-extensions/sku-pay-ways":bt.a,"@wsc-tee-salesman/salesman-cube-block":yt.a,"@ext-tee-wsc-goods/popup-container":St.a,"@ext-tee-wsc-goods/share-block":Ct.a,"sku-order-block":kt.a,"@ext-tee-wsc-goods/trade-submit-block":Ot,"@ext-tee-wsc-im/im-message-contact":wt.a,"@ext-tee-wsc-im/im-sdk-core":Dt.a,"@ext-tee-wsc-im/subscription-message":xt.a,"@wsc-tee-trade/trade-buy-misc-pre":Ht,"@wsc-tee-trade/trade-buy-ump-block":pa,"@ext-tee-wsc-ump/trade-buy-ump-data":fa,"@ext-tee-wsc-goods/side-nav":Pa,"@ext-tee-wsc-goods/combine-goods-block":Ia.a,"@wsc-tee-trade/wxvideo-order-core":Oa.a,"@assets-tee-extensions/cashier-pre":_a,"@ext-tee-assets/prior-use-block":Aa.a,"@wsc-tee-salesman/salesman-recruit-goods-block":Ba.a,"@wsc-tee-salesman/salesman-share-block":Ma,"@wsc-tee-decorate/subscribe-message":Na.a,"@ext-tee-wsc-goods/goods-extra-block":Ra.a,"@ext-tee-wsc-goods/preview-image-block":Ga.a}},La=P.default.getGlobal("ranta-app-runtime"),Ua=La.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/share/index"},Fa),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:La,tee:P.default,usedLifecycles:["beforePageMount","onPullDownRefresh","beforePageCreate","pageDestroyed","onPageShow","onShareAppMessage","onShareTimeline"]});P.default.page({mixins:[Ua,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},"3huN":function(e,t,o){o.d(t,"a",function(){return s}),o.d(t,"b",function(){return r});var a=o("5HXs"),i=o.n(a),s=i()({block:"cashier-pre"}),r=(i()({block:"cashier-pre-copy-link"}),function(){for(var e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o];return s("flex",t)})},"4qq0":function(e,t,o){o.d(t,"a",function(){return u});var a=o("Fcif"),i=o("tS13"),s=o("ONqW"),r=o("zjWU");function n(e,t){r.a.end({name:"addCart"===e.skuScene?r.b.add_cart:r.b.buy_now,type:"finish",extra:{message:t}})}function c(e,t,o){var{btnActive:r=i.a.DEFAULT,name:c,allowDeny:u}=t;if(r===i.a.WX_SUBSCRIBE)return e.event.emit("subscribe:show",Object(a.a)({},t,{itemId:o})),void n(t,"需要先订阅公众号消息");if(!t.disabled)if(r===i.a.OPEN_SKU)e.event.emit("sku:show",Object(a.a)({},t,{authAllowDeny:u})),e.event.emit("big-btn:click",t);else if(r===i.a.SUBMIT)e.event.emit("submit:act",t);else if("outlink"===c){var{pageName:d,query:l}=t.link;n(t,"跳转外部链接"),e.dmc.createUrl(d,l).then(e=>{Object(s.a)().log({et:"click",ei:"go_external_buy",en:"点击外链购买按钮",params:{url:e}})})}}function u(e,t){var{btn:o,currentActivity:a,query:i,itemId:s}=t,{type:r,followWays:u,useFollow:d,threshold:l,supportFans:p}=a;if(p){var{ump_alias:h,umpAlias:g}=i||{};e.process.invokePipe("checkShowFollow",{activityType:r,activityKey:h||g,followWays:u,useFollow:d,threshold:l}).then(t=>{var{extraData:a,needFollow:i}=t;i?(e.event.emit("follow:show",{extraData:a}),n(o,"需要先关注店铺公众号")):c(e,o,s)})}else c(e,o,s)}},"6hcc":function(e,t,o){},"92MX":function(e,t,o){o.d(t,"a",function(){return ne});var a=o("Fcif"),i=o("Shdd"),s=o("NHEX"),r=o.n(s),n=o("tS13"),c=o("US/N"),u=o("AGZf"),d=o("ONqW"),l=Object(d.a)();var p=o("zjWU");o("9DIb");o("2wjL"),o("2xJD");var h=o("YehF"),g=(o("KEq0"),o("5Xe+")),m=o.n(g),f=o("YeA1");o("Zf9w"),o("GFyo");function v(){var e=getCurrentPages();return"packages/goods/share/index"===e[e.length-1].route}var b=o("QL+4"),y={state:{showEvent:null,hasSkuDirectOrderDone:!0,activityName:"",supportSkuDirectOrder:!1,goodsBaseInfo:{},buyConfig:{},goodsPriceInfo:{},goodsSkuData:{},goodsMetaInfo:{},shopBaseInfo:{},showSku:!1,skuData:{},skuConfig:{},featureSwitch:{},shopMetaInfo:{},goodsActivity:{},pointsConfig:{},multiSkuDecision:{},themeVars:"",selectedSkuComb:null,kdtId:0,explainVideoFullScreen:!1,hasOpenExplainVideo:!1,themeTag:{},pageVars:""},getters:{skuGoods(){var{goods:e}=Object(b.c)(this.goodsBaseInfo);return Object(a.a)({},m()(e,["isHaitao","picture","priceTags","id","alias","title"]),m()(this.goodsMetaInfo,["showStockLackReminder","stockRemindStatus"]))}},getActions:function(e){return{beforeShowSku(e){var{event:t,sku:o}=e,{directAddCart:i,directOrder:s,submitAction:c}=t,{limit:u,collectionId:d,price:l,stockNum:p,pointsPrice:h}=o||{},g=r()(u,"startSaleNum",1),m=Object(a.a)({},t,{skuData:{messages:{},cartMessages:{},selectedNum:g,goodsId:this.goodsBaseInfo.id,selectedSkuComb:{id:d,price:l,stockNum:p,pointsPrice:h}}});return i?(this.doSkuSubmit(m),!1):!(s&&!this.supportSkuDirectOrder)||(this.doSkuSubmit(Object(a.a)({},m,{submitAction:c||n.c.TRADE_SUBMIT})),!1)},saveBigButtons(e){var t=e.filter(e=>e.primary&&(e.btnActive===n.a.OPEN_SKU||"groupOn"===e.activityName&&e.btnActive===n.a.WX_SUBSCRIBE)).pop();this.primaryBtn=t,!t&&e.length>0&&(this.defaultPreviewBtn=[...e].pop())},showBizSku(t){if(this.hasSkuDirectOrderDone=!0,t){var{activityName:o}=t,i=this.goodsSkuData[o],s=o!==this.activityName;if(this.beforeShowSku({event:t,sku:i})){var r,n;if(this.customLogger("addCart"===t.skuScene?p.b.add_cart:p.b.buy_now,"sku弹出成功"),this.skuData=i,e.data.skuData=i,this.activityName=o,this.showEvent=Object(a.a)({},this.showEvent,t,{skuOptions:{resetStepperOnHide:!1,resetSku:s}}),!this.supportSkuDirectOrder)return this.showSku=!0,null==(r=e.hummer)||null==(n=r.mark)||null==n.start||n.start("sku-popup-open"),void p.a.start({name:p.b.sku_popup_open});e.event.emit("skuOrder:show",this.showEvent)}}},doSkuSubmit(e){var{showStockLackReminder:t,stockRemindStatus:o}=this.goodsMetaInfo,{isHqShopPreview:i=!1}=this.shopBaseInfo,{activityName:s,skuData:{selectedSkuComb:r},extraParams:c={}}=e,{supportSkuDirectOrder:d}=c,l=this.goodsSkuData[s]||{},h=Object(a.a)({},e,{activityInfo:l.activityInfo||{}}),{stockNum:g,skuId:m}=r||{},f=!0;t&&0===g&&(h.subscribeSceneV2=n.d.STOCK_REMINDER,h.subscribeStatus=o[m],f=!o[m]);var v="addCart"===e.skuScene?p.b.add_cart:p.b.buy_now;if(this.showSku&&(v=p.b.buy_now_from_sku,p.a.start({name:v})),i)return this.customLogger(v,"总店预览商品不支持下单购买"),u.a.loading({message:"总店预览商品不支持下单购买",duration:2e3,position:"bottom"});this.submitAction(h),f&&!d&&"buy"!==(null==h?void 0:h.skuScene)&&this.onHideSku()},resolveProcess(t){var o,i,s,r=(null==t||null==(o=t.selectedSkuComb)?void 0:o.price)||(null==(i=this.goodsSkuData)||null==(s=i.goods)?void 0:s.price)||0,n=Object(a.a)({},this.showEvent||{},t,{priceBlock:{price:r}}),c=JSON.stringify((null==t?void 0:t.pluginsResult)||{});e.process.invokePipe("skuUpdate",n).then(e=>{var t=JSON.stringify((null==e?void 0:e.pluginsResult)||{});c!==t&&this.onPluginsChange({name:"skuPayWays",priority:60,pluginsResult:null==e?void 0:e.pluginsResult})})},onSkuSelected(t){this.selectedSkuComb=t.selectedSkuComb,e.event.emit("sku:selected",t),this.onEstimateUpdate(t),this.resolveProcess(t),this.emitTradePrefetch()},getUserStateSkuDirectOrder(e){var{isSkuDirectOrder:t=!1}=e;this.showEvent=e,this.hasSkuDirectOrderDone&&(t?(this.hasSkuDirectOrderDone=!1,this.handleSkuOrderEvent(this.showEvent),this.customLogger("addCart"===e.skuScene?p.b.add_cart:p.b.buy_now,"sku直接下单")):(this.setSupportSkuDirectOrder(!1),this.showBizSku(this.showEvent)))},setSupportSkuDirectOrder(t){this.supportSkuDirectOrder=t,e.data.supportSkuDirectOrder=t},handleSkuOrderEvent(t){var{alias:o,id:a,title:i}=this.goodsBaseInfo;Object(c.default)({path:"/wscgoods/tee-app/sku-direct-order.json",data:{alias:o},withCredentials:!0}).then(o=>{var{userStateSupportSkuDirectOrder:s=!1}=o,r=!v()&&s;this.setSupportSkuDirectOrder(r),r&&(e.data.ecard=null,function(e,t){l.log({et:"view",ei:"sku_creat_order_component_view",en:"商详sku下单组件曝光",params:{goods_id:e,goods_name:t,component:"sku_creat_order_component"}})}(a,i)),this.showBizSku(t)}).catch(()=>{this.setSupportSkuDirectOrder(!1),this.showBizSku(t)})},showNearSku(){var t,o,i=this.showEvent||this.primaryBtn;i||(i=Object(a.a)({},this.defaultPreviewBtn||{},{name:"preview-buy",activityName:"goods",btnActive:n.a.OPEN_SKU,skuScene:n.b.PREVIEW_SKU}),e.data.skuConfig=Object(a.a)({},e.data.skuConfig,{previewText:Array.isArray(i.main)&&(null==(t=i.main)||null==(o=t[0])?void 0:o.text)||""}));this.showBizSku(i)},onHideSku(){this.showSku=!1},onNumChange(t){e.event.emit("sku:num-change",t),this.skuNum=t,this.emitTradePrefetch(),l.log({et:"click",ei:"click_sku_number",en:"点击sku弹层数量控件"})},onPreview(t){l.log({et:"click",ei:"click_sku_pic",en:"点击sku弹层中图片"}),e.event.emit("sku:preview-click",Object(a.a)({},t,{uiType:"SKU"}))},onSkuOpened(){var t,o;this.customLogger(p.b.sku_popup_open,"sku弹出成功"),null==(t=e.hummer)||null==(o=t.mark)||null==o.end||o.end("sku-popup-open")},customLogger(e,t,o){void 0===o&&(o="finish"),p.a.end({name:e,type:o,level:"finish"===o?"info":"error",extra:{message:t}})}}}},S={getActions:function(e){return{submitAction(t){var{link:o,submitAction:a,subscribeSceneV2:i}=t,{pageName:s,query:r={},type:c="navigate"}=o||{};switch(a){case n.c.JUMP_LINK:Object(f.a)().dmc[c](s,r);break;case n.c.SUBSCRIBE:i&&e.event.emit("subscribe:show",t);break;case n.c.TRADE_SUBMIT:if(i){e.event.emit("subscribe:show",t);break}this.startTradeSubmit(t);break;case n.c.SHARE:case n.c.BREAK:break;default:this.resolveUmpCustomEvent({type:a,data:t}),e.event.emit("custom:event",{type:a,data:t});}}}}},C=o("9ZMt"),k=o("sXPE"),P=o("nTO+");var I=o("pn6R"),O=o.n(I),w=o("lgMb"),D=o("WQRT");function x(e){return Object(c.requestV2)({method:"POST",path:"/wsctrade/order/goodsBook.json",data:Object(D.b)(e)}).catch(function(e){void 0===e&&(e={}),Object(w.b)(e,{message:"下单失败，请稍后重试"})})}var T=o("f6Yk"),_=o("+I+c"),A=o("aOlM"),B=["skuData"],j=Object(A.a)(e=>{e.tradePrefetchHandler()},200),E="pedding",M="fulfilled",N="rejected";var R=C.default.getApp(),G={state:{skuScene:"",bookKey:0,postData:{},skuDirectOrderScene:"",guarantee:{},isLoading:!1,goodsCombineInfo:{},tradePrefetchCahceData:{}},getActions:function(e){return Object(a.a)({},function(e){return{setTradePrefetchRef(e){this.prefetchRef=e},emitTradePrefetch(){var t,o;1==+(null==(t=e.data)||null==(o=t.pageSwitch)?void 0:o.prefetch_bookKey_switch)&&(this.skuDirectOrderScene||e.data.supportSkuDirectOrder||(this.resetTradePrefetchData(),j(this),clearTimeout(this.tradePrefetchTimer),this.tradePrefetchTimer=setTimeout(()=>{this.resetTradePrefetchData()},18e3)))},tradePrefetchHandler(){this.prefetchRef&&this.prefetchRef.validate({noToast:!0}).then(e=>{var{skuData:t}=e,o=Object(_.a)(e,B),i=this.goodsSkuData[this.activityName]||{},{activityInfo:s={}}=i;this.startTradeSubmit(Object(a.a)({skuData:t},o,{activityInfo:s,skuScene:n.b.BUY}),!0)}).catch(e=>{})},resetTradePrefetchData(){this.tradePrefetchCahceData={}}}}(e),{setOrderKeepData(t){var{displayData:o={},orderData:a={}}=t||{},{bookKey:i}=a;i===this.bookKey&&(e.data.displayData=o,e.data.orderData=a,e.event.emit("ORDER_KEEP:open"))},bindOrderKeepHandler(){R.on("order:leave:stop",this.setOrderKeepData)},offOrderKeepHandler(){R.off("order:leave:stop",this.setOrderKeepData)},setPostDataProcess:t=>e.process.invokePipe("setTradePostData",t),startTradeSubmit(t,o){var s,c,{skuScene:u,skuData:d,pluginsResult:h,activityInfo:g,extraParams:f={},activityName:v="goods"}=t;this.currentActivityName=v,this.isPrefetchProcess=o;var{skuDirectOrderScene:b,skuNameForLog:y}=f;this.skuDirectOrderScene=b;var S=e.logger.getLogParams(),I=T.a&&Object(T.a)()||{},{fromSource:w}=e.env.getQuery(),D=(null==e||null==(s=e.data)?void 0:s.explainVideoFullScreen)||!1,x=!D&&(null==e||null==(c=e.data)?void 0:c.hasOpenExplainVideo)||!1;this.skuScene=u;var _,{isCombo:A=!1,comboGroupModels:B=[],comboType:j=0}=this.goodsCombineInfo||{};this.isBuyScene=u===n.b.BUY,this.loggerKeyName=this.isBuyScene?p.b.buy_now:p.b.add_cart,this.showSku&&(this.loggerKeyName=p.b.buy_now_from_sku);try{this.postData=(e=>{var{skuData:t,goods:o,shop:i,activityInfo:s,pluginsResult:n={},goodsGrowthParams:c,logParams:u,pageQuery:d,platform:l,bosWorkFlow:p,isFromItemDetail:h,fromSource:g,combineGoodsData:m,isFromExplainVideo:f,hasOpenExplainVideo:v}=e,b=r()(u,"context.dc_ps",""),y=r()(u,"context.click_id",""),S=Object(a.a)({},u.context,u.plat,{uuid:u.user.uuid||"",userId:u.user.li||"",platform:l},d),{scene:I}=C.default.getAppOptions();I&&(S.scene=I);var O,w={dcPs:b,biz_trace_point_ext:JSON.stringify(Object(a.a)({},c,S))},D={bosWorkFlow:p,isFromItemDetail:h,source:"goods_detail"};(y&&(w.gdtClickId=y),g&&(w.from_source=g),(null==s?void 0:s.activityType)===k.b.POINTS)&&(D.isPoints=1,w.points_price=null==t||null==(O=t.selectedSkuComb)?void 0:O.pointsPrice);return(f||v)&&Object.assign(w||{},{extra:Object(a.a)({},(null==w?void 0:w.extra)||{},{IS_FROM_EXPLAIN_VIDEO:f,HAS_OPEN_EXPLAIN_VIDEO:v})}),Object(P.a)({skuData:t,goods:o,shop:i,pluginsResult:n,activityInfo:s,commonExtra:D,goodsExtra:w,combineGoodsData:m})})(Object(a.a)({skuData:O()(d),pluginsResult:h,activityInfo:g},(_=e.data,{goods:Object(a.a)({},m()(_.goodsBaseInfo,["id","supportUnconditionalReturn"]),{postage:_.distribution.postage}),shop:{multistore:_.multistore,kdtId:_.shopBaseInfo.kdtId}}),{goodsGrowthParams:I,logParams:S,pageQuery:e.env.getQuery(),platform:C.default.getEnv(),bosWorkFlow:this.buyConfig.bosWorkFlow,isFromItemDetail:this.supportSkuDirectOrder,fromSource:w,combineGoodsData:{flag:u,isCombo:A,comboType:j,comboGroupModels:B},isFromExplainVideo:D,hasOpenExplainVideo:x}))}catch(t){var E;t.message="[商详页下单-startTradeSubmit.formatGoodsPostData] "+t.message,null==e||null==(E=e.hummer)||E.capture(t),this.submitlogger(t.message,"error")}Object(i.a)(this,[this.setUmpTradeData,this.setPostDataProcess],this.postData).then(e=>{e&&(this.postData=e,this.doCheckBeforeSubmit())}).catch(e=>{this.submitlogger((null==e?void 0:e.message)||"商品数据处理错误","error")}),this.isPrefetchProcess||function(e,t){void 0===t&&(t={});var o={[n.b.BUY]:{type:"buy",name:"立即购买"},[n.b.ADD_CART]:{type:"add_cart",name:"添加购物车"}}[e];if(o){var{goods:a={},guarantee:i={},skuInfo:s={},shopConfig:r}=t,c={et:"click",ei:o.type,en:o.name,params:{sku_id:s.id,sku_name:s.name,num:s.num,goods_alias:a.alias,goods_id:a.id,goods_name:a.title,group_ids:[],picture_url:a.picture,price:a.minPrice/100,show_price:a.price,guarantee_on:i.yzGuarantee,beauty_rights:i.hasBeautyRights,eat_rights:i.hasEatRights,freight_insurance:1===Number(r.supportFreightInsurance),freight_insurance_pro:2===Number(r.supportFreightInsurance)}};l.log(c)}}(u,{goods:Object(a.a)({},this.goodsBaseInfo,this.goodsPriceInfo),skuInfo:{id:this.postData.skuId,name:y||[],num:this.postData.num},guarantee:this.guarantee,shopConfig:e.data.shopConfig})},saveGuaranteeData(e){this.guarantee=e},doCheckBeforeSubmit(){if(this.isLoading&&!this.isPrefetchProcess)return this.submitlogger("【节流】数据正在处理中"),this.supportSkuDirectOrder?null:Object(u.a)("正在前往下单，请稍候");this.isBuyScene&&1===this.buyConfig.buyLimitType?this.isPrefetchProcess||(this.submitlogger("需要先关注店铺公众号"),e.event.emit("follow:show",{extraData:{bizCode:7,activityKey:this.goodsBaseInfo.alias}})):this.submitData()},submitData(){this.isPrefetchProcess||(this.isLoading=!0),this.isBuyScene?e.process.invokePipe("beforeBuy",{messages:this.postData.cartMessages,num:this.postData.num,skuId:this.postData.skuId,goodsAlias:this.goodsBaseInfo.alias,activityName:this.currentActivityName}).then(e=>{var{umpExt:t}=e||{};t&&(this.postData.cloudExtension={umpExt:t}),this.buy()}).catch(t=>{var o;this.isLoading=!1,t.message="[商详页下单-beforeBuy] "+t.message,null==e||null==(o=e.hummer)||o.capture(t),this.submitlogger(t.message,"error")}):this.addCart()},buyHandlerCache(e){return this.tradePrefetchCahceData.doPromise?(t=this.tradePrefetchCahceData.doPromise,o={},Promise.race([t,o]).then(e=>e===o?E:M).catch(()=>N)).then(e=>e===M?this.tradePrefetchCahceData.response:this.tradePrefetchCahceData.doPromise).catch(()=>x(e)):x(e);var t,o},prefetchBookKey(){var{postData:e}=this,t=x(e);this.tradePrefetchCahceData.doPromise=t,t.then(e=>{this.tradePrefetchCahceData.response=e})},buy(){var t,i;if(this.isPrefetchProcess)this.prefetchBookKey();else{var{postData:s}=this;null!=e&&null!=(t=e.data)&&null!=(i=t.distribution)&&i.supportSelfFetch&&o.e("packages/async-main/chunk").then(o.bind(null,"7y9c")).then(e=>{var{fetchDefaultSelffetchPoint:t,formatGoodsParams:o}=e;t(o(s))}),this.buyHandlerCache(s).then(t=>{if(!t)throw new Error("获取bookkey接口失败");this.afterSubmitData({res:t}),this.bookKey=t.bookKey;var o=r()(s,"common.orderFrom"),i=function(e){var t=e.buyUrl;return"weapp"===C.default.getEnv()&&(t="/packages/order/index?bookKey="+e.bookKey,e.orderFrom&&(t+="&orderFrom="+e.orderFrom)),t}(Object(a.a)({},t,{kdtId:s.kdtId,orderFrom:o})),n={bookKey:t.bookKey,buyUrl:i,goodsAlias:this.goodsBaseInfo.alias,messages:s.cartMessages,num:s.num,skuId:s.skuId,activityName:this.currentActivityName};e.process.invokePipe("afterBuy",n).then(i=>{e.cloud.invoke("afterBuy",n).then(()=>{var{extOrderQuery:s}=i||{},r=s?{ext_query:JSON.stringify(s)}:{};this.supportSkuDirectOrder?e.event.emit("skuBookkey:finish",{bookKey:t.bookKey,skuDirectOrderScene:this.skuDirectOrderScene}):(e.process.invoke("navigateToTradeBuy",{navigateParams:Object(a.a)({},r,{bookKey:t.bookKey,orderFrom:o,yzGuarantee:e.data.yzGuarantee,freightInsurance:e.data.shopConfig.supportFreightInsurance})}),this.resetTradePrefetchData(),this.submitlogger("跳转下单页成功"))}).catch(this.handleBuyError)}).catch(this.handleBuyError)}).catch(this.handleBuyError)}},addCart(){var{num:t,skuId:o,cartMessages:i}=this.postData,s={messages:i,num:t,skuId:o};e.process.invokePipe("beforeCartSubmit",Object(a.a)({},s,{goodsAlias:this.goodsBaseInfo.alias})).then(t=>{e.cloud.invoke("beforeCartAdd",s).then(()=>{var i;t&&Object.assign(this.postData.commonExtra,Object(a.a)({},[t])),(i=this.postData,Object(c.requestV2)({path:"/wscshop/trade/cart/goods.json",method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:Object(D.a)(i)}).then(()=>(Object(u.a)("已成功添加到购物车"),{success:!0})).catch(function(e){return void 0===e&&(e={}),Object(w.b)(e,{message:"添加购物车失败，请稍后重试"}),{success:!1,err:e}})).then(e=>{this.afterSubmitData({res:e,options:{skuId:o}}),getApp().trigger("component:sku:cart");var t={type:"finish",message:"加入购物车成功"};if(!e.success){var a,{err:i={}}=e,s=i.code||(null==(a=i.data)?void 0:a.code);Object.assign(t,{type:s?"finish":"error",message:"加入购物车失败 "+JSON.stringify(i)})}this.submitlogger(t.message,t.type)}).catch(t=>{var o;this.isLoading=!1,t.message="[商详页加购-addCard] "+t.message,null==e||null==(o=e.hummer)||o.capture(t),this.submitlogger(t.message,"error")})}).catch(t=>{var o;this.isLoading=!1,t.message="[商详页加购-addCard] "+t.message,null==e||null==(o=e.hummer)||o.capture(t),this.submitlogger(t.message,"error")})}).catch(t=>{var o;this.isLoading=!1,t.message="[商详页加购-beforeCartSubmit] "+t.message,null==e||null==(o=e.hummer)||o.capture(t),this.submitlogger(t.message,"error")})},afterSubmitData(t){var{res:o,options:i}=t;this.isLoading=!1;var{skuScene:s}=this;e.event.emit("trade:finish",Object(a.a)({},o,{skuScene:s},i)),this.umpTradeFinish()},handleBuyError(t){var o;this.isLoading=!1,t.message="[商详页下单-buy] "+t.message,null==e||null==(o=e.hummer)||o.capture(t),this.submitlogger(t.message,"error"),this.supportSkuDirectOrder&&e.event.emit("skuBookkey:finish",null)},submitlogger(e,t){void 0===t&&(t="finish"),this.customLogger(this.loggerKeyName,e,t)}})}},F=o("+66q"),L=new(o("Hpq+").a),U={state:{extraData:{},skuNum:1,periodBuy:null,couponTips:{},ladderGroupOn:null,ecard:null,showVirtualTicketIntro:!0,pluginNames:[],pluginsGoods:""},getters:{selectedId(){var e,t,{skuId:o,id:a}=this.selectedSkuComb||{};return a||o||(null==(e=this.goodsSkuData)||null==(t=e.goods)?void 0:t.skuId)||0},goodsAttributesOpt(){var e,t,o,a=r()(this.goodsMetaInfo,"supportItemProps",!0),{itemSalePropList:i,id:s}=this.goodsBaseInfo,n=a?i:null;return{show:!(null==n||!n.length),kdtId:this.shopBaseInfo.kdtId,goodsId:s,goodsAttributes:n,skuId:this.selectedId,price:(null==(e=this.selectedSkuComb)?void 0:e.price)||0,activityName:null==(t=this.showEvent)?void 0:t.activityName,activityInfo:null==(o=this.skuData)?void 0:o.activityInfo}},periodBuyOpt(){var e,{skuId:t,id:o}=this.selectedSkuComb||{};return{show:!!this.periodBuy,skuNum:this.skuNum,periodBuy:this.periodBuy,selectedId:t||o||0,tags:null==(e=this.skuData)?void 0:e.tags}},ecardOpt(){var{id:e,alias:t}=this.goodsBaseInfo,{noneSku:o,activityInfo:a,price:i,oldPrice:s}=this.skuData||{},{price:r=i,oldPrice:n=s}=this.selectedSkuComb||{};return{show:!!this.ecard,ecard:this.ecard,goodsId:e,alias:t,activityInfo:a,noneSku:o,skuId:this.selectedId,kdtId:this.shopBaseInfo.kdtId,price:r,oldPrice:n,selectedSkuComb:this.selectedSkuComb,showInstructions:this.showVirtualTicketIntro}},ladderGrouponOpt(){var e,{activityName:t}=this.showEvent||{},o=null==(e=this.skuData)?void 0:e.noneSku;return{show:!!this.ladderGroupOn,activityName:t,ladderGroupOn:this.ladderGroupOn,noneSku:o,skuId:this.selectedId,selectedSkuComb:this.selectedSkuComb}},sellingPointOpt(){var e=Object(h.f)(this.shopMetaInfo)||Object(h.h)(this.shopMetaInfo);return{show:this.featureSwitch.showGoodsSellingPoint&&!e,alias:this.goodsBaseInfo.alias}},couponTipsOpt(){var e,t,o,a,i,{type:s,skuPrices:r,havingInSourcingCouponNum:n}=this.currentActivity,c=s===F.k.INSOURCING_FISSION;return{show:(null==(e=this.couponTips)||null==(t=e.couponSkuPrices)?void 0:t.length)||c,couponTips:this.couponTips,noneSku:null==(o=this.goodsSkuData)||null==(a=o.goods)?void 0:a.noneSku,skuId:(null==(i=this.selectedSkuComb)?void 0:i.skuId)||0,skuNum:this.skuNum,currentActivity:{type:s,skuPrices:r,havingInSourcingCouponNum:n}}}},getActions:e=>({onCouponVisible(t){e.data.showCouponTips=t},onPluginsChange(e){this.extraData=L.update(e)},hideVirtualTicketIntro(){this.showVirtualTicketIntro=!1},resetPlugins(e){this.pluginsGoods!==e&&L.reset(),this.pluginsGoods=e}})},V=o("lCVF"),q=o.n(V),W=o("xers"),K=o.n(W),H=o("Nvad");var z=["customerDiscount","timelimitedDiscount","meetReduce","bale","secondHalfDiscount","carriageDiscount","cashBack","cashbackPro","customerPostageFree"],Y={state:{showQi:!1,isEqualPriceSku:!1,estimatePriceData:{},userGoodsStateParams:{},marketing:{},isCoupon:!1},getters:{estimatePriceOpt(){var{num:e,estimatedPrice:t,showQi:o}=this.estimatePriceData;return{show:e>1,num:e,estimatedPrice:t,showQi:o}}},getActions:e=>({estimateActivity(){if(void 0!==this.activitySupport)return this.activitySupport;var{activities:e=[]}=this.marketing||{},t=!e.some(e=>z.indexOf(e.type)<0);return this.activitySupport=t&&!this.isCoupon,this.activitySupport},updateEstimateTags(){var e,t,{tag:o,num:a}=this.estimatePriceData;if(1!==a){var i=(null==(e=this.extraData)||null==(t=e.view)?void 0:t.tags)||[];if(i.length){var s=i.filter(e=>"estimatePrice"!==e.tagType),r=s.length?s:null;this.onPluginsChange({name:"estimatePrice",priority:10,view:{tags:r}})}}else{var n,{tags:c=[]}=(null==(n=this.goodsSkuData)?void 0:n.goods)||{},u=null==c?void 0:c[0],d="fullPresale"===(null==u?void 0:u.type)?[c[0]||"",o]:[o];this.onPluginsChange({name:"estimatePrice",priority:10,view:{tags:d}})}},onEstimateUpdate(e){var{selectedSkuComb:t=null}=e,o={};if(t){var{skuId:a,oldPrice:i,price:s}=t;o.estimatedPriceSkuId=a,o.priceWithProperties=i||s}this.getEstimateData(o)},getEstimateData(t){return this.estimateActivity()?(o=Object(a.a)({},this.userGoodsStateParams,t),Object(c.default)({path:"/wscgoods/activity-api/goods-estimated-price.json",data:o,method:"POST",withCredentials:!0})).then(t=>{var o,i;if(K()(t))return e.data.estimatePriceData={},this.estimatePriceData={},void this.updateEstimateTags();var{timeLimitDiscountPromotion:s,customDiscountPromotion:r,buttonUmpText:n}=t||{},c=s?q()(s.timeLimitDiscountPrice):"",u=r?q()(r.customDiscountPrice):"",{minPrice:d,maxPrice:l}=(null==(o=this.goodsSkuData)?void 0:o.goods)||{},p=d!==l&&n.umpTag.indexOf("起")>-1,h=p?n.umpTag:n.umpTag.replace("起",""),{umpType:g=""}=t,m=((e,t)=>{var o=e.split("¥"),a=o[0]+"¥",[i]=o[1].split("起");return{containerStyle:"display: inline-flex; align-items: center; height: 20px; padding: 0 var(--theme-goods-price-tag-padding, 6px); color: var(--ump-main-text, #fff); background: var(--ump-main-bg, #323233); border-radius:1rem;",preText:a,preStyle:"font-size: 12px;",text:i,textStyle:"font-size:16px;font-weight:var(--theme-common-price-font-weight, 600px);padding:0;position: relative;font-family: var(--price-font-family)",sufText:e.indexOf("起")>-1?"起":"",sufStyle:"font-size: 12px; margin-left: 2px;",type:t,tagType:"estimatePrice",umpType:"coupon"}})(h,g),f=Object(a.a)({},t,{estimatedPrice:Object(H.b)(q()(t.estimatedPrice)),totalOriginalPrice:q()(t.totalOriginalPrice),promotionDetailList:(null==t||null==(i=t.promotionDetailList)?void 0:i.map(e=>Object(a.a)({},e,{totalDecreaseAmount:q()(e.totalDecreaseAmount),promotionPrice:q()(e.promotionPrice)})))||[],totalPrice:c||u,buttonUmpText:Object(a.a)({},n,{umpTag:h}),tag:m,showQi:p});e.data.estimatePriceData=f,this.estimatePriceData=f,this.updateEstimateTags()}).catch(()=>{e.data.estimatePriceData={},this.estimatePriceData={}}):(e.data.estimatePriceData={},Promise.resolve());var o},onBtnClick(t){var o,{estimatePriceData:a}=e.data,{isCoupon:i}=this;if(!K()(a)){var s=1===(null==(o=t.main)?void 0:o.length),{umpTag:r=""}=a.buttonUmpText||{},n=s?2:i?1:0,c=r.indexOf("起")>-1;Object(d.a)().log({et:"click",ei:"click_buy",en:"点击立即购买",params:{isshow_price:n,isshow_qi:c?0:1,component:"estimated_price"}})}}})},X={getters:{couponIntroOpt(){var e=r()(this.goodsActivity,"virtualCoupon.skuExtraModels",[])||[],t=!!e.length,o=null;return t&&(o=e.find(e=>e.skuId===this.selectedId)),{show:t&&!!o,detail:o}}}},Q=o("VmHG"),J=o("w2Y9"),Z=o.n(J);function $(e){return Object(c.requestV2)({path:"wscgoods/seckill-api/seckill-question-remind.json",data:e,method:"POST",withCredentials:!0})}var ee=1,te=2,oe=e=>{var{data:{currentActivity:t,kdtId:o},umpSetUpBlockThis:a}=e,{activityId:i}=t;return i?oe.isAjaxing?Object(u.a)("正在砍价中"):(oe.isAjaxing=!0,u.a.loading({message:"正在砍价...",forbidClick:!0}),void Object(c.default)({method:"POST",path:Z.a.add("/wscump/bargain-purchase/create.json",{kdtId:o,activityId:i}),data:{kdtId:o,activityId:i},withCredentials:!0}).then(e=>{u.a.clear(),oe.isAjaxing=!1,Object(f.a)().dmc.navigate("BargainPurchase",{sponsorId:e.sponsorId,umpActivityId:i,kdtId:o,isFirstCut:1})}).catch(e=>{if(oe.isAjaxing=!1,160540352===e.code)return a.ctx.event.emit("follow:show",{extraData:{bizCode:1,bizSubCode:0,activityKey:i}}),void u.a.clear();a.ctx.event.emit("helpcutErr:show",{errMsg:e.msg||"发起砍价失败，请重试"})})):Object(u.a)("无法砍价，请联系商家处理")},ae={[F.j.UMP_GO_2_DETAIL]:e=>{var{data:t}=e,{alias:o}=t;Object(f.a)().dmc.navigate("GoodsDetail",{alias:o})},[F.j.UMP_SHOW_QUESTION]:e=>{var{umpSetUpBlockThis:t,data:o}=e,{questionId:a}=o;t.ctx.event.emit("question:show",{questionId:a})},[F.j.ORDER_SECKILL]:e=>{var{umpSetUpBlockThis:t}=e,{currentActivity:o,kdtId:i,alias:s,query:r}=t,{useFollow:n=!1,useQuestion:c=!1,useDirect:u=!1,questionId:d="",activityId:l=0,followWays:p=[]}=o,h="weapp"===C.default.getEnv();if(u||n&&h&&!p.includes(te)||n&&!h&&!p.includes(ee)){var{activityId:g}=o;$({kdtId:i,seckillId:g,pushWay:h?2:1}).then(()=>{Object(f.a)().dmc.navigate("GoodsDetail",Object(a.a)({alias:s},r))}).catch(e=>{Object(w.b)(e,{message:"秒杀预约失败，请稍后重试"})})}else c?t.ctx.event.emit("question:show",{questionId:d}):n&&$({kdtId:i,seckillId:l,pushWay:h?2:1}).then(e=>{if(e){var{query:o,alias:i}=t;Object(f.a)().dmc.navigate("GoodsDetail",Object(a.a)({alias:i},o))}}).catch(e=>{Object(w.b)(e,{message:"秒杀预约失败，请稍后重试"})})},[F.j.UMP_GO_2_WEBVIEW]:e=>{var{data:t}=e,{url:o,link:a}=t,{dmc:i}=Object(f.a)();if(a){var{pageName:s,query:r}=a;i.navigate(s,r)}else i.navigate(o)},[F.j.START_CUT]:oe,[F.j.UMP_SHOW_SHARE]:e=>{var{umpSetUpBlockThis:t}=e;t.ctx.event.emit("share:show")},[F.j.SHOW_IN_SOURCING_FISSION_COUPON]:e=>{var{umpSetUpBlockThis:t}=e;t.ctx.event.emit("inSourcingFissionCoupon:show")},[F.j.PRODUCT_LAUNCH_RESERVATION]:e=>{var{umpSetUpBlockThis:t,data:o}=e;t.ctx.event.emit("subscribe:show",Object(a.a)({},o,{btnActive:n.a.WX_SUBSCRIBE,subscribeSceneV2:n.d.SALE_REMINDER,itemId:t.goodsId}))}};var ie=o("3t/z"),se=o("X9+V"),re=[y,S,G,{state:{currentActivity:{},umpActivity:{},query:{}},getActions:function(e){return{resolveUmpCustomEvent(t){var o,i,s;!function(e){var{type:t,data:o,umpSetUpBlockThis:a}=e,i=ae[t];i&&i({type:t,data:o,umpSetUpBlockThis:a})}(Object(a.a)({},t,{umpSetUpBlockThis:{ctx:e,alias:null==(o=this.goodsBaseInfo)?void 0:o.alias,currentActivity:this.currentActivity,query:this.query,kdtId:null==(i=this.shopBaseInfo)?void 0:i.kdtId,goodsId:null==(s=this.goodsBaseInfo)?void 0:s.id}}))},umpTradeFinish(){var{type:t}=this.query;"gift"===t&&e.dmc.navigate("GiftWeapp")},setUmpTradeData(t){try{var{activityType:o=0}=t,a=99999===o;return Object(ie.a)(t,{isCoupon:Object(se.b)({umpActivity:this.umpActivity}),umpActivity:this.umpActivity,skuShowData:{skuScene:this.skuScene},isGroupOn:this.currentActivity.type===F.a.GROUP_ON,query:this.query,isGift:a,goodsEstimatePriceData:this.goodsEstimatePriceData||{}})}catch(t){var i;throw t.message=(s="处理跳转下单页数据异常",r="tradePostData",n=t.message,"goods-detail_ump_trade-submit: "+s+", "+r+", "+n.toString()),null==(i=e.hummer)||i.capture(t),t}var s,r,n},updateQuery(e){this.query=e}}}},U,Y,X].reduce((e,t)=>Object(i.b)(e,t),{});function ne(e){return Object(Q.a)({state:()=>Object(a.a)({},re.state),getters:Object(a.a)({},re.getters),actions:Object(a.a)({},re.getActions(e))})}},"9daf":function(e,t,o){},"9rs0":function(e,t,o){},AB4f:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},DFp3:function(e,t,o){},GaBI:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},JeLx:function(e,t,o){o.d(t,"i",function(){return v}),o.d(t,"b",function(){return b}),o.d(t,"a",function(){return y}),o.d(t,"h",function(){return S}),o.d(t,"d",function(){return C}),o.d(t,"g",function(){return k}),o.d(t,"c",function(){return P}),o.d(t,"f",function(){return I}),o.d(t,"e",function(){return O});var a=o("Fcif"),i=o("xers"),s=o.n(i),r=o("5Xe+"),n=o.n(r),c=o("GFyo"),u=o("Sipi"),d=o("oVDF"),l=o("KEq0"),p=o.n(l),h=o("MLLI"),{platform:g}=Object(h.b)();function m(e){var{imgUrl:t,rule:o,showOrigin:a}=e,i=p()(t,o,{});return function(e){if(void 0!==e)return e;var t=!0;return"ios"===g&&(t=!1),t}(a)?i:t}var f=o("Y32F");function v(e){for(var t=0;t<e.length;t++){var o=Math.floor(Math.random()*(t+1));[e[t],e[o]]=[e[o],e[t]]}}function b(e){var t,{shopConfig:o,shopBaseInfo:a,promotionActivity:i,goodsSkuData:s,currentActivity:r,pageFeature:c,goodsPriceInfo:u,goodsBaseInfo:d}=e;return{shopBaseInfo:n()(a,["kdtId","logo"]),promotionActivity:i,goodsSpe:null==s||null==(t=s.goods)?void 0:t.list.length,actType:r.type,showForbidBuyBtn:c.showForbidBuyBtn,stockNum:u.stockNum,goodsBaseInfo:n()(d,["isSupportFCode","alias","isVirtualCoupon","isOutlink"]),showCustomerReviews:o.showCustomerReviews}}function y(e){var{goodsInfo:t,pageQuery:o,ctxEnv:i}=e,{goodsBaseInfo:r,guaranteeData:c}=t,u=function(e){var{goodsBaseInfo:t}=e,{video:o={},explainVideo:i={},alias:r}=t,n=!s()(i),c=!s()(o)||n,u=n?i:o,d=c?n?f.f.EXPLAIN_VIDEO:f.f.VIDEO:f.f.PICTURE;return{alias:r,imageList:t.pictures.map(e=>Object(a.a)({},e,{url:m({imgUrl:e.url,rule:"!750x0.jpg"}),bgStyle:"background-image: url("+m({imgUrl:e.url,rule:"!200x0.jpg"})+")"})),hasVideo:c,mediaType:d,videoSource:u,videoBgStyle:c?"background-image: url("+m({imgUrl:u.coverUrl,rule:"!200x0.jpg"})+")":""}}({goodsBaseInfo:r});return Object(a.a)({},n()(r,["id","alias"]),{show:!0,mediaOpt:u,hasVideo:u.hasVideo,cardOpt:Object(d.a)(t,{guaranteeData:c,pageQuery:o,ctxEnv:i})})}function S(){Object(c.g)("__showFirstInGoodsTips","1")}function C(){return Object(u.b)("__showFirstInGoodsTips")}function k(e){Object(u.d)("goods_alias_key",e)}function P(){return Object(u.b)("goods_alias_key")}function I(){Object(u.c)("goods_alias_key")}function O(e){return[f.g.ALL_GOODS,f.g.GOODS_GROUP,f.g.GOODS_SEARCH].includes(Number(e))}},KBNx:function(e,t,o){function a(e){return(e="00"+e).slice(-2)}function i(e){var t=new Date(1e3*e);return t.getFullYear()+"."+a(t.getMonth()+1)+"."+a(t.getDate())}o.d(t,"b",function(){return i}),o.d(t,"a",function(){return s});var s={10:"抖音券",11:"美团券"}},LqPK:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},O1KF:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},"OU+Y":function(e,t,o){var a,i=o("fdlw"),s=o("qohp");!function(e){e.Price="price",e.Check="check"}(a||(a={}));t.a={data:()=>({umpCouponList:[],goodsEstimatePriceData:{},showEstimatePrice:!1}),computed:{promotionActivity(){return this.opt.promotionActivity},promotionIcon(){if(!this.showGoodsPromotion)return null;if(this.umpCouponList.length){var e=this.umpCouponList[0],{valueCopywriting:t,voucherType:o,unitCopywriting:i}=e,s=2===o,r=s?"":"￥",n=i.indexOf("万")>-1?"万":"",c=s?"折":n,u="";return t.length>3&&(u=t.length>4?"font-size: 16px;":"font-size: 24px;"),{type:a.Price,pricePreText:r,priceFontStyle:u,text:""+t+c,btnText:"领券"}}var{orderPromotion:d=[]}=this.promotionActivity||{};return d.length?{type:a.Check,text:"",btnText:"查看优惠",btnStyle:"font-size: 20px;transform: scale(0.5);white-space: nowrap;width: 40px;"}:null},canFetchCoupon(){var{goodsBaseInfo:e,shopBaseInfo:t}=this.opt;return!(null==e||!e.alias||null==t||!t.kdtId)},showGoodsPromotion(){var{orderPromotion:e=[]}=this.promotionActivity||{},{actType:t,goodsBaseInfo:o}=this.opt;return!(!e.length&&!this.umpCouponList.length)&&!(i.b.indexOf(t)>=0)&&!o.isOutlink},showGoodsCoupon(){var{actType:e,stockNum:t,showForbidBuyBtn:o,goodsBaseInfo:a}=this.opt;return this.judgeShowCoupon({actType:e,goodsBaseInfo:a,showForbidBuyBtn:o,stockNum:t})}},watch:{canFetchCoupon:{handler(){this.initPromotion()},immediate:!0},showGoodsPromotion(){this.couponEmit()},promotionIcon:{handler(e){this.ctx.data.promotionData=e}}},created(){this.__couponMap={}},destroyed(){this.__couponMap={}},methods:{onPromotionClick(){this.clickDisabled||(Object(s.b)(),this.onPopShow(!0),this.showPromotionPop())},onClosePromotion(){this.onPopShow(!1),this.hidePropmotionPop()},initPromotion(){var e;if(this.canFetchCoupon){var{alias:t}=this.opt.goodsBaseInfo,{kdtId:o}=this.opt.shopBaseInfo,a=null==(e=this.__couponMap)?void 0:e[t];if(a)return this.umpCouponList=a,void(this.ctx.data.umpCouponList=a);this.fetchCouponData({kdtId:o,alias:t}).then(e=>{this.umpCouponList=e,this.ctx.data.umpCouponList=e,this.couponEmit(),this.__couponMap[t]=e})}},couponEmit(){this.showGoodsPromotion&&this.umpCouponList.length&&this.$emit("coupon-data",{showGoodsPromotion:this.showGoodsPromotion,umpCouponList:this.umpCouponList,topCouponLabelList:[],index:this.index})}}}},Oar3:function(e,t,o){o.d(t,"c",function(){return u}),o.d(t,"b",function(){return d}),o.d(t,"d",function(){return l}),o.d(t,"a",function(){return p}),o.d(t,"e",function(){return h});var a=o("Fcif"),i=o("ONqW"),s=o("Y32F"),r=Object(i.a)(),n={pt:"g"},c={component:"goods_share"};function u(e){var{btnType:t,showCartBtn:o,abTraceId:i}=e;null==r||r.log(Object(a.a)({},n,{et:"click",ei:"explain_video_item_card_click",en:"讲解视频商品卡片点击",params:{type:t,showCartBtn:o,abTraceId:i}}))}function d(e){var{btnType:t,showCartBtn:o}=e;null==r||r.log(Object(a.a)({},n,{et:"view",ei:"explain_video_item_card_btn_click",en:"讲解视频商品卡片按钮曝光",params:{type:t,showCartBtn:o}}))}function l(e){var{index:t,alias:o,goodsId:i,mediaType:s,abTraceId:n}=e;null==r||r.log({et:"view",ei:"view_recommend_goods",en:"推荐商品曝光",params:Object(a.a)({},c,{index:t,alias:o,goodsId:i,mediaType:s,abTraceId:n})})}function p(){null==r||r.log({et:"click",ei:"click_cart",en:"购物车按钮点击",params:c})}function h(e){null==r||r.log({et:"display",ei:"enterpage",en:"浏览页面",params:{page_from:e||s.g.FROM_OTHER}})}},PYte:function(e,t,o){o.d(t,"b",function(){return r}),o.d(t,"a",function(){return n});o("Fcif");var a=o("9ZMt"),i=o("US/N"),s=(o("2xJD"),o("gBZH"));function r(e,t){return Object(i.default)({path:"/wscgoods/xgj-api/authorization.json",method:"GET",query:{kdtId:e}}).then(e=>{var{mandatoryAuthorization:o,xgjAvailable:i}=e,s=a.default.getEnv();return"weapp"===s?!(o&&i&&t):"web"===s?!i:void 0}).catch(()=>{})}function n(e,t){return void 0!==t&&e.forEach(e=>{var{allowDeny:o,accountUnionScene:a}=e,i=[s.a.ADD_CART,s.a.NORMAL_BUY].includes(a);e.allowDeny=i?t:o}),e}},"QL+4":function(e,t,o){o.d(t,"c",function(){return r}),o.d(t,"e",function(){return n}),o.d(t,"a",function(){return c}),o.d(t,"d",function(){return u}),o.d(t,"b",function(){return d}),o.d(t,"f",function(){return l});var a=o("Fcif"),i=o("NHEX"),s=o.n(i);function r(e){var t=s()(e,"pictures[0].url");return{goods:Object(a.a)({},e,{picture:t})}}function n(e){var{cartText:t}=e,o=t?"加入"+t:"";return{skuConfig:Object(a.a)({},this.ctx.data.skuConfig,{addCartText:o})}}function c(e){var{periodbuy:t,virtualTicket:o}=e,a={periodBuy:t};return a.ecard=o?{instructions:o.ecardInstructions,isPriceCalendar:3===o.validityType,itemPreOrderTimeStr:o.itemPreOrderTxt,itemPreOrderModel:o.itemPreOrderModel}:null,a}function u(e){var{isFreeInterest:t,isInstallment:o}=e;if(o)return{installment:{isInstallment:o,isFreeInterest:t}}}function d(e){var{subType:t,ladderList:o}=e||{},a="ladderGroupOn"===t;return a?{ladderGroupOn:{isLadderGroupon:a,ladderList:o}}:{ladderGroupOn:null}}function l(e){var{coupon:t}=e;return t?{couponTips:t}:{couponTips:{}}}},"Tbg+":function(e,t,o){},VKNT:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},"VL+5":function(e,t){},VYOb:function(e,t,o){o.d(t,"a",function(){return i}),o.d(t,"c",function(){return s}),o.d(t,"b",function(){return r});var a=o("US/N"),i=function(e,t){return void 0===t&&(t=!0),t?(e=>Object(a.requestV2)({path:"/wscgoodsdesc/goods-evaluation/thumb.json",data:e,method:"POST"}))(e):(e=>Object(a.requestV2)({path:"/wscgoodsdesc/goods-evaluation/un-thumb.json",data:e,method:"POST"}))(e)},s=e=>Object(a.default)({path:"/wscgoodsdesc/goods-evaluation/list.json",data:e}),r=e=>Object(a.default)({path:"/wscgoodsdesc/goods-evaluation/list-base-info.json",data:e})},Vedm:function(e,t,o){o.d(t,"a",function(){return a}),o.d(t,"b",function(){return i});var a={"全部":"count","有图":"pictureCount","好评":"bestCount","中评":"middleCount","差评":"badCount","追评":"additionalCount"},i={VIP1:"https://img01.yzcdn.cn/public_files/28160609bfef95c54e617ba254805975.png",VIP2:"https://img01.yzcdn.cn/public_files/83274d4e198daa2e17049703e56fd03c.png",VIP3:"https://img01.yzcdn.cn/public_files/5b6e4b4dbfc9ff30c6994951da9f0435.png",VIP4:"https://img01.yzcdn.cn/public_files/f3e60b940277a9177a0a230f20555f78.png",VIP5:"https://img01.yzcdn.cn/public_files/7f30ec5a559890c394db1db24bfe9a38.png",VIP6:"https://img01.yzcdn.cn/public_files/49e1d6c34148a36400b6ee5516793d75.png",VIP7:"https://img01.yzcdn.cn/public_files/1b62ebad97ce1ce12c13de8635e9ea43.png",VIP8:"https://img01.yzcdn.cn/public_files/bd99456a858f720c9326ba202e0e56a6.png",VIP9:"https://img01.yzcdn.cn/public_files/2be595923cefa6aafda3875927fd0402.png",VIP10:"https://img01.yzcdn.cn/public_files/94f81fb3d2aaec56fa364ba2037dc319.png",SVIP1:"https://img01.yzcdn.cn/public_files/fe2fe3dd0abc536a05eea213f76d81ae.png",SVIP2:"https://img01.yzcdn.cn/public_files/312c920eb93f31806548100ae3cbc836.png",SVIP3:"https://img01.yzcdn.cn/public_files/52d4aeb215fc6ad0454a6db8c33006d9.png",SVIP4:"https://img01.yzcdn.cn/public_files/88c955e32c5aab95b4ce72440697d467.png",SVIP5:"https://img01.yzcdn.cn/public_files/3a4c0d6129c61e0902c6c1cb4849cef7.png",SVIP6:"https://img01.yzcdn.cn/public_files/cd87c39a085fbd035dc118db1ee115dc.png",SVIP7:"https://img01.yzcdn.cn/public_files/fd63d3dba70c80d6fff976d79f79c092.png",SVIP8:"https://img01.yzcdn.cn/public_files/df1e101d9c6a8389e7eee34c5f97deb3.png",SVIP9:"https://img01.yzcdn.cn/public_files/f8e2abc915198b0dc6c495f42a51a08f.png",SVIP10:"https://img01.yzcdn.cn/public_files/173dde794c398fd0e1c670bcc5244645.png"}},Vnps:function(e,t,o){var a=o("VYOb"),i=o("qohp");t.a={data:()=>({reviewsBadge:"",reviewIconName:"chat",showReviewsPop:!1,reviewData:{},totalCount:0}),created(){this.__reviewsMap={}},destroyed(){this.__reviewsMap={}},methods:{setReviewData(e){var t;this.totalCount=(null==e||null==(t=e.evaluationsSummary)?void 0:t.count)||0,this.ctx.data.commentNumber=this.totalCount,this.reviewData=e},getReviewList(){var e,t=this,{alias:o}=this.opt.goodsBaseInfo,i=null==(e=this.__reviewsMap)?void 0:e[o];i?this.setReviewData(i):Object(a.b)({alias:o}).then(function(e){void 0===e&&(e={}),t.setReviewData(e),t.__reviewsMap[o]=e})},onReviewsClick(){this.clickDisabled||(this.onPopShow(!0),this.showReviewsPop=!0,Object(i.c)())},onCloseReviews(){this.onPopShow(!1),this.showReviewsPop=!1}}}},Vu4A:function(e,t,o){},Y32F:function(e,t,o){o.d(t,"e",function(){return s}),o.d(t,"n",function(){return r}),o.d(t,"g",function(){return a}),o.d(t,"h",function(){return u}),o.d(t,"f",function(){return n}),o.d(t,"c",function(){return c}),o.d(t,"b",function(){return d}),o.d(t,"k",function(){return l}),o.d(t,"l",function(){return p}),o.d(t,"d",function(){return h}),o.d(t,"j",function(){return g}),o.d(t,"a",function(){return m}),o.d(t,"m",function(){return f}),o.d(t,"i",function(){return v});var a,i=o("+66q"),s=2,r=[i.a.TIMELIMITED_DISCOUNT];!function(e){e[e.EXPLAIN_VIDEO=1]="EXPLAIN_VIDEO",e[e.SHARE=2]="SHARE",e[e.GOODS_GROUP=3]="GOODS_GROUP",e[e.ALL_GOODS=4]="ALL_GOODS",e[e.GOODS_SEARCH=5]="GOODS_SEARCH",e[e.FROM_OTHER=6]="FROM_OTHER"}(a||(a={}));var n,c,u={[a.ALL_GOODS]:"/wscshop/weapp/goods/all-goods.json",[a.GOODS_SEARCH]:"/wscshop/showcase/goods_search/goods.json",[a.GOODS_GROUP]:"/wscshop/goods-list/tag/base.json"};!function(e){e[e.EXPLAIN_VIDEO=1]="EXPLAIN_VIDEO",e[e.VIDEO=2]="VIDEO",e[e.PICTURE=3]="PICTURE"}(n||(n={})),function(e){e[e.BUY_BTN=1]="BUY_BTN",e[e.TO_DETAIL=2]="TO_DETAIL",e[e.OTHERS=3]="OTHERS",e[e.ADD_CART=4]="ADD_CART"}(c||(c={}));var d=["shopBaseInfo","shopMpInfo","shopConfig","staticConfig","buyerId","shopMetaInfo","userInfo","pageSwitch","featureSwitch","themeColors","kdtId"],l=["goodsBaseInfo","goodsPriceInfo","seActivity","currentActivity","goodsSkuData","goodsActivity","goodsMetaInfo","pageFeature","payWays","distribution","umpActivity","isCoupon","goodsCombineInfo","userGoodsStateParams","marketing","pointsConfig","multiSkuDecision","offlineId","alias","multistore","serverStatus","env","buyConfig","guaranteeData","promotionActivity"],p=25,h=20,g=5,m=5,f=1154,v="--price-font-family: Avenir;"},ZV32:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},dBax:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},dIhB:function(e,t,o){},ef5a:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},fdlw:function(e,t,o){o.d(t,"a",function(){return i}),o.d(t,"c",function(){return s}),o.d(t,"b",function(){return r});var a=o("+66q"),i=["meetReduce","present","meetSend","postage","cashBack","cashbackPro","bale","plusBuy","supplierMeetReduce","secondHalfDiscount"],s=["meetReduce","present","meetSend","postage"],r=[a.k.PRESENT_EXCHANGE,a.k.SECKILL,a.k.AUCTION,a.k.TUAN,a.k.HELPCUT,a.k.LUCKYDRAW_GROUP,a.k.HELP_DEPOSIT_EXPANSION]},"gN/K":function(e,t,o){o.d(t,"a",function(){return i});function a(e,t,o){return Math.min(Math.max(e,t),o)}var i={logicData:()=>({direction:"",offset:0,active:0,deltaX:0,deltaY:0,swiping:!1,touchable:!0}),computed:{isCorrectDirection(){return"vertical"===this.direction},touchingStyle(){return"transform: translateY("+this.offset+"px);"},count(){return this.goodsList.length},minOffset(){return-this.screenHeight*(this.count-1)},maxCount(){return Math.ceil(Math.abs(this.minOffset)/this.screenHeight)},canNotMove(){return!this.touchable||!this.canSlideDown}},methods:{initLocation(e){var t=this.getTargetActive(e.index+1),o=this.getTargetOffset(t);this.active=t,this.offset=o},touchStart(e){this.resetTouchStatus(),this.startX=e.touches[0].clientX,this.startY=e.touches[0].clientY},touchMove(e){var t,o,a=e.touches[0];this.deltaX=a.clientX-this.startX,this.deltaY=a.clientY-this.startY,this.offsetX=Math.abs(this.deltaX),this.offsetY=Math.abs(this.deltaY),this.direction=this.direction||(t=this.offsetX,o=this.offsetY,t>o&&t>10?"horizontal":o>t&&o>10?"vertical":"")},resetTouchStatus(){this.direction="",this.deltaX=0,this.deltaY=0,this.offsetX=0,this.offsetY=0},getTargetActive(e){var{active:t}=this,o=t;return e&&(o=a(t+e,0,this.maxCount)),o},getTargetOffset(e,t){if(void 0===t&&(t=0),0===this.active&&t>0)return t;var o=t-Math.min(e*this.screenHeight,-this.minOffset);return a(o,this.loading||this.showBlank?o:this.minOffset,0)},move(e){var{pace:t=0,offset:o=0}=e;if(this.setLoading(this.active,o),!(this.count<=1&&this.isLast)){var{active:a}=this,i=this.getTargetActive(t),s=this.getTargetOffset(i,o);this.active=i,this.offset=s,(i!==a||1===t&&a===this.count-1)&&(this.isNext=a<=i,this.changeGoods(this.isNext))}},correctPosition(){setTimeout(()=>{this.swiping=!0,this.active<=-1&&this.move({pace:this.count}),this.active>=this.count&&this.move({pace:-this.count})},this.duration)},onTouchStart(e){var t=this.touchCondition();this.canNotMove||t||(this.bodyLocked=!0,this.touchStartTime=Date.now(),this.touchStart(e),this.correctPosition())},onTouchMove(e){var t=this.touchCondition();this.canNotMove||!this.swiping||t||(this.touchMove(e),this.isCorrectDirection&&this.move({offset:this.deltaY}))},onTouchEnd(){this.bodyLocked=!1;var e=this.touchCondition();if(!this.canNotMove&&this.swiping&&!e){var{deltaY:t}=this,o=Date.now()-this.touchStartTime,a=o<=500&&Math.abs(t)>=50||Math.abs(t)>this.screenHeight/2;if(this.isLastGoods&&t<-100&&o>=500)this.toHome();else{if(a&&this.isCorrectDirection){var i=-Math[t>0?"ceil":"floor"](t/this.screenHeight);this.move({pace:i})}else t&&this.move({pace:0});this.swiping=!1}}}}}},gR7w:function(e,t,o){o.d(t,"c",function(){return r}),o.d(t,"b",function(){return c}),o.d(t,"a",function(){return u});var a=o("Fcif"),i=o("lCVF"),s=o.n(i);function r(e){return!(t=e,o=typeof t,null===t||"object"!==o&&"function"!==o||Object.keys(e).length);var t,o}var n=1;function c(e,t,o){return void 0===e&&(e=0),void 0===o&&(o=0),t===n?{value:s()(e),label:"元",fetchGoodsRange:[o,Math.ceil(1.3*o)]}:{value:e,label:"件"}}function u(e,t){var{meetType:o,originLackValue:i}=t,s=Object.values(e).reduce((e,t)=>o===n?e+t.price*t.num:e+t.num,0);return Object(a.a)({},t,{meet:i-s<0,lackValue:i-s})}},iBM9:function(e,t,o){o.d(t,"a",function(){return u});var a=o("+I+c"),i=o("Fcif"),s=o("exEQ"),r=o("2bgu"),n=["title","url"],c=["showGuarantee"];function u(e){return class extends e{constructor(e){super(Object(i.a)({},e,{type:"PRE",request:s.b})),this.useTypeRouter=!1,this.initialized=!1,this.rantaCtx=e.rantaCtx;var{onPaySuccess:t,onCashierClose:o,onCashierFail:c,onNavigate:u}=e;this.skynet=s.c,t&&this.EE.on("pay-success",t),o&&(this.EE.on("close",o),this.EE.on("quick-close",o)),c&&this.EE.on("cashier-fail",c),r.a.init(),this.EE.on("navigate",e=>{var{title:t,url:o}=e,s=Object(a.a)(e,n);u&&u(),Object(r.b)({url:decodeURIComponent(o),web:{type:"znb",znb:Object(i.a)({},s,{title:t,url:decodeURIComponent(o),skipSafeLink:!0})}})})}startPay(e){if(this.initialized){var t=e||{},{showGuarantee:o}=t,i=Object(a.a)(t,c);this.EE.emit("update-show-guarantee",o),super.startPay(i)}else this.EE.emit("close")}async init(e){this.clear=e.clear,this.toast=e.toast;var t=await o.e("packages/async-main/chunk").then(o.t.bind(null,"sbP3",7));return super.init(e,t).then(e=>(this.initialized=!0,this.rantaCtx.event.emit("cashier:ready"),e)).catch(e=>{throw this.initialized=!0,this.rantaCtx.event.emit("cashier:ready"),e})}}}},kEJR:function(e,t,o){o.d(t,"d",function(){return u}),o.d(t,"a",function(){return p}),o.d(t,"c",function(){return h}),o.d(t,"b",function(){return g});var a,i=o("Fcif"),s=o("AGZf");!function(e){e[e.ForbidReceive=0]="ForbidReceive",e[e.OptionalReceive=1]="OptionalReceive",e[e.ForceReceive=2]="ForceReceive"}(a||(a={}));var r;a.OptionalReceive,a.ForceReceive;!function(e){e.EXPRESS="express"}(r||(r={}));var n,c;a.ForbidReceive;!function(e){e[e.Store=2]="Store"}(n||(n={})),function(e){e[e.Tuan=2]="Tuan",e[e.CashBack=203]="CashBack"}(c||(c={}));var u=(e,t)=>{var o=e.data.grouponModel||{},{header:r,receiveState:n}=(null==o?void 0:o.originGrouponData)||{};e.data.grouponModel=Object(i.a)({},e.data.grouponModel,{isChecked:t,receiveByGroupHeader:!r&&(n===a.ForceReceive||t)});var[c]=e.process.invoke("fetchShow");c.then(()=>{t&&Object(s.a)("收件人已切换为团长")})},d=o("E2EE"),l=o("gR7w"),p=d.initGrouponModel,h=(e,t)=>{m(e,t)},g=(e,t)=>{var o=e.data.grouponModel.originGrouponData,a=t===d.ExpressType.EXPRESS&&o.displayAgencyReceive,s=a&&!o.header,r=a&&o.header;e.data.grouponModel=Object(i.a)({},e.data.grouponModel,{expressType:t,showGrouponMember:s,showGrouponHeader:r})},m=(e,t)=>{var o,a,s=null==t||null==(o=t.tradeConfirmation)?void 0:o.group,r=null==t||null==(a=t.tradeConfirmation)?void 0:a.activityType;if(s&&!Object(l.c)(s)){var n,c;null!=s&&s.headerUserName&&(c={userName:s.headerUserName,tel:s.headerTel,province:s.headerProvince,city:s.headerCity,county:s.headerCounty,areaCode:s.headerAreaCode,addressDetail:s.headerAddressDetail,community:s.headerCommunity,idCardNumber:s.idCardNumber}),e.data.grouponModel=Object(i.a)({},e.data.grouponModel,{isGroupon:!0,isChecked:s.receiveState===d.GrouponReceive.ForceReceive||(null==(n=e.data.grouponModel)?void 0:n.isChecked),originGrouponData:s,headerInfo:c,isHeader:s.header,receiveState:s.receiveState,activityType:r});var u=f(e.data.grouponModel),p=d.grouponOptionalReceiveConfig[s.receiveState],h=null==d.grouponMemberReceiveConfig?void 0:d.grouponMemberReceiveConfig[s.receiveState];e.data.grouponModel=Object(i.a)({},e.data.grouponModel,u,{textConfig:p,memberTextConfig:h})}},f=e=>{var t=null==e?void 0:e.originGrouponData,{header:o,receiveState:a,displayAgencyReceive:i}=t,{isChecked:s,expressType:r}=e,n=r===d.ExpressType.EXPRESS&&i,c=n&&!o,u=n&&o;return{receiveByGroupHeader:!o&&(a===d.GrouponReceive.ForceReceive||s),grouponOptionalReceive:a===d.GrouponReceive.OptionalReceive,showGrouponMember:c,showGrouponHeader:u}}},lbvp:function(e,t,o){o.d(t,"d",function(){return a}),o.d(t,"c",function(){return i}),o.d(t,"a",function(){return s}),o.d(t,"b",function(){return r});var a={message:"",showCancelButton:!1,confirmButtonText:"我知道了",cancelButtonText:"取消"},i="请确认是否已完成支付",s="CASH_ON_DELIVERY",r="您正在选择货到付款，下单后由商家发货，送货上门并收款。"},nbcB:function(e,t,o){o.d(t,"a",function(){return n});var a=o("aDHN"),i=o("exEQ"),s=o("xqQ2");class r extends a.a{constructor(){super(i.b,i.c),this.mergeParams({package_name:"@assets-tee-extensions/cashier-pre"}),this.tracker=new s.a({beforeAppshow(){},beforeEnterpage(){},batch:!1,plat:{yai:"cashier"}}),this.tracker.appShow()}}function n(){return new r}},oVDF:function(e,t,o){o.d(t,"b",function(){return V}),o.d(t,"a",function(){return q});var a,i=o("Fcif"),s=o("KEq0"),r=o.n(s),n=o("jmjq"),c=o.n(n),u=o("+66q"),d=o("tS13"),l=o("2xJD"),p=o("w2Y9"),h=o.n(p);!function(e){e.FreightInsurance="freightInsurance",e.FreightInsurancePro="freightInsurancePro",e.SupportQuickRefund="supportQuickRefund",e.IsExpiredAutoRefund="isExpiredAutoRefund",e.SupportUnconditionalReturn="supportUnconditionalReturn",e.SupportBarter="supportBarter",e.SupplierDirect="supplierDirect",e.HaitaoTaxContains="haitaoTaxContains",e.PhysicalStore="physicalStore",e.CashOnDelivery="cashOnDelivery",e.HaitaoTaxExtraPays="haitaoTaxExtraPays",e.TaxFreeExpress="taxFreeExpress",e.OverseaDirectMail="overseaDirectMail",e.UnsupportRefund="unsupportRefund",e.UnsupportRefundNoReason="unsupportRefundNoReason",e.SupportExpress="supportExpress",e.SupportSelfFetch="supportSelfFetch",e.SupportLocalDelivery="supportLocalDelivery",e.IsSecuredTransactions="isSecuredTransactions",e.IsSecuredTransactionsKuaishou="isSecuredTransactionsKuaishou",e.AfterSalesFromShop="afterSalesFromShop",e.PayShopDirectly="payShopDirectly"}(a||(a={}));var g=[{key:a.FreightInsurance,show(e){var{shopConfig:t}=e;return 1===Number(t.supportFreightInsurance)}},{key:a.FreightInsurancePro,show(e){var{shopConfig:t}=e;return 2===Number(t.supportFreightInsurance)}},{key:a.SupportQuickRefund,show(e){var{goodsBaseInfo:t}=e;return t.supportQuickRefund}},{key:a.IsExpiredAutoRefund,show(e){var t,{goodsActivity:o}=e;return null==(t=o.virtualTicket)?void 0:t.isExpiredAutoRefund}},{key:a.SupportBarter,show(e){var t,{goodsBaseInfo:o}=e;return 1===(null==(t=o.barterModel)?void 0:t.isSupportBarter)}},{key:a.SupportUnconditionalReturn,show(e){var{goodsBaseInfo:t}=e;return t.supportUnconditionalReturn}},{key:a.SupplierDirect,show(e){var t,{goodsBaseInfo:o,staticConfig:a}=e;return o.fxTradeMode===(null==a||null==(t=a.fxMode)?void 0:t.PROMOTION)},parser(e){var t,{goodsBaseInfo:o,staticConfig:a}=e,i=null==(t=a.certUrlMap)?void 0:t.shopInfo;return i?{url:h.a.add(i,{kdt_id:o.supplierKdtId,show:"supplier",no_footer:1,no_btn:1})}:null}},{key:a.HaitaoTaxContains,show(e){var{goodsBaseInfo:t,goodsActivity:o}=e;return t.isHaitao&&o.haitao&&0!==o.haitao.tariffRule}},{key:a.PhysicalStore,show(e){var{shopConfig:t,env:o}=e;return t.hasPhysicalStore&&!o.isNewHopeKdt}},{key:a.CashOnDelivery,show(e){var{payWays:t}=e;return t.cashOnDelivery}},{key:a.HaitaoTaxExtraPays,show(e){var{goodsBaseInfo:t,goodsActivity:o}=e;return t.isHaitao&&o.haitao&&0===o.haitao.tariffRule}},{key:a.TaxFreeExpress,show(e){var t,{goodsActivity:o}=e;return 1210===(null==(t=o.haitao)?void 0:t.haiTaoTradeMode)}},{key:a.OverseaDirectMail,show(e){var t,{goodsActivity:o}=e;return 9610===(null==(t=o.haitao)?void 0:t.haiTaoTradeMode)}},{key:a.UnsupportRefund,show(e){var t,{goodsMetaInfo:o}=e;return!(null!=o&&null!=(t=o.refund)&&t.isSupport)}},{key:a.UnsupportRefundNoReason,show(e){var{goodsBaseInfo:t,goodsActivity:o}=e;return t.isHaitao&&o.haitao||t.isPrescriptionCategory}},{key:a.SupportExpress,show(e){var{distribution:t}=e;return t.supportExpress},parser(e){var{distribution:t}=e,{expressFee:o,expressPayMode:a}=t,i="免运费"===o?o:"运费："+o;return a&&(i="为运费到付，运费最终以物流公司计算为准"),{desc:"可选择快递发货配送上门，本商品"+i+"。"}}},{key:a.SupportSelfFetch,show(e){var{distribution:t}=e;return t.supportSelfFetch}},{key:a.SupportLocalDelivery,show(e){var{distribution:t}=e;return t.supportLocalDelivery},parser(e){var{distribution:t}=e;return{desc:"可选择同城配送并预约送达时间"+(t.localDeliveryFee?"，本商品运费："+t.localDeliveryFee:"")+"。"}}},{key:a.IsSecuredTransactions,show(e){var{shopConfig:t,env:o}=e;return t.isSecuredTransactions&&"kuaishou"!==o.platform}},{key:a.IsSecuredTransactionsKuaishou,show(e){var{shopConfig:t,env:o}=e;return t.isSecuredTransactions&&"kuaishou"===o.platform}},{key:a.AfterSalesFromShop,show(e){var{shopConfig:t}=e;return!t.isSecuredTransactions}},{key:a.PayShopDirectly,show(e){var{shopConfig:t}=e;return!t.isSecuredTransactions}}];var m=o("NHEX"),f=o.n(m),v=o("YehF"),b=o("ONqW"),y=o("gBZH"),S=o("lCVF"),C=o.n(S),k=o("+I+c"),P=(o("Nvad"),function(e){void 0===e&&(e={});var{showDefaultCartText:t,cartText:o}=e;return t?"购物车":o}),I=o("rCjO"),O=(e,t)=>e&&+e.startSoldTime-t.serverTimestamp,w=function(e,t){if(void 0===t&&(t={}),e&&e[1]){var{text:o}=e[1],{minPrice:a=0,maxPrice:i=0}=t,s=a===i,r=/到手¥([\d.]+)/.exec(o);r&&r[1]&&o.length>10&&(e[1].text=o.slice(e[1].text.indexOf("到手"))),s&&(e[1].text=o.replace("起",""));var n=o.indexOf("起")>-1,c=o.indexOf("会员")>-1,u=o.indexOf("限时")>-1;r&&r[1]&&Object(b.a)().log({et:"view",ei:"show_handprice_button",en:"展示到手价（立即购买按钮上）",params:{isshow_qi:n?0:1,is_activity:c?1:u?0:"",component:"estimated_price"}})}return e},D=function(e){void 0===e&&(e={});var{goodsBaseInfo:t,goodsActivity:o,goodsPriceInfo:a,shopConfig:s,pageFeature:r,showSaleReminder:n,saleReminderStatus:c,isProductLaunch:u}=e,l=function(e){void 0===e&&(e={});var{goodsActivity:t,shopConfig:o,pageFeature:a,showSaleReminder:i,saleReminderStatus:s,isProductLaunch:r}=e,{waitToSold:n}=t,{showCartBtn:c}=a,u=P(o),l=[];if(n&&(c&&l.push({name:"add-cart",main:[{text:"加入"+u}],btnActive:d.a.OPEN_SKU,skuScene:d.b.ADD_CART,activityName:"goods",accountUnionScene:y.a.ADD_CART,submitAction:d.c.TRADE_SUBMIT,waitToSold:!0}),i)){var p=s,h=r?"立即预约":p?"已设置提醒":"开售提醒我";l.push({name:"wait-sold-eminder",primary:!0,skuScene:d.b.SUBSCRIBE,subscribeStatus:p,disabled:p,main:[{text:h}],btnActive:d.a.WX_SUBSCRIBE,subscribeSceneV2:d.d.SALE_REMINDER,startSoldTime:n.startSoldTime,submitAction:d.c.TRADE_SUBMIT,waitToSold:!0})}return l}({goodsActivity:o,shopConfig:s,pageFeature:r,showSaleReminder:n,saleReminderStatus:c,isProductLaunch:u}),p=function(e){void 0===e&&(e={});var{pageFeature:t={},shopConfig:o={},goodsBaseInfo:a={},goodsActivity:s={},goodsPriceInfo:r={}}=e,{showCartBtn:n,showBuyBtn:c,showPointsBtn:u}=t,{isShowBuyBtn:l,hideShoppingCart:p}=o,{presale:h}=s,{isVirtual:g}=a,m=P(o),f=function(e){void 0===e&&(e={});var{pageFeature:t={},goodsBaseInfo:{isPrescriptionCategory:o=!1}}=e,{showDefaultBuyButtonText:a,buyButtonText:i="立即购买"}=t;return a?o?"立即预约":"立即购买":i}({pageFeature:t,goodsBaseInfo:a}),v=[],b={btnActive:d.a.OPEN_SKU,skuScene:d.b.BUY,activityName:"goods",accountUnionScene:y.a.NORMAL_BUY,submitAction:d.c.TRADE_SUBMIT};if(n&&v.push(Object(i.a)({},b,{name:"add-cart",main:[{text:"加入"+m}],skuScene:d.b.ADD_CART,accountUnionScene:y.a.ADD_CART})),c&&l){var S=d.b.BUY;n||g||p||h||(S=d.b.SEL_SKU),v.push(Object(i.a)({},b,{name:"act-buy",main:[{text:f}],skuScene:S,primary:!0}))}if(h&&(0!==h.preSaleType||!n)){var{price:k,minPrice:I,maxPrice:O}=r,{isDeposit:w,shipTimeStr:D,endTimeStr:x}=h,T=[{text:D}],_=[{text:f}],A=k,B="";I&&O&&I!==O&&(A=C()(I)+"起"),x&&T.unshift({text:x}),w&&(_=[{text:"支付定金"},{text:"￥"+A}],B="立即购买"),0===v.length?v.push(Object(i.a)({},b,{name:"act-buy",main:_,sub:T,primary:!0,explainVideoBtnText:B})):1===v.length&&Object.assign(v[0],{main:_,sub:T,explainVideoBtnText:B}),u&&Object.assign(v[0],{sub:[]})}return 0===v.length&&v.push(Object(i.a)({},b,{name:"act-buy",main:[{text:f}],primary:!0})),v}({pageFeature:r,shopConfig:s,goodsBaseInfo:t,goodsActivity:o,goodsPriceInfo:a}),h=l.length>0?[...l]:[...p];return 1===h.length&&(h[0].primary=!0),h},x=(e,t)=>{var{goodsPriceInfo:o,buyConfig:a,userStateSupportSkuDirectOrder:s=!1}=t;if(e&&e.length){var r=e.slice(-2);return r.map((e,n)=>{var{allowDeny:c}=e,u=((e,t,o,a)=>{var i="buy"===e.skuScene&&["points"].indexOf(e.activityName)<0&&["soldout-reminder"].indexOf(e.name)<0;if(!o||!i||t)return!1;var{goodsMetaInfo:s,goodsSkuData:r}=a||{},n=null==r?void 0:r[e.activityName],{noneSku:c,stockNum:u,list:d}=n||{};return!(null!=s&&s.showStockLackReminder&&(c?!u:null==d?void 0:d.some(e=>!e.stockNum)))})(e,1===(null==a?void 0:a.buyLimitType),s,t),{directAddCart:l,directOrder:p}=((e,t,o)=>{var a,{goodsMetaInfo:i,featureSwitch:s,goodsSkuData:r,goodsActivity:n,goodsBaseInfo:c,shopBaseInfo:u}=e,l=f()(i,"supportItemProps",!0)?c.itemSalePropList:[],{periodbuy:p,virtualTicket:h}=n,g=Number(null==l?void 0:l.length)>0,{skuScene:m,activityName:b,name:y}=t,S=null==r?void 0:r[b],{messages:C=[],noneSku:k,limit:P={}}=S||{},O=Object(v.e)(u),w=null!=(a=P.startSaleNum)?a:1,D=!O&&k&&!C.length&&!g,x=m===d.b.BUY&&[I.ActivityName.GOODS,I.ActivityName.GROUPON,I.ActivityName.AUCTION,I.ActivityName.TUAN,I.ActivityName.F_CODE,I.ActivityName.DISCOUNT,I.ActivityName.TIMELIMITED_DISCOUNT,I.ActivityName.PRESENT].indexOf(b)>-1&&["addWish","soldout-reminder"].indexOf(y)<0;return{directAddCart:m===d.b.ADD_CART&&1===w&&D,directOrder:!!s.isNoneSkuDirectOrder&&D&&!p&&!h&&!c.isCatering&&x}})(t,e);return Object(i.a)({},e,{key:""+e.name+n,index:n,main:w(e.main,o),isFirst:0===n,isLast:n===r.length-1,needSkuPop:!(l||p),isSkuDirectOrder:u,allowDeny:null!=c?c:!e.isHaitaoForbiden,directAddCart:l,directOrder:p})})}return[]},T=o("d/TA"),_=o.n(T);function A(e,t){var{type:o="",referer:a=""}=t;if("behalf-order"===o&&_()(decodeURIComponent(a))){var s=[{name:"back-behalf-order",main:[{text:"返回代客下单"}],link:{type:"navigateByUri",pageName:decodeURIComponent(a)},submitAction:d.c.JUMP_LINK,btnActive:d.a.SUBMIT,primary:!0,style:{background:"linear-gradient(to left, #ffaa1e, #ff720d) !important"}}];return Object(i.a)({},e,{bigButtons:s,miniButtons:[],plusButtons:[]})}return e}var B=o("sIkL"),j=(o("AGZf"),o("YeA1"));var E=o("9ZMt"),M=o("sXPE"),N=["tips","extra","disabledBigButton"];function R(e,t){var o,{buyLimitGuideInfo:a,shopBaseInfo:s,memberActivity:r,pointsConfig:n,goodsEstimatePriceData:c={},isCoupon:u,env:l}=t,{tips:p,extra:g={},disabledBigButton:m}=e,v=Object(k.a)(e,N),{bigButtons:y=[]}=e,S=null==m?void 0:m[0];if("limit-buy"===(null==(o=S)?void 0:o.name)){var C=E.default.getEnv();if(!("ant"===C||"qq"===C)&&null!=a&&a.needGuide)return S=function(e){var t,{buyLimitGuideInfo:o,shopBaseInfo:a,env:s}=e,{kdtId:r}=a,{guideType:n,guideTargetAlias:c}=o,{route:u,getQuery:l}=s,p=h.a.add(u,l()),g={pageName:"UserMemberCard",query:Object(i.a)({kdt_id:r,shopAutoEnter:1,guideType:"goods",redirectUrl:p},"web"===E.default.getEnv()?{card_alias:c}:{alias:c})},m="",f="",v="",y={};switch(n){case M.d.FREE_MEMBER:y={pageName:"FreeMemberRegister",query:{kdt_id:r,alias:c,guideType:"goods",redirectUrl:p}},m="仅限会员购买，一键注册",f="view_button_free",v="商详页_限购按钮曝光_免费会员";break;case M.d.PAY_MEMBER:y={pageName:"PayMemberRegister",query:{kdt_id:r,alias:c,guideType:"goods",redirectUrl:p}},m="仅限会员购买，点击办理",f="view_button_pay",v="商详页_限购按钮曝光_付费会员";break;case M.d.FREE_BENEFIT_CARD:y=g,m="限持卡客户购买，一键领卡",f="view_button_card",v="商详页_限购按钮曝光_权益卡";break;case M.d.PAY_BENEFIT_CARD:y=g,m="限持卡客户购买，立即开卡",f="view_button_card",v="商详页_限购按钮曝光_权益卡";}return null==(t=Object(b.a)())||t.log({et:"view",ei:f,en:v}),{name:"limit-buy",main:[{text:m}],accountUnionScene:"",authTypeList:["mobile"],link:y,btnActive:d.a.SUBMIT,submitAction:M.h.LIMIT_BUY_GUIDE,primary:!0}}({buyLimitGuideInfo:a,shopBaseInfo:s,env:l}),Object(i.a)({},e,{disabledBigButton:[S]})}if(r&&r[M.a.DISCOUNT]){var{type:P}=r[M.a.DISCOUNT];y.forEach(e=>{e.activityName=M.f.DISCOUNT,e.primary&&P===M.a.GOODS_SCAN&&(e.memberActType=P)})}if(c&&c.umpType===M.a.CUSTOMER_DISCOUNT&&!u){var I,O,{buttonUmpText:w={}}=c,{umpTag:D=""}=w;null==(I=y.find(e=>e.primary))||null==(O=I.main)||O.push({text:D})}var x=!!f()(r,M.f.POINTS,null),T=f()(n,"name","积分"),{showPointsBtn:_,showPointsButtonStatus:A}=g||{},B=1===A,j=f()(r,M.f.POINTS+".buyLimit")===M.c.ALLOW;return _&&x&&(j||(y=y.filter(e=>e.skuScene!==d.b.BUY)),y.unshift({name:"points-exchange",main:[{text:T+"兑换"}],disable:B,skuScene:B?d.b.DISABLE:d.b.BUY,accountUnionScene:"points_exchange",submitAction:d.c.TRADE_SUBMIT,btnActive:B?"breakOff":"openSku",activityName:M.f.POINTS,primary:!y.length})),Object(i.a)({},v,{tips:p,bigButtons:y,extra:g,disabledBigButton:m})}M.h.LIMIT_BUY_GUIDE;var G=o("Y32F"),F=Object(i.a)({},u.m,{deposit:"预售价",[u.a.COUPON]:"券后价"}),L=function(e){if(e<10)return"";if(e>1e4){var t=(e/1e4).toString(),o=t.indexOf(".");return(-1===o?t:t.slice(0,o+2))+"万件"}return e};var U=(e,t,o)=>{var{shopConfig:a,pageFeature:s,goodsActivity:r,currentActivity:n,goodsBaseInfo:c,goodsPriceInfo:l,goodsMetaInfo:p,shopBaseInfo:h,buyConfig:g,serverStatus:m,goodsSkuData:f,userStateSupportSkuDirectOrder:v=!0,featureSwitch:b,umpActivity:S,limitedEstimate:C,marketing:k,buyLimitGuideInfo:P,memberActivity:w,pointsConfig:T,goodsEstimatePriceData:_,isCoupon:j}=e,{showForbidBuyBtn:E}=s||{},M=A(function(e,t){var{currentActivity:o={},umpActivity:a={},goodsSkuData:s,goodsPriceInfo:r,limitedEstimate:n={},query:c={},goodsActivity:l,kdtId:p,alias:h,marketing:g}=t,{type:m}=o;if(!m&&a[u.a.COUPON]&&(m=[u.a.COUPON]),l.periodbuy){var f=[...e.bigButtons];f[0].skuScene=d.b.BUY,e=Object(i.a)({bigButtons:f},e)}n&&n.buttonUmpText&&"timelimitedDiscount"!==m&&(m="estimatePrice");var v=B.a.buttonFormaterFactory(m,e,{currentActivity:o,umpActivity:a,sku:s,alias:h,kdtId:p,priceInfo:r,goodsActivity:l,marketing:g,query:c,limitedEstimate:n});return"gift"===c.type&&(v.bigButtons=[v.bigButtons.find(e=>e.primary)],v.bigButtons[0]=Object(i.a)({},v.bigButtons[0],{main:[{text:"我要送礼"}],activityName:"gift",skuScene:d.b.ADD_CART,btnActive:d.a.OPEN_SKU,submitAction:d.c.TRADE_SUBMIT})),v}(R({bigButtons:D({goodsBaseInfo:c,goodsActivity:r,goodsPriceInfo:l,shopConfig:a,pageFeature:s,showSaleReminder:!1,saleReminderStatus:!1,isProductLaunch:!1}),disabledBigButton:function(e){void 0===e&&(e={});var{goodsBaseInfo:t={},goodsActivity:o={},goodsPriceInfo:a={},goodsMetaInfo:s={},shopBaseInfo:r={},pageFeature:n={},buyConfig:c={},serverStatus:u={},showSaleReminder:l=!1}=e,{isOutlink:p,isDisplay:h}=t,{waitToSold:g}=o,{showStockLackReminder:m,stockRemindStatus:f={}}=s,{stockNum:v}=a,{kdtId:b}=r,{showForbidBuyBtn:S,showCartBtn:C}=n,{buyLimitType:k}=c,P=O(g,u),w=null,D={btnActive:d.a.SUBMIT,submitAction:d.c.JUMP_LINK,link:{pageName:"Home",query:{kdt_id:b},type:"switchTab"},forbid:!0};if(!u.fetchSuccess&&v>0)w={name:"preview-buy",main:[{text:"立即抢购"}],primary:!0,btnActive:d.a.OPEN_SKU,skuScene:d.b.PREVIEW_SKU};else if(S){w=[Object(i.a)({name:"homepage",main:[{text:m?"查看其他商品":"查看店铺其他商品"}],primary:!m},D)];var{hasRemindSpuStock:x}=f,T=void 0===x;if(m&&v<=0){var _={name:"soldout-reminder",main:[{text:x?"已提醒补货":"提醒商家补货"}],btnActive:T?d.a.OPEN_SKU:d.a.WX_SUBSCRIBE,skuScene:d.b.BUY,activityName:I.ActivityName.GOODS,primary:!0,accountUnionScene:y.a.NORMAL_BUY,subscribeSceneV2:d.d.STOCK_REMINDER,submitAction:d.c.TRADE_SUBMIT};T||(_.subscribeStatus=x,_.disabled=x),w.push(_)}}else if(1!==h)w=Object(i.a)({name:"not-display",main:[{text:"下架啦，看看其他商品吧！"}]},D,{primary:!0});else if(p)w=Object(i.a)({name:"outlink",main:[{text:"商品已下架，去看看其他商品吧"}]},D,{primary:!0,disabled:!0});else if([2,3].indexOf(k)>-1){w={name:"limit-buy",main:[{text:2===k?"仅限特定会员购买":"已达最大限购数量"}],btnActive:d.a.BREAK_OFF,disabled:!0,forbid:!0}}else v<=0?w=Object(i.a)({name:"soldout",main:[{text:"已售罄，看看其他商品吧"}]},D,{primary:!0}):g&&P>0&&!C&&!l&&(w={name:"wait-sold",main:[{text:"即将开售"}],btnActive:d.a.BREAK_OFF,disabled:!0});return!w||w instanceof Array?w:[w]}({goodsBaseInfo:c,goodsActivity:r,goodsPriceInfo:l,goodsMetaInfo:p,shopBaseInfo:h,pageFeature:s,buyConfig:g,serverStatus:m,showSaleReminder:!1}),tips:{},miniButtons:[],plusButtons:[],extra:Object(i.a)({},s)},{buyLimitGuideInfo:P,shopBaseInfo:h,memberActivity:w,pointsConfig:T,goodsEstimatePriceData:_,isCoupon:j,env:o}),{currentActivity:n,umpActivity:S,goodsSkuData:f,goodsPriceInfo:l,limitedEstimate:C,query:t,goodsActivity:r,kdtId:h.kdtId,alias:c.alias,marketing:k}),t),N=x(M.disabledBigButton||M.bigButtons,{goodsSkuData:f,goodsPriceInfo:l,buyConfig:g,userStateSupportSkuDirectOrder:v,goodsActivity:r,featureSwitch:b,goodsBaseInfo:c,goodsMetaInfo:p,shopBaseInfo:h}),F="font-weight: 400;height: 28px;line-height: 28px;",L={main:[{text:"查看详情"}],btnType:G.c.TO_DETAIL,btnActive:d.a.SUBMIT,submitAction:d.c.JUMP_LINK,link:{pageName:"GoodsDetail",query:Object(i.a)({},t,{alias:c.alias}),type:"navigate"},primary:!0,style:F+"padding: 0 12px;border-radius: 16px;"};if(E)return[L];var U=N.find(e=>null==e?void 0:e.primary)||{},V=function(e,t){var{goodsActivity:o,shopConfig:a,pageFeature:i,currentActivity:s,buyConfig:r}=t,n="查看详情",{showBuyBtn:c,buyButtonText:u,showDefaultBuyButtonText:d}=i||{},{explainVideoBtnText:l}=e||{};!(3===r.buyLimitType)&&null!=a&&a.showBuyBtn&&c&&(n=d?"立即购买":u);var{presale:p}=o||{};p&&(n=l||0===(null==p?void 0:p.preSaleType)?l||"立即购买":"查看详情");var{type:h}=s||{};return h&&(n=l?G.n.includes(h)&&!d?u:l:"查看详情"),n}(U,{shopConfig:a,pageFeature:s,currentActivity:n,goodsActivity:r,buyConfig:g});if("查看详情"===V)return[L];var q=N.filter(e=>e.skuScene===d.b.ADD_CART).map(e=>Object(i.a)({},e,{isAddCart:!0,btnType:G.c.ADD_CART,main:[],style:F+"border-top-left-radius: var(--theme-radius-button,16px);border-bottom-left-radius: var(--theme-radius-button,16px);border-top-right-radius: 0;border-bottom-right-radius: 0;padding: 0 6px 0 9px;border: 1px solid var(--general, transparent) !important;background: var(--theme-tag-bg-color, transparent) !important"})),W=q.length?"border-top-left-radius: 0;border-bottom-left-radius: 0;":"border-top-left-radius: var(--theme-radius-button,16px);border-bottom-left-radius: var(--theme-radius-button,16px);",K=Object(i.a)({},U,{btnType:G.c.BUY_BTN,main:[{text:V}],style:F+"border-top-right-radius: var(--theme-radius-button,16px);border-bottom-right-radius: var(--theme-radius-button,16px);padding: 0 12px;"+W});return[...q,K]},V=e=>{var{showGoodsPromotion:t,umpCouponList:o,topCouponLabelList:a}=e;if(!t)return[];var i=!!a.length;return((i?a:o)||[]).slice(0,G.e).map(e=>{var{cont:t,title:o,useThresholdAndValueCopywriting:a}=e;return{label:i?o?o+"  "+t:t:a}})},q=(e,t)=>{var o,{pageQuery:a,guaranteeData:s,ctxEnv:n}=t,{shopConfig:d,goodsBaseInfo:p,goodsActivity:h,goodsPriceInfo:m,goodsMetaInfo:f,env:v,payWays:b,supplier:y,distribution:S,staticConfig:C,shopBaseInfo:k,shopMetaInfo:P}=e,{title:I,picture:O}=p||{},w=U(e,a,n),D=(e=>{var{goodsActivity:t,goodsPriceInfo:o}=e,{oldMinPrice:a,oldMaxPrice:i,minPrice:s,maxPrice:r,tags:n=[]}=o||{},{presale:d}=t||{},l=c()(s,!0,!1),p="",h=r!==s;return d&&(p="预售价",0!==(null==d?void 0:d.preSaleType)&&(l=c()(a,!0,!1),h=a!==i)),n&&n.length&&n.forEach(e=>{var t,o,{type:a,umpType:i,text:s,preText:r}=e;(p=F[a||i],[a,i].includes(u.a.COUPON))&&(l=s,r&&(p=(null==(o=(p=(null==(t=r.split("￥"))?void 0:t[0])||"").split("¥"))?void 0:o[0])||""))}),{price:l,priceTagText:p,isRangePrice:h}})({goodsActivity:h,goodsPriceInfo:m}),x=(o={goodsMetaInfo:f,goodsBaseInfo:p,goodsActivity:h,shopConfig:d,env:v,payWays:b,supplier:y,distribution:S,staticConfig:C},g.reduce((e,t)=>{var{key:a,show:s,parser:r}=t;if(!s||"function"==typeof s&&!s(o))return e;var{serviceTagMap:n={}}=o.staticConfig,c=n[a],u=r?r(o):c;return(u||c)&&e.push(Object(i.a)({},c,u)),e},[])),T=null==s?void 0:s.yzSecured,_=T?2:3,A=(x.slice(0,_)||[]).map(e=>e.tag).join(" · ");return{title:I,pageQuery:a,alias:p.alias,imageSrc:O?r()(O,"!small.jpg"):"",showGuarantee:T,soldNum:L(null==m?void 0:m.soldNum),serviceBarTitle:A,priceInfo:D,priceOpt:{tagGap:2,fontSize:18,fontWeight:"400",lineHeight:20,price:null==D?void 0:D.price},btns:w,kdtId:k.kdtId,isPhysical:p.isPhysical,isEduShop:Object(l.c)(P)}}},pFLy:function(e,t,o){var a=o("esrA"),i="@ext-tee-wsc-goods/wx-redirect-block",s=Object(a.a)({a:{p:[{routes:["/packages/goods/detail/index","/packages/goods/cart/index","/packages/goods/groupon/index","/packages/goods/help-cut/index","/packages/goods/lucky-draw-group/index","/packages/goods/points/index","/packages/goods/present/index","/packages/goods/tuan/index","/packages/goods/seckill/index","/packages/goods/seckill/end"],containers:[{contentType:"module",contents:["b10-0"]}],modules:[]}]},m:[["b10-0",i,null]],e:[[i,{}]]});t.a=s},pbke:function(e,t,o){o.d(t,"a",function(){return i});var a=o("US/N"),i=e=>Object(a.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/exchangeCoupon.json",method:"POST",data:e,withCredentials:!0})},qohp:function(e,t,o){o.d(t,"a",function(){return a}),o.d(t,"f",function(){return c}),o.d(t,"b",function(){return u}),o.d(t,"g",function(){return d}),o.d(t,"c",function(){return l}),o.d(t,"h",function(){return p}),o.d(t,"d",function(){return h}),o.d(t,"e",function(){return g});var a,i=o("Fcif"),s=o("ONqW"),r=Object(s.a)();!function(e){e.NORMAL="normal",e.SALESMAN="salesman"}(a||(a={}));var n={component:"goods_share"};function c(){null==r||r.log({et:"view",ei:"view_coupon",en:"领券按钮曝光",params:n})}function u(){null==r||r.log({et:"click",ei:"click_coupon",en:"领券按钮点击",params:n})}function d(){null==r||r.log({et:"view",ei:"view_reviews",en:"评价按钮曝光",params:n})}function l(){null==r||r.log({et:"click",ei:"click_reviews",en:"评价按钮点击",params:n})}function p(e){null==r||r.log({et:"view",ei:"view_share",en:"分享按钮曝光",params:Object(i.a)({},n,{type:e})})}function h(e){null==r||r.log({et:"click",ei:"click_share",en:"分享按钮点击",params:Object(i.a)({},n,{type:e})})}function g(){null==r||r.log({et:"click",ei:"click_shop",en:"店铺按钮点击",params:n})}},rCjO:function(e,t,o){var a=o("zaHJ");o.d(t,"ActivityName",function(){return a.a});o("2+Qu"),o("ujtI"),o("VL+5")},"tQj/":function(e,t,o){var a=o("mQXz"),i=o.n(a);t.a=function(e){return i()(e,["umpAlias","ump_alias","ump_type","umpType","activityType","activityId"])}},tWg6:function(e,t,o){},uCLI:function(e,t,o){function a(e,t){void 0===t&&(t=1);var o=e.toLowerCase();if(o&&/^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/.test(o)){if(4===o.length){for(var a="#",i=1;i<4;i+=1)a+=o.slice(i,i+1).concat(o.slice(i,i+1));o=a}for(var s=[],r=1;r<7;r+=2)s.push(parseInt("0x"+o.slice(r,r+2)));return"rgba("+s.join(",")+","+t+")"}return o}function i(e,t){void 0===t&&(t={});var{isDetail:o}=t,{alias:a,itemAlias:i,score:s,specification:r,evaluationModels:n,userReBuyModel:c,userLevelModel:u}=e,d={},l={},p={},h=a,g=0,m=!1,f=!1,v=!1,b=0,y=0,S=null,C="",k=[],P=[],I=[],O=!1,w=0;return n.forEach(e=>{var t,o,a,i,{id:n,content:c,isDelete:u,updatedAt:h,stickType:D,commentCount:x,hasSupported:T,supportCount:_,picturesList:A,evaluationMethod:B,evaluationType:j,reviewerId:E,reviewerType:M,reviewerAvatar:N,reviewerNickName:R,riskControlState:G}=e;if(!G)switch(j){case 1:y=n,m=!T,f=!!D,v=2===B,g=_,b=x,C=c,w=h,p.id=E,p.idType=M,p.logo=N,p.name=R,d.starNum=s/20,d.logo=N,d.name=R,d.datetime=(t=new Date(h),o=1900+t.getYear(),a="0"+(t.getMonth()+1),i="0"+t.getDate(),o+"-"+a.substring(a.length-2,a.length)+"-"+i.substring(i.length-2,i.length)),k=A,l.desc=r,l.isThumb=!T,l.thumbNum=_,l.commentNum=x;break;case 3:O=!0,(S={}).content=c,S.imgList=A,S.isDelete=u,S.days=function(e,t,o){void 0===o&&(o="days");var a=e-t;switch(a=a<0?-a:a,o){case"mins":return Math.floor(a/1e3/60);case"hours":return Math.floor(a/1e3/60/60);case"days":return Math.floor(a/1e3/60/60/24);}}(h,w,"days");break;case 4:O?P.push({content:c}):I.push({content:c});}}),o||(I.length>1&&(I=[I[0]]),P.length>1&&(P=[P[0]])),{topBar:d,isThumb:m,isSticky:f,thumbNum:g,commenter:p,commentNum:b,imgList:k,actionBar:l,buyerReview:S,isAutoEvaluate:v,merchantReplyAfter:P,merchantReplyBefore:I,id:y,alias:h,itemAlias:i,content:C,userReBuyModel:c,userLevelModel:u}}o.d(t,"a",function(){return a}),o.d(t,"b",function(){return i})},ujtI:function(e,t,o){},uo4N:function(e,t,o){o.d(t,"a",function(){return s});var a=o("TXJJ"),i=o.n(a);class s{}s.widgets={Widget:i()}},vE6r:function(e,t,o){var a=o("taYb"),i=o("US/N"),s=o("lgMb"),r=o("pbke");t.a={exchangeCoupon:r.a,fetchPlusBuy:(e,t)=>{var o,a,s,r,n,c,u;return Object(i.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/plusBuy.json",method:"POST",data:{kdtId:null==e||null==(o=e.order)||null==(a=o.seller)?void 0:a.kdtId,offlineId:null==e||null==(s=e.order)||null==(r=s.seller)?void 0:r.storeId,activityId:(null==e||null==(n=e.display)||null==(c=n.plusBuyComponent)?void 0:c.activityId)||0,expressTypeChoice:t?1:null==e||null==(u=e.postage)?void 0:u.currentExpressType}})},fetchSkuData:e=>{var t,{alias:o,order:r}=e;return Object(i.requestV2)({origin:"cashier",method:"GET",path:"/wsctrade/fetch-sku.json",data:{alias:o,offlineId:(null==r||null==(t=r.seller)?void 0:t.storeId)||""}}).then(e=>a.a.toCamelCase(e)).catch(e=>{throw Object(s.b)(e,{message:"商品信息获取失败，请稍后重试"}),e})},getAddsOnePageDetail:e=>Object(i.default)({path:"/wscump/adds-on-page/get-detail.json",data:e,withCredentials:!0}),getPostageConfigList:()=>Object(i.default)({origin:"cashier",method:"GET",path:"/wscump/trade/postage-config-list.json"}),queryOrderPreparation:e=>Object(i.default)({origin:"cashier",method:"GET",data:e,path:"/pay/wsctrade/order/buy/query-order-preparation.json"})}},vzc2:function(e,t,o){},xAAZ:function(e,t,o){},yZ7Z:function(e,t,o){var a=o("US/N"),i=o("ONqW"),s=o("fdlw");t.a={data:()=>({promotionPopShow:!1,showSubscribeGuide:!1,templates:[]}),computed:{goodsPromotion(){var{orderPromotion:e=[]}=this.promotionActivity,t=this.isWxvideoFastBuy?s.c:s.a;return e.filter(e=>t.indexOf(e.key)>=0)}},methods:{judgeShowCoupon(e){var{actType:t,goodsBaseInfo:o,showForbidBuyBtn:a,stockNum:i}=e;if("helpDepositExpansion"===t)return!1;if(o.isSupportFCode&&a&&0===i)return!1;if(o.isVirtualCoupon)return!1;var{umpCouponList:s=[]}=this;return!(!s||!s.length)&&!o.isOutlink},fetchCouponData(e){var{kdtId:t,alias:o}=e;return Object(a.default)({path:"/wscump/coupon/goods-coupon-list.json",data:{alias:o,kdtId:t},withCredentials:!0})},estimaPriceLogger(){var{buttonUmpText:e={},num:t,estimatedPrice:o,estimatedPriceCoupon:a={}}=this.goodsEstimatePriceData||{},{umpTag:i=""}=e;return{isShowQi:i.indexOf("起")>-1,estimatedPrice:o,num:t,estimatedPriceCoupon:a}},showPromotionPop(){this.promotionPopShow=!0,Promise.all([this.ctx.process.invokePipe("queryWechatSubscribeResult",5),this.ctx.process.invokePipe("getTemplateByScene","coupon_notice_scene")]).then(e=>{var[t,o]=e,{templateList:a=[]}=t||{},{templateIdList:i=[]}=o||{};this.templates=a.concat(i)});var e=this.estimaPriceLogger(),{isShowQi:t,num:o,estimatedPrice:a,estimatedPriceCoupon:s}=e;this.checkTagsCount&&Object(i.a)().log({et:"click",ei:"coupon_promotion_click",en:"领券促销栏点击",params:{location:this.showTopGoodsPromotion?0:1,number_tags:this.checkTagsCount(),component:"coupo_promotion"}}),this.showEstimatePriceTip&&Object(i.a)().log({et:"click",ei:"click_unit_price",en:"点击预估单价",params:{isshow_qi:t?0:1,num:o,position:this.showPromotionPosition,price:a,component:"estimated_price"}}),s&&s.id&&Object(i.a)().log({et:"view",ei:"best_coupon_view",en:"最佳券曝光",params:{coupon_conditions:s.useThresholdCopywriting,coupon_name:s.title,discounted_price:s.valueCopywriting,index:1,source:this.showPromotionPosition,component:"promotion_panel"}}),e&&e.num&&Object(i.a)().log({et:"view",ei:"show_price_detail",en:"曝光优惠明细",params:{num:o,component:"promotion_panel"}})},toggleShowSubscribeGuide(e){var{templates:t,index:o,umpType:a}=e;this.showSubscribeGuide=!0,this.ctx.process.invokePipe("requestSubscribeMessagePush",{templates:t,onFail:()=>{},onSuccess:()=>{},onShowTips:()=>{this.showSubscribeGuide=!0},onCloseTips:()=>{this.showSubscribeGuide=!1},onComplete:()=>{var e,t;getApp().globalData.wxShopGoodsDetailCoupon=!0,this.showSubscribeGuide=!1,null==(e=this.$refs)||null==(t=e.promotion)||null==t.handleCouponClick||t.handleCouponClick(o,a)},onSelfLog:{subscribePos:"网店小程序商详优惠券",subscribeSource:"wx_shop"}})},hidePropmotionPop(){this.promotionPopShow=!1}}}},yoTQ:function(e,t,o){},zQXv:function(e,t,o){var a=o("Fcif"),i=o("pFLy"),s=o("9ZMt"),r={"@ext-tee-wsc-goods/wx-redirect-block":o("uo4N").a},n={config:i.a,builtinBundle:r},c=s.default.getGlobal("ranta-app-runtime"),u=c.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/goods/detail/index"},n),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:c,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[u,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},zaHJ:function(e,t,o){var a;o.d(t,"a",function(){return a}),function(e){e.GOODS="goods",e.DISCOUNT="discount",e.POINTS="points",e.GROUPON="groupOn",e.LADDER_GROUPON="ladderGroupOn",e.AUCTION="auction",e.TUAN="tuan",e.F_CODE="fCode",e.TIMELIMITED_DISCOUNT="timelimitedDiscount",e.PRESENT="presentExchange",e.SECKILL="seckill",e.DEPOSIT_EXPANSION="depositExpansion",e.HELP_DEPOSIT_EXPANSION="helpDepositExpansion",e.HELPCUT="helpcut",e.IN_SOURCING_FISSION="inSourcingFission",e.LIMITED_SECKILL="limitedSeckill",e.GIFT="gift"}(a||(a={}))}}; 
 			}); 
		__wxRoute = 'packages/goods/@y-open/vt/dist/empty/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y-open/vt/dist/empty/index.js';	define("packages/goods/@y-open/vt/dist/empty/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kqnf",Object.assign({},require("~/v.js").modules,{kqnf:function(e,t,r){r.r(t);var i=r("McrV"),a=["error","search","default","network"],n={name:"t-empty",mixins:[Object(i.a)({externalClasses:["custom-class"]})],props:{description:String,image:{type:String,default:"default"}},computed:{imageUrl(){return-1!==a.indexOf(this.image)?"https://img01.yzcdn.cn/vant/empty-image-"+this.image+".png":this.image}},ud:!0},s=r("9ZMt");t.default=s.default.component(n)}})); 
 			}); 	require("packages/goods/@y-open/vt/dist/empty/index.js");
 		__wxRoute = 'packages/goods/@y-open/vt/dist/number-keyboard/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y-open/vt/dist/number-keyboard/index.js';	define("packages/goods/@y-open/vt/dist/number-keyboard/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kOGz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{kOGz:function(e,t,r){r.r(t);var o=r("kZMD"),l=r("kc0U"),s=Object(l.a)("t-number-keyboard"),n={name:"t-number-keyboard",mixins:[o.a],props:{show:Boolean,title:String,zIndex:{type:[Number,String],default:100},teleport:[String,Object],randomKeyOrder:Boolean,closeButtonText:String,deleteButtonText:null,closeButtonLoading:Boolean,overlay:{type:Boolean,default:!0},theme:{type:String,default:"default"},value:{type:String,default:""},closeButtonStyle:{type:String,default:""},extraKey:{type:[String,Array],default:""},maxlength:{type:[Number,String],default:Number.MAX_VALUE},transition:{type:Boolean,default:!0},showDeleteKey:{type:Boolean,default:!0},safeAreaInsetBottom:{type:Boolean,default:!0},blurOnClose:{type:Boolean,default:!0}},computed:{classes(){return{key:s("key",{wider:this.wider})}},showClose(){return this.closeButtonText&&"default"===this.theme},keys(){var e,t,{randomKeyOrder:r,extraKey:o,showDeleteKey:l,deleteButtonText:s,theme:n}=this,a=()=>{for(var e=[],t=1;t<=9;t++)e.push({text:t});return r&&e.sort(()=>Math.random()>.5?1:-1),e};return"custom"===n?(e=a(),1===(t=Array.isArray(o)?o:[o]).length?e.push({text:0,wider:!0},{text:t[0],type:"extra"}):2===t.length&&e.push({text:t[0],type:"extra"},{text:0},{text:t[1],type:"extra"}),e):[...a(),{text:o,type:"extra"},{text:0},{text:l?s:"",type:l?"delete":""}]}},watch:{show(e){this.transition||this.$emit(e?"show":"hide")}},methods:{onBlur(){this.show&&this.$emit("blur")},onClose(){this.$emit("close"),this.blurOnClose&&this.onBlur()},onPress(e){var{text:t,type:r}=e;if(""!==t){var{value:o}=this;"delete"===r?(this.$emit("delete"),this.$emit("change",o.slice(0,o.length-1))):"close"===r?this.onClose():o.length<this.maxlength&&(this.$emit("input",t),this.$emit("change",o+t))}else"extra"===r&&this.onBlur()}},ud:!0},a=r("9ZMt");t.default=a.default.component(n)}})); 
 			}); 	require("packages/goods/@y-open/vt/dist/number-keyboard/index.js");
 		__wxRoute = 'packages/goods/@y-open/vt/dist/number-keyboard/key';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y-open/vt/dist/number-keyboard/key.js';	define("packages/goods/@y-open/vt/dist/number-keyboard/key.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("M5Hh",Object.assign({},require("~/v.js").modules,{M5Hh:function(e,t,r){r.r(t);var s=r("kc0U"),i=Object(s.a)("t-key"),l={props:{type:String,text:null,color:String,wider:Boolean,large:Boolean,loading:Boolean,customStyle:String},computed:{classes(){return{key:i([this.color,{large:this.large,active:this.value,delete:"delete"===this.type}])}}},methods:{onClick(){this.$emit("press",{text:this.text,type:this.type})}},ud:!0},o=r("9ZMt");t.default=o.default.component(l)}})); 
 			}); 	require("packages/goods/@y-open/vt/dist/number-keyboard/key.js");
 		__wxRoute = 'packages/goods/@y-open/vt/dist/uploader/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y-open/vt/dist/uploader/index.js';	define("packages/goods/@y-open/vt/dist/uploader/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("iicc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{iicc:function(e,t,i){i.r(t);var a=i("Fcif"),s=i("AGZf"),r=i("pOq+"),l=i("3luu"),u=i("882d");function o(e){if(Object(l.f)(e))return null!=e.isImage?e.isImage:e.type?"image"===e.type:!!Object(l.h)(e.url)&&Object(l.d)(e.url)}var n=i("AOj2"),c=i("McrV"),h={name:"t-upload",mixins:[Object(c.a)({externalClasses:["custom-class","slot-class"]})],props:{disabled:Boolean,multiple:Boolean,uploadText:String,useBeforeRead:Boolean,afterRead:Function,beforeRead:Function,previewSize:{type:[Number,String],default:80},name:{type:[Number,String],default:""},accept:{type:String,default:"image"},sourceType:{type:Array,default:()=>["camera","album"]},sizeType:{type:Array,default:()=>["original","compressed"]},fileList:{type:Array,default:()=>[]},maxSize:{type:Number,default:Number.MAX_VALUE},maxCount:{type:Number,default:9},deletable:{type:Boolean,default:!0},showUpload:{type:Boolean,default:!0},previewImage:{type:Boolean,default:!0},previewFullImage:{type:Boolean,default:!0},imageFit:{type:String,default:"aspectFill"},uploadIcon:{type:String,default:"photograph"}},data:()=>({lists:[],isInCount:!0}),computed:{previewStyle(){return Object(r.a)({width:Object(n.b)(this.previewSize),height:Object(n.b)(this.previewSize)})}},watch:{fileList(){this.formatFileList()}},mounted(){this.formatFileList()},methods:{formateFileItem(e){var t=Object(l.b)(e.previewSize)?e.previewSize:this.previewSize;return Object(a.a)({},e,{style:Object(r.a)({width:Object(n.b)(t),height:Object(n.b)(t)}),isImage:o(e),deletable:!Object(l.a)(e.deletable)||e.deletable})},formatFileList(){var{fileList:e=[]}=this,t=e.map(e=>this.formateFileItem(e));this.lists=[...t],this.isInCount=this.lists.length<this.maxCount},getDetail(e){return{name:this.name,index:null==e?this.fileList.length:e}},startUpload(){var{maxCount:e,multiple:t,lists:i,disabled:a,accept:s,sourceType:r,sizeType:l}=this;a||function(e){var{accept:t,multiple:i,sourceType:a,sizeType:s,maxCount:r}=e;return new Promise((e,l)=>{switch(t){case"image":Object(u.b)({count:i?Math.min(r,9):1,sourceType:a,sizeType:s}).then(t=>{e(function(e){var{tempFilePaths:t,tempFiles:i}=e;if(i){for(var a=[],s=0;s<i.length;s++){var r=i[s];a.push({type:"image",url:r.path,thumb:r.path,size:r.size})}return a}return t.map(e=>({type:"image",url:e,thumb:e}))}(t))}).catch(e=>{l(e)});}})}({accept:s,multiple:t,sourceType:r,sizeType:l,maxCount:e-i.length}).then(e=>{this.onBeforeRead(t?e:e[0])}).catch(e=>{this.$emit("error",e)})},onBeforeRead(e){var{beforeRead:t,useBeforeRead:i}=this,s=!0;"function"==typeof t&&(s=this.beforeRead(e,this.getDetail())),i&&(s=new Promise((t,i)=>{this.$emit("before-read",Object(a.a)({file:e},this.getDetail(),{callback:e=>{e?t():i()}}))})),s&&(Object(l.g)(s)?s.then(t=>this.onAfterRead(t||e)):this.onAfterRead(e))},processFileList(e){var{quelifiedFiles:t,unquelifiedFiles:i}=e;i.length&&this.$emit("oversize",Object(a.a)({file:i},this.getDetail())),t.length&&this.emitAfterRead(t)},checkIsOversize(e){var t=[],i=[];e.forEach(e=>{e.size>this.maxSize?t.push(e):i.push(e)}),this.processFileList({quelifiedFiles:i,unquelifiedFiles:t})},onAfterRead(e){Array.isArray(e)?this.checkIsOversize(e):e.size>this.maxSize?this.$emit("oversize",Object(a.a)({file:e},this.getDetail())):this.emitAfterRead(e)},emitAfterRead(e){"function"==typeof this.afterRead&&this.afterRead(e,this.getDetail()),this.$emit("after-read",Object(a.a)({file:e},this.getDetail()))},deleteItem(e){this.$emit("delete",Object(a.a)({},this.getDetail(e),{file:this.fileList[e]}))},onPreviewImage(e){if(this.previewFullImage){var{lists:t=[]}=this,i=t.filter(e=>o(e)).map(e=>e.url);Object(u.d)({urls:i,current:e,fail(){s.a.fail("预览图片失败")}})}},onClickPreview(e){var t=this.lists[e];this.$emit("click-preview",Object(a.a)({},t,this.getDetail(e)))}},ud:!0},p=i("9ZMt");t.default=p.default.component(h)}})); 
 			}); 	require("packages/goods/@y-open/vt/dist/uploader/index.js");
 		__wxRoute = 'packages/goods/@y/cashier-tee-components/dist/captcha-pad';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y/cashier-tee-components/dist/captcha-pad.js';	define("packages/goods/@y/cashier-tee-components/dist/captcha-pad.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("b8KI",Object.assign({},require("~/v.js").modules,{b8KI:function(t,e,i){i.r(e);var h={props:{show:Boolean,height:String,overlay:{type:Boolean,default:!0},themeColor:String,phone:{type:String,default:""}},data:()=>({timeout:0,captcha:"",timer:0}),computed:{maskedPhone(){var{phone:t}=this;return"string"==typeof t&&11===t.length?t.replace(/^\d{7}/g,"*******"):t},actionText(){return this.timeout?this.timeout+"s后重试":"重新获取"}},methods:{countDown(){clearTimeout(this.timer),this.timeout=61;var t=()=>{this.timeout&&(this.timeout--,this.timer=setTimeout(t,1e3))};t()},onInput(t){if(6!==this.captcha.length){var e=""+this.captcha+t;this.captcha=e}},onDelete(){if(this.captcha.length){var t=this.captcha.slice(0,-1);this.captcha=t}},refetch(){this.countDown(),this.$emit("refetch")},init(){this.captcha="",this.countDown()},onClose(){this.$emit("close")}},ud:!0},o=i("9ZMt");e.default=o.default.component(h)}})); 
 			}); 	require("packages/goods/@y/cashier-tee-components/dist/captcha-pad.js");
 		__wxRoute = 'packages/goods/@y/cashier-tee-components/dist/offline-pay-form';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y/cashier-tee-components/dist/offline-pay-form.js';	define("packages/goods/@y/cashier-tee-components/dist/offline-pay-form.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IgBD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{IgBD:function(e,t,r){r.r(t);var i=r("AGZf"),a=r("c4zd"),s=r("BANk");var n={props:{show:Boolean,origin:String,themeColor:String},data:()=>({remark:"",fileList:[]}),computed:{confirmButtonDisabled(){var{fileList:e,remark:t}=this;return 0===e.length&&!t}},methods:{confirm(){var{fileList:e,remark:t}=this;this.$emit("confirm",{voucherUrl:0!==e.length&&e[0].url||"",voucherDesc:t})},onClose(){this.fileList=[],this.remark="",this.$emit("close")},deleteImg(e){this.fileList.splice(e.index,1)},onAfterRead(e){var t,r,n,{file:l}=e;if(l&&l.url){i.a.loading({duration:0,message:"上传中...",forbidClick:!0});var o={UPLOADER:"uploading",FAILED:"failed",DONE:"done"};l.status=o.UPLOADER,l.message="上传中...",(t=l.url,r="image",n=this.origin,void 0===n&&(n="cashier"),Object(a.b)({origin:n,path:"assets/api/material/token"}).then(function(e){return new Promise(function(i,a){Object(s.a)({url:"https://up.yzcdn.cn",filePath:t,fileType:r,fileName:"file",formData:{token:e},header:{"content-type":"multipart/form-data"},success:function(e){try{var t=JSON.parse(e.data);0==+t.code?i(t.data):a(new Error(t.msg))}catch(e){a(e)}},fail:function(){a(new Error("上传失败"))}})})})).then(e=>{i.a.clear();var t=e.attachment_full_url;if(!t)throw new Error("上传失败，缺少资源标识符");l.status=o.DONE,l.url=t,this.fileList=[...this.fileList,{url:t}]}).catch(e=>{var t=e&&(e.message||e.msg||e)||"图片上传失败";i.a.fail(t),l.status=o.FAILED,l.message=t})}else i.a.fail("图片选择失败，请重新选择")},onRemarkInput(e){var{detail:{value:t}}=e;this.remark=t.trim()}},ud:!0},l=r("9ZMt");t.default=l.default.component(n)}})); 
 			}); 	require("packages/goods/@y/cashier-tee-components/dist/offline-pay-form.js");
 		__wxRoute = 'packages/goods/@y/wsc-tee-trade-common/components/InfoDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.js';	define("packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PQWA",Object.assign({},require("~/v.js").modules,{PQWA:function(t,e,o){o.r(e);var i={props:{show:{type:Boolean,default:!1},title:{type:String,default:""},whiteSpace:{type:String,default:"pre-line"},buttonText:{type:String,default:"我知道了"},btnTextColor:{type:String,default:""},buttonColor:{type:String,default:"#ee0a24"},themeColors:{type:Object,default:()=>({})}},data:()=>({initialShow:!1}),computed:{btnTextStyle(){return"color: "+(this.btnTextColor||"#fff")}},watch:{show(t){t&&!this.initialShow&&(this.initialShow=!0)}},methods:{onClose(){this.$emit("close")}},ud:!0},r=o("9ZMt");e.default=r.default.component(i)}})); 
 			}); 	require("packages/goods/@y/wsc-tee-trade-common/components/InfoDialog.js");
 		__wxRoute = 'packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.js';	define("packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lwRR",Object.assign({},require("~/v.js").modules,{lwRR:function(t,e,o){o.r(e);o("YeA1");var l={name:"order-action-sheet",props:{show:Boolean,title:String,showClose:{type:Boolean,default:()=>!0},buttonText:String,buttonPlain:Boolean,bodyBackgroundColor:{type:String,value:"#f7f8fa"},popupClass:String,bodyStyle:String,scroll:{type:Boolean,value:!0},closeOnConfirm:{type:Boolean,default:()=>!0},useBottomSlot:Boolean,useCloseIconSlot:Boolean,color:{type:String,value:""},btnTextColor:{type:String,default:""},disablePadding:{type:Boolean,value:!1},themeColors:{type:Object,default:()=>({})},customStyle:String,overlayStyle:String,zIndex:{type:Number,default:100}},data:()=>({initialShow:!1}),computed:{IBodyStyle(){return"background-color: "+this.bodyBackgroundColor+"; "+this.bodyStyle},btnTextStyle(){return"color: "+(this.btnTextColor||"#fff")}},watch:{show:{handler(t){t?(!this.initialShow&&(this.initialShow=!0),this.displayTimer&&clearTimeout(this.displayTimer)):this.displayTimer=setTimeout(()=>{this.initialShow=!1},600)},immediate:!0}},methods:{onConfirm(){this.$emit("confirm"),this.closeOnConfirm&&this.onClose()},onClose(){this.$emit("close")}},ud:!0},i=o("9ZMt");e.default=i.default.component(l)}})); 
 			}); 	require("packages/goods/@y/wsc-tee-trade-common/components/OrderActionSheet.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("S1ys",Object.assign({},require("~/v.js").modules,{S1ys:function(e,t,s){s.r(t);var a={props:{channel:{type:Object,required:!0,default:null},scale:{type:String,default:"1"},customStyle:{type:String,default:""}},data(){return{className:this.getClassName()}},computed:{style(){return"transform: scale("+this.scale+"); "+this.customStyle}},watch:{channel(){this.className=this.getClassName()}},methods:{getClassName(){return"zan-pay__icon--"+this.channel.payChannel.toLowerCase()}}},r=s("9ZMt");t.default=r.default.component(a)}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/cashier-icon.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4OJE",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"4OJE":function(e,a,t){t.r(a);var n=t("3huN"),l={props:{themeColor:{type:String,required:!0},channel:{type:Object,required:!0},selected:{type:Object,required:!0}},computed:{cx(){var{available:e}=this.channel;return{channel:Object(n.a)("channel",{disabled:!e}),label:Object(n.a)("label",e?"normal":"disabled"),center:Object(n.b)("center"),instalment:Object(n.a)("instalment"),activeSign:Object(n.a)("active-sign")}},balanceDesc(){var{balance:e,availableDesc:a}=this.channel;return e&&a},channelNotice(){var{balance:e,channelNotice:a,availableDesc:t}=this.channel;return a||!e&&t}},methods:{onClick(){var e,{channel:a}=this;!a.available||null!=(e=a.ext)&&e.instalments||this.$emit("change",a)}},ud:!0},c=t("9ZMt");a.default=c.default.component(l)}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/channel.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kpMR",Object.assign({},require("~/v.js").modules,{kpMR:function(e,r,t){t.r(r);var n={props:{show:{type:Boolean,required:!0},height:String,themeColor:{type:String,required:!0},selected:{type:Object,required:!0},channels:{type:Array,required:!0}},methods:{onChange(){for(var e=arguments.length,r=new Array(e),t=0;t<e;t++)r[t]=arguments[t];this.$emit("change",...r)}},ud:!0},i=t("9ZMt");r.default=i.default.component(n)}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/list.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4joX",Object.assign({},require("~/v.js").modules,{"4joX":function(e,r,t){t.r(r);var u={props:{length:Number},data:()=>({seq:[1,2,3,4,5,6]}),ud:!0},s=t("9ZMt");r.default=s.default.component(u)}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/numpad.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ThaC",Object.assign({},require("~/v.js").modules,{ThaC:function(r,e,t){t.r(e);var o={props:{show:Boolean,login:String,mobile:String},data(){return{password:this.login}},computed:{hintText(){return"为了保障你的账户安全，请输入手机账号"+this.mobile+"的登录密码"}},methods:{onPasswordChange(r){var{value:e}=r;this.password=e}}},s=t("9ZMt");e.default=s.default.component(o)}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-login.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("USqw",Object.assign({},require("~/v.js").modules,{USqw:function(t,e,s){s.r(e);var i={props:{show:Boolean,password:String,height:String,overlayStyle:String},computed:{length(){var t;return(null==(t=this.password)?void 0:t.length)||0}},methods:{onInput(t){if(6!==this.length){var e=""+this.password+t;this.$emit("update",e),6===e.length&&this.$emit("full",e)}},onDelete(){if(6!==this.length&&0!==this.length){var t=this.password.slice(0,-1);this.$emit("update",t)}}},ud:!0},r=s("9ZMt");e.default=r.default.component(i)}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/pay-passer.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eCvq",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{eCvq:function(e,t,n){n.r(t);var a=n("3huN"),s={CHANGE_PAY:"有赞零钱支付",ECARD:"有赞E卡支付",PRIOR_USE:"先用后付",INSTALMENT:"有赞分期支付",ALIPAY_WAP:"支付宝支付",ALIPAY_AGREEMENT:"支付宝支付",ALIPAY_APPLET:"支付宝支付",ALIPAY_FLOWER:"花呗支付",ALIPAY_HBFQ:"花呗分期支付"},r={props:{channel:{type:Object,required:!0},instalment:{type:Object,required:!1,default:void 0}},data:()=>({classnames:{selected:Object(a.a)("selected")+" "+Object(a.b)("center")}}),computed:{displayName(){return(s[this.channel.payChannel]||this.channel.payChannelName)+(this.instalment?"（"+this.instalment.num+"期）":"")}},ud:!0},u=n("9ZMt");t.default=u.default.component(r)}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/components/selected.js");
 		__wxRoute = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.js';	define("packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KS5s",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"23p4":function(e,t,a){a.d(t,"g",function(){return r}),a.d(t,"f",function(){return c}),a.d(t,"b",function(){return o}),a.d(t,"e",function(){return l}),a.d(t,"a",function(){return s}),a.d(t,"d",function(){return i}),a.d(t,"c",function(){return n});var s,i,n,r="fail jsapi has no permission",c={bank_card:"credit_mock",instalment:"instalment_mock"},o={shouldWrap:!1,availableStatus:"AVALIABLE",balance:"",balanceDesc:"",color:"#44BB00",availableDesc:"",available:!0,recommend:!1,channelType:"INNER_NO_VARIFY",valueCardNo:""},l={info:function(){},warn:function(){},error:function(){}};!function(e){e[e.Agreement=1]="Agreement"}(s||(s={})),function(e){e[e.ApplySuccess=0]="ApplySuccess",e[e.ApplyFail=1]="ApplyFail",e[e.Processing=2]="Processing",e[e.BuyerPaid=3]="BuyerPaid",e[e.Success=4]="Success",e[e.Fail=5]="Fail",e[e.Closed=6]="Closed",e[e.Bounce=7]="Bounce"}(i||(i={})),function(e){e.Unauthorized="UNAUTHORIZED",e.Authorizing="AUTHORIZING",e.Authorized="AUTHORIZED"}(n||(n={}))},"F/Kf":function(e,t,a){a.d(t,"a",function(){return i});var s=a("bb6g"),i=function(e){function t(t,a,s,i){var n=e.call(this,a)||this;return n.type=t,n.message=a,n.data=s,n.name="收银台支付异常",i&&(n.stack=i),n}return Object(s.__extends)(t,e),t}(Error)},KS5s:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("iBM9"),n=a("nbcB"),r=a("AGZf"),c=a("exEQ"),o=a("Laof"),l=a("iKV5"),h=a("bErL"),_=a("F/Kf"),y=a("lbvp"),p=a("042t"),u=a("bdYe"),m=a.n(u),d=a("exMg"),g=a.n(d),f=a("jmjq"),v=a.n(f),P={props:{customClass:String,mobile:String,height:[String,Number],traceId:[String,Number],biz:{type:String,required:!0},amount:{type:Number,required:!0},themeColor:{type:String,required:!0},excludePayChannels:{type:Array,default:()=>[]},disablePayChannels:{type:Array,default:()=>[]}},data:()=>({selected:null,channels:null,showList:!1,showPayPasser:!1,showPayLogin:!1,showDialog:!1,showQRCode:!1,showCopyLink:!1,qrCodeUrl:"",copiedLink:"",payPass:"",loginPass:"",instalment:null,dialogOptions:Object(s.a)({},y.d)}),computed:{computedHeight(){var{height:e}=this;return"number"==typeof e?e+"px":e},filteredChannels(){var{channels:e,excludePayChannels:t,amount:a,disablePayChannels:i}=this;return e&&e.filter(e=>t.every(t=>t!==e.payChannel)).map(e=>{var t=i.find(t=>t.payChannel===e.payChannel);if(t)return Object(s.a)({},e,{available:!1,channelNotice:t.message});var{max:n=[],min:r=[]}=e.price||{},[c=1/0,l="该支付方式暂不可使用"]=n||[],[h=0,_="该支付方式暂不可使用"]=r||[];if(a>c)return Object(s.a)({},e,{available:!1,channelNotice:l});if(a<h)return Object(s.a)({},e,{available:!1,channelNotice:_});if(e.ext&&e.ext.instalments){var{instalmentFreeChargeAmountLimit:y={}}=e.ext;return Object(s.a)({},e,{ext:Object(s.a)({},e.ext,{instalments:e.ext.instalments.map((e,t)=>{var i;return Object(s.a)({},e,{chargePayer:a>=(y.min||0)&&a<=(null!=(i=y.max)?i:1/0)?e.chargePayer:o.b.Consumer,amount:v()(m()(a,e.num)),charges:v()(g()(m()(a,e.num),e.rate)),totalCharges:v()(g()(a,e.rate)),defaultChose:!t})})})})}if(e.balance&&Number(e.balance)<a)return Object(s.a)({},e,{available:!1,channelNotice:"剩余可用余额不足"});return e}).sort(l.a)}},watch:{selected(e){e&&(this.$emit("change",e.payChannel),this.ctx.event.emit("cashier:change",e.payChannel))},filteredChannels(e){var t,{selected:a,amount:s}=this;if(e&&s>0&&(!a||null==(t=e.find(e=>e.payChannel===a.payChannel))||!t.available||e.every(e=>e.payChannel!==a.payChannel))){var i,n,r=e.find(e=>e.available);if(this.selected=r,this.instalment=(null==(i=r.ext)?void 0:i.instalments.find(e=>e.defaultChose))||null,r)this.payService.tracker.mergeParams({pay_channel:r.payChannel,selected_instalment_num:null==(n=this.instalment)?void 0:n.num})}}},async created(){var e=this,t=await a.e("packages/async-main/chunk").then(a.bind(null,"J4S/")),s=Object(i.a)(t.default);this.payService=new s({rantaCtx:this.ctx,biz:this.biz||"unknown",type:"PRE",useTypeRouter:!1,onPaySuccessSync:function(){for(var t=arguments.length,a=new Array(t),s=0;s<t;s++)a[s]=arguments[s];var i=e.ctx.process.invoke("onPaySuccessSync",...a);return Promise.all(i)},onPaySuccess:function(){for(var t=arguments.length,a=new Array(t),s=0;s<t;s++)a[s]=arguments[s];e.$emit("pay-success",...a)},onCashierFail:function(){for(var t=arguments.length,a=new Array(t),s=0;s<t;s++)a[s]=arguments[s];e.$emit("error",...a)},onNavigate:()=>{this.$emit("navigate")}}),this.ctx.process.define("pay",this.pay),this.payService.init({"update-event-emitter":this.createSetter("EE"),"copy-link":this.copyLink,"show-pay-passer":this.createSetter("showPayPasser",!0),"close-pay-passer":this.createSetters(["showPayPasser",!1],["payPass",""]),"show-pay-login":this.createSetter("showPayLogin",!0),"close-pay-login":this.createSetters(["showPayLogin",!1],["loginPass",""]),"show-dialog":this.openDialog,"close-dialog":this.closeDialog,"show-all":this.createSetter("showAll",!0),createTracker:n.a,toast:this.toast,clear:this.clear}).then(()=>{var{kdt_id:e,buyer_id:t}=this.payService.tracker.getParams(),a=Date.now()+"-"+e+"-"+t+"-"+this.traceId;this.cashierTraceId=a,Object(c.b)({path:"assets/api/union/"+this.biz+"/pre-channels",data:{cashierTraceId:a,cashierBizExt:JSON.stringify({PRIOR_USE_PAY:"v1",CHANGE_PAY:"v1",BANK_CARD_PAY:"v1",INSTALMENT_PAY:"v1",ALIPAY_HBFQ:"v1",ALIPAY_APPLET_PAY:"v1",WX_APP_PAY:"v1",ALIPAY_FLOWER_PAY:"v1",ALIPAY_AGREEMENT_PAY:"v1"}),excludePayTools:this.excludePayChannels.join(",")}}).catch(e=>{var t=Object(p.a)();return c.c.error("支付方式查询失败 "+(e.message||e.msg)+" 降级到默认支付方式 biz: "+this.biz,{error:e,message:e.message,msg:e.msg,code:e.code,status:e.status,name:e.name,channels:t}),t}).then(e=>{this.channels=e||Object(p.a)(),this.payService.payChannels=e,this.unwatchPreferredPayChannel=this.ctx.watch("preferredPayChannel",e=>{if(e){this.ctx.data.preferredPayChannel="";var t=this.channels.find(t=>t.payChannel===e&&t.available);t&&(this.selected=t)}}),this.payService.tracker.mergeParams({cashier_trace_id:a,from_biz:this.biz,pay_channels:e.map(e=>e.payChannel).join(","),exclude_pay_channels:this.excludePayChannels.join(","),disable_pay_channels:this.disablePayChannels.map(e=>e.payChannel).join(","),ready_time:Date.now(),list_stay_time:0}),this.payService.tracker.track(h.b.Ready)})})},destroyed(){this.ctx.process.undef("pay",this.pay),this.unwatchPreferredPayChannel&&this.unwatchPreferredPayChannel()},methods:{doShowList(){this.showList=!0,this.payService.tracker.mergeParams({list_opened:!0,open_list_latest_time:Date.now()}),this.payService.tracker.track(h.b.ShowList)},closeList(){this.showList=!1;var{tracker:e}=this.payService,{list_stay_time:t,open_list_latest_time:a}=e.getParams();e.mergeParams({list_stay_time:t+(Date.now()-a)})},onChannelChange(e){this.closeList(),this.selected=e,this.payService.tracker.mergeParams({pay_channel:e.payChannel}),this.payService.tracker.track(h.b.ChangeChannel,{last_pay_channel:this.selected.payChannel})},createSetter(e,t){return a=>{this[e]=null!=t?t:a}},createSetters(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return()=>{for(var e of t){var[a,s]=e;this[a]=s}}},toast(e){var{mask:t,title:a,icon:s,duration:i}=e;if("loading"===s){var n={message:a,duration:i};return t&&(n.overlay=!0,n.forbidClick=!0),r.a.loading(n)}return Object(r.a)(e)},clear:r.a.clear,checkCashOnDeliveryFlow(){return this.dialogOptions.message===y.b},openDialog(e){this.dialogOptions=Object(s.a)({},y.d,e),this.showDialog=!0},onQRCodeClose(){this.showQRCode=!1},onDialogConfirm(){if(this.checkCashOnDeliveryFlow())this.$$emit("do-pay",y.a);else{if(this.dialogOptions.message===y.c){var e;this.$$emit("pay-success",{payChannel:null==(e=this.active)?void 0:e.payChannel}),this.$$emit("cancel-polling-pay-status");var t=Date.now();return this.$$emit("view-payload",{click_copy_link_to_click_pay_success_time:e=>e.click_copy_link_time?t-e.click_copy_link_time:0,show_copy_link_latest_to_click_pay_success_time:e=>e.show_copy_link_latest_time?t-e.show_copy_link_latest_time:0,click_pay_success_time:()=>t}),void this.$$emit("view-track",h.b.PaySuccessFromCopyLink)}this.$$emit("exception-confirm")}},onDialogCancel(){if(this.checkCashOnDeliveryFlow())this.showDialog=!1;else{if(this.dialogOptions.message===y.c){this.showCopyLink=!1,this.doShowList(),this.$$emit("cancel-polling-pay-status");var e=Date.now();return this.$$emit("view-payload",{click_copy_link_to_click_change_channel_time:t=>t.click_copy_link_time?e-t.click_copy_link_time:0,show_copy_link_latest_to_click_change_channel_time:t=>t.show_copy_link_latest_time?e-t.show_copy_link_latest_time:0,click_change_channel_time:()=>e}),void this.$$emit("view-track",h.b.ChangeChannelFromCopyLink)}this.$$emit("exception-cancel")}},closeDialog(){this.showDialog=!1},onPayPassForget(){this.$$emit("paypass-forget")},onPayPassUpdate(e){this.payPass=e},onPayPassCheck(e){this.$$emit("exception-confirm",e)},onPayPassClose(){this.showPayPasser=!1,this.payPass="",this.$$emit("cashier-fail",new _.a("cancel","取消支付"))},onPayLoginClose(){this.showPayLogin=!1,this.loginPass="",this.$$emit("cashier-fail",new _.a("cancel","取消支付"))},onPayLoginChange(e){this.loginPass=e},onPayLoginSubmit(e){this.$$emit("exception-confirm",e)},onPayLoginForget(){this.$$emit("paylogin-forget")},$$emit(){this.EE&&this.EE.emit(...arguments)},copyLink(e){this.copiedLink=e,this.showCopyLink=!0,setTimeout(()=>{this.$$emit("view-payload",{show_copy_link_latest_time:()=>Date.now()})},300)},closeCopyLink(){this.showCopyLink=!1,this.show=!0,this.$$emit("cashier-fail",new _.a("cancel","取消支付"))},onCopy(){var e=Date.now();this.$$emit("view-payload",{click_copy_link_time:()=>e,show_copy_link_latest_to_click_copy_link_time:t=>t.show_copy_link_latest_time?e-t.show_copy_link_latest_time:0}),this.$$emit("view-track",h.b.CopyLink);Object(r.a)("复制成功",{duration:2e3}),setTimeout(()=>{var e;this.openDialog({message:y.c,cancelButtonText:"更换支付方式",showCancelButton:!0,confirmButtonText:"已完成支付"}),this.$$emit("polling-pay-status"),null==(e=this.EE)||e.once("polling-pay-status-finish",()=>{this.closeDialog(),this.doShowList(),this.showCopyLink=!1})},2e3)},pay(e){var t,a;if(this.selected){var{payService:s}=this;try{var{tracker:i}=s,n=Date.now();i.mergeParams({start_pay_latest_time:n}),i.getParams().start_pay_first_time||i.mergeParams({start_pay_first_time:n}),i.mergeParams({ready_time_to_prepay_start_time:n-i.getParams().ready_time})}catch(e){}s.updatePayContext(e),s.track_StartPay(this.payService.context.payData),s.doPay(this.selected.payChannel,{instalmentNum:null==(t=this.instalment)?void 0:t.num,instalmentChargePayer:null==(a=this.instalment)?void 0:a.chargePayer})}}},ud:!0},k=a("9ZMt");t.default=k.default.component(P)},Laof:function(e,t,a){var s,i;a.d(t,"b",function(){return s}),a.d(t,"a",function(){return i}),function(e){e[e.Consumer=0]="Consumer",e[e.Merchant=1]="Merchant"}(s||(s={})),function(e){e[e.False=0]="False",e[e.True=1]="True"}(i||(i={}))},aDHN:function(e,t,a){a.d(t,"a",function(){return r});var s=a("bb6g"),i=a("23p4"),n=a("bErL");var r=function(){function e(e,t){void 0===e&&(e=function(){return Promise.resolve({})}),void 0===t&&(t=i.e),this.request=e,this.skynet=t,this.params={channel_change_count:0,list_stay_time:0,open_list_latest_time:0,start_pay_first_time:0,start_pay_latest_time:0,client_pay_success_time:0,server_pay_success_time:0,client_prepay_start_time:0,server_prepay_start_time:0,client_prepay_success_time:0,server_prepay_success_time:0,start_pay_latest_to_client_pay_success_time:0,start_pay_first_to_client_prepay_success_time:0,start_pay_latest_to_client_prepay_success_time:0,client_prepay_success_to_client_pay_success_time:0,server_prepay_success_to_server_pay_success_time:0,client_prepay_start_to_client_prepay_success_time:0,start_pay_first_to_client_pay_success_time:0,start_pay_first_to_server_pay_success_time:0,start_pay_latest_to_server_pay_success_time:0,start_pay_first_to_server_prepay_success_time:0,start_pay_latest_to_server_prepay_success_time:0,component:"cashier_zan_pay"}}return e.prototype.getParams=function(){return this.params},e.prototype.getUUID=function(){return this.tracker.getLogParams().user.uuid},e.prototype.track=function(e,t){try{this.tracker.log({et:"custom",ei:e,en:(a=e,i=Object.keys(n.b).find(function(e){return n.b[e]===a})||"",n.a[i]||""),params:Object(s.__assign)(Object(s.__assign)(Object(s.__assign)({},this.params),t),{component:"cashier_zan_pay"})})}catch(e){this.skynet.error("埋点上报失败",{message:e.message,stack:e.stack,params:this.params})}var a,i},e.prototype.mergeParams=function(e){try{for(var t=0,a=Object.entries(e);t<a.length;t++){var s=a[t],i=s[0],n=s[1];null!=n&&(this.params[i]=n)}null!=e.kdt_id&&this.tracker.setEvent({si:String(e.kdt_id)}),null!=e.buyer_id&&this.tracker.setUser({li:String(e.buyer_id)}),null!=e.kdt_id&&this.tracker.setUser({m:String(e.mobile)})}catch(e){this.skynet.warn("埋点参数合并失败（"+e.message+"）",{name:e.name,message:e.message,stack:e.stack,error:e})}},e.prototype.trackPaySuccess=function(){try{this.mergeParams({client_pay_success_time:Date.now()});var e=this.params,t=e.start_pay_latest_time,a=e.client_prepay_success_time,s=e.client_pay_success_time,i=t?s-t:0,r=a?s-a:0;this.mergeParams({start_pay_latest_to_client_pay_success_time:i,client_prepay_success_to_client_pay_success_time:r}),this.track(n.b.PaySuccess)}catch(e){this.skynet.warn("支付成功事件上报失败（"+e.message+"）",{name:e.name,message:e.message,stack:e.stack,error:e})}},e.prototype.readCache=function(e){var t=this;return this.request({method:"GET",origin:"cashier",path:"assets/api/union/track/params/"+e}).then(function(e){if(e&&"string"==typeof e){var a=JSON.parse(e);t.mergeParams(a)}}).catch(function(e){t.skynet.warn("读取埋点缓存失败（"+e.message+"）",{name:e.name,message:e.message,stack:e.stack,error:e})})},e}()},bErL:function(e,t,a){var s,i;a.d(t,"b",function(){return s}),a.d(t,"a",function(){return i}),function(e){e.StartPay="cashier_start_pay",e.StartPayClick="cashier_start_pay_click",e.PrepayStart="cashier_client_prepay_start",e.PrepaySuccess="cashier_client_prepay_success",e.PrepayFail="cashier_client_prepay_fail",e.PayActionAbort="pay_action_abort",e.PaySuccess="cashier_client_pay_success",e.PaywaySelectDecide="payway_select_decide",e.SelectPayToolFromList="select_pay_tool_from_list",e.RecommandPaywayClick="recomend_payway_click",e.BeforeCreditAuthorization="before_credit_authorization",e.CreditAuthorizationSuccess="credit_authorization_success",e.CreditAuthorizationFail="credit_authorization_fail",e.CreditAuthorizationFinally="credit_authorization_finally",e.CloseCashier="close_cashier",e.Ready="cashier_ready",e.ShowList="cashier_show_list",e.ChangeChannel="cashier_change_channel",e.Wxh5DowngradePay="wxh5_downgrade_pay"}(s||(s={})),function(e){e.StartPay="开始支付流程",e.StartPayClick="开始支付流程",e.PrepayStart="发起预支付",e.PrepaySuccess="预支付成功",e.PrepayFail="预支付失败",e.PayActionAbort="支付动作中断",e.PaySuccess="支付成功",e.PaywaySelectDecide="确认选择支付方式",e.SelectPayToolFromList="在支付方式列表选中支付方式",e.RecommandPaywayClick="点击推荐支付方式",e.BeforeCreditAuthorization="调用信用授权之前",e.CreditAuthorizationSuccess="信用授权成功",e.CreditAuthorizationFail="信用授权失败",e.CreditAuthorizationFinally="信用授权结束",e.CloseCashier="关闭收银台",e.Ready="初始化完成",e.ShowList="展示支付方式列表页",e.ChangeChannel="更换支付方式"}(i||(i={}))},exEQ:function(e,t,a){a.d(t,"c",function(){return n}),a.d(t,"a",function(){return r.a}),a.d(t,"b",function(){return r.b});var s,i=a("8mzt");s=i.a;var n={info:function(e,t){try{s.log({appName:"assets-cashier",logIndex:"js_stack_trace",level:"info",name:e,message:JSON.stringify(t)})}catch(e){}},warn:function(e,t){try{s.log({appName:"assets-cashier",logIndex:"js_stack_trace",level:"warn",name:e,message:JSON.stringify(t)})}catch(e){}},error:function(e,t){try{s.log({appName:"assets-cashier",logIndex:"js_stack_trace",level:"error",name:e,message:JSON.stringify(t)})}catch(e){}}},r=a("c4zd")},iKV5:function(e,t,a){function s(e,t){return!e.available&&t.available?1:e.available&&!t.available?-1:0}a.d(t,"a",function(){return s})}})); 
 			}); 	require("packages/goods/rt/assets-tee-extensions-cashier-pre-local/rt/SingleRow.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.js';	define("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aLue",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{aLue:function(t,e,r){r.r(e);var a=r("19X9"),l=r("JeLx"),i={props:{alias:String,goodsId:Number,shopConfig:{type:Object,default:()=>{}},danmakuSource:{type:Array,default:()=>[]},current:String,absHeight:{type:Number,default:0},hasVideo:Boolean},data:()=>({showDanmakuData:[],curScrollItemIndex:0,curBlockScrollHeight:0,scrollWrapHeight:0,scrollTop:0,isStartScroll:!1}),computed:{scrollWrapStyle(){return"transition: all 0.3s linear;","height: "+this.scrollWrapHeight+"px;transition: all 0.3s linear;bottom: "+(154+this.absHeight)+"px;"}},watch:{current(){this.start()}},mounted(){var t,e;null!=(t=this.shopConfig)&&t.goodsVideoDanmakuSwitch||null!=(e=this.danmakuSource)&&e.length?(this.showDanmakuData=this.danmakuSource||[],this.start()):Object(a.a)(this.goodsId,this.alias).then(t=>{this.showDanmakuData=t,Object(l.i)(this.showDanmakuData),this.start()})},destroyed(){this.stop()},methods:{clearTimer(){clearInterval(this.timer),this.timer=null},setScrollInfo(t){if(t){var e=this.curBlockScrollHeight+t+4;if(this.curBlockScrollHeight=e,this.curScrollItemIndex+=1,this.scrollWrapHeight<198)this.scrollWrapHeight=e;else{this.isStartScroll=!0;this.scrollWrapHeight;this.$nextTick(()=>{this.scrollTop+=t+4})}}else this.clearTimer()},start(){var t=this;this.current===this.alias&&(clearInterval(this.timer),this.timer=setInterval(()=>{var e,r;null==(e=this.createSelectorQuery().selectAll(".comment-item"))||null==(r=e.boundingClientRect(function(e){var r,a;void 0===e&&(e=[]);var l=null==(r=e)||null==(a=r[t.curScrollItemIndex])?void 0:a.height;t.setScrollInfo(l)}))||r.exec()},1e3))},stop(){this.clearTimer(),this.curBlockScrollHeight=0},handleStart(){this.isStartScroll&&this.clearTimer()}},ud:!0},s=r("9ZMt");e.default=s.default.component(i)},"d/TA":function(t,e,r){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var a=function(t){return /^((?:(?:https?|ftp):|)\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,}))\.?)(?::\d{2,5})?(?:[/?#]\S*)?$/i.test(t)};e.default=a,t.exports=e.default}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/comment/index.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.js';	define("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vlBm",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{vlBm:function(t,e,i){i.r(e);var s=i("Fcif"),r=i("PYte"),a=i("YeA1"),c=i("Oar3"),o=i("Y32F"),h=i("tQj/"),d={name:"item-card",props:{opt:Object,index:Number,isShareTimeLineScene:Boolean,abTraceId:String,themeTag:Object,pageQuery:{type:Object,default:()=>({})}},data:()=>({showSoldNumTime:!1,buttons:[]}),computed:{showSoldNum(){return this.showSoldNumTime&&this.opt.soldNum}},watch:{"opt.btns":{handler(){this.setButtons()},immediate:!0},"opt.isSkuDirectOrder":{handler(t){this.setIsSkuDirectOrder(t)}},"opt.couponList":{handler(){this.getCardHeight()},immediate:!0}},created(){this.timer=setTimeout(()=>{this.showSoldNumTime=!0},3e3)},destroyed(){clearTimeout(this.timer)},methods:{handleBtnClick(t){var{btnType:e}=t;Object(c.c)({btnType:e}),this.$emit("button-click",t)},setButtons(){var{btns:t,isEduShop:e,isPhysical:i,kdtId:s}=this.opt;this.buttons=t,e&&Object(r.b)(s,i).then(t=>{this.buttons=Object(r.a)(this.buttons,t)})},setIsSkuDirectOrder(t){this.buttons.forEach(e=>{e.isSkuDirectOrder=t&&e.isSkuDirectOrder})},onCardClick(){Object(c.c)({btnType:o.c.OTHERS,abTraceId:this.abTraceId}),this.$emit("card-click");var t=this.pageQuery;this.index>0&&(t=Object(h.a)(t)),Object(a.a)().dmc.navigate("GoodsDetail",Object(s.a)({},t,{alias:this.opt.alias}))},getCardHeight(){var{serviceBarTitle:t,showGuarantee:e,couponList:i=[],alias:s}=this.opt,r=t||e;if(i.length&&r){var a="#item-card-"+s;this.$nextTick(()=>{this.createSelectorQuery().select(a).boundingClientRect().exec(t=>{var e=t[0]?t[0].height:0;e>112&&this.$emit("rect-height",{index:this.index,absHeight:e-112})})})}}},ud:!0},n=i("9ZMt");e.default=n.default.component(d)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/item-card/index.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.js';	define("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uqIN",Object.assign({},require("~/v.js").modules,{uqIN:function(t,e,i){i.r(e);var s={props:{opt:Object,current:String,screenHeight:Number,screenWidth:Number,absHeight:{type:Number,default:0}},data:()=>({showPlayIcon:!1,pid:"sharePageImg",currentIndex:-1,autoplay:0,percentage:0,durationClass:"",swipeHeight:"100vh",mediaStyle:""}),computed:{pictures(){return this.opt.imageList||[]},videoStyle(){return this.setVideoStyle()},bottom(){return(this.hasVideo?132:140)+this.absHeight},controlStyle(){return"z-index: 3;background:none;font-size:16px;position: absolute;left: 0;right: 0;height: 2px;bottom: "+this.bottom+"px;padding: 0 12px;"}},watch:{current:{handler(t){var e,i;t===this.opt.alias?(this.reset(),this.initSwiper(),null!=(e=this.$refs)&&null!=(i=e.goodsVideo)&&i.isStop&&(this.showPlayIcon=!0)):this.pause()},immediate:!0}},destroyed(){clearTimeout(this.playTimer),clearTimeout(this.imgTimer)},methods:{onPause(){this.showPlayIcon=!0},onPlay(){this.showPlayIcon=!1},play(){var t,e=null==(t=this.$refs)?void 0:t.goodsVideo;if(1!==(null==e?void 0:e.status)){var{currentTime:i}=this.$getPageQuery();i&&this.setCurrentTime(Number(i)),e.crossOrigin="anonymous",null==e||null==e.play||e.play()}},setFirstImg(){this.imgTimer=setTimeout(()=>{this.currentIndex=0},10)},pause(){var t,e;this.opt.hasVideo&&(null==(t=this.$refs)||null==(e=t.goodsVideo)||null==e.pause||e.pause())},initSwiper(){this.inited||(this.inited=!0,!this.opt.hasVideo&&this.pictures.length>1&&(this.autoplay=1500,this.setFirstImg()))},reset(){this.$nextTick(()=>{var t,e;this.opt.hasVideo?this.videoPlay():null==(t=this.$refs)||null==(e=t.imageSwipe)||null==e.resize||e.resize()})},onSwipeChange(t){var e,i=null==(e=t.detail)?void 0:e.current,s=0===this.currentIndex&&i===this.pictures.length-1;this.durationClass=s?"indicator-item--no-duration":"",0===i?(this.currentIndex=-1,this.setFirstImg()):this.currentIndex=i},onTouchStart(t){var e,i,{clientX:s,clientY:r}=(null==(e=t.targetTouches)?void 0:e[0])||(null==(i=t.changedTouches)?void 0:i[0]);this.moveX=s,this.moveY=r},onTouchMove(t){var e,i,{clientX:s,clientY:r}=(null==(e=t.targetTouches)?void 0:e[0])||(null==(i=t.changedTouches)?void 0:i[0]),o=Math.abs(s-this.moveX);o>Math.abs(r-this.moveY)&&o>10&&(this.autoplay=0,this.hasEmit=!0,this.$emit("img-touch",!0))},onTouchEnd(){this.hasEmit&&(this.$emit("img-touch",!1),this.hasEmit=!1)},videoPlay(){var t;if(this.current===this.opt.alias){var e=null==(t=this.$refs)?void 0:t.goodsVideo;if(1!==(null==e?void 0:e.status)){var{currentTime:i}=this.$getPageQuery();i&&this.setCurrentTime(Number(i)),e.crossOrigin="anonymous",null==e||null==e.play||e.play(),this.playTimer=setTimeout(()=>{null!=e&&e.muted&&(null==e||e.toggleMuted())},1e3)}}},onVideoReady(){this.$nextTick(this.videoPlay)},setPercentage(t){this.percentage=Math.min(t/this.duration*100,100)||0},setCurrentTime(t){var e;this.setPercentage(t),null==(e=this.$refs.goodsVideo)||null==e.seek||e.seek(t)},onTimeUpdate(t){var{currentTime:e,duration:i}=t.detail||t.target||{};this.duration=i,this.setPercentage(e)},setVideoStyle(){var{originHeight:t,originWidth:e}=this.opt.videoSource||{},i=+t&&+e&&this.screenWidth&&this.screenHeight;if(!this.opt.hasVideo||!i)return"";var s=+e/+t;return s>this.screenWidth/this.screenHeight?"height: "+(+t/+e*this.screenWidth).toFixed(2)+"px;":"width: "+(s*this.screenHeight).toFixed(2)+"px;"}},ud:!0},r=i("9ZMt");e.default=r.default.component(s)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/media-block/index.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.js';	define("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jgWb",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{jgWb:function(t,e,o){o.r(e);var a=o("+I+c"),r=o("YeA1"),i=o("tmLU"),s=o("PKOW"),c=o("ONqW"),n=o("MLLI"),d=o("9ZMt"),p=o("Oar3"),u=["spm"],v=function(t){return void 0===t&&(t={}),Object(a.a)(t,u)},b={props:{opt:Object,isFromAllOrTagGoods:Boolean,isFromList:Boolean},data:()=>({navTop:"12px"}),computed:{navStyle(){return"padding-top:"+this.navTop+";"},showCartIcon(){return!this.isFromList}},created(){try{var{height:t,top:e}=d.default.$native.getMenuButtonBoundingClientRect();this.navTop=e+(t-32)/2+"px"}catch(t){var{statusBarHeight:o=44}=Object(n.b)();this.navTop=o+4+"px"}},methods:{onGotoList(){var t,e=null==(t=Object(r.a)())?void 0:t.dmc;e.back().catch(()=>{var t,{kdtId:o}=this.opt,a=null==(t=Object(c.a)())?void 0:t.getSpm();e.switchTab("Home",v({kdt_id:o,spm:a}))})},toBack(){var t,e;e=getCurrentPages().length>1;var o=null==(t=Object(r.a)())?void 0:t.dmc;if(e)o.back();else{var a,{kdtId:i}=this.opt,s=null==(a=Object(c.a)())?void 0:a.getSpm();o.switchTab("Home",v({kdt_id:i,spm:s}))}},toCart(){Object(p.a)();var t=getApp(),e={store_id:t.getOfflineId()||0,supportReviveGroup:!0,supportCombo:!0};e.excludedComboSubType=JSON.stringify(["optional_combo"]),Object(i.c)({navigatePath:"goods-share-to-cart",navigateCb:t=>{Object(s.f)({pageType:s.b.CART,query:{prefetchKey:t}})},prefetchCb:()=>new Promise((o,a)=>{t.request({data:e,path:"/wsctrade/cartGoodstList.json",method:"GET"}).then(t=>{o(t)}).catch(t=>{a(t)})})})}},ud:!0};e.default=d.default.component(b)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/components/top-nav/index.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.js';	define("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("G9Ba",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{G9Ba:function(t,s,i){i.r(s);var e=i("Fcif"),o=i("R2NP"),h=i("MLLI"),a=i("5Xe+"),d=i.n(a),r=i("JeLx"),n=i("19X9"),c=i("oVDF"),l=i("4qq0"),g=i("9ZMt"),u=i("Oar3"),m=i("Y32F"),p=i("YeA1"),G=i("gN/K"),L=i("tQj/"),v={mixins:[G.a],props:{cloudConfig:{type:Object,default:()=>({})}},data:()=>({themeVars:"",pageVars:"",themeTag:"",currentGoods:"",pageQuery:{},sideNavOpt:null,goodsList:[],currentIndex:0,touching:0,showBlank:!1,isLast:!1,showGuide:!1,screenHeight:0,screenWidth:0,loading:!1,isFromExplainVideo:!1,isFromAllOrTagGoods:!1,isShareStyle:!1,isShareTimeLineScene:!1,isFromList:!1,recdIndex:1,isFetchingGoodsList:!1,isLocationing:!1,windowHeight:0,showLastTip:!1,isFailGoods:!1,failGoodsImg:"https://b.yzcdn.cn/goods_share/fail_goods.png",abTraceId:""}),logicData:()=>({kdtId:0,distance:0,env:{},isNext:!1,translateY:0,pageNum:1,recommendGoods:[],goodsTitleList:[]}),computed:{theme(){return this.themeVars+m.i},canSlideDown(){return(!this.isFromExplainVideo||this.isShareStyle)&&!this.isShareTimeLineScene},topNavOpt(){return{kdtId:this.kdtId,query:this.pageQuery,env:this.env,isInitGoods:this.isInitGoods}},isInitGoods(){return this.pageQuery.alias===this.currentGoods},isLastGoods(){return this.isLast&&this.currentIndex===this.recommendGoods.length-1},positionObj(){var{absHeight:t=0,hasVideo:s}=this.goodsList[this.currentIndex]||{};return{absHeight:t,hasVideo:s}},sharePageStyle(){return this.windowHeight?this.windowHeight+";"+this.theme+";position: fixed;top: 0;bottom: 0;":this.theme},goodsListStyle(){return this.windowHeight?this.windowHeight+";"+this.touchingStyle:this.touchingStyle},goodsItemStyle(){return this.windowHeight?this.windowHeight:"height: 100vh"}},created(){Object(p.b)(this,{shopConfig:t=>{this.isShareStyle=1===Number(t.goodsSharePageStyle),this.setGuideTips()}}),Object(p.b)(this,["themeVars","pageVars","themeTag"]),this.setWeappShareTimeScene(),this.initData();var t=Object(r.c)(),s=this.getCacheId();t&&t.alias&&t.goodsAlias&&s===t.cacheId&&Number(this.pageQuery.shareFrom)!==m.g.SHARE?this.locationGoods(t):(Object(r.f)(),this.isFromList?this.initFromList():this.init())},destroyed(){this.goodsMap={}},methods:{initFromList(){this.fetchGoodsList(!0)},setWeappShareTimeScene(){var{scene:t}=g.default.getAppOptions();t===m.m&&(this.isShareTimeLineScene=!0)},getCacheId(){var t=this.getRequestParams(this.pageQuery.listQuery);null==t||delete t.page;var s=Object(e.a)({},t||{},{shareFrom:this.pageQuery.shareFrom,rootAlias:this.pageQuery.alias});return JSON.stringify(s)},storageAlias(){var t=this.getCacheId(),s={alias:this.currentGoods,index:this.currentIndex,goodsAlias:this.recommendGoods,goodsTitleList:this.goodsTitleList,isLast:this.isLast,cacheId:t};Object(r.g)(s)},onCardClick(){this.isShareTimeLineScene},requestAliasInCache(t){return(()=>{var{shareFrom:s,listQuery:i}=this.pageQuery,o=this.getRequestParams(i);return Object(n.b)(s,Object(e.a)({},o,{page:1,pageSize:t})).then(t=>{var i,e=Number(s)===m.g.GOODS_SEARCH?t:(null==t?void 0:t.list)||(null==t||null==(i=t.tagGoods)?void 0:i.list),o=[],h=[];e.forEach(t=>{o.push(t.alias),h.push(t.title)}),this.recommendGoods=o,this.goodsTitleList=h})})()},locationGoods(t){this.currentGoods=t.alias,this.recommendGoods=t.goodsAlias,this.isLast=t.isLast,this.goodsTitleList=t.goodsTitleList,this.recdIndex=t.index+m.j+1;var s=this.isFromList?m.d:m.l;this.pageNum=Math.floor(this.recommendGoods.length/s),this.isLocationing=!0,this.getGoodsDetail(this.currentGoods,"next",t.index,!0).then(()=>{var s,i;this.currentIndex=t.index;var e=this.isFromList?this.goodsTitleList[this.currentIndex]:null==(s=this.goodsList[t.index])||null==(i=s.cardOpt)?void 0:i.title;Object(o.b)(e),this.getGoodsDetail(this.pageQuery.alias,"init",0).then(()=>{var s=Promise.resolve();this.isFromList&&(s=this.requestAliasInCache(this.recommendGoods.length)),s.then(()=>{this.setProvideData(this.goodsMap[this.currentGoods]),this.initLocation(t),this.locationBatchRequestGoods(t),this.$nextTick(()=>{this.isLocationing=!1})})})})},locationBatchRequestGoods(t){var{alias:s,index:i}=t,e=this.recommendGoods;if(Array.isArray(e)){for(var o=i-m.a>=0?i-m.a:0,h=[],a=0;a<=i+m.a;a++){var d=e[a];if(d!==s&&0!==a&&(a<i&&(this.goodsList[a]={}),a>=o)){var r=a-i,n=r>0?2*r-2:2*Math.abs(r)-1;e[a]&&(h[n]={alias:d,index:a})}}this.isFetching=!0,h.reduce((s,i)=>{var{alias:e,index:o}=i;return e===t.alias?s:s.then(()=>this.getGoodsDetail(e,"next",o))},Promise.resolve()).then(()=>{this.isFetching=!1}).catch(()=>{this.isFetching=!1})}},initData(){var t=this.$getPageQuery(),s=Number(t.shareFrom);Object(u.e)(s),this.abTraceId=t.abTraceId,this.isFromExplainVideo=s===m.g.EXPLAIN_VIDEO,this.isFromAllOrTagGoods=[m.g.ALL_GOODS,m.g.GOODS_GROUP].includes(s),this.pageQuery=t,this.currentGoods=t.alias,this.goodsMap={},this.isFromList=Object(r.e)(this.pageQuery.shareFrom),Object(h.a)().then(t=>{var{windowWidth:s,statusBarHeight:i,windowHeight:e}=t;this.screenHeight=e,this.screenWidth=s,this.statusBarHeight=i}),Object(p.e)(this,{updateSupportSkuDirectOrder:this.updateSupportSkuDirectOrder})},init(){this.getGoodsDetail(this.currentGoods,"init")},setBaseData(t,s){if(this.kdtId=t.kdtId,this.env=t.env,this.storeId=t.multistore.id,this.goodsId=t.goodsBaseInfo.id,this.setGenericData(t),this.setProvideData(t),s&&!this.isShareTimeLineScene){this.currentGoods=t.alias;var i=setTimeout(()=>{this.fetchRecommend(),clearTimeout(i)},300)}},setSideNavOpt(){this.sideNavOpt=Object(r.b)(this.ctx.data)},getGoodsDetail(t,s,i,o){var h="next"===s,a="number"==typeof i,n="init"===s,c=this.pageQuery;return n||(c=Object(L.a)(c)),this.ctx.process.invokePipe("getGoodsDetail",Object(e.a)({},c,{alias:t,unHandleError:h})).then(s=>{n&&this.setBaseData(s,!a);var e=Object(r.a)({goodsInfo:s,pageQuery:this.pageQuery,ctxEnv:this.ctx.env});this.goodsMap[t]=d()(s,m.k),this.$set(this.goodsList,a?i:this.goodsList.length,e),this.loading=!1}).catch(()=>{this.$set(this.goodsList,a?i:this.goodsList.length,{isFailGoods:!0}),o&&(this.isFailGoods=!0)})},onBtnClick(t){this.setProvideData(this.goodsMap[this.currentGoods]);var{currentActivity:s,goodsBaseInfo:i}=this.ctx.data;Object(l.a)(this.ctx,{btn:t,currentActivity:s,query:this.pageQuery,itemId:i.id})},toHome(){this.ctx.dmc.switchTab("Home",{kdt_id:this.kdtId})},recdGoodsDetail(){if(!(this.isFetching||this.recdIndex>this.recommendGoods.length)&&this.canSlideDown){this.isFetching=!0;var t=this.recommendGoods.slice(this.recdIndex,this.recdIndex+m.j);t.reduce((t,s)=>t.then(()=>this.getGoodsDetail(s,"next")),Promise.resolve()).then(()=>{this.isFetching=!1,this.recdIndex+=t.length}).catch(t=>{this.isFetching=!1})}},getRequestParams(t){if(!t)return{};return JSON.parse(decodeURIComponent(t))||{}},fetchGoodsList(t,s){if(void 0===s&&(s=1),!this.isFetchingGoodsList){this.isFetchingGoodsList=!0;var{shareFrom:i,listQuery:o}=this.pageQuery,h=this.getRequestParams(o);(()=>t?Promise.all([this.getGoodsDetail(this.currentGoods,"init",0),Object(n.b)(i,Object(e.a)({},h,{page:s}))]):Object(n.b)(i,Object(e.a)({},h,{page:s})))().then(e=>{var o,h=t?e[1]:e,a=Number(i)===m.g.GOODS_SEARCH;this.pageNum=s;var d,r=a?h:(null==h?void 0:h.list)||(null==h||null==(o=h.tagGoods)?void 0:o.list),n=[],c=[];(r.forEach(t=>{n.push(t.alias),c.push(t.title)}),this.recommendGoods=this.recommendGoods.concat(n),this.goodsTitleList=this.goodsTitleList.concat(c),Number(i)===m.g.GOODS_GROUP)?this.isLast=!(null!=h&&null!=(d=h.tagGoods)&&d.hasMore):this.isLast=0===r.length;this.isFetchingGoodsList=!1,this.recdGoodsDetail()}).catch(()=>{this.isFetchingGoodsList=!1})}},fetchRecommend(t){void 0===t&&(t=1),Object(n.c)({kdtId:this.kdtId,storeId:this.storeId,goodsId:this.goodsId,pageNum:t}).then(s=>{var i;if(null!=s&&null!=(i=s.list)&&i.length){var e=s.list.filter(t=>t.alias!==this.pageQuery.alias).map(t=>t.alias);this.recommendGoods.length?this.recommendGoods=(this.recommendGoods||[]).concat(e):this.recommendGoods=[this.pageQuery.alias,...e],this.pageNum=t,this.isLast=s.isEnd,this.recdGoodsDetail()}else 1===t&&(this.isLast=!0,this.recommendGoods=[this.pageQuery.alias])})},upSlideGoodsDetail(){if(!this.isFetching){for(var t=[],s=this.currentIndex;s>0&&this.currentIndex-s<=m.a;){var i=this.goodsList[s];Object.keys(i).length||t.push({alias:this.recommendGoods[s],index:s}),s--}t.length&&(this.isFetching=!0,t.reduce((t,s)=>t.then(()=>this.getGoodsDetail(s.alias,"next",s.index)),Promise.resolve()).then(()=>{this.isFetching=!1}).catch(t=>{this.isFetching=!1}))}},changeGoods(t){var s,i=t?1:-1,e=this.currentIndex+i,h=this.goodsList[e];if(h){h.isFailGoods?this.isFailGoods=!0:this.isFailGoods=!1,this.currentIndex=e,this.currentGoods=this.recommendGoods[e],this.isFailGoods||(this.setProvideData(this.goodsMap[this.currentGoods]),this.setLogger(this.currentIndex,h));var a=this.isFromList?this.goodsTitleList[this.currentIndex]:null==h||null==(s=h.cardOpt)?void 0:s.title;if(Object(o.b)(a),this.storageAlias(),t){if(this.currentIndex>=this.goodsList.length-3){if(this.recdIndex>=this.recommendGoods.length-m.j&&!this.isLast)return void(this.isFromList?this.fetchGoodsList(!1,this.pageNum+1):this.fetchRecommend(this.pageNum+1));this.recdGoodsDetail()}}else this.upSlideGoodsDetail()}else this.recdGoodsDetail()},touchCondition(){return!!this.popShow||!!this.imgTouching},onImgTouch(t){this.imgTouching=t},onCouponData(t){var s=Object(c.b)(t);this.$set(this.goodsList[t.index].cardOpt,"couponList",s)},setGenericData(t){Object.assign(this.ctx.data,d()(t,m.b))},setProvideData(t){Object.assign(this.ctx.data,d()(t,m.k)),this.setSideNavOpt()},setLogger(t,s){var{id:i,alias:e,mediaOpt:o,cardOpt:h}=s||{};if(Object(u.d)({index:t,alias:e,goodsId:i,mediaType:null==o?void 0:o.mediaType,abTraceId:this.abTraceId}),h){var a=h.btns.map(t=>t.btnType),d=a[1],r=a[0]===m.c.ADD_CART?1:0;Object(u.b)({btnType:d,showCartBtn:r})}},setGuideTips(){!this.isShareStyle&&this.isFromExplainVideo||Object(r.d)()||(this.setTipsShow(),Object(r.h)())},setTipsShow(){this.showGuide=!0},setTipsHide(){this.showGuide=!1},onPopShow(t){this.bodyLocked=t,this.popShow=t},onRectHeight(t){var{index:s,absHeight:i}=t;this.$set(this.goodsList[s],"absHeight",i)},updateSupportSkuDirectOrder(t){var{alias:s,isSkuDirectOrder:i}=t,e=this.goodsList.findIndex(t=>t.alias===s);this.$set(this.goodsList[e].cardOpt,"isSkuDirectOrder",i)},handleBodyLock(t){},setLoading(t,s){t===this.count-1&&s<0?this.isLast&&this.recdIndex>=this.recommendGoods.length&&!this.isFetching||this.isLastGoods?this.showBlank=!0:this.loading=!0:this.showBlank=!1}},ud:!0};s.default=g.default.component(v)},"d/TA":function(t,s,i){Object.defineProperty(s,"__esModule",{value:!0}),s.default=void 0;var e=function(t){return /^((?:(?:https?|ftp):|)\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,}))\.?)(?::\d{2,5})?(?:[/?#]\S*)?$/i.test(t)};s.default=e,t.exports=s.default}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-share-page-container-local/rt/Main.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Eteb",Object.assign({},require("~/v.js").modules,{Eteb:function(e,t,o){o.r(t);var m={name:"ActionBar",props:{value:Object,showComment:{type:Boolean,default:!0},showThumb:{type:Boolean,default:!0}},computed:{thumbName(){return this.value.isThumb?"like":"like-o"}},methods:{onThumb(){this.$emit("thumb")},onComment(){this.$emit("comment")}},ud:!0},u=o("9ZMt");t.default=u.default.component(m)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/ActionBar.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gDep",Object.assign({},require("~/v.js").modules,{gDep:function(e,r,u){u.r(r);var t={name:"BuyerReview",props:{value:Object},computed:{days(){return this.value.days>0?"用户"+this.value.days+"天后追评":"用户当天追评"}},ud:!0},a=u("9ZMt");r.default=a.default.component(t)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/BuyerReview.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NrFI",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{MDIA:function(t,e){},NrFI:function(t,e,i){i.r(e);var n=i("MDIA"),m=i.n(n),h=i("VYOb"),o={name:"ActionBar",props:{item:Object,shopConfig:Object,itemIndex:Number,showComment:{type:Boolean,default:!0},showThumb:{type:Boolean,default:!0}},data:()=>({thumbing:!1}),methods:{thumb(){if(!this.thumbing){var t=!this.item.isThumb,e={evaluationId:this.item.id};this.thumbing=!0,Object(h.a)(e,t).then(t=>{t.notLogin?this.$emit("login"):this.$emit("thumb-ok",this.itemIndex),this.thumbing=!1}).catch(t=>{this.thumbing=!1,m()(t||"请求失败")})}},comment(){}},ud:!0},u=i("9ZMt");e.default=u.default.component(o)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewItem.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("q1ZX",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{MDIA:function(t,a){},q1ZX:function(t,a,e){e.r(a);var i=e("MDIA"),s=e.n(i),h=e("VYOb"),o=e("uCLI"),u=e("Vedm"),n=0,r={props:{show:Boolean,alias:String,reviewData:Object,totalCount:Number},data:()=>({loading:!1,page:1,size:10,evaluations:[],fetching:!1,finished:!1,tagIndex:0,loadOk:!0,tagList:[],shopConfig:{},defaultCount:0}),computed:{totalCountText(){return 0===this.totalCount?"":"("+this.totalCount+")"},hasComment(){return!!this.totalCount},showDefaultCount(){return this.defaultCount&&this.finished&&0===this.tagIndex},finishedText(){return this.showDefaultCount?"":"没有更多了"}},watch:{show:{handler(t){t&&(this.init(this.reviewData),this.totalCount&&this.fetchData("fetch"))}}},methods:{init(t){var{evaluationsSummary:a={},summaryTag:e,shopConfig:i}=t;this.tagList=[],this.defaultCount=(null==a?void 0:a.defaultCount)||0,this.totalCount&&(this.shopConfig=i,Object.keys(u.a).forEach(t=>{var e=u.a[t],i=a[e];this.tagList.push({name:t,count:i,type:e})}),a&&Array.isArray(a.tagSummaryModels)&&a.tagSummaryModels.forEach(t=>{this.tagList.push({name:t.tagName,code:t.tagCode,count:t.count})}),e&&Array.isArray(e.tagSummaryModels)&&e.tagSummaryModels.forEach(t=>{this.tagList.push({name:t.tagName,code:t.tagCode,count:t.count})}))},closePop(){this.$emit("close")},tagChange(t){this.tagIndex=Number(t),this.fetchData("fetch")},onLoad(){this.loadOk&&this.fetchData("load")},fetchData(t){void 0===t&&(t="fetch"),"fetch"===t?(this.page=1,this.fetching=!0,this.finished=!1,this.evaluations=[],this.loadOk=!1):"load"===t&&(this.loadOk=!1);var a={alias:this.alias,pageNo:this.page,pageSize:this.size},e=this.tagList[this.tagIndex];e.code?(a.tagCode=e.code,a.queryType=0):a.queryType=this.tagIndex;var i=n++;this.currentRequestId=i,Object(h.c)(a).then(a=>{if(this.currentRequestId===i){var e=a.items||[];e.length<this.size?this.finished=!0:this.page+=1;var s=e.map(t=>Object(o.b)(t));this.evaluations=[...this.evaluations,...s],"fetch"===t?(this.fetching=!1,this.loadOk=!0):"load"===t&&(this.loadOk=!0,this.loading=!1)}}).catch(t=>{s()(t||"请求失败")})},thumbOk(t){var a=this.evaluations[t];a.isThumb?(a.isThumb=!1,a.actionBar.isThumb=!1,a.thumbNum-=1,a.actionBar.thumbNum-=1):(a.isThumb=!0,a.actionBar.isThumb=!0,a.thumbNum+=1,a.actionBar.thumbNum+=1)}},ud:!0},d=e("9ZMt");a.default=d.default.component(r)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/GoodsReviewPopup.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1hLT",Object.assign({},require("~/v.js").modules,{"1hLT":function(e,r,t){t.r(r);var u={name:"MerchantReply",props:{value:Object},ud:!0},a=t("9ZMt");r.default=a.default.component(u)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/MerchantReply.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ijg6",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{ijg6:function(t,e,a){a.r(e);var s=a("w2Y9"),i=a.n(s),o=a("uCLI"),r={name:"EvaluationSummary",props:{tagList:Array,tagIndex:Number,showPraiseRate:{type:Boolean,default:!1}},data:()=>({tagsHeight:null,collapse:!1,showCollapseArrow:!1}),computed:{praiseRate(){var t=1,e=0;return this.tagList.forEach(a=>{"全部"===a.name?t=a.count:"好评"===a.name&&(e=a.count)}),(e/(t=t<=0?1:t)*100).toFixed(2).toString()+"%"}},watch:{tagList:{handler(){setTimeout(()=>{this.createSelectorQuery().select("#summary-tags").boundingClientRect().exec(t=>{var e=t[0];e&&this.setTagsCollapse(e.height)})},50)}}},mounted(){},methods:{setTagsCollapse(t){var e=i.a.get("tagCode");t>78&&(this.collapse=!e,this.showCollapseArrow=!0,this.tagsHeight=this.collapse?78:t,this.tagsOriginHeight=t)},getTagStyle:(t,e)=>e?{color:"#ee0a24",backgroundColor:Object(o.a)("#ee0a24",.1)}:{backgroundColor:"#f7f8fa"},toggleCollapse(){this.collapse?(this.collapse=!1,this.tagsHeight=this.tagsOriginHeight):(this.collapse=!0,this.tagsHeight=78)},onSelect(t){var{index:e}=t.currentTarget.dataset;e!==this.tagIndex&&this.$emit("tag-change",e)}},ud:!0},l=a("9ZMt");e.default=l.default.component(r)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/Summary.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("I0/X",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"I0/X":function(e,r,t){t.r(r);var u=t("Vedm"),a={name:"TopBar",props:{value:Object,showDelete:Boolean,isBuyAgain:[Number,Boolean],member:Object,mode:{type:String,default:"evaluation"},shopConfig:{type:Object,default:()=>({})}},computed:{stars(){for(var e=[0,0,0,0,0],r=0;r<this.value.starNum;r++)e[r]=1;return e},color:()=>function(e){return e?"#ee0a24":"#dcdee0"},thumbName(){return this.value.isThumb?"liked":"unliked"},memberLevel(){return 0==+this.evaluationMemberLabel&&this.member&&this.member.level?u.b[this.member.level]:""},memberName(){return 1==+this.evaluationMemberLabel&&this.member&&this.member.levelName||""},showCustomerReviews(){return!!+this.shopConfig.customerReviews},evaluationMemberLabel(){return this.shopConfig.evaluationMemberLabel}},ud:!0},m=t("9ZMt");r.default=m.default.component(a)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/components/TopBar.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yXss",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{yXss:function(e,s,t){t.r(s);var o=t("YeA1"),i=t("5kn2"),a=t("yZ7Z"),h=t("OU+Y"),n=t("Vnps"),r=t("qohp"),p={mixins:[a.a,h.a,n.a],props:{opt:Object,index:Number,positionObj:Object,clickDisabled:Boolean,cloudConfig:{type:Object,default:()=>({})}},data:()=>({showSalesman:!0,showReview:!1}),computed:{salesIconStyle:()=>"position:unset;width:40px;height:40px;border-radius:50%;overflow:hidden",navStyle(){var{absHeight:e=0}=this.positionObj;return"bottom: "+(154+e)+"px"}},watch:{"opt.goodsBaseInfo.alias":{handler(){Promise.all([this.getReviewList(),this.initPromotion()])},immediate:!0}},created(){Object(o.b)(this,{salesmanShareData:e=>{this.showSalesman=i.d.getCubeShow(e),this.shareType=this.showSalesman?r.a.SALESMAN:r.a.NORMAL,Object(r.h)(this.shareType)},goods:this.setLogger}),Object(o.d)(this,{"share:close":()=>{this.onPopShow(!1)},"salesman:popup:close":()=>{this.onPopShow(!1)},"salesman:popup:show":()=>{this.onPopShow(!0)}})},methods:{toHome(){var e,s;if(!this.clickDisabled){var{kdtId:t}=this.opt.shopBaseInfo;Object(r.e)(),null==(e=Object(o.a)())||null==(s=e.dmc)||s.switchTab("Home",{kdt_id:t})}},onShare(){this.clickDisabled||(Object(r.d)(this.shareType),this.showSalesman||(this.onPopShow(!0),this.ctx.event.emit("share:show")))},onPopShow(e){this.$emit("pop-show",e)},setLogger(){this.opt.showCustomerReviews&&Object(r.g)(),this.promotionIcon&&Object(r.f)()}},ud:!0},l=t("9ZMt");s.default=l.default.component(p)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/rt/SideNav.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oFTJ",Object.assign({},require("~/v.js").modules,{oFTJ:function(r,e,o){o.r(e);var t={props:{promotionIcon:{type:Object}},ud:!0},u=o("9ZMt");e.default=u.default.component(t)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/PromotionIcon.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.js';	define("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fWkj",Object.assign({},require("~/v.js").modules,{fWkj:function(t,e,n){n.r(e);var o={props:{totalCount:Number},data:()=>({commentTextClassMap:{0:"",1:"comment-one-num",2:"comment-two-num",3:"comment-three-num"}}),computed:{commentIcon(){return this.totalCount>0?"https://b.yzcdn.cn/public_files/5354a4b333cbfa2c5451097abbbf0089.png":"chat"},commentText(){return Number(this.totalCount)>99?"99+":""+this.totalCount}},ud:!0},u=n("9ZMt");e.default=u.default.component(o)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-side-nav-local/widgets/rt/ReviewIcon.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.js';	define("packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hm5K",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"Hpq+":function(t,e,i){var s=i("Fcif"),a=i("xers"),o=i.n(a);e.a=class{constructor(){this.plugins={},this.priority=0}get sortedPlugins(){return Object.values(this.plugins).sort((t,e)=>t.priority-e.priority)}reset(){this.plugins={}}update(t){var{name:e,pluginsResult:i={}}=t,a=this.plugins[e],r=JSON.stringify(i)===JSON.stringify((null==a?void 0:a.pluginsResult)||{}),n=!o()(t.pluginsResult||{})&&!r,u=!o()((null==a?void 0:a.view)||{})||!o()((null==t?void 0:t.view)||{});return this.plugins[e]=t,Object(s.a)({},this.getData(),{pluginsResultUpdate:n,viewUpdate:u})}getData(){return this.sortedPlugins.reduce((t,e)=>{var{view:i={},pluginsResult:a={},invalidMessage:o={}}=e;return{view:Object(s.a)({},t.view,i),pluginsResult:Object(s.a)({},t.pluginsResult,a),invalidMessage:Object(s.a)({},t.invalidMessage,o)}},{view:{},pluginsResult:{},invalidMessage:{}})}}},hm5K:function(t,e,i){i.r(e);var s=i("Fcif"),a=i("VmHG"),o=i("YeA1"),r=i("92MX"),n=i("MLLI"),u=i("QL+4"),h=i("tS13"),d={data(){return this.store=Object(r.a)(this.ctx),Object(a.c)(this,["goodsBaseInfo","shopBaseInfo","buyConfig","goodsPriceInfo","goodsSkuData","goodsMetaInfo","goodsCombineInfo","currentActivity","umpActivity","featureSwitch","shopMetaInfo","goodsActivity","periodBuy","couponTips","ladderGroupOn","ecard","kdtId","themeVars","userGoodsStateParams","marketing","isCoupon","multiSkuDecision","pointsConfig","skuConfig","explainVideoFullScreen","hasOpenExplainVideo","themeTag","pageVars"]),Object(s.a)({needIsSleep:!1},Object(a.d)(this,["showSku","skuGoods","skuData","skuConfig","kdtId","showEvent","themeVars","goodsAttributesOpt","periodBuyOpt","ecardOpt","ladderGrouponOpt","sellingPointOpt","couponTipsOpt","estimatePriceOpt","couponIntroOpt","extraData","multiSkuDecision","pointsConfig","explainVideoFullScreen","hasOpenExplainVideo","themeTag","pageVars"]))},logicData:()=>({keyboardHeight:0}),computed:{zIndex(){return this.explainVideoFullScreen?10004:100},popCustomStyle(){var t=this.themeVars+this.pageVars||"";return this.keyboardHeight?"bottom: "+this.keyboardHeight+"px;"+t:t}},watch:{sellingPointOpt:{handler(t){this.ctx.data.sellingPointOpt=t},immediate:!0},skuGoods:{handler(t){this.ctx.data.goods=t,this.store.resetPlugins(null==t?void 0:t.alias)},immediate:!0},showSku(t){!t&&this.keyboardHeight&&(this.keyboardHeight=0)}},created(){Object(a.b)(this,["onHideSku","onSkuSubmit","onSkuOpened","onPreview","onSkuSelected","showNearSku","doSkuSubmit","onPluginsChange","onNumChange","onCouponVisible","customLogger"]),this.store.updateQuery(this.$getPageQuery()),this.init();var{system:t}=Object(n.b)();t.indexOf("Android")>-1&&wx.onKeyboardHeightChange(this.changePopHeight)},mounted(){this.$nextTick(()=>{var t;this.store.setTradePrefetchRef(null==(t=this.$refs)?void 0:t.goodsSku)})},destroyed(){var t,e;clearTimeout(null==(t=this.store)?void 0:t.tradePrefetchTimer),null==(e=this.store)||e.offOrderKeepHandler(),wx.offKeyboardHeightChange(this.changePopHeight)},methods:{assignCtxData(t){return e=>{var i=t.call(this,e);i&&Object.assign(this.ctx.data,i)}},init(){Object(o.b)(this,{shopConfig:this.assignCtxData(u.e),goodsActivity:this.assignCtxData(u.a),payWays:this.assignCtxData(u.d),currentActivity:this.assignCtxData(u.b),umpActivity:this.assignCtxData(u.f),bigButtons:this.store.saveBigButtons}),Object(o.d)(this,{"skuOrder:selected":this.onSkuSelected,"sku:preview-click":this.onPreview,showNearSku:this.showNearSku,"sku:show":this.store.getUserStateSkuDirectOrder,"submit:act":this.store.submitAction,"skuSubmit:act":this.doSkuSubmit,guaranteeSetupReady:this.store.saveGuaranteeData,"big-btn:click":this.store.onBtnClick,"sku:hide":this.onHideSku,hideVirtualTicketIntro:this.store.hideVirtualTicketIntro}),Object(o.c)(this,["userGoodsStateParams","marketing","isCoupon"],{callback:()=>{this.store.getEstimateData()}}),Object(o.e)(this,{addCart:t=>{this.store.startTradeSubmit({skuScene:h.b.ADD_CART,skuData:t,pluginsResult:{},activityInfo:{},extraParams:{}})}}),this.ctx.data.displayData={},this.ctx.data.orderData={},this.store.bindOrderKeepHandler()},changePopHeight(t){this.showSku&&(this.keyboardHeight=t.height)}}},l=i("9ZMt");e.default=l.default.component(d)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-trade-submit-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.js';	define("packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/7r/",Object.assign({},require("~/v.js").modules,{"/7r/":function(e,a,s){s.r(a);var c=s("Fcif"),o=s("PKOW"),d={created(){var{env:e,dmc:a}=this.ctx;e.getQueryAsync().then(e=>{switch(this.$getPageRoute()){case"packages/goods/cart/index":Object(o.f)({pageType:o.b.CART,type:o.a.REDIRECT,query:e});break;case"packages/goods/detail/index":a.redirectTo("/pages/goods/detail/index",Object(c.a)({},e));break;case"packages/goods/groupon/index":case"packages/goods/help-cut/index":case"packages/goods/lucky-draw-group/index":case"packages/goods/points/index":case"packages/goods/present/index":case"packages/goods/tuan/index":a.redirectTo("GoodsDetail",Object(c.a)({},e));break;case"packages/goods/seckill/index":case"packages/goods/seckill/end":a.redirectTo("GoodsDetail",Object(c.a)({},e,{alias:e.goodsAlias||e.alias,umpType:"seckill",umpAlias:e.alias}));break;default:a.redirectTo("GoodsDetail",Object(c.a)({},e));}})},ud:!0},t=s("9ZMt");a.default=t.default.component(d)}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-goods-wx-redirect-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.js';	define("packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Nmix",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+Vbj":function(e,o,t){var n=t("jgJv"),s=t("lYsT"),i=t("PqlX"),a=n?n.isConcatSpreadable:void 0;e.exports=function(e){return i(e)||s(e)||!!(a&&e&&e[a])}},"0lBy":function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("4wEQ"),o),s(t("m8h5"),o),s(t("2bBs"),o)},"2bBs":function(e,o,t){o.__esModule=!0},"4wEQ":function(e,o,t){o.__esModule=!0},B4Jh:function(e,o,t){var n=t("fRAL"),s=Math.max;e.exports=function(e,o,t){return o=s(void 0===o?e.length-1:o,0),function(){for(var i=arguments,a=-1,r=s(i.length-o,0),c=Array(r);++a<r;)c[a]=i[o+a];a=-1;for(var u=Array(o+1);++a<o;)u[a]=i[a];return u[o]=t(c),n(e,this,u)}}},C5Gi:function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("wH4f"),o),s(t("skK2"),o)},E2EE:function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("FdfI"),o),s(t("C5Gi"),o)},FdfI:function(e,o,t){var n=this&&this.__createBinding||(Object.create?function(e,o,t,n){void 0===n&&(n=t),Object.defineProperty(e,n,{enumerable:!0,get:function(){return o[t]}})}:function(e,o,t,n){void 0===n&&(n=t),e[n]=o[t]}),s=this&&this.__exportStar||function(e,o){for(var t in e)"default"===t||Object.prototype.hasOwnProperty.call(o,t)||n(o,e,t)};o.__esModule=!0,s(t("0lBy"),o),s(t("qt7L"),o),s(t("kUIa"),o)},IqJI:function(e,o,t){var n=t("gwRl"),s=t("+Vbj");e.exports=function e(o,t,i,a,r){var c=-1,u=o.length;for(i||(i=s),r||(r=[]);++c<u;){var l=o[c];t>0&&i(l)?t>1?e(l,t-1,i,a,r):n(r,l):a||(r[r.length]=l)}return r}},NmMy:function(e,o){e.exports=function(e,o){for(var t=-1,n=null==e?0:e.length,s=Array(n);++t<n;)s[t]=o(e[t],t,e);return s}},Nmix:function(e,o,t){t.r(o);var n=t("Fcif"),s=t("ONqW"),i=t("vE6r"),a=t("E2EE"),r=t("0xbc"),c=t("3tyi"),u=t("kEJR"),l=t("gR7w"),d=t("Ix7h"),p=t("AGZf"),h=t("lgMb"),v=t("GFyo"),f=t("Sipi"),C=t("WKuG"),y=t.n(C),m={isInGray:!0,calcDowngrade:!1},g=24,x={data:()=>({bookKey:"",calcByBackendThrottle:"",fetchPromotionJSON:""}),created(){this.ctx.data.couponModel={chosenId:-1,chosenCoupon:{},availableCoupons:[],unavailableCoupons:[]},this.ctx.data.order={newCouponProcess:!1,seller:{}},this.ctx.data.goods={list:[]},this.ctx.data.display={plusBuyComponent:{}},this.ctx.data.plusBuy={exchangeGoodsList:[],selected:[]},this.ctx.data.postageModel={appType:0,lackValue:0,meet:!0,meetType:0,orderItemIds:0,promotionId:0,meetText:"",meetInfo:{},originLackValue:0,config:null},this.ctx.data.rewardModel=[],this.ctx.data.grouponModel=u.a,this.ctx.data.orderedChosenCoupons=[],this.ctx.data.isInitCoupon=!0,this.ctx.data.pay={},this.ctx.watch("prepareData",e=>{var o,t,n,s,i,a,r;this.bookKey=null==e||null==(o=e.orderCreation)||null==(t=o.source)?void 0:t.bookKey,this.ctx.data.isInitCoupon=null==(n=null==e?void 0:e.isInitCoupon)||n,this.ctx.data.pay=null==e||null==(s=e.tradeConfirmation)?void 0:s.orderPayment,this.ctx.data.order={newCouponProcess:null==(i=null==e||null==(a=e.orderCreation)?void 0:a.newCouponProcess)||i,seller:null==e||null==(r=e.orderCreation)?void 0:r.seller},this.clearStorage(),this.setCouponModel(e),this.setRewardModel(e),this.initPostageModel(e),Object(u.c)(this.ctx,e)}),this.ctx.watch("confirmData",e=>{var o;this.ctx.data.isInitCoupon=null==(o=e.isInitCoupon)||o,this.ctx.data.pay=e.tradeConfirmation.orderPayment,this.setCouponModel(e),this.setRewardModel(e),this.initPostageModel(e),Object(u.c)(this.ctx,e)}),this.ctx.watch("expressType",e=>{Object(u.b)(this.ctx,e)}),this.ctx.watch("state",e=>{var o,t,n,i,a,r,c,u;this.ctx.data.order={newCouponProcess:null==(o=null==e||null==(t=e.order)?void 0:t.newCouponProcess)||o,seller:null==e||null==(n=e.order)?void 0:n.seller},this.ctx.data.isInitCoupon=null==(i=e.isInitCoupon)||i,this.ctx.data.pay=null==e?void 0:e.pay,this.ctx.data.plusBuy=null==e?void 0:e.plusBuy,this.ctx.data.goods={list:(null==e||null==(a=e.goods)?void 0:a.list)||[]},this.ctx.data.display={plusBuyComponent:(null==e||null==(r=e.display)?void 0:r.plusBuyComponent)||{}};var l=((null==e||null==(c=e.goods)?void 0:c.list)||[]).map(e=>{var{activityId:o=0,activityAlias:t="",activityType:n=0}=e;return{activity_id:o,activity_alias:t,activity_type:n}}),d=((null==e||null==(u=e.pay)?void 0:u.orderPromotions)||[]).map(e=>{var{decrease:o=0,promotionType:t="",promotionTypeName:n=""}=e;return{decrease:o,promotion_type:t,promotion_type_name:n}});Object(s.a)().log({et:"view",ei:"trade_buy_activity_view",en:"下单商品活动曝光",params:{ump_params:l,promotions:d}}),this.ctx.data.isInCouponOverWhitelist=e.isInCouponOverWhitelist}),this.ctx.watch("couponModel",e=>{Object(s.a)().log({et:"view",ei:"trade_buy_coupon_view",en:"下单优惠券曝光",params:{coupon_id:e.chosenId}})}),this.ctx.process.define("setCouponChosenIdProcess",this.setCouponChosenIdProcess),this.ctx.process.define("addCouponProcess",this.addCouponProcess),this.ctx.process.define("handleExternalCoupon",this.handleExternalCoupon.bind(this)),this.ctx.process.define("exchangeCouponPromise",this.exchangeCouponPromise),this.ctx.process.define("switchPlusBuyGoodsProcess",this.switchPlusBuyGoodsProcess),this.ctx.process.define("fetchSkuData",i.a.fetchSkuData),this.ctx.process.define("switchGoods",this.switchGoods),this.ctx.process.define("addAllGoods",this.addAllGoods),this.ctx.process.define("calcPostage",this.calcPostageMeetInfo),this.ctx.process.define("resetPostageTool",this.resetPostageTool),this.ctx.process.define("savePostageTool",this.savePostageTool),this.ctx.process.define("fetchUmpPlusBuyProcess",this.fetchUmpPlusBuyProcess),this.ctx.event.listen("setGrouponIsChecked",e=>{Object(u.d)(this.ctx,e)}),this.ctx.process.define("getAddsOnePageDetail",i.a.getAddsOnePageDetail),this.calcByBackendThrottle=Object(d.a)(this.calcByBackend,1e3),this.ctx.watch("dataLoaded",e=>{e&&this.fetchUmpPlusBuyProcess()})},methods:{clearStorage(){Object(v.e)("CURRENT_CHOSEN_COUPON_FOR_OLD_COUPON_PROCESS")},switchPlusBuyGoodsProcess(e){this.ctx.process.invoke("mutateState",o=>{var{selected:t=[]}=o.plusBuy,{supportMulti:n}=o.plusBuy,s=t.findIndex(o=>+e.goodsId==+o.goodsId);s<0?(n||(t=[]),t.push(e)):t.splice(s,1),o.plusBuy.selected=t})},switchPlusBuyAllGoods(e){this.ctx.process.invoke("mutateState",o=>{var{selected:t=[]}=o.plusBuy;t=e,o.plusBuy.selected=t})},async fetchUmpPlusBuyProcess(){var e,o,{state:t,expressType:s}=this.ctx.data;if(null!=t&&null!=(e=t.display)&&null!=(o=e.plusBuyComponent)&&o.showPlusBuyComponent){var a="self-fetch"===s;i.a.fetchPlusBuy(t,a).then(e=>{var o,s=(e.exchangeGoodsList||[]).filter(e=>{var o,n;return!(null!=t&&null!=(o=t.goods)&&null!=(n=o.unavailable)&&n.some(o=>+o.goodsId==+e.goodsId))}),i=((null==t||null==(o=t.plusBuy)?void 0:o.selected)||[]).filter(e=>s.some(o=>o.goodsId===e.goodsId&&(o.exchangeSkuList||[]).some(o=>o.skuId===e.skuId)));this.ctx.process.invoke("mutateState",o=>{o.plusBuy=Object(n.a)({},e,{exchangeGoodsList:s,selected:i})})})}},switchGoods(e){this.switchPlusBuyGoodsProcess(e);var[o]=this.ctx.process.invoke("fetchShow");o.catch(()=>{this.switchPlusBuyGoodsProcess(e)})},addAllGoods(e){this.switchPlusBuyAllGoods(e);var[o]=this.ctx.process.invoke("fetchShow");return o.catch(()=>(this.switchPlusBuyAllGoods([]),!1))},handleExternalCoupon(){var e,o,t,s,i,a=null==(e=this.ctx)||null==(o=e.data)?void 0:o.points,c=null==(t=this.ctx)||null==(s=t.data)||null==(i=s.couponModel)?void 0:i.chosenCoupon,{bookKey:u}=this;return 1===c.outer||a.externalPoint&&a.totalPoints?Object(r.b)({bookKey:u,chosenCoupon:c,points:a}).then(e=>{var{coupon:o,point:t}=e,s={couponId:(null==o?void 0:o.internalCouponId)||"",pointId:(null==t?void 0:t.externalPointId)||""};this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{externalId:s.couponId})}).catch(()=>Promise.resolve()):Promise.resolve(!0)},processPostageModel(e){var{lackValue:o=0,meetType:t,meet:s,originLackValue:i}=e,a=Object(l.b)(o,t,i),{value:r,label:c}=a;this.ctx.data.postageModel=Object(n.a)({},e,{meetInfo:a,meetText:s?"已包邮":"再买"+r+c+"包邮"})},getPostageConfig(e){var o=Object(n.a)({},m,{fail:!0}),{displayConfig:t={}}=e,{postageModel:s}=this.ctx.data,{config:a}=s,{promotionThresholds:r}=t;return a&&!a.fail?Promise.resolve(a):r?i.a.getPostageConfigList().catch(()=>o):Promise.resolve(o)},initPostageModel(e){var{displayConfig:o={}}=e,{promotionThresholds:t=[]}=o,s=(null==t?void 0:t[0])||{lackValue:0,meet:!0,meetType:1};this.getPostageConfig(e).then(e=>{this.processPostageModel(Object(n.a)({config:e},s,{originLackValue:s.lackValue}))})},calcByFrontend(e){var o=Object(l.a)(e,this.ctx.data.postageModel);this.processPostageModel(o),this.ctx.process.invoke("mutateState",o=>{o.postageTool.selected=e})},resetPostageTool(){this.ctx.process.invoke("mutateState",e=>{e.postageTool.selected={}})},savePostageTool(e){this.ctx.process.invoke("mutateState",o=>{var{order:t,postageTool:n}=o,s=t.items||[],a=Object.keys(n.selected);for(var r of s){var c=n.selected[r.skuId];if(c&&JSON.stringify(c.propertyIds||[])===JSON.stringify(r.propertyIds||[])&&!r.present&&r.activityType!==g){r.num+=c.num,c.itemMessage&&(r.itemMessage=c.itemMessage);var u=a.indexOf(r.skuId);a.splice(u,1)}}a.length>0?i.a.queryOrderPreparation({bookKey:this.bookKey}).then(e=>e.cacheItems).catch(()=>[]).then(t=>{a.forEach(e=>{var o=n.selected[e],i=t.find(o=>{var{skuId:t}=o;return Number(t)===Number(e)});i&&(o.extensions=i.extensions),s.push(o)}),o.postageTool.selected={},e()}):(o.postageTool.selected={},e())})},calcByBackend(e){var[o]=this.ctx.process.invoke("fetchPromotion",{skus:e}),t=Object.keys(e);o.then(o=>{if(this.fetchPromotionJSON===JSON.stringify(e)){var{displayConfig:s={},tradeConfirmation:i}=o,{orderItems:a,unavailableItems:r}=i,{promotionThresholds:c=[]}=s,u=(null==c?void 0:c[0])||{lackValue:0,meet:!0},l=a.map(o=>({quota:o.quotaNum,price:o.payPrice,quotaUsed:o.buyedNum,stockNum:o.stockNum,goodsId:o.goodsId,skuId:o.skuId,postageToolNum:e[o.skuId]?e[o.skuId].num:0}));if(this.ctx.event.emit("postagetool:limitInfo",l),r&&r.length>0){var d=r.filter(e=>t.indexOf(""+e.skuId)>-1);this.ctx.event.emit("postagetool:unavailableItem",d)}this.processPostageModel(Object(n.a)({},this.ctx.data.postageModel,u))}}).catch(e=>{Object(h.b)(e,{message:e.msg||"订单信息更新失败，请刷新重试"}),this.ctx.event.emit("postagetool:unavailableItem",t.map(e=>({skuId:e})))})},calcPostageMeetInfo(e){var{skus:o,isBackend:t=!0}=e;this.fetchPromotionJSON=JSON.stringify(o),this.calcByFrontend(o),t&&this.calcByBackendThrottle(o)},async setCouponModel(e){var o,{tradeConfirmation:t}=e,s=(null==t?void 0:t.coupons)||[],i=(null==t?void 0:t.deliveryCoupons)||[],a=(null==t?void 0:t.unavailableCoupons)||[],c=(null==t?void 0:t.unavailableDeliveryCoupons)||[],u=(null==t?void 0:t.isCouponOverlyingOptimal)||!1,{bookKey:l}=this,d=[...s],{recommendedCoupons:p,lastActivities:h}=this.ctx.data.couponModel,v=d.filter(e=>e.choose),C=v[0]||{};if(this.ctx.data.order.newCouponProcess)o=null==C?void 0:C.id;else{o=this.getOldCouponChosenId(d);var y=Object(f.b)("CURRENT_CHOSEN_COUPON_FOR_OLD_COUPON_PROCESS")||{};o=(null==y?void 0:y.chosenId)||o}if(this.ctx.data.couponModel={chosenId:o||0,unavailableCoupons:a,availableCoupons:d,availableDeliveryCoupons:i,unavailableDeliveryCoupons:c,chosenCoupon:this.findCouponById(o,d),lastActivities:h},e.displayConfig.useExternalAsset){var m=await Object(r.a)(l),{coupon:g}=m,x=[],O=[];g&&g.length&&g.forEach(e=>{e.outer=1,e.startAt/=1e3,e.endAt/=1e3,(e.available?x:O).push(e)}),this.ctx.data.couponModel={chosenId:o,unavailableCoupons:[...a,...O],availableCoupons:[...d,...x],chosenCoupon:C,lastActivities:h}}if(d.some(e=>e.canOverlying)){var b=v.map(e=>e.id),P=p||[...v],I=this.getCouponRecommendStatus({isCouponOverlyingOptimal:u,oldRecommendedCoupons:p,recommendedCoupons:P,chosenCoupons:v});this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{chosenCoupons:v,chosenIds:b,recommendedCoupons:P,isRecommendedCoupons:I}),this.initOrderedChosenCouponList(v)}this.separateChosedCoupon(),this.judgeCouponExclusion(e)},separateChosedCoupon(){var{availableDeliveryCoupons:e}=this.ctx.data.couponModel,o=e.filter(e=>e.choose);this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{chosenDeliveryCoupons:o,chosenDeliveryCoupon:o[0]||{}})},setDeliveryCouponChosenIdProcess(e,o){if(-1===e)return o.chosenDeliveryCoupons=[];var{availableDeliveryCoupons:t,chosenDeliveryCoupons:n}=o,s=this.findCouponById(e,t),i=n.findIndex(o=>o.id===e);s&&i>-1?o.chosenDeliveryCoupons=[]:(o.chosenDeliveryCoupon=[s],o.chosenDeliveryCoupons=[s])},setCouponChosenIdProcess(e,o){var t,{couponModel:s,order:i}=this.ctx.data;if(e||(t=()=>Object(p.a)("已选择最佳优惠"),s.chosenCoupons=s.recommendedCoupons.filter(e=>{var{groupType:o}=e;return 16!==o})),16===o)return e?this.setDeliveryCouponChosenIdProcess(e,s):s.chosenDeliveryCoupons=s.recommendedCoupons.filter(e=>{var{groupType:o}=e;return 16===o}),this.ctx.event.emit("onCouponChange",t);var a=this.findCouponById(e,s.availableCoupons),r=Object(n.a)({},s,{chosenId:e,chosenCoupon:a});if(!i.newCouponProcess)return this.ctx.data.isInitCoupon=!1,this.ctx.data.couponModel=r,this.ctx.event.emit("onCouponChange"),void Object(v.g)("CURRENT_CHOSEN_COUPON_FOR_OLD_COUPON_PROCESS",r);if(s.chosenCoupons){var c,u,l,{chosenCoupons:d=[]}=s,h=d.findIndex(o=>o.id===e);if(e&&h<0){if(-1===e)d=[],this.initOrderedChosenCouponList(d,!1);else{var f=d.some(e=>e.canOverlying),C=a.canOverlying;d=f&&C?d.concat(a):[a],this.updateOrderChosenCouponList(a,!f||!C)}}else e?(d.splice(h,1),this.removeOrderChosenCouponList(e)):(d=s.recommendedCoupons.filter(e=>{var{groupType:o}=e;return 16!==o}),this.initOrderedChosenCouponList(s.recommendedCoupons,!1)),l=d[d.length-1],Object.assign(r,{chosenCoupon:l||{},chosenId:null==(u=l)?void 0:u.id});var y=null==(c=d)?void 0:c.map(e=>e.id);Object.assign(r,{chosenCoupons:d,chosenIds:y})}this.ctx.data.couponModel=r,this.ctx.event.emit("onCouponChange",t)},addCouponProcess(e){var{availableCoupons:o}=this.ctx.data.couponModel;o.push(e),this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{availableCoupons:[...o]}),this.ctx.event.emit("onCouponChange")},exchangeCouponPromise(e){var o,t,{state:s}=this.ctx.data,a={goods:s.goods.list.map((e,o)=>{var t,i,a,r=Object(n.a)({},Object(c.a)(e,["skuId","goodsId","goodsType","price","payPrice","num","groupIds","itemBizMarkCode"]),Object(c.a)(null!=(t=null==(i=s.order.ump)||null==(a=i.activities)?void 0:a[o])?t:{},["activityId","activityType","activityAlias"]));return Array.isArray(e.deliverOptions)&&e.deliverOptions.length&&(r.deliverTime=e.deliverTimes,r.periodNum=e.deliverOptions.length),r}),seller:s.order.seller,postage:s.pay.postage,userCouponCode:e.replace(/\s/g,""),extendScene:{LADDER_NUM:(null!=(o=null==(t=s.order.config)?void 0:t.ladderNum)?o:0).toString()}};return i.a.exchangeCoupon(a)},findCouponById:(e,o)=>(null==o?void 0:o.find(o=>o.id===e))||{},setRewardModel(e){var{tradeConfirmation:o}=e,t=null==o?void 0:o.umpSendPromotionInfo,{coupons:s=[],couponsCode:i=[],score:r=0}=t||{},c=[];s.length&&c.push({title:"送优惠券",desc:s.map(e=>e.couponText||"送"+e.num+"张"+e.condition+(e.discount>0?"打":"减")+e.valueDesc+e.unitDesc+"优惠券")}),r>0&&c.push({title:"送积分",desc:["送"+r+"积分"]}),i.length&&c.push({title:"送优惠码",desc:i.map(e=>e.couponText||"送"+e.num+"个"+e.condition+(e.discount>0?"打":"减")+e.valueDesc+e.unitDesc+"优惠码")});var u=((null==o?void 0:o.cashBackList)||[]).find(e=>e.cashBackType===a.CashBackType.Store);if(u){var l=null==u?void 0:u.typeId,d=(null==u?void 0:u.value)||0;c.push({title:this.getCashBackTitle(l),desc:["该笔订单每件预计可返现"+(d/100).toFixed(2)+"元"]})}this.ctx.data.rewardModel=c.map(e=>Object(n.a)({},e,{desc:e.desc.join(","),descList:e.desc}))},formatGoodsList:e=>(void 0===e&&(e=[]),e.map(e=>{try{var o=JSON.parse(e.sku).map(e=>e.v).join("，");e.skuStr=o}catch(e){}return e})),getCashBackTitle:e=>({[a.CashBackTypeId.CashBack]:"订单返储值金",[a.CashBackTypeId.Tuan]:"团购返储值金"})[e]||"返储值金",initOrderedChosenCouponList(e,o){var t=this.ctx.data.orderedChosenCoupons||[];this.ctx.data.orderedChosenCoupons=t.length&&o?t.filter(o=>e.find(e=>e.id===o)):e.map(e=>e.id)},updateOrderChosenCouponList(e,o){var t=this.ctx.data.orderedChosenCoupons||[];this.ctx.data.orderedChosenCoupons=o?[e.id]:t.concat(e.id)},removeOrderChosenCouponList(e){var o=this.ctx.data.orderedChosenCoupons||[];this.ctx.data.orderedChosenCoupons=-1===e?[]:o.filter(o=>o!==e)},judgeCouponExclusion(e){var o,t,{lastActivities:s}=this.ctx.data.couponModel,i=null!=(o=null==(t=e.tradeConfirmation)?void 0:t.activities)?o:[];s||(s=i),this.ctx.data.couponModel=Object(n.a)({},this.ctx.data.couponModel,{lastActivities:i})},getCouponRecommendStatus(e){var o,{isCouponOverlyingOptimal:t,recommendedCoupons:n,oldRecommendedCoupons:s,chosenCoupons:i}=e;return t?s?0===(null==(o=y()(n,i,(e,o)=>e.id===o.id))?void 0:o.length)?"recommend":"notRecommend":"recommend":"downgrade"},getOldCouponChosenId(e){var o,t,{isInitCoupon:n,pay:{realPay:s},couponModel:i}=this.ctx.data;return n?0===s?-1:null!=(o=e[0])&&o.value?null==(t=e[0])?void 0:t.id:-1:i.chosenId}},ud:!0},O=t("9ZMt");o.default=O.default.component(x)},PqlX:function(e,o){var t=Array.isArray;e.exports=t},SyCk:function(e,o,t){var n=t("RqPZ"),s=t("ckUF");e.exports=function(e){return null!=e&&s(e.length)&&!n(e)}},T9Ud:function(e,o){e.exports=function(e){return null!=e&&"object"==typeof e}},TsNJ:function(e,o){e.exports=function(e){return function(o){return e(o)}}},UgeB:function(e,o,t){var n=t("GI0s"),s=t("T9Ud");e.exports=function(e){return s(e)&&"[object Arguments]"==n(e)}},WKuG:function(e,o,t){var n=t("mzbm"),s=t("IqJI"),i=t("bim0"),a=t("nxZd"),r=t("mH3y"),c=i(function(e,o){var t=r(o);return a(t)&&(t=void 0),a(e)?n(e,s(o,1,a,!0),void 0,t):[]});e.exports=c},YaJL:function(e,o,t){var n=t("LSEb"),s=function(){try{var e=n(Object,"defineProperty");return e({},"",{}),e}catch(e){}}();e.exports=s},bim0:function(e,o,t){var n=t("yoW1"),s=t("B4Jh"),i=t("yqAG");e.exports=function(e,o){return i(s(e,o,n),e+"")}},ckUF:function(e,o){e.exports=function(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=9007199254740991}},"f/Xo":function(e,o){e.exports=function(e){return function(){return e}}},fRAL:function(e,o){e.exports=function(e,o,t){switch(t.length){case 0:return e.call(o);case 1:return e.call(o,t[0]);case 2:return e.call(o,t[0],t[1]);case 3:return e.call(o,t[0],t[1],t[2]);}return e.apply(o,t)}},gwRl:function(e,o){e.exports=function(e,o){for(var t=-1,n=o.length,s=e.length;++t<n;)e[s+t]=o[t];return e}},kUIa:function(e,o,t){o.__esModule=!0},lLPU:function(e,o,t){var n=t("f/Xo"),s=t("YaJL"),i=t("yoW1"),a=s?function(e,o){return s(e,"toString",{configurable:!0,enumerable:!1,value:n(o),writable:!0})}:i;e.exports=a},lYsT:function(e,o,t){var n=t("UgeB"),s=t("T9Ud"),i=Object.prototype,a=i.hasOwnProperty,r=i.propertyIsEnumerable,c=n(function(){return arguments}())?n:function(e){return s(e)&&a.call(e,"callee")&&!r.call(e,"callee")};e.exports=c},m8h5:function(e,o,t){o.__esModule=!0},mH3y:function(e,o){e.exports=function(e){var o=null==e?0:e.length;return o?e[o-1]:void 0}},mzbm:function(e,o,t){var n=t("GE03"),s=t("l3+0"),i=t("BAZ7"),a=t("NmMy"),r=t("TsNJ"),c=t("+165");e.exports=function(e,o,t,u){var l=-1,d=s,p=!0,h=e.length,v=[],f=o.length;if(!h)return v;t&&(o=a(o,r(t))),u?(d=i,p=!1):o.length>=200&&(d=c,p=!1,o=new n(o));e:for(;++l<h;){var C=e[l],y=null==t?C:t(C);if(C=u||0!==C?C:0,p&&y==y){for(var m=f;m--;)if(o[m]===y)continue e;v.push(C)}else d(o,y,u)||v.push(C)}return v}},nxZd:function(e,o,t){var n=t("SyCk"),s=t("T9Ud");e.exports=function(e){return s(e)&&n(e)}},qt7L:function(e,o,t){o.__esModule=!0},skK2:function(e,o,t){o.__esModule=!0,o.CashBackTypeId=o.CashBackType=void 0,function(e){e[e.Store=2]="Store"}(o.CashBackType||(o.CashBackType={})),function(e){e[e.Tuan=2]="Tuan",e[e.CashBack=203]="CashBack"}(o.CashBackTypeId||(o.CashBackTypeId={}))},u7St:function(e,o){var t=Date.now;e.exports=function(e){var o=0,n=0;return function(){var s=t(),i=16-(s-n);if(n=s,i>0){if(++o>=800)return arguments[0]}else o=0;return e.apply(void 0,arguments)}}},wH4f:function(e,o,t){var n,s,i;o.__esModule=!0,o.initGrouponModel=o.ExpressType=o.grouponMemberReceiveConfig=o.grouponOptionalReceiveConfig=o.GrouponReceive=o.initGroupData=void 0,o.initGroupData={isGroupon:!1,isHeader:!1,isChecked:!1,receiveState:1,groupHeader:{}},function(e){e[e.ForbidReceive=0]="ForbidReceive",e[e.OptionalReceive=1]="OptionalReceive",e[e.ForceReceive=2]="ForceReceive"}(i=o.GrouponReceive||(o.GrouponReceive={})),o.grouponOptionalReceiveConfig=((n={})[i.OptionalReceive]={headerTitle:"若团员选择团长代收，团员商品将发货给你（为确保及时收取包裹，团长的收货信息将会展示给团员）",popContent:"团员可选择包裹由团长代收，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团员可及时联系团长领取包裹，团长的手机号将会展示给团员。"},n[i.ForceReceive]={headerTitle:"所有团员购买的商品都由团长代收（为确保及时收取包裹，团长的收货信息将会展示给团员）",popContent:"该团由团长代收包裹，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团员可及时联系团长领取包裹，团长的手机号将会展示给团员。"},n),o.grouponMemberReceiveConfig=((s={})[i.OptionalReceive]={headerTitle:"团长代收包裹（为确保团长及时分发包裹，手机号会展示给团长）",popContent:"团员可选择包裹由团长代收，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团长可及时联系团员分发包裹，团员的手机号将会展示给团长。"},s[i.ForceReceive]={headerTitle:"该团由团长代收包裹（为确保团长及时分发包裹，手机号会展示给团长）",popContent:"该团由团长代收包裹，可免除团员邮费。团长收货后会分发给团员，团员也可向团长领取。\n\n为保证团长可及时联系团员分发包裹，团员的手机号将会展示给团长。"},s),function(e){e.EXPRESS="express"}(o.ExpressType||(o.ExpressType={})),o.initGrouponModel={textConfig:{headerTitle:"",popContent:""},isGroupon:!1,expressType:"",showGroupHeader:!1,showGrouponMember:!1,receiveByGroupHeader:!1,grouponOptionalReceive:!1,isChecked:!1,headerInfo:{},receiveState:i.ForbidReceive,isHeader:!1,originGrouponData:{}}},yoW1:function(e,o){e.exports=function(e){return e}},yqAG:function(e,o,t){var n=t("lLPU"),s=t("u7St")(n);e.exports=s}})); 
 			}); 	require("packages/goods/rt/ext-tee-wsc-ump-trade-buy-ump-data-local/rt/Widget.js");
 		__wxRoute = 'packages/goods/rt/external-modules-local/403e9dd0';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/external-modules-local/403e9dd0.js';	define("packages/goods/rt/external-modules-local/403e9dd0.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u1Cy",Object.assign({},require("~/v.js").modules,{u1Cy:function(e,r,t){t.r(r);var a=t("882d"),i=t("KEq0"),s=t.n(i),d={props:{images:Array,disablePreview:{type:Boolean,default:!1}},computed:{formatedImages(){return this.images.map(e=>s()(e,"!300x0.jpg"))}},methods:{preview(e){if(this.disablePreview)this.$emit("click-on-disabled");else{var{index:r}=e.target.dataset;(r||0===r)&&Object(a.d)({current:+r,urls:this.images.map(e=>s()(e,"!730x0.jpg"))})}}},ud:!0},u=t("9ZMt");r.default=u.default.component(d)}})); 
 			}); 	require("packages/goods/rt/external-modules-local/403e9dd0.js");
 		__wxRoute = 'packages/goods/rt/external-modules-local/7bdf26e6';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/external-modules-local/7bdf26e6.js';	define("packages/goods/rt/external-modules-local/7bdf26e6.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RGiU",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RGiU:function(t,n,e){e.r(n);var i=e("9ZMt"),s=e("gBZH"),a=e("bAmA"),o=e.n(a),r=["mobile","nicknameAndAvatar"],h=t=>Array.isArray(t)&&t.length>0,u={name:"goods-big-btn",props:{btn:Object,kdtId:Number,first:Boolean,last:Boolean,disabled:Boolean,hasWxUnionId:Boolean},computed:{noNeedUnionScene(){var t=[s.a.ADD_CART,s.a.NORMAL_BUY].includes(this.btn.accountUnionScene);return"qq"===i.default.getEnv()&&t},authTypeList(){var t;return this.noNeedUnionScene?[]:!1===this.hasWxUnionId?h(this.btn.authTypeList)?o()(["nicknameAndAvatar","mobile"].concat(this.shopMobileAuth||[])):["nicknameAndAvatar","mobile"]:null!=(t=this.btn)&&t.isHaitaoForbiden?["mobile"]:h(this.btn.authTypeList)?this.btn.authTypeList:this.btn.needSkuPop&&!this.btn.isSkuDirectOrder||this.authScene?[]:r},authScene(){var t,{accountUnionScene:n,submitAction:e}=this.btn;return"ORDER_SECKILL"===e?n:this.btn.needSkuPop&&!this.btn.isSkuDirectOrder||this.noNeedUnionScene||(this.btn.authTypeList||[]).length>0||null!=(t=this.btn)&&t.isHaitaoForbiden?"":n||""},isUnRenderAuth(){var t;return!this.authScene&&0===(null==(t=this.authTypeList)?void 0:t.length)}},methods:{handleBigButtonClick(){this.$emit("btn-click",this.btn)}},ud:!0};n.default=i.default.component(u)}})); 
 			}); 	require("packages/goods/rt/external-modules-local/7bdf26e6.js");
 		__wxRoute = 'packages/goods/rt/external-modules-local/c9b7702f';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/external-modules-local/c9b7702f.js';	define("packages/goods/rt/external-modules-local/c9b7702f.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5Zsc",Object.assign({},require("~/v.js").modules,{"5Zsc":function(e,r,t){t.r(r);var n={name:"ReviewItemContent",props:{content:String,skuDesc:String,images:Array,disablePreview:{type:Boolean,default:!0}},ud:!0},s=t("9ZMt");r.default=s.default.component(n)}})); 
 			}); 	require("packages/goods/rt/external-modules-local/c9b7702f.js");
 		__wxRoute = 'packages/goods/rt/external-modules-local/ecffd3c0';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/external-modules-local/ecffd3c0.js';	define("packages/goods/rt/external-modules-local/ecffd3c0.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XdGP",Object.assign({},require("~/v.js").modules,{XdGP:function(t,e,s){s.r(e);var i=s("9ZMt"),o=i.default.getEnv(),l="ant"===o,a="web"===o,n=0,r=1,u=2,d={name:"goods-video",props:{height:String,width:String,cover:String,src:String,isFullscreen:Boolean,suspended:Boolean,playIconUrl:{type:String,default:"https://img01.yzcdn.cn/public_files/50015c88d9f311bde6a52563be1a1b05.png!small.png"},isShowControl:{type:Boolean,default:!1},isSupportBgToggle:{type:Boolean,default:!0},isShowPlayIcon:{type:Boolean,default:!0},loop:{type:Boolean,default:!1},isShowFullToggle:{type:Boolean,default:!0},isShowPlayToggle:{type:Boolean,default:!1},enableProgressGesture:{type:Boolean,default:!0},controlsStyle:{type:String,default:""},videoStyle:{type:String,default:""},showTime:{type:Boolean,default:!0},isShowToggle:{type:Boolean,default:!0}},externalClasses:["controls-class","play-icon-class","slider-btn-class","video-class"],data:()=>({status:n,lastStatus:n,showControls:!1,currentTime:0,firstNoRealPlaying:!0,duration:0,muted:!0}),computed:{playIcon(){return"url("+this.playIconUrl+")"},isStop(){return this.status===n},isPlaying(){return this.status===r},isShowCover(){return this.isStop||this.firstNoRealPlaying&&0===this.currentTime}},watch:{status(t,e){this.lastStatus=e},suspended(t){t?this.pause():this.resume()}},mounted(){if(l){var t=i.default.$native.createVideoContext("imgVideo");this.videoComponent=t}else this.videoComponent=a?this.$refs.imgVideo.$el:this.$refs.imgVideo;this.$emit("video-ready")},detached(){this.clearAutoHideControlsTimer()},methods:{play(){var t;null==(t=this.videoComponent)||t.play()},pause(){var t;null==(t=this.videoComponent)||t.pause(),this.lastStatus=u},seek(t){var e;a?this.videoComponent.currentTime=t:null==(e=this.videoComponent)||null==e.seek||e.seek(t)},resume(){this.lastStatus===r&&this.play()},togglePlay(){this.isPlaying?this.pause():this.play()},toggleMuted(){this.muted=!this.muted},onPlay(){this.status=r,this.toggleControls(!0),this.$emit("video-play")},onPause(){this.status=u,this.toggleControls(!0,!1),this.$emit("video-pause")},onEnded(){null!=this&&this.loop||(this.status=n,this.toggleControls(!0,!1),this.$emit("video-end"))},onSeek(t){var e=this.duration*t/100;this.seek(e),this.$emit("video-seek",t)},onTimeUpdate(t){var{currentTime:e=0,duration:s=0}=t.detail||t.target||{};this.firstNoRealPlaying&&0!==e&&(this.firstNoRealPlaying=!1),this.currentTime=e,this.duration=s,this.$emit("time-update",t)},toggleControls(t,e){void 0===t&&(t=!0),void 0===e&&(e=!0),this.showControls=t,e?this.runAutoHideControlsTimer():this.clearAutoHideControlsTimer()},clearAutoHideControlsTimer(){clearTimeout(this.$_autoHideTimer)},runAutoHideControlsTimer(){this.isPlaying&&(this.clearAutoHideControlsTimer(),this.$_autoHideTimer=setTimeout(()=>{this.showControls=!1},2e3))}},ud:!0};e.default=i.default.component(d)}})); 
 			}); 	require("packages/goods/rt/external-modules-local/ecffd3c0.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.js';	define("packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZU1S",Object.assign({},require("~/v.js").modules,{ZU1S:function(t,e,s){s.r(e);var a=s("Fcif"),r=s("YeA1"),i=s("vgcL"),c=s("US/N"),n=s("ONqW"),h=s("w2Y9"),l=s.n(h),u=s("mQXz"),d=s.n(u),o=t=>{var e=d()(Object(a.a)({},t,{path:t.url}),"url");return Object(c.default)(e)},b=[],g={props:{needBindRelation:{type:Boolean,default:!0},sst:Number},data:()=>({shareData:{}}),created(){this.initData()},methods:{logProcess(){(4!==b.length||b.find(t=>t.includes("Err")))&&Object(n.a)().log({et:"custom",ei:"salesman_share_err",en:"分销员业务异常",params:{processLog:b}})},initSalesmanBiz(){(b=[]).push("initSalesmanBiz");try{this.ctx.env.getQueryAsync().then(t=>{b.push("getQueryAsync");var e,s="";try{var a=getApp(),{yzUserId:r}=a.getToken()||{};s=r}catch(t){b.push(("getUserIdErr "+t).slice(0,100))}try{var{route:c}=this.ctx.env,h=l.a.add(c,t),u=Object(n.a)().getLogParams();e={sst:this.sst,gst:Object(i.g)(this.sst),sourceUrl:h},Object(i.f)({request:o,logParams:u,userId:s,url:h})}catch(t){b.push((""+t).slice(0,100))}if(this.needBindRelation)try{b.push("bindSalesman"),Object(i.a)(e)}catch(t){b.push("bindSalesmanErr")}try{b.push("getSalesman"),Object(i.b)({},(t,e)=>{t||(this.shareData=e,this.ctx.event.emit("share:query",Object(i.d)(this.ctx.data.kdtId)))})}catch(t){b.push("getSalesmanErr")}this.logProcess()})}catch(t){this.logProcess()}},initData(){Object(r.e)(this,{setShareInfo:t=>{if(!this.shareData.seller)return t;var e={shareInfo:{link:t.path,title:t.title},kdtId:this.ctx.data.kdtId},s=Object(i.c)(e);return s=d()(Object(a.a)({},s,{path:s.link}),"link"),Object(a.a)({},t,s)}}),Object(r.b)(this,{kdtId:()=>{this.initSalesmanBiz()}})}},ud:!0},p=s("9ZMt");e.default=p.default.component(g)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rAQW",Object.assign({},require("~/v.js").modules,{rAQW:function(t,e,r){r.r(e);var o={name:"coupon-list-popup-bottom",props:{firstBtnText:{type:String,default:"不使用优惠券"},secondBtnText:{type:String,default:"确定"}},methods:{onClear(){this.$emit("clear")},onClose(){this.$emit("close")}},ud:!0},s=r("9ZMt");e.default=s.default.component(o)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/rt/CouponListPopupBottom.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IALM",Object.assign({},require("~/v.js").modules,{IALM:function(e,o,t){t.r(o);var s=t("YeA1"),r={props:{customClass:String,customStyle:String,notUseDialog:Boolean},data:()=>({pay:{},shop:{},showList:!1,themeColors:{},themeCSS:""}),computed:{value(){var e,o=(null==(e=this.pay)?void 0:e.orderPromotions)||[],t=o.reduce((e,o)=>e+o.decrease,0);return t?"-￥ "+(t/100).toFixed(2):o.map(e=>e.name).slice(0,3).join("，")},orderPromotions(){var e;return(null==(e=this.pay)?void 0:e.orderPromotions)||[]}},created(){Object(s.b)(this,["pay","shop","themeColors","themeCSS"])},methods:{onClose(){this.showList=!1},onClick(){this.$emit("showActivityList"),this.showList=!0}},ud:!0},i=t("9ZMt");o.default=i.default.component(r)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-cell/rt/index.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AlL+",Object.assign({},require("~/v.js").modules,{"AlL+":function(e,t,r){r.r(t);var i=r("Fcif"),s={props:{show:Boolean,activities:{type:Array,default:()=>[]},customStyle:String,overlayStyle:String,themeColors:{type:Object,default:()=>({})}},computed:{formattedActs(){return(this.activities||[]).map(e=>Object(i.a)({},e,{priceText:this.price(e.decrease)}))},decreaseTotal(){var e=(this.activities||[]).reduce(function(e,t){return e+t.decrease},0);return this.price(e)}},methods:{onClose(){this.$emit("close")},price:e=>(e/=100).toFixed(2)},ud:!0},c=r("9ZMt");t.default=c.default.component(s)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/activity-dialog/rt/index.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("j6BT",Object.assign({},require("~/v.js").modules,{j6BT:function(o,t,e){e.r(t);var s={props:{useCustomTitleSlot:Boolean,customTitle:String,allCoupons:Array,chosenCoupon:Object,chosenCoupons:Array,isRecommendedCoupons:Array,newCouponValue:String,isShow:Boolean,tagBackgroundColor:String,themeColors:Object,showCouponGroupType:Number,customClass:String},data:()=>({isTTVerifyRetailScene:!1}),computed:{title(){return this.useCustomTitleSlot?"":this.customTitle||"优惠券"},titleWidth(){return this.useCustomTitleSlot?"":this.customTitleWidth||(this.chosenCoupons.length>1?"150px":"75px")}},created(){},methods:{showCouponList(){this.isTTVerifyRetailScene||this.$emit("onShowCouponList",this.showCouponGroupType)}},ud:!0},i=e("9ZMt");t.default=i.default.component(s)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-cell/rt/index.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ho0W",Object.assign({},require("~/v.js").modules,{ho0W:function(e,t,o){o.r(t);var n=o("KrsW"),s=o("mztD"),i={mixins:[n.b.externalClassesMixin(["custom-class","list-class"])],props:{closeButtonText:String,showCouponListGroupType:String,inputPlaceholder:{type:String,default:"请输入优惠码"},enabledTitle:{type:String,default:"可用"},disabledTitle:{type:String,default:"不可用"},exchangeButtonText:{type:String,default:"兑换"},exchangeMinLength:{type:Number,default:1},chosenCoupons:{type:Array,default:()=>[]},canCouponOverlying:{type:Boolean,default:!1},isRecommendedCoupons:{type:String,default:"recommend"},coupons:{type:Array,default:()=>[]},disabledCoupons:{type:Array,default:()=>[]},showExchangeBar:{type:Boolean,default:!0},showCloseButton:{type:Boolean,default:!0},showCount:{type:Boolean,default:!0},currency:{type:String,default:"¥"},emptyImage:{type:String,default:Object(s.a)("vant/coupon-empty.png")},themeColor:String,themeColors:{type:Object,default:()=>({})},isInCouponOverWhitelist:Boolean},data:()=>({currentCode:"",exchangeButtonDisabled:!1,isValid:!1,btnCustomStyle:"color: var(--main-text, #fff); background: var(--main-bg, #323233); border: 1px solid var(--main-bg, #323233)"}),computed:{showExtraDelivery(){return 16===this.showCouponListGroupType},totalDiscount(){return(this.chosenCoupons.reduce((e,t)=>e+t.value,0)/100).toFixed(2)},enabledTitleStr(){var e=this.showCount?"("+this.coupons.length+")":"";return this.enabledTitle+e},tabListCls(){var e=[this.listClass,"t-coupon-list__list"];return this.showCloseButton&&e.push("t-coupon-list__list--with-bottom"),e},isExchangeButtonDisabled(){return this.exchangeButtonLoading||!this.isValid},chosenCouponsTips(){var{length:e}=this.chosenCoupons;return"recommend"===this.isRecommendedCoupons?"已选中最佳优惠券"+e+"张":"你已选中"+e+"张"}},watch:{code(e){this.currentCode=e,this.setIsValid()}},methods:{inInputCode(e){void 0===e&&(e={}),this.currentCode=e.value,this.setIsValid()},setIsValid(){var{currentCode:e}=this;this.isValid=!!e&&e.length>=this.exchangeMinLength},onClickExchangeButton(){this.isExchangeButtonDisabled||(this.$emit("exchange",this.currentCode),this.code||(this.currentCode=""))},onClickCloseBtn(){this.onChangeCoupon(-1)},onChangeCoupon(e){this.$emit("change",e)},onInputClear(){this.code="",this.currentCode="",this.setIsValid()},onTabResize(){this.$refs.tabs&&this.$refs.tabs.resize()},onClickRecommend(){this.onChangeCoupon()}},ud:!0},a=o("9ZMt");t.default=a.default.component(i)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-container/rt/index.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LdK1",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{LdK1:function(o,e,n){n.r(e);var r=n("87Y/"),t=n.n(r),i=n("KBNx"),s={props:{coupon:Object,chosenCoupons:Array,disabled:Boolean,currency:{type:String,default:"¥"},color:String,priceColor:String,canCheck:{type:Boolean,default:!0},needNum:{type:Boolean,default:!1},noClick:{type:Boolean,default:!1}},computed:{chosen(){var o;return!(null==(o=this.chosenCoupons)||!o.find(o=>o.id===this.coupon.id))},canChosenCouponsOverlying(){return this.chosenCoupons.some(o=>o.canOverlying)},getChosenStatus(){var o;return!(null==(o=this.chosenCoupons)||!o.find(o=>o.id===this.coupon.id))},cornerTag(){var{length:o}=this.chosenCoupons;return this.canChosenCouponsOverlying&&o<3&&this.coupon.canOverlying&&!this.chosen?"可叠加":""},extraDescription(){return!this.canChosenCouponsOverlying||this.coupon.canOverlying||this.chosen?"":"此券暂不可和已勾选的券叠加"},validPeriod(){var o,{coupon:e}=this;return e?(null==(o=e.extraInfo)?void 0:o.validPeriodCopywriting)||Object(i.b)(e.startAt)+" - "+Object(i.b)(e.endAt):""},couponLabel(){var{extraInfo:o={}}=this.coupon||{},{externalPlatformType:e=""}=o,n=i.a[e];return{hasLabel:e&&n,label:n}},overlayingTagStyle(){return"color: "+this.color+"; border-color: "+this.color},isYuanUnit(){return"元"===this.coupon.unitDesc},showDecimal(){return this.coupon.valueDesc.includes(".")&&+this.coupon.valueDesc.split(".")[0]},couponPriceDecimal(){return this.coupon.valueDesc.split(".")},couponLabelStyle(){return"color: "+this.priceColor+"; background-color: "+this.priceColor+"38"},vts(){return"color: "+this.color+"; background-color: "+t()(this.color,.1)}},methods:{onClick(){this.$emit("onChange",this.coupon.id)}},ud:!0},c=n("9ZMt");e.default=c.default.component(s)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-item/rt/index.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ESqw",Object.assign({},require("~/v.js").modules,{ESqw:function(t,e,i){i.r(e);var o={props:{show:{type:Boolean,default:!1},title:String,showClose:Boolean,scroll:{type:Boolean,default:!0},closeOnConfirm:{type:Boolean,default:!0},useBottomSlot:Boolean,buttonText:String,themeColors:Object,customStyle:String,overlayStyle:String},data:()=>({initialShow:!1,string:""}),watch:{show(t){t?(!this.initialShow&&(this.initialShow=!0),this.displayTimer&&clearTimeout(this.displayTimer)):this.displayTimer=setTimeout(()=>{this.initialShow=!1},600)}},methods:{onClose(){this.$emit("close")},onConfirm(){this.$emit("confirm")}},ud:!0},s=i("9ZMt");e.default=s.default.component(o)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/ActionSheet.js");
 		__wxRoute = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.js';	define("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cTUF",Object.assign({},require("~/v.js").modules,{cTUF:function(o,e,s){s.r(e);var t=s("AGZf"),n=s("YeA1"),i=s("taYb"),h={props:{customStyle:String,buttonStyle:String,overlayStyle:String},data:()=>({show:!1,couponModel:{},exchangeButtonText:"兑换",exchanging:!1,themeColors:{},lastCouponList:[],isInCouponOverWhitelist:!1,showCouponListGroupType:0}),computed:{chosenCoupon(){return 16===this.showCouponListGroupType?this.couponModel.chosenDeliveryCoupon||{}:this.couponModel.chosenCoupon||{}},chosenCoupons(){var{length:o}=Object.keys(this.chosenCoupon);return 16===this.showCouponListGroupType?this.couponModel.chosenDeliveryCoupons:this.couponModel.chosenCoupons||o&&[this.chosenCoupon]||[]},isRecommendedCoupons(){var o;return null!=(o=this.couponModel.isRecommendedCoupons)?o:"recommend"},availableCoupons(){return 16===this.showCouponListGroupType?this.couponModel.availableDeliveryCoupons||[]:this.couponModel.availableCoupons||[]},unavailableCoupons(){return 16===this.showCouponListGroupType?this.couponModel.unavailableDeliveryCoupons||[]:this.couponModel.unavailableCoupons||[]},chosenCouponIndex(){return this.chosenCoupon.id||this.couponModel.chosenId}},watch:{show(){this.tabResize()}},created(){Object(n.b)(this,["couponModel","themeColors","isInCouponOverWhitelist"]),Object(n.d)(this,{showCouponList:o=>{this.showCouponListGroupType=o,this.show=!0}}),this.ctx.process.define("toggleCouponListPopup",this.toggleCouponListPopup.bind(this))},methods:{onClose(){this.show=!1,this.handleMetuxToast(),this.$emit("close")},toggleCouponListPopup(o){this.show=o},onChange(o){this.ctx.logger.log({et:"custom",ei:"trade_buy_set_coupon",en:"切换优惠券",pt:"trade",params:{desc:JSON.stringify(o)}}),this.ctx.process.invoke("setCouponChosenIdProcess",o,this.showCouponListGroupType),16!==this.showCouponListGroupType?this.lastCouponList=this.couponModel.availableCoupons||[]:this.lastCouponList=this.couponModel.availableDeliveryCoupons||[]},exchangeCoupon(o){var[e]=this.ctx.process.invoke("exchangeCouponPromise",o);e.then(o=>{var e=i.a.toCamelCase(o);this.availableCoupons.some(o=>o.id===e.id)?Object(t.a)("该优惠码你已经拥有，已为你自动选中～"):(this.ctx.process.invoke("addCouponProcess",e),Object(t.a)("兑换成功")),this.couponModel.chosenId!==e.id&&(this.lastCouponList=this.couponModel.availableCoupons||[],this.ctx.process.invoke("setCouponChosenIdProcess",e.id)),this.finishExchange()}).catch(o=>{Object(t.a)(o.msg||"兑换失败"),this.finishExchange()})},onExchange(o){this.exchanging||(this.exchanging=!0,this.exchangeButtonText="验证中...",this.exchangeCoupon(o))},finishExchange(){this.exchanging=!1,this.exchangeButtonText="兑换",this.$refs.couponContainer.onInputClear()},onClear(){this.onChange(-1),this.onClose()},tabResize(){var o,e;null!=(o=this.$refs)&&null!=(e=o.couponContainer)&&e.onTabResize&&setTimeout(()=>{this.$refs.couponContainer.onTabResize()},100)},handleMetuxToast(){var o=this.lastCouponList.find(o=>o.id===this.chosenCouponIndex);if(o){var{metuxPromotions:e=[]}=o;e.length>0&&(Object(t.a)("该优惠券与部分活动不可叠加使用"),o.metuxPromotions=[])}}},ud:!0},u=s("9ZMt");e.default=u.default.component(h)}})); 
 			}); 	require("packages/goods/rt/wsc-tee-trade-trade-buy-ump-block-local/widgets/coupon-list/rt/index.js");
 		__wxRoute = 'packages/goods/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/detail/index.js';	define("packages/goods/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bGVb",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{TXJJ:function(r,e){},bGVb:function(r,e,s){s.r(e);s("ZV32"),s("dIhB")}})); 
 			}); 	require("packages/goods/detail/index.js");
 		__wxRoute = 'packages/goods/cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/cart/index.js';	define("packages/goods/cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KqQS",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{KqQS:function(r,e,s){s.r(e);s("O1KF"),s("DFp3")},TXJJ:function(r,e){}})); 
 			}); 	require("packages/goods/cart/index.js");
 		__wxRoute = 'packages/goods/groupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/groupon/index.js';	define("packages/goods/groupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rOji",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{TXJJ:function(r,e){},rOji:function(r,e,i){i.r(e);i("GaBI"),i("Tbg+")}})); 
 			}); 	require("packages/goods/groupon/index.js");
 		__wxRoute = 'packages/goods/help-cut/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/help-cut/index.js';	define("packages/goods/help-cut/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("w89v",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{TXJJ:function(r,e){},w89v:function(r,e,s){s.r(e);s("ef5a"),s("6hcc")}})); 
 			}); 	require("packages/goods/help-cut/index.js");
 		__wxRoute = 'packages/goods/lucky-draw-group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/lucky-draw-group/index.js';	define("packages/goods/lucky-draw-group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ojzg",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{TXJJ:function(r,e){},ojzg:function(r,e,s){s.r(e);s("VKNT"),s("yoTQ")}})); 
 			}); 	require("packages/goods/lucky-draw-group/index.js");
 		__wxRoute = 'packages/goods/points/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/points/index.js';	define("packages/goods/points/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yVV9",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{TXJJ:function(r,e){},yVV9:function(r,e,u){u.r(e);u("LqPK"),u("Vu4A")}})); 
 			}); 	require("packages/goods/points/index.js");
 		__wxRoute = 'packages/goods/present/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/present/index.js';	define("packages/goods/present/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SnBA",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{SnBA:function(r,e,s){s.r(e);s("zQXv"),s("vzc2")},TXJJ:function(r,e){}})); 
 			}); 	require("packages/goods/present/index.js");
 		__wxRoute = 'packages/goods/tuan/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/tuan/index.js';	define("packages/goods/tuan/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("abW4",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{TXJJ:function(r,e){},abW4:function(r,e,s){s.r(e);s("dBax"),s("9daf")}})); 
 			}); 	require("packages/goods/tuan/index.js");
 		__wxRoute = 'packages/goods/seckill/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/seckill/index.js';	define("packages/goods/seckill/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u4oX",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{TXJJ:function(r,e){},u4oX:function(r,e,u){u.r(e);u("AB4f"),u("xAAZ")}})); 
 			}); 	require("packages/goods/seckill/index.js");
 		__wxRoute = 'packages/goods/seckill/end';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/seckill/end.js';	define("packages/goods/seckill/end.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("O4n1",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{O4n1:function(r,e,s){s.r(e);s("0mRD"),s("tWg6")},TXJJ:function(r,e){}})); 
 			}); 	require("packages/goods/seckill/end.js");
 		__wxRoute = 'packages/goods/share/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods/share/index.js';	define("packages/goods/share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("BqvT",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+Y/m":function(n,t){},"/vm6":function(n,t){},"0F3T":function(n,t){},"0guW":function(n,t){},"0pqf":function(n,t){},"1IZP":function(n,t){},"1tb9":function(n,t,i){i.d(t,"a",function(){return r});var u=i("EW2j"),c=i.n(u),o=i("Go4Y"),f=i.n(o);class r{constructor(n){this.ctx=n.ctx}}r.widgets={Widget:c(),CombineGoodsPlaceholder:f()}},"24it":function(n,t){},"2m3T":function(n,t){},"3lAQ":function(n,t){},"3v4F":function(n,t){},"4E5m":function(n,t){},"4KEG":function(n,t){},"4oC7":function(n,t){},"54i4":function(n,t){},"6UPt":function(n,t){},"6iAT":function(n,t){},"6rQq":function(n,t){},"72JW":function(n,t){},"7bM2":function(n,t){},"87nt":function(n,t){},"95vq":function(n,t){},"9NdL":function(n,t,i){i.d(t,"a",function(){return v});var u=i("54i4"),c=i.n(u),o=i("cSsH"),f=i.n(o),r=i("6UPt"),e=i.n(r),s=i("Rb7n"),a=i.n(s),d=i("72JW"),l=i.n(d),m=i("zhN1"),p=i.n(m);class v{constructor(n){this.ctx=n.ctx}}v.widgets={OrderPopExtra:c.a,OrderBlock:f.a,SkuOrderContactInfo:e.a,SkuOrderPayBtn:a.a,SkuOrderInfo:l.a,SkuOrderPopup:p.a},v.lambdas={getHashQuery:()=>{}}},A576:function(n,t){},ABDU:function(n,t){},BfBv:function(n,t){},BqvT:function(n,t,i){i.r(t);i("3NaZ"),i("9rs0")},DBeL:function(n,t){},DLGB:function(n,t){},DzX8:function(n,t){},EW2j:function(n,t){},EYwr:function(n,t){},F0jR:function(n,t){},F2Vs:function(n,t){},"G/PM":function(n,t){},Go4Y:function(n,t){},Hkr4:function(n,t){},HrZH:function(n,t){},I5NY:function(n,t){},I6uD:function(n,t){},I7xJ:function(n,t){},JRTG:function(n,t){},JaXs:function(n,t){},Mrej:function(n,t){},MytQ:function(n,t){},NPQ0:function(n,t){},"OYJ/":function(n,t){},OhE7:function(n,t){},P3QV:function(n,t){},Qqcz:function(n,t){},Qy44:function(n,t){},RL9e:function(n,t){},Rb7n:function(n,t){},RmQ0:function(n,t){},SXMd:function(n,t){},SlE4:function(n,t){},TelA:function(n,t){},"U3++":function(n,t){},W1Ke:function(n,t,i){function u(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=[];return n.forEach(function(n){((null==n?void 0:n.propValueList)||[]).forEach(function(n){t.push(n.propValueName)})}),t.join("，")}i.d(t,"a",function(){return u})},WeUg:function(n,t){},XALw:function(n,t){},XKO5:function(n,t,i){function u(n){return /^\d+$/.test(""+n)}function c(n){var t,{share_from:i,card_type:c,img_ps:o}=n||{},[f,r]=(t=decodeURIComponent(o||""))&&"string"==typeof t?t.split("|").map(n=>n.split(",").filter(n=>u(n)).map(n=>+n)):[];return{share_from:i,card_type:u(c)?+c:void 0,img_process_types:f,img_process_sub_types:r}}i.d(t,"b",function(){return u}),i.d(t,"a",function(){return c})},YcT1:function(n,t){},a5jC:function(n,t){},byaO:function(n,t){},cSsH:function(n,t){},cxMM:function(n,t){},e0Ie:function(n,t){},e5Fe:function(n,t){},i9q0:function(n,t){},jS7c:function(n,t){},l5mb:function(n,t){},lIyG:function(n,t){},lOCs:function(n,t){},"nSh/":function(n,t){},oWIT:function(n,t){},q4as:function(n,t){},"qcL/":function(n,t){},rPml:function(n,t){},rQzi:function(n,t){},sXzY:function(n,t){},sqpL:function(n,t,i){i.d(t,"a",function(){return c});var u=i("W1Ke");function c(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=n.memberCardStartTime,i=n.memberCardEndTime;if(t&&i)return t+"-"+i;var c=n.sku,o=(c=Array.isArray(c)?c:c&&"string"==typeof c?JSON.parse(c):[]).filter(function(n){return n.v}).map(function(n){return n.v}).join(", "),f=Object(u.a)(n.properties);return[o,f].filter(function(n){return!!n}).join(", ")}},ucHI:function(n,t){},vMjE:function(n,t){},vVPF:function(n,t,i){i.d(t,"a",function(){return o});var u=i("I7xJ"),c=i.n(u);class o{constructor(n){this.ctx=n.ctx}}o.widgets={Main:c()}},vXaX:function(n,t){},wHg8:function(n,t){},xHas:function(n,t){},xd8J:function(n,t){},zhN1:function(n,t){}})); 
 			}); 	require("packages/goods/share/index.js");
 	