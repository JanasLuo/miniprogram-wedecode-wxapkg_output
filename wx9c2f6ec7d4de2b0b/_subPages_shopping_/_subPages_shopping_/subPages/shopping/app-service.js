/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx8=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx8:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx8 || [];
function gz$gwx8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_1
__WXML_GLOBAL__.ops_cached.$gwx8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'attrCommonData']])
Z(z[0])
Z([3,'tapCloseAttrsFn'])
Z([[7],[3,'buyType']])
Z([1,true])
Z(z[4])
Z([1,1])
Z(z[4])
Z(z[4])
Z([[7],[3,'primaryColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_1
}
function gz$gwx8_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_2)return __WXML_GLOBAL__.ops_cached.$gwx8_2
__WXML_GLOBAL__.ops_cached.$gwx8_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comboItem text-14 text-gray-33 text-center bg-white px-16'])
Z([3,'coidx'])
Z([3,'co'])
Z([[6],[[7],[3,'pa']],[3,'Combos']])
Z([3,'id'])
Z([a,[3,'combo-product-item flex flex-col items-center relative mr-8 mb-13 pb-12 rounded-lg overflow-hidden border-1 border-solid border-gray-ee '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'co']],[3,'num']],[1,0]],[1,'itemHasCart'],[1,'']]])
Z([a,[3,'cp_'],[[2,'+'],[[6],[[7],[3,'pa']],[3,'id']],[[7],[3,'coidx']]]])
Z([[2,'||'],[[6],[[7],[3,'co']],[3,'isOutOfStock']],[[2,'=='],[[6],[[7],[3,'combo']],[3,'isEffective']],[1,false]]])
Z([3,'previewProduct'])
Z([3,'mt-8 cmFz-14'])
Z([[7],[3,'coidx']])
Z([[7],[3,'paidx']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'comboPageType']],[1,0]],[[6],[[7],[3,'co']],[3,'subName']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'comboPageType']],[1,1]],[[6],[[7],[3,'co']],[3,'subName']]])
Z([[6],[[7],[3,'co']],[3,'subName']])
Z([[2,'>'],[[6],[[7],[3,'co']],[3,'additionMoney']],[1,0]])
Z([3,'product-price flex-auto'])
Z([[7],[3,'hidePrice']])
Z([[6],[[7],[3,'co']],[3,'priceFlt']])
Z([3,'flex-none'])
Z(z[7])
Z([a,[3,'cart-operate '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'co']],[3,'num']],[1,0]],[1,'hasInCart'],[1,'']]])
Z([[2,'=='],[[6],[[7],[3,'pa']],[3,'optionQuantity']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'co']],[3,'productattributepackages']],[[2,'!'],[[6],[[7],[3,'pa']],[3,'optionQuantity']]]])
Z([3,'tapAddCombo'])
Z([3,'cart-operate_btn attrNew attr  mb-4'])
Z(z[10])
Z(z[11])
Z(z[23])
Z([[2,'!'],[[6],[[7],[3,'pa']],[3,'optionQuantity']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'pa']],[3,'Combos']],[3,'length']],[1,6]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_2);return __WXML_GLOBAL__.ops_cached.$gwx8_2
}
function gz$gwx8_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_3)return __WXML_GLOBAL__.ops_cached.$gwx8_3
__WXML_GLOBAL__.ops_cached.$gwx8_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'combo-package-content-inner'])
Z([[6],[[7],[3,'pa']],[3,'selectProductText']])
Z([3,'coidx'])
Z([3,'co'])
Z([[6],[[7],[3,'pa']],[3,'Combos']])
Z([3,'id'])
Z([3,'product-info flex-auto flex flex-column'])
Z([3,'previewProduct'])
Z([3,'flex-auto'])
Z([[7],[3,'coidx']])
Z([[7],[3,'paidx']])
Z([3,'product-name cmFz-14'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'comboPageType']],[1,0]],[[6],[[7],[3,'co']],[3,'subName']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'comboPageType']],[1,1]],[[6],[[7],[3,'co']],[3,'subName']]])
Z([[2,'>'],[[6],[[7],[3,'co']],[3,'additionMoney']],[1,0]])
Z([3,'product-price flex-auto'])
Z([[7],[3,'hidePrice']])
Z([[6],[[7],[3,'co']],[3,'priceFlt']])
Z([[2,'&&'],[[2,'!='],[[7],[3,'comboPageType']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'pa']],[3,'Combos']],[3,'length']],[1,6]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_3);return __WXML_GLOBAL__.ops_cached.$gwx8_3
}
function gz$gwx8_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_4)return __WXML_GLOBAL__.ops_cached.$gwx8_4
__WXML_GLOBAL__.ops_cached.$gwx8_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'proPreData']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx8_4);return __WXML_GLOBAL__.ops_cached.$gwx8_4
}
function gz$gwx8_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_5)return __WXML_GLOBAL__.ops_cached.$gwx8_5
__WXML_GLOBAL__.ops_cached.$gwx8_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'ifRemoveSel']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx8_5);return __WXML_GLOBAL__.ops_cached.$gwx8_5
}
function gz$gwx8_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_6)return __WXML_GLOBAL__.ops_cached.$gwx8_6
__WXML_GLOBAL__.ops_cached.$gwx8_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page comboStyle_'],[[7],[3,'comboPageType']],[3,' '],[[7],[3,'appFontSizeStyle']]])
Z([[7],[3,'primaryColor']])
Z([[2,'=='],[[7],[3,'comboPageType']],[1,2]])
Z([3,'py-20 bg-white sticky top-0 z-10 relative'])
Z([3,'bindShareTap'])
Z([[7],[3,'descBeforHeight']])
Z([3,'paidx'])
Z([3,'pa'])
Z([[6],[[7],[3,'combo']],[3,'Packages']])
Z([3,'id'])
Z(z[4])
Z([[2,'=='],[[7],[3,'comboPageType']],[1,0]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[2,'=='],[[7],[3,'comboPageType']],[1,1]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'page-footer'])
Z([[2,'=='],[[6],[[7],[3,'combo']],[3,'usageForRecruitCustomer']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'comboPageType']],[1,2]],[[2,'>'],[[6],[[7],[3,'selectShowProducts']],[3,'length']],[1,0]]])
Z([[7],[3,'selectShowProducts']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'canClose']])
Z([3,'combo-cart flex flex-acenter flex-jbetween'])
Z([3,'combo-amount'])
Z([[2,'>'],[[2,'!'],[[7],[3,'cartComboPeice']]],[1,0]])
Z([[7],[3,'hidePrice']])
Z([[2,'>'],[[7],[3,'cartComboPeiceFlt']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'industry']],[1,'餐饮行业']],[[2,'||'],[[2,'>'],[[7],[3,'originalPrice']],[[7],[3,'cartComboPeice']]],[[2,'>'],[[7],[3,'originalAddPrice']],[[7],[3,'cartComboPeice']]]]])
Z([[2,'>'],[[6],[[7],[3,'combo']],[3,'customerLimitTimes']],[1,0]])
Z([3,'foot_btn'])
Z([[7],[3,'contactData']])
Z([[2,'!'],[[7],[3,'cartComboReady']]])
Z(z[36])
Z([[7],[3,'isTableIn']])
Z([[2,'||'],[[2,'||'],[[7],[3,'hideBuyNow']],[[7],[3,'isTableIn']]],[[7],[3,'showPassUse']]])
Z(z[38])
Z([3,'flex:1;'])
Z(z[11])
Z([[7],[3,'showAttrCommonView']])
Z([[7],[3,'attrCommonData']])
Z([3,'confirmCart'])
Z([3,'tapCloseAttrsFn'])
Z([[7],[3,'attrCommonBuyType']])
Z([1,true])
Z([1,1])
Z(z[43])
Z(z[48])
Z(z[1])
Z([3,'specialShareCallBack'])
Z([[7],[3,'currentShare']])
Z([3,'productDetails'])
Z([[7],[3,'imagePaths']])
Z([[7],[3,'otherInfo']])
Z([[7],[3,'qrCodeOptions']])
Z([[7],[3,'shareShow']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_6);return __WXML_GLOBAL__.ops_cached.$gwx8_6
}
function gz$gwx8_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_7)return __WXML_GLOBAL__.ops_cached.$gwx8_7
__WXML_GLOBAL__.ops_cached.$gwx8_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_7);return __WXML_GLOBAL__.ops_cached.$gwx8_7
}
function gz$gwx8_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_8)return __WXML_GLOBAL__.ops_cached.$gwx8_8
__WXML_GLOBAL__.ops_cached.$gwx8_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loadOver']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_8);return __WXML_GLOBAL__.ops_cached.$gwx8_8
}
function gz$gwx8_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_9)return __WXML_GLOBAL__.ops_cached.$gwx8_9
__WXML_GLOBAL__.ops_cached.$gwx8_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'uid']])
Z([3,'height: 100%'])
Z([3,'commentList'])
Z([[7],[3,'primaryTheme']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx8_9);return __WXML_GLOBAL__.ops_cached.$gwx8_9
}
function gz$gwx8_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_10)return __WXML_GLOBAL__.ops_cached.$gwx8_10
__WXML_GLOBAL__.ops_cached.$gwx8_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_10);return __WXML_GLOBAL__.ops_cached.$gwx8_10
}
function gz$gwx8_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_11)return __WXML_GLOBAL__.ops_cached.$gwx8_11
__WXML_GLOBAL__.ops_cached.$gwx8_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_11);return __WXML_GLOBAL__.ops_cached.$gwx8_11
}
function gz$gwx8_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_12)return __WXML_GLOBAL__.ops_cached.$gwx8_12
__WXML_GLOBAL__.ops_cached.$gwx8_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cs-page__inner'])
Z([[2,'||'],[[6],[[7],[3,'customerServiceData']],[3,'tel']],[[7],[3,'tel']]])
Z([[2,'!=='],[[6],[[7],[3,'customerServiceData']],[3,'qq']],[1,undefined]])
Z([[2,'!=='],[[6],[[7],[3,'customerServiceData']],[3,'wxQrCodeImageFullUrl']],[1,undefined]])
Z([3,'联系我们'])
Z([[7],[3,'primaryColor']])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx8_12);return __WXML_GLOBAL__.ops_cached.$gwx8_12
}
function gz$gwx8_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_13)return __WXML_GLOBAL__.ops_cached.$gwx8_13
__WXML_GLOBAL__.ops_cached.$gwx8_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'ifProductDetails']])
Z(z[0])
Z([3,'ppg_popup_container'])
Z([[6],[[7],[3,'mainProduct']],[3,'unitName']])
Z([[6],[[7],[3,'mainProduct']],[3,'brandName']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_13);return __WXML_GLOBAL__.ops_cached.$gwx8_13
}
function gz$gwx8_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_14)return __WXML_GLOBAL__.ops_cached.$gwx8_14
__WXML_GLOBAL__.ops_cached.$gwx8_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'ppg_detail_frame  movable_area '],[[2,'?:'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']],[1,'page__luxury'],[1,'']],[3,'  '],[[7],[3,'appFontSizeStyle']]])
Z([[7],[3,'primaryColor']])
Z([3,'getBarInfo'])
Z([3,'NavBar'])
Z([[2,'=='],[[7],[3,'navOpacity']],[1,0]])
Z([a,[3,'z-index:99999;'],[[2,'?:'],[[2,'=='],[[7],[3,'navOpacity']],[1,0]],[1,'position: absolute;left: 0;'],[1,'']]])
Z([3,'商品详情'])
Z([3,'details'])
Z([3,'shopHeader'])
Z(z[6])
Z([[7],[3,'uid']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]],[[7],[3,'cartVisible']]])
Z([[7],[3,'isLoadDone']])
Z([3,'ppg_header'])
Z([[7],[3,'productImages']])
Z([[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']])
Z([[7],[3,'isAllOutOfStock']])
Z([[6],[[7],[3,'mainProduct']],[3,'outOfStockTxt']])
Z([[7],[3,'mainProduct']])
Z([[7],[3,'productVideoPath']])
Z([3,'ppg_cells'])
Z([3,'ppg_title'])
Z([[7],[3,'products']])
Z([[2,'!='],[[6],[[7],[3,'product']],[3,'description']],[1,'']])
Z([[2,'!='],[[6],[[7],[3,'mainProduct']],[3,'description']],[1,'']])
Z([[6],[[7],[3,'product']],[3,'isWeighRefund']])
Z([[2,'+'],[[7],[3,'currencySymbol']],[[6],[[7],[3,'product']],[3,'sellPrice']]])
Z([[6],[[7],[3,'product']],[3,'id']])
Z([[2,'*'],[[6],[[7],[3,'product']],[3,'weight']],[1,1000]])
Z([[2,'&&'],[[7],[3,'checkNew_isCanJoin']],[[6],[[7],[3,'product']],[3,'newCustomerLimitable']]])
Z([3,'ppg_price-for-new'])
Z([[7],[3,'hidePrice']])
Z([[2,'>'],[[7],[3,'sellPriceMax']],[1,0]])
Z([[7],[3,'minPriceId']])
Z([[6],[[7],[3,'mainProduct']],[3,'discounts']])
Z([[6],[[7],[3,'mainProduct']],[3,'hideModes']])
Z(z[16])
Z([3,'true'])
Z([[7],[3,'nextCategoryMinSellPrice']])
Z([[6],[[7],[3,'mainProduct']],[3,'productTags']])
Z([[6],[[7],[3,'mainProduct']],[3,'productTags2']])
Z([[6],[[7],[3,'mainProduct']],[3,'productTags3']])
Z([[7],[3,'sellPrice']])
Z([3,'ppg_price_line'])
Z(z[31])
Z([3,'ppg_price cmFz-16'])
Z(z[32])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isHideUint']]],[[6],[[7],[3,'mainProduct']],[3,'unitName']]])
Z([[7],[3,'productOriginalPrice']])
Z(z[47])
Z([[6],[[7],[3,'product']],[3,'sellPrice']])
Z([[6],[[7],[3,'product']],[3,'uid']])
Z([3,'openShareView'])
Z([[2,'!'],[[2,'!'],[[7],[3,'shareRewardUid']]]])
Z([3,'position:absolute;top:0;right:0;'])
Z(z[15])
Z([[2,'>'],[[6],[[7],[3,'luxuryTabs']],[3,'length']],[1,1]])
Z([3,'ppg_show_bottom_margin'])
Z([[2,'==='],[[7],[3,'luxuryTabIndex']],[1,0]])
Z([3,'ppg_introduceViaPic_details'])
Z([[2,'&&'],[[7],[3,'passProductInfo']],[[6],[[7],[3,'passProductInfo']],[3,'id']]])
Z(z[27])
Z([3,'wkbSetShare'])
Z([[2,'!'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']]])
Z([3,'passcard'])
Z([[6],[[7],[3,'passProductInfo']],[3,'id']])
Z([[7],[3,'productSpu']])
Z(z[10])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[51])
Z(z[66])
Z([[2,'&&'],[[2,'==='],[[7],[3,'luxuryTabIndex']],[1,1]],[[6],[[7],[3,'product']],[3,'uid']]])
Z(z[7])
Z([[7],[3,'primaryTheme']])
Z(z[51])
Z([1,true])
Z([[2,'&&'],[[7],[3,'isLoadDone']],[[2,'||'],[[2,'!'],[[7],[3,'checkNew_isCanJoin']]],[[2,'!'],[[6],[[7],[3,'product']],[3,'newCustomerLimitable']]]]])
Z([[2,'||'],[[7],[3,'isShowSaleAmount']],[[7],[3,'showStock']]])
Z([3,'ppg_details_showInfos_item'])
Z([[7],[3,'isShowSaleAmount']])
Z([[7],[3,'showStock']])
Z([[7],[3,'showShippingLine']])
Z([3,'goAddress'])
Z([3,'ppg_spus'])
Z([[7],[3,'canNotShip']])
Z([[7],[3,'distributePrice']])
Z(z[33])
Z([3,'customerCategoryMinPrice'])
Z(z[33])
Z([[6],[[7],[3,'attrsListShowData']],[3,'show']])
Z([3,'addProduct'])
Z(z[85])
Z([3,'2'])
Z([[2,'>'],[[6],[[7],[3,'attrsListShowData']],[3,'attrNamesLength']],[1,1]])
Z([[6],[[7],[3,'mainProduct']],[3,'uid']])
Z([[7],[3,'_colorSize']])
Z(z[18])
Z(z[96])
Z([[2,'&&'],[[6],[[7],[3,'product']],[3,'uid']],[[7],[3,'isShowProductDetailComment']]])
Z([3,'border-top:20rpx solid #f6f6f6;'])
Z(z[7])
Z(z[75])
Z(z[51])
Z([3,'ppg_introduceViaPic_details ppg_show_bottom_margin'])
Z(z[60])
Z(z[27])
Z(z[62])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[10])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[51])
Z(z[66])
Z([3,'movableMove'])
Z([3,'movable_view'])
Z([3,'all'])
Z([[7],[3,'movableX']])
Z([[7],[3,'movableY']])
Z([3,'floatingscrollTop'])
Z([3,'FloatingView'])
Z([[7],[3,'isMovableViewInTop']])
Z(z[6])
Z(z[12])
Z([3,'onProductCollect'])
Z([[7],[3,'contactData']])
Z([[2,'||'],[[7],[3,'isBizClosed']],[[7],[3,'isAllOutOfStock']]])
Z(z[131])
Z([[2,'||'],[[2,'||'],[[7],[3,'isGroupMeal']],[[7],[3,'hideBuyNow']]],[[7],[3,'showPassUse']]])
Z([[7],[3,'isGroupMeal']])
Z([[7],[3,'isCollected']])
Z([[7],[3,'showAttrCommonView']])
Z([[7],[3,'attrCommonData']])
Z([3,'onAttrGroupMealConfirm'])
Z([3,'tapCloseAttrsFn'])
Z([[2,'?:'],[[7],[3,'isGroupMeal']],[1,2],[[7],[3,'buyType']]])
Z(z[134])
Z([1,1])
Z(z[6])
Z(z[136])
Z(z[77])
Z(z[1])
Z([3,'specialShareCallBack'])
Z([[7],[3,'currentShare']])
Z([3,'productDetails'])
Z([[7],[3,'imagePaths']])
Z([[7],[3,'otherInfo']])
Z([[7],[3,'qrCodeOptions']])
Z([[7],[3,'shareShow']])
Z(z[1])
Z([[7],[3,'bestFastStoreProductData']])
Z(z[37])
Z(z[1])
Z([[2,'&&'],[[7],[3,'shareRewardUid']],[[7],[3,'isShareIn']]])
Z([[7],[3,'shareRewardMode']])
Z(z[1])
Z(z[142])
Z([[7],[3,'shareRewardUid']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_14);return __WXML_GLOBAL__.ops_cached.$gwx8_14
}
function gz$gwx8_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_15)return __WXML_GLOBAL__.ops_cached.$gwx8_15
__WXML_GLOBAL__.ops_cached.$gwx8_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_15);return __WXML_GLOBAL__.ops_cached.$gwx8_15
}
function gz$gwx8_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_16)return __WXML_GLOBAL__.ops_cached.$gwx8_16
__WXML_GLOBAL__.ops_cached.$gwx8_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'logistics-box'])
Z([[2,'>'],[[6],[[7],[3,'shipInfos']],[3,'length']],[1,1]])
Z([[7],[3,'shipInfos']])
Z([3,'trackingNo'])
Z([3,'tabChange'])
Z([a,[3,'logistics-tab_item '],[[2,'?:'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[1,'item_active'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]])
Z([3,'logistics-infos'])
Z([a,[3,'logistics-infos_con '],[[2,'?:'],[[2,'||'],[[7],[3,'defaultOpen']],[[7],[3,'showMore']]],[1,'logistics-infos_con_show'],[1,'']]])
Z([[7],[3,'showError']])
Z([3,'setClipborad'])
Z([3,'empty-text'])
Z([[6],[[6],[[7],[3,'shipInfos']],[[7],[3,'activeIndex']]],[3,'trackingNo']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'shipInfos']],[[7],[3,'activeIndex']]],[3,'carrierId']],[[6],[[7],[3,'logisticsCompanyOBj']],[[6],[[6],[[7],[3,'shipInfos']],[[7],[3,'activeIndex']]],[3,'carrierId']]]])
Z([3,'info-list'])
Z([[2,'=='],[[6],[[6],[[7],[3,'showInfo']],[3,'list']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'showInfo']],[3,'list']])
Z(z[6])
Z([3,'info-item'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([3,'info-item_box'])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'showInfo']],[3,'list']],[3,'length']],[1,1]]])
Z(z[22])
Z(z[22])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'shipInfos']],[3,'length']],[1,1]],[[6],[[7],[3,'shipInfos']],[[7],[3,'activeIndex']]]],[[6],[[6],[[7],[3,'shipInfos']],[[7],[3,'activeIndex']]],[3,'products']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'shipInfos']],[[7],[3,'activeIndex']]],[3,'products']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'defaultOpen']]],[[6],[[6],[[7],[3,'showInfo']],[3,'list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_16);return __WXML_GLOBAL__.ops_cached.$gwx8_16
}
function gz$gwx8_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_17)return __WXML_GLOBAL__.ops_cached.$gwx8_17
__WXML_GLOBAL__.ops_cached.$gwx8_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goDetail'])
Z([a,[3,'order-wrap '],[[7],[3,'pageStyleName']]])
Z([[2,'||'],[[6],[[7],[3,'order']],[3,'productOrderNo']],[[6],[[7],[3,'info']],[3,'orderNo']]])
Z([[2,'||'],[[6],[[7],[3,'order']],[3,'uidTxt']],[[6],[[7],[3,'info']],[3,'orderSourceKey']]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([3,'ticket'])
Z([[2,'||'],[[6],[[7],[3,'info']],[3,'ticketItems']],[[6],[[7],[3,'order']],[3,'ticketItems']]])
Z([3,'txtProUid'])
Z([[7],[3,'useNewStyle']])
Z([[2,'&&'],[[7],[3,'useNewState']],[[6],[[7],[3,'ticket']],[3,'state']]])
Z([3,'order-tpl-card_bts'])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_17);return __WXML_GLOBAL__.ops_cached.$gwx8_17
}
function gz$gwx8_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_18)return __WXML_GLOBAL__.ops_cached.$gwx8_18
__WXML_GLOBAL__.ops_cached.$gwx8_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[3,'order-wrap '],[[7],[3,'pageStyleName']]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([3,'openBlind'])
Z([3,'order_bd'])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'activityObj']],[3,'status']],[1,3]])
Z([3,'ticket'])
Z([[6],[[7],[3,'info']],[3,'ticketItems']])
Z([3,'txtProUid'])
Z([3,'~tpl-card_product_middle'])
Z([[2,'&&'],[[6],[[7],[3,'ticket']],[3,'productBarcode']],[[2,'!='],[[6],[[7],[3,'ticket']],[3,'productBarcode']],[1,'']]])
Z([[2,'!='],[[6],[[7],[3,'ticket']],[3,'attributeStr']],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'info']],[3,'activityObj']]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([3,'order_functions'])
Z([[2,'!='],[[6],[[6],[[7],[3,'info']],[3,'activityObj']],[3,'status']],[1,0]])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'activityObj']],[3,'status']],[1,0]])
Z(z[21])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'orderInfo']],[3,'orderItems']],[1,0]],[3,'productAttributes']],[[6],[[7],[3,'attributes']],[3,'productAttributes']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'activityObj']],[3,'status']],[1,2]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'activityObj']],[3,'status']],[1,1]])
Z([[2,'&&'],[[7],[3,'showAttrCommonView']],[[7],[3,'attributes']]])
Z([[7],[3,'attributes']])
Z([3,'index'])
Z([3,'value'])
Z([[6],[[7],[3,'attributes']],[3,'productattributepackages']])
Z([[12],[[6],[[7],[3,'tool']],[3,'attrNumber']],[[5],[[6],[[6],[[7],[3,'attributes']],[3,'productattributes']],[[6],[[7],[3,'value']],[3,'id']]]]])
Z([3,'select-attr__cell'])
Z([[12],[[6],[[7],[3,'tool']],[3,'isRequired']],[[5],[[5],[[6],[[7],[3,'attributes']],[3,'productattributepackages']]],[[6],[[7],[3,'value']],[3,'id']]]])
Z([[6],[[6],[[7],[3,'attributes']],[3,'productattributes']],[[6],[[7],[3,'value']],[3,'id']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'attributeValue']],[1,0]])
Z([3,'selectAttrFn'])
Z([[2,'?:'],[[12],[[6],[[7],[3,'tool']],[3,'isSelectAttr']],[[5],[[5],[[6],[[7],[3,'selectAttr']],[[6],[[7],[3,'value']],[3,'id']]]],[[6],[[7],[3,'item']],[3,'id']]]],[1,'select-attr__attr__select'],[1,'']])
Z([[6],[[7],[3,'item']],[3,'attributeName']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'value']],[3,'id']])
Z([[6],[[6],[[6],[[7],[3,'orderInfo']],[3,'orderItems']],[1,0]],[3,'uidTxt']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'recommended']],[1,1]])
Z([3,'key'])
Z(z[28])
Z([[7],[3,'selectAttr']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_18);return __WXML_GLOBAL__.ops_cached.$gwx8_18
}
function gz$gwx8_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_19)return __WXML_GLOBAL__.ops_cached.$gwx8_19
__WXML_GLOBAL__.ops_cached.$gwx8_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orders']])
Z([3,'orderNo'])
Z([3,'toOrderDetail'])
Z([a,[3,'order-wrap '],[[7],[3,'pageStyleName']]])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'otherType']],[1,'coupons']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_19);return __WXML_GLOBAL__.ops_cached.$gwx8_19
}
function gz$gwx8_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_20)return __WXML_GLOBAL__.ops_cached.$gwx8_20
__WXML_GLOBAL__.ops_cached.$gwx8_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goDetail'])
Z([a,[3,'order-wrap '],[[7],[3,'pageStyleName']]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([3,'ticket'])
Z([[6],[[7],[3,'info']],[3,'ticketItems']])
Z([3,'txtProUid'])
Z([[7],[3,'useNewStyle']])
Z([[2,'&&'],[[7],[3,'useNewState']],[[6],[[7],[3,'ticket']],[3,'state']]])
Z([3,'order-tpl-card_bts'])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,2]])
Z([3,'order_ft'])
Z([3,'order_price'])
Z([[6],[[7],[3,'info']],[3,'usedPoint']])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'usedPoint']],[[6],[[7],[3,'order']],[3,'hasTotalAmount']]])
Z([[6],[[7],[3,'order']],[3,'hasTotalAmount']])
Z([3,'order_functions'])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'orderStatus']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'statusTxt']],[1,'团购进行中']],[[2,'!'],[[6],[[7],[3,'order']],[3,'isTimeOver']]]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'groupStatus']],[1,10]],[[2,'&&'],[[6],[[7],[3,'order']],[3,'isTimeOver']],[[6],[[7],[3,'order']],[3,'autoSuccessed']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_20);return __WXML_GLOBAL__.ops_cached.$gwx8_20
}
function gz$gwx8_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_21)return __WXML_GLOBAL__.ops_cached.$gwx8_21
__WXML_GLOBAL__.ops_cached.$gwx8_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pageStyleName']])
Z([[9],[[9],[[9],[[8],'order',[[7],[3,'order']]],[[8],'useNewStyle',[[7],[3,'useNewStyle']]]],[[8],'activeIndex',[[7],[3,'activeIndex']]]],[[8],'active',[[7],[3,'active']]]])
Z([3,'luxuryItem'])
Z([3,'gotoOrderDetail'])
Z([3,'order-wrap '])
Z([[6],[[7],[3,'order']],[3,'orderNo']])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'presaleRule']],[[6],[[7],[3,'order']],[3,'uidTxt']],[1,'']])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'presaleRule']],[1,''],[[6],[[7],[3,'order']],[3,'orderSourceKey']]])
Z([[6],[[7],[3,'order']],[3,'storeId']])
Z([[6],[[7],[3,'order']],[3,'ticketCreateDateTime']])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([[6],[[7],[3,'order']],[3,'orderReserveTxt']])
Z([3,'ticket'])
Z([[6],[[7],[3,'order']],[3,'ticketItems']])
Z([3,'txtProUid'])
Z([[7],[3,'useNewStyle']])
Z([[2,'&&'],[[7],[3,'useNewState']],[[6],[[7],[3,'ticket']],[3,'state']]])
Z([3,'order-tpl-card_bts'])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,2]])
Z([3,'order_functions'])
Z([[6],[[7],[3,'order']],[3,'canCancel']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'activityObj']],[3,'status']],[1,0]]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'order']],[3,'activityObj']],[3,'seckillRule']],[3,'enabled']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'order']],[3,'state']],[1,undefined]],[[6],[[7],[3,'order']],[3,'needPay']]],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MINIAPP']],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_RESERVE']]],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'activityObj']],[3,'status']],[1,1]]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'order']],[3,'activityObj']],[3,'seckillRule']],[3,'enabled']],[1,1]]]]])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'canReceipt']],[[7],[3,'useNewStyle']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'openComment']],[[2,'!'],[[6],[[7],[3,'order']],[3,'hasComment']]]],[[2,'||'],[[2,'=='],[[7],[3,'activeIndex']],[1,1]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'order']],[3,'canReceipt']]],[[6],[[7],[3,'order']],[3,'isReceived']]]]]])
Z([3,'changeCallBack'])
Z([3,'changeConfirm'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_21);return __WXML_GLOBAL__.ops_cached.$gwx8_21
}
function gz$gwx8_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_22)return __WXML_GLOBAL__.ops_cached.$gwx8_22
__WXML_GLOBAL__.ops_cached.$gwx8_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goDetail'])
Z([a,[3,'order-wrap '],[[7],[3,'pageStyleName']]])
Z([3,'120rpx'])
Z([[6],[[6],[[7],[3,'order']],[3,'orderItem']],[3,'productImg']])
Z([3,'productImage'])
Z(z[2])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'nextDeliveryDateStr']],[[2,'<='],[[6],[[7],[3,'order']],[3,'bizStatus']],[1,100]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'bizStatus']],[1,500]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_22);return __WXML_GLOBAL__.ops_cached.$gwx8_22
}
function gz$gwx8_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_23)return __WXML_GLOBAL__.ops_cached.$gwx8_23
__WXML_GLOBAL__.ops_cached.$gwx8_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goDetail'])
Z([a,[3,'order-wrap '],[[7],[3,'pageStyleName']]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([3,'ticket'])
Z([[6],[[7],[3,'info']],[3,'ticketItems']])
Z([3,'txtProUid'])
Z([[7],[3,'useNewStyle']])
Z([[2,'&&'],[[7],[3,'useNewState']],[[6],[[7],[3,'ticket']],[3,'state']]])
Z([3,'order-tpl-card_bts'])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,2]])
Z([3,'order_ft'])
Z([[2,'-'],[[6],[[7],[3,'info']],[3,'totalAmount']],[1,0]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'info']],[3,'isOnlinePaymentCompleted']],[1,0]],[[2,'!='],[[6],[[7],[3,'info']],[3,'state']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_23);return __WXML_GLOBAL__.ops_cached.$gwx8_23
}
function gz$gwx8_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_24)return __WXML_GLOBAL__.ops_cached.$gwx8_24
__WXML_GLOBAL__.ops_cached.$gwx8_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoOrderDetail'])
Z([a,[3,'order-wrap '],[[7],[3,'pageStyleName']]])
Z([[6],[[7],[3,'order']],[3,'orderNo']])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'presaleRule']],[[6],[[7],[3,'order']],[3,'uidTxt']],[1,'']])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'presaleRule']],[1,''],[[6],[[7],[3,'order']],[3,'orderSourceKey']]])
Z([[6],[[7],[3,'order']],[3,'storeId']])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([3,'ticket'])
Z([[6],[[7],[3,'order']],[3,'ticketItems']])
Z([3,'txtProUid'])
Z([[7],[3,'useNewStyle']])
Z([[2,'&&'],[[7],[3,'useNewState']],[[6],[[7],[3,'ticket']],[3,'state']]])
Z([3,'order-tpl-card_bts'])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,2]])
Z([3,'order_ft'])
Z([3,'flex-wrap:wrap;'])
Z([[6],[[7],[3,'order']],[3,'presaleRule']])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'restAmount']],[1,0]],[[2,'!='],[[6],[[7],[3,'order']],[3,'status']],[1,2]]],[[2,'!='],[[6],[[7],[3,'order']],[3,'status']],[1,4]]])
Z([3,'order_functions'])
Z([3,'flex-basis:100%;'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'order']],[3,'state']],[1,undefined]],[[6],[[7],[3,'order']],[3,'needPay']]])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'readyRestPay']],[[2,'!='],[[6],[[7],[3,'order']],[3,'state']],[1,3]]])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'canReceipt']],[[7],[3,'useNewStyle']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'openComment']],[[2,'!'],[[6],[[7],[3,'order']],[3,'hasComment']]]],[[2,'||'],[[2,'=='],[[7],[3,'activeIndex']],[1,1]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'order']],[3,'canReceipt']]],[[6],[[7],[3,'order']],[3,'isReceived']]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_24);return __WXML_GLOBAL__.ops_cached.$gwx8_24
}
function gz$gwx8_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_25)return __WXML_GLOBAL__.ops_cached.$gwx8_25
__WXML_GLOBAL__.ops_cached.$gwx8_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cutDownTime']])
Z([[7],[3,'isAppt']])
Z([[7],[3,'stateType']])
Z([3,'state-nav-con'])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'stateType']],[1,'complete']],[[2,'!='],[[6],[[7],[3,'orderInfo']],[3,'deliveryType']],[1,0]]],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'presaleRule']]]])
Z(z[4])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'orderInfo']],[3,'deliveryType']],[1,0]],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'presaleRule']]]])
Z([a,[3,'state-nav-item '],[[2,'?:'],[[2,'=='],[[7],[3,'stateType']],[1,'delivery']],[1,'state-nav-item_active'],[1,'']]])
Z([[6],[[7],[3,'orderInfo']],[3,'presaleRule']])
Z([[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'orderReserveInfo']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_25);return __WXML_GLOBAL__.ops_cached.$gwx8_25
}
function gz$gwx8_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_26)return __WXML_GLOBAL__.ops_cached.$gwx8_26
__WXML_GLOBAL__.ops_cached.$gwx8_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_26);return __WXML_GLOBAL__.ops_cached.$gwx8_26
}
function gz$gwx8_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_27)return __WXML_GLOBAL__.ops_cached.$gwx8_27
__WXML_GLOBAL__.ops_cached.$gwx8_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shipInfosArr']])
Z([3,'isExpressFn'])
Z([1,true])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx8_27);return __WXML_GLOBAL__.ops_cached.$gwx8_27
}
function gz$gwx8_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_28)return __WXML_GLOBAL__.ops_cached.$gwx8_28
__WXML_GLOBAL__.ops_cached.$gwx8_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order_container movable_area page__luxury'])
Z([[7],[3,'primaryColor']])
Z([[2,'!'],[[7],[3,'showParentView']]])
Z([3,'movableMove'])
Z([3,'movable_view'])
Z([3,'all'])
Z([[7],[3,'movableX']])
Z([[7],[3,'movableY']])
Z([3,'floatingscrollTop'])
Z([3,'FloatingView'])
Z([[7],[3,'isMovableViewInTop']])
Z([3,'订单详情'])
Z([3,'order_top'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'hasMap']],[[2,'=='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]]],[[6],[[7],[3,'order']],[3,'state']]],[[2,'!='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]],[[2,'!='],[[6],[[7],[3,'order']],[3,'state']],[1,3]]])
Z([3,'order_top_dispatch'])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'hasMap']],[1,'height:1028rpx'],[1,'height:116rpx']])
Z([[6],[[7],[3,'order']],[3,'hasMap']])
Z([3,'mapRegionChange'])
Z([3,'map'])
Z([[6],[[7],[3,'order']],[3,'includePoints']])
Z([[6],[[6],[[7],[3,'order']],[3,'centerPoint']],[3,'latitude']])
Z([[6],[[6],[[7],[3,'order']],[3,'centerPoint']],[3,'longitude']])
Z([[6],[[7],[3,'order']],[3,'markers']])
Z([[7],[3,'scale']])
Z([3,'width:100%;height:100%'])
Z([[7],[3,'isShowControl']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'order']],[3,'selfManaging']]],[[2,'&&'],[[6],[[7],[3,'order']],[3,'transporterRealTimePosition']],[[6],[[6],[[7],[3,'order']],[3,'transporterRealTimePosition']],[3,'name']]]])
Z([[6],[[7],[3,'order']],[3,'canCancel']])
Z([[6],[[7],[3,'order']],[3,'showDaySeq']])
Z([[7],[3,'qrcodeStr']])
Z(z[29])
Z([3,'256'])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'payTitle']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'order']],[3,'needPay']],[[2,'!'],[[6],[[7],[3,'order']],[3,'state']]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,1]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,2]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,8]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]]])
Z([[6],[[7],[3,'order']],[3,'payDetail']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'sendTime']],[[7],[3,'isPresell']]],[[6],[[7],[3,'order']],[3,'isOnlinePreSalePaymentCompleted']]])
Z([3,'yb-order_presell_process'])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'restAmount']],[1,0]],[[2,'!='],[[6],[[7],[3,'order']],[3,'status']],[1,2]]],[[2,'!='],[[6],[[7],[3,'order']],[3,'status']],[1,4]]])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([3,'yb-order_fixed_box'])
Z([[6],[[7],[3,'order']],[3,'isCoopCartOrder']])
Z([[6],[[7],[3,'order']],[3,'canInvoice']])
Z(z[27])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'needPay']],[[2,'!'],[[7],[3,'isPayMentGo']]]],[[2,'!'],[[6],[[7],[3,'storeInfo']],[3,'IsBizClosed']]]],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MINIAPP']],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_YUSHOU']]],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_RESERVE']]],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']]]])
Z([[6],[[7],[3,'order']],[3,'readyRestPay']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'buyAgain']],[[2,'!'],[[6],[[7],[3,'order']],[3,'orderReserveInfo']]]],[[2,'!'],[[7],[3,'isPayMentGo']]]],[[2,'!'],[[6],[[7],[3,'storeInfo']],[3,'IsBizClosed']]]])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'canReceipt']],[[7],[3,'useNewStyle']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'openComment']],[[6],[[7],[3,'order']],[3,'sn']]],[[2,'!'],[[6],[[7],[3,'order']],[3,'hasComment']]]],[[2,'||'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'order']],[3,'canReceipt']]],[[6],[[7],[3,'order']],[3,'isReceived']]]]]])
Z([[7],[3,'isPayMentGo']])
Z([a,[[2,'?:'],[[6],[[7],[3,'order']],[3,'hasMap']],[1,'margin-top:78rpx;'],[1,'']],[3,'margin-bottom:20rpx']])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'aiImagePath']],[[7],[3,'showAi']]])
Z([3,'ticket'])
Z([[6],[[7],[3,'order']],[3,'ticketItems']])
Z([3,'orders.ticketItems.productUid'])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'!'],[[7],[3,'isPresell']]],[[6],[[7],[3,'order']],[3,'isOnlinePaymentCompleted']]],[[7],[3,'useNewState']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'order']],[3,'reservationTime']]],[[2,'&&'],[[6],[[7],[3,'order']],[3,'reservationTime']],[[2,'!='],[[6],[[7],[3,'order']],[3,'businessType']],[1,1]]]]])
Z([3,'luxury_line px-16 bg-white pb-20 pt-24 text-12 text-p2'])
Z([[6],[[7],[3,'order']],[3,'reservationTime']])
Z([[6],[[7],[3,'order']],[3,'deliveryTime']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]],[[2,'||'],[[6],[[7],[3,'order']],[3,'logisticsPlatform']],[[6],[[6],[[7],[3,'order']],[3,'shipmentInfos']],[1,0]]]])
Z([[6],[[6],[[7],[3,'order']],[3,'shipmentInfos']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]],[[6],[[6],[[7],[3,'order']],[3,'shipmentInfos']],[1,0]]])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]])
Z([3,'luxury_line pt-20 px-16 bg-white text-12 text-p2'])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'reduction']],[[2,'!='],[[6],[[7],[3,'order']],[3,'reduction']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'order']],[3,'passcardCont']],[1,0]])
Z([[2,'||'],[[7],[3,'showContcat']],[1,true]])
Z([3,'closeConfirm'])
Z([3,'好的'])
Z([[7],[3,'showConfirm']])
Z([[2,'?:'],[[7],[3,'hasReward']],[1,'评价得好礼'],[1,'立即评价']])
Z([3,'收货成功'])
Z([1,10000])
})(__WXML_GLOBAL__.ops_cached.$gwx8_28);return __WXML_GLOBAL__.ops_cached.$gwx8_28
}
function gz$gwx8_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_29)return __WXML_GLOBAL__.ops_cached.$gwx8_29
__WXML_GLOBAL__.ops_cached.$gwx8_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'luxuryItem'])
Z([3,'gotoOrderDetail'])
Z([3,'order-wrap page__luxury'])
Z([[6],[[7],[3,'order']],[3,'orderNo']])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'presaleRule']],[[6],[[7],[3,'order']],[3,'uidTxt']],[1,'']])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'presaleRule']],[1,''],[[6],[[7],[3,'order']],[3,'orderSourceKey']]])
Z([[6],[[7],[3,'order']],[3,'storeId']])
Z([[6],[[7],[3,'order']],[3,'ticketCreateDateTime']])
Z([[9],[[9],[[9],[[8],'stateTxt',[[6],[[7],[3,'order']],[3,'payTitle']]],[[8],'daySeq',[[6],[[7],[3,'order']],[3,'daySeq']]]],[[8],'deliveryType',[[6],[[7],[3,'order']],[3,'deliveryType']]]],[[8],'company',[[6],[[7],[3,'order']],[3,'company']]]])
Z([3,'Header'])
Z([[6],[[7],[3,'order']],[3,'orderReserveTxt']])
Z([3,'ticket'])
Z([[6],[[7],[3,'order']],[3,'ticketItems']])
Z([3,'txtProUid'])
Z([[7],[3,'useNewStyle']])
Z([[2,'&&'],[[7],[3,'useNewState']],[[6],[[7],[3,'ticket']],[3,'state']]])
Z([3,'order-tpl-card_bts'])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'ticket']],[3,'state']],[1,2]])
Z([[9],[[9],[[8],'orderNo',[[6],[[7],[3,'order']],[3,'orderNo']]],[[8],'totalAmount',[[6],[[7],[3,'order']],[3,'totalAmount']]]],[[8],'ticketCreateDateTime',[[6],[[7],[3,'order']],[3,'ticketCreateDateTime']]]])
Z([3,'Footer'])
Z([3,'order_ft_btns'])
Z([3,'order_functions'])
Z([[6],[[7],[3,'order']],[3,'canCancel']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]],[[6],[[7],[3,'order']],[3,'canReceipt']]],[[7],[3,'useNewStyle']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'openComment']],[[2,'!'],[[6],[[7],[3,'order']],[3,'hasComment']]]],[[2,'||'],[[2,'=='],[[7],[3,'activeIndex']],[1,1]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'order']],[3,'canReceipt']]],[[6],[[7],[3,'order']],[3,'isReceived']]]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'order']],[3,'state']],[1,undefined]],[[6],[[7],[3,'order']],[3,'needPay']]],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MINIAPP']],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_RESERVE']]],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'activityObj']],[3,'status']],[1,1]]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'order']],[3,'activityObj']],[3,'seckillRule']],[3,'enabled']],[1,1]]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'order']],[3,'needPay']],[1,false]],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MINIAPP']]],[[2,'!='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]]],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'isReceived']],[1,0]],[[2,'&&'],[[6],[[7],[3,'order']],[3,'canReceipt']],[[7],[3,'useNewStyle']]]]])
Z(z[9])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx8_29);return __WXML_GLOBAL__.ops_cached.$gwx8_29
}
function gz$gwx8_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_30)return __WXML_GLOBAL__.ops_cached.$gwx8_30
__WXML_GLOBAL__.ops_cached.$gwx8_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']])
Z([3,'order_container movable_area'])
Z([[7],[3,'primaryColor']])
Z([[2,'!'],[[7],[3,'showParentView']]])
Z([3,'movableMove'])
Z([3,'movable_view'])
Z([3,'all'])
Z([[7],[3,'movableX']])
Z([[7],[3,'movableY']])
Z([3,'floatingscrollTop'])
Z([3,'FloatingView'])
Z([[7],[3,'isMovableViewInTop']])
Z([3,'订单详情'])
Z([[7],[3,'isShowVirtualProductPickUpCode']])
Z([3,'order_top'])
Z([[2,'&&'],[[7],[3,'order']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'order']],[3,'needPay']],[[2,'!'],[[6],[[7],[3,'order']],[3,'state']]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,1]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,2]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,8]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]]])
Z([[2,'!'],[[2,'!'],[[7],[3,'isPresell']]]])
Z([[7],[3,'order']])
Z([[7],[3,'useNewStyle']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'hasMap']],[[2,'=='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]]],[[6],[[7],[3,'order']],[3,'state']]],[[2,'!='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]],[[2,'!='],[[6],[[7],[3,'order']],[3,'state']],[1,3]]])
Z([3,'order_top_dispatch'])
Z([[2,'?:'],[[6],[[7],[3,'order']],[3,'hasMap']],[1,'height:1028rpx'],[1,'height:116rpx']])
Z([[6],[[7],[3,'order']],[3,'hasMap']])
Z([3,'mapRegionChange'])
Z([3,'map'])
Z([[6],[[7],[3,'order']],[3,'includePoints']])
Z([[6],[[6],[[7],[3,'order']],[3,'centerPoint']],[3,'latitude']])
Z([[6],[[6],[[7],[3,'order']],[3,'centerPoint']],[3,'longitude']])
Z([[6],[[7],[3,'order']],[3,'markers']])
Z([[7],[3,'scale']])
Z([3,'width:100%;height:100%'])
Z([[7],[3,'isShowControl']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'order']],[3,'selfManaging']]],[[2,'&&'],[[6],[[7],[3,'order']],[3,'transporterRealTimePosition']],[[6],[[6],[[7],[3,'order']],[3,'transporterRealTimePosition']],[3,'name']]]])
Z([[6],[[7],[3,'order']],[3,'canCancel']])
Z([3,'order_top_normal'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'order']],[[6],[[7],[3,'order']],[3,'payDetail']]],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'order']],[3,'needPay']],[[2,'!'],[[6],[[7],[3,'order']],[3,'state']]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,1]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,2]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,8]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]]])
Z([[6],[[7],[3,'order']],[3,'payDetail']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'sendTime']],[[7],[3,'isPresell']]],[[6],[[7],[3,'order']],[3,'isOnlinePreSalePaymentCompleted']]])
Z([3,'yb-order_presell_process'])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'restAmount']],[1,0]],[[2,'!='],[[6],[[7],[3,'order']],[3,'status']],[1,2]]],[[2,'!='],[[6],[[7],[3,'order']],[3,'status']],[1,4]]])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'order']],[[6],[[7],[3,'order']],[3,'shipInfosArr']]],[[2,'>'],[[6],[[6],[[7],[3,'order']],[3,'shipInfosArr']],[3,'length']],[1,0]]])
Z([3,'isExpressFn'])
Z([[6],[[7],[3,'order']],[3,'shipInfosArr']])
Z([[6],[[7],[3,'order']],[3,'showDaySeq']])
Z([3,'takeNo-box'])
Z([[6],[[7],[3,'order']],[3,'daySeq']])
Z([[2,'&&'],[[7],[3,'qrcodeStr']],[[2,'!='],[[6],[[7],[3,'order']],[3,'hideQrcode']],[1,true]]])
Z([[7],[3,'qrcodeStr']])
Z([3,'200'])
Z([a,[3,'padding-top:'],[[2,'?:'],[[6],[[7],[3,'order']],[3,'daySeq']],[1,0],[1,'20rpx']]])
Z([3,'yb-order_fixed_box'])
Z([[6],[[7],[3,'order']],[3,'canChange']])
Z([[6],[[7],[3,'order']],[3,'isCoopCartOrder']])
Z([[6],[[7],[3,'order']],[3,'canInvoice']])
Z(z[33])
Z([[6],[[7],[3,'order']],[3,'canRefundWholeOrder']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'needPay']],[[2,'!'],[[7],[3,'isPayMentGo']]]],[[2,'!'],[[6],[[7],[3,'storeInfo']],[3,'IsBizClosed']]]],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MINIAPP']],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_YUSHOU']]],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_RESERVE']]],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']]]])
Z([[6],[[7],[3,'order']],[3,'readyRestPay']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'buyAgain']],[[2,'!'],[[6],[[7],[3,'order']],[3,'orderReserveInfo']]]],[[2,'!'],[[7],[3,'isPayMentGo']]]],[[2,'!'],[[6],[[7],[3,'storeInfo']],[3,'IsBizClosed']]]])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'canReceipt']],[[7],[3,'useNewStyle']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'openComment']],[[6],[[7],[3,'order']],[3,'sn']]],[[2,'!'],[[6],[[7],[3,'order']],[3,'hasComment']]]],[[2,'||'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'order']],[3,'canReceipt']]],[[6],[[7],[3,'order']],[3,'isReceived']]]]]])
Z([[7],[3,'isPayMentGo']])
Z([a,[[2,'?:'],[[6],[[7],[3,'order']],[3,'hasMap']],[1,'margin-top:78rpx;'],[1,'']],[3,'margin-bottom:20rpx']])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'aiImagePath']],[[7],[3,'showAi']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'orderId']],[[2,'!'],[[6],[[7],[3,'order']],[3,'needPay']]]],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'order']],[3,'paymentMethod']],[1,'货到付款']],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'paymentMethod']],[1,'货到付款']],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]]]])
Z([3,'detail'])
Z([[6],[[7],[3,'order']],[3,'orderId']])
Z([[6],[[7],[3,'order']],[3,'state']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']],[1,'2'],[1,'0']])
Z([[6],[[7],[3,'order']],[3,'storeId']])
Z([3,'padding: 20rpx;background: #fff;'])
Z([3,'order_middle'])
Z([3,'bindToLower'])
Z([3,'bindToUpper'])
Z([[7],[3,'needLazyLoad']])
Z([[2,'?:'],[[7],[3,'needLazyLoad']],[1,'height: 550px;'],[1,'']])
Z([3,'ticket'])
Z([[7],[3,'ticketItems']])
Z([3,'orders.ticketItems.productUid'])
Z([3,'order_middle_product_block'])
Z([3,'order_middle_product_middle'])
Z([[2,'&&'],[[6],[[7],[3,'ticket']],[3,'productBarcode']],[[2,'!='],[[6],[[7],[3,'ticket']],[3,'productBarcode']],[1,'']]])
Z([[2,'!='],[[6],[[7],[3,'ticket']],[3,'attributeStr']],[1,'']])
Z([[6],[[7],[3,'ticket']],[3,'weightRefundTip']])
Z([3,'order_middle_product_right'])
Z([3,'order_middle_product_totalAmount'])
Z([3,'align-self:baseline;'])
Z([[6],[[7],[3,'ticket']],[3,'passcardTxt']])
Z([[6],[[7],[3,'ticket']],[3,'unitName']])
Z([[2,'>'],[[6],[[7],[3,'ticket']],[3,'originalPrice']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'!'],[[7],[3,'isPresell']]],[[6],[[7],[3,'order']],[3,'isOnlinePaymentCompleted']]],[[7],[3,'useNewState']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'order']],[3,'reservationTime']]],[[2,'&&'],[[6],[[7],[3,'order']],[3,'reservationTime']],[[2,'!='],[[6],[[7],[3,'order']],[3,'businessType']],[1,1]]]]])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'reduction']],[[2,'!='],[[6],[[7],[3,'order']],[3,'reduction']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'order']],[3,'passcardCont']],[1,0]])
Z([3,'order_bottom'])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]],[[2,'!'],[[6],[[7],[3,'order']],[3,'selfTakelocation']]]])
Z([[6],[[7],[3,'order']],[3,'selfTakelocation']])
Z([[6],[[6],[[7],[3,'order']],[3,'selfTakelocation']],[3,'locationLatitude']])
Z([[6],[[7],[3,'order']],[3,'deliveryTime']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]],[[6],[[7],[3,'order']],[3,'logisticsPlatform']]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]])
Z([[6],[[7],[3,'order']],[3,'tableName']])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]])
Z([[6],[[7],[3,'order']],[3,'reservationTime']])
Z([[6],[[7],[3,'order']],[3,'orderNo']])
Z([[2,'||'],[[6],[[7],[3,'order']],[3,'isOnlinePaymentCompleted']],[[6],[[7],[3,'order']],[3,'isOnlinePreSalePaymentCompleted']]])
Z([[7],[3,'showContcat']])
Z([3,'closeConfirm'])
Z([3,'好的'])
Z([[7],[3,'showConfirm']])
Z([[2,'?:'],[[7],[3,'hasReward']],[1,'评价得好礼'],[1,'立即评价']])
Z([3,'收货成功'])
Z([1,10000])
Z([3,'buyAgain'])
Z([1,true])
Z(z[17])
Z([[7],[3,'storeInfo']])
Z(z[2])
Z([[7],[3,'showPayMethods']])
Z([3,'payMethodClose'])
Z([3,'payAgain'])
Z([[7],[3,'isPresell']])
Z(z[70])
Z([[6],[[7],[3,'order']],[3,'payInfos']])
Z(z[2])
Z([[2,'?:'],[[7],[3,'isPresell']],[[2,'?:'],[[6],[[7],[3,'order']],[3,'needPay']],[[6],[[7],[3,'order']],[3,'depositAmount']],[[6],[[7],[3,'order']],[3,'restAmount']]],[[6],[[7],[3,'order']],[3,'totalAmount']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_30);return __WXML_GLOBAL__.ops_cached.$gwx8_30
}
function gz$gwx8_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_31)return __WXML_GLOBAL__.ops_cached.$gwx8_31
__WXML_GLOBAL__.ops_cached.$gwx8_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page_contian '],[[7],[3,'luxuryStyleName']]])
Z([[7],[3,'primaryColor']])
Z([[2,'&&'],[[7],[3,'orders']],[[2,'=='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'orders']],[[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]])
Z([3,'getMore'])
Z([3,'page page_orders'])
Z([1,true])
Z([a,[[2,'?:'],[[7],[3,'isShowTabBar']],[1,'padding-bottom:98rpx;'],[1,'padding-bottom:0;']],z[1]])
Z([[2,'=='],[[7],[3,'activeIndex']],[1,1]])
Z([[7],[3,'orders']])
Z([3,'orderNo'])
Z([[7],[3,'activeIndex']])
Z([3,'buyAgain'])
Z([3,'continuePay'])
Z([3,'getReceived'])
Z([3,'refreshList'])
Z([[7],[3,'hasReward']])
Z([[7],[3,'item']])
Z(z[0][2])
Z([[7],[3,'storeInfo']])
Z([[7],[3,'useNewState']])
Z([[7],[3,'useNewStyle']])
Z([[2,'=='],[[7],[3,'activeIndex']],[1,0]])
Z(z[9])
Z(z[10])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_MINIAPP']],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_RESERVE']]])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[0][2])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_YUSHOU']])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[0][2])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_TUANGOU']])
Z(z[15])
Z(z[17])
Z(z[0][2])
Z(z[19])
Z(z[21])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_KANJIA']])
Z(z[15])
Z(z[17])
Z(z[0][2])
Z(z[19])
Z(z[21])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_ZHOUQIGOU']])
Z(z[13])
Z(z[15])
Z(z[17])
Z(z[0][2])
Z(z[19])
Z(z[21])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_JIFENDUIHUAN_V2_MINIAPP']],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_JIFENDUIHUAN_V2']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_JIFENDUIHUAN_MINI']]])
Z(z[13])
Z(z[15])
Z(z[17])
Z(z[0][2])
Z(z[19])
Z(z[21])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'businessType']],[1,30]],[[2,'=='],[[6],[[7],[3,'item']],[3,'businessType']],[1,1000]]])
Z(z[11])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[7],[3,'orderState']])
Z(z[0][2])
Z(z[19])
Z(z[20])
Z(z[21])
Z([3,'closeConfirm'])
Z([3,'好的'])
Z([[7],[3,'showConfirm']])
Z([[2,'?:'],[[7],[3,'hasReward']],[1,'评价得好礼'],[1,'立即评价']])
Z([3,'收货成功'])
Z([1,10000])
Z([3,'toggleShowAction'])
Z([3,'bottom'])
Z([[7],[3,'showActionSheet']])
Z([a,[3,'--popup-background-color:#f6f6f6;'],z[1]])
Z([3,'10000'])
Z([[7],[3,'showPayMethods']])
Z([3,'payMethodClose'])
Z([3,'payAgain'])
Z([[7],[3,'isPresell']])
Z([[7],[3,'currentPayInfos']])
Z(z[1])
Z([[7],[3,'currentTotalAmount']])
Z(z[19])
Z([3,'showTab'])
Z([3,'历史订单'])
Z(z[1])
Z(z[12])
Z(z[6])
Z([[7],[3,'currentOrderInfo']])
Z(z[19])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_31);return __WXML_GLOBAL__.ops_cached.$gwx8_31
}
function gz$gwx8_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_32)return __WXML_GLOBAL__.ops_cached.$gwx8_32
__WXML_GLOBAL__.ops_cached.$gwx8_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'navbar '],[[7],[3,'luxuryStyleName']]])
Z([[7],[3,'primaryColor']])
Z([[7],[3,'isShowTabs']])
Z([3,'index'])
Z([[7],[3,'tabs']])
Z(z[3])
Z([3,'tabClick'])
Z([a,[3,'new-nav_item '],[[2,'?:'],[[2,'=='],[[7],[3,'activeOrderTypeId']],[[6],[[7],[3,'item']],[3,'id']]],[1,'new-nav_item_active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'id']],[1,'moreList']])
Z([3,'right'])
Z([3,'selectorChange'])
Z([[7],[3,'defaultOption']])
Z([3,'selector'])
Z([[7],[3,'tabOptions']])
Z([3,'center'])
Z([1,true])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideStateTabs']]],[[2,'||'],[[2,'!'],[[7],[3,'otherType']]],[[2,'=='],[[7],[3,'activeIndex']],[1,1]]]])
Z([3,'relative'])
Z([[2,'=='],[[7],[3,'activeIndex']],[1,0]])
Z(z[0][2])
Z([[2,'!'],[[7],[3,'luxuryStyleName']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'=='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isLogin']],[[7],[3,'orders']]],[[2,'=='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'orders']],[[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]])
Z([3,'getMore'])
Z([a,[3,'page page_orders '],z[0][2]])
Z(z[16])
Z([a,[[2,'?:'],[[7],[3,'isShowTabBar']],[1,'padding-bottom:98rpx;'],[1,'padding-bottom:0;']],[3,' '],z[1]])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([[2,'=='],[[7],[3,'activeIndex']],[1,1]])
Z([[7],[3,'orders']])
Z([3,'orderNo'])
Z([[7],[3,'activeIndex']])
Z([3,'buyAgain'])
Z([3,'continuePay'])
Z([3,'getReceived'])
Z([3,'refreshList'])
Z([[7],[3,'hasReward']])
Z([[7],[3,'item']])
Z(z[0][2])
Z([[7],[3,'storeInfo']])
Z([[7],[3,'useNewState']])
Z([[7],[3,'useNewStyle']])
Z(z[19])
Z(z[31])
Z([3,'*this'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_MINIAPP']],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_MIAOSHA']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_RESERVE']]])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[0][2])
Z(z[41])
Z(z[42])
Z(z[43])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_YUSHOU']])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[0][2])
Z(z[41])
Z(z[42])
Z(z[43])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_TUANGOU']])
Z(z[37])
Z(z[39])
Z(z[0][2])
Z(z[41])
Z(z[43])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_KANJIA']])
Z(z[37])
Z(z[39])
Z(z[0][2])
Z(z[41])
Z(z[43])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_ZHOUQIGOU']])
Z(z[35])
Z(z[37])
Z(z[39])
Z(z[0][2])
Z(z[41])
Z(z[43])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_JIFENDUIHUAN_V2_MINIAPP']],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_JIFENDUIHUAN_V2']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'orderSource']],[1,'ZIYING_JIFENDUIHUAN_MINI']]])
Z(z[35])
Z(z[37])
Z(z[39])
Z(z[0][2])
Z(z[41])
Z(z[43])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'businessType']],[1,30]],[[2,'=='],[[6],[[7],[3,'item']],[3,'businessType']],[1,1000]]])
Z(z[33])
Z(z[37])
Z(z[38])
Z(z[39])
Z([[7],[3,'orderState']])
Z(z[0][2])
Z(z[41])
Z(z[42])
Z(z[43])
Z([[2,'||'],[[2,'=='],[[7],[3,'activeOrderTypeId']],[1,'moreList']],[[7],[3,'otherType']]])
Z([[2,'=='],[[7],[3,'otherType']],[1,'recharge']])
Z([[2,'||'],[[2,'=='],[[7],[3,'otherType']],[1,'coupons']],[[2,'=='],[[7],[3,'otherType']],[1,'gifts']]])
Z(z[31])
Z([[7],[3,'otherType']])
Z([3,'closeConfirm'])
Z([3,'好的'])
Z([[7],[3,'showConfirm']])
Z([[2,'?:'],[[7],[3,'hasReward']],[1,'评价得好礼'],[1,'立即评价']])
Z([3,'收货成功'])
Z([1,10000])
Z([[7],[3,'showPayMethods']])
Z([3,'payMethodClose'])
Z([3,'payAgain'])
Z([[7],[3,'isPresell']])
Z([[7],[3,'currentPayInfos']])
Z(z[1])
Z([[7],[3,'currentTotalAmount']])
Z([3,'showTab'])
Z([3,'历史订单'])
Z(z[1])
Z(z[126])
Z(z[1])
Z(z[34])
Z(z[16])
Z([[7],[3,'currentOrderInfo']])
Z(z[41])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_32);return __WXML_GLOBAL__.ops_cached.$gwx8_32
}
function gz$gwx8_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_33)return __WXML_GLOBAL__.ops_cached.$gwx8_33
__WXML_GLOBAL__.ops_cached.$gwx8_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowPageNull']])
Z([3,'page'])
Z([[7],[3,'primaryColor']])
Z([[6],[[7],[3,'order']],[3,'wholesaleProductOrderStatusName']])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,3]])
Z([[2,'!'],[[6],[[7],[3,'order']],[3,'kdsState']]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,2]])
Z([[2,'&&'],[[7],[3,'stockFlow']],[[2,'!='],[[6],[[7],[3,'stockFlow']],[3,'confirmed']],[1,1]]])
Z([[7],[3,'expressReceived']])
Z([[2,'&&'],[[7],[3,'stockFlow']],[[2,'=='],[[6],[[7],[3,'stockFlow']],[3,'confirmed']],[1,1]]])
Z([3,'order_progress'])
Z(z[9])
Z([[2,'&&'],[[7],[3,'express']],[[2,'>'],[[6],[[7],[3,'express']],[3,'length']],[1,0]]])
Z([[7],[3,'express']])
Z(z[4])
Z([3,'ticket'])
Z([[6],[[7],[3,'order']],[3,'ticketItems']])
Z([3,'order.ticketItems.productUid'])
Z([[2,'!='],[[6],[[7],[3,'ticket']],[3,'attributeStr']],[1,'']])
Z([[6],[[7],[3,'stockFlow']],[3,'totalQuantity']])
Z(z[19])
Z([3,'order_buttons'])
Z([[6],[[7],[3,'order']],[3,'canCancel']])
Z([[6],[[7],[3,'order']],[3,'needPay']])
Z([[6],[[7],[3,'order']],[3,'buyAgain']])
Z([[6],[[7],[3,'order']],[3,'comment']])
Z([[7],[3,'showPayMethods']])
Z([3,'payMethodClose'])
Z([3,'payAgain'])
Z([[6],[[7],[3,'order']],[3,'storeId']])
Z([[6],[[7],[3,'order']],[3,'payInfos']])
Z(z[2])
Z([[6],[[7],[3,'order']],[3,'totalAmount']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_33);return __WXML_GLOBAL__.ops_cached.$gwx8_33
}
function gz$gwx8_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_34)return __WXML_GLOBAL__.ops_cached.$gwx8_34
__WXML_GLOBAL__.ops_cached.$gwx8_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]])
Z([3,'order'])
Z([[7],[3,'orders']])
Z([3,'orders.orderNo'])
Z([3,'gotoOrderDetail'])
Z([3,'order-wrap'])
Z([[6],[[7],[3,'order']],[3,'orderNo']])
Z([[6],[[7],[3,'order']],[3,'orderSourceKey']])
Z([[6],[[7],[3,'order']],[3,'ticketCreateDateTime']])
Z([3,'order_functions'])
Z([[6],[[7],[3,'order']],[3,'canCancel']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'order']],[3,'state']],[1,undefined]],[[6],[[7],[3,'order']],[3,'needPay']]],[[2,'=='],[[6],[[7],[3,'order']],[3,'orderSource']],[1,'ZIYING_MINIAPP']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'sn']],[[2,'!'],[[6],[[7],[3,'order']],[3,'hasComment']]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]])
Z([[7],[3,'showPayMethods']])
Z([3,'payMethodClose'])
Z([3,'payAgain'])
Z([[7],[3,'primaryColor']])
Z([[7],[3,'currentTotalAmount']])
Z([3,'历史订单'])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx8_34);return __WXML_GLOBAL__.ops_cached.$gwx8_34
}
function gz$gwx8_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_35)return __WXML_GLOBAL__.ops_cached.$gwx8_35
__WXML_GLOBAL__.ops_cached.$gwx8_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'order']],[3,'ticketItems']])
Z([3,'id'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'attributeStr']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_35);return __WXML_GLOBAL__.ops_cached.$gwx8_35
}
function gz$gwx8_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_36)return __WXML_GLOBAL__.ops_cached.$gwx8_36
__WXML_GLOBAL__.ops_cached.$gwx8_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'padding-bottom:100rpx;'],[[7],[3,'primaryColor']]])
Z([[7],[3,'isShowTabs']])
Z([3,'weui-navbar'])
Z([[2,'!='],[[7],[3,'tabActive']],[1,1]])
Z([[7],[3,'tabs']])
Z([3,'*this'])
Z([3,'tabClick'])
Z([a,[3,'weui-navbar__item '],[[2,'?:'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[1,'weui-bar__item--on'],[1,'']]])
Z([[7],[3,'index']])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'hasNew']])
Z([[2,'=='],[[6],[[7],[3,'ordersShowing']],[3,'length']],[1,0]])
Z([3,'order'])
Z([[7],[3,'ordersShowing']])
Z([3,'order.orderNo'])
Z([3,'gotoOrderDetail'])
Z([3,'order-wrap'])
Z([[6],[[7],[3,'order']],[3,'orderNo']])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'refundStauts']],[1,3]])
Z([3,'历史订单'])
Z(z[0][2])
})(__WXML_GLOBAL__.ops_cached.$gwx8_36);return __WXML_GLOBAL__.ops_cached.$gwx8_36
}
function gz$gwx8_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_37)return __WXML_GLOBAL__.ops_cached.$gwx8_37
__WXML_GLOBAL__.ops_cached.$gwx8_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cartItems']])
Z([3,'CartItemId'])
Z([[6],[[7],[3,'selectItemIds']],[[6],[[7],[3,'item']],[3,'CartItemId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_37);return __WXML_GLOBAL__.ops_cached.$gwx8_37
}
function gz$gwx8_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_38)return __WXML_GLOBAL__.ops_cached.$gwx8_38
__WXML_GLOBAL__.ops_cached.$gwx8_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'groupMealZone']])
Z([[2,'&&'],[[2,'!='],[[7],[3,'isGroupMeal']],[1,1]],[[2,'=='],[[6],[[6],[[7],[3,'shippingConfigModel']],[3,'eshopShippingRule']],[3,'selfTakeLocationMode']],[1,1]]])
Z([3,'openSelfTakePoints'])
Z([3,'ppg_flex ppg_shop ppg_topLine'])
Z([[2,'!'],[[2,'||'],[[2,'&&'],[[7],[3,'showEatMode']],[[2,'=='],[[7],[3,'selectedEatValue']],[1,1]]],[[2,'&&'],[[2,'!'],[[7],[3,'showEatMode']]],[[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,1]]]]])
Z([[7],[3,'selfPickupPoint']])
Z([[6],[[7],[3,'selfPickupPoint']],[3,'distance']])
Z([[2,'!'],[[7],[3,'realMealNumber']]])
Z([[7],[3,'animationOption']])
Z([3,'AddressView'])
Z([1,true])
Z([[7],[3,'primaryColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_38);return __WXML_GLOBAL__.ops_cached.$gwx8_38
}
function gz$gwx8_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_39)return __WXML_GLOBAL__.ops_cached.$gwx8_39
__WXML_GLOBAL__.ops_cached.$gwx8_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'luxury_1 luxury_line'])
Z([[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,0]])
Z([[2,'>'],[[7],[3,'minAmount']],[1,0]])
Z([[2,'>'],[[7],[3,'packageFee']],[1,0]])
Z([[2,'>'],[[2,'-'],[[2,'-'],[[7],[3,'originalTotalPrice']],[[7],[3,'totalPrice']]],[[7],[3,'passTotal']]],[1,0]])
Z(z[0])
Z([[7],[3,'remainsSubsidyAmount']])
Z([[2,'>'],[[6],[[7],[3,'privilegeCards']],[3,'length']],[1,0]])
Z([3,'openPrivilegeCardsView'])
Z([3,'ppg_flex__bd'])
Z([[2,'=='],[[6],[[7],[3,'selectPrivilegeCards']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'selectPrivilegeCards']],[3,'length']],[1,0]])
Z([3,'openCouponsView'])
Z([3,'ppg_flex  coupon_cell ppg_topLine'])
Z(z[9])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([[7],[3,'reserveDiscountSelcet']])
Z([[2,'&&'],[[2,'>'],[[7],[3,'appliedCustomerPoint']],[1,0]],[[7],[3,'allowApplyPoint']]])
Z([[7],[3,'isShowPassCard']])
Z([[7],[3,'optionalPackageData']])
Z([3,'changeOptionalPackageFee'])
Z(z[19])
Z([[7],[3,'primaryTheme']])
Z([[7],[3,'selectedDeliveryValue']])
Z([[2,'!'],[[7],[3,'hideOrderRemark']]])
Z([[7],[3,'showRecommend2']])
Z([3,'recommendReloadCart'])
Z([[7],[3,'buyProductJSON']])
Z([[7],[3,'payMethodTxt']])
Z([[7],[3,'displayPayMethod']])
Z([[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']])
Z([[7],[3,'payMethod']])
Z([[7],[3,'payMethod2']])
Z([[7],[3,'recommendLoadCount']])
Z([[7],[3,'recommendData']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_39);return __WXML_GLOBAL__.ops_cached.$gwx8_39
}
function gz$gwx8_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_40)return __WXML_GLOBAL__.ops_cached.$gwx8_40
__WXML_GLOBAL__.ops_cached.$gwx8_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'paymentWkbModules']])
Z([3,'this'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'结算页面礼品包']])
Z([[6],[[7],[3,'item']],[3,'template']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_40);return __WXML_GLOBAL__.ops_cached.$gwx8_40
}
function gz$gwx8_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_41)return __WXML_GLOBAL__.ops_cached.$gwx8_41
__WXML_GLOBAL__.ops_cached.$gwx8_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'applyDiscountParams']])
Z([3,'rechargePay'])
Z([3,'changePayMethod'])
Z([[7],[3,'buyProductJSON']])
Z([[7],[3,'currencySymbol']])
Z([[7],[3,'customerBalanceConsume']])
Z([[7],[3,'selectedDeliveryValue']])
Z([[7],[3,'discountCacheKey']])
Z([3,'PaymethodsView'])
Z([[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']])
Z([[7],[3,'notUseCombinedPayments']])
Z([[7],[3,'paymethodCardInfo']])
Z([[7],[3,'paymethodChange']])
Z([[7],[3,'checkoutInfo']])
Z([[7],[3,'primaryTheme']])
Z([[7],[3,'showPayView']])
Z([[2,'?:'],[[7],[3,'showPayView']],[[2,'-'],[[7],[3,'totalPrice']],[[2,'||'],[[6],[[7],[3,'payData']],[3,'SubsidyAmount']],[1,0]]],[[2,'-'],[[7],[3,'totalPrice']],[[2,'||'],[[7],[3,'useSubsidyAmount']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_41);return __WXML_GLOBAL__.ops_cached.$gwx8_41
}
function gz$gwx8_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_42)return __WXML_GLOBAL__.ops_cached.$gwx8_42
__WXML_GLOBAL__.ops_cached.$gwx8_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'queue'])
Z([[6],[[7],[3,'margeOrderData']],[3,'txt']])
Z([[7],[3,'payRechargeTipsStr']])
Z([[7],[3,'showAgreements']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_42);return __WXML_GLOBAL__.ops_cached.$gwx8_42
}
function gz$gwx8_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_43)return __WXML_GLOBAL__.ops_cached.$gwx8_43
__WXML_GLOBAL__.ops_cached.$gwx8_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSelf1']])
Z([[7],[3,'showSelf2']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_43);return __WXML_GLOBAL__.ops_cached.$gwx8_43
}
function gz$gwx8_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_44)return __WXML_GLOBAL__.ops_cached.$gwx8_44
__WXML_GLOBAL__.ops_cached.$gwx8_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSelf']])
Z([3,'gift_view'])
Z([3,'goLogin'])
Z([3,'g_join'])
Z([[2,'!='],[[7],[3,'showMemberReward']],[1,2]])
Z([3,'g_body'])
Z([[2,'=='],[[7],[3,'showMemberReward']],[1,3]])
Z([[2,'>'],[[6],[[7],[3,'allUserGfits']],[3,'length']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_44);return __WXML_GLOBAL__.ops_cached.$gwx8_44
}
function gz$gwx8_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_45)return __WXML_GLOBAL__.ops_cached.$gwx8_45
__WXML_GLOBAL__.ops_cached.$gwx8_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'product']])
Z([[7],[3,'fixedPackageItems']])
Z([3,'itemId'])
Z(z[1])
Z([[6],[[7],[3,'item']],[3,'subTotal']])
Z([[7],[3,'animationOption']])
Z([3,'closeCallBack'])
Z([3,'PackageModal'])
Z([1,true])
Z([[7],[3,'primaryColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_45);return __WXML_GLOBAL__.ops_cached.$gwx8_45
}
function gz$gwx8_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_46)return __WXML_GLOBAL__.ops_cached.$gwx8_46
__WXML_GLOBAL__.ops_cached.$gwx8_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showPayView']]])
Z([a,[3,'pages '],[[2,'?:'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']],[1,'page__luxury'],[1,'']],[3,' '],[[7],[3,'appFontSizeStyle']]])
Z([[7],[3,'primaryColor']])
Z([[7],[3,'showLoginAlterView']])
Z([3,'LoginAlter'])
Z([3,'ppg_header'])
Z([[7],[3,'showTableMode']])
Z([[7],[3,'isQueueOrder']])
Z([[2,'&&'],[[7],[3,'isGroupMeal']],[[7],[3,'showMealAddres']]])
Z([[2,'>'],[[6],[[7],[3,'modeList']],[3,'length']],[1,1]])
Z([[2,'&&'],[[2,'!='],[[7],[3,'selectedDeliveryValue']],[1,0]],[[2,'!'],[[7],[3,'isHQ']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isHeadMode']]],[[2,'=='],[[6],[[7],[3,'modeList']],[3,'length']],[1,1]]],[[2,'!'],[[2,'||'],[[7],[3,'isEatIndustry']],[[2,'&&'],[[6],[[7],[3,'checkoutInfo']],[3,'localOrder']],[[6],[[7],[3,'checkoutInfo']],[3,'pickedUpInStores']]]]]],[[2,'!='],[[7],[3,'selectedDeliveryValue']],[1,0]]],[[7],[3,'showEatMode']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'shippingConfigModel']],[3,'eshopShippingRule']],[3,'selfTakeLocationMode']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[7],[3,'isEatIndustry']],[[2,'&&'],[[6],[[7],[3,'checkoutInfo']],[3,'localOrder']],[[6],[[7],[3,'checkoutInfo']],[3,'pickedUpInStores']]]],[[2,'!='],[[7],[3,'selectedDeliveryValue']],[1,0]]],[[7],[3,'showEatMode']]])
Z([3,'ppg_flex ppg_topLine ppg_eat_way'])
Z([[6],[[7],[3,'checkoutInfo']],[3,'localOrder']])
Z([[6],[[7],[3,'checkoutInfo']],[3,'pickedUpInStores']])
Z([3,''])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'modeList']],[3,'length']],[1,1]],[[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,0]]])
Z([[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,0]])
Z([3,'goMyAddress'])
Z([3,'ppg_flex ppg_address ppg_topLine'])
Z([3,'ppg_flex__bd'])
Z([[6],[[7],[3,'orderAddress']],[3,'addressStr']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isCrossBorderOrder']],[[7],[3,'isNeedIdCardInfo']]],[[6],[[7],[3,'idCardInfo']],[3,'idCardName']]],[[2,'!='],[[6],[[7],[3,'idCardInfo']],[3,'idCardName']],[[6],[[7],[3,'orderAddress']],[3,'name']]]])
Z(z[19])
Z([3,'openShippingTplView'])
Z([3,'ppg_flex ppg_topLine ship_mode'])
Z([[7],[3,'hasMoreShipping']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showTable2']],[[2,'!='],[[7],[3,'selectedDeliveryValue']],[1,0]]],[[2,'||'],[[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,2]],[[2,'=='],[[7],[3,'selectedEatValue']],[1,2]]]])
Z([3,'ppg_flex  ppg_topLine table_line'])
Z([[2,'=='],[[6],[[7],[3,'tableNameArr']],[3,'length']],[1,0]])
Z(z[31])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isHQ']]],[[2,'!'],[[7],[3,'isGroupMeal']]]])
Z([3,'bindChangeCookTime'])
Z([3,'TimPicker'])
Z([[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']])
Z([[7],[3,'primaryTheme']])
Z([[7],[3,'timePickerLongProperties']])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'selectedDeliveryValue']],[1,0]],[[2,'!'],[[7],[3,'isLogin']]]],[[7],[3,'showInputPhone']]])
Z([[7],[3,'selectedDeliveryValue']])
Z(z[2])
Z([3,'ppg_body'])
Z([3,'bindToLower'])
Z([3,'bindToUpper'])
Z([3,'cart_items'])
Z([[7],[3,'needLazyLoad']])
Z([[2,'?:'],[[7],[3,'needLazyLoad']],[1,'height:700px'],[1,'']])
Z([[7],[3,'cartItems']])
Z([3,'itemId'])
Z([3,'cart_item_contain'])
Z([3,'cart_item'])
Z(z[36])
Z([3,'flex-auto flex flex-col'])
Z([3,'flex-auto mb-2'])
Z([[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'cartAllAttrs']],[3,'length']],[1,0]])
Z(z[36])
Z([3,'flex-none flex flex-wrap'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'crossBorderProduct']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'dtTags']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'returnPolicy']],[1,0]])
Z([3,'cart_item__bd'])
Z([3,'prodcut__hd'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'dtTags']],[[6],[[7],[3,'item']],[3,'newCustomerLimitable']]])
Z(z[55])
Z(z[58])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'dtTags']],[[2,'!'],[[6],[[7],[3,'item']],[3,'newCustomerLimitable']]]])
Z(z[60])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'productSellPrice']],[[6],[[7],[3,'item']],[3,'sellPrice']]])
Z([[6],[[7],[3,'item']],[3,'usePassInfo']])
Z([[6],[[7],[3,'item']],[3,'discountInfo']])
Z([[2,'&&'],[[7],[3,'recommendData']],[[2,'!'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']]]])
Z([3,'recommendReloadCart'])
Z([[7],[3,'buyProductJSON']])
Z([[7],[3,'payMethodTxt']])
Z([[7],[3,'displayPayMethod']])
Z(z[36])
Z([[7],[3,'payMethod']])
Z([[7],[3,'payMethod2']])
Z([[7],[3,'recommendData']])
Z([[7],[3,'recommendLoadCount']])
Z([[2,'&&'],[[7],[3,'unShipItems']],[[2,'>'],[[6],[[7],[3,'unShipItems']],[3,'length']],[1,0]]])
Z([[7],[3,'unShipItems']])
Z(z[49])
Z(z[51])
Z(z[36])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[36])
Z(z[57])
Z(z[58])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[55])
Z(z[68])
Z(z[36])
Z([[7],[3,'optionalPackageData']])
Z([3,'changeOptionalPackageFee'])
Z(z[98])
Z(z[37])
Z(z[40])
Z([[7],[3,'remainsSubsidyAmount']])
Z([[2,'>'],[[6],[[7],[3,'privilegeCards']],[3,'length']],[1,0]])
Z([3,'openPrivilegeCardsView'])
Z(z[22])
Z([[2,'=='],[[6],[[7],[3,'selectPrivilegeCards']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'selectPrivilegeCards']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'shippingConfigModel']],[3,'eshopShippingRule']],[3,'SelfTakePartialPackage']],[1,1]],[[2,'&&'],[[2,'!='],[[7],[3,'selectedDeliveryValue']],[1,0]],[[2,'||'],[[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,2]],[[2,'=='],[[7],[3,'selectedEatValue']],[1,2]]]]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'appliedCustomerPoint']],[1,0]],[[7],[3,'allowApplyPoint']]])
Z([[7],[3,'isShowPassCard']])
Z([3,'true'])
Z(z[19])
Z([[2,'>'],[[7],[3,'minAmount']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']]],[[2,'!'],[[7],[3,'hideOrderRemark']]]])
Z([[2,'=='],[[6],[[7],[3,'checkoutInfo']],[3,'PromotionNotStamp']],[1,2]])
Z([3,'MemberRewardView'])
Z([[2,'&&'],[[7],[3,'paymentWkbModules']],[[2,'>'],[[6],[[7],[3,'paymentWkbModules']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']]],[[7],[3,'showSendWord']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,0]],[[7],[3,'isCrossBorderOrder']]],[[7],[3,'isNeedIdCardInfo']]])
Z([[7],[3,'notShowPayView']])
Z([[7],[3,'invalidString']])
Z([a,[3,'ppg_footer '],[[2,'?:'],[[7],[3,'buttonMargin']],[1,'ppg_footer_margin'],[1,'']]])
Z([[7],[3,'hasReturnPolicy']])
Z([3,'FooterMessages'])
Z([[7],[3,'margeOrderData']])
Z([3,'ppg_actions'])
Z(z[36])
Z([3,'ppg_sum'])
Z([[7],[3,'isFoobIndustry']])
Z([[7],[3,'needRechargePay']])
Z([[2,'&&'],[[2,'>'],[[7],[3,'wxPayPrice']],[1,0]],[[2,'>'],[[7],[3,'customerBalance']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'selectedDeliveryValue']],[1,0]],[[7],[3,'loaded']]])
Z(z[133])
Z([[2,'>'],[[2,'-'],[[2,'-'],[[7],[3,'originalTotalPrice']],[[7],[3,'totalPrice']]],[[7],[3,'passTotal']]],[1,0]])
Z([a,[3,'pages_pay '],z[1][4]])
Z(z[2])
Z([3,'pay_head'])
Z([[2,'>'],[[7],[3,'shippingFee']],[1,0]])
Z([[2,'>'],[[2,'-'],[[7],[3,'totalPrice']],[[7],[3,'PayViewBeforTotalPrice']]],[1,0]])
Z([[7],[3,'animationOption']])
Z([3,'closeCouponsModal'])
Z([3,'CouponsView'])
Z([1,true])
Z(z[2])
Z([3,'coupons_body'])
Z([[7],[3,'isOpenMeituanQuan']])
Z([[6],[[7],[3,'reserveDiscount']],[3,'show']])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isMeituanTab']]],[[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]]],[[2,'&&'],[[7],[3,'isMeituanTab']],[[2,'>'],[[6],[[7],[3,'meiTuanCoupons']],[3,'length']],[1,0]]]],[[7],[3,'reserveDiscountSelcet']]])
Z([3,'changeCoupons'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isMeituanTab']]],[[7],[3,'coupons']],[[7],[3,'meiTuanCoupons']]])
Z([3,'index'])
Z([a,[3,'coupon_item2 '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'UnavailableReason']],[1,'unUseCoupon'],[1,'']],z[1][3]])
Z([[6],[[7],[3,'item']],[3,'isToExpire']])
Z([3,'coupon_item__bd'])
Z([[6],[[7],[3,'item']],[3,'Description']])
Z([[6],[[7],[3,'item']],[3,'UnavailableReason']])
Z([3,'noUse_item'])
Z(z[157])
Z([[6],[[7],[3,'item']],[3,'availablePaymentName']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'hideLink']]])
Z([[2,'&&'],[[7],[3,'isMeituanTab']],[[2,'!'],[[7],[3,'meituanLoadDone']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isMeituanTab']]],[[2,'!'],[[7],[3,'isLogin']]]])
Z(z[141])
Z([3,'ExchangeView'])
Z(z[144])
Z(z[2])
Z(z[141])
Z([3,'ShippingTplView'])
Z(z[144])
Z(z[2])
Z([3,'shippingTpl_view view_top_taius'])
Z([[7],[3,'unableShipModeStr']])
Z([[2,'=='],[[6],[[7],[3,'storeInfo']],[3,'ShipMode']],[1,1]])
Z([[2,'&&'],[[2,'!='],[[7],[3,'activeShipMode']],[1,1]],[[2,'||'],[[2,'!'],[[7],[3,'logisticsModes']]],[[2,'=='],[[6],[[7],[3,'logisticsModes']],[3,'length']],[1,0]]]])
Z([[2,'&&'],[[2,'!='],[[7],[3,'activeShipMode']],[1,1]],[[2,'>'],[[6],[[7],[3,'logisticsModes']],[3,'length']],[1,1]]])
Z([3,'selectShippingModel'])
Z([3,'shippngTpl_body'])
Z([[7],[3,'logisticsModes']])
Z([3,'uid'])
Z([3,'shippingTpl_item'])
Z([[2,'+'],[1,'s'],[[6],[[7],[3,'item']],[3,'uid']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'withinShipping']],[1,false]])
Z([[2,'>'],[[6],[[7],[3,'logisticsModes']],[3,'length']],[1,1]])
Z([[7],[3,'showDiscountDetailView']])
Z([[7],[3,'discountInfoItems']])
Z(z[17])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'price']],[1,0]])
Z([[7],[3,'canDeliveryShop']])
Z(z[40])
Z([3,'ShopConfirmAlter'])
Z([[2,'&&'],[[7],[3,'isBuyNow']],[[7],[3,'buyProductJSON']]])
Z([[7],[3,'orderAddress']])
Z([3,'payment'])
Z([[7],[3,'displayTime']])
Z([[7],[3,'showOverDeliveryTips']])
Z(z[2])
Z([3,'crossBorderModal1'])
Z([1,false])
Z(z[2])
Z([3,'crossBorderModal2'])
Z(z[199])
Z(z[2])
Z(z[141])
Z([3,'closePrivilegeCardsModal'])
Z([3,'PrivilegeCardsView'])
Z(z[144])
Z(z[2])
Z(z[104])
Z([[7],[3,'limitProducts']])
Z(z[2])
Z([3,'checkSuccessedHandler'])
Z([3,'VerifyBalance'])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx8_46);return __WXML_GLOBAL__.ops_cached.$gwx8_46
}
function gz$gwx8_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_47)return __WXML_GLOBAL__.ops_cached.$gwx8_47
__WXML_GLOBAL__.ops_cached.$gwx8_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'chargeRules']],[[2,'>'],[[6],[[7],[3,'chargeRules']],[3,'length']],[1,0]]])
Z([a,[3,'reg2_body '],[[2,'?:'],[[2,'||'],[[7],[3,'showMoreRule']],[[2,'!'],[[7],[3,'showMoreRulesTxt']]]],[1,'show_more'],[1,'']]])
Z([[7],[3,'chargeRules']])
Z([3,'RuleId'])
Z([3,'selectRecharge'])
Z([a,[3,'reg2_detail '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'RuleUId']],[[7],[3,'activeRuleUid']]],[1,'reg_active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'RuleUId']])
Z([3,'reg2_bd'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'RuleType']],[1,1]])
Z([3,'reg2_gifts'])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'item']],[3,'GiftAmount']],[1,0]],[[2,'>'],[[6],[[7],[3,'item']],[3,'GiftPoint']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'GiftAmount']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'GiftPoint']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'GiftDesc']])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'GiftAmount']],[[7],[3,'totalPrice']]])
Z([[7],[3,'showMoreRulesTxt']])
Z([[7],[3,'giftCanUseCouponsLeng']])
Z([[7],[3,'payAgreementUrl']])
Z([3,'selectPayMethod'])
Z([a,[3,'ppg_payments '],[[2,'?:'],[[7],[3,'isLuxuryStyle']],[1,'luxury-style'],[1,'']],[3,' '],[[7],[3,'appFontSizeStyle']]])
Z([[7],[3,'isShowEmpty']])
Z([[7],[3,'paymethods']])
Z([3,'Code'])
Z([3,'paymethod_item'])
Z([[2,'+'],[1,'pay_'],[[6],[[7],[3,'item']],[3,'Code']]])
Z([[6],[[7],[3,'item']],[3,'hidden']])
Z([3,'ppg_flex__bd'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'Code']],[1,219]],[[2,'=='],[[7],[3,'deliveryValue']],[1,0]]])
Z([[6],[[7],[3,'item']],[3,'infoStr']])
Z([[6],[[7],[3,'item']],[3,'infoStr2']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'Code']],[1,2]],[[7],[3,'showChargeBtn']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'cards']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'cards']],[3,'length']],[1,1]]])
Z([3,'cardIdx'])
Z([3,'card'])
Z([[6],[[7],[3,'item']],[3,'cards']])
Z([3,'uid'])
Z([[6],[[7],[3,'card']],[3,'infoStr']])
Z([[7],[3,'animationOption']])
Z([3,'modalTipsView'])
Z([3,'ModalTips'])
Z([1,true])
Z([[7],[3,'primaryColor']])
Z([3,'modalTips'])
Z([[2,'!'],[[7],[3,'hiddenBtn']]])
Z(z[43])
Z([3,'toggleGiftsPop'])
Z([3,'bottom'])
Z([[7],[3,'showGiftsPop']])
Z(z[41])
Z([[7],[3,'giftItems']])
Z([3,'index'])
Z([3,'selectGfit'])
Z([3,'g_ft'])
Z([[6],[[7],[3,'item']],[3,'uid']])
Z([[6],[[7],[3,'item']],[3,'showSelected']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_47);return __WXML_GLOBAL__.ops_cached.$gwx8_47
}
function gz$gwx8_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_48)return __WXML_GLOBAL__.ops_cached.$gwx8_48
__WXML_GLOBAL__.ops_cached.$gwx8_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[2,'?:'],[[7],[3,'innerShow']],[1,'showPopup'],[1,'']],[3,' weui-popup__container_noClose popup-bottom weui-popup__container--visible']])
Z([3,'recommendView'])
Z([3,'display:block;'])
Z([3,'yb-page-inner'])
Z([[7],[3,'renderList']])
Z([3,'index'])
Z([a,[3,'yb-recommend-item '],[[6],[[7],[3,'item']],[3,'outOfStockTxt']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'value']],[1,'yb-recommend-item-has'],[1,'']]])
Z(z[6][2])
Z([3,'item-price'])
Z([[6],[[7],[3,'item']],[3,'unitName']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'productOriginalPrice']],[[2,'!='],[[6],[[7],[3,'item']],[3,'productOriginalPrice']],[[6],[[7],[3,'item']],[3,'sellPrice']]]])
Z([[7],[3,'choseAttr']])
Z([3,'tabToggle'])
Z([3,'commonAttr'])
Z([[7],[3,'choseInitData']])
Z([1,true])
Z([[7],[3,'showRemove']])
Z([3,'checkRemove'])
Z([[7],[3,'removeDataList']])
Z(z[5])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'ProductNum']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_48);return __WXML_GLOBAL__.ops_cached.$gwx8_48
}
function gz$gwx8_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_49)return __WXML_GLOBAL__.ops_cached.$gwx8_49
__WXML_GLOBAL__.ops_cached.$gwx8_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'products'])
Z([[7],[3,'products']])
Z([3,'id'])
Z([3,'reco_ft'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'productOriginalPrice']],[[6],[[7],[3,'item']],[3,'sellPrice']]])
Z([3,'onShoppingButtonAdd'])
Z([3,'onShoppingButtonMinus'])
Z([[2,'?:'],[[7],[3,'isLuxuryStyle']],[1,'luxury'],[1,'0']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'positionType']])
Z([[6],[[7],[3,'cartNumberObj']],[[6],[[7],[3,'item']],[3,'id']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_49);return __WXML_GLOBAL__.ops_cached.$gwx8_49
}
function gz$gwx8_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_50)return __WXML_GLOBAL__.ops_cached.$gwx8_50
__WXML_GLOBAL__.ops_cached.$gwx8_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showRecommendOld']])
Z([3,'closeRecommendList'])
Z([[2,'!'],[[2,'!'],[[7],[3,'buyProductJSON']]]])
Z(z[0])
Z([[7],[3,'oldData']])
Z([[7],[3,'showAlter']])
Z([[9],[[9],[[9],[[9],[[8],'products',[[2,'||'],[[7],[3,'alterPros']],[[7],[3,'products']]]],[[8],'positionType',[1,1]]],[[8],'currencySymbol',[[7],[3,'currencySymbol']]]],[[8],'isLuxuryStyle',[[7],[3,'isLuxuryStyle']]]],[[8],'cartNumberObj',[[7],[3,'cartNumberObj']]]])
Z([3,'products'])
Z([[7],[3,'showInside']])
Z([[9],[[9],[[9],[[9],[[8],'products',[[2,'||'],[[7],[3,'insidePros']],[[7],[3,'products']]]],[[8],'positionType',[1,2]]],[[8],'currencySymbol',[[7],[3,'currencySymbol']]]],[[8],'isLuxuryStyle',[[7],[3,'isLuxuryStyle']]]],[[8],'cartNumberObj',[[7],[3,'cartNumberObj']]]])
Z(z[7])
Z([[7],[3,'showAttrCommonView']])
Z([[7],[3,'attrCommonData']])
Z([3,'tapCloseAttrsFn'])
Z([3,'attrClose'])
Z([1,3])
Z([[7],[3,'attrModeType']])
Z(z[11])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx8_50);return __WXML_GLOBAL__.ops_cached.$gwx8_50
}
function gz$gwx8_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_51)return __WXML_GLOBAL__.ops_cached.$gwx8_51
__WXML_GLOBAL__.ops_cached.$gwx8_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loaded']])
Z([3,'page-inner'])
Z([[7],[3,'primaryColor']])
Z([3,'page-top'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]],[[6],[[7],[3,'order']],[3,'daySeq']]],[[7],[3,'isShowVirtualProductPickUpCode']]],[[2,'!'],[[7],[3,'isWholesaleIndustry']]]],[[2,'!=='],[[7],[3,'sceneType']],[1,'mashu']]])
Z([[7],[3,'qrcodeStr']])
Z(z[5])
Z([3,'280'])
Z([3,'top-btns'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideDetails']]],[[2,'!='],[[7],[3,'sceneType']],[1,'mashu']]])
Z([[2,'=='],[[7],[3,'sceneType']],[1,'mashu']])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'order']],[3,'paymentMethod']],[1,'货到付款']],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'paymentMethod']],[1,'货到付款']],[[2,'=='],[[6],[[7],[3,'order']],[3,'state']],[1,4]]]])
Z([3,'receipt'])
Z([[6],[[7],[3,'order']],[3,'orderId']])
Z([3,'0'])
Z([[6],[[7],[3,'order']],[3,'storeId']])
Z([[6],[[7],[3,'memberCenterStoreData']],[3,'IsShowRaffleLink']])
Z([1,true])
Z(z[13])
Z([3,'page-bot'])
Z([[6],[[7],[3,'order']],[3,'ticketItems']])
Z([3,'productId'])
Z([3,'order-item'])
Z([[6],[[7],[3,'item']],[3,'attributeStr']])
Z([3,'item-price'])
Z([[6],[[7],[3,'item']],[3,'passcardTxt']])
Z([[6],[[7],[3,'item']],[3,'unitName']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'originalPriceNum']],[[6],[[7],[3,'item']],[3,'totalAmount']]])
Z([3,'delivery-info'])
Z([[2,'!'],[[7],[3,'tuid']]])
Z([[7],[3,'tuid']])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'deliveryType']],[1,0]])
Z([[6],[[7],[3,'order']],[3,'reservationTime']])
Z([[2,'!'],[[6],[[7],[3,'order']],[3,'selfTakelocation']]])
Z([[6],[[6],[[7],[3,'order']],[3,'selfTakelocation']],[3,'locationLatitude']])
Z([[6],[[7],[3,'order']],[3,'deliveryTime']])
Z([3,'下单成功'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_51);return __WXML_GLOBAL__.ops_cached.$gwx8_51
}
function gz$gwx8_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_52)return __WXML_GLOBAL__.ops_cached.$gwx8_52
__WXML_GLOBAL__.ops_cached.$gwx8_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'100%'])
Z([a,[3,'page '],[[2,'?:'],[[7],[3,'showSearchView']],[1,'showSearch'],[1,'']],[3,' ']])
Z([[7],[3,'activeCity']])
Z([3,'body'])
Z([[7],[3,'showMap']])
Z([3,'container'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showSearchView']],[[2,'=='],[[6],[[7],[3,'shopList']],[3,'length']],[1,0]]],[[7],[3,'keyInput']]])
Z([3,'selectShop'])
Z([[7],[3,'shopList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([3,'confirm'])
Z([[2,'!'],[[7],[3,'activeShop']]])
Z([3,'32rpx'])
Z([3,'24rpx 64rpx'])
Z([[7],[3,'isShowCitiesView']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_52);return __WXML_GLOBAL__.ops_cached.$gwx8_52
}
function gz$gwx8_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_53)return __WXML_GLOBAL__.ops_cached.$gwx8_53
__WXML_GLOBAL__.ops_cached.$gwx8_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages-wrap'])
Z([[7],[3,'primaryColor']])
Z([[7],[3,'showAuthSetting']])
Z([3,'scrollToLower'])
Z([3,'ppg_store_list_container '])
Z([3,'50'])
Z([3,'true'])
Z([3,'store'])
Z([[7],[3,'viewStores']])
Z([3,'StoreId'])
Z([[2,'&&'],[[7],[3,'viewStores']],[[2,'>'],[[6],[[7],[3,'viewStores']],[3,'length']],[1,0]]])
Z([3,'selectStore'])
Z([3,'ppg_table'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'store']],[3,'ShippingTimeTxt']])
Z([[2,'&&'],[[7],[3,'viewStores']],[[2,'=='],[[6],[[7],[3,'viewStores']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_53);return __WXML_GLOBAL__.ops_cached.$gwx8_53
}
function gz$gwx8_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_54)return __WXML_GLOBAL__.ops_cached.$gwx8_54
__WXML_GLOBAL__.ops_cached.$gwx8_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_54);return __WXML_GLOBAL__.ops_cached.$gwx8_54
}
function gz$gwx8_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_55)return __WXML_GLOBAL__.ops_cached.$gwx8_55
__WXML_GLOBAL__.ops_cached.$gwx8_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([[7],[3,'headerWidgets']])
Z([3,'name'])
Z([a,[3,'ppg_widget_item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[1,' ppg_fixed'],[1,'']]])
Z([[7],[3,'idx']])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[[2,'+'],[[2,'+'],[1,'position: sticky;top:'],[[2,'+'],[[7],[3,'noticeTopHeight']],[[2,'||'],[[7],[3,'noticeWidget']],[1,0]]]],[1,'px;']],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'搜索']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'template']],[3,'displayType']],[1,1]]],[[2,'+'],[[2,'+'],[1,'position: sticky;top:'],[[7],[3,'beforStoreBannerHeight']]],[1,'rpx;z-index: 4;']],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'辅助线']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标题']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'文本']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'左图右文']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'公告']]])
Z([[6],[[7],[3,'item']],[3,'template']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'拼单']])
Z(z[7])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'智能单列']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'智能双列']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'三列商品']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'智能列表']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'滑动商品']]])
Z([3,'tapOpenAttrsFn'])
Z([[7],[3,'headerHeight']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'店铺优惠']])
Z(z[7])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'轮播图']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'单列图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'多图滑动']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'热区图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'分格海报']]])
Z([3,'全部分类'])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'服务方式']])
Z([3,'storeModeToggle'])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']])
Z([3,'tapCategoryFn'])
Z([[7],[3,'categories']])
Z([[7],[3,'firstCategory']])
Z([3,'TopView'])
Z([3,'TopCategoryList'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'优惠券']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'新人专享']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'营销卡项']])
Z(z[7])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'图标分类']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'文字分类']]])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'搜索']])
Z([3,'bindShowSearch'])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'签到']])
Z(z[7])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'拼团']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'团购']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'砍价']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'秒杀']]])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'企微社群']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签商品']])
Z([3,'onCoursesBuy'])
Z(z[11])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'第三方券']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'再来一单']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'热卖商品']])
Z(z[11])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx8_55);return __WXML_GLOBAL__.ops_cached.$gwx8_55
}
function gz$gwx8_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_56)return __WXML_GLOBAL__.ops_cached.$gwx8_56
__WXML_GLOBAL__.ops_cached.$gwx8_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'header_view  serviceStyle_'],[[6],[[7],[3,'template']],[3,'layoutType']]])
Z([[2,'=='],[[6],[[7],[3,'template']],[3,'layoutType']],[1,0]])
Z([3,'store_hd'])
Z([[2,'!='],[[7],[3,'selectIdx']],[1,0]])
Z([3,'changeStore'])
Z([3,'store_info'])
Z([[7],[3,'showChangeStore']])
Z([[6],[[7],[3,'template']],[3,'showQueuingStatus']])
Z([1,true])
Z([3,'goAddress'])
Z([3,'user_address'])
Z([[7],[3,'orderAddress']])
Z(z[7])
Z(z[8])
Z([[2,'=='],[[6],[[7],[3,'template']],[3,'layoutType']],[1,2]])
Z(z[4])
Z([3,'service_body'])
Z([[2,'||'],[[6],[[7],[3,'template']],[3,'brand']],[[7],[3,'storeName']]])
Z(z[7])
Z(z[8])
Z(z[7])
Z(z[8])
Z(z[4])
Z(z[16])
Z([[6],[[7],[3,'template']],[3,'brand']])
Z(z[7])
Z(z[8])
Z(z[7])
Z([3,'margin-bottom:4rpx; margin-left: 0;'])
Z(z[8])
Z([[7],[3,'tableName']])
Z([[9],[[9],[[9],[[8],'useNoSwitch',[[7],[3,'useNoSwitch']]],[[8],'storeModeList',[[7],[3,'storeModeList']]]],[[8],'selectIdx',[[7],[3,'selectIdx']]]],[[8],'useNoSwitch',[[7],[3,'useNoSwitch']]]])
Z([3,'modeBtns'])
Z(z[14])
Z(z[32])
})(__WXML_GLOBAL__.ops_cached.$gwx8_56);return __WXML_GLOBAL__.ops_cached.$gwx8_56
}
function gz$gwx8_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_57)return __WXML_GLOBAL__.ops_cached.$gwx8_57
__WXML_GLOBAL__.ops_cached.$gwx8_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'showAttrCommonView']],[1,'overflow:hidden;'],[1,'']])
Z([a,[3,'movable_area '],[[2,'?:'],[[2,'&&'],[[7],[3,'showParentView']],[[2,'!'],[[7],[3,'showAestheticView']]]],[1,'parentView'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'showAestheticView']],[1,'aesthetic'],[1,'']]])
Z([3,'movablePage'])
Z([[7],[3,'primaryColor']])
Z([[2,'!'],[[7],[3,'showParentView']]])
Z([[6],[[7],[3,'productTemplate']],[3,'categoryUids']])
Z([3,'shopHeader'])
Z([3,'全部分类'])
Z([1,true])
Z([[7],[3,'showAestheticView']])
Z([3,'aesthetic_view'])
Z([a,[3,'padding-top:'],[[7],[3,'headerHeight']],[3,'px;']])
Z([[2,'>'],[[6],[[7],[3,'aestheticData']],[3,'length']],[1,1]])
Z([3,'bindShowSearch'])
Z([[7],[3,'aesthetic_seachConfig']])
Z([3,'asethetic_category_view ppg_shopping_container flex_container'])
Z([[2,'>'],[[6],[[7],[3,'categories']],[3,'length']],[1,0]])
Z([[2,'!='],[[7],[3,'aes_activeIndex']],[1,3]])
Z([3,'tapCategoryFn'])
Z(z[8])
Z([[7],[3,'categories']])
Z([[7],[3,'firstCategory']])
Z([3,'LeftView'])
Z([3,'AestheticCate'])
Z([[7],[3,'isTagCategory']])
Z([3,'true'])
Z([[7],[3,'layoutType']])
Z([[7],[3,'categoryLayoutType']])
Z([3,'onCoursesBuy'])
Z([3,'onPeriodicBuy'])
Z([3,'addCartAnimation'])
Z([3,'tapOpenAttrsFn'])
Z([3,'prodcutPackageSayToDowdom'])
Z([3,'tallMustTapCate'])
Z(z[8])
Z([3,'ppg_product_right'])
Z(z[11][2])
Z([3,'ProductContainer2'])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[7],[3,'productPackageStyle']])
Z(z[8])
Z([3,'height:100%'])
Z([[7],[3,'productTemplate']])
Z([[2,'&&'],[[7],[3,'loaded']],[[2,'=='],[[6],[[7],[3,'categories']],[3,'length']],[1,0]]])
Z([[7],[3,'isLoadAllProduct']])
Z([3,'ppg_header'])
Z([3,'HeaderContainer'])
Z([a,z[11][1],[[7],[3,'noticeTopHeight']],z[11][3]])
Z(z[46])
Z([3,'loadAll_view '])
Z(z[18])
Z([[7],[3,'canCategoryScroll']])
Z(z[20])
Z(z[21])
Z(z[22])
Z([3,'CategoryList'])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([3,'LoadAll_product_view ppg_product_right_view'])
Z([3,'RightProductView'])
Z([3,'width:calc(100% - 180rpx);'])
Z([3,'idx'])
Z([[7],[3,'productHeadWidgets']])
Z(z[65])
Z([a,[3,'ppg_widget_item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[1,' ppg_fixed'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'辅助线']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标题']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'文本']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'左图右文']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'公告']]])
Z([[6],[[7],[3,'item']],[3,'template']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'店铺优惠']])
Z(z[70])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'轮播图']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'单列图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'热区图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'多图滑动']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'分格海报']]])
Z([3,'220'])
Z(z[7])
Z([3,'padding:0 20rpx'])
Z(z[70])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'拼单']])
Z(z[70])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'优惠券']])
Z(z[8])
Z(z[70])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'新人专享']])
Z(z[70])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'再来一单']])
Z(z[70])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'第三方券']])
Z(z[70])
Z(z[28])
Z(z[29])
Z(z[30])
Z([3,'getProHeightObj'])
Z(z[31])
Z([3,'ProductContainer'])
Z(z[8])
Z(z[8])
Z([1,false])
Z(z[11][2])
Z(z[44])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showParentView']]],[[2,'!'],[[7],[3,'showAestheticView']]]],[[2,'!'],[[7],[3,'isLoadAllProduct']]]])
Z([3,'PageView'])
Z([a,[3,'height:100%;width:100%;'],[[2,'?:'],[[2,'<='],[[7],[3,'layoutType']],[1,2]],[[2,'+'],[[2,'+'],[1,'padding-top:'],[[7],[3,'beforStoreBannerHeight']]],[1,'rpx']],[1,'']]])
Z([[2,'=='],[[7],[3,'layoutType']],[1,0]])
Z(z[28])
Z(z[29])
Z(z[31])
Z(z[32])
Z(z[33])
Z([[7],[3,'canScrollUp']])
Z([[6],[[7],[3,'firstCategory']],[3,'EShopCategoryImageUrl']])
Z(z[11][2])
Z(z[94])
Z(z[8])
Z(z[8])
Z(z[8])
Z([3,'120'])
Z(z[8])
Z(z[43])
Z(z[44])
Z([[2,'=='],[[7],[3,'layoutType']],[1,5]])
Z(z[28])
Z(z[29])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[109])
Z(z[110])
Z(z[11][2])
Z(z[94])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[43])
Z(z[44])
Z([3,'loadAll_view'])
Z([3,'AllViewContain'])
Z(z[18])
Z(z[53])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[57])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([3,'ppg_fixed'])
Z(z[63])
Z([a,[3,'width:calc(100% - 180rpx);align-self:flex-start;top:'],[[2,'||'],[[7],[3,'headerHeight']],[1,0]],z[11][3]])
Z(z[65])
Z(z[66])
Z(z[65])
Z([a,z[68][1],z[68][2]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[[2,'+'],[[2,'+'],[1,'top:'],[[7],[3,'headerHeight']]],[1,'px;z-index: 6;']],[1,'']])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[70])
Z(z[73])
Z(z[74])
Z(z[7])
Z(z[76])
Z(z[70])
Z(z[78])
Z(z[70])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']])
Z(z[18])
Z([[7],[3,'subCategories']])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'subCategories']],[3,'length']],[1,0]],[[7],[3,'firstCategory']],[1,null]])
Z([3,'ProductTop'])
Z(z[11][2])
Z([3,'subCategoryList'])
Z(z[24])
Z(z[97])
Z(z[80])
Z(z[8])
Z(z[70])
Z(z[83])
Z(z[70])
Z(z[85])
Z([3,'width: 100%;height:200rpx;'])
Z(z[70])
Z(z[87])
Z(z[70])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z([3,'onLoadProDone'])
Z(z[32])
Z(z[33])
Z(z[97])
Z([[2,'-'],[[7],[3,'headerHeight']],[1,2]])
Z(z[94])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[7],[3,'productContainerHeight']])
Z([a,[3,'min-Height:'],[[2,'+'],[[7],[3,'productContainerHeight']],[1,10]],z[11][3],z[41]])
Z(z[8])
Z(z[44])
Z([[2,'&&'],[[7],[3,'showParentView']],[[2,'!'],[[7],[3,'showAestheticView']]]])
Z([[7],[3,'isLightLuxuryView']])
Z([3,'h-full'])
Z(z[8])
Z([[2,'>'],[[6],[[7],[3,'luxuryWidgets']],[3,'length']],[1,0]])
Z(z[65])
Z([[7],[3,'luxuryWidgets']])
Z(z[65])
Z([3,'ppg_widget_item'])
Z(z[69])
Z(z[70])
Z(z[73])
Z(z[7])
Z(z[70])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'视频']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'音频']]])
Z(z[70])
Z(z[20])
Z([3,'CategoryId'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'SubCategories']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'SubCategories']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'item']],[3,'SubCategories']])
Z(z[220])
Z(z[221])
Z([3,'categoryParentView'])
Z([[7],[3,'parentSearchData']])
Z([3,'parentSearchLine'])
Z(z[226])
Z([[2,'&&'],[[7],[3,'showBought']],[[2,'=='],[[7],[3,'parentItemSelectIndex']],[1,0]]])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[8])
Z(z[11][2])
Z(z[94])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[41])
Z(z[8])
Z(z[43])
Z(z[44])
Z([[2,'&&'],[[7],[3,'showAttrCommonView']],[[7],[3,'loadDone']]])
Z([[7],[3,'attrCommonData']])
Z([3,'tapCloseAttrsFn'])
Z([[7],[3,'attrViewBuyType']])
Z(z[8])
Z([[7],[3,'hideAttrCloseBtn']])
Z([[7],[3,'attrViewType']])
Z([[7],[3,'showAttrCommonView']])
Z([[2,'!='],[[7],[3,'attrViewType']],[1,0]])
Z([[7],[3,'loadDone']])
Z(z[7])
Z(z[31])
Z(z[25])
Z(z[255])
Z([[7],[3,'tabbarCartWhereGo']])
Z([3,'FooterTabBar'])
Z([[7],[3,'isParentComeIn']])
Z([[7],[3,'tabbarJustShowCart']])
Z(z[7])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showParentView']]],[[7],[3,'loadDone']]])
Z([3,'movableMove'])
Z([3,'movable_view'])
Z([3,'all'])
Z([[7],[3,'movableX']])
Z([[7],[3,'movableY']])
Z([3,'floatingscrollTop'])
Z([3,'FloatingView'])
Z([[7],[3,'isMovableViewInTop']])
Z(z[7])
Z([[7],[3,'courseBuyPopupData']])
Z([[7],[3,'isCourseBuyPopupShow']])
Z([[7],[3,'periodicData']])
Z([[7],[3,'periodicAttrShow']])
Z([3,'WorkWX'])
Z([[2,'!'],[[7],[3,'loadDone']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_57);return __WXML_GLOBAL__.ops_cached.$gwx8_57
}
function gz$gwx8_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_58)return __WXML_GLOBAL__.ops_cached.$gwx8_58
__WXML_GLOBAL__.ops_cached.$gwx8_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ppg_cartItem'])
Z([3,'goDetails'])
Z([3,'ppg_cartItemDesc'])
Z([[6],[[7],[3,'item']],[3,'ProductId']])
Z([[6],[[7],[3,'item']],[3,'newCustomerLimitable']])
Z([[6],[[7],[3,'item']],[3,'Discounts']])
Z([1,true])
Z([3,'ppg_cartItemProductName ppl_textOverflow'])
Z([[6],[[7],[3,'giftsMap']],[[6],[[7],[3,'item']],[3,'CartItemId']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'CrossBorderProduct']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ReturnPolicy']],[1,0]])
Z([3,'ppg_cartItemProductSellPrice cmFz-16'])
Z([[6],[[7],[3,'item']],[3,'UnitName']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'productSellPrice']],[[6],[[7],[3,'item']],[3,'sellPrice']]])
Z([[6],[[7],[3,'item']],[3,'friendPrices']])
Z([3,'ml-4'])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'sellPrice']])
Z([[6],[[7],[3,'item']],[3,'couponPrices']])
Z(z[18])
Z([[6],[[7],[3,'item']],[3,'SellPrice']])
Z([3,'tapCartAdd'])
Z([3,'tapCartMinus'])
Z([3,'updateProductNum'])
Z([[2,'?:'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']],[1,'customize-1'],[1,'']])
Z([[2,'?:'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']],[1,'luxury'],[1,'shoppingcart']])
Z([[6],[[7],[3,'item']],[3,'CartIdx']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'packageSerial']])
Z(z[28])
Z([[6],[[7],[3,'item']],[3,'ProductNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_58);return __WXML_GLOBAL__.ops_cached.$gwx8_58
}
function gz$gwx8_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_59)return __WXML_GLOBAL__.ops_cached.$gwx8_59
__WXML_GLOBAL__.ops_cached.$gwx8_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSelf']])
Z([[2,'=='],[[7],[3,'showType']],[1,0]])
Z([[8],'tips',[[7],[3,'contactData']]])
Z([3,'tips'])
Z([[2,'=='],[[7],[3,'showType']],[1,2]])
Z(z[2])
Z(z[3])
Z([[2,'=='],[[7],[3,'showType']],[1,3]])
Z(z[2])
Z([3,'tips2'])
Z([[2,'=='],[[7],[3,'showType']],[1,1]])
Z([[7],[3,'showAlter']])
Z(z[3])
Z([[2,'>'],[[6],[[7],[3,'tips']],[3,'length']],[1,0]])
Z(z[9])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx8_59);return __WXML_GLOBAL__.ops_cached.$gwx8_59
}
function gz$gwx8_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_60)return __WXML_GLOBAL__.ops_cached.$gwx8_60
__WXML_GLOBAL__.ops_cached.$gwx8_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'100%'])
Z([a,[3,'pages '],[[2,'?:'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']],[1,'page__luxury'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]],[[7],[3,'recommendTemp']]],[1,'hasCartNullShowrecom'],[1,'']],[3,'  '],[[7],[3,'appFontSizeStyle']]])
Z([[7],[3,'primaryColor']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSeperatOrder']]],[[2,'>'],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'eventForNewLimit']],[1,undefined]],[[2,'>'],[[7],[3,'cartNewCustomerLimitableNum']],[[7],[3,'eventForNewLimit']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSeperatOrder']],[[7],[3,'seperatCarts']]],[[2,'>'],[[6],[[7],[3,'seperatCarts']],[3,'length']],[1,0]]])
Z([3,'sepIndex'])
Z([3,'sepItem'])
Z([[7],[3,'seperatCarts']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'sepItem']],[3,'cartItems']])
Z([3,'CartIdx'])
Z(z[3])
Z([3,'bindToLower'])
Z([3,'bindToUpper'])
Z([3,'cart_items'])
Z([[7],[3,'needLazyLoad']])
Z([[2,'?:'],[[7],[3,'needLazyLoad']],[1,'height:calc(100% - 140rpx)'],[1,'']])
Z([[7],[3,'cartItems']])
Z(z[12])
Z([a,[[2,'>'],[[6],[[7],[3,'item']],[3,'ProductNum']],[1,0]],z[1][3]])
Z([a,[3,'ppg_cartItem_view com_bottomLine '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'cartItems']],[3,'length']],[1,1]]],[1,'ppg_lastCartItem'],[1,'']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ProductNum']],[1,0]])
Z([3,'slideButtonTap'])
Z([[4],[[5],[[9],[[8],'text',[1,'删除']],[[8],'data',[[9],[[8],'cartidx',[[6],[[7],[3,'item']],[3,'CartIdx']]],[[8],'packageSerial',[[6],[[7],[3,'item']],[3,'packageSerial']]]]]]]])
Z([[6],[[7],[3,'item']],[3,'CartIdx']])
Z([[7],[3,'isOpenQueueTable']])
Z([3,'p_flex'])
Z([[7],[3,'isBatchEditing']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'Comment']],[[7],[3,'showComment']]])
Z(z[17])
Z([[2,'=='],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]])
Z([[7],[3,'recommendTemp']])
Z([3,'recommend_view'])
Z([[2,'!'],[[7],[3,'hideRecommendTitle']]])
Z([3,'refreshCartData'])
Z([3,'tapOpenAttrsFn'])
Z([3,'recommenLoadSuccess'])
Z([1,true])
Z([[2,'?:'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']],[1,'background-color: transparent;'],[1,'']])
Z(z[33])
Z([[7],[3,'showAttrCommonView']])
Z([[7],[3,'attrCommonData']])
Z([3,'tapCloseAttrsFn'])
Z([[7],[3,'buyType']])
Z([3,'attr_common'])
Z(z[39])
Z([[2,'=='],[[7],[3,'buyType']],[1,0]])
Z([[7],[3,'attrViewType']])
Z(z[43])
Z(z[42])
Z(z[39])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowTabBar']]],[[2,'!'],[[7],[3,'isSeperatOrder']]]])
Z([a,[3,'ppg_footer '],[[2,'?:'],[[7],[3,'buttonMargin']],[1,'ppg_footer_margin'],[1,'']]])
Z([3,'2'])
Z([3,'ppg_actions'])
Z([[2,'>'],[[7],[3,'totalInCart']],[1,0]])
Z([3,'ppg_cartSum'])
Z([[7],[3,'isShowShippingFee']])
Z([[2,'>'],[[7],[3,'discountedPrice']],[1,0]])
Z([3,'104rpx;'])
Z(z[39])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isCoopCartViewIn']]],[[7],[3,'cartLoaded']]])
Z([3,'checkMustBeOrder'])
Z([3,'showTab'])
Z([3,'bindSelectAll'])
Z([3,'getTabTemplate'])
Z([[2,'!'],[[7],[3,'isSeperatOrder']]])
Z([3,'购物车'])
Z([[7],[3,'selectLabel']])
Z([[2,'&&'],[[6],[[7],[3,'themeStyleStore']],[3,'isLuxuryStyle']],[[2,'>'],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]]])
Z([[7],[3,'allSelected']])
Z([[7],[3,'cartLoaded']])
Z(z[69])
Z([[7],[3,'isTableMustBeOrder']])
Z(z[37])
Z([3,'TableMustOrder'])
Z(z[39])
Z([3,'WorkWX'])
Z([3,'crossBorderModal'])
Z([1,false])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx8_60);return __WXML_GLOBAL__.ops_cached.$gwx8_60
}
function gz$gwx8_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_61)return __WXML_GLOBAL__.ops_cached.$gwx8_61
__WXML_GLOBAL__.ops_cached.$gwx8_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'weui-slideview weui-movable-view '],[[2,'?:'],[[7],[3,'icon']],[1,'weui-slideview_icon'],[1,'']],[3,' '],[[7],[3,'extClass']]])
Z([3,'width:100%;height:auto;'])
Z([[6],[[7],[3,'handler']],[3,'touchend']])
Z([[6],[[7],[3,'handler']],[3,'touchmove']])
Z([[6],[[7],[3,'handler']],[3,'touchstart']])
Z([[6],[[7],[3,'handler']],[3,'transitionEnd']])
Z([[6],[[7],[3,'handler']],[3,'disableChange']])
Z([[6],[[7],[3,'handler']],[3,'durationChange']])
Z([[6],[[7],[3,'handler']],[3,'sizeReady']])
Z([[6],[[7],[3,'handler']],[3,'rebounceChange']])
Z([[6],[[7],[3,'handler']],[3,'showChange']])
Z([3,'weui-slideview__left left'])
Z([[7],[3,'disable']])
Z([[7],[3,'duration']])
Z([[7],[3,'size']])
Z([[7],[3,'rebounce']])
Z([[7],[3,'show']])
Z([3,'width:100%;'])
Z([[2,'&&'],[[7],[3,'buttons']],[[6],[[7],[3,'buttons']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_61);return __WXML_GLOBAL__.ops_cached.$gwx8_61
}
function gz$gwx8_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_62)return __WXML_GLOBAL__.ops_cached.$gwx8_62
__WXML_GLOBAL__.ops_cached.$gwx8_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'100%'])
Z([[7],[3,'isActive']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_62);return __WXML_GLOBAL__.ops_cached.$gwx8_62
}
function gz$gwx8_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_63)return __WXML_GLOBAL__.ops_cached.$gwx8_63
__WXML_GLOBAL__.ops_cached.$gwx8_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'inner-pages'])
Z([[2,'&&'],[[7],[3,'isUploaded']],[[2,'!'],[[7],[3,'isEditMode']]]])
Z([3,'page_body'])
Z([[7],[3,'isEditMode']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx8_63);return __WXML_GLOBAL__.ops_cached.$gwx8_63
}
__WXML_GLOBAL__.ops_set.$gwx8=z;
__WXML_GLOBAL__.ops_init.$gwx8=true;
var nv_require=function(){var nnm={"m_./subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml:tool":np_0,"m_./subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml:tools":np_1,"m_./subPages/shopping/orderhistory/order.wxml:tools":np_2,"m_./subPages/shopping/placeorder/payment.wxml:tools":np_3,"p_./subPages/shopping/shoppingcart/slideview/slideview.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./subPages/shopping/details/details.wxml']={};
f_['./subPages/shopping/details/details.wxml']['Price'] =f_['./utils/filters.wxs'] || nv_require("p_./utils/filters.wxs");
f_['./subPages/shopping/details/details.wxml']['Price']();

f_['./subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml']={};
f_['./subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml']['tool'] =nv_require("m_./subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml:tool");
function np_0(){var nv_module={nv_exports:{}};var nv_attrNumber = (function (nv_attr){nv_console.nv_log('attr',nv_attr);var nv_flag = false;if (nv_attr){nv_attr.nv_forEach((function (nv_item){if (nv_item.nv_attributeValue == 0){nv_flag = true}}))};return(nv_flag)});var nv_isSelectAttr = (function (nv_selectAttrInfo,nv_id){var nv_flag = false;if (nv_selectAttrInfo.nv_constructor && nv_selectAttrInfo.nv_constructor == 'Array'){nv_selectAttrInfo.nv_forEach((function (nv_item){if (nv_item.nv_id == nv_id){nv_flag = true}}))} else {if (nv_selectAttrInfo.nv_id == nv_id){nv_flag = true}};return(nv_flag)});var nv_isRequired = (function (nv_productattributepackages,nv_id){nv_productattributepackages.nv_forEach((function (nv_item){if (nv_item.nv_id == nv_id){nv_type = nv_item.nv_packageType}}));if (nv_type == 3 || nv_type == 4){return(true)} else {return(false)}});var nv_getSelectedAttr = (function (nv_data){if (nv_data.nv_attributename){return(nv_data.nv_attributename + ';')} else {var nv_temp = '';nv_data.nv_forEach((function (nv_item){nv_temp += nv_item.nv_attributename + ';'}));return(nv_temp)}});var nv_productNumber = (function (nv_data){var nv_num = 0;if (nv_data){nv_data.nv_forEach((function (nv_item){nv_num += nv_item.nv_quantity}))};return(nv_num)});nv_module.nv_exports = ({nv_attrNumber:nv_attrNumber,nv_isSelectAttr:nv_isSelectAttr,nv_isRequired:nv_isRequired,nv_getSelectedAttr:nv_getSelectedAttr,nv_productNumber:nv_productNumber,});return nv_module.nv_exports;}

f_['./subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml']={};
f_['./subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml']['tools'] =nv_require("m_./subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml:tools");
function np_1(){var nv_module={nv_exports:{}};var nv_getProductNum = (function (nv_list){nv_list=undefined===nv_list?[]:nv_list;var nv_num = 0;nv_list.nv_forEach((function (nv_item){nv_num = nv_num + nv_item.nv_quantity}));return(nv_num)});nv_module.nv_exports = ({nv_getProductNum:nv_getProductNum,});return nv_module.nv_exports;}

f_['./subPages/shopping/orderhistory/order.wxml']={};
f_['./subPages/shopping/orderhistory/order.wxml']['tools'] =nv_require("m_./subPages/shopping/orderhistory/order.wxml:tools");
function np_2(){var nv_module={nv_exports:{}};var nv_replaceSpace = (function (nv_str){nv_console.nv_log('res',nv_res);nv_let;nv_reg = nv_getRegExp('\x5cs*','g');return(nv_str.nv_replace(nv_reg,""))});nv_module.nv_exports.nv_replaceSpace = nv_replaceSpace;return nv_module.nv_exports;}

f_['./subPages/shopping/placeorder/payment.wxml']={};
f_['./subPages/shopping/placeorder/payment.wxml']['Price'] =f_['./utils/filters.wxs'] || nv_require("p_./utils/filters.wxs");
f_['./subPages/shopping/placeorder/payment.wxml']['Price']();
f_['./subPages/shopping/placeorder/payment.wxml']['tools'] =nv_require("m_./subPages/shopping/placeorder/payment.wxml:tools");
function np_3(){var nv_module={nv_exports:{}};var nv_getInfo = (function (nv_totalPrice,nv_useSubsidyAmount){nv_console.nv_log('totalPrice',nv_totalPrice);nv_console.nv_log('useSubsidyAmount',nv_useSubsidyAmount)});nv_module.nv_exports = ({nv_getInfo:nv_getInfo,});return nv_module.nv_exports;}

f_['./subPages/shopping/shoppingcart/shoppingcart.wxml']={};
f_['./subPages/shopping/shoppingcart/shoppingcart.wxml']['filter'] =f_['./utils/filters.wxs'] || nv_require("p_./utils/filters.wxs");
f_['./subPages/shopping/shoppingcart/shoppingcart.wxml']['filter']();

f_['./subPages/shopping/shoppingcart/slideview/slideview.wxml']={};
f_['./subPages/shopping/shoppingcart/slideview/slideview.wxml']['handler'] =f_['./subPages/shopping/shoppingcart/slideview/slideview.wxs'] || nv_require("p_./subPages/shopping/shoppingcart/slideview/slideview.wxs");
f_['./subPages/shopping/shoppingcart/slideview/slideview.wxml']['handler']();

f_['./subPages/shopping/shoppingcart/slideview/slideview.wxs'] = nv_require("p_./subPages/shopping/shoppingcart/slideview/slideview.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_touchstart = (function (nv_event,nv_ownerInstance){var nv_ins = nv_event.nv_instance;var nv_st = nv_ins.nv_getState();if (nv_st.nv_disable)return;;if (!nv_st.nv_size)return;;nv_st.nv_isMoving = true;nv_st.nv_startX = nv_event.nv_touches[(0)].nv_pageX;nv_st.nv_startY = nv_event.nv_touches[(0)].nv_pageY;nv_st.nv_firstAngle = 0});var nv_touchmove = (function (nv_event,nv_ownerInstance){var nv_ins = nv_event.nv_instance;var nv_st = nv_ins.nv_getState();if (!nv_st.nv_size || !nv_st.nv_isMoving)return;;var nv_pagex = nv_event.nv_touches[(0)].nv_pageX - nv_st.nv_startX;var nv_pagey = nv_event.nv_touches[(0)].nv_pageY - nv_st.nv_startY;if (nv_st.nv_firstAngle === 0){nv_st.nv_firstAngle = Math.nv_abs(nv_pagex) - Math.nv_abs(nv_pagey)};if (nv_st.nv_firstAngle < 0){return};var nv_movex = nv_pagex > 0 ? Math.nv_min(nv_st.nv_max,nv_pagex):Math.nv_max(-nv_st.nv_max,nv_pagex);if (nv_st.nv_out){if (nv_movex < 0)return;;nv_ins.nv_setStyle(({'nv_transform':'translateX(' + (nv_st.nv_transformx + nv_movex) + 'px)','nv_transition':'',}));var nv_btns = nv_ownerInstance.nv_selectAllComponents('.btn');var nv_transformTotal = 0;var nv_len = nv_btns.nv_length;var nv_i = nv_len - 1;for(;nv_i >= 0;nv_i--){var nv_transform = nv_st.nv_size.nv_buttons[((nt_4=(nv_i),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_width / nv_st.nv_max * nv_movex;var nv_transformx = nv_st.nv_size.nv_buttons[((nt_5=(nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))].nv_max - Math.nv_min(nv_st.nv_size.nv_buttons[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))].nv_max,nv_transform + nv_transformTotal);nv_btns[((nt_7=(nv_i),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))].nv_setStyle(({'nv_transform':'translateX(' + (-nv_transformx) + 'px)','nv_transition':'',}));nv_transformTotal += nv_transform};return(false)};if (nv_movex > 0)nv_movex = 0;;nv_ins.nv_setStyle(({'nv_transform':'translateX(' + nv_movex + 'px)','nv_transition':'',}));nv_st.nv_transformx = nv_movex;var nv_btns = nv_ownerInstance.nv_selectAllComponents('.btn');var nv_transformTotal = 0;var nv_len = nv_btns.nv_length;var nv_i = nv_len - 1;for(;nv_i >= 0;nv_i--){var nv_transform = nv_st.nv_size.nv_buttons[((nt_8=(nv_i),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))].nv_width / nv_st.nv_max * nv_movex;var nv_transformx = Math.nv_max(-nv_st.nv_size.nv_buttons[((nt_9=(nv_i),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))].nv_max,nv_transform + nv_transformTotal);nv_btns[((nt_10=(nv_i),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))].nv_setStyle(({'nv_transform':'translateX(' + nv_transformx + 'px)','nv_transition':'',}));nv_st.nv_size.nv_buttons[((nt_11=(nv_i),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))].nv_transformx = nv_transformx;nv_transformTotal += nv_transform};return(false)});var nv_touchend = (function (nv_event,nv_ownerInstance){var nv_ins = nv_event.nv_instance;var nv_st = nv_ins.nv_getState();if (!nv_st.nv_size || !nv_st.nv_isMoving)return;;if (nv_st.nv_firstAngle < 0){return};var nv_duration = nv_st.nv_duration / 1000;nv_st.nv_isMoving = false;var nv_btns = nv_ownerInstance.nv_selectAllComponents('.btn');var nv_len = nv_btns.nv_length;var nv_i = nv_len - 1;if (Math.nv_abs(nv_event.nv_changedTouches[(0)].nv_pageX - nv_st.nv_startX) < nv_st.nv_throttle || nv_event.nv_changedTouches[(0)].nv_pageX - nv_st.nv_startX > 0){nv_st.nv_out = false;nv_ins.nv_setStyle(({'nv_transform':'translate3d(0px, 0, 0)','nv_transition':'transform ' + (nv_duration) + 's',}));for(;nv_i >= 0;nv_i--){nv_btns[((nt_14=(nv_i),null==nt_14?undefined:'number'=== typeof nt_14?nt_14:"nv_"+nt_14))].nv_setStyle(({'nv_transform':'translate3d(0px, 0, 0)','nv_transition':'transform ' + (nv_duration) + 's',}))};nv_ownerInstance.nv_callMethod('hide');return};nv_showButtons(nv_ins,nv_ownerInstance,nv_duration);nv_ownerInstance.nv_callMethod('show')});var nv_REBOUNCE_TIME = 0.2;var nv_showButtons = (function (nv_ins,nv_ownerInstance,nv_withDuration){var nv_st = nv_ins.nv_getState();if (!nv_st.nv_size)return;;var nv_rebounceTime = nv_st.nv_rebounce ? nv_REBOUNCE_TIME:0;var nv_movex = nv_st.nv_max;nv_st.nv_out = true;var nv_btns = nv_ownerInstance.nv_selectAllComponents('.btn');var nv_rebounce = nv_st.nv_rebounce || 0;var nv_len = nv_btns.nv_length;var nv_i = nv_len - 1;nv_ins.nv_setStyle(({'nv_transform':'translate3d(' + (-nv_movex - nv_rebounce) + 'px, 0, 0)','nv_transition':'transform ' + (nv_withDuration) + 's',}));nv_st.nv_transformx = -nv_movex;var nv_transformTotal = 0;for(;nv_i >= 0;nv_i--){var nv_transform = nv_st.nv_size.nv_buttons[((nt_15=(nv_i),null==nt_15?undefined:'number'=== typeof nt_15?nt_15:"nv_"+nt_15))].nv_width / nv_st.nv_max * nv_movex;var nv_transformx = (-(nv_transform + nv_transformTotal));nv_btns[((nt_16=(nv_i),null==nt_16?undefined:'number'=== typeof nt_16?nt_16:"nv_"+nt_16))].nv_setStyle(({'nv_transform':'translate3d(' + nv_transformx + 'px, 0, 0)','nv_transition':'transform ' + (nv_withDuration ? nv_withDuration + nv_rebounceTime:nv_withDuration) + 's',}));nv_st.nv_size.nv_buttons[((nt_17=(nv_i),null==nt_17?undefined:'number'=== typeof nt_17?nt_17:"nv_"+nt_17))].nv_transformx = nv_transformx;nv_transformTotal += nv_transform}});var nv_innerHideButton = (function (nv_ownerInstance){var nv_ins = nv_ownerInstance.nv_selectComponent('.left');var nv_st = nv_ins.nv_getState();if (!nv_st.nv_size)return;;var nv_duration = nv_st.nv_duration ? nv_st.nv_duration / 1000:0;var nv_btns = nv_ownerInstance.nv_selectAllComponents('.btn');var nv_len = nv_btns.nv_length;var nv_i = nv_len - 1;nv_ins.nv_setStyle(({'nv_transform':'translate3d(0px, 0, 0)','nv_transition':'transform ' + (nv_duration) + 's',}));nv_st.nv_transformx = 0;nv_st.nv_out = false;for(;nv_i >= 0;nv_i--){nv_btns[((nt_18=(nv_i),null==nt_18?undefined:'number'=== typeof nt_18?nt_18:"nv_"+nt_18))].nv_setStyle(({'nv_transform':'translate3d(0px, 0, 0)','nv_transition':'transform ' + (nv_duration) + 's',}));nv_st.nv_size.nv_buttons[((nt_19=(nv_i),null==nt_19?undefined:'number'=== typeof nt_19?nt_19:"nv_"+nt_19))].nv_transformx = 0}});var nv_hideButton = (function (nv_event,nv_ownerInstance){nv_innerHideButton(nv_ownerInstance);nv_ownerInstance.nv_callMethod('buttonTapByWxs',({nv_index:nv_event.nv_currentTarget.nv_dataset.nv_index,nv_data:nv_event.nv_currentTarget.nv_dataset.nv_data,}));return(false)});var nv_sizeReady = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_st = nv_ins.nv_getState();if (nv_newVal && nv_newVal.nv_button && nv_newVal.nv_buttons){nv_st.nv_size = nv_newVal;nv_st.nv_transformx = 0;var nv_max = 0;var nv_len = nv_newVal.nv_buttons.nv_length;var nv_i = nv_newVal.nv_buttons.nv_length - 1;var nv_total = 0;for(;nv_i >= 0;nv_i--){nv_max += nv_newVal.nv_buttons[((nt_20=(nv_i),null==nt_20?undefined:'number'=== typeof nt_20?nt_20:"nv_"+nt_20))].nv_width;nv_total += nv_newVal.nv_buttons[((nt_21=(nv_i),null==nt_21?undefined:'number'=== typeof nt_21?nt_21:"nv_"+nt_21))].nv_width;nv_newVal.nv_buttons[((nt_22=(nv_i),null==nt_22?undefined:'number'=== typeof nt_22?nt_22:"nv_"+nt_22))].nv_max = nv_total;nv_newVal.nv_buttons[((nt_23=(nv_i),null==nt_23?undefined:'number'=== typeof nt_23?nt_23:"nv_"+nt_23))].nv_transformx = 0};nv_st.nv_throttle = nv_st.nv_size.nv_throttle || 40;nv_st.nv_rebounce = nv_st.nv_size.nv_rebounce;nv_st.nv_max = nv_max;nv_ownerInstance.nv_selectComponent('.right').nv_setStyle(({'nv_line-height':nv_newVal.nv_button.nv_height + 'px',nv_left:(nv_newVal.nv_button.nv_width) + 'px',nv_width:nv_max + 'px',}));if (!nv_st.nv_size.nv_disable && nv_st.nv_size.nv_show){nv_showButtons(nv_ins,nv_ownerInstance)}}});var nv_disableChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_st = nv_ins.nv_getState();nv_st.nv_disable = nv_newVal});var nv_durationChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_st = nv_ins.nv_getState();nv_st.nv_duration = nv_newVal || 400});var nv_showChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_st = nv_ins.nv_getState();nv_st.nv_show = nv_newVal;if (nv_st.nv_disable)return;;if (nv_st.nv_show){nv_showButtons(nv_ins,nv_ownerInstance,nv_st.nv_duration)} else {nv_innerHideButton(nv_ownerInstance)}});var nv_rebounceChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_st = nv_ins.nv_getState();nv_st.nv_rebounce = nv_newVal});var nv_transitionEnd = (function (nv_event,nv_ownerInstance){var nv_ins = nv_event.nv_instance;var nv_st = nv_ins.nv_getState();if (nv_st.nv_out && nv_st.nv_rebounce){nv_ins.nv_setStyle(({'nv_transform':'translate3d(' + (-nv_st.nv_max) + 'px, 0, 0)','nv_transition':'transform ' + nv_REBOUNCE_TIME + 's',}))}});nv_module.nv_exports = ({nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,nv_hideButton:nv_hideButton,nv_sizeReady:nv_sizeReady,nv_disableChange:nv_disableChange,nv_durationChange:nv_durationChange,nv_showChange:nv_showChange,nv_rebounceChange:nv_rebounceChange,nv_transitionEnd:nv_transitionEnd,});return nv_module.nv_exports;}

var x=['./subPages/shopping/attributeDetails/index.wxml','./subPages/shopping/combo/_comboItem2.wxml','./subPages/shopping/combo/_comboPackageItem.wxml','./subPages/shopping/combo/_productPreview.wxml','./subPages/shopping/combo/_removeSelection.wxml','./subPages/shopping/combo/combo.wxml','_comboItem2.wxml','_comboPackageItem.wxml','_removeSelection.wxml','_productPreview.wxml','./subPages/shopping/comment-show/details/index.wxml','./subPages/shopping/comment-show/list/index.wxml','./subPages/shopping/commentList/index.wxml','./subPages/shopping/courseDetail/index.wxml','./subPages/shopping/crossBorderShoppingTerms/index.wxml','./subPages/shopping/customerService/customerService.wxml','./subPages/shopping/details/_productDetails.wxml','./subPages/shopping/details/details.wxml','_productDetails.wxml','./subPages/shopping/externalPay/externalPay.wxml','./subPages/shopping/orderhistory/component/logisticsInfo.wxml','./subPages/shopping/orderhistory/component/orderItems/bargainOrder.wxml','./subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml','./subPages/shopping/orderhistory/component/orderItems/couponOrder.wxml','./subPages/shopping/orderhistory/component/orderItems/groupOrder.wxml','./subPages/shopping/orderhistory/component/orderItems/normalOrder.wxml','../../luxuryViews/_orderItemInfo1.wxml','./subPages/shopping/orderhistory/component/orderItems/periodicOrder.wxml','./subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml','./subPages/shopping/orderhistory/component/orderItems/presaleOrder.wxml','./subPages/shopping/orderhistory/component/orderState.wxml','./subPages/shopping/orderhistory/couponOrder.wxml','./subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.wxml','./subPages/shopping/orderhistory/luxuryViews/_orderDetails.wxml','./subPages/shopping/orderhistory/luxuryViews/_orderItemInfo1.wxml','./subPages/shopping/orderhistory/order.wxml','./luxuryViews/_orderDetails.wxml','./subPages/shopping/orderhistory/orderByDate.wxml','./subPages/shopping/orderhistory/orderhistory.wxml','./subPages/shopping/orderhistory/supplier/order.wxml','./subPages/shopping/orderhistory/supplier/orderByDate.wxml','./subPages/shopping/orderhistory/supplier/orderConfirm.wxml','./subPages/shopping/orderhistory/supplier/orderhistory.wxml','./subPages/shopping/partPacked/partPacked.wxml','./subPages/shopping/placeorder/_helpOneself.wxml','./subPages/shopping/placeorder/_luxuryBody.wxml','./subPages/shopping/placeorder/_paymentWkbModules.wxml','./subPages/shopping/placeorder/_paymethodsTmpl.wxml','./subPages/shopping/placeorder/footerMessages/index.wxml','./subPages/shopping/placeorder/loginAlter/loginAlter.wxml','./subPages/shopping/placeorder/newCustomerGift/index.wxml','./subPages/shopping/placeorder/packageOptional/index.wxml','./subPages/shopping/placeorder/payment.wxml','./_helpOneself.wxml','_luxuryBody.wxml','_paymentWkbModules.wxml','_paymethodsTmpl.wxml','./subPages/shopping/placeorder/paymethodItems/index.wxml','./subPages/shopping/placeorder/recommendList/recommendList.wxml','./subPages/shopping/placeorder/recommendNew/_productItem.wxml','./subPages/shopping/placeorder/recommendNew/index.wxml','./_productItem.wxml','./subPages/shopping/receipt/receipt.wxml','./subPages/shopping/selfPickingSelection/selfPickingSelection.wxml','./subPages/shopping/selfSelectedStores/selfSelectedStores.wxml','./subPages/shopping/share/share.wxml','./subPages/shopping/shopping/comm/_categoryHeadTpls.wxml','./subPages/shopping/shopping/comm/serviceMode/index.wxml','./subPages/shopping/shopping/fast.wxml','./comm/_categoryHeadTpls.wxml','./subPages/shopping/shoppingcart/_cartItem.wxml','./subPages/shopping/shoppingcart/cartTips/index.wxml','./subPages/shopping/shoppingcart/shoppingcart.wxml','./_cartItem.wxml','./subPages/shopping/shoppingcart/slideview/slideview.wxml','./subPages/shopping/storeDisplays/storeDisplays.wxml','./subPages/shopping/uploadID/uploadID.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'attr-common',['attrData',1,'bindcloseAttrMode',1,'buyType',2,'fillScreen',3,'isFillPage',4,'modeType',5,'showAttr',6,'showOperate',7,'style',8],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx8_2()
var fE=_n('view')
_rz(z,fE,'class',0,e,s,gg)
var hG=_v()
_(fE,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['class',5,'id',1],[],oJ,cI,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,7,oJ,cI,gg)){eN.wxVkey=1
}
var xQ=_mz(z,'view',['bindtap',8,'class',1,'data-coidx',2,'data-paidx',3],[],oJ,cI,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,12,oJ,cI,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,13,oJ,cI,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(tM,xQ)
var bO=_v()
_(tM,bO)
if(_oz(z,14,oJ,cI,gg)){bO.wxVkey=1
}
var oP=_v()
_(tM,oP)
if(_oz(z,15,oJ,cI,gg)){oP.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',16,oJ,cI,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,17,oJ,cI,gg)){hU.wxVkey=1
}
else{hU.wxVkey=2
var oV=_v()
_(hU,oV)
if(_oz(z,18,oJ,cI,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
hU.wxXCkey=1
_(oP,cT)
}
var cW=_n('view')
_rz(z,cW,'class',19,oJ,cI,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,20,oJ,cI,gg)){oX.wxVkey=1
}
else{oX.wxVkey=2
var lY=_n('view')
_rz(z,lY,'class',21,oJ,cI,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,22,oJ,cI,gg)){aZ.wxVkey=1
}
else if(_oz(z,23,oJ,cI,gg)){aZ.wxVkey=2
var t1=_mz(z,'view',['bindtap',24,'class',1,'data-coIdx',2,'data-paidx',3],[],oJ,cI,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,28,oJ,cI,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
_(aZ,t1)
}
else if(_oz(z,29,oJ,cI,gg)){aZ.wxVkey=3
}
else{aZ.wxVkey=4
}
aZ.wxXCkey=1
_(oX,lY)
}
oX.wxXCkey=1
_(tM,cW)
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,3,oH,e,s,gg,hG,'co','coidx','id')
var cF=_v()
_(fE,cF)
if(_oz(z,30,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(r,fE)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx8_3()
var o4=_n('view')
_rz(z,o4,'class',0,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,1,e,s,gg)){x5.wxVkey=1
}
var f7=_v()
_(o4,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_n('view')
_rz(z,lCB,'class',6,o0,h9,gg)
var tEB=_mz(z,'view',['bindtap',7,'class',1,'data-coidx',2,'data-paidx',3],[],o0,h9,gg)
var eFB=_n('view')
_rz(z,eFB,'class',11,o0,h9,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,12,o0,h9,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,13,o0,h9,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(tEB,eFB)
_(lCB,tEB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,14,o0,h9,gg)){aDB.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',15,o0,h9,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,16,o0,h9,gg)){oJB.wxVkey=1
}
else{oJB.wxVkey=2
var fKB=_v()
_(oJB,fKB)
if(_oz(z,17,o0,h9,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
}
oJB.wxXCkey=1
_(aDB,xIB)
}
aDB.wxXCkey=1
_(cAB,lCB)
return cAB
}
f7.wxXCkey=2
_2z(z,4,c8,e,s,gg,f7,'co','coidx','id')
var o6=_v()
_(o4,o6)
if(_oz(z,18,e,s,gg)){o6.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
_(r,o4)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx8_4()
var hMB=_v()
_(r,hMB)
if(_oz(z,0,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(r,oNB)
if(_oz(z,1,e,s,gg)){oNB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx8_5()
var oPB=_v()
_(r,oPB)
if(_oz(z,0,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(r,lQB)
if(_oz(z,1,e,s,gg)){lQB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx8_6()
var tSB=e_[x[5]].j
var bUB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,2,e,s,gg)){oVB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',3,e,s,gg)
var fYB=_n('share-button')
_rz(z,fYB,'bindopenShare',4,e,s,gg)
_(xWB,fYB)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,5,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
_(oVB,xWB)
var cZB=_v()
_(oVB,cZB)
var h1B=function(c3B,o2B,o4B,gg){
var a6B=e_[x[5]].j
_ic(x[6],e_,x[5],c3B,o2B,o4B,gg);
a6B.pop()
return o4B
}
cZB.wxXCkey=2
_2z(z,8,h1B,e,s,gg,cZB,'pa','paidx','id')
}
else{oVB.wxVkey=2
var e8B=_n('share-button')
_rz(z,e8B,'bindopenShare',10,e,s,gg)
_(oVB,e8B)
var t7B=_v()
_(oVB,t7B)
if(_oz(z,11,e,s,gg)){t7B.wxVkey=1
var b9B=_v()
_(t7B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=e_[x[5]].j
_ic(x[7],e_,x[5],oBC,xAC,fCC,gg);
hEC.pop()
return fCC
}
b9B.wxXCkey=2
_2z(z,14,o0B,e,s,gg,b9B,'pa','paidx','id')
}
else if(_oz(z,16,e,s,gg)){t7B.wxVkey=2
var oFC=_v()
_(t7B,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=e_[x[5]].j
_ic(x[7],e_,x[5],lIC,oHC,aJC,gg);
eLC.pop()
return aJC
}
oFC.wxXCkey=2
_2z(z,19,cGC,e,s,gg,oFC,'pa','paidx','id')
}
t7B.wxXCkey=1
}
var bMC=_n('view')
_rz(z,bMC,'class',21,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,22,e,s,gg)){oNC.wxVkey=1
}
else{oNC.wxVkey=2
var oPC=_v()
_(oNC,oPC)
if(_oz(z,23,e,s,gg)){oPC.wxVkey=1
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_v()
_(cUC,lWC)
if(_oz(z,26,oTC,hSC,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
return cUC
}
fQC.wxXCkey=2
_2z(z,24,cRC,e,s,gg,fQC,'item','index','index')
}
var aXC=_n('view')
_rz(z,aXC,'class',27,e,s,gg)
var eZC=_mz(z,'view',['class',28,'hidden',1],[],e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,30,e,s,gg)){b1C.wxVkey=1
}
else{b1C.wxVkey=2
var o2C=_v()
_(b1C,o2C)
if(_oz(z,31,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,32,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
}
b1C.wxXCkey=1
_(aXC,eZC)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,33,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(oNC,aXC)
oPC.wxXCkey=1
}
var o4C=_mz(z,'detail-footer-btns',['class',34,'contactData',1,'disableLeft',2,'disableRight',3,'hideHomeBtn',4,'hideRight',5,'isTableIn',6,'style',7],[],e,s,gg)
_(bMC,o4C)
var xOC=_v()
_(bMC,xOC)
if(_oz(z,42,e,s,gg)){xOC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(bUB,bMC)
oVB.wxXCkey=1
oVB.wxXCkey=3
oVB.wxXCkey=3
_(r,bUB)
_ic(x[8],e_,x[5],e,s,r,gg);
_ic(x[9],e_,x[5],e,s,r,gg);
var eTB=_v()
_(r,eTB)
if(_oz(z,43,e,s,gg)){eTB.wxVkey=1
var f5C=_mz(z,'attr-view',['attrData',44,'bind:select',1,'bindcloseAttrMode',2,'buyType',3,'isCombo',4,'modeType',5,'showAttr',6,'showOperate',7,'style',8],[],e,s,gg)
_(eTB,f5C)
}
var c6C=_mz(z,'common-share',['bindspecialShareCallBack',53,'currentShare',1,'drawType',2,'imagePaths',3,'otherInfo',4,'qrCodeOptions',5,'shareShow',6,'style',7],[],e,s,gg)
_(r,c6C)
var h7C=_n('splash-screen')
_(r,h7C)
eTB.wxXCkey=1
eTB.wxXCkey=3
tSB.pop()
tSB.pop()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[x[8],x[9]]}
d_[x[10]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx8_7()
var c9C=_n('splash-screen')
_(r,c9C)
return r
}
e_[x[10]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx8_8()
var lAD=_v()
_(r,lAD)
if(_oz(z,0,e,s,gg)){lAD.wxVkey=1
}
var aBD=_n('splash-screen')
_(r,aBD)
lAD.wxXCkey=1
return r
}
e_[x[11]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx8_9()
var eDD=_v()
_(r,eDD)
if(_oz(z,0,e,s,gg)){eDD.wxVkey=1
var bED=_mz(z,'comment-item',['customStyle',1,'pageName',1,'primaryTheme',2,'productUid',3],[],e,s,gg)
_(eDD,bED)
}
var oFD=_n('splash-screen')
_(r,oFD)
eDD.wxXCkey=1
eDD.wxXCkey=3
return r
}
e_[x[12]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx8_10()
return r
}
e_[x[13]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx8_11()
var fID=_n('splash-screen')
_(r,fID)
return r
}
e_[x[14]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx8_12()
var hKD=_n('view')
_rz(z,hKD,'class',0,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,1,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,2,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(hKD,oND)
if(_oz(z,3,e,s,gg)){oND.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
oND.wxXCkey=1
_(r,hKD)
var lOD=_mz(z,'marketing-pops',['pageName',4,'style',1],[],e,s,gg)
_(r,lOD)
var aPD=_mz(z,'tab-bar',['pageName',6,'style',1],[],e,s,gg)
_(r,aPD)
var tQD=_n('splash-screen')
_(r,tQD)
return r
}
e_[x[15]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx8_13()
var bSD=_v()
_(r,bSD)
if(_oz(z,0,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(r,oTD)
if(_oz(z,1,e,s,gg)){oTD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',2,e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,3,e,s,gg)){oVD.wxVkey=1
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,4,e,s,gg)){fWD.wxVkey=1
}
oVD.wxXCkey=1
fWD.wxXCkey=1
_(oTD,xUD)
}
bSD.wxXCkey=1
oTD.wxXCkey=1
return r
}
e_[x[16]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx8_14()
var c1D=_mz(z,'movable-area',['class',0,'style',1],[],e,s,gg)
var e6D=_mz(z,'navigation-bar',['bindgetBarInfo',2,'id',1,'onlyShowIcon',2,'style',3,'title',4],[],e,s,gg)
_(c1D,e6D)
var b7D=_mz(z,'shop-header',['currentPage',7,'id',1,'pageName',2,'productid',3],[],e,s,gg)
_(c1D,b7D)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,11,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,12,e,s,gg)){l3D.wxVkey=1
var o8D=_n('view')
_rz(z,o8D,'class',13,e,s,gg)
var x9D=_mz(z,'product-image-swiper',['images',14,'isLuxuryStyle',1,'isOutOfStock',2,'outOfStockTxt',3,'prodcutData',4,'videoPath',5],[],e,s,gg)
_(o8D,x9D)
var o0D=_n('view')
_rz(z,o0D,'class',20,e,s,gg)
var fAE=_n('view')
_rz(z,fAE,'class',21,e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,22,e,s,gg)){cBE.wxVkey=1
var cEE=_v()
_(cBE,cEE)
if(_oz(z,23,e,s,gg)){cEE.wxVkey=1
}
cEE.wxXCkey=1
}
else{cBE.wxVkey=2
var oFE=_v()
_(cBE,oFE)
if(_oz(z,24,e,s,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
}
var hCE=_v()
_(fAE,hCE)
if(_oz(z,25,e,s,gg)){hCE.wxVkey=1
var lGE=_mz(z,'weigh-diff',['clickTip',-1,'price',26,'productId',1,'weight',2],[],e,s,gg)
_(hCE,lGE)
}
var oDE=_v()
_(fAE,oDE)
if(_oz(z,29,e,s,gg)){oDE.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',30,e,s,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,31,e,s,gg)){tIE.wxVkey=1
}
else{tIE.wxVkey=2
var eJE=_v()
_(tIE,eJE)
if(_oz(z,32,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
}
tIE.wxXCkey=1
_(oDE,aHE)
}
else{oDE.wxVkey=2
var bKE=_v()
_(oDE,bKE)
if(_oz(z,33,e,s,gg)){bKE.wxVkey=1
var oLE=_mz(z,'product-tags',['discounts',34,'hideModes',1,'isOutOf',2,'isProduct',3,'nextCategoryMinSellPrice',4,'productTags',5,'productTags2',6,'productTags3',7,'sellPrice',8],[],e,s,gg)
_(bKE,oLE)
}
var xME=_n('view')
_rz(z,xME,'class',43,e,s,gg)
var oNE=_v()
_(xME,oNE)
if(_oz(z,44,e,s,gg)){oNE.wxVkey=1
}
else{oNE.wxVkey=2
var fOE=_n('view')
_rz(z,fOE,'class',45,e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,46,e,s,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,47,e,s,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(fOE,oRE)
if(_oz(z,48,e,s,gg)){oRE.wxVkey=1
var cSE=_v()
_(oRE,cSE)
if(_oz(z,49,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
}
cPE.wxXCkey=1
hQE.wxXCkey=1
oRE.wxXCkey=1
_(oNE,fOE)
}
oNE.wxXCkey=1
_(oDE,xME)
bKE.wxXCkey=1
bKE.wxXCkey=3
}
var oTE=_mz(z,'estimated-price',['productSellPrice',50,'uids',1],[],e,s,gg)
_(fAE,oTE)
cBE.wxXCkey=1
hCE.wxXCkey=1
hCE.wxXCkey=3
oDE.wxXCkey=1
oDE.wxXCkey=3
_(o0D,fAE)
var lUE=_mz(z,'share-button',['bindopenShare',52,'showShareReward',1,'style',2],[],e,s,gg)
_(o0D,lUE)
_(o8D,o0D)
_(l3D,o8D)
}
var a4D=_v()
_(c1D,a4D)
if(_oz(z,55,e,s,gg)){a4D.wxVkey=1
var aVE=_v()
_(a4D,aVE)
if(_oz(z,56,e,s,gg)){aVE.wxVkey=1
}
var tWE=_n('view')
_rz(z,tWE,'class',57,e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,58,e,s,gg)){eXE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',59,e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,60,e,s,gg)){oZE.wxVkey=1
var x1E=_mz(z,'product-detail',['anotherProductId',61,'bindsetShare',1,'isShowTitle',2,'productType',3,'productUid',4,'productSpu',5],[],e,s,gg)
_(oZE,x1E)
}
else if(_oz(z,67,e,s,gg)){oZE.wxVkey=2
var o2E=_mz(z,'product-detail',['bindsetShare',68,'isShowTitle',1,'productUid',2,'productUidRaw',3,'productSpu',4],[],e,s,gg)
_(oZE,o2E)
}
oZE.wxXCkey=1
oZE.wxXCkey=3
oZE.wxXCkey=3
_(eXE,bYE)
}
else if(_oz(z,73,e,s,gg)){eXE.wxVkey=2
var f3E=_mz(z,'comment-item',['pageName',74,'primaryTheme',1,'productUid',2,'showNoComment',3],[],e,s,gg)
_(eXE,f3E)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
eXE.wxXCkey=3
_(a4D,tWE)
aVE.wxXCkey=1
}
else{a4D.wxVkey=2
var c4E=e_[x[17]].j
var h5E=_v()
_(a4D,h5E)
if(_oz(z,78,e,s,gg)){h5E.wxVkey=1
var bCF=_n('svip-account-tips')
_(h5E,bCF)
}
var o6E=_v()
_(a4D,o6E)
if(_oz(z,79,e,s,gg)){o6E.wxVkey=1
var oDF=_n('view')
_rz(z,oDF,'class',80,e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,81,e,s,gg)){xEF.wxVkey=1
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,82,e,s,gg)){oFF.wxVkey=1
}
xEF.wxXCkey=1
oFF.wxXCkey=1
_(o6E,oDF)
}
var c7E=_v()
_(a4D,c7E)
if(_oz(z,83,e,s,gg)){c7E.wxVkey=1
var fGF=_mz(z,'view',['bindtap',84,'class',1],[],e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,86,e,s,gg)){cHF.wxVkey=1
}
cHF.wxXCkey=1
_(c7E,fGF)
}
var o8E=_v()
_(a4D,o8E)
if(_oz(z,87,e,s,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(a4D,l9E)
if(_oz(z,88,e,s,gg)){l9E.wxVkey=1
var hIF=_mz(z,'product-discounts',['bindgetCustomerCategoryMinPrice',89,'productId',1],[],e,s,gg)
_(l9E,hIF)
}
var a0E=_v()
_(a4D,a0E)
if(_oz(z,91,e,s,gg)){a0E.wxVkey=1
var oJF=_mz(z,'view',['bindtap',92,'class',1,'data-buy',2],[],e,s,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,95,e,s,gg)){cKF.wxVkey=1
}
cKF.wxXCkey=1
_(a0E,oJF)
}
var tAF=_v()
_(a4D,tAF)
if(_oz(z,96,e,s,gg)){tAF.wxVkey=1
var oLF=_mz(z,'product-parameters',['colorSize',97,'product',1,'productUid',2],[],e,s,gg)
_(tAF,oLF)
}
var eBF=_v()
_(a4D,eBF)
if(_oz(z,100,e,s,gg)){eBF.wxVkey=1
var lMF=_mz(z,'comment-item',['customStyle',101,'pageName',1,'primaryTheme',2,'productUid',3],[],e,s,gg)
_(eBF,lMF)
}
var aNF=_n('view')
_rz(z,aNF,'class',105,e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,106,e,s,gg)){tOF.wxVkey=1
var ePF=_mz(z,'product-detail',['anotherProductId',107,'bindsetShare',1,'isShowTitle',2,'productType',3,'productUid',4,'productSpu',5],[],e,s,gg)
_(tOF,ePF)
}
else if(_oz(z,113,e,s,gg)){tOF.wxVkey=2
var bQF=_mz(z,'product-detail',['bindsetShare',114,'isShowTitle',1,'productUid',2,'productUidRaw',3,'productSpu',4],[],e,s,gg)
_(tOF,bQF)
}
tOF.wxXCkey=1
tOF.wxXCkey=3
tOF.wxXCkey=3
_(a4D,aNF)
_ic(x[18],e_,x[17],e,s,a4D,gg);
var oRF=_mz(z,'movable-view',['bindchange',119,'class',1,'direction',2,'x',3,'y',4],[],e,s,gg)
var xSF=_mz(z,'floating',['bindscrolltop',124,'id',1,'isSelfInTop',2,'pageName',3],[],e,s,gg)
_(oRF,xSF)
_(a4D,oRF)
h5E.wxXCkey=1
h5E.wxXCkey=3
o6E.wxXCkey=1
c7E.wxXCkey=1
o8E.wxXCkey=1
l9E.wxXCkey=1
l9E.wxXCkey=3
a0E.wxXCkey=1
tAF.wxXCkey=1
tAF.wxXCkey=3
eBF.wxXCkey=1
eBF.wxXCkey=3
c4E.pop()
}
var t5D=_v()
_(c1D,t5D)
if(_oz(z,128,e,s,gg)){t5D.wxVkey=1
var oTF=_mz(z,'detail-footer-btns',['bind:tapProductCollect',129,'contactData',1,'disableLeft',2,'disableRight',3,'hideRight',4,'hideShippingCart',5,'isCollected',6],[],e,s,gg)
_(t5D,oTF)
}
o2D.wxXCkey=1
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
_(r,c1D)
var hYD=_v()
_(r,hYD)
if(_oz(z,136,e,s,gg)){hYD.wxVkey=1
var fUF=_mz(z,'attr-view',['attrData',137,'bind:groupMealConfirm',1,'bindcloseAttrMode',2,'buyType',3,'isGroupMeal',4,'modeType',5,'pageSource',6,'showAttr',7,'showOperate',8,'style',9],[],e,s,gg)
_(hYD,fUF)
}
var cVF=_mz(z,'common-share',['bindspecialShareCallBack',147,'currentShare',1,'drawType',2,'imagePaths',3,'otherInfo',4,'qrCodeOptions',5,'shareShow',6,'style',7],[],e,s,gg)
_(r,cVF)
var hWF=_mz(z,'marketing-pops',['checkProductData',155,'isJustShowStore',1,'style',2],[],e,s,gg)
_(r,hWF)
var oZD=_v()
_(r,oZD)
if(_oz(z,158,e,s,gg)){oZD.wxVkey=1
var oXF=_mz(z,'share-reward-alter',['shareRewardMode',159,'style',1,'type',2,'uid',3],[],e,s,gg)
_(oZD,oXF)
}
var cYF=_n('splash-screen')
_(r,cYF)
hYD.wxXCkey=1
hYD.wxXCkey=3
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[17]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx8_15()
return r
}
e_[x[19]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx8_16()
var a2F=_n('view')
_rz(z,a2F,'class',0,e,s,gg)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,1,e,s,gg)){t3F.wxVkey=1
var e4F=_v()
_(t3F,e4F)
var b5F=function(x7F,o6F,o8F,gg){
var c0F=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],x7F,o6F,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,7,x7F,o6F,gg)){hAG.wxVkey=1
}
hAG.wxXCkey=1
_(o8F,c0F)
return o8F
}
e4F.wxXCkey=2
_2z(z,2,b5F,e,s,gg,e4F,'item','index','trackingNo')
}
var oBG=_n('view')
_rz(z,oBG,'class',8,e,s,gg)
var oDG=_n('view')
_rz(z,oDG,'class',9,e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,10,e,s,gg)){lEG.wxVkey=1
var aFG=_mz(z,'text',['bindtap',11,'class',1,'data-number',2],[],e,s,gg)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,14,e,s,gg)){tGG.wxVkey=1
}
tGG.wxXCkey=1
_(lEG,aFG)
}
else{lEG.wxVkey=2
var bIG=_n('view')
_rz(z,bIG,'class',15,e,s,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,16,e,s,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(bIG,xKG)
var oLG=function(cNG,fMG,hOG,gg){
var cQG=_n('view')
_rz(z,cQG,'class',19,cNG,fMG,gg)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,20,cNG,fMG,gg)){oRG.wxVkey=1
}
var aTG=_n('view')
_rz(z,aTG,'class',21,cNG,fMG,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,22,cNG,fMG,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,23,cNG,fMG,gg)){eVG.wxVkey=1
}
tUG.wxXCkey=1
eVG.wxXCkey=1
_(cQG,aTG)
var lSG=_v()
_(cQG,lSG)
if(_oz(z,24,cNG,fMG,gg)){lSG.wxVkey=1
}
oRG.wxXCkey=1
lSG.wxXCkey=1
_(hOG,cQG)
return hOG
}
xKG.wxXCkey=2
_2z(z,17,oLG,e,s,gg,xKG,'item','index','{{index}}')
oJG.wxXCkey=1
_(lEG,bIG)
var eHG=_v()
_(lEG,eHG)
if(_oz(z,25,e,s,gg)){eHG.wxVkey=1
}
eHG.wxXCkey=1
}
lEG.wxXCkey=1
_(oBG,oDG)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,26,e,s,gg)){cCG.wxVkey=1
}
cCG.wxXCkey=1
_(a2F,oBG)
t3F.wxXCkey=1
_(r,a2F)
return r
}
e_[x[20]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx8_17()
var oXG=_mz(z,'view',['bindtap',0,'class',1,'data-orderno',1,'data-uid',2],[],e,s,gg)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,4,e,s,gg)){xYG.wxVkey=1
}
var oZG=_v()
_(oXG,oZG)
var f1G=function(h3G,c2G,o4G,gg){
var o6G=_v()
_(o4G,o6G)
if(_oz(z,8,h3G,c2G,gg)){o6G.wxVkey=1
var l7G=_v()
_(o6G,l7G)
if(_oz(z,9,h3G,c2G,gg)){l7G.wxVkey=1
var a8G=_n('view')
_rz(z,a8G,'class',10,h3G,c2G,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,11,h3G,c2G,gg)){t9G.wxVkey=1
}
var e0G=_v()
_(a8G,e0G)
if(_oz(z,12,h3G,c2G,gg)){e0G.wxVkey=1
}
var bAH=_v()
_(a8G,bAH)
if(_oz(z,13,h3G,c2G,gg)){bAH.wxVkey=1
}
t9G.wxXCkey=1
e0G.wxXCkey=1
bAH.wxXCkey=1
_(l7G,a8G)
}
l7G.wxXCkey=1
}
else{o6G.wxVkey=2
}
o6G.wxXCkey=1
return o4G
}
oZG.wxXCkey=2
_2z(z,6,f1G,e,s,gg,oZG,'ticket','index','txtProUid')
xYG.wxXCkey=1
_(r,oXG)
return r
}
e_[x[21]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx8_18()
var xCH=_v()
_(r,xCH)
if(_oz(z,0,e,s,gg)){xCH.wxVkey=1
var oDH=_n('view')
_rz(z,oDH,'class',1,e,s,gg)
var fEH=_v()
_(oDH,fEH)
if(_oz(z,2,e,s,gg)){fEH.wxVkey=1
}
var hGH=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,5,e,s,gg)){oHH.wxVkey=1
var cIH=_v()
_(oHH,cIH)
var oJH=function(aLH,lKH,tMH,gg){
var bOH=_n('view')
_rz(z,bOH,'class',9,aLH,lKH,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,10,aLH,lKH,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,11,aLH,lKH,gg)){xQH.wxVkey=1
}
oPH.wxXCkey=1
xQH.wxXCkey=1
_(tMH,bOH)
return tMH
}
cIH.wxXCkey=2
_2z(z,7,oJH,e,s,gg,cIH,'ticket','index','txtProUid')
}
else if(_oz(z,12,e,s,gg)){oHH.wxVkey=2
var oRH=_v()
_(oHH,oRH)
var fSH=function(hUH,cTH,oVH,gg){
var oXH=_n('view')
_rz(z,oXH,'class',16,hUH,cTH,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,17,hUH,cTH,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(oXH,aZH)
if(_oz(z,18,hUH,cTH,gg)){aZH.wxVkey=1
}
lYH.wxXCkey=1
aZH.wxXCkey=1
_(oVH,oXH)
return oVH
}
oRH.wxXCkey=2
_2z(z,14,fSH,e,s,gg,oRH,'ticket','index','txtProUid')
}
else{oHH.wxVkey=3
}
oHH.wxXCkey=1
_(oDH,hGH)
var t1H=_n('view')
_rz(z,t1H,'class',19,e,s,gg)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,20,e,s,gg)){e2H.wxVkey=1
}
var b3H=_v()
_(t1H,b3H)
if(_oz(z,21,e,s,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(t1H,o4H)
if(_oz(z,22,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(t1H,x5H)
if(_oz(z,23,e,s,gg)){x5H.wxVkey=1
}
var o6H=_v()
_(t1H,o6H)
if(_oz(z,24,e,s,gg)){o6H.wxVkey=1
}
e2H.wxXCkey=1
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
o6H.wxXCkey=1
_(oDH,t1H)
var cFH=_v()
_(oDH,cFH)
if(_oz(z,25,e,s,gg)){cFH.wxVkey=1
var f7H=_v()
_(cFH,f7H)
if(_oz(z,26,e,s,gg)){f7H.wxVkey=1
var c8H=_v()
_(f7H,c8H)
var h9H=function(cAI,o0H,oBI,gg){
var aDI=_v()
_(oBI,aDI)
if(_oz(z,30,cAI,o0H,gg)){aDI.wxVkey=1
var tEI=_n('view')
_rz(z,tEI,'class',31,cAI,o0H,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,32,cAI,o0H,gg)){eFI.wxVkey=1
}
var bGI=_v()
_(tEI,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_v()
_(fKI,hMI)
if(_oz(z,34,oJI,xII,gg)){hMI.wxVkey=1
var oNI=_mz(z,'view',['bindtap',35,'class',1,'data-attributeName',2,'data-id',3,'data-key',4,'data-uid',5],[],oJI,xII,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,41,oJI,xII,gg)){cOI.wxVkey=1
}
cOI.wxXCkey=1
_(hMI,oNI)
}
hMI.wxXCkey=1
return fKI
}
bGI.wxXCkey=2
_2z(z,33,oHI,cAI,o0H,gg,bGI,'item','index','')
eFI.wxXCkey=1
_(aDI,tEI)
}
aDI.wxXCkey=1
return oBI
}
c8H.wxXCkey=2
_2z(z,29,h9H,e,s,gg,c8H,'value','index','')
var oPI=_v()
_(f7H,oPI)
var lQI=function(tSI,aRI,eTI,gg){
var oVI=_v()
_(eTI,oVI)
if(_oz(z,45,tSI,aRI,gg)){oVI.wxVkey=1
}
oVI.wxXCkey=1
return eTI
}
oPI.wxXCkey=2
_2z(z,44,lQI,e,s,gg,oPI,'value','key','')
}
f7H.wxXCkey=1
}
fEH.wxXCkey=1
cFH.wxXCkey=1
_(xCH,oDH)
}
var xWI=_n('splash-screen')
_(r,xWI)
xCH.wxXCkey=1
return r
}
e_[x[22]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx8_19()
var fYI=_v()
_(r,fYI)
var cZI=function(o2I,h1I,c3I,gg){
var l5I=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],o2I,h1I,gg)
var a6I=_v()
_(l5I,a6I)
if(_oz(z,5,o2I,h1I,gg)){a6I.wxVkey=1
}
a6I.wxXCkey=1
_(c3I,l5I)
return c3I
}
fYI.wxXCkey=2
_2z(z,0,cZI,e,s,gg,fYI,'item','index','orderNo')
return r
}
e_[x[23]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx8_20()
var e8I=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,2,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(e8I,o0I)
var xAJ=function(fCJ,oBJ,cDJ,gg){
var oFJ=_v()
_(cDJ,oFJ)
if(_oz(z,6,fCJ,oBJ,gg)){oFJ.wxVkey=1
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,7,fCJ,oBJ,gg)){cGJ.wxVkey=1
var oHJ=_n('view')
_rz(z,oHJ,'class',8,fCJ,oBJ,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,9,fCJ,oBJ,gg)){lIJ.wxVkey=1
}
var aJJ=_v()
_(oHJ,aJJ)
if(_oz(z,10,fCJ,oBJ,gg)){aJJ.wxVkey=1
}
var tKJ=_v()
_(oHJ,tKJ)
if(_oz(z,11,fCJ,oBJ,gg)){tKJ.wxVkey=1
}
lIJ.wxXCkey=1
aJJ.wxXCkey=1
tKJ.wxXCkey=1
_(cGJ,oHJ)
}
cGJ.wxXCkey=1
}
else{oFJ.wxVkey=2
}
oFJ.wxXCkey=1
return cDJ
}
o0I.wxXCkey=2
_2z(z,4,xAJ,e,s,gg,o0I,'ticket','index','txtProUid')
var eLJ=_n('view')
_rz(z,eLJ,'class',12,e,s,gg)
var bMJ=_n('text')
_rz(z,bMJ,'class',13,e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,14,e,s,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,15,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(bMJ,oPJ)
if(_oz(z,16,e,s,gg)){oPJ.wxVkey=1
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
oPJ.wxXCkey=1
_(eLJ,bMJ)
var fQJ=_n('view')
_rz(z,fQJ,'class',17,e,s,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,18,e,s,gg)){cRJ.wxVkey=1
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,19,e,s,gg)){hSJ.wxVkey=1
}
var oTJ=_v()
_(cRJ,oTJ)
if(_oz(z,20,e,s,gg)){oTJ.wxVkey=1
}
hSJ.wxXCkey=1
oTJ.wxXCkey=1
}
else{cRJ.wxVkey=2
}
cRJ.wxXCkey=1
_(eLJ,fQJ)
_(e8I,eLJ)
b9I.wxXCkey=1
_(r,e8I)
return r
}
e_[x[24]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx8_21()
var oVJ=e_[x[25]].i
_ai(oVJ,x[26],e_,x[25],1,1)
var lWJ=_v()
_(r,lWJ)
if(_oz(z,0,e,s,gg)){lWJ.wxVkey=1
var aXJ=_v()
_(lWJ,aXJ)
var tYJ=_oz(z,2,e,s,gg)
var eZJ=_gd(x[25],tYJ,e_,d_)
if(eZJ){
var b1J=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
aXJ.wxXCkey=3
eZJ(b1J,b1J,aXJ,gg)
gg.f=cur_globalf
}
else _w(tYJ,x[25],1,93)
}
else{lWJ.wxVkey=2
var o2J=_mz(z,'view',['bindtap',3,'class',1,'data-orderno',2,'data-orderuid',3,'data-sourcekey',4,'data-storeid',5,'data-time',6],[],e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,10,e,s,gg)){x3J.wxVkey=1
}
var o4J=_v()
_(o2J,o4J)
if(_oz(z,11,e,s,gg)){o4J.wxVkey=1
}
var f5J=_v()
_(o2J,f5J)
var c6J=function(o8J,h7J,c9J,gg){
var lAK=_v()
_(c9J,lAK)
if(_oz(z,15,o8J,h7J,gg)){lAK.wxVkey=1
var aBK=_v()
_(lAK,aBK)
if(_oz(z,16,o8J,h7J,gg)){aBK.wxVkey=1
var tCK=_n('view')
_rz(z,tCK,'class',17,o8J,h7J,gg)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,18,o8J,h7J,gg)){eDK.wxVkey=1
}
var bEK=_v()
_(tCK,bEK)
if(_oz(z,19,o8J,h7J,gg)){bEK.wxVkey=1
}
var oFK=_v()
_(tCK,oFK)
if(_oz(z,20,o8J,h7J,gg)){oFK.wxVkey=1
}
eDK.wxXCkey=1
bEK.wxXCkey=1
oFK.wxXCkey=1
_(aBK,tCK)
}
aBK.wxXCkey=1
}
else{lAK.wxVkey=2
}
lAK.wxXCkey=1
return c9J
}
f5J.wxXCkey=2
_2z(z,13,c6J,e,s,gg,f5J,'ticket','index','txtProUid')
var xGK=_n('view')
_rz(z,xGK,'class',21,e,s,gg)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,22,e,s,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(xGK,fIK)
if(_oz(z,23,e,s,gg)){fIK.wxVkey=1
}
var cJK=_v()
_(xGK,cJK)
if(_oz(z,24,e,s,gg)){cJK.wxVkey=1
}
var hKK=_v()
_(xGK,hKK)
if(_oz(z,25,e,s,gg)){hKK.wxVkey=1
}
var oLK=_v()
_(xGK,oLK)
if(_oz(z,26,e,s,gg)){oLK.wxVkey=1
}
oHK.wxXCkey=1
fIK.wxXCkey=1
cJK.wxXCkey=1
hKK.wxXCkey=1
oLK.wxXCkey=1
_(o2J,xGK)
x3J.wxXCkey=1
o4J.wxXCkey=1
_(lWJ,o2J)
}
var cMK=_mz(z,'changeStoreConfirm',['bindchangeStoreConfirm',27,'id',1],[],e,s,gg)
_(r,cMK)
lWJ.wxXCkey=1
oVJ.pop()
return r
}
e_[x[25]]={f:m20,j:[],i:[],ti:[x[26]],ic:[]}
d_[x[27]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx8_22()
var lOK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tQK=_mz(z,'image-ee',['height',2,'src',1,'sub',2,'width',3],[],e,s,gg)
_(lOK,tQK)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,6,e,s,gg)){aPK.wxVkey=1
}
aPK.wxXCkey=1
_(r,lOK)
return r
}
e_[x[27]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx8_23()
var bSK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oTK=_v()
_(bSK,oTK)
if(_oz(z,2,e,s,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(bSK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_v()
_(hYK,c1K)
if(_oz(z,6,cXK,fWK,gg)){c1K.wxVkey=1
var o2K=_v()
_(c1K,o2K)
if(_oz(z,7,cXK,fWK,gg)){o2K.wxVkey=1
var l3K=_n('view')
_rz(z,l3K,'class',8,cXK,fWK,gg)
var a4K=_v()
_(l3K,a4K)
if(_oz(z,9,cXK,fWK,gg)){a4K.wxVkey=1
}
var t5K=_v()
_(l3K,t5K)
if(_oz(z,10,cXK,fWK,gg)){t5K.wxVkey=1
}
var e6K=_v()
_(l3K,e6K)
if(_oz(z,11,cXK,fWK,gg)){e6K.wxVkey=1
}
a4K.wxXCkey=1
t5K.wxXCkey=1
e6K.wxXCkey=1
_(o2K,l3K)
}
o2K.wxXCkey=1
}
else{c1K.wxVkey=2
}
c1K.wxXCkey=1
return hYK
}
xUK.wxXCkey=2
_2z(z,4,oVK,e,s,gg,xUK,'ticket','index','txtProUid')
var b7K=_n('view')
_rz(z,b7K,'class',12,e,s,gg)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,13,e,s,gg)){o8K.wxVkey=1
}
var x9K=_v()
_(b7K,x9K)
if(_oz(z,14,e,s,gg)){x9K.wxVkey=1
}
o8K.wxXCkey=1
x9K.wxXCkey=1
_(bSK,b7K)
oTK.wxXCkey=1
_(r,bSK)
return r
}
e_[x[28]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx8_24()
var fAL=_mz(z,'view',['bindtap',0,'class',1,'data-orderno',1,'data-orderuid',2,'data-sourcekey',3,'data-storeid',4],[],e,s,gg)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,6,e,s,gg)){cBL.wxVkey=1
}
var hCL=_v()
_(fAL,hCL)
var oDL=function(oFL,cEL,lGL,gg){
var tIL=_v()
_(lGL,tIL)
if(_oz(z,10,oFL,cEL,gg)){tIL.wxVkey=1
var eJL=_v()
_(tIL,eJL)
if(_oz(z,11,oFL,cEL,gg)){eJL.wxVkey=1
var bKL=_n('view')
_rz(z,bKL,'class',12,oFL,cEL,gg)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,13,oFL,cEL,gg)){oLL.wxVkey=1
}
var xML=_v()
_(bKL,xML)
if(_oz(z,14,oFL,cEL,gg)){xML.wxVkey=1
}
var oNL=_v()
_(bKL,oNL)
if(_oz(z,15,oFL,cEL,gg)){oNL.wxVkey=1
}
oLL.wxXCkey=1
xML.wxXCkey=1
oNL.wxXCkey=1
_(eJL,bKL)
}
eJL.wxXCkey=1
}
else{tIL.wxVkey=2
}
tIL.wxXCkey=1
return lGL
}
hCL.wxXCkey=2
_2z(z,8,oDL,e,s,gg,hCL,'ticket','index','txtProUid')
var fOL=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,18,e,s,gg)){cPL.wxVkey=1
var hQL=_v()
_(cPL,hQL)
if(_oz(z,19,e,s,gg)){hQL.wxVkey=1
}
hQL.wxXCkey=1
}
var oRL=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var cSL=_v()
_(oRL,cSL)
if(_oz(z,22,e,s,gg)){cSL.wxVkey=1
}
var oTL=_v()
_(oRL,oTL)
if(_oz(z,23,e,s,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(oRL,lUL)
if(_oz(z,24,e,s,gg)){lUL.wxVkey=1
}
var aVL=_v()
_(oRL,aVL)
if(_oz(z,25,e,s,gg)){aVL.wxVkey=1
}
cSL.wxXCkey=1
oTL.wxXCkey=1
lUL.wxXCkey=1
aVL.wxXCkey=1
_(fOL,oRL)
cPL.wxXCkey=1
_(fAL,fOL)
cBL.wxXCkey=1
_(r,fAL)
return r
}
e_[x[29]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx8_25()
var eXL=_v()
_(r,eXL)
if(_oz(z,0,e,s,gg)){eXL.wxVkey=1
}
var bYL=_v()
_(r,bYL)
if(_oz(z,1,e,s,gg)){bYL.wxVkey=1
}
else{bYL.wxVkey=2
var oZL=_v()
_(bYL,oZL)
if(_oz(z,2,e,s,gg)){oZL.wxVkey=1
var x1L=_n('view')
_rz(z,x1L,'class',3,e,s,gg)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,4,e,s,gg)){o2L.wxVkey=1
}
var f3L=_v()
_(x1L,f3L)
if(_oz(z,5,e,s,gg)){f3L.wxVkey=1
}
var c4L=_v()
_(x1L,c4L)
if(_oz(z,6,e,s,gg)){c4L.wxVkey=1
}
else{c4L.wxVkey=2
var h5L=_n('view')
_rz(z,h5L,'class',7,e,s,gg)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,8,e,s,gg)){o6L.wxVkey=1
}
else{o6L.wxVkey=2
var c7L=_v()
_(o6L,c7L)
if(_oz(z,9,e,s,gg)){c7L.wxVkey=1
}
c7L.wxXCkey=1
}
o6L.wxXCkey=1
_(c4L,h5L)
}
o2L.wxXCkey=1
f3L.wxXCkey=1
c4L.wxXCkey=1
_(oZL,x1L)
}
oZL.wxXCkey=1
}
eXL.wxXCkey=1
bYL.wxXCkey=1
return r
}
e_[x[30]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx8_26()
return r
}
e_[x[31]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx8_27()
var a0L=_v()
_(r,a0L)
if(_oz(z,0,e,s,gg)){a0L.wxVkey=1
var tAM=_mz(z,'logisticsInfo',['bind:isExpressFn',1,'defaultOpen',1,'shipInfos',2],[],e,s,gg)
_(a0L,tAM)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
return r
}
e_[x[32]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx8_28()
var bCM=_mz(z,'movable-area',['class',0,'style',1],[],e,s,gg)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,2,e,s,gg)){oDM.wxVkey=1
var oFM=_mz(z,'movable-view',['bindchange',3,'class',1,'direction',2,'x',3,'y',4],[],e,s,gg)
var fGM=_mz(z,'floating',['bindscrolltop',8,'id',1,'isSelfInTop',2,'pageName',3],[],e,s,gg)
_(oFM,fGM)
_(oDM,oFM)
}
var cHM=_n('view')
_rz(z,cHM,'class',12,e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,13,e,s,gg)){hIM.wxVkey=1
var oJM=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var cKM=_v()
_(oJM,cKM)
if(_oz(z,16,e,s,gg)){cKM.wxVkey=1
var aNM=_mz(z,'map',['bindregionchange',17,'id',1,'includePoints',2,'latitude',3,'longitude',4,'markers',5,'scale',6,'style',7],[],e,s,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,25,e,s,gg)){tOM.wxVkey=1
}
tOM.wxXCkey=1
_(cKM,aNM)
}
var oLM=_v()
_(oJM,oLM)
if(_oz(z,26,e,s,gg)){oLM.wxVkey=1
}
var lMM=_v()
_(oJM,lMM)
if(_oz(z,27,e,s,gg)){lMM.wxVkey=1
}
cKM.wxXCkey=1
oLM.wxXCkey=1
lMM.wxXCkey=1
_(hIM,oJM)
}
else{hIM.wxVkey=2
var ePM=_n('view')
var bQM=_v()
_(ePM,bQM)
if(_oz(z,28,e,s,gg)){bQM.wxVkey=1
var fUM=_v()
_(bQM,fUM)
if(_oz(z,29,e,s,gg)){fUM.wxVkey=1
var cVM=_mz(z,'qrcode-module',['code',30,'size',1],[],e,s,gg)
_(fUM,cVM)
}
fUM.wxXCkey=1
fUM.wxXCkey=3
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,32,e,s,gg)){oRM.wxVkey=1
}
var xSM=_v()
_(ePM,xSM)
if(_oz(z,33,e,s,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(ePM,oTM)
if(_oz(z,34,e,s,gg)){oTM.wxVkey=1
var hWM=_n('view')
_rz(z,hWM,'class',35,e,s,gg)
var oXM=_v()
_(hWM,oXM)
if(_oz(z,36,e,s,gg)){oXM.wxVkey=1
}
var cYM=_v()
_(hWM,cYM)
if(_oz(z,37,e,s,gg)){cYM.wxVkey=1
}
oXM.wxXCkey=1
cYM.wxXCkey=1
_(oTM,hWM)
}
var oZM=_n('view')
_rz(z,oZM,'class',38,e,s,gg)
var l1M=_v()
_(oZM,l1M)
if(_oz(z,39,e,s,gg)){l1M.wxVkey=1
}
var a2M=_v()
_(oZM,a2M)
if(_oz(z,40,e,s,gg)){a2M.wxVkey=1
}
var t3M=_v()
_(oZM,t3M)
if(_oz(z,41,e,s,gg)){t3M.wxVkey=1
}
var e4M=_v()
_(oZM,e4M)
if(_oz(z,42,e,s,gg)){e4M.wxVkey=1
}
var b5M=_v()
_(oZM,b5M)
if(_oz(z,43,e,s,gg)){b5M.wxVkey=1
}
var o6M=_v()
_(oZM,o6M)
if(_oz(z,44,e,s,gg)){o6M.wxVkey=1
}
var x7M=_v()
_(oZM,x7M)
if(_oz(z,45,e,s,gg)){x7M.wxVkey=1
}
var o8M=_v()
_(oZM,o8M)
if(_oz(z,46,e,s,gg)){o8M.wxVkey=1
}
var f9M=_v()
_(oZM,f9M)
if(_oz(z,47,e,s,gg)){f9M.wxVkey=1
}
l1M.wxXCkey=1
a2M.wxXCkey=1
t3M.wxXCkey=1
e4M.wxXCkey=1
b5M.wxXCkey=1
o6M.wxXCkey=1
x7M.wxXCkey=1
o8M.wxXCkey=1
f9M.wxXCkey=1
_(ePM,oZM)
bQM.wxXCkey=1
bQM.wxXCkey=3
oRM.wxXCkey=1
xSM.wxXCkey=1
oTM.wxXCkey=1
_(hIM,ePM)
}
hIM.wxXCkey=1
hIM.wxXCkey=3
_(bCM,cHM)
var c0M=_n('view')
_rz(z,c0M,'style',48,e,s,gg)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,49,e,s,gg)){hAN.wxVkey=1
}
var oBN=_v()
_(c0M,oBN)
var cCN=function(lEN,oDN,aFN,gg){
var eHN=_v()
_(aFN,eHN)
if(_oz(z,53,lEN,oDN,gg)){eHN.wxVkey=1
}
eHN.wxXCkey=1
return aFN
}
oBN.wxXCkey=2
_2z(z,51,cCN,e,s,gg,oBN,'ticket','index','orders.ticketItems.productUid')
var bIN=_n('view')
_rz(z,bIN,'class',54,e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,55,e,s,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(bIN,xKN)
if(_oz(z,56,e,s,gg)){xKN.wxVkey=1
}
var oLN=_v()
_(bIN,oLN)
if(_oz(z,57,e,s,gg)){oLN.wxVkey=1
var hON=_v()
_(oLN,hON)
if(_oz(z,58,e,s,gg)){hON.wxVkey=1
}
hON.wxXCkey=1
}
var fMN=_v()
_(bIN,fMN)
if(_oz(z,59,e,s,gg)){fMN.wxVkey=1
}
var cNN=_v()
_(bIN,cNN)
if(_oz(z,60,e,s,gg)){cNN.wxVkey=1
}
oJN.wxXCkey=1
xKN.wxXCkey=1
oLN.wxXCkey=1
fMN.wxXCkey=1
cNN.wxXCkey=1
_(c0M,bIN)
var oPN=_n('view')
_rz(z,oPN,'class',61,e,s,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,62,e,s,gg)){cQN.wxVkey=1
}
var oRN=_v()
_(oPN,oRN)
if(_oz(z,63,e,s,gg)){oRN.wxVkey=1
}
cQN.wxXCkey=1
oRN.wxXCkey=1
_(c0M,oPN)
hAN.wxXCkey=1
_(bCM,c0M)
var xEM=_v()
_(bCM,xEM)
if(_oz(z,64,e,s,gg)){xEM.wxVkey=1
}
var lSN=_mz(z,'confirm',['bindcloseConfirm',65,'cancelTxt',1,'openSelf',2,'sureTxt',3,'title',4,'zIndex',5],[],e,s,gg)
_(bCM,lSN)
oDM.wxXCkey=1
oDM.wxXCkey=3
xEM.wxXCkey=1
_(r,bCM)
return r
}
e_[x[33]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
d_[x[34]]["luxuryItem"]=function(e,s,r,gg){
var z=gz$gwx8_29()
var b=x[34]+':luxuryItem'
r.wxVkey=b
gg.f=$gdc(f_["./subPages/shopping/orderhistory/luxuryViews/_orderItemInfo1.wxml"],"",1)
if(p_[b]){_wl(b,x[34]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-orderno',2,'data-orderuid',3,'data-sourcekey',4,'data-storeid',5,'data-time',6],[],e,s,gg)
var oD=_v()
_(oB,oD)
var fE=_oz(z,9,e,s,gg)
var cF=_gd(x[34],fE,e_,d_)
if(cF){
var hG=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[34],1,331)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
}
var oH=_v()
_(oB,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,14,lK,oJ,gg)){eN.wxVkey=1
var bO=_v()
_(eN,bO)
if(_oz(z,15,lK,oJ,gg)){bO.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',16,lK,oJ,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,17,lK,oJ,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,18,lK,oJ,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,19,lK,oJ,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(bO,oP)
}
bO.wxXCkey=1
}
else{eN.wxVkey=2
}
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,12,cI,e,s,gg,oH,'ticket','index','txtProUid')
var cT=_v()
_(oB,cT)
var hU=_oz(z,21,e,s,gg)
var oV=_gd(x[34],hU,e_,d_)
if(oV){
var cW=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[34],1,1590)
var oX=_n('view')
_rz(z,oX,'class',22,e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',23,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,24,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,25,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,26,e,s,gg)){o4.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(oX,t1)
var lY=_v()
_(oX,lY)
if(_oz(z,27,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,28,e,s,gg)){aZ.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
_(oB,oX)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[34]]["Header"]=function(e,s,r,gg){
var z=gz$gwx8_29()
var b=x[34]+':Header'
r.wxVkey=b
gg.f=$gdc(f_["./subPages/shopping/orderhistory/luxuryViews/_orderItemInfo1.wxml"],"",1)
if(p_[b]){_wl(b,x[34]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[34]]["Footer"]=function(e,s,r,gg){
var z=gz$gwx8_29()
var b=x[34]+':Footer'
r.wxVkey=b
gg.f=$gdc(f_["./subPages/shopping/orderhistory/luxuryViews/_orderItemInfo1.wxml"],"",1)
if(p_[b]){_wl(b,x[34]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m28=function(e,s,r,gg){
var z=gz$gwx8_29()
return r
}
e_[x[34]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx8_30()
var eVN=_v()
_(r,eVN)
if(_oz(z,0,e,s,gg)){eVN.wxVkey=1
var oXN=e_[x[35]].j
_ic(x[36],e_,x[35],e,s,eVN,gg);
oXN.pop()
}
else{eVN.wxVkey=2
var xYN=_mz(z,'movable-area',['class',1,'style',1],[],e,s,gg)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,3,e,s,gg)){oZN.wxVkey=1
var c2N=_mz(z,'movable-view',['bindchange',4,'class',1,'direction',2,'x',3,'y',4],[],e,s,gg)
var h3N=_mz(z,'floating',['bindscrolltop',9,'id',1,'isSelfInTop',2,'pageName',3],[],e,s,gg)
_(c2N,h3N)
_(oZN,c2N)
}
var f1N=_v()
_(xYN,f1N)
if(_oz(z,13,e,s,gg)){f1N.wxVkey=1
var o4N=_n('view')
_rz(z,o4N,'class',14,e,s,gg)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,15,e,s,gg)){c5N.wxVkey=1
var l7N=_mz(z,'orderStateNav',['isPresell',16,'orderInfo',1,'useNewStyle',2],[],e,s,gg)
_(c5N,l7N)
}
var o6N=_v()
_(o4N,o6N)
if(_oz(z,19,e,s,gg)){o6N.wxVkey=1
var a8N=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var t9N=_v()
_(a8N,t9N)
if(_oz(z,22,e,s,gg)){t9N.wxVkey=1
var oBO=_mz(z,'map',['bindregionchange',23,'id',1,'includePoints',2,'latitude',3,'longitude',4,'markers',5,'scale',6,'style',7],[],e,s,gg)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,31,e,s,gg)){xCO.wxVkey=1
}
xCO.wxXCkey=1
_(t9N,oBO)
}
var e0N=_v()
_(a8N,e0N)
if(_oz(z,32,e,s,gg)){e0N.wxVkey=1
}
var bAO=_v()
_(a8N,bAO)
if(_oz(z,33,e,s,gg)){bAO.wxVkey=1
}
t9N.wxXCkey=1
e0N.wxXCkey=1
bAO.wxXCkey=1
_(o6N,a8N)
}
else{o6N.wxVkey=2
var oDO=_n('view')
_rz(z,oDO,'class',34,e,s,gg)
var fEO=_v()
_(oDO,fEO)
if(_oz(z,35,e,s,gg)){fEO.wxVkey=1
var cIO=_v()
_(fEO,cIO)
if(_oz(z,36,e,s,gg)){cIO.wxVkey=1
}
cIO.wxXCkey=1
}
else{fEO.wxVkey=2
}
var cFO=_v()
_(oDO,cFO)
if(_oz(z,37,e,s,gg)){cFO.wxVkey=1
var oJO=_n('view')
_rz(z,oJO,'class',38,e,s,gg)
var lKO=_v()
_(oJO,lKO)
if(_oz(z,39,e,s,gg)){lKO.wxVkey=1
}
var aLO=_v()
_(oJO,aLO)
if(_oz(z,40,e,s,gg)){aLO.wxVkey=1
}
lKO.wxXCkey=1
aLO.wxXCkey=1
_(cFO,oJO)
}
var hGO=_v()
_(oDO,hGO)
if(_oz(z,41,e,s,gg)){hGO.wxVkey=1
var tMO=_mz(z,'logisticsInfo',['bind:isExpressFn',42,'shipInfos',1],[],e,s,gg)
_(hGO,tMO)
}
else{hGO.wxVkey=2
}
var oHO=_v()
_(oDO,oHO)
if(_oz(z,44,e,s,gg)){oHO.wxVkey=1
var eNO=_n('view')
_rz(z,eNO,'class',45,e,s,gg)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,46,e,s,gg)){bOO.wxVkey=1
}
var oPO=_v()
_(eNO,oPO)
if(_oz(z,47,e,s,gg)){oPO.wxVkey=1
var xQO=_mz(z,'qrcode-module',['code',48,'size',1,'viewStyle',2],[],e,s,gg)
_(oPO,xQO)
}
bOO.wxXCkey=1
oPO.wxXCkey=1
oPO.wxXCkey=3
_(oHO,eNO)
}
fEO.wxXCkey=1
cFO.wxXCkey=1
hGO.wxXCkey=1
hGO.wxXCkey=3
oHO.wxXCkey=1
oHO.wxXCkey=3
_(o6N,oDO)
}
c5N.wxXCkey=1
c5N.wxXCkey=3
o6N.wxXCkey=1
o6N.wxXCkey=3
_(f1N,o4N)
}
var oRO=_n('view')
_rz(z,oRO,'class',51,e,s,gg)
var fSO=_v()
_(oRO,fSO)
if(_oz(z,52,e,s,gg)){fSO.wxVkey=1
}
var cTO=_v()
_(oRO,cTO)
if(_oz(z,53,e,s,gg)){cTO.wxVkey=1
}
var hUO=_v()
_(oRO,hUO)
if(_oz(z,54,e,s,gg)){hUO.wxVkey=1
}
var oVO=_v()
_(oRO,oVO)
if(_oz(z,55,e,s,gg)){oVO.wxVkey=1
}
var cWO=_v()
_(oRO,cWO)
if(_oz(z,56,e,s,gg)){cWO.wxVkey=1
}
var oXO=_v()
_(oRO,oXO)
if(_oz(z,57,e,s,gg)){oXO.wxVkey=1
}
var lYO=_v()
_(oRO,lYO)
if(_oz(z,58,e,s,gg)){lYO.wxVkey=1
}
var aZO=_v()
_(oRO,aZO)
if(_oz(z,59,e,s,gg)){aZO.wxVkey=1
}
var t1O=_v()
_(oRO,t1O)
if(_oz(z,60,e,s,gg)){t1O.wxVkey=1
}
var e2O=_v()
_(oRO,e2O)
if(_oz(z,61,e,s,gg)){e2O.wxVkey=1
}
var b3O=_v()
_(oRO,b3O)
if(_oz(z,62,e,s,gg)){b3O.wxVkey=1
}
fSO.wxXCkey=1
cTO.wxXCkey=1
hUO.wxXCkey=1
oVO.wxXCkey=1
cWO.wxXCkey=1
oXO.wxXCkey=1
lYO.wxXCkey=1
aZO.wxXCkey=1
t1O.wxXCkey=1
e2O.wxXCkey=1
b3O.wxXCkey=1
_(xYN,oRO)
var o4O=_n('view')
_rz(z,o4O,'style',63,e,s,gg)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,64,e,s,gg)){x5O.wxVkey=1
}
var o6O=_v()
_(o4O,o6O)
if(_oz(z,65,e,s,gg)){o6O.wxVkey=1
var f7O=_mz(z,'fission-coupon',['layoutType',66,'orderId',1,'orderState',2,'orderType',3,'storeId',4,'warpStyle',5],[],e,s,gg)
_(o6O,f7O)
}
var c8O=_n('view')
_rz(z,c8O,'class',72,e,s,gg)
var cAP=_mz(z,'scroll-view',['bindscrolltolower',73,'bindscrolltoupper',1,'scrollY',2,'style',3],[],e,s,gg)
var oBP=_v()
_(cAP,oBP)
var lCP=function(tEP,aDP,eFP,gg){
var oHP=_n('view')
_rz(z,oHP,'class',80,tEP,aDP,gg)
var xIP=_n('view')
_rz(z,xIP,'class',81,tEP,aDP,gg)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,82,tEP,aDP,gg)){oJP.wxVkey=1
}
var fKP=_v()
_(xIP,fKP)
if(_oz(z,83,tEP,aDP,gg)){fKP.wxVkey=1
}
var cLP=_v()
_(xIP,cLP)
if(_oz(z,84,tEP,aDP,gg)){cLP.wxVkey=1
}
oJP.wxXCkey=1
fKP.wxXCkey=1
cLP.wxXCkey=1
_(oHP,xIP)
var hMP=_n('view')
_rz(z,hMP,'class',85,tEP,aDP,gg)
var cOP=_mz(z,'view',['class',86,'style',1],[],tEP,aDP,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,88,tEP,aDP,gg)){oPP.wxVkey=1
}
else{oPP.wxVkey=2
var lQP=_v()
_(oPP,lQP)
if(_oz(z,89,tEP,aDP,gg)){lQP.wxVkey=1
}
var aRP=_v()
_(oPP,aRP)
if(_oz(z,90,tEP,aDP,gg)){aRP.wxVkey=1
}
lQP.wxXCkey=1
aRP.wxXCkey=1
}
oPP.wxXCkey=1
_(hMP,cOP)
var oNP=_v()
_(hMP,oNP)
if(_oz(z,91,tEP,aDP,gg)){oNP.wxVkey=1
}
oNP.wxXCkey=1
_(oHP,hMP)
_(eFP,oHP)
return eFP
}
oBP.wxXCkey=2
_2z(z,78,lCP,e,s,gg,oBP,'ticket','index','orders.ticketItems.productUid')
_(c8O,cAP)
var h9O=_v()
_(c8O,h9O)
if(_oz(z,92,e,s,gg)){h9O.wxVkey=1
}
var o0O=_v()
_(c8O,o0O)
if(_oz(z,93,e,s,gg)){o0O.wxVkey=1
}
h9O.wxXCkey=1
o0O.wxXCkey=1
_(o4O,c8O)
x5O.wxXCkey=1
o6O.wxXCkey=1
o6O.wxXCkey=3
_(xYN,o4O)
var tSP=_n('view')
_rz(z,tSP,'class',94,e,s,gg)
var eTP=_v()
_(tSP,eTP)
if(_oz(z,95,e,s,gg)){eTP.wxVkey=1
}
var bUP=_v()
_(tSP,bUP)
if(_oz(z,96,e,s,gg)){bUP.wxVkey=1
var l5P=_v()
_(bUP,l5P)
if(_oz(z,97,e,s,gg)){l5P.wxVkey=1
}
l5P.wxXCkey=1
}
var oVP=_v()
_(tSP,oVP)
if(_oz(z,98,e,s,gg)){oVP.wxVkey=1
}
var xWP=_v()
_(tSP,xWP)
if(_oz(z,99,e,s,gg)){xWP.wxVkey=1
}
var oXP=_v()
_(tSP,oXP)
if(_oz(z,100,e,s,gg)){oXP.wxVkey=1
}
var fYP=_v()
_(tSP,fYP)
if(_oz(z,101,e,s,gg)){fYP.wxVkey=1
}
var cZP=_v()
_(tSP,cZP)
if(_oz(z,102,e,s,gg)){cZP.wxVkey=1
}
var h1P=_v()
_(tSP,h1P)
if(_oz(z,103,e,s,gg)){h1P.wxVkey=1
}
var o2P=_v()
_(tSP,o2P)
if(_oz(z,104,e,s,gg)){o2P.wxVkey=1
}
var c3P=_v()
_(tSP,c3P)
if(_oz(z,105,e,s,gg)){c3P.wxVkey=1
}
var o4P=_v()
_(tSP,o4P)
if(_oz(z,106,e,s,gg)){o4P.wxVkey=1
}
eTP.wxXCkey=1
bUP.wxXCkey=1
oVP.wxXCkey=1
xWP.wxXCkey=1
oXP.wxXCkey=1
fYP.wxXCkey=1
cZP.wxXCkey=1
h1P.wxXCkey=1
o2P.wxXCkey=1
c3P.wxXCkey=1
o4P.wxXCkey=1
_(xYN,tSP)
var a6P=_mz(z,'confirm',['bindcloseConfirm',107,'cancelTxt',1,'openSelf',2,'sureTxt',3,'title',4,'zIndex',5],[],e,s,gg)
_(xYN,a6P)
oZN.wxXCkey=1
oZN.wxXCkey=3
f1N.wxXCkey=1
f1N.wxXCkey=3
_(eVN,xYN)
}
var t7P=_mz(z,'buyAgain',['id',113,'needCheckProductId',1,'orderInfo',2,'storeInfo',3,'style',4],[],e,s,gg)
_(r,t7P)
var bWN=_v()
_(r,bWN)
if(_oz(z,118,e,s,gg)){bWN.wxVkey=1
var e8P=_mz(z,'payMethods',['pay',-1,'bindclose',119,'bindconfirm',1,'isPresell',2,'payAgainStoreid',3,'payInfos',4,'style',5,'totalPrice',6],[],e,s,gg)
_(bWN,e8P)
}
var b9P=_n('splash-screen')
_(r,b9P)
eVN.wxXCkey=1
eVN.wxXCkey=3
bWN.wxXCkey=1
bWN.wxXCkey=3
return r
}
e_[x[35]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx8_31()
var xAQ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,2,e,s,gg)){oBQ.wxVkey=1
}
var fCQ=_v()
_(xAQ,fCQ)
if(_oz(z,3,e,s,gg)){fCQ.wxVkey=1
var oFQ=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'scrollY',2,'style',3],[],e,s,gg)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,8,e,s,gg)){cGQ.wxVkey=1
var lIQ=_v()
_(cGQ,lIQ)
var aJQ=function(eLQ,tKQ,bMQ,gg){
var xOQ=_mz(z,'normal-order',['activeIndex',11,'bindbuyAgain',1,'bindcontinuePay',2,'bindgetReceived',3,'bindrefreshList',4,'hasReward',5,'info',6,'pageStyleName',7,'storeInfo',8,'useNewState',9,'useNewStyle',10],[],eLQ,tKQ,gg)
_(bMQ,xOQ)
return bMQ
}
lIQ.wxXCkey=4
_2z(z,9,aJQ,e,s,gg,lIQ,'item','index','orderNo')
}
var oHQ=_v()
_(oFQ,oHQ)
if(_oz(z,22,e,s,gg)){oHQ.wxVkey=1
var oPQ=_v()
_(oHQ,oPQ)
var fQQ=function(hSQ,cRQ,oTQ,gg){
var oVQ=_v()
_(oTQ,oVQ)
if(_oz(z,25,hSQ,cRQ,gg)){oVQ.wxVkey=1
var lWQ=_mz(z,'normal-order',['activeIndex',26,'bindbuyAgain',1,'bindcontinuePay',2,'bindgetReceived',3,'bindrefreshList',4,'hasReward',5,'info',6,'pageStyleName',7,'storeInfo',8,'useNewState',9,'useNewStyle',10],[],hSQ,cRQ,gg)
_(oVQ,lWQ)
}
else if(_oz(z,37,hSQ,cRQ,gg)){oVQ.wxVkey=2
var aXQ=_mz(z,'presale-order',['activeIndex',38,'bindbuyAgain',1,'bindcontinuePay',2,'bindgetReceived',3,'bindrefreshList',4,'hasReward',5,'info',6,'pageStyleName',7,'storeInfo',8,'useNewState',9,'useNewStyle',10],[],hSQ,cRQ,gg)
_(oVQ,aXQ)
}
else if(_oz(z,49,hSQ,cRQ,gg)){oVQ.wxVkey=3
var tYQ=_mz(z,'group-order',['bindrefreshList',50,'info',1,'pageStyleName',2,'storeInfo',3,'useNewStyle',4],[],hSQ,cRQ,gg)
_(oVQ,tYQ)
}
else if(_oz(z,55,hSQ,cRQ,gg)){oVQ.wxVkey=4
var eZQ=_mz(z,'bargain-order',['bindrefreshList',56,'info',1,'pageStyleName',2,'storeInfo',3,'useNewStyle',4],[],hSQ,cRQ,gg)
_(oVQ,eZQ)
}
else if(_oz(z,61,hSQ,cRQ,gg)){oVQ.wxVkey=5
var b1Q=_mz(z,'periodic-order',['bindcontinuePay',62,'bindrefreshList',1,'info',2,'pageStyleName',3,'storeInfo',4,'useNewStyle',5],[],hSQ,cRQ,gg)
_(oVQ,b1Q)
}
else if(_oz(z,68,hSQ,cRQ,gg)){oVQ.wxVkey=6
var o2Q=_mz(z,'point-order',['bindcontinuePay',69,'bindrefreshList',1,'info',2,'pageStyleName',3,'storeInfo',4,'useNewStyle',5],[],hSQ,cRQ,gg)
_(oVQ,o2Q)
}
else if(_oz(z,75,hSQ,cRQ,gg)){oVQ.wxVkey=7
var x3Q=_mz(z,'blind-order',['activeIndex',76,'bindrefreshList',1,'hasReward',2,'info',3,'orderState',4,'pageStyleName',5,'storeInfo',6,'useNewState',7,'useNewStyle',8],[],hSQ,cRQ,gg)
_(oVQ,x3Q)
}
oVQ.wxXCkey=1
oVQ.wxXCkey=3
oVQ.wxXCkey=3
oVQ.wxXCkey=3
oVQ.wxXCkey=3
oVQ.wxXCkey=3
oVQ.wxXCkey=3
oVQ.wxXCkey=3
return oTQ
}
oPQ.wxXCkey=4
_2z(z,23,fQQ,e,s,gg,oPQ,'item','index','orderNo')
}
var o4Q=_mz(z,'confirm',['bindcloseConfirm',85,'cancelTxt',1,'openSelf',2,'sureTxt',3,'title',4,'zIndex',5],[],e,s,gg)
_(oFQ,o4Q)
cGQ.wxXCkey=1
cGQ.wxXCkey=3
oHQ.wxXCkey=1
oHQ.wxXCkey=3
_(fCQ,oFQ)
}
var f5Q=_mz(z,'popup',['round',-1,'bind:close',91,'position',1,'show',2,'style',3,'zIndex',4],[],e,s,gg)
_(xAQ,f5Q)
var cDQ=_v()
_(xAQ,cDQ)
if(_oz(z,96,e,s,gg)){cDQ.wxVkey=1
var c6Q=_mz(z,'payMethods',['bindclose',97,'bindconfirm',1,'isPresell',2,'payInfos',3,'style',4,'totalPrice',5],[],e,s,gg)
_(cDQ,c6Q)
}
var hEQ=_v()
_(xAQ,hEQ)
if(_oz(z,103,e,s,gg)){hEQ.wxVkey=1
var h7Q=_mz(z,'tab-bar',['bindgetTabBarTpl',104,'pageName',1,'style',2],[],e,s,gg)
_(hEQ,h7Q)
}
var o8Q=_mz(z,'buyAgain',['id',107,'needCheckProductId',1,'orderInfo',2,'storeInfo',3,'style',4],[],e,s,gg)
_(xAQ,o8Q)
oBQ.wxXCkey=1
fCQ.wxXCkey=1
fCQ.wxXCkey=3
cDQ.wxXCkey=1
cDQ.wxXCkey=3
hEQ.wxXCkey=1
hEQ.wxXCkey=3
_(r,xAQ)
var c9Q=_n('splash-screen')
_(r,c9Q)
return r
}
e_[x[37]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx8_32()
var bER=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oFR=_v()
_(bER,oFR)
if(_oz(z,2,e,s,gg)){oFR.wxVkey=1
var oHR=_v()
_(oFR,oHR)
var fIR=function(hKR,cJR,oLR,gg){
var oNR=_mz(z,'view',['bindtap',6,'class',1,'id',2],[],hKR,cJR,gg)
var lOR=_v()
_(oNR,lOR)
if(_oz(z,9,hKR,cJR,gg)){lOR.wxVkey=1
var aPR=_mz(z,'Selector',['alignment',10,'bindchange',1,'defaultOption',2,'id',3,'options',4,'optionsTextAlign',5,'showSlot',6],[],hKR,cJR,gg)
_(lOR,aPR)
}
else{lOR.wxVkey=2
}
lOR.wxXCkey=1
lOR.wxXCkey=3
_(oLR,oNR)
return oLR
}
oHR.wxXCkey=4
_2z(z,4,fIR,e,s,gg,oHR,'item','index','index')
}
var xGR=_v()
_(bER,xGR)
if(_oz(z,17,e,s,gg)){xGR.wxVkey=1
var tQR=_n('view')
_rz(z,tQR,'class',18,e,s,gg)
var eRR=_v()
_(tQR,eRR)
if(_oz(z,19,e,s,gg)){eRR.wxVkey=1
var oTR=_v()
_(eRR,oTR)
if(_oz(z,20,e,s,gg)){oTR.wxVkey=1
}
oTR.wxXCkey=1
}
else{eRR.wxVkey=2
}
var bSR=_v()
_(tQR,bSR)
if(_oz(z,21,e,s,gg)){bSR.wxVkey=1
}
eRR.wxXCkey=1
bSR.wxXCkey=1
_(xGR,tQR)
}
oFR.wxXCkey=1
oFR.wxXCkey=3
xGR.wxXCkey=1
_(r,bER)
var lAR=_v()
_(r,lAR)
if(_oz(z,22,e,s,gg)){lAR.wxVkey=1
}
var aBR=_v()
_(r,aBR)
if(_oz(z,23,e,s,gg)){aBR.wxVkey=1
}
var tCR=_v()
_(r,tCR)
if(_oz(z,24,e,s,gg)){tCR.wxVkey=1
var xUR=_mz(z,'scroll-view',['bindscrolltolower',25,'class',1,'scrollY',2,'style',3],[],e,s,gg)
var oVR=_v()
_(xUR,oVR)
if(_oz(z,29,e,s,gg)){oVR.wxVkey=1
}
var fWR=_v()
_(xUR,fWR)
if(_oz(z,30,e,s,gg)){fWR.wxVkey=1
var oZR=_v()
_(fWR,oZR)
var c1R=function(l3R,o2R,a4R,gg){
var e6R=_mz(z,'normal-order',['activeIndex',33,'bindbuyAgain',1,'bindcontinuePay',2,'bindgetReceived',3,'bindrefreshList',4,'hasReward',5,'info',6,'pageStyleName',7,'storeInfo',8,'useNewState',9,'useNewStyle',10],[],l3R,o2R,gg)
_(a4R,e6R)
return a4R
}
oZR.wxXCkey=4
_2z(z,31,c1R,e,s,gg,oZR,'item','index','orderNo')
}
var cXR=_v()
_(xUR,cXR)
if(_oz(z,44,e,s,gg)){cXR.wxVkey=1
var b7R=_v()
_(cXR,b7R)
var o8R=function(o0R,x9R,fAS,gg){
var hCS=_v()
_(fAS,hCS)
if(_oz(z,47,o0R,x9R,gg)){hCS.wxVkey=1
var oDS=_mz(z,'normal-order',['activeIndex',48,'bindbuyAgain',1,'bindcontinuePay',2,'bindgetReceived',3,'bindrefreshList',4,'hasReward',5,'info',6,'pageStyleName',7,'storeInfo',8,'useNewState',9,'useNewStyle',10],[],o0R,x9R,gg)
_(hCS,oDS)
}
else if(_oz(z,59,o0R,x9R,gg)){hCS.wxVkey=2
var cES=_mz(z,'presale-order',['activeIndex',60,'bindbuyAgain',1,'bindcontinuePay',2,'bindgetReceived',3,'bindrefreshList',4,'hasReward',5,'info',6,'pageStyleName',7,'storeInfo',8,'useNewState',9,'useNewStyle',10],[],o0R,x9R,gg)
_(hCS,cES)
}
else if(_oz(z,71,o0R,x9R,gg)){hCS.wxVkey=3
var oFS=_mz(z,'group-order',['bindrefreshList',72,'info',1,'pageStyleName',2,'storeInfo',3,'useNewStyle',4],[],o0R,x9R,gg)
_(hCS,oFS)
}
else if(_oz(z,77,o0R,x9R,gg)){hCS.wxVkey=4
var lGS=_mz(z,'bargain-order',['bindrefreshList',78,'info',1,'pageStyleName',2,'storeInfo',3,'useNewStyle',4],[],o0R,x9R,gg)
_(hCS,lGS)
}
else if(_oz(z,83,o0R,x9R,gg)){hCS.wxVkey=5
var aHS=_mz(z,'periodic-order',['bindcontinuePay',84,'bindrefreshList',1,'info',2,'pageStyleName',3,'storeInfo',4,'useNewStyle',5],[],o0R,x9R,gg)
_(hCS,aHS)
}
else if(_oz(z,90,o0R,x9R,gg)){hCS.wxVkey=6
var tIS=_mz(z,'point-order',['bindcontinuePay',91,'bindrefreshList',1,'info',2,'pageStyleName',3,'storeInfo',4,'useNewStyle',5],[],o0R,x9R,gg)
_(hCS,tIS)
}
else if(_oz(z,97,o0R,x9R,gg)){hCS.wxVkey=7
var eJS=_mz(z,'blind-order',['activeIndex',98,'bindrefreshList',1,'hasReward',2,'info',3,'orderState',4,'pageStyleName',5,'storeInfo',6,'useNewState',7,'useNewStyle',8],[],o0R,x9R,gg)
_(hCS,eJS)
}
hCS.wxXCkey=1
hCS.wxXCkey=3
hCS.wxXCkey=3
hCS.wxXCkey=3
hCS.wxXCkey=3
hCS.wxXCkey=3
hCS.wxXCkey=3
hCS.wxXCkey=3
return fAS
}
b7R.wxXCkey=4
_2z(z,45,o8R,e,s,gg,b7R,'item','index','*this')
}
var hYR=_v()
_(xUR,hYR)
if(_oz(z,107,e,s,gg)){hYR.wxVkey=1
var bKS=_v()
_(hYR,bKS)
if(_oz(z,108,e,s,gg)){bKS.wxVkey=1
}
var oLS=_v()
_(hYR,oLS)
if(_oz(z,109,e,s,gg)){oLS.wxVkey=1
var xMS=_mz(z,'coupon-order',['orders',110,'otherType',1],[],e,s,gg)
_(oLS,xMS)
}
bKS.wxXCkey=1
oLS.wxXCkey=1
oLS.wxXCkey=3
}
var oNS=_mz(z,'confirm',['bindcloseConfirm',112,'cancelTxt',1,'openSelf',2,'sureTxt',3,'title',4,'zIndex',5],[],e,s,gg)
_(xUR,oNS)
oVR.wxXCkey=1
fWR.wxXCkey=1
fWR.wxXCkey=3
cXR.wxXCkey=1
cXR.wxXCkey=3
hYR.wxXCkey=1
hYR.wxXCkey=3
_(tCR,xUR)
}
var eDR=_v()
_(r,eDR)
if(_oz(z,118,e,s,gg)){eDR.wxVkey=1
var fOS=_mz(z,'payMethods',['bindclose',119,'bindconfirm',1,'isPresell',2,'payInfos',3,'style',4,'totalPrice',5],[],e,s,gg)
_(eDR,fOS)
}
var cPS=_mz(z,'tab-bar',['bindgetTabBarTpl',125,'pageName',1,'style',2],[],e,s,gg)
_(r,cPS)
var hQS=_mz(z,'marketing-pops',['pageName',128,'style',1],[],e,s,gg)
_(r,hQS)
var oRS=_mz(z,'buyAgain',['id',130,'needCheckProductId',1,'orderInfo',2,'storeInfo',3,'style',4],[],e,s,gg)
_(r,oRS)
var cSS=_n('splash-screen')
_(r,cSS)
lAR.wxXCkey=1
aBR.wxXCkey=1
tCR.wxXCkey=1
tCR.wxXCkey=3
eDR.wxXCkey=1
eDR.wxXCkey=3
return r
}
e_[x[38]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx8_33()
var lUS=_v()
_(r,lUS)
if(_oz(z,0,e,s,gg)){lUS.wxVkey=1
}
else{lUS.wxVkey=2
var tWS=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eXS=_v()
_(tWS,eXS)
if(_oz(z,3,e,s,gg)){eXS.wxVkey=1
}
else if(_oz(z,4,e,s,gg)){eXS.wxVkey=2
}
else if(_oz(z,5,e,s,gg)){eXS.wxVkey=3
}
else if(_oz(z,6,e,s,gg)){eXS.wxVkey=4
}
else if(_oz(z,7,e,s,gg)){eXS.wxVkey=5
var o2S=_v()
_(eXS,o2S)
if(_oz(z,8,e,s,gg)){o2S.wxVkey=1
}
o2S.wxXCkey=1
}
else if(_oz(z,9,e,s,gg)){eXS.wxVkey=6
}
var f3S=_n('view')
_rz(z,f3S,'class',10,e,s,gg)
var c4S=_v()
_(f3S,c4S)
if(_oz(z,11,e,s,gg)){c4S.wxVkey=1
}
var h5S=_v()
_(f3S,h5S)
if(_oz(z,12,e,s,gg)){h5S.wxVkey=1
var c7S=_mz(z,'logistics-info',['defaultOpen',-1,'haveList',-1,'shipInfos',13],[],e,s,gg)
_(h5S,c7S)
}
var o6S=_v()
_(f3S,o6S)
if(_oz(z,14,e,s,gg)){o6S.wxVkey=1
}
c4S.wxXCkey=1
h5S.wxXCkey=1
h5S.wxXCkey=3
o6S.wxXCkey=1
_(tWS,f3S)
var o8S=_v()
_(tWS,o8S)
var l9S=function(tAT,a0S,eBT,gg){
var oDT=_v()
_(eBT,oDT)
if(_oz(z,18,tAT,a0S,gg)){oDT.wxVkey=1
}
oDT.wxXCkey=1
return eBT
}
o8S.wxXCkey=2
_2z(z,16,l9S,e,s,gg,o8S,'ticket','index','order.ticketItems.productUid')
var bYS=_v()
_(tWS,bYS)
if(_oz(z,19,e,s,gg)){bYS.wxVkey=1
}
var oZS=_v()
_(tWS,oZS)
if(_oz(z,20,e,s,gg)){oZS.wxVkey=1
}
var xET=_n('view')
_rz(z,xET,'class',21,e,s,gg)
var oFT=_v()
_(xET,oFT)
if(_oz(z,22,e,s,gg)){oFT.wxVkey=1
}
var fGT=_v()
_(xET,fGT)
if(_oz(z,23,e,s,gg)){fGT.wxVkey=1
}
var cHT=_v()
_(xET,cHT)
if(_oz(z,24,e,s,gg)){cHT.wxVkey=1
}
oFT.wxXCkey=1
fGT.wxXCkey=1
cHT.wxXCkey=1
_(tWS,xET)
var x1S=_v()
_(tWS,x1S)
if(_oz(z,25,e,s,gg)){x1S.wxVkey=1
}
eXS.wxXCkey=1
bYS.wxXCkey=1
oZS.wxXCkey=1
x1S.wxXCkey=1
_(lUS,tWS)
}
var aVS=_v()
_(r,aVS)
if(_oz(z,26,e,s,gg)){aVS.wxVkey=1
var hIT=_mz(z,'payMethods',['pay',-1,'bindclose',27,'bindconfirm',1,'payAgainStoreid',2,'payInfos',3,'style',4,'totalPrice',5],[],e,s,gg)
_(aVS,hIT)
}
var oJT=_n('splash-screen')
_(r,oJT)
lUS.wxXCkey=1
lUS.wxXCkey=3
aVS.wxXCkey=1
aVS.wxXCkey=3
return r
}
e_[x[39]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx8_34()
var oLT=_v()
_(r,oLT)
if(_oz(z,0,e,s,gg)){oLT.wxVkey=1
}
else{oLT.wxVkey=2
var aNT=_v()
_(oLT,aNT)
var tOT=function(bQT,ePT,oRT,gg){
var oTT=_mz(z,'view',['bindtap',4,'class',1,'data-orderno',2,'data-sourcekey',3,'data-time',4],[],bQT,ePT,gg)
var fUT=_n('view')
_rz(z,fUT,'class',9,bQT,ePT,gg)
var cVT=_v()
_(fUT,cVT)
if(_oz(z,10,bQT,ePT,gg)){cVT.wxVkey=1
}
var hWT=_v()
_(fUT,hWT)
if(_oz(z,11,bQT,ePT,gg)){hWT.wxVkey=1
}
var oXT=_v()
_(fUT,oXT)
if(_oz(z,12,bQT,ePT,gg)){oXT.wxVkey=1
}
cVT.wxXCkey=1
hWT.wxXCkey=1
oXT.wxXCkey=1
_(oTT,fUT)
_(oRT,oTT)
return oRT
}
aNT.wxXCkey=2
_2z(z,2,tOT,e,s,gg,aNT,'order','index','orders.orderNo')
}
var lMT=_v()
_(r,lMT)
if(_oz(z,13,e,s,gg)){lMT.wxVkey=1
var cYT=_mz(z,'payMethods',['bindclose',14,'bindconfirm',1,'style',2,'totalPrice',3],[],e,s,gg)
_(lMT,cYT)
}
var oZT=_mz(z,'tab-bar',['pageName',18,'style',1],[],e,s,gg)
_(r,oZT)
var l1T=_n('splash-screen')
_(r,l1T)
oLT.wxXCkey=1
lMT.wxXCkey=1
lMT.wxXCkey=3
return r
}
e_[x[40]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx8_35()
var t3T=_v()
_(r,t3T)
var e4T=function(o6T,b5T,x7T,gg){
var f9T=_v()
_(x7T,f9T)
if(_oz(z,2,o6T,b5T,gg)){f9T.wxVkey=1
}
f9T.wxXCkey=1
return x7T
}
t3T.wxXCkey=2
_2z(z,0,e4T,e,s,gg,t3T,'item','index','id')
var c0T=_n('splash-screen')
_(r,c0T)
return r
}
e_[x[41]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx8_36()
var oBU=_n('view')
_rz(z,oBU,'style',0,e,s,gg)
var cCU=_v()
_(oBU,cCU)
if(_oz(z,1,e,s,gg)){cCU.wxVkey=1
}
var lEU=_n('view')
_rz(z,lEU,'class',2,e,s,gg)
var aFU=_v()
_(lEU,aFU)
if(_oz(z,3,e,s,gg)){aFU.wxVkey=1
var tGU=_v()
_(aFU,tGU)
var eHU=function(oJU,bIU,xKU,gg){
var fMU=_mz(z,'view',['bindtap',6,'class',1,'data-index',2,'id',3],[],oJU,bIU,gg)
var cNU=_v()
_(fMU,cNU)
if(_oz(z,10,oJU,bIU,gg)){cNU.wxVkey=1
}
cNU.wxXCkey=1
_(xKU,fMU)
return xKU
}
tGU.wxXCkey=2
_2z(z,4,eHU,e,s,gg,tGU,'item','index','*this')
}
else{aFU.wxVkey=2
}
aFU.wxXCkey=1
_(oBU,lEU)
var oDU=_v()
_(oBU,oDU)
if(_oz(z,11,e,s,gg)){oDU.wxVkey=1
}
else{oDU.wxVkey=2
var hOU=_v()
_(oDU,hOU)
var oPU=function(oRU,cQU,lSU,gg){
var tUU=_mz(z,'view',['bindtap',15,'class',1,'data-orderno',2],[],oRU,cQU,gg)
var eVU=_v()
_(tUU,eVU)
if(_oz(z,18,oRU,cQU,gg)){eVU.wxVkey=1
}
eVU.wxXCkey=1
_(lSU,tUU)
return lSU
}
hOU.wxXCkey=2
_2z(z,13,oPU,e,s,gg,hOU,'order','index','order.orderNo')
}
cCU.wxXCkey=1
oDU.wxXCkey=1
_(r,oBU)
var bWU=_mz(z,'tab-bar',['pageName',19,'style',1],[],e,s,gg)
_(r,bWU)
var oXU=_n('splash-screen')
_(r,oXU)
return r
}
e_[x[42]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx8_37()
var oZU=_v()
_(r,oZU)
var f1U=function(h3U,c2U,o4U,gg){
var o6U=_v()
_(o4U,o6U)
if(_oz(z,2,h3U,c2U,gg)){o6U.wxVkey=1
}
o6U.wxXCkey=1
return o4U
}
oZU.wxXCkey=2
_2z(z,0,f1U,e,s,gg,oZU,'item','index','CartItemId')
return r
}
e_[x[43]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx8_38()
var a8U=_v()
_(r,a8U)
if(_oz(z,0,e,s,gg)){a8U.wxVkey=1
}
else{a8U.wxVkey=2
var t9U=_v()
_(a8U,t9U)
if(_oz(z,1,e,s,gg)){t9U.wxVkey=1
var e0U=_mz(z,'view',['bindtap',2,'class',1,'hidden',2],[],e,s,gg)
var bAV=_v()
_(e0U,bAV)
if(_oz(z,5,e,s,gg)){bAV.wxVkey=1
var oBV=_v()
_(bAV,oBV)
if(_oz(z,6,e,s,gg)){oBV.wxVkey=1
}
oBV.wxXCkey=1
}
else{bAV.wxVkey=2
}
bAV.wxXCkey=1
_(t9U,e0U)
}
else{t9U.wxVkey=2
var xCV=_v()
_(t9U,xCV)
if(_oz(z,7,e,s,gg)){xCV.wxVkey=1
}
xCV.wxXCkey=1
}
var oDV=_mz(z,'modal',['animationOption',8,'id',1,'maskCanClose',2,'style',3],[],e,s,gg)
_(a8U,oDV)
t9U.wxXCkey=1
}
a8U.wxXCkey=1
a8U.wxXCkey=3
return r
}
e_[x[44]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx8_39()
var oHV=_n('view')
_rz(z,oHV,'class',0,e,s,gg)
var cIV=_v()
_(oHV,cIV)
if(_oz(z,1,e,s,gg)){cIV.wxVkey=1
var aLV=_v()
_(cIV,aLV)
if(_oz(z,2,e,s,gg)){aLV.wxVkey=1
}
aLV.wxXCkey=1
}
var oJV=_v()
_(oHV,oJV)
if(_oz(z,3,e,s,gg)){oJV.wxVkey=1
}
var lKV=_v()
_(oHV,lKV)
if(_oz(z,4,e,s,gg)){lKV.wxVkey=1
}
cIV.wxXCkey=1
oJV.wxXCkey=1
lKV.wxXCkey=1
_(r,oHV)
var tMV=_n('view')
_rz(z,tMV,'class',5,e,s,gg)
var eNV=_v()
_(tMV,eNV)
if(_oz(z,6,e,s,gg)){eNV.wxVkey=1
}
var bOV=_v()
_(tMV,bOV)
if(_oz(z,7,e,s,gg)){bOV.wxVkey=1
var fSV=_mz(z,'view',['bind:tap',8,'class',1],[],e,s,gg)
var cTV=_v()
_(fSV,cTV)
if(_oz(z,10,e,s,gg)){cTV.wxVkey=1
}
var hUV=_v()
_(fSV,hUV)
if(_oz(z,11,e,s,gg)){hUV.wxVkey=1
}
cTV.wxXCkey=1
hUV.wxXCkey=1
_(bOV,fSV)
}
var oVV=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var cWV=_n('view')
_rz(z,cWV,'class',14,e,s,gg)
var oXV=_v()
_(cWV,oXV)
if(_oz(z,15,e,s,gg)){oXV.wxVkey=1
var lYV=_v()
_(oXV,lYV)
if(_oz(z,16,e,s,gg)){lYV.wxVkey=1
}
lYV.wxXCkey=1
}
else{oXV.wxVkey=2
}
oXV.wxXCkey=1
_(oVV,cWV)
_(tMV,oVV)
var oPV=_v()
_(tMV,oPV)
if(_oz(z,17,e,s,gg)){oPV.wxVkey=1
}
var xQV=_v()
_(tMV,xQV)
if(_oz(z,18,e,s,gg)){xQV.wxVkey=1
}
var oRV=_v()
_(tMV,oRV)
if(_oz(z,19,e,s,gg)){oRV.wxVkey=1
var aZV=_mz(z,'package-optional',['bind:changeOptionalPackageFee',20,'packageData',1,'primaryTheme',2,'selectedDeliveryValue',3],[],e,s,gg)
_(oRV,aZV)
}
eNV.wxXCkey=1
bOV.wxXCkey=1
oPV.wxXCkey=1
xQV.wxXCkey=1
oRV.wxXCkey=1
oRV.wxXCkey=3
_(r,tMV)
var cFV=_v()
_(r,cFV)
if(_oz(z,24,e,s,gg)){cFV.wxVkey=1
}
var hGV=_v()
_(r,hGV)
if(_oz(z,25,e,s,gg)){hGV.wxVkey=1
var t1V=_mz(z,'recommendNew',['bindreloadCart',26,'buyProductJSON',1,'checkPayMethod',2,'displayPayMethod',3,'isLuxuryStyle',4,'payMethod',5,'payMethod2',6,'reLoadCount',7,'recommendData',8],[],e,s,gg)
_(hGV,t1V)
}
cFV.wxXCkey=1
hGV.wxXCkey=1
hGV.wxXCkey=3
return r
}
e_[x[45]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx8_40()
var b3V=_v()
_(r,b3V)
var o4V=function(o6V,x5V,f7V,gg){
var h9V=_v()
_(f7V,h9V)
if(_oz(z,2,o6V,x5V,gg)){h9V.wxVkey=1
var o0V=_n('gift-card')
_rz(z,o0V,'template',3,o6V,x5V,gg)
_(h9V,o0V)
}
h9V.wxXCkey=1
h9V.wxXCkey=3
return f7V
}
b3V.wxXCkey=4
_2z(z,0,o4V,e,s,gg,b3V,'item','index','this')
return r
}
e_[x[46]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx8_41()
var oBW=_mz(z,'paymethods',['applyDiscountParams',0,'bindRechargeChange',1,'bindselectPayMethod',1,'buyProductJSON',2,'currencySymbol',3,'customerBalanceConsume',4,'deliveryValue',5,'discountCacheKey',6,'id',7,'isLuxuryStyle',8,'notUseCombinedPayments',9,'paymethodCardInfo',10,'paymethodChangeData',11,'paymethodSetting',12,'primaryTheme',13,'showPayView',14,'totalPrice',15],[],e,s,gg)
_(r,oBW)
return r
}
e_[x[47]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx8_42()
var aDW=_n('view')
_rz(z,aDW,'class',0,e,s,gg)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,1,e,s,gg)){tEW.wxVkey=1
}
var eFW=_v()
_(aDW,eFW)
if(_oz(z,2,e,s,gg)){eFW.wxVkey=1
}
var bGW=_v()
_(aDW,bGW)
if(_oz(z,3,e,s,gg)){bGW.wxVkey=1
}
tEW.wxXCkey=1
eFW.wxXCkey=1
bGW.wxXCkey=1
_(r,aDW)
return r
}
e_[x[48]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx8_43()
var xIW=_v()
_(r,xIW)
if(_oz(z,0,e,s,gg)){xIW.wxVkey=1
}
var oJW=_v()
_(r,oJW)
if(_oz(z,1,e,s,gg)){oJW.wxVkey=1
}
xIW.wxXCkey=1
oJW.wxXCkey=1
return r
}
e_[x[49]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx8_44()
var cLW=_v()
_(r,cLW)
if(_oz(z,0,e,s,gg)){cLW.wxVkey=1
var hMW=_n('view')
_rz(z,hMW,'class',1,e,s,gg)
var oNW=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cOW=_v()
_(oNW,cOW)
if(_oz(z,4,e,s,gg)){cOW.wxVkey=1
}
cOW.wxXCkey=1
_(hMW,oNW)
var oPW=_n('view')
_rz(z,oPW,'class',5,e,s,gg)
var lQW=_v()
_(oPW,lQW)
if(_oz(z,6,e,s,gg)){lQW.wxVkey=1
}
var aRW=_v()
_(oPW,aRW)
if(_oz(z,7,e,s,gg)){aRW.wxVkey=1
}
lQW.wxXCkey=1
aRW.wxXCkey=1
_(hMW,oPW)
_(cLW,hMW)
}
cLW.wxXCkey=1
return r
}
e_[x[50]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx8_45()
var eTW=_v()
_(r,eTW)
if(_oz(z,0,e,s,gg)){eTW.wxVkey=1
}
var bUW=_v()
_(r,bUW)
var oVW=function(oXW,xWW,fYW,gg){
var h1W=_v()
_(fYW,h1W)
if(_oz(z,3,oXW,xWW,gg)){h1W.wxVkey=1
var o2W=_v()
_(h1W,o2W)
if(_oz(z,4,oXW,xWW,gg)){o2W.wxVkey=1
}
o2W.wxXCkey=1
}
h1W.wxXCkey=1
return fYW
}
bUW.wxXCkey=2
_2z(z,1,oVW,e,s,gg,bUW,'item','index','itemId')
var c3W=_mz(z,'modal',['animationOption',5,'bind:modalCloseCallBack',1,'id',2,'maskCanClose',3,'style',4],[],e,s,gg)
_(r,c3W)
eTW.wxXCkey=1
return r
}
e_[x[51]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx8_46()
var l5W=_v()
_(r,l5W)
if(_oz(z,0,e,s,gg)){l5W.wxVkey=1
var t7W=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var e8W=_v()
_(t7W,e8W)
if(_oz(z,3,e,s,gg)){e8W.wxVkey=1
var hEX=_n('login-alter')
_rz(z,hEX,'id',4,e,s,gg)
_(e8W,hEX)
}
var oFX=_n('view')
_rz(z,oFX,'class',5,e,s,gg)
var cGX=_v()
_(oFX,cGX)
if(_oz(z,6,e,s,gg)){cGX.wxVkey=1
}
else if(_oz(z,7,e,s,gg)){cGX.wxVkey=2
}
else if(_oz(z,8,e,s,gg)){cGX.wxVkey=3
var oHX=e_[x[52]].j
_ic(x[53],e_,x[52],e,s,cGX,gg);
oHX.pop()
}
else{cGX.wxVkey=4
var lIX=_v()
_(cGX,lIX)
if(_oz(z,9,e,s,gg)){lIX.wxVkey=1
}
var aJX=_v()
_(cGX,aJX)
if(_oz(z,10,e,s,gg)){aJX.wxVkey=1
var xOX=_v()
_(aJX,xOX)
if(_oz(z,11,e,s,gg)){xOX.wxVkey=1
}
var oPX=_v()
_(aJX,oPX)
if(_oz(z,12,e,s,gg)){oPX.wxVkey=1
var fQX=e_[x[52]].j
_ic(x[53],e_,x[52],e,s,oPX,gg);
fQX.pop()
}
xOX.wxXCkey=1
oPX.wxXCkey=1
}
var tKX=_v()
_(cGX,tKX)
if(_oz(z,13,e,s,gg)){tKX.wxVkey=1
var cRX=_n('view')
_rz(z,cRX,'class',14,e,s,gg)
var hSX=_v()
_(cRX,hSX)
if(_oz(z,15,e,s,gg)){hSX.wxVkey=1
}
var oTX=_v()
_(cRX,oTX)
if(_oz(z,16,e,s,gg)){oTX.wxVkey=1
}
hSX.wxXCkey=1
oTX.wxXCkey=1
_(tKX,cRX)
}
var cUX=_n('view')
_rz(z,cUX,'class',17,e,s,gg)
var oVX=_v()
_(cUX,oVX)
if(_oz(z,18,e,s,gg)){oVX.wxVkey=1
}
var lWX=_v()
_(cUX,lWX)
if(_oz(z,19,e,s,gg)){lWX.wxVkey=1
var tYX=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var eZX=_n('view')
_rz(z,eZX,'class',22,e,s,gg)
var b1X=_v()
_(eZX,b1X)
if(_oz(z,23,e,s,gg)){b1X.wxVkey=1
var o2X=_v()
_(b1X,o2X)
if(_oz(z,24,e,s,gg)){o2X.wxVkey=1
}
o2X.wxXCkey=1
}
else{b1X.wxVkey=2
}
b1X.wxXCkey=1
_(tYX,eZX)
_(lWX,tYX)
}
var aXX=_v()
_(cUX,aXX)
if(_oz(z,25,e,s,gg)){aXX.wxVkey=1
var x3X=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var o4X=_v()
_(x3X,o4X)
if(_oz(z,28,e,s,gg)){o4X.wxVkey=1
}
o4X.wxXCkey=1
_(aXX,x3X)
}
oVX.wxXCkey=1
lWX.wxXCkey=1
aXX.wxXCkey=1
_(cGX,cUX)
var eLX=_v()
_(cGX,eLX)
if(_oz(z,29,e,s,gg)){eLX.wxVkey=1
var f5X=_n('view')
_rz(z,f5X,'class',30,e,s,gg)
var c6X=_v()
_(f5X,c6X)
if(_oz(z,31,e,s,gg)){c6X.wxVkey=1
}
var h7X=_v()
_(f5X,h7X)
if(_oz(z,32,e,s,gg)){h7X.wxVkey=1
}
c6X.wxXCkey=1
h7X.wxXCkey=1
_(eLX,f5X)
}
var bMX=_v()
_(cGX,bMX)
if(_oz(z,33,e,s,gg)){bMX.wxVkey=1
var o8X=_mz(z,'time-picker',['bindchange',34,'id',1,'isLuxuryStyle',2,'primaryTheme',3,'timePickerLongProperties',4],[],e,s,gg)
_(bMX,o8X)
}
var oNX=_v()
_(cGX,oNX)
if(_oz(z,39,e,s,gg)){oNX.wxVkey=1
}
lIX.wxXCkey=1
aJX.wxXCkey=1
tKX.wxXCkey=1
eLX.wxXCkey=1
bMX.wxXCkey=1
bMX.wxXCkey=3
oNX.wxXCkey=1
}
cGX.wxXCkey=1
cGX.wxXCkey=3
_(t7W,oFX)
var c9X=_mz(z,'tea-queuing',['delivery',40,'style',1],[],e,s,gg)
_(t7W,c9X)
var o0X=_n('view')
_rz(z,o0X,'class',42,e,s,gg)
var aBY=_mz(z,'scroll-view',['bindscrolltolower',43,'bindscrolltoupper',1,'class',2,'scrollY',3,'style',4],[],e,s,gg)
var bEY=_v()
_(aBY,bEY)
var oFY=function(oHY,xGY,fIY,gg){
var hKY=_n('view')
_rz(z,hKY,'class',50,oHY,xGY,gg)
var oNY=_n('view')
_rz(z,oNY,'class',51,oHY,xGY,gg)
var lOY=_v()
_(oNY,lOY)
if(_oz(z,52,oHY,xGY,gg)){lOY.wxVkey=1
var aPY=_n('view')
_rz(z,aPY,'class',53,oHY,xGY,gg)
var tQY=_n('view')
_rz(z,tQY,'class',54,oHY,xGY,gg)
var eRY=_v()
_(tQY,eRY)
if(_oz(z,55,oHY,xGY,gg)){eRY.wxVkey=1
}
var bSY=_v()
_(tQY,bSY)
if(_oz(z,56,oHY,xGY,gg)){bSY.wxVkey=1
}
eRY.wxXCkey=1
bSY.wxXCkey=1
_(aPY,tQY)
var oTY=_n('view')
_rz(z,oTY,'class',57,oHY,xGY,gg)
var xUY=_v()
_(oTY,xUY)
if(_oz(z,58,oHY,xGY,gg)){xUY.wxVkey=1
}
var oVY=_v()
_(oTY,oVY)
if(_oz(z,59,oHY,xGY,gg)){oVY.wxVkey=1
}
var fWY=_v()
_(oTY,fWY)
if(_oz(z,60,oHY,xGY,gg)){fWY.wxVkey=1
}
xUY.wxXCkey=1
oVY.wxXCkey=1
fWY.wxXCkey=1
_(aPY,oTY)
_(lOY,aPY)
}
else{lOY.wxVkey=2
var cXY=_n('view')
_rz(z,cXY,'class',61,oHY,xGY,gg)
var oZY=_n('view')
_rz(z,oZY,'class',62,oHY,xGY,gg)
var c1Y=_v()
_(oZY,c1Y)
if(_oz(z,63,oHY,xGY,gg)){c1Y.wxVkey=1
}
var o2Y=_v()
_(oZY,o2Y)
if(_oz(z,64,oHY,xGY,gg)){o2Y.wxVkey=1
}
var l3Y=_v()
_(oZY,l3Y)
if(_oz(z,65,oHY,xGY,gg)){l3Y.wxVkey=1
}
var a4Y=_v()
_(oZY,a4Y)
if(_oz(z,66,oHY,xGY,gg)){a4Y.wxVkey=1
}
var t5Y=_v()
_(oZY,t5Y)
if(_oz(z,67,oHY,xGY,gg)){t5Y.wxVkey=1
}
c1Y.wxXCkey=1
o2Y.wxXCkey=1
l3Y.wxXCkey=1
a4Y.wxXCkey=1
t5Y.wxXCkey=1
_(cXY,oZY)
var hYY=_v()
_(cXY,hYY)
if(_oz(z,68,oHY,xGY,gg)){hYY.wxVkey=1
}
hYY.wxXCkey=1
_(lOY,cXY)
}
lOY.wxXCkey=1
_(hKY,oNY)
var oLY=_v()
_(hKY,oLY)
if(_oz(z,69,oHY,xGY,gg)){oLY.wxVkey=1
}
var cMY=_v()
_(hKY,cMY)
if(_oz(z,70,oHY,xGY,gg)){cMY.wxVkey=1
}
oLY.wxXCkey=1
cMY.wxXCkey=1
_(fIY,hKY)
return fIY
}
bEY.wxXCkey=2
_2z(z,48,oFY,e,s,gg,bEY,'item','index','itemId')
var tCY=_v()
_(aBY,tCY)
if(_oz(z,71,e,s,gg)){tCY.wxVkey=1
var e6Y=_mz(z,'recommendNew',['bindreloadCart',72,'buyProductJSON',1,'checkPayMethod',2,'displayPayMethod',3,'isLuxuryStyle',4,'payMethod',5,'payMethod2',6,'recommendData',7,'recommendLoadCount',8],[],e,s,gg)
_(tCY,e6Y)
}
var eDY=_v()
_(aBY,eDY)
if(_oz(z,81,e,s,gg)){eDY.wxVkey=1
var b7Y=_v()
_(eDY,b7Y)
var o8Y=function(o0Y,x9Y,fAZ,gg){
var hCZ=_n('view')
_rz(z,hCZ,'class',84,o0Y,x9Y,gg)
var oDZ=_v()
_(hCZ,oDZ)
if(_oz(z,85,o0Y,x9Y,gg)){oDZ.wxVkey=1
var cEZ=_n('view')
_rz(z,cEZ,'class',86,o0Y,x9Y,gg)
var oFZ=_n('view')
_rz(z,oFZ,'class',87,o0Y,x9Y,gg)
var lGZ=_v()
_(oFZ,lGZ)
if(_oz(z,88,o0Y,x9Y,gg)){lGZ.wxVkey=1
}
var aHZ=_v()
_(oFZ,aHZ)
if(_oz(z,89,o0Y,x9Y,gg)){aHZ.wxVkey=1
}
lGZ.wxXCkey=1
aHZ.wxXCkey=1
_(cEZ,oFZ)
var tIZ=_n('view')
_rz(z,tIZ,'class',90,o0Y,x9Y,gg)
var eJZ=_v()
_(tIZ,eJZ)
if(_oz(z,91,o0Y,x9Y,gg)){eJZ.wxVkey=1
}
var bKZ=_v()
_(tIZ,bKZ)
if(_oz(z,92,o0Y,x9Y,gg)){bKZ.wxVkey=1
}
var oLZ=_v()
_(tIZ,oLZ)
if(_oz(z,93,o0Y,x9Y,gg)){oLZ.wxVkey=1
}
eJZ.wxXCkey=1
bKZ.wxXCkey=1
oLZ.wxXCkey=1
_(cEZ,tIZ)
_(oDZ,cEZ)
}
else{oDZ.wxVkey=2
var xMZ=_n('view')
_rz(z,xMZ,'class',94,o0Y,x9Y,gg)
var oNZ=_v()
_(xMZ,oNZ)
if(_oz(z,95,o0Y,x9Y,gg)){oNZ.wxVkey=1
}
var fOZ=_v()
_(xMZ,fOZ)
if(_oz(z,96,o0Y,x9Y,gg)){fOZ.wxVkey=1
}
oNZ.wxXCkey=1
fOZ.wxXCkey=1
_(oDZ,xMZ)
}
oDZ.wxXCkey=1
_(fAZ,hCZ)
return fAZ
}
b7Y.wxXCkey=2
_2z(z,82,o8Y,e,s,gg,b7Y,'item','index','itemId')
}
tCY.wxXCkey=1
tCY.wxXCkey=3
eDY.wxXCkey=1
_(o0X,aBY)
var lAY=_v()
_(o0X,lAY)
if(_oz(z,97,e,s,gg)){lAY.wxVkey=1
var cPZ=e_[x[52]].j
_ic(x[54],e_,x[52],e,s,lAY,gg);
cPZ.pop()
}
else{lAY.wxVkey=2
var hQZ=_v()
_(lAY,hQZ)
if(_oz(z,98,e,s,gg)){hQZ.wxVkey=1
var bYZ=_mz(z,'package-optional',['bind:changeOptionalPackageFee',99,'packageData',1,'primaryTheme',2,'selectedDeliveryValue',3],[],e,s,gg)
_(hQZ,bYZ)
}
var oRZ=_v()
_(lAY,oRZ)
if(_oz(z,103,e,s,gg)){oRZ.wxVkey=1
}
var cSZ=_v()
_(lAY,cSZ)
if(_oz(z,104,e,s,gg)){cSZ.wxVkey=1
var oZZ=_mz(z,'view',['bind:tap',105,'class',1],[],e,s,gg)
var x1Z=_v()
_(oZZ,x1Z)
if(_oz(z,107,e,s,gg)){x1Z.wxVkey=1
}
var o2Z=_v()
_(oZZ,o2Z)
if(_oz(z,108,e,s,gg)){o2Z.wxVkey=1
}
x1Z.wxXCkey=1
o2Z.wxXCkey=1
_(cSZ,oZZ)
}
var oTZ=_v()
_(lAY,oTZ)
if(_oz(z,109,e,s,gg)){oTZ.wxVkey=1
}
var lUZ=_v()
_(lAY,lUZ)
if(_oz(z,110,e,s,gg)){lUZ.wxVkey=1
}
var aVZ=_v()
_(lAY,aVZ)
if(_oz(z,111,e,s,gg)){aVZ.wxVkey=1
}
var f3Z=_n('svip-account-tips')
_rz(z,f3Z,'showTopLine',112,e,s,gg)
_(lAY,f3Z)
var tWZ=_v()
_(lAY,tWZ)
if(_oz(z,113,e,s,gg)){tWZ.wxVkey=1
var c4Z=_v()
_(tWZ,c4Z)
if(_oz(z,114,e,s,gg)){c4Z.wxVkey=1
}
c4Z.wxXCkey=1
}
var eXZ=_v()
_(lAY,eXZ)
if(_oz(z,115,e,s,gg)){eXZ.wxVkey=1
}
hQZ.wxXCkey=1
hQZ.wxXCkey=3
oRZ.wxXCkey=1
cSZ.wxXCkey=1
oTZ.wxXCkey=1
lUZ.wxXCkey=1
aVZ.wxXCkey=1
tWZ.wxXCkey=1
eXZ.wxXCkey=1
}
lAY.wxXCkey=1
lAY.wxXCkey=3
_(t7W,o0X)
var b9W=_v()
_(t7W,b9W)
if(_oz(z,116,e,s,gg)){b9W.wxVkey=1
}
var h5Z=_n('newCustomerGift')
_rz(z,h5Z,'id',117,e,s,gg)
_(t7W,h5Z)
var o0W=_v()
_(t7W,o0W)
if(_oz(z,118,e,s,gg)){o0W.wxVkey=1
var o6Z=e_[x[52]].j
_ic(x[55],e_,x[52],e,s,o0W,gg);
o6Z.pop()
}
var xAX=_v()
_(t7W,xAX)
if(_oz(z,119,e,s,gg)){xAX.wxVkey=1
}
var oBX=_v()
_(t7W,oBX)
if(_oz(z,120,e,s,gg)){oBX.wxVkey=1
}
var fCX=_v()
_(t7W,fCX)
if(_oz(z,121,e,s,gg)){fCX.wxVkey=1
var c7Z=e_[x[52]].j
_ic(x[56],e_,x[52],e,s,fCX,gg);
c7Z.pop()
}
var cDX=_v()
_(t7W,cDX)
if(_oz(z,122,e,s,gg)){cDX.wxVkey=1
}
var o8Z=_n('view')
_rz(z,o8Z,'class',123,e,s,gg)
var l9Z=_mz(z,'footerMessages',['hasReturnPolicy',124,'id',1,'margeOrderData',2],[],e,s,gg)
_(o8Z,l9Z)
var a0Z=_n('view')
_rz(z,a0Z,'class',127,e,s,gg)
var tA1=_v()
_(a0Z,tA1)
if(_oz(z,128,e,s,gg)){tA1.wxVkey=1
}
else{tA1.wxVkey=2
var eB1=_n('view')
_rz(z,eB1,'class',129,e,s,gg)
var bC1=_v()
_(eB1,bC1)
if(_oz(z,130,e,s,gg)){bC1.wxVkey=1
var xE1=_v()
_(bC1,xE1)
if(_oz(z,131,e,s,gg)){xE1.wxVkey=1
}
else if(_oz(z,132,e,s,gg)){xE1.wxVkey=2
}
else{xE1.wxVkey=3
var oF1=_v()
_(xE1,oF1)
if(_oz(z,133,e,s,gg)){oF1.wxVkey=1
}
oF1.wxXCkey=1
}
xE1.wxXCkey=1
}
else{bC1.wxVkey=2
var fG1=_v()
_(bC1,fG1)
if(_oz(z,134,e,s,gg)){fG1.wxVkey=1
}
fG1.wxXCkey=1
}
var oD1=_v()
_(eB1,oD1)
if(_oz(z,135,e,s,gg)){oD1.wxVkey=1
}
bC1.wxXCkey=1
oD1.wxXCkey=1
_(tA1,eB1)
}
tA1.wxXCkey=1
_(o8Z,a0Z)
_(t7W,o8Z)
e8W.wxXCkey=1
e8W.wxXCkey=3
b9W.wxXCkey=1
o0W.wxXCkey=1
xAX.wxXCkey=1
oBX.wxXCkey=1
fCX.wxXCkey=1
cDX.wxXCkey=1
_(l5W,t7W)
}
else{l5W.wxVkey=2
var cH1=_mz(z,'view',['class',136,'style',1],[],e,s,gg)
var hI1=e_[x[52]].j
var oJ1=_n('view')
_rz(z,oJ1,'class',138,e,s,gg)
var cK1=_v()
_(oJ1,cK1)
if(_oz(z,139,e,s,gg)){cK1.wxVkey=1
}
var oL1=_v()
_(oJ1,oL1)
if(_oz(z,140,e,s,gg)){oL1.wxVkey=1
}
cK1.wxXCkey=1
oL1.wxXCkey=1
_(cH1,oJ1)
_ic(x[56],e_,x[52],e,s,cH1,gg);
var lM1=_n('footerMessages')
_(cH1,lM1)
hI1.pop()
_(l5W,cH1)
}
var aN1=_mz(z,'modal',['animationOption',141,'bindmodalCloseCallBack',1,'id',2,'maskCanClose',3,'style',4],[],e,s,gg)
var tO1=_n('view')
_rz(z,tO1,'class',146,e,s,gg)
var eP1=_v()
_(tO1,eP1)
if(_oz(z,147,e,s,gg)){eP1.wxVkey=1
}
var bQ1=_v()
_(tO1,bQ1)
if(_oz(z,148,e,s,gg)){bQ1.wxVkey=1
}
var oR1=_v()
_(tO1,oR1)
if(_oz(z,149,e,s,gg)){oR1.wxVkey=1
var xS1=_n('checkbox-group')
_rz(z,xS1,'bindchange',150,e,s,gg)
var oT1=_v()
_(xS1,oT1)
var fU1=function(hW1,cV1,oX1,gg){
var oZ1=_n('label')
_rz(z,oZ1,'class',153,hW1,cV1,gg)
var l11=_v()
_(oZ1,l11)
if(_oz(z,154,hW1,cV1,gg)){l11.wxVkey=1
}
var a21=_n('view')
_rz(z,a21,'class',155,hW1,cV1,gg)
var t31=_v()
_(a21,t31)
if(_oz(z,156,hW1,cV1,gg)){t31.wxVkey=1
}
var e41=_v()
_(a21,e41)
if(_oz(z,157,hW1,cV1,gg)){e41.wxVkey=1
var o61=_n('view')
_rz(z,o61,'class',158,hW1,cV1,gg)
var x71=_v()
_(o61,x71)
if(_oz(z,159,hW1,cV1,gg)){x71.wxVkey=1
}
var o81=_v()
_(o61,o81)
if(_oz(z,160,hW1,cV1,gg)){o81.wxVkey=1
}
x71.wxXCkey=1
o81.wxXCkey=1
_(e41,o61)
}
var b51=_v()
_(a21,b51)
if(_oz(z,161,hW1,cV1,gg)){b51.wxVkey=1
}
t31.wxXCkey=1
e41.wxXCkey=1
b51.wxXCkey=1
_(oZ1,a21)
l11.wxXCkey=1
_(oX1,oZ1)
return oX1
}
oT1.wxXCkey=2
_2z(z,151,fU1,e,s,gg,oT1,'item','index','index')
_(oR1,xS1)
}
else if(_oz(z,162,e,s,gg)){oR1.wxVkey=2
}
else{oR1.wxVkey=3
var f91=_v()
_(oR1,f91)
if(_oz(z,163,e,s,gg)){f91.wxVkey=1
}
f91.wxXCkey=1
}
eP1.wxXCkey=1
bQ1.wxXCkey=1
oR1.wxXCkey=1
_(aN1,tO1)
_(r,aN1)
var c01=_mz(z,'modal',['animationOption',164,'id',1,'maskCanClose',2,'style',3],[],e,s,gg)
_(r,c01)
var hA2=_mz(z,'modal',['animationOption',168,'id',1,'maskCanClose',2,'style',3],[],e,s,gg)
var oB2=_n('view')
_rz(z,oB2,'class',172,e,s,gg)
var cC2=_v()
_(oB2,cC2)
if(_oz(z,173,e,s,gg)){cC2.wxVkey=1
}
var oD2=_v()
_(oB2,oD2)
if(_oz(z,174,e,s,gg)){oD2.wxVkey=1
}
var lE2=_v()
_(oB2,lE2)
if(_oz(z,175,e,s,gg)){lE2.wxVkey=1
}
var aF2=_v()
_(oB2,aF2)
if(_oz(z,176,e,s,gg)){aF2.wxVkey=1
var tG2=_mz(z,'radio-group',['bindchange',177,'class',1],[],e,s,gg)
var eH2=_v()
_(tG2,eH2)
var bI2=function(xK2,oJ2,oL2,gg){
var cN2=_mz(z,'label',['class',181,'for',1],[],xK2,oJ2,gg)
var hO2=_v()
_(cN2,hO2)
if(_oz(z,183,xK2,oJ2,gg)){hO2.wxVkey=1
}
var oP2=_v()
_(cN2,oP2)
if(_oz(z,184,xK2,oJ2,gg)){oP2.wxVkey=1
}
hO2.wxXCkey=1
oP2.wxXCkey=1
_(oL2,cN2)
return oL2
}
eH2.wxXCkey=2
_2z(z,179,bI2,e,s,gg,eH2,'item','index','uid')
_(aF2,tG2)
}
cC2.wxXCkey=1
oD2.wxXCkey=1
lE2.wxXCkey=1
aF2.wxXCkey=1
_(hA2,oB2)
_(r,hA2)
var a6W=_v()
_(r,a6W)
if(_oz(z,185,e,s,gg)){a6W.wxVkey=1
var cQ2=_v()
_(a6W,cQ2)
var oR2=function(aT2,lS2,tU2,gg){
var bW2=_v()
_(tU2,bW2)
if(_oz(z,188,aT2,lS2,gg)){bW2.wxVkey=1
}
bW2.wxXCkey=1
return tU2
}
cQ2.wxXCkey=2
_2z(z,186,oR2,e,s,gg,cQ2,'item','index','')
}
var oX2=_mz(z,'shop-confirm-alter',['canDeliveryShop',189,'deliveryType',1,'id',2,'isBuyNow',3,'orderAddress',4,'pageName',5,'selectedCookTime',6,'showOverDeliveryTips',7,'style',8],[],e,s,gg)
_(r,oX2)
var xY2=_mz(z,'modal',['id',198,'maskCanClose',1,'style',2],[],e,s,gg)
_(r,xY2)
var oZ2=_mz(z,'modal',['id',201,'maskCanClose',1,'style',2],[],e,s,gg)
_(r,oZ2)
var f12=_mz(z,'modal',['animationOption',204,'bindmodalCloseCallBack',1,'id',2,'maskCanClose',3,'style',4],[],e,s,gg)
var c22=_v()
_(f12,c22)
if(_oz(z,209,e,s,gg)){c22.wxVkey=1
}
c22.wxXCkey=1
_(r,f12)
var h32=_mz(z,'buy-limit-popup',['limitProducts',210,'style',1],[],e,s,gg)
_(r,h32)
var o42=_mz(z,'password-check',['bindcheckSuccessed',212,'id',1,'style',2],[],e,s,gg)
_(r,o42)
var c52=_n('splash-screen')
_(r,c52)
l5W.wxXCkey=1
l5W.wxXCkey=3
l5W.wxXCkey=3
a6W.wxXCkey=1
return r
}
e_[x[52]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx8_47()
var l72=_v()
_(r,l72)
if(_oz(z,0,e,s,gg)){l72.wxVkey=1
var a82=_n('view')
_rz(z,a82,'class',1,e,s,gg)
var oB3=_v()
_(a82,oB3)
var xC3=function(fE3,oD3,cF3,gg){
var oH3=_mz(z,'view',['bindtap',4,'class',1,'data-uid',2],[],fE3,oD3,gg)
var oJ3=_n('view')
_rz(z,oJ3,'class',7,fE3,oD3,gg)
var lK3=_v()
_(oJ3,lK3)
if(_oz(z,8,fE3,oD3,gg)){lK3.wxVkey=1
var aL3=_n('view')
_rz(z,aL3,'class',9,fE3,oD3,gg)
var tM3=_v()
_(aL3,tM3)
if(_oz(z,10,fE3,oD3,gg)){tM3.wxVkey=1
}
var eN3=_v()
_(aL3,eN3)
if(_oz(z,11,fE3,oD3,gg)){eN3.wxVkey=1
}
var bO3=_v()
_(aL3,bO3)
if(_oz(z,12,fE3,oD3,gg)){bO3.wxVkey=1
}
tM3.wxXCkey=1
eN3.wxXCkey=1
bO3.wxXCkey=1
_(lK3,aL3)
}
else{lK3.wxVkey=2
var oP3=_v()
_(lK3,oP3)
if(_oz(z,13,fE3,oD3,gg)){oP3.wxVkey=1
}
oP3.wxXCkey=1
}
lK3.wxXCkey=1
_(oH3,oJ3)
var cI3=_v()
_(oH3,cI3)
if(_oz(z,14,fE3,oD3,gg)){cI3.wxVkey=1
}
cI3.wxXCkey=1
_(cF3,oH3)
return cF3
}
oB3.wxXCkey=2
_2z(z,2,xC3,e,s,gg,oB3,'item','index','RuleId')
var t92=_v()
_(a82,t92)
if(_oz(z,15,e,s,gg)){t92.wxVkey=1
}
var e02=_v()
_(a82,e02)
if(_oz(z,16,e,s,gg)){e02.wxVkey=1
}
var bA3=_v()
_(a82,bA3)
if(_oz(z,17,e,s,gg)){bA3.wxVkey=1
}
t92.wxXCkey=1
e02.wxXCkey=1
bA3.wxXCkey=1
_(l72,a82)
}
var xQ3=_mz(z,'checkbox-group',['bindchange',18,'class',1],[],e,s,gg)
var oR3=_v()
_(xQ3,oR3)
if(_oz(z,20,e,s,gg)){oR3.wxVkey=1
}
else{oR3.wxVkey=2
var fS3=_v()
_(oR3,fS3)
var cT3=function(oV3,hU3,cW3,gg){
var lY3=_mz(z,'view',['class',23,'for',1,'hidden',2],[],oV3,hU3,gg)
var t13=_n('view')
_rz(z,t13,'class',26,oV3,hU3,gg)
var e23=_v()
_(t13,e23)
if(_oz(z,27,oV3,hU3,gg)){e23.wxVkey=1
}
var b33=_v()
_(t13,b33)
if(_oz(z,28,oV3,hU3,gg)){b33.wxVkey=1
}
var o43=_v()
_(t13,o43)
if(_oz(z,29,oV3,hU3,gg)){o43.wxVkey=1
}
var x53=_v()
_(t13,x53)
if(_oz(z,30,oV3,hU3,gg)){x53.wxVkey=1
}
e23.wxXCkey=1
b33.wxXCkey=1
o43.wxXCkey=1
x53.wxXCkey=1
_(lY3,t13)
var aZ3=_v()
_(lY3,aZ3)
if(_oz(z,31,oV3,hU3,gg)){aZ3.wxVkey=1
var o63=_v()
_(aZ3,o63)
var f73=function(h93,c83,o03,gg){
var oB4=_v()
_(o03,oB4)
if(_oz(z,36,h93,c83,gg)){oB4.wxVkey=1
}
oB4.wxXCkey=1
return o03
}
o63.wxXCkey=2
_2z(z,34,f73,oV3,hU3,gg,o63,'card','cardIdx','uid')
}
aZ3.wxXCkey=1
_(cW3,lY3)
return cW3
}
fS3.wxXCkey=2
_2z(z,21,cT3,e,s,gg,fS3,'item','index','Code')
}
oR3.wxXCkey=1
_(r,xQ3)
var lC4=_mz(z,'modal',['animationOption',37,'class',1,'id',2,'maskCanClose',3,'style',4],[],e,s,gg)
var aD4=_n('view')
_rz(z,aD4,'class',42,e,s,gg)
var tE4=_v()
_(aD4,tE4)
if(_oz(z,43,e,s,gg)){tE4.wxVkey=1
}
var eF4=_v()
_(aD4,eF4)
if(_oz(z,44,e,s,gg)){eF4.wxVkey=1
}
tE4.wxXCkey=1
eF4.wxXCkey=1
_(lC4,aD4)
_(r,lC4)
var bG4=_mz(z,'popup-ee',['bind:masktap',45,'position',1,'show',2,'style',3],[],e,s,gg)
var oH4=_v()
_(bG4,oH4)
var xI4=function(fK4,oJ4,cL4,gg){
var oN4=_mz(z,'view',['bind:tap',51,'class',1,'data-uid',2],[],fK4,oJ4,gg)
var cO4=_v()
_(oN4,cO4)
if(_oz(z,54,fK4,oJ4,gg)){cO4.wxVkey=1
}
cO4.wxXCkey=1
_(cL4,oN4)
return cL4
}
oH4.wxXCkey=2
_2z(z,49,xI4,e,s,gg,oH4,'item','index','index')
_(r,bG4)
l72.wxXCkey=1
return r
}
e_[x[57]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx8_48()
var lQ4=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var tS4=_n('view')
_rz(z,tS4,'class',3,e,s,gg)
var bU4=_v()
_(tS4,bU4)
var oV4=function(oX4,xW4,fY4,gg){
var h14=_n('view')
_rz(z,h14,'class',6,oX4,xW4,gg)
var o24=_v()
_(h14,o24)
if(_oz(z,7,oX4,xW4,gg)){o24.wxVkey=1
}
var c34=_n('view')
_rz(z,c34,'class',8,oX4,xW4,gg)
var o44=_v()
_(c34,o44)
if(_oz(z,9,oX4,xW4,gg)){o44.wxVkey=1
}
var l54=_v()
_(c34,l54)
if(_oz(z,10,oX4,xW4,gg)){l54.wxVkey=1
}
o44.wxXCkey=1
l54.wxXCkey=1
_(h14,c34)
o24.wxXCkey=1
_(fY4,h14)
return fY4
}
bU4.wxXCkey=2
_2z(z,4,oV4,e,s,gg,bU4,'item','index','index')
var eT4=_v()
_(tS4,eT4)
if(_oz(z,11,e,s,gg)){eT4.wxVkey=1
var a64=_mz(z,'common-attr',['bindattrclose',12,'id',1,'openType',2,'showOperate',3],[],e,s,gg)
_(eT4,a64)
}
eT4.wxXCkey=1
eT4.wxXCkey=3
_(lQ4,tS4)
var aR4=_v()
_(lQ4,aR4)
if(_oz(z,16,e,s,gg)){aR4.wxVkey=1
var t74=_n('checkbox-group')
_rz(z,t74,'bindchange',17,e,s,gg)
var e84=_v()
_(t74,e84)
var b94=function(xA5,o04,oB5,gg){
var cD5=_v()
_(oB5,cD5)
if(_oz(z,20,xA5,o04,gg)){cD5.wxVkey=1
}
cD5.wxXCkey=1
return oB5
}
e84.wxXCkey=2
_2z(z,18,b94,e,s,gg,e84,'item','index','index')
_(aR4,t74)
}
aR4.wxXCkey=1
_(r,lQ4)
return r
}
e_[x[58]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
d_[x[59]]["products"]=function(e,s,r,gg){
var z=gz$gwx8_49()
var b=x[59]+':products'
r.wxVkey=b
gg.f=$gdc(f_["./subPages/shopping/placeorder/recommendNew/_productItem.wxml"],"",1)
if(p_[b]){_wl(b,x[59]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_n('view')
_rz(z,oH,'class',3,fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,4,fE,oD,gg)){cI.wxVkey=1
}
var oJ=_mz(z,'shopping-button',['bind:add',5,'bind:minus',1,'btnType',2,'data-id',3,'data-positiontype',4,'quantity',5],[],fE,oD,gg)
_(oH,oJ)
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,1,xC,e,s,gg,oB,'item','index','id')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m48=function(e,s,r,gg){
var z=gz$gwx8_49()
return r
}
e_[x[59]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx8_50()
var cG5=_v()
_(r,cG5)
if(_oz(z,0,e,s,gg)){cG5.wxVkey=1
var oH5=_mz(z,'recommend-list',['bindcloseRecommend',1,'isBuyNow',1,'isShow',2,'list',3],[],e,s,gg)
_(cG5,oH5)
}
else{cG5.wxVkey=2
var lI5=e_[x[60]].i
_ai(lI5,x[61],e_,x[60],1,199)
var aJ5=_v()
_(cG5,aJ5)
if(_oz(z,5,e,s,gg)){aJ5.wxVkey=1
var bM5=_v()
_(aJ5,bM5)
var oN5=_oz(z,7,e,s,gg)
var xO5=_gd(x[60],oN5,e_,d_)
if(xO5){
var oP5=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
bM5.wxXCkey=3
xO5(oP5,oP5,bM5,gg)
gg.f=cur_globalf
}
else _w(oN5,x[60],1,447)
}
var tK5=_v()
_(cG5,tK5)
if(_oz(z,8,e,s,gg)){tK5.wxVkey=1
var fQ5=_v()
_(tK5,fQ5)
var cR5=_oz(z,10,e,s,gg)
var hS5=_gd(x[60],cR5,e_,d_)
if(hS5){
var oT5=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
fQ5.wxXCkey=3
hS5(oT5,oT5,fQ5,gg)
gg.f=cur_globalf
}
else _w(cR5,x[60],1,1021)
}
var eL5=_v()
_(cG5,eL5)
if(_oz(z,11,e,s,gg)){eL5.wxVkey=1
var cU5=_mz(z,'attr-view',['attrData',12,'bindcloseAttrMode',1,'bindselect',2,'buyType',3,'modeType',4,'showAttr',5,'showOperate',6],[],e,s,gg)
_(eL5,cU5)
}
aJ5.wxXCkey=1
tK5.wxXCkey=1
eL5.wxXCkey=1
eL5.wxXCkey=3
lI5.pop()
}
cG5.wxXCkey=1
cG5.wxXCkey=3
cG5.wxXCkey=3
return r
}
e_[x[60]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx8_51()
var lW5=_v()
_(r,lW5)
if(_oz(z,0,e,s,gg)){lW5.wxVkey=1
var aX5=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tY5=_n('view')
_rz(z,tY5,'class',3,e,s,gg)
var eZ5=_v()
_(tY5,eZ5)
if(_oz(z,4,e,s,gg)){eZ5.wxVkey=1
var x35=_v()
_(eZ5,x35)
if(_oz(z,5,e,s,gg)){x35.wxVkey=1
var o45=_mz(z,'qrcode-module',['code',6,'size',1],[],e,s,gg)
_(x35,o45)
}
x35.wxXCkey=1
x35.wxXCkey=3
}
var f55=_n('view')
_rz(z,f55,'class',8,e,s,gg)
var c65=_v()
_(f55,c65)
if(_oz(z,9,e,s,gg)){c65.wxVkey=1
}
var h75=_v()
_(f55,h75)
if(_oz(z,10,e,s,gg)){h75.wxVkey=1
}
c65.wxXCkey=1
h75.wxXCkey=1
_(tY5,f55)
var b15=_v()
_(tY5,b15)
if(_oz(z,11,e,s,gg)){b15.wxVkey=1
var o85=_mz(z,'fission-coupon',['layoutType',12,'orderId',1,'orderType',2,'storeId',3],[],e,s,gg)
_(b15,o85)
}
var o25=_v()
_(tY5,o25)
if(_oz(z,16,e,s,gg)){o25.wxVkey=1
}
var c95=_mz(z,'order-marketing-reward',['needPop',17,'orderId',1],[],e,s,gg)
_(tY5,c95)
eZ5.wxXCkey=1
eZ5.wxXCkey=3
b15.wxXCkey=1
b15.wxXCkey=3
o25.wxXCkey=1
_(aX5,tY5)
var o05=_n('view')
_rz(z,o05,'class',19,e,s,gg)
var lA6=_v()
_(o05,lA6)
var aB6=function(eD6,tC6,bE6,gg){
var xG6=_n('view')
_rz(z,xG6,'class',22,eD6,tC6,gg)
var oH6=_v()
_(xG6,oH6)
if(_oz(z,23,eD6,tC6,gg)){oH6.wxVkey=1
}
var fI6=_n('view')
_rz(z,fI6,'class',24,eD6,tC6,gg)
var cJ6=_v()
_(fI6,cJ6)
if(_oz(z,25,eD6,tC6,gg)){cJ6.wxVkey=1
}
else{cJ6.wxVkey=2
var hK6=_v()
_(cJ6,hK6)
if(_oz(z,26,eD6,tC6,gg)){hK6.wxVkey=1
}
var oL6=_v()
_(cJ6,oL6)
if(_oz(z,27,eD6,tC6,gg)){oL6.wxVkey=1
}
hK6.wxXCkey=1
oL6.wxXCkey=1
}
cJ6.wxXCkey=1
_(xG6,fI6)
oH6.wxXCkey=1
_(bE6,xG6)
return bE6
}
lA6.wxXCkey=2
_2z(z,20,aB6,e,s,gg,lA6,'item','index','productId')
var cM6=_n('view')
_rz(z,cM6,'class',28,e,s,gg)
var oN6=_v()
_(cM6,oN6)
if(_oz(z,29,e,s,gg)){oN6.wxVkey=1
}
var lO6=_v()
_(cM6,lO6)
if(_oz(z,30,e,s,gg)){lO6.wxVkey=1
}
else if(_oz(z,31,e,s,gg)){lO6.wxVkey=2
var aP6=_v()
_(lO6,aP6)
if(_oz(z,32,e,s,gg)){aP6.wxVkey=1
}
var tQ6=_v()
_(lO6,tQ6)
if(_oz(z,33,e,s,gg)){tQ6.wxVkey=1
}
else{tQ6.wxVkey=2
var eR6=_v()
_(tQ6,eR6)
if(_oz(z,34,e,s,gg)){eR6.wxVkey=1
}
eR6.wxXCkey=1
}
aP6.wxXCkey=1
tQ6.wxXCkey=1
}
else{lO6.wxVkey=3
var bS6=_v()
_(lO6,bS6)
if(_oz(z,35,e,s,gg)){bS6.wxVkey=1
}
bS6.wxXCkey=1
}
oN6.wxXCkey=1
lO6.wxXCkey=1
_(o05,cM6)
_(aX5,o05)
var oT6=_n('marketing-pops')
_rz(z,oT6,'pageName',36,e,s,gg)
_(aX5,oT6)
_(lW5,aX5)
}
var xU6=_n('splash-screen')
_(r,xU6)
lW5.wxXCkey=1
lW5.wxXCkey=3
return r
}
e_[x[62]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx8_52()
var fW6=_n('page-shell')
_rz(z,fW6,'height',0,e,s,gg)
var hY6=_n('view')
_rz(z,hY6,'class',1,e,s,gg)
var oZ6=_v()
_(hY6,oZ6)
if(_oz(z,2,e,s,gg)){oZ6.wxVkey=1
}
var c16=_n('view')
_rz(z,c16,'class',3,e,s,gg)
var o26=_v()
_(c16,o26)
if(_oz(z,4,e,s,gg)){o26.wxVkey=1
}
var l36=_n('view')
_rz(z,l36,'class',5,e,s,gg)
var a46=_v()
_(l36,a46)
if(_oz(z,6,e,s,gg)){a46.wxVkey=1
}
var t56=_n('radio-group')
_rz(z,t56,'bindchange',7,e,s,gg)
var e66=_v()
_(t56,e66)
var b76=function(x96,o86,o06,gg){
var cB7=_v()
_(o06,cB7)
if(_oz(z,10,x96,o86,gg)){cB7.wxVkey=1
}
cB7.wxXCkey=1
return o06
}
e66.wxXCkey=2
_2z(z,8,b76,e,s,gg,e66,'item','index','index')
_(l36,t56)
a46.wxXCkey=1
_(c16,l36)
o26.wxXCkey=1
_(hY6,c16)
var hC7=_mz(z,'button-ee',['bind:press',11,'disabled',1,'fontSize',2,'padding',3],[],e,s,gg)
_(hY6,hC7)
oZ6.wxXCkey=1
_(fW6,hY6)
var cX6=_v()
_(fW6,cX6)
if(_oz(z,15,e,s,gg)){cX6.wxVkey=1
}
cX6.wxXCkey=1
_(r,fW6)
return r
}
e_[x[63]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx8_53()
var cE7=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oF7=_v()
_(cE7,oF7)
if(_oz(z,2,e,s,gg)){oF7.wxVkey=1
}
else{oF7.wxVkey=2
var lG7=_mz(z,'scroll-view',['bindscrolltolower',3,'class',1,'lowerThreshold',2,'scrollY',3],[],e,s,gg)
var tI7=_v()
_(lG7,tI7)
var eJ7=function(oL7,bK7,xM7,gg){
var fO7=_v()
_(xM7,fO7)
if(_oz(z,10,oL7,bK7,gg)){fO7.wxVkey=1
var cP7=_mz(z,'view',['bindtap',11,'class',1,'data-index',2],[],oL7,bK7,gg)
var hQ7=_v()
_(cP7,hQ7)
if(_oz(z,14,oL7,bK7,gg)){hQ7.wxVkey=1
}
hQ7.wxXCkey=1
_(fO7,cP7)
}
fO7.wxXCkey=1
return xM7
}
tI7.wxXCkey=2
_2z(z,8,eJ7,e,s,gg,tI7,'store','index','StoreId')
var aH7=_v()
_(lG7,aH7)
if(_oz(z,15,e,s,gg)){aH7.wxVkey=1
}
aH7.wxXCkey=1
_(oF7,lG7)
}
oF7.wxXCkey=1
_(r,cE7)
var oR7=_n('splash-screen')
_(r,oR7)
return r
}
e_[x[64]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx8_54()
var oT7=_n('splash-screen')
_(r,oT7)
return r
}
e_[x[65]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx8_55()
var aV7=_v()
_(r,aV7)
var tW7=function(bY7,eX7,oZ7,gg){
var o27=_mz(z,'view',['class',3,'data-idx',1,'style',2],[],bY7,eX7,gg)
var f37=_v()
_(o27,f37)
if(_oz(z,6,bY7,eX7,gg)){f37.wxVkey=1
var c47=_n('line-text-title')
_rz(z,c47,'template',7,bY7,eX7,gg)
_(f37,c47)
}
else if(_oz(z,8,bY7,eX7,gg)){f37.wxVkey=2
var h57=_n('add-on-item')
_rz(z,h57,'template',9,bY7,eX7,gg)
_(f37,h57)
}
else if(_oz(z,10,bY7,eX7,gg)){f37.wxVkey=3
var o67=_mz(z,'products-package',['bindopenAttrs',11,'headerHeight',1,'template',2],[],bY7,eX7,gg)
_(f37,o67)
}
else if(_oz(z,14,bY7,eX7,gg)){f37.wxVkey=4
var c77=_n('store-discounts')
_rz(z,c77,'template',15,bY7,eX7,gg)
_(f37,c77)
}
else if(_oz(z,16,bY7,eX7,gg)){f37.wxVkey=5
var o87=_mz(z,'swipers-tpl',['sourcePageName',17,'template',1],[],bY7,eX7,gg)
_(f37,o87)
}
else if(_oz(z,19,bY7,eX7,gg)){f37.wxVkey=6
var l97=_mz(z,'service-mode',['bind:storeModeToggle',20,'template',1],[],bY7,eX7,gg)
_(f37,l97)
}
else if(_oz(z,22,bY7,eX7,gg)){f37.wxVkey=7
var a07=_mz(z,'top-category',['bindtapCategory',23,'categories',1,'firstCategory',2,'fromWhere',3,'id',4],[],bY7,eX7,gg)
_(f37,a07)
}
else if(_oz(z,28,bY7,eX7,gg)){f37.wxVkey=8
var tA8=_n('coupons')
_rz(z,tA8,'template',29,bY7,eX7,gg)
_(f37,tA8)
}
else if(_oz(z,30,bY7,eX7,gg)){f37.wxVkey=9
var eB8=_n('event-for-new')
_rz(z,eB8,'template',31,bY7,eX7,gg)
_(f37,eB8)
}
else if(_oz(z,32,bY7,eX7,gg)){f37.wxVkey=10
var bC8=_n('pass-card')
_rz(z,bC8,'template',33,bY7,eX7,gg)
_(f37,bC8)
}
else if(_oz(z,34,bY7,eX7,gg)){f37.wxVkey=11
var oD8=_n('icon-nav')
_rz(z,oD8,'template',35,bY7,eX7,gg)
_(f37,oD8)
}
else if(_oz(z,36,bY7,eX7,gg)){f37.wxVkey=12
var xE8=_mz(z,'search',['bindopensearchview',37,'template',1],[],bY7,eX7,gg)
_(f37,xE8)
}
else if(_oz(z,39,bY7,eX7,gg)){f37.wxVkey=13
var oF8=_mz(z,'check-in',['tem',-1,'plate',40],[],bY7,eX7,gg)
_(f37,oF8)
}
else if(_oz(z,41,bY7,eX7,gg)){f37.wxVkey=14
var fG8=_n('group-sargain-seckill')
_rz(z,fG8,'template',42,bY7,eX7,gg)
_(f37,fG8)
}
else if(_oz(z,43,bY7,eX7,gg)){f37.wxVkey=15
var cH8=_n('wxwork-group')
_rz(z,cH8,'template',44,bY7,eX7,gg)
_(f37,cH8)
}
else if(_oz(z,45,bY7,eX7,gg)){f37.wxVkey=16
var hI8=_mz(z,'tags-product',['bind:buy',46,'bindopenAttrs',1,'template',2],[],bY7,eX7,gg)
_(f37,hI8)
}
else if(_oz(z,49,bY7,eX7,gg)){f37.wxVkey=17
var oJ8=_n('third-party-coupon')
_rz(z,oJ8,'template',50,bY7,eX7,gg)
_(f37,oJ8)
}
else if(_oz(z,51,bY7,eX7,gg)){f37.wxVkey=18
var cK8=_n('one-more-order')
_rz(z,cK8,'template',52,bY7,eX7,gg)
_(f37,cK8)
}
else if(_oz(z,53,bY7,eX7,gg)){f37.wxVkey=19
var oL8=_mz(z,'hot-sale-products',['bindopenAttrs',54,'template',1],[],bY7,eX7,gg)
_(f37,oL8)
}
f37.wxXCkey=1
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
f37.wxXCkey=3
_(oZ7,o27)
return oZ7
}
aV7.wxXCkey=4
_2z(z,1,tW7,e,s,gg,aV7,'item','idx','name')
return r
}
e_[x[66]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
d_[x[67]]["modeBtns"]=function(e,s,r,gg){
var z=gz$gwx8_56()
var b=x[67]+':modeBtns'
r.wxVkey=b
gg.f=$gdc(f_["./subPages/shopping/shopping/comm/serviceMode/index.wxml"],"",1)
if(p_[b]){_wl(b,x[67]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m55=function(e,s,r,gg){
var z=gz$gwx8_56()
var aN8=_n('view')
_rz(z,aN8,'class',0,e,s,gg)
var tO8=_v()
_(aN8,tO8)
if(_oz(z,1,e,s,gg)){tO8.wxVkey=1
var xS8=_n('view')
_rz(z,xS8,'class',2,e,s,gg)
var oT8=_v()
_(xS8,oT8)
if(_oz(z,3,e,s,gg)){oT8.wxVkey=1
var fU8=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var cV8=_v()
_(fU8,cV8)
if(_oz(z,6,e,s,gg)){cV8.wxVkey=1
}
var hW8=_v()
_(fU8,hW8)
if(_oz(z,7,e,s,gg)){hW8.wxVkey=1
var oX8=_n('tea-queuing')
_rz(z,oX8,'showCupNum',8,e,s,gg)
_(hW8,oX8)
}
cV8.wxXCkey=1
hW8.wxXCkey=1
hW8.wxXCkey=3
_(oT8,fU8)
}
else{oT8.wxVkey=2
var cY8=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var oZ8=_v()
_(cY8,oZ8)
if(_oz(z,11,e,s,gg)){oZ8.wxVkey=1
var l18=_v()
_(oZ8,l18)
if(_oz(z,12,e,s,gg)){l18.wxVkey=1
var a28=_n('tea-queuing')
_rz(z,a28,'showCupNum',13,e,s,gg)
_(l18,a28)
}
l18.wxXCkey=1
l18.wxXCkey=3
}
else{oZ8.wxVkey=2
}
oZ8.wxXCkey=1
oZ8.wxXCkey=3
_(oT8,cY8)
}
oT8.wxXCkey=1
oT8.wxXCkey=3
oT8.wxXCkey=3
_(tO8,xS8)
}
var eP8=_v()
_(aN8,eP8)
if(_oz(z,14,e,s,gg)){eP8.wxVkey=1
var t38=_mz(z,'view',['bind:tap',15,'class',1],[],e,s,gg)
var e48=_v()
_(t38,e48)
if(_oz(z,17,e,s,gg)){e48.wxVkey=1
var o68=_v()
_(e48,o68)
if(_oz(z,18,e,s,gg)){o68.wxVkey=1
var x78=_n('tea-queuing')
_rz(z,x78,'showCupNum',19,e,s,gg)
_(o68,x78)
}
o68.wxXCkey=1
o68.wxXCkey=3
}
var b58=_v()
_(t38,b58)
if(_oz(z,20,e,s,gg)){b58.wxVkey=1
var o88=_n('tea-queuing')
_rz(z,o88,'showCupNum',21,e,s,gg)
_(b58,o88)
}
e48.wxXCkey=1
e48.wxXCkey=3
b58.wxXCkey=1
b58.wxXCkey=3
_(eP8,t38)
}
else{eP8.wxVkey=2
var f98=_mz(z,'view',['bind:tap',22,'class',1],[],e,s,gg)
var c08=_v()
_(f98,c08)
if(_oz(z,24,e,s,gg)){c08.wxVkey=1
var hA9=_v()
_(c08,hA9)
if(_oz(z,25,e,s,gg)){hA9.wxVkey=1
var oB9=_n('tea-queuing')
_rz(z,oB9,'showCupNum',26,e,s,gg)
_(hA9,oB9)
}
hA9.wxXCkey=1
hA9.wxXCkey=3
}
else if(_oz(z,27,e,s,gg)){c08.wxVkey=2
var cC9=_mz(z,'tea-queuing',['customStyle',28,'showCupNum',1],[],e,s,gg)
_(c08,cC9)
}
c08.wxXCkey=1
c08.wxXCkey=3
c08.wxXCkey=3
_(eP8,f98)
}
var bQ8=_v()
_(aN8,bQ8)
if(_oz(z,30,e,s,gg)){bQ8.wxVkey=1
}
else{bQ8.wxVkey=2
var oD9=_v()
_(bQ8,oD9)
var lE9=_oz(z,32,e,s,gg)
var aF9=_gd(x[67],lE9,e_,d_)
if(aF9){
var tG9=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
oD9.wxXCkey=3
aF9(tG9,tG9,oD9,gg)
gg.f=cur_globalf
}
else _w(lE9,x[67],1,2014)
}
var oR8=_v()
_(aN8,oR8)
if(_oz(z,33,e,s,gg)){oR8.wxVkey=1
}
tO8.wxXCkey=1
tO8.wxXCkey=3
eP8.wxXCkey=1
eP8.wxXCkey=3
eP8.wxXCkey=3
bQ8.wxXCkey=1
oR8.wxXCkey=1
_(r,aN8)
return r
}
e_[x[67]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx8_57()
var bI9=_n('page-meta')
_rz(z,bI9,'pageStyle',0,e,s,gg)
var oJ9=_mz(z,'movable-area',['class',1,'id',1,'style',2],[],e,s,gg)
var xK9=_v()
_(oJ9,xK9)
if(_oz(z,4,e,s,gg)){xK9.wxVkey=1
var aT9=_mz(z,'shop-header',['categoryUid',5,'id',1,'pageName',2,'useBefore',3],[],e,s,gg)
_(xK9,aT9)
}
var oL9=_v()
_(oJ9,oL9)
if(_oz(z,9,e,s,gg)){oL9.wxVkey=1
var tU9=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var eV9=_v()
_(tU9,eV9)
if(_oz(z,12,e,s,gg)){eV9.wxVkey=1
}
var bW9=_mz(z,'search',['bindopensearchview',13,'template',1],[],e,s,gg)
_(tU9,bW9)
var oX9=_n('view')
_rz(z,oX9,'class',15,e,s,gg)
var xY9=_v()
_(oX9,xY9)
if(_oz(z,16,e,s,gg)){xY9.wxVkey=1
var f19=_v()
_(xY9,f19)
if(_oz(z,17,e,s,gg)){f19.wxVkey=1
var c29=_mz(z,'top-category',['bindtapCategory',18,'canScrollToY',1,'categories',2,'firstCategory',3,'fromWhere',4,'id',5,'isTagCategory',6,'isstand',7,'pageLayoutType',8,'standStyleType',9],[],e,s,gg)
_(f19,c29)
}
var h39=_mz(z,'products-package',['bind:buyCourses',28,'bind:buyPeriodic',1,'bindaddCartAnimation',2,'bindopenAttrs',3,'bindtellToDowdom',4,'bindviewtoupper',5,'canProductScrollUp',6,'class',7,'headerHeight',8,'id',9,'isCategoryIn',10,'isShowEmptyView',11,'isWatchProductDataChange',12,'productPackageStyle',13,'showSortView',14,'style',15,'template',16],[],e,s,gg)
_(xY9,h39)
f19.wxXCkey=1
f19.wxXCkey=3
}
var oZ9=_v()
_(oX9,oZ9)
if(_oz(z,45,e,s,gg)){oZ9.wxVkey=1
}
xY9.wxXCkey=1
xY9.wxXCkey=3
oZ9.wxXCkey=1
_(tU9,oX9)
eV9.wxXCkey=1
_(oL9,tU9)
}
var fM9=_v()
_(oJ9,fM9)
if(_oz(z,46,e,s,gg)){fM9.wxVkey=1
var o49=_mz(z,'view',['class',47,'id',1,'style',2],[],e,s,gg)
var c59=e_[x[68]].j
_ic(x[69],e_,x[68],e,s,o49,gg);
var o69=_v()
_(o49,o69)
if(_oz(z,50,e,s,gg)){o69.wxVkey=1
var l79=_n('view')
_rz(z,l79,'class',51,e,s,gg)
var a89=_mz(z,'top-category',['bindtapCategory',52,'canScrollToY',1,'categories',2,'firstCategory',3,'fromWhere',4,'id',5,'isTagCategory',6,'isstand',7,'pageLayoutType',8,'standStyleType',9],[],e,s,gg)
_(l79,a89)
var t99=_mz(z,'view',['class',62,'id',1,'style',2],[],e,s,gg)
var e09=_v()
_(t99,e09)
var bA0=function(xC0,oB0,oD0,gg){
var cF0=_n('view')
_rz(z,cF0,'class',68,xC0,oB0,gg)
var hG0=_v()
_(cF0,hG0)
if(_oz(z,69,xC0,oB0,gg)){hG0.wxVkey=1
var aL0=_n('line-text-title')
_rz(z,aL0,'template',70,xC0,oB0,gg)
_(hG0,aL0)
}
var oH0=_v()
_(cF0,oH0)
if(_oz(z,71,xC0,oB0,gg)){oH0.wxVkey=1
var tM0=_n('store-discounts')
_rz(z,tM0,'template',72,xC0,oB0,gg)
_(oH0,tM0)
}
var cI0=_v()
_(cF0,cI0)
if(_oz(z,73,xC0,oB0,gg)){cI0.wxVkey=1
var eN0=_mz(z,'swipers-tpl',['rWidth',74,'sourcePageName',1,'swiperItemStyle',2,'template',3],[],xC0,oB0,gg)
_(cI0,eN0)
}
var oJ0=_v()
_(cF0,oJ0)
if(_oz(z,78,xC0,oB0,gg)){oJ0.wxVkey=1
var bO0=_n('add-on-item')
_rz(z,bO0,'template',79,xC0,oB0,gg)
_(oJ0,bO0)
}
var lK0=_v()
_(cF0,lK0)
if(_oz(z,80,xC0,oB0,gg)){lK0.wxVkey=1
var oP0=_mz(z,'coupons',['inCategoryIn',81,'template',1],[],xC0,oB0,gg)
_(lK0,oP0)
}
else if(_oz(z,83,xC0,oB0,gg)){lK0.wxVkey=2
var xQ0=_n('event-for-new')
_rz(z,xQ0,'template',84,xC0,oB0,gg)
_(lK0,xQ0)
}
else if(_oz(z,85,xC0,oB0,gg)){lK0.wxVkey=3
var oR0=_mz(z,'one-more-order',['inProducts',-1,'template',86],[],xC0,oB0,gg)
_(lK0,oR0)
}
else if(_oz(z,87,xC0,oB0,gg)){lK0.wxVkey=4
var fS0=_n('third-party-coupon')
_rz(z,fS0,'template',88,xC0,oB0,gg)
_(lK0,fS0)
}
hG0.wxXCkey=1
hG0.wxXCkey=3
oH0.wxXCkey=1
oH0.wxXCkey=3
cI0.wxXCkey=1
cI0.wxXCkey=3
oJ0.wxXCkey=1
oJ0.wxXCkey=3
lK0.wxXCkey=1
lK0.wxXCkey=3
lK0.wxXCkey=3
lK0.wxXCkey=3
lK0.wxXCkey=3
_(oD0,cF0)
return oD0
}
e09.wxXCkey=4
_2z(z,66,bA0,e,s,gg,e09,'item','idx','idx')
var cT0=_mz(z,'products-package',['bind:buyCourses',89,'bind:buyPeriodic',1,'bindaddCartAnimation',2,'bindgetHeightObj',3,'bindopenAttrs',4,'id',5,'isCategoryIn',6,'isLoadAllProdcuts',7,'showSortView',8,'stickyTop',9,'template',10],[],e,s,gg)
_(t99,cT0)
_(l79,t99)
_(o69,l79)
}
o69.wxXCkey=1
o69.wxXCkey=3
c59.pop()
_(fM9,o49)
}
var cN9=_v()
_(oJ9,cN9)
if(_oz(z,100,e,s,gg)){cN9.wxVkey=1
var hU0=_mz(z,'view',['id',101,'style',1],[],e,s,gg)
var oV0=e_[x[68]].j
_ic(x[69],e_,x[68],e,s,hU0,gg);
var cW0=_v()
_(hU0,cW0)
if(_oz(z,103,e,s,gg)){cW0.wxVkey=1
var oX0=_mz(z,'products-package',['bind:buyCourses',104,'bind:buyPeriodic',1,'bindopenAttrs',2,'bindtellToDowdom',3,'bindviewtoupper',4,'canProductScrollUp',5,'categoryImage',6,'headerHeight',7,'id',8,'isCategoryIn',9,'isShowEmptyView',10,'isWatchProductDataChange',11,'lastViewHeight',12,'showSortView',13,'style',14,'template',15],[],e,s,gg)
_(cW0,oX0)
}
else if(_oz(z,120,e,s,gg)){cW0.wxVkey=2
var lY0=_mz(z,'products-package',['bind:buyCourses',121,'bind:buyPeriodic',1,'bindopenAttrs',2,'bindtellToDowdom',3,'bindviewtoupper',4,'canProductScrollUp',5,'categoryImage',6,'headerHeight',7,'id',8,'isCategoryIn',9,'isShowEmptyView',10,'isWatchProductDataChange',11,'showSortView',12,'style',13,'template',14],[],e,s,gg)
_(cW0,lY0)
}
else{cW0.wxVkey=3
var aZ0=_mz(z,'view',['class',136,'id',1],[],e,s,gg)
var t10=_mz(z,'top-category',['bindtapCategory',138,'canScrollToY',1,'categories',2,'firstCategory',3,'fromWhere',4,'id',5,'isTagCategory',6,'isstand',7,'pageLayoutType',8,'standStyleType',9],[],e,s,gg)
_(aZ0,t10)
var e20=_mz(z,'view',['class',148,'id',1,'style',2],[],e,s,gg)
var b30=_v()
_(e20,b30)
var o40=function(o60,x50,f70,gg){
var h90=_mz(z,'view',['class',154,'style',1],[],o60,x50,gg)
var o00=_v()
_(h90,o00)
if(_oz(z,156,o60,x50,gg)){o00.wxVkey=1
var eFAB=_n('line-text-title')
_rz(z,eFAB,'template',157,o60,x50,gg)
_(o00,eFAB)
}
var cAAB=_v()
_(h90,cAAB)
if(_oz(z,158,o60,x50,gg)){cAAB.wxVkey=1
var bGAB=_n('store-discounts')
_rz(z,bGAB,'template',159,o60,x50,gg)
_(cAAB,bGAB)
}
var oBAB=_v()
_(h90,oBAB)
if(_oz(z,160,o60,x50,gg)){oBAB.wxVkey=1
var oHAB=_mz(z,'swipers-tpl',['rWidth',161,'sourcePageName',1,'swiperItemStyle',2,'template',3],[],o60,x50,gg)
_(oBAB,oHAB)
}
var lCAB=_v()
_(h90,lCAB)
if(_oz(z,165,o60,x50,gg)){lCAB.wxVkey=1
var xIAB=_n('add-on-item')
_rz(z,xIAB,'template',166,o60,x50,gg)
_(lCAB,xIAB)
}
var aDAB=_v()
_(h90,aDAB)
if(_oz(z,167,o60,x50,gg)){aDAB.wxVkey=1
var oJAB=_mz(z,'top-category',['bindtapCategory',168,'categories',1,'firstCategory',2,'fromWhere',3,'headerHeight',4,'id',5,'isTagCategory',6,'showEmptyTxt',7],[],o60,x50,gg)
_(aDAB,oJAB)
}
var tEAB=_v()
_(h90,tEAB)
if(_oz(z,176,o60,x50,gg)){tEAB.wxVkey=1
var fKAB=_mz(z,'coupons',['inCategoryIn',177,'template',1],[],o60,x50,gg)
_(tEAB,fKAB)
}
else if(_oz(z,179,o60,x50,gg)){tEAB.wxVkey=2
var cLAB=_n('event-for-new')
_rz(z,cLAB,'template',180,o60,x50,gg)
_(tEAB,cLAB)
}
else if(_oz(z,181,o60,x50,gg)){tEAB.wxVkey=3
var hMAB=_mz(z,'one-more-order',['inProducts',-1,'customStyle',182,'template',1],[],o60,x50,gg)
_(tEAB,hMAB)
}
else if(_oz(z,184,o60,x50,gg)){tEAB.wxVkey=4
var oNAB=_n('third-party-coupon')
_rz(z,oNAB,'template',185,o60,x50,gg)
_(tEAB,oNAB)
}
o00.wxXCkey=1
o00.wxXCkey=3
cAAB.wxXCkey=1
cAAB.wxXCkey=3
oBAB.wxXCkey=1
oBAB.wxXCkey=3
lCAB.wxXCkey=1
lCAB.wxXCkey=3
aDAB.wxXCkey=1
aDAB.wxXCkey=3
tEAB.wxXCkey=1
tEAB.wxXCkey=3
tEAB.wxXCkey=3
tEAB.wxXCkey=3
tEAB.wxXCkey=3
_(f70,h90)
return f70
}
b30.wxXCkey=4
_2z(z,152,o40,e,s,gg,b30,'item','idx','idx')
var cOAB=_mz(z,'products-package',['bind:buyCourses',186,'bind:buyPeriodic',1,'bindaddCartAnimation',2,'bindopenAttrs',3,'bindsuccess',4,'bindtellToDowdom',5,'bindviewtoupper',6,'canProductScrollUp',7,'headerHeight',8,'id',9,'isCategoryIn',10,'isShowEmptyView',11,'isWatchProductDataChange',12,'packageHeight',13,'productPackageStyle',14,'showSortView',15,'template',16],[],e,s,gg)
_(e20,cOAB)
_(aZ0,e20)
_(cW0,aZ0)
}
cW0.wxXCkey=1
cW0.wxXCkey=3
cW0.wxXCkey=3
cW0.wxXCkey=3
oV0.pop()
_(cN9,hU0)
}
var hO9=_v()
_(oJ9,hO9)
if(_oz(z,203,e,s,gg)){hO9.wxVkey=1
var oPAB=_v()
_(hO9,oPAB)
if(_oz(z,204,e,s,gg)){oPAB.wxVkey=1
var lQAB=_mz(z,'scroll-view',['class',205,'scrollY',1],[],e,s,gg)
var aRAB=_v()
_(lQAB,aRAB)
if(_oz(z,207,e,s,gg)){aRAB.wxVkey=1
var tSAB=_v()
_(aRAB,tSAB)
var eTAB=function(oVAB,bUAB,xWAB,gg){
var fYAB=_n('view')
_rz(z,fYAB,'class',211,oVAB,bUAB,gg)
var cZAB=_v()
_(fYAB,cZAB)
if(_oz(z,212,oVAB,bUAB,gg)){cZAB.wxVkey=1
var c3AB=_n('line-text-title')
_rz(z,c3AB,'template',213,oVAB,bUAB,gg)
_(cZAB,c3AB)
}
var h1AB=_v()
_(fYAB,h1AB)
if(_oz(z,214,oVAB,bUAB,gg)){h1AB.wxVkey=1
var o4AB=_mz(z,'swipers-tpl',['sourcePageName',215,'template',1],[],oVAB,bUAB,gg)
_(h1AB,o4AB)
}
var o2AB=_v()
_(fYAB,o2AB)
if(_oz(z,217,oVAB,bUAB,gg)){o2AB.wxVkey=1
var l5AB=_n('video-play')
_rz(z,l5AB,'template',218,oVAB,bUAB,gg)
_(o2AB,l5AB)
}
cZAB.wxXCkey=1
cZAB.wxXCkey=3
h1AB.wxXCkey=1
h1AB.wxXCkey=3
o2AB.wxXCkey=1
o2AB.wxXCkey=3
_(xWAB,fYAB)
return xWAB
}
tSAB.wxXCkey=4
_2z(z,209,eTAB,e,s,gg,tSAB,'item','idx','idx')
}
var a6AB=_v()
_(lQAB,a6AB)
var t7AB=function(b9AB,e8AB,o0AB,gg){
var oBBB=_v()
_(o0AB,oBBB)
if(_oz(z,221,b9AB,e8AB,gg)){oBBB.wxVkey=1
var fCBB=_v()
_(oBBB,fCBB)
var cDBB=function(oFBB,hEBB,cGBB,gg){
var lIBB=_v()
_(cGBB,lIBB)
if(_oz(z,224,oFBB,hEBB,gg)){lIBB.wxVkey=1
}
lIBB.wxXCkey=1
return cGBB
}
fCBB.wxXCkey=2
_2z(z,222,cDBB,b9AB,e8AB,gg,fCBB,'item','index','CategoryId')
}
oBBB.wxXCkey=1
return o0AB
}
a6AB.wxXCkey=2
_2z(z,219,t7AB,e,s,gg,a6AB,'item','index','CategoryId')
aRAB.wxXCkey=1
aRAB.wxXCkey=3
_(oPAB,lQAB)
}
else{oPAB.wxVkey=2
var aJBB=_n('view')
_rz(z,aJBB,'class',225,e,s,gg)
var tKBB=_v()
_(aJBB,tKBB)
if(_oz(z,226,e,s,gg)){tKBB.wxVkey=1
var bMBB=_mz(z,'search',['class',227,'template',1],[],e,s,gg)
_(tKBB,bMBB)
}
var eLBB=_v()
_(aJBB,eLBB)
if(_oz(z,229,e,s,gg)){eLBB.wxVkey=1
var oNBB=_mz(z,'products-package',['bind:buyCourses',230,'bind:buyPeriodic',1,'bindaddCartAnimation',2,'bindopenAttrs',3,'bindtellToDowdom',4,'bindviewtoupper',5,'canProductScrollUp',6,'headerHeight',7,'id',8,'isCategoryIn',9,'isShowEmptyView',10,'isWatchProductDataChange',11,'productPackageStyle',12,'showSortView',13,'style',14,'template',15],[],e,s,gg)
_(eLBB,oNBB)
}
else{eLBB.wxVkey=2
}
tKBB.wxXCkey=1
tKBB.wxXCkey=3
eLBB.wxXCkey=1
eLBB.wxXCkey=3
_(oPAB,aJBB)
}
oPAB.wxXCkey=1
oPAB.wxXCkey=3
oPAB.wxXCkey=3
}
var oP9=_v()
_(oJ9,oP9)
if(_oz(z,246,e,s,gg)){oP9.wxVkey=1
var xOBB=_mz(z,'attr-common',['attrData',247,'bindcloseAttrMode',1,'buyType',2,'fillScreen',3,'hideCloseBtn',4,'modeType',5,'showAttr',6,'showOperate',7],[],e,s,gg)
_(oP9,xOBB)
}
var cQ9=_v()
_(oJ9,cQ9)
if(_oz(z,255,e,s,gg)){cQ9.wxVkey=1
var oPBB=_n('marketing-pops')
_rz(z,oPBB,'pageName',256,e,s,gg)
_(cQ9,oPBB)
}
var fQBB=_mz(z,'table-must-order',['bindopenAttrs',257,'isQueueTable',1],[],e,s,gg)
_(oJ9,fQBB)
var oR9=_v()
_(oJ9,oR9)
if(_oz(z,259,e,s,gg)){oR9.wxVkey=1
var cRBB=_mz(z,'tab-bar',['cartGoWhere',260,'id',1,'isChildPage',2,'isJustShowCart',3,'pageName',4],[],e,s,gg)
_(oR9,cRBB)
}
var lS9=_v()
_(oJ9,lS9)
if(_oz(z,265,e,s,gg)){lS9.wxVkey=1
var hSBB=_mz(z,'movable-view',['bindchange',266,'class',1,'direction',2,'x',3,'y',4],[],e,s,gg)
var oTBB=_mz(z,'floating',['bindscrolltop',271,'id',1,'isSelfInTop',2,'pageName',3],[],e,s,gg)
_(hSBB,oTBB)
_(lS9,hSBB)
}
var cUBB=_mz(z,'popup-coursebuy',['data',275,'show',1],[],e,s,gg)
_(oJ9,cUBB)
var oVBB=_mz(z,'periodicAttr',['periodicData',277,'show',1],[],e,s,gg)
_(oJ9,oVBB)
var lWBB=_n('shopping-button-animation')
_(oJ9,lWBB)
var aXBB=_n('work-wxcheck')
_rz(z,aXBB,'id',279,e,s,gg)
_(oJ9,aXBB)
xK9.wxXCkey=1
xK9.wxXCkey=3
oL9.wxXCkey=1
oL9.wxXCkey=3
fM9.wxXCkey=1
fM9.wxXCkey=3
cN9.wxXCkey=1
cN9.wxXCkey=3
hO9.wxXCkey=1
hO9.wxXCkey=3
oP9.wxXCkey=1
oP9.wxXCkey=3
cQ9.wxXCkey=1
cQ9.wxXCkey=3
oR9.wxXCkey=1
oR9.wxXCkey=3
lS9.wxXCkey=1
lS9.wxXCkey=3
_(bI9,oJ9)
var tYBB=_n('splash-screen')
_rz(z,tYBB,'showLoadingView',280,e,s,gg)
_(bI9,tYBB)
_(r,bI9)
return r
}
e_[x[68]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx8_58()
var b1BB=_n('view')
_rz(z,b1BB,'class',0,e,s,gg)
var o2BB=_mz(z,'view',['bindtap',1,'class',1,'data-id',2],[],e,s,gg)
var x3BB=_v()
_(o2BB,x3BB)
if(_oz(z,4,e,s,gg)){x3BB.wxVkey=1
}
var c6BB=_mz(z,'workWx-price',['discounts',5,'isPriceTag',1],[],e,s,gg)
_(o2BB,c6BB)
var h7BB=_n('view')
_rz(z,h7BB,'class',7,e,s,gg)
var o8BB=_v()
_(h7BB,o8BB)
if(_oz(z,8,e,s,gg)){o8BB.wxVkey=1
}
var c9BB=_v()
_(h7BB,c9BB)
if(_oz(z,9,e,s,gg)){c9BB.wxVkey=1
}
o8BB.wxXCkey=1
c9BB.wxXCkey=1
_(o2BB,h7BB)
var o4BB=_v()
_(o2BB,o4BB)
if(_oz(z,10,e,s,gg)){o4BB.wxVkey=1
}
var o0BB=_n('view')
_rz(z,o0BB,'class',11,e,s,gg)
var lACB=_v()
_(o0BB,lACB)
if(_oz(z,12,e,s,gg)){lACB.wxVkey=1
}
var aBCB=_v()
_(o0BB,aBCB)
if(_oz(z,13,e,s,gg)){aBCB.wxVkey=1
}
var tCCB=_v()
_(o0BB,tCCB)
if(_oz(z,14,e,s,gg)){tCCB.wxVkey=1
var eDCB=_mz(z,'workWx-price',['class',15,'friendPrices',1,'productSellPrice',2],[],e,s,gg)
_(tCCB,eDCB)
}
lACB.wxXCkey=1
aBCB.wxXCkey=1
tCCB.wxXCkey=1
tCCB.wxXCkey=3
_(o2BB,o0BB)
var f5BB=_v()
_(o2BB,f5BB)
if(_oz(z,18,e,s,gg)){f5BB.wxVkey=1
var bECB=_mz(z,'estimated-price',['couponPrices',19,'productSellPrice',1],[],e,s,gg)
_(f5BB,bECB)
}
x3BB.wxXCkey=1
o4BB.wxXCkey=1
f5BB.wxXCkey=1
f5BB.wxXCkey=3
_(b1BB,o2BB)
var oFCB=_mz(z,'shopping-button',['bind:add',21,'bind:minus',1,'bind:update',2,'btnCustomizeStyle',3,'btnType',4,'data-cartidx',5,'data-index',6,'data-packageserial',7,'inputDisabled',8,'quantity',9],[],e,s,gg)
_(b1BB,oFCB)
_(r,b1BB)
return r
}
e_[x[70]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
d_[x[71]]["tips"]=function(e,s,r,gg){
var z=gz$gwx8_59()
var b=x[71]+':tips'
r.wxVkey=b
gg.f=$gdc(f_["./subPages/shopping/shoppingcart/cartTips/index.wxml"],"",1)
if(p_[b]){_wl(b,x[71]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,13,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[71]]["tips2"]=function(e,s,r,gg){
var z=gz$gwx8_59()
var b=x[71]+':tips2'
r.wxVkey=b
gg.f=$gdc(f_["./subPages/shopping/shoppingcart/cartTips/index.wxml"],"",1)
if(p_[b]){_wl(b,x[71]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,15,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m58=function(e,s,r,gg){
var z=gz$gwx8_59()
var oHCB=_v()
_(r,oHCB)
if(_oz(z,0,e,s,gg)){oHCB.wxVkey=1
var cJCB=_v()
_(oHCB,cJCB)
if(_oz(z,1,e,s,gg)){cJCB.wxVkey=1
var oLCB=_v()
_(cJCB,oLCB)
var cMCB=_oz(z,3,e,s,gg)
var oNCB=_gd(x[71],cMCB,e_,d_)
if(oNCB){
var lOCB=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oLCB.wxXCkey=3
oNCB(lOCB,lOCB,oLCB,gg)
gg.f=cur_globalf
}
else _w(cMCB,x[71],1,65)
}
else if(_oz(z,4,e,s,gg)){cJCB.wxVkey=2
var aPCB=_v()
_(cJCB,aPCB)
var tQCB=_oz(z,6,e,s,gg)
var eRCB=_gd(x[71],tQCB,e_,d_)
if(eRCB){
var bSCB=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
aPCB.wxXCkey=3
eRCB(bSCB,bSCB,aPCB,gg)
gg.f=cur_globalf
}
else _w(tQCB,x[71],1,140)
}
var hKCB=_v()
_(oHCB,hKCB)
if(_oz(z,7,e,s,gg)){hKCB.wxVkey=1
var oTCB=_v()
_(hKCB,oTCB)
var xUCB=_oz(z,9,e,s,gg)
var oVCB=_gd(x[71],xUCB,e_,d_)
if(oVCB){
var fWCB=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
oTCB.wxXCkey=3
oVCB(fWCB,fWCB,oTCB,gg)
gg.f=cur_globalf
}
else _w(xUCB,x[71],1,213)
}
else if(_oz(z,10,e,s,gg)){hKCB.wxVkey=2
}
cJCB.wxXCkey=1
hKCB.wxXCkey=1
}
var fICB=_v()
_(r,fICB)
if(_oz(z,11,e,s,gg)){fICB.wxVkey=1
}
oHCB.wxXCkey=1
fICB.wxXCkey=1
return r
}
e_[x[71]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx8_60()
var hYCB=_n('page-shell')
_rz(z,hYCB,'height',0,e,s,gg)
var oZCB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var c1CB=_v()
_(oZCB,c1CB)
if(_oz(z,3,e,s,gg)){c1CB.wxVkey=1
}
var o2CB=_v()
_(oZCB,o2CB)
if(_oz(z,4,e,s,gg)){o2CB.wxVkey=1
}
var l3CB=_v()
_(oZCB,l3CB)
if(_oz(z,5,e,s,gg)){l3CB.wxVkey=1
var cBDB=_v()
_(l3CB,cBDB)
var hCDB=function(cEDB,oDDB,oFDB,gg){
var aHDB=_v()
_(oFDB,aHDB)
var tIDB=function(bKDB,eJDB,oLDB,gg){
var oNDB=e_[x[72]].j
_ic(x[73],e_,x[72],bKDB,eJDB,oLDB,gg);
oNDB.pop()
return oLDB
}
aHDB.wxXCkey=2
_2z(z,11,tIDB,cEDB,oDDB,gg,aHDB,'item','index','CartIdx')
return oFDB
}
cBDB.wxXCkey=2
_2z(z,8,hCDB,e,s,gg,cBDB,'sepItem','sepIndex','')
}
var a4CB=_v()
_(oZCB,a4CB)
if(_oz(z,13,e,s,gg)){a4CB.wxVkey=1
var fODB=_mz(z,'scroll-view',['bindscrolltolower',14,'bindscrolltoupper',1,'class',2,'scrollY',3,'style',4],[],e,s,gg)
var hQDB=_v()
_(fODB,hQDB)
var oRDB=function(oTDB,cSDB,lUDB,gg){
var tWDB=_v()
_(lUDB,tWDB)
if(_oz(z,21,oTDB,cSDB,gg)){tWDB.wxVkey=1
var eXDB=_mz(z,'view',['class',22,'hidden',1],[],oTDB,cSDB,gg)
var oZDB=_mz(z,'mp-slideview',['bindbuttontap',24,'buttons',1,'data-cartidx',2,'disable',3],[],oTDB,cSDB,gg)
var x1DB=_n('view')
_rz(z,x1DB,'class',28,oTDB,cSDB,gg)
var o2DB=e_[x[72]].j
var f3DB=_v()
_(x1DB,f3DB)
if(_oz(z,29,oTDB,cSDB,gg)){f3DB.wxVkey=1
}
_ic(x[73],e_,x[72],oTDB,cSDB,x1DB,gg);
f3DB.wxXCkey=1
o2DB.pop()
_(oZDB,x1DB)
_(eXDB,oZDB)
var bYDB=_v()
_(eXDB,bYDB)
if(_oz(z,30,oTDB,cSDB,gg)){bYDB.wxVkey=1
}
bYDB.wxXCkey=1
_(tWDB,eXDB)
}
tWDB.wxXCkey=1
tWDB.wxXCkey=3
return lUDB
}
hQDB.wxXCkey=4
_2z(z,19,oRDB,e,s,gg,hQDB,'item','index','CartIdx')
var cPDB=_v()
_(fODB,cPDB)
if(_oz(z,31,e,s,gg)){cPDB.wxVkey=1
}
cPDB.wxXCkey=1
_(a4CB,fODB)
}
var t5CB=_v()
_(oZCB,t5CB)
if(_oz(z,32,e,s,gg)){t5CB.wxVkey=1
}
var e6CB=_v()
_(oZCB,e6CB)
if(_oz(z,33,e,s,gg)){e6CB.wxVkey=1
var c4DB=_n('view')
_rz(z,c4DB,'class',34,e,s,gg)
var h5DB=_v()
_(c4DB,h5DB)
if(_oz(z,35,e,s,gg)){h5DB.wxVkey=1
}
var o6DB=_mz(z,'products-package',['bind:operateCallback',36,'bindopenAttrs',1,'bindsuccess',2,'isNeadSyncCart',3,'productPackageStyle',4,'template',5],[],e,s,gg)
_(c4DB,o6DB)
h5DB.wxXCkey=1
_(e6CB,c4DB)
}
var b7CB=_v()
_(oZCB,b7CB)
if(_oz(z,42,e,s,gg)){b7CB.wxVkey=1
var c7DB=_mz(z,'attr-common',['attrData',43,'bindcloseAttrMode',1,'buyType',2,'class',3,'fillScreen',4,'hideSideDish',5,'modeType',6,'openType',7,'showAttr',8,'showOperate',9],[],e,s,gg)
_(b7CB,c7DB)
}
var o8CB=_v()
_(oZCB,o8CB)
if(_oz(z,53,e,s,gg)){o8CB.wxVkey=1
var o8DB=_n('view')
_rz(z,o8DB,'class',54,e,s,gg)
var l9DB=_n('cart-tips')
_rz(z,l9DB,'showType',55,e,s,gg)
_(o8DB,l9DB)
var a0DB=_n('view')
_rz(z,a0DB,'class',56,e,s,gg)
var tAEB=_v()
_(a0DB,tAEB)
if(_oz(z,57,e,s,gg)){tAEB.wxVkey=1
var eBEB=_n('view')
_rz(z,eBEB,'class',58,e,s,gg)
var bCEB=_v()
_(eBEB,bCEB)
if(_oz(z,59,e,s,gg)){bCEB.wxVkey=1
}
var oDEB=_v()
_(eBEB,oDEB)
if(_oz(z,60,e,s,gg)){oDEB.wxVkey=1
}
bCEB.wxXCkey=1
oDEB.wxXCkey=1
_(tAEB,eBEB)
}
else{tAEB.wxVkey=2
}
var xEEB=_mz(z,'workWx-price',['height',61,'isShowBtn',1],[],e,s,gg)
_(a0DB,xEEB)
tAEB.wxXCkey=1
_(o8DB,a0DB)
_(o8CB,o8DB)
}
var x9CB=_v()
_(oZCB,x9CB)
if(_oz(z,63,e,s,gg)){x9CB.wxVkey=1
var oFEB=_mz(z,'tab-bar',['bind:checkMustBeOrder',64,'bind:getTabBarTpl',1,'bind:selectChange',2,'bindgetTabBarTplInfo',3,'isShowCart',4,'pageName',5,'selectLabel',6,'selectShow',7,'selectValue',8],[],e,s,gg)
_(x9CB,oFEB)
}
var o0CB=_v()
_(oZCB,o0CB)
if(_oz(z,73,e,s,gg)){o0CB.wxVkey=1
var fGEB=_n('marketing-pops')
_rz(z,fGEB,'pageName',74,e,s,gg)
_(o0CB,fGEB)
}
var fADB=_v()
_(oZCB,fADB)
if(_oz(z,75,e,s,gg)){fADB.wxVkey=1
var cHEB=_mz(z,'table-must-order',['bindopenAttrs',76,'id',1,'isCartChecked',2],[],e,s,gg)
_(fADB,cHEB)
}
var hIEB=_n('work-wxcheck')
_rz(z,hIEB,'id',79,e,s,gg)
_(oZCB,hIEB)
c1CB.wxXCkey=1
o2CB.wxXCkey=1
l3CB.wxXCkey=1
a4CB.wxXCkey=1
a4CB.wxXCkey=3
t5CB.wxXCkey=1
e6CB.wxXCkey=1
e6CB.wxXCkey=3
b7CB.wxXCkey=1
b7CB.wxXCkey=3
o8CB.wxXCkey=1
o8CB.wxXCkey=3
x9CB.wxXCkey=1
x9CB.wxXCkey=3
o0CB.wxXCkey=1
o0CB.wxXCkey=3
fADB.wxXCkey=1
fADB.wxXCkey=3
_(hYCB,oZCB)
_(r,hYCB)
var oJEB=_mz(z,'modal',['id',80,'maskCanClose',1,'style',2],[],e,s,gg)
_(r,oJEB)
var cKEB=_n('splash-screen')
_(r,cKEB)
return r
}
e_[x[72]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[74]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx8_61()
var lMEB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tOEB=_mz(z,'view',['bindtouchend',2,'bindtouchmove',1,'bindtouchstart',2,'bindtransitionend',3,'change:disable',4,'change:duration',5,'change:prop',6,'change:rebounce',7,'change:show',8,'class',9,'disable',10,'duration',11,'prop',12,'rebounce',13,'show',14,'style',15],[],e,s,gg)
var ePEB=_n('slot')
_(tOEB,ePEB)
_(lMEB,tOEB)
var aNEB=_v()
_(lMEB,aNEB)
if(_oz(z,18,e,s,gg)){aNEB.wxVkey=1
}
aNEB.wxXCkey=1
_(r,lMEB)
return r
}
e_[x[74]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[75]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx8_62()
var oREB=_n('page-shell')
_rz(z,oREB,'height',0,e,s,gg)
var xSEB=_v()
_(oREB,xSEB)
if(_oz(z,1,e,s,gg)){xSEB.wxVkey=1
}
xSEB.wxXCkey=1
_(r,oREB)
return r
}
e_[x[75]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[76]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx8_63()
var fUEB=_n('view')
_rz(z,fUEB,'class',0,e,s,gg)
var cVEB=_v()
_(fUEB,cVEB)
if(_oz(z,1,e,s,gg)){cVEB.wxVkey=1
}
var hWEB=_n('view')
_rz(z,hWEB,'class',2,e,s,gg)
var oXEB=_v()
_(hWEB,oXEB)
if(_oz(z,3,e,s,gg)){oXEB.wxVkey=1
}
var cYEB=_v()
_(hWEB,cYEB)
if(_oz(z,4,e,s,gg)){cYEB.wxVkey=1
}
oXEB.wxXCkey=1
cYEB.wxXCkey=1
_(fUEB,hWEB)
cVEB.wxXCkey=1
_(r,fUEB)
var oZEB=_n('splash-screen')
_(r,oZEB)
return r
}
e_[x[76]]={f:m62,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['subPages/shopping/attributeDetails/index.json'] = {"navigationBarTitleText":"选择","usingComponents":{"attr-common":"/pages/components/attrView/attrView","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/attributeDetails/index.wxml'] = [$gwx8, './subPages/shopping/attributeDetails/index.wxml'];else __wxAppCode__['subPages/shopping/attributeDetails/index.wxml'] = $gwx8( './subPages/shopping/attributeDetails/index.wxml' );
		__wxAppCode__['subPages/shopping/combo/combo.json'] = {"navigationBarTitleText":"套餐选择","usingComponents":{"attr-view":"/pages/components/attrView/attrView","detail-footer-btns":"/pages/components/detailFooterBtns/detailFooterBtns","common-share":"/pages/components/commonShare/commonShare","share-button":"/pages/components/share-button/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"},"disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/combo/combo.wxml'] = [$gwx8, './subPages/shopping/combo/combo.wxml'];else __wxAppCode__['subPages/shopping/combo/combo.wxml'] = $gwx8( './subPages/shopping/combo/combo.wxml' );
		__wxAppCode__['subPages/shopping/comment-show/details/index.json'] = {"pureDataPattern":"^_","navigationBarTitleText":"买家秀","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/comment-show/details/index.wxml'] = [$gwx8, './subPages/shopping/comment-show/details/index.wxml'];else __wxAppCode__['subPages/shopping/comment-show/details/index.wxml'] = $gwx8( './subPages/shopping/comment-show/details/index.wxml' );
		__wxAppCode__['subPages/shopping/comment-show/list/index.json'] = {"pureDataPattern":"^_","navigationBarTitleText":"买家秀","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/comment-show/list/index.wxml'] = [$gwx8, './subPages/shopping/comment-show/list/index.wxml'];else __wxAppCode__['subPages/shopping/comment-show/list/index.wxml'] = $gwx8( './subPages/shopping/comment-show/list/index.wxml' );
		__wxAppCode__['subPages/shopping/commentList/index.json'] = {"navigationBarTitleText":"商品评价","usingComponents":{"comment-item":"/pages/components/commentItem/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/commentList/index.wxml'] = [$gwx8, './subPages/shopping/commentList/index.wxml'];else __wxAppCode__['subPages/shopping/commentList/index.wxml'] = $gwx8( './subPages/shopping/commentList/index.wxml' );
		__wxAppCode__['subPages/shopping/courseDetail/index.json'] = {"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"},"navigationBarTitleText":"课程详情"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/courseDetail/index.wxml'] = [$gwx8, './subPages/shopping/courseDetail/index.wxml'];else __wxAppCode__['subPages/shopping/courseDetail/index.wxml'] = $gwx8( './subPages/shopping/courseDetail/index.wxml' );
		__wxAppCode__['subPages/shopping/crossBorderShoppingTerms/index.json'] = {"navigationBarTitleText":"《跨境商品购买须知》","disableScroll":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/crossBorderShoppingTerms/index.wxml'] = [$gwx8, './subPages/shopping/crossBorderShoppingTerms/index.wxml'];else __wxAppCode__['subPages/shopping/crossBorderShoppingTerms/index.wxml'] = $gwx8( './subPages/shopping/crossBorderShoppingTerms/index.wxml' );
		__wxAppCode__['subPages/shopping/customerService/customerService.json'] = {"navigationBarTitleText":"客服","usingComponents":{"marketing-pops":"/pages/components/marketingPops/marketingPops","tab-bar":"/pages/components/tabBar/tabBar","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/customerService/customerService.wxml'] = [$gwx8, './subPages/shopping/customerService/customerService.wxml'];else __wxAppCode__['subPages/shopping/customerService/customerService.wxml'] = $gwx8( './subPages/shopping/customerService/customerService.wxml' );
		__wxAppCode__['subPages/shopping/details/details.json'] = {"navigationBarTitleText":"商品详情","navigationStyle":"custom","usingComponents":{"navigation-bar":"/pages/components/navigation-bar/navigation-bar","attr-view":"/pages/components/attrView/attrView","shop-header":"/pages/components/shopHeader/shopHeader","product-detail":"/pages/components/productDetail/productDetail","product-tags":"/pages/components/productTags/productTags","common-share":"/pages/components/commonShare/commonShare","floating":"/pages/components/floatingWindow/floatingWindow","marketing-pops":"/pages/components/marketingPops/marketingPops","share-reward-alter":"/pages/components/shareRewardAlter/shareRewardAlter","svip-account-tips":"/pages/components/SVIPAccountTips/SVIPAccountTips","detail-footer-btns":"/pages/components/detailFooterBtns/detailFooterBtns","comment-item":"/pages/components/commentItem/index","product-image-swiper":"/pages/components/productImageSwiper/productImageSwiper","product-parameters":"/pages/components/productParameters/productParameters","product-discounts":"/pages/components/productDiscounts/productDiscounts","share-button":"/pages/components/share-button/index","weigh-diff":"/pages/components/widgets/products/weighDiff/index","estimated-price":"/pages/components/widgets/products/estimated-price/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/details/details.wxml'] = [$gwx8, './subPages/shopping/details/details.wxml'];else __wxAppCode__['subPages/shopping/details/details.wxml'] = $gwx8( './subPages/shopping/details/details.wxml' );
		__wxAppCode__['subPages/shopping/externalPay/externalPay.json'] = {"navigationBarTitleText":"支付指引","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/externalPay/externalPay.wxml'] = [$gwx8, './subPages/shopping/externalPay/externalPay.wxml'];else __wxAppCode__['subPages/shopping/externalPay/externalPay.wxml'] = $gwx8( './subPages/shopping/externalPay/externalPay.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/logisticsInfo.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/logisticsInfo.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/logisticsInfo.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/logisticsInfo.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/logisticsInfo.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/bargainOrder.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/bargainOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/bargainOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/bargainOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/bargainOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/blindOrder.json'] = {"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"},"component":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/blindOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/couponOrder.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/couponOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/couponOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/couponOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/couponOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/groupOrder.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/groupOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/groupOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/groupOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/groupOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/normalOrder.json'] = {"component":true,"usingComponents":{"changeStoreConfirm":"/pages/components/changeStoreConfirm/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/normalOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/normalOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/normalOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/normalOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/periodicOrder.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/periodicOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/periodicOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/periodicOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/periodicOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/pointOrder.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/pointOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderItems/presaleOrder.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/presaleOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderItems/presaleOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderItems/presaleOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderItems/presaleOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/component/orderState.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/component/orderState.wxml'] = [$gwx8, './subPages/shopping/orderhistory/component/orderState.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/component/orderState.wxml'] = $gwx8( './subPages/shopping/orderhistory/component/orderState.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/couponOrder.json'] = {"navigationBarTitleText":"订单详情","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/couponOrder.wxml'] = [$gwx8, './subPages/shopping/orderhistory/couponOrder.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/couponOrder.wxml'] = $gwx8( './subPages/shopping/orderhistory/couponOrder.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.json'] = {"navigationBarTitleText":"物流信息","usingComponents":{"logisticsInfo":"../component/logisticsInfo","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.wxml'] = [$gwx8, './subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.wxml'] = $gwx8( './subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/order.json'] = {"navigationBarTitleText":"订单详情","usingComponents":{"payMethods":"/pages/components/payMethods/index","orderStateNav":"./component/orderState","logisticsInfo":"./component/logisticsInfo","floating":"/pages/components/floatingWindow/floatingWindow","buyAgain":"/pages/components/buyAgain/buyAgain","confirm":"/pages/components/confirm/confirm","fission-coupon":"/pages/components/fissionCouponEntrance/index","qrcode-module":"/pages/components/payments/qrcodeModule/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/order.wxml'] = [$gwx8, './subPages/shopping/orderhistory/order.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/order.wxml'] = $gwx8( './subPages/shopping/orderhistory/order.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/orderByDate.json'] = {"navigationBarTitleText":"我的订单","usingComponents":{"payMethods":"/pages/components/payMethods/index","marketing-pops":"/pages/components/marketingPops/marketingPops","tab-bar":"/pages/components/tabBar/tabBar","buyAgain":"/pages/components/buyAgain/buyAgain","confirm":"/pages/components/confirm/confirm","normal-order":"./component/orderItems/normalOrder","presale-order":"./component/orderItems/presaleOrder","group-order":"./component/orderItems/groupOrder","bargain-order":"./component/orderItems/bargainOrder","point-order":"./component/orderItems/pointOrder","blind-order":"./component/orderItems/blindOrder","periodic-order":"./component/orderItems/periodicOrder","popup":"/pages/components/vant/popup/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/orderByDate.wxml'] = [$gwx8, './subPages/shopping/orderhistory/orderByDate.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/orderByDate.wxml'] = $gwx8( './subPages/shopping/orderhistory/orderByDate.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/orderhistory.json'] = {"navigationBarTitleText":"我的订单","usingComponents":{"payMethods":"/pages/components/payMethods/index","marketing-pops":"/pages/components/marketingPops/marketingPops","tab-bar":"/pages/components/tabBar/tabBar","buyAgain":"/pages/components/buyAgain/buyAgain","confirm":"/pages/components/confirm/confirm","normal-order":"./component/orderItems/normalOrder","presale-order":"./component/orderItems/presaleOrder","group-order":"./component/orderItems/groupOrder","bargain-order":"./component/orderItems/bargainOrder","point-order":"./component/orderItems/pointOrder","blind-order":"./component/orderItems/blindOrder","coupon-order":"./component/orderItems/couponOrder","periodic-order":"./component/orderItems/periodicOrder","Selector":"/pages/components/select/select","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/orderhistory.wxml'] = [$gwx8, './subPages/shopping/orderhistory/orderhistory.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/orderhistory.wxml'] = $gwx8( './subPages/shopping/orderhistory/orderhistory.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/supplier/order.json'] = {"navigationBarTitleText":"订单详情","usingComponents":{"payMethods":"/pages/components/payMethods/index","logistics-info":"../component/logisticsInfo","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/supplier/order.wxml'] = [$gwx8, './subPages/shopping/orderhistory/supplier/order.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/supplier/order.wxml'] = $gwx8( './subPages/shopping/orderhistory/supplier/order.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/supplier/orderByDate.json'] = {"navigationBarTitleText":"我的订单","usingComponents":{"payMethods":"/pages/components/payMethods/index","tab-bar":"/pages/components/tabBar/tabBar","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/supplier/orderByDate.wxml'] = [$gwx8, './subPages/shopping/orderhistory/supplier/orderByDate.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/supplier/orderByDate.wxml'] = $gwx8( './subPages/shopping/orderhistory/supplier/orderByDate.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/supplier/orderConfirm.json'] = {"navigationBarTitleText":"确认进货","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/supplier/orderConfirm.wxml'] = [$gwx8, './subPages/shopping/orderhistory/supplier/orderConfirm.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/supplier/orderConfirm.wxml'] = $gwx8( './subPages/shopping/orderhistory/supplier/orderConfirm.wxml' );
		__wxAppCode__['subPages/shopping/orderhistory/supplier/orderhistory.json'] = {"navigationBarTitleText":"我的订单","usingComponents":{"tab-bar":"/pages/components/tabBar/tabBar","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/orderhistory/supplier/orderhistory.wxml'] = [$gwx8, './subPages/shopping/orderhistory/supplier/orderhistory.wxml'];else __wxAppCode__['subPages/shopping/orderhistory/supplier/orderhistory.wxml'] = $gwx8( './subPages/shopping/orderhistory/supplier/orderhistory.wxml' );
		__wxAppCode__['subPages/shopping/partPacked/partPacked.json'] = {"navigationBarTitleText":"外带打包","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/partPacked/partPacked.wxml'] = [$gwx8, './subPages/shopping/partPacked/partPacked.wxml'];else __wxAppCode__['subPages/shopping/partPacked/partPacked.wxml'] = $gwx8( './subPages/shopping/partPacked/partPacked.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/footerMessages/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/footerMessages/index.wxml'] = [$gwx8, './subPages/shopping/placeorder/footerMessages/index.wxml'];else __wxAppCode__['subPages/shopping/placeorder/footerMessages/index.wxml'] = $gwx8( './subPages/shopping/placeorder/footerMessages/index.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/loginAlter/loginAlter.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/loginAlter/loginAlter.wxml'] = [$gwx8, './subPages/shopping/placeorder/loginAlter/loginAlter.wxml'];else __wxAppCode__['subPages/shopping/placeorder/loginAlter/loginAlter.wxml'] = $gwx8( './subPages/shopping/placeorder/loginAlter/loginAlter.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/newCustomerGift/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/newCustomerGift/index.wxml'] = [$gwx8, './subPages/shopping/placeorder/newCustomerGift/index.wxml'];else __wxAppCode__['subPages/shopping/placeorder/newCustomerGift/index.wxml'] = $gwx8( './subPages/shopping/placeorder/newCustomerGift/index.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/packageOptional/index.json'] = {"component":true,"usingComponents":{"modal":"/pages/components/modal/modal","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/packageOptional/index.wxml'] = [$gwx8, './subPages/shopping/placeorder/packageOptional/index.wxml'];else __wxAppCode__['subPages/shopping/placeorder/packageOptional/index.wxml'] = $gwx8( './subPages/shopping/placeorder/packageOptional/index.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/payment.json'] = {"navigationBarTitleText":"确认付款","disableScroll":true,"usingComponents":{"time-picker":"/pages/components/payments/timePicker/timePicker","modal":"/pages/components/modal/modal","svip-account-tips":"/pages/components/SVIPAccountTips/SVIPAccountTips","recommendNew":"./recommendNew/index","tea-queuing":"/pages/components/teaQueuing/index","buy-limit-popup":"/pages/components/buylimitPopup/buylimitPopup","password-check":"/pages/components/passwordCheck/passwordCheck","login-alter":"./loginAlter/loginAlter","line-txt-title":"/pages/components/widgets/textAndImages/lineTxtTitle","paymethods":"./paymethodItems/index","shop-confirm-alter":"/pages/components/payments/alterShopTips/index","package-optional":"./packageOptional/index","newCustomerGift":"./newCustomerGift/index","footerMessages":"./footerMessages/index","gift-card":"/pages/components/widgets/products/giftCard","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/payment.wxml'] = [$gwx8, './subPages/shopping/placeorder/payment.wxml'];else __wxAppCode__['subPages/shopping/placeorder/payment.wxml'] = $gwx8( './subPages/shopping/placeorder/payment.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/paymethodItems/index.json'] = {"component":true,"usingComponents":{"modal":"/pages/components/modal/modal","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/paymethodItems/index.wxml'] = [$gwx8, './subPages/shopping/placeorder/paymethodItems/index.wxml'];else __wxAppCode__['subPages/shopping/placeorder/paymethodItems/index.wxml'] = $gwx8( './subPages/shopping/placeorder/paymethodItems/index.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/recommendList/recommendList.json'] = {"component":true,"usingComponents":{"common-attr":"/pages/components/commonAttrSel/commonAttrSel","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/recommendList/recommendList.wxml'] = [$gwx8, './subPages/shopping/placeorder/recommendList/recommendList.wxml'];else __wxAppCode__['subPages/shopping/placeorder/recommendList/recommendList.wxml'] = $gwx8( './subPages/shopping/placeorder/recommendList/recommendList.wxml' );
		__wxAppCode__['subPages/shopping/placeorder/recommendNew/index.json'] = {"component":true,"usingComponents":{"attr-view":"/pages/components/attrView/attrView","shopping-button":"/pages/components/widgets/products/shopping-button/index","recommend-list":"../recommendList/recommendList","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/placeorder/recommendNew/index.wxml'] = [$gwx8, './subPages/shopping/placeorder/recommendNew/index.wxml'];else __wxAppCode__['subPages/shopping/placeorder/recommendNew/index.wxml'] = $gwx8( './subPages/shopping/placeorder/recommendNew/index.wxml' );
		__wxAppCode__['subPages/shopping/receipt/receipt.json'] = {"navigationBarTitleText":"下单成功","usingComponents":{"fission-coupon":"/pages/components/fissionCouponEntrance/index","order-marketing-reward":"/pages/components/orderMarketingReward/index","marketing-pops":"/pages/components/marketingPops/marketingPops","qrcode-module":"/pages/components/payments/qrcodeModule/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/receipt/receipt.wxml'] = [$gwx8, './subPages/shopping/receipt/receipt.wxml'];else __wxAppCode__['subPages/shopping/receipt/receipt.wxml'] = $gwx8( './subPages/shopping/receipt/receipt.wxml' );
		__wxAppCode__['subPages/shopping/selfPickingSelection/selfPickingSelection.json'] = {"navigationBarTitleText":"自取网点","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/selfPickingSelection/selfPickingSelection.wxml'] = [$gwx8, './subPages/shopping/selfPickingSelection/selfPickingSelection.wxml'];else __wxAppCode__['subPages/shopping/selfPickingSelection/selfPickingSelection.wxml'] = $gwx8( './subPages/shopping/selfPickingSelection/selfPickingSelection.wxml' );
		__wxAppCode__['subPages/shopping/selfSelectedStores/selfSelectedStores.json'] = {"navigationBarTitleText":"门店列表","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/selfSelectedStores/selfSelectedStores.wxml'] = [$gwx8, './subPages/shopping/selfSelectedStores/selfSelectedStores.wxml'];else __wxAppCode__['subPages/shopping/selfSelectedStores/selfSelectedStores.wxml'] = $gwx8( './subPages/shopping/selfSelectedStores/selfSelectedStores.wxml' );
		__wxAppCode__['subPages/shopping/share/share.json'] = {"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/share/share.wxml'] = [$gwx8, './subPages/shopping/share/share.wxml'];else __wxAppCode__['subPages/shopping/share/share.wxml'] = $gwx8( './subPages/shopping/share/share.wxml' );
		__wxAppCode__['subPages/shopping/shopping/comm/serviceMode/index.json'] = {"component":true,"usingComponents":{"tea-queuing":"/pages/components/teaQueuing/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/shopping/comm/serviceMode/index.wxml'] = [$gwx8, './subPages/shopping/shopping/comm/serviceMode/index.wxml'];else __wxAppCode__['subPages/shopping/shopping/comm/serviceMode/index.wxml'] = $gwx8( './subPages/shopping/shopping/comm/serviceMode/index.wxml' );
		__wxAppCode__['subPages/shopping/shopping/fast.json'] = {"navigationBarTitleText":"网上商城","usingComponents":{"attr-common":"/pages/components/attrView/attrView","tab-bar":"/pages/components/tabBar/tabBar","service-mode":"./comm/serviceMode/index","shop-header":"/pages/components/shopHeader/shopHeader","top-category":"/pages/components/categories/topCategory","group-sargain-seckill":"/pages/components/widgets/promotions/groupBargainSeckill","coupons":"/pages/components/widgets/promotions/coupons","marketing-pops":"/pages/components/marketingPops/marketingPops","check-in":"/pages/components/widgets/promotions/checkin","icon-nav":"/pages/components/widgets/navigation/iconCategory","search":"/pages/components/widgets/navigation/search","pass-card":"/pages/components/widgets/products/passCard","gift-card":"/pages/components/widgets/products/giftCard","products-package":"/pages/components/widgets/products/productsPackage","swipers-tpl":"/pages/components/widgets/textAndImages/swipers","store-discounts":"/pages/components/storeDiscounts/storeDiscounts","line-text-title":"/pages/components/widgets/textAndImages/lineTxtTitle","add-on-item":"/pages/components/widgets/textAndImages/addOnItem","floating":"/pages/components/floatingWindow/floatingWindow","popup-coursebuy":"/pages/components/popup-coursebuy/index","shopping-button-animation":"/pages/components/widgets/products/shopping-button-animation/index","wxwork-group":"/pages/components/widgets/navigation/wxwork-group/index","periodicAttr":"/pages/components/widgets/promotions/periodic/periodicAttrView","video-play":"/pages/components/widgets/textAndImages/videoPlayItem","event-for-new":"/pages/components/widgets/promotions/eventForNew/eventForNew","tags-product":"/pages/components/widgets/products/tagsProduct/index","table-must-order":"../../scanCodeOrder/common/tableMustOrder/index","third-party-coupon":"/pages/components/widgets/promotions/thirdPartyCoupon/index","one-more-order":"/subPages/asyncComponents/oneMoreOrder/index","hot-sale-products":"/pages/components/widgets/products/hot-sale/index","work-wxcheck":"/pages/components/workWxCheck/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"},"componentPlaceholder":{"table-must-order":"view","one-more-order":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/shopping/fast.wxml'] = [$gwx8, './subPages/shopping/shopping/fast.wxml'];else __wxAppCode__['subPages/shopping/shopping/fast.wxml'] = $gwx8( './subPages/shopping/shopping/fast.wxml' );
		__wxAppCode__['subPages/shopping/shoppingcart/cartTips/index.json'] = {"component":true,"usingComponents":{"tea-queuing":"/pages/components/teaQueuing/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/shoppingcart/cartTips/index.wxml'] = [$gwx8, './subPages/shopping/shoppingcart/cartTips/index.wxml'];else __wxAppCode__['subPages/shopping/shoppingcart/cartTips/index.wxml'] = $gwx8( './subPages/shopping/shoppingcart/cartTips/index.wxml' );
		__wxAppCode__['subPages/shopping/shoppingcart/shoppingcart.json'] = {"navigationBarTitleText":"购物车","usingComponents":{"marketing-pops":"/pages/components/marketingPops/marketingPops","tab-bar":"/pages/components/tabBar/tabBar","modal":"/pages/components/modal/modal","mp-slideview":"./slideview/slideview","attr-common":"/pages/components/attrView/attrView","products-package":"/pages/components/widgets/products/productsPackage","shopping-button":"/pages/components/widgets/products/shopping-button/index","table-must-order":"/subPages/scanCodeOrder/common/tableMustOrder/index","estimated-price":"/pages/components/widgets/products/estimated-price/index","cart-tips":"./cartTips/index","workWx-price":"/pages/components/widgets/products/workwx-price/index","work-wxcheck":"/pages/components/workWxCheck/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"},"componentPlaceholder":{"table-must-order":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/shoppingcart/shoppingcart.wxml'] = [$gwx8, './subPages/shopping/shoppingcart/shoppingcart.wxml'];else __wxAppCode__['subPages/shopping/shoppingcart/shoppingcart.wxml'] = $gwx8( './subPages/shopping/shoppingcart/shoppingcart.wxml' );
		__wxAppCode__['subPages/shopping/shoppingcart/slideview/slideview.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/shoppingcart/slideview/slideview.wxml'] = [$gwx8, './subPages/shopping/shoppingcart/slideview/slideview.wxml'];else __wxAppCode__['subPages/shopping/shoppingcart/slideview/slideview.wxml'] = $gwx8( './subPages/shopping/shoppingcart/slideview/slideview.wxml' );
		__wxAppCode__['subPages/shopping/storeDisplays/storeDisplays.json'] = {"navigationBarTitleText":"门店形象","usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/storeDisplays/storeDisplays.wxml'] = [$gwx8, './subPages/shopping/storeDisplays/storeDisplays.wxml'];else __wxAppCode__['subPages/shopping/storeDisplays/storeDisplays.wxml'] = $gwx8( './subPages/shopping/storeDisplays/storeDisplays.wxml' );
		__wxAppCode__['subPages/shopping/uploadID/uploadID.json'] = {"navigationBarTitleText":"身份证上传","disableScroll":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/shopping/uploadID/uploadID.wxml'] = [$gwx8, './subPages/shopping/uploadID/uploadID.wxml'];else __wxAppCode__['subPages/shopping/uploadID/uploadID.wxml'] = $gwx8( './subPages/shopping/uploadID/uploadID.wxml' );
	
	define("subPages/shopping/orderhistory/component/orderFunc.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=getApp();function e(e,o){return new Promise((function(n,s){o!=t.storeId()?t.authRequest("wxapi/product/FindCurrentStoreProductId",{currentStoreId:t.storeId(),storeId:o,productId:e},(function(t){t.successed&&t.result.productId?n(t.result.productId):s()})):s(e)}))}exports.default=function(o,n,s){t.getGlobalByKey("_isHeadMode")?s?e(o,n).then((function(t){wx.navigateTo({url:"/subPages/shopping/details/details?productid=".concat(t)})}),(function(t){wx.showToast({title:"商品暂不可购买",icon:"none"})})):wx.navigateTo({url:"/subPages/shopping/details/details?productid=".concat(o)}):e(o,n).then((function(t){wx.navigateTo({url:"/subPages/shopping/details/details?productid=".concat(t)})}),(function(t){wx.navigateTo({url:"/subPages/shopping/details/details?storeid=".concat(n,"&productid=").concat(o)})}))}; 
 			}); 
		define("subPages/shopping/placeorder/footerMessages/notice.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.payViewFootMessageNotifications=void 0;var e;exports.payViewFootMessageNotifications=(e=[],{add:function(o){-1===e.indexOf(o)&&e.push(o)},remove:function(o){-1!==e.indexOf(o)&&e.splice(e.indexOf(o),1)},notify:function(o){e.forEach((function(e){e(o)}))}}); 
 			}); 
		define("subPages/shopping/placeorder/recommendList/recommendService.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e,i=require("../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),s=getApp(),r=function(t){this.initConfig(t)};r.prototype={initConfig:function(e){this.config=Object.assign({},t,e),this.items=[],this.eventHandlers=[],this.needSync=!0,this.loaded=!1},setCartKey:function(t,e){this.cartKey=t,this.cartType=e},removeCartKey:function(){delete this.cartKey,delete this.cartType},loadOnce:function(t){this.loaded?(this.notify("reload"),t&&t()):this.doLoad(t)},load:function(t){this.needSync?this.doLoad(t):(this.notify("reload"),t&&t())},doLoad:function(t){var e=this;e.loaded=!0,this.syncCart((function(){e.notify("reload"),t&&t()}))},subscribe:function(t){this.eventHandlers.indexOf(t)<0&&this.eventHandlers.push(t)},unsubscribe:function(t){var e=this.eventHandlers.indexOf(t);e>=0&&this.eventHandlers.splice(e,1)},notify:function(t,e){this.eventHandlers.forEach((function(i){i(this,t,e)}),this)},_add:function(t,e,i,n,s){var r=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{},o=arguments.length>6?arguments[6]:void 0;n||(n=[]);var c={ProductId:t,ProductName:e,SellPrice:i,ProductNum:1,CartItemAttributes:n,Specifications:s,Stock:r.stock||0,IgnoreStock:r.ignoreStock||!1};return c.CartIdx=this.items.length,c.ItemTotal=this.calculatePrice(c),o&&(c=Object.assign(o,c)),this.items.push(c),this.needSync=!0,c},calculatePrice:function(t){var e=t.SellPrice;for(var i in t.CartItemAttributes){var n=t.CartItemAttributes[i],s=parseFloat(n.attributeValue);s&&s>0&&(e+=s)}return(e*t.ProductNum).toFixed(2)},_updateNum:function(t,e){e<0&&(e=0),t&&t.ProductNum!=e&&(t.ProductNum=e,t.ItemTotal=this.calculatePrice(t),this.needSync=!0)},_remove:function(t){for(var e=this.items.length;e--;)this.items[e]===t&&(this.items.splice(e,1),this.needSync=!0)},removeById:function(t,e,i){var n=this.findItemsById(t);for(var s in n){var r=n[s];r.ProductNum>0&&(r.ProductNum=0,this.needSync=!0)}e||this.syncCart(i,!1)},find:function(t,e){if(!t)return this.items;for(var i=[],n=0;n<this.items.length;n++){var s=this.items[n];if(s.ProductId==t){var r=!0;if(e.map((function(t){t.sameAttr=!1})),e&&e.length>0&&s.CartItemAttributes&&s.CartItemAttributes.length==e.length)for(var o=0;o<e.length;o++)for(var c=0;c<s.CartItemAttributes.length;c++)e[o].txtproductAttributeUid==s.CartItemAttributes[c].txtproductAttributeUid&&(e[o].sameAttr=!0);e.map((function(t){t.sameAttr||(r=!1)})),r&&i.push(s)}}return i},findItemsById:function(t){for(var e=[],i=0;i<this.items.length;i++){var n=this.items[i];n.ProductId==t&&n.ProductNum&&n.ProductNum>0&&e.push(n)}return e},addCombo:function(t,e,i){var n=this._addCombo(t);return e?i&&i():this.syncCart(i,!1),this.notify("add",n),n},_addCombo:function(t){var e=this;return t||(t=[]),t.map((function(t){e.items.push(t)})),this.needSync=!0,t},add:function(t,e,i,n,s,r,o){var c=arguments.length>7&&void 0!==arguments[7]?arguments[7]:{},a=arguments.length>8?arguments[8]:void 0,u=this.find(t,n),d={},h=0!==u.length?u[0].ProductNum:0,l=this.resolveStock({source:{ProductNum:h,Stock:c.stock,IgnoreStock:c.ignoreStock}}),m=l.status;if("rejected"!==m)return 0!=u.length?(u.map((function(t){t.PackageSerial||(d=t)})),0!=Object.keys(d).length?this._updateNum(d,d.ProductNum+1):d=this._add(t,e,i,n,o,c={},a)):d=this._add(t,e,i,n,o,c={},a),s?r&&r():this.syncCart(r,!1),this.notify("add",d),d;c&&"function"==typeof c.rejectCb&&c.rejectCb()},addWithNum:function(t,e,i,n,s,r,o,c){var a=arguments.length>8&&void 0!==arguments[8]?arguments[8]:{},u=arguments.length>9?arguments[9]:void 0,d=this.find(t,s),h={},l=0!==d.length?d[0].ProductNum+e:e,m=this.resolveStock({source:{ProductNum:l-1,Stock:a.stock,IgnoreStock:a.ignoreStock}}),f=m.status;if("rejected"!==f)return 0!=d.length?(d.map((function(t){t.PackageSerial||(h=t)})),0!=Object.keys(h).length?this._updateNum(h,h.ProductNum+e):(h=this._add(t,i,n,s,c,a,u),this._updateNum(h,e))):(h=this._add(t,i,n,s,c,a,u),this._updateNum(h,e)),r?o&&o():this.syncCart(o,!1),this.notify("add",h),h;a&&"function"==typeof a.rejectCb&&a.rejectCb()},addByCartIdx:function(t,e){var i=this.items[t];if("rejected"!==this.resolveStock({product:i}).status)return i&&this._updateNum(i,i.ProductNum+1),this.syncCart(e,!1),i;e()},findByFrontBarcode:function(t){var e=t.value,i=-1!=e.indexOf("-")?e.split("-")[0]:e,n=[];return this.items.forEach((function(s){var r=s.Barcode||s.barcode,o=-1!=r.indexOf("-")?r.split("-")[0]:r,c=s.attribute5||s.Attribute5,a=s.attribute8||s.Attribute8;t.clothes&&(a&&1==a&&e==c||i==o)&&n.push(s),t.spu&&e==c&&n.push(s),t.normal&&i==o&&n.push(s),t.noSeries&&e==s.ProductId&&n.push(s)})),n},findByIdx:function(t){return this.items[t]},minus:function(t,e,i){var n=this.find(t);return n&&n.ProductNum>0&&(this._updateNum(n,n.ProductNum-1),e||this.syncCart(i,!1),this.notify("minus",n)),n},minusByCartIdx:function(t,e){var i=this.items[t];return i&&this._updateNum(i,i.ProductNum-1),this.syncCart(e,!1),i},minusByCartIdxWithNum:function(t,e,i,n){var s=this.findByIdx(t);return console.log(s),s&&null==s.PackageSerial&&s.ProductNum>0&&(s.ProductNum>e?this._updateNum(s,s.ProductNum-e):this._updateNum(s,0),i?this.syncCart(n,!1):n&&n(),this.notify("minus",s,t)),s},minusPackage:function(t,e){return this.items=this.items.filter((function(e){if(e.PackageSerial!=t)return e})),this.syncCart(e,!1,!0),this.items},checkedByCartIdx:function(t,e){this.items[t].Checked=e},resolveStock:function(t){var e=t.isTips,i=void 0===e||e,n=t.product,r=t.source,o=Object.assign({},n,r),c=o.ProductNum,a=o.Stock,u=o.IgnoreStock,d=!1;return s.getStoreInfo((function(t){d=t.allowStockBelowZero})),!0===d||!0===u?{status:"pending"}:c>=a?(!0===i&&wx.showModal({title:"",content:"库存不足，现有库存：".concat(a),showCancel:!1}),{status:"rejected",stock:a}):{status:"resloved",stock:a}},update:function(t,e,i,n,s,r,o){var c=this.find(t);c||(c=this._add(t,i,n,o)),this._updateNum(c,e),s||(this.syncCart(r,!1),this.notify("update",c))},clear:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.items=[],e?(this.needSync=!0,this.syncCart(t,!1),this.notify("reload")):(this.needSync=!1,this.syncCart(t,!1,!1))},summary:function(){for(var t,e=0,i=0,n=0;n<this.items.length;n++)i+=(t=this.items[n]).ProductNum,e=t.ItemTotal?parseFloat(t.ItemTotal)+e:parseFloat(this.calculatePrice(t))+e;return{amount:e=e.toFixed(2),quantity:i}},syncCart:function(t,e,i){var n=this,r=!(arguments.length>3&&void 0!==arguments[3])||arguments[3],o=this;if(o.needSync||i){void 0===e&&(e=!0);var c=JSON.stringify(this.items);o.needSync=!1;var a={storeId:s.storeId(),isMerge:e,shopcartItems:c};(this.cartKey||this.cartType)&&(a.cartKey=this.cartKey,a.cartType=this.cartType),s.authRequest(o.config.syncUrl,a,(function(e){if(e&&e.Success){o.items=JSON.parse(e.Result);for(var i=e.InvalidBasketItems||[],s=0;s<o.items.length;s++){var c=o.items[s];c.CartIdx=s,c.ItemTotal=n.calculatePrice(c)}o.message=e.Message,o.message&&r&&wx.showModal({content:o.message,showCancel:!1,confirmColor:"#5a5a5a",success:function(t){}}),t&&t(o.items,o.message,i)}else o.needSync=!0,t&&t(!1)}),(function(e){o.needSync=!0,t&&t(!1),s.showError(e.message)}),null)}else t&&t(o.items)},checkout:function(t,e,i,n){var r=this,o=JSON.stringify(this.items);r.needSync=!1,s.authRequest(r.config.checkoutUrl,{storeId:s.storeId(),isMerge:!0,shopcartItems:o,storeMode:s.storeMode(),storeModeValue:s.storeModeValue(),storeMember:s.storeMember(),couponUid:e,address:i,checkPayMethod:n,includeRecommend:!0},(function(e){e.successed?t&&t(e):(s.showError(e.message),r.needSync=!0,t&&t(!1))}),(function(e){s.showError(e.message),r.needSync=!0,t&&t(!1)}),null)},balance:function(){var t=this;return t.needSync=!0,new Promise((function(e,s){t.syncCart((function(t,r,o){if(0===o.length)e();else{var c,a=[],u=[],d="",h="",l=n(o.entries());try{for(l.s();!(c=l.n()).done;){var m=i(c.value,2),f=(m[0],m[1]),y=f.ProductName,v=f.Stock;!0===f.IsOutStock?a.push("".concat(y,"(库存：").concat(v,")")):u.push(y)}}catch(t){l.e(t)}finally{l.f()}0!==a.length&&(d="以下商品库存不足：".concat(a.join("、"))),0!==u.length&&(h="以下商品不可购买：".concat(u.join("、")));var p="".concat(d,"；\r\n").concat(h);wx.showModal({title:"",content:p,showCancel:!1,success:function(t){t.confirm&&s()}})}}),!0,!0,!1)}))}},t={syncUrl:"wxapi/shopcart/syncshopcart",checkoutUrl:"wxapi/shopcart/checkout"};module.exports={initCartService:function(t){return null==e&&(e=new r(t)),e}}; 
 			}); 
		define("subPages/shopping/shoppingcart/_supplier.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../modules/services/cartService.js"),t=require("../../../modules/store/theme-style.js").themeStyleStore,a=e.initCartService();module.exports={data:{isBatchEditing:!1,allSelected:!0,selectLabel:"全选"},switchBatchEditing:function(){var e;if(4==(null===(e=this.data.tabbarTpl)||void 0===e?void 0:e.layoutType)||t.get("isLuxuryStyle"));else{var i=!this.data.isBatchEditing;this.setData({isBatchEditing:i})}var c=this.data.cartItems;c.forEach((function(e){e.selected=!0}));this.setData({cartItems:c,allSelected:!0,selectLabel:"全选"}),a.items.forEach((function(e){e.excluded=null})),this.updateSummary()},batchDelete:function(){var e=this,t=this.data.cartItems;0!=t.filter((function(e){return e.selected})).length?(wx.showLoading(),t.forEach((function(e){if(e.selected)if(e.packageSerial)a.items.forEach((function(t){t.PackageSerial==e.packageSerial&&(t.ProductNum=0,t.PackageNum=0)}));else{var t=a.findByIdx(e.CartIdx);t&&(t.ProductNum=0)}})),a.isChange=!0,a.needSync=!0,a.items.forEach((function(e){e.excluded=!0})),a.syncCart((function(){e.refreshCartData(wx.hideLoading),e.updateSummary()}),!1)):wx.showModal({title:"提示",content:"请选择商品",showCancel:!1})},selectCartItem:function(e){var t=e.currentTarget.dataset,i=t.cartidx,c=t.packageserial,l=this.data.cartItems,r=0;l.forEach((function(e){if(c||i!=e.CartIdx)c&&c==e.packageSerial&&(e.selected=!e.selected,a.items.forEach((function(t){console.log(t.PackageSerial==e.packageSerial,t.PackageSerial,e.packageSerial),t.PackageSerial==e.packageSerial&&(console.log(t,t.excluded,e.selected),t.excluded=!e.selected)})));else{e.selected=!e.selected;var t=a.findByIdx(e.CartIdx);t&&(t.excluded=!e.selected)}e.selected&&r++})),this.updateSummary();var s=!l.some((function(e){return!e.selected}));this.setData({cartItems:l,allSelected:s,selectLabel:s?"全选":"已选 (".concat(r,")")}),this.data.isSeperatOrder&&this.checkeSeperatCarts(l)},updateSummary:function(){if(this.data.isShowTabBar)a.notify("reload");else{var e=a.summary(),t=e.amount,i=e.quantity;e.discountedPrice;this.setData({totalInCart:i,totalPrice:Number(t).toFixed(2)})}},bindSelectAll:function(){var e=this.data.cartItems,t=!this.data.allSelected;e.forEach((function(e){e.selected=t,e.excluded=!t||null})),this.setData({cartItems:e,allSelected:t,selectLabel:"全选"}),a.items.forEach((function(e){e.excluded=!t||null,console.log(e.excluded)})),this.updateSummary()},onClickDelete:function(e){},slideButtonTap:function(e){var t=this;console.log("slide button tap",e.detail);var i=e.detail.data,c=i.cartidx,l=i.packageSerial;if(null!=c){wx.showLoading();var r=a.findByIdx(c);if(!r)return void wx.hideLoading();console.log(c),a.minusByCartIdx(c,(function(){t.refreshCartData(wx.hideLoading)}),!1,r.ProductNum)}else null!=l&&(wx.showLoading(),a.minusPackage(l,(function(){t.refreshCartData(wx.hideLoading)})))}}; 
 			}); 
		__wxRoute = 'subPages/shopping/orderhistory/component/logisticsInfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/logisticsInfo.js';	define("subPages/shopping/orderhistory/component/logisticsInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/defineProperty"),e=getApp(),s=require("../../../../modules/store/theme.js").getThemeButtonIcon,a=require("../../../../modules/weui/weui.js");Component({properties:{shipInfos:Object,defaultOpen:Boolean,haveList:Boolean},data:{showMore:!1,activeIndex:0,cashData:{},showInfo:{list:[]},showError:!1,defaultIcon:{},logisticsCompanyOBj:{YTO:"圆通速递",ZTO:"中通快递",EMS:"邮政速递",SF:"顺丰速运",STO:"申通快递",YUNDA:"韵达快递",DB:"德邦快递",BEST:"百世快递",TTK:"天天快递",HUAYU:"华宇物流",OTHER:"其它"}},lifetimes:{attached:function(){if(this.setData({currencySymbol:e.getCurrencySymbol(),buttonIcon:s()}),this.data.haveList){var t={};this.data.shipInfos.forEach((function(e){t[e.shipmentId]=e})),this.setData({cashData:t,showInfo:this.data.shipInfos[0],showError:!this.data.shipInfos[0].deliverystatus})}else this.data.shipInfos[0]&&this.getshipmentInfoRequest(this.data.shipInfos[0].shipmentId)}},methods:{setClipborad:function(t){var e=t.currentTarget.dataset.number;e&&wx.setClipboardData({data:e,success:function(){wx.showToast({title:"成功复制到剪贴板"})},fail:function(){wx.showToast({icon:"none",title:"复制到剪贴板失败"})}})},tabChange:function(t){var e=this.data,s=e.activeIndex,a=e.shipInfos,o=t.currentTarget.dataset.index;s!=o&&(this.setData({activeIndex:o}),this.getshipmentInfoRequest(a[o].shipmentId))},shipmentShowMore:function(){var t=this.data.showMore;this.setData({showMore:!t})},getshipmentInfoRequest:function(s){var o=this;return new Promise((function(n,i){var r=o.data.cashData;if(r[s])return o.setData({showInfo:r[s],showError:o.data.haveList&&!r[s].deliverystatus}),void n(r[s]);var h={shipmentId:s};a.showLoading(),e.authRequest("wxapi/order/ExpressInfo",h,(function(e){if(e.successed){var n=e.result,i="cashData[".concat(s,"]");o.triggerEvent("isExpressFn"),o.setData(t(t({showInfo:n},i,n),"showError",!1))}else a.showError(e.message||"获取物流信息错误！"),o.setData({showError:!0,showMore:!0})}),(function(t){a.showError("获取物流信息错误！"),o.setData({showError:!0,showMore:!0})}),null,null,(function(){a.hideLoading()}))}))}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/logisticsInfo.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/bargainOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/bargainOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/bargainOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty"),a=getApp(),t=require("../../../../../modules/weui/weui");Component({properties:{pageStyleName:String,useNewStyle:{type:Boolean,value:!1},info:{type:Object},storeInfo:{type:Object}},data:{order:{},currencySymbol:"￥"},lifetimes:{attached:function(){var e=this.formatData(this.data.info.activityObj||{});console.log("order",e),console.log("this.data.info",this.data.info),this.setData({order:e,catchInfo:this.data.info,currencySymbol:a.getCurrencySymbol()})}},observers:{info:function(e){if(JSON.stringify(e)!=JSON.stringify(this.data.catchInfo)&&e.activityObj){var a=this.formatData(e.activityObj||{});console.log(a),this.setData({order:a})}}},methods:e(e(e(e({formatData:function(e){return e.isBargainEnd=this.checkTimeOver(e.endTime),e.bargainRule&&(e.isActionEnd=this.checkTimeOver(e.bargainRule.endDateTime)),e.isTimeOver=e.isBargainEnd||e.isActionEnd,e.statusText=this.formateStatus(e.status,e.isTimeOver),e.ticketItems=[{imageName:e.bargainRule.productImage}],e},formateStatus:function(e,a){var t="";switch(e){case-1:t="已取消";break;case 0:t=a?"活动失效":"砍价中";break;case 1:t=a?"活动失效":"砍价成功";break;case 2:t="已购买";break;case 3:t="已核销";break;case 4:t="已发货"}return t},productImgError:function(a){var t=a.currentTarget.dataset.index,r="list[".concat(t,"].bargainRule.productImage");this.setData(e({},r,"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))},goSharePage:function(e){var a=e.currentTarget.dataset.uid;1===e.currentTarget.dataset.enabled?a&&wx.navigateTo({url:"/marketingSubpages/pages/bargain/bargainJoin/bargainJoin?uid="+a}):wx.showToast({title:"活动已禁用！",icon:"none"})},goCheckOut:function(){var e=this.data.order,r=e.uidTxt,i=e.userId;i==a.storeId()?wx.navigateTo({url:"/marketingSubpages/pages/bargain/placeorder/placeorder?orderno="+r}):wx.showModal({title:"注意",content:"本砍价订单非当前门店创建，确定切换至订单发起门店下单吗？",success:function(e){e.confirm&&(t.showLoading(),a.setStoreId(i,(function(){a.getStoreInfo((function(e){t.hideLoading(),wx.navigateTo({url:"/marketingSubpages/pages/bargain/placeorder/placeorder?orderno="+r})}))})))}})}},"goSharePage",(function(){var e=this.data.order,a=e.uidTxt,t=e.bargainRule,r=e.userId;1===t.enabled?a&&wx.navigateTo({url:"/marketingSubpages/pages/bargain/bargainJoin/bargainJoin?uid="+a+"&userid="+r}):wx.showToast({title:"活动已禁用！",icon:"none"})})),"goDetail",(function(e){var a=e.currentTarget.dataset,t=a.orderno,r=a.uid;if(t)wx.navigateTo({url:"/accountSubpages/pages/account/orderDetails/orderDetails?orderno="+t+"&orderSourceKey="+r+"_&userid="+this.data.info.userId});else if(0===this.data.order.status||1===this.data.order.status)return void this.goSharePage()})),"payAgian",(function(){var e=this.data.info,a=e.orderNo,t=e.orderSourceKey,r=e.userId;wx.navigateTo({url:"/accountSubpages/pages/account/orderDetails/orderDetails?orderno="+a+"&orderSourceKey="+t+"_&userid="+r+"&payAgainIn=1"})})),"checkTimeOver",(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=e.replace("-","/").replace("-","/"),t=new Date(a),r=new Date;return!(t-r>=0)}))}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/bargainOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/blindOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/blindOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/blindOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../../@babel/runtime/helpers/defineProperty"),e=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../../modules/server/fetch.js"),s=getApp(),r=require("../../../../../modules/weui/weui");Component({properties:{pageStyleName:String,useNewStyle:{type:Boolean,value:!1},info:{type:Object},storeInfo:{type:Object},orderState:{type:String}},data:{currencySymbol:"￥",show:!0,showAttrCommonView:!1,selectAttr:{},blindBoxData:{},attributes:null,storeInfo:"",storeId:""},methods:{createPaymethods:function(t){var e=this,a=[],i="Cash",o=-1,s=this.data.payMethodLimit;s=s?s.split(","):[],console.log("payMethodLimit____",s,this.data.payMethodLimit),t.EnableThirdPartyPayMethod&&t.ThirdPartyPayMethods&&0==s.length?t.ThirdPartyPayMethods.forEach((function(t){"支付宝"!=t.Name&&a.push({Name:t.Name,Code:t.Code,DisplayName:t.Name,Icon:"https://imgw.pospal.cn/we/mini/image/icons/weixin@2x.png"})})):t.EnableWxPayMethod&&(s.length>0&&-1!=s.findIndex((function(t){return"17"==t}))||0==s.length)&&a.push({Name:"微信支付",Code:4,DisplayName:"微信支付",Icon:"https://imgw.pospal.cn/we/mini/image/icons/weixin@2x.png"}),t.EnableCustomerBalancePayMethod&&(s.length>0&&-1!=s.findIndex((function(t){return"7"==t}))||0==s.length)&&a.push({Name:"会员余额",Code:2,DisplayName:"会员余额",Icon:"https://imgw.pospal.cn/we/mini/image/icons/balance_pay@2x.png"}),t.EnableCashPayMethod&&0==s.length&&a.push({Name:"当面付款",Code:1,DisplayName:"当面支付",Icon:"https://imgw.pospal.cn/we/mini/image/icons/storePay@2x.png"}),0==a.length&&a.push({Name:"无支付方式",Code:-1,DisplayName:"未配置支付",Icon:"https://imgw.pospal.cn/we/mini/image/icons/paymentNull.png"}),-1==o&&(i=2==(o=a[0].Code)?"CustomerBalance":"Cash"),this.setData({paymethods:a,payMethodTxt:i,payMethod:o},(function(){console.log("this.data",e.data)}))},getPayInfo:function(){var t=this;s.getPayInfo((function(e){e?(t.createPaymethods(e),t.setData({payInfo:e})):t.setData({payInfo:{EnableCustomerBalancePayMethod:!0}})}))},tapOpenAttrsFn:function(){var t=this;if(this.setData({showAttrCommonView:!0}),this.data.orderInfo.orderItems[0].productAttributes&&0!=this.data.orderInfo.orderItems[0].productAttributes.length){var e=0;3!=this.data.orderInfo.status&&4!=this.data.orderInfo.status&&2!=this.data.orderInfo.status||(e=1,this.setData({selectTasteEnd:2!=this.data.orderInfo.status}),s.authRequest("/wxapi/blindbox/RuleDetail",{includeItems:!0,uid:this.data.orderInfo.ruleUidTxt,ruleUserId:this.data.orderInfo.ruleUserId},function(){var r=i(a().mark((function i(r){var n,d,c,u,l,p,h;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!r.successed){a.next=28;break}return(n=r.result).openedBagImg||(n.openedBagImg="https://imgw.pospal.cn/we/images/empty/openBlindSuccess.png"),n.unopenedBagImg||(n.unopenedBagImg="https://imgw.pospal.cn/we/images/empty/showBlindBox.gif"),t.setData({blindBoxData:n}),d=t.data.orderInfo,a.next=8,t.getBarcode(r.result.items[0].productBarcode);case 8:if((c=a.sent).productattributes&&(d.orderItems[0].productAttributes=c.productattributes,d.orderItems[0].productattributepackages=c.productattributepackages),d.orderItems.forEach((function(t){n.items.forEach((function(e){t.productUid==e.productUidTxt&&(t.productImg=e.productImg)}))})),console.log("temp",d),u={},d.orderItems.length>0&&d.orderItems[0].productAttributes&&Object.keys(d.orderItems[0].productAttributes).forEach((function(t){var e=d.orderItems[0].productAttributes[t].find((function(t){return 1==t.recommended}));if(console.log("attr",e),e){var a=d.orderItems[0].productattributepackages.find((function(e){return e.id==t})).packageType;u[t]=1==a||3==a?[{attributename:e.attributeName,id:e.id,uid:e.uid}]:{attributename:e.attributeName,id:e.id,uid:e.uid}}})),console.log("selectAttr",u),console.log("orderInfo",d),2!=t.data.orderInfo.status){a.next=27;break}return a.next=19,(0,o.fetch)({url:"wxapi/product/listmulti",params:{cUids:"",categories:"",checkCatSaleTime:!0,hideProductByMode:!0,ignoreCart:!0,includeSale:365,includeTag:!0,isSeries:!0,key:"",maxprice:"",minprice:"",orderType:0,pUids:d.orderItems[0].productUidTxt,pageIdx:0,parentModelUser:s.storeId(),size:20,storeId:s.storeId(),tags:"",times:!1}});case 19:return l=a.sent,p=l.data[0],a.next=23,(0,o.fetch)({url:"wxapi/product/Attributes",params:{id:p.id}});case 23:h=a.sent,console.log("dsgsdgdsgdsdsdsgdsg",l),console.log("attributes",h),t.setData({attributes:h.data});case 27:t.setData({BlindType:e,selectAttr:u});case 28:case"end":return a.stop()}}),i)})));return function(t){return r.apply(this,arguments)}}()))}},payBlind:function(){console.log("this.data",this.data),wx.navigateTo({url:"/marketingSubpages/pages/blindBox/payBlindBox/index?ruleUid=".concat(this.data.info.activityObj.ruleUidTxt,"&ruleUserId=").concat(this.data.info.activityObj.ruleUserId)})},continuePay:function(t){console.log("continuePay");var e=this,a=t.currentTarget.dataset.orderno;s.authRequest("wxapi/BlindBox/PayResult",{orderNo:a,businessType:38,payMethod:this.data.payMethod},(function(t){if(console.log("res",t),t.successed){var a=t.payment;wx.requestPayment({timeStamp:a.timeStamp,nonceStr:a.nonceStr,package:a.package,signType:a.signType,paySign:a.paySign,success:function(){wx.showToast({title:"支付成功",success:function(){e.triggerEvent("refreshList")}})}})}else r.showError(t.Message)}))},cancelOrder:function(){var t=this;console.log("this.data",this.data),s.authRequest("wxapi/BlindBox/CancelBox",{orderUid:this.data.info.activityObj.uidTxt},(function(e){r.showError("订单已取消！").then((function(){t.triggerEvent("refreshList")})),s.buryingPoint(2000928,[t.data.info.activityObj.uidTxt,7])}))},queryShowType:function(t){var e=this.data.info;return 0==t||(1==t?0==e.activityObj.status:10!=t&&(11==t?3==e.activityObj.status:5==t?4==e.activityObj.status:void 0))},openBlind:function(){var t=this;if(console.log("this.data",this.data),this.data.storeId==this.data.storeInfo.storeUserId){if(6!=this.data.info.activityObj.status)if(-1==this.data.info.activityObj.status||0==this.data.info.activityObj.status)this.toDetails();else if(2==this.data.info.activityObj.status||3==this.data.info.activityObj.status)if(3==this.data.info.activityObj.status){if(1e3===this.data.info.businessType)return void wx.navigateTo({url:"/subPages/shopping/orderhistory/couponOrder",success:function(a){a.eventChannel.emit("info",e({otherType:"coupons",type:"礼品包",productTypeName:"礼品包",txtProUid:t.data.info.ticketItems[0].txtProUid},t.data.info))}});this.data.orderInfo&&3==this.data.orderInfo.deliveryType||3==this.data.info.deliveryType?wx.navigateTo({url:"/subPages/shopping/orderhistory/order?orderno=".concat(this.data.info.orderNo)}):wx.navigateTo({url:"/subPages/shopping/receipt/receipt?orderno=".concat(this.data.info.orderNo,"&type=blind")})}else wx.navigateTo({url:"/marketingSubpages/pages/blindBox/openBlindBox/index?orderUid=".concat(this.data.info.activityObj.uidTxt,"&storeId=").concat(this.data.info.activityObj.userId)});else wx.navigateTo({url:"/marketingSubpages/pages/blindBox/openBlindBox/index?orderUid=".concat(this.data.info.activityObj.uidTxt,"&storeId=").concat(this.data.info.activityObj.userId)})}else wx.showModal({content:"非本门店单据，请切换到下单门店",showCancel:!1})},getBarcode:function(t){var e=this;return console.log("barcode",t),new Promise((function(a){s.authRequest("wxapi/product/FindByBarcode",{storeId:e.data.storeId,barcode:t},(function(t){console.log("res",t),a(t.product)}))}))},toDetails:function(){console.log("this.data",this.data),wx.navigateTo({url:"/marketingSubpages/pages/blindBox/detail/index?uid=".concat(this.data.info.activityObj.ruleUidTxt,"&userId=").concat(this.data.info.activityObj.userId)})},selectAttrFn:function(e){console.log("e",e,this.data.orderInfo);var a=e.currentTarget.dataset,i=a.id,o=a.key,s=a.uid,r=a.attributename,n="selectAttr.".concat(o),d=this.data.attributes.productattributepackages.find((function(t){return t.id==o})),c=this.data.selectAttr[o];if(console.log("selectAttrItem",c),c&&c.id){if(c.id==i)return void this.setData(t({},n,{}))}else if(c&&"{}"!=JSON.stringify(c)){var u=-1;if(c&&(u=c.findIndex((function(t){return t.id==i}))),-1!=u)return c.splice(u,1),void this.setData(t({},n,c))}if(1==d.packageType||3==d.packageType)if(console.log("this.data.selectAttr[key]",this.data.selectAttr[o]),this.data.selectAttr[o]){var l=this.data.selectAttr[o];l.push({id:i,uid:s,attributename:r}),this.setData(t({},n,l))}else this.setData(t({},n,[{id:i,uid:s,attributename:r}]));else this.setData(t({},n,{id:i,uid:s,attributename:r}));console.log("selectAttr",this.data.selectAttr)},productImgError:function(e){this.setData(t({},"info.activityObj.ruleCoverImg","https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))},submitAttr:function(){var t=this,e=this.data,a=e.selectAttr,i=e.orderInfo,o=!0;if(console.log("attributes",s),console.log("selectAttr",a),console.log("orderInfo",i),this.data.attributes.productattributepackages.forEach((function(e){if(o){console.log("this.data.attributes.productattributes[item.id]",t.data.attributes.productattributes[e.id]);var i=-1;if(t.data.attributes.productattributes[e.id]&&(i=t.data.attributes.productattributes[e.id].findIndex((function(t){return 0==t.attributeValue}))),console.log("(item.packageType == 3 || item.packageType == 4)",3==e.packageType||4==e.packageType),console.log("selectAttr[item.id]",a[e.id]),console.log("i",i),!(3!=e.packageType&&4!=e.packageType||a[e.id]&&"{}"!=JSON.stringify(a[e.id])&&"[]"!=JSON.stringify(a[e.id])||-1==i)){console.log("item.id",e.id);var s=t.data.attributes.productattributepackages.find((function(t){return t.id==e.id}));console.log("attrInfo",s),r.showError('请选择"'.concat(s.packageName,'"选项')),o=!1}}})),o){console.log("orderInfo",i,a);var s=[];Object.keys(a).forEach((function(t){a[t].id?s.push({attributeId:a[t].id,orderItemUid:a[t].uid}):a[t]&&a[t].length>0&&a[t].forEach((function(t){s.push({attributeId:t.id,orderItemUid:t.uid})}))})),this.openBoxFn(this.data.storeId,this.data.orderUid,s,!0).then((function(e){console.log("res",e),e.successed?wx.showToast({title:"下单完成",icon:"success",success:function(){t.setData({showAttrCommonView:!1}),t.triggerEvent("refreshList")}}):r.showError("操作太频繁，请稍后再试")}))}},openBoxFn:function(t,e,a){var i=!(arguments.length>3&&void 0!==arguments[3])||arguments[3];return new Promise((function(o){s.authRequest("wxapi/blindbox/OpenBox",{orderUserId:t,orderUid:e,placeOrder:i,attributes:a},(function(t){o(t)}))}))}},lifetimes:{attached:function(){var t=this;this.getPayInfo(),console.log("this.data.info",this.data.info),this.setData({storeId:this.data.info.activityObj.userId}),s.getStoreInfo((function(e){t.setData({storeInfo:e,orderUid:t.data.info.activityObj.uidTxt,currencySymbol:s.getCurrencySymbol()}),2==t.data.info.activityObj.status&&s.authRequest("wxapi/blindbox/OrderDetails",{orderUserId:t.data.info.activityObj.userId,orderUid:t.data.info.activityObj.uidTxt},(function(e){console.log("res",e),e.successed&&t.setData({orderInfo:e.result})}))})),this.setData({currencySymbol:s.getCurrencySymbol(),show:this.queryShowType(this.data.orderState)})}},observers:{orderState:function(t){console.log("orderState",t),this.setData({show:this.queryShowType(t)})}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/blindOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/couponOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/couponOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/couponOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=getApp();Component({properties:{pageStyleName:String,orders:{type:Array},otherType:{type:String}},data:{currencySymbol:"￥"},lifetimes:{attached:function(){this.setData({currencySymbol:a.getCurrencySymbol(),industry:a.globalData.industry})}},methods:{toOrderDetail:function(a){var e=a.currentTarget.dataset.item;e&&(e.otherType=this.data.otherType,wx.navigateTo({url:"/subPages/shopping/orderhistory/couponOrder",success:function(a){a.eventChannel.emit("info",e)}}))},couponBuyAgain:function(a){var e=a.currentTarget.dataset.item,t=e.type,c=e.txtProUid;if(c&&t){var r="";switch(t){case"优惠券":r="/accountSubpages/pages/account/buyCouponDetails/buyCouponDetails?uid=".concat(c);break;case"次卡":r="/accountSubpages/pages/account/buyPassDetails/buyPassDetails?uid=".concat(c);break;case"礼品包":r="/accountSubpages/pages/account/buyGiftDetails/buyGiftDetails?uid=".concat(c);break;case"预付卡":r="/accountSubpages/pages/account/buyPrepaidCardDetails/buyPrepaidCardDetails?uid=".concat(c,"&id=1");break;case"权益卡":r="/accountSubpages/pages/account/buyPrivilegeCard/buyPrivilegeCard?uid=".concat(c)}r&&wx.navigateTo({url:r})}}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/couponOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/groupOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/groupOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/groupOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty"),r=getApp(),t=require("../../../../../modules/weui/weui");Component({properties:{pageStyleName:String,useNewStyle:{type:Boolean,value:!1},info:{type:Object},storeInfo:{type:Object}},data:{order:{},currencySymbol:"￥"},lifetimes:{attached:function(){var e=this.formatData(this.data.info.activityObj||{});console.log("order",e),console.log("info",this.data.info),this.setData({order:e,catchInfo:this.data.info,currencySymbol:r.getCurrencySymbol()})}},observers:{info:function(e){if(JSON.stringify(e)!=JSON.stringify(this.data.catchInfo)&&e.activityObj){var r=this.formatData(e.activityObj||{});console.log(r),this.setData({order:r})}}},methods:{formatData:function(e){var r,t,a,o;e.grouppurchase&&(a=(r=new Date(e.grouppurchase.endDatetime.replace(/\-/g,"/")).getTime())-(t=new Date(e.grouppurchase.ruleEndTime.replace(/\-/g,"/")).getTime())>0?t:r,o=(new Date).getTime()-a>0);var s={createdTime:e.createDatetime,productImage:e.productImageUrl||"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png",groupPrice:e.totalAmount,productName:e.grouppurchase?e.grouppurchase.ruleTitle:e.productName,orderNo:e.grouppurchase&&e.grouppurchase.giftpackageUId?"giftpackage":e.orderNo,originOrderNo:e.orderNo,groupNo:e.txtUid||e.uid,quantity:e.quantity,orderStatus:e.status,groupStatus:e.grouppurchase?e.grouppurchase.status:"",id:e.id,txtUid:e.txtUid,autoSuccessed:e.grouppurchase?e.grouppurchase.ruleAutoSuccess:0,isTimeOver:!!e.grouppurchase&&o,userId:e.userId,hasTotalAmount:Number(e.totalAmount)>0};return this._orderType=1==e.groupMode?2:3,s.statusTxt=this.formateStatus(s.orderStatus,s.groupStatus,s.autoSuccessed,s.isTimeOver),s},formateStatus:function(e,r,t,a){var o="";switch(e){case-1:case-2:o="已取消";break;case 0:o="待支付";break;case 3:o="已关闭";break;case 10:o=this.formateGroupStatus(r,t,a);break;case 20:o="已发货";break;case 25:o="已收货";break;case 30:o="申请退款";break;case 33:case 34:o="退款中";break;case 36:case 37:o="已退款";break;case 40:o="申请退货";break;case 43:o="同意退货";break;case 46:o="已退货";break;case 50:o="已核销"}return o},formateGroupStatus:function(e,r,t){var a="";switch(e){case 0:a=1==r&&t?"已成团":0==r&&t?"活动过期":"团购进行中";break;case 10:a="已成团";break;case 20:a="拼团结束";break;default:a="拼团撤销"}return a},goDetail:function(){var e=this.data.order,r=e.orderNo,t=e.groupNo,a=e.groupStatus,o=e.isTimeOver,s=e.userId;t&&r&&(0!=a||o?wx.navigateTo({url:"/accountSubpages/pages/account/orderDetails/orderDetails?orderno=".concat(r,"&orderSourceKey=").concat(t,"&userid=").concat(s,"&type=group")}):"giftpackage"==r?wx.navigateTo({url:"/marketingSubpages/pages/group/groupJoin/groupJoin?orderno=".concat(r,"&orderSourceKey=").concat(t,"&userid=").concat(s)}):wx.navigateTo({url:"/marketingSubpages/pages/group/groupJoin/groupJoin?orderno=".concat(r,"&userid=").concat(s)}))},productImgError:function(r){var t=r.currentTarget.dataset.index,a="info.ticketItems[".concat(t,"].imageName");this.setData(e({},a,"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))},payAgian:function(e){var r=this.data.order,t=r.orderNo,a=r.groupNo,o=r.userId;wx.navigateTo({url:"/accountSubpages/pages/account/orderDetails/orderDetails?orderno=".concat(t,"&orderSourceKey=").concat(a,"&userid=").concat(o,"&type=group&payAgainIn=1")})},cancelOrder:function(e){var a=this.data.order,o=a.txtUid,s=a.orderNo,c=this;wx.showModal({title:"提示",content:"是否真的要取消订单了。",success:function(e){e.confirm?r.authRequest("wxapi/GroupPurchase/CancelPurchaseOrder",{purchaseOrderUid:o,orderNo:s},(function(e){e.Success?(wx.showModal({title:"提示",content:"订单取消成功了",showCancel:!1,success:function(e){c.triggerEvent("refreshList")}}),r.buryingPoint(2000928,[s,c._orderType])):t.showError(e.Message)}),(function(e){t.hideLoading(),t.showError("网络错误，请稍候再试或联系客服。")})):e.cancel&&console.log("用户点击取消")}})}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/groupOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/normalOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/normalOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/normalOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=getApp(),a=require("../../../../../modules/store/store-Info.js").isTableMode,o=require("../../../../../modules/weui/weui.js"),i=require("../../../../../utils/utilDate.js"),n=require("../orderFunc.js").default;Component({properties:{pageStyleName:String,activeIndex:Number,useNewStyle:{type:Boolean,value:!1},useNewState:{type:Boolean,value:!1},hasReward:{type:Boolean,value:!1},info:{type:Object},storeInfo:{type:Object}},data:{currencySymbol:"￥"},lifetimes:{attached:function(){console.log(">>>>>>>>>>>>>>>>>>>  normoal attached",this.data.info),this.setData({industry:r.globalData.industry,currencySymbol:r.getCurrencySymbol(),catchInfo:this.data.info});var e=this.data.activeIndex?this.data.info:this.formateData(this.data.info);console.log(e),this.setData({order:e})}},observers:{info:function(e){if(JSON.stringify(e)!=JSON.stringify(this.data.catchInfo)){this._minusMeiturnCouponDone=!1;var t=this.data.activeIndex?e:this.formateData(e);this.setData({order:t})}}},methods:{formateData:function(e){var o;if("ZIYING_MIAOSHA"==e.orderSource&&(this._orderType=4),"ZIYING_MIAOSHA"==e.orderSource&&!e.orderNo&&e.activityObj)return this.formateSeckillNoOrder(e);var n=!1,s=!1,c=!1,d=!0,u=!1,l=!1,p="",m="",g="",f=this.data,y=(f.useNewState,f.useNewStyle);if("货到付款"==e.paymentMethod)p="货到付款",1==e.state?(p="待接单",m="等待商家接单"):8==e.state?(p="待配送",m="等待商家配送"):2==e.state?(p="配送中",m="商家配送中"):3==e.state?(p="交易取消",m="感谢您对本店的支持，欢迎再次光临"):4==e.state&&(p="交易完成",m="感谢您对本店的支持，欢迎再次光临");else if(1==e.isOnlinePaymentCompleted){p=e.orderReserveInfo?"进行中":"已付款",e.restPayEndTime&&0!=e.restAmount&&+new Date(e.restPayEndTime.replace(/\-/g,"/"))>+new Date&&1==e.status&&(p="等待付款",u=!0,+new Date(e.restPayBeginTime.replace(/-|\./g,"/"))>+new Date&&(p="已预订",l=!0)),e.presaleRule&&(d=!1),1==e.state?(p=y?"待发货":"待接单",m="等待商家接单"):5==e.state?(p=y?"待发货":"已接单",m="商家已接单"):8==e.state?0==e.deliveryType?e.shipmentInfos&&e.shipmentInfos.length>0?(p=y?"待收货":"配送中",m="商家配送中"):(p=y?"待发货":"待配送",m="您已付款，等待商家配送"):(p=y?"待发货":"已接单",m="商家已接单"):2==e.state?(y&&(s=!0),0==e.deliveryType?(p=y?"待收货":"配送中",m="商家配送中"):(p=y?"待收货":"请取餐",m="取餐号：".concat(e.daySeq))):3==e.state?(p="交易关闭",m="感谢您对本店的支持，欢迎再次光临"):4==e.state&&(y?(s=!0,p="待收货"):(p="交易完成",m="感谢您对本店的支持，欢迎再次光临"));var h=(e.ticketItems||[]).every((function(e){return 2==e.state&&e.refundedQuantity==e.quantity}));3!=e.state&&(e.isReceived||h)&&(s=!1,p="交易完成",m="感谢您对本店的支持，欢迎再次光临",e.isReceived=1)}else 3==e.state?(p="交易关闭",m="感谢您对本店的支持，欢迎再次光临",c=!1,d=!1,n=!1):(p="等待付款",m="请在15分钟内完成支付，超时将自动取消",c=!0,d=!1,n=!0);if(e.orderReserveInfo){var v=e.orderReserveInfo,I=v.mealName,T=v.reserveDate,S=i.formatMonthDate(new Date(T.replace(/-/g,"/")),["月","日"]),b=i.getWeekeTxt(T.replace(/-/g,"/"));g="预订餐: ".concat(S," 周").concat(b," ").concat(I)}var k=0,w=e.payInfos&&e.payInfos.some((function(e){return 4==e.paymentMethodCode||"次卡"==e.paymentMethod})),O=JSON.stringify(e.ticketItems.map((function(e){return w&&e.comment&&e.comment.indexOf("次卡消费")>=0&&(e.comment=e.comment.replace("次卡消费",""),e.passcardTxt="备注：次卡消费",k+=Number(e.sellPrice)*e.quantity,e.totalAmount=e.originalPrice,e.quantity),{ProductId:e.productId,ProductNum:e.quantity}})));w&&(e.totalAmount=r.formatFloat(Number(e.totalAmount)-k,2)),a(1)&&(d=!1);var N=null===(o=e.payInfos)||void 0===o?void 0:o.find((function(e){return-5009==e.paymentMethodCode}));return N&&!this._minusMeiturnCouponDone&&(this._minusMeiturnCouponDone=!0,e.totalAmount=r.formatFloat(e.totalAmount-N.payAmount),e.totalAmount=e.totalAmount<0?0:e.totalAmount),e.ticketItems.length>50&&(e.ticketItems=e.ticketItems.slice(0,50)),t(t({},e),{},{canReceipt:s,canCancel:n,needPay:c,buyAgain:d,readyRestPay:u,notBeginRestPay:l,payTitle:p,payDetail:m,productJsonStr:O,orderReserveTxt:g})},formateSeckillNoOrder:function(e){var r=e.activityObj.seckillRule||{};return e.ticketItems=[{productId:r.productId,imageName:r.productImage||r.giftpackageImage,giftpackageUidTxt:r.giftpackageUidTxt}],e.payTitle="秒杀待下单",e.totalQuantity=1,e.totalAmount=r.seckillPrice,t({},e)},toCheckout:function(e){var t=this.data.order.activityObj,a=t.seckillRule,o={ruleUid:a.uidTxt,productName:a.productName,productImage:a.productImage,groupWay:a.groupWay,payMethodLimit:a.payMethodLimit,seckillPrice:a.seckillPrice,targetType:a.targetType,quantity:t.buyNumber,seckillOrderId:t.id,createDateTime:new Date(t.createDateTime.replace(/-/g,"/")).getTime(),autoCancelTime:a.autoCancelTime?a.autoCancelTime:10};1==a.targetType&&(o.giftpackageUserId=a.giftpackageUserId,o.productuid=a.giftpackageUidTxt),wx.setStorageSync("seckillData",o),t.userId!=r.storeId()?(this.changeConfirm=this.selectComponent("#changeConfirm"),this.changeConfirm.showModal(),this.changeCallBack=function(){r.isHeadquarters()?r.setParentModelUser(t.userId):r.setStoreId(t.userId),wx.navigateTo({url:"/marketingSubpages/pages/seckill/placeorder/placeorder"})}):wx.navigateTo({url:"/marketingSubpages/pages/seckill/placeorder/placeorder?storeid="+t.userId})},toProductDetails:function(e){var t=e.currentTarget.dataset,r=t.proid,a=t.storeid;r?n(r,a):wx.showToast({title:"商品暂不可购买",icon:"none"})},gotoOrderDetail:function(e){var t=e.currentTarget.dataset,r=t.orderno,a=(t.sourcekey,t.orderuid),o=(t.index,t.time);if(r||"ZIYING_MIAOSHA"!=this.data.order.orderSource)if(1==this.data.activeIndex){var i=this.data.order;wx.setStorageSync("apptOrder",i);var n="/subPages/shopping/orderhistory/order?orderno="+r+"&type=1&time="+o;i.apptUid&&(n+="&apptUid="+i.apptUid),i.isSelfOrder&&(n+="&isSelfOrder=true"),wx.navigateTo({url:n})}else wx.navigateTo({url:"/subPages/shopping/orderhistory/order?orderno=".concat(r).concat(a?"&isPresell=1&orderUid="+a:"")});else 0==this.data.order.activityObj.status&&1==this.data.order.activityObj.seckillRule.enabled&&this.toCheckout()},continuePay:function(e){var t=e.currentTarget.dataset,r=t.orderno,a=t.price,o=t.userid,i=t.ispresell;this.triggerEvent("continuePay",{orderno:r,price:a,userid:o,isPresell:i,isSeckill:"ZIYING_MIAOSHA"==this.data.order.orderSource,item:this.data.order})},buyAgain:function(){this.triggerEvent("buyAgain",this.data.order)},getReceived:function(){this.triggerEvent("getReceived",this.data.order)},cancelOrder:function(e){var t=this;console.log(e);var a={orderNo:e.currentTarget.dataset.orderno};wx.showModal({title:"提示",content:"确认取消该订单？",success:function(e){e.confirm?(console.log("用户点击确定"),t.cancelOrderHandler(a).then((function(){t.triggerEvent("refreshList"),o.showError("订单已取消！"),r.buryingPoint(2000928,[a.orderNo,t._orderType||1])})).catch((function(e){o.showError(e.message||"取消订单失败，请稍后重试！")}))):e.cancel&&console.log("用户点击取消")}})},cancelOrderHandler:function(e){return new Promise((function(t,a){r.authRequest("wxapi/Order/CancelProductOrder",e,(function(e){e.successed?t():a(e)}),(function(e){console.log(e),a(e)}))}))},snFeedback:function(e){var t=e.currentTarget.dataset,r=t.orderno,a=t.sn,o=t.userid,i="/accountSubpages/pages/account/commentCenter/details/details";1==this.data.activeIndex?i+="?sn=".concat(a):i+="?orderno=".concat(r),i+="&userid=".concat(o),r&&wx.navigateTo({url:i})},productImgError:function(t){console.log("productImgError");var r=t.currentTarget.dataset.index,a="order.ticketItems[".concat(r,"].imageName");this.setData(e({},a,"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/normalOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/periodicOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/periodicOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/periodicOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=getApp(),r=require("../../../../../utils/utilDate"),a=require("../../../../../modules/weui/weui");Component({properties:{pageStyleName:String,activeIndex:Number,useNewStyle:{type:Boolean,value:!1},useNewState:{type:Boolean,value:!1},hasReward:{type:Boolean,value:!1},info:{type:Object},storeInfo:{type:Object}},data:{currencySymbol:t.getCurrencySymbol(),order:{}},observers:{info:function(e){if(JSON.stringify(e)!=JSON.stringify(this.data.catchInfo)&&e.activityObj){var t=this.formatData(e.activityObj||{});console.log(t),this.setData({order:t})}}},lifetimes:{attached:function(){this.setData({catchInfo:this.data.info})}},methods:{formatData:function(t){console.log("formatData",t);var r=this.getTitleByStatus(t),a=r.status,i=r.activeTit,o=this.getNextTimeStr(t.nextDeliveryDateTime);return e(e({},t),{},{status:a,activeTit:i,orderUid:t.uidTxt,orderItem:t.orderItems[0],nextDeliveryDateStr:o})},getTitleByStatus:function(e){var t="",r=!0;switch(e.bizStatus){case 0:case 10:case 100:switch(e.payStatus){case 0:t="待支付";break;case 1:t="进行中";break;case 2:t="已退款",r=!1}break;case 500:t="已暂停";break;case 800:t="已取消",r=!1;break;case 801:t="已失效",r=!1;break;case 900:t="已完成";break;default:t="待接单"}return{status:t,activeTit:r}},getNextTimeStr:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t="",a="日一二三四五六";if(e){var i=r.parse(e),o=a[i.getDay()],c=864e5,s=i.getTime()-(new Date).getTime(),n=Math.ceil(s/c),d="(还有".concat(n,"天)");switch(n){case 0:d="(今天)";break;case 1:d="(明天)"}t="".concat(r.formatDate(i,".")," 星期").concat(o," ").concat(d),console.log(t)}return t},cancelOrder:function(e){var r=this.data.order,i=r.userId,o=r.uidTxt,c=this;wx.showModal({title:"提示",content:"是否真的要取消订单了。",success:function(e){e.confirm?(a.showLoading(),t.authRequest("wxapi/PeriodOrder/CancelOrder",{orderUserId:i,orderUid:o},(function(e){a.hideLoading(),e.successed?wx.showModal({title:"提示",content:"订单取消成功了",showCancel:!1,success:function(e){c.triggerEvent("refreshList")}}):a.showError(e.Message)}),(function(e){console.log(e),a.hideLoading(),a.showError("网络错误，请稍候再试或联系客服。")}))):e.cancel&&console.log("用户点击取消")}})},continuePay:function(e){wx.navigateTo({url:"/subPages/periodicPurchase/orderDetail/orderDetail?orderUid=".concat(this.data.order.uidTxt,"&orderUserId=").concat(this.data.order.userId,"&isOrdersContinuePay=1")})},goPeriodList:function(){wx.navigateTo({url:"/subPages/periodicPurchase/deliveryDetail/deliveryDetail?orderUid=".concat(this.data.order.uidTxt,"&orderUserId=").concat(this.data.order.userId)})},goDetail:function(){wx.navigateTo({url:"/subPages/periodicPurchase/orderDetail/orderDetail?orderUid=".concat(this.data.order.uidTxt,"&orderUserId=").concat(this.data.order.userId)})},buyAgain:function(){var e=this.data.order,t=e.orderItem,r="?ruleUid=".concat(e.ruleUidTxt,"&ruleUserId=").concat(e.userId,"&puid=").concat(t.rulespecUidTxt,"&count=").concat(t.specQuantity,"&perQty=").concat(t.deliveryQuantity,"&freq=").concat(e.periodValue);console.log("paramsStr",r),wx.navigateTo({url:"/subPages/periodicPurchase/placeorder/placeorder"+r})}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/periodicOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/pointOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/pointOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/pointOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=getApp(),o=require("../../../../../modules/weui/weui");Component({properties:{pageStyleName:String,useNewStyle:{type:Boolean,value:!1},info:{type:Object},storeInfo:{type:Object}},data:{order:{},currencySymbol:"￥"},lifetimes:{attached:function(){var e=this.formatData(this.data.info||{});this.setData({order:e,catchInfo:this.data.info,currencySymbol:t.getCurrencySymbol()})}},observers:{info:function(e){if(JSON.stringify(e)!=JSON.stringify(this.data.catchInfo)){var t=this.formatData(e||{});console.log(t),this.setData({order:t})}}},methods:{formatData:function(e){var t=e;if(t.isPayTxt=1==t.isOnlinePaymentCompleted?"兑换成功":"等待付款",3==t.state&&(t.isPayTxt="订单已取消"),0===t.totalQuantity){var o=t.ticketItems.reduce((function(e,t){return e+t.quantity}),0),r=t.ticketItems.reduce((function(e,t){return e+(t.sellPrice-0)*t.quantity}),0);t.totalQuantity=o,t.totalAmount=r}return t},cancelOrder:function(e){var r=this.data.order,n=r.orderNo,a=r.logUid,i=this;wx.showModal({title:"提示",content:"是否真的要取消订单?",success:function(e){e.confirm?a?t.authRequest("wxapi/Integrals/CancelExchange",{logUid:a},(function(e){o.hideLoading(),e.successed?wx.showModal({title:"提示",content:"订单取消成功了",showCancel:!1,success:function(e){i.triggerEvent("refreshList")}}):o.showError(e.message)}),(function(e){console.log(e),o.hideLoading(),o.showError("网络错误，请稍候再试或联系客服。")})):t.authRequest("wxapi/Order/CancelProductOrder",{orderNo:n},(function(e){o.hideLoading(),e.successed?(wx.showModal({title:"提示",content:"订单取消成功了",showCancel:!1,success:function(e){i.triggerEvent("refreshList")}}),t.buryingPoint(2000928,[n,15])):o.showError(e.message)}),(function(e){console.log(e),o.hideLoading(),o.showError("网络错误，请稍候再试或联系客服。")})):e.cancel&&console.log("用户点击取消")}})},continuePay:function(){console.log(this.data.order);var e=this.data.order,t=e.totalAmount,o={orderno:e.orderNo,price:t,userid:e.userId,item:this.data.order};0!==this.data.order.orderId||this.data.order.orderSourceKey?o.businessType=29:o.businessType=35,this.triggerEvent("continuePay",o)},goDetail:function(){var t=this.data,o=t.order,r=t.info;if(0===o.orderId&&!o.orderSourceKey){var n=e(e({},o),{},{hasMap:!1,payTitle:o.isPayTxt});0===r.isOnlinePaymentCompleted&&3!=r.state&&(n.canCancel=!0,n.needPay=!0),wx.setStorageSync("pointCoupon",n)}wx.navigateTo({url:"/accountSubpages/pages/account/pointsMall/history/orderDetails?orderno="+this.data.info.orderNo})}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/pointOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderItems/presaleOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderItems/presaleOrder.js';	define("subPages/shopping/orderhistory/component/orderItems/presaleOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../pages/components/widgets/func.js"),r=(e=require("../orderFunc.js"))&&e.__esModule?e:{default:e};var i=getApp(),o=require("../../../../../modules/weui/weui.js"),s=require("../../../../../utils/utilDate.js");Component({properties:{pageStyleName:String,activeIndex:Number,useNewStyle:{type:Boolean,value:!1},useNewState:{type:Boolean,value:!1},hasReward:{type:Boolean,value:!1},info:{type:Object},storeInfo:{type:Object}},data:{},lifetimes:{attached:function(){console.log("attached"),this.setData({industry:i.globalData.industry,catchInfo:this.data.info,currencySymbol:i.getCurrencySymbol()});var e=this.data.activeIndex?this.data.info:this.formateData(this.data.info);this.setData({order:e})},detached:function(){this.data._timer&&this.data._timer.stop(this.countDownRun)}},observers:{info:function(e){if(JSON.stringify(e)!=JSON.stringify(this.data.catchInfo)){var t=this.data.activeIndex?e:this.formateData(e);this.setData({order:t})}}},pageLifetimes:{show:function(){this.data._timer&&this.data._timer.start()},hide:function(){this.data._timer&&this.data._timer.stop()}},methods:{formateData:function(e){console.log("order formate");var a=!1,r=!1,o=!1,c=!0,d=!1,u=!1,l="",m="",p=this.data,g=(p.useNewState,p.useNewStyle),y=n({},e.activityObj),h=n(n({},e),y);if(h.presaleRule&&(h.sendTime="".concat(s.formatDate(s.addDays(h.restPayBeginTime.replace(/\-/g,"/"),h.presaleRule.deliveryDay)).replace(/\-/g,"."),"~").concat(s.formatDate(s.addDays(h.restPayEndTime.replace(/\-/g,"/"),h.presaleRule.deliveryDay)).replace(/\-/g,"."))),h.isOnlinePaymentCompleted=h.isOnlinePaymentCompleted||1==h.status||2==h.status,h.restPayBeginTime=h.restPayBeginTime&&h.restPayBeginTime.replace(/\-/g,"."),console.log(h),"货到付款"==h.paymentMethod)l="货到付款",1==h.state?(l="待接单",m="等待商家接单"):8==h.state?h.shipmentInfos&&h.shipmentInfos.length>0?(l="配送中",m="商家配送中"):(l="待配送",m="等待商家配送"):2==h.state?(l="配送中",m="商家配送中"):3==h.state?(l="交易取消",m="感谢您对本店的支持，欢迎再次光临"):4==h.state&&(l="交易完成",m="感谢您对本店的支持，欢迎再次光临");else if(1==h.isOnlinePaymentCompleted||this.data.isPresell){l="买家已付款",h.restPayEndTime&&0!=h.restAmount&&+new Date(h.restPayEndTime.replace(/\-/g,"/"))>+new Date&&1==h.status&&(l="等待付款",d=!0,+new Date(h.restPayBeginTime.replace(/-|\./g,"/"))>+new Date&&(l="已预订",u=!0)),h.presaleRule&&(c=!1),1==h.state?(l=g?"待发货":"待接单",m="等待商家接单"):5==h.state?(l=g?"待发货":"已接单",m="商家已接单"):8==h.state?0==h.deliveryType?h.shipmentInfos&&h.shipmentInfos.length>0?(l=g?"待收货":"配送中",m="商家配送中"):(l=g?"待发货":"待配送",m="您已付款，等待商家配送"):(l=g?"待发货":"已接单",m="商家已接单"):2==h.state?(g&&(r=!0),0==h.deliveryType?(l=g?"待收货":"配送中",m="商家配送中"):(l=g?"待收货":"请取餐",m="取餐号：".concat(h.daySeq))):3==h.state?(l="交易关闭",m="感谢您对本店的支持，欢迎再次光临"):4==h.state&&(g?(r=!0,l="待收货"):(l="交易完成",m="感谢您对本店的支持，欢迎再次光临"));var f=(h.ticketItems||[]).every((function(e){return 2==e.state&&e.refundedQuantity==e.quantity}));(h.isReceived||f)&&(r=!1,l="交易完成",m="感谢您对本店的支持，欢迎再次光临",h.isReceived=1)}else 3==h.state?(l="交易关闭",m="感谢您对本店的支持，欢迎再次光临",o=!1,c=!1,a=!1):(l="等待付款",m="请在15分钟内完成支付，超时将自动取消",o=!0,c=!1,a=!0);var v=0,T=h.payInfos&&h.payInfos.some((function(e){return 4==e.paymentMethodCode||"次卡"==e.paymentMethod})),w=JSON.stringify(h.ticketItems.map((function(e){return T&&e.comment&&e.comment.indexOf("次卡消费")>=0&&(e.comment=e.comment.replace("次卡消费",""),e.passcardTxt="备注：次卡消费",v+=Number(e.sellPrice)*e.quantity,e.totalAmount=e.originalPrice,e.quantity),{ProductId:e.productId,ProductNum:e.quantity}})));if(T&&(h.totalAmount=i.formatFloat(Number(h.totalAmount)-v,2)),console.log("formate..",T,h.totalAmount,v),1==h.status&&this.countDownStart(h.restPayBeginTime),2==h.deliveryType&&y.writeOffBeginTime&&y.writeOffEndTime?h.sendTimeTip="".concat(y.writeOffBeginTime.substr(0,10),"~").concat(y.writeOffEndTime.substr(0,10),"到店取货"):y.deliveryBeginTime&&y.deliveryEndTime&&(h.sendTimeTip="".concat(y.deliveryBeginTime.substr(0,10),"~").concat(y.deliveryEndTime.substr(0,10),"内发货")),null==h.sendTimeTip){var D=this;require.async("../../../../../marketingSubpages/pages/presell/presellFn.js").then((function(e){var n=e.getGroupWayTip(y.presaleRule);console.log("sendTimeTip",n),D.setData(t({},"order.sendTimeTip",n[2==h.deliveryType?"2":"3"]))})).catch((function(e){var t=e.mod,n=e.errMsg;console.error("path: ".concat(t,", ").concat(n))}))}return n(n({},h),{},{canReceipt:r,canCancel:a,needPay:o,buyAgain:c,readyRestPay:d,notBeginRestPay:u,payTitle:l,payDetail:m,productJsonStr:w})},countDownStart:function(e){this.setData({_timer:new a.CountdownRunOnce,endTime:e}),this.countDownRun=this.countDownRun.bind(this),this.data._timer.add(this.countDownRun),this.data._timer.start()},countDownRun:function(){console.log("runnnnnnnnnnnnnnnnnnnnnnnnnnnnn",this.data.endTime);var e=this.data.endTime;+new Date(e)<=+new Date&&this.setData(t({},"order.notBeginRestPay",!1))},toProductDetails:function(e){var t=e.currentTarget.dataset,n=t.proid,a=t.storeid;n?(0,r.default)(n,a):wx.showToast({title:"商品暂不可购买",icon:"none"})},gotoOrderDetail:function(e){var t=e.currentTarget.dataset,n=t.orderno,a=(t.sourcekey,t.orderuid),r=t.index;if(1==this.data.activeIndex){var i=this.data.orders[r];wx.setStorageSync("apptOrder",i);var o="/subPages/shopping/orderhistory/order?orderno="+n+"&type=1";i.apptUid&&(o+="&apptUid="+i.apptUid),wx.navigateTo({url:o})}else wx.navigateTo({url:"/subPages/shopping/orderhistory/order?orderno=".concat(n).concat(a?"&isPresell=1&orderUid="+a:"")})},continuePay:function(e){var t=e.currentTarget.dataset,n=t.orderno,a=t.price,r=t.userid,i=t.ispresell;this.triggerEvent("continuePay",{orderno:n,price:a,userid:r,ispresell:i,item:this.data.order})},buyAgain:function(){this.triggerEvent("buyAgain",this.data.order)},getReceived:function(){this.triggerEvent("getReceived",this.data.order)},cancelOrder:function(e){var t=this;console.log(e);var n={orderNo:e.currentTarget.dataset.orderno};wx.showModal({title:"提示",content:"确认取消该订单？",success:function(e){e.confirm?(console.log("用户点击确定"),t.cancelOrderHandler(n).then((function(){t.triggerEvent("refreshList"),o.showError("订单已取消！")})).catch((function(e){o.showError(e.message||"取消订单失败，请稍后重试！")}))):e.cancel&&console.log("用户点击取消")}})},cancelOrderHandler:function(e){return new Promise((function(t,n){i.authRequest("wxapi/Order/CancelProductOrder",e,(function(a){a.successed?(t(),i.buryingPoint(2000928,[e.orderNo,6])):n(a)}),(function(e){console.log(e),n(e)}))}))},snFeedback:function(e){var t=e.currentTarget.dataset,n=t.orderno,a=t.sn,r=t.userid,i="/accountSubpages/pages/account/commentCenter/details/details";1==this.data.activeIndex?i+="?sn=".concat(a):i+="?orderno=".concat(n),i+="&userid=".concat(r),n&&wx.navigateTo({url:i})},productImgError:function(e){var n=e.currentTarget.dataset.index,a="order.ticketItems[".concat(n,"].imageName");this.setData(t({},a,"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderItems/presaleOrder.js");
 		__wxRoute = 'subPages/shopping/orderhistory/component/orderState';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/component/orderState.js';	define("subPages/shopping/orderhistory/component/orderState.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp();Component({properties:{orderInfo:Object,useNewStyle:{type:Boolean,value:!1},isPresell:Boolean},data:{stateType:"",timer:null,noInitCutDown:!1,cutDownTime:"",isAppt:!1},lifetimes:{attached:function(){console.log(this.data.orderInfo),console.log("this.data",this.data)},detached:function(){this.data.timer&&clearInterval(this.data.timer)}},observers:{orderInfo:function(e){var a=this;console.log(e);var s="",o=!1;if((e.ticketItems||[]).every((function(t){return 2==t.state&&t.refundedQuantity==t.quantity}))&&(e.isReceived=!0),e.apptUid||3==e.orderType)return s=1==e.state?"complete":"wait",void this.setData({isAppt:!0,stateType:s});e.needPay||this.data.isPresell&&0!=e.restAmount&&2!=e.status&&4!=e.status?s="needPay":(e.state&&1!=e.state?0==e.deliveryType||e.presaleRule?(2==e.state||8==e.state?s="delivery":4==e.state&&(s=this.properties.useNewStyle&&0==e.isReceived&&"货到付款"!=e.paymentMethod?"delivery":"complete"),o=!0):2!=e.state&&8!=e.state&&4!=e.state||(s="complete"):s="wait",e.isReceived&&(o=!1,s="complete")),o&&e.ticketItems&&e.ticketItems.forEach((function(t){1===t.state&&(o=!1)})),this.setData({stateType:s}),o&&e.shipDate&&this.properties.useNewStyle&&"餐饮行业"!=t.globalData.industry&&(this.cutDown(e.shipDate),this.setData({timer:setInterval((function(){a.cutDown(e.shipDate)}),6e4)}))}},methods:{cutDown:function(t){if(console.log("cutDown"),t){var e=new Date(t.replace(/-/g,"/")).getTime()+1296e6-(new Date).getTime();if(e>0){this.setData({noInitCutDown:!0});var a=Math.floor(e/864e5);e-=864e5*a;var s=Math.floor(e/36e5);e-=36e5*s;var o=Math.floor(e/6e4);e-=6e4*o,s<10&&(s="0"+s),o<10&&(o="0"+o),console.log("".concat(a,".").concat(s,".").concat(o)),this.setData({cutDownTime:"".concat(a,"天").concat(s,"时").concat(o,"分")})}else this.data.timer&&clearInterval(this.data.timer),this.data.noInitCutDown&&weui.showMessage("订单将自动收货！").then((function(){wx.redirectTo({url:"/subPages/shopping/orderhistory/orderhistory"})}))}}}}); 
 			}); 	require("subPages/shopping/orderhistory/component/orderState.js");
 		__wxRoute = 'subPages/shopping/placeorder/footerMessages/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/footerMessages/index.js';	define("subPages/shopping/placeorder/footerMessages/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../modules/client/api").showToast,t=require("../../../../modules/store/store-Info").storeInfoStore,a=require("../../../../utils/util").openAgreementPreview,r=require("./notice").payViewFootMessageNotifications;Component({properties:{margeOrderData:Object,hasReturnPolicy:Boolean},observers:{hasReturnPolicy:function(e){this.orderAgreement(e)}},lifetimes:{attached:function(){var e;r.add(this.updateMessage.bind(this));var a=null===(e=t.get("agreements"))||void 0===e?void 0:e.find((function(e){return 6==e.useType}));a&&this.setData({fileFullPath:a.fileFullPath,storeName:t.get("name")})},detached:function(){r.remove(this.updateMessage.bind(this))}},data:{payRechargeTipsStr:null,showAgreements:!1,agreementChecked:!1,fileFullPath:""},methods:{updateMessage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.setData({payRechargeTipsStr:e.payRechargeTipsStr})},tooltipGoLink:function(){getApp().globalData.isShippingFeeAddOrder=!0;var e=this.properties.margeOrderData;wx.navigateTo({url:"/pages/customize/category?isMergeOrder=1&mtype=".concat(e.stype,"&tolal=").concat(e.total,"&sTotal=").concat(e.sTotal,"&buyNow=").concat(e.isBuyNow)})},orderAgreement:function(e){var a=t.get("rawData").IsShowNoReasonReturnAgreements;e&&a&&this.setData({showAgreements:!0})},toggleAgree:function(){this.setData({agreementChecked:!this.data.agreementChecked})},goAgreement:function(){a(this.data.fileFullPath)},checkAgreementAgree:function(){var t=this,a=this.data,r=a.showAgreements,i=a.agreementChecked;return!!r&&((!r||!i)&&(e("请先勾选我已经知晓"),this._timer&&clearTimeout(this._timer),this.setData({moving:!0},(function(){t._timer=setTimeout((function(){t.setData({moving:!1})}),820)})),!0))}}}); 
 			}); 	require("subPages/shopping/placeorder/footerMessages/index.js");
 		__wxRoute = 'subPages/shopping/placeorder/loginAlter/loginAlter';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/loginAlter/loginAlter.js';	define("subPages/shopping/placeorder/loginAlter/loginAlter.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("../../../../modules/store/store-Info").storeInfoStore,e=require("../../../../modules/store/user-info").userInfoStore,t=getApp();Component({properties:{},data:{logo:"",showSelf1:!0},lifetimes:{attached:function(){var t=e.get("rawData").isLogin,s=o.get("rawData"),a=s.storeName,n=s.logoUrl;this.setData({storeName:a,logo:n,showSelf1:!t})}},methods:{logoErr:function(){this.setData({logo:"https://imgw.pospal.cn/we/mini/image/icons/new_default_store_logo.png"})},unLogin:function(){this.setData({showSelf1:!1,showSelf2:!0})},unLogin2:function(){this.setData({showSelf1:!1,showSelf2:!1})},goLogin:function(){t.globalData._isPayViewGoLogin=!0,wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})}}}); 
 			}); 	require("subPages/shopping/placeorder/loginAlter/loginAlter.js");
 		__wxRoute = 'subPages/shopping/placeorder/newCustomerGift/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/newCustomerGift/index.js';	define("subPages/shopping/placeorder/newCustomerGift/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../modules/server/fetch").fetch,r=require("../../../../modules/store/preference-setting").preferenceSettingStore,o=require("../../../../modules/store/user-info").userInfoStore,i=require("../../../../utils/util.js");Component({properties:{},data:{showSelf:!1,showMemberReward:"0"},methods:{initData:function(t,i){var s=this;if(o.get("isLogin"))this.setData({showSelf:!1});else{var n=r.get("showMemberReward"),a=function(){return s.setData({showSelf:!0,showMemberReward:n})},c=function(e){return console.log("会员奖励模块错误",e)};1==n?this.memberPrice(t,i).then(a).catch(c):2==n?this.memberGift().then(a).catch(c):3==n&&Promise.all([this.memberPrice(t,i,!0),this.memberGift(!0)]).then((function(t){var r=e(t,2),o=r[0],i=r[1];(n={10:1,"01":2,11:3}[o+""+i])?a():c(new Error("3模式下，都不支持了"+o+i))})).catch(c)}},memberPrice:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1?arguments[1]:void 0,i=arguments.length>2?arguments[2]:void 0;return new Promise((function(s,n){r.virtualCustomer=!0,t({url:"wxapi/shopcart/Checkout",params:r,isShowLoading:!1,isShowMessage:!1}).then((function(t){if(t.successed&&t.data){var r=Number((o-t.data.TotalMoney).toFixed(2));r>0||i?(e.setData({reductionMoney:r<0?0:r}),s(r>0?1:0)):n(new Error("非会员金额 ".concat(o,"大于等于 默认会员").concat(t.data.TotalMoney)))}else n(new Error("购物车空, 或者接口错误返回"))})).catch(n)}))},memberGift:function(e){var r=this;return new Promise((function(o,s){t({url:"wxapi/CustomerAccount/CheckIfNewCustomer",params:{includeGift:!0},isShowLoading:!1,isShowMessage:!1,checkSuccessField:!1}).then((function(t){if(t.CustomerGiftItems){var n=i.getActiveGiftShowList([],t);if(n.length>0){var a=n,c=n;n.length>2&&(a=n.slice(0,2)),r.setData({newUserGifts:a,allUserGfits:c}),o(1)}else e?o(0):s(new Error("奖励项空"+JSON.stringify(n)))}else e?o(0):s(new Error(t.message||"CustomerGiftItems没有返回"))})).catch(s)}))},toggleShowMore:function(){this.setData({showMore:!this.data.showMore})},goLogin:function(){getApp().globalData._isPayViewGoLogin=!0,wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})}}}); 
 			}); 	require("subPages/shopping/placeorder/newCustomerGift/index.js");
 		__wxRoute = 'subPages/shopping/placeorder/packageOptional/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/packageOptional/index.js';	define("subPages/shopping/placeorder/packageOptional/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../modules/store/theme").themeStore,a=getApp(),t={};Component({properties:{packageData:{type:Object,value:{optionalPackageFee:0,optionalPackageItems:[]}},selectedDeliveryValue:Number,primaryTheme:{type:String,value:"#fe9a69"}},data:{product:null,products:null,fixedPackageItems:null,animationOption:{duration:300,type:"bottom"}},observers:{packageData:function(e){if(console.log("packageData",e),e){var a={};if(a.fixedPackageItems=e.fixedPackageItems||null,a.maxPackageFee=e.MaxPackageFee||null,e.optionalPackageItems){var t=e.optionalPackageItems[0];t.checked=!0,this.setData({product:t});var i=1==this.data.ativeIdx?0:this.properties.packageData.optionalPackageFee;this.setData({packageFee:i}),this.triggerEvent("changeOptionalPackageFee",{packageFee:i,isDeliveryChange:!0})}else a.product=null;this.setData(a)}},selectedDeliveryValue:function(e){console.log("optionalPackageFee  selectedDeliveryValue ",e),this._isDeliveryChange=!0,this.setPackageFee(),this.comfrim()}},lifetimes:{attached:function(){this.setData({currencySymbol:a.getCurrencySymbol(),appFontSizeStyle:e.get("appFontSizeStyle")})},detached:function(){t={}}},methods:{toggleMode:function(e){this.packageModalView||(this.packageModalView=this.selectComponent("#PackageModal")),e&&this.packageModalView.showModal(),!e&&this.packageModalView.hideModal()},showMode:function(){this.toggleMode(1)},hideModal:function(){this.toggleMode(0)},closeCallBack:function(){this.setData({ativeIdx:this.data.packageFee>0?0:1})},setPackageFee:function(e){this.properties.packageData.optionalPackageFee;var a=this.properties.selectedDeliveryValue,i=0;t[String(a)]?t[String(a)].isUse||(0,i=1):0!=a&&(0,i=1),this.setData({ativeIdx:i})},changeGroup:function(e){this.setData({ativeIdx:e.detail.value})},comfrim:function(){var e=this.data.ativeIdx,a=1==e?0:this.properties.packageData.optionalPackageFee;console.log("package comfrim....",e,a,this._isDeliveryChange),this.setData({packageFee:a}),this.triggerEvent("changeOptionalPackageFee",{packageFee:a,isDeliveryChange:this._isDeliveryChange}),t[String(this.properties.selectedDeliveryValue)]={isUse:a>0},this._isDeliveryChange=!1,this.hideModal()}}}); 
 			}); 	require("subPages/shopping/placeorder/packageOptional/index.js");
 		__wxRoute = 'subPages/shopping/placeorder/paymethodItems/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/paymethodItems/index.js';	define("subPages/shopping/placeorder/paymethodItems/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../modules/server/api"),n=require("../../../../modules/server/fetch"),i=require("../../../../modules/store/preference-setting"),s=require("../../../../modules/store/store-Info"),c=require("../../../../modules/store/theme"),u=require("../../../../modules/store/theme-style"),d=require("../../../../modules/store/user-info"),h=require("../../../../pages/components/payments/paymethodItems/payUtilFun"),l=require("../../../../utils/color"),p=require("../../../../utils/util"),f=require("../footerMessages/notice"),m=getApp();Component({properties:{paymethodSetting:Object,paymethodCardInfo:Object,paymethodChangeData:Object,notUseCombinedPayments:Boolean,totalPrice:Number,showPayView:Boolean,deliveryValue:Number,discountCacheKey:String,applyDiscountParams:Object,buyProductJSON:String,defaultCode:{type:Number,value:-1},currencySymbol:{type:String,value:"￥"},primaryTheme:{type:String,value:"#fe9a69"},isLuxuryStyle:{type:Boolean,value:!1},customerBalanceConsume:{type:Boolean,value:!1}},data:{activePayment:-1,rechargeTxt:"",chargeRuleStr:"",paymethods:[],animationOption:{duration:300,type:"bottom"}},pageLifetimes:{show:function(){this.setData(o({Balance:d.userInfoStore.get("money")},"paymethods[".concat(this.data.paymethods.findIndex((function(e){return 2==e.Code})),"].infoStr"),"（余额".concat(this.data.currencySymbol+d.userInfoStore.get("money"),"）"))),this.showTipsStr()},hide:function(){}},observers:{paymethodSetting:function(e){e&&this.createPaymethods(e)},paymethodCardInfo:function(e){var t=this;if(console.log("paymethodCardInfo",e),e){var a=this.data.paymethods,r=0;if(e.AvailableShoppingCards){var n=this.formateCards(e.AvailableShoppingCards,{Name:"购物卡支付",Code:219,DisplayName:"购物卡支付",Icon:"https://imgw.pospal.cn/we/mini/image/icons/shoppingCardPay.png"},a),i=n.cardData,s=n.payIndex,c=n.cartTotal;-1==s?(r++,a.push(i)):this.setData(o(o({},"paymethods[".concat(s,"].cards"),i.cards),"paymethods[".concat(s,"].infoStr"),i.infoStr)),this._shoppingTotal=c}if(e.AvailablePrepaidCards){var u=this.formateCards(e.AvailablePrepaidCards,{Name:"预付卡支付",Code:222,DisplayName:"预付卡支付",Icon:"https://imgw.pospal.cn/we/mini/image/icons/prepaidCardPay.png"},a),d=u.cardData,h=u.payIndex,l=u.cartTotal;-1==h?(r++,a.push(d)):this.setData(o(o({},"paymethods[".concat(h,"].cards"),d.cards),"paymethods[".concat(h,"].infoStr"),d.infoStr)),this._prepaidTotal=l}r>0&&this.setData({paymethods:a},(function(){var a=wx.getStorageSync("prepaidFirst");e.AvailablePrepaidCards&&a&&(t.selectPayMethod({detail:{value:["222"]},type:"change"}),wx.removeStorageSync("prepaidFirst"))}))}},paymethodChangeData:function(e){var t=this;if(console.log("paymethodChangeData",e),e){var a=this.data.paymethods;e.disabledCodes?a.forEach((function(a,r){e.disabledCodes.indexOf(a.Code)>=0&&t.setData(o(o({},"paymethods[".concat(r,"].isDisabled"),!0),"paymethods[".concat(r,"].checked"),!1))})):e.hideNames?a.forEach((function(a,r){e.hideNames.indexOf(a.Name)>=0&&t.setData(o({},"paymethods[".concat(r,"].hidden"),!0))})):e.clearHide?(a.forEach((function(e){e.hidden=!1,e.isDisabled=!1})),this.setData({paymethods:a})):e.showNames&&a.forEach((function(a,r){-1==e.showNames.indexOf(a.Name)&&t.setData(o({},"paymethods[".concat(r,"].hidden"),!0))}));var r=a.filter((function(e){return!e.isDisabled&&!e.hidden}));0==r.length&&(this.triggerFather({payMethod:-1}),this.setData({isShowEmpty:!0})),!r.some((function(e){return e.Code==t.data.activePayment}))&&r[0]?this.selectPayMethod({detail:{value:[String(r[0].Code)]},type:"change"}):this.setData({isShowEmpty:!1})}},totalPrice:function(e){console.log("payment————————",this._isChargeLoadDone||!this._autoFirstLoadDone&&e,this._isChargeLoadDone,this._autoFirstLoadDone,e),(this._isChargeLoadDone||!this._autoFirstLoadDone&&e)&&(this.sortRechargeRules(),this.showTipsStr())}},ready:function(){var e;this._modalTips=this.selectComponent("#ModalTips"),this.setData({AllowRecharge:s.storeInfoStore.get("rawData").AllowRecharge,bgcStyle:"--bgColor01: ".concat((0,l.color2Rgba)(u.themeStyleStore.get("themeColor1"),.1),";"),payAgreementUrl:null===(e=s.storeInfoStore.get("agreements").find((function(e){return 5==e.useType})))||void 0===e?void 0:e.fileFullPath,appFontSizeStyle:c.themeStore.get("appFontSizeStyle")})},methods:{useCard:function(e){var t=this;console.log("useCards ",e);var a=e.currentTarget.dataset,r=(a.uid,a.paycode),n=a.cardidx,i=a.idx,s="paymethods[".concat(i,"].cards[").concat(n,"].checked"),c=this.data.paymethods,u=this.data.paymethods[i].cards[n],d=this.properties.notUseCombinedPayments,h=c.filter((function(e){return e.checked}));console.log(u,!u.checked),this.setData(o({},s,!u.checked),(function(e){var a=219==r?"shoppingCardUids":"prepaidCardUids",n=c[i].cards.filter((function(e){return e.checked})).map((function(e){return e.uid}));if(console.log(n,c.filter((function(e){return e.checked})).some((function(e){return e.Code==r}))),h.some((function(e){return e.Code==r}))){if(0==n.length){if(!(c.filter((function(e){return e.checked})).length>1))return void t.setData(o({},s,!0));t.setData(o({},"paymethods[".concat(i,"].checked"),!1))}t.triggerFather(o({refreshCard:!0},a,n))}else 0!=n.length&&(d?(c.forEach((function(e,a){t.setData(o({},"paymethods[".concat(a,"].checked"),a==i))})),t.triggerFather(o(o(o({},a,n),"payMethod",r),"payMethodTxt",219==r?"CustomerBalance":"Cash"))):t.setData(o({},"paymethods[".concat(i,"].checked"),!0)));h.map((function(e){return e.Code})).join(",")==t.data.paymethods.filter((function(e){return e.checked})).map((function(e){return e.Code})).join(",")||d||t.selectPayMethod({detail:{value:t.data.paymethods.filter((function(e){return e.checked})).map((function(e){return String(e.Code)}))},type:"change"}),t.showTipsStr()}))},selectPayMethod:function(e){var t=this,a=e.detail.value,o=e.type,r=this.data.paymethods,n=this.properties.notUseCombinedPayments;console.log("selectpaymenthod____",e,this.data.notUseCombinedPayments);var i=d.userInfoStore.get("money")-this.data.totalPrice>=0,s=this._shoppingTotal-this.data.totalPrice>=0,c=this._prepaidTotal-this.data.totalPrice>=0;if("change"==o&&a.length>0){r.forEach((function(e){if(console.log(n,a.indexOf(String(e.Code))),n)e.checked=a[a.length-1]==e.Code;else{var o=a[a.length-1];1==o||10==o?e.checked=o==e.Code:(a=a.filter((function(e){return 1!=e&&10!=e})),e.checked=a.indexOf(String(e.Code))>=0),t._wxPayCode&&a.includes(String(t._wxPayCode))&&(s&&a.includes("219")||c&&a.includes("222")||i&&a.includes("2"))&&(e.checked=o==e.Code)}219!=e.Code&&222!=e.Code||(!e.checked||e.checked&&e.cards.every((function(e){return!e.checked})))&&e.cards.forEach((function(t){t.checked=e.checked&&t.isDefualChecked}))}));var u={paymethods:r},h=r.filter((function(e){return e.checked})),l=n||1==h.length;if(u.paymentNames=h.map((function(e){return e.Name})),l){var p=h[0].Code;if(u.payMethod=p,u.payMethodTxt=2==p||219==p?"CustomerBalance":"Cash",219==p||222==p)u[219==p?"shoppingCardUids":"prepaidCardUids"]=h[0].cards.filter((function(e){return e.checked})).map((function(e){return e.uid}))}else{var m=h.filter((function(e){return 2!=e.Code&&219!=e.Code&&222!=e.Code})),g=h.filter((function(e){return 219!=e.Code&&222!=e.Code})),y=h.find((function(e){return 219==e.Code})),C=h.find((function(e){return 222==e.Code}));h.some((function(e){return 2==e.Code}))&&m[0]?(u.displayPayMethod=m[0].Code,u.payMethod2=2,u.payMethod=2,u.payMethodTxt="CustomerBalance"):g[0]?u.payMethod=g[0].Code:h[0]&&(u.payMethod=h[0].Code),u.payMethodTxt=h.some((function(e){return 2==e.Code||219==e.Code}))?"CustomerBalance":"Cash",y&&(u.shoppingCardUids=y.cards.filter((function(e){return e.checked})).map((function(e){return e.uid}))),C&&(u.prepaidCardUids=C.cards.filter((function(e){return e.checked})).map((function(e){return e.uid})))}h.every((function(e){return[222,2].includes(Number(e.Code))}))||(this.setData({activeRuleUid:-1,payRechargeTipsStr:null,beUseCouponStr:null,showGiftsPop:!1,giftCanUseCouponsLeng:0}),f.payViewFootMessageNotifications.notify({payRechargeTipsStr:null}),this._activeCouponUid=null),u.cannotCreateOrder=this.cannotCreateOrder,u.isRechargePay=this.data.activeRuleUid&&-1!=this.data.activeRuleUid,this.setData({paymethods:r,activePayment:u.payMethod}),u.payMethod>900&&u.payMethod<910&&(u.payMethod=900),console.log("triggerData",u),this.triggerFather(u)}},createPaymethods:function(e){var t,a=d.userInfoStore.get("isLogin"),o=(0,h.GeneratePayments)(e,!0),r=o.paymethods,n=o.payMethodTxt,i=o.payMethod;this._wxPayCode=null===(t=r.find((function(e){return"微信支付"==e.Name})))||void 0===t?void 0:t.Code,this.setData({activePayment:i,paymethods:r,isLogin:a,Balance:d.userInfoStore.get("money")}),this.properties.showPayView&&this.autoUseCombinedPay()||this.triggerFather({paymethods:r,payMethodTxt:n,payMethod:i,isOnlyOne:!0,paymentNames:r.filter((function(e){return e.checked})).map((function(e){return e.Name}))}),this._isChargeLoadDone||this.loadChargeRules()},formateCards:function(e,t,o){var r=this,n=function(e){var t=e.Amount;return void 0!==e.RealUseAmount&&(t=e.RealUseAmount),void 0!==e.CanUseAmount&&(t=e.CanUseAmount),t},i=a(a({},t),{},{cards:e.map((function(e){var t=n(e);return{cardPrice:e.Balance,amount:t,cardName:e.Name,infoStr:"(可用".concat(r.properties.currencySymbol+t,")"),uid:e.Uid,id:e.Id,isDefualChecked:t>0,disabled:0==t}})),infoStr:1==e.length?"(可用".concat(this.properties.currencySymbol+n(e[0]),")"):null}),s=o.findIndex((function(e){return e.Code==t.Code}));return-1!=s&&i.cards.forEach((function(e){var t=o[s].cards.find((function(t){return t.uid==e.uid}));t&&(e.checked=t.checked)})),{cardData:i,payIndex:s,cartTotal:i.cards.reduce((function(e,t){return e+t.amount}),0)}},loadChargeRules:function(){var e=this;m.getMemberCenterStoreData((function(t){if(e.setData({rechargeToOther:t.RechargeTo,AllowRecharge:t.AllowRecharge,RechargeOnlyFix:t.RechargeOnlyFix}),t.AllowRecharge){var a={storeId:t.RechargeTo||m.storeId(),includeOutOfCycle:!1,ruleTypes:"0,1"};t.RechargeTo&&(a.subUserId=m.storeId()),(0,n.fetch)({url:"wxapi/customeraccount/LoadChargeRules",params:a,isShowMessage:!1}).then((function(a){a.successed&&m.getSensitiveWords((function(){var o="",r=m.globalData.sensitiveWords.recharge,n=a.chargeRules;if(n.length>0){var i=a.chargeRules[0];if(o=r+(e.data.currencySymbol+i.ChargeAmount)+"赠送"+i.GiftDesc,1==m.getGlobalByKey("_hidePayViewRechargeList"))return void e.setData({showChargeBtn:!0,chargeRuleStr:o,rechargeTxt:r});e._normalList=e.formatRules(n.filter((function(e){return 1!=e.RuleType}))),e._autoList=n.filter((function(e){return 1==e.RuleType}));var s=e._normalList;e._autoList.length>0&&(e._autoList.sort((function(e,t){return(null==e?void 0:e.ChargeAmount)-(null==t?void 0:t.ChargeAmount)})),e.properties.totalPrice&&(s=(0,p.autoChargeGetRule)(e._autoList,e.properties.totalPrice).slice(0,1).concat(s))),e.setData({chargeRules:s,showMoreRulesTxt:s.length>1}),e._isChargeLoadDone=!0,e.sortRechargeRules(),e.showTipsStr()}e.setData({showChargeBtn:!t.RechargeOnlyFix&&0==a.chargeRules.length,chargeRuleStr:o,rechargeTxt:r})}))})),t.RechargeTo&&(0,n.fetch)({url:"wxapi/checkout/GetPayInfo",params:{storeId:t.RechargeTo}}).then((function(t){var a=t.EnableThirdPartyPayMethod,o=t.ThirdPartyPayMethods,r=t.EnableWxPayMethod;a&&o[0]?(e._rechargePayCode=o[0].Code,o.length>1&&(e._payThirdName=o[0].Name,o.some((function(e){return"aomenxgd"==e.Name}))&&(e._payThirdName="aomenxgd"))):r&&(e._rechargePayCode=4)}))}}))},sortRechargeRules:function(){var e,a,o=i.preferenceSettingStore.get("rechargeOrderType"),r=this.data,n=r.totalPrice;r.chargeRules;if(null!==(e=this._normalList)&&void 0!==e&&e.length&&n)if(2==o){var s=Math.min.apply(Math,t(this._normalList.filter((function(e){return e.diffTotal=Number(e.ChargeAmount)-Number(n),e.diffTotal>=0})).map((function(e){return e.diffTotal})))),c=this._normalList.findIndex((function(e){return e.diffTotal==s}));if(c>-1){var u=t(this._normalList),d=u.splice(c,1);u.unshift.apply(u,t(d));var h=(0,p.autoChargeGetRule)(this._autoList,n).slice(0,1)||[];this.setData({chargeRules:h.concat(u)})}}else if(3==o){var l=(0,p.autoChargeGetRule)(this._autoList,n).slice(0,1)||[];this.setData({chargeRules:l.concat(this._normalList.filter((function(e){return e.ChargeAmount>=n})))})}else this.setData({chargeRules:(0,p.autoChargeGetRule)(this._autoList,n).slice(0,1).concat(t(this._normalList)).filter((function(e){return!!e}))});else null!==(a=this._autoList)&&void 0!==a&&a.length&&n>0&&this.setData({chargeRules:(0,p.autoChargeGetRule)(this._autoList,n).slice(0,1).concat(t(this._normalList))})},formatRules:function(e){var t=this,a=[];return e.forEach((function(e){if(1!=e.ChargeType){var o=!0;if(e.StartDate){var r=e.StartDate.replace(/\-/g,"/");new Date<=new Date(r)&&(o=!1)}if(e.ExpiredDate){var n=e.ExpiredDate.replace(/\-/g,"/");e.endTimeStr=n;var i=new Date(n);if("Invalid Date"!=i){var s=new Date(n);s=s.setDate(i.getDate()-7),new Date(s)<new Date&&new Date<i&&o&&(e.showEndTip=!0)}}if(e.GiftItems&&e.GiftItems.length>0&&e.GiftItems.some((function(e){return 1===e.GiftType}))){var c=[],u="立赠";e.GiftItems.forEach((function(e){1===e.GiftType&&e.RewardType>0&&e.RewardType<=3&&(u="分期赠送");var a=t.formatGifts(e);a&&c.push(a)})),c.length>0&&(e.giftList=c),e.rewardTypeTxt=u}"0"==e.ChargeAmount&&m.getGlobalByKey("_testPaymentChargeNumber")&&(e.ChargeAmount=m.getGlobalByKey("_testPaymentChargeNumber")),o&&a.push(e)}})),1==i.preferenceSettingStore.get("rechargeOrderType")&&a.sort((function(e,t){return t.RuleId-e.RuleId})),a},formatGifts:function(e){var t="";switch(e.GiftType){case 0:t="".concat(this.data.currencySymbol).concat(e.GiftAmount,"余额");break;case 1:t="".concat(this.data.currencySymbol).concat(e.GiftAmount).concat(e.GiftName," ").concat(this.cardDetail(e));break;case 2:t="".concat(e.GiftPoint,"会员积分");break;case 3:t="".concat(e.RewardTimes,"张").concat(e.GiftName)}return t},cardDetail:function(e){var t="";switch(e.RewardType){case 1:t="分".concat(e.RewardTimes,"次到账，每次间隔").concat(e.RewardCycle,"天");break;case 2:t="分".concat(e.RewardTimes,"次到账，每次间隔").concat(e.RewardCycle,"周");break;case 3:t="分".concat(e.RewardTimes,"次到账，每次间隔").concat(e.RewardCycle,"月");break;default:t="立赠"}return"(".concat(t,")")},selectRecharge:function(e){var t=this,a=e.currentTarget.dataset.uid,o=this.data,r=o.activeRuleUid,n=o.paymethods,i=o.RechargeOnlyFix;if(!d.userInfoStore.get("isLogin"))return m.globalData.__activeRechargeRuleUid=a,void this.goLogin();var s=!1,c=n.filter((function(e){return e.checked}));if(!c.every((function(e){return[222,2].includes(Number(e.Code))}))){if(!n.some((function(e){return 2==e.Code})))return void wx.showToast({title:"请先选择会员余额支付方式！",icon:"none"});a!=r&&(this.selectPayMethod({detail:{value:["2"]},type:"change"}),s=!0)}if(c.some((function(e){return 219==e.Code})))wx.showToast({title:"购物卡支付暂不支持储值并支付！",icon:"none"});else{var u=!1;if(i)this.getPayTipsData(a,this.properties.totalPrice).needPayPrice>0&&(u=!0);this.cannotCreateOrder=u,this.setData({activeRuleUid:a==r?-1:a},(function(e){t.showTipsStr(s)}))}},getPayTipsData:function(e,t){var a=this.data,o=a.chargeRules,r=void 0===o?[]:o,n=a.Balance,i=a.paymethods,s={chargeAmount:0,givePrice:0,needPayPrice:0,cardsTotal:0,totalPrice:t,balance:n},c=r.find((function(t){return t.RuleUId==e}));if(c){var u=0,d=0,h=Number(c.ChargeAmount||0);i.forEach((function(e){e.cards&&(u=e.cards.filter((function(e){return e.checked})).reduce((function(e,t){return e+t.amount}),u))})),c.GiftItems.length>0?c.GiftItems.forEach((function(e){0==e.GiftType&&(d+=e.GiftAmount||0)})):0==c.GiftType&&(d+=c.GiftAmount?c.GiftAmount:c.GiftDesc?parseInt(c.GiftDesc):0),s.balance=Number(n),s.needPayPrice=this.forNum(t-n-u-d-h),s.chargeAmount=h,s.givePrice=d,s.cardsTotal=u}return s},getUesCouponTotal:function(e){var t,a=this,o=this._normalList.find((function(e){return e.RuleUId==a.data.activeRuleUid}));if(this.setData({beUseCouponStr:null,giftCanUseCouponsLeng:0}),e||!o||!(o.GiftPromotionCoupon&&o.GiftPromotionCoupon.makeAble||null!==(t=o.GiftItems)&&void 0!==t&&t.some((function(e){var t;return 3==e.GiftType&&(null===(t=e.GiftPromotionCoupon)||void 0===t?void 0:t.makeAble)}))))return Promise.resolve(-1);var r=o.GiftPromotionCoupon?[o.GiftPromotionCoupon.txtUid]:o.GiftItems.filter((function(e){var t;return 3==e.GiftType&&(null===(t=e.GiftPromotionCoupon)||void 0===t?void 0:t.makeAble)})).map((function(e){return e.GiftPromotionCoupon.txtUid}));return this.getAvailableCoupons(r).then((function(e){var t,n=(null===(t=e.AvailablePromotionCoupons)||void 0===t?void 0:t.filter((function(e){return r.includes(e.TxtUId)&&e.AfterUseAmount<a.properties.totalPrice})))||[];return console.log("GetAvailableCoupons",e,n),0==n.length?Promise.resolve(-1):(a._canUseCoupons=n,a.setData({giftCanUseCouponsLeng:Math.min(r.length,n.length)}),a.getGiftItems(o,n),a.applyCoupons(n[0]).then((function(e){var t=e.totalMoney;e.usedCoupons;return Promise.resolve(t)})))}))},getAvailableCoupons:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;return(0,n.fetch)({url:"wxapi/checkout/GetAvailableCoupons",params:{couponUids:e,discountCacheKey:this.properties.discountCacheKey}})},applyCoupons:function(e){var t=this,a=this.properties.applyDiscountParams||{shopcartItemsDirect:this.properties.buyProductJSON||null,payment:2};return a.couponUids=[e.TxtUId],(0,n.fetch)({url:"wxapi/order/applydiscount",params:a}).then((function(o){console.log("applydiscount----",o);var r,n=-1,i=o.usedCoupons,s=o.TotalMoney,c=i.find((function(t){return t==e.TxtUId}));null!=i&&i.length&&c&&(n=s,(null===(r=a.couponCodes)||void 0===r?void 0:r.length)&&(t._applyDiscCouponCodes=a.couponCodes),t._activeCouponUid=c,t.setData({beUseCouponStr:e.Name}));return Promise.resolve({totalMoney:n,usedCoupons:i})}))},getGiftItems:function(e,t){var a=this,o=[],r=function(e){return"https://imgw.pospal.cn/we/mini/image/icons_v2/gift-".concat({0:"money",1:"shoppingcart",2:"point",3:"coupon",5:"pass"}[e],".png")};e.GiftPromotionCoupon?o.push({name:e.GiftPromotionCoupon.name,img:r("3"),subTxt:"本单可用",showSelected:t.some((function(t){return t.TxtUId==e.GiftPromotionCoupon.txtUid})),active:e.GiftPromotionCoupon.name==t[0].Name,uid:e.GiftPromotionCoupon.txtUid}):e.GiftItems&&(o=e.GiftItems.map((function(e){var o=e.GiftName,n=e.RewardTimes,i=e.GiftAmount,s=e.GiftType,c=e.GiftPromotionCoupon,u=e.GiftPoint,d=o?"".concat(o,"*").concat(n):"".concat(0==s?"".concat(a.properties.currencySymbol).concat(i,"余额"):"".concat(u,"积分")),h=!1,l=!1,p=0==s?"本单可用":"";return 3==s&&(h=t.some((function(e){return e.TxtUId==c.txtUid})),l=c.name==t[0].Name,p=h?"本单可用"+(n>1?"1张":""):""),{name:d,img:r(s),subTxt:p,showSelected:h,active:l,uid:null==c?void 0:c.txtUid}}))),this.setData({giftItems:o})},selectGfit:function(e){var t=this,a=e.currentTarget.dataset.uid,r=this.data.giftItems,n=r.findIndex((function(e){return e.uid==a}));if(a&&-1!=n){this.setData(o({},"giftItems[".concat(n,"].active"),!r[n].active)),r.forEach((function(e,a){e.showSelected&&a!=n&&t.setData(o({},"giftItems[".concat(a,"].active"),!1))}));var i=r.filter((function(e){return e.active}));0==i.length?(this.setData({beUseCouponStr:null,showGiftsPop:!1}),this._activeCouponUid=null,this.calculatePrice(this.properties.totalPrice)):this.applyCoupons(this._canUseCoupons.find((function(e){return i[0].uid==e.TxtUId}))).then((function(e){var a=e.totalMoney;e.usedCoupons;a=a>=0?a:t.properties.totalPrice,console.log("totalMoney",a,t.properties.totalPrice),t.calculatePrice(a),t.setData({showGiftsPop:!1})}))}},showTipsStr:function(e){var t=this,a=this.data.activeRuleUid,o=a&&-1!=a;if(!o)return this.setData({payRechargeTipsStr:null}),f.payViewFootMessageNotifications.notify({payRechargeTipsStr:null}),void this.triggerEvent("RechargeChange",{cannotCreateOrder:this.cannotCreateOrder,isPay:o,payRechargeTipsStr:null,rechargeAmount:0,totalPayPrice:0});this.getUesCouponTotal(e).then((function(e){e=e>=0?e:t.properties.totalPrice,t.calculatePrice(e)}))},calculatePrice:function(e){var t,a=this.data,o=a.activeRuleUid,r=a.currencySymbol,n=a.RechargeOnlyFix,i=null,s=o&&-1!=o,c=0,u=this.getPayTipsData(this.data.activeRuleUid,e),d=u.chargeAmount,h=void 0===d?0:d,l=u.givePrice,p=u.needPayPrice,m=u.totalPrice,g=u.balance,y=u.cardsTotal;this.needPayPrice=p,t=this.chargeAmount=h,c=h;var C=["帮您算账：本次选择储值|".concat(h,"|")];if(l&&C.push("即可获赠|".concat(l,"|")),p>0)n?this.properties.customerBalanceConsume||C.push("您需再次支付|".concat(p,"|")):(c=this.forNum(h+p),C.push("您额外储值|".concat(p,"|, 储值总金额|").concat(c,"|")));else{var v=y-m;C.push("支付后余额|".concat(this.forNum((v>0?0:v)+g+l+h),"|"))}var P=C.join(", ")+"; ";i=[],P.split("|").forEach((function(e){isNaN(e)?i.push({txt:e}):i.push({isPrice:!0,txt:r+e})})),this.setData({payRechargeTipsStr:i}),f.payViewFootMessageNotifications.notify({payRechargeTipsStr:i}),this.triggerEvent("RechargeChange",{cannotCreateOrder:this.cannotCreateOrder,isPay:s,payRechargeTipsStr:i,rechargeAmount:t,totalPayPrice:c})},forNum:function(e){return Number(parseFloat(Number(e).toPrecision(12)).toFixed(2))},goRuleDetails:function(e){var t=e.currentTarget.dataset.uid,a=this.data.chargeRules.find((function(e){return e.RuleUId==t}));if(!a.empty)try{a.payMethod=this.data.paymethods.filter((function(e){return-1==[2,1,10,219,222].indexOf(e.Code)}))[0].Code;var o=!0;if(a.StartDate){var r=a.StartDate.replace(/\-/g,"/");new Date<=new Date(r)&&(o=!1)}a.isStarted=o,wx.setStorageSync("actionRecharge",a),wx.navigateTo({url:"/accountSubpages/pages/account/pay/actionRecharge"})}catch(e){console.log(e)}},doRecharge:function(){var e=this;return this._balance=d.userInfoStore.get("balance"),this.cannotCreateOrder?new Promise((function(t,a){e.doCustomerRecharge().then(e.requestPayment).then(e.refreshBalance).then((function(r){var n=r.balance;e._balance=n;var i=e.getPayTipsData(e.data.activeRuleUid,e.properties.totalPrice).needPayPrice;e.setData({Balance:res}),e.setData(o(o({},"paymethods[".concat(e.data.paymethods.findIndex((function(e){return 2==e.Code})),"].infoStr"),"（余额".concat(e.data.currencySymbol+e._balance,"）")),"hiddenBtn",i>0)),i>0?(e._modalTips.showModal(),setTimeout((function(t){e._modalTips.hideModal(),e.selectRecharge({currentTarget:{dataset:{uid:-1}}})}),1500),console.log({balance:e._balance,rechargeNo:e._rechargeOrderNo},e._rechargeOrderNo),a({balance:e._balance,rechargeNo:e._rechargeOrderNo})):(e.resolveFuncCache=t,e._modalTips.showModal(),e.rejectFuncCache=a)}),(function(e){a(e)}))})):(this.refreshBalance=this.refreshBalance.bind(this),this.doCustomerRecharge().then(this.requestPayment).then(this.refreshBalance))},refreshBalance:function(){var t=this;return new Promise((function(a,o){Promise.all([t.findUserBalance(),t.refreshCouponCode()]).then((function(o){var r=e(o,2),n=r[0],i=r[1];a({balance:Number((n.balance-0).toFixed(2)),rechargeNo:t._rechargeOrderNo,couponCode:i})}))}))},findUserBalance:function(){var e=this;return new Promise((function(t,a){var o=0;setTimeout((function(a){return function a(){(0,r.FindImmediateInfo)().then((function(r){r.balance>e._balance||o>5?t({balance:Number((r.balance-0).toFixed(2)),rechargeNo:e._rechargeOrderNo}):setTimeout((function(e){return a()}),500),o++}))}()}),300)}))},refreshCouponCode:function(){var e=this,t=0;return new Promise((function(a,o){if(e._activeCouponUid){!function r(){e.getAvailableCoupons().then((function(n){var i=n.AvailablePromotionCoupons,s=(void 0===i?[]:i).find((function(t){return!(e._activeCouponUid!=t.TxtUId||e._applyDiscCouponCodes&&e._applyDiscCouponCodes.includes(t.Code))}));s?a(s.Code):t<5?(t++,setTimeout(r,500)):o(new Error("未找到这张券，或者这张券现在不可用了。"))}))}()}else a()}))},doCustomerRecharge:function(){var e=this;return new Promise((function(t,a){var o=e.data.paymethods.filter((function(e){return-1==[2,1,10,219,222].indexOf(e.Code)}));if(o[0]){!e._activeCouponUid&&e.showTipsStr();var r=e.chargeAmount;e.data.RechargeOnlyFix||(r+=e.needPayPrice>0?e.needPayPrice:0);var i={storeId:e.data.rechargeToOther||m.storeId(),totalAmount:r,chargeRuleUid:e.data.activeRuleUid,payMethod:e._rechargePayCode||o[0].Code,paymentName:e._payThirdName&&e._rechargePayCode?e._payThirdName:o[0].Name,orderAmount:e.properties.totalPrice};e.data.rechargeToOther&&(i.subUserId=m.storeId()),(0,n.fetch)({url:"wxapi/customeraccount/CustomerRecharge",params:i,resultName:"noCheckResult"}).then((function(o){console.log("支付成 ",o),o.successed?(e._rechargeOrderNo=o.orderNo,console.log(e._rechargeOrderNo),t(o.result)):a(o.message)}),a)}else a("暂无可用支付方式!")}))},requestPayment:function(e){return new Promise((function(t,a){wx.requestPayment({timeStamp:e.timeStamp,nonceStr:e.nonceStr,package:e.package,signType:e.signType,paySign:e.paySign,success:function(e){t()},fail:function(e){a({isCancel:!0,msg:e.errMsg})}})}))},confirmTips:function(){this.resolveFuncCache&&this.resolveFuncCache({balance:this._balance,rechargeNo:this._rechargeOrderNo}),this._modalTips.hideModal()},closeTipsView:function(){this.selectRecharge({currentTarget:{dataset:{uid:-1}}}),console.log(this._balance),this.rejectFuncCache&&this.rejectFuncCache({balance:this._balance,rechargeNo:this._rechargeOrderNo}),this._modalTips.hideModal()},goCharge:function(e){var t=e.currentTarget.dataset.type;if(this.data.isLogin){var a="";1==t&&(a="&tn=".concat(this.properties.totalPrice)),wx.navigateTo({url:"/accountSubpages/pages/account/pay/pay?type=balance&needBack=1&payNow=1"+a})}else this.goLogin()},goLogin:function(){console.log("goLogin"),m.globalData._isPayViewGoLogin=!0,wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})},triggerFather:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.payMethod>900&&e.payMethod<910&&(e.payMethod=900),this.triggerEvent("selectPayMethod",e)},autoUseCombinedPay:function(){var e=this.data,t=e.Balance,a=e.paymethods,o=void 0===a?[]:a,r=this.properties,n=r.totalPrice,i=r.notUseCombinedPayments;if(0==o.length||!n||!t)return!1;var s=o.filter((function(e){return-1==[2,1,10,219,222].indexOf(Number(e.Code))})),c=!i&&n>t&&s[0]&&!this._isLoadAutoUseCombinedPayDone;return c&&this.selectPayMethod({detail:{value:["2",String(s[0].Code)]},type:"change"}),this._isLoadAutoUseCombinedPayDone=!0,c},formatNum:function(e){},runAutoRecharge:function(){var e;if(null!==(e=this._autoList)&&void 0!==e&&e.length){var t=this.properties.totalPrice,a=[];t>0&&(a=(0,p.autoChargeGetRule)(this._autoList,t)),this.setData({autoChargeRules:a})}},openAgree:function(){(0,p.openAgreementPreview)(this.data.payAgreementUrl)},toggleMore:function(){this.setData({showMoreRule:!this.data.showMoreRule})},toggleGiftsPop:function(){this.setData({showGiftsPop:!this.data.showGiftsPop})}}}); 
 			}); 	require("subPages/shopping/placeorder/paymethodItems/index.js");
 		__wxRoute = 'subPages/shopping/placeorder/recommendList/recommendList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/recommendList/recommendList.js';	define("subPages/shopping/placeorder/recommendList/recommendList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/defineProperty");require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),o=getApp(),i=require("./recommendService.js").initCartService(),a=require("../../../../modules/store/theme.js").themeStore,s={};Component({properties:{isShow:{type:Boolean,value:!1},isBuyNow:{type:Boolean,value:!1},list:{type:Array,value:[]},cartKey:String},data:{innerShow:!1,renderList:[],choseAttr:null,choseInitData:{},productsCache:{},showRemove:!1,removeDataList:[],checkedRemove:[],recUids:{}},lifetimes:{attached:function(){var t=this;this.setData({buttonIcon:a.get("buttonIcon"),buttonStyle:a.get("buttonStyle"),currencySymbol:o.getCurrencySymbol()}),this.properties.cartKey?i.setCartKey(this.properties.cartKey,null):this.properties.isBuyNow&&this.setData({cartType:"777",cartKey:"Rec_"+(new Date).getTime()+parseInt(1e3*Math.random(),10)},(function(){i.setCartKey(t.data.cartKey,t.data.cartType)})),this.data.isShow&&setTimeout((function(){t.setData({innerShow:!0},(function(){t.formateList()}))}),10)},detached:function(){i.cartKey&&i.removeCartKey(),i.clear((function(){}),!1)}},methods:{attrSure:function(){var t=this;console.log("parent test");var e=this.selectComponent("#commonAttr"),r=e.confirmCart();if(r){var o=i.find(r.productId,r.shopItemAttrs),a={};if(0!=o.length)if(o.map((function(t){t.PackageSerial||(a=t)})),0!=Object.keys(a).length){var s=a.ProductNum+r.numOfProduct;"rejected"===i.resolveStock({source:{ProductNum:s,Stock:a.stock||a.Stock,IgnoreStock:a.ignoreStock||a.IgnoreStock}}).status||(a.ProductNum=s,this.tabToggle(),this.updateAllItems())}else a=i.add(r.productId,r.product.name,r.sellPrice,r.shopItemAttrs,!0,(function(){a.ProductNum=r.numOfProduct,t.tabToggle(),t.updateAllItems()}),r.specifications,{ignoreStock:r.product.ignoreStock,stock:r.product.stock},r.product);else a=i.add(r.productId,r.product.name,r.sellPrice,r.shopItemAttrs,!0,(function(){a.ProductNum=r.numOfProduct,t.tabToggle(),t.updateAllItems()}),r.specifications,{ignoreStock:r.product.ignoreStock,stock:r.product.stock},r.product)}console.log(r),console.log(e.data)},formateList:function(){var t=this,e=this,i=this.data.list.map((function(t){var i=t.id,a=o.globalData,s=a.industry,n=a.allowStockBelowZero,c=t.defaultproductimage.imagepath.replace("_640x640","_200x200"),u=t.baseQuantity?t.baseQuantity:"",d=e.ft_c(t.sellPrice);t.productSeriesMinPrice&&t.productSeriesMaxPrice&&t.productSeriesMinPrice!=t.productSeriesMaxPrice&&(d=t.productSeriesMinPrice+"~"+t.productSeriesMaxPrice);var l=e.getUniqueIdentify(t),m=!(!t.ignoreStock&&!n),h="";!n&&t.isOutOfStock&&(h="yb-isoutofstock");var p={};if(t.attribute8&&1==t.attribute8?(p.clothes=!0,p.value=t.attribute5,p.isUseSpu=!0):t.attribute5?(p.isUseSpu=!0,p.spu=!0,p.value=t.attribute5):t.barcode&&t.barcode.indexOf("-")>0?(p.isUseSpu=!1,s&&"服装鞋帽"==s?(p.clothes=!0,p.value=t.barcode):(p.normal=!0,p.value=t.barcode)):(p.noSeries=!0,p.value=i),t.productSeries&&t.productSeries.length>0){p.pUids=t.uid;for(var f=0;f<t.productSeries.length;f++)p.pUids+="|".concat(t.productSeries[f].uid)}else p.pUids=t.uid;return r(r({},t),{},{imgUrl:c,baseQuantity:u,sellPriceTxt:d,outOfStockTxt:h,fontBarcode:l,openType:p,ignoreStock:m})}));this.setData({renderList:i},(function(){t.initUpdateAllItems()}))},initUpdateAllItems:function(){var t=this;i.syncCart((function(){t.updateAllItems()}),!0,!0)},updateAllItems:function(){var t=this,e=i.find();console.log(e);var r={};e.forEach((function(e){var o=e,i=t.getUniqueIdentify(o);r[i]?r[i]=r[i]+o.ProductNum:r[i]=o.ProductNum}));for(var o=0;o<e.length;o++){var a=e[o],s=a,n=t.getUniqueIdentify(s);void 0!==r[n]&&(a.ProductTotalNum=r[n]),null!=a.PackageSerial?t.updateItem(a,!0):t.updateItem(a)}},_ativeCartItems:[],updateItem:function(t){var e=this.data.renderList;console.log(t);var r=this.getUniqueIdentify(t),o=[];console.log(e,t),e.forEach((function(e){e.fontBarcode==r&&(e.value=t.ProductNum,t.ProductTotalNum&&t.ProductNum<t.ProductTotalNum&&(e.value=t.ProductTotalNum),o.push(t))})),this._activeCartItems=o.filter((function(t){return t.ProductNum>0})),this.setData({renderList:e})},getUniqueIdentify:function(t){var e=t.Barcode||t.barcode,r=t.attribute8||t.Attribute8,o=t.attribute5||t.Attribute5;return r&&1==r?o:o||(e&&e.indexOf("-")>0?e.split("-")[0]:e)},tapAdd:function(t){var e=this,r=this,o=t.currentTarget.dataset.item;if(!o.outOfStockTxt){console.log(o);var a=o.id,s=o.baseQuantity,n=o.openType,c=o.sellPrice,u=o.stock,d=o.name,l=o.ignoreStock;n.noSeries&&this.hasAttributesById(n.value,(function(t){if("1"===t)e.tabToggle(n);else{var m=e.data.renderList.filter((function(t){return t.id==a}));s?i.addWithNum(a,s,d,c,[],!0,(function(){r.updateAllItems()}),null,{stock:u,ignoreStock:l,uid:o.uid},m[0]):i.add(a,d,c,[],!0,(function(){r.updateAllItems()}),null,{stock:u,ignoreStock:l,uid:o.uid},m[0])}})),(n.clothes||n.normal||n.spu)&&this.tabToggle(n)}},tapReduce:function(t){var e=this,r=t.currentTarget.dataset.opentype;console.log(r);var o=i.findByFrontBarcode(r);o.length>0&&(o.forEach((function(t){var r=[];if(t.checked=!1,t.ProductNum>0)if(t.CartItemAttributes&&t.CartItemAttributes.length>0)for(var o in e.makeManySizesAttrs(t)&&r.push(e.makeManySizesAttrs(t)),t.CartItemAttributes){var i=t.CartItemAttributes[o];r.push(" ["),r.push(i.attributeName),r.push("]")}else e.makeManySizesAttrs(t)&&r.push(e.makeManySizesAttrs(t));t.attrTxt=r.join("")})),this.setData({showRemove:!0,removeDataList:o})),console.log(o)},removeEleClose:function(t){var r=this,o=t.currentTarget.dataset.type;if(console.log(o),o){var a=this.data.checkedRemove;if(console.log(a),a.length>0){var s,n=e(a);try{for(n.s();!(s=n.n()).done;){var c=s.value;i.minusByCartIdxWithNum(c,999999999,!1)}}catch(t){n.e(t)}finally{n.f()}r.setData({showRemove:!1,removeDataList:[]},(function(){r.updateAllItems()}))}else wx.showToast({title:"请选择删除项！",icon:"none"})}else this.setData({showRemove:!1,removeDataList:[]})},checkRemove:function(t){console.log(t);var e=t.detail.value,r=this.data.removeDataList;r.forEach((function(t){e.includes(t.CartIdx+"")?t.checked=!0:t.checked=!1})),this.setData({removeDataList:r,checkedRemove:e})},makeManySizesAttrs:function(t){var e=o.doAttrs(t).map((function(t){return" ["+t+"]"})).join("");return console.log(e),""!=e&&e},hasAttributesById:function(t,e){s[t]?e&&e(s[t].hasAttr):(wx.showLoading({title:"加载中"}),o.authRequest("wxapi/product/HasAttributesById",{id:t},(function(r){wx.hideLoading(),e&&(s[t]={hasAttr:r.data},e(r.data))})))},tabToggle:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.data.choseAttr;this.setData({choseAttr:!e,choseInitData:t})},myCatchTouch:function(){console.log("catchTouch")},closeSlef:function(t){var e=this,r=t.currentTarget.dataset.state;if(r){console.log("confirm items",i.find(),this._activeCartItems);var o=i.find(),a=[],s=[];if(!this._activeCartItems||0==this._activeCartItems.length)return void wx.showToast({title:"请选择商品！",icon:"none"});o.forEach((function(t){s.push({ProductId:t.ProductId,ProductNum:t.ProductNum,SellPrice:t.SellPrice,CartItemAttributes:t.CartItemAttributes,Comment:""}),t.uid&&a.push(t.uid)})),console.log("this.",this.properties.isBuyNow),this.properties.isBuyNow?i.clear((function(){i.removeCartKey(),e.triggerEvent("closeRecommend",{isOk:r,buyNowCartItems:s,recUidsArr:a.join("|"),items:o,shoppingCart:i})}),!0):i.clear((function(){i.removeCartKey(),e.triggerEvent("closeRecommend",{isOk:r,recUidsArr:a.join("|"),buyNowCartItems:s,items:o,shoppingCart:i})}),!0)}else this.properties.isBuyNow&&i.removeCartKey(),this.triggerEvent("closeRecommend",{isOk:r,shoppingCart:i})},ft_c:function(t){return"number"!=typeof t&&(t=parseFloat(t)),NaN===t?"":t.toFixed(2)},productImgError:function(e){var r=e.currentTarget.dataset.index,o="renderList[".concat(r,"].imgUrl");this.setData(t({},o,"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))}}}); 
 			}); 	require("subPages/shopping/placeorder/recommendList/recommendList.js");
 		__wxRoute = 'subPages/shopping/placeorder/recommendNew/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/recommendNew/index.js';	define("subPages/shopping/placeorder/recommendNew/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../@babel/runtime/helpers/slicedToArray"),i=getApp(),s=require("../../../../modules/server/fetch.js").fetch,o=require("../../../../modules/services/cartService.js"),a=require("../../../../modules/store/i15n.js").i15nStore,n=require("../../../../modules/store/store-Info.js").storeInfoStore,c=require("../../../../modules/weui/weui.js"),d=o.initCartService();Component({properties:{recommendData:Object,recommendLoadCount:Number,buyProductJSON:String,payMethod2:Number,displayPayMethod:Number,payMethod:Number,checkPayMethod:String,isLuxuryStyle:{type:Boolean,value:!1}},data:{products:[],currencySymbol:"￥",recommendTitle:"",showAlter:!1,showInside:!1,showRecommendOld:!1,oldData:[],cartNumberObj:{},canAddDone:!1},observers:{recommendData:function(t){var e=this,s=t.recommendPuidRules,o=void 0===s?[]:s,a=t.recommendPuidStr,n=void 0===a?"":a,c=t.isAiRec,d=i.getGlobalByKey("_openRecommendNew");c?this.getAiRecList().then(this.getProducts).then((function(t){return e.setData({showRecommendOld:!0,oldData:t})})):2!=d&&(o.length?this.runRules(o):n&&Promise.all([this.getProducts(n),this.getDiscountSellPrice()]).then((function(t){var i=r(t,2),s=i[0],o=(i[1],e.formateList(s));e.setData({products:o}),e.data.showInside||(e.autoAddPro(o),e.setData({showAlter:!0})),e.updateCartItems(o)})))},recommendLoadCount:function(t){var r=this;this._cartOrderRecommendItems&&this.getDiscountSellPrice().then((function(){var t,i=null!==(t=r.data.insidePros)&&void 0!==t&&t.length?"insidePros":"products",s=r.formateList(r.data[i]);r.setData(e({},i,s))}))}},lifetimes:{attached:function(){this.setData({currencySymbol:i.getCurrencySymbol(),recommendTitle:a.get("guessYourFavourite")})},detached:function(){}},methods:{_cartItems:[],cartAdd:function(t,e,r,i){var s=this.cartFind(t,r);s?s.ProductNum=e:this._cartItems.push(this.formateCartData(i,e,r)),this.updateItems()},minusCart:function(t,e){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[],i=this.cartFind(t,r);console.log("minusCart",i,t,r),i&&(i.ProductNum=e),this.updateItems()},cartFind:function(t,e){for(var r=0;r<this._cartItems.length;r++){var i=this._cartItems[r];if(i.ProductId==t){var s=!0;if(e&&e.length>0)if(i.CartItemAttributes&&i.CartItemAttributes.length==e.length){for(var o=0;o<e.length;o++)if(e[o].txtproductAttributeUid!=i.CartItemAttributes[o].txtproductAttributeUid){s=!1;break}}else s=!1;else s=!(i.CartItemAttributes&&i.CartItemAttributes.length>0);if(s)return i}}return null},formateCartData:function(t,e){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];return{ProductId:t.id,ProductName:t.name,SellPrice:t.sellPrice,ProductNum:e||1,Specifications:t.attribute5,Attribute5:t.attribute5,CartItemAttributes:r,Stock:t.stock||0,IgnoreStock:t.ignoreStock||!1,ItemTotal:t.sellPrice}},getProducts:function(t){return s({url:"wxapi/product/ListMulti",params:{pageIdx:0,size:100,ignoreCart:!0,isSeries:!0,pUids:t,includeAttributes:!0,hideProductByMode:!0===n.get("rawData").IsHideProductByMode}}).then((function(e){var r;if(!(e.successed&&(null===(r=e.data)||void 0===r?void 0:r.length)>0))return Promise.reject(new Error(e.message||"获取商品空"));var i=t.split("|");return e.data.sort((function(t,e){return i.findIndex((function(e){return e==t.uid}))-i.findIndex((function(t){return t==e.uid}))})),Promise.resolve(e.data)}))},runRules:function(t){var e=this;Promise.all([this.getProducts(t.join("|")),this.getDiscountSellPrice()]).then((function(i){var s=r(i,2),o=s[0],a=(s[1],r(t,2)),n=a[0],c=a[1],d=e.formateList(o);e._alterList=d.filter((function(t){return n.indexOf(t.uid)>=0})),e._alterList.length&&(1==e._alterList.length&&(e._positionType=1),e.autoAddPro(e._alterList),e.setData({alterPros:e._alterList,showAlter:!0})),e._insideList=d.filter((function(t){return c.indexOf(t.uid)>=0})),e._insideList.length&&e.setData({insidePros:e._insideList,showInside:!0}),e.updateCartItems(d)}))},getDiscountSellPrice:function(){var t,e,r=this;return s({url:"wxapi/Checkout/GetRecommendProducts",params:{isDirectBuy:!!this.properties.buyProductJSON,checkPayMethod:this.properties.checkPayMethod,showLocation:null!==(t=this._alterList)&&void 0!==t&&t.length&&null!==(e=this._insideList)&&void 0!==e&&e.length&&!1===this.data.showAlter?2:null},checkSuccessField:!1}).then((function(t){return null!=t&&t.CartOrderRecommendItems?(r._cartOrderRecommendItems=t.CartOrderRecommendItems,Promise.resolve(t.CartOrderRecommendItems)):Promise.reject(new Error(" GetRecommendProducts 网络错误 "))}))},getProductInfo:function(){var t=this;return s({url:"wxapi/Checkout/GetRecommendProducts",params:{isDirectBuy:!!this.properties.buyProductJSON,checkPayMethod:this.properties.checkPayMethod},checkSuccessField:!1}).then((function(e){if(null!=e&&e.CartOrderRecommendItems){t._cartOrderRecommendItems=e.CartOrderRecommendItems;var r=t.formateList(list);t.setData({products:r}),t.data.showInside||(t.autoAddPro(r),t.setData({showAlter:!0})),t.updateCartItems(r)}}))},formateItem:function(t,e,r){var s=this;t.imgPath=t.defaultproductimage.imagepath.replace("_640x640","_200x200");var o=i.globalData,a=(o.industry,o.allowStockBelowZero),n=!(!t.ignoreStock&&!a);return a||n||!t.isOutOfStock||(t.isOutOfStock=!0),this.findPrice(t),t.productSeries&&t.productSeries.length>0&&(t.isSeries=!0,t.seriesNoSelfIds=t.productSeries.map((function(t){return s.findPrice(t),t.id}))),t},findPrice:function(t){t.isEnableVirtualStock&&(t.stock=t.virtualStock);var e=this._cartOrderRecommendItems.find((function(e){return e.productUid==t.uid}));t.sellPrice=e?e.sellPrice:t.productOriginalPrice},formateList:function(t,e){var r=this;return t.map((function(t,i){return r.formateItem(t,i,e)}))},autoAddPro:function(t){var e=this;if(1==t.length){var r=t[0];d.checkAttr(r.id).then((function(t){"1"!==t&&e.cartAdd(r.id,1,[],r)}))}},updateCartItems:function(t){var e=[],r=[],i=this.properties.buyProductJSON;t.forEach((function(t){r.push(t.id),t.seriesNoSelfIds&&t.seriesNoSelfIds.forEach((function(t){r.push(t)}))})),i?(e=JSON.parse(i),console.log(e,i),this._buyNowFirstProduct=e.shift()):d.find().forEach((function(t){t.PackageSerial||r.some((function(e){return e==t.ProductId}))&&e.push(t)})),this._cartItems=e,this.updateItems(t,!0)},updateItems:function(t,e){var r={},i=t||(1==this._positionType?this.data.alterPros:this.data.insidePros)||this.data.products,s={},o=this._cartItems;console.log(o,this._cartItems,i),o.forEach((function(t){s[t.ProductId]=(s[t.ProductId]||0)+t.ProductNum})),i.forEach((function(t){var e=0;t.seriesNoSelfIds&&t.seriesNoSelfIds.forEach((function(t){s[t]&&(e+=s[t])})),s[t.id]&&(e+=s[t.id]),e>0&&(r[t.id]=e)})),this.setData({cartNumberObj:r,canAddDone:o.filter((function(t){return t.ProductNum>0})).length>0}),!this.data.showInside||this.data.showAlter||e||(c.showLoading(),this.syncCartFn())},onShoppingButtonAdd:function(t){t.currentTarget.dataset.type="add",this.operateCart(t)},onShoppingButtonMinus:function(t){t.currentTarget.dataset.type="minus",this.operateCart(t)},operateCart:function(t){var e=this;console.log("operateCart",t);var r=t.currentTarget.dataset,i=r.id,s=r.positiontype,o=t.target.dataset.type,a=(1==s?this.data.alterPros:this.data.insidePros)||this.data.products;if(this._positionType=s,i&&o){var n=a.find((function(t){return t.id==i}));if(!n)return;var c=this.data.cartNumberObj[i]||0;if("add"==o){if(n.isOutOfStock)return;if(n.isSeries)return void this.tabToggle(n);d.checkAttr(i).then((function(t){"1"===t?(n.hasProductData=!0,e.tabToggle(n)):(c++,e.cartAdd(i,c,[],n))}))}else{if(c<=0)return;if(n.isSeries)return void this.tabToggle(n,!0);d.checkAttr(i).then((function(t){"1"===t?e.tabToggle(n,!0):(c--,e.minusCart(i,c))}))}}},tabToggle:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(r)e.removeCartItems=this._cartItems;else if(e.productSeries){e.hasProductData=!0;var i=e.productSeries;e=[e].concat(t(i))}console.log("tabtogoole, ",e),this.setData({showAttrCommonView:!0,attrCommonData:e,attrModeType:r?2:1})},tapCloseAttrsFn:function(t){this.setData({showAttrCommonView:!1})},attrClose:function(t){console.log("attrClose",t);var e=t.detail,r=e.numOfProduct,i=e.product,s=e.productId,o=e.shopItemAttrs,a=(e.specifications,e.sellPrice,e.isRemove),n=e.item;if(a){var c=n.ProductId,d=n.CartItemAttributes;this.minusCart(c,0,d)}else this.cartAdd(s,r,o,i);this.setData({showAttrCommonView:!1})},syncCartFn:function(t){var e=this;if(this.data.buyProductJSON)this._cartItems.unshift(this._buyNowFirstProduct),this.triggerEvent("reloadCart",{buyProductJSON:JSON.stringify(this._cartItems)}),t&&t();else{var r=d.find();d.items=r.concat(this._cartItems),d.isChange=!0,d.syncCart((function(r){e.triggerEvent("reloadCart",{}),t&&t()}))}},confirm:function(){var t=this;this.data.canAddDone&&this.syncCartFn((function(e){var r,i;t.setData({showAlter:!1,showInside:!(null===(r=t.data.insidePros)||void 0===r||!r.length)||!(null===(i=t.data.products)||void 0===i||!i.length)})}))},closeReCommend:function(){this.updateCartItems(this.data.alterPros||this.data.products),this.setData({showAlter:!1,showInside:!0})},closeRecommendList:function(t){var e=this,r=t.detail.isOk,i=t.detail.recUidsArr,s=t.detail.buyNowCartItems;this.setData({showRecommendOld:!1},(function(){if(r){var o=e.data.buyProductJSON;if(o&&s)o=JSON.stringify(JSON.parse(o).concat(s)),e.triggerEvent("reloadCart",{recUidsStr:i,buyProductJSON:o});else{var a=d.find();d.items=a.concat(t.detail.buyNowCartItems),d.syncCart((function(t){e.triggerEvent("reloadCart",{recUidsStr:i})}))}}}))},getAiRecList:function(){s({url:"wxapi/order/GeAIRecommandPros",params:{},checkSuccessField:!1}).then((function(t){return t&&t.length?Promise.resolve(t.slice(0,20).map((function(t){return t.uid})).join("|")):Promise.reject(new Error("智能推荐商品空"))}))}}}); 
 			}); 	require("subPages/shopping/placeorder/recommendNew/index.js");
 		__wxRoute = 'subPages/shopping/shopping/comm/serviceMode/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/shopping/comm/serviceMode/index.js';	define("subPages/shopping/shopping/comm/serviceMode/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../modules/store/store-Info"),t=e.storeInfoStore,a=e.isTableMode,o=e.shopServiceMode,r=e.refreshStoreInfoStore,s=require("../../../../../pages/components/widgets/func"),i=s.switchSotreMode,n=s.goDetialsWhere,d=require("../../../../../utils/productPriceTagsUtil").checkHideProductByMode,u=getApp();Component({properties:{template:Object,currentPage:String,productid:String,categoryUid:String},data:{},lifetimes:{attached:function(){var e=this,r=this.properties.template||{},s=r.daodian,i=r.peisong,n=r.tangshi,d=r.ziqu,l=r.waidai,g=-1,c=[],p=t.get("rawData"),h=p.localOrder,m=p.pickedUpInStores,f=p.takeAway,v=p.industry,S=p.IsHideProductByMode,y=p.ShipMode,C=p.address,I=p.storeName,A=["茶饮行业","餐饮行业","烘焙行业","生鲜称重"].includes(v);(h=h&&A)&&m&&f&&!S?c.push({name:"到店",displayName:s||"到店",value:1}):(h&&c.push({name:"堂食",displayName:n||"堂食",value:2}),m&&c.push({name:"自取",displayName:l||d||(A?"外带":"自取"),value:1})),f&&(c.push({name:"配送",displayName:i||(3==y?"快递":"配送"),value:0}),this.getAddress());var D=a();g=c[0].value;var M=c.find((function(e){return D?2==e.value||"到店"==e.name:e.value==o(1)}));M&&(g=M.value);var b=null;D&&u.storeModeValue()&&(b=decodeURIComponent(decodeURIComponent(u.storeModeValue())));var w=this.getCityStr(C);this.setData({storeModeList:c,selectIdx:g,useNoSwitch:S||c.some((function(t){return e.getStrLength(t.displayName)>4})),storeCity:w,address:C,storeName:I,tableName:b}),this.getShopInKm()}},pageLifetimes:{show:function(){this.getAddress()}},methods:{getCityStr:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=/.+?(省|市|自治区|自治州|县|区)/g,a=e.match(t)||[],o=a[1]||a[0]||e;return o},getStrLength:function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=0,a=e.length,o=-1,r=0;r<a;r++)t+=(o=e.charCodeAt(r))>=0&&o<=128?1:2;return t},getAddress:function(){var e=wx.getStorageSync("FASTORDERADDRESS");if(e){var t=e.district||e.District,a=e.address||e.Address1,o=e.address2||e.Address2||"";a&&-1!=a.indexOf(t)||(e.address=t+" "+a+o)}this.setData({orderAddress:e})},goAddress:function(){u.globalData.ChangeStoreNeadToPage="全部分类";var e="";this.data.orderAddress&&this.data.orderAddress.id&&(e="&id="+this.data.orderAddress.id),wx.navigateTo({url:"/accountSubpages/pages/account/myAddress/selectAddress?neadgoshoplist=1"+e})},selectModeBtn:function(e){var t=this,a=e.currentTarget.dataset,o=(a.idx,a.value);if(this.data.selectIdx!=o){var r=[0,2,1][o];console.log(o,r),i(r,6==u.getGlobalByKey("_isAutoIntoNearest")).then((function(e){if(6==u.getGlobalByKey("_isAutoIntoNearest")&&!0!==u.globalData.__completeCategoryPageJump)return u.globalData.ChangeStoreNeadToPage="全部分类",u.globalData.indexGoCache&&(u.globalData.indexGoCache[u.storeId()]=null),void wx.navigateTo({url:"/pages/shopping/nearstore/nearstore"});if(e){if(u.globalData.CoopCartKey&&!0===u.globalData.openShoppingCartOpenCoopMode&&u.globalData.CoopCartIsMaster){var a=2;a="AddressQRCode"==u.storeMode()?"queue"==u.storeModeValue()?1:2:"takeout"==u.storeModeValue()?2:0,u.authRequest("wxapi/CoopCart/MyCoopCart",{cartInfo:a},(function(e){console.log("coopCart setCartInfo modeNum by shopheader",e,a)}))}t.setData({selectIdx:o}),d()&&t.triggerEvent("storeModeToggle",{switchModeOk:!0})}}))}},changeStore:function(){var e=t.get("rawData");!u.getGlobalByKey("_isHeadMode")&&e.IsOpenMulMiniAppStore&&e.IsChainStore&&1!=u.getGlobalByKey("_skipNearbyStoreView")&&(u.globalData.ChangeStoreNeadToPage="全部分类",wx.setStorageSync("ChangeStoreCategoryUid",this.properties.categoryUid),u.isHeadquarters()?wx.redirectTo({url:"/pages/shopping/nearstore/nearstore?currentPage=".concat(this.properties.currentPage,"&productid=").concat(this.properties.productid)}):wx.navigateTo({url:"/pages/shopping/nearstore/nearstore"}))},getShopInKm:function(){var e=this,a=function(){var a=t.get("rawData").distanceInMeter,o=((void 0===a?0:a)/1e3).toFixed(1),r={}.DistanceInKm||o;return r&&(r=r<1?1e3*r+"m":r+"Km",e.setData({distanceInKm:r})),r};"0m"==a()&&wx.getLocation({type:"wgs84",success:function(e){var t=e.latitude,o=e.longitude;r({latitude:t,longitude:o}).then((function(){a()}))},fail:function(){},complete:function(e){}})},goSearch:function(){n({type:"pages",data:{name:"搜索"}})}}}); 
 			}); 	require("subPages/shopping/shopping/comm/serviceMode/index.js");
 		__wxRoute = 'subPages/shopping/shoppingcart/cartTips/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/shoppingcart/cartTips/index.js';	define("subPages/shopping/shoppingcart/cartTips/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues");var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../../modules/services/cartService"),r=require("../../../../modules/services/productService").productCouponPriceParams,i=(getApp(),e.initCartService());Component({properties:{tips:{type:Array,value:[]},showType:{type:Number,value:0}},data:{showSelf:!1,showAlter:!1,tipStr:"预估价仅供参考，一切以最终结算为准",contactData:[]},observers:{tips:function(t){this.runContactData(t)}},lifetimes:{attached:function(){this.cartEventHandler=this.cartEventHandler.bind(this),i.subscribe(this.cartEventHandler),this.checkCouponPriceShow()},detached:function(){i.unsubscribe(this.cartEventHandler)}},methods:{runContactData:function(t){var e=this.data,r=e.showPrice,i=e.tipStr,a=r?t.concat(i):t;this.setData({contactData:a,showSelf:a.length>0})},cartEventHandler:function(t,e,r){switch(e){case"syncCartResultCallBack":this.checkCouponPriceShow()}},checkCouponPriceShow:function(){r()&&(this.setData({showPrice:i.find().some(this.formatPrice)}),this.runContactData(this.properties.tips))},formatPrice:function(e){var r=e.couponPrices,i=void 0===r?{}:r,a=e.SellPrice,s=Math.min.apply(Math,t(Object.values(i)));return console.log(a,s,a>s),a>s},showTips:function(){var t=this;this.setData({showAlter:!0}),this._timer&&clearTimeout(this._timer),this._timer=setTimeout((function(){t.setData({showAlter:!1})}),3e3)}}}); 
 			}); 	require("subPages/shopping/shoppingcart/cartTips/index.js");
 		__wxRoute = 'subPages/shopping/shoppingcart/slideview/slideview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/shoppingcart/slideview/slideview.js';	define("subPages/shopping/shoppingcart/slideview/slideview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({options:{addGlobalClass:!0,multipleSlots:!0},properties:{extClass:{type:String,value:""},buttons:{type:Array,value:[],observer:function(){this.addClassNameForButton()}},disable:{type:Boolean,value:!1},icon:{type:Boolean,value:!1},show:{type:Boolean,value:!1},duration:{type:Number,value:350},throttle:{type:Number,value:40},rebounce:{type:Number,value:0}},data:{size:null},ready:function(){this.updateRight(),this.addClassNameForButton()},methods:{updateRight:function(){var t=this,e=this.data;wx.createSelectorQuery().in(this).select(".left").boundingClientRect((function(n){wx.createSelectorQuery().in(t).selectAll(".btn").boundingClientRect((function(o){t.setData({size:{buttons:o,button:n,show:e.show,disable:e.disable,throttle:e.throttle,rebounce:e.rebounce}})})).exec()})).exec()},addClassNameForButton:function(){var t=this.data,e=t.buttons,n=t.icon;e.forEach((function(t){n?t.className="":"warn"===t.type?t.className="weui-slideview__btn-group_warn":t.className="weui-slideview__btn-group_default"})),this.setData({buttons:e})},buttonTapByWxs:function(t){this.triggerEvent("buttontap",t,{})},hide:function(){this.triggerEvent("hide",{},{})},show:function(){this.triggerEvent("show",{},{})},transitionEnd:function(){}}}); 
 			}); 	require("subPages/shopping/shoppingcart/slideview/slideview.js");
 		__wxRoute = 'subPages/shopping/shopping/fast';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/shopping/fast.js';	define("subPages/shopping/shopping/fast.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/slicedToArray");var t=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),a=getApp(),o=require("../../../modules/weui/weui.js"),i=require("../../../modules/services/cartService.js"),r=require("../../../utils/productPriceTagsUtil.js"),s=r.showNextCustomerPriceTags,n=r.getRecommendDiscountParams,l=r.loadPromotionGiftInfo,c=r.checkHideProductByMode,d=require("../../../modules/store/theme.js").getLoadingImage,g=require("../../../modules/store/store-Info.js"),u=g.setDefaultStoreMode,h=g.setDefaultModeInHotShowTable,p=require("../../../modules/store/preference-setting.js").includeComboHidePro,y=require("../../../modules/services/productService.js").wxFriendPrice,C=require("../../../modules/services/productService.js").productCouponPriceParams,f=i.initCartService(),m=null,S={},b=!1,P=null,v=0;Page({mixins:[require("../../../modules/colorMixin.js"),require("../../..../../../pages/components/floatingWindow/floatingMixin.js")],data:{loaded:!1,loadDone:!1,categories:[],categoryId:0,firstCategory:{},subCategories:[],attrCommonData:{},showAttrCommonView:!1,attrViewBuyType:2,attrViewType:1,productTemplate:{},headerHeight:0,productPackageStyle:"",shoppingContainerHeight:0,beforshoppingContainerHeight:0,storeBannerHeight:0,beforStoreBannerHeight:0,noticeTopHeight:0,storeBanner_noticeHeightStyle:"",categoryImgIconObj:{10:"iconfont icon-All_categories_Set_meal_icon",11:"iconfont icon-All_categories_hot_sale_icon",12:"iconfont icon-All_categories_Promotion_icon",15:"iconfont icon-All_categories_Group_buying_icon",16:"iconfont icon-All_categories_Bargain_icon",17:"iconfont icon-All_categories_Seckill_icon",18:"iconfont icon-All_categories_hot_sale_icon",19:"iconfont icon-icon_yushou",21:"iconfont icon-lipinbao"},storeBannerShowType:0,noticeWidget:null,scrollIntoView:"",produtIntoView:"",pageViewScroll:!0,canScrollUp:!0,hasHeadCanShowWidgets:0,hasRightCanShowWidgets:0,canCategoryScroll:!0,canProductScrollUp:!0,canLockUpProductScroll:!1,isShowAddAnimation:!1,cartViewPosition:{left:12,top:685},cartIconViewClass:{},headerWidgets:[],showParentView:!0,parentData:[],parentItemSelectIndex:0,isParentComeIn:!1,isOpenMoreMultiCategroy:!1,resetCategoryParentScroll:0,isCoopCartViewIn:!1,isTagCategory:!1,showAestheticView:!1,isLoadAllProduct:!1,aestheticData:[],aesthetic_seachConfig:{searchType:1,layoutType:0},aes_activeIndex:0,aes_sliderOffset:0,aes_styleObject:0,aes_sliderLeft:0,isCourseBuyPopupShow:!1,courseBuyPopupData:null,isLightLuxuryView:!1},onLoad:function(t){var e=this;t.s&&a.setStoreId(t.s),t.storeid&&a.setStoreId(t.storeid),t.superiorCustomerUid&&a.changeRelationDistribute(t.superiorCustomerUid),this.setData({loadingUrl:d(),currencySymbol:a.getCurrencySymbol()}),t.neadGoFastStore?a.getNearbyStore((function(o){o&&o[0]?(a.setStoreId(o[0].StoreId),a.getStoreInfo((function(){e.initData(t)}),!0)):e.initData(t)})):this.initData(t)},onUnload:function(){this.data.showParentView||f.syncCart()},initData:function(t){var e=this;console.log("SESSIONTOKEN",wx.getStorageSync("SESSIONTOKEN")),t.storemode&&a.setStoreMode(t.storemode),t.storemodevalue&&a.setStoreModeValue(t.storemodevalue),t.storemember&&a.setStoreMember(t.storemember),t.ordertimemode&&a.setOrderTimeMode(t.ordertimemode),a.getStoreInfo((function(o){o.storeLogo&&!o.storeLogo.endsWith("storeLogo/")||(o.storeLogo="https://imgw.pospal.cn/we/mini/image/icons/new_default_store_logo.png");var i=a.onlyShowTag()&&"string"==typeof a.onlyShowTag()&&a.onlyShowTag().length>0,r=a.getSystemInfo().windowWidth,s=!1,n="";(t.isCoopCartViewIn||t.isTableIn)&&(s=!0,t.isCoopCartViewIn?(wx.hideHomeButton&&wx.hideHomeButton(),n="/marketingSubpages/pages/addOnItem/index/index"):t.isTableIn&&(n="/subPages/scanCodeOrder/shoppingCart/shoppingCart")),e.setData({aes_sliderLeft:(r/e.data.aestheticData.length-96)/2,aes_sliderOffset:r/e.data.aestheticData.length*e.data.aes_activeIndex,options:t,hasShowOnlyTag:i,isParentComeIn:!!t.parentform,storeInfo:o,tabbarJustShowCart:s,tabbarCartWhereGo:n,showStock:!0===o.isShowStock},(function(){wx.setNavigationBarTitle({title:o.storeName})})),h(),o.IsHideProductByMode&&u(),o.showBought&&!t.parentform?a.getLoginInfo((function(t){t.isLogin?a.authRequest("wxapi/order/GetBoughtHistory",{},(function(t){t.successed&&t.result&&t.result.length>0&&e.setData({showBought:!0}),e.initCategoryDatas()}),(function(t){e.initCategoryDatas()})):e.initCategoryDatas()})):e.initCategoryDatas()}))},initCategoryDatas:function(){var t=this;l(),this.loadCategoryPages((function(e){f.loadOnce();var a={},o=wx.getStorageSync("ParentCategoryDatas");t.data.isParentComeIn&&o?(t.formateCategories({categories:o}),wx.removeStorageSync("ParentCategoryDatas")):t.data.isLoadAllProduct?t.loadAllProducts(a):t.loadAllCategories(a)}))},loadCategoryPages:function(t){var o=this;a.getPagesStructureAll(["allcategory","marketingpopups"]).then((function(i){var r=i.allcategory;o._sortProductData=r.sortProd||r.sortProd4Tag;var s=0,n=[],l=!0===r.isTagCategory,c=!1,d=null,g=!1,u=!1,h=Number(r.layoutType),p=!1,y={},C=!1,f={},m=!1,S=r.widgets[1].map((function(t,e){return t.template&&(t.template.templateName=t.name),"搜索"==t.name&&1==(y=t.template).displayType&&(d=116),t}));if(3==h)return o.setData({showAestheticView:!0,showParentView:p,isTagCategory:l,productTemplate:{templateName:"智能列表"}}),t&&t(),d=0,void o.initHeaderHeight(d,h);var b=null;if(h>=10){var P;if(C=!0,o.data.isParentComeIn||(p=!0),h>=60&&h<70)m=!0,b=null===(P=r.widgetsPre[1])||void 0===P?void 0:P.map((function(t){return t.template&&(t.template.templateName=t.name),t}));h=h.toString()[1]}var v=r.widgets[0][0]||{};if(0!=h){if(r.widgets[2]&&r.widgets[2][0]&&r.widgets[2][0].template){var w=r.widgets[2][0].template,T=w.isShowMoreLevel,I=void 0!==T&&T,x=w.isMasonryLayout;s=w.layoutType,C=I||C,!0===x&&(1==r.widgets[2][0].template.loadType&&1==h?c=!0:a.openCategoryFlow(!0,1))}r.widgets[3]&&(n=r.widgets[3].map((function(t){return t.template&&(t.template.templateName=t.name),"优惠券"==t.name&&0==t.template.layoutType&&(t.template.showType=1,t.template.isCategoryIn=!0),t})))}var D=o.checkedWidgetsLookShowDone(S),U=o.checkedWidgetsLookShowDone(n),_=D[0],A=U[0],L=D[1]||U[1];0!=h?(g=!A,u=!A&&!_):g=!0,v.template?(f=e({},v.template)).templateName=v.name:f={templateName:v.name},o.data.isParentComeIn&&(f.categoryUids="",f.categories=""),f.isShowShoppingBtn=!0,f.isShowDescription=!0,f.isLoadAllProduct=c,f.isTagCategory=l,1==f.layoutType&&(f.isShowShoppingBtn=!1,f.isShowDescription=!1),f.hideCategoryName=0==s,f.isOpenAutoScrollToUpper=0==S.length||1!=a.getGlobalByKey("_closeCategoryViewAutoScrollToUpper"),o.setData({headerWidgets:S,isOpenMoreMultiCategroy:C,productHeadWidgets:n,productTemplate:f,isLoadAllProduct:c,noticeWidget:d,isTagCategory:l,layoutType:h,categoryLayoutType:s,hasHeadCanShowWidgets:_,hasRightCanShowWidgets:A,showParentView:p,parentSearchData:y,canScrollUp:g,canProductScrollUp:u,isLightLuxuryView:m,luxuryWidgets:b}),t&&t(),o.initHeaderHeight(d,h,L)}))},checkedWidgetsLookShowDone:function(t){var e=!1,a=!1,o=["智能单列","智能双列","三列商品","滑动商品","智能列表","优惠券","营销卡项","拼团","团购","砍价","秒杀"];return t.forEach((function(t){console.log(";",t),"标签页"!=t.name&&(e=!0),o.indexOf(t.name)>-1&&(a=!0)})),[e,a]},initHeaderHeight:function(t,e,a){var o=this,i=this.selectComponent("#shopHeader");i&&i.getHeight?(i.getHeight((function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,i=arguments.length>1?arguments[1]:void 0;o.setData({beforStoreBannerHeight:a,storeBannerShowType:i}),o.countHeight(a,t,e)})),this.checkProductHeaderHehgit(a)):this.countHeight(0,t,e)},checkProductHeaderHehgit:function(t){var e=this;t&&setTimeout((function(){var t=wx.createSelectorQuery();t.select("#RightProductView, #HeaderContainer").boundingClientRect(),t.exec((function(t){console.log("读取dome ____",t);var a=!1;t[0]&&t[0].height>0&&(a=!0),t[0]&&t[0].height>0&&(a=!0),a||e.setData({canProductScrollUp:!0,hasRightCanShowWidgets:0})}))}),3e3)},onShow:function(t){this.data._isPayViewSwitchShop&&(this.setData({_isPayViewSwitchShop:null}),this.onLoad()),this.data.firstEnter&&this.setData({firstEnter:!1})},isIPhone7:function(){return wx.getSystemInfoSync().model.toLowerCase().search("iphone 7")>-1},getServiceParms:function(t,a){var o=e({v:2,includeFreOrdPro:!0},y.getWxFriendParamsByPro()),i=this.data.storeInfo,r=i.industry;i.IsHideProductByMode;return c()&&(o.hideProductByMode=!0),1==t&&(o.includeSale=this.data.productTemplate.isShowSales?365:0,("烘焙行业"==r||this.data.productTemplate.isShowTag)&&(o.includeTag=!0),"烘焙行业"==r&&(o.includeFuncTag=!0),C()&&(o.couponPriceMode=0)),"餐饮行业"==r&&(o.includeGiftPackage=!0),o.includeComboHidePro=p(),o},loadAllCategories:function(){var t=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};a.authRequest(this.data.isTagCategory?"wxapi/product/tagcategories":"wxapi/product/categories",e({storeId:a.storeId(),includeAttributes:!1,includeAllProducts:!1,includeHotSale:!0,includeCombo:!0,isMultiCategory:void 0===o.isMultiCategory||o.isMultiCategory,multiLevel:this.data.isOpenMoreMultiCategroy?7:"",includePresale:!0,includeGroupSale:!0,includeBargainSale:!0,includeSeckillSale:!0,includePeriod:!0,includeNew:!0,isRefresh:!0},this.getServiceParms(0,this.data.isTagCategory)),(function(e){e.successed?t.formateCategories(e):wx.showModal({title:"提示",content:"网络错误，请稍候再试或联系客服。",showCancel:!1})}),(function(t){}),null)},loadAllProducts:function(){var t,o,i=this;this.data.isTagCategory?(o="wxapi/product/TagCategories",t=e({includeAllProducts:!0,includeAttributes:!1,includeAllImages:!1,isSeries:!0,includeNew:!0},this.getServiceParms(1,!0))):(o="wxapi/product/categories",t=e({storeId:a.storeId(),includeAttributes:!1,includeAllProducts:!0,includeNew:!0,includeHotSale:!0,size:100,includeCombo:!0,isMultiCategory:this.data.categoryLayoutType<2,multiLevel:"",includePresale:!0,includeGroupSale:!0,includeBargainSale:!0,includeSeckillSale:!0,includePeriod:!0,isRefresh:!0,isSeries:!0},this.getServiceParms(1))),s()&&n(t),a.authRequest(o,t,(function(t){t.successed?i.formateCategories(i.sortProductByWkb(t)):wx.showModal({title:"提示",content:"网络错误，请稍候再试或联系客服。",showCancel:!1})}),(function(t){}),null)},formateCategories:function(i){var r=this,s=i.categories;if(0!=s.length){this.data.showBought&&!this.data.isParentComeIn&&s.unshift({DisplayName:"买过",CategoryId:88,CategoryUid:88,CategoryUidTxt:"88",IsBuyHistory:!0,Selected:!1,SubCategories:[],ProCount:0,CategoryType:0,DisplayOrder:0,Level:0});var n={},l=[],c=null,d=this.data.options,g=d.categoryUid,u=d.defaultCategoryName,h=this.data.productTemplate,p=!1,y=[],C=function(){return s.find((function(t){return![15,16,17,19,21].includes(t.CategoryUid)}))};if(this.data.isLoadAllProduct){if(h.allData=i,n=s[0],g||u){var f=s.find((function(t){return t.CategoryUidTxt==g||t.DisplayName==u}));f&&((n=f).isListeningChange=!0,this._allProFirstCategory=f)}}else if(g||u){t:for(var m=0;m<s.length;m++){var b=s[m];if(b.CategoryUidTxt==g||b.DisplayName==u){(n=b).isListeningChange=!0;break t}if(b.SubCategories&&b.SubCategories.length>0){var P=b.SubCategories.filter((function(t){return t.CategoryUidTxt==g||t.DisplayName==u}));if(P[0]){p=!0,(n=P[0]).isSub=!0,c=b.SubCategories,n.isListeningChange=!0,n.parentCategory=e(e({},b),{},{SubCategories:[]});break t}}}0==Object.keys(n).length&&(n=C())}else n=C();a.globalData._ishasSallCategroy=this.data.storeInfo.takeAway&&(this.data.storeInfo.localOrder||this.data.storeInfo.pickedUpInStores),a.globalData._ishasSallCategroy&&this.loadModePrices();var v=this.data.categoryImgIconObj,w={},T=null;if(s.map((function(t,e){var a;if(0==e?w[t.CategoryUidTxt]=1:e==s.length-1&&(w[t.CategoryUidTxt]=2),v[t.CategoryId]&&y.push(t),function t(e){e.EShopCategoryImageUrl?e.EShopCategoryImageUrl=r.limitCategoryImage(e.EShopCategoryImageUrl):v[e.CategoryId]?e.IconClassName=v[e.CategoryId]:e.IconClassName="iconfont icon-All_categories_default_icon",e.PosterImageUrl&&(e.PosterImageUrl=r.limitCategoryImage(e.PosterImageUrl,1)),e.SubCategories&&e.SubCategories.length>0&&e.SubCategories.map((function(a){t(a),a.ParentCategoryId=e.CategoryId}))}(t),r.data.isTagCategory&&10===t.CategoryId)if((null===(a=t.SubCategories)||void 0===a?void 0:a.length)>0){var o={};if(t.SubCategories.forEach((function(t){t.CategoryId=9999+t.CategoryId,o[t.CategoryUidTxt]=t})),r.data.isLoadAllProduct&&i.productsByCategory[10]){i.productsByCategory[10].filter((function(t){var e;return(null===(e=t.comboTagUids)||void 0===e?void 0:e.length)>0})).forEach((function(t){var e=t.comboTagUids[0];if(o[e]){var a=o[e].CategoryId;i.productsByCategory[a]?i.productsByCategory[a].push(t):i.productsByCategory[a]=[t]}})),i.productsByCategory[10]=i.productsByCategory[10].filter((function(t){return!t.comboTagUids||0==t.comboTagUids.length})),0==i.productsByCategory[10].length&&delete i.productsByCategory[10];var n=t.SubCategories.filter((function(t){return i.productsByCategory[t.CategoryId]}));T=n.length>0?n:null,delete t.SubCategories}}else r.data.isLoadAllProduct&&i.productsByCategory&&(i.productsByCategory[10]=i.productsByCategory[10].filter((function(t){return!t.comboTagUids||0==t.comboTagUids.length})))})),this.data.isTagCategory&&T){var I,x=s.findIndex((function(t){return 10===t.CategoryId}));(I=s).splice.apply(I,t(i.productsByCategory[10]?[x+1,0]:[x,1]).concat(t(T))),h.allData=i}this.data.isParentComeIn&&(n=e(e({},s[0]),{},{ParentCategoryId:0}));var D=[];if(h.PosterImageUrl=n.PosterImageUrl,h.categoryUids=n.CategoryUidTxt,h.categories=n.DisplayName,n.ComboCategoryUid>0&&(h.ComboCategoryUid=n.ComboCategoryUid),this.data.showParentView){if(D=s.filter((function(t){return!v[t.CategoryId]})).map((function(t){var a=[];return a=t.SubCategories&&0!=t.SubCategories.length?t.SubCategories:[t],e(e({},t),{},{SubCategories:a})})),y.length>0){var U=0;D[0]&&!0===D[0].IsBuyHistory&&(U=1),D.splice(U,0,{CategoryId:0,DisplayName:"店铺活动",SubCategories:y})}}if(w[h.categoryUids]&&(h.isTopOrDowm=w[h.categoryUids]),!this.data.isOpenMoreMultiCategroy){s.map((function(t){s.map((function(e){10!=e.CategoryId&&e.SubCategories&&e.SubCategories.length>0&&e.SubCategories.map((function(e){t.CategoryId==e.CategoryId&&(t.HasInSub=!0)}))}))}));var _=s.filter((function(t){return!0!==t.HasInSub}));s=_,n.CategoryUidTxt!=g&&n.DisplayName!=u&&(n=C(),h.categoryUids=n.CategoryUidTxt,h.categories=n.DisplayName,n.ComboCategoryUid>0&&(h.ComboCategoryUid=n.ComboCategoryUid))}if(this.data.showAestheticView){var A=[],L=[];return s.forEach((function(t){v[t.CategoryId]||0!=t.CategoryType&&2!=t.CategoryType?v[t.CategoryId]&&A.push(t):L.push(t)})),A.length>0&&l.push({name:"活动",list:A}),void Promise.all([this.loadPasscardCate(),this.loadGiftPackage()]).then((function(t){var e=r.data.aes_activeIndex;t[0]&&t[0].length>0&&l.push({name:"次卡",list:t[0],isloadOnce:!0}),L.length>0&&l.push({name:"商品",list:L}),t[1]&&t[1].length>0&&l.push({name:"礼品包",list:t[1],isloadOnce:!0}),s=l[0].list,p?(e=l.findIndex((function(t){return"商品"==t.name})),s=l[e].list):n=s[0],n?(h.categoryUids=n.CategoryUidTxt,n.ComboCategoryUid>0&&(h.ComboCategoryUid=n.ComboCategoryUid)):n={},"次卡"==l[0].name||"礼品包"==l[0].name?(h.tags="次卡"==l[0].name?"passCard":"giftCard",h.categories=n.Products||""):r.data.isTagCategory&&!v[n.CategoryId]&&(h.tags=n.Name,h.categoryUids=""),h.isShowShoppingBtn=!0;var i=a.getSystemInfo().windowWidth;o.hideLoading(),r.setData({loaded:!0,loadDone:!0,categories:s,cateSortObj:w,aestheticData:l,parentData:D,subCategories:[],firstCategory:n,categoryId:n.CategoryId,productTemplate:h,aes_sliderLeft:(i/l.length-96)/2,aes_styleObject:150*e+"rpx",aes_sliderOffset:i/l.length*e},(function(){r.cartAnimationInit(),S.topCategoryList=r.selectComponent("#TopCategoryList"),S.categoryList=r.selectComponent("#CategoryList"),S.subCategoryList=r.selectComponent("#subCategoryList"),S.aetheticList=r.selectComponent("#AestheticCate"),r.data.showParentView||r.initMoveble()}))})).catch(console.error)}var H=[];this.data.categoryLayoutType>1?c?H=c:n.SubCategories&&(H=n.SubCategories):this.data.categoryLayoutType<=1&&!n.isSub?H=[]:n.SubCategories&&(H=n.SubCategories),this.data.showAestheticView&&0==l[0].list.length&&(l[0].isEmpty=!0),this.data.isTagCategory&&!v[n.CategoryId]&&(h.tags=n.Name,h.categoryUids="",h.categories=""),console.log("productTemplate___1",h),this.setData({loaded:!0,loadDone:!0,cateSortObj:w,categories:s,aestheticData:l,parentData:D,subCategories:H,firstCategory:n,categoryId:n.CategoryId,productTemplate:h},(function(){o.hideLoading(),S.topCategoryList=r.selectComponent("#TopCategoryList"),S.categoryList=r.selectComponent("#CategoryList"),S.subCategoryList=r.selectComponent("#subCategoryList"),S.aetheticList=r.selectComponent("#AestheticCate"),r.data.isLoadAllProduct||r.cartAnimationInit(),r.data.showParentView||r.initMoveble();var t=function(){return new Promise((function(t,e){wx.createSelectorQuery().select("#ProductContainer").boundingClientRect((function(e){r.setData({productContianerTop:((null==e?void 0:e.top)||0)+(r._scrollTop||0)-(r.data.isLoadAllProduct?0:r.rpxAndPx(96))}),t()})).exec()}))};t().then((function(){setTimeout((function(){t()}),800)}))}))}else this.setData({loaded:!0,loadDone:!0})},limitCategoryImage:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return t&&-1==t.indexOf("pospal.cn")&&(t="https://img.pospal.cn/".concat(0==e?"EShopCategoryImage":"EShopCategoryPosterImage","/").concat(t)),1!=e||this.data.productTemplate.isShowPoster||(t=null),t},tapCategoryFn:function(t){var e=this,o=this.data.productTemplate,i=this.data.shoppingContainerHeight,r=t.detail,s=r.parentCategoryId,n=r.categoryLevel,l=r.isStandView,c=r.category,d=r.categoryUids,g=r.categories;if(o.categoryUids=d,o.categories=g,o.ComboCategoryUid=c.ComboCategoryUid>0?c.ComboCategoryUid:null,this.data.isLoadAllProduct){var u=t.detail.category.CategoryId,h=this.data.proHeightObj;if(console.log(u,h),h&&u){var p=h.filter((function(t){return t.id=="C"+u}))[0].top;p-=this.data.headerHeight,b=!0,wx.pageScrollTo({scrollTop:p,duration:300,pagesScorllTop:p})}}else{if(2==this.data.layoutType){var y=this.data.categories.filter((function(t){return t.CategoryUidTxt==o.categoryUids}))[0];if(l){var C=this.selectComponent("#subCategoryList");C&&C.clearSubCategoies&&C.clearSubCategoies();var f=[];if(!y&&s){var m=this.data.categories.filter((function(t){return t.CategoryId==s}))[0];if(m&&m.SubCategories){var S=m.SubCategories.filter((function(t){return t.CategoryUidTxt==o.categoryUids}))[0];S&&S.SubCategories&&(f=S.SubCategories)}}this.data.categoryLayoutType>1&&(f=y.SubCategories||[]),o.hideCategoryName=f.length>0,this.setData({subCategories:f,productHeaderHeight:f.length>0?this.data.headerHeight+this.rpxAndPx(98):this.data.headerHeight,productContainerHeight:f.length>0?i-this.rpxAndPx(98):i})}else{var P=Number(n.substring(1)),v=Number(n.substring(0,1));this.rpxAndPx(98+98*v+98*P);this.setData({productHeaderHeight:this.data.headerHeight+this.rpxAndPx(98*v+98*P),productContainerHeight:i-this.rpxAndPx(98*v+98*P)})}}else if(0==this.data.layoutType){var w=Number(n.substring(1)),T=Number(n.substring(0,1)),I=this.data.beforshoppingContainerHeight-this.rpxAndPx(98*T+98*w)+this.rpxAndPx(98);this.setData({productContainerHeight:I})}if(o.tags="",this.data.showAestheticView){var x=this.data.aestheticData[this.data.aes_activeIndex];"次卡"!=x.name&&"礼品包"!=x.name||(o.tags="次卡"==x.name?"passCard":"giftCard",o.categories=c.Products||"")}if(this.data.isTagCategory&&!this.data.categoryImgIconObj[o.categoryUids]&&t.detail.name&&(o.tags=t.detail.name,10==s&&(o.ComboCategoryUid=c.CategoryUidTxt),o.categoryUids="",o.categories="",o._tageId=c.CategoryId),o.PosterImageUrl=c.PosterImageUrl,this.setData({productTemplate:o}),a.openCategoryFlow()){if(a.globalData.__IsAutoScrollToUpper)return void(a.globalData.__IsAutoScrollToUpper=!1);this._onLoadProDoneScroll=function(){wx.pageScrollTo({scrollTop:e.data.productContianerTop+2,duration:300})},this._onLoadProDoneScroll()}else wx.pageScrollTo({scrollTop:this.data.productContianerTop,duration:300})}},onLoadProDone:function(t){this._onLoadProDoneScroll&&this._onLoadProDoneScroll()},tapOpenAttrsFn:function(t){if(console.log("open attr view",t.detail,t),t.detail.choseInitData){var e=1,a=2;!0===t.detail.isRemoveCart&&(e=2),!0===t.detail.isReturnData&&(e=0,a=0),this.setData({attrCommonData:t.detail.choseInitData,showAttrCommonView:!0,attrViewType:e,attrViewBuyType:a,hideAttrCloseBtn:!!t.detail.hideCloseButton})}},tapCloseAttrsFn:function(t){console.log("clost attr view",t),this.setData({showAttrCommonView:!1})},countHeight:function(t,e,a){var o=wx.getSystemInfoSync().windowHeight,i=0,r=0;e&&(i=e||60);var s=t+i;0==a&&(r+=98);var n=this.rpxAndPx(o,!0)-s-r;this.setData({headerHeight:this.rpxAndPx(s),productHeaderHeight:this.rpxAndPx(s),noticeTopHeight:this.rpxAndPx(t),shoppingContainerHeight:this.rpxAndPx(n),productContainerHeight:this.rpxAndPx(n),beforshoppingContainerHeight:this.rpxAndPx(n),windowHeight:o})},rpxAndPx:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a.rpxToPx(t,e)},noticeHide:function(){this.countHeight(this.data.beforStoreBannerHeight,null)},lookScrollTouchMove:function(t){},getProHeightObj:function(t){var e=this;console.log("  getProHeightObj ",t),this.setData({proHeightObj:t.detail},(function(){e.cartAnimationInit(),e._allProFirstCategory&&e.tapCategoryFn({detail:{category:e._allProFirstCategory,categoryUids:e._allProFirstCategory.CategoryUids,categories:e._allProFirstCategory.Categories,parentCategoryId:e._allProFirstCategory.CategoryId}}),e.data.showParentView||e.initMoveble()}))},onPageScroll:function(t){var e=this;this._scrollTop=t.scrollTop,v>10&&(v=0,P=0),P&&clearTimeout(P),v++,P=setTimeout((function(){if(e.data.isLoadAllProduct){if(b)return void setTimeout((function(){b=!1}),500);var o=t.scrollTop,i=e.data.proHeightObj;if(i&&o>i[0].top){var r=null;o+=e.data.headerHeight;for(var s=0;s<i.length;s++){var n=i[s];if(n.top<o&&n.bottom>o){r=n.category,n;break}}r&&e.setData({pagesScorllTop:o,firstCategory:r})}else i&&i[0]&&e.setData({pagesScorllTop:o,firstCategory:i[0].category})}else{if(e.data.showAestheticView)return;a.globalData.__IsCanAutoScrollToUpper=t.scrollTop<2,wx.createSelectorQuery().select("#PageView").boundingClientRect((function(o){var i;(a.globalData.__IsCategoriesCanSlide=o.height-e.data.windowHeight-t.scrollTop<50,a.globalData.__IsCategoriesCanSlide)&&(null===(i=e.selectComponent("#ProductContainer"))||void 0===i||i.loadNextProduct())})).exec()}}),80)},tallMustTapCate:function(t){console.log("tallmust tap cate",t);var e="";0==this.data.layoutType?S.topCategoryList&&(e=S.topCategoryList.tapNextCategory(t.detail.isbottom)):this.data.showAestheticView&&S.aetheticList?e=S.aetheticList.tapNextCategory(t.detail.isbottom):(this.data.subCategories.length>0?(S.subCategoryList?e=S.subCategoryList.tapNextCategory(t.detail.isbottom):S.categoryList&&(e=S.categoryList.tapNextCategory(t.detail.isbottom)),"nextItemHasNull"==e&&S.categoryList&&(e=S.categoryList.tapNextCategory(t.detail.isbottom))):S.categoryList&&(e=S.categoryList.tapNextCategory(t.detail.isbottom)),console.log(e,this.data.subCategories))},prodcutPackageSayToDowdom:function(t){t.detail.isToDowm;t.detail.isMoveDowm&&wx.pageScrollTo({scrollTop:this.data.productContianerTop,duration:300,pagesScorllTop:this.data.productContianerTop})},cartAnimationInit:function(){var t=this;a.getPageStructure("footer").then((function(e){var a=e.filter((function(t){return"底部标签栏"==t.name}))[0].template;0!=a.layoutType&&(a.list.forEach((function(e){"购物车"===e.name&&t.setData({isShowAddAnimation:!0})})),3!=a.layoutType?setTimeout((function(){wx.createSelectorQuery().in(t.selectComponent("#FooterTabBar")).select(".cartPosition").boundingClientRect((function(e){e&&t.setData({cartViewPosition:{left:e.left+28,top:e.top+5}})})).exec()}),10):t.setData({isShowAddAnimation:!0}))}))},addCartAnimation:function(t){console.log("addCartAnimation",t)},addCartAnimationFn:function(t,e){var a=this;if(!this.data.cartIconViewClass.calssName&&this.data.isShowAddAnimation){null!==m&&clearTimeout(m);var o=this.data.cartViewPosition;console.log(o);var i=o.top;this.data.isLoadAllProduct&&this.data.pagesScorllTop&&(i+=this.data.pagesScorllTop);var r=e?"getSmaller":"",s=t.detail,n=s.x,l=s.y;this.setData({cartIconViewClass:{calssName:"do  "+r,left:"left:"+(n-12)+"px",top:"top:"+(l-12)+"px"}}),m=setTimeout((function(){a.setData({cartIconViewClass:{calssName:"do  "+r,left:"left:"+o.left+"px",top:"top:"+i+"px"}}),m=setTimeout((function(){a.setData({cartIconViewClass:{calssName:"",left:"",top:""}}),m=null}),610)}),5)}},pad:function(t,e,a){return a=a||"0",(t+="").length>=e?t:new Array(e-t.length+1).join(a)+t},onShareAppMessage:function(t){var e={title:this.data.storeInfo.storeName,path:"/subPages/shopping/shopping/fast?storeid="+a.storeId()},o=this.data.shareSetting||{},i=o.shareImgUrl,r=o.shareTitle;return i&&(e.imageUrl=i),r&&(e.title=r),"button"==t.from?(t.target&&t.target.dataset.productid&&(e={title:t.target.dataset.name,imageUrl:t.target.dataset.src,path:"/subPages/shopping/details/details?productid="+t.target.dataset.productid+"&storeid="+a.storeId()},console.log("definePage onShareAppMessage  ",t,e)),e.path=a.setSharePathWithDistribute(e.path),e):(e.path=a.setSharePathWithDistribute(e.path),e.path=a.pageSharePath(e.path,{type:"pages",data:{name:"全部分类"},query:e.path.indexOf("superiorCustomerUid")>0?"superiorCustomerUid="+e.path.split("superiorCustomerUid")[1]:""}),console.log(e.path),e)},onShareTimeline:function(){var t=a.setSharePathWithDistribute("storeid="+a.storeId(),!0);return console.log(t),{title:this.data.storeInfo.storeName,query:t,imageUrl:this.data.storeInfo.storeLogo}},bindParentCategoryItemClick_Left:function(t){var e=t.currentTarget.dataset.idx,a=this.data.parentData;if(this.data.parentItemSelectIndex!=e){a[e];this.setData({parentItemSelectIndex:e,parentData:a,resetCategoryParentScroll:0})}},bindParentCategoryItemClick_Right:function(t){var e=t.currentTarget.dataset.idx,a=this.data.parentItemSelectIndex,o=this.data.parentData,i=o[a].SubCategories[e].SubCategories;i&&0!=i.length||(i=[o[a].SubCategories[e]]),i&&wx.setStorage({key:"ParentCategoryDatas",data:i,success:function(t){wx.navigateTo({url:"/subPages/shopping/shopping/fast?parentform=true",success:function(t){},fail:function(){},complete:function(){}})}})},pageTouchMove:function(t){},formateAestheticData:function(){},aestheticCategoryClick:function(t){t.currentTarget.dataset.idx},aestheticSetCategories:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1?arguments[1]:void 0,a={};t.forEach((function(e,o){0==o?a[e.CategoryUidTxt]=1:o==t.length-1&&(a[e.CategoryUidTxt]=2)}));var o=t[0]||{},i=this.data.productTemplate;i.categoryUids=o.CategoryUidTxt,i.categories=o.DisplayName,Array.isArray(o.Products)&&(i.categories=o.Products),a[i.categoryUids]&&(i.isTopOrDowm=a[i.categoryUids]),i.tags=e;var r=1;switch(e){case"passCard":r=2;break;case"giftCard":r=3;break;default:r=1}var s={searchType:r,layoutType:0};this.setData({categories:t,cateSortObj:a,firstCategory:o,productTemplate:i,aesthetic_seachConfig:s})},aestheticTabClick:function(t){var e=t.currentTarget.dataset.index;this.setData({aes_activeIndex:e,aes_sliderOffset:t.currentTarget.offsetLeft,aes_styleObject:150*e+"rpx"});var a=this.data.aestheticData[e];"活动"==a.name||"商品"==a.name?this.aestheticSetCategories(a.list,""):"次卡"==a.name?a.isloadOnce?this.aestheticSetCategories(a.list,"passCard"):this.loadPasscardCate():"礼品包"==a.name&&(!0===a.isloadOnce?this.aestheticSetCategories(a.list,"giftCard"):this.loadGiftPackage())},loadPasscardCate:function(t){return new Promise((function(t,e){a.authRequest("wxapi/product/LoadCategorysWithOption",{categoryType:3},(function(a){if(a.successed)if(a.result&&a.result.categorys){var o=a.result.categorys.map((function(t){return{CategoryId:t.id,DisplayName:t.DisplayName||t.name,CategoryUidTxt:t.txtUid,Products:[],isSelected:!1,isLoadFinished:!1}}));t(o)}else e();else e()}),(function(t){e(t)}))}))},loadGiftPackage:function(t){var e=this;return new Promise((function(t,i){a.authRequest("wxapi/OrderGiftPackage/LoadGiftPackages",{scene:1},(function(a){if(a.successed){var r={};a.result.map((function(t){var a=[];t.GiftPackageItems.map((function(t){var o=t.quantity>1?" x "+t.quantity:"";switch(t.giftType){case 0:a.push(t.quantity+"余额");break;case 1:a.push(t.quantity+"积分");break;case 3:t.giftEnable&&a.push(t.GiftName+"(".concat(e.data.currencySymbol+t.quantity,")"));break;case 2:case 4:case 7:case 8:t.giftEnable&&a.push(t.GiftName+o)}})),Object.assign(t,{txtUid:t.uidTxt,productDisplayName:t.name,giftContent:a.join("、"),sellPrice:t.sellPrice||0,defaultproductimage:{imagepath:t.imageFullUrl?t.imageFullUrl:"//imgw.pospal.cn/account/accountV4/img/giftpackages@2x.png"}}),r[0]?r[0].Products.push(t):r[0]={CategoryId:"2020",DisplayName:"礼品包分类",CategoryUidTxt:"2020",Products:[t],isSelected:!1,IsLoadFinished:!0}})),t(Object.keys(r).map((function(t){return r[t]})))}else i(),o.showError(a.message)}),(function(t){i()}),null)}))},storeModeToggle:function(t){var e=this;t.detail.switchModeOk&&this.setData({loaded:!1,loadDone:!1},(function(){e.initCategoryDatas()}))},onCoursesBuy:function(t){var e=t.detail.data;console.log("eeeer===data",t),this.setData({courseBuyPopupData:e,isCourseBuyPopupShow:!0})},onPeriodicBuy:function(t){console.log("fast  onPeriodicBuy",t);var e=t.detail.data;this.setData({periodicData:e,periodicAttrShow:!0})},loadModePrices:function(){if(a.globalData._ishasSallCategroy&&!a.globalData._modeProductPricesCache){var t=function(t){return new Promise((function(e,o){wx.request({url:a.getGlobalByKey("SERVER_BASE")+"wxapi/product/listmulti",method:"POST",data:{cUids:"12",isSeries:!1,size:100},header:{PSPLVISITORID:a.getGlobalByKey("_token"),STOREID:a.storeId(),PSPLVISITORAUTO:"API",POSPALSTOREMODE:t,APPTYPE:a.getGlobalByKey("_appType"),VERSIONINFO:a.getGlobalByKey("_miniappName")+"|"+a.getGlobalByKey("_version"),PROXYTOKEN:a.getGlobalByKey("_proxytoken")},success:function(t){var a=t.data;a.successed&&a.data?e(a.data):o()}})}))};Promise.all([t("RegularOrder|package"),t("RegularOrder|takeout")]).then((function(t){a.globalData._modeProductPricesCache={},a.globalData._lastModeDataCache={},t.forEach((function(t,e){var o={};t.forEach((function(t){o[t.id]=t.sellPrice})),a.globalData._lastModeDataCache[String(e)]={},a.globalData._modeProductPricesCache[String(e)]=o}))}))}},onCategoryNameTap:function(t){var e=t.currentTarget.dataset,a=e.id,o=(e.end,this.data.categories),i=null;!function t(e){for(var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=0;r<e.length;r++){var s=e[r];if(s.CategoryId===a){i=s;break}s.SubCategories&&o<2&&t(s.SubCategories,o+1)}}(o),i&&wx.setStorage({key:"ParentCategoryDatas",data:[i],success:function(){wx.navigateTo({url:"/subPages/shopping/shopping/fast?parentform=true"})}})},sortProductByWkb:function(t){var e=t.categories,a=t.productsByCategory,o=this._sortProductData,i=function(){for(var t=e.length-1;t>=0;t--){var o=e[t],i=o.CategoryId,r=o.SubCategories,s=void 0===r?[]:r,n=a[i];s.some((function(t){var e,o=t.CategoryId;return(null===(e=a[o])||void 0===e?void 0:e.length)>0}))||n&&0!==n.length||e.splice(t,1)}};if(!o)return i(),t;var r=new Map,s=new Map;e.forEach((function(t){s.set(t.CategoryId,t)}));var n=e.filter((function(t){return 10==t.CategoryId||10==t.CategoryType&&t.ComboCategoryUid})).map((function(t){return t.CategoryId})),l=function(t,e){var i,n,l;if(r.has(t))return r.get(t);var c=null===(i=a[e])||void 0===i?void 0:i.findIndex((function(e){return e.uid==t}));if(-1==c||void 0===c)return null;var d=a[e][c];r.set(t,d);var g=null===(n=o[null===(l=s.get(Number(e)))||void 0===l?void 0:l.CategoryUidTxt])||void 0===n?void 0:n.indexOf(t);return-1!=g&&void 0!==g||a[e].splice(c,1),d};return e.forEach((function(t){var e,i=t.CategoryUidTxt,r=t.CategoryId,s=t.ComboCategoryUid;t.DisplayName;if(!(r<99&&10!=r)||s){var c=(null===(e=o[i])||void 0===e?void 0:e.split("|"))||[];if(0!=c.length){var d=a[r];c.forEach((function(t){if(!d.some((function(e){return e.uid==t}))){var e=null;if(t.indexOf("c")>-1)n.forEach((function(a){e||(e=l(t,a))}));else for(var o in a)if(!(o<30)&&(e=l(t,o)))break;e&&d.push(e)}})),d.sort((function(t,e){var a=c.indexOf(t.uid),o=c.indexOf(e.uid);return-1===a&&-1===o?0:-1===a?1:-1===o?-1:a-o})),a[r]=d}}})),Object.keys(o).forEach((function(t){e.some((function(e){return e.CategoryUidTxt==t}))||o[t].split("|").forEach((function(t){if(t.indexOf("c")>-1){var e=null;n.forEach((function(a){e||(e=l(t,a))}))}else for(var o in a){if(!(o<30))if(l(t,o))break}}))})),i(),t}}); 
 			}); 	require("subPages/shopping/shopping/fast.js");
 		__wxRoute = 'subPages/shopping/combo/combo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/combo/combo.js';	define("subPages/shopping/combo/combo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),a=require("../../../@babel/runtime/helpers/objectSpread2"),o=getApp(),i=require("../../../modules/weui/weui.js"),r=require("../../../modules/services/cartService.js").initCartService(),n=require("../../../modules/store/preference-setting.js"),c=n.getHideBuyNow,s=n.includeComboHidePro,u=require("../../../utils/dataFormat.js"),d=require("../../../modules/store/theme.js"),m=d.getThemeButtonIcon,l=d.themeStore,p=require("../../../pages/components/widgets/func.js").goDetialsWhere,h=require("../../../modules/server/fetch.js").fetch,f=require("../../../modules/store/user-info.js").userInfoStore,b=require("../../../utils/subPackageRequire.js").tableServicesRequire,g=require("../../../modules/services/couponService.js").getPaymentNameByCodes,P=require("../../../modules/store/store-Info.js"),y=P.isTableMode,C=P.getStoreState,v=(P.storeInfoStore,require("../../../modules/client/api.js")),S=v.showError,k=v.showToast,w=require("../../../modules/server/api.js").loadCombo;Page({mixins:[require("../../../modules/colorMixin.js")],data:{productId:null,combo:{comboPrice:0},ifAttrSel:!1,ifRemoveSel:!1,attrSellPrice:0,attrBeforSellPrice:0,comboSelection:[],restSelectNumArray:[],removeSelectArray:[],contactData:{from:"comboDetails",title:"",path:"/subPages/shopping/combo/combo",img:"",isShowCard:!0},showAttrCommonView:!1,attrCommonData:{},attrCommonBuyType:"3",cartComboNum:1,cartComboPeice:0,cartComboPeiceInt:0,cartComboPeiceFlt:0,cartComboReady:!1,shareShow:!1,currentShare:{id:1},qrCodeOptions:{scene:"",page:"subPages/shopping/combo/combo",width:150},imagePaths:[],otherInfo:{shareSpecial:!0,canvasWidth:750,canvasHeight:612},shareAppImageUrl:"",storeInfo:{},cartObj:{},showMoreIdObj:{},comboPageType:2,hideBuyNow:!1,showPassUse:!1,minQuantity:null},specialShareCallBack:function(t){console.log(t);var e=t.detail;"successed"==e.status&&this.setData({shareAppImageUrl:e.result})},bindShareTap:function(){var t=a({},this.data.currentShare),e=this.data.combo;t.productDisplayName=e.comboName,t.sellPrice=e.comboPrice,t.canvasWidth=630,t.canvasHeight=954,t.currencySymbol=this.data.currencySymbol,t.themeColor=this.data.primaryTheme;var i=[e.defaultImagePath,this.data.storeLogo,"https://imgw.pospal.cn/we/images/prodDefaultImg/details_share_bg.png"],r={scene:"s=".concat(o.storeId(),"&p=").concat(this.data.productId),page:"subPages/shopping/combo/combo",width:150};this.setData({currentShare:t,imagePaths:i,qrCodeOptions:r,shareShow:!0})},subCartProduct:function(){if(!o.supplierPremissionCheck()){var t=this.data,e=t.cartComboNum,a=t.minQuantity;if(e>1){if(a&&e<=a)return void k("不能低于套餐加入最低数量");e--,this.setData({cartComboNum:e}),this.setCartComboData()}}},addCartProduct:function(){if(!o.supplierPremissionCheck()){var t=this.data.cartComboNum;t++,this.setData({cartComboNum:t}),this.setCartComboData()}},tapCloseAttrsFn:function(t){this.setData({showAttrCommonView:!1})},radioChange:function(t){var e=this.data.removeSelectArray;e.map((function(t){t.isChecked=!1})),e[t.detail.value].isChecked=!0,this.setData({removeSelectArray:e})},removeSelCancel:function(){this.tapToggleRemoveSel()},removeSelConfirm:function(){var t=this,e=this.data.comboSelection,a=this.data.combo,o=this.data.paidx,i=this.data.coidx;this.data.removeSelectArray.map((function(r){r.isChecked&&e.map((function(n,c){if(n.createTime==r.createTime){e.splice(c,1),a.Packages[o].Combos[i].num=a.Packages[o].Combos[i].num-n.num;var s=0;n.cartItemAttributes.map((function(t){s=Number(s)+Number(t.attributeValue)})),n.additionMoney>0&&(s+=n.additionMoney),a.comboPrice=t.formatNumber(a.comboPrice-s*n.num)}}))})),this.processCombo(a,e),this.setData({combo:a,comboSelection:e}),this.setCartComboData(),this.tapToggleRemoveSel()},tapAddCombo:function(t){var e=this;if(!o.supplierPremissionCheck()){var a=t.currentTarget.dataset.paidx,i=t.currentTarget.dataset.coidx,r=this.data.combo,n=this.data.comboSelection,c=r.Packages[a].Combos[i],s=0;this.setData({paidx:a,coidx:i});var u=function(){if(2==e.data.comboPageType){var o=r.Packages[a],n=o.optionQuantity,s=c.maxOptionQuantity&&o.optionQuantity>c.maxOptionQuantity?c.maxOptionQuantity:o.optionQuantity,u=e.data.selectShowProducts.filter((function(t){return t.paIdx==a})),d=u[u.length-1],m=d.paIdx,l=d.coIdx,p=(d.num,d.id),h=u.filter((function(t){return t.id==p})).reduce((function(t,e){return e.num+t}),0)>=n&&l==i,f=c.num>=s;if(h||f)return void wx.showToast({title:"可选数量已满",icon:"none"});for(var b=u.length-1;b>=0&&l==i;){var g=u[--b];m=g.paIdx,l=g.coIdx}e.tapMinusCombo({currentTarget:{dataset:{paidx:m,coidx:l}},isAutoRemove:!0}),e.tapAddCombo(t)}else wx.showToast({title:"可选数量已满",icon:"none"})};if(2!=this.data.comboPageType||r.Packages[a].optionQuantity||(c.comboAddType=2),c.productattributepackages&&c.productattributes)if(r.Packages[a].optionQuantity){r.Packages[a].Combos.forEach((function(t){s+=t.num}));var d=(c.maxOptionQuantity||r.Packages[a].optionQuantity)>c.num;if(s<r.Packages[a].optionQuantity&&d){var m=r.Packages[a].optionQuantity-s,l=(c.maxOptionQuantity||r.Packages[a].optionQuantity)-(c.num||0);c.maxCups=l>m?m:l,this.setData({attrCommonData:c,showAttrCommonView:!0})}else u()}else if((s+=c.num)<c.productQuantity)c.maxCups=c.productQuantity-s,this.setData({attrCommonData:c,showAttrCommonView:!0});else{var p=this.data.comboSelection.filter((function(t){return t.id==c.id}));c.maxCups=c.productQuantity,c.comboSelectDatas=p.map((function(t){return{shopItemAttrs:t.cartItemAttributes,numOfProduct:t.num}})),this.setData({attrCommonData:c,showAttrCommonView:!0})}else if(r.Packages[a].optionQuantity){r.Packages[a].Combos.forEach((function(t){s+=t.num}));var h=(c.maxOptionQuantity||r.Packages[a].optionQuantity)>c.num;if(s<r.Packages[a].optionQuantity&&h){var f=c.maxOptionQuantity&&r.Packages[a].optionQuantity>c.maxOptionQuantity?c.maxOptionQuantity:r.Packages[a].optionQuantity;if(c.num>=f)return void wx.showToast({title:"可选数量已满",icon:"none"});c.num++;var b=!1,g=-1;n.map((function(t,e){c.productId==t.productId&&(b=!0,g=e)})),b?n[g].num=c.num:n.push(c),c.additionMoney>0&&(r.comboPrice=this.formatNumber(r.comboPrice+c.additionMoney)),this.processCombo(r,n),this.setData({combo:r,comboSelection:n}),this.setCartComboData()}else u()}}},tapMinusCombo:function(t){var e=this;if(!o.supplierPremissionCheck()){var a=t.currentTarget.dataset.paidx,i=t.currentTarget.dataset.coidx,r=this.data.combo,n=this.data.comboSelection,c=r.Packages[a].Combos[i],s=[];if(this.setData({paidx:a,coidx:i}),c.productattributepackages&&c.productattributes)if(n.map((function(t){t.productId==c.productId&&(t.isChecked=!1,s.push(t))})),this.setData({removeSelectArray:s}),1==s.length||t.isAutoRemove){var u=this.data.comboSelection,d=this.data.combo;u.map((function(t,o){if(t.createTime==e.data.removeSelectArray[0].createTime){u.splice(o,1),d.Packages[a].Combos[i].num=d.Packages[a].Combos[i].num-t.num;var r=0;t.cartItemAttributes&&t.cartItemAttributes.map((function(t){r=Number(r)+Number(t.attributeValue)})),t.additionMoney>0&&(r+=t.additionMoney),d.comboPrice=e.formatNumber(d.comboPrice-r*t.num)}})),this.processCombo(d,u),this.setData({combo:d,comboSelection:u}),this.setCartComboData()}else this.tapToggleRemoveSel();else r.Packages[a].optionQuantity&&(c.num--,n.map((function(t){c.productId==t.productId&&(t.num=c.num)})),c.num<0&&(c.num=0),0==c.num&&n.map((function(t,e){c.productId==t.productId&&n.splice(e,1)})),c.additionMoney>0&&(r.comboPrice=this.formatNumber(r.comboPrice-c.additionMoney)),this.processCombo(r,n),this.setData({combo:r,comboSelection:n}),this.setCartComboData())}},operatePro:function(t){var e=t.currentTarget.dataset,a=e.paidx,o=e.coidx,i=this.data.combo.Packages[a].Combos[o];console.log(t,i),i&&i.num>0?this.tapMinusCombo(t):this.tapAddCombo(t)},showAttrSelection:function(t){var e=[],a={};t.productattributepackages.map((function(o){t.productattributes[o.id].map((function(i){o.attrs=t.productattributes[o.id],e.push(o),a[i.uid]={attr:i,package:o}}))}));var o=t.additionMoney>0?t.additionMoney:0;this.setData({ifAttrSel:!0,product:t,numOfProduct:1,packages:e,attrSellPrice:Number(o).toFixed(2),attrBeforSellPrice:Number(o).toFixed(2),attrMapping:a,attrSelection:{},attrSelectionDisplay:""})},tapToggleRemoveSel:function(){this.setData({ifRemoveSel:!this.data.ifRemoveSel})},tapCloseAttrSel:function(){this.setData({ifAttrSel:!1})},selectAttr:function(t){t.currentTarget.dataset.package;var e=t.currentTarget.dataset.attruid,a=Object.assign({},this.data.attrSelection),o=!this.data.attrSelection[e],i=[],r=this.data.product.additionMoney>0?this.data.product.additionMoney:0;for(var n in a[e]=o,o&&this.solveConflict(e,a),this.data.product.productattributes){var c=this.data.product.productattributes[n];i.push(c.filter((function(t){return a[t.uid]})).map((function(t){return t.attributeName})).join("+")),c.filter((function(t){return a[t.uid]})).map((function(t){r+=Number(t.attributeValue)}))}var s=r,u=s*this.data.numOfProduct;this.setData({attrSelection:a,attrSelectionDisplay:i.filter((function(t){return""!=t})).join("+"),attrSellPrice:u.toFixed(2),attrBeforSellPrice:s})},confirmSelections:function(){var t=!1;for(var e in this.data.packages){var a=this.data.packages[e];if(1!=a.packageType&&2!=a.packageType){var o=!1;for(var i in a.attrs)if(this.data.attrSelection[a.attrs[i].uid]){o=!0;break}if(!o){t=!0,wx.showModal({content:"请选择“"+a.packageName+"”选项",showCancel:!1,confirmColor:"#5a5a5a"});break}}}return!t},solveConflict:function(t,e){var a=this.data.attrMapping[t];if(!a)return!1;var o=a.package.packageType;if(1==o||3==o)return!1;var i=!1;for(var r in a.package.attrs){var n=a.package.attrs[r].uid;if(t!==n&&(i=this.removeSelection(n,e)))break}return i},removeSelection:function(t,e){return!(!e.hasOwnProperty(t)||!e[t])&&(e[t]=!1,!0)},tapAdd:function(t){var e=this.data.numOfProduct,a=this.data.restSelectNumArray;e<a[1]-a[0]&&this.setData({numOfProduct:e+1,attrSellPrice:(this.data.attrBeforSellPrice*(e+1)).toFixed(2)})},tapMinus:function(){var t=this.data.numOfProduct;t>1&&this.setData({numOfProduct:t-1,attrSellPrice:(this.data.attrBeforSellPrice*(t-1)).toFixed(2)})},confirmCart:function(t){var e=Object.assign({},t.detail.product),a=t.detail.shopItemAttrs,o=this.data.combo,i=t.detail.comboChangeInId,r=this.data.comboSelection,n=o.Packages[this.data.paidx].Combos[this.data.coidx];e.cartItemAttributes=a;for(var c=o.comboPrice,s=0;s<t.detail.numOfProduct;s++)i||n.num++,e.additionMoney>0&&(c+=e.additionMoney),e.cartItemAttributes.forEach((function(t){c+=Number(t.attributeValue)}));if(e.num=t.detail.numOfProduct,e.createTime=(new Date).getTime(),i){var u=r.findIndex((function(t){return t.id==i}));if(0==t.detail.numOfProduct)r.splice(u,1);else r.filter((function(t){return t.id==i})).reduce((function(t,e){return t+e.num}),0)>n.productQuantity?r[u]=e:r.push(e)}else r.push(e);o.comboPrice=this.formatNumber(c),this.processCombo(o,r),this.setData({showAttrCommonView:!1,comboSelection:r,combo:o}),this.setCartComboData()},confirmCartCombo:function(t){var a=this;if(!o.supplierPremissionCheck()&&!C(2)){var n=t.currentTarget.dataset.buytype;if(!this.data.combo.isEffective)return i.showError("非可售时间内"),void console.log("套餐不在促销时间段里");var c,s="",u=!0,d=this.data.comboSelection,m=e(this.data.combo.Packages);try{var l=function(){var t=c.value;if(t.optionQuantity){if(d.reduce((function(e,a){return t.Combos.some((function(t){return t.productId==a.productId}))?e+a.num:e}),0)!=t.optionQuantity)return u=!1,s="套餐（"+t.packageName+"）中商品数量不正确",0}else{var a,o=e(t.Combos);try{var i=function(){var t=a.value;if(d.reduce((function(e,a){return a.productId==t.productId?e+a.num:e}),0)!=t.productQuantity)return u=!1,s="商品（"+t.productName+"）数量不正确",1};for(o.s();!(a=o.n()).done&&!i(););}catch(t){o.e(t)}finally{o.f()}if(!u)return 0}};for(m.s();!(c=m.n()).done&&0!==l(););}catch(t){m.e(t)}finally{m.f()}if(u){if(!this._addingToCart){this._addingToCart=!0,i.showLoading("添加到购物车");var p=[],h=(new Date).getTime();if(d.forEach((function(t){var e=0;t.cartItemAttributes&&t.cartItemAttributes.length>0&&t.cartItemAttributes.forEach((function(t){e=Number(e)+Number(t.attributeValue)}));var o={ProductId:t.productId,ProductUid:t.productUid,ProductName:t.productName,SellPrice:0,ProductSellPrice:t.productSellPrice,ProductNum:t.num,CartItemAttributes:t.cartItemAttributes,markupPrice:e,PackageUnitNum:t.num,PackageSerial:h,PackagePrice:a.data.combo.comboPrice,PackageId:"c"+a.data.combo.id,PackageName:a.data.combo.comboName,PackageImg:a.data.combo.defaultImagePath,PackagePromotionUid:a.data.combo.prmotionRuleUid,PackagePromotionGroupUid:a.data.combo.uid,PackageSerialNo:h+"0001",PackageNum:a.data.cartComboNum};a.data.originalAddPrice>o.PackagePrice&&(o.GroupPrice=a.data.originalAddPrice),p.push(o)})),"1"==n)return this.checkComboHasOutStock(p).then((function(t){if(!0===o.globalData.isShippingFeeAddOrder){delete o.globalData.isShippingFeeAddOrder;var e=wx.getStorageSync("BUYNOWPRODUCTDATA_2"),i=wx.getStorageSync("BUYNOWPRODUCTDATA");e?p=p.concat(e):i&&(p=p.concat([i]))}else wx.removeStorageSync("BUYNOWPRODUCTDATA");p.forEach((function(t){t.PackageVer=2})),wx.setStorageSync("BUYNOWPRODUCTDATA_2",p),wx.navigateTo({url:o.getPaymentUrl("?buyNow=1".concat(a._defaultPayment?"&defaultPayment="+a._defaultPayment:""))})})),void(this._addingToCart=!1);console.log(p),!0!==this._justReturn?(r.addCombo(p,!0),r.syncCart((function(t){if(i.hideLoading(),!1===t?wx.showModal({content:"加入购物车失败！",showCancel:!1,confirmColor:"#5a5a5a"}):(a.buryingPoint(2000924,a.data.combo.uid),a.addCartBack(p)),a._addingToCart=!1,a._defaultPayment){var e=wx.getStorageSync("ComboPaymentMaps")||{};e[h]=a._defaultPayment,wx.setStorageSync("ComboPaymentMaps",e)}a.refreshCartData()}))):this.addCartBack(p)}}else wx.showToast({title:s||"请调整套餐/商品数量",icon:"none"})}},addCartBack:function(t){this._goTableShoppingView?this._goTableShoppingView(t):wx.navigateBack({fail:function(){p({type:"pages",data:{name:"全部分类",nType:"redirectTo"}})}})},checkComboHasOutStock:function(t){var e=this;return new Promise((function(a,r){e.data.allowStockBelowZero?a():h({url:"wxapi/shopcart/syncshopcartv2",params:{isMerge:!1,shopcartItems:JSON.stringify(t),cartKey:"comboCheck",storeId:o.storeId(),allowRepeatAttribute:!0}}).then((function(t){t.Message||!1===t.Success?i.showError(t.Message||"购物车检查失败").then(r):t.Success&&a()})).catch(r)}))},refreshCartData:function(){var t=r.find(),e=[],a=[];t.map((function(t,o){t.PackageSerial?e.push(t):a.push(t)}));var o={},i=[];e.map((function(t){if(o[t.PackageSerial]){for(var e=0;e<i.length;e++)if(i[e].packageSerial==t.PackageSerial){i[e].packageContent.push(t);break}}else i.push({packageSerial:t.PackageSerial,ProductName:t.PackageName,ItemTotal:t.PackagePrice,id:t.PackageId,ProductNum:1,packageContent:[t]}),o[t.PackageSerial]=t}));var n=0;a.map((function(t){n+=t.ProductNum})),n+=i.length,t=a.concat(i),this.setData({totalInCart:n,cartItems:t})},setCartComboData:function(){var e=this,a=this.data,o=a.cartComboPeice,i=a.cartComboPeiceInt,r=a.cartComboPeiceFlt,n=a.cartComboReady,c=this.data,s=c.combo,u=c.cartComboNum,d=((o=this.formatNumber(s.comboPrice*u))+"").split(".");i=d[0]||0,r=d[1]||0,n=!0,s.Packages.forEach((function(a){if(a.optionQuantity){var o=0;a.Combos.forEach((function(t){o+=t.num})),o!=a.optionQuantity&&(n=!1),e.setData(t({},"cartObj["+a.id+"]",o>=a.optionQuantity))}else a.Combos.map((function(t){t.num!=t.productQuantity&&(n=!1)}))})),1==s.usageForRecruitCustomer&&(n=!1),this.setData({cartComboPeice:o,cartComboPeiceInt:i,cartComboPeiceFlt:r,cartComboReady:n,originalAddPrice:this.formatNumber(this._originalAddPrice*u)})},processCombo:function(t,e){var a=this,o={},i=[],r=0;e.forEach((function(t){o[t.uid]?o[t.uid].push(t):o[t.uid]=[t]})),t.Packages.forEach((function(t,e){var n=[],c=0;t.Combos.forEach((function(s,u){var d=o[s.uid];d&&d.length>0&&d.forEach((function(o){c+=o.num;var s=o.productName,d=o.productOriginalPrice+(o.additionMoney||0);if(o.cartItemAttributes&&o.cartItemAttributes.length>0){var m=[];o.cartItemAttributes.forEach((function(t){var e=t.attributeName;t.attributeValue>0&&(e+=a.data.currencySymbol+t.attributeValue,d+=Number(t.attributeValue)),m.push(e)})),s+="(".concat(m.join("、"),")")}o.num>1&&(s+=" x ".concat(o.num),d*=o.num),r+=d,n.push(s),i.push({id:o.id,name:o.productName,num:o.num,img:o.productImagePath,canClose:!!t.optionQuantity,paIdx:e,coIdx:u})}))})),t.selectProductText=n.join("；"),t.productNum=c})),r=this.formatNumber(r),this._originalAddPrice=r,this.setData({selectShowProducts:i,originalAddPrice:r})},formatNumber:function(t){return Number(parseFloat(Number(t).toPrecision(12)).toFixed(2))},showCart:function(){wx.navigateTo({url:"/subPages/shopping/shoppingcart/shoppingcart"})},handleCheckSellout:function(t){var a=!1;if(t.isEffective){var o,i=e(t.Packages);try{for(i.s();!(o=i.n()).done;){var r=o.value;if(r.optionQuantity){var n,c=!0,s=e(r.Combos);try{for(s.s();!(n=s.n()).done;){if(!n.value.isOutOfStock){c=!1;break}}}catch(t){s.e(t)}finally{s.f()}c&&(a=!0)}else{var u,d=e(r.Combos);try{for(d.s();!(u=d.n()).done;){if(u.value.isOutOfStock){a=!0;break}}}catch(t){d.e(t)}finally{d.f()}}if(a)break}}catch(t){i.e(t)}finally{i.f()}a&&wx.showToast({title:"该套餐已售罄",icon:"none"})}else wx.showToast({title:"非可售时间内",icon:"none"})},onLoad:function(t){var e=this;(this.setData({showPassUse:t.passuse,hidePrice:o.isHidePrice(),currencySymbol:o.getCurrencySymbol(),hideBuyNow:c(),buttonIcon:m(),isTableIn:y(1)}),t.scene)&&decodeURIComponent(t.scene).split("&").forEach((function(e){var a=e.split("=");switch(a[0]){case"s":t.storeid=a[1];break;case"p":t.productid=a[1]}}));t.s&&(t.storeid=t.s),t.p&&(t.productid=t.p),this.data.isTableIn&&!["tableShoppingCart","waitTableCart"].includes(r.cartKey)&&(r.cartKey="tableShoppingCart"),t.storeid&&o.setStoreId(t.storeid),t.minnum&&this.setData({minQuantity:t.minnum}),o.getStoreInfo((function(i){e.setData({allowStockBelowZero:i.AllowStockBelowZero,industry:i.industry,storeLogo:i.storeLogo,comboPageType:o.getGlobalByKey("_comboPageType")?{0:2,1:0,2:1}[o.getGlobalByKey("_comboPageType")]:2,appFontSizeStyle:l.get("appFontSizeStyle")}),t.productid?w({id:t.productid,storeId:o.isHeadquarters()?o.parentModelUser():o.storeId(),includeComboHidePro:s()}).then((function(o){var i=o.data,r=[],n=0;i.beforComboPrice=i.comboPrice;var c=0,s=function(t,e,o){return t.num=e,c+=(t.additionMoney||0)*t.num,t.createTime=(new Date).getTime()+Number(100*o),r.push(a({},t)),t};i.Packages.forEach((function(t,a){t.optionQuantity&&(t.Combos=t.Combos.filter((function(t){return 0!==t.enable})),n+=Math.min(t.Combos.map((function(t){return t.productSellPrice})))*t.optionQuantity),t.quantityCN=u.num2Chinese(t.Combos.length),t.optionQuantity&&(t.optionQuantityCN=u.num2Chinese(t.optionQuantity)),t.Combos.forEach((function(o,i){var r=String(a+1)+i;0===o.enable&&(o.isOutOfStock=!0),o.productOriginalPrice=o.productSellPrice,o.productImagePath=o.productImagePath.replace("_200x200","_640x640");var c=(o.additionMoney+"").split(".");o.priceInt=c[0],o.priceFlt=c[1],o.subName=e.makerAttribute(o),t.optionQuantity?(o.num=0,!(o.defaultSelectedQuantity>0)||o.isOutOfStock||o.productattributepackages&&o.productattributes&&!o.productattributepackages.every((function(t){return[1,2].includes(t.packageType)}))||(o=s(o,o.defaultSelectedQuantity,r))):(n+=o.productSellPrice*o.productQuantity,o.productattributepackages&&o.productattributes?!o.isOutOfStock&&o.productattributepackages.every((function(t){return[1,2].includes(t.packageType)}))?o=s(o,o.productQuantity,r):o.num=0:o.isOutOfStock?o.num=0:o=s(o,o.productQuantity,r))}))})),c>0&&(i.comboPrice=e.formatNumber(i.comboPrice+c)),f.get("isLogin")&&1==i.usageForRecruitCustomer&&(i.usageForRecruitCustomer=null),n<i.comboPrice&&(n=null),e.processCombo(i,r),e.setData({productId:t.productid,combo:i,comboSelection:r,originalPrice:n},e.setComboMoreHeight);var d=e.data.minQuantity;d&&d>1&&e.setData({cartComboNum:d}),e.setDefaultPayment(i.paymethods),e.setCartComboData(),e.handleCheckSellout(i)})).catch((function(t){S(t)})):S({message:"未找到套餐id，请检查"}).then(e.addCartBack)})),b().then((function(t){if(e.data.isTableIn){e._goTableShoppingView=null==t?void 0:t.goShoppingFastView;var a=t.mustBeComboSelect();a&&(e._justReturn=!0,e._goTableShoppingView=function(t){return wx.navigateBack({success:function(){a(t)}})})}t.isTableNameMode(2)&&e.setData({hideBuyNow:!0})}))},makerAttribute:function(t){return o.doAttrs(t).join("服装鞋帽"==o.globalData.industry?"-":",")},buyNow:function(){},onShow:function(){this.refreshCartData()},onShareAppMessage:function(){return{title:this.data.combo.comboName,path:"/subPages/shopping/combo/combo?productid=".concat(this.data.productId,"&storeid=").concat(o.storeId()),imageUrl:this.data.shareAppImageUrl||this.data.combo.defaultImagePath}},onShareTimeline:function(){return{title:this.data.combo.comboName,query:"productid=".concat(this.data.productId,"&storeid=").concat(o.storeId()),imageUrl:this.data.combo.defaultImagePath}},previewImg:function(t){var e=t.currentTarget.dataset.src;wx.previewImage({current:e,urls:[e]})},toggoleShowMore:function(e){var a=String(e.currentTarget.dataset.id);this.setData(t({},"showMoreIdObj."+a+".show",!this.data.showMoreIdObj[a].show))},setComboMoreHeight:function(){var t=this,e=this.data,a=e.comboPageType,o=e.combo;if([1,2].includes(a)){var i=[];o.Packages.forEach((function(t){t.Combos.length>6&&i.push(new Promise((function(e,a){wx.createSelectorQuery().selectAll("#cp_".concat(t.id+0,", #cp_").concat(t.id+3)).boundingClientRect().exec((function(a){e({id:t.id,arr2:a})}))})))})),wx.createSelectorQuery().select("#ComboDesc").boundingClientRect().exec((function(e){var a,o=null===(a=e[0])||void 0===a?void 0:a.height;o>26&&t.setData({descBeforHeight:o})})),Promise.all(i).then((function(e){var o={};e.forEach((function(t){console.log("节点。。。",t);var e=t.arr2[0][0].height+t.arr2[0][1].height;2==a&&(e+=20),o[String(t.id)]={style:"height:".concat(e,"px"),show:!1}})),t.setData({showMoreIdObj:o})}))}},toggleDescShowMore:function(t){this.setData({descShowMore:!this.data.descShowMore})},previewProduct:function(t){var e=t.currentTarget.dataset,a=e.coidx,o=e.paidx,i=this.data.combo.Packages[o].Combos[a];i&&this.setData({proPreData:{productImagePath:i.productImagePath,productName:i.productName,productDesc:i.productDesc}})},tapCloseProductPreview:function(){this.setData({proPreData:null})},goLogin:function(){wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})},setDefaultPayment:function(t){var e=this;t&&g(t).then((function(t){["微信支付","会员余额"].every((function(e){return t.indexOf(e)>=0}))||(e._defaultPayment=t)}))}}); 
 			}); 	require("subPages/shopping/combo/combo.js");
 		__wxRoute = 'subPages/shopping/shoppingcart/shoppingcart';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/shoppingcart/shoppingcart.js';	define("subPages/shopping/shoppingcart/shoppingcart.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),e=getApp(),a=require("../../../modules/behavior/store.js").themeStyleStoreBehavior,r=require("../../../modules/client/api.js").showToast,i=require("../../../modules/services/cartService.js"),o=require("../../../modules/services/productService.js"),n=o.processCartAttrs,s=o.formetAttributeShow,u=require("../../../modules/store/preference-setting.js").preferenceSettingStore,c=require("../../../modules/store/theme-style.js").themeStyleStore,d=require("../../../modules/store/theme.js"),l=d.getThemeButtonIcon,m=d.themeStore,h=i.initCartService(),f=(require("../../../utils/base64.js").Base64,require("../../../pages/components/widgets/func").goDetialsWhere),p=require("../../../utils/productPriceTagsUtil.js").checkShoppingCartHasGfitPromes,g=require("../../../utils/subPackageRequire.js").tableServicesRequire,C=require("../../../modules/store/store-Info.js").getStoreState,P=null;Page({behaviors:[a],mixins:[require("../../../modules/colorMixin.js"),require("./_supplier.js")],data:{storeInfo:{},toCategoryView:"",maxCups:99999,totalInCart:0,totalPrice:0,cartItems:{},showComment:!1,discountedPrice:0,isShowShippingFee:!1,isCoopCartIn:!1,checkoutTxt:"",comboIdxData:{},eventForNewLimit:void 0,cartNewCustomerLimitableNum:0,cartLoaded:!1,tabbarTpl:{},triggeredLazyLoadNum:50,pageIndex:0},onLoad:function(t){var a=this;1==t.isCoopCartViewIn&&(wx.hideHomeButton&&wx.hideHomeButton(),this.setData({isCoopCartViewIn:!0,hideBatchEait:!0})),e.getStoreInfo((function(t){a.checkMode(t),a.setData({storeInfo:t,currencySymbol:e.getCurrencySymbol(),buttonIcon:l(),showComment:"烘焙行业"==t.industry,appFontSizeStyle:m.get("appFontSizeStyle")})})),this.cartEventHandler=this.cartEventHandler.bind(this),h.subscribe(this.cartEventHandler),e.getPayInfo((function(t){var e="结算";a.data.isCoopCartViewIn&&(e="选好了"),t.EnableCashPayMethod&&(e="下单"),a.setData({checkoutTxt:e})}),{useCash:!0}),g().then((function(t){t.isTableNameMode()&&(a._checkQueueTableMustBeCanRemove=t.checkQueueTableMustBeCanRemove,a._clearCartQueueTableMustBe=t.clearCartExcludingMustPro,a.setData({isOpenQueueTable:!0,hideBatchEait:!0,isTableMustBeOrder:t.isTableNameMode(2)}))}))},onShow:function(){var t=this;this.seperatAutoSelect(),this.loadCart(!e.isHeadquarters());var a,r,i=!0===e.globalData.openShoppingCartOpenCoopMode&&e.globalData.CoopCartKey;this.setData({isCoopCartIn:i,hideBatchEait:i||this.data.isOpenQueueTable}),(a="wxapi/promotion/LoadEshopPromotions",r={newCustomerLimit:!0},new Promise((function(t,i){e.authRequest(a,r,t,i)}))).then((function(e){if(e.successed&&e.result.rules){var a=e.result.rules[0]||{};t.setData({eventForNewLimit:a.maxDiscountableQuantity})}})).catch((function(){}))},onHide:function(){},onReady:function(){},onUnload:function(){h.unsubscribe(this.cartEventHandler)},checkMode:function(t){var a=e.storeMode()+"="+e.storeModeValue()=="RegularOrder=package";this.setData({isShowShippingFee:a})},loadCart:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];h.syncCart((function(){t.refreshCartData((function(e){var a=h.items.some((function(t){return t.excluded}))||c.get("isLuxuryStyle");t.data.isBatchEditing!==a&&t.switchBatchEditing(),t.setData({cartLoaded:!0})})),t._loadRecomDone||(t._loadRecomDone=!0,t.getRecommendData())}),e,!0)},syncCartByTimeout:function(){var t=this;P&&clearTimeout(P),P=setTimeout((function(){wx.showLoading({mask:!0}),h.syncCart((function(){t.refreshCartData((function(){wx.hideLoading()}))}),!1,!0)}),500)},tapCartAdd:function(e){var a=e.currentTarget.dataset,i=a.cartidx,o=a.packageserial,n=this.data.cartItems[i]||{},s=(n.ProductNum,n.ProductId),u=n.BaseQuantity,c=void 0===u?1:u,d=(n.id,n.ProductName),l=n.SellPrice,m=n.CartItemAttributes,f=n.Specifications,p=n.ProductUid;if(null!=i){var g=h.findByIdx(i),C=null;if(!g)return;if(c>h.findTotalNumberById(g.ProductId,g.MaxSellQuantity||this.data.maxCups))return void r("超过单次可购最大数量");C=c>1?h.addWithNum(s,c,d,l,m,!0,null,f,{uid:p}):h.addByCartIdx(i,(function(){}),!0),this.setData(t({},"cartItems["+i+"].ProductNum",C.ProductNum)),this.syncCartByTimeout()}else null!=o&&this.updateCombo(o,"add")},tapCartMinus:function(e){var a=e.currentTarget.dataset,r=a.cartidx,i=a.packageserial,o=this.data.cartItems[r]||{},n=o.ProductNum,s=o.ProductId,u=o.MinQuantity,c=o.BaseQuantity,d=o.ProductUid,l=o.MinSellQuantity;if(console.log("tapCartMinus",e),null!=r){var m=l,f=null;if(u)if(u%c!=0&&c)if(u>c){for(m=c;m<u;)m+=m;m=m}else m=baseQuantity;else m=u;var p=m,g=p>1&&n==p?p:c>1?c:1;if(this._checkQueueTableMustBeCanRemove&&!this._checkQueueTableMustBeCanRemove(d,n-g))return void wx.showToast({title:"开台必点的商品，不能删除",icon:"none"});f=p&&p>1&&n==p?h.minusWithNum(s,p,(function(){})):c>1?h.minusWithNum(s,c,(function(){})):h.minusByCartIdx(r,(function(){}),!0),this.setData(t({},"cartItems["+r+"].ProductNum",f.ProductNum)),this.syncCartByTimeout()}else null!=i&&this.updateCombo(i,"minus")},updateCombo:function(t){var e=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"update",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;wx.showLoading();var i=this.data.cartItems.find((function(e){return e.packageSerial==t})),o=i.ProductNum;"minus"==a?r=o-1:"add"==a&&(r=o+1),r<0&&(r=0),h.updatePackage(t,r,(function(){h.notify("update",h.items),r>o&&e.buryingPoint(2000924,i.PackagePromotionGroupUid),e.refreshCartData((function(){wx.hideLoading()}))}))},cartEventHandler:function(t,e,a){switch(console.log("***Shopping_cartView",t,e,a,this),e){case"reload":this.refreshCartData()}},refreshCartData:function(t){var e=this,a=h.find(),r=(this.data.categories,[]),i=[],o={},s=0;for(var u in console.log("refreshCartData 1234",a),a.map((function(t,e){t.PackageSerial?o[t.PackageSerial]?o[t.PackageSerial].push(t):o[t.PackageSerial]=[t]:r.push(t),t.newCustomerLimitable&&(s+=t.ProductNum);try{t.discounts&&(t.Discounts=JSON.parse(t.discounts))}catch(t){console.log("error",t)}})),o){var c=o[u],d=c[0],l={packageSerial:d.PackageSerial,ProductName:d.PackageName,productSellPrice:d.GroupPrice||d.PackagePrice,ItemTotal:d.PackagePrice,sellPrice:d.PackagePrice,id:d.PackageId,ImageName:d.PackageImg,ProductNum:d.PackageNum,selected:!d.excluded,packageContent:c,cartAllAttrs:c.map((function(t){return{attributeName:t.ProductName+"x"+t.ProductNum}}))};i.push(l)}r.map((function(t){t.selected=!t.excluded,t.sellPrice=e.getAttributesTotal(t,"SellPrice"),t.productSellPrice=e.getAttributesTotal(t,"ProductSellPrice"),t.cartAllAttrs=n(t.CartItemAttributes.concat(e.makeManySizesAttrs(t)),"attributeName")})),i.sort((function(t,a){return e.data.comboIdxData[t.packageSerial]-e.data.comboIdxData[a.packageSerial]})),a=r.concat(i),this.checkeSeperatCarts(a);var m=h.summary(),f=m.amount,g=m.quantity,C=(m.discountedPrice,p(h.find())),P=C.promotionGiftTotal,y=void 0===P?0:P,v=C.giftProducts,S=C.giftsMap;v.length>0&&this.setData({giftsMap:S}),f-=y;var b=this.data.triggeredLazyLoadNum,I=!a.some((function(t){return!t.selected})),x=a.length>b;a.length>b?(this._itemsCache=a,this.saveCartItems()):this.setData({cartItems:a}),this.setData({totalInCart:g,totalPrice:Number(f).toFixed(2),needLazyLoad:x,_firstLoadCombo:!0,allSelected:I,cartNewCustomerLimitableNum:s},(function(){"function"==typeof t&&t()}))},getAttributesTotal:function(t,a){var r=0;return t.CartItemAttributes&&t.CartItemAttributes.map((function(t){t.attributeValue&&(r+=Number(t.attributeValue))})),t[a]&&!isNaN(t[a])&&(r+=t[a]),e.formatFloat(r,2)},makeManySizesAttrs:function(t){return s(t).map((function(t){return{attributeName:t,attributeValue:0}}))},goHomeBacke:function(){var t=getCurrentPages();t[t.length-1];t[t.length-2]?wx.navigateBack():wx.redirectTo({url:e.returnHomeUrl(),success:function(t){},fail:function(){},complete:function(){}})},clearShoppingCart:function(){var t=this;wx.showModal({title:"提示",content:"是否清空购物车",success:function(e){if(e.confirm){if(t._clearCartQueueTableMustBe)return void t._clearCartQueueTableMustBe((function(){t.loadCart()}));h.clear(),t.loadCart()}}})},confirmOrder:function(t){var a=this;if(!C(1)){var r=this.data.cartItems;if(0!=r.length)if(this.data.totalInCart<=0)wx.showToast({title:"请选择下单商品！",icon:"none"});else{for(var i=!1,o=0;o<r.length;o++)if(0==o)i=1==r[o].CrossBorderProduct;else if(i?1!=r[o].CrossBorderProduct:1==r[o].CrossBorderProduct)return void this.selectComponent("#crossBorderModal").showModal();h.cartBuryingPoint(),h.balance().then((function(){if(a.data.isCoopCartIn)wx.navigateTo({url:"/marketingSubpages/pages/addOnItem/index/index"});else if(wx.setStorageSync("FASTORDERNO",{}),!0===e.globalData.isShippingFeeAddOrder&&wx.getStorageSync("BUYNOWPRODUCTDATA"))delete e.globalData.isShippingFeeAddOrder,h.items.push(wx.getStorageSync("BUYNOWPRODUCTDATA")),h.balance().then((function(){wx.removeStorageSync("BUYNOWPRODUCTDATA"),wx.navigateTo({url:e.getPaymentUrl()})}));else{if(a.data.isTableMustBeOrder)return void a.checkMustBeOrder();var t=h.getPaymentUrlQuery();wx.navigateTo({url:e.getPaymentUrl(t&&"?"+t)})}})).catch((function(){}))}else wx.showToast({title:"购物车为空！",icon:"none"})}},checkMustBeOrder:function(){this.selectComponent("#TableMustOrder").cartCheckedInitByQueue().then((function(t){wx.navigateTo({url:e.getPaymentUrl()})}))},updateProductNum:function(e){if(""!=e.detail.value){var a=parseFloat(e.detail.value),i=e.target.dataset,o=i.cartidx,n=i.packageserial;if(null==n){var s=this.data.cartItems.filter((function(t){return t.CartIdx==o}))[0];if(s.MinQuantity||s.BaseQuantity){var u=0,c=s.MinQuantity||0,d=s.BaseQuantity||0;if(c%d!=0&&0!==d)if(c>d)for(u=d;u<c;)u+=u;else u=d;else u=0!==c?c:d;if(a<u&&(a=u),a%s.BaseQuantity!=0&&0!==d)for(;a%s.BaseQuantity!=0;)a++}return s.MaxSellQuantity&&h.find().filter((function(t){return t.ProductId==s.ProductId&&s.CartItemId!=t.CartItemId})).reduce((function(t,e){return t+e.ProductNum}),0)+a>s.MaxSellQuantity?(r("超过单次可购最大数量"),void this.setData({cartItems:this.data.cartItems})):this._checkQueueTableMustBeCanRemove&&!this._checkQueueTableMustBeCanRemove(s.ProductUid,a)?(wx.showToast({title:"开台必点的商品，不能删除",icon:"none"}),void this.setData(t({},"cartItems["+o+"].ProductNum",s.ProductNum))):(h.update(s.ProductId,a,s.ProductName,s.SellPrice,!0,(function(){}),s.Specifications,s.CartItemAttributes),this.syncCartByTimeout(),this.setData(t({},"cartItems["+o+"].ProductNum",a)),void this.updateSummary())}this.updateCombo(n,"update",a)}},changeComment:function(t){var e=t.currentTarget.dataset.idx,a=t.detail.value;h.updateCommentByCartIdx(e,a,!0)},onCrossBorderModalBtnTap:function(){this.selectComponent("#crossBorderModal").hideModal()},toRedemption:function(){f({data:{name:"换购促销",href:"javascript:;",live:void 0},type:"pages"})},showTab:function(t){this.setData({isShowTabBar:t.detail})},getTabTemplate:function(t){var e=t.detail;console.log(e),this.setData({tabbarTpl:e,isBatchEditing:4==e.layoutType||c.get("isLuxuryStyle"),hideBatchEait:4==e.layoutType||this.data.isOpenQueueTable})},getRecommendData:function(){var t=this;e.authRequest("wxapi/shopcart/GetRecommendProducts",{scene:1},(function(e){if(e.successed&&e.result){var a=e.result.split("|").map((function(t){return{uid:t}}));a.length>100&&(a=a.slice(0,99));var r={templateName:"智能双列",isShowShoppingBtn:!0,noCheckPUids:!0,noShowErrorAlter:!0,size:a.length,link:{data:a}};c.get("isLuxuryStyle")&&(r.layoutType=1,r.templateName="滑动商品",r.isShowShoppingBtn=!1),t.setData({recommendTemp:r})}}),(function(t){}))},recommenLoadSuccess:function(t){console.log("recommenLoadSuccess___",t),0==t.detail.products.length&&this.setData({hideRecommendTitle:!0})},tapOpenAttrsFn:function(t){if(console.log("open attr view",t.detail,t),t.detail.choseInitData){var e=1;!0===t.detail.isRemoveCart&&(e=2),!0===t.detail.isReturnData&&(e=0),this.setData({attrCommonData:Object.assign({isGroupMeal:!0},t.detail.choseInitData),showAttrCommonView:!0,attrViewType:e,buyType:2,hideAttrCloseBtn:!!t.detail.hideCloseButton})}},tapCloseAttrsFn:function(t){console.log("clost attr view",t),this.setData({showAttrCommonView:!1})},goDetails:function(t){var e=t.currentTarget.dataset.id;e&&("c"==e[0]||wx.navigateTo({url:"/subPages/shopping/details/details?productid="+e}))},checkeSeperatCarts:function(t){var e=u.get("seperateOrderCartTag"),a=!1;if(e){if(t.forEach((function(t){t.packageContent?t.isSeperatePro=t.packageContent.some((function(t){return t.Tags&&t.Tags.some((function(t){return t.Name==e}))})):t.isSeperatePro=t.Tags&&t.Tags.some((function(t){return t.Name==e})),t.isSeperatePro&&(a=!0)})),a=a&&!t.every((function(t){return t.isSeperatePro}))){var r=["ImageName","selected","ProductId","newCustomerLimitable","ProductName","CrossBorderProduct","cartAllAttrs","ReturnPolicy","sellPrice","productSellPrice","packageSerial","CartIdx","packageSerial","ProductNum"],i=function(t){return Object.keys(t).filter((function(t){return r.includes(t)})).reduce((function(e,a){return e[a]=t[a],e}),{})},o=[{seperatName:"预定类商品",cartItems:t.filter((function(t){return t.isSeperatePro})).map(i)},{seperatName:"常规类商品",cartItems:t.filter((function(t){return!t.isSeperatePro})).map(i)}];return o.forEach((function(t){t.totalInCart=t.cartItems.reduce((function(t,e){return t+(e.selected?e.ProductNum:0)}),0),t.totalPrice=Number(t.cartItems.reduce((function(t,e){return t+(e.selected?e.sellPrice*e.ProductNum:0)}),0).toFixed(2))})),console.log("checkeSeperatCarts计算了。",o),this.setData({seperatCarts:o,isSeperatOrder:a}),!0}return this.setData({seperatCarts:null,isSeperatOrder:a}),!1}},seperatAutoSelect:function(){u.get("seperateOrderCartTag")&&(h.items.forEach((function(t){t.excluded=null})),h.notify("update"))},seperatControl:function(t){var a=t.currentTarget.dataset,r=a.idx,i=a.type,o=this.data.seperatCarts[r],n=[],s=[],u=h.find();if(o.cartItems.forEach((function(t){t.packageSerial?s.push(t.packageSerial):n.push(t.CartIdx)})),wx.showLoading({mask:!0}),"clear"==i)u.forEach((function(t){t.packageSerial?s.includes(t.packageSerial)&&(t.ProductNum=0):n.includes(t.CartIdx)&&(t.ProductNum=0)})),h.syncCart((function(){h.notify("reload"),wx.hideLoading()}),!1,!0);else{if(o.totalInCart<=0)return;var c=o.cartItems.map((function(t){return t.CartIdx}));u.forEach((function(t){t.packageSerial?t.excluded=!s.includes(t.packageSerial):t.excluded=!c.includes(t.CartIdx)})),h.cartBuryingPoint(),h.balance().then((function(){wx.navigateTo({url:e.getPaymentUrl()}),wx.hideLoading()})).catch((function(t){wx.hideLoading()}))}},saveCartItems:function(t){var e=this.data,a=e.cartItems,r=e.triggeredLazyLoadNum,i=e.pageIndex,o=Math.max(i-1,0),n=i+1;a=this._itemsCache.slice(Math.max(o*r,0),n*r),this.setData({cartItems:a},t)},bindToLower:function(){var t=this,e=this.data,a=e.triggeredLazyLoadNum,r=e.pageIndex;++r>=this._itemsCache.length/a||(this.setData({pageIndex:r,lazyLoadDown:!0}),this.saveCartItems((function(e){t.setData({lazyLoadDown:!1})})))},bindToUpper:function(){var t=this,e=this.data.pageIndex;--e<=0||(this.setData({pageIndex:e,lazyLoadUp:!0}),this.saveCartItems((function(e){t.setData({lazyLoadUp:!1})})))},editAttr:function(t){var e=t.currentTarget.dataset,a=e.cartidx;if(!e.packageserial){var r=h.findByIdx(a);if(console.log(r),r){var i=r.CartItemAttributes,o=r.ProductId;this.setData({attrViewType:0,buyType:0,attrCommonData:{selectCallback:function(t){h.findByIdx(a).CartItemAttributes=t.shopItemAttrs,wx.showLoading(),h.isChange=!0,h.syncCart((function(){h.notify("reload"),wx.hideLoading()}),!1,!0)},isChangeAttrs:!0,CartItemAttributes:i,id:o,hqid:o},showAttrCommonView:!0})}}}}); 
 			}); 	require("subPages/shopping/shoppingcart/shoppingcart.js");
 		__wxRoute = 'subPages/shopping/placeorder/payment';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/placeorder/payment.js';	define("subPages/shopping/placeorder/payment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/defineProperty"),o=getApp(),i=require("../../../utils/utilDate.js"),s=require("../../../modules/services/cartService.js"),n=require("../../../pages/components/widgets/func.js"),r=(n.goDetialsWhere,n.scanTableCode),d=require("../../../modules/weui/weui.js"),u=require("../../../utils/util.js"),c=u.isWholesaleIndustry,l=u.isWxChannelsIn,p=u.checkBeforeAddOrder,h=require("../../../modules/behavior/store.js").themeStyleStoreBehavior,g=require("../../../modules/store/store-Info.js").storeInfoStore,m=require("../../../modules/store/app.js").appStore,f=require("../../../modules/store/user-info.js").userInfoStore,y=require("../../../pages/components/payments/paymethodItems/payUtilFun.js").checkThirdOverAppPay,C=require("../../../pages/fast/orderhistory/orderUtil.js").queueOrderFormatData,v=require("../../../modules/server/fetch.js").fetch,P=require("../../../modules/services/productService.js"),S=P.formetAttributeShow,w=P.processCartAttrs,D=P.wxFriendPrice,M=require("../../../modules/store/subscribe-notification.js").triggerSubscriber,b=require("../../../modules/store/preference-setting.js"),T=b.preferenceSettingStore,I=b.getWaitPayMinutes,A=b.getShowParcelAppointmentInPayView,k=require("../../../modules/services/couponService.js").getPaymentNameByCodes,x=require("../../../pages/components/payments/timePicker/timeService.js").getCCTTime,N=require("../../../modules/store/theme.js"),_=N.themeStore,U=(N.initThemeStore,s.initCartService()),O=!1,L=!1;Page({behaviors:[h],mixins:[require("../../../modules/colorMixin.js")],data:a(a(a(a(a(a(a(a(a(a({showPayView:!1,loaded:!1,isInit:!0,realMealNumber:!0,modeList:[],selectedDeliveryValue:0,selectedEatValue:2,showEatMode:!1,reserveDiscountDisabled:!1,storeInfo:{},cartItems:[],totalInCart:0,totalPrice:0,beforTotalPrice:0,useSubsidyAmount:0,totalAmountWithoutShipping:0,shippingFee:0,minAmount:0,originalTotalPrice:0,unregTemplate:{},appliedCustomerPoint:0,appliedMoneyFromCustomerPoint:0,isApplyPoint:!1,isUsePasscard:!1,openUsePasscard:!1,applydiscountIncludeProducts:!0,shoppingCardMoney:0,isApplyShoppingCard:!0,isApplyPrepaidCard:!0,privilegeCards:[],selectPrivilegeCards:[],isApplyPrivilegeCard:!1,loadedCoupon:!1,coupons:[],selectedCoupons:[],canExchange:!1,exchangeCoupon:"",exchangeFocus:!1,invalidCoupons:[],discountInfoItems:[{id:0,title:"次卡总价",price:0},{id:1,title:"套餐优惠",price:0},{id:2,title:"打折优惠",price:0},{id:3,title:"优惠券抵扣",price:0},{id:4,title:"积分抵扣",price:0},{id:5,title:"共优惠",price:1},{id:6,title:"合计",price:0}],showDiscountDetailView:!1,showDiscountCalss:!1,animationOption:{duration:300,type:"bottom"},isAutoApplyDiscount:!1,allowApplyPoint:!0,preparationTime:0,mustSelectTime:!1,isNoSelectTime:!1,navPosition:null,userInfo:null,customerBalanceConsume:!1,payMethodTxt:"CustomerBalance",hasMinAmount:!0,withinShipping:!0,shippingConfigModel:null,shippingModels:[],shippingModelUid:null,canGayCouponsMap:{},comment:"",orderAddress:{name:"",phone:"",address:""},isLogin:!1,payMethod:2,payMethod2:-1,displayPayMethod:-1,paymethods:[],isDistribution:!1,showRecommend:!1,recommendData:null,showTimePicker:!1,timePickerLongProperties:null,timerIdxformat:[3,1],selectedCookTime:null,rechargeTxt:"",isGroupMeal:!1,margeOrderData:{txt:"",showLinkTxt:""},stopPayStyle:"",isHeadMode:!1,selfSelectedStore:{},coopCartKey:null,notUseCombinedPayments:!1,checkoutTxt:"",payCheckoutTxt:"支付",isCheckedNeedIdCardInfo:!1,idCardInfo:{},isCrossBorderOrder:!1,isCheckedCrossBorderShoppingTerms:!1,reserveDiscountSelcet:!1,mealAddresList:[],showMealAddres:!1,mealNumber:"",groupMealZone:!1,selectAddress:void 0,pickedUpInText:"打包带走"},"reserveDiscountSelcet",!1),"showRecommend2",!1),"packageFee",0),"isQueueOrder",!1),"stampOption",null),"isOpenMeituanQuan",!1),"activeMeiTuanCoupons",[]),"showInputPhone",!0),"triggeredLazyLoadNum",50),"pageIndex",0),onLoad:function(e){var a=this;if(console.log("options",e),O=!1,L=!1,this._lockCont=1,o.isStoreIdExcluded(o.isHeadquarters()?o.parentModelUser():o.storeId()))return o.getIsChangedStore()&&o.setIsChangedStore(!1),void d.showMessage("当前下单店铺有误，请重新选择").then((function(){wx.reLaunch({url:o.returnHomeUrl()})}));if(o.globalData.tableNo&&"tablepay"===o.storeModeValue())wx.reLaunch({url:"/subPages/scanCodeOrder/index/index?tableno="+o.globalData.tableNo});else{if(e.isGroupMeal&&(m.get("isDesignatedReserveLocation")&&(o.setStoreMode("RegularOrder"),o.setStoreModeValue("takeout")),console.log("app.globalData.mealType",o.globalData.mealType),o.authRequest("wxapi/Reserve/LoadReserveRule",{},(function(e){console.log("wxapi/Reserve/LoadReserveRule",e);var t=(null==e?void 0:e.result)||{};if(t.isDesignatedLocation){var s={};if(1==t.designatedLocationType){var n=wx.getStorageSync("mealAddres")||{};if(n.id2){var r={id:n.id,id2:n.id2,address:n.address,name:n.name,phone:n.phone};s.selectAddress=r}s.groupMealZone=!0,s.showMealAddres=!0,a.setData(s)}else o.authRequest("wxapi/Reserve/LoadPickUpLocations",{},(function(e){if(e.successed&&e.result.length>0){var t=wx.getStorageSync("mealAddres")||{},o=e.result;o.forEach((function(e){e.uid==t.uid?e.selected=!0:e.selected=!1})),-1!=o.findIndex((function(e){return JSON.stringify(e)==JSON.stringify(t)}))&&(s.selectAddress=t),s.mealAddresList=o,s.showMealAddres=!0,a.setData(s)}}))}var d=wx.getStorageSync("mealNumber");d?a.setData({mealNumber:d}):f.get("isLogin")&&a.setData({mealNumber:f.get("phone")});var u,c=a,l=o.globalData.cancelTimeRange;if(o.globalData.cancelThisDay)if(console.log("cancelTimeRange",l),l&&l.dailyHourEnd)u=-1!=o.globalData.cancelThisDay&&c.time_to_sec(i.formatTime(new Date))>c.time_to_sec(l.dailyHourEnd);else{var p=o.globalData.mealType,h=o.globalData.cancelTimeRange;u=-1!=o.globalData.cancelThisDay&&(!h||!h[p+1]||c.time_to_sec(i.formatTime(new Date))>c.time_to_sec(h[p+1]))}else u=!0;if(a.setData({isUnreg:u,unregTemplate:{templateName:"公告",isShowClose:!1,notice:"预订餐的订单不支持退订！"}},(function(){console.log("this.data.isUnreg",a.data.isUnreg,a.data.isGroupMeal)})),!u&&o.globalData.cancelTimeRange&&1==o.globalData.cancelThisDay){console.log("公告计时器");var g=o.globalData.mealType,m=o.globalData.cancelTimeRange,y=m.dailyHourEnd?c.time_to_sec(m.dailyHourEnd):c.time_to_sec(m[g+1]);setTimeout((function(){console.log("时间到，预订餐补课退订"),a.setData({isUnreg:!0,unregTemplate:{templateName:"公告",isShowClose:!1,notice:"预订餐的订单不支持退订！"}})}),1e3*(y-c.time_to_sec(i.formatTime(new Date))))}}))),(e.isGroupMeal||e.reserveDiscountPay)&&o.globalData.reserveDiscountJson&&o.globalData.reserveDiscountJson.length>0){var s=o.globalData.reserveDiscountJson[0];this.time_to_sec(i.formatTime(new Date))<this.time_to_sec(s.timeBefore)?s.show=!0:s.show=!1,console.log("reserveDiscount",s),this.setData({reserveDiscount:s,reserveDiscountSelcet:this.time_to_sec(i.formatTime(new Date))<this.time_to_sec(s.timeBefore),reserveDiscountPay:e.reserveDiscountPay})}if(e.isqueueorder&&(o.setStoreMode("RegularOrder"),o.setStoreModeValue("takeout")),o.getGlobalByKey("_isHeadMode")&&this.setData({isHeadMode:!0}),!0===o.globalData._isPayViewGoLogin&&(this._loginViewIn=!0,delete o.globalData._isPayViewGoLogin,delete e.showPayView),o.globalData.fromLive&&this.setData({fromLive:!0}),o.getSensitiveWords((function(){a.setData({live:o.globalData.sensitiveWords.live,rechargeTxt:o.globalData.sensitiveWords.recharge})})),this.setData({isQueueOrder:e.isqueueorder,isHQ:o.isHeadquarters(),currencySymbol:o.getCurrencySymbol(),isGroupMeal:e.isGroupMeal,coopCartKey:e.coopCartKey,appFontSizeStyle:_.get("appFontSizeStyle"),groupMeal:e.groupMeal?JSON.parse(e.groupMeal):{},notUseCombinedPayments:1==o.getGlobalByKey("_notUseCombinedPayments")||1==o.getGlobalByKey("_disableCombinedPayments")||l(),notShowPayView:1==o.getGlobalByKey("_submitFirst")||e.isqueueorder,forceTableMode:1==T.get("forceTableMode"),hideOrderRemark:1==T.get("hideOrderRemark"),needOrderPhone:1==T.get("needOrderPhone"),isOpenMeituanQuan:g.get("rawData").IsOpenMeiTuanCode,isFoobIndustry:["茶饮行业","餐饮行业"].includes(g.get("industry")),showInputPhone:1!=o.getGlobalByKey("_hideInputPhonePaymentView")}),this._defaultPayment=e.defaultPayment,1==e.showPayView){d.showLoading("加载中...",!0),this.setData({showPayView:!0});var n=wx.getStorageSync("PAYMENTDATACACHE");if(!n)return d.hideLoading(),void wx.navigateBack({fail:function(){wx.redirectTo({url:"/pages/index/index"})}});this.getStoreInfo().then((function(e){n.isUsePasscard&&n.passProductUids&&n.passProductUids.length>0&&(n.paymethodChange={disabledCodes:[1,10]}),a.setData(t(t({isInit:!1,PayViewBeforTotalPrice:n.totalPrice},n),{},{payCheckoutTxt:1!=n.payMethod?"支付":"下单",customerBalance:f.get("balance")})),d.hideLoading()}))}else{var r;null;var u=wx.getStorageSync("immediateCoupon");if(u&&this.setData({immediateCoupon:u}),e.isDistribution&&this.setData({isDistribution:e.isDistribution}),this.setData({showSendWord:1==o.getGlobalByKey("_collectMessage"),isUsePasscard:1!=o.getGlobalByKey("_hideOrderUsePassCard"),paymentWkbModules:null===(r=T.get("pageSettingPayment"))||void 0===r?void 0:r.filter((function(e){return"结算页面礼品包"!=e.name||0!=T.get("showGiftpackageInPayment")}))}),o.getPagesStructureAll(["allcategory"]).then((function(e){var t=!0===e.allcategory.isTagCategory;a._isOpenTagCategory=t})),o.getGlobalByKey("_defaultMessage")&&this.bindWordInput({detail:{value:o.getGlobalByKey("_defaultMessage")}}),1==e.buyNow)if(o.isHeadquarters())o.authRequest("wxapi/product/FindCurrentStoreProductId",{storeId:o.parentModelUser(),productId:wx.getStorageSync("BUYNOWPRODUCTDATA").ProductId},(function(e){if(e.successed){var t=wx.getStorageSync("BUYNOWPRODUCTDATA");t.ProductId=e.result.productId;var o=JSON.stringify([t]);a.setData({buyNow:1,buyProductJSON:o})}}));else{var c=wx.getStorageSync("BUYNOWPRODUCTDATA")&&!this.data.isGroupMeal?[wx.getStorageSync("BUYNOWPRODUCTDATA")]:[],p=wx.getStorageSync("BUYNOWPRODUCTDATA_2")||[],h=JSON.stringify(c.concat(p).filter((function(e){return e.ProductNum>0})));this.setData({buyProductJSON:h,isBuyNow:!0})}d.showLoading("",!0),o.getLoginInfo((function(t){if(a.setData({isLogin:t.isLogin}),!t.isLogin&&1==o.getForceCustomerLoginOnPlace()){if(1==o.getGlobalByKey("_orderViewForceLoginIgnoreIndustry")||!["茶饮行业","餐饮行业","烘焙行业"].some((function(e){return e==o.globalData.industry}))||"AddressQRCode"!=o.storeMode()&&"takeout"!=o.storeModeValue())return d.hideLoading(),void a.goLogin();a.setData({showLoginAlterView:!0})}if(a.data.isHQ&&o.globalData._isHQLiveProductFrom){delete o.globalData._isHQLiveProductFrom;var i=o.getGlobalByKey("_storeInfo"),s=0;if(i&&i.parentStoreUserId&&(s=i.parentStoreUserId),o.storeId()==s)return void a.HQAutoSelectStore(s,(function(){t.isLogin?a.initView().then((function(){a.doCheckout().then((function(){a.data.reserveDiscountSelcet&&a.enterCoupon()}))})):o.checkOpenid((function(e){a.initView().then((function(){a.doCheckout().then((function(){a.data.reserveDiscountSelcet&&a.enterCoupon()}))}))}),!0)}),1==e.buyNow)}t.isLogin?a.initView().then((function(){a.doCheckout().then((function(){a.data.reserveDiscountSelcet&&a.enterCoupon()}))})):o.checkOpenid((function(e){a.initView().then((function(){a.doCheckout().then((function(){a.data.reserveDiscountSelcet&&a.enterCoupon()}))}))}),!0)}))}}},onUnload:function(){wx.removeStorageSync("immediateCoupon"),wx.removeStorageSync("immediateMeitruanCoupon"),delete o.globalData._isPayViewGoLogin},time_to_sec:function(e){if(null!==e){var t=e.split(":")[0],a=e.split(":")[1],o=e.split(":")[2];return Number(3600*t)+Number(60*a)+Number(o)}},inputMealNumber:function(e){console.log("e",e);var t=e.detail.value;t=t.substring(0,11),this.setData({mealNumber:t}),/^[1][3,4,5,7,8][0-9]{9}$/.test(t)?(this.setData({realMealNumber:!0}),wx.setStorageSync("mealNumber",t)):this.setData({realMealNumber:!1})},openSelectBranch:function(){var e;1==o.getGlobalByKey("_UsePayViewSelfTakePointsPopup")||1==this.data.isGroupMeal?this.selectComponent("#AddressView").showModal():wx.navigateTo({url:"/subPages/shopping/selfPickingSelection/selfPickingSelection?uid="+(null===(e=this.data.selfPickupPoint)||void 0===e?void 0:e.txtUid)||""})},closeAddress:function(){this.selectComponent("#AddressView").hideModal()},changeReserveDiscount:function(e){if(this.setData({reserveDiscountSelcet:!this.data.reserveDiscountSelcet,reserveDiscountDisabled:!1}),this.data.reserveDiscountSelcet){var t=this.data.coupons;t.forEach((function(e){e.disabled=!0,e.selected=!1})),this.setData({coupons:t})}else{var a=this.data.coupons;a.forEach((function(e){e.disabled=!1,e.selected=!1})),this.setData({coupons:a,reserveDiscountDisabled:!0}),a[0].unUse||this.changeCoupons({detail:{value:[a[0].Code]}})}},onCrossBorderModal1BtnTap:function(){this.selectComponent("#crossBorderModal1").hideModal()},onCrossBorderModal2CancelBtnTap:function(){this.selectComponent("#crossBorderModal2").hideModal()},onCrossBorderModal2ComfirmBtnTap:function(){this.selectComponent("#crossBorderModal2").hideModal(),this.goUploadIDPage()},onCrossBorderRadioTap:function(){this.setData({isCheckedCrossBorderShoppingTerms:!this.data.isCheckedCrossBorderShoppingTerms})},onCrossBorderCellTap:function(){var e=this;wx.navigateTo({url:"/subPages/shopping/crossBorderShoppingTerms/index",events:{checkCrossBorderRadio:function(){e.setData({isCheckedCrossBorderShoppingTerms:!0})}}})},checkIsNeedIdCardInfo:function(){var e=this;o.authRequest("wxapi/store/CheckIfNeedIdCardPhoto",{},(function(t){t.successed?t.result.needIdCardPhoto&&(e.setData({isNeedIdCardInfo:!0,isCheckedNeedIdCardInfo:!0}),e.loadIdCardInfo()):d.showError(t.message)}),(function(e){console.log(e),d.showError()}),"检查跨境身份验证")},loadIdCardInfo:function(){var e=this;o.authRequest("wxapi/customeraccount/GetCustomerIDCard",{includePhoto:!1},(function(t){t&&t.successed?e.setData({idCardInfo:t.result}):d.showError(t.message)}),(function(e){console.log(e),d.showError()}),"加载身份证信息")},onIdCardInfoCellTap:function(){this.goUploadIDPage()},goUploadIDPage:function(){var e=this;wx.navigateTo({url:"/subPages/shopping/uploadID/uploadID",events:{refreshIdCardInfo:function(){e.loadIdCardInfo()}}})},HQAutoSelectStore:function(e,t){var a=this,i=arguments.length>2&&void 0!==arguments[2]&&arguments[2];o.getNearbyStore((function(s){var n=s.filter((function(t){return t.StoreId!=e})),r=n[0]?n[0].StoreId:"";r?o.setParentModelUser(r,(function(){o.getStoreInfo((function(s){i?o.authRequest("wxapi/product/FindCurrentStoreProductId",{storeId:o.parentModelUser(),productId:wx.getStorageSync("BUYNOWPRODUCTDATA").ProductId},(function(e){if(e.successed){var o=wx.getStorageSync("BUYNOWPRODUCTDATA");o.ProductId=e.result.productId;var i=JSON.stringify([o]);a.setData({buyNow:1,buyProductJSON:i}),t&&t()}else t&&t()})):o.authRequest("wxapi/ShopCart/SwitchShopCart",{from:e,to:r},(function(e){e.successed&&e.result&&""!=e.result?wx.showModal({title:"提示",content:e.result||"购物车切换错误，请检查",showCancel:!1,success:function(){t&&t()}}):t&&t()}))}),!0)})):t&&t()}))},paymentLogin:function(){var e=this;o.getLoginInfo((function(){e._loginAlterView=e.selectComponent("#LoginAlter"),e._loginAlterView&&e._loginAlterView.unLogin2&&(e._loginAlterView.unLogin2(),e.setData({showLoginAlterView:!1})),e.initView().then((function(){e.doCheckout().then((function(){e.data.reserveDiscountSelcet&&e.enterCoupon()}))}))}))},payLevelDoneBackReload:function(){var e=this;this.initView().then((function(){e.doCheckout().then((function(){e.data.reserveDiscountSelcet&&e.enterCoupon()}))}))},initView:function(){var e=this;return new Promise((function(t,a){o.authRequest("wxapi/checkout/IndexNoDiscount",{isRefresh:!0,IsAIRec:!0,storeId:o.isHeadquarters()?o.parentModelUser():o.storeId()},(function(a){if(a.data){var i,s=a.data;e.setData({checkoutTxt:s.EnableCashPayMethod?"下单":"结算"}),s.ShowGuessLike&&1==s.RecMode&&e.data.isInit&&!e.data.coopCartKey&&!e.data.isQueueOrder&&e.setRecommendRulePuids({isAIRec:!0});var n=g.get("rawData"),r=n.ShipMode,u=n.industry,c=n.secondIndustry;e._ShipMode=r;var l=s.BizTimes,p=["茶饮行业","餐饮行业","烘焙行业","生鲜称重"],h=!1,m=[],f=[],y=0,C=!1,v=1,P="打包带走";s.localOrder=s.localOrder&&-1!=p.indexOf(u),s.pickedUpInStores||s.localOrder||s.takeAway||(s.pickedUpInStores=!0),s.pickedUpInStores&&s.localOrder?(C=!0,"AddressQRCode"==o.storeMode()&&(v=2),f.push({name:"自取",displayName:"到店",value:1})):(s.pickedUpInStores||s.localOrder)&&(f.push({name:"自取",displayName:s.pickedUpInStores?"自取":"堂食",value:s.pickedUpInStores?1:2}),v=s.pickedUpInStores?1:2,s.takeAway||(C=!0,"生鲜称重"!==u||"卤味熟食"!==c&&c||(P="自取"))),e.isGroupMealIndustry="餐饮行业"==u&&"团餐"==c,s.takeAway&&f.push({name:"配送",displayName:3==e._ShipMode?"快递":"配送",value:0});var S=!1;"AddressQRCode"==o.storeMode()&&-1==["queue","takeout"].indexOf(o.storeModeValue())&&(S=!0,m=e.getTableName(),e._loginViewIn&&s.localOrder?e.setData({showTable2:!0}):(C=!1,h=!0,y=0,f=[{name:"堂食",displayName:"堂食",value:2}])),e.data.isGroupMeal&&(!e.data.isGroupMeal||e.data.showMealAddres)||1!=(null===(i=s.shippingConfigModel.eshopShippingRule)||void 0===i?void 0:i.selfTakeLocationMode)||(e._isOpenselfTakeLocation=!0,e.loadSelfTakePoints(),P="网点自取"),f.length>1&&(y="AddressQRCode"==o.storeMode()||"takeout"==o.storeModeValue()?0:1),console.log(f,y),s.defaultPayment=e._defaultPayment,e.setData({isEatIndustry:-1!=p.indexOf(u),checkoutInfo:s,modeList:f,pickedUpInText:P,selectedEatValue:v,showEatMode:C,showTableMode:h,tableNameArr:m,isApplyPrepaidCard:s.EnablePrepaidCardPayMethod,selectedDeliveryValue:e.data.isGroupMeal&&e.data.showMealAddres?1:f[y].value,customerBalanceConsume:s.CustomerBalanceConsume,customerBalance:s.CustomerBalance,shippingConfigModel:s.shippingConfigModel||{},shippingRemark:s.ShippingRemark||null,isLogin:a.customerLogin||e.data.isLogin,allowApplyPoint:s.AllowApplyPoint||!!(s.AppliedCustomerPoint&&s.AppliedCustomerPoint>0),bizTimes:l}),e.data.isLogin&&o.getLoginInfo((function(t){e.setData({userInfo:t,customerNumber:t.number})})),S||(C&&0==y?e.setStoreModeFn(v):h||e.setStoreModeFn(e.data.selectedDeliveryValue)),e.getStoreInfo(),0==e.data.selectedDeliveryValue?e.loadMyAddress().then(t):t()}else d.showMessage("网络错误，请稍候再试或联系客服。").then((function(){wx.navigateBack({fail:function(){wx.redirectTo({url:"/pages/index/index"})}})}))}),(function(e){console.log("checkout/index",e),d.showMessage("网络错误，请稍候再试或联系客服。").then((function(){wx.navigateBack({fail:function(){wx.redirectTo({url:"/pages/index/index"})}})}))}))}))},getTableName:function(){var e=o.storeModeValue().split(".");return e.length>2&&(e=[e[0],e.slice(1).join(".")]),e.map((function(t,a){return{table:e.length>1&&0==a?"区域：":"桌号：",name:decodeURIComponent(t)}}))},getStoreInfo:function(){var e=this;return new Promise((function(t,a){o.getStoreInfo((function(a){e.setData({storeInfo:a}),t()}),!1,!1,!1)}))},doCheckout:function(){var e=this,a=this;this.data.loaded&&d.showLoading("正在提交...",!0),console.log("doCheckout-this.data",this.data,this.data.checkoutInfo.EnablePrepaidCardPayMethod);this.data.isInit;return this.data.showPayView||this._isPackageFeeLoadDone||this.setData({optionalPackageData:null}),new Promise((function(i,s){var n="",r=null,u=null,c=null;if(0==e.data.selectedDeliveryValue){var l=e.data,p=l.orderAddress,h=l.activeShipMode;if(e._address=n=p.addressStr||"",p.Latitude&&p.Longitude&&(e._addressLat=r=p.Latitude,e._addressLon=u=p.Longitude),e.__neadLoadShipTpl)c=h;else{c=h||(void 0===e._ShipMode?null:{1:3,2:1,3:2}[e._ShipMode]||null)}}else e.setData({margeOrderData:null,stopPayStyle:""});var m=e.data,f=m.shoppingCardUids,y=void 0===f?[]:f,C=m.prepaidCardUids,v=void 0===C?[]:C,P=m.isQueueOrder,S={isMerge:!0,address:n,addressLat:r,addressLon:u,orderSource:"",checkShoppingCard:0==y.length,checkPrepaidCard:e.data.checkoutInfo.EnablePrepaidCardPayMethod&&0==v.length,applyShoppingCard:y.length>0,applyPrepaidCard:v.length>0,shoppingCardUids:y,prepaidCardUids:v,includeRecommend:!0,ifCacheDiscountResult:!0,includeApplyPoint:e.data.allowApplyPoint,isUsePasscard:e.data.isUsePasscard,checkPrivilegeCard:!0,storeMode:o.storeMode(),shopcartItemsDirect:e.data.buyProductJSON,storeModeValue:o.storeModeValue(),checkPayMethod:e.data.payMethod2<0?e.data.payMethodTxt:"",payment:e.data.displayPayMethod>0?e.data.displayPayMethod:e.data.payMethod,payment2:e.data.payMethod2>0?e.data.payMethod2:null,storeId:o.isHeadquarters()?o.parentModelUser():o.storeId(),cartType:e.data.coopCartKey?666:null,cartKey:e.data.coopCartKey,checkSceneMarketing:g.get("subscribeTemplats").some((function(e){return"DT0616"==e.id})),expectShipMode:c,stampOption:e.data.stampOption,useOptionalPackage:!e.data.showPayView&&!e._isPackageFeeLoadDone&&0==e.data.selectedDeliveryValue||e.data.optionalPackageFee>0,allowRepeatAttribute:!0,checkMode:!0,useWeworkFriend:D.isWxPrice()};console.log(" ",!e.data.showPayView&&!e._isPackageFeeLoadDone&&0==e.data.selectedDeliveryValue,e.data.showPayView,e._isPackageFeeLoadDone,e.data.selectedDeliveryValue),P&&(S.checkShoppingCard=!1,S.checkPrepaidCard=!1,S.applyShoppingCard=!1,S.applyPrepaidCard=!1,S.checkPrivilegeCard=!1,S.shoppingCardUids=null,S.prepaidCardUids=null),o.authRequest("wxapi/shopcart/Checkout",S,(function(o){if(d.hideLoading(),o.successed&&o.data){if(o.data.ReserveDiscount&&e.setData({reserveDiscountSelcet:!0}),0==o.data.CartOrderItems.length){if(s(),0==e.data.selectedDeliveryValue&&2==c)return e.setData({allowProNotShip:!0}),void d.showMessage(n?"商品不支持快递配送":"请填写收货地址");var l="购物车为空，按确认退回商品选择界面。";if(o.data.InvalidBasketItems)for(var p in o.data.InvalidBasketItems){(o.data.InvalidBasketItems[p]||{}).IsOutStock&&(l="购物车商品库存不足！")}return void d.showMessage(l).then((function(){wx.navigateBack({fail:function(){wx.redirectTo({url:"/pages/index/index"})}})}))}if(o&&o.data){var h,g,m=o.data,f=!1,y={};e.data.showPayView||e.data.coopCartKey||a.setRecommendRulePuids(m);var C=a.data.checkoutInfo;if(0!=T.get("showMemberReward")&&(null===(h=e.selectComponent("#MemberRewardView"))||void 0===h||h.initData(S,m.TotalMoney)),e.checkPartCartItems(m.CartOrderItems),m.CartOrderPackageItems){var v=m.CartOrderPackageItems.filter((function(e){return!0!==e.IsOutOfStock}));if(0!=e.data.selectedDeliveryValue||e._isPackageFeeLoadDone||e.data.showPayView||(e._isPackageFeeLoadDone=!0),v.length>0){var P={optionalPackageFee:m.OptionalPackageFee},w=v.filter((function(e){return!1===e.IsFixChargePackageProduct}));w.length>0&&(P.optionalPackageItems=w),P.selectedDeliveryValue=e.data.selectedDeliveryValue;var D=v.filter((function(e){return!1!==e.IsFixChargePackageProduct}));D.length>0&&(m.MaxPackageFee?(P.MaxPackageFee=m.MaxPackageFee,P.fixedPackageItems=[t(t({},D[0]),{},{subTotal:m.MaxPackageFee})]):P.fixedPackageItems=D),e.setData({optionalPackageData:P})}else e.setData({optionalPackageData:null,optionalPackageFee:0})}else e.data.optionalPackageData&&e.setData({optionalPackageData:null,optionalPackageFee:0});if(m.AvailableShoppingCards||m.AvailablePrepaidCards){var M={};M.AvailableShoppingCards=m.AvailableShoppingCards,M.AvailablePrepaidCards=m.AvailablePrepaidCards,e.setData({paymethodCardInfo:M})}if(m.AvailablePrivilegeCards&&m.AvailablePrivilegeCards.length>0){e._privilegeCardsMode=e.selectComponent("#PrivilegeCardsView");var b=m.AvailablePrivilegeCards,I=e.data.selectPrivilegeCards;1!=b.length||e.data.loaded||e.data.showPayView||(b[0].selected=!0,I=b,f=!0),e.chanegSelectPrivilegeCardsPayments(I),e.setData({privilegeCards:b,selectPrivilegeCards:I})}o.data.CartOrderItems.forEach((function(t){e._cartItemsCache||(e._cartItemsCache={}),e._cartItemsCache[t.productId]={attribute6:t.attribute6,attribute4:t.attribute4,attribute3:t.attribute3,crossBorderProduct:t.crossBorderProduct}})),e.data.isOpenMeituanQuan&&!e.data.showPayView&&a.loadMeituanCoupon(),e.data.isLogin?(a.loadCoupons(m.DiscountCacheKey||"",f,m.TotalMoney),e.setData({discountCacheKey:m.DiscountCacheKey})):e.data.isOpenMeituanQuan&&(null===(g=e.data.activeMeiTuanCoupons)||void 0===g?void 0:g.length)>0&&e.applyCoupons();var A=e.data.selectedDeliveryValue;e.data.showEatMode&&0!=e.data.selectedDeliveryValue&&(A=e.data.selectedEatValue);var k,x={bizTimes:a.data.bizTimes,preparationTime:m.PreparationTime||0,closeTimePicker:2===c,typeSelectedIndex:A,storeBusinessTimes:C.storeBusinessTimes,eshopShippingRule:C.shippingConfigModel.eshopShippingRule||{}},N=!0;m.minAmount>0&&m.minAmount>(1==m.requiredAmountType?m.TotalOriginalMoney:m.sellPriceTotal)&&(N=!1),k=!(!1===m.IsFreeShipping&&!1===m.withinShipping),U.checkBuyLimit((function(o){var s={};o.length&&(o.forEach((function(e){m.CartOrderItems.forEach((function(t){t.productId===e.productId&&(s[t.productId]=s[t.productId]||(s[t.productId]={}),Object.keys(s[t.productId]).length?s[t.productId].productNum+=t.productNum:s[t.productId]={maxBuyNum:e.maxBuyNum,name:t.productName,subTotal:t.subTotal,productNum:t.productNum,imageName:t.imageName})}))})),console.log(s)),e._checkoutCreateCartCache=function(){a.createCartItems(m,!0)},e.data.isLogin||e._checkoutCreateCartCache();var d=e.data.isShowPassCard,c=e.data.passProductUids;m.AvailablePassProducts&&m.AvailablePassProducts.length>0&&!0!==d&&(d=!0,c=m.AvailablePassProducts.map((function(e){return e.CustomerPassProductUIdTxt}))),m.shippingModels||k||(e.deliveryAddressChecked(n,r,u),e.setData({withinShipping:k})),a.setData(t({limitProducts:s,timePickerLongProperties:x,loaded:!Object.keys(s).length,isInit:!1,hasMinAmount:N,isShowPassCard:d,passProductUids:c,hasSceneMarketing:m.HasSceneMarketing},y)),e.setInvalidBasketItems(m.InvalidBasketItems,m.UnShipProductIds),e.doShippingMode(m),i()}),e.data.storeInfo.isBuyLimit,e.data.buyProductJSON)}}else{if(!o.empty)return s(),void d.showError("网络错误，请稍候再试或联系客服。").then((function(){wx.navigateBack({fail:function(){wx.redirectTo({url:"/pages/index/index"})}})}));s(),d.showMessage("购物车为空，按确认退回商品选择界面。").then((function(){wx.navigateBack({fail:function(){wx.redirectTo({url:"/pages/index/index"})}})}))}}),(function(e){d.hideLoading(),s(e)}))}))},deliveryAddressChecked:function(e,t,a){var i=this,s=0==Number(o.getGlobalByKey("_isAutoIntoNearest")||0),n=o.globalData.CoopCartKey&&!0===o.globalData.openShoppingCartOpenCoopMode;1==o.getGlobalByKey("_skipNearbyStoreView")||s||n||o.isHeadquarters()||this.data.isHeadMode?e&&d.showError("该地址不在配送范围内"):t&&a?this.getNearby(t,a):o.authRequest("wxapi/order/AddressToLngLat",{address:e},(function(e){if(e.successed){var t=e.result,a=t.latitude,o=t.longitude;i.getNearby(a,o,!0)}}))},getNearby:function(e,t){var a=this,i=arguments.length>2&&void 0!==arguments[2]&&arguments[2];o.authRequest("wxapi/store/NearbyStoreList",{latitude:e,longitude:t,isGcj02:i,canTakeaway:!0,forMiniAppOnly:!0,includeBizDetail:!0,pageIndex:1,pageSize:30,includeShippingRule:!0,ignoreStoreIds:o.getGlobalByKey("_excludeStoreIds"),channel:l()?"WxChannels":""},(function(e){var t=e.successed&&e.data.stores[0]?e.data.stores.filter((function(e){return e.CanTakeaway&&e.StoreId!=o.storeId()})):[];t[0]?a.setData({showOverDeliveryTips:!0,canDeliveryShop:t[0]},(function(e){a.openAlterFn("ShopConfirmAlter",3).showModal().then((function(e){var t=a.data.canDeliveryShop.StoreId,i=a.data.buyProductJSON,s={from:o.storeId(),to:t},n=null;i&&(s.shopcartItemsDirect=i,n=JSON.parse(i),s.updateTargetCart=!1,s.returnCartItem=!0),o.authRequest("wxapi/ShopCart/SwitchShopCart",s,(function(e){if(e.successed)if(e.result&&"string"==typeof e.result||i&&e.result&&e.result.resultMsg){var s=e.result.resultMsg||e.result;s.indexOf("购物车列表发生变化，请重新核对")>=0&&(s="切换门店失败"),d.showError(s)}else o.setStoreId(t,(function(t){i&&e.result&&e.result.cartItems&&(n.forEach((function(t){var a=e.result.cartItems.find((function(e){return e.ProductUid==t.ProductUid}));a&&(t.ProductId=String(a.ProductId),a.CartItemAttributes&&(t.CartItemAttributes=a.CartItemAttributes.map((function(e){return e.productAttributeUid=e.txtproductAttributeUid,e}))))})),wx.removeStorageSync("BUYNOWPRODUCTDATA"),wx.setStorageSync("BUYNOWPRODUCTDATA_2",n)),o.getStoreInfo((function(e){var t=[];for(var o in a._optionsCache)t.push(o+"="+a._optionsCache[o]);wx.reLaunch({url:"/subPages/shopping/placeorder/payment?"+t.join("&")})}),!0)}));else d.showError(e.message||"网络错误, 请稍后再试").then((function(e){}))}),(function(e){d.showError(e.message||"网络错误, 请稍后再试").then((function(e){}))}))}))})):d.showError("该地址不在配送范围内")}))},createCartItems:function(e){var t=this,a=e.CartOrderItems,i=[],s=Number(e.TotalMoney.toFixed(2)),n=0,r=[],d=[],u=0,c=this.data.blessComment||"",l=[],p={},h=0,g=this.data.discountInfoItems,m=e.AvailablePassProducts,f=0,y=!1;a.forEach((function(e,a){if(e.packageSerial&&(7==e.discountType||e.discTypes&&e.discTypes.some((function(e){return 7==e.dt}))))p[e.packageSerial]?p[e.packageSerial].push(e):p[e.packageSerial]=[e];else{if(e.cartAllAttrs=w(e.cartItemAttributes.concat(t.makeManySizesAttrs(e)),"attributeName"),e.remark&&l.push([e.productName,e.specifications,e.productNum,e.remark]),e.discTypes&&e.discTypes.length>0){var o=[{d:1,n:"搭赠促销"},{d:2,n:"换购促销"},{d:3,n:"打折促销"},{d:4,n:"第二件打折"},{d:5,n:"会员价/折扣"},{d:6,n:"单品折扣"},{d:13,n:"梯度折扣"}],i=[];if(e.discTypes.forEach((function(e){var a=o.find((function(t){return t.d==e.dt}));if(a){var s=a.n;4==a.d&&(s=a.n+" (会员价".concat(t.data.currencySymbol).concat(e.cp,")")),i.push(s)}"PromotionWeworkFriendDiscount"==e.pt&&i.push("好友价")})),i.length>0&&(e.dtTags=i),e.discTypes.some((function(e){return 9==e.dt}))){var s=m.filter((function(t){return t.ProductId==Number(e.productId)&&t.Quantity==e.productNum}))[0];s&&(f+=s.PassProductUnitPrice*s.Quantity,e.sellPrice=e.sellPrice-s.PassProductUnitPrice,e.sellPrice=e.sellPrice<0?0:e.sellPrice,e.usePassInfo={price:s.PassProductUnitPrice,name:s.PassProductDescription,num:s.Quantity})}}var n=U.findItemsById(e.productId).find((function(t){return t.CartItemId==e.cartItemId&&t.SellPrice==e.sellPrice}));n&&n.newCustomerLimitable&&(e.newCustomerLimitable=n.newCustomerLimitable),r.push(e)}y||3!=e.categoryType&&4!=e.categoryType||(y=!0),h+=t.getOriginalPrice(e)}));var C=this.data.buyProductJSON?JSON.parse(this.data.buyProductJSON):U.find(),v=function(){var e,t=p[P],a=t[0],i=parseInt(a.productNum/a.packageUnitNum),s={packageSerial:a.packageSerial,productName:a.packageName,id:a.packageId,comboId:a.packageId,imageName:a.packageImg,packagePrice:a.packagePrice,productSellPrice:a.packagePrice,productNum:Math.min(i,a.packageNum),sellPrice:a.packagePrice,packageContent:t,cartAllAttrs:t.map((function(e){return e.productName+"x"+e.productNum})).map((function(e){return{attributeName:e}}))};"餐饮行业"==o.globalData.industry&&(s.productSellPrice=(null===(e=C.find((function(e){return e.PackageSerial==a.packageSerial})))||void 0===e?void 0:e.GroupPrice)||a.packagePrice);d.push(s)};for(var P in p)v();m&&m.length>0&&m.some((function(e){return!!e.PackageSerial}))&&d.forEach((function(e){var t=m.filter((function(t){return t.PackageSerial==Number(e.packageSerial)&&t.Quantity==e.productNum}))[0];t&&(e.sellPrice=e.sellPrice-t.PassProductUnitPrice,e.sellPrice=e.sellPrice<0?0:e.sellPrice,e.usePassInfo={price:t.PassProductUnitPrice,name:t.PassProductDescription,num:t.Quantity})})),i=r.concat(d);for(var S=this.data,D=S.isCrossBorderOrder,M=S.isCheckedNeedIdCardInfo,b=!1,T=0;T<i.length;T++){var I,A=i[T],k=void 0!==A.crossBorderProduct?A.crossBorderProduct:null===(I=this._cartItemsCache[A.productId])||void 0===I?void 0:I.crossBorderProduct;0==T?D=1==k:(D?1!=k:1==k)&&(b||(b=!0)),n+=A.productNum}console.log("isMixCrossBorderOrder_)______-",b),b&&this.selectComponent("#crossBorderModal1").showModal(),D&&!M&&this.checkIsNeedIdCardInfo(),"烘焙行业"==o.globalData.industry&&l.length>0&&(c=l.map((function(e){return e.join(" ")})).join(" ；"));var x=e.ShippingFee||0;this.data.orderAddress.addressStr||(s-=x,x=0),h+=x,e.CartOrderPackageItems&&e.CartOrderPackageItems.length>0&&(h=e.CartOrderPackageItems.reduce((function(e,t){return e+t.originalSubTotal}),h));var N=e.PackageFee||0;this.data.optionalPackageFee&&(N=Number((N-this.data.optionalPackageFee).toFixed(2))),N<=0&&(N=0);var _=i.some((function(e){return 0==e.returnPolicy})),O={productNum:u,cartItems:i,hasReturnPolicy:_,originalTotalPrice:h,discountInfoItems:g,shippingFee:x,totalAmountWithoutShipping:e.TotalAmountWithoutShipping||s-x,totalInCart:n,totalPrice:s,blessComment:c,beforTotalPrice:s,appliedCustomerPoint:e.AppliedCustomerPoint||0,appliedMoneyFromCustomerPoint:e.AppliedMoneyFromCustomerPoint||0,isCrossBorderOrder:D,passTotal:f,packageFee:N};if(!0!==this._isShipSaveDone&&(O=Object.assign(O,{minAmount:e.minAmount||0})),delete this._isShipSaveDone,this.isLoadSubsidyDone){var L=O.totalPrice>O.totalAmountWithoutShipping?O.totalAmountWithoutShipping:O.totalPrice,R=this.data,F=R.remainsSubsidyAmount,V=R.useSubsidyAmount;V>L?O.useSubsidyAmount=L:F&&(O.useSubsidyAmount=F>L?L:F)}this.data.showPayView&&this.data.PayViewBeforTotalPrice>O.totalPrice&&this.setData({PayViewBeforTotalPrice:s}),y&&(O.paymethodChange={disabledCodes:[1,10]}),this.data.isGroupMeal&&this.data.reserveDiscountSelcet&&delete O.totalPrice;var E=O.cartItems.length>this.data.triggeredLazyLoadNum;E&&(this._itemsCache=O.cartItems,O.needLazyLoad=!0,this.saveCartItems(),delete O.cartItems),this.setData(O),this.getCustomerSubsidyInfo()},saveCartItems:function(e){var t=this.data,a=t.cartItems,o=t.triggeredLazyLoadNum,i=t.pageIndex,s=Math.max(i-1,0),n=i+1;a=this._itemsCache.slice(Math.max(s*o,0),n*o),this.setData({cartItems:a},e)},bindToLower:function(){var e=this,t=this.data,a=t.triggeredLazyLoadNum,o=t.pageIndex;++o>=this._itemsCache.length/a||(this.setData({pageIndex:o,lazyLoadDown:!0}),this.saveCartItems((function(t){e.setData({lazyLoadDown:!1})})))},bindToUpper:function(){var e=this,t=this.data.pageIndex;--t<=0||(this.setData({pageIndex:t,lazyLoadUp:!0}),this.saveCartItems((function(t){e.setData({lazyLoadUp:!1})})))},getOriginalPrice:function(e){var t=0;return e&&e.productAttributes&&e.productAttributes.forEach((function(e){e.attributeValue&&(t+=Number(e.attributeValue))})),t+=e.originalPrice,t*=e.productNum},makeManySizesAttrs:function(e){return S(e).map((function(e){return{attributeName:e,attributeValue:0}}))},loadCoupons:function(e,t,i){var s=this;v({url:"wxapi/checkout/GetAvailableCoupons",params:{discountCacheKey:e,includeUnavailable:!0}}).then((function(e){var n=e.InvalidPromotionCoupons,r=void 0===n?[]:n,d=e.AvailablePromotionCoupons,u=void 0===d?[]:d,c=e.CombinePromotionCouponUids,l=void 0===c?[]:c,p=function(e){e.img=e.ImgPath||"https://imgw.pospal.cn/account/accountV4/img/coupon_icon_v2.png",e.name=e.Name,e.end=e.ExpiredDate||e.EndDate;return e.timeNum=new Date(e.ExpiredDate).getTime(),e.isToExpire=e.timeNum-(new Date).getTime()<2592e5,e},h=u.length,g=[],m=u.map(p);m.sort((function(e,t){return e.timeNum-t.timeNum})),m.sort((function(e,t){return e.AfterUseAmount-t.AfterUseAmount}));var f=m.concat(r.map((function(e,t){return e.unUse=!0,3==e.UnavailableReasonType&&(e.inCodeIndex=h+t,e.Paymethods&&g.push(e)),p(e)}))),y=!1;if((s.data.isAutoApplyDiscount||s.data.showPayView)&&s.data.selectedCoupons.length>0){var C=s.data.selectedCoupons.map((function(e){return e.Code}));f.forEach((function(e,t){C.indexOf(e.Code)>=0&&!e.unUse&&(e.selected=!0)}))}else if(s.data.immediateCoupon&&h>0)f.forEach((function(e,t){s.data.immediateCoupon!=e.TxtUId||e.unUse||(e.selected=!0)}));else if(0==s.data.activeMeiTuanCoupons.length&&!s._userUseEmptyCoupons&&!s.data.showPayView&&1!=o.getGlobalByKey("_closeAutoUseCoupon")&&h>0&&!s.data.isAutoApplyDiscount){if(1==o.getGlobalByKey("_autoUseMultipleCoupons")&&l.length){var v=l.map((function(e){var t=[];return e.forEach((function(e){t.push(f.findIndex((function(a,o){return!a.unUse&&a.TxtUId==e&&!t.includes(o)})))})),{arr:e,discountTotal:t.map((function(e){return f[e]})).reduce((function(e,t){return(0==t.TotalDiscountAmount?i-t.AfterUseAmount:t.TotalDiscountAmount)+e}),0),canUesesIdxs:t}}));v.sort((function(e,t){return t.discountTotal-e.discountTotal}));var P=v[0];P.discountTotal>=f[0].TotalDiscountAmount&&(P.canUesesIdxs.forEach((function(e){f[e].selected=!0})),y=!0)}!y&&i>f[0].AfterUseAmount&&(f[0].selected=!0,y=!0)}if(s.data.reserveDiscount&&s.data.reserveDiscountSelcet&&f.forEach((function(e){e.selected=!1})),s.setData({coupons:f,cucLenth:h,loadedCoupon:!0,combinePromotionCouponUids:l},(function(e){var a,o=s.data,n=o.immediateCoupon,r=o.isAutoApplyDiscount,d=o.selectedCoupons,c=o.activeMeiTuanCoupons,l=void 0===c?[]:c,p=o.selectPrivilegeCards,g=(o.shoppingCardUids,o.prepaidCardUids,o.isApplyPoint);o.stampOption;f.some((function(e){return e.selected}))||g||n&&h>0||r&&d.length>0||p.length>0||t||l.length>0?(s.applyCoupons(!0,!0,!1,y,i),s.data.immediateCoupon&&f&&s.setData({immediateCoupon:""})):(s.setData({selectedCoupons:d.filter((function(e){return u.some((function(t){return t.Code==e.Code}))}))}),null===(a=s.selectComponent("#PaymethodsView"))||void 0===a||a.autoUseCombinedPay(),s._checkoutCreateCartCache&&s._checkoutCreateCartCache())})),g.length){var S=0;!function e(){var t=g[S];t&&k(t.Paymethods).then((function(o){s.setData(a({},"coupons[".concat(t.inCodeIndex,"].availablePaymentName"),"限制："+o)),S++,e()}))}()}}))},loadMyAddress:function(){var e=this;return new Promise((function(a,i){var s=wx.getStorageSync("FASTORDERADDRESS");s&&s.address&&(!e.data.storeInfo.byZone&&!s.id2||e.data.storeInfo.byZone&&s.id2)?(s.addressStr||(s.addressStr=(s.district?s.district+" ":"")+s.address.replace(/−/g,"-")+" "+(s.address2||"")),e.setData({orderAddress:s}),a()):e.data.isLogin?o.authRequest("wxapi/CustomerAddress/myAddresses",{},(function(o){var i={};if(o.addresses.length>0){var s,n=o.addresses,r=!0,d=-1;if(n.map((function(e,t){e.IsDefault&&(r=!1,d=t)})),r)s=n[0];else{var u=n.splice(d,1);s=u[0]}e.data.storeInfo.byZone&&!s.TakeawayZoneSettingUidTxt?n.some((function(e){if(e.TakeawayZoneSettingUidTxt)return e.Address1=e.TakeawayZoneName,s=e,!0})):e.data.storeInfo.byZone&&s.TakeawayZoneName&&(s.Address1=s.TakeawayZoneName),i={name:s.Recipient,phone:s.Phone,addressStr:(s.District?s.District+" ":"")+s.Address1.replace(/−/g,"-")+" "+(s.Address2||""),id:s.Id,recipient:s.Recipient,district:s.District,Address1:s.Address1,Address2:s.Address2,Latitude:s.Latitude,Longitude:s.Longitude},s.TakeawayZoneSettingUidTxt&&(i=t(t({},i),{},{address:s.Address1,id2:s.TakeawayZoneSettingUidTxt})),wx.setStorageSync("FASTORDERADDRESS",i),e.setData({orderAddress:i}),a()}a()}),(function(e){a(),console.error(e)})):a()}))},changeAddress:function(){this.setData({isAutoApplyDiscount:!0}),this.loadMyAddress().then(this.doCheckout)},scanTableCode:function(){var e=this;r(!1,!0).then((function(t){o.globalData._tableNameCache=t,o.setStoreModeValue(o.globalData._tableNameCache),e.setData({tableNameArr:e.getTableName(),showTable2:!0})}))},setStoreModeFn:function(e){var a=this;switch(e){case 2:o.setStoreMode("AddressQRCode"),console.log("forceTableMode",this.data.forceTableMode),this.data.forceTableMode?o.globalData._tableNameCache?(o.setStoreModeValue(o.globalData._tableNameCache),this.setData({tableNameArr:this.getTableName(),showTable2:!0,timePickerLongProperties:t(t({},this.data.timePickerLongProperties),{},{closeTimePicker:!0})})):(wx.showModal({title:"是否扫桌号码？",success:function(e){e.confirm&&a.scanTableCode()}}),this.setData({showTable2:!0,timePickerLongProperties:t(t({},this.data.timePickerLongProperties),{},{closeTimePicker:!0})})):o.setStoreModeValue("queue");break;case 1:console.log("被安排了。"),o.setStoreMode("RegularOrder"),o.setStoreModeValue("takeout");break;case 0:o.setStoreMode("RegularOrder"),o.setStoreModeValue("package")}},tapMode:function(e){var t=this;console.log("e",e);var a=e.currentTarget.dataset,o=(a.idx,a.value);this.data.modeList;if(this.data.selectedDeliveryValue!=o)return this.data.showLoginAlterView&&0==o?(this._loginAlterView=this.selectComponent("#LoginAlter"),void this._loginAlterView.setData({showSelf1:!0})):void(this.data.storeInfo.IsHideProductByMode?this.switchSotreModechekced(o).then((function(e){t.setModeFun(o)})):this.setModeFun(o))},switchSotreModechekced:function(t){var a=this;return new Promise((function(i,s){var n=null,r=null;a.data.buyProductJSON?(!1,n=(r=JSON.parse(a.data.buyProductJSON)).map((function(e){var t=a.data.cartItems.filter((function(t){return e.ProductId==t.productId}))[0];return t&&(e.ProductName=t.productName,e.Attribute6=t.attribute6),e.ProductId}))):r=U.find();var d={mode:[1,3,2][t]};a.data.forceTableMode&&2==d.mode&&(d.mode=4),n&&(d.productIds=n),o.authRequest("wxapi/shopcart/CheckShopCartByMode",d,(function(a){if(a.successed){var o=a.result.onSupportProductIds;if(o&&o.length>0){if(e(new Set(r.map((function(e){return Number(e.ProductId)})))).every((function(e){return o.includes(e)})))return wx.showModal({title:"提示",content:"购物车里商品都不支持".concat(["配送","自取","堂食"][t]),showCancel:!1}),void s();i()}else i()}else s()}))}))},setModeFun:function(e){var t=this,a=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this._beforStoreMode=o.storeMode(),this.setStoreModeFn(e);var i=this.data,s=i.coupons,n=(i.selectedCoupons,{isApplyPoint:!1,selectedCoupons:[],coupons:s.map((function(e){return e.selected=!1,e}))});if(a)n.selectedEatValue=e;else if(n.selectedDeliveryValue=e,this.data.showEatMode&&1==e)return this.setData({selectedDeliveryValue:e}),void this.selectedEatMode({currentTarget:{dataset:{value:this.data.selectedEatValue}}});this.setData(n);var r=function(){t.doCheckout().then((function(){t.data.reserveDiscountSelcet&&t.enterCoupon()}))};0!=e||this.data.orderAddress.addressStr||a?r():this.loadMyAddress().then((function(){r()}))},selectedEatMode:function(e){var t=this,a=this.data.checkoutInfo;if(a.localOrder&&a.pickedUpInStores){var o=Number(e.currentTarget.dataset.value);this.data.storeInfo.IsHideProductByMode?this.switchSotreModechekced(o).then((function(e){t.setModeFun(o,!0)})):this.setModeFun(o,!0)}},openCouponsView:function(){if(!this.data.isMeituanTab&&1!=o.getGlobalByKey("_hideAutoCouponMoreUse")){var e=this.data.coupons.filter((function(e){return 1==e.selected}));e.length>0&&this.changeCoupons({detail:{value:e.map((function(e){return e.Code}))}})}this.openAlterFn("CouponsView",0)},enterAddress:function(){var e=this.data.mealAddresList.find((function(e){return e.selected}));if(this._isSelfTakePoints)return this.setData({selfPickupPoint:e}),void this.closeAddress();this.setData({selectAddress:e,isUnreg:this.data.isUnreg,unregTemplate:{templateName:"公告",isShowClose:!1,notice:"".concat(this.data.isUnreg?"预订餐的订单不支持退订！":"")}}),wx.setStorageSync("mealAddres",e),this.closeAddress()},changeMealAddress:function(e){var t=e.detail.value,a=this.data.mealAddresList;a.forEach((function(e){e.uid==t?e.selected=!0:e.selected=!1})),this.setData({mealAddresList:a})},changeCoupons:function(e){var t=e.detail.value,a=this.data.coupons,i=this.data.combinePromotionCouponUids,s=[];if(this.data.isMeituanTab)this.changeMeiTuanCoupons(e);else{if(t&&t.length>0)if(this.setData({reserveDiscountSelcet:!1,reserveDiscountDisabled:!0}),1!=o.getGlobalByKey("_hideAutoCouponMoreUse"))if(t.reverse(),i.length>0){var n=[],r=[];a.filter((function(e){return!e.unUse})).map((function(e){-1==n.indexOf(e.TxtUId)&&n.push(e.TxtUId)})),i.map((function(e){r.push(e)})),r=r.concat(n.map((function(e){return[e]})));var d=t.map((function(e,t){return a.find((function(t){return t.Code==e}))})),u=[],c=[],l=0;d.forEach((function(e,t){var a=[];u[t]=[],c.push(e.TxtUId),e.selected=!0,r.forEach((function(e){var o=JSON.parse(JSON.stringify(e)),i=!0;c.map((function(e){var t=o.indexOf(e);t>=0?o.splice(t,1):i=!1})),i&&(a.push(o),l=t,u[t].push(o))})),0==a.length&&(e.selected=!1)})),s=u.slice(l)[0];var p=d.filter((function(e){return 1==e.selected}));a.map((function(e){e.isActive=!1,p.some((function(t){return t.Code==e.Code}))&&!e.unUse?(e.selected=!0,e.isActive=!0,e.disabled=!1):(e.selected=!1,e.disabled=!0)})),s.forEach((function(e){e&&e.forEach((function(e){a.forEach((function(t){t.TxtUId!=e||t.isActive||t.unUse||(t.disabled=!1,t.isActive=!0)}))}))}))}else a.map((function(e){e.selected=t[0]==e.Code,e.disabled=!(t[0]==e.Code)}));else{var h=t.length>0?t.length-1:0;a.map((function(e){e.disabled=!1,e.selected=t[h]==e.Code}))}else this.setData({reserveDiscountSelcet:!1,reserveDiscountDisabled:!1}),a.map((function(e){e.selected=!1,e.disabled=!1}));this._userUseEmptyCoupons=!a.some((function(e){return e.selected})),this.setData({coupons:a})}},applyCoupons:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=arguments.length>2&&void 0!==arguments[2]&&arguments[2],s=arguments.length>3?arguments[3]:void 0,n=arguments.length>4?arguments[4]:void 0,r=this.data,u=r.shoppingCardUids,c=void 0===u?[]:u,l=r.prepaidCardUids,p=void 0===l?[]:l,h=r.isUsePasscard,g=r.coupons,m=r.allowApplyPoint,f=r.isApplyPoint,y=r.selectPrivilegeCards,C=r.optionalPackageFee,v=(r.stampOption,r.activeMeiTuanCoupons),P=void 0===v?[]:v,S=g.filter((function(e){return e.selected})).map((function(e){return e.Code})),w=m&&f,M=y.map((function(e){return e.uid}));if(!(0!=S.length||w||h||i||0!=M.length||0!=c.length||0!=p.length||this._payHasCardsNeedApply||0!=P.length))return this.setData({selectedCoupons:[]}),a||this.doCheckout(),void this.openAlterFn("CouponsView",1);t?this.data.showPayView&&this.data.isAutoApplyDiscount&&d.showLoading("正在重新验证优惠...",!0):d.showLoading("正在验证优惠...",!0);var b="",T=null,I=null,A=null;0==this.data.selectedDeliveryValue&&(b=this.data.orderAddress.addressStr||"",this.data.orderAddress.Latitude&&this.data.orderAddress.Longitude&&(T=this.data.orderAddress.Latitude,I=this.data.orderAddress.Longitude),A=this.data.activeShipMode);var k={storeId:o.isHeadquarters()?o.parentModelUser():o.storeId(),orderSource:this.data.reserveDiscountSelcet?"ZIYING_RESERVE":"",couponCodes:S,applyPoint:w,applyShoppingCard:c.length>0,applyPrepaidCard:p.length>0,checkShoppingCard:!1,checkPrepaidCard:!1,shoppingCardUids:c,prepaidCardUids:p,checkPayMethod:this.data.payMethod2<0?this.data.payMethodTxt:"",paymentMethod:this.data.displayPayMethod>0?this.data.displayPayMethod:this.data.payMethod,paymentMethod2:this.data.payMethod2>0?this.data.payMethod2:null,includeProducts:this.data.applydiscountIncludeProducts,passProductUids:this.data.isUsePasscard?this.data.passProductUids:null,shopcartItemsDirect:this.data.buyProductJSON,isUsePasscard:this.data.isUsePasscard,cartType:this.data.coopCartKey?666:null,cartKey:this.data.coopCartKey,applyPrivilegeCard:M.length>0,privilegeCardUids:M,address:b,addressLat:T,addressLon:I,expectShipMode:A,useOptionalPackage:!!C,allowRepeatAttribute:!0,stampOption:this.data.stampOption,meituanCodes:P.length>0?P.map((function(e){return e.couponCode})):null,checkMode:!0,useWeworkFriend:D.isWxPrice()};this.setData({applyDiscountParams:k}),o.authRequest("wxapi/order/applydiscount",k,(function(t){if(d.hideLoading(),e.setData({isAutoApplyDiscount:!1}),t.successed){if(t.ReserveDiscount&&e.setData({reserveDiscountSelcet:!0}),0==t.result.CartOrderItems.length&&e.data.applydiscountIncludeProducts)return void d.showMessage("购物车为空，按确认退回商品选择界面。").then((function(){wx.navigateBack({fail:function(){wx.redirectTo({url:"/pages/index/index"})}})}));var a=t.result,o=e.data.coupons,i=[],r="已失效！";if(a.InvalidCouponCodes&&a.InvalidCouponCodes.length>0){var u=[];o.map((function(e){a.InvalidCouponCodes.indexOf(e.Code)>=0&&(e.selected=!1,u.push(e))})),i=u.map((function(e){return e.Name}))}if(a.MeiTuanCouponCodes&&a.MeiTuanCouponCodes.unUsedCodes.length>0){i=a.MeiTuanCouponCodes.unUsedCodes.map((function(e){var t;return null===(t=P.find((function(t){return t.couponCode==e.couponCode})))||void 0===t?void 0:t.couponName}));var c=P.filter((function(e){return!a.MeiTuanCouponCodes.unUsedCodes.some((function(t){return t.couponCode==e.couponCode}))}));e._activeMeitrunCodes=c.map((function(e){return e.couponCode})),e.setData({activeMeiTuanCoupons:c}),r="验券失败！"}if(M.length>0){var l=a.ApplyedPrivilegeCards||[],p=[];if(M.forEach((function(t){l.some((function(e){return e==t}))||p.push(e.data.privilegeCards.find((function(e){return e.uid==t})))})),console.log(p,M),p.length>0){var h=e.data.privilegeCards.map((function(e){return e.selected=!p.some((function(t){return t.uid==e.uid}))&&M.some((function(t){return t==e.uid})),e})),g=h.filter((function(e){return e.selected}));e.chanegSelectPrivilegeCardsPayments(g),e.setData({privilegeCards:h,selectPrivilegeCards:g}),i=i.concat(p.map((function(e){return e.name}))),e.setData({invalidPrivilegeCards:p},(function(){setTimeout((function(){e.setData({invalidPrivilegeCards:null})}),2e3)}))}}if(i.length>0&&e.setData({invalidString:"".concat(i.join("、")," ").concat(r)},(function(){setTimeout((function(){e.setData({invalidString:null})}),2500)})),a.AvailableShoppingCards||a.AvailablePrepaidCards){var m=e.data.paymethodCardInfo;a.AvailableShoppingCards&&(m.AvailableShoppingCards=a.AvailableShoppingCards),a.AvailablePrepaidCards&&(m.AvailablePrepaidCards=a.AvailablePrepaidCards),e.setData({paymethodCardInfo:m})}if(!e._isAutoUseCouponDone&&s&&!e.data.showPayView&&n&&(e._isAutoUseCouponDone=!0,a.TotalMoney>n))return o.map((function(e){return e.selected=!1})),e.setData({selectedCoupons:[],coupons:o}),void(e._checkoutCreateCartCache&&e._checkoutCreateCartCache());var f=a.ShippingFee||0,C=Number(a.TotalMoney.toFixed(2));if(e.data.orderAddress.addressStr||(a.TotalMoney=a.TotalMoney-f,f=0,C=Number(a.TotalMoney.toFixed(2))),e.data.applydiscountIncludeProducts&&(t.result.CartOrderItems.forEach((function(t){e._cartItemsCache&&e._cartItemsCache[t.productId]&&(t=Object.assign(t,e._cartItemsCache[t.productId]))})),e.createCartItems(t.result)),e.setData({coupons:o,selectedCoupons:o.filter((function(e){return e.selected})),totalPrice:C,shippingFee:f,appliedCustomerPoint:a.AppliedCustomerPoint||0,appliedMoneyFromCustomerPoint:a.AppliedMoneyFromCustomerPoint||0,totalAmountWithoutShipping:Number((C-f).toFixed(2))},(function(t){var a;null===(a=e.selectComponent("#PaymethodsView"))||void 0===a||a.autoUseCombinedPay()})),e.setInvalidBasketItems(a.InvalidBasketItems,a.UnShipProductIds),0==e.data.selectedDeliveryValue&&a.shippingModels){var v=a.shippingModels.find((function(t){return t.uid==e.data.shippingModelUid}))||e.__shippingModelsCache.find((function(t){return t.uid==e.data.shippingModelUid}))||e.__shippingModelsCache[0];e.setShippingFee({TotalMoney:C,ShippingFee:f},v,!0)}else 0!==e.data.selectedDeliveryValue||a.shippingModels||3!==e.data.storeInfo.ShipMode||e.setData({shippingModeName:"快递发货"})}else e._checkoutCreateCartCache&&e._checkoutCreateCartCache(),d.showError(t.message||t.Message||"网络错误，请稍候再试或联系客服。"),y.length>0&&e.setData({selectPrivilegeCards:[]});e.openAlterFn("CouponsView",1),e.hidePrivilegeCardsModal()}),(function(t){d.hideLoading(),e.openAlterFn("CouponsView",1),e.hidePrivilegeCardsModal(),d.showError(t||"网络错误，请稍候再试或联系客服。")}))},closeCouponsModal:function(e){var t=this.data,a=t.selectedCoupons,o=t.coupons,i=a.map((function(e){return e.Code}));o.map((function(e){e.selected=i.indexOf(e.Code)>=0})),this.setData({coupons:o})},hideCouponsModal:function(e){this.openAlterFn("CouponsView",1)},enterCoupon:function(){this.enterMeiTuanCoupon()||this.applyCoupons()},openExchangeCouponView:function(){this.openAlterFn("CouponsView",1),this.openAlterFn("ExchangeView",0),this.setData({exchangeCoupon:"",exchangeFocus:!0})},closeExchangeCouponsModal:function(){this.setData({exchangeFocus:!1}),this.openAlterFn("CouponsView",0),this.openAlterFn("ExchangeView",1)},exchangeCouponInput:function(e){var t=e.detail.value;this.setData({exchangeCoupon:t}),this.setData({canExchange:t.length>4})},exchangeCoupon:function(){this.data.canExchange&&this.checkCoupon(this.data.exchangeCoupon)},checkCoupon:function(e){var t=this;d.showLoading("查找优惠券..."),o.authRequest("wxapi/order/ApplyCouponCode",{id:e,shopcartItemsDirect:this.data.buyProductJSON,inputCode:!0,allowRepeatAttribute:!0},(function(e){if(d.hideLoading(),e.successed){var a=t.data.coupons,o=e.data;a.unshift({Code:o.CouponCode,TxtUId:o.CoupoanUid,UId:o.CoupoanUid,Name:o.CouponName,Description:"手动兑换的券",iaCash:!1}),t.setData({coupons:a}),t.closeExchangeCouponsModal()}else d.showError(e.message||e.Message||"网络错误，请稍候再试或联系客服。")}),(function(e){d.hideLoading(),d.showError(e||"网络错误，请稍候再试或联系客服。")}))},usePoint:function(e){var t=e.detail.value;"change"==e.type&&(this.setData({isApplyPoint:t}),this.applyCoupons())},usePassCard:function(e){var t=this;"change"==e.type&&this.setData({isUsePasscard:e.detail.value},(function(){t.applyCoupons()}))},bindCommentInput:function(e){this.setData({comment:e.detail.value})},setRecommendRulePuids:function(t){var a=t.RecommendRules,o=void 0===a?[]:a,i=t.RecommendProductUids,s=void 0===i?"":i,n=t.isAIRec,r=void 0!==n&&n;if(this.data.recommendData)this.setData({recommendLoadCount:(this.data.recommendLoadCount||1)+1});else if(s||0!=o.length){var d={recommendPuidStr:s,isAIRec:r};if(o.length&&o.some((function(e){return!!e.showLocation}))){var u=[],c={1:[],2:[]};for(var l in o.forEach((function(e){var t=e.showLocation,a=void 0===t?2:t,o=e.pUids;c[a]=c[a].concat(o)})),c)u[l-1]=e(new Set(c[l])).join("|");d.recommendPuidRules=u}this.setData({recommendData:d})}},changePayMethod:function(e){var t=this,a=e.detail,o=(a.paymethods,a.payMethodTxt),i=a.payMethod,s=a.payMethod2,n=void 0===s?-1:s,r=a.displayPayMethod,d=void 0===r?-1:r,u=a.shoppingCardUids,c=void 0===u?[]:u,l=a.prepaidCardUids,p=void 0===l?[]:l,h=a.refreshCard,g=(a.isOnlyOne,a.isRechargePay),m=a.cannotCreateOrder,f=a.paymentNames,y=void 0===f?[]:f;console.log("changePayMethod",e.detail);var C=this.data,v=C.totalPrice,P=C.useSubsidyAmount,S=C.customerBalance,w=C.notShowPayView;C.showPayView;if(h){var D={};c&&(D.shoppingCardUids=c),p&&(D.prepaidCardUids=p),this.setData(D),p.length>0&&this.doCheckout()}else{var M=1!=i?"支付":"下单",b=w&&1!=i?"支付":"下单";g&&(b=M=m?"立即储值":"储值并支付");var T="合计",I=0;2==i&&(T="余额支付"),"微信支付"==y[0]&&(T="微信支付"),-1!=d&&(T="微信支付",I=Number((v-P-S).toFixed(2))),this.setData({payMethod:i,payMethodTxt:o,payMethod2:n,displayPayMethod:d,shoppingCardUids:c,prepaidCardUids:p,payCheckoutTxt:M,checkoutTxt:b,paymentNames:y,totalTitle:T,wxPayPrice:I},(function(e){t._refreshBalanceDoing||-1==t.data.payMethod||!t.data.loaded&&!t.data.showPayView||t.doCheckout()}))}},rechargePay:function(e){console.log("rechargePay",e);var t=e.detail,a=t.isPay,o=t.cannotCreateOrder,i=t.rechargeAmount,s=t.totalPayPrice,n=void 0===s?0:s,r=1!=this.data.payMethod?"支付":"下单",d=o?"立即储值":"储值并支付";this.setData({payCheckoutTxt:a?d:r,checkoutTxt:a&&this.data.notShowPayView?d:r,needRechargePay:a,rechargeAmount:i,cannotCreateOrder:o,totalPayPrice:n})},goPayView:function(){var e,a=this;if(this.data.loaded&&(null===(e=this.selectComponent("#FooterMessages"))||void 0===e||!e.checkAgreementAgree())){var s=null;if(this.data.isGroupMeal){if(this.data.showMealAddres)if(this.data.groupMealZone){if(!this.data.selectAddress)return void d.showMessage("请选择自取园区地址");if(!this.data.selectAddress.id2)return void d.showMessage("请选择正确的园区地址")}else{if(!this.data.selectAddress)return void d.showMessage("请选择自取网点");if(!this.data.mealNumber)return void d.showMessage("请输入联系电话")}}else if(this._isOpenselfTakeLocation&&"RegularOrder"==o.storeMode()&&"takeout"==o.storeModeValue()){if(null==this.data.selfPickupPoint||!this.data.selfPickupPoint.txtUid)return void d.showMessage("请选择自提网点").then(this.openSelfTakePoints);s=this.data.selfPickupPoint.txtUid}if(this.data.showLoginAlterView){if(0==this.data.selectedDeliveryValue)return this._loginAlterView=this.selectComponent("#LoginAlter"),void this._loginAlterView.setData({showSelf1:!0})}else if(!this.data.isLogin&&(1==o.getForceCustomerLoginOnPlace()||this.data.isDistribution))return void wx.showModal({title:"提示",content:"请先登录会员",showCancel:!0,success:function(e){e.confirm&&a.goLogin()}});if(this.data.mustSelectTime){if(1==o.getGlobalByKey("_forceSetAppointment")&&!this.data.selectedCookTime)return void(!1===this.selectComponent("#TimPicker").togglePopupDate()&&d.showError("暂无可以预约时间，请选择其他商品"));if(this.data.isNoSelectTime)return void wx.showModal({title:"提示",content:"不在可预约时段里，请重新选择商品",showCancel:!1,success:function(e){}});if(this.checkOrderTime())return void wx.showModal({title:"预约时间有误，请重新选择时间",content:"当前时间为".concat(i.formatDateTime(new Date),"，\n 最小可预约时间").concat(i.formatDateTime(this.data.orderMinDate)),showCancel:!1,success:function(e){}})}if(this.isGroupMealIndustry&&!this.isLoadSubsidyDone&&this.data.isLogin)wx.showToast({title:"数据正在载入，请稍等",icon:"none"});else if((wx.getStorageSync("ActiveStoreData")||{}).id==(this.data.isHQ?o.parentModelUser():o.storeId())){var n=this.data,r=n.orderAddress,u=n.selectedDeliveryValue,c=n.selectedEatValue,l=n.showEatMode,p=n.hasMinAmount,h=n.withinShipping,g=n.isShippingErrorAddress,m=n.isApplyPoint,f=n.payMethod,y=n.buyProductJSON,C=n.selectedCoupons,v=n.comment,P=n.blessComment,S=n.customerNumber,w=n.userInfo,M=n.productNum,b=n.totalInCart,T=n.totalPrice,k=n.shippingFee,x=n.customerBalance,N=n.isLogin,_=n.shoppingCardUids,U=n.prepaidCardUids,L=n.displayPayMethod,R=n.chargeRuleStr,F=n.selectedCookTime,V=n.customerBalanceConsume,E=n.shippingConfigModel,B=n.checkoutInfo,q=n.shippingModelUid,G=n.activeShipMode,J=n.shippingModels,K=n.coupons,W=n.isUsePasscard,j=n.passProductUids,Q=n.isHeadMode,H=n.selfSelectedStore,z=n.showTableMode,Z=n.tableNameArr,Y=n.coopCartKey,$=n.isCrossBorderOrder,X=n.isNeedIdCardInfo,ee=n.displayTime,te=n.idCardInfo,ae=n.originalTotalPrice,oe=n.isCheckedCrossBorderShoppingTerms,ie=n.hasSceneMarketing,se=n.selectPrivilegeCards,ne=n.hasShoppingCart,re=n.hasPrepaidCard,de=n.useSubsidyAmount,ue=n.paymentNames,ce=n.optionalPackageFee,le=n.showTable2,pe=n.stampOption,he=n.forceTableMode,ge=n.activeMeiTuanCoupons,me=void 0===ge?[]:ge;if(F){var fe=new Date(F.replace(/-/g,"/"));if(!(fe instanceof Date)||isNaN(fe))return d.showError("预约时间有误，请重新选择时间"),void this.setData({timePickerLongProperties:this.data.timePickerLongProperties})}if(this.data.notShowPayView&&W&&j&&j.length>0&&(1==f||10==f))d.showError("使用次卡的时候，不能使用该支付方式");else{if(0==this.data.selectedDeliveryValue){if(!r.addressStr)return void d.showError("请填写配送地址");if(!h)return void d.showError("超出配送范围, 请重新选择地址");if(g&&!this.data.storeInfo.byZone)return void d.showError("无法识别该收货地址，请重新录入");if(!p)return void d.showError("订单没有达到起送价");if(this.data.allowProNotShip)return void d.showError("商品不支持快递配送");if($&&X){if(te.idCardName!=r.name)return void this.selectComponent("#crossBorderModal2").showModal();if(!oe)return void d.showError("请阅读并勾选《跨境商品购买须知》")}}l&&0!=u&&(u=c),this.data.isLogin||(w={});var ye=r.addressStr||"",Ce=r.phone||"",ve=r.name||"",Pe=null,Se=null,we=null,De=null;if(0!=u&&(ye="",Ce=w.phone,ve=w.name||Ce,!this.data.isLogin&&(Ce=this.data.inputPhoneNumber,this.data.needOrderPhone&&!le&&!z&&this.data.showInputPhone))){var Me=this.data.storeInfo.IsOpenOtherCountrySMS?/^1[3-9]\d{9}$/:/^[+-\d]{6,14}$/;if(!Ce||!Me.test(Ce))return void d.showError("请输入正确的手机号码")}if(0==u&&r.Longitude&&r.Latitude&&(Pe=r.Latitude,Se=r.Longitude),he&&le&&"AddressQRCode"==o.storeMode()&&0==Z.length)d.showError("堂食请扫桌码！");else{if(z||le&&"AddressQRCode"==o.storeMode())ye=Z.map((function(e){return e.name})).join("."),v=v.replace(Te,""),Z.length>1?(we=Z[0].name,De=Z[1].name):De=Z[0].name,u=2,F=null;else if({package:0,takeout:1,queue:2}[o.storeModeValue()]!=u)return void d.showError("当前店铺模式有误，请重新选择");var be=["配送","自提","堂食"],Te=be[u];if(v=v?(Te+=";")+v:Te,P&&(v=v+" ;"+P),1==o.getGlobalByKey("_openQRCPeopleSelected")){var Ie=wx.getStorageSync("TABLEPEOPLENUMBER");Ie&&(v="用餐人数："+Ie+";"+v)}var Ae={payData:{customerPhoneNum:Ce,customerName:ve,customerAddress:ye,customerAddressLon:Se,customerAddressLat:Pe,customerNumber:S,storeId:this.data.isHQ?o.parentModelUser():o.storeId(),comment:v,deliveryType:u,payMethod:f,SelectedCouponCodes:C.map((function(e){return e.Code})),shopcartItemsDirect:y,orderSource:"ZIYING_MINIAPP",ApplyPoints:m,ExpectedPassProductUids:this.data.isUsePasscard?this.data.passProductUids:null,shippingTemplateUid:0!=u||-1==q?null:q,shipMode:0==u&&null!=q?Number(q)<=-1?1:2:null,ApplyPrivilegeCard:se.length>0,PrivilegeCardUids:se.map((function(e){return e.uid})),restaurantAreaName:we,restaurantTableName:De,SubsidyAmount:de?Number(de):null,SendWord:this.data.sendWordTxt||null,useOptionalPackage:!!ce,stampOption:pe,selfTakeLocationUid:s,checkMode:!0,useWeworkFriend:D.isWxPrice()},productNum:M,selectPrivilegeCards:se,totalInCart:b,totalPrice:T,shippingFee:k,customerBalance:x,isApplyPoint:m,isLogin:N,payMethod:f,displayPayMethod:L,shoppingCardUids:_,prepaidCardUids:U,activeShipMode:G,hasShoppingCart:ne,hasPrepaidCard:re,chargeRuleStr:R,selectedCoupons:C,coupons:K,orderAddress:r,customerBalanceConsume:V,checkoutInfo:B,buyProductJSON:y,shippingConfigModel:E,coopCartKey:Y,originalTotalPrice:ae,shippingModelUid:q,shippingModels:J,displayTime:ee,isUsePasscard:W,passProductUids:j,hasSceneMarketing:ie,paymentNames:ue,optionalPackageFee:ce,showTable2:le,stampOption:pe,forceTableMode:he,activeMeiTuanCoupons:me};if(me.length>0&&(Ae.payData.meituanCodes=me.map((function(e){return e.couponCode}))),r.id2&&(Ae.payData=t(t({},Ae.payData),{},{TakeawayZoneUid:r.id2})),I()>0&&(Ae.payData.wpm=I()),this._isOpenTagCategory&&(Ae.payData.categoryMode=1),F)if(ee&&ee.split("~")[1]&&(Ae.payData.ReservationOrDeliveryTimeEnd=F.split(" ")[0]+" "+ee.split("~")[1]+":00"),0==u){Ae.payData.deliveryTime=F;var ke=Ae.payData.shippingTemplateUid;ke&&"-"!=ke.substring(0,1)&&!A()&&(Ae.payData.deliveryTime=null)}else Ae.payData.reservationTime=F;if(this.data.recUidsStr&&1==this.data.checkoutInfo.RecMode&&(Ae.payData.AIRecPuids=this.data.recUidsStr),Q)0==this.data.selectedDeliveryValue?(Ae.payData.PickupStoreId&&delete Ae.payData.PickupStoreId,this.getDispatchOrderStores(ye,(function(){a.goNextPayView(Ae)})),this.buryingPointByPayment()):H.StoreId?(Ae.payData.PickupStoreId=H.StoreId,this.goNextPayView(Ae),this.buryingPointByPayment()):wx.showModal({content:"请选择".concat(be[u],"门店"),showCancel:!1,success:function(e){wx.navigateTo({url:"/subPages/shopping/selfSelectedStores/selfSelectedStores?isPayNow="+(a.data.buyProductJSON?"1":"0")})}});else{if(this.data.isGroupMeal){var xe=this.data,Ne=xe.selectAddress,_e=xe.groupMeal,Ue=xe.mealNumber;if(Ae.payData=Object.assign(Ae.payData,t(t({},_e),{},{deliveryType:1})),Ne){var Oe=Ne.uid,Le=Ne.id2,Re=Ne.phone,Fe=Ne.name,Ve=Ne.address;Oe&&(Ue&&(Ae.payData.customerPhoneNum=Ue),Ae.payData.reserveLocationUid=Oe),Ne.id2&&(Ae.payData.TakeawayZoneUid=Le,Ae.payData.customerPhoneNum=Re,Ae.payData.customerName=Fe,Ae.payData.customerAddress=Ve)}}this.buryingPointByPayment();a.data.needRechargePay&&a.data.cannotCreateOrder?a.goNextPayView(Ae):a.openAlterFn("ShopConfirmAlter",3).showModal().then((function(e){a.goNextPayView(Ae)})).catch((function(e){O=!1,d.showError(e)}))}}}}else d.showMessage("当前下单店铺有误，请重新选择1").then((function(){wx.reLaunch({url:o.returnHomeUrl()})}))}},buryingPointByPayment:function(){try{var t,a=[],o=null;this.data.buyProductJSON&&(o=JSON.parse(this.data.buyProductJSON));var i=U.cartBuryingPoint(!0,o);a=i.pUids,t=i.comboUids,a.length&&this.buryingPoint(2000917,a.join(";")),t.length&&this.buryingPoint(2000923,e(new Set(t)).join(";"))}catch(e){console.log("埋点错误了。",e)}},tipsConfirm:function(){this.data.showOverDeliveryTips||(this.closeShopInfoTipsView(),this.goNextPayView(this.data.payViewNeadData))},goNextPayView:function(e){var t=this;this.data.notShowPayView?(this.setData({payData:e.payData}),this.confirmPay()):wx.setStorage({key:"PAYMENTDATACACHE",data:e||this.data.payViewNeadData,success:function(e){wx.navigateTo({url:"/subPages/shopping/placeorder/payment?showPayView=1".concat(t.data.reserveDiscountSelcet?"&reserveDiscountPay=1":""),fail:function(e){console.log("res",e)}})}})},getDispatchOrderStores:function(e,t){var a=this;d.showLoading("加载中..."),o.authRequest("wxapi/order/GetDispatchOrderStores",{mode:0,address:e,incDetail:!1,shopcartItemsDirect:this.data.buyProductJSON,allowRepeatAttribute:!0},(function(e){if(d.hideLoading(),e.successed)t();else if(e.data&&e.data.noStockPros&&e.data.noStockPros.length>0){var o=e.data.noStockPros.map((function(e){e.attribute4&&delete e.attribute4;var t=a.makeManySizesAttrs(e).map((function(e){return e.attributeName}));return"".concat(e.name).concat(t&&t.length>0?"["+t.join(",")+"]":"")})),i="抱歉，您选购的商品太热卖啦~\r\n“".concat(o.join("、"),"”库存不足，\r\n请更改购物车后重新提交订单");d.showError(i)}else d.showMessage("抱歉，暂无可派单门店！")}),(function(e){d.hideLoading(),d.showMessage("抱歉，暂无可派单门店！"),console.log(e)}))},checkSuccessedHandler:function(e){console.log(e);var t=e.detail,a={isPWChecked:!0};t&&t.psw&&(a.psw=t.psw),this.setData(a);var o=this;wx.showModal({title:"验证通过！",showCancel:!1,success:function(){o.confirmPay()}})},confirmPay:function(){var e=this,a=this.data,i=a.shoppingCardUids,s=a.paymentNames,n=a.customerBalance,r=a.payMethod,u=a.payMethod2,c=a.displayPayMethod,l=a.payData,h=a.prepaidCardUids,g=a.isPWChecked,m=a.totalPrice,f=a.notUseCombinedPayments,y=a.needRechargePay,C=a.hasSceneMarketing;if(g||1!=o.globalData.miniappSettingCache._verifyBalancePayment||2!=(c>0?c:r)&&2!=u)if(-1!=r){var v=n;if(l.payMethod=r,l.UseShoppingCard=l.ApplyShoppingCard=i&&i.length>0,l.UsePrepaidCard=l.ApplyPrepaidCard=h&&h.length>0,l.ShoppingCardUids=i,l.PrepaidCardUids=h,2!=r||-1!=c||!(v<m&&f||0==v&&m-(l.SubsidyAmount||0)>v)||0!=l.SelectedCouponCodes.length||l.ApplyPoints||y){1==l.payMethod||10==l.payMethod||f||(-1!=c&&2==l.payMethod?(l.CombineType=v>0?1:l.ApplyShoppingCard||l.ApplyPrepaidCard?2:null,l.payMethod=c):2!=l.payMethod&&(l.ApplyShoppingCard||l.ApplyPrepaidCard)&&(l.CombineType=2));var P=l.deliveryTime||l.reservationTime;if(P){var S=new Date(P.replace(/-/g,"/")),w=x(),D=w.isCCT,b=w.cctTime,T=D?new Date:b;if(console.log("nowTime",S.getTime()-T.getTime(),S,T),!(S instanceof Date)||isNaN(S)||S.getTime()-T.getTime()<=0)return void d.showError("预约时间有误，请重新选择预约时间")}if(900==l.payMethod&&s&&(l.paymentName=s[0]),O)return this._lockCont++,void(this._lockCont%7==0&&(O=!1));O=!0;var I=[];this.data.isQueueOrder&&I.push("DT0727","DT0728","DT0729"),-1!=["茶饮行业","餐饮行业","烘焙行业"].indexOf(o.globalData.industry)&&0!=l.deliveryType?-1!=["烘焙行业"].indexOf(o.globalData.industry)&&this.data.storeInfo.SubscribeTemplats.some((function(e){return"DT0206"==e.id}))?I.push("DT0206"):I.push("DT0203"):0!=l.deliveryType&&I.push("DT0206"),I.push("DT0229"),C&&I.push("DT0616"),2==r&&m>0&&I.push("DT0604"),l.ApplyPoints&&I.push("DT0605"),I.push("DT0503","DT0257"),console.log("订阅通知内容",I),M("SS0101",I).then((function(){(o.globalData.fromLive||o.globalData.fromReplay)&&(l.liveroomUid=o.globalData.liveRoomUid),0!=l.deliveryType&&(l.deliveryType=1==l.deliveryType?2:1),e.data.coopCartKey&&(l.cartType=666,l.cartKey=e.data.coopCartKey),(wx.getStorageSync("ActiveStoreData")||{}).id==(e.data.isHQ?o.parentModelUser():o.storeId())?y?e.selectComponent("#PaymethodsView").doRecharge().then((function(a){var o=a.balance,i=a.rechargeNo,s=a.couponCode;e.setData({customerBalance:o}),l.ChargeOrderNo=i,l.payMethod=2,l.CombineType=l.ApplyShoppingCard||l.ApplyPrepaidCard?2:null,s&&s.length&&(l.SelectedCouponCodes=l.SelectedCouponCodes.concat(s)),p().then((function(a){e.payPlaceFast(t({traceId:a.traceId},l))})),O=!1})).catch((function(t){O=!1,console.log("err",t),isNaN(t)?t&&d.showError(t):e.setData({customerBalance:t})})):p().then((function(a){e.payPlaceFast(t({traceId:a.traceId},l))})):d.showMessage("当前下单店铺有误，请重新选择").then((function(){wx.reLaunch({url:o.returnHomeUrl()})}))}))}else d.showMessage("会员余额不足")}else d.showMessage("请选择支付方式");else this.openAlterFn("VerifyBalance",2,"initCheck")},payPlaceFast:function(e){var t=this;if(L)return this._lockCont++,void(this._lockCont%7==0&&(L=!1));L=!0,this.data.psw&&(e.psw=this.data.psw),l()&&(e.channel="WxChannels"),e.allowRepeatAttribute=!0,(this.data.reserveDiscountPay||this.data.reserveDiscountSelcet)&&(e.isUseReserveDiscount=!0),console.log("payData",e),(o.globalData.mealType||0==o.globalData.mealType)&&(e.MealType=o.globalData.mealType+1),d.showLoading("正在生成订单..."),this.checkComboInvalid(e).then((function(a){o.authRequest("wxapi/order/placefast",e,(function(a){if(a.successed){var i={orderNo:a.orderNo,orderTime:a.orderTime};t.buryingPoint(2000905,[a.orderNo,1]),2==e.payMethod&&setTimeout((function(e){o.findImmediateInfo()}),11e3),1==e.payMethod||10==e.payMethod||a.isPaid?t.payComplete(i.orderNo,a.orderTime):t.startPay(i.orderNo,4!=e.payMethod,a.orderTime)}else d.hideLoading(),O=!1,L=!1,d.showError(a.message||a.Message)}),(function(e){O=!1,L=!1,d.hideLoading(),d.showError("网络错误，请稍候再试或联系客服。")}),null,null,null,!0)}))},checkComboInvalid:function(t){var a=this;return new Promise((function(o,i){try{var s=e(new Set(a.data.cartItems.filter((function(e){return e.packageSerial&&!e.comboId})).map((function(e){return e.packageSerial}))));if(s.length>0){var n=function(e){if(e.PackageSerial&&s.includes(String(e.PackageSerial))){var t=e.PackageNum/e.PackageUnitNum;t>e.ProductNum&&(e.ProductNum=t),e.PackageSerial=null,e.PackagePromotionGroupUid=null,e.PackagePromotionUid=null,e.PackageSerialNo=null,e.PackagePrice=0,e.PackageVer=null,e.PackageId=null,e.PackageName=null,e.PackageUnitNum=0,e.PackageImg=null,e.PackageNum=0}};if(t.shopcartItemsDirect){var r=JSON.parse(t.shopcartItemsDirect);r.forEach(n),t.shopcartItemsDirect=JSON.stringify(r),o()}else U.items.forEach(n),U.isChange=!0,U.syncCart(o,!1)}else o()}catch(e){o()}}))},startPay:function(e,t,a){var i=this,s=this.data.isHQ?o.parentModelUser():o.storeId(),n=t?"wxapi/order/ThirdPartWxPay":"wxapi/order/wxpay",r="requestPayment";l()&&(n="wxapi/order/WxChannelsMiniPay",r="requestOrderPayment"),o.authRequest(n,{storeId:s,orderNo:e},(function(t){if(y(t,e,"normal"))return O=!1,void(L=!1);if(t.successed||t.Success){var o=t.payment||t.result;wx[r]({timeStamp:o.timeStamp,nonceStr:o.nonceStr,package:o.package,signType:o.signType,paySign:o.paySign,success:function(t){i.payComplete(e,a)},fail:function(t){console.log(t),d.hideLoading(),O=!1,L=!1,"requestPayment:fail cancel"==t.errMsg?i.failPayGo(!0,e,a):wx.showModal({title:"错误",content:t.errMsg||"支付错误，请稍后重试",showCancel:!1,success:function(t){i.failPayGo(!1,e,a)}})},complete:function(e){console.log("complete",e),d.hideLoading()}})}else d.hideLoading(),O=!1,L=!1,d.showError(t.message||t.Message)}),(function(e){d.hideLoading(),O=!1,L=!1,d.showError("网络错误，请稍候再试或联系客服。")}))},failPayGo:function(e,t,a){e&&(wx.removeStorageSync("immediateCoupon"),wx.removeStorageSync("immediateMeitruanCoupon")),wx.removeStorageSync("PAYMENTDATACACHE"),this.data.isFoobIndustry?(U.clearByExcluded(null,this._invalidProIds,1),wx.showToast({title:e?"支付取消":"支付失败",icon:"none"}),this.saveOrderInfo(t,a,!1),this.getOrderDetail(t,(function(e){wx[1==o.getGlobalByKey("_submitFirst")?"redirectTo":"reLaunch"]({url:"/pages/fast/orderhistory/order"})}))):wx.reLaunch({url:"/subPages/shopping/orderhistory/"+(c()?"supplier/":"")+"order?orderno="+t})},saveOrderInfo:function(e,t,a,s){var n={};if(n.orderNo=e,n.paid=!0,n.payTime=t,n.orderTime=t,n.storeId=o.storeId(),n.totalPrice=this.data.totalPrice,n.template=0==this.data.payData.deliveryType?"TakeAwayOrder":"QueueOrder",n.currentStoreTel=this.data.storeInfo.tel,n.currentStoreAddress=this.data.storeInfo.address,n.storeName=this.data.storeInfo.storeName,"ZIYING_RESERVE"===this.data.payData.orderSource||this.data.isGroupMeal){n.isGroupMeal=!0;for(var r=getCurrentPages(),d=r.length-1;d>=0;){if("marketingSubpages/pages/groupMeal/index"===r[d].__route__){n.prevPageStatus=r[d].getType();break}d--}}if(this.data.shippingConfigModel.eshopShippingRule&&2==this.data.shippingConfigModel.eshopShippingRule.refundTimeMode){var u=this.data.shippingConfigModel.eshopShippingRule.refundLimitTime;n.refundLimitTime=i.formatDateTime(i.addMinutes(new Date(t.replace(/-/g,"/")),u))}wx.setStorageSync("FASTORDERNO",n);var c=wx.getStorageSync("FASTORDERNOLISTS")||[];c.unshift(n),wx.setStorageSync("FASTORDERNOLISTS",c);var l=wx.getStorageSync("FASTORDERTIME")||{};l.used=!0,wx.setStorageSync("FASTORDERTIME",l)},_orderRunTimerCont:1,getOrderDetail:function(e,t,a){var i=this;setTimeout((function(s){!function s(){o.authRequest("wxapi/order/OrderDetails",{orderNumber:e,incItemDiscount:!0},(function(o){if(o.successed){var n=o.orderSummary;if(1==n.isOnlinePaymentCompleted||!a||i._orderRunTimerCont>3){var r=wx.getStorageSync("FASTORDERNOLISTS")||[];r.map((function(t){t.orderNo==e&&(a&&i._orderRunTimerCont>3&&(t.isWxPayDone=!0),t=C(t,n))})),wx.setStorageSync("FASTORDERNOLISTS",r),t&&t(n),i._orderRunTimerCont=1,wx.hideLoading()}else wx.showLoading({title:"查询支付结果...."}),i._orderRunTimer=setTimeout((function(){s()}),500*i._orderRunTimerCont),i._orderRunTimerCont++}}),(function(e){}))}()}),200)},payComplete:function(e,t){var a=this;if(this.buryingPoint(2000922,[e,1]),this.saveOrderInfo(e,t),wx.removeStorageSync("immediateCoupon"),wx.removeStorageSync("immediateMeitruanCoupon"),wx.removeStorageSync("PAYMENTDATACACHE"),wx.removeStorageSync("BUYNOWPRODUCTDATA_2"),wx.removeStorage({key:"ComboPaymentMaps"}),this.data.coopCartKey)o.authRequest("wxapi/CoopCart/CompleteCoopCart",{shopCartKey:o.globalData.CoopCartKey,orderNo:e},(function(t){U.clearByExcluded((function(){}),a._invalidProIds,1),o.globalData.openShoppingCartOpenCoopMode=!1,o.globalData.CoopCartKey="",wx.reLaunch({url:"/marketingSubpages/pages/addOnItem/order/orderDetails?orderno=".concat(e,"&payviewin=true")})}));else if(this.data.isQueueOrder)if(o.globalData.selectedQueueItemList&&o.globalData.selectedQueueItemList.length>0){var i=o.globalData.selectedQueueItemList,s={tablePrefix:"",projectName:i[0].queueType.projectName,type:i[0].queueType.type};i.forEach((function(e){s.tablePrefix.indexOf(e.queueType.tablePrefix)<0&&(s.tablePrefix+=e.queueType.tablePrefix)})),o.authRequest("wxapi/QueueNumber/AddRecord",{queueNumberPrefix:s.tablePrefix,projectName:s.projectName,type:s.type,orderNumber:e},(function(e){e.successed?wx.redirectTo({url:"/subPages/queueNumber/queueNumberSuccess/index?uid="+e.result.uid}):d.showMessage("取号失败").then((function(){wx.redirectTo({url:"/subPages/queueNumber/queueNumberList/index"})}))}))}else wx.redirectTo({url:"/subPages/queueNumber/queueNumberList/index"});else{var n=function e(t){wx[r]({url:t,complete:function(a){var o=a.errMsg,i=void 0===o?"":o;O=!1,L=!1,d.hideLoading(),i.indexOf("fail rejected")>=1&&setTimeout((function(){e(t)}),500)}})};this.data.isGroupMeal?U.groupMealItems=[]:this.data.buyProductJSON?wx.removeStorageSync("BUYNOWPRODUCTDATA"):U.clearByExcluded(null,this._invalidProIds,1);var r="reLaunch";(o.globalData.fromLive||o.globalData.fromReplay)&&(r="navigateTo"),this.data.isFoobIndustry?(wx.showToast({title:"支付成功!",icon:"none"}),1==o.getGlobalByKey("_submitFirst")&&(r="redirectTo"),this.getOrderDetail(e,(function(e){n("/pages/fast/orderhistory/order?ispaymentin=1")}),!0)):n("/subPages/shopping/receipt/receipt?orderno=".concat(e))}},logoError:function(){var e=this.data.storeInfo;e.storeLogo="https://imgw.pospal.cn/we/mini/image/icons/new_default_store_logo.png",this.setData({storeInfo:e})},goCharge:function(){this.data.isLogin?wx.navigateTo({url:"/accountSubpages/pages/account/pay/pay?needBack=1&payNow=1"}):this.goLogin()},goLogin:function(){console.log("goLogin"),o.globalData._isPayViewGoLogin=!0,wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})},refreshBalance:function(){var e=this;this.data.showPayView?this.setData({customerBalance:f.get("balance")}):(this._refreshBalanceDoing=!0,this.initView().then((function(){e.doCheckout().then((function(){e._refreshBalanceDoing=!1}))})))},bindChangeCookTime:function(e){var t=e.detail,a=t.time,o=t.isNoSelectTime,i=t.orderMinDate,s=t.isMustSelected,n=t.displayTime;console.log("bindChangeCookTime",a,e.detail),this.setData({selectedCookTime:a,isNoSelectTime:o,orderMinDate:i,mustSelectTime:s,displayTime:n})},checkOrderTime:function(){var e=!1;if(this.data.mustSelectTime&&0!=this.data.selectedDeliveryValue){var t=x(),a=t.isCCT,o=t.cctTime,i=a?new Date:o,s=this.data.orderMinDate;console.log("checkOrderTime, ",i,+i,"\n\n",s,+s,+i>+s),+i>+s+6e5&&(e=!0)}return e},goMyAddress:function(){var e=this.data,t=e.isLogin,a=e.orderAddress,o=e.shippingRemark,i=e.shippingModelUid,s=e.groupMealZone,n=e.selectAddress;t?wx.navigateTo({url:"/accountSubpages/pages/account/myAddress/selectAddress?id=".concat(a.id||n&&n.id||"","&shippingRemark=").concat(o||"").concat(Number(i)<=-1?"":"&shipuid="+i).concat(s?"&byzone=1":"")}):wx.navigateTo({url:"/accountSubpages/pages/account/myAddress/addAddress?nologinin=1".concat(s?"&byzone=1":"")})},tooltipGoLink:function(){o.globalData.isShippingFeeAddOrder=!0;var e=this._margeOrderObj;wx.navigateTo({url:"/pages/customize/category?isMergeOrder=1&mtype=".concat(e.stype,"&tolal=").concat(e.total,"&sTotal=").concat(e.sTotal,"&buyNow=").concat(this.data.buyProductJSON?1:0)})},openAlterFn:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,a=arguments.length>2?arguments[2]:void 0;if(this._openAlterCache||(this._openAlterCache={}),this._openAlterCache[e]||(this._openAlterCache[e]=this.selectComponent("#"+e)),3==t)return this._openAlterCache[e];2==t?a&&this._openAlterCache[e][a]&&this._openAlterCache[e][a]():1==t?this._openAlterCache[e].hideModal():this._openAlterCache[e].showModal()},doShippingMode:function(e){var t=this;if(this._requiredAmountType=e.requiredAmountType,this._totalOriginalMoney=e.TotalOriginalMoney,e.shippingModels&&this._address){var a=e.shippingModels,i=e.shippingModels.filter((function(e){return Number(e.uid)>-1})),s=this.data.storeInfo.ShipMode,n=e.shippingModels.find((function(e){return e.uid==t.data.shippingModelUid}));if(n||(n=e.shippingModels.filter((function(e){return!0===e.withinShipping}))[0]||e.shippingModels[0]),1!=o.getGlobalByKey("_closeRetailOrderAutoShippingTpl")&&"零售行业"==o.globalData.industry&&n.uid>0&&(n=e.shippingModels.filter((function(e){return!0===e.withinShipping})).find((function(e){return e.uid<0}))||n),void 0===this.__neadLoadShipTpl&&(this.__neadLoadShipTpl=e.CartOrderItems.some((function(e){return 0===e.allowExpress}))),this.__neadLoadShipTpl&&(!this.__logisticsModesCache&&i.length>0&&(this.__logisticsModesCache=i),0==i.length&&this.__logisticsModesCache&&(i=this.__logisticsModesCache)),this.__sameCityWithInShipping=e.withinShipping,this.__shippingModelsCache=a,this.__minAmountDistanceCache={minAmount:e.minAmount,distance:e.distance},3==s&&e.CartOrderItems.every((function(e){return 0===e.allowExpress}))&&this.setData({allowProNotShip:!0}),this.setData({logisticsModes:i,activeShipMode:Number(n.uid)<0?1:2}),1==s){var r=null,d=null,u=e.shippingModels.filter((function(e){return Number(e.uid)<0}));this._isUnSelectSameCity=null,this.data.allowProNotShip?(r=2,d="已选商品都不支持快递物流"):u[0]&&!u[0].withinShipping&&(r=1,d="该地区暂不支持同城配送",this._isUnSelectSameCity=!0),this.setData({unableShipMode:r,unableShipModeStr:d})}void 0===this.data.hasMoreShipping&&this.setData({hasMoreShipping:a.length>1}),this.setShippingFee(e,n,e.ShippingFee!=n.ShippingFee)}else 0!==this.data.selectedDeliveryValue||e.shippingModels||3!==this.data.storeInfo.ShipMode||this.setData({shippingModeName:"快递发货"})},setInvalidBasketItems:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],a=this.data.buyProductJSON?JSON.parse(this.data.buyProductJSON):U.find(),i=[],s=!!Object.keys(e).length,n=[],r={package:"配送",queue:"堂食",takeout:"自取"}[o.storeModeValue()],d=[];(s||t.length)&&(s&&d.push("".concat(r,"模式")),t.length&&d.push("快递"),i=a.filter((function(a){return e[a.ProductId]||t.some((function(e){return e==a.ProductId}))})).map((function(e){return n.push(e.ProductId),{imageName:e.ImageName,productName:e.ProductName,cartAllAttrs:e.CartItemAttributes,sellPrice:e.SellPrice,productNum:e.ProductNum,id:e.ProductId}}))),this._invalidProIds=n;var u=d.length?"（".concat(d.join(", ")," 不支持）"):"";this.setData({unShipItems:i,cartInvalidStr:u})},setShippingFee:function(e,t,a){var o=e.TotalMoney-(e.ShippingFee||0),i=this.data,s=i.logisticsModes,n=i.originalTotalPrice,r=i.checkoutInfo,u=i.currencySymbol,c=i.timePickerLongProperties,l=Number(t.uid)<=-1,p={shippingModelUid:t.uid,shippingModeName:l?"同城配送":"物流快递"+(s.length>1?" "+t.name:""),hasMinAmount:!0,isShippingErrorAddress:!1};e.ShippingFee=t.ShippingFee||0,e.TotalMoney=Number((o+(t.ShippingFee||0)).toFixed(2)),a&&(p.totalPrice=e.TotalMoney,p.shippingFee=e.ShippingFee,p.originalTotalPrice=Number((n-e.ShippingFee+(t.ShippingFee||0)).toFixed(2)));var h,g="",m=null,f=e.ShippingFee,y=e.TotalMoney-f,C=t.minAmount||0,v=!1;if(console.log("isSameCity",l),l){var P=r.shippingConfigModel||{},S=P.eshopShippingRule||{},w=P.Rules;if(t.minAmountFree)h=t.minAmountFree;else if(S.FirstDistance&&S.FirstDistance>t.distance)h=S.FirstFreeShippingCost;else if(S.DistanceCost&&S.DistanceCost[0]){var D=S.DistanceCost.find((function(e){return e.Max>t.distance&&t.distance>e.Min}));D&&(h=D.FreeShippingCost)}else if(S.items&&S.items[0]&&S.items[0].minAmountForFreeShipping){h=S.items[0].minAmountForFreeShipping;var M=S[1];M&&M.minAmountForFreeShipping&&t.distance>M.minDistance&&(h=M.minAmountForFreeShipping)}else if(w&&w[0]){h=w[0].minAmountForFreeShipping;var b=w[1];b&&b.minAmountForFreeShipping&&t.distance>b.minDistance&&(h=b.minAmountForFreeShipping)}p.withinShipping=t.withinShipping,1==this._requiredAmountType&&(y=this._totalOriginalMoney),v=!1,!1===p.withinShipping&&this.deliveryAddressChecked(this._address,this._addressLat,this._addressLon)}else v=!A(),h=t.minAmountFree||0;v!=c.closeTimePicker&&(c.closeTimePicker=v,p.timePickerLongProperties=c),this.data.storeInfo.byZone||"0"!=t.latitude&&"0"!=t.longitude||(p.isShippingErrorAddress=!0,this._address&&d.showError("无法识别该收货地址，请重新录入"));var T=t.freeShippingAmount||0;h>y&&f>0&&(m={txt:"满".concat(u).concat(h,"可").concat(T>0?"减运费".concat(u+T):"免运费","，还差").concat(u).concat(Number((h-y).toFixed(2))),showLinkTxt:"去凑单",total:y,sTotal:h,stype:0,isBuyNow:this.data.buyProductJSON?1:0}),p.withinShipping=t.withinShipping,p.minAmount=C,C>0&&C>y&&(m={txt:"暂未达起送费,(".concat(u).concat(C,"起送)"),showLinkTxt:"去凑单",total:y,sTotal:C,stype:1,isBuyNow:this.data.buyProductJSON?1:0},g=" stopPayBtn",p.hasMinAmount=!1),p.margeOrderData=m,p.stopPayStyle=g,this._isShipSaveDone=!0,console.log("saveData...",p),this.setData(p)},openShippingTplView:function(){this.data.hasMoreShipping&&this.openAlterFn("ShippingTplView",0)},closeShippingModel:function(){this.openAlterFn("ShippingTplView",1),this.setData({activeShipMode:Number(this.data.shippingModelUid)<=-1?1:2})},selectShippingModel:function(e){var t=e.detail.value;this._interimShippingModelUid=t},enterShippingTpl:function(){var e=this,t=this.data,a=t.activeShipMode,o=void 0===a?1:a,i=t.logisticsModes,s=t.shippingModelUid,n=this.__shippingModelsCache,r=n[0];if(r=1==o?n.find((function(e){return Number(e.uid)<=-1})):i.find((function(t){return t.uid==(e._interimShippingModelUid||s)}))||i[0],this.__neadLoadShipTpl&&this._afterShipMode!=o||!r)this.doCheckout().then((function(){e.data.reserveDiscountSelcet&&e.enterCoupon()}));else{if(!r)return void d.showError("无可用配送方式，请选择其他");var u=this.data,c=u.totalPrice,l=u.shippingFee;this.setShippingFee({TotalMoney:c,ShippingFee:l},r,!0)}this._afterShipMode=o,this.openAlterFn("ShippingTplView",1)},tapShippingMode:function(e){this._isUnSelectSameCity&&1==e.currentTarget.dataset.type||this.setData({activeShipMode:e.currentTarget.dataset.type})},toggleDiscountDetail:function(){var e=this;this.setData({showDiscountDetailView:!this.data.showDiscountDetailView},(function(){e.setData({showDiscountCalss:!e.data.showDiscountCalss})}))},goToSelectStores:function(){wx.navigateTo({url:"/subPages/shopping/selfSelectedStores/selfSelectedStores?isPayNow="+(this.data.buyProductJSON?"1":"0")})},openSelfTakePoints:function(){this._isSelfTakePoints=!0,this.openSelectBranch()},loadSelfTakePoints:function(){var e=this,o=function(o){var i=o.latitude,s=void 0===i?"":i,n=o.longitude,r=void 0===n?"":n,d=o.errMsg;console.log("errMsg",d),v({url:"/wxapi/checkout/GetSelfTakelocations",params:{latitude:s,longitude:r,needLastLocation:!0}}).then((function(o){if(o.locations){var i=o.locations.map((function(e){return t(t({},e),{},{distance:(a=e.Distance,a?a>1e5?">100km":a>1e3?Number((a/1e3).toFixed(2))+"km":a+"m":""),uid:e.txtUid});var a}));if(e.setData({mealAddresList:i}),o.lastLocationUid){var s=i.findIndex((function(e){return e.txtUid==o.lastLocationUid}));s>-1&&e.setData(a({selfPickupPoint:i[s]},"mealAddresList["+s+"].selected",!0))}}}))};wx.getLocation({type:"gcj02",success:o,fail:o})},setSelfSelectedStore:function(e){console.log(e),e&&this.setData({selfSelectedStore:e})},changeStore:function(){wx.navigateTo({url:"/pages/shopping/nearstore/nearstore?currentPage=payment&ishq=".concat(this.data.isHQ,"&buyNow=").concat(this.data.buyProductJSON?"1":"0","&modetype=").concat(this.data.selectedDeliveryValue)})},openPrivilegeCardsView:function(){this._privilegeCardsMode&&this._privilegeCardsMode.showModal()},hidePrivilegeCardsModal:function(){this._privilegeCardsMode&&this._privilegeCardsMode.hideModal()},changePrivilegeCards:function(e){var t=e.detail.value,a=this.data.privilegeCards;t&&(a.forEach((function(e){e.selected=t.indexOf(e.uid)>=0})),this.setData({privilegeCards:a}))},enterPrivilegeCards:function(){var e=this,t=this.data.privilegeCards.filter((function(e){return e.selected}));this.chanegSelectPrivilegeCardsPayments(t),this.setData({selectPrivilegeCards:t},(function(t){e.applyCoupons()}))},closePrivilegeCardsModal:function(){var e=this,t=this.data.privilegeCards;t.forEach((function(t){t.selected=e.data.selectPrivilegeCards.some((function(e){return e.uid==t.uid}))})),this.setData({privilegeCards:t})},getCustomerSubsidyInfo:function(){var e=this;this.isGroupMealIndustry&&!this.isLoadSubsidyDone&&this.data.isLogin&&(d.showLoading("正在加载数据"),v({url:"wxapi/customeraccount/FindCustomerSubsidyInfo",params:{},isShowLoading:!1,isShowMessage:!1}).then((function(t){if(d.hideLoading(),e.isLoadSubsidyDone=!0,t){var a=0,o=-1,i=-1,s=t.subsidyAmountStatitis;try{var n;i=null===(n=s.subsidyAmountStatitis[0].mealLimitTimes)||void 0===n?void 0:n.remainTimes,a=s.subsidyAmountStatitis[0].remainsSubsidyAmount,o=s.subsidyAmountStatitis[0].subsidyRuleType,0===i&&(a=0)}catch(e){}if(a<=0)return;var r=e.data.totalAmountWithoutShipping,u=r>a?a:r;e.setData({subsidyRuleType:o,remainsSubsidyAmount:a,remainTimes:i,useSubsidyAmount:u})}})).catch((function(t){e.isLoadSubsidyDone=!0,d.hideLoading()})))},subsidyInput:function(e){var t=this.data.totalAmountWithoutShipping,a=this.data.remainsSubsidyAmount,o=t>a?a:t,i=Number(e.detail.value);console.log("subsidyInput",t,i,o,i>o),i>o&&this.setData({useSubsidyAmount:o})},chanegSelectPrivilegeCardsPayments:function(t){var a=this,o=t.filter((function(e){return e.paymethods})).map((function(e){return e.paymethods}));o.length>0?k("",o).then((function(t){a.setData({paymethodChange:{showNames:e(new Set(t.flat(1)))}}),a._enterPrivilegeCardsDone=!0})):this._enterPrivilegeCardsDone&&this.setData({paymethodChange:{clearHide:!0}})},recommendReloadCart:function(e){var t=e.detail,a=t.buyProductJSON,o=t.recUidsStr;a&&this.setData({buyProductJSON:a}),o&&this.setData({recUidsStr:o}),this.doCheckout()},bindWordInput:function(e){for(var t=function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=0,a=e.length,o=-1,i=0;i<a;i++)t+=(o=e.charCodeAt(i))>=0&&o<=128?1:2;return t},a=e.detail.value,o=t(a);o>40;)o=t(a=a.substring(0,a.length-1));this.setData({sendWordTxt:a,sendWordNum:o})},changeOptionalPackageFee:function(e){var t=e.detail.packageFee;this.setData({optionalPackageFee:t}),console.log("optionalPackageFee",t,e,!e.detail.isDeliveryChange),e.detail.isDeliveryChange||this.applyCoupons()},poitnCartUse:function(e){console.log("poitnCartUse",e),this.setData({stampOption:e.detail.value}),this.doCheckout()},goPointMall:function(){wx.navigateTo({url:"/accountSubpages/pages/account/pointsMall/pointsMall/pointsMall"})},goPartPacked:function(){var e=this.data.buyProductJSON,t="?cartIds="+JSON.stringify(this._partCardIds||{});e&&(o.globalData._payViewPartPackedProductCache={buyNow:e,cartItems:this.data.cartItems},t+="&isBuyNow=1"),wx.navigateTo({url:"/subPages/shopping/partPacked/partPacked"+t})},checkPartCartItems:function(e){var t=this;if("AddressQRCode"==o.storeMode()&&!this._partCardIds&&e.some((function(e){return e.takeAwayNum>0}))){this._partCardIds={};var a=0,i={};e.forEach((function(e){e.takeAwayNum>0&&(e.packageSerial?i[e.packageSerial]||(t._partCardIds["p"+e.packageSerial]=!0,i[e.packageSerial]=!0,a+=e.takeAwayNum):(t._partCardIds[e.cartItemId]=!0,a+=e.takeAwayNum))})),this.setData({partProNum:a})}},setPartCartItems:function(e,t){var a=this;this._partCardIds=e,this.setData({partProNum:t}),setTimeout((function(e){a.doCheckout()}),400)},goCouponDetails:function(e){var t=e.currentTarget.dataset.code;t&&(wx.removeStorageSync("CouponCardDetails"),wx.navigateTo({url:"/accountSubpages/pages/account/couponPromotionCardDetails/couponPromotionCardDetails?code="+t}))},loadMeituanCoupon:function(e){var a=this,o=(this.data.isLogin,function(e){return t({Name:e.couponName,img:"https://imgw.pospal.cn/account/accountV4/img/coupon_icon_v2.png",end:e.couponEndTime,Description:e.unavailableReason,Code:e.couponCode,unUse:!e.canUse,hideLink:!0},e)});if(!this.data.meiTuanCoupons){var i=function e(){return new Promise((function(t,i){v({url:"wxapi/ThirdParty/FindMeituanMiniCoupons",params:{shopcartItemsDirect:a.data.buyProductJSON},isShowLoading:!1,isShowMessage:!1,checkSuccessField:!1}).then((function(s){if(console.log("美团优惠券",s),s.coupons||"美团团购优惠券返回的数据为空"==s.message){t(s);var n=s.coupons,r=void 0===n?[]:n;r.length>0&&r.sort((function(e,t){return e.canUse==t.canUse?0:e.canUse?-1:t.canUse?1:void 0})),a.setData({meiTuanCoupons:r.map(o),canUseMeituanCouponNum:r.filter((function(e){return e.canUse})).length,meituanLoadDone:!0});var d=a.data.meiTuanCoupons.find((function(e){return e.couponName==wx.getStorageSync("immediateMeitruanCoupon")}));d&&(a._activeMeitrunCodes=[d.couponCode],a.setData({activeMeiTuanCoupons:[d],isMeituanTab:!0}),a.applyCoupons()),wx.offAppShow(e)}else i()})).catch(i)}))};i().then((function(e){console.log("加载成功了")})).catch((function(e){v({url:"wxapi/ThirdParty/GetMeituanMiniAuthInfo",params:{},isShowLoading:!1,isShowMessage:!1}).then((function(e){a._metTuanAuthRun=function(){wx.navigateToMiniProgram({appId:"wxde8ac0a21135c07d",path:"/dynamic-page/index?scene=verify-bulk-comp|openplatform-verify-bulk",envVersion:"release",extraData:e.extraData,success:function(){wx.onAppShow(i)}})}}))})),setTimeout((function(){a._checkoutCreateCartCache()}),200)}},goMeituanAuth:function(){this._metTuanAuthRun?this._metTuanAuthRun():this.loadMeituanCoupon()},tabCoupon:function(e){var t=e.currentTarget.dataset.type;this.setData({isMeituanTab:1==t})},changeMeiTuanCoupons:function(e){var t=this,o=e.detail.value,i=o[o.length-1],s=this.data.meiTuanCoupons;if(console.log("changeMeiTuanCoupons",e),this._activeMeitrunCodes=o,i){var n=s.find((function(e){return e.couponCode==i}));this._activeMeitrunCodes&&s.filter((function(e){return t._activeMeitrunCodes.includes(e.couponCode)})).some((function(e){return e.couponType!=n.couponType}))&&(this._activeMeitrunCodes=[i])}s.map((function(e,o){t.setData(a({},"meiTuanCoupons["+o+"].selected",t._activeMeitrunCodes.includes(e.couponCode)))}))},enterMeiTuanCoupon:function(){var e=this,t=this.data,o=t.isOpenMeituanQuan,i=void 0!==o&&o,s=t.isMeituanTab,n=t.meiTuanCoupons,r=void 0===n?[]:n,d=t.coupons;if(!i||0==r.length)return!1;if(!s)return this.setData({activeMeiTuanCoupons:[]}),r.map((function(t,o){t.canUse&&t.selected&&e.setData(a({},"meiTuanCoupons["+o+"].selected",!1))})),!1;this._activeMeitrunCodes||(this._activeMeitrunCodes=[]);var u=r.filter((function(t){return e._activeMeitrunCodes.includes(t.couponCode)}));return this.setData({activeMeiTuanCoupons:u}),u.length>0&&(this.setData({selectedCoupons:[]}),d.forEach((function(t,o){!t.disabled&&t.selected&&e.setData(a({},"coupons["+o+"].selected",!1))}))),this.applyCoupons(),!0}}); 
 			}); 	require("subPages/shopping/placeorder/payment.js");
 		__wxRoute = 'subPages/shopping/selfSelectedStores/selfSelectedStores';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/selfSelectedStores/selfSelectedStores.js';	define("subPages/shopping/selfSelectedStores/selfSelectedStores.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp(),o=require("../../../modules/weui/weui.js");Page({mixins:[require("../../../modules/colorMixin.js")],data:{viewStores:null,positon:{latitude:"",longitude:""},showAuthSetting:!1},onLoad:function(t){if(console.log("onload..."),console.log(t),1==t.isPayNow){console.log("isPayNow");var o=JSON.stringify([wx.getStorageSync("BUYNOWPRODUCTDATA")]);this.setData({buyProductJSON:o})}},onReady:function(){},onShow:function(){console.log("onshow...");var t=this;wx.getLocation({type:"wgs84",success:function(o){console.log(o),t.setData({showAuthSetting:!1,positon:{latitude:o.latitude,longitude:o.longitude}}),t.loadSelectStores()},fail:function(o){console.log("fail",o),t.setData({showAuthSetting:!0})},complete:function(t){}})},onHide:function(){},onUnload:function(){},loadSelectStores:function(){var e=this;o.showLoading("加载中..."),t.authRequest("wxapi/order/GetDispatchOrderStores",{mode:1,incDetail:!0,lng:this.data.positon.longitude,lat:this.data.positon.latitude,shopcartItemsDirect:this.data.buyProductJSON},(function(n){if(o.hideLoading(),n.successed&&n.result)n.result.sort((function(t,o){return t.dist-o.dist})),e.setData({viewStores:e.formatData(n.result)});else if(e.setData({viewStores:[]}),n.data&&n.data.noStockPros&&n.data.noStockPros.length>0){var i=n.data.noStockPros.map((function(o){var e=t.doAttrs(o);return"".concat(o.name).concat(e&&e.length>0?"["+e.join("")+"]":"")})),s="抱歉，您选购的商品太热卖啦~\r\n“".concat(i.join("、"),"”库存不足，\r\n请更改购物车后重新提交订单");o.showError(s)}}),(function(t){}))},formatData:function(t){var o=this,e=t.map((function(t){var e={},n="https://imgw.pospal.cn/we/mini/image/icons/new_default_store_logo.png";if(t.logo&&!t.logo.endsWith("/storeLogo/")&&(n=t.logo),e.Logo=n,e.StoreId=t.id,e.Name=t.company,e.TipTxt=t.isBizClosed?"打烊":"营业中",e.bizIdx=t.isBizClosed?1:0,e.Distance=o.formatDistance((t.dist/1e3).toFixed(1)),t.busTimes&&t.busTimes.length>0){var i=[];t.busTimes.forEach((function(t){i.push(t.begin.substr(0,5)+"~"+t.end.substr(0,5))})),e.ShippingTimeTxt="营业时间："+i.join("，")}return e.Address=t.address,e}));return e.sort((function(t,o){return t.bizIdx-o.bizIdx})),e},formatDistance:function(t){if(void 0===t)return"";if(t<1)return Math.floor(1e3*t)+"m";if(t>=1&&t<=100)return"".concat(t,"km");if(t>100){var o=Math.pow(10,Math.floor(t).toString().length-1);return">".concat(Math.floor(t/o)*o,"km")}},selectStore:function(t){var o=t.currentTarget.dataset.index,e=this.data.viewStores[o];if(e){if(1==e.bizIdx)return void wx.showToast({title:"商家已打烊",icon:"none"});var n=getCurrentPages(),i=n[n.length-2];i&&i.setSelfSelectedStore&&i.setSelfSelectedStore(e),wx.navigateBack()}}}); 
 			}); 	require("subPages/shopping/selfSelectedStores/selfSelectedStores.js");
 		__wxRoute = 'subPages/shopping/details/details';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/details/details.js';	define("subPages/shopping/details/details.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e=require("../../../@babel/runtime/helpers/typeof"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/defineProperty"),s=require("../../../modules/behavior/checkNew"),o=require("../../../modules/store/i15n"),u=require("../../../modules/store/theme"),d=require("../../../utils/resource"),n=require("../../../utils/subPackageRequire"),c=require("../../../utils/utilMoney"),l=require("../../../modules/store/store-Info"),p=getApp(),h=require("../../../modules/weui/weui.js"),g=require("../../../modules/services/cartService.js").initCartService(),m=require("../../../modules/services/productService.js"),S=m.addProductBrowsingLog,f=m.wxFriendPrice,P=require("../../../modules/behavior/store.js").themeStyleStoreBehavior,b=require("../../../modules/store/preference-setting.js"),w=b.getHideBuyNow,y=b.preferenceSettingStore,v=require("../../../utils/productPriceTagsUtil.js"),C=v.getRecommendDiscountParams,I=v.showNextCustomerPriceTags,D=v.detailsSaleStockControl,x=v.checkHideProductByMode;Page(i(i(i(i({behaviors:[P,s.checkNew],mixins:[require("../../../modules/colorMixin.js"),require("../../../pages/components/floatingWindow/floatingMixin.js")],data:(t={isLoadDone:!1,industry:"",product:{},productOriginalPrice:0,sellPrice:0,attrSellPrice:0,attrBeforSellPrice:0,maxCups:99999,specificationIndex:-1,ifAttrSel:!1,ifCouponFrame:!1,numOfProduct:1,attrSelection:{},productImages:[],productVideoPath:""},i(i(i(i(i(i(i(i(i(i(t,"specificationIndex",0),"buyNow",!1),"isAllOutOfStock",!1),"showStock",!1),"shareData",{}),"posterShow",!1),"posterCachePath",""),"headerHeight",0),"attrCommonData",{}),"buyType",0),i(i(i(i(i(i(i(i(i(i(t,"showAttrCommonView",!1),"addCartByAttrViewCD",null),"attrsListShowData",{}),"contactData",{from:"productDetails",title:"",path:"/subPages/shopping/details/details",img:"",isShowCard:!0}),"shareShow",!1),"currentShare",{id:1}),"qrCodeOptions",{scene:"",page:"subPages/shopping/details/details",width:150}),"imagePaths",[]),"otherInfo",{shareSpecial:!0,canvasWidth:750,canvasHeight:612}),"shareAppImageUrl",""),i(i(i(i(i(i(i(t,"bestFastStoreProductData",null),"luxuryTabs",["详情"]),"luxuryTabIndex",0),"wkbShareInfo",{}),"hideBuyNow",!1),"showPassUse",!1),"productStock",0)),onLoad:function(t){p.pageOptionsFormat(t,this.init,{d:"distribution",ppu:"passProductUid"}),this.getCanJoin(),this.setData({showPassUse:t.passuse,hideBuyNow:w()})},init:function(t){var e=this;t.s&&(t.storeid=t.s),t.p&&(t.productid=t.p),t.pu&&(t.productuid=t.pu),t.categoryUid&&wx.setStorageSync("ChangeStoreCategoryUid",t.categoryUid),1==t.isLiveFrom&&p.isHeadquarters()&&(p.globalData._isHQLiveProductFrom=!0),console.log(t,"options==="),(0,u.initThemeStore)().then((function(){e.setData({appFontSizeStyle:u.themeStore.get("appFontSizeStyle"),buttonMargin:u.themeStore.get("buttonMargin")})})),t.distribution&&this.getDistributionerUid(t.distribution),t.superiorCustomerUid&&(p.globalData.superiorCustomerUid=t.superiorCustomerUid,this.setData({isDistribution:!0}),p.changeRelationDistribute()),t.storeid&&!p.isHeadquarters()&&p.setStoreId(t.storeid),this.setData({optionsCache:t}),t.memberuid&&(p.invitorUid(t.memberuid),this.setData({isShareIn:!0})),t.passProductUid&&(this._passProductUid=t.passProductUid),p.getStoreInfo((function(a){(0,l.getStoreState)(1);var i=e.data.luxuryTabs;a.isShowProductDetailComment&&i.push("评价"),e._isChainShop=a.isOpenMulMiniAppStore&&a.isChainStore,e.setData(r({buttonIcon:(0,u.getThemeButtonIcon)(),storeLogo:a.storeLogo,storeName:a.storeName,storeAddress:a.address,isBuyLimit:a.isBuyLimit,isBizClosed:a.isBizClosed||0==a.storeStatus,isCoopCart:!0===p.globalData.openShoppingCartOpenCoopMode&&p.globalData.CoopCartKey,currencySymbol:p.getCurrencySymbol(),industry:p.globalData.industry,isOpenShareReward:a.IsOpenShareReward,isShowProductDetailComment:a.isShowProductDetailComment,IsHasShippingTemplate:a.IsHasShippingTemplate,IsOpenLifeCycle:1==a.IsOpenLifeCycle,IsShowWholeSalePrice:a.IsShowWholeSalePrice,luxuryTabs:i,sizesWord:o.i15nStore.get("sizes")},D())),t.isGroupMeal&&e.setData({isGroupMeal:!0,groupMealpUids:t.pUids}),p.getLoginInfo((function(t){e.setData({isLogin:t.isLogin,userUid:t.uid,categoryName:t.categoryName,csNeadLogin:p.getGlobalByKey("_ucsServerBaseKey")&&!t.isLogin,isDistributer:t.isDistributer})})),t.productuid&&!t.productid?e.getProIdByUid(t.productuid).then((function(a){t.productid=a,e.viewInit(t)})):e.viewInit(t)})),(0,n.tableServicesRequire)().then((function(t){t.isTableNameMode(2)&&e.setData({hideBuyNow:!0})}));var a=this.selectComponent("#shopHeader");a&&a.getHeight&&a.getHeight((function(t){e.setData({headerHeight:e.rpxAndPx(t)})}))},getIsCollected:function(t){var e=this;p.authRequest("wxapi/ProductCollect/IsCollected",{productUid:t},(function(t){t.successed?e.setData({isCollected:!0}):"未收藏"===t.message||"请先登录会员"==t.message?e.setData({isCollected:!1}):wx.showModal({title:"提示",content:t.message||"网络错误",showCancel:!1})}))},onProductCollect:function(){var t=this,e=this.data.mainProduct.uid,a="wxapi/ProductCollect/Collect";this.data.isCollected&&(a="wxapi/ProductCollect/CancelCollect"),p.authRequest(a,{productUid:e},(function(a){a.successed?t.getIsCollected(e):"请先登录会员"==a.message&&wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})}))},wkbSetShare:function(t){t.detail&&this.setData({wkbShareInfo:t.detail})},getProIdByUid:function(t){var e=this;return new Promise((function(a,r){p.authRequest("wxapi/product/FindProductIdByUid",{productUid:t},(function(t){t.successed&&t.result&&t.result.productId?a(t.result.productId):h.showError(t.message||"商品信息有误！").then(e.errorBack)}),(function(t){h.showError(t.message||"网络错误，请稍后再试").then(e.errorBack)}))}))},goEventForNew:function(){wx.navigateTo({url:"/marketingSubpages/pages/eventForNew/list/index"})},payLevelDoneBackReload:function(){if(this.data.optionsCache){var t=this.data.optionsCache;this.viewInit(t)}},getDistributionerUid:function(t){var e=this;p.authRequest("wxapi/CustomerAccount/GetCustomerBaseInfo",{cid:t},(function(t){t.successed&&(p.globalData.superiorCustomerUid=t.result.uid,e.setData({isDistribution:!0}),p.changeRelationDistribute())}),(function(t){console.log(t)}))},rpxAndPx:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=wx.getSystemInfoSync(),r=a.windowWidth;return 0==t?0:e?parseInt(t*(750/r),10):parseInt(t*(r/750),10)},specialShareCallBack:function(t){console.log(t);var e=t.detail;"successed"==e.status&&this.setData({shareAppImageUrl:e.result})},openShareView:function(){var t=r(r({},this.data.currentShare),this.data.mainProduct),e=0==y.get("hideDiscountOnShare"),a=t.sellPrice;t.discPrice?t.sellPrice=(0,c.formatFloat)(t.discPrice):this.data.IsShowWholeSalePrice?(t.sellPrice=t.sellPrice2,t.productOriginalPrice=t.sellPrice2):e||(t.sellPrice=t.productOriginalPrice),t.hidePrice=p.isHidePrice();var i=this.data.product.productSeries;if(i){t.maxProductOriginalPrice=this._maxProductOriginalPrice||0,i.sort((function(t,e){return t.sellPrice-e.sellPrice}));var s=i[0];a=s.sellPrice,t.productOriginalPrice=s.productOriginalPrice,s.discPrice?t.sellPrice=(0,c.formatFloat)(s.discPrice):t.sellPrice=s.productOriginalPrice}t.sellPrice<t.productOriginalPrice&&(t.productSellPrice=t.productOriginalPrice),t.canvasWidth=630,t.canvasHeight=1064,t.currencySymbol=this.data.currencySymbol,t.themeColor=this.data.primaryTheme,t.storeName=this.data.storeName,t.storeAddress=this.data.storeAddress,this.__minPriceItem?(t.customerMinCategoryPriceItem=this.__minPriceItem,e&&(t.customerMinCategoryPriceItem.CategoryPrice=a)):e&&(t.customerMinCategoryPriceItem={CategoryPrice:a,CategoryName:this.data.categoryName});var o=this.data.productImages[0]||t.productimages[0].imagepath;console.log("this.data",this.data,t);var u=[o,this.data.storeLogo,"https://imgw.pospal.cn/we/images/prodDefaultImg/details_share_bg.png","https://imgw.pospal.cn/we/mini/image/icons/icon_shop.png"];console.log("this.data",this.data),this.data.wkbShareInfo.title&&(t.productDisplayName=this.data.wkbShareInfo.title),this.data.wkbShareInfo.src&&(u[0]=this.data.wkbShareInfo.src);var d={scene:p.setSharePathWithDistribute("s=".concat(this.data.isHQ?p.parentModelUser():p.storeId(),"&p=").concat(this.data.uid),!0),page:"subPages/shopping/details/details",width:150};if(console.log(u,"imagePaths"),this.data.shareRewardUid){if(!this.data.isLogin)return void wx.showModal({title:"提示",content:"分享有礼需要先登录",success:function(t){t.confirm&&wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})}});var n="/subPages/shopping/details/details?storeid="+(this.data.isHQ?p.parentModelUser():p.storeId())+"&productid="+this.data.uid+"&memberuid="+this.data.userUid;return p.globalData._SHAREREWARD={currentShare:t,imagePaths:u,qrCodeOptions:d,shareData:{title:this.data.wkbShareInfo.title||this.data.mainProduct.productDisplayName,imageUrl:this.data.shareAppImageUrl||this.data.wkbShareInfo.src||this.data.mainProduct.productimages[0].imagepath,path:p.setSharePathWithDistribute(n)},suid:this.data.shareRewardUid,shareRewardMode:this.data.shareRewardMode,shareRewardSpuUids:this.data.shareRewardSpuUids,shareAttrs:this._shareAttrs},void wx.navigateTo({url:"/accountSubpages/pages/account/shareProductReward/index?uid="+this.data.shareRewardUid+"&type=1&uids="+this.data.shareRewardSpuUids.join("|")})}1==p.getGlobalByKey("_openNewShareType")&&this._isChainShop&&(d.scene="type=12&sda="+JSON.stringify({storeId:p.storeId(),type:"goods",data:{id:this.data.uid,goodsType:0},query:d.scene.indexOf("superiorCustomerUid")>0?encodeURIComponent("superiorCustomerUid"+d.scene.split("superiorCustomerUid")[1]):""}),d.page="pages/index/index"),this.setData({currentShare:t,imagePaths:u,qrCodeOptions:d,shareShow:!0})},onShow:function(){this.setData({hidePrice:p.isHidePrice()}),this.cartEventHandler=this.cartEventHandler.bind(this),g.subscribe(this.cartEventHandler),g.load()},onHide:function(){g.unsubscribe(this.cartEventHandler)},cartEventHandler:function(t,e,a){switch(e){case"reload":this.summary();break;case"add":case"minus":case"update":this.summary()}},summary:function(){var t=g.summary(),e=(t.amount,t.quantity);this.setData({totalInCart:e})},viewInit:function(t){var e=this;this.setData({isHQ:p.isHeadquarters(),isHQ_NoShare:p.isHeadquarters()||0===p.getShareMode(),isHideUint:1==p.getGlobalByKey("_closeAllUnit"),_isHeadMode:p.getGlobalByKey("_isHeadMode")}),(0,u.setProductDetailsViewNavSetting)(this);var a=t.productid;if(S(a),0===p.getShareMode()||p.isHeadquarters()&&t.scene){var r={};r=this.data.isHQ?{currentStoreId:t.storeid,storeId:p.parentModelUser(),productId:t.productid}:{currentStoreId:p.parentModelUser(),storeId:t.storeId,productId:t.productid},p.authRequest("wxapi/product/FindCurrentStoreProductId",r,(function(t){console.log("FindCurrentStoreProductId",t),a=t.result.productId,e.loadProduct(a),e.initMoveble()}))}else this.loadProduct(a),this.initMoveble()},promoteId:function(t){var e=t,a=e.map((function(t){return{id:t.id,sellPrice:t.sellPrice,productOriginalPrice:t.productOriginalPrice,discPrice:t.discPrice}}));a.sort((function(t,e){return t.sellPrice-e.sellPrice}));var r=e.map((function(t){return t.nextCategorySellPrice})).sort((function(t,e){return t-e}))[0];1!=t[0].attribute8&&t.map((function(t){1==t.attribute7&&(e=[t])}));var i=e.map((function(t){return Number(t.id)})).sort((function(t,e){return t-e}))[0];this.setData({uid:i,minPriceId:a[0].id,nextCategoryMinSellPrice:r}),this._maxProductOriginalPrice=a[a.length-1].productOriginalPrice},imageLoad:function(){this.queryCouponLimitTimeWidth()},queryCouponLimitTimeWidth:function(){var t=this;wx.createSelectorQuery().select("#coupon_limit_time").boundingClientRect((function(e){var a=Math.ceil(e.width);t.setData({width:a+"px"})})).exec()},errorBack:function(){var t=getCurrentPages();t[t.length-2]?wx.navigateBack():wx.reLaunch({url:p.returnHomeUrl()})},loadProduct:function(t){var e=this,a=this;wx.showLoading?wx.showLoading({title:"正在提交"}):wx.showToast({title:"正在提交",icon:"loading",duration:5e3});var i=r({id:t,incAttrPro:!0,includeSales:!0,includeTag:!0,salesDay:365,includeFuncTag:"烘焙行业"==p.globalData.industry},f.getWxFriendParamsByPro());this.data.isHQ_NoShare&&(i=this.data.isHQ?r(r({},i),{},{storeId:p.storeId(),parentModelUser:p.parentModelUser()}):r(r({},i),{},{storeId:p.parentModelUser(),parentModelUser:p.storeId()})),i.includeShareReward=this.data.isOpenShareReward,i.includePassProduct=!0,this.data.isDistributer&&(i.queryCommission=!0),I()&&C(i),p.authRequest("wxapi/product/Attributes",i,(function(r){wx.hideLoading?wx.hideLoading():wx.hideToast(),r?r.data&&p.headModeHandler(e.data._isHeadMode?[r.data.uid]:[],[r.data],(function(){r.data&&(r.data.hqid=r.data.id,r.data.subStoreProduct?r.data.subStoreProduct.isEnableVirtualStock&&(r.data.subStoreProduct.stock=r.data.subStoreProduct.virtualStock):r.data.isEnableVirtualStock&&(r.data.stock=r.data.virtualStock));var i=r.data,s=r.data,o=[],u="";if(!1===r.successed||void 0===i.name&&void 0===i.id||!e.data.isGroupMeal&&!1===i.isEffective)wx.showModal({title:"提示",content:"商品信息有误！",showCancel:!1,success:function(t){a.errorBack()},fail:function(){},complete:function(){}});else{i.category&&4==i.category.type&&i.passProductUid?e.getPassProductInfo(i.passProductUid):e._passProductUid&&e.getPassProductInfo(e._passProductUid),e.data.IsHasShippingTemplate&&0!==i.allowExpress&&e.getAddressStr(),console.log(s),i.isShareReward&&e.setData({shareRewardUid:i.uid,shareRewardMode:i.shareRewardMode||0,shareRewardSpuUids:i.shareRewardSpuUids||[]}),e.data.isHQ_NoShare?(p.storeId()==p.parentModelUser()||i.subStoreProduct||wx.showModal({title:"提示",content:"该门店已下架该商品！",showCancel:!1,success:function(t){wx.redirectTo({url:"/pages/shopping/nearstore/nearstore"})}}),i.imagepathOriginal=i.defaultproductimage.imagepath,u=i.productVideoPath,i.defaultproductimage.spuImages&&i.defaultproductimage.spuImages.length>0&&(i.defaultproductimage.spuImagesOriginal=i.defaultproductimage.spuImages),i.defaultproductimage.spuImagesOriginal&&i.defaultproductimage.spuImagesOriginal.length>0?(o=i.defaultproductimage.spuImagesOriginal.map((function(t){return(0,d.getCustomImage)(t)})),s.defaultproductimage.imagepath=i.defaultproductimage.spuImagesOriginal[0]):o=s.productimages.map((function(t){return(0,d.getCustomImage)(t.imagepath)})),i=Object.assign(i,i.subStoreProduct),s=Object.assign(s,s.subStoreProduct)):(i.defaultproductimage.spuImages&&i.defaultproductimage.spuImages.length>0?(o=i.defaultproductimage.spuImages.map((function(t){return(0,d.getCustomImage)(t)})),s.defaultproductimage.imagepath=i.defaultproductimage.spuImages[0]):o=s.productimages.map((function(t){return(0,d.getCustomImage)(t.imagepath)})),u=i.productVideoPath);var n=e.data.currentShare;i.discPrice?n.sellPrice=(0,c.formatFloat)(i.discPrice):n.sellPrice=i.productOriginalPrice;var l=[],h=[];0==s.returnPolicy&&l.push("不支持七天无理由退换货"),1==s.crossBorderProduct&&l.push("跨境商品"),s.buylimitPerDay&&e.data.isBuyLimit&&h.push("限".concat(s.buylimitPerDay,"件")),s.productTags2=l,s.productTags3=h;var g=e.data.contactData;g.title=s.name,g.img=s.defaultproductimage.imagepath,g.path="/subPages/shopping/details/details?s=".concat(p.storeId(),"&p=").concat(s.id);var m=s.sellPrice,S=s.productOriginalPrice>s.sellPrice?s.productOriginalPrice:0;e.data.IsOpenLifeCycle&&3==s.isNewly&&(s.isOutOfStock=!0,s.outOfStockTxt="停售");var f=o.filter((function(t){return!(0,d.checkProImageIsDefault)(t)}));e.setData({product:s,productSaleNum:s.productSaleNum,currentShare:n,sellPrice:m,productOriginalPrice:S,contactData:g,mainProduct:s,isLoadDone:!0,productImages:f.length?f:o,productVideoPath:u}),s.uid&&"批发商贸"===p.globalData.industry&&e.getIsCollected(s.uid),i.attribute5?e.requestSpuProduct(i,!0):i.barcode.indexOf("-")>0||1==p.getGlobalByKey("_forcedLoadBarcodePro")?e.requestSpuProduct(i,!1,s):(e.promoteId([s]),e.seveNormalData(s,t),e.calculateStock(i))}})):wx.showModal({title:"提示",content:"网络错误，请稍候再试或联系客服。",showCancel:!1,success:function(t){a.errorBack()}})}))},seveNormalData:function(t,e){this.getSpuListData(t),this.getDistributePrice(t),this.setData({isAllOutOfStock:this.data.mainProduct.isOutOfStock,uid:e})},requestSpuProduct:function(t,e,i){var s=this,o=r({spu:e?t.attribute5:"",barcode:e?"":t.barcode,includeSale:365,incAttrPro:!0,hideProductByMode:x()},f.getWxFriendParamsByPro());this.data.isHQ&&(o.parentModelUser=p.parentModelUser()),this.data.isDistributer&&(o.queryCommission=!0),I()&&C(o),this.data.isGroupMeal&&this.data.groupMealpUids&&(o.pUids=this.data.groupMealpUids),o.spu&&this.setData({productSpu:o.spu}),p.authRequest("wxapi/product/ListSeries",o,(function(r){if(r.successed){if(1==p.getGlobalByKey("_forcedLoadBarcodePro")&&!e&&r.products.length<=1&&i)return void s.seveNormalData(i,i.id);var o=[],u=s.data.productImages,n=[];s.data._isHeadMode&&r.products.forEach((function(t){return o.push(t.uid)})),"烘焙行业"==p.globalData.industry&&1==p.getGlobalByKey("_openBrakingSpuAutoSortByPrice")&&r.products.sort((function(t,e){return t.productOriginalPrice-e.productOriginalPrice})),p.headModeHandler(o,r.products,(function(){var e=0,i=!0,o=0,c=0;s.promoteId(r.products),s.getSpuListData(r.products,t,r.colorSizes);var l=r.products[0];if(o=l.sellPrice,l.productSeriesMaxPrice>l.productSeriesMinPrice&&(o=l.productSeriesMinPrice,c=l.productSeriesMaxPrice),r.products.map((function(t){s.data.isHQ_NoShare&&(t.imagepathOriginal=t.defaultproductimage.imagepath,t=Object.assign(t,t.subStoreProduct)),t.isEnableVirtualStock&&(t.stock=t.virtualStock);var a=t.defaultproductimage.imagepath||"";-1==a.indexOf("default")&&n.push((0,d.getCustomImage)(a)),t.stock,t.productSaleNum&&(t.latest30Sales=t.productSaleNum),s.data.IsOpenLifeCycle&&3==t.isNewly&&(t.isOutOfStock=!0,t.outOfStockTxt="停售"),t.isOutOfStock||(i=!1),t.name=s.data.mainProduct.name,s.data.mainProduct.uid==t.uid&&(delete t.productimages,s.setData({isSeries:!0,mainProduct:Object.assign(s.data.mainProduct,t)})),t.productSaleNum&&(e+=t.productSaleNum)})),s.getDistributePrice(r.products),t.latest30Sales=e,1!=p.getGlobalByKey("_noConcatOtherSpuProImage")&&(u=a(new Set(u.concat(n)))),r.products.length>0&&(t.productSeries=r.products),s._shareAttrs=r.products.map((function(e){return{attrName:1==t.attribute8?e.attribute1+e.attribute2:e.attribute6,uid:e.uid}})),1==t.attribute8){var h=s.neatenData(r.products);s.setData({product:t,sellPrice:o,sellPriceMax:c,_colorSize:{Item1:h.colorArray,Item2:h.sizeArray},products:h,productSaleNum:e,productImages:u,isAllOutOfStock:i})}else s.setData({product:t,sellPrice:o,sellPriceMax:c,isAllOutOfStock:i,productSaleNum:e,productImages:u});s.calculateStock(r.products)}))}else 1==p.getGlobalByKey("_forcedLoadBarcodePro")&&!e&&i&&s.seveNormalData(i,i.id)}))},getSpuListData:function(t,e,r){var i,s,u,d,n,c=!1,l=[],h=[],g=!1;if(Array.isArray(t)){c=!0;var m=[];1==t[0].attribute8?(l=["颜色",o.i15nStore.get("sizes")],g=!0):l=["规格"],t.forEach((function(t){t.colorSizesSrot=r,t.hasProductData=!0,t.productTags=e.productTags,t.productFuncTags=e.productFuncTags,1==t.attribute8?m.push(t.attribute1):m.push(p.doAttrs(t).join(",")),t.productattributepackages&&t.productattributepackages.map((function(e){l.push(e.packageName),t.productattributes[e.id].map((function(t){h.push(t.attributeName)}))}))})),s=t,h=m.concat(h)}else{var S=t;S.hasProductData=!0,S.productattributepackages&&(c=!0,S.productattributepackages.map((function(t){l.push(t.packageName),S.productattributes[t.id].map((function(t){h.push(t.attributeName)}))}))),s=S}u=(l=a(new Set(l))).join("、");var f=a(new Set(h)),P=3,b=this.getStrLength(f[0]),w=this.getStrLength(f[1]),y=this.getStrLength(f[2]);b>32||b+w>30?P=1:b+w+y>22&&(P=2),d=f.slice(0,P),n=f.length,i={show:c,packageNames:l,attrNames:h,packageNamesTxt:u,attrNamesPart:d,attrNamesLength:n,isDress:g},this.setData({attrsListShowData:i,attrCommonData:s})},getStrLength:function(){for(var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=0,a=t.length,r=-1,i=0;i<a;i++)e+=(r=t.charCodeAt(i))>=0&&r<=128?1:2;return e},tapCloseAttrsFn:function(){this.setData({showAttrCommonView:!1})},onAttrGroupMealConfirm:function(){wx.navigateBack()},neatenData:function(t){for(var e={},a={},r={},i=0;i<t.length;i++){var s=t[i];e[s.attribute1]=s.attribute1,a[s.attribute2]=s.attribute2,s.swiperIndex=i,r[s.attribute1+s.attribute2]=s}var o=[],u=[];for(var d in e)o.push(e[d]);for(var n in a)u.push(a[n]);for(var c in r)r[c].isOutOfStock&&delete r[c];return{colorArray:o,sizeArray:u,sizeProducts:r}},addProduct:function(t){if(!this.data.isBizClosed&&!p.supplierPremissionCheck()){var e=this.data.product.id,a=this.data.attrCommonData,r=t.currentTarget.dataset.buy;Array.isArray(a)&&(a[0].activePId=e),r||(r=0),this.setData({attrCommonData:a,buyType:Number(r),showAttrCommonView:!0})}},tapCloseAttrSel:function(){this.setData({ifAttrSel:!1,ifProductDetails:!1,ifCouponFrame:!1})},openProductDetail:function(){this.setData({ifProductDetails:!0})},loadFreeCoupons:function(t){p.authRequest("wxapi/Coupon/FindAvailableCoupons",{getAble:1},(function(e){e.successed?t(e):p.showError(e.message)}),(function(t){p.showError(t.message)}))},backHome:function(){wx.reLaunch?wx.reLaunch({url:p.returnHomeUrl()}):wx.redirectTo({url:p.returnHomeUrl()})},showCart:function(){wx.navigateTo({url:"/subPages/shopping/shoppingcart/shoppingcart"})},tapToCustomerService:function(){wx.navigateTo({url:"/subPages/shopping/customerService/customerService",fail:function(){wx.switchTab({url:"/subPages/shopping/customerService/customerService"})}})},tapCloseCartView:function(){this.setData({cartVisible:!1})},onShareAppMessage:function(t){var e,a=this.data.shareAppImageUrl;console.log(a,t);var r="";return this.data.shareRewardUid&&this.data.userUid&&(r="&memberuid="+this.data.userUid),"button"==t.from&&t.target&&t.target.dataset.productid?(e={title:this.data.wkbShareInfo.title||t.target.dataset.name,imageUrl:a||this.data.wkbShareInfo.src||t.target.dataset.src,path:"/subPages/shopping/details/details?productid="+t.target.dataset.productid+"&storeid="+(this.data.isHQ?p.parentModelUser():p.storeId())+r},console.log("definePage onShareAppMessage  ",t,e)):e={title:this.data.wkbShareInfo.title||this.data.mainProduct.productDisplayName,imageUrl:a||this.data.wkbShareInfo.src||this.data.productImages[0],path:"/subPages/shopping/details/details?storeid="+(this.data.isHQ?p.parentModelUser():p.storeId())+"&productid="+this.data.uid+r},e.path=p.setSharePathWithDistribute(e.path),e.path=p.pageSharePath(e.path,{storeId:p.storeId(),type:"goods",data:{id:this.data.uid,goodsType:0},query:e.path.indexOf("superiorCustomerUid")>0?"superiorCustomerUid="+e.path.split("superiorCustomerUid")[1]:""}),console.log(e),e},onShareTimeline:function(){var t=p.setSharePathWithDistribute("storeid="+(this.data.isHQ?p.parentModelUser():p.storeId())+"&productid="+this.data.uid,!0);return console.log(t),{title:this.data.wkbShareInfo.title||this.data.mainProduct.productDisplayName,query:t,imageUrl:this.data.wkbShareInfo.src||this.data.productImages[0]}},backCategories:function(){wx.switchTab({url:"/subPages/shopping/categories/categories"})},customerService:function(){wx.switchTab({url:"/subPages/shopping/customerService/customerService"})},csbind:function(){this.data.csNeadLogin&&wx.showModal({title:"提示",content:"前往登录？",success:function(t){t.confirm&&wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})}})},contactCallback:function(t){if(console.log("product detail contactCallback__",t),t.detail&&t.detail.path){var e=t.detail.path,a=[],r=t.detail.query;for(var i in r)r.hasOwnProperty(i)&&a.push(i+"="+r[i]);wx.redirectTo({url:e+"?"+a.join("&")})}},previewPicture:function(t){var e=t.currentTarget.dataset.src;e&&(e=e.replace("_640x640",""),wx.previewImage({current:e,urls:[e]}))},getPassProductInfo:function(t){var e=this;p.authRequest("wxapi/passproducts/FindPassProductByUid",{uid:t},(function(t){t.successed&&e.setData({passProductInfo:t.result})}))},onUnload:function(){if(p.getIsChangedStore()){var t=getCurrentPages();if(2==t.length){var e=t[t.length-2];e.setData({loading:!1,loaded:!1,loadStore:!1},(function(){e.onLoad({categoryUid:wx.getStorageSync("ChangeStoreCategoryUid")}),p.setIsChangedStore(!1),wx.removeStorageSync("ChangeStoreCategoryUid")}))}else if(3==t.length){var a=t[t.length-3];a.setData({loading:!1,loaded:!1,loadStore:!1},(function(){a.onLoad({categoryUid:wx.getStorageSync("ChangeStoreCategoryUid")}),p.setIsChangedStore(!1),wx.removeStorageSync("ChangeStoreCategoryUid")}))}}},getDistributePrice:function(t){var r=this;this.data.isDistributer&&1!=p.getGlobalByKey("_hideProDetailViewDistributerProPrice")&&p.authRequest("wxapi/distribute/LoadDistributerInfo",{},(function(i){function s(t){return Number(t.toFixed(2)).toString()}console.log("res",i);var o=100,u=r.data.currencySymbol,d=null;if(i.successed&&null!=e(i.result.sharePercent)){if(0==i.result.sharePercent)return;o=i.result.sharePercent}if(Array.isArray(t)){var n=t.filter((function(t){return t.distributeCommission}));if(n.length>0){var c=n.map((function(t){return t.distributeCommission})),l=Math.max.apply(Math,a(c)),p=Math.min.apply(Math,a(c));d=l!=p?u+s(p*(o/100))+"~"+s(l*(o/100)):u+s(l*(o/100))}}else t.distributeCommission&&(d=u+s(t.distributeCommission*(o/100)));d&&r.setData({distributePrice:d})}))},goAddress:function(){wx.navigateTo({url:'/accountSubpages/pages/account/myAddress/selectAddress?shippingRemark=""'})},addressCanShip:function(t){var e=this;this.setData({addressStr:t}),p.authRequest("wxapi/store/CheckAddrHasShippingTempl",{address:t},(function(t){console.log("能否配送",t),t.successed&&e.setData({canNotShip:!0!==t.result.hasTempl})}))},changeAddress:function(){this.getAddressStr()},getAddressStr:function(){var t=this,e=wx.getStorageSync("FASTORDERADDRESS");this.setData({showShippingLine:!0}),e&&e.district?this.addressCanShip(e.district.split(" ")[0]):wx.getLocation({type:"wgs84",success:function(e){"getLocation:ok"==e.errMsg?p.authRequest("wxapi/order/LngLatToAddress",{latitude:e.latitude,longitude:e.longitude},(function(e){t.addressCanShip(e.province+e.city+e.district)}),(function(t){console.log(t)})):t.addressCanShip("北京 北京市")},fail:function(e){t.addressCanShip("北京 北京市")}})}},"changeAddress",(function(){var t=wx.getStorageSync("FASTORDERADDRESS");this.setData({addressStr:t.district})})),"onLuxuryTabTap",(function(t){var e=t.currentTarget.dataset.index,a=void 0===e?0:e;this.setData({luxuryTabIndex:a})})),"customerCategoryMinPrice",(function(t){this.__minPriceItem=t.detail})),"calculateStock",(function(t){var e=function(t){var e=t.availableStock,a=t.isEnableVirtualStock,r=t.virtualStock,i=t.stock;return(0,l.isWholesaleIndustry)()?e:a?r:i};Array.isArray(t)?this.setData({productStock:t.reduce((function(t,a){return t+e(a)}),0)}):this.setData({productStock:e(t)})}))); 
 			}); 	require("subPages/shopping/details/details.js");
 		__wxRoute = 'subPages/shopping/orderhistory/orderhistory';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/orderhistory.js';	define("subPages/shopping/orderhistory/orderhistory.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),r=getApp(),a=(require("../../../modules/server/fetch.js").fetch,require("../../../modules/store/preference-setting.js").preferenceSettingStore),o=require("../../../modules/store/theme-style.js").themeStyleStore,n=require("../../../modules/weui/weui.js"),s=require("../../../pages/components/payments/paymethodItems/payUtilFun.js").checkThirdOverAppPay,i=require("../../../utils/util.js"),d=require("../../../utils/utilDate.js"),u={},c=null;Page({mixins:[require("../../../modules/colorMixin.js")],data:{isLoading:!1,useNewState:!1,useNewStyle:!1,orders:null,isShowTabs:!1,tabs:[{name:"网店订单",id:"online"},{name:"门店订单",id:"offline"},{name:"其他订单",id:"moreList"}],activeIndex:0,activeOrderTypeId:"",orderTabType:0,orderState:null,showPayMethods:!1,industry:null,styleObject:0,openComment:!1,hasReward:!1,timeList:{},timer:null,pageIndex:0,size:10,lastCount:null,isLogin:!0,otherType:null,tabOptions:[{id:"recharge",name:"储值订单"},{id:"coupons",name:"卡券订单"},{id:"gifts",name:"礼品卡订单"}]},onLoad:function(e){var n=this;console.log("history onLoad"),{0:[],5:[]},u={};r.getMemberCenterStoreData((function(e){e&&n.setData({openComment:e.OpenComment,hasReward:e.CommentReward})})),r.getStoreInfo((function(s){n.openBusinessView(e),console.log(s);var d=i.checkUseNewOrderStyle(s.industry),u=o.get("isLuxuryStyle");u&&(r.getPagesStructureAll(["allcategory"]).then((function(e){var r=e.allcategory.widgets[1].find((function(e){return"服务方式"==e.name}));if(r){var a=[];r.template.peisong&&a.push(["网店配送",r.template.peisong]),r.template.ziqu&&a.push(["网店自取",r.template.ziqu]),a.forEach((function(e){n.setData(t({},"tabs["+n.data.tabs.findIndex((function(t){return e[0]==t.name}))+"].name",e[1]))}))}})),n.setData({tabs:[{name:"网店自取",id:"online2"},{name:"网店配送",id:"online0"},{name:"其他订单",id:"moreList"}],tabOptions:[{id:"offline",name:"门店订单"},{id:"recharge",name:"储值订单"},{id:"coupons",name:"卡券订单"},{id:"gifts",name:"礼品卡订单"}]})),n.setData({useNewState:s.IsAllowRequestRefund,activeOrderTypeId:n.data.tabs[0].id,activeIndex:0,luxuryStyleName:u?"page__luxury":"",isLuxuryStyle:u,useNewStyle:d,storeInfo:s,industry:s.industry,currencySymbol:r.getCurrencySymbol(),isLogin:r.globalData.isLogin,isShowTabs:"0"===a.get("showOfflineOrder")&&!i.isWholesaleIndustry()});var c,l=0;(e.state&&(l=e.state),e.activeType)&&(n.setData({activeIndex:e.activeType,activeOrderTypeId:(null===(c=n.data.tabs[e.activeType])||void 0===c?void 0:c.id)||n.data.activeOrderTypeId,isShowTabs:!e.hideTabs,hideStateTabs:1==e.activeType&&!n.data.isLogin}),n._isSelfOrder=!0);if(n.data.isLogin)n.getOrderByState(l);else{if(1==e.activeType)return n._isROrderUnLoggede=!0,void n.getUnLoggedOrder();var h=wx.getStorageSync("FASTORDERNOLISTS")||[];n.setData({orders:h.map((function(e){return e.ticketCreateDateTime=e.orderTime,e.totalQuantity=e.total,e.orderSource="ZIYING_MINIAPP",e}))})}}))},onShow:function(){this.data.orders&&(this._isROrderUnLoggede?this.getUnLoggedOrder():this.refreshList())},changeLuxuryStyleOrder:function(e){var t=this,r=this.data,a=r.isLuxuryStyle,o=r.activeIndex,n=r.firstActive,s=r.orderState;a&&0==o&&(void 0===e&&(e=n),this.setData({orders:null,firstActive:e},(function(r){var a=u[s].orders.filter((function(t){return e?0!=t.deliveryType:0==t.deliveryType}));t.setData({orders:a}),0!=a.length||t._runMoreOnce||(t._runMoreOnce=!0,t.getOrdersHandler(!0))})))},tabClick:function(e){var r=this,a=e.currentTarget.id,o=this.data,s=o.activeOrderTypeId;o.isLogin?n.isLoading()||a!=s&&"moreList"!=a&&this.setData(t(t({pageIndex:0,activeOrderTypeId:a,activeIndex:"offline"==a?1:0,otherType:null},"tabs["+(this.data.tabs.length-1)+"].name","其他订单"),"orders",null),(function(){r.getOrderByState(0,!0)})):this.neadLogin()},selectorChange:function(e){console.log(e);var r=e.detail.id,a="";switch(r){case"recharge":a="储值订单",this.getRechargeLogs();break;case"coupons":this.getCouponsLogs(),a="卡券订单";break;case"gifts":this.getCouponsLogs(!0),a="礼品卡订单";break;case"offline":a="门店订单",this.getOfflineOrders(this.data.orderState);break;default:a="其他订单"}r&&this.setData(t({orders:null,otherType:r,activeOrderTypeId:"moreList",activeIndex:"offline"==r?1:2},"tabs["+(this.data.tabs.length-1)+"].name",a))},getRechargeLogs:function(){var e=this;n.showLoading(),r.authRequest("wxapi/customeraccount/MoneyChangeLogs",{storeId:r.storeId()},(function(t){if(n.hideLoading(),t.successed&&t.logs){var r=t.logs.filter((function(e){return 1==e.changeTypeVlaue})).map((function(e){return e.channelTxt="门店充值",6!=e.channel&&7!=e.channel||(e.channelTxt="线上充值"),e.money=(e.money-0).toFixed(2),e.remark||(e.remark=""),e}));e.setData({orders:r})}else"未登录"!=t.err&&n.showError(t.err)}),(function(e){n.hideLoading(),n.showError(e.message)}),null)},goToRechargeDetails:function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/accountSubpages/pages/account/payDetail/payDetail",success:function(e){e.eventChannel.emit("info",t)}})},getCouponsLogs:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];n.showLoading();var a={onlyCompleteOrders:!0},o=d.formatDate(new Date,"/");a.toDate=o+" 23:59:59";var s=d.formatDate(d.addYears(o,-1),"/");a.fromDate=s+" 00:00:00",t&&(a.orderSource="ZIYING_MINIAPP_GIFTCARD"),r.authRequest("wxapi/OrderHistory/LoadCouponCardOrders",a,(function(t){if(n.hideLoading(),t.successed&&t.result){var r=t.result;r.forEach((function(t){t.ticketItems&&t.ticketItems.forEach((function(r){t.totalQuantity+=r.quantity,t.type=r.productTypeName,t.productTypeName=r.productTypeName,t.txtProUid=r.txtProUid,"美业休闲"===e.data.industry&&"次卡"==r.productTypeName&&(t.productTypeName="服务"),"艺培行业"!==e.data.industry&&"运动行业"!==e.data.industry||"次卡"!=r.productTypeName||(t.productTypeName="课程")}))})),e.setData({orders:r})}else"未登录"!=t.err&&n.showError(t.err)}),(function(e){n.hideLoading(),n.showError(e.message)}),null)},showTab:function(e){this.setData({isShowTabBar:e.detail})},setTabState:function(e){if(this.data.isLogin){if(!n.isLoading()){var t=e.currentTarget.dataset.index;t!=this.data.orderState&&(this.setData({pageIndex:0}),this.getOrderByState(t))}}else this.neadLogin()},getFromDate:function(){var e=d.formatDate(new Date,"/");return d.formatDate(d.addDays(d.addYears(e,-3),1),"/")},getUnLoggedOrder:function(t,a){var o=this,s=this.data.pageIndex;t?s++:s=0;var i={orderType:["online0","online2"].includes(this.data.activeOrderTypeId)?0:1,pageSize:this.data.size,pageIndex:s};r.authRequest("wxapi/orderhistory/LoadVisitorOrders",i,(function(r){if(r.successed){r.result||(r.result=[]);var i=r.result.map((function(t){t.isSelfOrder=!0;var r=JSON.stringify(t.ticketItems.map((function(e){return{ProductId:e.productId,ProductNum:e.quantity}})));return e(e({},t),{},{productJsonStr:r})}));if(a)return void a(i);o.setData({pageIndex:s,lastCount:i.length,orders:t?o.data.orders.concat(i):i})}else n.showError(r.message||r.Message)}),(function(e){n.hideLoading(),n.showError("网络错误，请稍候再试或联系客服。")}))},getOfflineOrders:function(t,a){var o=this,s="烘焙行业"==this.data.industry,i=this.data.pageIndex;a?i++:i=0;var u={orderState:t,includeAppoint:s,size:this.data.size,pageIndex:i},c=d.formatDate(new Date,"/");u.toDate=c,u.fromDate=this.getFromDate(),r.authRequest("wxapi/Order/OrderFromRShopHistoryByOrderState",u,(function(t){if(n.hideLoading(),t.successed){var r=[],s=[],d=t.orderHistorySummarys.map((function(t){if(3===t.orderType){var a=o.formateType3Order(t);return s.push(a),e({},a)}var n=JSON.stringify(t.ticketItems.map((function(e){return{ProductId:e.productId,ProductNum:e.quantity}})));return r.push(e(e({},t),{},{productJsonStr:n})),e(e({},t),{},{productJsonStr:n})}));o.setData({pageIndex:i,lastCount:d.length,normal:a?o.data.normal.concat(r):r,reserve:a?o.data.reserve.concat(s):s,orders:a?o.data.orders.concat(d):d}),o._isSelfOrder&&!a&&o.getUnLoggedOrder(!1,(function(e){var t=o.data.orders.concat(e),r=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return new Date(e.replace(/-/g,"/")).getTime()};t.sort((function(e,t){return r(t.ticketCreateDateTime||t.createdDateTime)-r(e.ticketCreateDateTime||e.createdDateTime)})),o.setData({orders:t})}))}else t.needLogin?o.neadLogin():n.showError(t.message||t.Message)}),(function(e){n.hideLoading(),n.showError("网络错误，请稍候再试或联系客服。")}))},getOrderByState:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,r=arguments.length>1?arguments[1]:void 0,a=arguments.length>2&&void 0!==arguments[2]&&arguments[2];new Promise((function(o,s){(t!=e.data.orderState||r)&&(e.setData({orderState:t}),20!=t&&21!=t?(n.showLoading(),e.setData({orderState:t}),e.data.activeOrderTypeId.indexOf("online")>=0?e.getOrdersHandler(!1,a):e.getOfflineOrders(t)):e.setData({orders:20==t?e.data.normal:e.data.reserve}))}))},getOrdersHandler:function(e){var t=this,a=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return new Promise((function(o,s){var i=t.data,c=i.size,l=i.orderState,h=function(){["online0","online2"].includes(t.data.activeOrderTypeId)?t.setData({orders:u[l].orders.filter((function(e){return"online0"!=t.data.activeOrderTypeId?0!=e.deliveryType:0==e.deliveryType}))}):t.setData({orders:u[l].orders})};if(console.log(!a,!e,u,l),!a&&!e&&u[l])return console.log(" normalCached[orderState].orders",u[l].orders),n.hideLoading(),void h();var g=!a&&u[l]||{pageIndex:0,lastCount:null,orders:[]},f=g.pageIndex,p=g.orders;e?f++:f=0;var y={orderState:l,incShipping:!0,pageIndex:f,size:c,refresh:a,incExchangeCoupon:!0};"10"==l&&(y.businessType=6);var m=d.formatDate(new Date,"/");y.toDate=m,y.fromDate=t.getFromDate(),y.incInvalidMarket=!0,console.log(y),r.authRequest("wxapi/OrderHistory/LoadOrders",y,(function(r){if(setTimeout((function(){n.hideLoading()}),1e3),r.successed){var a=r.result.filter((function(e){return(e.orderSource||30==e.businessType||1e3==e.businessType||40==e.businessType)&&(a=(t=e).orderSource,o=t.activityObj,!("ZIYING_MIAOSHA"==a&&1==(null==o||null===(r=o.seckillRule)||void 0===r?void 0:r.targetType)));var t,r,a,o}));u[l]={pageIndex:f,lastCount:r.result.length,orders:e?p.concat(a):a},console.log(u),console.log("normalCached[orderState].orders-2222222222",u[l].orders),h()}else r.needLogin?t.neadLogin():(s(),n.showError(r.message||r.Message))}),(function(e){s(),n.hideLoading(),n.showError("网络错误，请稍候再试或联系客服。")}))}))},formateType3Order:function(t){var r=e({},t);console.log(r);var a=0;r.ticketItems.forEach((function(e){e.totalAmount=e.originalTotalAmountDec,a+=e.quantity})),console.log(a),r.totalAmount=(r.totalAmount-0).toFixed(2),r.totalQuantity=a;var o=JSON.stringify(r.ticketItems.map((function(e){return{ProductId:e.productId,ProductNum:e.quantity}})));return e(e({},r),{},{productJsonStr:o,payTitle:1==r.state?"":r.state>=0?"待取货":"已取消"})},loginBack:function(){this.getOrderByState(0,!0)},neadLogin:function(){wx.navigateTo({url:"/accountSubpages/pages/account/login/login?callback=loginBack"})},goOrderHistory:function(){if(this.data.isLogin){var e=0==this.data.activeIndex?"n":"r";wx.navigateTo({url:"/subPages/shopping/orderhistory/orderByDate?type=".concat(e)})}else this.neadLogin()},getReceived:function(e){var t=e.detail,r=this,a="确认收货吗？";t.ticketItems.filter((function(e){if(void 0!==e.state&&0!==e.state&&2!==e.state)return e})).length>0&&(a="该订单存在有退款记录的宝贝，确认收货将关闭退款申请。 "),wx.showModal({content:a,success:function(e){e.confirm&&r.getReceivedHandler(t.orderNo,t.userId,t.openComment)}})},getReceivedHandler:function(e,t,a){var o=this;e?n.isLoading()||(n.showLoading(),r.authRequest("wxapi/order/ConfirmReceive",{orderNo:e,storeId:t||r.storeId()},(function(s){console.log(s),s.successed?(a&&o.setData({currentOrderNo:e,currentUserId:t||r.storeId(),showConfirm:!0}),o.refreshList()):n.showMessage(s.message||"确认收货失败，请稍后重试！")}),(function(e){n.showMessage("确认收货失败，请稍后重试！"),console.log(e)}),null,null,(function(){n.hideLoading()}))):n.showMessage("订单号错误！")},closeConfirm:function(e){this.setData({showConfirm:!1}),e.detail&&wx.navigateTo({url:"/accountSubpages/pages/account/commentCenter/details/details?orderno=".concat(this.data.currentOrderNo,"&userid=").concat(this.data.currentUserId)})},payMethodClose:function(){console.log("close"),this.setData({showPayMethods:!1})},continuePay:function(e){if(console.log("continuePay",e),this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus)wx.showToast({title:"已打烊",icon:"none",duration:5e3});else{var t=e.detail,r=t.orderno,a=t.price,o=t.userid,n=t.ispresell,s=t.item,i=t.businessType,d=t.isSeckill,u=[];if(n){if(s.notBeginRestPay)return;u=s.activityObj.presaleRule.paymethods?s.activityObj.presaleRule.paymethods.split(","):["7","17"]}s&&s.payInfos&&s.payInfos.length>0&&(u=s.payInfos),console.log(s),r&&a?this.setData({currentOrderNo:r,currentTotalAmount:a,currentUserId:o,currentPayInfos:u,showPayMethods:!0,currentState:n?s.needPay?"deposit":"rest":null,isPresell:n,isSeckill:d,businessType:i}):console.log("err: not orderno or price")}},payAgain:function(e){var t=this;if(this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus)wx.showToast({title:"已打烊",icon:"none",duration:5e3});else{var a=e.detail.payMethod,o="requestPayment";if(a){var i={},d="";if(this._orderType=1,this.data.isSeckill)i={businessType:11,orderNo:this.data.currentOrderNo,payMethod:a,specifyUserId:this.data.currentUserId,reOrder:!1},d="wxapi/seckill/payresult",this._orderType=4;else if(this.data.isPresell){if("deposit"==this.data.currentState){d="wxapi/presale/PayRecord";var u=this.data.orders.filter((function(e){return e.activityObj&&e.activityObj.uidTxt==t.data.currentOrderNo}))[0].activityObj,c=-1;u&&u.payRecords&&u.payRecords.reverse().some((function(e){return 0==e.payStatus&&(c=e.uidTxt,!0)})),i={uid:c,payMethod:a}}else d="wxapi/presale/PayRest",i={orderUid:this.data.currentOrderNo,payMethod:a};this._orderType=6}else d="wxapi/order/payresult",i={businessType:0,orderNo:this.data.currentOrderNo,payMethod:a,specifyUserId:this.data.currentUserId},-1234==a&&(o="requestOrderPayment");this.data.businessType&&(i.businessType=this.data.businessType,[29,35].includes(Number(i.businessType))&&(this._orderType=15)),e.detail.paymentName&&(i.paymentName=e.detail.paymentName),r.authRequest(d,i,(function(e){if(console.log(e),e.Success||e.successed){if(s(e,i.orderNo,"normal"))return;if(2==a)t.buryingPoint(2000922,[i.orderNo,t._orderType]),n.showMessage("支付成功").then((function(){t.payMethodClose(),t.refreshList(),t.data.isPresell&&"deposit"==t.data.currentState&&t.subscribeRestNotice(t.data.currentOrderNo)}));else if(e.Script||e.result){var r=e.Script||e.result;wx[o]({timeStamp:r.timeStamp,nonceStr:r.nonceStr,package:r.package,signType:r.signType,paySign:r.paySign,success:function(e){t.buryingPoint(2000922,[i.orderNo,t._orderType]),t.payMethodClose(),t.refreshList(),t.data.isPresell&&"deposit"==t.data.currentState&&t.subscribeRestNotice(t.data.currentOrderNo)},fail:function(e){console.log(e),"requestPayment:fail cancel"==e.errMsg?n.showError("支付已取消"):n.showError("支付失败")}})}}else n.showMessage(e.Message||e.message).then((function(){t.payMethodClose()}))}),(function(e){n.showError("获取支付方式错误")}))}}},subscribeRestNotice:function(e){r.sendSubscribeAuth("DT0266",(function(t,a){!1===t?(wx.showToast({title:"订阅消息通知失败",icon:"none"}),resolve()):"reject"===a?resolve():r.authRequest("wxapi/store/SubscribeActivityStartNotify",{activityType:5,activityUid:e},(function(e){console.log(e,"订阅成功"),resolve()}),(function(e){resolve()}))}))},refreshList:function(){var e=this;c||(n.showLoading(),c=setTimeout((function(){e.getOrderByState(e.data.orderState,!0,!0),c=null}),300))},buyAgain:function(e){var t=this,r=e.detail;this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus?wx.showToast({title:"已打烊",icon:"none",duration:5e3}):this.setData({currentOrderInfo:r},(function(){console.log(t.BuyAgainCom),t.BuyAgainCom.buyAgainMainHandler()}))},getMore:function(){console.log("getMore");var e=this.data,t=e.size,r=e.activeIndex,a=e.orderState,o=e.isLogin,s=e.lastCount;if(o){if(0!=r){if(s<t)return void console.log("没有更多了")}else if(u[a].lastCount<t)return void console.log("没有更多了");n.showLoading(),this.data.activeOrderTypeId.indexOf("online")>=0?this.getOrdersHandler(!0):this.getOfflineOrders(a,!0)}},onReady:function(){this.BuyAgainCom=this.selectComponent("#buyAgain")},backHome:function(){var e=wx.reLaunch?"reLaunch":"redirectTo";wx[e]({url:r.returnHomeUrl("nogoparent=1")})},onHide:function(){clearInterval(this.data.timer),this.setData({timer:null})},onUnload:function(){clearInterval(this.data.timer),this.setData({timer:null})},openBusinessView:function(e){try{var t=e.merchant_id,r=e.merchant_trade_no,a=(e.sub_merchant_id,e.transaction_id);wx.openBusinessView&&t&&r&&a&&wx.openBusinessView({businessType:"weappOrderConfirm",extraData:{merchant_id:t,merchant_trade_no:r,transaction_id:a},success:function(e){console.log("success res",e)},fail:function(e){console.log("fail res",e)},complete:function(e){console.log("complete res",e)}})}catch(e){console.log(e)}}}); 
 			}); 	require("subPages/shopping/orderhistory/orderhistory.js");
 		__wxRoute = 'subPages/shopping/orderhistory/order';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/order.js';	define("subPages/shopping/orderhistory/order.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/defineProperty"),r=getApp(),o=require("../../../modules/weui/weui.js"),i=(require("../../../modules/services/cartService.js").initCartService(),require("../../../utils/util.js")),n=require("../../../utils/utilDate.js"),s=(require("../../../utils/wxqrcode.js"),require("./component/orderFunc.js").default),d=require("../../../pages/components/payments/paymethodItems/payUtilFun.js").checkThirdOverAppPay,l=require("../../../modules/behavior/store.js").themeStyleStoreBehavior,u=require("../../../modules/server/fetch.js").fetch,c=require("../../../modules/store/store-Info.js"),p=c.storeInfoStore,m=c.isTableMode,h=require("../../../modules/store/preference-setting.js").getWaitPayMinutes,g=null,f=!1;Page({mixins:[require("../../../modules/colorMixin.js"),require("../../../pages/components/floatingWindow/floatingMixin.js")],behaviors:[l],data:{daySeq:"",order:{originalTotalAmount:0,totalAmount:0},storeInfo:{},isPayMentGo:!1,isThirdPartyPayMethod:!1,showPayMethods:!1,qrCodeUrl:"",industry:null,cutDownTime:"00:00",timer:null,noInitCutDown:!1,showContcat:!1,scale:-1,isExpress:!1,mapScale:16,isShowControl:!1,isVirtualProductOrder:!1,openComment:!1,hasReward:!1,showAi:!1,showInvoiceApplication:0,triggeredLazyLoadNum:50,pageIndex:0},onLoad:function(e){var t=this;wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),console.log(e),f=!0,r.getGlobalByKey("_ucsServerBaseKey")&&this.setData({showContcat:!0}),r.getMiniappSetting((function(e){console.log("res-99999999999",e),t.setData({showInvoiceApplication:e._showInvoiceApplication})})),r.getMemberCenterStoreData((function(e){e&&t.setData({openComment:e.OpenComment,hasReward:e.CommentReward})})),wx.hideHomeButton&&wx.hideHomeButton();var a=e.orderno,o=e.isPayMent,n=e.type,s=e.time,d=e.apptUid,l=e.isSelfOrder;if(this.setData({currencySymbol:r.getCurrencySymbol(),isShowControl:-1!=r.getSystemInfo().system.indexOf("iOS"),orderNo:a,type:n,time:s,apptUid:d,isPresell:e.isPresell,orderUid:e.orderUid,contactSessionFrom:JSON.stringify({storeId:r.storeId()})}),l)return this.setData({order:this.formatSelfOrder(wx.getStorageSync("apptOrder"))}),void console.log("order",this.data.order);if(d){var u=wx.getStorageSync("apptOrder");this.setData({order:this.formateApptOrder(u)},(function(){u.pickupStoreId!=u.storeId&&r.authRequest("wxapi/store/GetStoreDataFast",{autoSelect:!1,includeLatLon:!1,includePointRule:!1,storeId:u.pickupStoreId},(function(e){var a=t.data.order;a.storeAddress=e.result.address,a.company=e.result.storeName,a.storeTel=e.result.tel,t.setData({order:a})}))}))}else{if(o&&this.setData({isPayMentGo:!0}),this.initMoveble(),!a){var c=wx.getStorageSync("FASTORDERNO")||{};return a=c.orderNo,void this.setData({isShowPageNull:!0})}r.getPayInfo((function(e){e.EnableThirdPartyPayMethod&&t.setData({isThirdPartyPayMethod:!0})})),r.getStoreInfo((function(e){var r=i.checkUseNewOrderStyle(e.industry);t.setData({useNewState:e.IsAllowRequestRefund,useNewStyle:r,industry:e.industry,isWholesaleIndustry:i.isWholesaleIndustry(),daySeqName:["餐饮行业","茶饮行业","烘焙行业"].indexOf(e.industry)>=0?"取餐号":"取货号"}),t.freshOrdersInfo(n,a,s)})),r.getMiniappSetting((function(e){1==e._showAiSnapshot&&t.setData({showAi:!0})}))}},onShow:function(){wx.hideHomeButton&&wx.hideHomeButton(),console.log(this.data.storeInfo,this.data.storeInfo.storeUserId,r.storeId()),r.isHeadquarters()||!this.data.storeInfo.storeUserId||this.data.storeInfo.storeUserId==r.storeId()?f||this.freshOrdersInfo(this.data.type,this.data.orderNo,this.data.time):wx.redirectTo({url:"/subPages/shopping/orderhistory/order?orderno="+this.data.orderNo})},isExpressFn:function(){console.log("isExpressFn"),this.setData({isExpress:!0})},toInvoice:function(e){var t=e.currentTarget.dataset,a=t.orderno,o=t.invoicedtimes;o&&o>0?r.authRequest("wxapi/Invoice/QueryInvoice",{webOrderNo:a},(function(e){if(console.log("res",e),e.successed){var t=e.result.downloadUrl;if(!e.result.downloadUrl)return void wx.showModal({showCancel:!1,content:"单据还未生成，请稍后再试"});if(/.pdf$/.test(e.result.downloadUrl))return void wx.showModal({showCancel:!0,content:"开票完成，请前往邮箱 或点击 确定 查看",cancelText:"取消",confirmText:"确定",success:function(){wx.downloadFile({url:t,success:function(e){console.log("__res",e);var t=e.filePath?e.filePath:e.tempFilePath;console.log("_url",t,t.split(".")[t.split(".").length-1]),200==e.statusCode&&wx.openDocument({filePath:t,fileType:t.split(".")[t.split(".").length-1],complete:function(e){console.log("a",e)},fail:function(e){console.log("b",e)},success:function(e){console.log("c",e)}})}})}});wx.showModal({showCancel:!1,content:"开票完成，请前往邮箱查看",confirmText:"确定"})}})):wx.navigateTo({url:"/pages/order/invoice/index?orderno=".concat(a)})},onHide:function(){f=!1},onUnload:function(){this.data.timer&&clearInterval(this.data.timer)},onReady:function(){this.BuyAgainCom=this.selectComponent("#buyAgain")},getApptOrderQrcode:function(e){var t=this;r.authRequest("wxapi/Appointment/ApptVerifyCode",{id:e},(function(e){e.result&&t.setData({qrcodeStr:e.result})}))},formatSelfOrder:function(e){var t;return e.storeAddress=p.get("address"),e.company=p.get("storeName"),e.storeTel=p.get("tel"),e.tableName=e.restaurantTableName,null===(t=e.ticketItems)||void 0===t||t.forEach((function(e){var t;"NullCodeProduct"==e.productBarcode&&(e.productBarcode=""),e.quantity=e.productQuantity,e.sellPrice=e.productSellPrice;var a=r.doAttrs(e);null===(t=e.ticketItemAttributes)||void 0===t||t.map((function(e){a.push(e.attributeName),Number(e.attributeValue)})),e.attributeStr=a})),e},formateApptOrder:function(e){return console.log(e),e.orderId&&0==e.state&&this.getApptOrderQrcode(e.orderId),e.storeTel=e.companyTel,e.name=e.pickerName,e.tel=e.pickerTel,1==e.deliveryType&&(e.reservationTime=e.pickerTime),2===e.deliveryType&&(e.deliveryType=0,e.deliveryTime=e.pickerTime),e.orderNo=e.apptUid,e.paymentMethodTxt="门店预付",e},cutDown:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:15;console.log("cutDown");var i=getCurrentPages();if(i[i.length-1].route==this.route){if(e){var n=/-|\./g,s=t?+new Date(e.replace(n,"/")):+new Date(e.replace(n,"/"))+60*r*1e3,d=+new Date,l=s-d;if(l>0){this.setData({noInitCutDown:!0});var u=Math.floor(l/6e4);l-=6e4*u;var c=Math.floor(l/1e3);u<10&&(u="0"+u),c<10&&(c="0"+c),this.setData({cutDownTime:"".concat(u,":").concat(c)})}else{if(this.data.timer&&clearInterval(this.data.timer),this.data.isPresell&&t){var p="order.notBeginRestPay";return void this.setData(a({},p,!1))}this.data.noInitCutDown&&o.showMessage("订单超时未支付，请重新下单").then((function(){wx.redirectTo({url:"/subPages/shopping/orderhistory/orderhistory"})}))}}}else this.data.timer&&clearInterval(this.data.timer)},freshOrdersInfo:function(a){var i=this,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.data.order.orderNo,s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";if(this.setData({type:a||0,orderNo:n}),o.showLoading(),1==a)r.authRequest("wxapi/order/OrderFromRDetails",{storeId:r.storeId(),orderNumber:n,specDate:s.split(" ")[0]},(function(e){if(o.hideLoading(),e.successed){var t=e.orderSummary;t.payTitle="交易完成",t.payDetail="感谢您对本店的支持，欢迎再次光临",t.canCancel=!1,t.needPay=!1,t.buyAgain=!0,m(1)&&(t.buyAgain=!1),t.state=4,t.reduction=r.formatFloat(t.originalTotalAmount-t.totalAmount,2),t.reduction<0&&(t.reduction=0,t.originalTotalAmount=t.totalAmount),t.ticketItems.map((function(e){var t=Number(e.sellPrice),a=Number(e.totalAmount),o=0,i=r.doAttrs(e);e.ticketItemAttributes&&e.ticketItemAttributes.map((function(e){i.push(e.attributeName),o+=Number(e.attributeValue)}));var n=a/e.quantity,s=t+o;s>n&&(e.originalPrice=Number(s.toFixed(2)),e.sellPrice=n),e.attributeStr=i.join("、")})),t.paymentMethodTxt=t.paymentMethod,t.storeAddress=e.orderSummary.storeAddress||e.storeInfo.address,t.company=e.orderSummary.company,t.orderNo=t.sn;var a=t.ticketItems,n=a.length>i.data.triggeredLazyLoadNum;n?(i._itemsCache=a,i.saveCartItems()):i.setData({ticketItems:a}),i.setData({order:t,storeInfo:e.storeInfo,needLazyLoad:n})}else o.showError(e.message)}));else{var d={storeId:r.isHeadquarters()?r.parentModelUser():r.storeId(),orderNumber:n,incRefund:!!this.data.useNewState,incComment:!0,incItemDiscount:!0,incWeight:"生鲜称重"===this.data.industry};r.authRequest("wxapi/order/OrderDetails",d,(function(a){if(o.hideLoading(),a.successed){var n,s=a.orderSummary,d=a.storeInfo;d.Latitude=a.orderSummary.latitude,d.Longitude=a.orderSummary.longitude;var l=!1,u=!1,c=!1,p=!1,g=!0,f=!1,y="",v="",I=!1,w=s.paymentMethod,T=!1,S=!1,P=0,b=i.data,N=b.useNewState,D=b.useNewStyle;if("货到付款"==s.paymentMethod)1==s.state||8==s.state?0===s.deliveryType?(y="待配送",v="等待商家配送",f=!0):y="待自提":2==s.state?0===s.deliveryType&&(y="配送中",v="商家配送中"):3==s.state?(y="交易取消",v="感谢您对本店的支持，欢迎再次光临"):4==s.state&&(y="交易完成",v="感谢您对本店的支持，欢迎再次光临");else if(1==s.isOnlinePaymentCompleted||i.data.isPresell){y="买家已付款",D&&(c=!0,S="餐饮行业"==i.data.industry&&N&&(s.ticketItems||[]).every((function(e){return 5==e.refundState||void 0===e.refundState}))),1==s.state?(y=D?"待发货":"待接单",v="等待商家接单",0===s.deliveryType&&(f=!0)):5==s.state?(y=D?"待发货":"已接单",v="商家已接单",0===s.deliveryType&&(f=!0)):8==s.state?0==s.deliveryType?s.shipmentInfos&&s.shipmentInfos.length>0?(y=D?"待收货":"配送中",v="商家配送中"):(y=D?"待发货":"待配送",v="您已付款，等待商家配送",f=!0):(y=D?"待发货":"已接单",v="商家已接单"):2==s.state?(D&&(u=!0),0==s.deliveryType?(y=D?"待收货":"配送中",v="商家配送中"):y=D?"待收货":"请取餐"):3==s.state?(c=!1,S=!1,y="交易关闭",v="感谢您对本店的支持，欢迎再次光临"):4==s.state?(D?(u=!0,c=!0,y="待收货",v="商家已发货，等待收货中"):(y="交易完成",v="感谢您对本店的支持，欢迎再次光临"),2==s.deliveryType&&(y="交易完成",v="感谢您对本店的支持，欢迎再次光临")):void 0===s.state&&0===s.deliveryType&&(f=!0);var x=(s.ticketItems||[]).every((function(e){return 2==e.state&&e.refundedQuantity==e.quantity}));3!=s.state&&(s.isReceived||x)&&(c=!1,S=!1,u=!1,y="交易完成",v="感谢您对本店的支持，欢迎再次光临",s.isReceived=1)}else if(3==s.state)y="交易关闭",v="感谢您对本店的支持，欢迎再次光临",p=!1,g=!1,l=!1;else if(y="等待付款",p=!0,g=!1,l=!0,0===s.deliveryType&&(f=!0),!i.data.isWholesaleIndustry){var A=h()||15;v="请在".concat(A,"分钟内完成支付，超时将自动取消"),i.data.timer&&clearInterval(i.data.timer),i.setData({timer:setInterval((function(){i.cutDown(a.orderSummary.ticketCreateDateTime,!1,A)}),1e3)})}s.orderReserveInfo&&(l=s.orderReserveInfo.canCancel,S=S&&l,c=l),s.deliveryTime&&s.reservationOrDeliveryTimeEnd&&(s.deliveryTime=s.deliveryTime.substring(0,16)+"~"+s.reservationOrDeliveryTimeEnd.substring(0,16).split(" ")[1]);var C=0,M=0;if(s.payInfos&&s.payInfos.length>0?(w=t(new Set(s.payInfos.filter((function(e){return![-5009].includes(e.paymentMethodCode)})).map((function(e){var t=e.paymentMethod;return-2003==e.paymentMethodCode&&(t="补贴金"+i.data.currencySymbol+Number(e.payAmount)),6==e.paymentMethodCode&&(t="当面支付"),t})))).join("、"),I=s.payInfos.some((function(e){return 4==e.paymentMethodCode}))):"ShopCard"==w&&(w="购物卡"),s.ticketItems.map((function(e){var t=r.doAttrs(e);e.cusTel&&e.cusUidTxt&&(T=!0),e.ticketItemAttributes&&e.ticketItemAttributes.map((function(e){t.push(e.attributeName)})),e.originalPriceNum=Number(e.originalPrice),I&&e.comment&&e.comment.indexOf("次卡消费")>=0&&(e.comment=e.comment.replace("次卡消费",""),e.passcardTxt="备注：次卡消费",console.log(Number(e.sellPrice)*e.quantity),C+=Number(e.sellPrice)*e.quantity,e.totalAmount=e.originalPrice,M+=e.quantity),e.attributeStr=t.join("、"),e.originalTotalAmount&&(e.originalPrice=(e.originalTotalAmount/e.quantity).toFixed(2),e.sellPrice=(e.totalAmount/e.quantity).toFixed(2)),e.weightRefundRequestItem&&(e.weightRefundTip="因称重误差 ".concat(e.weightRefundRequestItem.RefundQuantity,"g  已退款").concat(i.data.currencySymbol+e.weightRefundRequestItem.RefundTotalAmount))})),s.passcardCont=M,(P=r.formatFloat(s.originalTotalAmount-s.totalAmount,2))<0&&(P=0,s.originalTotalAmount=s.totalAmount),s.totalAmount=r.formatFloat(Number(s.totalAmount)-C,2),s.concessions=[],0==s.deliveryType&&s.shippingFee&&s.concessions.push({name:"配送费",price:s.shippingFee,symbol:""}),s.packageFee>0&&s.concessions.push({name:"打包费",price:s.packageFee,symbol:""}),s.discountInfo){var O=JSON.parse(s.discountInfo);console.log("discountInfo",O),O.discountDetails.map((function(e){(e.IsOpenPromotionCoupon||24==e.ActivityType)&&s.concessions.push({name:e.ActivityName,price:e.DiscountAmount,symbol:"-"})}))}else s.reduction>0&&s.concessions.push({name:"优惠抵扣",price:s.reduction,symbol:"-"});var R={};if(s.shipmentInfos&&s.shipmentInfos.length>0){var L={YTO:"圆通速递",ZTO:"中通快递",EMS:"邮政速递",SF:"顺丰速运",STO:"申通快递",YUNDA:"韵达快递",DB:"德邦快递",BEST:"百世快递",TTK:"天天快递",HUAYU:"华宇物流",OTHER:"其它"};s.shipmentName=s.shipmentInfos.map((function(e){return L[e.carrierId]})).join(","),s.shipmentInfos.forEach((function(t){if(R[t.trackingNo]){R[t.trackingNo].orderItemIds.push(t.orderItemId)}else{var a=e({},t);a.orderItemIds=[],a.orderItemIds.push(t.orderItemId),R[t.trackingNo]=e({},a)}})),s.ticketItems.forEach((function(e){for(var t in R)if(R.hasOwnProperty(t)){var a=R[t];a.orderItemIds.indexOf(e.ticketItemId)>=0&&(a.products||(a.products=[]),a.products.push(e))}}))}var q=[];for(var k in R)if(R.hasOwnProperty(k)){var U=R[k];q.push(U)}var B=null===(n=s.payInfos)||void 0===n?void 0:n.find((function(e){return-5009==e.paymentMethodCode}));B&&!i._minusMeiturnCouponDone&&(i._minusMeiturnCouponDone=!0,s.totalAmount=r.formatFloat(s.totalAmount-B.payAmount),s.totalAmount=s.totalAmount<0?0:s.totalAmount,s.concessions.push({name:B.paymentMethod,price:B.payAmount,symbol:"-"})),m(1)&&(g=!1),(!["服装鞋帽","母婴行业"].includes(i.data.industry)||1==r.getGlobalByKey("_isHeadMode")||r.isHeadquarters()||i.data.storeInfo.byZone)&&(f=!1),(s=Object.assign(s,{canChange:f,canRefund:c,canReceipt:u,canCancel:l,reduction:P,needPay:p,isCoopCartOrder:T,buyAgain:g,payTitle:y,payDetail:v,paymentMethodTxt:w,shipInfosArr:q,canRefundWholeOrder:S})).showDaySeq=(null==s.state||1==s.state&&("ZIYING_MINIAPP"==s.orderSource||"ZIYING_MIAOSHA"==s.orderSource)||2==s.state||8==s.state||4==s.state)&&0!=s.deliveryType&&15!=s.kdsState&&16!=s.kdsState||s.apptUid,s.restaurantTableName&&s.daySeq!=s.restaurantTableName&&(s.restaurantAreaName||s.restaurantTableName)&&(s.hideQrcode=!0,s.tableName=[s.restaurantAreaName,s.restaurantTableName].filter((function(e){return!!e})).join("."));var E=s.ticketItems,F=E.length>i.data.triggeredLazyLoadNum;F?(i._itemsCache=E,i.saveCartItems()):i.setData({ticketItems:E}),i.setData({daySeq:a.orderSummary.daySeq,isVirtualProductOrder:a.isVirtualProductOrder||!1,needLazyLoad:F,order:s,storeInfo:d,qrcodeStr:1==s.isOnlinePaymentCompleted&&a.orderSummary.orderNo?a.orderSummary.orderNo:null,isShowVirtualProductPickUpCode:"艺培行业"!==i.data.industry||!a.isVirtualProductOrderWithParent}),i.loadDispatchInfo(i.data.order,(function(){i.data.isPresell&&i.getPresellData(i.data.order)}))}else o.showError(a.message)}),(function(e){o.hideLoading(),o.showError("网络错误，请稍候再试或联系客服。")}))}},getPresellData:function(t){var i=this;console.log(t),r.authRequest("wxapi/presale/OrderDetails",{orderUid:this.data.orderUid},(function(r){if(o.hideLoading(),r.successed){var s,d,l=r.result;if(1==l.status&&l.restPayEndTime&&0!=l.restAmount&&+new Date(l.restPayEndTime.replace(/\-/g,"/"))>+new Date&&(l.readyRestPay=!0,+new Date(l.restPayBeginTime.replace(/\-/g,"/"))>+new Date&&(l.notBeginRestPay=!0,i.data.timer&&clearInterval(i.data.timer),i.setData({timer:setInterval((function(){i.cutDown(l.restPayBeginTime,!0)}),1e3)}))),0==l.status)l.needPay=!0,l.payDetail="请在".concat((null===(s=l.presaleRule)||void 0===s?void 0:s.autoCancelTime)||15,"分钟内完成支付，超时将自动取消"),i.data.timer&&clearInterval(i.data.timer),i.setData({timer:setInterval((function(){i.cutDown(l.createDatetime,!1,l.presaleRule.autoCancelTime)}),1e3)});if(l.presaleRule.paymethods)l.payInfos=null===(d=l.presaleRule.paymethods)||void 0===d?void 0:d.split(",");else l.payInfos=["7","17"];if(l.buyAgain=!1,l.sendTime="".concat(n.formatDate(n.addDays(l.restPayBeginTime.replace(/\-/g,"/"),l.presaleRule.deliveryDay)).replace(/\-/g,"."),"~").concat(n.formatDate(n.addDays(l.restPayEndTime.replace(/\-/g,"/"),l.presaleRule.deliveryDay)).replace(/\-/g,".")),l.restPayBeginTime=l.restPayBeginTime.replace(/\-/g,"."),l.isOnlinePreSalePaymentCompleted=1==l.status||2==l.status||4==l.status,0!=l.restAmount&&2!=l.status&&4!=l.status&&(l.payDetail="等待支付尾款"),2==l.deliveryType&&l.writeOffBeginTime&&l.writeOffEndTime?l.sendTimeTip="".concat(l.writeOffBeginTime.substr(0,10),"~").concat(l.writeOffEndTime.substr(0,10),"到店取货"):l.deliveryBeginTime&&l.deliveryEndTime&&(l.sendTimeTip="".concat(l.deliveryBeginTime.substr(0,10),"~").concat(l.deliveryEndTime.substr(0,10),"内发货")),null==l.sendTimeTip){var u=i;require.async("../../../marketingSubpages/pages/presell/presellFn.js").then((function(e){var t=e.getGroupWayTip(l.presaleRule);console.log("sendTimeTip",t),u.setData(a({},"order.sendTimeTip",t[2==l.deliveryType?"2":"3"]))})).catch((function(e){var t=e.mod,a=e.errMsg;console.error("path: ".concat(t,", ").concat(a))}))}i.setData({order:e(e({},t),l)}),console.log(i.data.order)}else o.showError(r.message)}),(function(e){o.hideLoading(),o.showError("网络错误，请稍候再试或联系客服。")}))},goCoopOrder:function(){var e=this.data.order.orderNo;wx.navigateTo({url:"/marketingSubpages/pages/addOnItem/order/orderDetails?orderno=".concat(e)})},toProductDetails:function(e){var t=e.currentTarget.dataset,a=t.proid,r=t.storeid;a?s(a,r,!0):wx.showToast({title:"商品暂不可购买",icon:"none"})},requestRefund:function(e){r.buryingPoint(2000910,1);var t=e.target.dataset.index,a=this.data.order,o=[a.ticketItems[t]],i=[],n=a.payInfos.filter((function(e){return e.payAmount>0}));n.length>1?(o=a.ticketItems,i=[]):i=a.ticketItems.filter((function(e){if(5==e.refundState||void 0===e.refundState)return e}));var s={order:a,selectGoods:o,canSelectGoods:i,multiPaymethods:n.length>1};try{wx.setStorageSync("refundStorage",s),wx.navigateTo({url:"/accountSubpages/pages/account/afterSale/application/index?orderno="+a.orderNo})}catch(e){console.log(e)}},refundDetails:function(e){var t=e.target.dataset.id,a=this.data.order.ticketItems.filter((function(e){if(e.refundRequestId==t)return e}));if(a.length>0){wx.setStorageSync("refundLisById",a);var o="/accountSubpages/pages/account/afterSale/result/index?id="+t+"&orderno="+this.data.orderNo+"&orderid="+this.data.order.orderId;this.data.order.storeId!=r.storeId()&&(o+="&temporaryid="+this.data.order.storeId),wx.navigateTo({url:o})}},getReceived:function(e){var t=this.data.order,a=this,r="确认收货吗？";t.ticketItems.filter((function(e){if(void 0!==e.refundState&&5!==e.refundState&&3!==e.refundState)return e})).length>0&&(r="该订单存在有退款记录的宝贝，确认收货将关闭退款申请。 "),wx.showModal({content:r,success:function(e){e.confirm&&a.getReceivedHandler(t.orderNo,t.userId)}})},getReceivedHandler:function(e,t){var a=this;e?o.isLoading()||(o.showLoading(),r.authRequest("wxapi/order/ConfirmReceive",{orderNo:e,storeId:t||r.storeId()},(function(e){console.log(e),e.successed?(a.freshOrdersInfo(a.data.type,a.data.orderNo,a.data.time),a.data.openComment&&a.setData({showConfirm:!0})):o.showMessage(e.message||"确认收货失败，请稍后重试！")}),(function(e){o.showMessage("确认收货失败，请稍后重试！"),console.log(e)}),null,null,(function(){o.hideLoading()}))):o.showMessage("订单号错误！")},closeConfirm:function(e){this.setData({showConfirm:!1}),e.detail&&wx.navigateTo({url:"/accountSubpages/pages/account/commentCenter/details/details?orderno=".concat(this.data.orderNo,"&userid=").concat(this.data.order.userId)})},cancelOrder:function(e){var t=this;console.log(e);var a=e.currentTarget.dataset,r=a.orderno,i=a.purchaseuid,n={orderNo:r,purchaseOrderUid:i};wx.showModal({title:"提示",content:"确认取消该订单？",success:function(e){e.confirm?(console.log("用户点击确定"),t.cancelOrderHandler(n).then((function(){t.freshOrdersInfo(t.data.type,r),o.showError("订单已取消！")})).catch((function(e){o.showError(e.message||"取消订单失败，请稍后重试！")}))):e.cancel&&console.log("用户点击取消")}})},cancelOrderHandler:function(e){var t=this;return new Promise((function(a,o){var i={ZIYING_MIAOSHA:4}[t.data.order.orderSource]||1,n="wxapi/Order/CancelProductOrder";e.purchaseOrderUid&&null!=e.purchaseOrderUid&&""!=e.purchaseOrderUid&&(n="wxapi/GroupPurchase/CancelPurchaseOrder",i=3),r.authRequest(n,e,(function(r){r.successed?(a(),t.buryingPoint(2000928,[e.orderNo,i])):o(r)}),(function(e){console.log(e),o(e)}))}))},loadDispatchInfo:function(e,t){var a=this;r.authRequest("wxapi/order/QueryTransporterRealTimePosition",{orderNo:e.orderNo},(function(r){if(r.result.logisticsorder){var o="",i=r.result.transporterRealTimePosition,n=r.result.logisticsorder,s=n.logisticsorderdistributioninfos;if(e.selfManaging=!1,"DADA"==n.logisticsPlatform?(o="达达",e.avater="https://imgw.pospal.cn/we/mini/image/icons/DADA.svg"):"FengNiao"==n.logisticsPlatform?(o="蜂鸟",e.avater="https://imgw.pospal.cn/we/mini/image/icons/FengNiao.svg"):"KFW"==n.logisticsPlatform?(o="快服务",e.avater="https://imgw.pospal.cn/we/mini/image/icons/KFW-logo.png"):"ShunFeng"==n.logisticsPlatform&&(o="顺丰",e.avater="https://imgw.pospal.cn/we/mini/image/icons/shunfeng.svg"),e.logisticsPlatform=o,i&&i.name?e.transporterRealTimePosition={name:i.name,tel:i.tel,latitude:i.latitude,longitude:i.longitude}:e.transporterRealTimePosition={name:s[s.length-1].deliverName,tel:s[s.length-1].deliverTel},1!=n.status||100!=n.status){e.hasMap=!0,e.transporterRealTimePosition={name:i.name||s[s.length-1].deliverName,tel:i.tel||s[s.length-1].deliverTel,latitude:i.latitude,longitude:i.longitude};var d={x:i.latitude,y:i.longitude},l={x:n.receiverLat,y:n.receiverLng};5==n.status?(e.dispatchStatus="".concat(o,"已接单"),l=Object.assign(l,{x:a.data.storeInfo.Latitude,y:a.data.storeInfo.Longitude})):6==n.status?e.dispatchStatus="".concat(o,"已到店"):10==n.status?e.dispatchStatus="".concat(o,"已取货"):e.dispatchStatus="".concat(o,"配送中"),e.markers=[{id:0,iconPath:"https://imgw.pospal.cn/we/mini/image/icons/seller.png",latitude:a.data.storeInfo.Latitude,longitude:a.data.storeInfo.Longitude,width:20,height:27},{id:1,iconPath:"https://imgw.pospal.cn/we/mini/image/icons/dispatch.png",latitude:i.latitude,longitude:i.longitude,rotate:a.angle(d,l),callout:{content:"距离你".concat(n.distanceInKm,"km"),bgColor:"#ffffff",padding:10,textAlign:"center",display:"ALWAYS"},width:53,height:77},{id:2,iconPath:"https://imgw.pospal.cn/we/mini/image/icons/receiver.png",latitude:n.receiverLat,longitude:n.receiverLng,width:20,height:27}],e.includePoints=[{latitude:a.data.storeInfo.Latitude,longitude:a.data.storeInfo.Longitude},{latitude:i.latitude,longitude:i.longitude},{latitude:n.receiverLat,longitude:n.receiverLng}],e.centerPoint=a.getCenterPoint(e.includePoints)}else 100==n.status?(e.hasMap=!1,e.dispatchStatus="".concat(o,"配送完成")):(e.hasMap=!0,e.dispatchStatus="等待商家接单",e.transporterRealTimePosition={name:s[s.length-1].deliverName,tel:s[s.length-1].deliverTel,latitude:(a.data.storeInfo.Latitude+n.receiverLat)/2,longitude:(a.data.storeInfo.Longitude+n.receiverLng)/2},e.markers=[{id:0,iconPath:"https://imgw.pospal.cn/we/mini/image/icons/seller.png",latitude:a.data.storeInfo.Latitude,longitude:a.data.storeInfo.Longitude,width:20,height:27},{id:2,iconPath:"https://imgw.pospal.cn/we/mini/image/icons/receiver.png",latitude:n.receiverLat,longitude:n.receiverLng,width:20,height:27}],e.includePoints=[{latitude:a.data.storeInfo.Latitude,longitude:a.data.storeInfo.Longitude},{latitude:n.receiverLat,longitude:n.receiverLng}],e.centerPoint=a.getCenterPoint(e.includePoints))}else e.hasMap=!1,e.selfManaging=!0,e.avater=a.data.storeInfo.logoUrl||"https://imgw.pospal.cn/we/mini/image/icons/new_default_store_logo.png",e.logisticsPlatform="商家自配送",1!=e.state&&e.state?2==e.state?e.dispatchStatus="商家配送中":8==e.state?e.dispatchStatus="商家已接单":3!=e.state&&4!=e.state||(e.dispatchStatus="商品已送达"):e.dispatchStatus="等待商家接单";console.log("order",e),a.setData({order:e},(function(){g=wx.createMapContext("map"),t&&"function"==typeof t&&t()}))}),(function(e){console.log(e)}))},angle:function(e,t){var a=t.x-e.x,r=t.y-e.y;return a<0&&r<0?270-360*Math.atan(r/a)/(2*Math.PI):a>0&&r>0?90-360*Math.atan(r/a)/(2*Math.PI):a>0&&r<0?360*Math.atan(r/a)/(2*Math.PI)+90:a<0&&r>0?-360*Math.atan(r/a)/(2*Math.PI)+90:0==a&&0!=r?r>0?0:180:0==r&&0!=a?a>0?90:-90:0},getCenterPoint:function(e){var t=e.length,a=0,r=0;return e.map((function(e){a+=e.latitude*Math.PI/180,r+=e.longitude*Math.PI/180})),r/=t,{latitude:180*(a/=t)/Math.PI,longitude:180*r/Math.PI}},mapRegionChange:function(e){var t=this;"end"==e.type&&(null!=g?g.getScale({success:function(e){var a=e.scale;t.setData({mapScale:a})}}):g=wx.createMapContext("map"))},mapScaleControl:function(e){var t=e.target.dataset.type,a=this.data.mapScale;"+"==t?this.setData({scale:a+1}):this.setData({scale:a-1})},continuePay:function(){if(this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus)wx.showToast({title:"已打烊",icon:"none",duration:5e3});else{if(this.data.isPresell){if(this.data.order.notBeginRestPay)return;this.setData({currentState:this.data.order.needPay?"deposit":"rest"})}"ZIYING_MIAOSHA"==this.data.order.orderSource&&this.setData({isSeckill:!0}),this.setData({showPayMethods:!0})}},payMethodClose:function(){console.log("close"),this.setData({showPayMethods:!1})},payAgain:function(e){var t=this;if(this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus)wx.showToast({title:"已打烊",icon:"none",duration:5e3});else{var a=this,i=e.detail.payMethod,n="requestPayment";if(i){var s={},l="";this._orderType=1,this.data.isSeckill?(l="wxapi/seckill/payresult",s={businessType:11,orderNo:this.data.order.orderNo,payMethod:i,specifyUserId:this.data.order.userId,reOrder:!1},this._orderType=4):this.data.isPresell?(this._orderType=6,"deposit"==this.data.currentState?(l="wxapi/presale/PayRecord",s={uid:this.data.order.payRecords[0].uidTxt,payMethod:i}):(l="wxapi/presale/PayRest",s={orderUid:this.data.orderUid,payMethod:i})):(l="wxapi/order/payresult",s={businessType:0,orderNo:this.data.order.orderNo,payMethod:i,specifyUserId:this.data.order.userId},-1234==i&&(n="requestOrderPayment")),e.detail.paymentName&&(s.paymentName=e.detail.paymentName),r.authRequest(l,s,(function(e){if(console.log(e),e.Success||e.successed){if(d(e,s.orderNo,"normal"))return;if(2==i)o.showMessage("支付成功").then((function(){a.payMethodClose();var e=getCurrentPages(),r=e[e.length-2];r&&r.getOrderByState&&r.getOrderByState(r.data.state,!0,!0),a.freshOrdersInfo(a.data.type,a.data.orderNo),t.data.isPresell&&"deposit"==t.data.currentState&&t.subscribeRestNotice(t.data.orderUid)})),t.buryingPoint(2000922,[s.orderNo,t._orderType]);else if(e.Script||e.result){var r=e.Script||e.result;wx[n]({timeStamp:r.timeStamp,nonceStr:r.nonceStr,package:r.package,signType:r.signType,paySign:r.paySign,success:function(e){a.payMethodClose();var r=getCurrentPages(),o=r[r.length-2];o&&o.getOrderByState&&o.getOrderByState(o.data.state,!0,!0),a.freshOrdersInfo(a.data.type,a.data.orderNo),a.data.isPresell&&"deposit"==a.data.currentState&&t.subscribeRestNotice(a.data.orderUid),t.buryingPoint(2000922,[s.orderNo,t._orderType])},fail:function(e){console.log(e),"requestPayment:fail cancel"==e.errMsg?o.showError("支付已取消"):o.showError("支付失败")}})}}else o.showMessage(e.Message||e.message).then((function(){a.payMethodClose()}))}),(function(e){o.showError("获取支付方式错误")}))}}},subscribeRestNotice:function(e){r.sendSubscribeAuth("DT0266",(function(t,a){!1===t?(wx.showToast({title:"订阅消息通知失败",icon:"none"}),resolve()):"reject"===a?resolve():r.authRequest("wxapi/store/SubscribeActivityStartNotify",{activityType:5,activityUid:e},(function(e){console.log(e,"订阅成功"),resolve()}),(function(e){resolve()}))}))},buyAgain:function(){this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus?wx.showToast({title:"已打烊",icon:"none",duration:5e3}):this.BuyAgainCom.buyAgainMainHandler()},goAccount:function(){i.goToAccount(r.template())},backHome:function(){wx.redirectTo({url:"/pages/index/index?nogostoplist=1"})},callStore:function(){wx.makePhoneCall({phoneNumber:this.data.order.storeTel||this.data.order.companyTel||this.data.storeInfo.tel})},callDispatch:function(){wx.makePhoneCall({phoneNumber:this.data.order.transporterRealTimePosition.tel})},bindLogoErr:function(){var e=this.data.order;e.avater="https://imgw.pospal.cn/we/mini/image/icons/new_default_store_logo.png",this.setData({order:e})},contactCallback:function(e){if(console.log("order detail contactCallback__",e),e.detail&&e.detail.path){var t=e.detail.path,a=[],r=e.detail.query;for(var o in r)r.hasOwnProperty(o)&&a.push(o+"="+r[o]);wx.navigateTo({url:t+"?"+a.join("&")})}},snFeedback:function(e){var t=this.data.order,a=t.orderNo,r=t.sn,o=t.userId,i="/accountSubpages/pages/account/commentCenter/details/details";1==this.data.type?i+="?sn=".concat(r):i+="?orderno=".concat(a),i+="&userid=".concat(o),a&&wx.navigateTo({url:i})},onCopyTextBtnTap:function(e){var t=e.currentTarget.dataset.text;wx.setClipboardData({data:t})},bindGoLogisticsPage:function(){wx.navigateTo({url:"/subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage?shipInfos="+JSON.stringify(this.data.order.shipInfosArr)})},onShareAppMessage:function(e){if(console.log("分享",e),"button"===e.from){var t=e.target.dataset,a=t.customizeshare;if("fissionCoupon"===t.ot&&a)return a}},openMap:function(){var e=this.data.order.selfTakelocation,t=e.locationName,a=e.locationAddress,r=e.locationLatitude,o=e.locationLongitude;wx.openLocation({latitude:r,longitude:o,name:t,address:a})},wholeRefundOrder:function(){var e=this;r.buryingPoint(2000910,1),o.showConfirm("是否取消该订单").then((function(t){r.buryingPoint(2000911,1);var a=e.data.order,i=a.storeId,n=a.orderId,s=a.orderNo;u({url:"wxapi/order/ApplyRefund",resultName:"",params:{storeId:i||r.storeId(),orderId:n,orderNo:s,comment:"",reasonCode:5,methodCode:0,isFullRefund:1}}).then((function(t){console.log("res",t),t.successed?e.freshOrdersInfo(e.data.type,e.data.orderNo,e.data.time):o.showError(t.message)}))}),(function(e){console.log("取消退款")}))},changeAddress:function(){var e=this.data,t=e.order,a=e.orderNo,r=t.address.trim().replace(/\s+/g," ").split(" "),o=r.shift(),i=r.pop(),n=r.join(" "),s={orderNo:a,addressOld:t.address,district:o,address:n,address2:i,tel:t.tel,name:t.name};wx.navigateTo({url:"/accountSubpages/pages/account/myAddress/addAddress?orderNo=".concat(a,"&isChange=1&order=").concat(JSON.stringify(s))})},saveCartItems:function(e){var t=this.data,a=t.ticketItems,r=t.triggeredLazyLoadNum,o=t.pageIndex,i=Math.max(o-1,0),n=o+1;a=this._itemsCache.slice(Math.max(i*r,0),n*r),this.setData({ticketItems:a},e)},bindToLower:function(){var e=this,t=this.data,a=t.triggeredLazyLoadNum,r=t.pageIndex;++r>=this._itemsCache.length/a||(this.setData({pageIndex:r,lazyLoadDown:!0}),this.saveCartItems((function(t){e.setData({lazyLoadDown:!1})})))},bindToUpper:function(){var e=this,t=this.data.pageIndex;--t<=0||(this.setData({pageIndex:t,lazyLoadUp:!0}),this.saveCartItems((function(t){e.setData({lazyLoadUp:!1})})))}}); 
 			}); 	require("subPages/shopping/orderhistory/order.js");
 		__wxRoute = 'subPages/shopping/orderhistory/orderByDate';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/orderByDate.js';	define("subPages/shopping/orderhistory/orderByDate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=getApp(),o=require("../../../modules/weui/weui.js"),r=(require("../../../modules/services/cartService.js"),require("../../../utils/util.js")),s=require("../../../utils/utilDate.js"),n=require("../../../pages/components/payments/paymethodItems/payUtilFun.js").checkThirdOverAppPay,i=require("../../../modules/store/theme-style.js").themeStyleStore;Page({mixins:[require("../../../modules/colorMixin.js")],data:{isShowTabs:!1,orders:[],activeIndex:0,orderState:null,showPayMethods:!1,currentTotalAmount:"0.00",currentOrderNo:null,currentUserId:null,industry:null,date:"",startDate:"",endDate:"",useNewState:!1,openComment:!1,hasReward:!1,pageIndex:0,size:10,lastCount:null,keyword:"",showActionSheet:!1,timeType:"default",fastType:null,chooseStart:"",chooseEnd:"",cachedsubDateByTimeType:{},pickerStartDate:""},onLoad:function(e){var t=this;console.log(e),"r"==e.type&&this.setData({activeIndex:1});a.getMemberCenterStoreData((function(e){e&&t.setData({openComment:e.OpenComment,hasReward:e.CommentReward})})),a.getStoreInfo((function(e){var o=r.checkUseNewOrderStyle(e.industry);t.setData({useNewState:e.IsAllowRequestRefund,useNewStyle:o,luxuryStyleName:i.get("isLuxuryStyle")?"page__luxury":"",industry:e.industry,currencySymbol:a.getCurrencySymbol(),storeInfo:e,pickerStartDate:s.formatDate(s.addDays(s.addYears(new Date,-3),1),"/")})})),a.getBaseUserData().then((function(e){t.setData({isLogin:e.isLogin},(function(){t.getOrderByState(0)}))}))},onReady:function(){console.log(this.selectComponent("#buyAgain")),this.BuyAgainCom=this.selectComponent("#buyAgain")},onShow:function(){a.isHeadquarters()||!this.data.storeInfo||this.data.storeInfo.storeUserId==a.storeId()?this.data.orders&&this.refreshList():wx.redirectTo({url:"/subPages/shopping/orderhistory/orderByDate?date="+this.data.date})},showTab:function(e){this.setData({isShowTabBar:e.detail})},getOrderByState:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,a=arguments.length>2?arguments[2]:void 0;this.cacheKeyword=this.data.keyword;this.setSubDate();new Promise((function(r,s){o.showLoading(),e.setData({orderState:t}),0==e.data.activeIndex?e.getOrdersHandler(!1,a):e.getROrdersHandler(!1,a)}))},getROrdersHandler:function(e,r){var s=this,n="烘焙行业"==this.data.industry,i=this.data,d=i.pageIndex,c=i.size,u=i.orderState,l=i.orders,h=i.subDate,y=i.keyword;e?d++:d=0;var f=t({orderState:u,pageIndex:d,size:c,refresh:r,includeAppoint:n,keywords:y},h);a.authRequest("wxapi/Order/OrderFromRShopHistoryByOrderState",f,(function(a){if(o.hideLoading(),a.successed){var r=a.orderHistorySummarys.map((function(e){if(3===e.orderType){var a=s.formateType3Order(e);return t({},a)}var o=JSON.stringify(e.ticketItems.map((function(e){return{ProductId:e.productId,ProductNum:e.quantity}})));return t(t({},e),{},{productJsonStr:o})}));s.setData({pageIndex:d,orders:e?l.concat(r):r,lastCount:r.length})}else a.needLogin?s.neadLogin():o.showError(a.message)}),(function(e){o.hideLoading(),o.showError("网络错误，请稍候再试或联系客服。")}))},getOrdersHandler:function(e){var r=this,s=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return new Promise((function(n,i){var d=r.data,c=d.pageIndex,u=d.size,l=d.orderState,h=d.orders,y=d.subDate,f=d.keyword;e?c++:c=0;var g=t({orderState:l,incShipping:!0,pageIndex:c,size:u,refresh:s,incExchangeCoupon:!0,keywords:f,incInvalidMarket:!0},y);console.log(g),a.authRequest("wxapi/OrderHistory/LoadOrders",g,(function(t){if(o.hideLoading(),t.successed){var a=t.result.filter((function(e){return e.orderSource||30==e.businessType||1e3==e.businessType}));r.setData({pageIndex:c,orders:e?h.concat(a):a,lastCount:t.result.length})}else t.needLogin?r.neadLogin():(i(),o.showError(t.message||t.Message))}),(function(e){i(),o.hideLoading(),o.showError("网络错误，请稍候再试或联系客服。")}))}))},formateType3Order:function(e){var a=t({},e);console.log(a);var o=0;a.ticketItems.forEach((function(e){e.totalAmount=e.originalTotalAmountDec,o+=e.quantity})),console.log(o),a.totalAmount=(a.totalAmount-0).toFixed(2),a.totalQuantity=o;var r=JSON.stringify(a.ticketItems.map((function(e){return{ProductId:e.productId,ProductNum:e.quantity}})));return t(t({},a),{},{productJsonStr:r,payTitle:1==a.state?"":a.state>=0?"待取货":"已取消"})},loginBack:function(){this.getOrderByState(0,!0)},neadLogin:function(){wx.navigateTo({url:"/accountSubpages/pages/account/login/login?callback=loginBack"})},getReceived:function(e){var t=e.detail,a=this,o="确认收货吗？";t.ticketItems.filter((function(e){if(void 0!==e.state&&0!==e.state&&2!==e.state)return e})).length>0&&(o="该订单存在有退款记录的宝贝，确认收货将关闭退款申请。 "),wx.showModal({content:o,success:function(e){e.confirm&&a.getReceivedHandler(t.orderNo,t.userId,t.openComment)}})},getReceivedHandler:function(e,t,r){var s=this;e?o.isLoading()||(o.showLoading(),a.authRequest("wxapi/order/ConfirmReceive",{orderNo:e,storeId:t||a.storeId()},(function(t){console.log(t),t.successed?(r&&s.setData({currentOrderNo:e,showConfirm:!0}),s.refreshList()):o.showMessage(t.message||"确认收货失败，请稍后重试！")}),(function(e){o.showMessage("确认收货失败，请稍后重试！"),console.log(e)}),null,null,(function(){o.hideLoading()}))):o.showMessage("订单号错误！")},closeConfirm:function(e){this.setData({showConfirm:!1}),e.detail&&wx.navigateTo({url:"/accountSubpages/pages/account/commentCenter/details/details?orderno=".concat(this.data.currentOrderNo,"&userid=").concat(this.data.currentUserId)})},payMethodClose:function(){console.log("close"),this.setData({showPayMethods:!1})},continuePay:function(e){if(console.log("continuePay",e),this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus)wx.showToast({title:"已打烊",icon:"none",duration:5e3});else{var t=e.detail,a=t.orderno,o=t.price,r=t.userid,s=t.ispresell,n=t.item,i=t.isSeckill,d=[];if(s){if(n.notBeginRestPay)return;d=n.activityObj.presaleRule.paymethods?n.activityObj.presaleRule.paymethods.split(","):["7","17"]}n&&n.payInfos&&(d=n.payInfos),console.log(n),a&&o?this.setData({currentOrderNo:a,currentTotalAmount:o,currentUserId:r,currentPayInfos:d,showPayMethods:!0,currentState:s?n.needPay?"deposit":"rest":null,isSeckill:i,isPresell:s}):console.log("err: not orderno or price")}},payAgain:function(e){var t=this;if(this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus)wx.showToast({title:"已打烊",icon:"none",duration:5e3});else{var r=e.detail.payMethod,s="requestPayment";if(r){var i={},d="";if(this.data.isSeckill)i={businessType:11,orderNo:this.data.currentOrderNo,payMethod:r,specifyUserId:this.data.currentUserId,reOrder:!1},d="wxapi/seckill/payresult";else if(this.data.isPresell)if("deposit"==this.data.currentState){d="wxapi/presale/PayRecord";var c=this.data.orders.filter((function(e){return e.uidTxt==t.data.currentOrderNo}))[0].payRecords,u=-1;c.reverse().some((function(e){return 0==e.payStatus&&(u=e.uidTxt,!0)})),i={uid:u,payMethod:r}}else d="wxapi/presale/PayRest",i={orderUid:this.data.currentOrderNo,payMethod:r};else d="wxapi/order/payresult",i={businessType:0,orderNo:this.data.currentOrderNo,payMethod:r,specifyUserId:this.data.currentUserId},-1234==r&&(s="requestOrderPayment");e.detail.paymentName&&(i.paymentName=e.detail.paymentName),e.detail.paymentName&&(i.paymentName=e.detail.paymentName),a.authRequest(d,i,(function(e){if(console.log(e),e.Success||e.successed){if(n(e,i.orderNo))return;if(2==r)o.showMessage("支付成功").then((function(){t.payMethodClose(),t.getOrderByState(t.data.state,!0),t.data.isPresell&&"deposit"==t.data.currentState&&t.subscribeRestNotice(t.data.currentOrderNo)}));else if(e.Script||e.result){var a=e.Script||e.result;wx[s]({timeStamp:a.timeStamp,nonceStr:a.nonceStr,package:a.package,signType:a.signType,paySign:a.paySign,success:function(e){t.payMethodClose(),t.getOrderByState(t.data.state,!0),t.data.isPresell&&"deposit"==t.data.currentState&&t.subscribeRestNotice(t.data.currentOrderNo)},fail:function(e){console.log(e),"requestPayment:fail cancel"==e.errMsg?o.showError("支付已取消"):o.showError("支付失败")}})}}else o.showMessage(e.Message||e.message).then((function(){t.payMethodClose()}))}),(function(e){o.showError("获取支付方式错误")}))}}},subscribeRestNotice:function(e){a.sendSubscribeAuth("DT0266",(function(t,o){!1===t?(wx.showToast({title:"订阅消息通知失败",icon:"none"}),resolve()):"reject"===o?resolve():a.authRequest("wxapi/store/SubscribeActivityStartNotify",{activityType:5,activityUid:e},(function(e){console.log(e,"订阅成功"),resolve()}),(function(e){resolve()}))}))},refreshList:function(){var e=this;o.showLoading(),setTimeout((function(){e.getOrderByState(e.data.orderState,!0,!0),null}),1e3)},buyAgain:function(e){var t=this,a=e.detail;this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus?wx.showToast({title:"已打烊",icon:"none",duration:5e3}):this.setData({currentOrderInfo:a},(function(){console.log(t.BuyAgainCom),t.BuyAgainCom.buyAgainMainHandler()}))},backHome:function(){var e=wx.reLaunch?"reLaunch":"redirectTo";wx[e]({url:a.returnHomeUrl("nogoparent=1")})},getMore:function(){if(console.log("getMore"),o.isLoading())console.log("loading return");else{var e=this.data,t=e.lastCount,a=e.size,r=e.activeIndex;if(t<a)console.log("没有更多了");else{if(1==r)return o.showLoading(),void this.getROrdersHandler(!0);o.showLoading(),this.getOrdersHandler(!0)}}},toggleShowAction:function(){console.log("toggleShowAction"),this.setData({showActionSheet:!this.data.showActionSheet,fastType:this.data.timeType,chooseStart:this.data.chooseStart,chooseEnd:this.data.chooseEnd})},setKeyWord:function(e){console.log(e),this.setData({keyword:e.detail.value})},toSearch:function(e){console.log(e),e.detail.value!==this.cacheKeyword&&(this.setData({pageIndex:0}),this.getOrderByState())},cleanKeyword:function(){""==this.data.keyword&&"default"==this.data.timeType||(this.setData({keyword:"",timeType:"default",pageIndex:0}),this.resetSearch(!1),this.getOrderByState())},setSubDate:function(){var e;return e=this.getDateByTimeType(),this.setData({subDate:e}),e},getDateByTimeType:function(){var t=this.data,a=t.timeType,o=t.chooseStart,r=t.chooseEnd,n=s.formatDate(new Date,"/"),i="";"number"==typeof a?i=s.formatDate(s.addMonths(n,-a),"/"):"choose"==a?(i=o.replace(/-/g,"/"),n=r.replace(/-/g,"/")):i=s.formatDate(s.addDays(s.addYears(n,-3),1),"/");var d="cachedsubDateByTimeType.".concat(a);return this.setData(e({},d,{toDate:n,fromDate:i})),{toDate:n,fromDate:i}},fastSetTime:function(e){var t=e.currentTarget.dataset.type;this.setData({fastType:t-0,chooseStart:"",chooseEnd:""})},bindStartChange:function(e){var t=e.detail.value;console.log(t),this.setData({fastType:"choose",chooseStart:t})},bindEndChange:function(e){var t=e.detail.value;console.log(t),this.setData({fastType:"choose",chooseEnd:t})},resetSearch:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];this.setData({fastType:null,timeType:"default",chooseStart:"",chooseEnd:"",showActionSheet:!1}),e&&this.getOrderByState()},confirmSearch:function(){var e=this.data,t=e.fastType,a=e.chooseStart,o=e.chooseEnd;"default"!=t?"choose"!=t||a&&o?(this.setData({timeType:t||"default",showActionSheet:!1}),this.getOrderByState()):wx.showToast({title:"请选择开始结束时间",icon:"none",duration:3e3}):wx.showToast({title:"请选择下单时间",icon:"none",duration:3e3})}}); 
 			}); 	require("subPages/shopping/orderhistory/orderByDate.js");
 		__wxRoute = 'subPages/shopping/orderhistory/supplier/orderhistory';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/supplier/orderhistory.js';	define("subPages/shopping/orderhistory/supplier/orderhistory.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=getApp(),r=require("../../../../modules/weui/weui.js"),a=require("../../../../modules/services/cartService.js").initCartService(),i=require("../../../../utils/util.js"),o=require("../../../../utils/utilDate.js"),n=require("../../../../modules/store/preference-setting.js").preferenceSettingStore;Page({mixins:[require("../../../../modules/colorMixin.js")],data:{rOrders:null,orders:[],tabs:[{title:"待审核",icon:"icondaishenheicon"},{title:"已审核",icon:"iconyishenheicon"},{title:"待发货",icon:"icon-DeliverGoods_icon"},{title:"待收货",icon:"icon-ReceivingGoods_icon"},{title:"全部订单",icon:"iconquanbudingdanicon"}],activeIndex:0,tabActive:0,currencySymbol:"￥"},onLoad:function(e){var r=e.activeIndex||0,a=e.tabActive||0;this.setData({currencySymbol:t.getCurrencySymbol(),tabActive:a,activeIndex:r,isShowTabs:"0"===n.get("showOfflineOrder")})},onShow:function(){var e=this;i.checkLoginByOnShow((function(t){e.setData({integral:t.point,name:t.name,memberPhone:t.phone,menberCard:t.number,balance:t.money,number:t.number,signedIn:!0,headImgUrl:t.photoPath,hasFocusGZH:t.hasFocusGZH});var r=e.data.activeIndex;e.loadOrders((function(){e.setData({ordersShowing:e.loadOrderByActiveIndex(parseInt(r))});var t=e.data.tabs;e.setData({tabs:t.map((function(t,r){return t.hasNew=e.loadOrderByActiveIndex(r).length>0&&2!=r,t}))})}))}))},loadOrders:function(a){var i=this;if(r.showLoading(),0==this.data.tabActive)t.authRequest("wxapi/order/OrderHistoryByOrderState",{storeId:t.storeId(),orderState:0},(function(t){r.hideLoading(),t.successed?(i.setData({orders:t.orderHistorySummarys.map((function(t){var r=!1,a=!1,i=!0,o="",n="",s="";return"货到付款"==t.paymentMethod?(o="货到付款",1==t.state||8==t.state?(o="待配送",n="等待商家配送"):2==t.state?(o="配送中",n="商家配送中"):3==t.state?n="感谢您对本店的支持，欢迎再次光临":4==t.state&&(o="交易完成",n="感谢您对本店的支持，欢迎再次光临")):1==t.isOnlinePaymentCompleted?(o="买家已付款",1==t.state||8==t.state?(o="待配送",n="您已付款，等待商家配送"):2==t.state?(o="配送中",n="商家配送中"):3==t.state?n="感谢您对本店的支持，欢迎再次光临":4==t.state&&(o="交易完成",n="感谢您对本店的支持，欢迎再次光临")):(o="等待付款",n="请在15分钟内完成支付，超时将自动取消",a=!0,i=!1,r=!0),t.orderSource&&-1!=t.orderSource.indexOf("TUANGOU")&&(o+="(团购订单)",n="等待商家配送",s=t.orderSourceKey),e(e({},t),{},{canCancel:r,needPay:a,buyAgain:i,payTitle:o,payDetail:n,groupSourceKey:s})}))}),a&&a()):r.showError(t.message)}),(function(e){r.hideLoading(),r.showError("网络错误，请稍候再试或联系客服。")}));else{this.data.rOrder&&(r.hideLoading(),this.setData({ordersShowing:this.data.rOrder}));var n={orderState:0},s=o.formatDate(new Date,"/");n.toDate=s;var d=o.formatDate(o.addDays(s,-30),"/");n.fromDate=d,t.authRequest("wxapi/Order/OrderFromRShopHistoryByOrderState",n,(function(t){if(r.hideLoading(),t.successed){var o=t.orderHistorySummarys.map((function(t){var r=JSON.stringify(t.ticketItems.map((function(e){return{ProductId:e.productId,ProductNum:e.quantity}})));return e(e({},t),{},{productJsonStr:r})}));i.setData({rOrder:o,ordersShowing:o}),a&&a()}else r.showError(t.message||t.Message)}),(function(e){console.log(e),r.hideLoading(),r.showError("网络错误，请稍候再试或联系客服。")}))}},tabNavClick:function(e){var t=e.currentTarget.dataset.idx;t!=this.data.tabActive&&(this.setData({tabActive:t}),1==t?this.loadOrders():this.setData({ordersShowing:this.loadOrderByActiveIndex(this.data.activeIndex)}))},tabClick:function(e){var t=e.currentTarget.dataset.index;this.setData({activeIndex:t}),this.setData({ordersShowing:this.loadOrderByActiveIndex(t)})},loadOrderByActiveIndex:function(e){return this.data.orders.filter((function(t){switch(e){case 0:return t.wholesaleProductOrderStatusName?"待审核"==t.wholesaleProductOrderStatusName:3!=t.state&&!t.kdsState;case 1:return t.wholesaleProductOrderStatusName?"待审核"!=t.wholesaleProductOrderStatusName&&"已作废"!=t.wholesaleProductOrderStatusName:t.kdsState;case 2:return"待配货"==t.wholesaleProductOrderStatusName||"配货中"==t.wholesaleProductOrderStatusName;case 3:return"部分出库"==t.wholesaleProductOrderStatusName||"出库完成"==t.wholesaleProductOrderStatusName;case 4:return!0;default:return!1}}))},backHome:function(){wx.redirectTo({url:t.returnHomeUrl()})},gotoOrderDetail:function(e){var t=e.currentTarget.dataset.orderno;wx.navigateTo({url:"/subPages/shopping/orderhistory/supplier/order?orderno="+t})},buyAgain:function(e){this.data.ordersShowing[e.currentTarget.dataset.index].ticketItems.some((function(e){if("打包费"===e.name)return!0;var t=[];e.ticketItemAttributes&&e.ticketItemAttributes.length>0&&e.ticketItemAttributes.forEach((function(e){t.push({productAttributeUid:e.txtProductAttributeUid,txtproductAttributeUid:e.txtProductAttributeUid})})),a.add(e.productId.toString(),"",e.sellPrice-0,t,!0,null,e.attribute6).ProductNum=e.quantity})),a.syncCart((function(e){wx.redirectTo({url:t.getPaymentUrl()})}))},bindSet:function(e){wx.navigateTo({url:"/accountSubpages/pages/account/setting/setting"})},goOrderHistory:function(){var e="n";1==this.data.tabActive&&(e="r"),wx.navigateTo({url:"/subPages/shopping/orderhistory/supplier/orderByDate?type=".concat(e)})}}); 
 			}); 	require("subPages/shopping/orderhistory/supplier/orderhistory.js");
 		__wxRoute = 'subPages/shopping/orderhistory/supplier/order';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/supplier/order.js';	define("subPages/shopping/orderhistory/supplier/order.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=getApp(),r=require("../../../../modules/weui/weui.js"),o=require("../../../../modules/services/cartService.js").initCartService();Page({mixins:[require("../../../../modules/colorMixin.js")],data:{daySeq:"",order:"",storeInfo:{},isPayMentGo:!1,isThirdPartyPayMethod:!1,expressReceived:!1,balance:0,showPayMethods:!1,cutDownTime:"00:00",timer:null,noInitCutDown:!1},onLoad:function(t){var e=this,o=t.orderno;if(t.isPayMent&&this.setData({isPayMentGo:!0}),!o){var n=wx.getStorageSync("FASTORDERNO")||{};return o=n.orderNo,void this.setData({isShowPageNull:!0})}r.showLoading(),this.getPayInfo().then((function(){return e.getOrderDetails(o)})).then((function(){return e.getOrderStockFlow(o)})).then((function(){return e.getOrderExpressInfo(o)})).then((function(){r.hideLoading()}),(function(t){r.hideLoading(),r.showError(t)}))},onShow:function(){var t=this;e.authRequest("wxapi/customeraccount/FindLoginInfo",{storeId:e.storeId(),isRefresh:!0},(function(e){e.isLogin&&t.setData({balance:e.balance})}),(function(t){}),null)},cutDown:function(t){console.log("cutDown");var e=getCurrentPages();if(e[e.length-1].route==this.route){if(t){var o=new Date(t.replace(/-/g,"/")).getTime()+9e5-(new Date).getTime();if(o>0){this.setData({noInitCutDown:!0});var n=Math.floor(o/6e4);o-=6e4*n;var a=Math.floor(o/1e3);n<10&&(n="0"+n),a<10&&(a="0"+a),this.setData({cutDownTime:"".concat(n,":").concat(a)})}else this.data.timer&&clearInterval(this.data.timer),this.data.noInitCutDown&&r.showMessage("订单超时未支付，请重新下单").then((function(){wx.redirectTo({url:"/subPages/shopping/orderhistory/supplier/orderhistory"})}))}}else this.data.timer&&clearInterval(this.data.timer)},getPayInfo:function(){var t=this;return new Promise((function(r,o){e.authRequest("wxapi/checkout/GetPayInfo",{},(function(e){e.successed&&e.result.EnableThirdPartyPayMethod&&t.setData({isThirdPartyPayMethod:!0}),r()}),(function(t){o("网络错误，请稍候再试或联系客服。")}))}))},getOrderDetails:function(r){var o=this;return new Promise((function(n,a){e.authRequest("wxapi/order/OrderDetails",{storeId:e.storeId(),orderNumber:r},(function(r){if(r.successed){var i=r.orderSummary;i.payInfos.map((function(t){return t.paymentMethodCode})).includes(-600)&&(i.paymentMethod="预先下单");var s=!1,u=!1,c=!0;1!=i.isOnlinePaymentCompleted&&(c=!1,3!=i.state&&("预先下单"==i.paymentMethod?"已结算"!=i.wholesaleProductRequestPaymentStatusName&&(u=!0):"货到付款"!=i.paymentMethod&&(u=!0,s=!0,o.data.timer&&clearInterval(o.data.timer),o.setData({timer:setInterval((function(){o.cutDown(r.orderSummary.ticketCreateDateTime)}),1e3)})))),i.ticketItems.map((function(t){var r=e.doAttrs(t);t.ticketItemAttributes&&t.ticketItemAttributes.map((function(t){r.push(t.attributeName)})),t.attributeStr=r.join("、")})),o.setData({daySeq:r.orderSummary.daySeq||"",order:t(t({},i),{},{canCancel:s,needPay:u&&3!=i.refundStauts&&3!=i.state,buyAgain:c&&3!=i.refundStauts}),storeInfo:r.storeInfo}),n()}else a(r.message)}),(function(t){a("网络错误，请稍候再试或联系客服。")}))}))},cancelOrder:function(t){var e=this;console.log(t);var o=t.currentTarget.dataset,n=o.orderno,a=o.purchaseuid,i={orderNo:n,purchaseOrderUid:a};wx.showModal({title:"提示",content:"确认取消该订单？",success:function(t){t.confirm?(console.log("用户点击确定"),e.cancelOrderHandler(i).then((function(){e.getOrderDetails(n),r.showError("订单已取消！")})).catch((function(t){r.showError(t.message||"取消订单失败，请稍后重试！")}))):t.cancel&&console.log("用户点击取消")}})},cancelOrderHandler:function(t){return new Promise((function(r,o){var n="wxapi/Order/CancelProductOrder";t.purchaseOrderUid&&null!=t.purchaseOrderUid&&""!=t.purchaseOrderUid&&(n="wxapi/GroupPurchase/CancelPurchaseOrder"),e.authRequest(n,t,(function(t){t.successed?r():o(t)}),(function(t){console.log(t),o(t)}))}))},getOrderStockFlow:function(t){var r=this;return new Promise((function(o,n){e.authRequest("wxapi/order/OrderStockFlow",{storeId:e.storeId(),orderNumber:t},(function(t){if(t.successed){var e=t.result;e.totalQuantity=0,e.totalAmount=0,e.stockFlowItems.forEach((function(t){e.totalQuantity+=t.updateStock,e.totalAmount+=t.updateStock*t.buyPrice,t.buyPrice=t.buyPrice.toFixed(2)})),e.totalAmount+=r.data.order.shippingFee,e.totalAmount=e.totalAmount.toFixed(2),r.setData({stockFlow:t.result})}o()}),(function(t){n("网络错误，请稍候再试或联系客服。")}))}))},getOrderExpressInfo:function(t){var r=this;return new Promise((function(o,n){e.authRequest("wxapi/order/OrderExpressInfo",{storeId:e.storeId(),orderNumber:t,allowMultiple:!0},(function(t){if(t.successed){var e=t.result.map((function(t){return t.shipmentId=t.trackingNo=t.number,t.carrierId=(t.type||"other").toUpperCase(),t}));r.setData({express:e,expressReceived:t.result.every((function(t){return t.list&&!!t.list.find((function(t){return t.status.indexOf("签收")}))>=0}))})}o()}),(function(t){n("网络错误，请稍候再试或联系客服。")}))}))},continuePay:function(t){this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus?wx.showToast({title:"已打烊",icon:"none",duration:5e3}):"批发商贸"==e.globalData.industry&&"待审核"!=this.data.order.wholesaleProductOrderStatusName&&this.data.order.payInfos.map((function(t){return t.paymentMethodCode})).includes(-600)?wx.showToast({title:"待审核订单才允许在线付款！",icon:"none",duration:5e3}):this.setData({showPayMethods:!0})},payMethodClose:function(){console.log("close"),this.setData({showPayMethods:!1})},payAgain:function(t){var o=this;if(this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus)wx.showToast({title:"已打烊",icon:"none",duration:5e3});else{var n=t.detail.payMethod;if(n){var a={businessType:0,orderNo:this.data.order.orderNo,payMethod:n,specifyUserId:this.data.order.userId};e.authRequest("wxapi/order/payresult",a,(function(t){if(console.log(t),t.Success){if(2==n)o.payMethodClose(),o.payComplete();else if(t.Script){var e=t.Script;wx.requestPayment({timeStamp:e.timeStamp,nonceStr:e.nonceStr,package:e.package,signType:e.signType,paySign:e.paySign,success:function(t){o.payMethodClose(),o.payComplete()},fail:function(t){console.log(t),"requestPayment:fail cancel"==t.errMsg?r.showError("支付已取消"):r.showError("支付失败")}})}}else r.showMessage(t.message).then((function(){o.payMethodClose()}))}),(function(t){r.showError("获取支付方式错误")}))}}},buyAgain:function(){this.data.storeInfo.isBizClosed||0==this.data.storeInfo.storeStatus?wx.showToast({title:"已打烊",icon:"none",duration:5e3}):(this.data.order.ticketItems.some((function(t){if("打包费"===t.name)return!0;var e=[];t.ticketItemAttributes&&t.ticketItemAttributes.length>0&&t.ticketItemAttributes.forEach((function(t){e.push({productAttributeUid:t.txtProductAttributeUid,txtproductAttributeUid:t.txtProductAttributeUid})})),o.add(t.productId.toString(),"",t.sellPrice-0,e,!0,null,t.attribute6).ProductNum=t.quantity})),o.syncCart((function(t){wx.redirectTo({url:e.getPaymentUrl()})})))},goAccount:function(){wx.navigateTo({url:"/pages/account/account/account"})},backHome:function(){wx.reLaunch({url:e.returnHomeUrl()})},goConfirmStockflowsIn:function(){wx.navigateTo({url:"/subPages/shopping/orderhistory/supplier/orderConfirm?orderno="+this.data.order.orderNo+"&stockflowid="+this.data.stockFlow.id})},callCompany:function(){wx.makePhoneCall({phoneNumber:this.data.storeInfo.tel})},payComplete:function(){this.getOrderDetails(this.data.order.orderNo),r.showMessage("支付成功").then()}}); 
 			}); 	require("subPages/shopping/orderhistory/supplier/order.js");
 		__wxRoute = 'subPages/shopping/orderhistory/supplier/orderByDate';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/supplier/orderByDate.js';	define("subPages/shopping/orderhistory/supplier/orderByDate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/defineProperty"),e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=getApp(),a=require("../../../../modules/weui/weui.js"),o=require("../../../../modules/services/cartService.js").initCartService(),n=require("../../../../utils/util.js");Page({mixins:[require("../../../../modules/colorMixin.js")],data:{orders:[],tabs:["网单","店单"],activeIndex:0,sliderOffset:0,sliderLeft:0,orderState:null,showPayMethods:!1,currentTotalAmount:"0.00",currentOrderNo:null,currentUserId:null,isShowTabBar:!1,industry:null,styleObject:0,date:"",showDate:"",startDate:"",endDate:""},onLoad:function(t){var e=this;console.log(t),"r"==t.type&&this.setData({activeIndex:1});this.setData({industry:r.globalData.industry,currencySymbol:r.getCurrencySymbol()}),"Tea"==r.template()||"Pet"==r.template()||"Garment"==r.template()?this.setData({isShowTabBar:!1}):this.setData({isShowTabBar:!0}),this.initDate(),r.getBaseUserData().then((function(t){e.setData({isLogin:t.isLogin},(function(){e.getOrderByState(0)}))}))},initDate:function(){var t=(new Date).getFullYear(),e=(new Date).getMonth()+1,r=new Date(t,e,0).getDate(),a=new Date;a.setMonth(a.getMonth()-5);var o=a.getMonth()+1;this.setData({date:"".concat(t,"-").concat(e),showDate:"".concat(t,"年").concat(e,"月"),startDate:"".concat(a.getFullYear(),"-").concat(o,"-01"),endDate:"".concat(t,"-").concat(e,"-").concat(r)})},bindDateChange:function(t){var e=this,r=t.detail.value,a=r&&r.split("-")||[];this.setData({showDate:a.length>0&&a[0]+"年"+a[1]+"月"||"",date:r},(function(){e.getOrderByState()}))},tabClick:function(t){var e=t.currentTarget.id;console.log(e),e!=this.data.activeIndex&&(this.setData({sliderOffset:t.currentTarget.offsetLeft,activeIndex:e,styleObject:150*e+"rpx"}),this.getOrderByState(0,!0))},setTabState:function(t){var e=t.currentTarget.dataset.index;this.getOrderByState(e)},getOrderByState:function(){var t=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,n={};if(a.showLoading(),this.setData({orderState:o}),this.data.date){var s=this.data.date.replace(/-/g,"/"),i=new Date(s+"/01"),c=i.getFullYear(),u=i.getMonth()+1,d=new Date(c,u,0).getDate();n={fromDate:"".concat(c,"/").concat(u,"/01"),toDate:"".concat(c,"/").concat(u,"/").concat(d)}}0==this.data.activeIndex?r.authRequest("wxapi/Order/OrderHistoryByOrderState",e({unloginMode:!this.data.isLogin,orderState:o},n),(function(e){a.hideLoading(),e.successed?t.setData({orders:t.formateData(e.orderHistorySummarys)}):a.showError(e.message)}),(function(t){a.hideLoading(),a.showError("网络错误，请稍候再试或联系客服。")})):r.authRequest("wxapi/Order/OrderFromRShopHistoryByOrderState",e({orderState:o},n),(function(r){if(a.hideLoading(),r.successed){var o=r.orderHistorySummarys.map((function(t){var r=JSON.stringify(t.ticketItems.map((function(t){return{ProductId:t.productId,ProductNum:t.quantity}})));return e(e({},t),{},{productJsonStr:r})}));t.setData({orders:o})}else a.showError(r.message)}),(function(t){a.hideLoading(),a.showError("网络错误，请稍候再试或联系客服。")}))},formateData:function(t){return t.map((function(t){var r=!1,a=!1,o=!0,s="",i="",c="",u="";"货到付款"==t.paymentMethod?(s="货到付款",1==t.state||8==t.state?(s="待配送",i="等待商家配送"):2==t.state?(s="配送中",i="商家配送中"):3==t.state?(s="交易取消",i="感谢您对本店的支持，欢迎再次光临"):4==t.state&&(s="交易完成",i="感谢您对本店的支持，欢迎再次光临")):1==t.isOnlinePaymentCompleted?(s="已付款",1==t.state||8==t.state?0==t.deliveryType?(s="待配送",i="您已付款，等待商家配送"):(s="已接单",i="商家已接单"):2==t.state?0==t.deliveryType?(s="配送中",i="商家配送中"):(s="请取餐",i="取餐号：".concat(t.daySeq)):3==t.state?(s="交易取消",i="感谢您对本店的支持，欢迎再次光临"):4==t.state&&(s="交易完成",i="感谢您对本店的支持，欢迎再次光临")):3==t.state?(s="交易取消",i="感谢您对本店的支持，欢迎再次光临",a=!1,o=!1,r=!1):(s="等待付款",i="请在15分钟内完成支付，超时将自动取消",a=!0,o=!1,r=!0,n.isWholesaleIndustry()&&(r=!1)),t.orderSource&&-1!=t.orderSource.indexOf("TUANGOU")&&(s+="(团购订单)",i="等待商家配送",c=t.orderSourceKey),t.orderSource&&-1!=t.orderSource.indexOf("KANJIA")&&(s+="(砍价订单)",u=t.orderSourceKey.split("_")[0]);var d=JSON.stringify(t.ticketItems.map((function(t){return{ProductId:t.productId,ProductNum:t.quantity}})));return e(e({},t),{},{canCancel:r,needPay:a,buyAgain:o,payTitle:s,payDetail:i,productJsonStr:d,groupSourceKey:c,bargainSourceKey:u})}))},cancelOrder:function(t){var e=this;console.log(t);var r=t.currentTarget.dataset,o={orderNo:r.orderno,purchaseOrderUid:r.purchaseuid};wx.showModal({title:"提示",content:"确认取消该订单？",success:function(t){t.confirm?(console.log("用户点击确定"),e.cancelOrderHandler(o).then((function(){e.getOrderByState(e.data.orderState,!0),a.showError("订单已取消！")})).catch((function(t){a.showError(t.message||"取消订单失败，请稍后重试！")}))):t.cancel&&console.log("用户点击取消")}})},cancelOrderHandler:function(t){return new Promise((function(e,a){var o="wxapi/Order/CancelProductOrder";t.purchaseOrderUid&&null!=t.purchaseOrderUid&&""!=t.purchaseOrderUid&&(o="wxapi/GroupPurchase/CancelPurchaseOrder"),r.authRequest(o,t,(function(t){t.successed?e():a(t)}),(function(t){console.log(t),a(t)}))}))},buyAgain:function(t){var e=this.data.orders[t.target.dataset.orderidx];r.getStoreInfo((function(t){t.isBizClosed||0==t.storeStatus?wx.showToast({title:"已打烊",icon:"none",duration:5e3}):(e.ticketItems.map((function(t){var e=[];t.ticketItemAttributes&&t.ticketItemAttributes.length>0&&t.ticketItemAttributes.map((function(t){e.push({productAttributeUid:t.txtProductAttributeUid,txtproductAttributeUid:t.txtProductAttributeUid})})),o.add(t.productId.toString(),"",t.sellPrice-0,e,!0,null,t.attribute6).ProductNum=t.quantity})),o.syncCart((function(t,e,a){a&&a.length>0&&a[0].MaterialOutOfStock||wx.navigateTo({url:r.getPaymentUrl()})})))}))},backHome:function(){wx.reLaunch?wx.reLaunch({url:r.returnHomeUrl()}):wx.redirectTo({url:r.returnHomeUrl()})},gotoOrderDetail:function(t){var e=t.currentTarget.dataset.orderno,r=t.currentTarget.dataset.sourcekey,a=t.currentTarget.dataset.time;1==this.data.activeIndex?wx.navigateTo({url:"/subPages/shopping/orderhistory/supplier/order?orderno="+e+"&type=1&time="+a}):r?wx.navigateTo({url:"/accountSubpages/pages/account/orderDetails/orderDetails?orderno="+e+"&orderSourceKey="+r}):wx.navigateTo({url:"/subPages/shopping/orderhistory/supplier/order?orderno="+e})},payMethodClose:function(){console.log("close"),this.setData({showPayMethods:!1})},continuePay:function(t){var e=t.currentTarget.dataset,r=e.orderno,a=e.price,o=e.userid;r&&a?this.setData({currentOrderNo:r,currentTotalAmount:a,currentUserId:o,showPayMethods:!0}):console.log("err: not orderno or price")},payAgain:function(t){var e=this,o=t.detail.payMethod;if(o){var n={businessType:0,orderNo:this.data.currentOrderNo,payMethod:o,specifyUserId:this.data.currentUserId};r.authRequest("wxapi/order/payresult",n,(function(t){if(console.log(t),t.Success){if(2==o)a.showMessage("支付成功").then((function(){e.payMethodClose(),e.getOrderByState(e.data.state,!0)}));else if(t.Script){var r=t.Script;wx.requestPayment({timeStamp:r.timeStamp,nonceStr:r.nonceStr,package:r.package,signType:r.signType,paySign:r.paySign,success:function(t){this.payMethodClose(),this.getOrderByState(this.data.state,!0)},fail:function(t){console.log(t),"requestPayment:fail cancel"==t.errMsg?a.showError("支付已取消"):a.showError("支付失败")}})}}else a.showMessage(t.Message).then((function(){e.payMethodClose()}))}),(function(t){a.showError("获取支付方式错误")}))}},goOrderHistory:function(){var t=0==this.data.activeIndex?"n":"r";wx.navigateTo({url:"/subPages/shopping/orderhistory/supplier/orderByDate?type=".concat(t)})},productImgError:function(e){var r=e.currentTarget.dataset.index,a="order.ticketItems[".concat(r,"].imageName");this.setData(t({},a,"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))},snFeedback:function(t){var e=t.currentTarget.dataset.sn;e&&wx.navigateTo({url:"/pages/account/feedback/feedback?sn=".concat(e)})}}); 
 			}); 	require("subPages/shopping/orderhistory/supplier/orderByDate.js");
 		__wxRoute = 'subPages/shopping/orderhistory/supplier/orderConfirm';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/supplier/orderConfirm.js';	define("subPages/shopping/orderhistory/supplier/orderConfirm.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=getApp(),r=require("../../../../modules/weui/weui.js");require("../../../../modules/services/cartService.js").initCartService();Page({mixins:[require("../../../../modules/colorMixin.js")],data:{cartItems:[],remark:""},onLoad:function(a){var i=this,o=a.orderno,s=a.stockflowid;this.setData({stockFlowId:s}),e.authRequest("wxapi/order/OrderDetails",{storeId:e.storeId(),orderNumber:o},(function(a){if(r.hideLoading(),a.successed){var o=[];o.push(a.orderSummary),i.setData({daySeq:a.orderSummary.daySeq,order:o.map((function(r){var a=0;return r.ticketItems.map((function(t){a+=t.quantity;var r=e.doAttrs(t);t.ticketItemAttributes&&t.ticketItemAttributes.map((function(t){r.push(t.attributeName)})),t.attributeStr=r.join("、")})),t(t({},r),{},{totalItem:a})}))[0],storeInfo:a.storeInfo})}else r.showError(a.message)}),(function(t){r.hideLoading(),r.showError("网络错误，请稍候再试或联系客服。")}))},onShow:function(){},bindRemarkInput:function(t){this.setData({remark:t.detail.value})},tapCartAdd:function(t){var e=this.data.order,r=e.ticketItems.filter((function(e){return e.ticketItemId==t.target.dataset.ticketItemId}))[0];r&&(r.quantity+=1,this.setData({order:e}))},bindCartItemNumInput:function(t){var e=parseFloat(t.detail.value),r=this.data.order,a=r.ticketItems.filter((function(e){return e.ticketItemId==t.target.dataset.ticketItemId}))[0];!a||e<0||a.quantity==e||(a.quantity=e,this.setData({order:r}))},tapCartMinus:function(t){var e=this.data.order,r=e.ticketItems.filter((function(e){return e.ticketItemId==t.target.dataset.ticketItemId}))[0];r&&(r.quantity-=1,r.quantity<0&&(r.quantity=0),this.setData({order:e}))},confirmOrder:function(){var t=this.data,a=t.remark,i=(t.order,{remark:a});e.authRequest("wxapi/order/StockflowsIn",{storeId:e.storeId(),stockFlowId:this.data.stockFlowId,remark:a},(function(t){r.hideLoading(),t.successed?r.showMessage("确认成功!").then((function(){wx.navigateTo({url:"/subPages/shopping/orderhistory/supplier/orderhistory"})})):r.showError(t.message)}),(function(t){r.hideLoading(),r.showError("网络错误，请稍候再试或联系客服。")})),console.log(i)}}); 
 			}); 	require("subPages/shopping/orderhistory/supplier/orderConfirm.js");
 		__wxRoute = 'subPages/shopping/share/share';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/share/share.js';	define("subPages/shopping/share/share.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var n=getApp();Page({data:{},onShareAppMessage:function(o){return console.log("share"),{title:"在线预约，快人一步，到店自取，告别排队",path:"/subPages/shopping/shopping/fast?storeid="+n.storeId(),success:function(n){},fail:function(n){}}},onLoad:function(o){n.getStoreInfo((function(n){wx.setNavigationBarTitle({title:n.storeName})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}}); 
 			}); 	require("subPages/shopping/share/share.js");
 		__wxRoute = 'subPages/shopping/customerService/customerService';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/customerService/customerService.js';	define("subPages/shopping/customerService/customerService.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=getApp();Page({mixins:[require("../../../modules/colorMixin.js")],data:{customerServiceData:{}},onLoad:function(t){var a=this;t.storeid&&e.setStoreId(t.storeid),e.getStoreInfo((function(e){var t=e.storeWebsiteContacts,o=e.tel;a.setData({customerServiceData:t||{},tel:o,storeInfo:e})}))},previewImage:function(){var e=[];e.push(this.data.customerServiceData.wxQrCodeImageFullUrl),wx.previewImage({urls:e})},callPhone:function(){wx.makePhoneCall({phoneNumber:this.data.customerServiceData.tel||this.data.tel})},onShareAppMessage:function(t){return console.log("onShareAppMessage 联系我们",t),{title:this.data.storeInfo.storeName+"的联系我们",path:"/subPages/shopping/customerService/customerService?storeid="+e.storeId()}}}); 
 			}); 	require("subPages/shopping/customerService/customerService.js");
 		__wxRoute = 'subPages/shopping/receipt/receipt';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/receipt/receipt.js';	define("subPages/shopping/receipt/receipt.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=getApp(),o=require("../../../modules/weui/weui.js"),a=(require("../../../utils/wxqrcode.js"),require("../../../utils/utilDate")),r=require("../../../utils/util.js"),n=r.isWholesaleIndustry,i=r.backLivePage;Page({mixins:[require("../../../modules/colorMixin.js"),require("../../../pages/components/floatingWindow/floatingMixin.js")],data:{loaded:!1,currencySymbol:"￥",qrCodeUrl:"",memberCenterStoreData:{},tuid:null,isVirtualProductOrder:!1,isShowVirtualProductPickUpCode:!0},onLoad:function(a){var r=this;wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),console.log(a),o.showLoading(),this.setData({pageType:a.type,sceneType:a.sceneType||null}),this.setData({industry:t.globalData.industry,isWholesaleIndustry:n(),currencySymbol:t.getCurrencySymbol()});var s=wx.getStorageSync("tData");return i(),1==a.local&&s?(this.setData(e(e({},s),{},{hideDetails:!0,loaded:!0})),void o.hideLoading()):a.orderno?(a.isPresell&&this.setData({isPresell:a.isPresell,orderUid:a.orderUid}),this.setData({orderno:a.orderno}),void t.getMemberCenterStoreData((function(e){r.setData({memberCenterStoreData:e}),r.getOrderInfo(a.orderno)}))):a.tuid?(this.setData({tuid:a.tuid}),void t.getMemberCenterStoreData((function(e){r.setData({memberCenterStoreData:e}),r.getROrderInfo(a.tuid)}))):void o.showMessage("订单信息错误，请重试！").then((function(){wx.navigateBack()}))},onShow:function(){},navigateHome:function(){wx.reLaunch?wx.reLaunch({url:t.returnHomeUrl()}):wx.redirectTo({url:t.returnHomeUrl()})},navigateDetail:function(){this.data.tuid?wx.navigateTo({url:"/subPages/shopping/orderhistory/"+(this.data.isWholesaleIndustry?"supplier/":"")+"order?orderno="+this.data.tuid+"&type=1&time="+a.formatDate(new Date),success:function(){t.globalData.fromReplay=!1}}):this.data.isPresell?wx.navigateTo({url:"/subPages/shopping/orderhistory/order?orderUid=".concat(this.data.orderUid,"&isPresell=1&orderno=").concat(this.data.orderno),success:function(){t.globalData.fromReplay=!1}}):"茶饮行业"!=t.globalData.industry&&"餐饮行业"!=t.globalData.industry||this.data.orderno?wx.navigateTo({url:"/subPages/shopping/orderhistory/"+(this.data.isWholesaleIndustry?"supplier/":"")+"order?orderno="+this.data.orderno,success:function(){t.globalData.fromReplay=!1}}):(t.globalData.fromReplay=!1,wx.navigateTo({url:"/pages/fast/orderhistory/order"}))},navigateNowAppointment:function(){var e=this.data.order.ticketItems[0],t=e.attribute6,o=e.name,a="".concat(o).concat(t?"("+t+")":"");wx.navigateTo({url:"/trainingSubpages/pages/equestrian/appointmentList/index?keyword=".concat(a)})},navigateEvent:function(e){var t=e.currentTarget.dataset.type;wx.navigateTo({url:{lottery:"/accountSubpages/pages/account/lottery/lottery?fromreceipt=1"}[t]})},getROrderInfo:function(e){var r=this,n={storeId:t.storeId(),orderNumber:e,specDate:a.formatDate(new Date)};t.authRequest("wxapi/order/OrderFromRDetails",n,(function(e){if(e.successed){wx.setNavigationBarTitle({title:e.storeInfo.storeName});var a=e.orderSummary;a.ticketItems.map((function(e){var o=t.doAttrs(e);e.ticketItemAttributes&&e.ticketItemAttributes.map((function(e){o.push(e.attributeName)})),e.attributeStr=o.join("、")})),r.setData({order:a,storeInfo:e.storeInfo}),o.hideLoading()}else o.showMessage("订单信息错误，请重试！").then((function(){wx.navigateBack()}))}),(function(e){console.log(e),o.hideLoading(),o.showMessage("订单信息错误，请重试！").then((function(){wx.navigateBack()}))}),null,null,(function(){r.setData({loaded:!0})}))},getOrderInfo:function(e){var a=this,r={storeId:t.isHeadquarters()?t.parentModelUser():t.storeId(),orderNumber:e,incItemDiscount:!0};t.authRequest("wxapi/order/OrderDetails",r,(function(r){if(o.hideLoading(),r.successed){wx.setNavigationBarTitle({title:r.storeInfo.storeName});var n=r.orderSummary,i=n.payInfos&&n.payInfos.some((function(e){return 4==e.paymentMethodCode})),s=0,u=0;if(n.ticketItems.map((function(e){var o=t.doAttrs(e);e.ticketItemAttributes&&e.ticketItemAttributes.map((function(e){o.push(e.attributeName)})),e.originalPriceNum=Number(e.originalPrice),e.attributeStr=o.join("、"),i&&e.comment&&e.comment.indexOf("次卡消费")>=0&&(e.comment=e.comment.replace("次卡消费",""),e.passcardTxt="备注：次卡消费",s+=Number(e.sellPrice)*e.quantity,e.totalAmount=e.originalPrice,u+=e.quantity),e.discountInfo})),n.passcardCont=u,n.totalAmount=t.formatFloat(Number(n.totalAmount)-s,2),n.concessions=[],0==n.deliveryType&&n.shippingFee&&n.concessions.push({name:"配送费",price:n.shippingFee,symbol:""}),n.passcardCont>0&&n.concessions.push({name:"次卡抵扣",price:n.passcardCont,symbol:"-"}),n.packageFee>0&&n.concessions.push({name:"打包费",price:n.packageFee,symbol:""}),n.discountInfo){var d=JSON.parse(n.discountInfo);console.log("discountInfo",d),d.discountDetails.map((function(e){(e.IsOpenPromotionCoupon||24==e.ActivityType)&&n.concessions.push({name:e.ActivityName,price:e.DiscountAmount,symbol:"-"})}))}else n.reduction>0&&n.concessions.push({name:"优惠抵扣",price:n.reduction,symbol:"-"});if("茶饮行业"==t.globalData.industry||"餐饮行业"==t.globalData.industry){var c=wx.getStorageSync("FASTORDERNOLISTS")||[];c.map((function(t){if(t.orderNo==e){t.ticketItems=n.ticketItems,t.totalAmount=n.totalAmount,t.daySeq=n.daySeq,t.state=n.state,t.orderId=n.orderId,t.sn=n.sn,t.storeName=n.company,t.isOnlinePaymentCompleted=n.isOnlinePaymentCompleted,t.payInfos=n.payInfos;try{t.discountInfo=n.discountInfo?JSON.parse(n.discountInfo):""}catch(e){}t.rewardPoint=n.rewardPoint}})),wx.setStorageSync("FASTORDERNOLISTS",c)}a.setData({order:n,storeInfo:r.storeInfo,isVirtualProductOrder:r.isVirtualProductOrder||!1,qrcodeStr:0!=n.deliveryType&&n.orderNo?n.orderNo:null,isShowVirtualProductPickUpCode:"艺培行业"!==a.data.industry||!r.isVirtualProductOrderWithParent})}else o.showMessage("订单信息错误，请重试！").then((function(){wx.navigateBack()}))}),(function(e){o.hideLoading(),o.showMessage("订单信息错误，请重试！").then((function(){wx.navigateBack()}))}),null,null,(function(){a.setData({loaded:!0})}))},onHide:function(){},onShareAppMessage:function(e){if(console.log("分享",e),"button"===e.from){var t=e.target.dataset,o=t.customizeshare;if("fissionCoupon"===t.ot&&o)return o}},openMap:function(){var e=this.data.order.selfTakelocation,t=e.locationName,o=e.locationAddress,a=e.locationLatitude,r=e.locationLongitude;wx.openLocation({latitude:a,longitude:r,name:t,address:o})}}); 
 			}); 	require("subPages/shopping/receipt/receipt.js");
 		__wxRoute = 'subPages/shopping/commentList/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/commentList/index.js';	define("subPages/shopping/commentList/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp();Page({mixins:[require("../../../modules/colorMixin.js")],data:{},onLoad:function(n){n.uid&&this.setData({uid:n.uid})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){}}); 
 			}); 	require("subPages/shopping/commentList/index.js");
 		__wxRoute = 'subPages/shopping/uploadID/uploadID';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/uploadID/uploadID.js';	define("subPages/shopping/uploadID/uploadID.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../modules/weui/weui"),r=getApp();Page({data:{isUploaded:!1,isEditMode:!1,idCardName:"",idCardNo:"",frontPhoto:"",backPhoto:"",frontPhotoSrc:"",backPhotoSrc:""},onEditBtnTap:function(){this.setData({isEditMode:!0})},onSureBtnTap:function(){var o=this.data,r=o.idCardName,e=o.idCardNo,a=o.frontPhoto,s=o.backPhoto;this.isRightName(r)?this.isIdCard(e)?a?s?this.saveIdCardInfo({idCardName:r,idCardNo:e,frontPhoto:a,backPhoto:s}):t.showError("请上传身份证背面照"):t.showError("请上传身份证正面照"):t.showError("身份证号码不正确"):t.showError("姓名不正确")},onInputInput:function(o){this.data[o.currentTarget.dataset.key]=o.detail.value},onImageBoxTap:function(o){var t=this;if(this.data.isEditMode){var r=o.currentTarget.dataset.key;wx.chooseImage({count:1,sizeType:["compressed"],success:function(o){o.tempFilePaths[0]&&t.uploadIdCardPhoto(r,o.tempFilePaths[0])}})}},uploadIdCardPhoto:function(e,a){var s=this;r.authFileRequest("wxapi/customeraccount/UploadCustomerIDCardImage",{storeId:r.storeId()},a,(function(r){(r=JSON.parse(r)).successed?s.setData(o(o({},"".concat(e),r.result),"".concat(e,"Src"),a)):t.showError(r.message)}),(function(){t.showError("上传失败，请重试")}),"上传中")},saveIdCardInfo:function(o){var e=this;r.authRequest("wxapi/customeraccount/SaveCustomerIDCard",o,(function(o){o.successed?t.showMessage("身份证信息上传成功").then((function(){e.getOpenerEventChannel().emit("refreshIdCardInfo"),wx.navigateBack()})):t.showError(o.message)}),(function(o){console.log(o),t.showError()}),"正在保存")},loadIdCardInfo:function(){var o=this;r.authRequest("wxapi/customeraccount/GetCustomerIDCard",{includePhoto:!0},(function(r){if(r&&r.successed){var e=r.result,a=e.idCardName,s=e.idCardNo,n=e.frontPhoto,d=e.backPhoto,i=e.frontPhotoBase64,u=e.backPhotoBase64,c=a&&s,h=!c;o.setData({isUploaded:c,isEditMode:h,idCardName:a,idCardNo:s,frontPhoto:n,backPhoto:d,frontPhotoSrc:i,backPhotoSrc:u})}else t.showError("加载身份信息失败，请稍后再试")}),(function(o){console.log(o),t.showError()}),"加载中")},onLoad:function(o){this.loadIdCardInfo()},onShow:function(){},isIdCard:function(o){if(/^(^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$)|(^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])((\d{4})|\d{3}[Xx])$)$/.test(o)){if(18==o.length){for(var t=new Array(7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2),r=new Array(1,0,10,9,8,7,6,5,4,3,2),e=0,a=0;a<17;a++)e+=o.substring(a,a+1)*t[a];var s=e%11,n=o.substring(17);return 2==s?"X"==n||"x"==n:n==r[s]}return!0}return!1},isRightName:function(o){return/^[\u4e00-\u9fa5]{2,6}$/.test(o)}}); 
 			}); 	require("subPages/shopping/uploadID/uploadID.js");
 		__wxRoute = 'subPages/shopping/crossBorderShoppingTerms/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/crossBorderShoppingTerms/index.js';	define("subPages/shopping/crossBorderShoppingTerms/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({mixins:[require("../../../modules/colorMixin.js")],data:{},onSureBtnTap:function(){this.getOpenerEventChannel().emit("checkCrossBorderRadio"),wx.navigateBack()},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("subPages/shopping/crossBorderShoppingTerms/index.js");
 		__wxRoute = 'subPages/shopping/courseDetail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/courseDetail/index.js';	define("subPages/shopping/courseDetail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=getApp();Page({data:{},onLoad:function(n){var t=n.s,e=n.g,i=n.u;t&&e&&i?(o.getGuiderUid(t,e),o.authRequest("wxapi/AppointmentTrain/LoadProductWithPassProductUid",{productUid:i},(function(n){n.successed?n.result.data[0]?wx.redirectTo({url:"/trainingSubpages/pages/shopping/details/index?id=".concat(n.result.data[0].id)}):o.showError("未找到对应课程"):o.showError(n.message)}))):o.showError("参数错误")},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("subPages/shopping/courseDetail/index.js");
 		__wxRoute = 'subPages/shopping/comment-show/details/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/comment-show/details/index.js';	define("subPages/shopping/comment-show/details/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=getApp();Page({data:{commentShowDetails:{},commentShowImages:[]},onLoad:function(e){this.setCommentShowDetails()},setCommentShowDetails:function(){var e=this;this.getOpenerEventChannel().on("acceptData",(function(t){console.log(t),t.id&&(t.createDate=t.createDateTime.split(" ")[0],e.setData({commentShowDetails:t,commentShowImages:t.imgs}),e.setCommentShowImages(t.id))}))},setCommentShowImages:function(t){var a=this;e.authRequest("wxapi/Feedback/GetCommentImgs",{commentId:t},(function(e){e.successed&&a.setData({commentShowImages:e.result})}),(function(e){console.log(e)}),null,null)},onImageTap:function(e){var t=e.currentTarget.dataset.current;wx.previewImage({current:t,urls:this.data.commentShowImages})}}); 
 			}); 	require("subPages/shopping/comment-show/details/index.js");
 		__wxRoute = 'subPages/shopping/comment-show/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/comment-show/list/index.js';	define("subPages/shopping/comment-show/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp();Page({data:{_uid:null,pageIndex:0,loadOver:!1,commentShowLeftList:[],commentShowRightList:[]},onLoad:function(t){var e=t.uid;e&&(this.setData({_uid:e}),this.setCommentShowList())},onReachBottom:function(){var t=this.data,e=t.pageIndex;t.loadOver||this.setCommentShowList(e+1)},setCommentShowList:function(){var e=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;t.authRequest("wxapi/Feedback/GetProductNiceComments",{productUid:this.data._uid,pageIndex:o,pageSize:20},(function(t){if(t.successed){var n=e.data,a=n.commentShowLeftList,i=n.commentShowRightList,s=t.result.comments;s.forEach((function(t,e){e%2==0?a.push(t):i.push(t)})),e.setData({pageIndex:o,commentShowLeftList:a,commentShowRightList:i,loadOver:s.length<20})}}),(function(t){console.log(t)}),"加载中",null)},onCommnentShowTap:function(t){var e=t.currentTarget.dataset.item;console.log(e),wx.navigateTo({url:"/subPages/shopping/comment-show/details/index",success:function(t){t.eventChannel.emit("acceptData",e)}})}}); 
 			}); 	require("subPages/shopping/comment-show/list/index.js");
 		__wxRoute = 'subPages/shopping/externalPay/externalPay';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/externalPay/externalPay.js';	define("subPages/shopping/externalPay/externalPay.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../modules/server/fetch.js").fetch,r=require("../../../modules/store/user-info.js"),t=r.userInfoStore,o=(r.refreshUserInfoStore,getApp());Page({mixins:[require("../../../modules/colorMixin.js")],data:{payUrl:null,orderNo:null,page:null},onLoad:function(e){e.payurl&&(this.setData({payUrl:decodeURIComponent(e.payurl),orderNo:e.orderno,page:e.page}),e.runpath&&(this.runPath=decodeURIComponent(e.runpath)),this._orderRunTimerCont=0,"customerPay"==this.page&&(this._beforBalance=t.get("balance")))},onHide:function(){this._isHideViewDone=!0,this._orderRunTimer&&clearTimeout(this._orderRunTimer)},onShow:function(){if(this.data.orderNo&&this._isHideViewDone)switch(this.data.page){case"customerPay":this.mesNum=1,this.runCallback(this.checkOrderInfo);break;case"group":case"seckill":case"bargain":case"passPro":this.mesNum=2,this.runCallback(this.checkReceipt);break;case"passcard":case"privilege":case"giftPackage":case"prepaidCard":this.mesNum=3,this.runCallback(this.checkOrderInfo);break;case"coupon":this.mesNum=5,this.runCallback(this.checkOrderInfo);break;case"normal":this.mesNum=4,this.runCallback(this.getOrderDetail);break;case"apptOrder":this.mesNum=6,this.runCallback(this.checkReceipt)}},runCallback:function(e){var r=this;setTimeout((function(t){!function t(){e&&e((function(e){if(r._orderRunTimerCont<8)wx.showLoading({title:"查询支付结果...."}),r._orderRunTimer=setTimeout((function(){t()}),300*r._orderRunTimerCont),r._orderRunTimerCont++;else{if(4==r.mesNum)return void wx.reLaunch({url:"/subPages/shopping/orderhistory/order?orderno="+r.data.orderNo});wx.showModal({title:"提示",content:{1:"支付查询失败，请到余额记录查看是否充值成功",2:"支付查询失败，请至订单查看。",6:"支付查询失败，请至预约订单查看。"}[r.mesNum]||"支付查询失败",showCancel:!1})}}))}()}),400)},checkBalance:function(e){},checkReceipt:function(r){var t=this;e({url:"wxapi/order/receipt",params:{id:this.data.orderNo,includeDetails:!0,includeCategory:!1},isShowMessage:!1}).then((function(e){e.TicketSummary&&1==e.TicketSummary.isOnlinePaymentCompleted?wx.redirectTo({url:t.runPath}):r&&r()})).catch(r)},checkOrderInfo:function(r){var t=this;e({url:"wxapi/OrderCoupon/GetOrderInfo",params:{orderNo:this.data.orderNo},isShowMessage:!1}).then((function(e){console.log("GetOrderInfo..",e),1==e.isOnlinePaymentCompleted?wx.redirectTo({url:t.runPath}):r&&r()})).catch(r)},getOrderDetail:function(r){var t=this,i=this.data.orderNo;e({url:"wxapi/order/OrderDetails",params:{orderNumber:i,incItemDiscount:!0}}).then((function(e){var a=e.orderSummary;if(1==a.isOnlinePaymentCompleted||t._orderRunTimerCont>8){var n=wx.getStorageSync("FASTORDERNOLISTS")||[];n.map((function(e){if(e.orderNo==i){e.ticketItems=a.ticketItems,e.totalAmount=a.totalAmount,e.originalTotalAmount=a.originalTotalAmount,e.daySeq=a.daySeq,e.state=a.state,e.orderId=a.orderId,e.sn=a.sn,e.appointmentTime=a.deliveryTime||a.reservationTime,e.deliveryType=a.deliveryType,e.storeName=a.company,e.isOnlinePaymentCompleted=a.isOnlinePaymentCompleted,e.payInfos=a.payInfos;try{e.discountInfo=a.discountInfo?JSON.parse(a.discountInfo):""}catch(e){}e.rewardPoint=a.rewardPoint}})),wx.setStorageSync("FASTORDERNOLISTS",n),wx.hideLoading(),["茶饮行业","餐饮行业"].indexOf(o.globalData.industry)>=0?wx.redirectTo({url:"/pages/fast/orderhistory/order?ispaymentin=1"}):wx.redirectTo({url:"/subPages/shopping/receipt/receipt?orderno=".concat(i)})}else r&&r()}))},_orderRunTimerCont:0,clipboard:function(){this.data.payUrl&&wx.setClipboardData({data:this.data.payUrl,success:function(e){},fail:function(e){console.log(e)}})}}); 
 			}); 	require("subPages/shopping/externalPay/externalPay.js");
 		__wxRoute = 'subPages/shopping/orderhistory/couponOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/couponOrder.js';	define("subPages/shopping/orderhistory/couponOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=getApp(),e=require("../../../modules/weui/weui.js");Page({data:{currencySymbol:"￥"},onLoad:function(t){var n=this;this.setData({currencySymbol:a.getCurrencySymbol()});var c=this.getOpenerEventChannel();c?c.on("info",(function(e){console.log(e),n.setData({currencySymbol:a.getCurrencySymbol(),info:e})})):e.showMessage("获取订单详情错误！").then((function(){wx.navigateBack()}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},goRuleDetails:function(){var a=this.data.info,e=a.type,t=a.txtProUid;if(t&&e){var n="";switch(e){case"优惠券":n="/accountSubpages/pages/account/buyCouponDetails/buyCouponDetails?uid=".concat(t);break;case"次卡":n="/accountSubpages/pages/account/buyPassDetails/buyPassDetails?uid=".concat(t);break;case"礼品包":n="/accountSubpages/pages/account/buyGiftDetails/buyGiftDetails?uid=".concat(t);break;case"预付卡":n="/accountSubpages/pages/account/buyPrepaidCardDetails/buyPrepaidCardDetails?uid=".concat(t,"&id=1");break;case"权益卡":n="/accountSubpages/pages/account/buyPrivilegeCard/buyPrivilegeCard?uid=".concat(t)}n&&wx.navigateTo({url:n})}}}); 
 			}); 	require("subPages/shopping/orderhistory/couponOrder.js");
 		__wxRoute = 'subPages/shopping/storeDisplays/storeDisplays';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/storeDisplays/storeDisplays.js';	define("subPages/shopping/storeDisplays/storeDisplays.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../modules/server/fetch").fetch,t=require("../../../modules/store/store-Info").storeInfoStore,s=getApp();Page({data:{shopUrl:"",isActive:!0,storeName:"",address:"",distance:0,tel:"",bgStyle:""},onLoad:function(e){var s=e.color,i=t.get("rawData"),r=i.storeName,o=i.address,n=i.distanceInMeter,a=void 0===n?0:n,d=i.storeUserId,u=i.tel,c=(a/1e3).toFixed(1);this.setData({storeName:r,address:o,distance:c,tel:u,bgStyle:"background-color: ".concat(s),acitveStoreUserId:d}),this.loadStorePhotos(),this.loadshopList()},loadStorePhotos:function(){var t=this;e({url:"wxapi/store/LoadStorePhotos",params:{},isShowLoading:!0,isShowMessage:!0}).then((function(e){var s=e.storePhotos,i=void 0===s?[]:s;t._storePhotos=i;var r=i.find((function(e){return e.userId==t.data.acitveStoreUserId}))||{};t.setData({shopUrl:r.imgPath})}))},loadshopList:function(){var t=this;wx.getLocation({type:"wgs84",success:function(i){var r=i.latitude,o=i.longitude;e({url:"wxapi/store/NearbyStoreList",params:{latitude:r,longitude:o,forMiniAppOnly:!0,includeBizDetail:!0,pageIndex:1,pageSize:999,includeShippingRule:!1,includeCloseStore:!0,filter:"",ignoreStoreIds:s.getGlobalByKey("_excludeStoreIds")}}).then((function(e){if(e.successed){var s=e.data.stores.map((function(e){var s=t.getShippingTimeTxt(e),i="营业中",r=e.StoreName,o=e.Address,n=e.DistanceInKm,a=e.StoreId,d=e.Tel;return 0==e.Status?(i="暂停营业",2):e.IsBizClosed?(i="打烊",1):e.IsOutOfBizTime&&(i="接受预定"),{StoreName:r,Address:o,DistanceInKm:n,StoreId:a,tipTxt:i,shippingTimeTxt:s,Tel:d}}));t._storesCache=s,t.setData({stores:s}),t.lngLatToAddress(r,o,e.data.stores)}}))}})},lngLatToAddress:function(t,s){var i=this;e({url:"wxapi/order/LngLatToAddress",params:{latitude:t,longitude:s},checkSuccessField:!1}).then((function(e){e.city&&"[]"!=e.city||(e.city=["重庆市","北京市","天津市","上海市"].some((function(t){return t==e.province}))?e.province:e.district),i.setData({nearyShopNum:i._storesCache.filter((function(t){return t.Address.indexOf(e.city)>=0})).length})}))},getShippingTimeTxt:function(e){var t=function(e){return"string"==typeof e?e.substring(0,5):e},s=e,i="";(s.BizTimeConfig&&s.BizTimeConfig.BusinessBeginTime&&(i=t(s.BizTimeConfig.BusinessBeginTime)+"~"+t(s.BizTimeConfig.BusinessEndTime)),s.BizTimeConfig.BusinessTimePlus)&&(i+=";"+JSON.parse(s.BizTimeConfig.BusinessTimePlus).map((function(e){return t(e.begin)+"~"+t(e.end)})).join(";"));return i},selectShop:function(e){var t=e.currentTarget.dataset.id,s=this._storesCache.find((function(e){return e.StoreId==t})),i=this._storePhotos.find((function(e){return e.userId==t}))||{};this.setData({storeName:s.StoreName,address:s.Address,distance:s.DistanceInKm,tel:s.Tel,shopUrl:i.imgPath,isActive:t==this.data.acitveStoreUserId})},searchShop:function(e){var t=e.detail.value,s=[],i=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return e.indexOf(t)>=0};s=t?this._storesCache.filter((function(e){return i(e.StoreName)||i(e.Address)||i(e.Tel)})):this._storesCache,this.setData({stores:s})}}); 
 			}); 	require("subPages/shopping/storeDisplays/storeDisplays.js");
 		__wxRoute = 'subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.js';	define("subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{},onLoad:function(s){this.setData({shipInfosArr:JSON.parse(s.shipInfos)})},onReady:function(){}}); 
 			}); 	require("subPages/shopping/orderhistory/logisticsInfoPage/logisticsPage.js");
 		__wxRoute = 'subPages/shopping/partPacked/partPacked';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/partPacked/partPacked.js';	define("subPages/shopping/partPacked/partPacked.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../modules/behavior/store").themeStyleStoreBehavior,a=require("../../../modules/server/fetch").fetch,r=require("../../../modules/services/cartService"),c=require("../../../modules/services/productService"),i=c.processCartAttrs,u=c.formetAttributeShow,s=r.initCartService(),o=getApp();Page({behaviors:[e],data:{cartItems:[],isAllSelect:!1,selectItemIds:{}},onLoad:function(t){var e=this;this._initialIds=JSON.parse(t.cartIds),this.setData({isBuyNow:1==t.isBuyNow,selectItemIds:this._initialIds}),1==t.isBuyNow?this.formatCartItems(JSON.parse(o.globalData._payViewPartPackedProductCache.buyNow)):s.doLoad((function(){e.formatCartItems(s.find())}))},onUnload:function(){o.globalData._payViewPartPackedProductCache=null,delete o.globalData._payViewPartPackedProductCache},formatCartItems:function(t){var e=this,a=this.formatCombo(t.filter((function(t){return!0!==t.excluded})));console.log("result",a);var r=[];a.forEach((function(t,a){if(t.productItems)r.push(t);else{if(t.attrStr=i(t.CartItemAttributes.concat(u(t).map((function(t){return{attributeName:t,attributeValue:0}}))),"attributeName").map((function(t){return t.attributeName})).join("、"),t.CartItemId||(t.CartItemId=String(a)),e.data.isBuyNow){var c=o.globalData._payViewPartPackedProductCache.cartItems[a];t.ImageName=c.imageName,t.ProductName=c.productName}r.push(t)}})),this.setData({cartItems:r}),this.checkAllSelect()},checkAllSelect:function(){var t=this.data,e=t.cartItems,a=t.selectItemIds,r=!0;e.forEach((function(t){a[t.CartItemId]||(r=!1)})),this.setData({isAllSelect:r})},activeItem:function(t){var e=t.currentTarget.dataset.id,a=this.data.selectItemIds||{};a[e]=!a[e],this.setData({selectItemIds:a}),this.checkAllSelect()},activeAll:function(t){var e={},a=!this.data.isAllSelect;this.data.cartItems.map((function(t){e[t.CartItemId]=a})),this.setData({isAllSelect:a,selectItemIds:e})},confirm:function(e){var r=this.data,c=r.isBuyNow,i=r.selectItemIds,u=r.cartItems,o=getCurrentPages(),m=o[o.length-2],d=0,l={};if(c){var n,I=(n=u.filter((function(t){return!t.productItems}))).concat.apply(n,t(u.filter((function(t){return t.productItems})).map((function(t){return t.productItems}))));I.forEach((function(t){t.PackageSerial&&void 0!==i["p"+t.PackageSerial]?(t.TakeAwayNum=i["p"+t.PackageSerial]?t.PackageNum:-1,i["p"+t.PackageSerial]&&!l[t.PackageSerial]&&(l[t.PackageSerial]=!0,d+=t.PackageNum)):(void 0!==i[t.CartItemId]&&(t.TakeAwayNum=i[t.CartItemId]?t.ProductNum:-1),i[t.CartItemId]&&(d+=t.ProductNum)),delete t.CartItemId})),m.setData({buyProductJSON:JSON.stringify(I)}),m.setPartCartItems&&m.setPartCartItems(i,d),wx.navigateBack()}else{var P=[];s.items.forEach((function(t){t.PackageSerial&&void 0!==i["p"+t.PackageSerial]?(P.push({SourceCartItemId:t.CartItemId,TakeAwayNum:i["p"+t.PackageSerial]?t.PackageNum:-1,ProductNum:t.ProductNum}),i["p"+t.PackageSerial]&&!l[t.PackageSerial]&&(l[t.PackageSerial]=!0,d+=t.PackageNum)):void 0!==i[t.CartItemId]&&(P.push({SourceCartItemId:t.CartItemId,TakeAwayNum:i[t.CartItemId]?t.ProductNum:-1,ProductNum:t.ProductNum}),i[t.CartItemId]&&(d+=t.ProductNum))})),a({url:"wxapi/shopcart/syncshopcartv2",params:{shopcartItems:JSON.stringify(P),needProductInfo:!1,isMerge:!0,allowRepeatAttribute:!0}}).then((function(t){m.setPartCartItems&&m.setPartCartItems(i,d),wx.navigateBack()}))}},formatCombo:function(t){var e={},a=[];for(var r in t.forEach((function(t){t.PackageSerial?e[t.PackageSerial]?e[t.PackageSerial].push(t):e[t.PackageSerial]=[t]:a.push(t)})),e){var c=e[r],i={CartItemId:"p"+r,ImageName:c[0].PackageImg,ProductName:c[0].PackageName,attrStr:c.map((function(t){return t.ProductName+(t.ProductNum>1?"x"+t.ProductNum:"")})).join("、"),ProductNum:c[0].PackageNum,productItems:c};a.push(i)}return a}}); 
 			}); 	require("subPages/shopping/partPacked/partPacked.js");
 		__wxRoute = 'subPages/shopping/attributeDetails/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/attributeDetails/index.js';	define("subPages/shopping/attributeDetails/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp();Page({mixins:[require("../../../modules/colorMixin.js")],data:{attrCommonData:null,showAttrCommonView:!0,buyType:2},onLoad:function(a){this.setData({attrCommonData:t.globalData._fullPageAttributeDataCache,buyType:a.buyType})},tapCloseAttrsFn:function(t){wx.navigateBack()}}); 
 			}); 	require("subPages/shopping/attributeDetails/index.js");
 		__wxRoute = 'subPages/shopping/selfPickingSelection/selfPickingSelection';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/shopping/selfPickingSelection/selfPickingSelection.js';	define("subPages/shopping/selfPickingSelection/selfPickingSelection.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../modules/client/api").showToast,o=require("../../../modules/server/fetch").fetch,n=require("../../../modules/store/preference-setting").preferenceSettingStore;Page({mixins:[require("../../../modules/colorMixin.js")],data:{shopList:[],showMap:!0,isShowCitiesView:!1,markers:[],mapCenter:{latitude:24.476121,longitude:118.192338},activeShop:null},onLoad:function(t){this.loadSelfTakePoints(t)},loadSelfTakePoints:function(t){var a=this,n=t.uid,s={},r=function(t){var r=t.latitude,c=void 0===r?"":r,l=t.longitude,d=void 0===l?"":l,u=t.errMsg;c&&d&&(a._mapCenter={latitude:c,longitude:d},a.setData({mapCenter:{latitude:c,longitude:d},mayLgCircles:[{latitude:c,longitude:d,color:a.data.primaryTheme||"#FE9A69",radius:5,strokeWidth:10,fillColor:a.data.primaryTheme||"#FE9A69"}]})),console.log("errMsg",u),o({url:"/wxapi/checkout/GetSelfTakelocations",params:{latitude:c,longitude:d,needLastLocation:!0}}).then((function(t){if(t.locations){var o,r=n||t.lastLocationUid;a._mealList=t.locations.map((function(t){var a;return t.distance=(a=t.Distance)?a>1e5?">100km":a>1e3?Number((a/1e3).toFixed(2))+"km":a+"m":"",function(t){var e=t.locationAddress,a=e.indexOf("内蒙古")>=0?e.match(/.+?(省|市|自治区|自治州|县|区)/g):e.match(/.+?(省|市|自治区|自治州|县|区|盟|旗)/g),o=i(a||[],2),n=o[0],r=void 0===n?e.slice(0,3):n,c=o[1],l=void 0===c?e.slice(3,6):c;if(t.province=r,t.city=l,s[r]){var d,u=null===(d=s[r])||void 0===d?void 0:d.find((function(t){return t.city==l}));u?u.shops.push(t):s[r].push({city:l,shops:[t]})}else s[r]=[{city:l,shops:[t]}]}(t),e(e({},t),{},{uid:t.txtUid,selected:r==t.txtUid})}));var c=a._mealList[0].city,l=a._mealList[0].province,d=null===(o=s[l].find((function(t){return t.city==c})))||void 0===o?void 0:o.shops;a._mealList.length<20&&(d=a._mealList);var u=d.find((function(t){return t.selected}));a.setData({shopList:d,activeCity:c,activeProvince:l,provinces:Object.keys(s),provinceObj:s,activeShop:u}),a.setMapShops()}}))};wx.getLocation({type:"gcj02",success:r,fail:r})},toggleCitiesTShow:function(){this.setData({isShowCitiesView:!this.data.isShowCitiesView,showMap:!this.data.showMap})},bindSelectedProvince:function(t){var e=t.currentTarget.dataset.name;this.setData({activeProvince:e})},bindSelectedCity:function(t){var e,i=t.currentTarget.dataset.name,a=this.data,o=a.provinceObj,n=a.activeProvince;this.setData({activeCity:i,shopList:null===(e=o[n].find((function(t){return t.city==i})))||void 0===e?void 0:e.shops}),this.setMapShops(),this.toggleCitiesTShow()},enterSearch:function(){this.setData({showSearchView:!0,showMap:!1})},closeSearch:function(){var t,e=this.data,i=e.provinceObj,a=e.activeProvince,o=e.activeCity;this.setData({showSearchView:!1,keyInput:"",showMap:!0,shopList:null===(t=i[a].find((function(t){return t.city==o})))||void 0===t?void 0:t.shops},this.setMapShops)},bindKeyInput:function(t){this.setData({keyInput:t.detail.value}),this.setData({shopList:this._mealList.filter(this.filterRawStore)})},setMapShops:function(){var t=this.data.shopList.filter((function(t){return t.locationLatitude&&t.locationLongitude})).map((function(t){return{id:t.id,latitude:t.locationLatitude,longitude:t.locationLongitude,width:34,height:34,iconPath:n.get("defaultMapMarkerIcon"),callout:{content:t.locationName,color:"#333333",borderRadius:17,bgColor:"#ffffff",padding:8,textAlign:"center",display:"ALWAYS"}}}));this.setData({markers:t})},filterRawStore:function(t){var e=this.data.keyInput.trim().toLowerCase();return!e||(t.locationName.toLowerCase().indexOf(e)>=0||t.locationAddress.toLowerCase().indexOf(e)>=0)},selectShop:function(e){var i=e.detail.value,o=this.data.shopList,n=o.findIndex((function(t){return t.id==i})),s=o[n],r=s.locationLatitude,c=s.locationLongitude;this.setData(t({activeShop:s},"shopList[".concat(n,"].selected"),!0)),r&&c?this.setData({mapCenter:{latitude:r,longitude:c}}):a("当前自取地址未设置经纬度")},confirm:function(){var t=this.data.activeShop;if(t){var e=getCurrentPages(),i=e[e.length-2];i&&(i.setData({selfPickupPoint:t}),wx.navigateBack())}}}); 
 			}); 	require("subPages/shopping/selfPickingSelection/selfPickingSelection.js");
 	