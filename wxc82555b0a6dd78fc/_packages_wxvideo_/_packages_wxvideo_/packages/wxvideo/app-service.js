/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx52=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx52:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx52 || [];
function gz$gwx52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_1)return __WXML_GLOBAL__.ops_cached.$gwx52_1
__WXML_GLOBAL__.ops_cached.$gwx52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_1);return __WXML_GLOBAL__.ops_cached.$gwx52_1
}
function gz$gwx52_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_2)return __WXML_GLOBAL__.ops_cached.$gwx52_2
__WXML_GLOBAL__.ops_cached.$gwx52_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[0])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_2);return __WXML_GLOBAL__.ops_cached.$gwx52_2
}
function gz$gwx52_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_3)return __WXML_GLOBAL__.ops_cached.$gwx52_3
__WXML_GLOBAL__.ops_cached.$gwx52_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'ump-tags-container'])
Z([[2,'>'],[[6],[[7],[3,'normalTags']],[3,'length']],[1,0]])
Z([[7],[3,'normalTags']])
Z([[6],[[7],[3,'colors']],[3,'tagBgColor']])
Z([3,'ump-tag'])
Z([[7],[3,'index']])
Z([1,true])
Z([[6],[[7],[3,'colors']],[3,'tagTextColor']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx52_3);return __WXML_GLOBAL__.ops_cached.$gwx52_3
}
function gz$gwx52_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_4)return __WXML_GLOBAL__.ops_cached.$gwx52_4
__WXML_GLOBAL__.ops_cached.$gwx52_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTitle']])
Z([[7],[3,'curTitleConfig']])
Z([3,'title'])
Z([3,'handleLoadMore'])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z([[7],[3,'isLoading']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyButtonType']])
Z([3,'recommend-list'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkType']])
Z([3,'goods-item-corner-mark'])
Z([3,'d'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'goodsMargin']])
Z([[7],[3,'heightStyle']])
Z([3,'cap-recommend'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageRatio']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'layout']])
Z([[7],[3,'recommendList']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'pageMargin']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showBuyButton']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showCornerMark']])
Z([[7],[3,'showLastSelfDefineItem']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSoldNum']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showUmpTags']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'sizeType']])
Z([1,2])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textAlignType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textStyleType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'umpTagsMaxCount']])
Z([3,'last-item-in-list'])
Z(z[39])
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[41])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_4);return __WXML_GLOBAL__.ops_cached.$gwx52_4
}
function gz$gwx52_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_5)return __WXML_GLOBAL__.ops_cached.$gwx52_5
__WXML_GLOBAL__.ops_cached.$gwx52_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx52_5);return __WXML_GLOBAL__.ops_cached.$gwx52_5
}
function gz$gwx52_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_6)return __WXML_GLOBAL__.ops_cached.$gwx52_6
__WXML_GLOBAL__.ops_cached.$gwx52_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowCoupon']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_6);return __WXML_GLOBAL__.ops_cached.$gwx52_6
}
function gz$gwx52_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_7)return __WXML_GLOBAL__.ops_cached.$gwx52_7
__WXML_GLOBAL__.ops_cached.$gwx52_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-color: #f2f3f5;padding-top: 1px;'])
Z([3,'coupon-container'])
Z([3,'jumpToShopClick'])
Z([3,'nav'])
Z([3,'#D8D8D8'])
Z([3,'arrow'])
Z([3,'18px'])
Z([[7],[3,'isShowCoupon']])
Z([3,'couponClick'])
Z([[7],[3,'info']])
Z([1,10])
Z([1,true])
Z([[7],[3,'isShowToast']])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_7);return __WXML_GLOBAL__.ops_cached.$gwx52_7
}
function gz$gwx52_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_8)return __WXML_GLOBAL__.ops_cached.$gwx52_8
__WXML_GLOBAL__.ops_cached.$gwx52_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'wscpage',[[7],[3,'wscpage']]])
Z([3,'wsc-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_8);return __WXML_GLOBAL__.ops_cached.$gwx52_8
}
function gz$gwx52_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_9)return __WXML_GLOBAL__.ops_cached.$gwx52_9
__WXML_GLOBAL__.ops_cached.$gwx52_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-audio-view'])
Z([[6],[[7],[3,'data']],[3,'display']])
Z([3,'__handleWscPageBgAudioTransition'])
Z([a,[3,'background-audio-wrap '],[[2,'?:'],[[6],[[7],[3,'data']],[3,'active']],[1,'background-audio-wrap--active'],[1,'']]])
Z([[6],[[7],[3,'data']],[3,'showTry']])
Z([1,true])
Z([[2,'!'],[[6],[[7],[3,'data']],[3,'isPlay']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_9);return __WXML_GLOBAL__.ops_cached.$gwx52_9
}
function gz$gwx52_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_10)return __WXML_GLOBAL__.ops_cached.$gwx52_10
__WXML_GLOBAL__.ops_cached.$gwx52_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wsc-page'])
Z([[8],'data',[[6],[[7],[3,'wscpage']],[3,'bgAudio']]])
Z([3,'background-audio-view'])
Z([3,'van-toast'])
Z([3,'van-notify'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_10);return __WXML_GLOBAL__.ops_cached.$gwx52_10
}
function gz$gwx52_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_11)return __WXML_GLOBAL__.ops_cached.$gwx52_11
__WXML_GLOBAL__.ops_cached.$gwx52_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b14-3']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b14-3'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b14-6']]])
Z(z[5])
Z([1,true])
Z(z[6])
Z([3,'b14-6'])
Z(z[5])
Z([3,'van-toast'])
Z(z[10])
Z(z[5])
Z([3,'van-dialog'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx52_11);return __WXML_GLOBAL__.ops_cached.$gwx52_11
}
function gz$gwx52_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_12)return __WXML_GLOBAL__.ops_cached.$gwx52_12
__WXML_GLOBAL__.ops_cached.$gwx52_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b14-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b14-0'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b14-2']]])
Z(z[5])
Z([1,true])
Z(z[6])
Z([3,'b14-2'])
Z(z[5])
Z([3,'van-toast'])
Z(z[10])
Z(z[5])
Z([3,'van-dialog'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx52_12);return __WXML_GLOBAL__.ops_cached.$gwx52_12
}
function gz$gwx52_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_13)return __WXML_GLOBAL__.ops_cached.$gwx52_13
__WXML_GLOBAL__.ops_cached.$gwx52_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_13);return __WXML_GLOBAL__.ops_cached.$gwx52_13
}
function gz$gwx52_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_14)return __WXML_GLOBAL__.ops_cached.$gwx52_14
__WXML_GLOBAL__.ops_cached.$gwx52_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'lp-banner'])
Z([[8],'tap',[[8],'en',[1,'handleBannerClick']]])
Z([[2,'!'],[[2,'=='],[[7],[3,'livingStatus']],[[6],[[7],[3,'LiveStatus']],[3,'end']]]])
Z([a,[1,'headContent'],[3,' '],[[2,'&&'],[[2,'=='],[[7],[3,'livingStatus']],[[6],[[7],[3,'LiveStatus']],[3,'end']]],[1,'end']]])
Z([3,'banner-slot'])
Z([[2,'!='],[[7],[3,'livingStatus']],[[6],[[7],[3,'LiveStatus']],[3,'end']]])
Z([3,'_tic'])
Z([[7],[3,'needAuth']])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b14-1']],[[2,'==='],[[7],[3,'rmId']],[1,'b14-4']]])
Z([[4],[[5],[1,'mobile']]])
Z(z[7])
Z(z[0])
Z(z[0])
Z([[9],[[8],'next',[[8],'en',[1,'handleBtnClick']]],[[8],'authPopupAllow',[[8],'en',[1,'handleFresh']]]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_14);return __WXML_GLOBAL__.ops_cached.$gwx52_14
}
function gz$gwx52_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_15)return __WXML_GLOBAL__.ops_cached.$gwx52_15
__WXML_GLOBAL__.ops_cached.$gwx52_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'onClose'])
Z([1,true])
Z([3,'bottom'])
Z(z[2])
Z(z[2])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_15);return __WXML_GLOBAL__.ops_cached.$gwx52_15
}
function gz$gwx52_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_16)return __WXML_GLOBAL__.ops_cached.$gwx52_16
__WXML_GLOBAL__.ops_cached.$gwx52_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'onClose'])
Z([1,true])
Z([3,'bottom'])
Z(z[2])
Z(z[2])
Z([[7],[3,'show']])
Z(z[0])
Z([3,'_p'])
Z([[8],'onClose',[[8],'en',[1,'onPosterClose']]])
Z([[7],[3,'posterUrl']])
Z([[7],[3,'posterShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_16);return __WXML_GLOBAL__.ops_cached.$gwx52_16
}
function gz$gwx52_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_17)return __WXML_GLOBAL__.ops_cached.$gwx52_17
__WXML_GLOBAL__.ops_cached.$gwx52_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'closeTips']]])
Z([[7],[3,'show']])
Z([1,100])
})(__WXML_GLOBAL__.ops_cached.$gwx52_17);return __WXML_GLOBAL__.ops_cached.$gwx52_17
}
function gz$gwx52_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_18)return __WXML_GLOBAL__.ops_cached.$gwx52_18
__WXML_GLOBAL__.ops_cached.$gwx52_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[2,'+'],[1,'lp-card custom-class '],[[7],[3,'classname']]])
Z([[8],'tap',[[8],'en',[1,'pageToGoods']]])
Z([3,'card-content'])
Z([3,'card-middle'])
Z([[7],[3,'useBottomSlot']])
Z([3,'card-bottom'])
Z([3,'card-handle'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_18);return __WXML_GLOBAL__.ops_cached.$gwx52_18
}
function gz$gwx52_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_19)return __WXML_GLOBAL__.ops_cached.$gwx52_19
__WXML_GLOBAL__.ops_cached.$gwx52_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx52_19);return __WXML_GLOBAL__.ops_cached.$gwx52_19
}
function gz$gwx52_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_20)return __WXML_GLOBAL__.ops_cached.$gwx52_20
__WXML_GLOBAL__.ops_cached.$gwx52_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'itemAlias']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'handleClick',[[8],'en',[1,'handleCardClick']]])
Z([[6],[[7],[3,'item']],[3,'goodsImage']])
Z([[6],[[7],[3,'item']],[3,'activityPrice']])
Z([[6],[[7],[3,'item']],[3,'itemTitle']])
Z([1,true])
Z([3,'card-bottom'])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'splitCouponPrice']])
Z([3,'coupon-button'])
Z([[7],[3,'isLiving']])
Z(z[6])
Z([3,'button-right'])
Z([[8],'tap',[[9],[[8],'en',[1,'handleGoLive']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'needContact']])
Z(z[5])
Z(z[6])
Z([[8],'handleContactClick',[[8],'en',[1,'handleGoLive']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_20);return __WXML_GLOBAL__.ops_cached.$gwx52_20
}
function gz$gwx52_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_21)return __WXML_GLOBAL__.ops_cached.$gwx52_21
__WXML_GLOBAL__.ops_cached.$gwx52_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_21);return __WXML_GLOBAL__.ops_cached.$gwx52_21
}
function gz$gwx52_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_22)return __WXML_GLOBAL__.ops_cached.$gwx52_22
__WXML_GLOBAL__.ops_cached.$gwx52_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[0])
Z([3,'_p'])
Z([3,'lp-Goods'])
Z([[8],'tap',[[9],[[8],'en',[1,'pageToGoods']],[[8],'args',[[4],[[5],[[6],[[7],[3,'item']],[3,'alias']]]]]]])
Z([[7],[3,'isLiving']])
Z(z[4])
Z([3,'goods-handle'])
Z([[8],'tap',[[9],[[8],'en',[1,'handleGoLive']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'needContact']])
Z([3,'_tic'])
Z(z[4])
Z([[8],'handleContactClick',[[8],'en',[1,'handleGoLive']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_22);return __WXML_GLOBAL__.ops_cached.$gwx52_22
}
function gz$gwx52_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_23)return __WXML_GLOBAL__.ops_cached.$gwx52_23
__WXML_GLOBAL__.ops_cached.$gwx52_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'height: 402px; padding-top: 36px; margin-top: -36px; background: rgba(0,0,0,0);'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'show']])
Z([3,'live-popup'])
Z(z[0])
Z(z[1])
Z([3,'live-popup__close'])
Z([3,'#fff'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'close'])
Z([3,'28'])
Z([3,'live-popup__recommend'])
Z([[6],[[7],[3,'subscribeInfo']],[3,'subscribeGoodsInfo']])
Z(z[0])
Z([[6],[[6],[[7],[3,'subscribeInfo']],[3,'subscribeGoodsInfo']],[3,'goodsImage']])
Z(z[14])
Z([[6],[[6],[[7],[3,'subscribeInfo']],[3,'subscribeGoodsInfo']],[3,'nowPrice']])
Z([[6],[[6],[[7],[3,'subscribeInfo']],[3,'subscribeGoodsInfo']],[3,'price']])
Z([[6],[[6],[[7],[3,'subscribeInfo']],[3,'subscribeGoodsInfo']],[3,'itemTitle']])
Z(z[1])
Z([3,'live-popup__button'])
Z([[8],'tap',[[8],'en',[1,'handleGoLive']]])
Z([[7],[3,'needContact']])
Z(z[0])
Z(z[1])
Z([[8],'handleContactClick',[[8],'en',[1,'handleGoLive']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_23);return __WXML_GLOBAL__.ops_cached.$gwx52_23
}
function gz$gwx52_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_24)return __WXML_GLOBAL__.ops_cached.$gwx52_24
__WXML_GLOBAL__.ops_cached.$gwx52_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'nowPrice']],[[7],[3,'oldPrice']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_24);return __WXML_GLOBAL__.ops_cached.$gwx52_24
}
function gz$gwx52_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_25)return __WXML_GLOBAL__.ops_cached.$gwx52_25
__WXML_GLOBAL__.ops_cached.$gwx52_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'background: rgba(0, 0, 0, 0);'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[7],[3,'show']])
Z(z[0])
Z([[6],[[7],[3,'goodsInfo']],[3,'goodsImage']])
Z([[7],[3,'goodsInfo']])
Z([[6],[[7],[3,'goodsInfo']],[3,'nowPrice']])
Z([[6],[[7],[3,'goodsInfo']],[3,'price']])
Z([[6],[[7],[3,'goodsInfo']],[3,'itemTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_25);return __WXML_GLOBAL__.ops_cached.$gwx52_25
}
function gz$gwx52_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_26)return __WXML_GLOBAL__.ops_cached.$gwx52_26
__WXML_GLOBAL__.ops_cached.$gwx52_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'info']],[3,'itemAlias']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'classname']])
Z([[7],[3,'cardClassName']])
Z([[8],'handleClick',[[8],'en',[1,'handleCardClick']]])
Z([[6],[[7],[3,'info']],[3,'goodsImage']])
Z([[6],[[7],[3,'info']],[3,'seckillPrice']])
Z([[6],[[7],[3,'info']],[3,'price']])
Z([[6],[[7],[3,'info']],[3,'itemTitle']])
Z([[7],[3,'isLiving']])
Z(z[2])
Z([3,'handle'])
Z([[8],'tap',[[9],[[8],'en',[1,'handleGoLive']],[[8],'et',[1,'stop']]]])
Z([3,'card-handle'])
Z([[7],[3,'needContact']])
Z(z[1])
Z(z[2])
Z([[8],'handleContactClick',[[8],'en',[1,'handleGoLive']]])
Z(z[2])
Z(z[12])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'handleSubscribe']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[[7],[3,'info']]]]]]])
Z(z[14])
Z([a,[3,'opacity:'],[[2,'?:'],[[6],[[7],[3,'info']],[3,'subscribeStatus']],[1,0.4],[1,1]]])
Z(z[1])
Z([3,'card-icon'])
Z([3,'https://b.yzcdn.cn/public_files/86ff431b990146e774b3a6aef136d552.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_26);return __WXML_GLOBAL__.ops_cached.$gwx52_26
}
function gz$gwx52_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_27)return __WXML_GLOBAL__.ops_cached.$gwx52_27
__WXML_GLOBAL__.ops_cached.$gwx52_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSwiper']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[1])
Z([3,'_tic'])
Z(z[5])
Z([3,'_p'])
Z(z[7])
Z([3,'card-SwiperCard'])
Z([[9],[[8],'handleSubscribe',[[8],'en',[1,'handleSubscribeClick']]],[[8],'handleGoLive',[[8],'en',[1,'handleGoLiveClick']]]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'isLiving']])
Z([1,true])
Z([[7],[3,'needContact']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[1])
Z(z[5])
Z(z[7])
Z(z[7])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx52_27);return __WXML_GLOBAL__.ops_cached.$gwx52_27
}
function gz$gwx52_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_28)return __WXML_GLOBAL__.ops_cached.$gwx52_28
__WXML_GLOBAL__.ops_cached.$gwx52_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'liveInfo']])
Z([3,'lp-container'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'fetchListAuto']]])
Z([[7],[3,'finished']])
Z([3,'没有更多了'])
Z([[7],[3,'loading']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b14-3']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'handleBtnClick',[[8],'en',[1,'handleBannerBtnClick']]],[[8],'handleBannerClick',[[8],'en',[1,'handleBannerClick']]]])
Z([[7],[3,'bannerBtnText']])
Z([[6],[[7],[3,'liveInfo']],[3,'mainImageUrl']])
Z([[6],[[7],[3,'liveInfo']],[3,'livePreviewId']])
Z([[7],[3,'bannerStatus']])
Z([[7],[3,'needContact']])
Z([3,'b14-4'])
Z([[6],[[7],[3,'liveInfo']],[3,'startTimeText']])
Z([[6],[[7],[3,'liveInfo']],[3,'liveTitle']])
Z(z[17])
Z([[2,'?:'],[[7],[3,'isLiving']],[1,'banner-slot-live'],[1,'banner-slot']])
Z([3,'banner-slot'])
Z(z[2])
Z(z[3])
Z([[8],'handleContactClick',[[9],[[8],'en',[1,'handleContactClick']],[[8],'args',[[4],[[5],[1,1]]]]]])
Z(z[0])
Z([3,'container'])
Z([[6],[[7],[3,'seckill']],[3,'length']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'handleSubscribe',[[8],'en',[1,'handleSubscribeClick']]],[[8],'handleGoLive',[[9],[[8],'en',[1,'handleGoLiveClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'GoodsType']],[3,'seckill']]]]]]]])
Z([[7],[3,'isLiving']])
Z([[7],[3,'seckill']])
Z(z[17])
Z([[6],[[7],[3,'liveInfo']],[3,'seckillShowType']])
Z([[6],[[7],[3,'coupon']],[3,'length']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'handleSubscribe',[[8],'en',[1,'handleSubscribeClick']]],[[8],'handleGoLive',[[9],[[8],'en',[1,'handleGoLiveClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'GoodsType']],[3,'coupon']]]]]]]])
Z(z[34])
Z([[7],[3,'coupon']])
Z(z[17])
Z([[6],[[7],[3,'goods']],[3,'length']])
Z(z[2])
Z(z[3])
Z([[8],'handleGoLive',[[9],[[8],'en',[1,'handleGoLiveClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'GoodsType']],[3,'goods']]]]]]])
Z(z[34])
Z([[7],[3,'goods']])
Z(z[17])
Z([3,'action'])
Z([[2,'&&'],[[7],[3,'initialized']],[[2,'!'],[[7],[3,'isPromoter']]]])
Z([[7],[3,'isPromoter']])
Z(z[3])
Z([3,'handle'])
Z([[8],'tap',[[8],'en',[1,'handleBigBtnClick']]])
Z([a,[3,'opacity:'],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'liveInfo']],[3,'subscribeStatus']],[[2,'!'],[[7],[3,'isPromoter']]]],[1,0.4],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'needContact']],[[7],[3,'isLiving']]],[[2,'!'],[[7],[3,'isPromoter']]]])
Z(z[2])
Z(z[3])
Z([[8],'handleContactClick',[[9],[[8],'en',[1,'handleContactClick']],[[8],'args',[[4],[[5],[1,2]]]]]])
Z(z[8])
Z(z[2])
Z(z[3])
Z([[8],'onClose',[[8],'en',[1,'onSharePopClose']]])
Z([[6],[[7],[3,'liveInfo']],[3,'livePlanId']])
Z([[7],[3,'livePreviewId']])
Z(z[18])
Z([[7],[3,'sharePopShow']])
Z(z[8])
Z(z[2])
Z(z[3])
Z([[8],'onClose',[[8],'en',[1,'onNoReservePopClose']]])
Z(z[18])
Z([[7],[3,'noReserveShow']])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'onCloseReservePopup']]])
Z([[7],[3,'selectGoodsInfo']])
Z([[7],[3,'reservePopupShow']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'close',[[8],'en',[1,'onCloseLivePopup']]],[[8],'handleGoLive',[[8],'en',[1,'handlePopGoLiveClick']]]])
Z(z[20])
Z(z[14])
Z([[7],[3,'mpInfo']])
Z(z[17])
Z([[7],[3,'livePopupShow']])
Z(z[19])
Z([[7],[3,'subscribeInfo']])
Z(z[8])
Z(z[2])
Z(z[18])
Z([[7],[3,'subscriptionTipShow']])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'onCloseEndLivePopup']]])
Z(z[89])
Z([[7],[3,'endLivePopupShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_28);return __WXML_GLOBAL__.ops_cached.$gwx52_28
}
function gz$gwx52_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_29)return __WXML_GLOBAL__.ops_cached.$gwx52_29
__WXML_GLOBAL__.ops_cached.$gwx52_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'promotion-list'])
Z([[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'getList']]])
Z([[7],[3,'finished']])
Z([3,'没有更多了'])
Z([[7],[3,'loading']])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'livePreviewId'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b14-0']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'handleBtnClick',[[9],[[8],'en',[1,'handleBtnClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]],[[8],'handleCardClick',[[9],[[8],'en',[1,'handleCardClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'item']],[3,'livePreviewId']]]]]]]])
Z([3,'分享赚钱'])
Z([[6],[[7],[3,'item']],[3,'mainImageUrl']])
Z([[6],[[7],[3,'item']],[3,'livePreviewId']])
Z([[6],[[7],[3,'item']],[3,'livingStatus']])
Z([1,true])
Z([3,'b14-1'])
Z([[6],[[7],[3,'item']],[3,'startTime']])
Z([[6],[[7],[3,'item']],[3,'liveTitle']])
Z(z[11])
Z(z[2])
Z(z[3])
Z([[8],'onClose',[[8],'en',[1,'onSharePopClose']]])
Z([[7],[3,'currentLiveId']])
Z([[7],[3,'currentLivePreviewId']])
Z(z[21])
Z([[7],[3,'sharePopShow']])
Z(z[11])
Z(z[2])
Z(z[3])
Z([[8],'onClose',[[8],'en',[1,'onNoReservePopClose']]])
Z(z[21])
Z([[7],[3,'noReserveShow']])
Z(z[11])
Z(z[2])
Z(z[21])
Z([[7],[3,'subscriptionTipShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_29);return __WXML_GLOBAL__.ops_cached.$gwx52_29
}
function gz$gwx52_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_30)return __WXML_GLOBAL__.ops_cached.$gwx52_30
__WXML_GLOBAL__.ops_cached.$gwx52_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'validate-finish__confirm-btn'])
Z([[8],'tap',[[8],'en',[1,'handleConfirm']]])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_30);return __WXML_GLOBAL__.ops_cached.$gwx52_30
}
function gz$gwx52_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_31)return __WXML_GLOBAL__.ops_cached.$gwx52_31
__WXML_GLOBAL__.ops_cached.$gwx52_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isPrincipalValidate']])
Z([3,'_tic'])
Z([[7],[3,'checkId']])
Z([[7],[3,'checkType']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_31);return __WXML_GLOBAL__.ops_cached.$gwx52_31
}
function gz$gwx52_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_32)return __WXML_GLOBAL__.ops_cached.$gwx52_32
__WXML_GLOBAL__.ops_cached.$gwx52_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_32);return __WXML_GLOBAL__.ops_cached.$gwx52_32
}
function gz$gwx52_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_33)return __WXML_GLOBAL__.ops_cached.$gwx52_33
__WXML_GLOBAL__.ops_cached.$gwx52_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b33-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b33-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx52_33);return __WXML_GLOBAL__.ops_cached.$gwx52_33
}
__WXML_GLOBAL__.ops_set.$gwx52=z;
__WXML_GLOBAL__.ops_init.$gwx52=true;
var nv_require=function(){var nnm={"p_./packages/wxvideo/@vant/weapp/dist/tag/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/wxvideo/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/wxvideo/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/wxvideo/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/wxvideo/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/wxvideo/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/wxvideo/@vant/weapp/dist/tag/index.wxs");
f_['./packages/wxvideo/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/wxvideo/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/wxvideo/@vant/weapp/dist/tag/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

var x=['./packages/wxvideo/@vant/weapp/dist/tag/index.wxml','./packages/wxvideo/components/external-sku/index.wxml','./packages/wxvideo/components/recommend/components/ump-tags/index.wxml','./packages/wxvideo/components/recommend/index.wxml','./packages/wxvideo/cps/click/index.wxml','./packages/wxvideo/cps/coupon/components/coupon-card/index.wxml','./packages/wxvideo/cps/coupon/index.wxml','./packages/wxvideo/fastbuy/index.wxml','../pages/common/wsc-page/index.wxml','./packages/wxvideo/pages/common/wsc-page/components/background-audio-manager/index.wxml','./packages/wxvideo/pages/common/wsc-page/index.wxml','./components/background-audio-manager/index.wxml','./packages/wxvideo/preview/index.wxml','./packages/wxvideo/promotion-list/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.wxml','./packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.wxml','./packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml','./packages/wxvideo/validate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_n('slot')
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx52_2()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'a',['bind:close',1,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx52_3()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',1,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,2,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'a',['color',4,'customClass',1,'key',2,'round',3,'textColor',4],[],oP,bO,gg)
_(xQ,fS)
return xQ
}
tM.wxXCkey=4
_2z(z,3,eN,e,s,gg,tM,'item','index','')
}
else{aL.wxVkey=2
}
aL.wxXCkey=1
aL.wxXCkey=3
_(oJ,lK)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx52_4()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
var cW=_n('a')
_rz(z,cW,'componentData',1,e,s,gg)
_(hU,cW)
}
var oX=_n('slot')
_rz(z,oX,'name',2,e,s,gg)
_(r,oX)
var lY=_mz(z,'e',['bind:load',3,'finished',1,'loading',2],[],e,s,gg)
var aZ=_mz(z,'b',['bind:buy',6,'bind:item-click',1,'borderRadiusType',2,'buttonText',3,'buyBtnExpress',4,'buyButtonType',5,'class',6,'cornerMarkImage',7,'cornerMarkType',8,'goodsMargin',11,'heightStyle',12,'id',13,'imageFillStyle',14,'imageRatio',15,'layout',16,'list',17,'pageMargin',18,'showBuyButton',19,'showCornerMark',20,'showLastSelfDefineItem',21,'showOriginPrice',22,'showPrice',23,'showSoldNum',24,'showSubTitle',25,'showTitle',26,'showUmpTags',27,'sizeType',28,'skeletonNumber',29,'textAlignType',30,'textStyleType',31,'umpTagsMaxCount',32],['wx-goods-item-corner-mark',9,'wx-goods-item-ump-tags',10],e,s,gg)
var t1=_n('view')
_rz(z,t1,'slot',39,e,s,gg)
var e2=_n('slot')
_rz(z,e2,'name',40,e,s,gg)
_(t1,e2)
_(aZ,t1)
_(lY,aZ)
_(r,lY)
var oV=_v()
_(r,oV)
if(_oz(z,41,e,s,gg)){oV.wxVkey=1
var b3=_mz(z,'c',['bind:close',42,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(oV,b3)
}
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
oV.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx52_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx52_6()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx52_7()
var c8=_n('view')
_rz(z,c8,'style',0,e,s,gg)
var o0=_n('view')
_rz(z,o0,'class',1,e,s,gg)
var oBB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var lCB=_mz(z,'c',['color',4,'name',1,'size',2],[],e,s,gg)
_(oBB,lCB)
_(o0,oBB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,7,e,s,gg)){cAB.wxVkey=1
var aDB=_mz(z,'a',['bind:couponClick',8,'info',1],[],e,s,gg)
_(cAB,aDB)
}
cAB.wxXCkey=1
cAB.wxXCkey=3
_(c8,o0)
var tEB=_mz(z,'b',['goodsNumber',10,'loadMore',1],[],e,s,gg)
_(c8,tEB)
var h9=_v()
_(c8,h9)
if(_oz(z,12,e,s,gg)){h9.wxVkey=1
}
var eFB=_n('d')
_rz(z,eFB,'id',13,e,s,gg)
_(c8,eFB)
h9.wxXCkey=1
_(r,c8)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx52_8()
var oHB=e_[x[7]].i
var xIB=_n('page-container')
_(r,xIB)
_ai(oHB,x[8],e_,x[7],1,77)
var oJB=_v()
_(r,oJB)
var fKB=_oz(z,1,e,s,gg)
var cLB=_gd(x[7],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[7],1,140)
oHB.pop()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[x[8]],ic:[]}
d_[x[9]]={}
d_[x[9]]["background-audio-view"]=function(e,s,r,gg){
var z=gz$gwx52_9()
var b=x[9]+':background-audio-view'
r.wxVkey=b
gg.f=$gdc(f_["./packages/wxvideo/pages/common/wsc-page/components/background-audio-manager/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtransitionend',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
else{oD.wxVkey=2
var fE=_v()
_(oD,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx52_9()
return r
}
e_[x[9]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["wsc-page"]=function(e,s,r,gg){
var z=gz$gwx52_10()
var b=x[10]+':wsc-page'
r.wxVkey=b
gg.f=$gdc(f_["./packages/wxvideo/pages/common/wsc-page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,2,e,s,gg)
var oD=_gd(x[10],xC,e_,d_)
if(oD){
var fE=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[10],1,126)
var cF=_n('van-toast')
_rz(z,cF,'id',3,e,s,gg)
_(r,cF)
var hG=_n('van-notify')
_rz(z,hG,'id',4,e,s,gg)
_(r,hG)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx52_10()
var oPB=e_[x[10]].i
_ai(oPB,x[11],e_,x[10],1,1)
oPB.pop()
return r
}
e_[x[10]]={f:m9,j:[],i:[],ti:[x[11]],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx52_11()
var aRB=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'style',2,e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',3,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,4,e,s,gg)){bUB.wxVkey=1
var xWB=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(bUB,xWB)
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,8,e,s,gg)){oVB.wxVkey=1
var oXB=_mz(z,'b',['bind:_init',9,'noAutoAuth',1,'nr',2,'rmId',3],[],e,s,gg)
_(oVB,oXB)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
oVB.wxXCkey=1
oVB.wxXCkey=3
_(tSB,eTB)
var fYB=_mz(z,'c',['bind:_init',13,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(tSB,fYB)
var cZB=_mz(z,'d',['bind:_init',16,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(tSB,cZB)
_(aRB,tSB)
_(r,aRB)
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx52_12()
var o2B=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var c3B=_n('view')
_rz(z,c3B,'style',2,e,s,gg)
var o4B=_n('view')
_rz(z,o4B,'class',3,e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,4,e,s,gg)){l5B.wxVkey=1
var t7B=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(l5B,t7B)
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,8,e,s,gg)){a6B.wxVkey=1
var e8B=_mz(z,'b',['bind:_init',9,'noAutoAuth',1,'nr',2,'rmId',3],[],e,s,gg)
_(a6B,e8B)
}
l5B.wxXCkey=1
l5B.wxXCkey=3
a6B.wxXCkey=1
a6B.wxXCkey=3
_(c3B,o4B)
var b9B=_mz(z,'c',['bind:_init',13,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(c3B,b9B)
var o0B=_mz(z,'d',['bind:_init',16,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(c3B,o0B)
_(o2B,c3B)
_(r,o2B)
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx52_13()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
return r
}
e_[x[14]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx52_14()
var cDC=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,3,e,s,gg)){hEC.wxVkey=1
}
var oFC=_n('view')
_rz(z,oFC,'class',4,e,s,gg)
var oHC=_n('slot')
_rz(z,oHC,'name',5,e,s,gg)
_(oFC,oHC)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,6,e,s,gg)){cGC.wxVkey=1
var lIC=_n('view')
var aJC=_v()
_(lIC,aJC)
if(_oz(z,8,e,s,gg)){aJC.wxVkey=1
var tKC=_v()
_(aJC,tKC)
if(_oz(z,9,e,s,gg)){tKC.wxVkey=1
var eLC=_mz(z,'a',['authTypeList',10,'bind:_init',1,'bind:auth-popup-allow',2,'bind:next',3,'data-t',4,'kdtId',5,'rmId',6],[],e,s,gg)
_(tKC,eLC)
}
tKC.wxXCkey=1
tKC.wxXCkey=3
}
else{aJC.wxVkey=2
}
aJC.wxXCkey=1
aJC.wxXCkey=3
_(cGC,lIC)
}
cGC.wxXCkey=1
cGC.wxXCkey=3
_(cDC,oFC)
hEC.wxXCkey=1
_(r,cDC)
return r
}
e_[x[15]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx52_15()
var oNC=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'position',2,'round',3,'safeAreaInsetBottom',4,'show',5],[],e,s,gg)
_(r,oNC)
return r
}
e_[x[16]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx52_16()
var oPC=_n('view')
var fQC=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'position',2,'round',3,'safeAreaInsetBottom',4,'show',5],[],e,s,gg)
_(oPC,fQC)
var cRC=_mz(z,'b',['bind:_init',7,'bind:onClose',1,'data-t',2,'posterImg',3,'show',4],[],e,s,gg)
_(oPC,cRC)
_(r,oPC)
return r
}
e_[x[17]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx52_17()
var oTC=_mz(z,'a',['bind:_init',0,'bind:tap',1,'data-t',1,'show',2,'zIndex',3],[],e,s,gg)
_(r,oTC)
return r
}
e_[x[18]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx52_18()
var oVC=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var lWC=_n('view')
_rz(z,lWC,'class',3,e,s,gg)
var tYC=_n('slot')
_rz(z,tYC,'name',4,e,s,gg)
_(lWC,tYC)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,5,e,s,gg)){aXC.wxVkey=1
var eZC=_n('slot')
_rz(z,eZC,'name',6,e,s,gg)
_(aXC,eZC)
}
else{aXC.wxVkey=2
var b1C=_n('slot')
_rz(z,b1C,'name',7,e,s,gg)
_(aXC,b1C)
}
aXC.wxXCkey=1
_(oVC,lWC)
_(r,oVC)
return r
}
e_[x[19]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx52_19()
return r
}
e_[x[20]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx52_20()
var o4C=_v()
_(r,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_mz(z,'b',['alias',4,'bind:_init',1,'bind:handleClick',2,'data-t',3,'goodsImage',4,'nowPrice',5,'title',6,'useBottomSlot',7],[],h7C,c6C,gg)
var lAD=_mz(z,'view',['class',12,'slot',1],[],h7C,c6C,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,14,h7C,c6C,gg)){aBD.wxVkey=1
}
var tCD=_n('view')
_rz(z,tCD,'class',15,h7C,c6C,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,16,h7C,c6C,gg)){eDD.wxVkey=1
var bED=_mz(z,'view',['catch:tap',17,'class',1,'data-t',2],[],h7C,c6C,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,20,h7C,c6C,gg)){oFD.wxVkey=1
var xGD=_mz(z,'a',['bind:_init',21,'bind:handleContactClick',1,'data-t',2],[],h7C,c6C,gg)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
_(eDD,bED)
}
else{eDD.wxVkey=2
}
eDD.wxXCkey=1
eDD.wxXCkey=3
_(lAD,tCD)
aBD.wxXCkey=1
_(o0C,lAD)
_(o8C,o0C)
return o8C
}
o4C.wxXCkey=4
_2z(z,2,f5C,e,s,gg,o4C,'item','index','index')
return r
}
e_[x[21]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx52_21()
var fID=_mz(z,'a',['bind:_init',0,'show',1],[],e,s,gg)
_(r,fID)
return r
}
e_[x[22]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx52_22()
var hKD=_v()
_(r,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_mz(z,'view',['bind:tap',4,'class',1,'data-t',2],[],oND,cMD,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,7,oND,cMD,gg)){eRD.wxVkey=1
var bSD=_mz(z,'view',['catch:tap',8,'class',1,'data-t',2],[],oND,cMD,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,11,oND,cMD,gg)){oTD.wxVkey=1
var xUD=_mz(z,'a',['bind:_init',12,'bind:handleContactClick',1,'data-t',2],[],oND,cMD,gg)
_(oTD,xUD)
}
oTD.wxXCkey=1
oTD.wxXCkey=3
_(eRD,bSD)
}
eRD.wxXCkey=1
eRD.wxXCkey=3
_(lOD,tQD)
return lOD
}
hKD.wxXCkey=4
_2z(z,2,oLD,e,s,gg,hKD,'item','index','index')
return r
}
e_[x[23]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx52_23()
var fWD=_mz(z,'b',['bind:_init',0,'bind:close',1,'customStyle',1,'data-t',2,'show',3],[],e,s,gg)
var cXD=_n('view')
_rz(z,cXD,'class',5,e,s,gg)
var hYD=_mz(z,'c',['bind:_init',6,'bind:tap',1,'class',2,'color',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(cXD,hYD)
var oZD=_n('view')
_rz(z,oZD,'class',13,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,14,e,s,gg)){c1D.wxVkey=1
var o2D=_mz(z,'d',['bind:_init',15,'goodsImage',1,'goodsInfo',2,'nowPrice',3,'oldPrice',4,'title',5],[],e,s,gg)
_(c1D,o2D)
}
else{c1D.wxVkey=2
}
var l3D=_mz(z,'view',['bind:tap',21,'class',1,'data-t',2],[],e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,24,e,s,gg)){a4D.wxVkey=1
var t5D=_mz(z,'a',['bind:_init',25,'bind:handleContactClick',1,'data-t',2],[],e,s,gg)
_(a4D,t5D)
}
a4D.wxXCkey=1
a4D.wxXCkey=3
_(oZD,l3D)
c1D.wxXCkey=1
c1D.wxXCkey=3
_(cXD,oZD)
_(fWD,cXD)
_(r,fWD)
return r
}
e_[x[24]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx52_24()
var b7D=_v()
_(r,b7D)
if(_oz(z,0,e,s,gg)){b7D.wxVkey=1
}
b7D.wxXCkey=1
return r
}
e_[x[25]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx52_25()
var x9D=_mz(z,'a',['bind:_init',0,'bind:close',1,'customStyle',1,'data-t',2,'show',3],[],e,s,gg)
var o0D=_mz(z,'b',['bind:_init',5,'goodsImage',1,'goodsInfo',2,'nowPrice',3,'oldPrice',4,'title',5],[],e,s,gg)
_(x9D,o0D)
_(r,x9D)
return r
}
e_[x[26]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx52_26()
var cBE=_mz(z,'c',['alias',0,'bind:_init',1,'bind:handleClick',1,'classname',2,'customClass',3,'data-t',4,'goodsImage',5,'nowPrice',6,'oldPrice',7,'title',8],[],e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,10,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'view',['catch:tap',11,'class',1,'data-t',2,'slot',3],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,15,e,s,gg)){cEE.wxVkey=1
var oFE=_mz(z,'a',['bind:_init',16,'bind:handleContactClick',1,'data-t',2],[],e,s,gg)
_(cEE,oFE)
}
cEE.wxXCkey=1
cEE.wxXCkey=3
_(hCE,oDE)
}
else{hCE.wxVkey=2
var lGE=_mz(z,'view',['catch:tap',19,'class',1,'data-t',2,'slot',3,'style',4],[],e,s,gg)
var aHE=_mz(z,'b',['bind:_init',24,'customClass',1,'name',2],[],e,s,gg)
_(lGE,aHE)
_(hCE,lGE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
hCE.wxXCkey=3
_(r,cBE)
return r
}
e_[x[27]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx52_27()
var eJE=_n('view')
var bKE=_v()
_(eJE,bKE)
if(_oz(z,0,e,s,gg)){bKE.wxVkey=1
var oLE=_v()
_(bKE,oLE)
var xME=function(fOE,oNE,cPE,gg){
var oRE=_mz(z,'a',['bind:_init',6,'bind:handleGoLive',1,'bind:handleSubscribe',2,'classname',3,'data-t',4,'index',5,'info',6,'isLiving',7,'isSwiper',8,'needContact',9],[],fOE,oNE,gg)
_(cPE,oRE)
return cPE
}
oLE.wxXCkey=4
_2z(z,3,xME,e,s,gg,oLE,'item','index','index')
}
else{bKE.wxVkey=2
var cSE=_v()
_(bKE,cSE)
var oTE=function(aVE,lUE,tWE,gg){
var bYE=_mz(z,'a',['bind:_init',20,'bind:handleGoLive',1,'bind:handleSubscribe',2,'data-t',3,'index',4,'info',5,'isLiving',6,'needContact',7],[],aVE,lUE,gg)
_(tWE,bYE)
return tWE
}
cSE.wxXCkey=4
_2z(z,18,oTE,e,s,gg,cSE,'item','index','index')
}
bKE.wxXCkey=1
bKE.wxXCkey=3
bKE.wxXCkey=3
_(r,eJE)
return r
}
e_[x[28]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx52_28()
var x1E=_n('view')
var o2E=_v()
_(x1E,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_n('view')
_rz(z,f3E,'class',1,e,s,gg)
var c7E=_mz(z,'e',['bind:_init',2,'bind:load',1,'data-t',2,'finished',3,'finishedText',4,'loading',5],[],e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,8,e,s,gg)){o8E.wxVkey=1
var a0E=_mz(z,'a',['bind:_init',9,'bind:handleBannerClick',1,'bind:handleBtnClick',2,'data-t',3,'handleText',4,'image',5,'livePreviewId',6,'livingStatus',7,'needContact',8,'rmId',9,'startTimeText',10,'title',11],[],e,s,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,21,e,s,gg)){tAF.wxVkey=1
var eBF=_mz(z,'view',['class',22,'slot',1],[],e,s,gg)
var bCF=_mz(z,'h',['bind:_init',24,'bind:handleContactClick',1,'data-t',2],[],e,s,gg)
_(eBF,bCF)
_(tAF,eBF)
}
tAF.wxXCkey=1
tAF.wxXCkey=3
_(o8E,a0E)
}
var l9E=_v()
_(c7E,l9E)
if(_oz(z,27,e,s,gg)){l9E.wxVkey=1
var oDF=_n('view')
_rz(z,oDF,'class',28,e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,29,e,s,gg)){xEF.wxVkey=1
var cHF=_mz(z,'f',['bind:_init',30,'bind:handleGoLive',1,'bind:handleSubscribe',2,'data-t',3,'isLiving',4,'list',5,'needContact',6,'seckillShowType',7],[],e,s,gg)
_(xEF,cHF)
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,38,e,s,gg)){oFF.wxVkey=1
var hIF=_mz(z,'g',['bind:_init',39,'bind:handleGoLive',1,'bind:handleSubscribe',2,'data-t',3,'isLiving',4,'list',5,'needContact',6],[],e,s,gg)
_(oFF,hIF)
}
var fGF=_v()
_(oDF,fGF)
if(_oz(z,46,e,s,gg)){fGF.wxVkey=1
var oJF=_mz(z,'i',['bind:_init',47,'bind:handleGoLive',1,'data-t',2,'isLiving',3,'list',4,'needContact',5],[],e,s,gg)
_(fGF,oJF)
}
xEF.wxXCkey=1
xEF.wxXCkey=3
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
_(l9E,oDF)
}
o8E.wxXCkey=1
o8E.wxXCkey=3
l9E.wxXCkey=1
l9E.wxXCkey=3
_(f3E,c7E)
var cKF=_n('view')
_rz(z,cKF,'class',53,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,54,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,55,e,s,gg)){lMF.wxVkey=1
}
else{lMF.wxVkey=2
var aNF=_mz(z,'view',['bind:tap',56,'class',1,'data-t',2,'style',3],[],e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,60,e,s,gg)){tOF.wxVkey=1
var ePF=_mz(z,'h',['bind:_init',61,'bind:handleContactClick',1,'data-t',2],[],e,s,gg)
_(tOF,ePF)
}
tOF.wxXCkey=1
tOF.wxXCkey=3
_(lMF,aNF)
}
oLF.wxXCkey=1
lMF.wxXCkey=1
lMF.wxXCkey=3
_(f3E,cKF)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,64,e,s,gg)){c4E.wxVkey=1
var bQF=_mz(z,'b',['bind:_init',65,'bind:onClose',1,'data-t',2,'liveId',3,'livePreviewId',4,'rmId',5,'show',6],[],e,s,gg)
_(c4E,bQF)
}
var h5E=_v()
_(f3E,h5E)
if(_oz(z,72,e,s,gg)){h5E.wxVkey=1
var oRF=_mz(z,'c',['bind:_init',73,'bind:onClose',1,'data-t',2,'rmId',3,'show',4],[],e,s,gg)
_(h5E,oRF)
}
var xSF=_mz(z,'k',['bind:_init',78,'bind:close',1,'data-t',2,'goodsInfo',3,'show',4],[],e,s,gg)
_(f3E,xSF)
var oTF=_mz(z,'j',['bind:_init',83,'bind:close',1,'bind:handleGoLive',2,'data-t',3,'liveTitle',4,'mainImageUrl',5,'mpInfo',6,'needContact',7,'show',8,'startTimeText',9,'subscribeInfo',10],[],e,s,gg)
_(f3E,oTF)
var o6E=_v()
_(f3E,o6E)
if(_oz(z,94,e,s,gg)){o6E.wxVkey=1
var fUF=_mz(z,'d',['bind:_init',95,'rmId',1,'show',2],[],e,s,gg)
_(o6E,fUF)
}
c4E.wxXCkey=1
c4E.wxXCkey=3
h5E.wxXCkey=1
h5E.wxXCkey=3
o6E.wxXCkey=1
o6E.wxXCkey=3
_(o2E,f3E)
}
var cVF=_mz(z,'l',['bind:_init',98,'bind:close',1,'data-t',2,'mpInfo',3,'show',4],[],e,s,gg)
_(x1E,cVF)
o2E.wxXCkey=1
o2E.wxXCkey=3
_(r,x1E)
return r
}
e_[x[29]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx52_29()
var oXF=_n('view')
_rz(z,oXF,'class',0,e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,1,e,s,gg)){cYF.wxVkey=1
var t3F=_mz(z,'e',['bind:_init',2,'bind:load',1,'data-t',2,'finished',3,'finishedText',4,'loading',5],[],e,s,gg)
var e4F=_v()
_(t3F,e4F)
var b5F=function(x7F,o6F,o8F,gg){
var c0F=_v()
_(o8F,c0F)
if(_oz(z,11,x7F,o6F,gg)){c0F.wxVkey=1
var hAG=_mz(z,'a',['bind:_init',12,'bind:handleBtnClick',1,'bind:handleCardClick',2,'data-t',3,'handleText',4,'image',5,'livePreviewId',6,'livingStatus',7,'needAuth',8,'rmId',9,'startTimeText',10,'title',11],[],x7F,o6F,gg)
_(c0F,hAG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
return o8F
}
e4F.wxXCkey=4
_2z(z,9,b5F,e,s,gg,e4F,'item','index','livePreviewId')
_(cYF,t3F)
}
var oZF=_v()
_(oXF,oZF)
if(_oz(z,24,e,s,gg)){oZF.wxVkey=1
var oBG=_mz(z,'c',['bind:_init',25,'bind:onClose',1,'data-t',2,'liveId',3,'livePreviewId',4,'rmId',5,'show',6],[],e,s,gg)
_(oZF,oBG)
}
var l1F=_v()
_(oXF,l1F)
if(_oz(z,32,e,s,gg)){l1F.wxVkey=1
var cCG=_mz(z,'b',['bind:_init',33,'bind:onClose',1,'data-t',2,'rmId',3,'show',4],[],e,s,gg)
_(l1F,cCG)
}
var a2F=_v()
_(oXF,a2F)
if(_oz(z,38,e,s,gg)){a2F.wxVkey=1
var oDG=_mz(z,'d',['bind:_init',39,'rmId',1,'show',2],[],e,s,gg)
_(a2F,oDG)
}
cYF.wxXCkey=1
cYF.wxXCkey=3
oZF.wxXCkey=1
oZF.wxXCkey=3
l1F.wxXCkey=1
l1F.wxXCkey=3
a2F.wxXCkey=1
a2F.wxXCkey=3
_(r,oXF)
return r
}
e_[x[30]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx52_30()
var aFG=_mz(z,'a',['bind:_init',0,'bind:tap',1,'customClass',1,'data-t',2,'type',3],[],e,s,gg)
_(r,aFG)
return r
}
e_[x[31]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx52_31()
var eHG=_v()
_(r,eHG)
if(_oz(z,0,e,s,gg)){eHG.wxVkey=1
var bIG=_mz(z,'a',['bind:_init',1,'checkId',1,'checkType',2],[],e,s,gg)
_(eHG,bIG)
}
eHG.wxXCkey=1
eHG.wxXCkey=3
return r
}
e_[x[32]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx52_32()
var xKG=_mz(z,'a',['bind:_init',0,'noAutoAuth',1,'zIndex',1],[],e,s,gg)
_(r,xKG)
return r
}
e_[x[33]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx52_33()
var fMG=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var cNG=_n('view')
_rz(z,cNG,'style',2,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,3,e,s,gg)){hOG.wxVkey=1
var oPG=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(hOG,oPG)
}
var cQG=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(cNG,cQG)
var oRG=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(cNG,oRG)
hOG.wxXCkey=1
hOG.wxXCkey=3
_(fMG,cNG)
_(r,fMG)
return r
}
e_[x[34]]={f:m32,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/wxvideo/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/@vant/weapp/dist/tag/index.wxml'] = [$gwx52, './packages/wxvideo/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/wxvideo/@vant/weapp/dist/tag/index.wxml'] = $gwx52( './packages/wxvideo/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/wxvideo/components/external-sku/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/components/feature-sku/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/components/external-sku/index.wxml'] = [$gwx52, './packages/wxvideo/components/external-sku/index.wxml'];else __wxAppCode__['packages/wxvideo/components/external-sku/index.wxml'] = $gwx52( './packages/wxvideo/components/external-sku/index.wxml' );
		__wxAppCode__['packages/wxvideo/components/recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/tag/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/components/recommend/components/ump-tags/index.wxml'] = [$gwx52, './packages/wxvideo/components/recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/wxvideo/components/recommend/components/ump-tags/index.wxml'] = $gwx52( './packages/wxvideo/components/recommend/components/ump-tags/index.wxml' );
		__wxAppCode__['packages/wxvideo/components/recommend/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-usecenter/components/showcase/title/index","b":"../../../async-minor/components/showcase/captain-components/recommend/index","c":"../../../async-main/components/feature-sku/index","d":"./components/ump-tags/index","e":"../../../async-minor/components/showcase/captain-components/list/index","_":"../../../../components/_/index"},"componentGenerics":{"goods-item-corner-mark":true},"componentPlaceholder":{"a":"_","b":"_","c":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/components/recommend/index.wxml'] = [$gwx52, './packages/wxvideo/components/recommend/index.wxml'];else __wxAppCode__['packages/wxvideo/components/recommend/index.wxml'] = $gwx52( './packages/wxvideo/components/recommend/index.wxml' );
		__wxAppCode__['packages/wxvideo/cps/click/index.json'] = {"navigationBarTitleText":"商品详情","usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/cps/click/index.wxml'] = [$gwx52, './packages/wxvideo/cps/click/index.wxml'];else __wxAppCode__['packages/wxvideo/cps/click/index.wxml'] = $gwx52( './packages/wxvideo/cps/click/index.wxml' );
		__wxAppCode__['packages/wxvideo/cps/coupon/components/coupon-card/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/cps/coupon/components/coupon-card/index.wxml'] = [$gwx52, './packages/wxvideo/cps/coupon/components/coupon-card/index.wxml'];else __wxAppCode__['packages/wxvideo/cps/coupon/components/coupon-card/index.wxml'] = $gwx52( './packages/wxvideo/cps/coupon/components/coupon-card/index.wxml' );
		__wxAppCode__['packages/wxvideo/cps/coupon/index.json'] = {"navigationBarTitleText":"优惠券","usingComponents":{"a":"./components/coupon-card/index","b":"../../components/recommend/index","c":"../../../async-main/@vant/weapp/dist/icon/index","d":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/cps/coupon/index.wxml'] = [$gwx52, './packages/wxvideo/cps/coupon/index.wxml'];else __wxAppCode__['packages/wxvideo/cps/coupon/index.wxml'] = $gwx52( './packages/wxvideo/cps/coupon/index.wxml' );
		__wxAppCode__['packages/wxvideo/fastbuy/index.json'] = {"usingComponents":{"_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/fastbuy/index.wxml'] = [$gwx52, './packages/wxvideo/fastbuy/index.wxml'];else __wxAppCode__['packages/wxvideo/fastbuy/index.wxml'] = $gwx52( './packages/wxvideo/fastbuy/index.wxml' );
		__wxAppCode__['packages/wxvideo/preview/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wxvideo-live-preview-container-local/rt/Main","b":"./../rt/ppt-protocol-local/widgets/rt/InjectProtocol","c":"./../../async-tee/@y-open/vt/dist/toast/index","d":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/preview/index.wxml'] = [$gwx52, './packages/wxvideo/preview/index.wxml'];else __wxAppCode__['packages/wxvideo/preview/index.wxml'] = $gwx52( './packages/wxvideo/preview/index.wxml' );
		__wxAppCode__['packages/wxvideo/promotion-list/index.json'] = {"usingComponents":{"a":"./../rt/ext-tee-wxvideo-promotion-list-local/rt/Main","b":"./../rt/ppt-protocol-local/widgets/rt/InjectProtocol","c":"./../../async-tee/@y-open/vt/dist/toast/index","d":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/promotion-list/index.wxml'] = [$gwx52, './packages/wxvideo/promotion-list/index.wxml'];else __wxAppCode__['packages/wxvideo/promotion-list/index.wxml'] = $gwx52( './packages/wxvideo/promotion-list/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./../components/poster-pop/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/overlay/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.json'] = {"component":true,"usingComponents":{"a":"./../contactBtn/index","b":"./../card/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.json'] = {"component":true,"usingComponents":{"a":"./../contactBtn/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.json'] = {"component":true,"usingComponents":{"a":"./../contactBtn/index","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/icon/index","d":"./../popup-card/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./../popup-card/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.json'] = {"component":true,"usingComponents":{"a":"./../contactBtn/index","b":"/@y-open/vt/dist/icon/index","c":"./../card/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.json'] = {"component":true,"usingComponents":{"a":"./SeckillCard","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../../ext-tee-wxvideo-live-components-local/rt/LiveBanner","b":"./../../ext-tee-wxvideo-live-components-local/rt/SharePop","c":"./../../ext-tee-wxvideo-live-components-local/rt/NoReservePop","d":"./../../ext-tee-wxvideo-live-components-local/rt/SubscriptionTip","e":"/@y-open/vt/dist/list/index","f":"./../components/seckill/index","g":"./../components/coupon/index","h":"./../components/contactBtn/index","i":"./../components/goods/index","j":"./../components/live-popup/index","k":"./../components/reserve-popup/index","l":"./../components/end-live-popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../../ext-tee-wxvideo-live-components-local/rt/LiveBanner","b":"./../../ext-tee-wxvideo-live-components-local/rt/NoReservePop","c":"./../../ext-tee-wxvideo-live-components-local/rt/SharePop","d":"./../../ext-tee-wxvideo-live-components-local/rt/SubscriptionTip","e":"/@y-open/vt/dist/list/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../components/principal-validate/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.wxml'] = [$gwx52, './packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.wxml'];else __wxAppCode__['packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.wxml'] = $gwx52( './packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.wxml' );
		__wxAppCode__['packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = [$gwx52, './packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'];else __wxAppCode__['packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = $gwx52( './packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml' );
		__wxAppCode__['packages/wxvideo/validate/index.json'] = {"navigationBarTitleText":"视频号验证","navigationBarBackgroundColor":"#fff","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"a":"./../rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main","b":"./../../async-tee/@y-open/vt/dist/toast/index","c":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wxvideo/validate/index.wxml'] = [$gwx52, './packages/wxvideo/validate/index.wxml'];else __wxAppCode__['packages/wxvideo/validate/index.wxml'] = $gwx52( './packages/wxvideo/validate/index.wxml' );
	
	define("packages/wxvideo/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[18],exports.modules={"2cmo":function(e,t,i){i.d(t,"a",function(){return s}),i.d(t,"d",function(){return u}),i.d(t,"b",function(){return l}),i.d(t,"c",function(){return d});var r=i("Fcif"),n=i("q29p"),o=i.n(n),a=i("9ZMt"),s={padding:0,living:1,end:2},c=(s.padding,s.living,s.end,e=>{var{livePlanStartTime:t,livePlanEndTime:i}=e,r=new Date;return r<t?s.padding:r>=i?s.end:s.living}),u=e=>e.map(e=>{var{livePlanStartTime:t,livePlanEndTime:i}=e;return Object(r.a)({},e,{startTime:o()(t,"M月D日 HH:mm"),livingStatus:c({livePlanStartTime:t,livePlanEndTime:i})})}),l=e=>{var{finderUserName:t}=e;return new Promise((e,i)=>{a.default.$native.getChannelsLiveInfo&&a.default.$native.getChannelsLiveInfo({finderUserName:t,success:t=>{e(t)},fail:e=>{i(e)}})})},d=e=>{var{finderUserName:t}=e;return new Promise((e,i)=>{a.default.$native.getChannelsLiveNoticeInfo&&a.default.$native.getChannelsLiveNoticeInfo({finderUserName:t,success:t=>{e(t)},fail:e=>{i(e)}})})}},"6Cji":function(e,t,i){},"6HeT":function(e,t,i){i.d(t,"a",function(){return n});var r=getApp();function n(e){return r.request({method:"POST",path:"/wscwxvideo/cps/click/saveClickCode.json",data:e})}},"9OdG":function(e,t,i){i.d(t,"a",function(){return v});var r=i("QxN7");var n=i("PODy"),o=i.n(n),a=i("nCvr"),s=i.n(a),c=i("TQjy"),u=i.n(c),l=i("cNx5"),d=i.n(l);class v extends class extends class{constructor(e){this.ctx=e.ctx}resolveProtocol(){return this.__protocolPs||(this.__protocolPs=i.e("packages/async-main/chunk").then(i.t.bind(null,"HsSF",7)).catch(e=>{throw this.__protocolPs=void 0,r.platform.authLogger.logSkynet("Resolve protocol failed",{errMsg:Object(r.getErrorMsg)(e),err:e}),e})),this.__protocolPs}invokeProtocol(){return this.resolveProtocol().then(e=>new e.InvokeProtocol({source:"@ext/protocol_"+Date.now()}))}}{}{constructor(e){super(e),this.initCloudData()}initCloudData(){}}v.widgets={ProtocolPopup:s.a,ProtocolContent:u.a,CloudProtocolContent:d.a,InjectProtocol:o.a}},B34N:function(e,t,i){i.d(t,"b",function(){return a}),i.d(t,"d",function(){return s}),i.d(t,"c",function(){return c}),i.d(t,"a",function(){return u});var r=i("Fcif"),n=i("Brhd"),o=getApp();function a(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewSaleApi/queryLivePreviewPage.json",query:e})}function s(e){return e=Object(r.a)({},e,{userType:n.a.role}),o.request({method:"POST",path:"/wscwxvideo/promotion/userAddSubscribe.json",withCredentials:!0,query:e})}function c(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewSubscribeApi/querySubscribeTemplate.json",query:e})}function u(){return o.request({path:"/wscwxvideo/promotion/checkUserIdentity.json"})}},Brhd:function(e,t,i){var r=i("Fcif"),n=i("ONqW");t.a=new class{constructor(){this.role=0,this.logger=e=>{var t=Object(r.a)({},e.params,{role:this.role});e.params=t,Object(n.a)().log(e)},this.enterpage=e=>{this.logger({et:"display",ei:"enterpage",en:"浏览页面",pt:"liveShare",params:e})},this.PreviewPromotion_ShareMakeMoney=e=>{this.logger({et:"click",ei:"PreviewPromotion_ShareMakeMoney",en:"预告列表页_分享赚钱",pt:"liveShare",params:e})}}}},DWMj:function(e,t,i){i.d(t,"d",function(){return r}),i.d(t,"b",function(){return n}),i.d(t,"a",function(){return o}),i.d(t,"e",function(){return a}),i.d(t,"f",function(){return s}),i.d(t,"c",function(){return c}),i.d(t,"i",function(){return u}),i.d(t,"g",function(){return l}),i.d(t,"h",function(){return d}),i.d(t,"j",function(){return v});var r={isTile:2,isSwiper:1},n={pending:0,living:1,end:2},o={goods:1,seckill:2,coupon:3},a={liveOrGoods:1,seckill:2,coupon:3},s={[a.liveOrGoods]:"goods",[a.seckill]:"seckill",[a.coupon]:"coupon"},c={isUnion:0,isSelf:1},u={liveSuccess:1,liveFail:2,shortLiveSuccess:3,shortLiveFail:4,contact:5},l={wxvideoSuccess:1,wxvideoFail:2,noticeSuccess:3,noticeFail:4},d={reserve:6,cancel:7},v={salesman:2,guide:1}},FXKf:function(e,t,i){var r=i("esrA"),n="@ext-tee-wxvideo/promotion-list",o="@ext-tee-wxvideo/live-components",a="@passport-tee/protocol",s="@ext-tee-wxvideo/live-preview-container",c=Object(r.a)({a:{p:[{routes:["/packages/wxvideo/promotion-list/index"],containers:[{contentType:"module",contents:["b14-0","b14-2"]}],modules:["b14-1"]},{routes:["/packages/wxvideo/preview/index"],containers:[{contentType:"module",contents:["b14-3","b14-6"]}],modules:["b14-4","b14-5"]}]},m:[["b14-0",n,{w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b14-1",o,{w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b14-2",a,null,{properties:{noAutoAuth:!0}}],["b14-3",s,null],["b14-4",o,{w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b14-5","@ext-tee-wxvideo/wxvideo-utils",null],["b14-6",a,null,{properties:{noAutoAuth:!0}}]],e:[[n,{d:"shop;4",wc:"UserAuthorize;LiveBanner;NoReservePop;SharePop;SubscriptionTip",pi:"autoEnterShop"}],[o,{d:"shop;4",w:"LiveBanner;SharePop;NoReservePop;SubscriptionTip",wc:"UserAuthorize",li:"onShareAppMessage"}],[a,{d:"cloudDesignConfig;4",w:"ProtocolPopup;ProtocolContent;CloudProtocolContent",wc:"ProtocolContent;CloudProtocolContent",p:"invokeProtocolCloud",pi:"invokeAuthCloud"}],[s,{d:"shop;4",wc:"LiveBanner;SharePop;NoReservePop;SubscriptionTip",lc:"getScene",pi:"autoEnterShop"}],["@ext-tee-wxvideo/wxvideo-utils",{l:"getScene;checkIsHalfScreen;checkIsChannels;checkIsChannelsAsync;checkFromShowcase;checkFromChannelsLive;checkIsOpenByLiveBag;checkIsOpenByLiveGoodsShare;checkIsWxvideoLive;checkFromChannelsOpenFlow;checkIsNeedSyncOrderScene;checkIsOpenedWxV3;getTradeModuleStatus;checkBeforeAddOrderPromise;checkFromFullScreenSceneAsync",p:"setShareIcon",li:"onAppShow"}]]});t.a=c},JCVJ:function(e,t,i){i.d(t,"b",function(){return r}),i.d(t,"a",function(){return n});var r={salesman:2,guide:1},n={isUnion:0,isSelf:1}},JXyx:function(e,t,i){i.d(t,"c",function(){return S}),i.d(t,"a",function(){return I}),i.d(t,"b",function(){return L}),i.d(t,"e",function(){return O}),i.d(t,"d",function(){return N});var r=i("Fcif"),n=i("jmjq"),o=i.n(n),a=i("Moet"),s=i.n(a),c=i("q29p"),u=i.n(c),l=i("Njec"),d=i("DWMj"),v=e=>{var t="";try{return(t=JSON.parse(e))[0].url+"!middle.jpg"}catch(e){return t}},p=e=>"packages/goods/detail/index?alias="+e,h=e=>s()(parseFloat(o()(e,!0,!1))),g=e=>Number(String(e).replace(",","")),f=e=>{var t=String(e).split(".");return{integer:t[0],decimal:t[1]?"."+t[1]:""}},m=e=>e.map(e=>{var{picture:t,itemAlias:i,skuInfos:n=[],price:a,activityId:s}=e,c=function(e){var t;void 0===e&&(e=[]);var i=null==(t=e[0])?void 0:t.seckillPrice;return o()(i)}(n),u=f(c),l=h(a),d=g(l)-g(c);return d=Number(Math.floor(d)),Object(r.a)({},e,{id:s,price:l,goodsImage:v(t),goodsDetailUrl:p(i),nowPrice:c,seckillPrice:c,reducePrice:d,finalPriceInfo:u,isSeckill:!0})}),w=e=>e.map(e=>{var{goodsDetailUrl:t,alias:i,goodsPrice:n}=e;return Object(r.a)({},e,{goodsPrice:h(n),goodsImage:v(t),goodsDetailUrl:p(i)})}),P=e=>e.map(e=>{var{alias:t,goodsDetailUrl:i}=e.itemDataDTO||{},{couponAmount:n,activityPrice:o,price:a,discountThresholdAmount:s}=e,c=f(h(a)),u=Object(r.a)({},e,{goodsImage:v(i),goodsDetailUrl:p(t),price:h(a),nowPrice:h(a),couponAmount:h(n),activityPrice:h(o),splitPriceInfo:c,isCoupon:!0});return a>=s&&(u.splitCouponPrice=f(h(o)),u.nowPrice=h(o)),u}),S=e=>{var{livePlanStartTime:t}=e;return Object(r.a)({},e,{startTimeText:u()(t,"M月D日 HH:mm")})},b=["seckill","coupon","goods"],k=0,y=0,x={seckill:l.h,coupon:l.f,goods:l.g},_={seckill:m,coupon:P,goods:w};var I=async e=>{var{livePreviewId:t}=e,i=b[y];if(!i)return null;k+=1;var{items:n}=await function(e){var{currentKey:t,pageIndex:i,livePreviewId:r}=e;return x[t]({pageSize:10,pageIndex:i,livePreviewId:r}).catch(()=>({items:[]}))}({currentKey:i,pageIndex:k,livePreviewId:t});if(n.length<10){y+=1,k=0;var o=await I({livePreviewId:t});return Object(r.a)({[i]:_[i](n)},o)}return{[i]:_[i](n)}},L=()=>{k=0,y=0};function O(e){var t,i=e,r=null,n=d.e.liveOrGoods;return e.couponDataDTO?(r=P([e.couponDataDTO])[0],n=d.e.coupon):e.seckillDataDTO&&(r=m([e.seckillDataDTO])[0],n=d.e.seckill),null!=(t=r)&&t.goodsImage&&(i.subscribeGoodsInfo=r,i.subscribeType=n),i}function N(e){var t;return{avatar:(null==(t=e.headImageInfo)?void 0:t.headImageUrl)||"https://b.yzcdn.cn/public_files/f3c428f8e9eb11b82c305e7075b8933d.png",nickName:e.mpNickname||"好友"}}},N3vH:function(e,t,i){},Njec:function(e,t,i){i.d(t,"j",function(){return a}),i.d(t,"i",function(){return s}),i.d(t,"l",function(){return c}),i.d(t,"e",function(){return u}),i.d(t,"g",function(){return l}),i.d(t,"h",function(){return d}),i.d(t,"f",function(){return v}),i.d(t,"a",function(){return p}),i.d(t,"c",function(){return h}),i.d(t,"k",function(){return g}),i.d(t,"b",function(){return f}),i.d(t,"d",function(){return m});var r=i("Fcif"),n=i("pLKq"),o=getApp();function a(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewSubscribeApi/querySubscribeTemplate.json",query:e})}function s(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewSubscribeApi/querySubscribeDetail.json",query:e})}function c(e){return e=Object(r.a)({},e,{userType:n.a.role}),o.request({method:"POST",path:"/wscwxvideo/promotion/userAddSubscribe.json",withCredentials:!0,query:e})}function u(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewApi/getSimpleLivePreview.json",query:e})}function l(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewApi/queryItemPage.json",query:e})}function d(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewApi/querySeckillPage.json",query:e})}function v(e){return o.request({path:"/wscgoods/wxvideo/LivePreviewApi/queryCouponPage.json",query:e})}function p(e){return o.request({path:"/wscsalesman/bind-customer.json",method:"POST",data:e})}function h(){return o.request({path:"/wscgoods/wxvideo/LivePreviewApi/getMpInfo.json"})}function g(e){return e=Object(r.a)({},e,{userType:n.a.role}),o.request({path:"/wscwxvideo/promotion/saveJumpVideoRecord.json",data:e})}function f(){return o.request({path:"/wscwxvideo/promotion/checkUserIdentity.json"})}function m(e){return o.request({path:"/wscwxvideo/promotion/getOwnerShop.json",data:e})}},TS6t:function(e,t,i){var r=i("Fcif"),n=i("FXKf"),o=i("9ZMt"),a=i("eaG3"),s=i.n(a),c=i("GRMa");class u{constructor(e){this.ctx=e.ctx,Object(c.b)()}}u.widgets={Main:s.a};var l=i("p77/"),d=i("9OdG"),v={"@ext-tee-wxvideo/promotion-list":u,"@ext-tee-wxvideo/live-components":l.a,"@passport-tee/protocol":d.a},p={config:n.a,builtinBundle:v},h=o.default.getGlobal("ranta-app-runtime"),g=h.getPageOptions({rantaOptions:Object(r.a)({page:"/packages/wxvideo/promotion-list/index"},p),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:h,tee:o.default,usedLifecycles:["onShareAppMessage"]});o.default.page({mixins:[g,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},UHFp:function(e,t,i){},VqNb:function(e,t,i){var r=i("Fcif"),n=i("FXKf"),o=i("9ZMt"),a=i("AOfP"),s=i.n(a);class c{constructor(e){this.ctx=e.ctx}}c.widgets={Main:s.a};var u=i("p77/"),l=i("Zf9w");class d{constructor(e){this.ctx=e.ctx,this.initChannel()}initChannel(){Object(l.g)()&&this.ctx.process.define("setShareIcon",e=>Object(r.a)({},e,{show:!1}))}}d.lambdas={getScene:l.m,checkIsHalfScreen:l.g,checkIsChannels:l.e,checkIsChannelsAsync:l.f,checkFromShowcase:l.d,checkFromFullScreenSceneAsync:()=>{var e=Object(l.m)();return Promise.resolve(1175===e||1176===e||1195===e||1208===e)},checkIsOpenByLiveBag:l.i,checkIsOpenByLiveGoodsShare:l.j,checkIsWxvideoLive:l.l,checkFromChannelsLive:l.b,checkFromChannelsOpenFlow:l.c,checkIsNeedSyncOrderScene:l.h,checkIsOpenedWxV3:l.k,getTradeModuleStatus:l.n,checkBeforeAddOrderPromise:l.a};var v=i("9OdG"),p={"@ext-tee-wxvideo/live-preview-container":c,"@ext-tee-wxvideo/live-components":u.a,"@ext-tee-wxvideo/wxvideo-utils":d,"@passport-tee/protocol":v.a},h={config:n.a,builtinBundle:p},g=o.default.getGlobal("ranta-app-runtime"),f=g.getPageOptions({rantaOptions:Object(r.a)({page:"/packages/wxvideo/preview/index"},h),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:g,tee:o.default,usedLifecycles:["onAppShow","onShareAppMessage"]});o.default.page({mixins:[f,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},aiAM:function(e,t,i){i.d(t,"a",function(){return r});var r={pending:0,living:1,end:2};r.pending,r.living,r.end},cDCN:function(e,t,i){i.d(t,"a",function(){return r});var r={PrincipalValidate:1}},drHm:function(e,t,i){var r=i("Fcif"),n=getApp(),o={collectCpsCoupon:e=>n.request({method:"POST",path:"/wscwxvideo/cps/coupon/collectCpsCoupon.json",data:Object(r.a)({},e)}),fetchCpsCouponByShortCode:e=>n.request({method:"GET",path:"/wscwxvideo/cps/coupon/fetchCpsCouponByShortCode.json",data:e})};t.a=o},fXjs:function(e,t,i){var r=i("Fcif"),n=i("ONqW");t.a=new class{constructor(){this.livePlanId=0,this.logger=e=>{var t=Object(r.a)({},e.params,{live_id:this.livePlanId});e.params=t,Object(n.a)().log(e)},this.ShareMakeMoney_WechatFriends=()=>{this.logger({et:"click",ei:"ShareMakeMoney_WechatFriends",en:"分享赚钱_微信好友",pt:"liveShare"})},this.ShareMakeMoney_Poster=()=>{this.logger({et:"click",ei:"ShareMakeMoney_Poster",en:"分享赚钱_海报",pt:"liveShare"})},this.ShareMakeMoney_CopyContent=()=>{this.logger({et:"click",ei:"ShareMakeMoney_CopyContent",en:"分享赚钱_复制文案",pt:"liveShare"})}}}},kU3e:function(e,t,i){i.d(t,"a",function(){return r});var r=e=>{var t={};return Object.keys(e).forEach(i=>{try{t[i]=decodeURIComponent(e[i]),"yzkEx"===i&&(t[i]=decodeURIComponent(t[i]))}catch(e){}}),t}},kcsG:function(e,t,i){i.d(t,"a",function(){return a});var r=i("9ZMt"),n=i("882d"),o=(e,t)=>e?"string"==typeof e?e:e.errMsg||e.message||e.msg||t:t;function a(e){return new Promise((t,i)=>r.default.$native.downloadFile({url:e,success:e=>Object(n.e)(e.tempFilePath).then(t).catch(e=>i(o(e,"保存失败"))),fail:e=>i(o(e,"图片下载失败"))}))}},ll8U:function(e,t,i){i.d(t,"b",function(){return c}),i.d(t,"c",function(){return u}),i.d(t,"d",function(){return l}),i.d(t,"f",function(){return d}),i.d(t,"e",function(){return v}),i.d(t,"a",function(){return p});var r=i("DWMj"),n=i("9ZMt"),o=i("pLKq"),a=null,s=null,c=e=>{var{finderUserName:t}=e;return new Promise((e,i)=>{n.default.$native.getChannelsLiveInfo&&n.default.$native.getChannelsLiveInfo({finderUserName:t,success:t=>{a=t,e(t)},fail:e=>{a=null,i(e)},complete:e=>{o.a.wxLiveInfo({complete:e,finderUserName:t})}})})},u=e=>{var{finderUserName:t}=e;return new Promise((e,i)=>{n.default.$native.getChannelsLiveNoticeInfo&&n.default.$native.getChannelsLiveNoticeInfo({finderUserName:t,success:t=>{s=t,e(t)},fail:e=>{s=null,i(e)}})})},l=e=>{var{finderUserName:t}=e,{feedId:i,nonceId:s}=a||{};return new Promise((e,a)=>{n.default.$native.openChannelsLive&&n.default.$native.openChannelsLive({feedId:i,nonceId:s,finderUserName:t,success:t=>{o.a.goToLive({type:r.i.liveSuccess}),e(t)},fail:e=>{o.a.goToLive({type:r.i.liveFail}),a(e)}})})},d=()=>new Promise((e,t)=>{n.default.$native.reserveChannelsLive&&n.default.$native.reserveChannelsLive({noticeId:s.noticeId,success:i=>{var{state:n}=i;n==r.h.reserve?(o.a.reserveLive({type:r.g.wxvideoSuccess}),e(i)):(o.a.reserveLive({type:r.g.wxvideoFail}),t(i))},fail:function(e){void 0===e&&(e={}),o.a.reserveLive({type:r.g.wxvideoFail,error:JSON.stringify(e)}),t(e)}})}),v=e=>{var{finderUserName:t,feedId:i}=e;return new Promise((e,a)=>{n.default.$native.openChannelsActivity&&n.default.$native.openChannelsActivity({feedId:i,finderUserName:t,success:t=>{o.a.goToLive({type:r.i.shortLiveSuccess}),e(t)},fail:function(e){void 0===e&&(e={}),o.a.goToLive({type:r.i.shortLiveFail,error:JSON.stringify(e)}),a(e)}})})},p=async e=>{var{livePlanStartTime:t,livePlanEndTime:i,finderUserName:n,liveType:o}=e,a=new Date;return a<t?r.b.pending:o===r.c.isSelf?a>i?r.b.end:r.b.living:c({finderUserName:n}).then(e=>2==e.status?r.b.living:a>i?r.b.end:r.b.pending).catch(e=>a>i?r.b.end:r.b.living)}},mSTI:function(e,t,i){i.d(t,"b",function(){return p}),i.d(t,"a",function(){return f}),i.d(t,"c",function(){return w}),i.d(t,"d",function(){return P});var r=i("jmjq"),n=i.n(r),o=i("q29p"),a=i.n(o),s=getApp();var c=e=>{var t="";try{return(t=JSON.parse(e))[0].url}catch(e){return t}},u=e=>{var{itemDataDTOS:t,seckillDataDTOS:i,couponDataDTOS:r}=e;return t=t.map(e=>{var{goodsDetailUrl:t,goodsPrice:i}=e;return{price:n()(i),image:c(t)}}),i=i.map(e=>{var t,{picture:i,skuInfos:r=[]}=e,o=null==(t=r[0])?void 0:t.seckillPrice,a=n()(o);return{image:c(i),price:a}}),r=r.map(e=>{var{goodsDetailUrl:t}=e.itemDataDTO||{},{activityPrice:i,price:r,discountThresholdAmount:o}=e,a={image:c(t),price:n()(r)};return r>=o&&(a.price=n()(i)),a}),[...i,...r,...t].slice(0,3).map(e=>{var{image:t,price:i}=e;return{image:t,price:i}})};var l,d,v=(l=0,d=null,async e=>{var{livePreviewId:t}=e;if(l===t&&d)return d;l=t,d=null;var i,r=await(i={livePreviewId:t},s.request({path:"/wscgoods/wxvideo/LivePreviewApi/getLivePreviewDetail.json",query:i})),n=u(r),{liveTitle:o,livePlanStartTime:c,mainImageUrl:v}=r,p=a()(c,"M月D日 HH:mm");return d={livePreviewId:t,liveTitle:o,mainImageUrl:v,liveStartTime:p,goodsList:n,isSalesman:!0,isNew:!0}});var p=function(){var e=0,t=null,i=null;return async r=>{var n,{livePreviewId:o}=r;if(e===o){if(t)return t;if(i)return i}return e=o,t=null,i=(n={livePreviewId:o},s.request({path:"/wscgoods/wxvideo/LivePreviewSaleApi/paidToPromote.json",query:n})).then(e=>(t=e,e))}}(),h={promotion:function(e){return s.request({method:"post",path:"/wscgoods/shipinhao-poster/goods.json",data:e})},share:function(e){return s.request({method:"post",path:"/wscgoods/shipinhao-poster/share.json",data:e})}};function g(e){var t=0,i=null,r=null;return async function(n){var{livePreviewId:o}=n;if(t===o){if(i)return i;if(r)return r}t=o,i=null,r=null;var a=await v({livePreviewId:o});return r=(0,h[e])(a).then(e=>(i=e,e))}}var f=g("promotion"),m=g("share"),w=async e=>{var{currentLivePreviewId:t,shopName:i}=e,{posterUrl:r}=(await m({livePreviewId:t}))||{},{pagePath:n}=(await p({livePreviewId:t}))||{};return{title:"[分享]"+i+"的直播真的太火爆了，快来看！",path:n,imageUrl:r}},P=async e=>{var{currentLivePreviewId:t}=e,{posterUrl:i}=(await m({livePreviewId:t}))||{};return{title:"直播真的太火爆了，快来看！",path:"/packages/wxvideo/preview/index?livePreviewId="+t,imageUrl:i}}},"p77/":function(e,t,i){i.d(t,"a",function(){return v});var r=i("Fcif"),n=i("z66c"),o=i.n(n),a=i("rYuM"),s=i.n(a),c=i("y2On"),u=i.n(c),l=i("mSTI"),d=getApp();class v{constructor(e){this.ctx=e.ctx,this.ctx.watch("shop",e=>{this.shop=e})}onShareAppMessage(e){var t=d.storage.get("currentLivePreviewId"),i={title:"直播真的太火爆了，快来看！",path:"/packages/wxvideo/preview/index?livePreviewId="+t},n="user-share"===(e.target&&e.target.id);return"menu"===e.from||n?{promise:Object(l.d)({currentLivePreviewId:t})}:Object(r.a)({},i,{promise:Object(l.c)({currentLivePreviewId:t,shopName:this.shop.shopName})})}}v.widgets={LiveBanner:o(),SharePop:s(),SubscriptionTip:u()}},pLKq:function(e,t,i){var r=i("Fcif"),n=i("ONqW"),o=i("DWMj");t.a=new class{constructor(){this.isSameSubject=0,this.livePlanId=0,this.role=0,this.hasSeller=0,this.sellerRole=0,this.logger=e=>{var t=Object(r.a)({},e.params,{live_id:this.livePlanId,role:this.role,hasSeller:this.hasSeller,sellerRole:this.sellerRole,sceneCode:this.sceneCode});e.params=t,Object(n.a)().log(e)},this.enterpage=e=>{this.logger({et:"display",ei:"enterpage",en:"浏览页面",pt:"livePreview",params:e})},this.PreviewPage_BookingLiveBroadcast=()=>{this.logger({et:"click",ei:"PreviewPage_BookingLiveBroadcast",en:"预告页_顶部通栏预约直播",pt:"livePreview"})},this.NoticePage_OrderFlashDeal=()=>{this.logger({et:"click",ei:"NoticePage_OrderFlashDeal",en:"预告页_秒杀提醒",pt:"livePreview"})},this.NoticePage_OrderCoupon=()=>{this.logger({et:"click",ei:"NoticePage_OrderCoupon",en:"预告页_预约抢券",pt:"livePreview"})},this.NoticePage_ProductBookingLiveBroadcast=()=>{this.logger({et:"click",ei:"NoticePage_ProductBookingLiveBroadcast",en:"预告页_商品模块预约直播",pt:"livePreview"})},this.NoticePage_BottomBookingLiveBroadcast=()=>{this.logger({et:"click",ei:"NoticePage_BottomBookingLiveBroadcast",en:"预告页_底部通栏预约直播",pt:"livePreview"})},this.NoticePage_LiveBroadcastOver_GoToSee=()=>{this.logger({et:"click",ei:"NoticePage_LiveBroadcastOver_GoToSee",en:"预告页_直播结束或删除_去看看",pt:"livePreview"})},this.NoticePage_GoToLive=e=>{this.logger({et:"click",ei:"NoticePage_GoToLive",en:"预告页_去看直播",pt:"livePreview",params:e})},this.NoticePage_ViewSecondKillProducts=()=>{this.logger({et:"click",ei:"NoticePage_ViewSecondKillProducts",en:"预告页_点击查看秒杀商品",pt:"livePreview"})},this.NoticePage_ViewCouponProduct=()=>{this.logger({et:"click",ei:"NoticePage_ViewCouponProduct",en:"预告页_点击查看优惠券商品",pt:"livePreview"})},this.NoticePage_ViewLiveBroadcastProducts=()=>{this.logger({et:"click",ei:"NoticePage_ViewLiveBroadcastProducts",en:"预告页_点击查看直播商品",pt:"livePreview"})},this.LiveBroadcast_InstantSpike=()=>{this.logger({et:"click",ei:"LiveBroadcast_InstantSpike",en:"直播中弹窗_立即秒杀",pt:"livePreview",params:{Same_Subject:this.isSameSubject}})},this.LiveBroadcast_BuyNow=()=>{this.logger({et:"click",ei:"LiveBroadcast_BuyNow",en:"直播中弹窗_立即购买",pt:"livePreview",params:{Same_Subject:this.isSameSubject}})},this.LiveBroadcast_GoNow=()=>{this.logger({et:"click",ei:"LiveBroadcast_GoNow",en:"直播中_立即前往",pt:"livePreview",params:{Same_Subject:this.isSameSubject}})},this.LiveBroadcast_GrabItNow=e=>{this.logger({et:"click",ei:"LiveBroadcast_GrabItNow",en:"直播中_点击立即抢",pt:"livePreview",params:e})},this.wxLiveInfo=e=>{this.logger({et:"click",ei:"LiveSkipInfo",en:"跳转直播相关信息",pt:"livePreview",params:e})},this.NoticePage_ShareMakeMoney=()=>{this.logger({et:"click",ei:"NoticePage_ShareMakeMoney",en:"预告页_分享赚钱",pt:"liveShare"})},this.goToLive=e=>{this.logger({et:"click",ei:"go_to_live",en:"点跳直播间",pt:"livePreview",params:e})},this.reserveLive=e=>{this.logger({et:"click",ei:"reserve_live",en:"预约直播",pt:"livePreview",params:e})},this.userShare=()=>{this.logger({et:"click",ei:"user_share",en:"用户分享",pt:"livePreview"})},this.handleSubscribeClick=e=>{e!==o.e.seckill?e!==o.e.coupon?e===o.e.liveOrGoods&&this.NoticePage_ProductBookingLiveBroadcast():this.NoticePage_OrderCoupon():this.NoticePage_OrderFlashDeal()},this.handleGoNow=e=>{e!==o.e.seckill?e!==o.e.coupon?e===o.e.liveOrGoods&&this.LiveBroadcast_GoNow():this.LiveBroadcast_BuyNow():this.LiveBroadcast_InstantSpike()}}init(e){var t=e.env.getQuery(),{isFromList:i}=t;this.isSameSubject=0,this.livePlanId=0,this.role=0,this.hasSeller=0,this.sellerRole=0,this.sceneCode=e.lambdas.getScene(),i&&(this.sceneCode=1)}}},pVz3:function(e,t,i){i.d(t,"a",function(){return o}),i.d(t,"b",function(){return a});var r=i("US/N"),n="/wscwxvideo/wxvideo-validate";function o(e){return Object(r.default)({method:"GET",path:n+"/load-check-info.json",data:e})}function a(e){return Object(r.default)({method:"POST",path:n+"/update-check-status.json",data:e})}},pYXF:function(e,t,i){var r=i("Fcif"),n=i("esrA"),o="@ext-tee-wxvideo/wxvideo-validate",a=Object(n.a)({a:{p:[{routes:["/packages/wxvideo/validate/index"],containers:[{contentType:"container",contents:[{contentType:"module",contents:["b33-0"]}]}],modules:[]}]},m:[["b33-0",o,null]],e:[[o,{}]]}),s=i("9ZMt"),c=i("pabg"),u=i.n(c);class l{constructor(e){this.ctx=e.ctx}}l.widgets={Main:u.a};var d={config:a,builtinBundle:{"@ext-tee-wxvideo/wxvideo-validate":l}},v=s.default.getGlobal("ranta-app-runtime"),p=v.getPageOptions({rantaOptions:Object(r.a)({page:"/packages/wxvideo/validate/index"},d),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:v,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[p,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},y3Yi:function(e,t,i){i.d(t,"a",function(){return n}),i.d(t,"b",function(){return o});var r=i("9ZMt"),n=e=>{var{finderUserName:t}=e;return new Promise((e,i)=>{r.default.$native.getChannelsLiveInfo&&r.default.$native.getChannelsLiveInfo({finderUserName:t,success:t=>{e(t)},fail:e=>{i(e)}})})},o=e=>{var{finderUserName:t}=e;return new Promise((e,i)=>{r.default.$native.getChannelsLiveNoticeInfo&&r.default.$native.getChannelsLiveNoticeInfo({finderUserName:t,success:t=>{e(t)},fail:e=>{i(e)}})})}}}; 
 			}); 
		__wxRoute = 'packages/wxvideo/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/@vant/weapp/dist/tag/index.js';	define("packages/wxvideo/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/wxvideo/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/wxvideo/components/external-sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/components/external-sku/index.js';	define("packages/wxvideo/components/external-sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hlZk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hlZk:function(t,e,a){a.r(e);var s=a("rqVN"),h=a("tqDJ"),r=getApp();Object(s.b)({name:"external-sku",properties:{show:{type:Boolean,observer(t){t&&this.data.alias&&this.fetchSkuData()}},alias:String},data:{themeClass:r.themeClass},lifetimes:{attached(){this.on("component:sku:cart",this.handleAddCart)},detached(){this.off("component:sku:cart",this.handleAddCart)}},methods:{fetchSkuData(){var{alias:t}=this.data;Object(h.a)(t).then(t=>{this.setYZData({skuData:t})}).catch(t=>{var{msg:e=""}=t;wx.showToast({title:e||"请求数据失败",icon:"none"})})},handleAddCart(t){"add"==t.type&&wx.showToast({title:"添加购物车成功",icon:"none"})},handleSkuClose(){this.setYZData({"skuData.showGoodsSku":!1}),this.triggerEvent("close")}}})}})); 
 			}); 	require("packages/wxvideo/components/external-sku/index.js");
 		__wxRoute = 'packages/wxvideo/components/recommend/components/ump-tags/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/components/recommend/components/ump-tags/index.js';	define("packages/wxvideo/components/recommend/components/ump-tags/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dEtN",{dEtN:function(t,e,o){o.r(e);Component({data:{colors:{tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},properties:{show:{type:Boolean,value:!1},goodsInfo:Object,maxCount:{type:Number,value:1}},observers:{goodsInfo(t){void 0===t&&(t={});var{showDefaultTags:e=[],showTags:o=[]}=t;this.setData({normalTags:o.filter(t=>t).slice(0,this.data.maxCount),defaultTags:e.filter(t=>t).slice(0,this.data.maxCount)})}}})}}); 
 			}); 	require("packages/wxvideo/components/recommend/components/ump-tags/index.js");
 		__wxRoute = 'packages/wxvideo/components/recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/components/recommend/index.js';	define("packages/wxvideo/components/recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aY+m",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"aY+m":function(e,t,a){a.r(t);var i=a("Fcif"),o=a("taYb"),s=a("2wjL"),r=a("8B9M"),n=a("tqDJ"),d=a("GFa9"),l=a("OPDa"),h=a("XCh3"),m=a("jA1y"),c={coupon:(e,t)=>(t.item_id=e.activityId,t),note:(e,t)=>(t.item_id=e.noteId,t)},g={layout:1,size_type:0,border_radius_type:2,image_ratio:1,image_fill_style:1,text_style_type:1,text_align_type:"left",page_margin:16,goods_margin:8,show_title:!0,show_sub_title:!1,show_price:!0,show_origin_price:!1,show_buy_button:!1,show_corner_mark:!1,corner_mark_type:0},u=a("Xq7Z"),p={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"},y=a("1Uvd"),v=Object(r.a)();Component({behaviors:[],options:{multipleSlots:!0},properties:{bizName:String,goodsNumber:Number,layoutConfig:{type:Object,value:{},observer(e){e&&this.setData({curLayoutConfig:o.a.toCamelCase(e)})}},titleConfig:{type:Object,value:{}},pageRandomNumber:{type:String,value:Object(y.a)(8)},componentIndex:{type:Number,value:0},customRecommendName:{type:String,value:""},hasCustomClickHandler:{type:Boolean,value:!1},handleGoodsItemClick:{type:Function},handleGoodsBuy:{type:Function},showLastSelfDefineItem:{type:Boolean,value:!1},page:{type:Number,value:1},loadMore:{type:Boolean,value:!1},handleLoadMore:{type:Function}},data:{heightStyle:"",isLoading:!1,recommendList:[],curLayoutConfig:{},curTitleConfig:{},showTitle:!1,recommendName:"个性化推荐",themeClass:v.themeClass},attached(){this.initTitle(),this.initList()},ready(){var{sizeType:e,layout:t}=this.data.curLayoutConfig;if(+t===u.g.SMALL&&+e!==u.k.WATERFALL)return this.createSelectorQuery().select(".recommend-list >>> .c-goods-recommend >>> .goods-item").boundingClientRect(e=>{e&&e.height>0?this.setData({heightStyle:"overflow: hidden;height: "+Math.ceil(Number(e.height))+"px;"}):this.setData({heightStyle:"height: auto;"})}).exec();this.setData({heightStyle:"height: auto;"})},methods:{initTitle(){var e=o.a.toCamelCase(this.data.titleConfig||{}),{customRecommendName:t}=this.data,{recommendName:a}=this.data,i={title:e.title,show_method:e.showMethod,sub_title:e.subTitle,backgroundColor:e.backgroundColor};t?a=t:e.title&&e.showTitleComponent&&(a=e.title),this.setData({recommendName:a,curTitleConfig:i,showTitle:e.showTitleComponent||!1})},initList(){var e=Object(i.a)({},g,o.a.toSnakeCase(this.data.layoutConfig));this.setData({curLayoutConfig:o.a.toCamelCase(e)}),this.fetchList(1)},computedExtraRecs(){var{layout:e}=this.data.curLayoutConfig;return 1==+e?"note,coupon":""},fetchList(e){var t,{bizName:a,goodsNumber:r,recommendName:n,loadMore:d}=this.data;(t={page:e,pageSize:r,isMini:!0,bizName:a,buyerId:v.getBuyerId()||0,storeId:v.getOfflineId()||0,extraRecs:this.computedExtraRecs()},Object(m.c)({path:"/wscdeco/goods-api/recommend/list.json",data:t})).then(t=>{var{list:a=[],has_more:r=!1}=t,l=[],m=o.a.toCamelCase(a),g=m.some(e=>e.showRankingInfo),{heightStyle:u}=this.data;if(g&&-1!==u.indexOf("overflow")){var y=u.replace(/[^0-9]/gi,"");u="overflow: hidden;height:"+(+y+20)+"px"}m.map((e,t)=>{var a=this.getBannerId(t+1);e.type=e.itemType,"goods"!==e.type&&(e.isExtra=!0);var{rankNo:o,rankType:r}=e.extendedData||{},d="";o&&r&&(d="本店"+p[r]+"第"+o),e.showExtra=!!d,e.extra=[];var h={};d&&(e.extra.push({text:d,color:"var(--icon, #323233)"}),h={rank_type:r,rank_no:o});var m=Object(i.a)({item_id:e.id,item_type:e.type||"goods",banner_id:a,g_kdt_id:e.kdtId,alg:e.algs,recommend_name:n},h);return c[e.type]&&(m=c[e.type](e,m)),e.loggerParams=m,e.bannerId=a,e.h5Url=s.a.add(e.url,Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),e.url=s.a.add("/pages/goods/detail/index",Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),l.push(m),e});var v=this.data.recommendList.concat(m);this.setData({recommendList:v,isLoading:!1,hasMore:r&&d,page:e,heightStyle:u}),Object(h.a)(Object(h.b)("view",l)),this.triggerEvent("afterload",{recommendList:v})}).catch(()=>{this.setData({isLoading:!1})})},handleLoadMore(){this.data.isLoading||this.fetchList(this.data.page+1)},getBannerId(e){var{componentIndex:t,pageRandomNumber:a}=this.data;return l.a.getPageSpmTypeId()+"~recService."+(t+1)+"~"+e+"~"+a},handleGoodsItemClick(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsItemClick",e.detail);var{loggerParams:t=null,url:a="",alias:i,extendedData:o}=e.detail,r=a;if(!/^http[s]?:\/\//.test(a)&&t||(r="/pages/goods/detail/index?alias="+i),o&&o.isKdtUnion){var n=s.a.add(o.cpsPath,{s:o.shortUrl.split("/").pop()});wx.navigateToMiniProgram({appId:o.appid,path:n})}else d.a.navigate({url:r})},handleGoodsBuy(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsBuy",e.detail);var t=e.currentTarget.dataset.alias||e.detail.alias;Object(n.a)(t).then(e=>{this.setData({skuData:e})}).catch(e=>{})},handleSkuClose(){this.setData({"skuData.showGoodsSku":!1})}}})}})); 
 			}); 	require("packages/wxvideo/components/recommend/index.js");
 		__wxRoute = 'packages/wxvideo/cps/coupon/components/coupon-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/cps/coupon/components/coupon-card/index.js';	define("packages/wxvideo/cps/coupon/components/coupon-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FQO2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{FQO2:function(e,r,t){t.r(r);var a=t("rqVN");Object(a.b)({properties:{info:{type:Object,value:{status:!0}}},data:{classMap:{orange:{circleTop:"",circleBottom:"",container:"status-orange",expire:"expire-orange",price:"",rightText:"right-orange",dashedImg:"https://b.yzcdn.cn/public_files/50b2ff1a70258f48661c7d1936a3eebc.png",dashed:"dashed-orange"},gray:{circleTop:"circle-top-gray",circleBottom:"circle-bottom-gray",container:"card-container-gray",expire:"expire-gray",price:"price-gray",rightText:"right-gray",dashedImg:"https://b.yzcdn.cn/public_files/d69e56b3e1f48accf26984891e9bd163.png",dashed:""}},status:"orange",isShowCoupon:!1,rightTextMap:{1:"立即领券",2:"已领完",3:"已失效"}},ready(){var{couponStatus:e}=this.data.info,r=1===e?"orange":"gray";this.setData({status:r,isShowCoupon:!0})},methods:{couponClick(){this.triggerEvent("couponClick")}}})}})); 
 			}); 	require("packages/wxvideo/cps/coupon/components/coupon-card/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1Lra",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"1Lra":function(t,e,s){s.r(e);var o=s("kcsG"),i=s("AGZf"),a=s("9ZMt"),r={name:"PosterPop",props:{show:Boolean,posterImg:String},data:()=>({writePhotosAlbum:!1}),mounted(){this.initWritePhotosAlbum()},methods:{closePop(){this.$emit("onClose")},initWritePhotosAlbum(){return new Promise((t,e)=>{a.default.$native.getSetting({success:e=>{!1===e.authSetting["scope.writePhotosAlbum"]?(this.writePhotosAlbum=!1,t(!1)):(this.writePhotosAlbum=!0,t(!0))}})})},clickSaveImage(){i.a.loading("保存中"),this.writePhotosAlbum?a.default.$native.authorize({scope:"scope.writePhotosAlbum",success:()=>{this.writePhotosAlbum=!0,Object(o.a)(this.posterImg).then(()=>{i.a.clear(),Object(i.a)({type:"success",message:"保存成功"})}).catch(t=>{i.a.clear(),Object(i.a)("保存失败")})},fail:()=>{Object(i.a)("请允许访问相册后重试"),this.writePhotosAlbum=!1}}):a.default.$native.openSetting({success:async t=>{var{authSetting:e}=t;e["scope.writePhotosAlbum"]?(await this.initWritePhotosAlbum(),this.clickSaveImage()):Object(i.a)("请允许访问相册后重试")}})}},ud:!0};e.default=a.default.component(r)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/components/poster-pop/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yD2k",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{yD2k:function(e,t,i){i.r(t);var r=i("aiAM"),d=i("9ZMt"),n=getApp(),a={props:{handleText:String,startTimeText:String,image:String,livingStatus:String,livePreviewId:String,title:String,needAuth:Boolean},data:()=>({LiveStatus:r.a,kdtId:n.getKdtId()}),computed:{isEnd(){return this.livingStatus==r.a.end}},methods:{handleBtnClick(){this.$emit("handleBtnClick",this.livePreviewId)},handleFresh(){d.default.navigate({url:"packages/wxvideo/promotion-list/index",type:"redirectTo"})},handleCardClick(){this.isEnd||this.$emit("handleCardClick",this.livePreviewId)}},ud:!0};t.default=d.default.component(a)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/LiveBanner.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Rbx0",Object.assign({},require("~/v.js").modules,{Rbx0:function(e,r,o){o.r(r);var s={props:{show:Boolean},methods:{onClose(){this.triggerEvent("onClose")}},ud:!0},t=o("9ZMt");r.default=t.default.component(s)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/NoReservePop.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("r1O8",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{r1O8:function(e,t,r){r.r(t);var i=r("Q56H"),o=r("mSTI"),s=r("fXjs"),a=getApp(),h={props:{show:Boolean,livePreviewId:Number,liveId:Number},data:()=>({text:"",posterShow:!1,posterUrl:""}),watch:{show(e){e&&(s.a.livePlanId=this.liveId,Object(o.a)({livePreviewId:this.livePreviewId}),this.initPromotionInfo(),a.storage.set("currentLivePreviewId",this.livePreviewId))}},created(){},computed:{},methods:{onClose(){this.triggerEvent("onClose")},initPromotionInfo(){Object(o.b)({livePreviewId:this.livePreviewId}).then(e=>{var{text:t,url:r}=e;this.text="[分享]"+t+r})},onPosterClose(){this.posterShow=!1},handleShare(){s.a.ShareMakeMoney_WechatFriends()},handleCopy(){s.a.ShareMakeMoney_CopyContent(),Object(i.b)(this.text)},handlePoster(){s.a.ShareMakeMoney_Poster(),Object(o.a)({livePreviewId:this.livePreviewId}).then(e=>{var{posterUrl:t}=e;this.posterShow=!0,this.posterUrl=t})}},ud:!0},n=r("9ZMt");t.default=n.default.component(h)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SharePop.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PeiQ",Object.assign({},require("~/v.js").modules,{PeiQ:function(e,t,r){r.r(t);var o={name:"subscription-tip",props:{show:Boolean},data:()=>({}),computed:{},methods:{},mounted(){},ud:!0},s=r("9ZMt");t.default=s.default.component(o)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-components-local/rt/SubscriptionTip.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("N8Oe",Object.assign({},require("~/v.js").modules,{N8Oe:function(e,a,t){t.r(a);var s=t("9ZMt"),o={name:"lp-card",externalClasses:["custom-class"],props:{goodsImage:String,title:String,alias:String,classname:String,oldPrice:Number,nowPrice:Number,useBottomSlot:Boolean},data:()=>({}),computed:{},methods:{pageToGoods(){this.$emit("handleClick"),s.default.navigate({url:"/packages/goods/detail/index?alias="+this.alias})}},mounted(){},ud:!0};a.default=s.default.component(o)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/card/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("A/7g",Object.assign({},require("~/v.js").modules,{"A/7g":function(e,t,a){a.r(t);var i=getApp(),o={name:"contact-button",data:()=>({videoAlias:""}),computed:{path(){return"packages/wxvideo/preview/index?yz_auto_reply_type=text&yz_auto_reply_content="+encodeURIComponent("#视频号:"+this.videoAlias)}},mounted(){var e=i.storage.get("videoAlias");this.videoAlias=e},methods:{handleClick(){this.$emit("handleContactClick")}},ud:!0},n=a("9ZMt");t.default=n.default.component(o)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/contactBtn/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LZsh",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{LZsh:function(e,i,o){o.r(i);var s=o("AGZf"),t=o("DWMj"),r=o("pLKq"),a={name:"coupon",props:{list:Array,isLiving:Boolean,needContact:Boolean},data:()=>({}),computed:{},methods:{handleSubscribe(e){e.subscribeStatus?Object(s.a)("优惠券开抢时将会推送提醒"):this.$emit("handleSubscribe",{subscribeType:t.e.coupon,subscribeId:e.id,itemInfo:e})},handleGoLive(){this.$emit("handleGoLive")},handleCardClick(){r.a.NoticePage_ViewCouponProduct()}},mounted(){},ud:!0},u=o("9ZMt");i.default=u.default.component(a)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/coupon/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HLkb",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{HLkb:function(e,o,a){a.r(o);var r=a("9ZMt"),t=a("pLKq"),s={props:{show:Boolean,subscribeInfo:Object,mpInfo:Object},methods:{goToShop(){t.a.NoticePage_LiveBroadcastOver_GoToSee(),r.default.navigate({url:"/packages/home/dashboard/index",type:"navigateTo"})}},ud:!0};o.default=r.default.component(s)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/end-live-popup/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7iuq",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"7iuq":function(e,a,i){i.r(a);var s=i("AGZf"),o=i("DWMj"),t=i("9ZMt"),r=i("pLKq"),d={name:"goods",props:{list:Array,isLiving:Boolean,needContact:Boolean},data:()=>({}),methods:{handleSubscribe(e){var{id:a,subscribeStatus:i}=e;i?Object(s.a)("直播开始后将会推送提醒"):this.$emit("handleSubscribe",{subscribeType:o.e.liveOrGoods,subscribeId:a})},handleGoLive(){this.$emit("handleGoLive")},pageToGoods(e){r.a.NoticePage_ViewLiveBroadcastProducts(),t.default.navigate({url:"/packages/goods/detail/index?alias="+e})}},mounted(){},ud:!0};a.default=t.default.component(d)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/goods/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aKUV",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{aKUV:function(e,t,s){s.r(t);var i=s("DWMj"),n={props:{show:Boolean,mainImageUrl:{type:String,default:()=>"https://b.yzcdn.cn/public_files/43a963968cd87be39c3cfc62e624d451.png"},startTimeText:String,liveTitle:String,subscribeInfo:Object,needContact:Boolean,mpInfo:Object},computed:{btnText(){return this.subscribeInfo.subscribeType===i.e.seckill?"立即秒杀":this.subscribeInfo.subscribeType===i.e.coupon?"立即购买":"立即前往"}},methods:{onClose(){this.$emit("close")},handleGoLive(){this.$emit("handleGoLive")}},ud:!0},r=s("9ZMt");t.default=r.default.component(n)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/live-popup/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dqvm",Object.assign({},require("~/v.js").modules,{dqvm:function(o,e,t){t.r(e);var r={props:{goodsImage:String,title:String,oldPrice:Number,nowPrice:Number,useBottomSlot:Boolean,goodsInfo:Object},data:()=>({}),computed:{btnText(){return this.goodsInfo.isCoupon?"直播券后价":"直播秒杀价"}},methods:{},mounted(){},ud:!0},n=t("9ZMt");e.default=n.default.component(r)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/popup-card/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Xbm8",Object.assign({},require("~/v.js").modules,{Xbm8:function(o,e,t){t.r(e);var s={props:{show:Boolean,goodsInfo:{type:Object}},computed:{topText(){return this.goodsInfo.isCoupon?"预约成功！请留意优惠开抢提醒":"预约成功！请留意秒杀提醒"}},methods:{onClose(){this.$emit("close")}},ud:!0},r=t("9ZMt");e.default=r.default.component(s)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/reserve-popup/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("j2Ps",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{j2Ps:function(e,i,s){s.r(i);var t=s("AGZf"),r=s("DWMj"),a=s("pLKq"),n={name:"seckill-card",props:{info:Object,classname:String,isLiving:Boolean,needContact:Boolean,index:Number,isSwiper:Boolean},data:()=>({}),computed:{cardClassName(){return 0===this.index||this.isSwiper?"first-card":""}},methods:{handleSubscribe(e){var{activityId:i,subscribeStatus:s}=e;s?Object(t.a)("秒杀开始时将会推送提醒"):this.$emit("handleSubscribe",{subscribeType:r.e.seckill,subscribeId:i,itemInfo:this.info})},handleGoLive(){this.$emit("handleGoLive")},handleCardClick(){a.a.NoticePage_ViewSecondKillProducts()}},mounted(){},ud:!0},c=s("9ZMt");i.default=c.default.component(n)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/SeckillCard.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pmMg",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{pmMg:function(e,i,t){t.r(i);var s=t("9ZMt"),r=t("DWMj"),l={name:"seckill",props:{list:Array,seckillShowType:Number,isLiving:Boolean,needContact:Boolean},data:()=>({}),computed:{isSwiper(){return this.seckillShowType===r.d.isSwiper},swiperStyle:()=>"height: "+s.default.style.useTvw(190*2.66)+"; margin-bottom:  -"+s.default.style.useTvw(53.2)},methods:{handleSubscribeClick(e){this.$emit("handleSubscribe",e)},handleGoLiveClick(){this.$emit("handleGoLive")}},mounted(){},ud:!0};i.default=s.default.component(l)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/components/seckill/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eI+d",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"eI+d":function(e,i,t){t.r(i);var s=t("Fcif"),r=t("AGZf"),o=t("pLKq"),n=t("DWMj"),a=t("JXyx"),h=t("ll8U"),d=t("9ZMt"),c=t("w2Y9"),l=t.n(c),v=t("NbSj"),u=t("Njec"),b=t("/duV"),I=getApp(),p={data:()=>({kdtId:I.getKdtId(),GoodsType:n.a,sharePopShow:!1,noReserveShow:!1,subscriptionTipShow:!1,livingStatus:n.b.pending,livingInfo:null,reserveInfo:null,isPromoter:!1,loading:!1,finished:!1,liveInfo:null,livePreviewId:0,templateId:0,seckill:[],coupon:[],goods:[],selectGoodsInfo:null,mpInfo:{},subscribeInfo:{},reservePopupShow:!1,livePopupShow:!1,endLivePopupShow:!1,videoIdIsRight:!0,initialized:!1}),computed:{isLiving(){return this.livingStatus==n.b.living},bigBtnText(){var e;return this.isPromoter?"分享赚钱":this.isLiving?"进入直播":null!=(e=this.liveInfo)&&e.subscribeStatus?"已预约":"预约直播"},bannerBtnText(){var e;return this.isLiving?"进入直播":null!=(e=this.liveInfo)&&e.subscribeStatus?"已预约":"预约直播"},bannerStatus(){return this.livingStatus===n.b.end?n.b.pending:this.livingStatus},canGoLive(){var e;return!!this.livingInfo&&this.isLiving&&(null==(e=this.liveInfo)?void 0:e.liveType)===n.c.isUnion},canGoVideo(){var e,i;return this.videoIdIsRight&&this.isLiving&&(null==(e=this.liveInfo)?void 0:e.shortVideoId)&&(null==(i=this.liveInfo)?void 0:i.liveType)===n.c.isSelf},needContact(){return!this.canGoLive&&!this.canGoVideo}},async mounted(){o.a.init(this.ctx),this.initQuery(),await this.initOwnerKdt();var{seller:e,from_params:i}=this.query;!e||i?(await this.enterShop(),I.storage.set("currentLivePreviewId",this.livePreviewId),this.bindSeller(),this.initMpInfo(),this.initLiveInfo(),Object(a.b)(),this.fetchListAuto(),Object(u.j)({livePreviewId:this.livePreviewId}).then(e=>{this.templateId=e.activityNotifyTemplateId}),await this.initIsPromoter(),this.initialized=!0,o.a.enterpage({spm:this.ctx.logger.getSpm()})):this.fixFromParams()},methods:{initQuery(){var e=this.ctx.env.getQuery(),{livePreviewId:i,id:t,seller:r,sl:o,ut:n}=e;if(r=r||o,e.scene){var a="?"+e.scene;i=l.a.get("livePreviewId",a)||l.a.get("id",a),r=l.a.get("seller",a)||l.a.get("sl",a),n=l.a.get("ut",a)}e=Object(s.a)({},e,{livePreviewId:i,seller:r,ut:n}),this.query=e,this.livePreviewId=i||t},async initOwnerKdt(){var{isChainStore:e}=await this.getChainStoreInfo();if(e){var{kdtId:i}=this.query;i||(await Object(u.d)({livePreviewId:this.livePreviewId}).then(e=>{i=e.kdtId}).catch(e=>{Object(r.a)((null==e?void 0:e.msg)||"获取店铺失败，请重试"),this.endLivePopupShow=!0})),this.ownerKdtId=i}},async enterShop(){var{isChainStore:e,rootKdtId:i}=await this.getChainStoreInfo();if(!e)return Promise.resolve();this.rootKdtId=i;var t=i===this.ownerKdtId,s={redirectUrl:l.a.add(this.ctx.env.route,this.query)};t||(s.forceKdtId=this.ownerKdtId,this.kdtId=this.ownerKdtId);var[r]=this.ctx.process.invoke("autoEnterShop",this.query,s);return r.then(e=>{e&&(this.kdtId=e)})},fixFromParams(){var{seller:e}=this.query,i=l.a.add("packages/wxvideo/preview/index",Object(s.a)({},this.query,{from_params:"sl~"+e+"!online_kdt_id~"+this.kdtId}));d.default.navigate({url:i,type:"redirectTo"})},onSharePopClose(){this.sharePopShow=!1},onNoReservePopClose(){this.noReserveShow=!1},bindSeller(){var{seller:e,from_params:i,ut:t}=this.query;if(e){o.a.hasSeller=1,t&&(o.a.sellerRole=+t);var s={sellerFrom:e,fromParams:i};t==n.j.guide&&(s.shoppingGuideBindSourceType=24),Object(u.a)(s)}},getChainStoreInfo(){return new Promise(e=>{this.chainStoreInfo&&e(this.chainStoreInfo),I.getShopInfo().then(i=>{this.chainStoreInfo=i.chainStoreInfo||{},e(this.chainStoreInfo)}),setTimeout(()=>{if(!this.chainStoreInfo){var i=Object(b.getRootKdtId)();this.chainStoreInfo={isChainStore:!0,rootKdtId:i},e(this.chainStoreInfo)}},1e3)})},initLiveInfo(){Object(u.e)({livePreviewId:this.livePreviewId}).then(e=>{if(null!=e&&e.livePreviewId){var i=Object(a.c)(e);o.a.livePlanId=i.livePlanId,I.storage.set("videoAlias",i.videoAlias),this.liveInfo=i,this.initLiveStatus(),this.initWxLiveInfo(),this.initReserveInfo()}else this.endLivePopupShow=!0}).catch(e=>{r.a.fail((null==e?void 0:e.msg)||"获取失败，请重试"),this.endLivePopupShow=!0})},initMpInfo(){Object(u.c)().then(e=>{this.mpInfo=Object(a.d)(e)})},initIsPromoter(){return Object(u.b)().then(async e=>{var i=[n.j.salesman,n.j.guide].includes(e.userType);this.isPromoter=i,o.a.role=e.userType})},async initLiveStatus(){var{livePlanStartTime:e,livePlanEndTime:i,videoId:t,liveType:s}=this.liveInfo,r=await Object(h.a)({livePlanStartTime:e,livePlanEndTime:i,finderUserName:t,liveType:s});this.livingStatus=r,r==n.b.living&&(await this.initSubscribeInfo(),this.livePopupShow=!0),r==n.b.end&&(this.endLivePopupShow=!0)},async initWxLiveInfo(){var e=await Object(h.b)({finderUserName:this.liveInfo.videoId});o.a.isSameSubject=1,this.livingInfo=e},async initReserveInfo(){var e=await Object(h.c)({finderUserName:this.liveInfo.videoId});this.reserveInfo=e},initSubscribeInfo(){var{livePreviewId:e,subscribeType:i,subscribeId:t}=this.query;if(t)return Object(u.i)({livePreviewId:e,subscribeType:i,subscribeId:t}).then(e=>{this.subscribeInfo=Object(a.e)(e)})},fetchListAuto(){return this.loading=!0,Object(a.a)({livePreviewId:this.livePreviewId}).then(e=>{e?(this.loading=!1,e.seckill&&(this.seckill=[...this.seckill,...e.seckill]),e.coupon&&(this.coupon=[...this.coupon,...e.coupon]),e.goods&&(this.goods=[...this.goods,...e.goods])):this.finished=!0})},subscribeCallback(e){var{subscribeType:i,subscribeId:t=0}=e,{seller:s}=this.query,o={livePreviewId:this.livePreviewId,subscribeType:i,subscribeId:t};return s&&(o.seller=s),Object(u.l)(o).then(e=>{if(e){var s=this[n.f[i]].find(e=>e.id==t);s&&(s.subscribeStatus=!0),0==t&&(this.liveInfo.subscribeStatus=!0)}else r.a.fail("订阅失败")})},handleSubscribeClick(e){var{subscribeType:i,subscribeId:t,itemInfo:s}=e;o.a.handleSubscribeClick(i),this.requestSubscribeMessage({subscribeType:i,subscribeId:t,itemInfo:s})},handleBannerBtnClick(){var e;this.isLiving?this.goToWxliveOrVideo():null!=(e=this.liveInfo)&&e.subscribeStatus?Object(r.a)("直播开始后将会推送提醒"):(o.a.PreviewPage_BookingLiveBroadcast(),this.requestSubscribe({subscribeType:n.e.liveOrGoods,subscribeId:0}))},handleBannerClick(){this.isLiving&&(o.a.NoticePage_GoToLive({scene:1,subscribeType:this.subscribeInfo.subscribeType}),this.goToWxliveOrVideo())},handleContactClick(e){var{livePreviewId:i}=this.query;Object(u.k)({livePreviewId:i,hpKdtId:this.rootKdtId,chainJoinKdtId:this.kdtId,ownerKdtId:this.ownerKdtId}),o.a.NoticePage_GoToLive({scene:e,subscribeType:this.subscribeInfo.subscribeType}),this.goToWxliveOrVideo()},handleShareBtnClick(){o.a.userShare()},handleBigShareBtnClick(){this.checkIsSameBody()&&(o.a.NoticePage_ShareMakeMoney(),this.handleSubscriptionTipPop().then(()=>{d.default.$native.requestSubscribeMessage({tmplIds:[this.templateId],success:e=>{JSON.stringify(e).indexOf("accept")>-1&&Object(u.l)({subscribeType:5,subscribeId:0,livePreviewId:this.livePreviewId})},complete:()=>{this.subscriptionTipShow=!1,this.sharePopShow=!0}})}))},handleBigBtnClick(){var e;if(this.isLiving)return o.a.NoticePage_GoToLive({scene:2,subscribeType:this.subscribeInfo.subscribeType}),void this.goToWxliveOrVideo();null!=(e=this.liveInfo)&&e.subscribeStatus?Object(r.a)("直播开始后将会推送提醒"):(o.a.NoticePage_BottomBookingLiveBroadcast(),this.requestSubscribe({subscribeType:n.e.liveOrGoods,subscribeId:0}))},handlePopGoLiveClick(){o.a.handleGoNow(this.subscribeInfo.subscribeType||1),this.goToWxliveOrVideo()},handleGoLiveClick(e){o.a.LiveBroadcast_GrabItNow({scene:e}),this.goToWxliveOrVideo()},goToWxliveOrVideo(){var{livePreviewId:e}=this.query,{videoId:i,shortVideoId:t}=this.liveInfo;Object(u.k)({livePreviewId:e,hpKdtId:this.rootKdtId,chainJoinKdtId:this.kdtId,ownerKdtId:this.ownerKdtId}),this.canGoLive?Object(h.d)({finderUserName:i}):this.canGoVideo?Object(h.e)({finderUserName:i,feedId:t}).then(()=>{this.videoIdIsRight=!0}).catch(e=>{5!=(null==e?void 0:e.errCode)&&(this.videoIdIsRight=!1,Object(r.a)("网络异常，请再次点击重试"))}):this.needContact&&o.a.goToLive({type:n.i.contact})},handleSubscriptionTipPop(){var e=[this.templateId];return new Promise(i=>{d.default.$native.getSetting({withSubscriptions:!0,success:t=>{var{subscriptionsSetting:s}=t,r=!1;s.itemSettings?e.forEach(e=>{s.itemSettings[e]||(r=!0)}):r=!0,r&&(this.subscriptionTipShow=!0),i(r)},fail:()=>{Object(r.a)("请重新登录"),i()}})})},checkIsSameBody(){var{liveType:e}=this.liveInfo;return!!this.isLiving||e===n.c.isSelf||(this.livingInfo?!!this.reserveInfo||(this.noReserveShow=!0,!1):(v.a.confirm({message:"视频号和小程序非同主体，无法预约或分享。请反馈商家在直播活动页设置为不同主体，并填写相关信息。",confirmButtonText:"我知道了",showCancelButton:!1,confirmButtonColor:"#EE0A24"}),!1))},requestSubscribe(e){var{liveType:i}=this.liveInfo;if(i===n.c.isUnion){if(!this.checkIsSameBody())return;this.requestSubscribeWxVideo(e)}i===n.c.isSelf&&this.requestSubscribeMessage(e)},requestSubscribeWxVideo(e){var{subscribeType:i,subscribeId:t}=e;Object(h.f)().then(()=>{var e={subscribeType:i,subscribeId:t,subscribeWechat:!0,livePreviewId:this.livePreviewId};Object(u.l)(e).then(()=>{this.liveInfo.subscribeStatus=!0})})},async requestSubscribeMessage(e){var{subscribeType:i,subscribeId:t,itemInfo:s}=e,a=[this.templateId];await this.handleSubscriptionTipPop(),d.default.$native.requestSubscribeMessage({tmplIds:a,success:e=>{if(JSON.stringify(e).indexOf("accept")>-1)o.a.reserveLive({type:n.g.noticeSuccess}),this.subscribeCallback({subscribeType:i,subscribeId:t}),s?(this.selectGoodsInfo=s,this.reservePopupShow=!0):Object(r.a)("预约成功！请留意开播提醒");else if(JSON.stringify(e).indexOf("reject")>-1){if(o.a.reserveLive({type:n.g.noticeFail}),i==n.e.coupon)return void Object(r.a)("预约失败，优惠开抢无法通知你");if(i==n.e.seckill)return void Object(r.a)("预约失败，秒杀开抢无法通知你");Object(r.a)("预约失败，优惠开抢无法通知你")}},fail:e=>{o.a.reserveLive({type:n.g.noticeFail});var i="订阅微信通知失败";e.errMsg&&e.errMsg.indexOf("switched off")>-1&&(i="请在小程序设置中允许订阅消息"),r.a.fail(i)},complete:()=>{this.subscriptionTipShow=!1}})},onCloseReservePopup(){this.reservePopupShow=!1},onCloseLivePopup(){this.livePopupShow=!1},onCloseEndLivePopup(){this.endLivePopupShow=!1}},ud:!0};i.default=d.default.component(p)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-live-preview-container-local/rt/Main.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4VnS",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"4VnS":function(e,t,i){i.r(t);var r=i("9ZMt"),s=i("AGZf"),o=i("NbSj"),n=i("w2Y9"),a=i.n(n),h=i("B34N"),d=i("JCVJ"),c=i("2cmo"),l=i("/duV"),p=i("Brhd"),u=getApp(),v={data:()=>({shop:{},pageIndex:0,list:[],subscriptionTipShow:!1,loading:!1,finished:!1,currentLivePreviewId:0,currentLiveId:0,sharePopShow:!1,noReserveShow:!1,isPromoter:!1,promoterKdtId:0}),async mounted(){await this.initIsPromoter(),this.enterShop().then(()=>{p.a.enterpage({spm:this.ctx.logger.getSpm()}),this.getList()})},methods:{async enterShop(){var{isChainStore:e}=await this.getChainStoreInfo();if(!e)return Promise.resolve();var t=this.ctx.env.getQuery(),i={redirectUrl:a.a.add(this.ctx.env.route,t)};this.promoterKdtId&&(i.forceKdtId=this.promoterKdtId,this.kdtId=this.promoterKdtId);var[r]=this.ctx.process.invoke("autoEnterShop",t,i);return r.then(e=>{e&&(this.kdtId=e)})},getChainStoreInfo(){return new Promise(e=>{this.chainStoreInfo&&e(this.chainStoreInfo),u.getShopInfo().then(t=>{this.chainStoreInfo=t.chainStoreInfo||{},e(this.chainStoreInfo)}),setTimeout(()=>{if(!this.chainStoreInfo){var t=Object(l.getRootKdtId)();this.chainStoreInfo={isChainStore:!0,rootKdtId:t},e(this.chainStoreInfo)}},1e3)})},initIsPromoter(){return Object(h.a)().then(async e=>{var t=[d.b.salesman,d.b.guide].includes(e.userType);this.promoterKdtId=e.kdtId,this.isPromoter=t,p.a.role=e.userType})},handleFresh(){r.default.navigate({url:"packages/wxvideo/promotion-list/index",type:"redirectTo"})},async getSubscribeTemplate(e){return this.templateId?this.templateId:Object(h.c)({livePreviewId:e}).then(e=>(this.templateId=e.activityNotifyTemplateId,this.templateId))},handleCardClick(e){var t="packages/wxvideo/preview/index?livePreviewId="+e+"&isFromList=1";r.default.navigate({url:t,type:"navigateTo"})},handleSubscriptionTipPop(e){var t=[e];return new Promise(e=>{r.default.$native.getSetting({withSubscriptions:!0,success:i=>{var{subscriptionsSetting:r}=i,s=!1;r.itemSettings?t.forEach(e=>{r.itemSettings[e]||(s=!0)}):s=!0,s&&(this.subscriptionTipShow=!0),e(s)}})})},async checkIsSameBody(e){var{liveType:t,videoId:i,livingStatus:r}=e;if(t===d.a.isSelf)return!0;if(r===c.a.living)return!0;try{await Object(c.b)({finderUserName:i})}catch(e){return o.a.confirm({message:"视频号和小程序非同主体，无法预约或分享。请反馈商家在直播活动页设置为不同主体，并填写相关信息。",confirmButtonText:"我知道了",showCancelButton:!1,confirmButtonColor:"#EE0A24"}),!1}try{await Object(c.c)({finderUserName:i})}catch(e){return this.noReserveShow=!0,!1}return!0},async handleBtnClick(e){var{livePreviewId:t,livePlanId:i,liveType:o,videoId:n,livingStatus:a}=e;if(this.isPromoter){if(await this.checkIsSameBody({liveType:o,videoId:n,livingStatus:a})){p.a.PreviewPromotion_ShareMakeMoney({live_id:i});var d=await this.getSubscribeTemplate(t);try{await this.handleSubscriptionTipPop(d)}catch(e){}r.default.$native.requestSubscribeMessage({tmplIds:[d],success:e=>{JSON.stringify(e).indexOf("accept")>-1&&Object(h.d)({subscribeType:5,subscribeId:0,livePreviewId:t})},complete:()=>{this.subscriptionTipShow=!1,this.currentLivePreviewId=t,this.currentLiveId=i,this.sharePopShow=!0}})}}else Object(s.a)("非分销员/导购员不可分享")},onSharePopClose(){this.sharePopShow=!1},onNoReservePopClose(){this.noReserveShow=!1},getList(){this.loading=!0,this.pageIndex+=1,Object(h.b)({pageIndex:this.pageIndex,pageSize:10}).then(e=>{this.loading=!1;var{items:t}=e;t=Object(c.d)(t),this.list=[...this.list,...t],t.length<5&&(this.finished=!0)}).catch(e=>{s.a.fail((null==e?void 0:e.msg)||"获取失败，请重试")})}},ud:!0};t.default=r.default.component(v)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-promotion-list-local/rt/Main.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g2nk",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{g2nk:function(e,c,d){d.r(c);var t=d("9ZMt"),a=d("y3Yi"),i=d("pVz3"),h=d("8mzt");function r(e,c){c=c||{},h.a.log({appName:"wsc",logIndex:"new_wsc_weapp_log",level:"info",name:"[weapp]-wxvideo-"+e,message:JSON.stringify(c)})}var n={name:"PrincipalValidate",props:{checkType:Number,checkId:Number},data:()=>({}),async mounted(){if(this.checkType&&this.checkId){var e=Number(this.checkType),c=await Object(i.a)({checkId:this.checkId,checkType:e});c&&c.videoId&&Object(a.a)({finderUserName:c.videoId}).then(()=>{Object(a.b)({finderUserName:c.videoId}).then(d=>{Object(i.b)({checkType:e,checkId:c.checkId,kdtId:c.kdtId,checkPass:!0,noticeInfo:d||{},wechatAppId:c.wechatAppId,videoId:c.videoId})}).catch(d=>{r("获取视频号直播预告信息",d);var t=d;try{t=JSON.stringify(d)}catch(e){t=""}Object(i.b)({checkType:e,checkId:c.checkId,kdtId:c.kdtId,checkPass:!0,noticeInfo:{},wechatAppId:c.wechatAppId,videoId:c.videoId,extreMap:{channelsLiveNoticeInfoError:t}})})}).catch(d=>{r("获取视频号直播信息",d);var t=d;try{t=JSON.stringify(d)}catch(e){t=""}Object(i.b)({checkType:e,checkId:c.checkId,kdtId:c.kdtId,checkPass:!1,wechatAppId:c.wechatAppId,videoId:c.videoId,extreMap:{channelsLiveInfoError:t}})})}},methods:{handleConfirm(){t.default.navigate({url:"/packages/home/dashboard/index",type:"navigateTo"})}},ud:!0};c.default=t.default.component(n)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/components/principal-validate/index.js");
 		__wxRoute = 'packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.js';	define("packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XJTv",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{XJTv:function(e,t,c){c.r(t);var r=c("w2Y9"),i=c.n(r),a=c("cDCN"),d=getApp(),s={data:()=>({kdtId:d.getKdtId(),checkType:"",checkId:""}),computed:{isPrincipalValidate(){return Number(this.checkType)===a.a.PrincipalValidate}},mounted(){var e=this.ctx.env.getQuery();if(e.scene){var t="?"+e.scene;this.checkId=i.a.get("id",t),this.checkType=i.a.get("ct",t)}},ud:!0},u=c("9ZMt");t.default=u.default.component(s)}})); 
 			}); 	require("packages/wxvideo/rt/ext-tee-wxvideo-wxvideo-validate-local/rt/Main.js");
 		__wxRoute = 'packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js';	define("packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qbt2",Object.assign({},require("~/v.js").modules,{qbt2:function(e,t,r){r.r(t);var u={props:{noAutoAuth:{type:Boolean,default:!1},zIndex:{type:Number,default:10001}},ud:!0},o=r("9ZMt");t.default=o.default.component(u)}})); 
 			}); 	require("packages/wxvideo/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js");
 		__wxRoute = 'packages/wxvideo/fastbuy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/fastbuy/index.js';	define("packages/wxvideo/fastbuy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("PJdQ",{PJdQ:function(r,e){Page({})}}); 
 			}); 	require("packages/wxvideo/fastbuy/index.js");
 		__wxRoute = 'packages/wxvideo/cps/click/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/cps/click/index.js';	define("packages/wxvideo/cps/click/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Gyzd",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Gyzd:function(e,a,r){r.r(a);var s=r("Fcif"),i=r("+I+c"),d=r("2wjL"),o=r("f6Yk"),t=r("taYb"),c=r("kU3e"),u=r("6HeT"),l=["s","yzkEx","z","e","pid"],p=getApp();Page({onLoad(e){var a=Object(c.a)(e),r=t.a.toCamelCase(a),{s:g,yzkEx:j,z:x,e:z,pid:b}=r,k=Object(i.a)(r,l),n=x||j,v=((p.logger.getGlobal()||{}).user||{}).uuid,y=g.split(":"),m=y[0],f=y[1];Object(o.b)({atr_uuid:v,yzk_ex:n}),u.a(Object(s.a)({},k,{code:f,alias:m,atrUuid:v,yzkEx:n,pid:b}));var O={alias:m,yzkEx:n,code:f,pid:b,fromMass:r.fromMass},q="/pages/goods/detail/index";void 0!==z&&1==+z.split(":")[1]&&(q="/packages/wxvideo/cps/coupon/index");wx.redirectTo({url:d.a.add(q,O)})}})}})); 
 			}); 	require("packages/wxvideo/cps/click/index.js");
 		__wxRoute = 'packages/wxvideo/cps/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/cps/coupon/index.js';	define("packages/wxvideo/cps/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HSO4",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{HSO4:function(o,t,s){s.r(t);var a=s("Fcif"),i=s("xyw3"),e=s("2wjL"),c=s("KEq0"),n=s.n(c),u=s("qJXH"),p=s("drHm"),d=getApp();Object(u.b)({data:{info:{},isShowCoupon:!1,isShowToast:!1,couponToastMsg:"",query:{},toastStatusMap:{success:{src:"https://b.yzcdn.cn/public_files/b2a949c08a4918c4e03c78058c8b4f02.png"},fail:{src:"https://b.yzcdn.cn/public_files/bf076cc3428e16e570da3b1997a74f43.png"}},toastStatus:"success"},onLoad(o){var{code:t}=o;this.setData({query:o}),this.fetchCPSCoupon(t)},fetchCPSCoupon(o){p.a.fetchCpsCouponByShortCode({linkId:o}).then(o=>{var t=o;t.goodsDiscountPrice=Object(i.a)(t.goodsDiscountPrice).toYuan(),t.goodsPrice=Object(i.a)(t.goodsPrice).toYuan(),t.goodsMainPic=n()(t.goodsMainPic,"!646x646.jpg"),t.kdtLogo=n()(t.kdtLogo,"!56x56.jpg");var{couponId:s}=t;void 0===s&&this.setData({couponToastMsg:"优惠券已失效/已抢完",isShowToast:!0,toastStatus:"fail"}),this.setData({info:t,isShowCoupon:!0}),1!==t.couponStatus&&setTimeout(()=>{this.jumpToDetail()},3e3)})},jumpToShopClick(){var{couponId:o}=this.data.info;if(void 0!==o){var{kdtId:t}=this.data.info;d.logger&&d.logger.log({et:"click",ei:"cps_coupon_go_to_shop_home",en:"跳转店铺页面",pt:"cpsCoupon",params:{kdtId:t}})}},jumpToDetail(){var{query:o}=this.data,t=e.a.add("/pages/goods/detail/index",Object(a.a)({},o));wx.redirectTo({url:t})},jumpToDetailClick(){var{couponId:o}=this.data.info;void 0!==o&&(this.goodDetailLog(),this.getCoupon())},goodDetailLog(){var{goodsAlias:o,couponId:t}=this.data.info;d.logger&&d.logger.log({et:"click",ei:"cps_coupon_goods_cover",en:"商品主图点击次数",pt:"cpsCoupon",params:{alias:o,couponId:t}})},couponButtonLog(){var{couponId:o,goodsAlias:t}=this.data.info;d.logger&&d.logger.log({et:"click",ei:"cps_coupon_button",en:"领券按钮点击次数",pt:"cpsCoupon",params:{couponId:o,alias:t}})},getCoupon(){var{couponStatus:o,kdtId:t,couponId:s,goodsAlias:a,atrPs:i,promotionId:e}=this.data.info;1===o&&p.a.collectCpsCoupon({atrPs:i,couponId:s,goodsAlias:a,kdtId:t,promotionId:e}).then(()=>{this.setData({couponToastMsg:"领取成功",isShowToast:!0}),setTimeout(()=>{this.jumpToDetail()},1500)}).catch(o=>{100011==+o.code?this.setData({couponToastMsg:"领取已达上限",isShowToast:!0}):this.setData({couponToastMsg:"优惠券领取失败",isShowToast:!0}),setTimeout(()=>{this.jumpToDetail()},1500)})},couponClick(){var{couponId:o}=this.data.info;void 0!==o&&(this.couponButtonLog(),this.getCoupon())}})}})); 
 			}); 	require("packages/wxvideo/cps/coupon/index.js");
 		__wxRoute = 'packages/wxvideo/promotion-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/promotion-list/index.js';	define("packages/wxvideo/promotion-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("P5Jz",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{P5Jz:function(n,u,i){i.r(u);i("TS6t"),i("6Cji")},PODy:function(n,u){},TQjy:function(n,u){},cNx5:function(n,u){},eaG3:function(n,u){},nCvr:function(n,u){},rYuM:function(n,u){},y2On:function(n,u){},z66c:function(n,u){}})); 
 			}); 	require("packages/wxvideo/promotion-list/index.js");
 		__wxRoute = 'packages/wxvideo/preview/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/preview/index.js';	define("packages/wxvideo/preview/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("egVe",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{AOfP:function(n,u){},PODy:function(n,u){},TQjy:function(n,u){},cNx5:function(n,u){},egVe:function(n,u,c){c.r(u);c("VqNb"),c("N3vH")},nCvr:function(n,u){},rYuM:function(n,u){},y2On:function(n,u){},z66c:function(n,u){}})); 
 			}); 	require("packages/wxvideo/preview/index.js");
 		__wxRoute = 'packages/wxvideo/validate/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wxvideo/validate/index.js';	define("packages/wxvideo/validate/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uo8O",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{pabg:function(r,e){},uo8O:function(r,e,u){u.r(e);u("pYXF"),u("UHFp")}})); 
 			}); 	require("packages/wxvideo/validate/index.js");
 	