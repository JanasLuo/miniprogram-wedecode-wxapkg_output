/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx2=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx2:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
function gz$gwx2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_1
__WXML_GLOBAL__.ops_cached.$gwx2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'people_inner'])
Z([[7],[3,'innerStyle']])
Z([[7],[3,'openInputNumView']])
Z([3,'people_box'])
Z([[7],[3,'showOtherNum']])
Z([[7],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_1
}
function gz$gwx2_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_2)return __WXML_GLOBAL__.ops_cached.$gwx2_2
__WXML_GLOBAL__.ops_cached.$gwx2_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSelf']])
Z([3,'page w-full h-screen flex flex-col fixed inset-0 '])
Z([[7],[3,'pageStyle']])
Z([[7],[3,'headBgImage']])
Z([[7],[3,'products']])
Z([3,'id'])
Z([3,'selectProduct'])
Z([a,[3,'product '],[[2,'?:'],[[6],[[7],[3,'cartMap']],[[6],[[7],[3,'item']],[3,'id']]],[1,'product__on'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isOutOfStock']],[1,'product__out'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'enable']],[1,0]])
Z([[6],[[7],[3,'cartMap']],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'footer pb-safe bg-white'])
Z([[6],[[7],[3,'selections']],[3,'length']])
Z([3,'confirmSelect'])
Z([3,'line-height: 104rpx; border-radius:12rpx 0 0 12rpx'])
Z([3,'32rpx'])
Z([3,'0rpx 88rpx'])
Z([3,'244rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_2);return __WXML_GLOBAL__.ops_cached.$gwx2_2
}
function gz$gwx2_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_3)return __WXML_GLOBAL__.ops_cached.$gwx2_3
__WXML_GLOBAL__.ops_cached.$gwx2_3=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx2_3);return __WXML_GLOBAL__.ops_cached.$gwx2_3
}
function gz$gwx2_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_4)return __WXML_GLOBAL__.ops_cached.$gwx2_4
__WXML_GLOBAL__.ops_cached.$gwx2_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cell'])
Z([[7],[3,'customStyle']])
Z([[6],[[7],[3,'template']],[3,'isShowNumber']])
Z([[2,'||'],[[6],[[7],[3,'template']],[3,'isShowService']],[[6],[[7],[3,'template']],[3,'isShowScan']]])
Z([3,'cell_ft'])
Z([[6],[[7],[3,'template']],[3,'isShowScan']])
Z([[6],[[7],[3,'template']],[3,'isShowService']])
Z([3,'closeModal'])
Z([3,'center'])
Z([[7],[3,'showModal']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isRing']]],[[6],[[7],[3,'template']],[3,'services']]],[[6],[[6],[[7],[3,'template']],[3,'services']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_4);return __WXML_GLOBAL__.ops_cached.$gwx2_4
}
function gz$gwx2_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_5)return __WXML_GLOBAL__.ops_cached.$gwx2_5
__WXML_GLOBAL__.ops_cached.$gwx2_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_5);return __WXML_GLOBAL__.ops_cached.$gwx2_5
}
function gz$gwx2_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_6)return __WXML_GLOBAL__.ops_cached.$gwx2_6
__WXML_GLOBAL__.ops_cached.$gwx2_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_6);return __WXML_GLOBAL__.ops_cached.$gwx2_6
}
function gz$gwx2_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_7)return __WXML_GLOBAL__.ops_cached.$gwx2_7
__WXML_GLOBAL__.ops_cached.$gwx2_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeSelf'])
Z([3,'center'])
Z([[7],[3,'show']])
Z([a,[3,'box '],[[2,'?:'],[[7],[3,'showInput']],[1,'show-input'],[1,'']]])
Z([[7],[3,'showInput']])
Z([a,[3,'btns '],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'showCancel']]],[[2,'!'],[[7],[3,'showConfirm']]]],[1,'center'],[1,'']]])
Z([[7],[3,'showCancel']])
Z([[7],[3,'showConfirm']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_7);return __WXML_GLOBAL__.ops_cached.$gwx2_7
}
function gz$gwx2_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_8)return __WXML_GLOBAL__.ops_cached.$gwx2_8
__WXML_GLOBAL__.ops_cached.$gwx2_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindMasktap'])
Z([3,'bottom'])
Z([[7],[3,'isShowSelf']])
Z([3,'10000'])
Z([a,[3,'page_contian '],[[2,'?:'],[[7],[3,'isCartChecked']],[1,'ruleType_2'],[1,'']]])
Z([[7],[3,'isCartChecked']])
Z([[7],[3,'products']])
Z([3,'id'])
Z([3,'selectItem'])
Z([a,[3,'item  '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'cartMaps']],[[6],[[7],[3,'item']],[3,'id']]],[3,'num']],[1,0]],[1,'item_on'],[1,'']],[3,'  '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isOutOfStock']],[1,'out_stock'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'attribute6']])
Z(z[5])
Z([3,'tapAdd'])
Z([3,'tapMinus'])
Z(z[10])
Z([1,true])
Z([[2,'||'],[[6],[[6],[[7],[3,'cartMaps']],[[6],[[7],[3,'item']],[3,'id']]],[3,'num']],[1,0]])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx2_8);return __WXML_GLOBAL__.ops_cached.$gwx2_8
}
function gz$gwx2_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_9)return __WXML_GLOBAL__.ops_cached.$gwx2_9
__WXML_GLOBAL__.ops_cached.$gwx2_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_9);return __WXML_GLOBAL__.ops_cached.$gwx2_9
}
function gz$gwx2_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_10)return __WXML_GLOBAL__.ops_cached.$gwx2_10
__WXML_GLOBAL__.ops_cached.$gwx2_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_10);return __WXML_GLOBAL__.ops_cached.$gwx2_10
}
function gz$gwx2_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_11)return __WXML_GLOBAL__.ops_cached.$gwx2_11
__WXML_GLOBAL__.ops_cached.$gwx2_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page_inner'])
Z([[7],[3,'primaryColor']])
Z([[6],[[7],[3,'product']],[3,'productImages']])
Z([[6],[[7],[3,'product']],[3,'productVideoPath']])
Z([[7],[3,'loadDone']])
Z([3,'page_body'])
Z([[6],[[7],[3,'product']],[3,'description']])
Z([[6],[[7],[3,'product']],[3,'productTags']])
Z([3,'true'])
Z(z[7])
Z([[2,'>'],[[6],[[7],[3,'product']],[3,'productOriginalPrice']],[[6],[[7],[3,'product']],[3,'sellPrice']]])
Z([[7],[3,'detailId']])
Z(z[11])
Z([[7],[3,'productSpu']])
Z([[2,'!'],[[7],[3,'hideShippingCart']]])
Z([3,'showCart'])
Z([3,'ppg_item'])
Z([3,'none'])
Z([[2,'>'],[[7],[3,'totalInCart']],[1,0]])
Z([[7],[3,'showAttrCommonView']])
Z([[7],[3,'product']])
Z([3,'tapCloseAttrsFn'])
Z([1,0])
Z([1,true])
Z(z[23])
Z([1,1])
Z(z[19])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx2_11);return __WXML_GLOBAL__.ops_cached.$gwx2_11
}
function gz$gwx2_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_12)return __WXML_GLOBAL__.ops_cached.$gwx2_12
__WXML_GLOBAL__.ops_cached.$gwx2_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'primaryColor']])
Z([[7],[3,'showInputConfirm']])
Z([3,'closeConfirm'])
Z([3,'联系服务员获取验证码'])
Z([3,'请输入验证码'])
Z([[7],[3,'inputFocus']])
Z([[7],[3,'showConfirm']])
Z([1,true])
Z([3,'验证码下单'])
Z([[7],[3,'showOpenTableConfirm']])
Z([3,'openCancel'])
Z([3,'openConfirm'])
Z([3,'关闭，先点单'])
Z([3,'刷新，已开台'])
Z([3,'当前桌台未开台，请联系服务人员开台'])
Z([[7],[3,'showOpenTableAlter']])
Z(z[8])
Z([3,'提示'])
Z([[2,'!'],[[7],[3,'loadDone']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_12);return __WXML_GLOBAL__.ops_cached.$gwx2_12
}
function gz$gwx2_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_13)return __WXML_GLOBAL__.ops_cached.$gwx2_13
__WXML_GLOBAL__.ops_cached.$gwx2_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'laodDone']],[[2,'>'],[[6],[[6],[[7],[3,'orderData']],[3,'CartOrderItems']],[3,'length']],[1,0]]])
Z([3,'pages'])
Z([[7],[3,'primaryColor']])
Z([3,'tabel_inner'])
Z([a,[3,'products line '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'orderData']],[3,'CartOrderItems']],[3,'length']],[1,3]],[1,'hasMixHeihgt'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isShowAllProHeight']],[1,'showAllHeight'],[1,'']]])
Z([3,'proItem'])
Z([[6],[[7],[3,'orderData']],[3,'CartOrderItems']])
Z([3,'cartIdx'])
Z([3,'pro_bd'])
Z([[2,'&&'],[[6],[[7],[3,'proItem']],[3,'cartItemAttributes']],[[2,'>'],[[6],[[6],[[7],[3,'proItem']],[3,'cartItemAttributes']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'proItem']],[3,'comment']])
Z([[2,'>'],[[6],[[6],[[7],[3,'orderData']],[3,'CartOrderItems']],[3,'length']],[1,3]])
Z([[2,'>'],[[7],[3,'seatingFee']],[1,0]])
Z([[7],[3,'isPayFirst']])
Z([[7],[3,'availablePromotionCoupons']])
Z([3,'changeCoupons'])
Z([3,'tableShoppingCart'])
Z([[7],[3,'combinePromotionCouponUids']])
Z([3,'AvailableCoupons'])
Z([[7],[3,'isLogin']])
Z([[2,'>'],[[7],[3,'serviceFee']],[1,0]])
Z([[7],[3,'hasTimeServiceFee']])
Z([[6],[[7],[3,'orderData']],[3,'comment']])
Z([3,'selectPayMethod'])
Z([3,'ppg_payments'])
Z([[7],[3,'paymethods']])
Z([3,'paymethod_item'])
Z([[2,'+'],[1,'pay_'],[[6],[[7],[3,'item']],[3,'Code']]])
Z([3,'ppg_flex ppg_topLine'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'Code']],[1,2]])
Z(z[19])
Z([[2,'>'],[[7],[3,'totalPrice']],[[2,'+'],[[7],[3,'customerBalance']],[[2,'?:'],[[7],[3,'isApplyShoppingCard']],[[7],[3,'shoppingCardMoney']],[1,0]]]])
Z([[2,'!'],[[7],[3,'notUesPay']]])
Z(z[29])
Z([[2,'>'],[[7],[3,'shoppingCardMoney']],[1,0]])
Z([[6],[[7],[3,'storeInfo']],[3,'AllowRecharge']])
Z(z[32])
Z(z[13])
Z([[2,'&&'],[[7],[3,'laodDone']],[[2,'=='],[[6],[[6],[[7],[3,'orderData']],[3,'CartOrderItems']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_13);return __WXML_GLOBAL__.ops_cached.$gwx2_13
}
function gz$gwx2_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_14)return __WXML_GLOBAL__.ops_cached.$gwx2_14
__WXML_GLOBAL__.ops_cached.$gwx2_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMarketingPops']])
Z([3,'下单成功'])
Z([[7],[3,'primaryColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_14);return __WXML_GLOBAL__.ops_cached.$gwx2_14
}
function gz$gwx2_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_15)return __WXML_GLOBAL__.ops_cached.$gwx2_15
__WXML_GLOBAL__.ops_cached.$gwx2_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([[7],[3,'headerWidgets']])
Z([3,'name'])
Z([a,[3,'ppg_widget_item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[1,' ppg_fixed'],[1,'']]])
Z([[7],[3,'idx']])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[[2,'+'],[[2,'+'],[1,'position: sticky;top:'],[[7],[3,'noticeTopHeight']]],[1,'px;']],[1,'']],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'搜索']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'template']],[3,'displayType']],[1,1]]],[[2,'+'],[[2,'+'],[1,'z-index:99;position: -webkit-sticky;position: sticky;top: '],[[7],[3,'topBarHeight']]],[1,'px;left:0;display: block;']],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'辅助线']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标题']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'文本']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'左图右文']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'公告']]])
Z([[6],[[7],[3,'item']],[3,'template']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'拼单']])
Z(z[7])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'智能单列']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'智能双列']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'三列商品']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'智能列表']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'滑动商品']]])
Z([3,'onCoursesBuy'])
Z([3,'tapOpenAttrsFn'])
Z([[7],[3,'headerHeight']])
Z(z[7])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'轮播图']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'单列图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'多图滑动']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'热区图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'分格海报']]])
Z([3,'点单'])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'服务方式']])
Z([3,'服务方式'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']])
Z([3,'tapCategoryFn'])
Z([[7],[3,'categories']])
Z([[7],[3,'firstCategory']])
Z([3,'TopView'])
Z([3,'TopCategoryList'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'优惠券']])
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
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签商品']])
Z(z[11])
Z(z[12])
Z(z[7])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'店招信息']],[[2,'!'],[[7],[3,'ignoreTableNo']]]])
Z([3,'changePeople'])
Z(z[7])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'桌台信息']],[[2,'!'],[[7],[3,'ignoreTableNo']]]])
Z(z[42])
Z(z[12])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'第三方券']])
Z([1,1])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx2_15);return __WXML_GLOBAL__.ops_cached.$gwx2_15
}
function gz$gwx2_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_16)return __WXML_GLOBAL__.ops_cached.$gwx2_16
__WXML_GLOBAL__.ops_cached.$gwx2_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movable_area '])
Z([3,'movablePage'])
Z([[7],[3,'primaryColor']])
Z([3,'getBarInfo'])
Z([3,'NavBar'])
Z([[7],[3,'navOpacity']])
Z([a,[3,'z-index:99999;'],[[2,'?:'],[[7],[3,'hideNav']],[1,'position: absolute;left: 0;'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'navOpacity']],[1,0]],[1,'display:none;'],[1,'']]])
Z([[2,'||'],[[7],[3,'pageTitle']],[1,'点单页面']])
Z([[7],[3,'isTagsLayoutType']])
Z([[7],[3,'isLoadAllProduct']])
Z([3,'  '])
Z([3,'height:100%;width:100%'])
Z([[7],[3,'isEmpty']])
Z([3,'loadAll_view '])
Z([3,'tapCategoryFn'])
Z([[7],[3,'canCategoryScroll']])
Z([[7],[3,'categories']])
Z([[7],[3,'firstCategory']])
Z([3,'LeftView'])
Z([3,'CategoryList'])
Z([[7],[3,'isTagCategory']])
Z([3,'true'])
Z([[7],[3,'layoutType']])
Z([[7],[3,'categoryLayoutType']])
Z([3,'LoadAll_product_view ppg_product_right_view'])
Z([3,'RightProductView'])
Z([3,'width:calc(100% - 180rpx);'])
Z([3,'idx'])
Z([[7],[3,'productHeadWidgets']])
Z(z[27])
Z([a,[3,'ppg_widget_item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[1,' ppg_fixed'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'辅助线']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标题']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'文本']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'左图右文']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'公告']]])
Z([[6],[[7],[3,'item']],[3,'template']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'轮播图']],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'单列图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'热区图']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'多图滑动']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'分格海报']]])
Z([3,'点单'])
Z([3,'padding:0 20rpx'])
Z(z[32])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'拼单']])
Z(z[32])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'优惠券']])
Z([1,true])
Z(z[32])
Z([[7],[3,'productTemplate']])
Z([3,'addCartAnimation'])
Z([3,'getProHeightObj'])
Z([3,'tapOpenAttrsFn'])
Z([3,'ProductContainer'])
Z(z[40])
Z(z[9])
Z(z[40])
Z([[2,'!'],[[7],[3,'isLoadAllProduct']]])
Z(z[50])
Z([1,false])
Z([[2,'||'],[[2,'+'],[[7],[3,'topBarHeight']],[[7],[3,'headerHeight']]],[1,0]])
Z(z[42])
Z([3,'PageView'])
Z([3,'width:100%;'])
Z([3,'loadAll_view'])
Z([3,'AllViewContain'])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z([3,'ppg_fixed'])
Z(z[25])
Z([a,[3,'width:calc(100% - 180rpx);align-self:flex-start;top:'],[[2,'||'],[[7],[3,'headerHeight']],[1,0]],[3,'px;']])
Z(z[27])
Z(z[28])
Z(z[27])
Z([a,z[30][1],z[30][2]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']],[[2,'+'],[[2,'+'],[1,'top:'],[[7],[3,'headerHeight']]],[1,'px;z-index: 6;']],[1,'']])
Z(z[31])
Z(z[32])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'店铺优惠']])
Z(z[32])
Z(z[33])
Z([3,'220'])
Z([3,'全部分类'])
Z(z[35])
Z(z[32])
Z(z[37])
Z(z[32])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'标签页']])
Z(z[14])
Z([[7],[3,'subCategories']])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'subCategories']],[3,'length']],[1,0]],[[7],[3,'firstCategory']],[1,null]])
Z([3,'ProductTop'])
Z([[7],[3,'headerHeight']])
Z([3,'subCategoryList'])
Z(z[20])
Z(z[52])
Z(z[39])
Z(z[40])
Z(z[32])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'新人专享']])
Z(z[32])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'再来一单']])
Z([3,'width: 100%;height:200rpx;'])
Z(z[32])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'name']],[1,'第三方券']])
Z(z[32])
Z(z[43])
Z(z[45])
Z([3,'prodcutPackageSayToDowdom'])
Z([3,'tallMustTapCate'])
Z(z[52])
Z([[2,'-'],[[7],[3,'headerHeight']],[1,2]])
Z(z[46])
Z(z[40])
Z(z[40])
Z(z[40])
Z([[7],[3,'productContainerHeight']])
Z([a,[3,'min-Height:'],[[2,'+'],[[7],[3,'productContainerHeight']],[1,10]],z[71][3],[[7],[3,'productPackageStyle']]])
Z(z[40])
Z(z[42])
Z([[2,'&&'],[[7],[3,'showAttrCommonView']],[[7],[3,'loadDone']]])
Z([[7],[3,'attrCommonData']])
Z([3,'tapCloseAttrsFn'])
Z([1,0])
Z(z[40])
Z([[7],[3,'hideAttrCloseBtn']])
Z(z[40])
Z([[7],[3,'attrViewType']])
Z([[7],[3,'showAttrCommonView']])
Z([[2,'!='],[[7],[3,'attrViewType']],[1,0]])
Z([[7],[3,'showMarketingPops']])
Z([3,'marketingCloseCb'])
Z(z[34])
Z([[7],[3,'showEditPeople']])
Z([3,'selectPeople'])
Z([[2,'&&'],[[7],[3,'isLaodMustOrder']],[[2,'!'],[[7],[3,'ignoreTableNo']]]])
Z(z[45])
Z([3,'tapOverMustOrder'])
Z([[2,'&&'],[[7],[3,'showHotPat']],[[7],[3,'hotPotWidget']]])
Z(z[45])
Z([[7],[3,'hotPotWidget']])
Z([[2,'&&'],[[7],[3,'loadDone']],[[2,'!'],[[7],[3,'isPreview']]]])
Z([[7],[3,'cartBtnTxt']])
Z([3,'FooterTabBar'])
Z([[7],[3,'ignoreTableNo']])
Z(z[34])
Z([[7],[3,'topBarHeight']])
Z([3,'table'])
Z([[2,'!'],[[7],[3,'loadDone']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_16);return __WXML_GLOBAL__.ops_cached.$gwx2_16
}
function gz$gwx2_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_17)return __WXML_GLOBAL__.ops_cached.$gwx2_17
__WXML_GLOBAL__.ops_cached.$gwx2_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages'])
Z([[6],[[7],[3,'themeStyleStore']],[3,'variableStyle']])
Z([[7],[3,'isScanCode']])
Z([[7],[3,'showScanView']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]],[[7],[3,'loadDone']]])
Z([[2,'!'],[[7],[3,'unableToOrder']]])
Z([[2,'>'],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]])
Z([3,'cart_body'])
Z([[7],[3,'cartItems']])
Z([3,'id'])
Z([3,'cart_item'])
Z([3,'attr'])
Z([[6],[[7],[3,'item']],[3,'cartAllAttrs']])
Z([3,'txtproductAttributeUid'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'cartAllAttrs']],[3,'length']],[1,0]])
Z([3,'item_ft'])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'packageSerial']],[[6],[[7],[3,'imgsObj']],[[6],[[7],[3,'item']],[3,'packageSerial']]]],[[6],[[7],[3,'imgsObj']],[[6],[[7],[3,'item']],[3,'CartItemId']]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'cartAllAttrs']],[3,'length']],[1,0]],[[6],[[7],[3,'openTableFixedProUid']],[[6],[[7],[3,'item']],[3,'ProductUid']]]])
Z([3,'cell_list'])
Z([[2,'>'],[[7],[3,'seatingFee']],[1,0]])
Z([[2,'>'],[[7],[3,'seatingMinFeeLimit']],[1,0]])
Z(z[5])
Z([[7],[3,'showRecommend']])
Z([3,'closeRecommendList'])
Z([3,'tableRecommendCart'])
Z(z[22])
Z([[7],[3,'recommendData']])
Z([[2,'!'],[[7],[3,'hideTotalPrice']]])
Z([[7],[3,'showAttrCommonView']])
Z([[7],[3,'attrCommonData']])
Z([3,'tapCloseAttrsFn'])
Z([1,0])
Z([1,true])
Z(z[32])
Z([[7],[3,'attrViewType']])
Z(z[28])
Z([1,false])
Z([3,'tapOpenAttrsFn'])
Z([3,'TableMustOrder'])
Z(z[32])
Z([[7],[3,'tableModalId']])
Z([[7],[3,'primaryColor']])
Z(z[40])
})(__WXML_GLOBAL__.ops_cached.$gwx2_17);return __WXML_GLOBAL__.ops_cached.$gwx2_17
}
function gz$gwx2_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_18)return __WXML_GLOBAL__.ops_cached.$gwx2_18
__WXML_GLOBAL__.ops_cached.$gwx2_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages'])
Z([[7],[3,'primaryColor']])
Z([[2,'>'],[[6],[[7],[3,'cartItems']],[3,'length']],[1,0]])
Z([[2,'>'],[[7],[3,'seatingFee']],[1,0]])
Z([3,'dowmRefresh'])
Z([3,'tb-menu'])
Z([3,'#f4f4f4'])
Z([3,'true'])
Z([3,'60'])
Z([[7],[3,'isDowmOpen']])
Z(z[7])
Z([[7],[3,'cartItems']])
Z([3,'orderno'])
Z([a,[3,'menu-now  menu-list '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isOrder']],[1,'showredboder'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'comment']])
Z([a,[3,'menu__bd '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'orderItems']],[3,'length']],[1,3]],[1,'hasMixHeihgt'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'heigthObj']],[[7],[3,'index']]],[1,'showAllHeight'],[1,'']]])
Z([3,'proItem'])
Z([[6],[[7],[3,'item']],[3,'orderItems']])
Z([3,'productOrderId'])
Z([3,'menu-product_bd'])
Z([[2,'>'],[[6],[[6],[[7],[3,'proItem']],[3,'productOrderItemAttributes']],[3,'length']],[1,0]])
Z([3,'attr'])
Z([[6],[[7],[3,'proItem']],[3,'productOrderItemAttributes']])
Z([3,'id'])
Z([[2,'>'],[[6],[[7],[3,'attr']],[3,'attributeValue']],[1,0]])
Z([[6],[[7],[3,'proItem']],[3,'displayProducts']])
Z([[6],[[7],[3,'proItem']],[3,'comment']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'orderItems']],[3,'length']],[1,3]])
Z([3,'menu__ft'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'seatingFee']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'serviceFee']],[1,0]])
Z([[7],[3,'hasTimeServiceFee']])
Z([3,'menu_ft_item'])
Z([[6],[[7],[3,'item']],[3,'showPayBtn']])
Z([[2,'!'],[[7],[3,'hideTotalPrice']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPayFirst']]],[[2,'!'],[[7],[3,'isAllPay']]]])
Z([[7],[3,'showEditPeople']])
Z([3,'selectPeople'])
Z([3,'closeEidtNum'])
Z(z[1])
Z([3,'FooterTabBar'])
Z([3,'已点菜单'])
Z(z[1])
Z([1,'table'])
Z([[7],[3,'showMarketingPops']])
Z([3,'下单成功'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx2_18);return __WXML_GLOBAL__.ops_cached.$gwx2_18
}
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./subPages/scanCodeOrder/details/details.wxml']={};
f_['./subPages/scanCodeOrder/details/details.wxml']['Price'] =f_['./utils/filters.wxs'] || nv_require("p_./utils/filters.wxs");
f_['./subPages/scanCodeOrder/details/details.wxml']['Price']();

f_['./subPages/scanCodeOrder/placeorder/tablePlace.wxml']={};
f_['./subPages/scanCodeOrder/placeorder/tablePlace.wxml']['Filters'] =f_['./utils/filters.wxs'] || nv_require("p_./utils/filters.wxs");
f_['./subPages/scanCodeOrder/placeorder/tablePlace.wxml']['Filters']();

var x=['./subPages/scanCodeOrder/common/editPeople/editPeople.wxml','./subPages/scanCodeOrder/common/hotPot/index.wxml','./subPages/scanCodeOrder/common/recommendList/recommendList.wxml','./subPages/scanCodeOrder/common/ringing/index.wxml','./subPages/scanCodeOrder/common/selfTips/index.wxml','./subPages/scanCodeOrder/common/shop-information/index.wxml','./subPages/scanCodeOrder/common/tableConfirm/index.wxml','./subPages/scanCodeOrder/common/tableMustOrder/index.wxml','./subPages/scanCodeOrder/common/tooltip/index.wxml','./subPages/scanCodeOrder/common/whoOrdered/whoOrdered.wxml','./subPages/scanCodeOrder/details/details.wxml','./subPages/scanCodeOrder/index/index.wxml','./subPages/scanCodeOrder/placeorder/tablePlace.wxml','./subPages/scanCodeOrder/receipt/receipt.wxml','./subPages/scanCodeOrder/shopping/_categoryHeadTpls.wxml','./subPages/scanCodeOrder/shopping/fast.wxml','./_categoryHeadTpls.wxml','./subPages/scanCodeOrder/shoppingCart/shoppingCart.wxml','./subPages/scanCodeOrder/table/table.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx2_2()
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_n('page-shell')
var oJ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,3,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['bindtap',6,'class',1,'data-id',2,'hidden',3],[],bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,10,bO,eN,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,4,tM,e,s,gg,aL,'item','index','id')
var cT=_n('view')
_rz(z,cT,'class',11,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,12,e,s,gg)){hU.wxVkey=1
}
var oV=_mz(z,'button-ee',['bind:press',13,'customStyle',1,'fontSize',2,'padding',3,'width',4],[],e,s,gg)
_(cT,oV)
hU.wxXCkey=1
_(oJ,cT)
lK.wxXCkey=1
_(cI,oJ)
_(oH,cI)
}
oH.wxXCkey=1
oH.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx2_3()
var oX=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var aZ=_n('view')
_rz(z,aZ,'class',3,e,s,gg)
var e2=_v()
_(aZ,e2)
var b3=function(x5,o4,o6,gg){
var c8=_n('view')
_rz(z,c8,'class',6,x5,o4,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,7,x5,o4,gg)){h9.wxVkey=1
}
var o0=_n('view')
_rz(z,o0,'class',8,x5,o4,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,9,x5,o4,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,10,x5,o4,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(c8,o0)
h9.wxXCkey=1
_(o6,c8)
return o6
}
e2.wxXCkey=2
_2z(z,4,b3,e,s,gg,e2,'item','index','index')
var t1=_v()
_(aZ,t1)
if(_oz(z,11,e,s,gg)){t1.wxVkey=1
var lCB=_mz(z,'common-attr',['bindattrclose',12,'id',1,'openType',2,'showOperate',3],[],e,s,gg)
_(t1,lCB)
}
t1.wxXCkey=1
t1.wxXCkey=3
_(oX,aZ)
var lY=_v()
_(oX,lY)
if(_oz(z,16,e,s,gg)){lY.wxVkey=1
var aDB=_n('checkbox-group')
_rz(z,aDB,'bindchange',17,e,s,gg)
var tEB=_v()
_(aDB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_v()
_(xIB,fKB)
if(_oz(z,20,oHB,bGB,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
return xIB
}
tEB.wxXCkey=2
_2z(z,18,eFB,e,s,gg,tEB,'item','index','index')
_(lY,aDB)
}
lY.wxXCkey=1
_(r,oX)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx2_4()
var hMB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,2,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,3,e,s,gg)){cOB.wxVkey=1
var oPB=_n('view')
_rz(z,oPB,'class',4,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,5,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,6,e,s,gg)){aRB.wxVkey=1
}
lQB.wxXCkey=1
aRB.wxXCkey=1
_(cOB,oPB)
}
oNB.wxXCkey=1
cOB.wxXCkey=1
_(r,hMB)
var tSB=_mz(z,'popup-ee',['bind:masktap',7,'position',1,'show',2],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,10,e,s,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
_(r,tSB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx2_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx2_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx2_7()
var oXB=_mz(z,'popup-ee',['bind:masktap',0,'position',1,'show',1],[],e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',3,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,4,e,s,gg)){cZB.wxVkey=1
}
var h1B=_n('view')
_rz(z,h1B,'class',5,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,6,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,7,e,s,gg)){c3B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
_(fYB,h1B)
cZB.wxXCkey=1
_(oXB,fYB)
_(r,oXB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx2_8()
var l5B=_mz(z,'popup-ee',['bind:masktap',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
var a6B=_n('view')
_rz(z,a6B,'class',4,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,5,e,s,gg)){t7B.wxVkey=1
}
var b9B=_v()
_(a6B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'view',['bindtap',8,'class',1,'data-id',2],[],oBC,xAC,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,11,oBC,xAC,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,12,oBC,xAC,gg)){cGC.wxVkey=1
var oHC=_mz(z,'shopping-button',['bind:add',13,'bind:minus',1,'data-id',2,'inputDisabled',3,'quantity',4],[],oBC,xAC,gg)
_(cGC,oHC)
}
oFC.wxXCkey=1
cGC.wxXCkey=1
cGC.wxXCkey=3
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=4
_2z(z,6,o0B,e,s,gg,b9B,'item','index','id')
var e8B=_v()
_(a6B,e8B)
if(_oz(z,18,e,s,gg)){e8B.wxVkey=1
}
t7B.wxXCkey=1
e8B.wxXCkey=1
_(l5B,a6B)
_(r,l5B)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx2_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx2_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx2_11()
var eLC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fQC=_mz(z,'product-image-swiper',['images',2,'videoPath',1],[],e,s,gg)
_(eLC,fQC)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,4,e,s,gg)){bMC.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'class',5,e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,6,e,s,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,7,e,s,gg)){oTC.wxVkey=1
var oVC=_mz(z,'product-tags',['isProduct',8,'productTags',1],[],e,s,gg)
_(oTC,oVC)
}
var cUC=_v()
_(cRC,cUC)
if(_oz(z,10,e,s,gg)){cUC.wxVkey=1
}
hSC.wxXCkey=1
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
_(bMC,cRC)
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,11,e,s,gg)){oNC.wxVkey=1
var lWC=_mz(z,'product-detail',['productUid',12,'productSpu',1],[],e,s,gg)
_(oNC,lWC)
}
var xOC=_v()
_(eLC,xOC)
if(_oz(z,14,e,s,gg)){xOC.wxVkey=1
var aXC=_mz(z,'view',['bindtap',15,'class',1,'hoverClass',2],[],e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,18,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(xOC,aXC)
}
var oPC=_v()
_(eLC,oPC)
if(_oz(z,19,e,s,gg)){oPC.wxVkey=1
var eZC=_mz(z,'attr-common',['attrData',20,'bindcloseAttrMode',1,'buyType',2,'fillScreen',3,'hideShareBtn',4,'modeType',5,'showAttr',6,'showOperate',7],[],e,s,gg)
_(oPC,eZC)
}
bMC.wxXCkey=1
bMC.wxXCkey=3
oNC.wxXCkey=1
oNC.wxXCkey=3
xOC.wxXCkey=1
oPC.wxXCkey=1
oPC.wxXCkey=3
_(r,eLC)
var b1C=_n('splash-screen')
_(r,b1C)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx2_12()
var x3C=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,2,e,s,gg)){o4C.wxVkey=1
var c6C=_mz(z,'confirm',['bindinputClose',3,'content',1,'holderText',2,'needInputFocus',3,'show',4,'showInput',5,'title',6],[],e,s,gg)
_(o4C,c6C)
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,10,e,s,gg)){f5C.wxVkey=1
var h7C=_mz(z,'confirm',['bindcancel',11,'bindconfirm',1,'cancelText',2,'confirmText',3,'content',4,'show',5,'showCancel',6,'title',7],[],e,s,gg)
_(f5C,h7C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
f5C.wxXCkey=1
f5C.wxXCkey=3
_(r,x3C)
var o8C=_n('splash-screen')
_rz(z,o8C,'showLoadingView',19,e,s,gg)
_(r,o8C)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx2_13()
var o0C=_v()
_(r,o0C)
if(_oz(z,0,e,s,gg)){o0C.wxVkey=1
var aBD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',3,e,s,gg)
var fID=_n('view')
_rz(z,fID,'class',4,e,s,gg)
var hKD=_v()
_(fID,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_n('view')
_rz(z,tQD,'class',8,oND,cMD,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,9,oND,cMD,gg)){eRD.wxVkey=1
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,10,oND,cMD,gg)){bSD.wxVkey=1
}
eRD.wxXCkey=1
bSD.wxXCkey=1
_(lOD,tQD)
return lOD
}
hKD.wxXCkey=2
_2z(z,6,oLD,e,s,gg,hKD,'proItem','index','cartIdx')
var cJD=_v()
_(fID,cJD)
if(_oz(z,11,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
_(eDD,fID)
var bED=_v()
_(eDD,bED)
if(_oz(z,12,e,s,gg)){bED.wxVkey=1
}
var oFD=_v()
_(eDD,oFD)
if(_oz(z,13,e,s,gg)){oFD.wxVkey=1
var oTD=_mz(z,'coupons',['activeCoupons',14,'bindchangeCoupons',1,'cartKey',2,'combineUids',3,'id',4,'isLogin',5],[],e,s,gg)
_(oFD,oTD)
}
var xGD=_v()
_(eDD,xGD)
if(_oz(z,20,e,s,gg)){xGD.wxVkey=1
var xUD=_v()
_(xGD,xUD)
if(_oz(z,21,e,s,gg)){xUD.wxVkey=1
var oVD=_n('tooltip')
_(xUD,oVD)
}
xUD.wxXCkey=1
xUD.wxXCkey=3
}
var oHD=_v()
_(eDD,oHD)
if(_oz(z,22,e,s,gg)){oHD.wxVkey=1
}
bED.wxXCkey=1
oFD.wxXCkey=1
oFD.wxXCkey=3
xGD.wxXCkey=1
xGD.wxXCkey=3
oHD.wxXCkey=1
_(aBD,eDD)
var fWD=_mz(z,'radio-group',['bindchange',23,'class',1],[],e,s,gg)
var cXD=_v()
_(fWD,cXD)
var hYD=function(c1D,oZD,o2D,gg){
var a4D=_mz(z,'view',['class',26,'for',1],[],c1D,oZD,gg)
var e6D=_n('label')
_rz(z,e6D,'class',28,c1D,oZD,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,29,c1D,oZD,gg)){b7D.wxVkey=1
var x9D=_v()
_(b7D,x9D)
if(_oz(z,30,c1D,oZD,gg)){x9D.wxVkey=1
var o0D=_v()
_(x9D,o0D)
if(_oz(z,31,c1D,oZD,gg)){o0D.wxVkey=1
}
o0D.wxXCkey=1
}
else{x9D.wxVkey=2
}
x9D.wxXCkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,32,c1D,oZD,gg)){o8D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
_(a4D,e6D)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,33,c1D,oZD,gg)){t5D.wxVkey=1
var fAE=_v()
_(t5D,fAE)
if(_oz(z,34,c1D,oZD,gg)){fAE.wxVkey=1
}
var cBE=_v()
_(t5D,cBE)
if(_oz(z,35,c1D,oZD,gg)){cBE.wxVkey=1
}
fAE.wxXCkey=1
cBE.wxXCkey=1
}
t5D.wxXCkey=1
_(o2D,a4D)
return o2D
}
cXD.wxXCkey=2
_2z(z,25,hYD,e,s,gg,cXD,'item','index','')
_(aBD,fWD)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,36,e,s,gg)){tCD.wxVkey=1
var hCE=_v()
_(tCD,hCE)
if(_oz(z,37,e,s,gg)){hCE.wxVkey=1
var oDE=_n('selfTips')
_(hCE,oDE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
}
tCD.wxXCkey=1
tCD.wxXCkey=3
_(o0C,aBD)
}
var lAD=_v()
_(r,lAD)
if(_oz(z,38,e,s,gg)){lAD.wxVkey=1
}
var cEE=_n('splash-screen')
_(r,cEE)
o0C.wxXCkey=1
o0C.wxXCkey=3
lAD.wxXCkey=1
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx2_14()
var lGE=_v()
_(r,lGE)
if(_oz(z,0,e,s,gg)){lGE.wxVkey=1
var aHE=_mz(z,'marketing-pops',['pageName',1,'style',1],[],e,s,gg)
_(lGE,aHE)
}
var tIE=_n('splash-screen')
_(r,tIE)
lGE.wxXCkey=1
lGE.wxXCkey=3
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx2_15()
var bKE=_v()
_(r,bKE)
var oLE=function(oNE,xME,fOE,gg){
var hQE=_mz(z,'view',['class',3,'data-idx',1,'style',2],[],oNE,xME,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,6,oNE,xME,gg)){oRE.wxVkey=1
var f3E=_n('line-text-title')
_rz(z,f3E,'template',7,oNE,xME,gg)
_(oRE,f3E)
}
var cSE=_v()
_(hQE,cSE)
if(_oz(z,8,oNE,xME,gg)){cSE.wxVkey=1
var c4E=_n('add-on-item')
_rz(z,c4E,'template',9,oNE,xME,gg)
_(cSE,c4E)
}
var oTE=_v()
_(hQE,oTE)
if(_oz(z,10,oNE,xME,gg)){oTE.wxVkey=1
var h5E=_mz(z,'products-package',['bind:buy',11,'bindopenAttrs',1,'headerHeight',2,'template',3],[],oNE,xME,gg)
_(oTE,h5E)
}
var lUE=_v()
_(hQE,lUE)
if(_oz(z,15,oNE,xME,gg)){lUE.wxVkey=1
var o6E=_mz(z,'swipers-tpl',['sourcePageName',16,'template',1],[],oNE,xME,gg)
_(lUE,o6E)
}
var aVE=_v()
_(hQE,aVE)
if(_oz(z,18,oNE,xME,gg)){aVE.wxVkey=1
var c7E=_n('shop-header')
_rz(z,c7E,'templateName',19,oNE,xME,gg)
_(aVE,c7E)
}
var tWE=_v()
_(hQE,tWE)
if(_oz(z,20,oNE,xME,gg)){tWE.wxVkey=1
var o8E=_mz(z,'top-category',['bindtapCategory',21,'categories',1,'firstCategory',2,'fromWhere',3,'id',4],[],oNE,xME,gg)
_(tWE,o8E)
}
var eXE=_v()
_(hQE,eXE)
if(_oz(z,26,oNE,xME,gg)){eXE.wxVkey=1
var l9E=_n('coupons')
_rz(z,l9E,'template',27,oNE,xME,gg)
_(eXE,l9E)
}
var bYE=_v()
_(hQE,bYE)
if(_oz(z,28,oNE,xME,gg)){bYE.wxVkey=1
var a0E=_n('pass-card')
_rz(z,a0E,'template',29,oNE,xME,gg)
_(bYE,a0E)
}
var oZE=_v()
_(hQE,oZE)
if(_oz(z,30,oNE,xME,gg)){oZE.wxVkey=1
var tAF=_n('icon-nav')
_rz(z,tAF,'template',31,oNE,xME,gg)
_(oZE,tAF)
}
var x1E=_v()
_(hQE,x1E)
if(_oz(z,32,oNE,xME,gg)){x1E.wxVkey=1
var eBF=_mz(z,'search',['bindopensearchview',33,'template',1],[],oNE,xME,gg)
_(x1E,eBF)
}
var o2E=_v()
_(hQE,o2E)
if(_oz(z,35,oNE,xME,gg)){o2E.wxVkey=1
var bCF=_mz(z,'check-in',['tem',-1,'plate',36],[],oNE,xME,gg)
_(o2E,bCF)
}
else if(_oz(z,37,oNE,xME,gg)){o2E.wxVkey=2
var oDF=_mz(z,'tags-product',['bind:buy',38,'bindopenAttrs',1,'template',2],[],oNE,xME,gg)
_(o2E,oDF)
}
else if(_oz(z,41,oNE,xME,gg)){o2E.wxVkey=3
var xEF=_mz(z,'shop-information',['bindchange',42,'template',1],[],oNE,xME,gg)
_(o2E,xEF)
}
else if(_oz(z,44,oNE,xME,gg)){o2E.wxVkey=4
var oFF=_mz(z,'ringing',['bindchange',45,'bindopenAttrs',1,'template',2],[],oNE,xME,gg)
_(o2E,oFF)
}
else if(_oz(z,48,oNE,xME,gg)){o2E.wxVkey=5
var fGF=_mz(z,'third-party-coupon',['positionMode',49,'template',1],[],oNE,xME,gg)
_(o2E,fGF)
}
oRE.wxXCkey=1
oRE.wxXCkey=3
cSE.wxXCkey=1
cSE.wxXCkey=3
oTE.wxXCkey=1
oTE.wxXCkey=3
lUE.wxXCkey=1
lUE.wxXCkey=3
aVE.wxXCkey=1
aVE.wxXCkey=3
tWE.wxXCkey=1
tWE.wxXCkey=3
eXE.wxXCkey=1
eXE.wxXCkey=3
bYE.wxXCkey=1
bYE.wxXCkey=3
oZE.wxXCkey=1
oZE.wxXCkey=3
x1E.wxXCkey=1
x1E.wxXCkey=3
o2E.wxXCkey=1
o2E.wxXCkey=3
o2E.wxXCkey=3
o2E.wxXCkey=3
o2E.wxXCkey=3
o2E.wxXCkey=3
_(fOE,hQE)
return fOE
}
bKE.wxXCkey=4
_2z(z,1,oLE,e,s,gg,bKE,'item','idx','name')
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx2_16()
var hIF=_mz(z,'movable-area',['class',0,'id',1,'style',1],[],e,s,gg)
var bQF=_mz(z,'navigation-bar',['bindgetBarInfo',3,'id',1,'opacity',2,'style',3,'title',4],[],e,s,gg)
_(hIF,bQF)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,8,e,s,gg)){oJF.wxVkey=1
var oRF=e_[x[15]].j
_ic(x[16],e_,x[15],e,s,oJF,gg);
oRF.pop()
}
else if(_oz(z,9,e,s,gg)){oJF.wxVkey=2
var xSF=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var oTF=e_[x[15]].j
_ic(x[16],e_,x[15],e,s,xSF,gg);
var fUF=_v()
_(xSF,fUF)
if(_oz(z,12,e,s,gg)){fUF.wxVkey=1
}
else{fUF.wxVkey=2
var cVF=_n('view')
_rz(z,cVF,'class',13,e,s,gg)
var hWF=_mz(z,'top-category',['bindtapCategory',14,'canScrollToY',1,'categories',2,'firstCategory',3,'fromWhere',4,'id',5,'isTagCategory',6,'isstand',7,'pageLayoutType',8,'standStyleType',9],[],e,s,gg)
_(cVF,hWF)
var oXF=_mz(z,'view',['class',24,'id',1,'style',2],[],e,s,gg)
var oZF=_v()
_(oXF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_n('view')
_rz(z,o6F,'class',30,t3F,a2F,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,31,t3F,a2F,gg)){x7F.wxVkey=1
var hAG=_n('line-text-title')
_rz(z,hAG,'template',32,t3F,a2F,gg)
_(x7F,hAG)
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,33,t3F,a2F,gg)){o8F.wxVkey=1
var oBG=_mz(z,'swipers-tpl',['sourcePageName',34,'swiperItemStyle',1,'template',2],[],t3F,a2F,gg)
_(o8F,oBG)
}
var f9F=_v()
_(o6F,f9F)
if(_oz(z,37,t3F,a2F,gg)){f9F.wxVkey=1
var cCG=_n('add-on-item')
_rz(z,cCG,'template',38,t3F,a2F,gg)
_(f9F,cCG)
}
var c0F=_v()
_(o6F,c0F)
if(_oz(z,39,t3F,a2F,gg)){c0F.wxVkey=1
var oDG=_mz(z,'coupons',['inCategoryIn',40,'templateind',1],[],t3F,a2F,gg)
_(c0F,oDG)
}
x7F.wxXCkey=1
x7F.wxXCkey=3
o8F.wxXCkey=1
o8F.wxXCkey=3
f9F.wxXCkey=1
f9F.wxXCkey=3
c0F.wxXCkey=1
c0F.wxXCkey=3
_(e4F,o6F)
return e4F
}
oZF.wxXCkey=4
_2z(z,28,l1F,e,s,gg,oZF,'item','idx','idx')
var cYF=_v()
_(oXF,cYF)
if(_oz(z,42,e,s,gg)){cYF.wxVkey=1
var lEG=_mz(z,'products-package',['bindaddCartAnimation',43,'bindgetHeightObj',1,'bindopenAttrs',2,'id',3,'isCategoryIn',4,'isLoadAllProdcuts',5,'isNeadSyncCart',6,'isShowEmptyView',7,'isWatchProductDataChange',8,'showSortView',9,'stickyTop',10,'template',11],[],e,s,gg)
_(cYF,lEG)
}
cYF.wxXCkey=1
cYF.wxXCkey=3
_(cVF,oXF)
_(fUF,cVF)
}
fUF.wxXCkey=1
fUF.wxXCkey=3
oTF.pop()
_(oJF,xSF)
}
else{oJF.wxVkey=3
var aFG=_mz(z,'view',['id',55,'style',1],[],e,s,gg)
var tGG=e_[x[15]].j
_ic(x[16],e_,x[15],e,s,aFG,gg);
var eHG=_mz(z,'view',['class',57,'id',1],[],e,s,gg)
var bIG=_mz(z,'top-category',['bindtapCategory',59,'canScrollToY',1,'categories',2,'firstCategory',3,'fromWhere',4,'id',5,'isTagCategory',6,'isstand',7,'pageLayoutType',8,'standStyleType',9],[],e,s,gg)
_(eHG,bIG)
var oJG=_mz(z,'view',['class',69,'id',1,'style',2],[],e,s,gg)
var xKG=_v()
_(oJG,xKG)
var oLG=function(cNG,fMG,hOG,gg){
var cQG=_mz(z,'view',['class',75,'style',1],[],cNG,fMG,gg)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,77,cNG,fMG,gg)){oRG.wxVkey=1
var oXG=_n('line-text-title')
_rz(z,oXG,'template',78,cNG,fMG,gg)
_(oRG,oXG)
}
var lSG=_v()
_(cQG,lSG)
if(_oz(z,79,cNG,fMG,gg)){lSG.wxVkey=1
var xYG=_n('store-discounts')
_rz(z,xYG,'template',80,cNG,fMG,gg)
_(lSG,xYG)
}
var aTG=_v()
_(cQG,aTG)
if(_oz(z,81,cNG,fMG,gg)){aTG.wxVkey=1
var oZG=_mz(z,'swipers-tpl',['rWidth',82,'sourcePageName',1,'swiperItemStyle',2,'template',3],[],cNG,fMG,gg)
_(aTG,oZG)
}
var tUG=_v()
_(cQG,tUG)
if(_oz(z,86,cNG,fMG,gg)){tUG.wxVkey=1
var f1G=_n('add-on-item')
_rz(z,f1G,'template',87,cNG,fMG,gg)
_(tUG,f1G)
}
var eVG=_v()
_(cQG,eVG)
if(_oz(z,88,cNG,fMG,gg)){eVG.wxVkey=1
var c2G=_mz(z,'top-category',['bindtapCategory',89,'categories',1,'firstCategory',2,'fromWhere',3,'headerHeight',4,'id',5,'isTagCategory',6,'showEmptyTxt',7],[],cNG,fMG,gg)
_(eVG,c2G)
}
var bWG=_v()
_(cQG,bWG)
if(_oz(z,97,cNG,fMG,gg)){bWG.wxVkey=1
var h3G=_mz(z,'coupons',['inCategoryIn',98,'template',1],[],cNG,fMG,gg)
_(bWG,h3G)
}
else if(_oz(z,100,cNG,fMG,gg)){bWG.wxVkey=2
var o4G=_n('event-for-new')
_rz(z,o4G,'template',101,cNG,fMG,gg)
_(bWG,o4G)
}
else if(_oz(z,102,cNG,fMG,gg)){bWG.wxVkey=3
var c5G=_mz(z,'one-more-order',['inProducts',-1,'customStyle',103,'template',1],[],cNG,fMG,gg)
_(bWG,c5G)
}
else if(_oz(z,105,cNG,fMG,gg)){bWG.wxVkey=4
var o6G=_n('third-party-coupon')
_rz(z,o6G,'template',106,cNG,fMG,gg)
_(bWG,o6G)
}
oRG.wxXCkey=1
oRG.wxXCkey=3
lSG.wxXCkey=1
lSG.wxXCkey=3
aTG.wxXCkey=1
aTG.wxXCkey=3
tUG.wxXCkey=1
tUG.wxXCkey=3
eVG.wxXCkey=1
eVG.wxXCkey=3
bWG.wxXCkey=1
bWG.wxXCkey=3
bWG.wxXCkey=3
bWG.wxXCkey=3
bWG.wxXCkey=3
_(hOG,cQG)
return hOG
}
xKG.wxXCkey=4
_2z(z,73,oLG,e,s,gg,xKG,'item','idx','idx')
var l7G=_mz(z,'products-package',['bindaddCartAnimation',107,'bindopenAttrs',1,'bindtellToDowdom',2,'bindviewtoupper',3,'canProductScrollUp',4,'headerHeight',5,'id',6,'isCategoryIn',7,'isShowEmptyView',8,'isWatchProductDataChange',9,'packageHeight',10,'productPackageStyle',11,'showSortView',12,'template',13],[],e,s,gg)
_(oJG,l7G)
_(eHG,oJG)
_(aFG,eHG)
tGG.pop()
_(oJF,aFG)
}
var cKF=_v()
_(hIF,cKF)
if(_oz(z,121,e,s,gg)){cKF.wxVkey=1
var a8G=_mz(z,'attr-common',['attrData',122,'bindcloseAttrMode',1,'buyType',2,'fillScreen',3,'hideCloseBtn',4,'hideShareBtn',5,'modeType',6,'showAttr',7,'showOperate',8],[],e,s,gg)
_(cKF,a8G)
}
var oLF=_v()
_(hIF,oLF)
if(_oz(z,131,e,s,gg)){oLF.wxVkey=1
var t9G=_mz(z,'marketing-pops',['bindcloseCb',132,'pageName',1],[],e,s,gg)
_(oLF,t9G)
}
var lMF=_v()
_(hIF,lMF)
if(_oz(z,134,e,s,gg)){lMF.wxVkey=1
var e0G=_n('edit-people')
_rz(z,e0G,'bind:selecedPeople',135,e,s,gg)
_(lMF,e0G)
}
var aNF=_v()
_(hIF,aNF)
if(_oz(z,136,e,s,gg)){aNF.wxVkey=1
var bAH=_mz(z,'table-must-order',['bindopenAttrs',137,'bindoverCallback',1],[],e,s,gg)
_(aNF,bAH)
}
var tOF=_v()
_(hIF,tOF)
if(_oz(z,139,e,s,gg)){tOF.wxVkey=1
var oBH=_mz(z,'hotPot',['bindopenAttrs',140,'template',1],[],e,s,gg)
_(tOF,oBH)
}
var xCH=_n('who-ordered')
_(hIF,xCH)
var ePF=_v()
_(hIF,ePF)
if(_oz(z,142,e,s,gg)){ePF.wxVkey=1
var oDH=_mz(z,'tab-bar',['customCartBtnTxt',143,'id',1,'isJustShowCart',2,'pageName',3,'stickyTopNum',4,'useCustomDataType',5],[],e,s,gg)
_(ePF,oDH)
}
oJF.wxXCkey=1
oJF.wxXCkey=3
oJF.wxXCkey=3
cKF.wxXCkey=1
cKF.wxXCkey=3
oLF.wxXCkey=1
oLF.wxXCkey=3
lMF.wxXCkey=1
lMF.wxXCkey=3
aNF.wxXCkey=1
aNF.wxXCkey=3
tOF.wxXCkey=1
tOF.wxXCkey=3
ePF.wxXCkey=1
ePF.wxXCkey=3
_(r,hIF)
var fEH=_n('splash-screen')
_rz(z,fEH,'showLoadingView',149,e,s,gg)
_(r,fEH)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx2_17()
var hGH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,2,e,s,gg)){oHH.wxVkey=1
var tMH=_v()
_(oHH,tMH)
if(_oz(z,3,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
}
var cIH=_v()
_(hGH,cIH)
if(_oz(z,4,e,s,gg)){cIH.wxVkey=1
var eNH=_v()
_(cIH,eNH)
if(_oz(z,5,e,s,gg)){eNH.wxVkey=1
}
eNH.wxXCkey=1
}
var oJH=_v()
_(hGH,oJH)
if(_oz(z,6,e,s,gg)){oJH.wxVkey=1
var bOH=_n('view')
var oRH=_n('view')
_rz(z,oRH,'class',7,e,s,gg)
var fSH=_v()
_(oRH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_n('view')
_rz(z,lYH,'class',10,oVH,hUH,gg)
var aZH=_v()
_(lYH,aZH)
var t1H=function(b3H,e2H,o4H,gg){
var o6H=_v()
_(o4H,o6H)
if(_oz(z,14,b3H,e2H,gg)){o6H.wxVkey=1
}
o6H.wxXCkey=1
return o4H
}
aZH.wxXCkey=2
_2z(z,12,t1H,oVH,hUH,gg,aZH,'attr','index','txtproductAttributeUid')
var f7H=_n('view')
_rz(z,f7H,'class',15,oVH,hUH,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,16,oVH,hUH,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,17,oVH,hUH,gg)){h9H.wxVkey=1
}
c8H.wxXCkey=1
h9H.wxXCkey=1
_(lYH,f7H)
_(cWH,lYH)
return cWH
}
fSH.wxXCkey=2
_2z(z,8,cTH,e,s,gg,fSH,'item','index','id')
var o0H=_n('view')
_rz(z,o0H,'class',18,e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,19,e,s,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,20,e,s,gg)){oBI.wxVkey=1
}
var lCI=_v()
_(o0H,lCI)
if(_oz(z,21,e,s,gg)){lCI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
lCI.wxXCkey=1
_(oRH,o0H)
_(bOH,oRH)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,22,e,s,gg)){oPH.wxVkey=1
var aDI=_mz(z,'recommend-list',['bindcloseRecommend',23,'cartKey',1,'isShow',2,'list',3],[],e,s,gg)
_(oPH,aDI)
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,27,e,s,gg)){xQH.wxVkey=1
}
oPH.wxXCkey=1
oPH.wxXCkey=3
xQH.wxXCkey=1
_(oJH,bOH)
}
var lKH=_v()
_(hGH,lKH)
if(_oz(z,28,e,s,gg)){lKH.wxVkey=1
var tEI=_mz(z,'attr-common',['attrData',29,'bindcloseAttrMode',1,'buyType',2,'fillScreen',3,'hideShareBtn',4,'modeType',5,'showAttr',6,'showOperate',7],[],e,s,gg)
_(lKH,tEI)
}
var eFI=_mz(z,'table-must-order',['bindopenAttrs',37,'id',1,'isCartChecked',2],[],e,s,gg)
_(hGH,eFI)
var aLH=_v()
_(hGH,aLH)
if(_oz(z,40,e,s,gg)){aLH.wxVkey=1
var bGI=_mz(z,'confirm',['style',41,'tableModalId',1],[],e,s,gg)
_(aLH,bGI)
}
oHH.wxXCkey=1
cIH.wxXCkey=1
oJH.wxXCkey=1
oJH.wxXCkey=3
lKH.wxXCkey=1
lKH.wxXCkey=3
aLH.wxXCkey=1
aLH.wxXCkey=3
_(r,hGH)
var oHI=_n('splash-screen')
_(r,oHI)
return r
}
e_[x[17]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx2_18()
var cLI=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hMI=_v()
_(cLI,hMI)
if(_oz(z,2,e,s,gg)){hMI.wxVkey=1
var oNI=_v()
_(hMI,oNI)
if(_oz(z,3,e,s,gg)){oNI.wxVkey=1
}
var oPI=_mz(z,'scroll-view',['bindrefresherrefresh',4,'class',1,'refresherBackground',2,'refresherEnabled',3,'refresherThreshold',4,'refresherTriggered',5,'scrollY',6],[],e,s,gg)
var lQI=_v()
_(oPI,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_n('view')
_rz(z,xWI,'class',13,eTI,tSI,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,14,eTI,tSI,gg)){oXI.wxVkey=1
}
var fYI=_n('view')
_rz(z,fYI,'class',15,eTI,tSI,gg)
var h1I=_v()
_(fYI,h1I)
var o2I=function(o4I,c3I,l5I,gg){
var t7I=_n('view')
_rz(z,t7I,'class',19,o4I,c3I,gg)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,20,o4I,c3I,gg)){e8I.wxVkey=1
var xAJ=_v()
_(e8I,xAJ)
var oBJ=function(cDJ,fCJ,hEJ,gg){
var cGJ=_v()
_(hEJ,cGJ)
if(_oz(z,24,cDJ,fCJ,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
return hEJ
}
xAJ.wxXCkey=2
_2z(z,22,oBJ,o4I,c3I,gg,xAJ,'attr','index','id')
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,25,o4I,c3I,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(t7I,o0I)
if(_oz(z,26,o4I,c3I,gg)){o0I.wxVkey=1
}
e8I.wxXCkey=1
b9I.wxXCkey=1
o0I.wxXCkey=1
_(l5I,t7I)
return l5I
}
h1I.wxXCkey=2
_2z(z,17,o2I,eTI,tSI,gg,h1I,'proItem','index','productOrderId')
var cZI=_v()
_(fYI,cZI)
if(_oz(z,27,eTI,tSI,gg)){cZI.wxVkey=1
}
cZI.wxXCkey=1
_(xWI,fYI)
var oHJ=_n('view')
_rz(z,oHJ,'class',28,eTI,tSI,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,29,eTI,tSI,gg)){lIJ.wxVkey=1
}
var aJJ=_v()
_(oHJ,aJJ)
if(_oz(z,30,eTI,tSI,gg)){aJJ.wxVkey=1
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,31,eTI,tSI,gg)){tKJ.wxVkey=1
var eLJ=_n('tooltip')
_(tKJ,eLJ)
}
tKJ.wxXCkey=1
tKJ.wxXCkey=3
}
var bMJ=_n('view')
_rz(z,bMJ,'class',32,eTI,tSI,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,33,eTI,tSI,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,34,eTI,tSI,gg)){xOJ.wxVkey=1
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
_(oHJ,bMJ)
lIJ.wxXCkey=1
aJJ.wxXCkey=1
aJJ.wxXCkey=3
_(xWI,oHJ)
oXI.wxXCkey=1
_(bUI,xWI)
return bUI
}
lQI.wxXCkey=4
_2z(z,11,aRI,e,s,gg,lQI,'item','index','orderno')
_(hMI,oPI)
var cOI=_v()
_(hMI,cOI)
if(_oz(z,35,e,s,gg)){cOI.wxVkey=1
}
oNI.wxXCkey=1
cOI.wxXCkey=1
}
else{hMI.wxVkey=2
}
hMI.wxXCkey=1
hMI.wxXCkey=3
_(r,cLI)
var oJI=_v()
_(r,oJI)
if(_oz(z,36,e,s,gg)){oJI.wxVkey=1
var oPJ=_mz(z,'edit-people',['bind:selecedPeople',37,'bindcloseSelf',1,'style',2],[],e,s,gg)
_(oJI,oPJ)
}
var fQJ=_mz(z,'tab-bar',['id',40,'pageName',1,'style',2,'useCustomDataType',3],[],e,s,gg)
_(r,fQJ)
var fKI=_v()
_(r,fKI)
if(_oz(z,44,e,s,gg)){fKI.wxVkey=1
var cRJ=_mz(z,'marketing-pops',['pageName',45,'style',1],[],e,s,gg)
_(fKI,cRJ)
}
var hSJ=_n('splash-screen')
_(r,hSJ)
oJI.wxXCkey=1
oJI.wxXCkey=3
fKI.wxXCkey=1
fKI.wxXCkey=3
return r
}
e_[x[18]]={f:m17,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['subPages/scanCodeOrder/common/editPeople/editPeople.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/editPeople/editPeople.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/editPeople/editPeople.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/editPeople/editPeople.wxml'] = $gwx2( './subPages/scanCodeOrder/common/editPeople/editPeople.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/hotPot/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/hotPot/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/hotPot/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/hotPot/index.wxml'] = $gwx2( './subPages/scanCodeOrder/common/hotPot/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/recommendList/recommendList.json'] = {"component":true,"usingComponents":{"common-attr":"/pages/components/commonAttrSel/commonAttrSel","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/recommendList/recommendList.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/recommendList/recommendList.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/recommendList/recommendList.wxml'] = $gwx2( './subPages/scanCodeOrder/common/recommendList/recommendList.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/ringing/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/ringing/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/ringing/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/ringing/index.wxml'] = $gwx2( './subPages/scanCodeOrder/common/ringing/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/selfTips/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/selfTips/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/selfTips/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/selfTips/index.wxml'] = $gwx2( './subPages/scanCodeOrder/common/selfTips/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/shop-information/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/shop-information/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/shop-information/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/shop-information/index.wxml'] = $gwx2( './subPages/scanCodeOrder/common/shop-information/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/tableConfirm/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/tableConfirm/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/tableConfirm/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/tableConfirm/index.wxml'] = $gwx2( './subPages/scanCodeOrder/common/tableConfirm/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/tableMustOrder/index.json'] = {"component":true,"usingComponents":{"shopping-button":"/pages/components/widgets/products/shopping-button/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"},"componentPlaceholder":{"shopping-button":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/tableMustOrder/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/tableMustOrder/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/tableMustOrder/index.wxml'] = $gwx2( './subPages/scanCodeOrder/common/tableMustOrder/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/tooltip/index.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/tooltip/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/tooltip/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/tooltip/index.wxml'] = $gwx2( './subPages/scanCodeOrder/common/tooltip/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/common/whoOrdered/whoOrdered.json'] = {"component":true,"usingComponents":{"button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/common/whoOrdered/whoOrdered.wxml'] = [$gwx2, './subPages/scanCodeOrder/common/whoOrdered/whoOrdered.wxml'];else __wxAppCode__['subPages/scanCodeOrder/common/whoOrdered/whoOrdered.wxml'] = $gwx2( './subPages/scanCodeOrder/common/whoOrdered/whoOrdered.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/details/details.json'] = {"navigationBarTitleText":"商品详情","usingComponents":{"attr-common":"/pages/components/attrView/attrView","product-tags":"/pages/components/productTags/productTags","product-image-swiper":"/pages/components/productImageSwiper/productImageSwiper","product-detail":"/pages/components/productDetail/productDetail","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/details/details.wxml'] = [$gwx2, './subPages/scanCodeOrder/details/details.wxml'];else __wxAppCode__['subPages/scanCodeOrder/details/details.wxml'] = $gwx2( './subPages/scanCodeOrder/details/details.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/index/index.json'] = {"navigationBarTitleText":"扫码点单","usingComponents":{"confirm":"../common/tableConfirm/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/index/index.wxml'] = [$gwx2, './subPages/scanCodeOrder/index/index.wxml'];else __wxAppCode__['subPages/scanCodeOrder/index/index.wxml'] = $gwx2( './subPages/scanCodeOrder/index/index.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/placeorder/tablePlace.json'] = {"navigationBarTitleText":"确认付款","usingComponents":{"tooltip":"/subPages/scanCodeOrder/common/tooltip/index","coupons":"/subPages/asyncComponents/paymentCoupons/index","selfTips":"/subPages/scanCodeOrder/common/selfTips/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"},"componentPlaceholder":{"coupons":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/placeorder/tablePlace.wxml'] = [$gwx2, './subPages/scanCodeOrder/placeorder/tablePlace.wxml'];else __wxAppCode__['subPages/scanCodeOrder/placeorder/tablePlace.wxml'] = $gwx2( './subPages/scanCodeOrder/placeorder/tablePlace.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/receipt/receipt.json'] = {"navigationBarTitleText":"下单成功","usingComponents":{"marketing-pops":"/pages/components/marketingPops/marketingPops","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/receipt/receipt.wxml'] = [$gwx2, './subPages/scanCodeOrder/receipt/receipt.wxml'];else __wxAppCode__['subPages/scanCodeOrder/receipt/receipt.wxml'] = $gwx2( './subPages/scanCodeOrder/receipt/receipt.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/shopping/fast.json'] = {"navigationBarTitleText":"下单","navigationStyle":"custom","usingComponents":{"shop-information":"../common/shop-information/index","ringing":"../common/ringing/index","hotPot":"../common/hotPot/index","navigation-bar":"/pages/components/navigation-bar/navigation-bar","attr-common":"/pages/components/attrView/attrView","tab-bar":"/pages/components/tabBar/tabBar","products-package":"/pages/components/widgets/products/productsPackage","top-category":"/pages/components/categories/topCategory","table-must-order":"/subPages/scanCodeOrder/common/tableMustOrder/index","who-ordered":"/subPages/scanCodeOrder/common/whoOrdered/whoOrdered","edit-people":"/subPages/scanCodeOrder/common/editPeople/editPeople","shop-header":"/pages/components/shopHeader/shopHeader","coupons":"/pages/components/widgets/promotions/coupons","third-party-coupon":"/pages/components/widgets/promotions/thirdPartyCoupon/index","marketing-pops":"/pages/components/marketingPops/marketingPops","icon-nav":"/pages/components/widgets/navigation/iconCategory","search":"/pages/components/widgets/navigation/search","swipers-tpl":"/pages/components/widgets/textAndImages/swipers","line-text-title":"/pages/components/widgets/textAndImages/lineTxtTitle","tags-product":"/pages/components/widgets/products/tagsProduct/index","floating":"/pages/components/floatingWindow/floatingWindow","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/shopping/fast.wxml'] = [$gwx2, './subPages/scanCodeOrder/shopping/fast.wxml'];else __wxAppCode__['subPages/scanCodeOrder/shopping/fast.wxml'] = $gwx2( './subPages/scanCodeOrder/shopping/fast.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/shoppingCart/shoppingCart.json'] = {"navigationBarTitleText":"购物车","usingComponents":{"attr-common":"/pages/components/attrView/attrView","recommend-list":"/subPages/scanCodeOrder/common/recommendList/recommendList","confirm":"../common/tableConfirm/index","table-must-order":"/subPages/scanCodeOrder/common/tableMustOrder/index","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/shoppingCart/shoppingCart.wxml'] = [$gwx2, './subPages/scanCodeOrder/shoppingCart/shoppingCart.wxml'];else __wxAppCode__['subPages/scanCodeOrder/shoppingCart/shoppingCart.wxml'] = $gwx2( './subPages/scanCodeOrder/shoppingCart/shoppingCart.wxml' );
		__wxAppCode__['subPages/scanCodeOrder/table/table.json'] = {"navigationBarTitleText":"已点菜单","usingComponents":{"tooltip":"/subPages/scanCodeOrder/common/tooltip/index","edit-people":"/subPages/scanCodeOrder/common/editPeople/editPeople","tab-bar":"/pages/components/tabBar/tabBar","marketing-pops":"/pages/components/marketingPops/marketingPops","button-ee":"/./components/button-ee/index","image-ee":"/./components/image-ee/index","page-shell":"/./components/page-shell/index","popup-ee":"/./components/popup-ee/index","splash-screen":"/./components/splash-screen/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['subPages/scanCodeOrder/table/table.wxml'] = [$gwx2, './subPages/scanCodeOrder/table/table.wxml'];else __wxAppCode__['subPages/scanCodeOrder/table/table.wxml'] = $gwx2( './subPages/scanCodeOrder/table/table.wxml' );
	
	define("subPages/scanCodeOrder/common/recommendList/recommendService.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e,i=require("../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),s=getApp(),r=function(t){this.initConfig(t)};r.prototype={initConfig:function(e){this.config=Object.assign({},t,e),this.items=[],this.eventHandlers=[],this.needSync=!0,this.loaded=!1},setCartKey:function(t,e){this.cartKey=t,this.cartType=e},removeCartKey:function(){delete this.cartKey,delete this.cartType},loadOnce:function(t){this.loaded?(this.notify("reload"),t&&t()):this.doLoad(t)},load:function(t){this.needSync?this.doLoad(t):(this.notify("reload"),t&&t())},doLoad:function(t){var e=this;e.loaded=!0,this.syncCart((function(){e.notify("reload"),t&&t()}))},subscribe:function(t){this.eventHandlers.indexOf(t)<0&&this.eventHandlers.push(t)},unsubscribe:function(t){var e=this.eventHandlers.indexOf(t);e>=0&&this.eventHandlers.splice(e,1)},notify:function(t,e){this.eventHandlers.forEach((function(i){i(this,t,e)}),this)},_add:function(t,e,i,n,s){var r=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{},o=arguments.length>6?arguments[6]:void 0;n||(n=[]);var c={ProductId:t,ProductName:e,SellPrice:i,ProductNum:1,CartItemAttributes:n,Specifications:s,Stock:r.stock||0,IgnoreStock:r.ignoreStock||!1};return c.CartIdx=this.items.length,c.ItemTotal=this.calculatePrice(c),o&&(c=Object.assign(o,c)),this.items.push(c),this.needSync=!0,c},calculatePrice:function(t){var e=t.SellPrice;for(var i in t.CartItemAttributes){var n=t.CartItemAttributes[i],s=parseFloat(n.attributeValue);s&&s>0&&(e+=s)}return(e*t.ProductNum).toFixed(2)},_updateNum:function(t,e){e<0&&(e=0),t&&t.ProductNum!=e&&(t.ProductNum=e,t.ItemTotal=this.calculatePrice(t),this.needSync=!0)},_remove:function(t){for(var e=this.items.length;e--;)this.items[e]===t&&(this.items.splice(e,1),this.needSync=!0)},removeById:function(t,e,i){var n=this.findItemsById(t);for(var s in n){var r=n[s];r.ProductNum>0&&(r.ProductNum=0,this.needSync=!0)}e||this.syncCart(i,!1)},find:function(t,e){if(!t)return this.items;for(var i=[],n=0;n<this.items.length;n++){var s=this.items[n];if(s.ProductId==t){var r=!0;if(e.map((function(t){t.sameAttr=!1})),e&&e.length>0&&s.CartItemAttributes&&s.CartItemAttributes.length==e.length)for(var o=0;o<e.length;o++)for(var c=0;c<s.CartItemAttributes.length;c++)e[o].txtproductAttributeUid==s.CartItemAttributes[c].txtproductAttributeUid&&(e[o].sameAttr=!0);e.map((function(t){t.sameAttr||(r=!1)})),r&&i.push(s)}}return i},findItemsById:function(t){for(var e=[],i=0;i<this.items.length;i++){var n=this.items[i];n.ProductId==t&&n.ProductNum&&n.ProductNum>0&&e.push(n)}return e},addCombo:function(t,e,i){var n=this._addCombo(t);return e?i&&i():this.syncCart(i,!1),this.notify("add",n),n},_addCombo:function(t){var e=this;return t||(t=[]),t.map((function(t){e.items.push(t)})),this.needSync=!0,t},add:function(t,e,i,n,s,r,o){var c=arguments.length>7&&void 0!==arguments[7]?arguments[7]:{},a=arguments.length>8?arguments[8]:void 0,u=this.find(t,n),d={},h=0!==u.length?u[0].ProductNum:0,l=this.resolveStock({source:{ProductNum:h,Stock:c.stock,IgnoreStock:c.ignoreStock}}),m=l.status;if("rejected"!==m)return 0!=u.length?(u.map((function(t){t.PackageSerial||(d=t)})),0!=Object.keys(d).length?this._updateNum(d,d.ProductNum+1):d=this._add(t,e,i,n,o,c={},a)):d=this._add(t,e,i,n,o,c={},a),s?r&&r():this.syncCart(r,!1),this.notify("add",d),d;c&&"function"==typeof c.rejectCb&&c.rejectCb()},addWithNum:function(t,e,i,n,s,r,o,c){var a=arguments.length>8&&void 0!==arguments[8]?arguments[8]:{},u=arguments.length>9?arguments[9]:void 0,d=this.find(t,s),h={},l=0!==d.length?d[0].ProductNum+e:e,m=this.resolveStock({source:{ProductNum:l-1,Stock:a.stock,IgnoreStock:a.ignoreStock}}),f=m.status;if("rejected"!==f)return 0!=d.length?(d.map((function(t){t.PackageSerial||(h=t)})),0!=Object.keys(h).length?this._updateNum(h,h.ProductNum+e):(h=this._add(t,i,n,s,c,a,u),this._updateNum(h,e))):(h=this._add(t,i,n,s,c,a,u),this._updateNum(h,e)),r?o&&o():this.syncCart(o,!1),this.notify("add",h),h;a&&"function"==typeof a.rejectCb&&a.rejectCb()},addByCartIdx:function(t,e){var i=this.items[t];if("rejected"!==this.resolveStock({product:i}).status)return i&&this._updateNum(i,i.ProductNum+1),this.syncCart(e,!1),i;e()},findByFrontBarcode:function(t){var e=t.value,i=-1!=e.indexOf("-")?e.split("-")[0]:e,n=[];return this.items.forEach((function(s){var r=s.Barcode||s.barcode,o=-1!=r.indexOf("-")?r.split("-")[0]:r,c=s.attribute5||s.Attribute5,a=s.attribute8||s.Attribute8;t.clothes&&(a&&1==a&&e==c||i==o)&&n.push(s),t.spu&&e==c&&n.push(s),t.normal&&i==o&&n.push(s),t.noSeries&&e==s.ProductId&&n.push(s)})),n},findByIdx:function(t){return this.items[t]},minus:function(t,e,i){var n=this.find(t);return n&&n.ProductNum>0&&(this._updateNum(n,n.ProductNum-1),e||this.syncCart(i,!1),this.notify("minus",n)),n},minusByCartIdx:function(t,e){var i=this.items[t];return i&&this._updateNum(i,i.ProductNum-1),this.syncCart(e,!1),i},minusByCartIdxWithNum:function(t,e,i,n){var s=this.findByIdx(t);return console.log(s),s&&null==s.PackageSerial&&s.ProductNum>0&&(s.ProductNum>e?this._updateNum(s,s.ProductNum-e):this._updateNum(s,0),i?this.syncCart(n,!1):n&&n(),this.notify("minus",s,t)),s},minusPackage:function(t,e){return this.items=this.items.filter((function(e){if(e.PackageSerial!=t)return e})),this.syncCart(e,!1,!0),this.items},checkedByCartIdx:function(t,e){this.items[t].Checked=e},resolveStock:function(t){var e=t.isTips,i=void 0===e||e,n=t.product,r=t.source,o=Object.assign({},n,r),c=o.ProductNum,a=o.Stock,u=o.IgnoreStock,d=!1;return s.getStoreInfo((function(t){d=t.allowStockBelowZero})),!0===d||!0===u?{status:"pending"}:c>=a?(!0===i&&wx.showModal({title:"",content:"库存不足，现有库存：".concat(a),showCancel:!1}),{status:"rejected",stock:a}):{status:"resloved",stock:a}},update:function(t,e,i,n,s,r,o){var c=this.find(t);c||(c=this._add(t,i,n,o)),this._updateNum(c,e),s||(this.syncCart(r,!1),this.notify("update",c))},clear:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.items=[],e?(this.needSync=!0,this.syncCart(t,!1),this.notify("reload")):(this.needSync=!1,this.syncCart(t,!1,!1))},summary:function(){for(var t,e=0,i=0,n=0;n<this.items.length;n++)i+=(t=this.items[n]).ProductNum,e=t.ItemTotal?parseFloat(t.ItemTotal)+e:parseFloat(this.calculatePrice(t))+e;return{amount:e=e.toFixed(2),quantity:i}},syncCart:function(t,e,i){var n=this,r=!(arguments.length>3&&void 0!==arguments[3])||arguments[3],o=this;if(o.needSync||i){void 0===e&&(e=!0);var c=JSON.stringify(this.items);o.needSync=!1;var a={storeId:s.storeId(),isMerge:e,shopcartItems:c};(this.cartKey||this.cartType)&&(a.cartKey=this.cartKey,a.cartType=this.cartType),s.authRequest(o.config.syncUrl,a,(function(e){if(e&&e.Success){o.items=JSON.parse(e.Result);for(var i=e.InvalidBasketItems||[],s=0;s<o.items.length;s++){var c=o.items[s];c.CartIdx=s,c.ItemTotal=n.calculatePrice(c)}o.message=e.Message,o.message&&r&&wx.showModal({content:o.message,showCancel:!1,confirmColor:"#5a5a5a",success:function(t){}}),t&&t(o.items,o.message,i)}else o.needSync=!0,t&&t(!1)}),(function(e){o.needSync=!0,t&&t(!1),s.showError(e.message)}),null)}else t&&t(o.items)},checkout:function(t,e,i,n){var r=this,o=JSON.stringify(this.items);r.needSync=!1,s.authRequest(r.config.checkoutUrl,{storeId:s.storeId(),isMerge:!0,shopcartItems:o,storeMode:s.storeMode(),storeModeValue:s.storeModeValue(),storeMember:s.storeMember(),couponUid:e,address:i,checkPayMethod:n,includeRecommend:!0},(function(e){e.successed?t&&t(e):(s.showError(e.message),r.needSync=!0,t&&t(!1))}),(function(e){s.showError(e.message),r.needSync=!0,t&&t(!1)}),null)},balance:function(){var t=this;return t.needSync=!0,new Promise((function(e,s){t.syncCart((function(t,r,o){if(0===o.length)e();else{var c,a=[],u=[],d="",h="",l=n(o.entries());try{for(l.s();!(c=l.n()).done;){var m=i(c.value,2),f=(m[0],m[1]),y=f.ProductName,v=f.Stock;!0===f.IsOutStock?a.push("".concat(y,"(库存：").concat(v,")")):u.push(y)}}catch(t){l.e(t)}finally{l.f()}0!==a.length&&(d="以下商品库存不足：".concat(a.join("、"))),0!==u.length&&(h="以下商品不可购买：".concat(u.join("、")));var p="".concat(d,"；\r\n").concat(h);wx.showModal({title:"",content:p,showCancel:!1,success:function(t){t.confirm&&s()}})}}),!0,!0,!1)}))}},t={syncUrl:"wxapi/shopcart/syncshopcart",checkoutUrl:"wxapi/shopcart/checkout"};module.exports={initCartService:function(t){return null==e&&(e=new r(t)),e}}; 
 			}); 
		define("subPages/scanCodeOrder/common/tableApi.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../modules/server/fetch").fetch,a=function(a){var i=a.url,o=a.data,t=void 0===o?{}:o,r=a.resultName,s=void 0===r?"result":r,n=a.isShowLoading,u=void 0===n||n,d=a.loadingTitle,l=void 0===d?"加载中":d,c=a.isShowMessage,h=void 0===c||c,S=a.checkSuccessField;return e({url:i,params:t,resultName:s,isShowLoading:u,loadingTitle:l,isShowMessage:h,checkSuccessField:void 0===S||S})};module.exports={getSelfServiceAvailableCoupons:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,isShowMessage:!1,url:"wxapi/Checkout/GetSelfServiceAvailableCoupons"})},checkoutSelfService:function(e,i){return a({data:e,isShowLoading:i,isShowMessage:!1,url:"wxapi/ShopCart/CheckoutSelfService"})},applydiscount:function(e,i){return a({data:e,isShowLoading:i,isShowMessage:!0,url:"wxapi/order/applydiscount"})},getSelfServiceData:function(e,i){return a({data:e,isShowLoading:i,isShowMessage:!1,url:"wxapi/store/GetSelfServiceData"})},getShopFast:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,isShowMessage:!1,url:"wxapi/store/GetStoreDataFast"})},checkVerifyCode:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,isShowMessage:!1,checkSuccessField:!1,url:"wxapi/store/OrderVerifyCode"})},getShoppingCartByKey:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,isShowMessage:!1,resultName:"Result",url:"wxapi/shopcart/syncshopcartv2"})},getTableInfoByNo:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,isShowMessage:!1,url:"wxapi/table/GetTableInfoByNo"})},checkoutTable:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,isShowMessage:!1,checkSuccessField:!1,url:"wxapi/Table/CheckoutTable",resultName:"tableResults"})},getProducts:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,isShowMessage:!1,checkSuccessField:!1,url:"wxapi/product/ListMulti",resultName:"data"})},queryAndLock:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,url:"wxapi/OperateHangOrder/QueryAndLock"})},releaseLock:function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return a({data:e,isShowLoading:i,url:"wxapi/OperateHangOrder/ReleaseLock"})}}; 
 			}); 
		define("subPages/scanCodeOrder/common/tableConfirm/tableConfirmUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.tableModal=exports.tableControlModal=exports.createTableModalId=void 0;var e={},t={},o=0,n=null,l=(exports.createTableModalId=function(){return++o},function o(n){var l;null!==(l=e[n])&&void 0!==l&&l.length&&t[n](e[n].shift()).then((function(e){setTimeout((function(e){o(n)}),350)}))});exports.tableModal=function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1?arguments[1]:void 0;r&&t[r]&&(n?(e[r]||(e[r]=[]),e[r].push(o)):(t[r](o).then((function(e){l(r),n=null})),n=setTimeout((function(e){}),350)))},exports.tableControlModal=function(e,o,n){"add"==e?t[o]=n:"remove"==e&&delete t[o]}; 
 			}); 
		define("subPages/scanCodeOrder/common/tableServices.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.WsCart=void 0,exports.arrToReversed=R,exports.audioShake=function(e){V[e]||(V[e]=function(e){var t=e.url,r=e.name,o=wx.createInnerAudioContext();t?o.src=t:r&&(o.src="https://imgw.pospal.cn/we/mini/image/audio/".concat(r,".mp3"));return{play:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];o.play(),e&&wx.vibrateShort({type:"heavy"})}}}({name:e}));return V[e]},exports.checkCartAddTime=exports.changeOrderData=void 0,exports.checkOpenTableCantRemove=function(e,t){var r,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,n=arguments.length>3?arguments[3]:void 0;if(!d)return!1;var a=d.filter((function(e){return 2!=e.ruleType})),i=1==t,u=i?"promotionRuleUids":"productUids",s=a.find((function(t){var r;return null===(r=t[u])||void 0===r?void 0:r.includes(e)}));if(!s)return!1;var l=(null===(r=M(c,!0))||void 0===r?void 0:r.cartItems)||[];if(l.length)return!1;var p=s.ruleType,m=s.openTableType,f=s.productUids,g=void 0===f?[]:f,h=s.promotionRuleUids,v=void 0===h?[]:h,P=1==m?1:c.peopleNum,b=I(g).concat(y(v));if(0==b.length)return!1;0==p&&(b=b.filter((function(t){return e==t.uid})));var N=b.reduce((function(e,t){return e+t.num}),0),S=N-o<P;!n&&S&&wx.showToast({title:"开台必点的套餐，不能删除",icon:"none"});return S},exports.checkQueueTableMustBeCanRemove=function(e,t){var r=!0;if(G){var o=G,n=o.fixedProducts,a=void 0===n?[]:n,i=o.multipleProducts,u=void 0===i?[]:i,c=x.find(),s=a.find((function(t){return t.uid==e}));if(s){var d=c.filter((function(t){return t.ProductUid==e})),l=d.length>1?d.reduce((function(e,t){return e+t.ProductNum}),0):t;r=l>=s.minNum}u.length&&u.forEach((function(o){var n=o.uids,a=o.minNum,i=c.filter((function(e){return n.includes(e.ProductUid)})),u=i.length>1?i.reduce((function(e,t){return e+t.ProductNum}),0):t;n.includes(e)&&a>u&&(r=!1)}))}return r},exports.clearCartExcludingMustPro=function(e){wx.showModal({title:"提示",content:"是否重新选择人数",success:function(t){t.confirm?(x.items=[],x.clear((function(){wx.reLaunch({url:"/subPages/scanCodeOrder/index/index?tablename="+decodeURIComponent((0,a.getStoreModeValue)())})}))):q().then((function(t){var r=x.find(),o=G,n=o.fixedProducts,a=void 0===n?[]:n,i=o.multipleProducts,u=void 0===i?[]:i;r.forEach((function(e){var t=a.find((function(t){return t.uid==e.ProductUid})),o=!1;if(u.length>0){var n=[];u.forEach((function(t){var o=t.uids,a=t.minNum,i=o.filter((function(e){return r.some((function(t){return t.ProductUid==e&&t.ProductNum>0}))}));1==i.length&&i[0]==e.ProductUid&&n.push(a)})),n.length>0&&(o=!0,e.ProductNum=n[0])}t?e.ProductNum=t.minNum:o||(e.ProductNum=0)})),x.syncCart((function(){wx.showToast({title:"开台必点的商品，无法被清除。",icon:"none"}),e&&e()}),!1)}))}})},exports.clearShoppingCartNotCheck=void 0,exports.controlMustOrderEvent=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"add",r=g.findIndex((function(t){return t==e}));"add"==t&&-1==r?g.push(e):"remove"==t&&-1!=r?g.splice(r,1):"clear"==t&&(g=[])},exports.findOpenProducts=S,exports.formatNumToStr=P,exports.getOpenTableInCartCombos=y,exports.getOpenTableInCartPros=I,exports.getOrderMustData=function(e){console.log("_mustOrderCache",h)},exports.getQueueTableSetting=q,exports.getRecommendList=function(e){u.authRequest("wxapi/shopcart/GetRecommendProducts",{cartKey:"tableShoppingCart"},(function(t){t.successed&&t.result?u.authRequest("wxapi/product/ListMulti",{pageIdx:0,size:100,ignoreCart:!0,isSeries:!0,pUids:t.result},(function(t){t.successed&&t.data&&t.data.length>0?(t.data.forEach((function(e){e.isEnableVirtualStock&&(e.stock=e.virtualStock)})),e&&e(t.data)):e&&e(!1)}),(function(t){e&&e(!1)}),null):e&&e(!1)}),(function(t){e&&e(!1)}))},exports.getTable=b,exports.getTablePromise=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return new Promise((function(r,o){b((function(e){r(e)}),e,t)}))},exports.getTableSetting=N,exports.getTableSettingPromise=function(e){return new Promise((function(t,r){N((function(e,r,o){t({tabelSetting:e,restaurantOpenTableRule:r,restaurantOpenTableRules:o})}),e)}))},exports.goShoppingFastView=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"navigateTo",t=arguments.length>1?arguments[1]:void 0,r=getCurrentPages(),o=R(r).findIndex((function(e){return e.route.indexOf("subPages/scanCodeOrder/shopping/fast")>=0}));o>=0?(console.log(t,r[o-1]),t&&r[o-1]&&r[o-1].setData(t),wx.navigateBack({delta:o})):wx[e]&&wx[e]({url:"/subPages/scanCodeOrder/shopping/fast"})},exports.isTableNameMode=function(e){var t,r,o,n,i=(0,a.getStoreMode)(),u=(0,a.getStoreModeValue)(),c=1==getApp().getGlobalByKey("_openQRCPeopleSelected"),s=wx.getStorageSync("TABLEPEOPLENUMBER"),d="AddressQRCode"===i&&!["queue","takeout","zz","clear"].includes(u),l=(null===(t=F)||void 0===t||null===(r=t.RestaurantOpenTableRules)||void 0===r?void 0:r.length)>0;e&&(l=null===(o=F)||void 0===o||null===(n=o.RestaurantOpenTableRules)||void 0===n?void 0:n.some((function(t){return t.ruleType==e})));return d&&c&&s&&l},exports.mustBeComboSelect=function(e){e&&(C=e);null===e&&(C=null);return C},exports.removeEmoji=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return e.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,"")},exports.removeNoOpenTablePros=function(){var e;if(!d)return!1;if(((null===(e=M(c,!0))||void 0===e?void 0:e.cartItems)||[]).length)return!1;var t=function(e){var t,r=e.productUids,o=e.openTableType;return{uids:r,comboRuleUids:e.promotionRuleUids,minNum:(t=o,1==t?1:c.peopleNum)}},r=d.filter((function(e){return 0==e.ruleType})).map(t),o=d.filter((function(e){return 1==e.ruleType})).map(t),n=new Map,a=x.find();return a.forEach((function(e){if(e.PackageSerial)n.has(e.PackageSerial)?n.get(e.PackageSerial).push(e):n.set(e.PackageSerial,[e]);else{var t=r.find((function(t){return t.uids.includes(e.ProductUid)&&e.ProductNum>0})),i=!1,u=[];o.forEach((function(t){var r=t.uids,o=(t.minNum,a.filter((function(e){return r.includes(e.ProductUid)&&e.ProductNum>0})));1==o.length&&o[0].ProductUid==e.ProductUid&&u.push(o[0])})),u.length&&(i=!0,e.ProductNum=u[0].minNum),t?e.ProductNum=t.minNum:i||(e.ProductNum=0)}})),n.forEach((function(e,t){var o=t[0].PackagePromotionUid,n=r.find((function(e){var t=e.comboRuleUids;return(void 0===t?[]:t).includes(o)}));n?a.forEach((function(t){t.PackageSerial==e&&(t.PackageNum=n.minNum)})):a.forEach((function(t){t.PackageSerial==e&&(t.PackageNum=0,t.ProductNum=0)}))})),!0},exports.setPreview=function(e){f=e},exports.setTablePeopleNum=function(e){c&&(c.peopleNum=e);g.forEach((function(e){e&&e()}))},exports.tableAutoAddCart=function(t){return new Promise((function(r,o){if(!t)return o(new Error("id不能为空"));(0,n.fetch)({url:"wxapi/product/Attributes",params:{id:t,includeTag:!0,incAttrPro:!0,includeSales:!0,salesDay:365},resultName:"data",isShowLoading:!1,isShowMessage:!1}).then((function(t){if(t.isEnableVirtualStock&&(t.stock=t.virtualStock),!t.id)return o(new Error("商品信息有误"));if(t.isOutOfStock)return o(new Error("该商品已售罄！"));if(!1===t.isEffective)return o(new Error("商品已下架"));var n=t.id,a=t.name,i=t.sellPrice,u=t.attribute6,c=void 0===u?"":u,s=t.stock,d=t.ignoreStock,l=t.newCustomerLimitable,p=t.uid,m=t.productattributes,f=t.attribute5;if(f||m)return r({needOpen:!0,product:f?t:e({hasProductData:!0},t)});x.add(n,a,i,[],!1,(function(){r({addDone:!0})}),c,{stock:s,ignoreStock:d,newCustomerLimitable:l,uid:p,categoryUid:t.category.uid,rejectCb:function(e){!1===t.isEffective&&o(new Error("商品库存不足"))}})})).catch(o)}))},exports.whoOrderedNotify=w;var e=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/toConsumableArray"),o=require("../../../modules/config/app.js"),n=require("../../../modules/server/fetch.js"),a=require("../../../modules/store/app.js"),i=require("./tableApi.js"),u=getApp(),c=null,s=null,d=null,l=null,p=!1,m=null,f=!1,g=[],h=null,v={};function P(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return Number(Number(e).toFixed(2))}function b(e,t){var r=arguments.length>2&&void 0!==arguments[2]&&arguments[2],o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:null;f||(t||!c?u.authRequest("wxapi/table/GetOrderByTableNo",{tableno:u.globalData.tableNo,v:"2",incPaid:!0,incIsNeedOpen:o,isNeedOpen:o},(function(t){t.Success?(t.handOrders||(t.handOrders={data:[]}),t.orders||(t.orders=[]),c=t,e&&e(c)):r?e&&e(!1):wx.showModal({title:"提示",content:t.Message||t.message||"网络错误，请稍后再试",showCancel:!1,success:function(){e&&e(!1)}})})):e&&e(c))}function N(e,t){t||!p||m!=u.globalData.tableNo?u.authRequest("wxapi/store/GetSelfServiceData",{includeSelfService:!0,tableUid:u.globalData.tableNo},(function(t){if(t.successed&&t.result){p=!0,m=u.globalData.tableNo;var r=s=t.result.RestaurantOpenTableRule||{},o=d=t.result.RestaurantOpenTableRules||[],n=l=t.result.SelfServiceSetting||{};n.enableOrder,n.serviceBell,n.requireCustomerLogin,n.selfAppend,n.payMode,e&&e(n,r,o)}else e&&e(!1,!1)})):e&&e(l,s,d)}function S(e){return new Promise((function(t,r){v[e]?t(v[e]):u.authRequest("wxapi/product/listmulti",{pUids:e,includeAttributes:!0,hasPrice:!1},(function(r){r.successed&&r.data[0]?(v[e]=r.data,t(v[e])):t([])}))}))}var C=null;function y(){var e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!c)return[];var o=(null===(e=M(c,!0))||void 0===e?void 0:e.cartItems)||[],n=[];o.forEach((function(e){e.orderItems.forEach((function(e){var t;null===(t=e.combos)||void 0===t||t.forEach((function(e){return n.push(e)}))}))})),x.find().forEach((function(e){var t=e.PackagePromotionUid,r=e.PackageName,o=e.PackageNum,a=e.PackageSerial;n.push({comboNo:a,name:r,num:o,ruleUid:t})}));var a=new Map,i=new Map,u=[];return n.forEach((function(e){var t=e.comboNo,r=e.ruleUid,o=e.num;a.set(t,{uid:r,num:o})})),a.forEach((function(e,o){var n=e.uid,a=e.num;t.includes(n)&&(i.has(n)?i.set(n,{num:i.get(n)+a,comboNos:[o].concat(r(i.get(n).comboNos))}):i.set(n,{num:a,comboNos:[o]}))})),i.forEach((function(e,t){var r=e.num,o=e.comboNos;u.push({uid:t,num:r,comboNos:o})})),u}function I(){var e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!c)return[];var r=(null===(e=M(c,!0))||void 0===e?void 0:e.cartItems)||[],o=new Map,n=[],a=function(e,t){return o.has(e)?o.set(e,o.get(e)+t):o.set(e,t)};return r.forEach((function(e){e.orderItems.forEach((function(e){var r=e.puid,o=e.productQuantity;r&&t.includes(r)&&a(r,o)}))})),x.find().forEach((function(e){var r=e.ProductNum,o=e.ProductUid;!e.PackageSerial&&t.includes(o)&&a(o,r)})),o.forEach((function(e,t){n.push({uid:t,num:e})})),n}var O=null,k=function(e){this._events=[]};function w(){return O||(O=new k),O}k.prototype={subscribe:function(e){this._events.indexOf(e)<0&&this._events.push(e)},unsubscribe:function(e){var t=this._events.indexOf(e);t>=0&&this._events.splice(t,1)},notify:function(e,t){this._events.forEach((function(r){r(this,e,t)}),this)}};var x=require("../../../modules/services/cartService.js").initCartService(),T=(exports.clearShoppingCartNotCheck=function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],r=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];x.clear((function(){t&&E.wsSendClearCart("Hang the products on the table "),e&&e(),r&&setTimeout((function(){E.wsSendClearCart("Hang the products on the table ")}),1e3)}))},0),A=0,E=exports.WsCart={init:function(){var e=this;e.isInitDone=!0,e.isWsOpening=!1,e.wsMessageType={Invocation:1,StreamItem:2,Completion:3,StreamInvocation:4,CancelInvocation:5,Ping:6,Close:7},e.wsFirstLaod=!1,e.wsUrl=o.appConfig.get("tableWSBase")||"wxservice-socket.pospal.cn/",e.wsRecordSeparator=String.fromCharCode(30),u.getLoginInfo((function(t){e.userInfo=t})),1!==wx.getStorageSync("IsTableScanProductViewIn")&&x.clearNoSync(),x.wsSendCartItems=this.wsSendCartItems.bind(this),x.openWsing=!0,x.cartKey="tableShoppingCart",e.isStopUpdateCart=!1},startWs:function(e){var t=this,r=this;if(r.isWsOpening)e&&e();else{var o=u.storeId(),n=u.globalData.tableNo;r.isWsOpening=!0,this.getWsKey().then((function(a){wx.connectSocket({url:"wss://".concat(r.wsUrl,"Table?id=").concat(a.connectionId,"&storeid=").concat(o,"&tableuid=").concat(String(n)),header:{PSPLVISITORID:u.getToken(),STOREID:u.storeId(),PSPLVISITORAUTO:"API",APPTYPE:u.getAppType(),VERSIONINFO:u.getGlobalByKey("_miniappName")+"|"+u.getGlobalByKey("_version")},success:function(){e&&e(),r.wsClose()},fail:function(e){console.log("wserr___",e)}}),wx.onSocketOpen((function(e){t.wsSend({protocol:"json",version:1})})),wx.onSocketMessage((function(e){console.log("Received Message: "+e.data);var t=r.wsMessageType;e.data.split(r.wsRecordSeparator).filter((function(e){return!!e})).map((function(e){return JSON.parse(e)})).forEach((function(e){switch(e.type){case t.Invocation:r.invokeWsFunc(e);break;case t.StreamItem:break;case t.Completion:A=e.invocationId;break;case t.Ping:break;case t.Close:console.warn("SignalR closed"),r.wxCloseMessage=e.error,r.wsClose()}}))})),wx.onSocketClose((function(e){r.isWsOpening=!1,r.closeFunc(),console.warn("Connection closed.",e,e.code)}))}))}},getWsKey:function(e){var t=this;return new Promise((function(e,r){wx.request({url:"https://"+t.wsUrl+"Table/negotiate",method:"POST",data:{},header:{PSPLVISITORID:u.getToken(),STOREID:u.storeId(),PSPLVISITORAUTO:"API",APPTYPE:u.getAppType(),VERSIONINFO:u.getGlobalByKey("_miniappName")+"|"+u.getGlobalByKey("_version")},success:function(t){var r=t.data;e(r)},fail:function(e){r(e)}})}))},invokeWsFunc:function(e){var t=e.target,r=e.arguments;console.log("invokeWsFunc   ",e,!!this.wsFunctionObk[t]),this.wsFunctionObk[t]?this.wsFunctionObk[t](r,this):console.log("no has func name in obk..",t)},checkbeforeSendData:function(e){var t=this;if(this.beforeSendData){var o=[];try{o=JSON.parse(this.beforeSendData)}catch(e){}var n=e.find((function(e,r){return!o.some((function(r){return t.compareCartItem(e,r)}))})),a=this.userInfo,i=a.name,u=void 0===i?"匿名用户":i,c=a.uid,s=a.photoPath,d=void 0===s?"":s;if(n){var l=o.find((function(e){return e.ProductId==n.ProductId&&JSON.stringify(e.CartItemAttributes)==JSON.stringify(n.CartItemAttributes)})),p=null;try{p=JSON.parse(n.GroupType)||{imgs:[]}}catch(e){p={imgs:[]}}if(p.imgs.push(d),p.imgs=r(new Set(p.imgs)),console.log(n,p,n.GroupType),l&&l.ProductNum>n.ProductNum)return n.GroupType=JSON.stringify(p),n;n=Object.assign(n,{UseName:u,UseUid:c,PhotoPath:d,GroupType:JSON.stringify(p)})}return n}},updateSendTime:function(e){try{var t=JSON.parse(e)||{imgs:[]};t.time=(new Date).getTime(),e=JSON.stringify(t)}catch(t){e=JSON.stringify({time:(new Date).getTime(),imgs:[]})}return e},wsSendCartItems:function(e){var t=this,r=e.map((function(e){var r={ProductId:e.ProductId,ProductNum:e.ProductNum,ProductName:e.ProductName,Specifications:e.Specifications||"",CartItemAttributes:e.CartItemAttributes||[],GroupType:t.updateSendTime(e.GroupType)};return e.PackageSerial&&(r.GroupExt=e.GroupExt,r.PackageId=e.PackageId,r.PackageName=e.PackageName,r.PackageNum=e.PackageNum,r.PackagePrice=e.PackagePrice,r.PackagePromotionUid=e.PackagePromotionUid,r.PackageSerial=e.PackageSerial,r.PackageUnitNum=e.PackageUnitNum,r.PackageImg=e.PackageImg,r.comboId=e.comboId,r.PackageSerialNo=e.PackageSerialNo),e.SellPrice&&(r.SellPrice=e.SellPrice),r}));this.checkbeforeSendData(r),A++,this.wsSend({target:"ClientUpdateShoppingCart",arguments:[JSON.stringify(r)],type:this.wsMessageType.Invocation,invocationId:A.toString()}),this.beforeSendData=JSON.stringify(r)},wsSendClearCart:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";A++,this.wsSend({target:"Broadcast",arguments:[t+" clearCart"],type:this.wsMessageType.Invocation,invocationId:A.toString()}),setTimeout((function(){e.wsSendCartItems([])}),500)},closeFunc:function(){var e=this,t=!0;this.wxCloseMessage&&(this.wxCloseMessage.indexOf("Table dose not exist")>=0||this.wxCloseMessage.indexOf("TableNo is empty")>=0||this.wxCloseMessage.indexOf("Connection string not found")>=0?t=!1:this.wxCloseMessage.indexOf("Connection closed with an error")>=0&&(t=!1,T<6&&setTimeout((function(){T+=2,e.startWs()}),1e4)),this.wxCloseMessage=""),t&&T<6&&(T++,this.startWs())},wsFunctionObk:{OnReceiveBroadcast:function(e,t){e[0]&&e[0].indexOf("clearCart")>=0&&(t.beforeSendData="",t.isClearCart=!0,setTimeout((function(){console.log("已下单，正在清空购物车。"),x.clear(null,!0)}),200))},ServerUpdateShoppingCart:function(e,t){if(!t.isStopUpdateCart){console.log("ServerUpdateShoppingCart",e);var r=[];try{r=JSON.parse(e)}catch(e){}t.beforeSendData=e,w().notify(r),t.compareCartItemList(r,x.items)&&0!=r.length||(x.items=r,x.needSync=!0,x.isChange=!0,x.noSendWs=!0,x._pv=3,x.syncCart((function(e){delete x._pv,!0!==x.isClearCart?x.notify("reload"):x.isClearCart=!1})))}},ClientUpdateShoppingCart:function(e,t){console.log("client update_",e)},Connect:function(e,t){if(!t.isStopUpdateCart){var r=[];try{r=JSON.parse(e)}catch(e){}if(t.beforeSendData=e,!t.compareCartItemList(r,x.items)||0==r.length){var o;x.items=r,x.needSync=!0,x.isChange=!0,x.noSendWs=!0,x._pv=3,console.log("connect",r);var n=null===(o=r[0])||void 0===o?void 0:o.GroupType,a=null;if(n)try{a=(n=JSON.parse(n)).time}catch(e){}x._wsItemTime=a,x.syncCart((function(e){console.log("同步购物车",e),delete x._pv,b((function(e){t.wsFirstLaod||0!=e.handOrders.data.length||0!=e.orders.length||(console.log("ws 连接连接后，需要跳转，购物车页面"),t.wsFirstLaod=!0),x.notify("reload")}))}),!1)}x._tableWsConcatDone=!0}},Close:function(e,t){e[0]&&(t.wxCloseMessage=e[0])}},checkShoppingCart:function(e){var t=[];return e.forEach((function(e,r){(isNaN(Number(String(e.ProductNum)))||isNaN(Number(String(e.SellPrice)))&&!e.PackageSerial&&e.SellPrice)&&t.push({idx:r,name:e.ProductName||e.ProductId})})),t.length>0&&console.log(t.map((function(t){return e.splice(t.idx,1),t.ProductName})).join(",")+" 的商品数据出错了，请重新加入。","error"),e},wsSend:function(e){this.isWsOpening&&wx.sendSocketMessage({data:JSON.stringify(e)+this.wsRecordSeparator})},wsClose:function(){var e=this;wx.onSocketClose((function(t){console.log("ws.Close"),e.isWsOpening=!1}))},compareCartItem:function(e,t){return e.ProductId==t.ProductId&&((e.PackageId||"")==(t.PackageId||"")&&((e.PackageSerial||"")==(t.PackageSerial||"")&&(JSON.stringify(e.CartItemAttributes)==JSON.stringify(t.CartItemAttributes)&&(e.ProductNum==t.ProductNum&&(e.PackageNum||"")==(t.PackageNum||"")))))},compareCartItemList:function(e,t){var r=this;return e.length==t.length&&!e.find((function(e){return t.find((function(t){return!r.compareCartItem(e,t)}))}))}},U=function(e){var t={},r=[],o=[];e.data.map((function(e){(0!=e.status&&20!=e.status||r.push(e),e.details)&&JSON.parse(e.details).HangOrderItems.map((function(t,r){if(t.Package){var o=JSON.parse(t.Package.replace(/:\s*(\d{16,})(\s*[,\}])/g,':"$1"$2'));e.detailModel.HangOrderItems[r].Package=o}}))}));for(var n=r.length,a=[],i=0;i<n;i++)for(var u=0;u<n;u++)new Date(r[i].hangTime)>new Date(r[u].hangTime)&&(a=r[u],r[u]=r[i],r[i]=a);var c,s=[];for(i=0;i<r.length;i++){r[0].detailModel.Order.markNo==r[i].detailModel.Order.markNo&&(r[i].detailModel.Order.remark&&s.push(r[i].detailModel.Order.remark),o.push(r[i]))}if(c=s.join(" "),o[0].detailModel.Order.customer&&"string"==typeof o[0].detailModel.Order.customer){var d=JSON.parse(o[0].detailModel.Order.customer);t.AppliedCustomerPoint=d.Point,t.AppliedMoneyFromCustomerPoint=d.Money,t.AvailablePromotionCoupons=0}var l=[];t.CartOrderItems=[],t.TotalCount=0,t.TotalMoney=0,t.isPlaceMore=o.length>1,t.purhaseOrderUid=o[0].uid;var p=0,m=0,f=0,g=[];for(i=0;i<o.length;i++){var h=o[i];f+=h.detailModel.Order.totalAmount,g.push(h.uid);var v={orderItems:[]};v.totalAmount=h.detailModel.Order.totalAmount;var P=0;v.time=h.hangTime.slice(11,16),v.createTime=h.hangTime,v.status=h.status,v.orderno=h.orderNo,v.uid=h.uid,v.statusText="已下厨",v.titleText="已点菜单",20==h.status&&(v.statusText="已支付"),v.orderStatus=h.status,v.comment=c,v.isOrder=!1;for(u=0;u<h.detailModel.HangOrderItems.length;u++){var b=h.detailModel.HangOrderItems[u];P+=b.quantity,m+=b.quantity;var N=[],S=0,C=0,y="null"==b.tags?[]:JSON.parse(b.tags);if("null"!=b.tags)for(var I=0;I<y.length;I++){var O=y[I];N.push({attributeName:O.attributeName,attributeValue:O.attributeValue,discountPrice:O.discountPrice}),1==O.enjoyDiscount?C+=Number(O.attributeValue):S+=Number(O.attributeValue)}b.currPrice=b.currPrice?b.currPrice:0;var k=(b.currPrice+C)*b.manualDiscount*.01+S;if(p+=k*b.quantity,b.belongProduct){var w=b.Package||{},x=w.Name,T=w.Uid,A=w.SellPrice,E=w.Qty;v.orderItems.push({productImage:b.productImageUrl,productName:b.belongProduct.name,productQuantity:b.quantity,sellPrice:k*b.quantity,product:b.belongProduct,barcode:b.belongProduct.barcode,puid:b.productUId,comment:b.remarks,productOrderItemAttributes:N,packageName:x,packageSerial:T,packagePrice:A,packageNum:E}),t.CartOrderItems.push({imageName:b.productImageUrl,productName:b.belongProduct.name,productNum:b.quantity,product:b.belongProduct,barcode:b.belongProduct.barcode,puid:b.productUId,comment:b.remarks,subTotal:k*b.quantity,cartItemAttributes:N,packageName:x,packageSerial:T,packagePrice:A,packageNum:E})}}v.quantit=P,l.push(v)}return t.purhaseOrderUids=g.join(","),t.TotalCount=m,t.TotalMoney=f,t.allOriginalPrice=p,l},D=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=e.handOrders.data[t];if(!r)return[];var o=r.detailModelV2.Order,n=r.detailModelV2.PendingOrderItems,a={};n.filter((function(e){return e.PromotionComboGroupBatchNo})).map((function(e){var t=function(e){var t=e.PromotionComboGroupQuantity,r=e.PromotionComboGroupRuleUid;return{comboNo:e.PromotionComboGroupBatchNo,ruleUid:r,num:t,name:e.PromotionComboGroupName}},r=function(e){var t=e.ProductName,r=e.Quantity,o=e.PromotionComboGroupQuantity,n=e.ProductAttributes;return{name:t,qry:r/o,attrs:(void 0===n?[]:n).map((function(e){var t="";return e.discountPrice&&e.discountPrice>0&&(t=e.discountPrice),"(".concat(e.attributeName).concat(t,") ")})).join("")}};a[e.PromotionComboGroupBatchNo]?(a[e.PromotionComboGroupBatchNo].displayProducts.push(r(e)),a[e.PromotionComboGroupBatchNo].combos.push(t(e))):a[e.PromotionComboGroupBatchNo]={PromotionComboGroupBatchNo:e.PromotionComboGroupBatchNo,productOrderItemAttributes:[],productName:e.PromotionComboGroupName,productImage:"//pospalstoreimg.pospal.cn/productImages/0/default.png",productQuantity:e.PromotionComboGroupQuantity,sellPrice:e.PromotionComboGroupSellPrice,combos:[t(e)],displayProducts:[r(e)]}}));var i=[];n.map((function(e){if(e.PromotionComboGroupBatchNo){i.filter((function(t){return t.PromotionComboGroupBatchNo==e.PromotionComboGroupBatchNo}))[0]||i.push(a[e.PromotionComboGroupBatchNo])}else{var t=[];e.ProductAttributes&&(t=e.ProductAttributes.map((function(e){var t=e.attributeName;return e.discountPrice&&(t+=e.discountPrice),{attributeName:t}}))),i.push({productOrderItemAttributes:t,productName:e.ProductName,productImage:e.ProductImageUrl,barcode:e.Barcode,puid:e.ProductUid,comment:e.Remarks,productQuantity:e.Quantity,sellPrice:e.SubTotal||e.SellPrice||0})}}));var u={totalAmount:o.TotalAmount,quantit:o.Quantity,createTime:o.CreatedDateTime,time:o.CreatedDateTime.slice(11,16),status:o.State,statusText:20==r.status?"已支付":"已下厨",orderStatus:r.status,titleText:"已点菜单",comment:o.Remarks,isOrder:!1,orderItems:i,serviceFee:P(o.ServiceFee),orderno:r.orderNo,uid:r.uid};return u},M=exports.changeOrderData=function(e){var t,r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=[],n=[],a=[];if(0==e.orders.length&&0==e.handOrders.data.length)return r||wx.redirectTo({url:"/subPages/scanCodeOrder/index/index?tableno="+u.globalData.tableNo}),{cartItems:[],isCanGoPay:!1};var i=!1;0==e.orders.length&&(i=!0);for(var c,s,d,p,m,f=function(){c=e.orders[g],s=0;var t={},r=[];c.productorderitems.forEach((function(e){if(e.packageNo){var o=function(e){return{comboNo:e.packageNo,ruleUid:e.packageUidTxt,num:e.packageCount,name:e.promotionRuleName}};t[e.packageNo]?(t[e.packageNo].products.push(e),t[e.packageNo].displayProducts.push({name:e.productName,qry:e.productQuantity,attrs:e.productOrderItemAttributes.map((function(e){var t="";return e.attributeValue&&e.attributeValue>0&&(t=e.attributeValue),"(".concat(e.attributeName).concat(t,") ")})).join("")}),t[e.packageNo].combos.push(o(e))):t[e.packageNo]={productQuantity:e.packageCount,productImage:"//pospalstoreimg.pospal.cn/productImages/0/default.png",sellPrice:0,productName:e.promotionRuleName,products:[e],combos:[o(e)],productOrderItemAttributes:e.productOrderItemAttributes,displayProducts:[{name:e.productName,qry:e.productQuantity,attrs:e.productOrderItemAttributes.map((function(e){var t="";return e.attributeValue&&e.attributeValue>0&&(t=e.attributeValue),"(".concat(e.attributeName).concat(t,") ")})).join("")}]}}else r.push(e)}));var a=function(){var e=t[i];e.products.forEach((function(t){e.sellPrice+=t.discountPrice*t.productQuantity})),r.push(e)};for(var i in t)a();c.productorderitems=r;var u=function(){if(d=c.productorderitems[f],s+=d.productQuantity,d.product&&d.product.defaultproductimage?-1==d.product.defaultproductimage.path.indexOf("pospal.cn")?d.productImage="//img.pospal.cn/"+d.product.defaultproductimage.path:d.productImage=d.product.defaultproductimage.path:d.productImage="//pospalstoreimg.pospal.cn/productImages/0/default.png",d.discountPrice?d.sellPrice=d.discountPrice:d.product?d.sellPrice=d.product.sellPrice:d.sellPrice=d.sellPrice,d.product&&(d.barcode=d.product.barcode),d.productOrderItemAttributes){var e=0;d.productOrderItemAttributes.forEach((function(t){e+=Number(t.attributeValue||0)})),d.sellPrice+=e}};for(var f in c.productorderitems)u();p=c.createTime.slice(11,16),m="追加菜单",n={totalAmount:c.totalAmount,quantit:s,createTime:c.createTime,time:p,status:c.status,statusText:"等待前台确认",titleText:m,orderItems:c.productorderitems,orderno:c.orderNo,uid:c.uid,comment:c.comment,serviceFee:P(c.ServiceFee),isOrder:!0},l&&1==l.paySequence&&(n.payAmount=c.payAmount,n.totalAmount=c.payAmount,n.seatingFee=c.seatingFee,n.orderNo=c.orderNo,n.serviceFee=P(c.serviceFee),1==c.payStatus?(n.statusText="订单已支付",n.isOrder=!1):0==c.payStatus&&(n.statusText="等待支付",n.showPayBtn=!0),-1==c.status&&(n=null)),n&&o.push(n)},g=0;g<e.orders.length;g++)f();if((null===(t=e.version)||void 0===t?void 0:t.indexOf("V2"))>=0){var h=[];e.handOrders.data&&e.handOrders.data.length>0&&e.handOrders.data.forEach((function(t,r){h.push(D(e,r))})),n=o.concat(h)}else{e.handOrders&&e.handOrders.data&&e.handOrders.data.length>0&&(a=U(e.handOrders));var v=[],b=[];a.forEach((function(e){console.log(e.totalAmount>0),e.totalAmount>0?v.push(e):b.push(e)}));var N=!1;if(v&&0==v.length&&(v=a,N=!0),v.length>0){var S=[],C=[];if(v.length>0){N||b.forEach((function(e,t){v[0].orderItems=v[0].orderItems.concat(e.orderItems)})),v[0].orderItems.forEach((function(e,t){e.cartIdx=t})),v[0].orderItems.forEach((function(e){var t=e.product,r=!1;v[0].orderItems.forEach((function(o){e.cartIdx!=o.cartIdx&&(o.product.barcode!=t.barcode||o.packageName||(e.productOrderItemAttributes.length>0&&o.productOrderItemAttributes.length>0?JSON.stringify(e.productOrderItemAttributes)==JSON.stringify(o.productOrderItemAttributes)&&(r=!0):r=!0))})),r?C.push(e):S.push(e)}));var y={};for(var I in C.forEach((function(e){var t=y[e.product.barcode];t?(t.productQuantity+=e.productQuantity,t.sellPrice+=e.sellPrice,t.comment+=e.comment?" "+e.comment:""):y[e.product.barcode]=e})),y)S.push(y[I])}var O=[],k={};for(var w in S.map((function(e){e.packageName?k[e.packageSerial]?k[e.packageSerial].push(e):k[e.packageSerial]=[e]:O.push(e)})),k){var x=k[w][0];O.push({productName:x.packageName,productQuantity:x.packageNum,sellPrice:x.packagePrice,productImage:"",products:k[w],displayProducts:k[w].map((function(e){return{name:e.productName,qry:e.productQuantity,attrs:e.productOrderItemAttributes.map((function(e){var t="";return e.discountPrice&&e.discountPrice>0&&(t=e.discountPrice),"(".concat(e.attributeName).concat(t,") ")})).join("")}}))})}S.sort((function(e,t){return e.cartIdx-t.cartIdx}));var T=0;O.forEach((function(e){T+=e.productQuantity})),v[0].orderItems=O,v[0].quantit=T,n=o.concat(v)}else n=o}return console.log("商品。",n),n.sort((function(e,t){return new Date(e.createTime.split("-").join("/"))-new Date(t.createTime.split("-").join("/"))})),n[0]&&(n[0].titleText="已点菜单",n.forEach((function(e){e.totalAmount=Number(e.totalAmount.toFixed(2)),e.orderItems.forEach((function(e){e.sellPrice=Number(e.sellPrice.toFixed(2))}))}))),{cartItems:n,isCanGoPay:i}};function R(e){var t=[];return e.forEach((function(e){t.unshift(e)})),t}var F=null,G=null;function q(){if(F)return B(F),Promise.resolve(F);var e=decodeURIComponent((0,a.getStoreModeValue)()).split("."),r=t(e,2),o=r[0],n=r[1];return(0,i.getSelfServiceData)({restaurantAreaName:o,restaurantTableName:n}).then((function(e){return F=e,B(e),e}))}function B(e){var t=e.RestaurantOpenTableRules,o=void 0===t?[]:t;if(o.length){var n=[],a=[];o.forEach((function(e){var t=e.openTableType,o=e.ruleType,i=e.productUids,u=e.promotionRuleUids,c=wx.getStorageSync("TABLEPEOPLENUMBER"),s=1==t?1:c,d=[].concat(r(i),r(u.map((function(e){return"c"+e}))));0==o?n=n.concat(d.map((function(e){return{minNum:s,uid:e}}))):1==o&&a.push({minNum:s,uids:d})})),G={fixedProducts:n,multipleProducts:a}}}var V={};exports.checkCartAddTime=function(e){if(!l)return null;if(isNaN(e))return null;var t=10,r=99999,o=!1,n=JSON.parse(l.shoppingCartPolicy||"[]"),a=c.latestClearDateTime||"",i=+new Date(Number(e));Array.isArray(n)||(n=[n]),n.forEach((function(e){var n=e.type,u=e.value;1==n?t=u:2==n?r=u:3==n&&a&&+new Date(a.replace(/-/g,"/"))>i&&(o=!0)}));var u=(+new Date-i)/1e3/60,s=u>t,d=u>r;return console.log("canConnect",d,r,u,+new Date,i,o),d||o?(x.clear((function(){E.wsSendClearCart("Hang the products on the table ")})),null):!!s||null}; 
 			}); 
		__wxRoute = 'subPages/scanCodeOrder/common/editPeople/editPeople';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/editPeople/editPeople.js';	define("subPages/scanCodeOrder/common/editPeople/editPeople.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../modules/client/api.js"),t=require("../../../../modules/server/fetch.js"),a=require("../../../../modules/store/preference-setting.js"),s=require("../../../../modules/store/store-Info.js"),o=require("../tableServices.js"),i=getApp();Component({properties:{isEditOpen:Boolean,isGetEditNum:Boolean,isqrcmode:Boolean},data:{showSelf:!1,eatNumbers:[1,2,3,4,5,6,7,8,9],showOtherNum:!0,maxPeople:999,activeNum:-1,inputNum:0,showCancel:!1},lifetimes:{attached:function(){var e=this,t=i.getGlobalByKey("_tableMaxSelectPeopleNum"),a=this.data.eatNumbers;t&&(this.setData({maxPeople:t}),t<9&&this.setData({eatNumbers:a.slice(0,t)}),t<=10&&(this.setData({showOtherNum:!1}),10==t&&(a.push(10),this.setData({eatNumbers:a})))),(0,o.getTableSettingPromise)().then((function(t){var a=t.tabelSetting;e.setData({showCancel:1==a.peopleNumDisplayType})}))}},ready:function(){var e=this;this.setData({innerStyle:"background-image:url(".concat(a.preferenceSettingStore.get("scanOrderBackground"),")")}),this.properties.isqrcmode?this.setData({tableName:decodeURIComponent(i.globalData._tableNameCache||""),shopName:s.storeInfoStore.get("name")}):(0,o.getTablePromise)().then((function(t){t.peopleNum;var a=t.tableName;e.setData({activeNum:-1,tableName:a,shopName:s.storeInfoStore.get("name")})}))},methods:{selectNum:function(e){var t=e.currentTarget.dataset.num;this.setData({activeNum:t})},loadMore:function(){for(var e=this.data.eatNumbers,t=e[e.length-1]+1,a=0;a<6;a++)e.push(t++);this.setData({eatNumbers:e})},cancel:function(){this.updatePeopleNum(0)},confirm:function(){var t=this.data.activeNum;t<=0?(0,e.showToast)("请选择人数"):this.properties.isGetEditNum?this.triggerEvent("selecedPeople",t):this.updatePeopleNum(t)},updatePeopleNum:function(a){var s=this;(0,t.fetch)({url:"wxapi/table/UpdatePeopleNum",params:{tableno:i.globalData.tableNo,peopleNum:a,update:0}}).then((function(t){t.Success?((0,o.setTablePeopleNum)(a),s.triggerEvent("selecedPeople")):(0,e.showError)(t.Message||t.message)}))},closeSelf:function(){this.triggerEvent("closeSelf")},openInputNum:function(){this.setData({openInputNumView:!0})},confirmInput:function(){var t=this,a=this.data.inputNum,s=this.data.maxPeople;a<=0||isNaN(a)?(0,e.showToast)("请输入正确的人数"):a>s?(0,e.showToast)("人数不能超过"+s):this.setData({activeNum:a},(function(e){t.confirm()}))},closeInput:function(){this.setData({openInputNumView:!1})},bindInputNum:function(e){var t=e.detail.value,a=this.data.maxPeople,s=Math.min(t,a);this.setData({inputNum:s})},inputBlur:function(){this.setData({showConfirmBtn:!1})},inputFocus:function(){this.setData({showConfirmBtn:!0})}}}); 
 			}); 	require("subPages/scanCodeOrder/common/editPeople/editPeople.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/hotPot/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/hotPot/index.js';	define("subPages/scanCodeOrder/common/hotPot/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../modules/store/store-Info").storeInfoStore,o=require("../../../../utils/utilMoney").formatFloat,i=require("../tableApi"),n=i.getProducts,u=i.checkoutTable,c=require("../../../../modules/services/cartService.js"),s=require("../tableServices"),l=s.WsCart,d=s.getTablePromise,m=s.getTableSettingPromise,f=s.changeOrderData,h=require("../../../../modules/client/api").showConfirm,g=require("../../../../modules/store/user-info").userInfoStore,p=require("../../../../utils/color").color2RgbArray,v=c.initCartService();Component({properties:{template:Object},data:r(r(r(r(r(r(r(r(r({showSelf:!1,headerHeight:"88",potImage:"",maxNum:1,pots:[],activePotType:"1"},"potImage",""),"products",[]),"cartMap",{}),"selections",[]),"total",0),"amount",0),"currency","￥"),"needLogin",!1),"isLogin",!1),pageLifetimes:{onShow:function(){this.setData({isLogin:g.get("isLogin")})}},lifetimes:{attached:function(){console.log("火锅锅底数据",this.properties.template);var t=this.properties.template,e=wx.getMenuButtonBoundingClientRect().bottom;this.setData({headerHeight:e+4,currency:a.get("currency")});var r=t.find((function(t){return"页面设置"===t.name}));this.initPage(r);var o=t.find((function(t){return"锅底下单"===t.name}));this.initData(o)},detached:function(){wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#ffffff"})}},methods:{initPage:function(t){var e=t.template,r=e.backgroundColors,a=e.backgroundImage,o=e.frontColor;wx.setNavigationBarColor({frontColor:o,backgroundColor:"#ffffff"}),this.setData({pageStyle:"background-image: linear-gradient(".concat(r[0],", ").concat(r[1],");--navColor:").concat(o,";"),headBgImage:a})},getPotImg:function(t,e){return"http://imgw.pospal.cn/we/mini/image/icons_v2/pot-".concat(Number(t)+1,"-").concat(e,".png")},checkNeedLogin:function(){var t=this;m().then((function(e){var r=0!=e.requireCustomerLogin,a=g.get("isLogin");t.setData({needLogin:r,isLogin:a}),r&&!a&&h("请先登录会员","提示","去登录","取消").then((function(t){var e=t.cancel,r=t.confirm;e||r&&wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})}))}))},getPot:function(t){var e={1:{name:"单锅",maxNum:1},2:{name:"双拼",maxNum:2},3:{name:"三拼",maxNum:3},4:{name:"四拼",maxNum:4},0:{name:"九宫格",maxNum:1}},r=t.map((function(t){return{name:e[t].name,value:t,maxNum:e[t].maxNum}}));return r.sort((function(t,e){return 0==t.value?1:t.value-e.value})),r},initData:function(r){var a=this,o=r.template,i=o.typeData,u=o.types,c=o.colors,s=e(c||[],3),l=s[0],m=s[1],h=s[2];this.setData({proStyle:"--titleColor:".concat(l,"; --txtColor:").concat(m,"; --bgColor:").concat(h,"; --titleRGBColor:").concat(p(l))});var g=[];i.forEach((function(t){t.link.data.forEach((function(t){g.push(t.uid)}))})),g=t(new Set(g)),d().then((function(t){var e=f(t,!0).cartItems||[],r=null==e?void 0:e.some((function(t){var e;return null===(e=t.orderItems)||void 0===e?void 0:e.some((function(t){return g.includes(t.puid||t.productUidTxt)}))}));console.log("hasHotPro",r),r||n({pUids:g.join("|"),includeAttributes:!0,hasPrice:!1}).then((function(t){a._allProducts=t,a._rules=i.map((function(e){return e.link.data=e.link.data.map((function(e){var r=t.find((function(t){return t.uid===e.uid})),a={};if(r){var o=r.id,i=r.name,n=r.defaultproductimage,u=r.sellPrice,c=r.isOutOfStock;r.por;a={id:o,name:i,imagePath:n.imagepath,sellPrice:u,isOutOfStock:c}}else{a={id:e.id,name:e.name,imagePath:e.img,sellPrice:e.sellPrice,isOutOfStock:!0,enable:0}}return a})),e})),a.checkNeedLogin();var e="1";u.some((function(t){return t==e}))||(e=u[0]),a.setData({pots:a.getPot(u),showSelf:!0}),a.selectPot({currentTarget:{dataset:{value:e}}})}))}))},selectPot:function(t){var e=t.currentTarget.dataset.value,r=this._rules[Number(e)];this.setData({activePotType:e,potImage:this.getPotImg(r.pot,e),products:r.link.data,maxNum:this.data.pots.find((function(t){return t.value===e})).maxNum,selections:[]}),this.updateCart()},selectProduct:function(t){var e=this,r=t.currentTarget.dataset.id,a=this._allProducts.find((function(t){return t.id===r})),o=this.data,i=o.amount,n=(o.selections,o.maxNum),u=o.currency;if(!(a.isOutOfStock||i>=n)){var c=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",i={ProductId:a.id,ProductNum:r,CartItemAttributes:t,ProductName:a.name,SellPrice:a.sellPrice,ProductUid:a.uid,ImageName:a.defaultproductimage.imagepath,activeAttrStr:o};e.addSelection(i)};if(a.productattributepackages)return a.selectCallback=function(t){var e="";t.shopItemAttrs&&t.shopItemAttrs.length>0&&(e="(".concat(t.shopItemAttrs.map((function(t){return t.attributeName+(t.attributeValue>0?u+t.attributeValue:"")})).join(";"),")")),c(t.shopItemAttrs,t.numOfProduct,e)}.bind(this),a.hasProductData=!0,void this.triggerEvent("openAttrs",{choseInitData:a,isReturnData:!0});c()}},addSelection:function(t){var e=this.data.selections,r=e.findIndex((function(e){return e.ProductId===t.ProductId&&(r=e.CartItemAttributes,a=t.CartItemAttributes,r.sort((function(t,e){return t.productAttributeUid-e.productAttributeUid})),a.sort((function(t,e){return t.productAttributeUid-e.productAttributeUid})),JSON.stringify(r)==JSON.stringify(a));var r,a}));r>-1?e[r].ProductNum++:e.push(t),this.setData({selections:e}),this.updateCart()},removeSelection:function(t){var e=t.currentTarget.dataset.idx,r=this.data.selections;r[e].ProductNum>1?r[e].ProductNum--:r.splice(e,1),this.setData({selections:r}),this.updateCart()},editProduct:function(t){var e=this,r=t.currentTarget.dataset.idx,a=this.data,o=a.selections,i=a.currency,n=o[r],u=this._allProducts.find((function(t){return t.id===n.ProductId}));if(u.productattributepackages){u.selectCallback=function(t){var a="";t.shopItemAttrs&&t.shopItemAttrs.length>0&&(a="(".concat(t.shopItemAttrs.map((function(t){return t.attributeName+(t.attributeValue>0?i+t.attributeValue:"")})).join(";"),")")),o[r].CartItemAttributes=t.shopItemAttrs,o[r].ProductNum=t.numOfProduct,o[r].activeAttrStr=a,e.setData({selections:o}),e.updateCart()}.bind(this),u.hasProductData=!0,this.triggerEvent("openAttrs",{choseInitData:u,isReturnData:!0})}},updateCart:function(){var t=this.data.selections,e={},r=0,a=0,i=[];t.forEach((function(t){e[t.ProductId]?e[t.ProductId]+=t.ProductNum:e[t.ProductId]=t.ProductNum,a+=t.ProductNum;var o=+t.CartItemAttributes.reduce((function(t,e){return t+Number(e.attributeValue||0)}),t.SellPrice)*t.ProductNum;if(r+=o,i.push(t.ImageName),t.ProductNum>1)for(var n=t.ProductNum-1;n>0;)n--,i.push(t.ImageName)})),r=o(r,2),this.setData({cartMap:e,total:r,amount:a,hotImages:i})},confirmSelect:function(){var e=this,r=this.data,a=r.selections,o=r.amount,i=r.maxNum,n=r.pots,c=r.activePotType,s=r.needLogin,d=r.isLogin;0==a.length||i>o||(!s||d?h("是否选好了？").then((function(r){if(!r.cancel){a.forEach((function(t){var e=t.ProductId,r=t.ProductName,a=t.SellPrice,o=t.CartItemAttributes,i=t.ProductNum;v.addWithNum(e,i,r,a,o,!0)}));var o=a.map((function(t){return t.ProductUid})),i=n.find((function(t){return t.value===c})).name;v.isChange=!0,v.syncCart((function(){u({tableNo:getApp().globalData.tableNo,Comment:"",cartKey:v.cartKey,isHotpotBase:!0,hotpotType:i,hotpotProducts:t(new Set(o))},!0).then((function(t){v.clear((function(){l.wsSendClearCart("Hang the products on the table ")})),e.setData({showSelf:!1})}))}))}})):wx.navigateTo({url:"/accountSubpages/pages/account/login/login"}))}}}); 
 			}); 	require("subPages/scanCodeOrder/common/hotPot/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/recommendList/recommendList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/recommendList/recommendList.js';	define("subPages/scanCodeOrder/common/recommendList/recommendList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/defineProperty");require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),o=getApp(),i=require("./recommendService.js").initCartService(),a=require("../../../../modules/store/theme.js").themeStore,s={};Component({properties:{isShow:{type:Boolean,value:!1},isBuyNow:{type:Boolean,value:!1},list:{type:Array,value:[]},cartKey:String},data:{innerShow:!1,renderList:[],choseAttr:null,choseInitData:{},productsCache:{},showRemove:!1,removeDataList:[],checkedRemove:[],recUids:{}},lifetimes:{attached:function(){var t=this;this.setData({buttonIcon:a.get("buttonIcon"),buttonStyle:a.get("buttonStyle"),currencySymbol:o.getCurrencySymbol()}),this.properties.cartKey?i.setCartKey(this.properties.cartKey,null):this.properties.isBuyNow&&this.setData({cartType:"777",cartKey:"Rec_"+(new Date).getTime()+parseInt(1e3*Math.random(),10)},(function(){i.setCartKey(t.data.cartKey,t.data.cartType)})),this.data.isShow&&setTimeout((function(){t.setData({innerShow:!0},(function(){t.formateList()}))}),10)},detached:function(){i.cartKey&&i.removeCartKey(),i.clear((function(){}),!1)}},methods:{attrSure:function(){var t=this;console.log("parent test");var e=this.selectComponent("#commonAttr"),r=e.confirmCart();if(r){var o=i.find(r.productId,r.shopItemAttrs),a={};if(0!=o.length)if(o.map((function(t){t.PackageSerial||(a=t)})),0!=Object.keys(a).length){var s=a.ProductNum+r.numOfProduct;"rejected"===i.resolveStock({source:{ProductNum:s,Stock:a.stock||a.Stock,IgnoreStock:a.ignoreStock||a.IgnoreStock}}).status||(a.ProductNum=s,this.tabToggle(),this.updateAllItems())}else a=i.add(r.productId,r.product.name,r.sellPrice,r.shopItemAttrs,!0,(function(){a.ProductNum=r.numOfProduct,t.tabToggle(),t.updateAllItems()}),r.specifications,{ignoreStock:r.product.ignoreStock,stock:r.product.stock},r.product);else a=i.add(r.productId,r.product.name,r.sellPrice,r.shopItemAttrs,!0,(function(){a.ProductNum=r.numOfProduct,t.tabToggle(),t.updateAllItems()}),r.specifications,{ignoreStock:r.product.ignoreStock,stock:r.product.stock},r.product)}console.log(r),console.log(e.data)},formateList:function(){var t=this,e=this,i=this.data.list.map((function(t){var i=t.id,a=o.globalData,s=a.industry,n=a.allowStockBelowZero,c=t.defaultproductimage.imagepath.replace("_640x640","_200x200"),u=t.baseQuantity?t.baseQuantity:"",d=e.ft_c(t.sellPrice);t.productSeriesMinPrice&&t.productSeriesMaxPrice&&t.productSeriesMinPrice!=t.productSeriesMaxPrice&&(d=t.productSeriesMinPrice+"~"+t.productSeriesMaxPrice);var l=e.getUniqueIdentify(t),m=!(!t.ignoreStock&&!n),h="";!n&&t.isOutOfStock&&(h="yb-isoutofstock");var p={};if(t.attribute8&&1==t.attribute8?(p.clothes=!0,p.value=t.attribute5,p.isUseSpu=!0):t.attribute5?(p.isUseSpu=!0,p.spu=!0,p.value=t.attribute5):t.barcode&&t.barcode.indexOf("-")>0?(p.isUseSpu=!1,s&&"服装鞋帽"==s?(p.clothes=!0,p.value=t.barcode):(p.normal=!0,p.value=t.barcode)):(p.noSeries=!0,p.value=i),t.productSeries&&t.productSeries.length>0){p.pUids=t.uid;for(var f=0;f<t.productSeries.length;f++)p.pUids+="|".concat(t.productSeries[f].uid)}else p.pUids=t.uid;return r(r({},t),{},{imgUrl:c,baseQuantity:u,sellPriceTxt:d,outOfStockTxt:h,fontBarcode:l,openType:p,ignoreStock:m})}));this.setData({renderList:i},(function(){t.initUpdateAllItems()}))},initUpdateAllItems:function(){var t=this;i.syncCart((function(){t.updateAllItems()}),!0,!0)},updateAllItems:function(){var t=this,e=i.find();console.log(e);var r={};e.forEach((function(e){var o=e,i=t.getUniqueIdentify(o);r[i]?r[i]=r[i]+o.ProductNum:r[i]=o.ProductNum}));for(var o=0;o<e.length;o++){var a=e[o],s=a,n=t.getUniqueIdentify(s);void 0!==r[n]&&(a.ProductTotalNum=r[n]),null!=a.PackageSerial?t.updateItem(a,!0):t.updateItem(a)}},_ativeCartItems:[],updateItem:function(t){var e=this.data.renderList;console.log(t);var r=this.getUniqueIdentify(t),o=[];console.log(e,t),e.forEach((function(e){e.fontBarcode==r&&(e.value=t.ProductNum,t.ProductTotalNum&&t.ProductNum<t.ProductTotalNum&&(e.value=t.ProductTotalNum),o.push(t))})),this._activeCartItems=o.filter((function(t){return t.ProductNum>0})),this.setData({renderList:e})},getUniqueIdentify:function(t){var e=t.Barcode||t.barcode,r=t.attribute8||t.Attribute8,o=t.attribute5||t.Attribute5;return r&&1==r?o:o||(e&&e.indexOf("-")>0?e.split("-")[0]:e)},tapAdd:function(t){var e=this,r=this,o=t.currentTarget.dataset.item;if(!o.outOfStockTxt){console.log(o);var a=o.id,s=o.baseQuantity,n=o.openType,c=o.sellPrice,u=o.stock,d=o.name,l=o.ignoreStock;n.noSeries&&this.hasAttributesById(n.value,(function(t){if("1"===t)e.tabToggle(n);else{var m=e.data.renderList.filter((function(t){return t.id==a}));s?i.addWithNum(a,s,d,c,[],!0,(function(){r.updateAllItems()}),null,{stock:u,ignoreStock:l,uid:o.uid},m[0]):i.add(a,d,c,[],!0,(function(){r.updateAllItems()}),null,{stock:u,ignoreStock:l,uid:o.uid},m[0])}})),(n.clothes||n.normal||n.spu)&&this.tabToggle(n)}},tapReduce:function(t){var e=this,r=t.currentTarget.dataset.opentype;console.log(r);var o=i.findByFrontBarcode(r);o.length>0&&(o.forEach((function(t){var r=[];if(t.checked=!1,t.ProductNum>0)if(t.CartItemAttributes&&t.CartItemAttributes.length>0)for(var o in e.makeManySizesAttrs(t)&&r.push(e.makeManySizesAttrs(t)),t.CartItemAttributes){var i=t.CartItemAttributes[o];r.push(" ["),r.push(i.attributeName),r.push("]")}else e.makeManySizesAttrs(t)&&r.push(e.makeManySizesAttrs(t));t.attrTxt=r.join("")})),this.setData({showRemove:!0,removeDataList:o})),console.log(o)},removeEleClose:function(t){var r=this,o=t.currentTarget.dataset.type;if(console.log(o),o){var a=this.data.checkedRemove;if(console.log(a),a.length>0){var s,n=e(a);try{for(n.s();!(s=n.n()).done;){var c=s.value;i.minusByCartIdxWithNum(c,999999999,!1)}}catch(t){n.e(t)}finally{n.f()}r.setData({showRemove:!1,removeDataList:[]},(function(){r.updateAllItems()}))}else wx.showToast({title:"请选择删除项！",icon:"none"})}else this.setData({showRemove:!1,removeDataList:[]})},checkRemove:function(t){console.log(t);var e=t.detail.value,r=this.data.removeDataList;r.forEach((function(t){e.includes(t.CartIdx+"")?t.checked=!0:t.checked=!1})),this.setData({removeDataList:r,checkedRemove:e})},makeManySizesAttrs:function(t){var e=o.doAttrs(t).map((function(t){return" ["+t+"]"})).join("");return console.log(e),""!=e&&e},hasAttributesById:function(t,e){s[t]?e&&e(s[t].hasAttr):(wx.showLoading({title:"加载中"}),o.authRequest("wxapi/product/HasAttributesById",{id:t},(function(r){wx.hideLoading(),e&&(s[t]={hasAttr:r.data},e(r.data))})))},tabToggle:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.data.choseAttr;this.setData({choseAttr:!e,choseInitData:t})},myCatchTouch:function(){console.log("catchTouch")},closeSlef:function(t){var e=this,r=t.currentTarget.dataset.state;if(r){console.log("confirm items",i.find(),this._activeCartItems);var o=i.find(),a=[],s=[];if(!this._activeCartItems||0==this._activeCartItems.length)return void wx.showToast({title:"请选择商品！",icon:"none"});o.forEach((function(t){s.push({ProductId:t.ProductId,ProductNum:t.ProductNum,SellPrice:t.SellPrice,CartItemAttributes:t.CartItemAttributes,Comment:""}),t.uid&&a.push(t.uid)})),console.log("this.",this.properties.isBuyNow),this.properties.isBuyNow?i.clear((function(){i.removeCartKey(),e.triggerEvent("closeRecommend",{isOk:r,buyNowCartItems:s,recUidsArr:a.join("|"),items:o,shoppingCart:i})}),!0):i.syncCart((function(){e.triggerEvent("closeRecommend",{isOk:r,recUidsArr:a.join("|"),items:o,shoppingCart:i})}))}else this.properties.isBuyNow&&i.removeCartKey(),this.triggerEvent("closeRecommend",{isOk:r,shoppingCart:i})},ft_c:function(t){return"number"!=typeof t&&(t=parseFloat(t)),NaN===t?"":t.toFixed(2)},productImgError:function(e){var r=e.currentTarget.dataset.index,o="renderList[".concat(r,"].imgUrl");this.setData(t({},o,"https://pospalstoreimg.pospal.cn/productImages/0/default_200x200.png"))}}}); 
 			}); 	require("subPages/scanCodeOrder/common/recommendList/recommendList.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/ringing/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/ringing/index.js';	define("subPages/scanCodeOrder/common/ringing/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../modules/client/api").showError,t=require("../../../../modules/server/fetch").fetch,i=require("../../../../modules/services/cartService"),o=require("../../../../modules/store/preference-setting").preferenceSettingStore,n=require("../../../../modules/store/theme"),a=n.getSvgThemeIcon,r=n.themeStore,s=require("../../../../utils/color").color2Rgba,c=require("../../../../utils/util").queryStringFormat,u=require("../tableServices"),l=u.getTablePromise,d=u.getTableSettingPromise,h=(u.WsCart,u.clearShoppingCartNotCheck),p=u.controlMustOrderEvent,m=u.tableAutoAddCart,C=i.initCartService(),g=null;Component({properties:{template:Object},lifetimes:{attached:function(){var e=r.get("color").color1,t=this.properties.template,i=t.bgColor,n=t.fontColor,c=void 0===n?"#333":n,u=t.iconColor,l=void 0===u?e:u,d=(t.serviceImage,t.isShowScan);this.setData({ringIcon:a('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">\n<path fill-rule="evenodd" clip-rule="evenodd" d="M8 1.06665C7.70545 1.06665 7.46667 1.30543 7.46667 1.59998V2.15965C4.77156 2.42724 2.66667 4.70113 2.66667 7.46665V11.2H2.4C1.95817 11.2 1.6 11.5582 1.6 12C1.6 12.4418 1.95817 12.8 2.4 12.8H13.6C14.0418 12.8 14.4 12.4418 14.4 12C14.4 11.5582 14.0418 11.2 13.6 11.2H13.3333V7.46665C13.3333 4.70113 11.2284 2.42724 8.53333 2.15965V1.59998C8.53333 1.30543 8.29455 1.06665 8 1.06665ZM6.26667 4C6.48758 4 6.66667 3.82091 6.66667 3.6C6.66667 3.37909 6.48758 3.2 6.26667 3.2C6.04575 3.2 5.86667 3.37909 5.86667 3.6C5.86667 3.82091 6.04575 4 6.26667 4ZM5.33967 4.26669C5.15632 4.07306 5.15628 4.0731 5.15623 4.07314L5.33967 4.26669ZM3.73342 8.0069L3.73339 8.00591L3.7333 8.00248L3.73303 7.98994L3.73233 7.94343C3.73188 7.90336 3.7316 7.84575 3.73224 7.77435C3.73352 7.63173 3.73848 7.43325 3.75321 7.20932C3.78216 6.7694 3.85045 6.2016 4.0181 5.77011C4.21036 5.27526 4.49516 4.85216 4.72803 4.55557C4.8451 4.40646 4.95062 4.28734 5.02744 4.20493C5.06589 4.16369 5.09726 4.13153 5.11942 4.10929C5.1305 4.09817 5.1393 4.08952 5.14553 4.08345L5.15294 4.07628L5.15515 4.07417L5.15623 4.07314C5.26317 3.97188 5.43204 3.9764 5.53331 4.08334C5.63451 4.19021 5.62978 4.35904 5.52302 4.46032L5.52229 4.46103L5.5176 4.46556L5.49716 4.4858C5.47887 4.50415 5.45165 4.53203 5.41755 4.56861C5.34926 4.64186 5.25383 4.74951 5.14752 4.88492C4.93362 5.15736 4.68191 5.53426 4.51523 5.96326C4.3788 6.31439 4.31376 6.81325 4.28539 7.24434C4.27147 7.45593 4.26677 7.64403 4.26556 7.77913C4.26495 7.8466 4.26522 7.90062 4.26563 7.93748L4.26626 7.97938L4.26649 7.98977L4.26656 7.99269C4.27061 8.13989 4.15458 8.26251 4.00737 8.26659C3.86015 8.27066 3.73749 8.15412 3.73342 8.0069ZM3.99999 8.00002L3.73342 8.0069C3.73342 8.00695 3.73343 8.0074 3.99999 8.00002ZM9.6 13.3333C9.6 14.217 8.88366 14.9333 8 14.9333C7.11634 14.9333 6.4 14.217 6.4 13.3333H9.6Z" fill="#FE9A69"/>\n</svg>',l),customStyle:"--ringColor:".concat(l,";--fontColor:").concat(c||e,";--bgColor:").concat(i||s(e,.2))}),d&&o.set("enableTableScanProduct","1"),this.updateNum(),this.updateNum=this.updateNum.bind(this),p(this.updateNum,"add")},detached:function(){this.clearTime(),p(this.updateNum,"remove")}},data:{activeMaps:{},isRing:!1,closeCont:6},methods:{tapRing:function(){var e=this.properties.template.services;!(void 0===e?[]:e).length||this.data.isRing?this.sendRing():this.setData({showModal:!0})},closeModal:function(){this.clearTime(),this.setData({showModal:!1,closeCont:6})},tapActive:function(e){var t=e.currentTarget.dataset.idx,i=this.data.activeMaps;i[t]=!i[t],this.setData({activeMaps:i})},sendRing:function(){var e=this;if(!this._isSending){if(this._isSending=!0,this.data.isRing)return this.setData({showModal:!0}),this.countDown(),void(this._isSending=!1);var i=this.data.activeMaps,o=this.properties.template.services,n=Object.keys(i).filter((function(e){return!!i[e]})).map((function(e){return o[e]})).join(",");t({url:"wxapi/table/ServiceBell",params:{tableNo:getApp().globalData.tableNo,serviceItems:n}}).then((function(t){e.setData({isRing:!0,showModal:!n}),n||e.countDown(),e._isSending=!1})).catch((function(t){e._isSending=!1}))}},clearTime:function(){g&&(clearInterval(g),g=null)},countDown:function(){var e=this;this.clearTime();var t=6;g=setInterval((function(){t--,e.setData({closeCont:t}),t<=0&&(e.clearTime(),e.setData({showModal:!1,closeCont:6}))}),1e3)},updateNum:function(){var e=this;l().then((function(t){var i=t.peopleNum,o=t.tableName;e.setData({peopleNum:i,tableName:o})}))},editPeople:function(){var e=this;d().then((function(t){var i=t.restaurantOpenStting,o=t.restaurantOpenTableRules;i&&o?wx.showModal({title:"提示",content:"是否清空购物车，重新选人数",success:function(t){t.confirm&&h((function(){e.triggerEvent("change")}))}}):e.triggerEvent("change")}))},scanProduct:function(){var t=this;wx.scanCode({onlyFromCamera:!0,success:function(i){var o=i.result;if(o&&o.indexOf("mc.pospal.cn")>-1){var n=c(decodeURIComponent(o).split("?")[1]),a=n.s,r=n.id;audioShake("scan").play(),wx.showLoading({mask:!0}),console.log(r,a),m(r).then((function(e){var i=e.addDone,o=e.needOpen,n=e.product;wx.hideLoading(),i?(audioShake("addToCart").play(),setTimeout((function(){t.scanProduct()}),500)):o&&(n.selectCallback=function(e){console.log("choseData",e),C.addWithNum(e.productId,e.numOfProduct,e.product.name,e.sellPrice,e.shopItemAttrs,!1,(function(){audioShake("addToCart").play(),setTimeout((function(){t.scanProduct()}),500)}),e.specifications,{stock:e.product.stock,ignoreStock:e.product.ignoreStock,comment:e.comment,newCustomerLimitable:e.product.newCustomerLimitable,uid:e.product.uid,rejectCb:function(){}})},t.triggerEvent("openAttrs",{choseInitData:n,isReturnData:!0}))})).catch((function(t){wx.hideLoading(),e(t)}))}else e("二维码内容错误")},fail:function(t){e("二维码内容错误")}})}}}); 
 			}); 	require("subPages/scanCodeOrder/common/ringing/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/selfTips/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/selfTips/index.js';	define("subPages/scanCodeOrder/common/selfTips/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{},data:{isCloseTips:!0},lifetimes:{attached:function(){this.setData({isCloseTips:!1})}},methods:{closeTips:function(){this.setData({isCloseTips:!0})}}}); 
 			}); 	require("subPages/scanCodeOrder/common/selfTips/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/shop-information/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/shop-information/index.js';	define("subPages/scanCodeOrder/common/shop-information/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../modules/store/store-Info").storeInfoStore,t=(require("../tableApi").getShoppingCartByKey,require("../tableServices")),a=t.getTablePromise,n=t.getTableSettingPromise,o=(t.WsCart,t.clearShoppingCartNotCheck),r=t.controlMustOrderEvent;Component({properties:{template:Object},lifetimes:{attached:function(){this.updateNum(),this.updateNum=this.updateNum.bind(this),r(this.updateNum,"add"),this.setData({logo:e.get("logo"),storeName:e.get("name")})},detached:function(){r(this.updateNum,"remove")}},data:{},methods:{updateNum:function(){var e=this;a().then((function(t){var a=t.peopleNum,n=t.tableName;e.setData({peopleNum:a,tableName:n})}))},editPeople:function(){var e=this;n().then((function(t){var a=t.restaurantOpenStting,n=t.restaurantOpenTableRules;a&&n?wx.showModal({title:"提示",content:"是否清空购物车，重新选人数",success:function(t){t.confirm&&o((function(){e.triggerEvent("change")}))}}):e.triggerEvent("change")}))}}}); 
 			}); 	require("subPages/scanCodeOrder/common/shop-information/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/tableConfirm/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/tableConfirm/index.js';	define("subPages/scanCodeOrder/common/tableConfirm/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("./tableConfirmUtil").tableControlModal;Component({properties:{show:Boolean,title:{type:String,value:"提示"},content:String,showCancel:{type:Boolean,value:!0},showConfirm:{type:Boolean,value:!0},confirmText:{type:String,value:"确认"},cancelText:{type:String,value:"取消"},showInput:Boolean,inputValue:String,holderText:String,needInputFocus:Boolean,tableModalId:String},data:{},lifetimes:{attached:function(){this.properties.tableModalId&&(this.acceptanceControl=this.acceptanceControl.bind(this),t("add",this.properties.tableModalId,this.acceptanceControl))},detached:function(){t("remove",this.properties.tableModalId,this.acceptanceControl)}},methods:{acceptanceControl:function(t){var e=this;return new Promise((function(o,s){var n=t.title,a=void 0===n?"提示":n,i=t.content,c=t.showCancel,l=void 0===c||c,r=t.showConfirm,h=void 0===r||r,u=t.cancelText,d=void 0===u?"取消":u,p=t.confirmText,v=void 0===p?"确认":p,f=t.success;e._success=f,e._resolve=o,e.setData({title:a,content:i,showCancel:l,showConfirm:h,cancelText:d,confirmText:v}),e.data.show?e.setData({show:!1},setTimeout((function(t){e.setData({show:!0})}),100)):e.setData({show:!0})}))},successCallback:function(t){this.properties.tableModalId&&(this._success&&this._success(1==t?{confirm:!0}:{cancel:!0}),this._resolve(),this.setData({show:!1}))},closeSelf:function(t){var e=t.currentTarget.dataset,o=e.confirm,s=e.cancel,n=e.close;this.properties.showInput&&this.triggerEvent("inputClose",{confirm:o,cancel:s,close:n,value:this._value}),"1"===o?(this.triggerEvent("confirm"),this.successCallback(1)):"1"===s?(this.triggerEvent("cancel"),this.successCallback(2)):"1"===n&&this.triggerEvent("close")},userInput:function(t){var e=t.detail.value;this._value=e}}}); 
 			}); 	require("subPages/scanCodeOrder/common/tableConfirm/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/tableMustOrder/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/tableMustOrder/index.js';	define("subPages/scanCodeOrder/common/tableMustOrder/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../modules/client/api.js"),n=require("../../../../modules/server/api.js"),o=require("../../../../utils/utilMoney.js"),a=require("../tableApi.js"),u=require("../tableServices.js"),c=getApp(),s=require("../../../../modules/services/cartService.js").initCartService();Component({properties:{isQueueTable:Boolean,isCartChecked:{type:Boolean,value:!1}},data:{isShowSelf:!1,products:[],moreSettings:[],cartMaps:{},ruleIdx:0,activeId:-1,peopleNum:1},lifetimes:{attached:function(){var t=this;if(!this.properties.isCartChecked)if(this.properties.isQueueTable){var e=wx.getStorageSync("TABLEPEOPLENUMBER"),i=1==c.getGlobalByKey("_openQRCPeopleSelected");e&&i&&(this._peopleNum=e,this.setData({peopleNum:e}),(0,u.getQueueTableSetting)().then((function(r){var i,n=(null===(i=r.RestaurantOpenTableRules)||void 0===i?void 0:i.filter((function(t){return 2!=t.ruleType})))||[];n.length&&(t.setData({moreSettings:n,peopleNum:e}),t.initQueue(n[0]))})))}else Promise.all([(0,u.getTablePromise)(),(0,u.getTableSettingPromise)()]).then((function(e){var i,n=r(e,2),o=n[0],a=n[1],c=a.restaurantOpenTableRule,s=a.restaurantOpenTableRules,d=void 0===s?[]:s,l=o.isDuplicateOrder,m=o.peopleNum,f=d.length?d:c?[c]:[];t._tableRes=o;var h=f.filter((function(t){return 2!=t.ruleType})),p=h[0],v=(null===(i=(0,u.changeOrderData)(o,!0))||void 0===i?void 0:i.cartItems)||[];!p||l||0==m||v.length>0?t.notifyOver():(t.setData({peopleNum:m,moreSettings:h}),t.init(p,t._tableRes))}))},detached:function(){(0,u.mustBeComboSelect)(null)}},ready:function(){this.setData({currencySymbol:c.getCurrencySymbol()})},methods:{notifyOver:function(){this.properties.isCartChecked&&this._closeResolve&&this._closeResolve(),s.notify("reload"),this.triggerEvent("overCallback")},initQueue:function(){var r=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=i.productUids,o=void 0===n?[]:n,a=i.ruleType,c=i.openTableType;if(o.length){var d=s.find(),l=[],m=!1,f=e(o);if(d.length){var h=1==c?1:this._peopleNum;(l=d.filter((function(t){return o.some((function(e){return e==t.ProductUid}))}))).length&&(0==a?f=o.filter((function(t){return!l.some((function(e){return e.ProductUid==t&&e.ProductNum>=h}))})):o.some((function(t){return l.some((function(e){return e.ProductUid==t&&e.ProductNum>=h}))}))&&(m=!0))}!m&&f.length?(0,u.findOpenProducts)(f.join("|")).then((function(e){r.checkedRule(t(t({},i),{},{productUids:f}),r._peopleNum,e)})):this.confirm()}else this.confirm()},checkProHasCart:function(t,r){var i=t||{},n=i.productUids,o=void 0===n?[]:n,a=i.promotionRuleUids,c=void 0===a?[]:a,s=i.ruleType,d=this.data.peopleNum,l=([].concat(e(c),e(o)),(0,u.getOpenTableInCartCombos)(c)),m=(0,u.getOpenTableInCartPros)(o),f=m.concat(l),h=r.filter((function(t){return!f.some((function(e){return e.uid==t.uid}))})).map((function(t){return t.uid})),p=!1,v=h.length;return 1==s&&h.length>v||0==s&&0==v?p=!0:2==s&&(p=f.length>0&&f.every((function(t){return t.num>=d}))&&h.length==v),console.log("checkProHasCart",s,p,f,d,v,h),{ruleUids:h,isInside:p,hasInItems:f,inCartPros:m,inCartCombos:l}},getProDetails:function(e){var i=this;return new Promise((function(n,o){var u=e||{},c=u.productUids,s=void 0===c?[]:c,d=u.promotionRuleUids,l=void 0===d?[]:d;Promise.all([l.length?(0,a.getProducts)({comboGroupRuleUids:l,cUids:10,hasPrice:!1}):Promise.resolve([]),s.length?(0,a.getProducts)({pUids:s.join("|"),includeAttributes:!0,hasPrice:!1}):Promise.resolve([])]).then((function(o){var a,u=r(o,2),c=u[0],s=u[1],d=c.length&&s.length?3:c.length?2:1;c.length&&c.forEach((function(t){t.isCombo=!0})),a=c.concat(s);var l=i.checkProHasCart(e,a);n(t({proList:a,proType:d,filterRuleUids:l.ruleUids},l))})).catch(o)}))},init:function(t){var e=this;this._loadingTimer&&clearTimeout(this._loadingTimer),this._loadingTimer=setTimeout((function(){return(0,i.showLoading)("",!0)}),500);var r=function(){clearTimeout(e._loadingTimer),(0,i.hideLoading)()};this.getProDetails(t).then((function(n){var o=n.proList,a=n.isInside,u=n.proType,c=(n.filterRuleUids,t||{}),s=c.ruleType,d=c.openTableType;if(a)return e.confirm(),void r();var l=1==d?1:e.data.peopleNum;if(o.length){var m=function(){e.setData({products:o,title:"请选择必点商品",ruleType:s,isShowSelf:!0,minNum:l})};if(2==u&&1==o.length)return void e.autoCombo(o[0].id,l).then((function(t){m(),(0,i.showToast)("正在跳转套餐选择...","none",800),setTimeout((function(){return e.selectItem({currentTarget:{dataset:{id:o[0].id}}})}),600),r()})).catch((function(t){e.setData({products:[],cartMaps:{},isShowSelf:!1},e.confirm),r()}));if(0==s){if(1==u)return e.autoAddPro(o,l).then((function(t){e.confirm()})),void r();var f={};o.forEach((function(t){var e;t.productattributepackages||10==(null===(e=t.category)||void 0===e?void 0:e.id)||(f[t.id]={num:l})})),e.setData({cartMaps:f})}m()}else e.confirm();r()})).catch((function(t){console.log(t),(0,i.showError)(t),r()}))},autoAddPro:function(t,e){var r=this;return new Promise((function(i,n){if(t.some((function(t){var e;return(null===(e=t.productattributepackages)||void 0===e?void 0:e.length)>0}))){var o=0,a=function(){o++,t[o]?setTimeout((function(t){u()}),600):s.syncCart((function(){i()}),!1)},u=function(){var i=t[o];i?(i.selectCallback=function(t){r.addCart(i,e,!0,t.shopItemAttrs),a()},i.hasProductData=!0,r.triggerEvent("openAttrs",{choseInitData:i,isReturnData:!0,hideCloseButton:!0})):(r.addCart(i,e,!0),a())};u()}else t.forEach((function(t){r.addCart(t,e,!0)})),s.syncCart((function(){i()}),!1)}))},confirm:function(){var t=this.data,e=t.ruleIdx,r=t.moreSettings;e++,this.setData({ruleIdx:e});var i=r[e],n=this.properties,o=n.isQueueTable,a=n.isCartChecked;i?a?this.initCartChecked(i):o?this.initQueue(i):this.init(i,this._tableRes):this.notifyOver()},checkedRule:function(t,e,r){var i=this,n=t.openTableType;if(0==t.ruleType){var o=0==n?e:1;if(r.some((function(t){return t.productattributepackages}))){var a=0,u=function(){a++,r[a]?(wx.showLoading({mask:!0}),setTimeout((function(t){c()}),600)):s.syncCart((function(){i.confirm()}),!1)},c=function(){var t=r[a];t?(t.selectCallback=function(e){i.addCart(t,o,!0,e.shopItemAttrs),u()},t.hasProductData=!0,i.triggerEvent("openAttrs",{choseInitData:t,isReturnData:!0,hideCloseButton:!0}),wx.hideLoading()):(i.addCart(t,o,!0),u(),wx.hideLoading())};return void c()}r.forEach((function(t){i.addCart(t,o,!0)})),s.syncCart((function(){i.confirm()}),!1)}else this.setData({products:r,isShowSelf:!0})},addCart:function(t,e){var r=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[];s.addWithNum(t.id,e,t.name,t.sellPrice,i,r,null,t.attribute6||"",{stock:t.stock,categoryUid:t.category.uid,ignoreStock:!0,uid:t.uid})},cartCheckedInitByQueue:function(){var t=this;return new Promise((function(e,r){t._closeReject=r;var i=wx.getStorageSync("TABLEPEOPLENUMBER"),n=1==c.getGlobalByKey("_openQRCPeopleSelected");i&&n?(0,u.getQueueTableSetting)().then((function(r){var n=r.RestaurantOpenTableRules.filter((function(t){return 2==t.ruleType}));if(0!=n.length){var o=[],a=[];s.find().forEach((function(t){var e=t.ProductUid,r=t.ProductNum,i=t.CartItemId,n=t.ProductId,u=t.CartItemAttributes;a.push({ProductUid:e,ProductNum:r,CartItemId:i,ProductId:n,CartItemAttributes:u}),o.push({uid:e,num:r})})),t.executiveRule({rules:n,peopleNum:i,cartPros:a,allCarts:o}).then((function(t){s.notify("reload"),e()}))}else e()})).catch(r):e()}))},executiveRuleByCombo:function(t,r){var i,n=this,o=t.promotionRuleUids,c=t.peopleNum,d=t.tableRes,l=(null===(i=(0,u.changeOrderData)(d,!0))||void 0===i?void 0:i.cartItems)||[],m=[];l.forEach((function(t){t.orderItems.forEach((function(t){var e;null===(e=t.combos)||void 0===e||e.forEach((function(t){return m.push(t)}))}))})),s.find().filter((function(t){return t.PackagePromotionUid})).forEach((function(t){var e=t.PackagePromotionUid,r=t.PackageName,i=t.PackageNum,n=t.PackageSerial;return m.push({comboNo:n,name:r,num:i,ruleUid:e})}));var f=new Map;m.filter((function(t){return o.includes(t.ruleUid)})).forEach((function(t){f.set(t.comboNo,t)}));var h=e(f.values()).reduce((function(t,e){return t+e.num}),0);c>h?(0,a.getProducts)({comboGroupRuleUids:o,cUids:10,hasPrice:!1}).then((function(t){n._runCallBack=r,n.setData({products:t,title:"请选择必点套餐  都需要选",isShowSelf:!0,isCombo:!0,needAddNum:c-h,amount:h})})):r()},executiveRule:function(t){var e=this,r=t.rules,i=t.peopleNum,n=t.cartPros,o=t.allCarts,a=t.tableRes;return new Promise((function(t,c){var s=0;!function c(){var d=r[s];if(d){var l=d.promotionRuleUids,m=void 0===l?[]:l,f=d.productUids;d.ruleType;if(m.length)return void e.executiveRuleByCombo({promotionRuleUids:m,peopleNum:i,tableRes:a},(function(t){s++,c()}));var h=f.reduce((function(t,e){var r;return t+((null===(r=o.find((function(t){return t.uid==e})))||void 0===r?void 0:r.num)||0)}),0);i>h?(0,u.findOpenProducts)(d.productUids.join("|")).then((function(t){e._runCallBack=function(){s++,c()};var r={},o=[];n.forEach((function(e){var i=t.find((function(t){return t.id==e.ProductId}));if(i){var n=e.ProductNum,a=e.CartItemAttributes,u=e.CartItemId,c={num:n,shopItemAttrs:a,CartItemId:u},s=String(i.id);o.push({CartItemId:u,id:s,ProductNum:n}),r[s]?(r[s].num+=n,r[s].attrs.push(c)):r[s]={num:n,attrs:a.length?[c]:[]}}})),e._cartItemIds=o,e.setData({products:t,isShowSelf:!0,peopleNum:i,cartMaps:r},(function(t){e.updateCart()}))})).catch(c):(s++,c())}else t()}()}))},initCartChecked:function(t){var r=this;this.getProDetails(t).then((function(t){var i=t.proList,n=t.isInside,o=(t.proType,t.filterRuleUids,t.hasInItems);if(n)r.confirm();else{r._cartItemIds=[];var a={},u=s.find();o.forEach((function(t){var n=t.uid,o=t.num,c=t.comboNos?u.filter((function(t){return t.PackagePromotionUid==n})):u.filter((function(t){return t.ProductUid==n})),s=!1;c||(c=i.filter((function(t){return t.uid==n})),s=!0);var d=c[0];if(d.PackageSerial){var l=new Map;c.forEach((function(t){var r=t.PackageSerial;l.has(r)?l.set(r,[].concat(e(l.get(r)),[t])):l.set(r,[t])})),a[d.PackageId]={isInOrder:s,num:o,comboCartItems:e(l.values()),packagePrice:d.PackagePrice}}else a[d.ProductId]={isInOrder:s,num:o,attrs:c.map((function(t){return{num:t.ProductNum,shopItemAttrs:t.CartItemAttributes}}))};c.forEach((function(t){r._cartItemIds.push(t)}))})),r.setData({products:i,isShowSelf:!0,cartMaps:a},(function(t){r.updateCart()}))}}))},cartCheckedInit:function(){var t=this;return new Promise((function(e,i){t._closeReject=i,t._closeResolve=e,Promise.all([(0,u.getTablePromise)(),(0,u.getTableSettingPromise)()]).then((function(i){var n=r(i,2),o=n[0],a=n[1].restaurantOpenTableRules.filter((function(t){return 2==t.ruleType}));0==a.length||o.isDuplicateOrder?e():(t.setData({moreSettings:a,ruleIdx:0,peopleNum:o.peopleNum}),t.initCartChecked(a[0]))})).catch((function(t){console.log(t),i()}))}))},selectItem:function(t){var e,r,i=this,n=null===(e=t.currentTarget.dataset.id)||void 0===e?void 0:e.toString(),o=this.data,a=(o.peopleNum,o.products),c=o.minNum,s=o.ruleType,d=o.cartMaps,l=this.properties.isCartChecked,m=0==s?d:{};if(!l){var f=a.find((function(t){return t.id==n}));if(f&&!f.isOutOfStock){if(f.isCombo||10==(null===(r=f.category)||void 0===r?void 0:r.id))return(0,u.mustBeComboSelect)((function(t){m[f.id]={num:1,comboCartItems:t,attrStr:""},i.setData({cartMaps:m})})),void wx.navigateTo({url:"/subPages/shopping/combo/combo?productid=".concat(f.id,"&istablein=1&minnum=").concat(c)});if(d[n])return d[n]=null,void this.setData({cartMaps:d});f.productattributepackages?(f.selectCallback=function(t){var e="";t.shopItemAttrs&&t.shopItemAttrs.length>0&&(e="已选口味: "+t.shopItemAttrs.map((function(t){return t.attributeName+(t.attributeValue?t.attributeValue:"")})).join("、")),m[n]={num:c,attrStr:e,shopItemAttrs:t.shopItemAttrs},i.setData({cartMaps:m})},f.hasProductData=!0,this.triggerEvent("openAttrs",{choseInitData:f,isReturnData:!0})):(m[n]={num:c,attrStr:"",shopItemAttrs:[]},this.setData({cartMaps:m}))}}},confirmSelect:function(e){var r=this,n=this.data,o=n.products,a=(n.activeId,n.minNum),u=n.cartMaps,c=n.ruleType;if(this.properties.isCartChecked)this.cartCheckedConfirm();else{var d=[],l=function(e){var r=o.find((function(t){return t.id==e}));r&&d.push(t(t({},r),u[e]))};for(var m in u)l(m);0!=d.length?0==c&&o.length>d.length?(0,i.showToast)("商品都需要被选中"):(d.forEach((function(t){if(t.isCombo||10==t.category.id)s.addCombo(t.comboCartItems,!0);else{var e=t;s.addWithNum(e.id,a,e.name,e.sellPrice,t.shopItemAttrs,!0,null,e.attribute6||"",{stock:e.stock,categoryUid:e.category.uid,ignoreStock:!0,uid:e.uid})}})),s.syncCart((function(){r.setData({isShowSelf:!1},(function(t){r.confirm()}))}),!1)):(0,i.showToast)("请选择商品")}},tapAdd:function(t){var e,r=this,i=String(t.currentTarget.dataset.id),n=this.data,o=n.cartMaps,a=n.products,c=n.needAddNum,s=a.find((function(t){return t.id==i}));if(!s.isOutOfStock&&s&&!(c<=0)){o[i]||(o[i]={num:0});var d=o[i].num;s.isCombo||10==(null===(e=s.category)||void 0===e?void 0:e.id)?((0,u.mustBeComboSelect)((function(t){o[i].num=d+t[0].PackageNum,o[i].comboCartItems?o[i].comboCartItems.push(t):o[i].comboCartItems=[t],r.setData({cartMaps:o}),r.updateCart()})),wx.navigateTo({url:"/subPages/shopping/combo/combo?productid=".concat(s.id,"&istablein=1&minnum=",1)})):null!=s&&s.productattributepackages?(s.selectCallback=function(t){o[i].num=d+t.numOfProduct;var e={num:t.numOfProduct,shopItemAttrs:t.shopItemAttrs};o[i].attrs?o[i].attrs.push(e):o[i].attrs=[e],r.setData({cartMaps:o}),r.updateCart()},s.hasProductData=!0,this.triggerEvent("openAttrs",{choseInitData:s,isReturnData:!0,hideCloseButton:!0})):(o[i].num=d+1,this.setData({cartMaps:o}),this.updateCart())}},tapMinus:function(t){var e,r,i,n=String(t.currentTarget.dataset.id),o=this.data.cartMaps;o[n]||(o[n]={num:0});var a=(null===(e=o[n])||void 0===e?void 0:e.num)||0;if(!(a<=0)){if(o[n].num=a-1,null!==(r=o[n].comboCartItems)&&void 0!==r&&r.length){var u=o[n].comboCartItems||[],c=u[u.length-1][0];c.PackageNum=c.PackageNum-1,o[n].CartItemId=null,c.PackageNum<=0&&o[n].comboCartItems.pop()}else if(null!==(i=o[n].attrs)&&void 0!==i&&i.length){var s=o[n].attrs||[],d=s[s.length-1];d.num=d.num-1,o[n].CartItemId=null,d.num<=0&&o[n].attrs.pop()}this.setData({cartMaps:o}),this.updateCart()}},updateCart:function(){var t=this.data,e=t.cartMaps,r=t.products,i=t.peopleNum,n=0,a=0,u=function(t){var i=r.find((function(e){return t==e.id})),o=e[t],u=o.num,c=o.attrs,s=void 0===c?[]:c,d=o.comboCartItems,l=void 0===d?[]:d;if(!0===o.isInOrder)return 1;var m=0;l.length>0?m=l.reduce((function(t,e){return e[0].PackageNum*e[0].PackagePrice+t}),0):m=(s.length?s.reduce((function(t,e){return e.num*e.shopItemAttrs.reduce((function(t,e){return Number(e.attributeValue||0)+t}),t)}),0):0)+i.sellPrice*u;n+=m,a+=u};for(var c in e)u(c);this.setData({total:(0,o.formatFloat)(n),amount:a,needAddNum:Math.max(i-a,0)})},bindMasktap:function(t){this.properties.isCartChecked&&(this._cartItemIds=[],this.setData({cartMaps:{},products:[],isShowSelf:!1}),this._closeReject&&this._closeReject())},cartCheckedConfirm:function(t){var e=this,r=this.data,n=r.cartMaps,o=r.needAddNum;r.products;if(o>0)(0,i.showError)({message:"必点商品未选完，还差"+o+"份"});else{var a=s.find();this._cartItemIds.filter((function(t){return!(n[t.id]&&n[t.id].CartItemId)})).forEach((function(t){a.find((function(e){return e.CartItemId==t.CartItemId})).ProductNum=0}));var u=function(){var t=n[c],e=t.num,r=t.attrs,i=void 0===r?[]:r,o=t.comboCartItems,u=void 0===o?[]:o,s={ProductId:c,ProductNum:e,CartItemAttributes:[]};i.length?i.forEach((function(t){s.ProductNum=t.num,s.CartItemAttributes=t.shopItemAttrs,a.push(s)})):u.length?u.forEach((function(t){t.forEach((function(t){a.push(t)}))})):a.push(s)};for(var c in n)u();s.items=a,s.isChange=!0,s.syncCart((function(){e.setData({products:[],isShowSelf:!1}),e.confirm()}),!1)}},autoCombo:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return new Promise((function(r,i){(0,n.loadCombo)({id:t,storeId:c.isHeadquarters()?c.parentModelUser():c.storeId()}).then((function(t){if(t.data.Packages.every((function(t){return!t.optionQuantity&&t.Combos.every((function(t){return 0!==t.enable&&!0!==t.isOutOfStock&&(!t.productattributepackages||0===t.productattributepackages.length||t.productattributepackages.every((function(t){return[1,2].includes(t.packageType)})))}))}))){var n=[],o=+new Date,a=t.data;a.Packages.forEach((function(t){t.Combos.forEach((function(t){n.push({ProductId:t.productId,ProductUid:t.productUid,ProductName:t.productName,SellPrice:0,ProductSellPrice:t.productSellPrice,ProductNum:t.productQuantity,CartItemAttributes:t.cartItemAttributes,PackageUnitNum:t.productQuantity,PackageSerial:o,PackagePrice:a.comboPrice,PackageId:"c"+a.id,PackageName:a.comboName,PackageImg:a.defaultImagePath,PackagePromotionUid:a.prmotionRuleUid,PackagePromotionGroupUid:a.uid,PackageSerialNo:o+"0001",PackageNum:e})}))})),s.addCombo(n,!0),s.syncCart((function(t){!1===t?r():i()}))}else r()})).catch((function(t){r()}))}))}}}); 
 			}); 	require("subPages/scanCodeOrder/common/tableMustOrder/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/tooltip/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/tooltip/index.js';	define("subPages/scanCodeOrder/common/tooltip/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{},data:{},methods:{tipsShowToggle:function(){this.setData({showTips:!this.data.showTips})}}}); 
 			}); 	require("subPages/scanCodeOrder/common/tooltip/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/common/whoOrdered/whoOrdered';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/common/whoOrdered/whoOrdered.js';	define("subPages/scanCodeOrder/common/whoOrdered/whoOrdered.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../tableServices.js"),a=(getApp(),(0,t.whoOrderedNotify)());Component({properties:{},lifetimes:{attached:function(){this.updateData=this.updateData.bind(this),a.subscribe(this.updateData)},detached:function(){a.unsubscribe(this.updateData)}},data:{whos:[]},methods:{updateData:function(t,a,e){var s=this;console.log("upData+________",t,a,e);var i=a.filter((function(t){return t.UseName}))[0];if(i){var o=this.data.whos,c=i.PackageName?"".concat(i.PackageName,"x").concat(i.PackageNum):"".concat(i.ProductName,"x").concat(i.ProductNum);o.push({photoPath:i.PhotoPath,text:"".concat(i.UseName,"点了 ").concat(c)}),o.length>5&&o.splice(0,1),this.setData({whos:o},(function(t){s.amdWhos()}))}},amdWhos:function(t){var a=this;this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(t){var e=a.data.whos;e&&e.length>0&&(e.splice(0,1),a.setData({whos:e},(function(t){a.amdWhos()})))}),3e3)}}}); 
 			}); 	require("subPages/scanCodeOrder/common/whoOrdered/whoOrdered.js");
 		__wxRoute = 'subPages/scanCodeOrder/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/index/index.js';	define("subPages/scanCodeOrder/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../modules/store/theme.js"),o=require("../../../pages/components/widgets/func.js"),a=require("../common/tableApi.js"),n=require("../common/tableServices.js"),i=getApp(),r=require("../../../modules/services/cartService.js").initCartService();Page({mixins:[require("../../../modules/colorMixin.js")],data:{loadDone:!1,isUnopen:!1,eatNums:[1,2,3,4,5,6,7,8,9,10,11],activeNum:-1,storeInfo:{},isLinkError:!1,showConfirm:!1},onLoad:function(e){var o=this;if(e.s&&(e.storeid=e.s),e.storeid&&i.setStoreId(e.storeid),wx.hideHomeButton&&wx.hideHomeButton(),e.isLinkError)this.setData({isLinkError:!0,loadDone:!0});else{if(e.time){var a=e.time,s=new Date(Number(a)),l=new Date;if("Invalid Date"!=s&&+l-+s>18e5)return void this.setData({isLinkError:!0,loadDone:!0})}e.tableno&&(i.globalData.tableNo=e.tableno),console.log("table index333333.",+new Date),this.setData({loadingUrl:(0,t.getLoadingImage)()}),i.getStoreInfo((function(t){if(e.tablename)return i.setStoreMode("AddressQRCode"),i.setStoreModeValue(encodeURIComponent(e.tablename)),i.globalData._tableNameCache=encodeURIComponent(e.tablename),o.setData({isQRCMode:!0,loadDone:!0}),r.loadOnce(),void(0,n.getQueueTableSetting)();e.tableno?o.initSelfOrderData((function(e){i.setStoreMode("SelfOrderingPlus"),i.setStoreModeValue("tablepay"),r.cartKey="tableShoppingCart",o.goTableView()})):o.setData({isLinkError:!0,loadDone:!0})}))}},initSelfOrderData:function(e){var t=this;(0,n.getTableSetting)((function(o){if(o){var a=o;0==a.enableOrder&&wx.redirectTo({url:"/subPages/scanCodeOrder/placeorder/tablePlace"}),a.serviceBell,a.requireCustomerLogin,a.selfAppend,a.payMode,1==a.requireOpenTableForOrder&&t.setData({showOpenTableConfirm:!0}),console.log("talbeCofing_____",a.orderVerify),a.orderVerify>0?(t.setData({showInputConfirm:!0}),t.verificationFn(a).then(e)):e&&e()}else t.setData({isUnopen:!0,loadDone:!0})}))},goTableView:function(){var e=this;n.WsCart.init(),n.WsCart.startWs(),(0,n.getTable)((function(t){!1!==t?e.data.showOpenTableConfirm&&t.isNeedOpen&&!t.tableState?e.setData({showOpenTableAlter:!0}):t.handOrders.data&&t.handOrders.data.length>0||t.orders.length>0?wx.redirectTo({url:"/subPages/scanCodeOrder/table/table"}):(0,n.goShoppingFastView)("redirectTo"):e.setData({isNotTable:!0,loadDone:!0})}),!0,!0,this.data.showOpenTableConfirm)},selectNum:function(e){var t=e.currentTarget.dataset.num;this.setData({activeNum:t})},loadMore:function(){for(var e=this.data.eatNums,t=e[e.length-1]+1,o=0;o<6;o++)e.push(t++);this.setData({eatNums:e})},confirm:function(){var e=this.data.activeNum;if(-1!=e)return this.data.isQRCMode?(wx.setStorageSync("TABLEPEOPLENUMBER",e),(0,n.getQueueTableSetting)(),void(0,o.goDetialsWhere)({type:"pages",data:{name:"全部分类",nType:"redirectTo"}})):void i.authRequest("wxapi/table/UpdatePeopleNum",{tableno:i.globalData.tableNo,peopleNum:e,update:0},(function(t){t.Success&&((0,n.setTablePeopleNum)(e),wx.redirectTo({url:"/subPages/scanCodeOrder/shopping/fast"}))}));wx.showToast({title:"请选择人数",icon:"none"})},onReady:function(){},onShow:function(){},scanCode:function(){wx.scanCode({onlyFromCamera:!0,scanType:["qrCode","WX_CODE"],success:function(e){if(console.log("result.path____",e),e.result&&e.result.indexOf("weixin.qq.com/q/")>=0){var t=e.result.split("weixin.qq.com/q/")[1];wx.showLoading({title:"正在查询..."}),i.authRequest("wxapi/table/QueryTableByWxCode",{wxCode:t},(function(e){if(wx.hideLoading(),e.successed){var t=e.result;1==t.tablemode?(i.setStoreId(t.storeid),i.setStoreMode("AddressQRCode"),i.setStoreModeValue(encodeURIComponent(t.tablename)),i.globalData._tableNameCache=encodeURIComponent(t.tablename),1!=i.getGlobalByKey("_openQRCPeopleSelected")?(0,o.goDetialsWhere)({type:"pages",data:{name:"全部分类",nType:"redirectTo"}}):wx.redirectTo({url:"/subPages/scanCodeOrder/index/index?tablename="+t.tablename})):wx.reLaunch({url:"/subPages/scanCodeOrder/index/index?tableno="+t.tableuid+"&storeid="+t.storeid})}else wx.showToast({title:e.message||"小程序码无效",icon:"none"})}))}else e.path?wx.reLaunch({url:"/"+e.path,success:function(e){},fail:function(){},complete:function(){}}):wx.showToast({title:"小程序码无效",icon:"none"})},fail:function(){},complete:function(){}})},verificationFn:function(e){var t=this,o=e.orderVerify,a=e.orderVerifyDistanceLimit,n=e.orderVerifyCode;return new Promise((function(e,i){var r=wx.getStorageSync("TableVerifyDoneTime");r&&(new Date).getTime()-r<18e5?e():1==o?t.verifyDistance(a).then((function(o){!0===o?e():t.verifyCode(n).then(e)})):t.verifyCode(n).then(e)}))},verifyDistance:function(e){return new Promise((function(t,o){wx.getLocation({type:"wgs84",isHighAccuracy:!0,highAccuracyExpireTime:3100,success:function(o){var n=o.latitude,i=o.longitude;(0,a.getShopFast)({latitude:n,longitude:i,includeLatLon:!0}).then((function(o){o&&1e3*e>o.distanceInMeter?t(!0):t()}))},fail:function(e){t()}})}))},verifyCode:function(e){var t=this;return new Promise((function(o,a){t.setData({showConfirm:!0,loadDone:!0}),t.__verifyCode=e,t.__verifySuccessCb=o,t.setData({inputFocus:!0})}))},closeConfirm:function(t){var o=this,n=t.detail,i=n.confirm,r=n.value;1==i&&r&&(0,a.checkVerifyCode)({orderVerifyCode:r},!0).then((function(t){"object"==e(t)&&!1===t.successed?(o.setData({inputValue:"",inputFocus:!0}),wx.showToast({icon:"none",title:"验证码错误！"})):(wx.setStorageSync("TableVerifyDoneTime",(new Date).getTime()),wx.showToast({icon:"none",title:"正在跳转..."}),o.setData({showConfirm:!1}),o.__verifySuccessCb&&o.__verifySuccessCb())}))},openConfirm:function(){wx.showLoading({title:"正在查询..."}),(0,a.getTableInfoByNo)({incIsNeedOpen:!0,incTableState:!0,tableno:i.globalData.tableNo}).then((function(e){wx.hideLoading(),console.log(e),e.isNeedOpen&&e.tableState&&(0,n.goShoppingFastView)("redirectTo")}))},openCancel:function(){(0,n.goShoppingFastView)("redirectTo")}}); 
 			}); 	require("subPages/scanCodeOrder/index/index.js");
 		__wxRoute = 'subPages/scanCodeOrder/table/table';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/table/table.js';	define("subPages/scanCodeOrder/table/table.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../modules/store/preference-setting.js"),t=require("../common/tableServices.js"),a=getApp(),i=!1;Page({mixins:[require("../../../modules/colorMixin.js")],data:{cartItems:[],serviceBell:!1,isCanGoPay:!1,seatingFee:0,tableName:"",peopleNum:0,dowmOpen:!1,heigthObj:[],isPayFirst:!0,isAllPay:!1},onLoad:function(n){var s=this;i=!1,this.setData({currencySymbol:a.getCurrencySymbol(),hideTotalPrice:1==e.preferenceSettingStore.get("hideTableTotalPrice")}),wx.showLoading(),wx.hideHomeButton&&wx.hideHomeButton(),(0,t.getTableSetting)((function(e){s.setData({serviceBell:e.serviceBell,isPayFirst:1==e.paySequence,isEnableDeskPay:0===e.enableDeskPay,showMarketingPops:1==n.isCheckoutIn}),s.getTables()}))},onReady:function(){},onShow:function(){},goAccount:function(){wx.navigateTo({url:"/accountSubpages/pages/account/account/account"})},goHistory:function(){wx.navigateTo({url:"/subPages/shopping/orderhistory/orderhistory?activeType=1&hideTabs=1&selfOrder=1"})},goOrder:function(){(0,t.goShoppingFastView)()},confirm:function(){var e=this;this.data.isEnableDeskPay?(0,t.goShoppingFastView)():i||(i=!0,this.getTables((function(t){e.data.isCanGoPay?wx.navigateTo({url:"/subPages/scanCodeOrder/placeorder/tablePlace"}):wx.showToast({title:"有未确认订单，请联系店员",icon:"none"})}),this.data.isCanGoPay))},getTables:function(e){var a=this,n=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(n)return e&&e(),void(i=!1);wx.showLoading(),(0,t.getTable)((function(n){if(i=!1,n){var s=n.seatingFee,o=n.tableName,r=n.peopleNum,c=n.seatingFeeName,l=n.hasTimeServiceFee,u=(0,t.changeOrderData)(n,!0),g=u.cartItems,h=u.isCanGoPay;console.log(g);var d=g.every((function(e){return 20==e.orderStatus}));a.setData({cartItems:g,isCanGoPay:h,isAllPay:d,seatingFee:s,tableName:o,peopleNum:r,seatingFeeName:c,hasTimeServiceFee:l},(function(){wx.hideLoading(),e&&e()}))}else wx.hideLoading(),e&&e()}),!0)},refresh:function(){i||(i=!0,this.getTables())},dowmRefresh:function(){var e=this;this.getTables((function(t){e.setData({isDowmOpen:!1})}))},openEditNum:function(){this.setData({showEditPeople:!0})},selectPeople:function(){var e=this;this.getTables((function(t){e.setData({showEditPeople:!1})}))},closeEidtNum:function(){this.setData({showEditPeople:!1})},toggoleProHeight:function(e){var t=e.currentTarget.dataset.idx,a=this.data.heigthObj;a[t]=!a[t],this.setData({heigthObj:a})},payAgain:function(e){var t=this,i=e.currentTarget.dataset.orderno;wx.showLoading({title:"正在发起支付",mask:!0}),this._ispaying||(this._ispaying=!0,a.getPayInfo((function(e){var n=4;if(e.EnableThirdPartyPayMethod&&e.ThirdPartyPayMethods){var s=e.ThirdPartyPayMethods.filter((function(e){return"微信支付"==e.Name}))[0];s&&s.Code&&(n=s.Code)}a.authRequest("wxapi/table/PaySelfServiceOrder",{orderNo:i,payMethod:n},(function(e){if(e.successed)if(!e.payment&&"string"==typeof e.Script&&e.Script.indexOf("location.href='/m/TableOrder/Receipt/")>=0)t.refresh(),t._ispaying=!1;else{var a=e.payment||e.Script;wx.requestPayment({timeStamp:a.timeStamp,nonceStr:a.nonceStr,package:a.package,signType:a.signType,paySign:a.paySign,success:function(e){t.refresh(),t._ispaying=!1,wx.hideLoading()},fail:function(e){wx.hideLoading(),t._ispaying=!1,"requestPayment:fail cancel"==e.errMsg||t.errFn(e)}})}else t._ispaying=!1,t.errFn(e),wx.hideLoading()}),null,"",null,null,!0)})))},errFn:function(e){wx.showModal({title:"提示",content:e.message||e.errMsg||"网络错误请稍后再试。",showCancel:!1})},cancelOrder:function(e){var t=this,i=e.currentTarget.dataset.orderno;a.authRequest("wxapi/table/CancleSelfServiceOrder",{orderNo:i},(function(e){e.successed?t.refresh():t.errFn(e)}))}}); 
 			}); 	require("subPages/scanCodeOrder/table/table.js");
 		__wxRoute = 'subPages/scanCodeOrder/placeorder/tablePlace';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/placeorder/tablePlace.js';	define("subPages/scanCodeOrder/placeorder/tablePlace.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../../modules/server/api.js"),a=require("../../../modules/services/productService.js"),o=require("../../../modules/store/preference-setting.js"),r=require("../../../modules/store/subscribe-notification.js"),n=require("../../../modules/store/user-info.js"),i=(e=require("../../../utils/wxLog.js"))&&e.__esModule?e:{default:e},c=require("../common/tableApi.js"),s=require("../common/tableServices.js");var u=getApp(),l=require("../../../utils/utilDate"),d=require("../../../modules/services/cartService.js").initCartService(),m=!1;Page({mixins:[require("../../../modules/colorMixin.js")],data:{storeInfoCustomer:!1,seatingFee:0,orderData:{},comment:"",laodDone:!1,notUesPay:!1,isPayFirst:!0,serviceFee:0,selectCouponsCodes:[]},onLoad:function(e){var t=this;wx.hideHomeButton&&wx.hideHomeButton(),m=!1,u.getStoreInfo((function(e){t.setData({storeInfo:e,currencySymbol:u.getCurrencySymbol()}),u.getSensitiveWords((function(){t.setData({rechargeTxt:u.globalData.sensitiveWords.recharge}),t.loadChargeRules()}))})),(0,s.getTableSetting)((function(a){var o=!1,r={};if(a&&a.payMethodOptionJson&&(r=JSON.parse(a.payMethodOptionJson))&&r.enableCustomerBalancePayMethod&&(o=!0),t.setData({storeInfoCustomer:o,isPayFirst:1==a.paySequence,isNeedTableOpen:1==a.requireOpenTableForOrder}),console.log(a),u.getPayInfo((function(e){var n=e;n.EnableCustomerBalancePayMethod=o,n.EnableWxPayMethod2=r.enableWxPayMethod,t.createPaymethods(n,a.enableDeskPay)})),t.paymentLogin(),1==a.paySequence){console.log("ccc",e);var n=t.data.orderData;e.comment&&(n.comment=e.comment),e.orderno&&(n.orderNo=e.orderno),t.setData({orderData:n})}t.loadData()}))},paymentLogin:function(){var e=this;n.userInfoStore.get("isLogin")&&(0,t.FindImmediateInfo)().then((function(){var t=n.userInfoStore.get("rawData");e.setData({isLogin:t.isLogin,customerBalance:t.balance,userInfo:t})}))},refreshBalance:function(){this.paymentLogin()},loadData:function(){var e=this;this.data.isPayFirst?(0,s.getTable)((function(t){var a=e.data.orderData;(0,c.checkoutSelfService)({tableNo:u.globalData.tableNo,isMerge:!0,cartKey:"tableShoppingCart",mainOrderNo:a.orderNo,checkPayMethod:2==e.data.payMethod?"CustomerBalance":"Cash",payment:e.data.payMethod}).then((function(o){if(e.data.laodDone,o.successed&&o.data.CartOrderItems&&o.data.CartOrderItems.length>0){var r=o.data;e.comboNumLog(r.CartOrderItems),a.CartOrderItems=r.CartOrderItems.map((function(t){return{imageName:t.imageName,productName:t.productName,cartItemAttributes:e.formatCartAttr(t.cartItemAttributes,t),comment:t.remark,productNum:t.productNum,subTotal:t.sellPrice,cartIdx:t.cartItemId}})),a.tableName=t.tableName,a.tablePeople=t.peopleNum,a.TotalCount=r.TotalCount,a.sellPriceTotal=r.TotalMoney,a.TotalMoney=r.TotalMoney,a.beforTotalMoney=r.TotalMoney,a.beforServiceFee=r.ServiceFee,e.setData({orderData:a,serviceFee:(0,s.formatNumToStr)(r.ServiceFee)||0,seatingFee:t.seatingFee,seatingFeeName:t.seatingFeeName,hasTimeServiceFee:t.hasTimeServiceFee,laodDone:!0}),e.data.laodDone&&e.data.selectCouponsCodes&&e.data.selectCouponsCodes.length>0&&e.selectComponent("#AvailableCoupons").enterCoupon()}}))})):u.authRequest("wxapi/OperateHangOrder/QueryHangOrderByTableNo",{tableNo:u.globalData.tableNo},(function(t){if(t.Success)if(t.data&&t.data.data&&t.data.data.length>0){t.seatingFee&&t.seatingFee>0&&e.setData({seatingFee:t.seatingFee,seatingFeeName:t.seatingFeeName});var a=null;t.data.data[0]&&t.data.data[0].detailModelV2?(e.setData({tableVersion:"V2"}),(a=e.changeDataV2(t)).tablePeople=t.peopleNum):a=e.cleanItems(t),console.log("orderData+++",a),e.setData({orderData:a,laodDone:"V2"!=e.data.tableVersion},(function(t){"V2"==e.data.tableVersion&&e.lockPay()}))}else e.setData({orderData:{CartOrderItems:[]},laodDone:!0}),console.log("err",t);else console.log("err",t)}))},formatCartAttr:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return(0,a.processCartAttrs)(e.concat((0,a.formetAttributeShow)(t).map((function(e){return{attributeName:e,attributeValue:0}}))),"attributeName")},formateEshopData:function(e){},createPaymethods:function(e,t){var a=[],o="Cash",r=-1;e.EnableWxPayMethod2&&(e.EnableThirdPartyPayMethod&&e.ThirdPartyPayMethods?e.ThirdPartyPayMethods.forEach((function(e){"支付宝"!=e.Name&&a.push({Name:e.Name,Code:e.Code,DisplayName:e.Name,Icon:"https://imgw.pospal.cn/we/mini/image/icons/weixin@2x.png"})})):e.EnableWxPayMethod&&a.push({Name:"微信支付",Code:4,DisplayName:"微信支付",Icon:"https://imgw.pospal.cn/we/mini/image/icons/weixin@2x.png"})),e.EnableCustomerBalancePayMethod&&(a.push({Name:"会员余额",Code:2,DisplayName:"会员余额",Icon:"https://imgw.pospal.cn/we/mini/image/icons/balance_pay@2x.png"}),n.userInfoStore.get("isLogin")&&n.userInfoStore.get("money")>0&&(o="CustomerBalance",r=2)),console.log(t),0!=a.length&&0!=t||(a=[{Name:0==t?"不支持在线支付，请到收银台结账":"未配置支付",Code:-1,DisplayName:0==t?"不支持在线支付，请到收银台结账":"未配置支付",Icon:"https://imgw.pospal.cn/we/mini/image/icons/paymentNull.png"}]),-1==r&&(o=2==(r=a[0].Code)?"CustomerBalance":"Cash"),this.setData({paymethods:a,payMethodTxt:o,payMethod:r,notUesPay:0==t})},cleanItems:function(e){for(var t=this,a={},o=(e.data.data[4],[]),r=[],n=e.data.data,i=0;i<n.length;i++)0==n[i].status&&o.push(n[i]);var c=o.length,s=[];for(i=0;i<c;i++)for(var u=0;u<c;u++)new Date(o[i].hangTime)>new Date(o[u].hangTime)&&(s=o[u],o[u]=o[i],o[i]=s);var l,d=[];for(i=0;i<o.length;i++){o[0].detailModel.Order.markNo==o[i].detailModel.Order.markNo&&(o[i].detailModel.Order.remark&&d.push(o[i].detailModel.Order.remark),r.push(o[i]))}if(l=d.join(" "),a.AppliedCustomerPoint=0,a.AppliedMoneyFromCustomerPoint=0,a.AvailablePromotionCoupons=0,r[0].detailModel.Order.customer&&"string"==typeof r[0].detailModel.Order.customer){var m=JSON.parse(r[0].detailModel.Order.customer);a.AppliedCustomerPoint=m.Point,a.AppliedMoneyFromCustomerPoint=m.Money,a.AvailablePromotionCoupons=0}a.CartOrderItems=[],a.TotalCount=0,a.TotalMoney=0,a.isPlaceMore=r.length>1,a.purhaseOrderUid=r[0].uid,a.time=r[0].hangTime.slice(11,16);var p=JSON.parse(r[0].detailModel.Order.tableJson);a.tableName=p[0].name,a.tablePeople=e.peopleNum,a.comment=l;var h=0,g=0,f=0,b=[],y=0;for(i=0;i<r.length;i++){var C=r[i];if(C.details){var N=JSON.parse(C.details);N.HangOrderItems.map((function(e,t){if(e.Package){var a=JSON.parse(e.Package.replace(/:\s*(\d{16,})(\s*[,\}])/g,':"$1"$2'));C.detailModel.HangOrderItems[t].Package=a}})),!0===N.Order.isAllowCustomerBalance&&this.storeInfoCustomer&&(this.isAllowCustomerBalance=!0)}f+=C.detailModel.Order.totalAmount,b.push(C.uid);for(u=0;u<C.detailModel.HangOrderItems.length;u++){var P=C.detailModel.HangOrderItems[u],v=[],S=0,T=0,D="null"!=P.tags&&P.tags?JSON.parse(P.tags):[];if("null"!=P.tags)for(var M=0;M<D.length;M++){var O=D[M];v.push({attributeName:O.attributeName,attributeValue:O.attributeValue,discountPrice:O.discountPrice}),1==O.enjoyDiscount?T+=Number(O.attributeValue):S+=Number(O.attributeValue)}P.currPrice=P.currPrice?P.currPrice:0;var I=(P.currPrice+T)*P.manualDiscount*.01+S;if(h+=I*P.quantity,y+=I*P.quantity,P.belongProduct){var w=P.Package||{},x=w.Name,k=w.Uid,F=w.SellPrice,A=w.Qty;a.CartOrderItems.push({imageName:P.productImageUrl,productName:P.belongProduct.name,productNum:P.quantity,subTotal:I*P.quantity,product:P.belongProduct,comment:P.remarks,cartItemAttributes:this.formatCartAttr(v,P.belongProduct),packageName:x,packageSerial:k,packagePrice:F,packageNum:A})}}}a.CartOrderItems.forEach((function(e,t){e.cartIdx=t}));var B=[],L=[];a.CartOrderItems.forEach((function(e){var t=e.product,o=!1;a.CartOrderItems.forEach((function(a){e.cartIdx==a.cartIdx||e.packageName||a.product.barcode!=t.barcode||a.packageName||(e.cartItemAttributes.length>0&&a.cartItemAttributes.length>0?JSON.stringify(e.cartItemAttributes)==JSON.stringify(a.cartItemAttributes)&&(o=!0):o=!0)})),o?L.push(e):B.push(e)}));var q={};for(var V in L.forEach((function(e){var t=q[e.product.barcode];t?(t.productNum+=e.productNum,t.subTotal+=e.subTotal,t.comment+=e.comment?" "+e.comment:""):q[e.product.barcode]=e})),q)B.push(q[V]);var U=[],j={};for(var H in B.map((function(e){e.packageName?j[e.packageSerial]?j[e.packageSerial].push(e):j[e.packageSerial]=[e]:(g+=e.productNum,e.subTotal=Number(e.subTotal.toFixed(2)),U.push(e))})),j){var R=j[H][0];g+=R.packageNum,U.push({productName:R.packageName,productNum:R.packageNum,subTotal:R.packagePrice,productImage:"",products:j[H],displayProducts:j[H].map((function(e){return{name:e.productName,qry:e.productNum,attrs:e.cartItemAttributes.map((function(e){var a="";return e.discountPrice&&e.discountPrice>0&&(a=t.data.currencySymbol+e.discountPrice),"(".concat(e.attributeName).concat(a,") ")})).join("")}}))})}return B.sort((function(e,t){return e.cartIdx-t.cartIdx})),a.CartOrderItems=U.map((function(e){return delete e.product,e})),a.purhaseOrderUids=b.join(","),a.TotalCount=g,a.TotalMoney=Number(f.toFixed(2)),a.allOriginalPrice=Number(h.toFixed(2)),a.sellPriceTotal=Number(y.toFixed(2)),a},changeDataV2:function(e){var t=this,a=e.data.data[0],o=a.detailModelV2.Order,r=a.detailModelV2.PendingOrderItems,n={};this.storeInfoCustomer&&(this.isAllowCustomerBalance=!0),o.ServiceFee>0&&this.setData({serviceFee:(0,s.formatNumToStr)(o.ServiceFee)||0,hasTimeServiceFee:e.hasTimeServiceFee}),r.filter((function(e){return e.PromotionComboGroupBatchNo})).map((function(e){e.ProductAttributes||(e.ProductAttributes=[]),n[e.PromotionComboGroupBatchNo]?n[e.PromotionComboGroupBatchNo].displayProducts.push({name:e.ProductName,qry:e.Quantity/e.PromotionComboGroupQuantity,attrs:e.ProductAttributes.map((function(e){var t="";return e.discountPrice&&e.discountPrice>0&&(t=e.discountPrice),"(".concat(e.attributeName).concat(t,") ")})).join("")}):n[e.PromotionComboGroupBatchNo]={PromotionComboGroupBatchNo:e.PromotionComboGroupBatchNo,cartItemAttributes:[],productName:e.PromotionComboGroupName,productImage:"//pospalstoreimg.pospal.cn/productImages/0/default.png",productNum:e.PromotionComboGroupQuantity,subTotal:e.PromotionComboGroupSellPrice,displayProducts:[{name:e.ProductName,qry:e.Quantity/e.PromotionComboGroupQuantity,attrs:e.ProductAttributes.map((function(e){var t="";return e.discountPrice&&e.discountPrice>0&&(t=e.discountPrice),"(".concat(e.attributeName).concat(t,") ")})).join("")}]}}));var i=[];return r.map((function(e){if(e.PromotionComboGroupBatchNo){i.filter((function(t){return t.PromotionComboGroupBatchNo==e.PromotionComboGroupBatchNo}))[0]||i.push(n[e.PromotionComboGroupBatchNo])}else{var a=[];e.ProductAttributes&&(a=e.ProductAttributes.map((function(e){var t=e.attributeName;return e.discountPrice&&(t+=e.discountPrice),{attributeName:t}}))),i.push({cartItemAttributes:t.formatCartAttr(a,e),productName:e.ProductName,productImage:e.ProductImageUrl,productNum:e.Quantity,comment:e.Remarks,subTotal:e.SubTotal})}})),{TotalMoney:o.TotalAmount,sellPriceTotal:o.TotalAmount,TotalCount:o.Quantity,createTime:o.CreatedDateTime,time:o.CreatedDateTime.slice(11,16),status:o.State,comment:o.Remarks,statusText:"已下厨",titleText:"已点菜单",isOrder:!1,CartOrderItems:i,tableName:e.tableName,purhaseOrderUid:a.uid,orderno:a.orderNo,itemBatchsStr:r.map((function(e){return e.OrderBatchUid})).join(",")}},selectPayMethod:function(e){var t=this,a=e.detail.value;if("change"==e.type){var o={payMethod:a};this.setData(o,(function(e){t.data.isPayFirst&&t._befofPayment!=a&&(t._befofPayment=a,t.loadData())}))}},goLogin:function(){wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})},confirmPay:function(){var e=this,t=this.data.payMethod,a=this.data.orderData,n=a.TotalMoney,i=a.purhaseOrderUid,l=a.purhaseOrderUids,p=String(parseInt(1e7*Math.random(),10))+String(parseInt(1e6*Math.random(),10));if(-1!=t){if(2==t){if(!this.data.userInfo.isLogin)return void this.goLogin();if(this.data.orderData.TotalMoney>this.data.customerBalance)return void wx.showModal({title:"提示",content:"余额不足支付",showCancel:!1})}(0,r.triggerSubscriber)("SS0102",[]).then((function(r){var h;m||(wx.showLoading({title:"正在创建订单...",mask:!0}),m=!0,e.data.isPayFirst?(0,c.checkoutTable)({payType:1,tableNo:u.globalData.tableNo,cartKey:"tableShoppingCart",payMethod:t,checkPayMethod:2==t?"CustomerBalance":"Cash",comment:e.data.orderData.comment,mainOrderNo:e.data.orderData.orderNo,SelectedCouponCodes:e.data.selectCouponsCodes,wpm:(0,o.getWaitPayMinutes)()?(0,o.getWaitPayMinutes)():null,meituanCodes:null!==(h=e.data.activeMeiTuanCoupons)&&void 0!==h&&h.length?e.data.activeMeiTuanCoupons.map((function(e){return e.Code})):null}).then((function(a){a.successed||a.Success?(d.clear((function(){s.WsCart.wsSendClearCart("Hang the products on the table ")})),2!=t&&a.Script?e.wxpay(a):2!=t&&0!=e.data.orderData.TotalMoney||e.payComplete(a)):e.errorFn(a)})).catch(e.errorFn):"V2"==e.data.tableVersion?u.authRequest("wxapi/OperateHangOrder/Place",{uid:p,purhaseOrderUid:i,payMethod:t,totalAmount:n,itemBatchs:a.itemBatchsStr,v:"2"},(function(t){t.successed||t.Success?e.wxpay(t):e.errorFn(t)}),(function(t){e.errorFn(t)}),null,null,null,!0):a.isPlaceMore?u.authRequest("wxapi/OperateHangOrder/PlaceMore",{uid:p,purhaseOrderUids:l,payMethod:t,totalAmount:n},(function(t){t.successed||t.Success?e.wxpay(t):e.errorFn(t)}),(function(t){e.errorFn(t)}),null,null,null,!0):u.authRequest("wxapi/OperateHangOrder/Place",{uid:p,purhaseOrderUid:i,payMethod:t,totalAmount:n},(function(t){t.successed||t.Success?e.wxpay(t):e.errorFn(t)}),(function(t){e.errorFn(t)}),null,null,null,!0))}))}},errorFn:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(m=!1,wx.hideLoading(),this.data.isPayFirst)return this.data.isNeedTableOpen&&!t?void wx.showModal({title:"提示",content:e.message||e.Message||"当前桌台未开台，请联系服务人员开台",showCancel:!1}):void wx.showToast({title:"支付"+(t?"取消":"失败 "),icon:"none",duration:1500,mask:!0,success:function(e){d.clear((function(){s.WsCart.wsSendClearCart("Hang the products on the table "),wx.redirectTo({url:"/subPages/scanCodeOrder/table/table"}),wx.hideLoading()}))}});t||wx.showModal({title:"提示",content:e.Message||e.Message||"网络错误，请稍后再试",showCancel:!1})},wxpay:function(e){var t=this;if(!e.payment&&"string"==typeof e.Script&&e.Script.indexOf("location.href='/m/TableOrder/Receipt/")>=0)this.payComplete(e);else{var a=e.payment||e.Script;wx.requestPayment({timeStamp:a.timeStamp,nonceStr:a.nonceStr,package:a.package,signType:a.signType,paySign:a.paySign,success:function(a){t.payComplete(e)},fail:function(e){console.log("res"),"requestPayment:fail cancel"==e.errMsg?t.errorFn(e,!0):t.errorFn(e),t.releaseLock()},complete:function(e){}})}},payComplete:function(e){var t=this;m=!1,wx.hideLoading(),this.releaseLock();var a=wx.getStorageSync("TABLEORDERFASS")||[];a.unshift({orderNo:e.OrderNo,payTime:l.formatDateTime(new Date)}),wx.setStorageSync("TABLEORDERFASS",a),d.clear((function(){s.WsCart.wsSendClearCart("Hang the products on the table "),wx.redirectTo({url:"/subPages/scanCodeOrder/receipt/receipt?isPayFirst="+(t.data.isPayFirst?"1":"0")}),wx.hideLoading()}))},toggoleProHeight:function(){this.setData({isShowAllProHeight:!this.data.isShowAllProHeight})},loadChargeRules:function(){var e=this;u.authRequest("wxapi/customeraccount/LoadChargeRules",{storeId:u.storeId(),includeOutOfCycle:!1},(function(t){if(t.successed){var a="";if(t.chargeRules.length>0){var o=t.chargeRules[0],r=e.data.currencySymbol+o.ChargeAmount;e.data.rechargeTxt||e.setData({rechargeTxt:u.globalData.sensitiveWords.recharge}),a=e.data.rechargeTxt+r+"赠送"+o.GiftDesc}e.setData({chargeRuleStr:a})}}),(function(e){}),null)},goCharge:function(){this.data.isLogin?wx.navigateTo({url:"/accountSubpages/pages/account/pay/pay?needBack=1&payNow=1"}):this.goLogin()},releaseLock:function(){"V2"==this.data.tableVersion&&(0,c.releaseLock)({hangOrderUid:this.data.orderData.purhaseOrderUid}).then((function(e){console.log("解锁成功",e)}))},lockPay:function(){var e=this;"V2"==this.data.tableVersion&&(0,c.queryAndLock)({hangOrderUid:this.data.orderData.purhaseOrderUid,toLock:1}).then((function(t){var a;console.log("加锁成功",t),null!==(a=t.data)&&void 0!==a&&a.posClientLockTime?wx.showModal({title:"提示",content:"您或您的同伴正在收银台结账，请您移步收银台",showCancel:!1,success:function(e){wx.navigateBack({fail:function(e){wx.redirectTo({url:u.returnHomeUrl()})}})}}):e.setData({laodDone:!0})}))},onUnload:function(){this.releaseLock()},changeCoupons:function(e){var t=this,a=e.detail,o=a.selectCouponsCodes,r=a.applyCallback,n=a.activeMeiTuanCoupons,i=void 0===n?[]:n;if(this.setData({selectCouponsCodes:o,activeMeiTuanCoupons:i}),o.length>0||i.length>0)(0,c.applydiscount)({couponCodes:o,meituanCodes:i.length?i.map((function(e){return e.Code})):null,cartKey:"tableShoppingCart",incSeatingFee:!0,incServiceFee:!0,tableNo:u.globalData.tableNo,mainOrderNo:this.data.orderData.orderNo||null},!0).then((function(e){console.log("applydiscount...",e),t.setData({"orderData.sellPriceTotal":e.TotalMoney,"orderData.TotalMoney":e.TotalMoney,serviceFee:(0,s.formatNumToStr)(e.ServiceFee)||0}),r&&r(e.InvalidCouponCodes,e.MeiTuanCouponCodes)})).catch((function(e){r&&r([],{})}));else{var l=this.data.orderData;this.setData({"orderData.sellPriceTotal":l.beforTotalMoney,"orderData.TotalMoney":l.beforTotalMoney,serviceFee:(0,s.formatNumToStr)(l.beforServiceFee)||0}),r&&r()}},comboNumLog:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];try{var t={};if(u.globalData.tableComboTotalCache||(u.globalData.tableComboTotalCache={}),e.forEach((function(e){e.packageSerial&&(t[e.packageSerial]?(t[e.packageSerial].prs.push("".concat(e.productName," x ").concat(e.productNum)),t[e.packageSerial].prt+=e.productNum,t[e.packageSerial].pats.push(e.packageNum)):t[e.packageSerial]={pa:"".concat(e.packageName," x ").concat(e.packageNum),prs:["".concat(e.productName," x ").concat(e.productNum)],pats:[e.packageNum],prt:e.productNum,pat:e.packageNum})})),Object.keys(t).length>0){for(var a in i.default.addFilterMsg("tableCombo"),t)u.globalData.tableComboTotalCache[a]!=t[a].prt*t[a].pat&&(i.default.warn("结算套餐内总数错误".concat(a,", cart:").concat(u.globalData.tableComboTotalCache[a],", pay:").concat(t[a].prt,"x").concat(t[a].pat)),console.log("cart:".concat(u.globalData.tableComboTotalCache[a],", pay:").concat(t[a].prt,"x").concat(t[a].pat)));i.default.info("结算页面的数据".concat(u.storeId(),"+").concat(u.globalData.tableNo," ").concat(JSON.stringify(t)))}console.log("结算页面",t,u.globalData.tableComboTotalCache)}catch(e){console.log(e)}}}); 
 			}); 	require("subPages/scanCodeOrder/placeorder/tablePlace.js");
 		__wxRoute = 'subPages/scanCodeOrder/receipt/receipt';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/receipt/receipt.js';	define("subPages/scanCodeOrder/receipt/receipt.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=getApp();Page({mixins:[require("../../../modules/colorMixin.js")],data:{},onLoad:function(e){wx.hideHomeButton&&wx.hideHomeButton(),this.setData({showMarketingPops:1==e.isPayFirst});var t=getCurrentPages(),a=t[t.length-2];a&&a.refresh&&a.refresh(),wx.removeStorageSync("IsTableScanProductViewIn")},goHome:function(){wx.reLaunch({url:"/subPages/scanCodeOrder/index/index?tableno="+e.globalData.tableNo})}}); 
 			}); 	require("subPages/scanCodeOrder/receipt/receipt.js");
 		__wxRoute = 'subPages/scanCodeOrder/shoppingCart/shoppingCart';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/shoppingCart/shoppingCart.js';	define("subPages/scanCodeOrder/shoppingCart/shoppingCart.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var t,a=require("../../../modules/behavior/store.js"),n=require("../../../modules/client/api.js"),i=require("../../../modules/services/productService.js"),o=require("../../../modules/store/preference-setting.js"),r=require("../../../modules/store/user-info.js"),c=require("../../../pages/components/widgets/func.js"),s=require("../../../utils/util.js"),d=((t=require("../../../utils/wxLog.js"))&&t.__esModule,require("../common/tableApi.js")),l=require("../common/tableConfirm/tableConfirmUtil.js"),u=require("../common/tableServices.js"),m=require("../../../modules/store/store-Info.js");var h=getApp(),g=require("../../../modules/store/theme.js").themeStore,f=require("../../../modules/services/cartService.js").initCartService(),p=!1;Page({behaviors:[a.themeStyleStoreBehavior],data:{amount:0,maxCups:999,discountedPrice:0,originalAmount:0,quantity:0,cartItems:[],loadDone:!1,seatingFee:0,seatingMinFeeLimit:0,isPayFirst:!1,comment:"",showRecommend:!1,recommendData:[],imgsObj:{},autoLight:"off",openTableFixedProUid:{}},onLoad:function(e){var t=this;if(this.setData({buttonIcon:g.get("buttonIcon"),currencySymbol:h.getCurrencySymbol(),tableModalId:(0,l.createTableModalId)(),isScanCode:1==o.preferenceSettingStore.get("enableTableScanProduct"),hideTotalPrice:1==o.preferenceSettingStore.get("hideTableTotalPrice")}),this.orderSetLoading(),wx.hideHomeButton&&wx.hideHomeButton(),e.q||!h.globalData.tableNo){if(e.q){var a=(0,s.queryStringFormat)(decodeURIComponent(e.q).split("?")[1]),n=a.s;a.id;n&&h.setStoreId(n),setTimeout((function(a){t.camerasScanCode({detail:{result:e.q}})}),200),wx.setStorageSync("IsTableScanProductViewIn",1)}if(1===wx.getStorageSync("IsTableScanProductViewIn")&&this.setData({isScanCode:!0,loadDone:!0}),!h.globalData.tableNo)return h.setStoreMode("SelfOrderingPlus"),h.setStoreModeValue("tablepay"),f.cartKey="tableShoppingCart",f.syncCart((function(e,a,n){t.updateAllItems()}),!0,!0,!1),void this.setData({unableToOrder:!0})}this.cartEventHandler=this.cartEventHandler.bind(this),f.subscribe(this.cartEventHandler),console.log("shoppingcartview loading.");var i="waitTableCart"==f.cartKey;i||(f.cartKey="tableShoppingCart"),Promise.all([i?new Promise((function(e,t){e({seatingFee:0,seatingMinFeeLimit:0,peopleNum:0})})):(0,u.getTablePromise)(),(0,u.getTableSettingPromise)(),new Promise((function(e,t){f.syncCart((function(t,a,n){e()}),!0,!0,!1)}))]).then((function(e){var a=e[1],n=a.tabelSetting,o=a.restaurantOpenTableRules,r=void 0===o?[]:o,c=e[0],s=c.seatingFee,d=c.seatingMinFeeLimit,l=c.peopleNum,u=c.seatingFeeName,m=c.isDuplicateOrder,h=void 0!==m&&m,g=0!=n.requireCustomerLogin,p=0!=n.selfAppend;h&&(s=0,d=0),t._isNeedCheckOpen=1==n.requireOpenTableForOrder;var b={};r.forEach((function(e){0==e.ruleType&&e.productUids.forEach((function(e){b[e]=!0}))})),t.setData({seatingFee:s,seatingFeeName:u,isPayFirst:1==n.paySequence,skipSelectPeople:2==n.peopleNumDisplayType,isUseLogin:g,isAppend:p,peopleNum:l,seatingMinFeeLimit:d,isWaitTable:i,openTableFixedProUid:b,hasOpenTable:r.some((function(e){var t=e.ruleType;return[0,2].includes(t)}))}),f.doLoad(),t._tableRes=c,t.setData({loadDone:!0})}))},onUnload:function(){this.data.isWaitTable||delete f.cartKey,f.unsubscribe(this.cartEventHandler),f.isChange=!0},onReady:function(){},onShow:function(){},tapCartAdd:function(e){var t=this,a=e.target.dataset,i=a.cartidx,o=a.packageserial;if(null!=i){var r=f.findByIdx(i),c=f.findTotalNumberById(r.ProductId,r.MaxSellQuantity||this.data.maxCups),s=r.BaseQuantity||1;if(!r)return;if(s>c)return void(0,n.showToast)("超过单次可购最大数量");wx.showLoading(),r.BaseQuantity?f.addWithNum(r.ProductId,r.BaseQuantity,r.ProductName,r.SellPrice,r.CartItemAttributes,!0,(function(){t.updateAllItems(),wx.hideLoading()})):f.addByCartIdx(i,(function(){t.updateAllItems(),wx.hideLoading()}))}else if(null!=o){var d=this.data.cartItems.find((function(e){return e.packageSerial==o}));wx.showLoading({mask:!0}),f.updatePackage(e.target.dataset.packageserial,d.ProductNum+1,(function(){t.updateAllItems(),f.notify("update",f.items),wx.hideLoading()}))}},updateProductNum:function(e){var t=this;if(""!=e.detail.value){var a=this.data.cartItems.filter((function(t){return t.CartIdx==e.target.dataset.cartidx}))[0];a&&(wx.showLoading(),f.update(a.ProductId,e.detail.value.split(".")[0],a.ProductName,a.SellPrice,!1,(function(){t.updateAllItems(),wx.hideLoading()}),a.Specifications,a.CartItemAttributes))}},tapCartMinus:function(e){var t=this,a=e.target.dataset,n=a.cartidx,i=a.packageserial,o=this.data.cartItems,r=o.find((function(e){return e.CartIdx==n}));if(null!=n){if((0,u.checkOpenTableCantRemove)(r.ProductUid,0,1))return;if(r.MinSellQuantity>1||r.BaseQuantity>0){var c=r.MinSellQuantity>=r.ProductNum?r.MinSellQuantity:r.BaseQuantity||1;wx.showLoading(),f.minusByCartIdx(n,(function(){t.updateAllItems(),wx.hideLoading()}),!1,c)}else wx.showLoading(),f.minusByCartIdx(n,(function(){t.updateAllItems(),wx.hideLoading()}))}else if(null!=i){var s=o.find((function(e){return e.packageSerial==i}));if((0,u.checkOpenTableCantRemove)(s.packagePromotionUid,1,1))return;wx.showLoading({mask:!0}),f.updatePackage(i,s.ProductNum-1,(function(){f.notify("update",f.items),t.updateAllItems(),wx.hideLoading()}))}},clearShoppingCart:function(){var e=this;(0,l.tableModal)({title:"提示",content:"是否清空购物车",success:function(t){if(t.confirm){if(e.data.unableToOrder)return void f.clear((function(){e.updateAllItems()}));var a=e.data,n=a.hasOpenTable,i=a.skipSelectPeople,o=a.seatingFee,r=0==(0,u.changeOrderData)(e._tableRes,!0).cartItems.length&&(o>0||n);if(i)return void e.clearShoppingCartFn(null,!0);r?(0,l.tableModal)({title:"提示",content:"是否重新选择人数",success:function(t){t.confirm?e.clearShoppingCartFn((function(){(0,u.goShoppingFastView)("",{showEditPeople:!0,isLaodMustOrder:!1})}),!0):e.clearCartByCheck(n)}},e.data.tableModalId):e.clearCartByCheck(n)}}},this.data.tableModalId)},clearCartByCheck:function(e){var t=this;if(e){var a=(0,u.removeNoOpenTablePros)();a?f.syncCart((function(){a&&wx.showToast({title:"开台必点的商品，无法被清除。",icon:"none"}),f.notify("reload"),t.updateAllItems()}),!1):this.clearShoppingCartFn(null,!0)}else this.clearShoppingCartFn(null,!0)},getAttributesTotal:function(e,t){var a=0;return e.CartItemAttributes&&e.CartItemAttributes.map((function(e){e.attributeValue&&(a+=Number(e.attributeValue))})),e[t]&&!isNaN(e[t])&&(a+=e[t]),a},makeManySizesAttrs:function(e){return(0,i.formetAttributeShow)(e).map((function(e){return{attributeName:e,attributeValue:0}}))},cartEventHandler:function(e,t,a){switch(t){case"reload":this.updateAllItems()}},updateAllItems:function(){var t=this,a=[],n=f.find(),o={},r=[];n.map((function(e){if(e.PackageSerial)if(o[e.PackageSerial]){for(var n=0;n<r.length;n++)if(r[n].packageSerial==e.PackageSerial){r[n].packageContent.push(e);break}}else r.push({packageSerial:e.PackageSerial,packagePromotionUid:e.PackagePromotionUid,ProductName:e.PackageName,ProductSellPrice:e.PackagePrice,ItemTotal:e.PackagePrice,sellPrice:e.PackagePrice,id:e.PackageId,ImageName:e.PackageImg,ProductNum:e.PackageNum,packageContent:[e]}),o[e.PackageSerial]=e;else e.sellPrice=t.getAttributesTotal(e,"SellPrice"),e.cartAllAttrs=(0,i.processCartAttrs)(e.CartItemAttributes.concat(t.makeManySizesAttrs(e)),"attributeName"),a.push(e),console.log(e.GroupType)})),r.forEach((function(e){try{e.cartAllAttrs=e.packageContent.map((function(e){return{attributeName:e.ProductName+(e.ProductNum>1?"x"+e.ProductNum:""),attributeValue:0}}))}catch(e){}})),console.log("imgsObj",{}),a=a.concat(r).filter((function(e){return e.ProductNum>0}));var c=e({cartItems:a},f.summary());this.setData(c)},updateItem:function(){},goHomeBacke:function(){(0,u.goShoppingFastView)()},goOrder:function(){(0,u.goShoppingFastView)()},clearShoppingCartFn:function(e,t,a){u.WsCart.wsSendClearCart("Hang the products on the table "),f.clear((function(){e&&e(),a&&setTimeout((function(){u.WsCart.wsSendClearCart("Hang the products on the table ")}),1e3)}))},goTable:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.redirectTo({url:"/subPages/scanCodeOrder/table/table"+e})},orderSetLoading:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;p=0==e,u.WsCart.isStopUpdateCart=p},confirmOrder:function(){var e=this;this.data.isWaitTable||(0,m.getStoreState)(2)||this.data.loadDone&&(p||(this.orderSetLoading(0),this.selectComponent("#TableMustOrder").cartCheckedInit().then((function(t){if(e.data.isUseLogin&&!r.userInfoStore.get("isLogin"))return(0,l.tableModal)({title:"提示",content:"请先登录",success:function(t){e.orderSetLoading(),t.confirm&&wx.navigateTo({url:"/accountSubpages/pages/account/login/login"})}},e.data.tableModalId),void wx.hideLoading();wx.showLoading(),(0,u.getTable)((function(t){e.checkLock(t).then((function(a){if(e._isNeedCheckOpen&&t.isNeedOpen&&!t.tableState)return wx.hideLoading(),e.orderSetLoading(),void(0,l.tableModal)({title:"提示",content:"当前桌台未开台，请联系服务人员开台",cancelText:"关闭，等待开台",confirmText:"确认，已开台",success:function(a){a.confirm&&(0,d.getTableInfoByNo)({incIsNeedOpen:!0,incTableState:!0,tableno:h.globalData.tableNo}).then((function(a){a.isNeedOpen&&a.tableState?e.checkTableProdcut(t):(0,l.tableModal)({title:"提示",content:"当前桌台还未开台，请联系服务人员开台"},e.data.tableModalId)}))}},e.data.tableModalId);!e.data.isAppend&&(t.handOrders.data&&t.handOrders.data.length>0||t.orders.length>0)?(wx.hideLoading(),e.orderSetLoading(),(0,l.tableModal)({title:"提示",content:"如果需要追加商品，请联系服务员",showCancel:!1,success:function(t){t.confirm&&e.goTable()}},e.data.tableModalId)):e.checkTableProdcut(t)}))}),!0,!0,e._isNeedCheckOpen)})).catch((function(t){e.orderSetLoading()}))))},checkTableProdcut:function(e){var t=this,a=f.find().map((function(e){return e.Barcode})),n=[],i=0,o=!1,r=f.summary().amount;if(console.log(e,a),e.seatingFee>0&&e.peopleNum>0&&!e.isDuplicateOrder&&(r+=e.peopleNum*e.seatingFee),e.handOrders&&e.handOrders.data&&e.handOrders.data.length>0||e.orders.length>0){var c=(0,u.changeOrderData)(e).cartItems;if(this.data.isPayFirst&&c.some((function(e){return e.showPayBtn})))return wx.hideLoading(),this.orderSetLoading(),void(0,l.tableModal)({title:"提示",content:"桌上有未支付订单，请先支付",success:function(e){e.confirm&&t.goTable()}},this.data.tableModalId);var s=c[0];if(s){this.setData({firstOrderNo:s.orderno||s.orderNo||s.uid}),i=s.orderItems.length;var d=new Date(s.createTime.replace(/-/g,"/")).getTime();o=(new Date).getTime()-d<=18e4}var m=[];if(c.forEach((function(e){r+=e.totalAmount,e.orderItems.forEach((function(e){if(a.indexOf(e.barcode)>=0){var t=e.productOrderItemAttributes.map((function(e){return"[".concat(e.attributeName,"]")})).join(",");n.push("".concat(e.productName," x").concat(e.productQuantity," ").concat(t||""))}})),m.push("".concat(e.orderItems.length,"|").concat(e.orderItems.map((function(e){return e.productQuantity})).join(",")))})),this.__tableInfo="".concat(c.length,",").concat(m.join(";")),a.length>1&&n.length>=i/2&&o)wx.hideLoading(),this.orderSetLoading(),(0,l.tableModal)({title:"提示",content:"桌上已有相同商品，请检查",showCancel:!1,success:function(e){t.sendBurying("相同清车,"+n.join(",")),e.confirm&&t.clearShoppingCartFn((function(){t.goTable()}),!0,!0)}},this.data.tableModalId);else if(n.length>0){var h=n.join(";");wx.hideLoading(),(0,l.tableModal)({title:"桌上已有以下相同商品，是否重复下单？",content:"".concat(h),success:function(a){a.confirm?(t.sendBurying("相同用户确定,"+h),t.befroSendOrder(r,e.seatingMinFeeLimit)):(t.sendBurying("相同用户取消,"+h),t.orderSetLoading())}},this.data.tableModalId)}else this.befroSendOrder(r,e.seatingMinFeeLimit)}else this.befroSendOrder(r,e.seatingMinFeeLimit)},befroSendOrder:function(e,t){var a=this;t>e?(wx.hideLoading(),(0,l.tableModal)({title:"提示",content:"顾客您好，本次下单金额为".concat(h.formatFloat(e),"，低于最低消费金额").concat(t,"，是否继续点单？"),success:function(e){e.confirm?a.orderSetLoading():(wx.showLoading(),a.checkRecommenList())}},this.data.tableModalId)):this.checkRecommenList()},sendOrder:function(){var e=this;this.data.isPayFirst?wx.navigateTo({url:"/subPages/scanCodeOrder/placeorder/tablePlace?comment=".concat(this.data.comment||"","&orderno=").concat(this.data.firstOrderNo||""),success:function(t){wx.hideLoading(),e.orderSetLoading()},fail:function(t){e.orderSetLoading(),console.log("fail",t)}}):(this.sendBurying(),h.authRequest("wxapi/table/CheckoutTable",{tableNo:h.globalData.tableNo,Comment:this.data.comment,cartKey:f.cartKey},(function(t){e.orderSetLoading(),t&&t.Success?e.clearShoppingCartFn((function(){e.goTable("?isCheckoutIn=1"),wx.hideLoading()}),!0):504==t.ErrorCode?(wx.hideLoading(),(0,l.tableModal)({title:"亲，已有下单，前往查看",showCancel:!1,success:function(t){e.clearShoppingCartFn((function(){e.goTable()}))}},e.data.tableModalId)):(wx.hideLoading(),(0,l.tableModal)({title:"提示",content:t.Message||t.message||"网络错误，请稍后再试",showCancel:!1},e.data.tableModalId))}),(function(t){wx.hideLoading(),(0,l.tableModal)({title:"提示",content:t.Message||t.message||"网络错误，请稍后再试",showCancel:!1},e.data.tableModalId)})))},commentBlur:function(e){var t=(0,u.removeEmoji)(e.detail.value);t!=e.detail.value&&this.setData({comment:t})},checkRecommenList:function(){var e=this;1==h.getGlobalByKey("_opentableRecommen")?(0,u.getRecommendList)((function(t){wx.hideLoading(),console.log(t),t?e.setData({showRecommend:!0,recommendData:t}):e.sendOrder()})):this.sendOrder()},closeRecommendList:function(e){var t=this,a=e.detail,n=a.isOk,i=a.items,o=a.shoppingCart;n&&i&&i.length>0?(f.items=f.items.concat(i),f.isChange=!0,f.syncCart((function(e){t.sendOrder()}))):this.sendOrder(),o.clear(null,!0),this.setData({showRecommend:!1})},changeComment:function(e){var t=e.currentTarget.dataset.idx,a=(0,u.removeEmoji)(e.detail.value);a&&f.updateCommentByCartIdx(t,a,!0)},openAttrView:function(e){var t=e.currentTarget.dataset.id,a=this.data.cartItems.find((function(e){return e.CartItemId==t}));if(console.log(t,a),a){var n=a.CartItemAttributes,i=a.ProductId;this.setData({attrViewType:0,attrCommonData:{selectCallback:function(e){f.items.find((function(e){return e.CartItemId==t})).CartItemAttributes=e.shopItemAttrs,wx.showLoading(),f.isChange=!0,f.syncCart((function(){f.notify("reload"),wx.hideLoading()}),!1,!0)},isChangeAttrs:!0,CartItemAttributes:n,id:i,hqid:i},showAttrCommonView:!0})}},tapOpenAttrsFn:function(e){if(console.log("open attr view",e.detail,e),e.detail.choseInitData){var t=1;!0===e.detail.isRemoveCart&&(t=2),!0===e.detail.isReturnData&&(t=0),this.setData({attrCommonData:e.detail.choseInitData,showAttrCommonView:!0,attrViewType:t,hideAttrCloseBtn:!!e.detail.hideCloseButton})}},tapCloseAttrsFn:function(e){console.log("clost attr view",e),this.setData({showAttrCommonView:!1})},goQueue:function(){var e=getCurrentPages(),t=(0,u.arrToReversed)(e).findIndex((function(e){return e.route.indexOf("subPages/queueWaiting/")>=0}));t>=0?wx.navigateBack({delta:t}):wx.redirectTo({url:"/subPages/queueWaiting/waiting/index"})},toggleScan:function(){this.setData({showScanView:!this.data.showScanView})},camerasScanCode:function(e){var t=this,a=e.detail.result;if(a&&a.indexOf("mc.pospal.cn")>-1){if(this._adding)return;var n=(0,s.queryStringFormat)(decodeURIComponent(a).split("?")[1]),i=(n.s,n.id);if(i==this._camerasScanProId)return;this._camerasScanProId=i,setTimeout((function(e){return t._camerasScanProId=null}),1500),(0,u.audioShake)("scan").play(),this._adding=!0,wx.showLoading({mask:!0}),(0,u.tableAutoAddCart)(i).then((function(e){var a=e.addDone,n=e.needOpen,i=e.product;wx.hideLoading(),a?((0,u.audioShake)("addToCart").play(),t.updateAllItems()):n&&(i.selectCallback=function(e){f.addWithNum(e.productId,e.numOfProduct,e.product.name,e.sellPrice,e.shopItemAttrs,!0,(function(){f.syncCart((function(e){(0,u.audioShake)("addToCart").play(),t.updateAllItems()}))}),e.specifications,{stock:e.product.stock,ignoreStock:e.product.ignoreStock,comment:e.comment,newCustomerLimitable:e.product.newCustomerLimitable,uid:e.product.uid,rejectCb:function(){}})},t.setData({attrViewType:0,attrCommonData:i,showAttrCommonView:!0})),t._adding=!1})).catch((function(e){wx.hideLoading(),t._adding=!1,(0,l.tableModal)({title:"错误",content:e,showCancel:!1,success:function(e){}},t.data.tableModalId)}))}},checkLock:function(e){var t=this;return e.handOrders.data&&0!=e.handOrders.data.length?new Promise((function(a,i){(0,d.queryAndLock)({hangOrderUid:e.handOrders.data[0].uid}).then((function(e){var o;null!==(o=e.data)&&void 0!==o&&o.posClientLockTime?((0,l.tableModal)({title:"提示",content:"此桌台正在收银，无法加菜，请呼叫服务员确认",showCancel:!1,success:function(e){t.goTable()}},t.data.tableModalId),(0,n.hideLoading)(),i()):a()})).catch((function(e){a()}))})):Promise.resolve()},scanTableNo:function(){(0,c.scanTableCode)()},sendBurying:function(e){var t="";e?t=e:(t=f.find().map((function(e){return"".concat(e.ProductId).concat(e.ProductNum>1?"x"+e.ProductNum:"")})).join(","),this.__tableInfo&&(t=this.__tableInfo+"; "+t)),t&&h.buryingPoint(2000900,t)}}); 
 			}); 	require("subPages/scanCodeOrder/shoppingCart/shoppingCart.js");
 		__wxRoute = 'subPages/scanCodeOrder/shopping/fast';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/shopping/fast.js';	define("subPages/scanCodeOrder/shopping/fast.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),o=require("../../../modules/store/preference-setting.js"),i=require("../../../modules/store/theme.js"),r=require("../../../utils/productPriceTagsUtil.js"),n=(t=require("../../../utils/throttle.js"))&&t.__esModule?t:{default:t},s=require("../common/tableApi.js"),l=require("../common/tableServices.js");var c=getApp(),d=require("../../../modules/weui/weui.js"),g=(require("../../../utils/utilDate.js"),require("../../../modules/services/cartService.js").initCartService()),u=null,h=!1,p=!1;Page({mixins:[require("../../../modules/colorMixin.js")],data:{loaded:!1,loadDone:!1,isEmpty:!1,categories:[],categoryId:0,firstCategory:{},subCategories:[],attrCommonData:{},showAttrCommonView:!1,attrViewType:1,productTemplate:null,headerHeight:0,productPackageStyle:"",shoppingContainerHeight:0,beforshoppingContainerHeight:0,storeBannerHeight:0,beforStoreBannerHeight:0,noticeTopHeight:0,storeBanner_noticeHeightStyle:"",categoryImgIconObj:{10:"iconfont icon-All_categories_Set_meal_icon",11:"iconfont icon-All_categories_hot_sale_icon",12:"iconfont icon-All_categories_Promotion_icon",15:"iconfont icon-All_categories_Group_buying_icon",16:"iconfont icon-All_categories_Bargain_icon",17:"iconfont icon-All_categories_Seckill_icon",18:"iconfont icon-All_categories_hot_sale_icon"},storeBannerShowType:0,noticeWidget:null,scrollIntoView:"",produtIntoView:"",pageViewScroll:!0,canScrollUp:!0,hasHeadCanShowWidgets:0,hasRightCanShowWidgets:0,tabbarCartWhereGo:"/subPages/scanCodeOrder/shoppingCart/shoppingCart",tabbarJustShowCart:!0,canCategoryScroll:!0,canProductScrollUp:!0,canLockUpProductScroll:!1,isShowAddAnimation:!1,cartViewPosition:{left:12,top:685},cartIconViewClass:{},headerWidgets:[],parentData:[],parentItemSelectIndex:0,isParentComeIn:!1,isOpenMoreMultiCategroy:!1,resetCategoryParentScroll:0,isLoadAllProduct:!0,showOrderIcon:!1,isLaodMustOrder:!1,showEditPeople:!1,showMarketingPops:!1,navOpacity:1,hideNav:!1,cartBtnTxt:"选好了"},onLoad:function(t){var e=this;t.scene&&decodeURIComponent(t.scene).split("&").forEach((function(e){t[e.split("=")[0]]=e.split("=")[1]}));(t.s||t.storeid||t.storeId)&&(c.setStoreId(t.s||t.storeid||t.storeId),g.clearNoSync()),1==t.preview&&(this.setData({isPreview:!0}),c.setIsCustomizePreview(!0),(0,l.setPreview)(!0)),this.setData({loadingUrl:(0,i.getLoadingImage)()}),wx.hideHomeButton&&wx.hideHomeButton();var a=t.isWaitTable,o=1==t.isTablePreOrder&&!c.globalData.tableNo,r=a||1===wx.getStorageSync("IsTableScanProductViewIn")&&!c.globalData.tableNo||o;if(console.log("ignoreTableNo",r),r)return c.setStoreMode("SelfOrderingPlus"),c.setStoreModeValue("tablepay"),a&&(g.cartKey="waitTableCart"),void c.getStoreInfo((function(i){e.setData({currencySymbol:c.getCurrencySymbol(),options:t,isHideProductByMode:!0===i.IsHideProductByMode,showStock:!0===i.isShowStock,isWaitTableIn:a,ignoreTableNo:r,isTablePreOrder:o,cartBtnTxt:a?"选好了":"扫桌码"}),e.initCategoryDatas(),console.log("到这边了。")}));Promise.all([new Promise((function(t,e){c.getStoreInfo((function(e){t(e)}))})),(0,l.getTablePromise)(),new Promise((function(t,e){g.cartKey="tableShoppingCart",g.isChange=!0,g.noSendWs=!0,g.syncCart((function(e,a,o){t()}),!0,!0,!1)}))]).then((function(a){l.WsCart.isInitDone||(l.WsCart.init(),l.WsCart.startWs());var o=a[0],i=a[1],r=i.peopleNum,n=void 0===r?0:r,s=i.orders,d=i.handOrders,g=i.isDuplicateOrder,u=void 0!==g&&g;return 0==n&&!0,e.setData({currencySymbol:c.getCurrencySymbol(),options:t,isDuplicateOrder:u,isHideProductByMode:!0===o.IsHideProductByMode,showStock:!0===o.isShowStock}),(0,l.getTableSettingPromise)().then((function(t){1==t.tabelSetting.paySequence&&e.setData({cartBtnTxt:"下单"})})),e.checkTimeOver(s,d,n),e.contentWaitCarts(),Promise.resolve()})).then(this.initCategoryDatas).catch((function(t){console.log(t)}))},contentWaitCarts:function(){this.data.isDuplicateOrder||(0,s.getShoppingCartByKey)({cartKey:"waitTableCart",allowRepeatAttribute:!0,isMerge:!0}).then((function(t){var e=JSON.parse(t);e.length>0&&(g.items=e,g.isChange=!0,g.syncCart((function(t){(0,s.getShoppingCartByKey)({cartKey:"waitTableCart",allowRepeatAttribute:!0,isMerge:!1,shopcartItems:"[]"})})))})).catch((function(t){console.log("错误了",t)}))},marketingCloseCb:function(){var t=this;(0,l.getTableSettingPromise)().then((function(e){var a=e.tabelSetting.peopleNumDisplayType;t.data._showEditCache?t.setData({showEditPeople:2!=a,_showEditCache:!1}):t.data.showEditPeople||t.setData({isLaodMustOrder:!0})}))},onUnload:function(){delete g.cartKey,g.isChange=!0,this.data.isTablePreOrder&&g.clearNoSync()},checkTimeOver:function(t,e,a){var o=this,i=0;!function r(){if(g._tableWsConcatDone||i>10){console.log("连接之后》——————————————————————————",g.find());var n=!o.data.isDuplicateOrder&&0==t.length&&e.data&&0==e.data.length;o.data.isEmpty?(p=!0,g.clear((function(){l.WsCart.wsSendClearCart("Hang the products on the table ")}))):n&&0==g.find().length&&!p?(o.setData({showMarketingPops:!1,isLaodMustOrder:!1,showEditPeople:!1,_showEditCache:!0},(function(t){o.setData({showMarketingPops:!0,_showEditCache:!0})})),p=!0):n?(0,l.checkCartAddTime)(g._wsItemTime||g.lastUpdateItem)&&wx.showModal({title:"提示",content:"有未下单的菜品，是否继续点餐？",cancelText:"不是我点",confirmText:"继续点单",success:function(t){t.confirm||(g.clear((function(){l.WsCart.wsSendClearCart("Hang the products on the table ")})),o.setData({showMarketingPops:!1,isLaodMustOrder:!1,showEditPeople:!1,_showEditCache:!0},(function(t){o.setData({showMarketingPops:!0,_showEditCache:!0})})))},fail:function(){},complete:function(t){}}):o.setData({showMarketingPops:!0,_showEditCache:0==a})}else setTimeout((function(){i++,r()}),500)}()},initCategoryDatas:function(){var t=this;this.loadCategoryPages().then((function(e){e.isTagsLayoutType||(t.data.isLoadAllProduct?t.loadAllProducts():t.loadAllCategories())}))},loadCategoryPages:function(){var t=this;return c.getPagesStructureAll(["allcategoryforself","hotpot"]).then((function(o){var i;console.log("___-allcategoryforself",o);var r=o.allcategoryforself||{},n=o.hotpot||[];if(!0===(null===(i=n.find((function(t){return"页面设置"==t.name})))||void 0===i?void 0:i.template.isPriority)){var s;t.setData({hotPotWidget:o.hotpot});var l=[];null===(s=n.find((function(t){return"锅底下单"==t.name})))||void 0===s||s.template.typeData.forEach((function(t){return t.link.data.forEach((function(t){return l.push(t.uid)}))})),(l=a(new Set(l))).length&&(t._excludedProUids=l)}var d=7==r.layoutType&&2==r.widgets.length;if(d){c.globalData.tableFooterBarTemplate=r.widgets[0].find((function(t){return"点单底部标签栏"==t.name}));var g=c.setBackgroundColorByPage(r.widgets[0],t,!0),u=r.widgets[1].map(t.formatTpltData),h=u.some((function(t){return"店招信息"==t.name}));return t.setData(e({isTagsLayoutType:d,headerWidgets:u,loadDone:!0,navOpacity:h?0:1,hideNav:h,isLoadAllProduct:!1},g)),Promise.resolve({isTagsLayoutType:d})}r.widgets||(r.widgets=[[],[],[],[]]);var p,C=r,y=[],m={},f=1,w=C.widgets[0].find((function(t){return"点单底部标签栏"!=t.name}))||{},S=!0===C.isTagCategory;c.globalData.tableFooterBarTemplate=C.widgets[0].find((function(t){return"点单底部标签栏"==t.name})),p=C.widgets[1].map(t.formatTpltData),C.widgets[3]&&(y=C.widgets[3].map(t.formatTpltData)),w.template?(m=w.template).templateName=w.name:m={templateName:"智能列表",isShowShoppingBtn:!0},C.widgets[2]&&C.widgets[2][0]&&C.widgets[2][0].template&&(f=C.widgets[2][0].template.layoutType),m.isTagCategory=S,m.isTableViewIn=!0,m.isShowShoppingBtn=!0,m.isShowDescription=!0,void 0===m.isShowStock&&(m.isShowStock=t.data.showStock);var b=!0;return 1==c.getGlobalByKey("_tableFastViewCloseLoadAllPro")&&(m.isOpenAutoScrollToUpper=!0,b=!1),t.setData({isOpenMoreMultiCategroy:!1,headerWidgets:p,productHeadWidgets:y,productTemplate:m,layoutType:1,isTagCategory:S,categoryLayoutType:f,isLoadAllProduct:b,canScrollUp:!0,canProductScrollUp:!0}),b||c.openCategoryFlow(!0,1),Promise.resolve({isTagsLayoutType:d})}))},formatTpltData:function(t){function e(t){return"goods"==t.type&&(t.data.goodsType=10),t}var a=t.template;if(a){a.templateName=t.name,a.isTableViewIn=!0;var o="images";!a[o]&&a.imgArr&&(o="imgArr"),a[o]?a[o].forEach((function(t){t.hotSpot?t.hotSpot.forEach((function(t){t.link=e(t.link)})):t.link=e(t.link)})):a.link&&(a.link=e(a.link))}return t},checkProductHeaderHehgit:function(t){var e=this;t&&setTimeout((function(){var t=wx.createSelectorQuery();t.select("#RightProductView, #HeaderContainer").boundingClientRect(),t.exec((function(t){console.log("读取dome ____",t);var a=!1;t[0]&&t[0].height>0&&(a=!0),t[0]&&t[0].height>0&&(a=!0),a||e.setData({canProductScrollUp:!0,hasRightCanShowWidgets:0})}))}),3e3)},onShow:function(t){"waitTableCart"!=g.cartKey&&(g.cartKey="tableShoppingCart")},loadAllCategories:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};c.authRequest(this.data.isTagCategory?"wxapi/product/tagcategories":"wxapi/product/categories",{storeId:c.storeId(),includeAttributes:!1,includeAllProducts:!1,includeHotSale:!0,includeCombo:!0,isMultiCategory:void 0===e.isMultiCategory||e.isMultiCategory,multiLevel:this.data.isOpenMoreMultiCategroy?7:"",includeGroupSale:!1,includeBargainSale:!1,hideProductByMode:!0===this.data.isHideProductByMode,includeSeckillSale:!1,isRefresh:!0,tableUid:this.data.ignoreTableNo?0:c.globalData.tableNo,v:2,hasPrice:1==c.getGlobalByKey("_showZeroProduct"),categoryMode:o.preferenceSettingStore.get("tableCategoryModel"),includeComboHidePro:(0,o.includeComboHidePro)()},(function(e){e.successed?t.formateCategories(e):wx.showModal({title:"提示",content:"网络错误，请稍候再试或联系客服。",showCancel:!1})}),(function(t){}),null)},getCategoriesParms:function(){var t={categoryMode:o.preferenceSettingStore.get("tableCategoryModel")};return!0===this.data.isHideProductByMode&&(t.hideProductByMode=!0),(0,r.showNextCustomerPriceTags)()&&(0,r.getRecommendDiscountParams)(t),1==c.getGlobalByKey("_showZeroProduct")&&(t.hasPrice=!1),t.includeComboHidePro=(0,o.includeComboHidePro)(),t},loadAllProducts:function(){var t=this;c.authRequest(this.data.isTagCategory?"wxapi/product/tagcategories":"wxapi/product/categories",e({storeId:c.storeId(),includeAttributes:!1,includeAllProducts:!0,includeHotSale:!0,size:100,includeCombo:!0,isMultiCategory:this.data.categoryLayoutType<2,multiLevel:"",includeGroupSale:!1,includePresale:!1,includeBargainSale:!1,includeSeckillSale:!1,includeNew:!1,includeTag:!0===this.data.productTemplate.isShowTag,includeSale:this.data.productTemplate.isShowSales?365:0,isRefresh:!0,isSeries:!0,tableUid:this.data.ignoreTableNo?-6006:c.globalData.tableNo,v:3},this.getCategoriesParms()),(function(e){if(e.successed){var a;t.formateCategories(e);var o=t.data.productTemplate;if(null!==(a=t._excludedProUids)&&void 0!==a&&a.length&&e.productsByCategory)for(var i in e.productsByCategory){var r;e.productsByCategory[i]=null===(r=e.productsByCategory[i])||void 0===r?void 0:r.filter((function(e){return!t._excludedProUids.includes(e.uid)}))}o.allData=e,t.setData({productTemplate:o})}else wx.showModal({title:"提示",content:"网络错误，请稍候再试或联系客服。",showCancel:!1})}),(function(t){}),null)},formateCategories:function(t){var e,a=this,o=t.categories;if(0==o.length||0==(null===(e=t.products)||void 0===e?void 0:e.length))return g.clear((function(){l.WsCart.wsSendClearCart("Hang the products on the table ")})),void this.setData({isEmpty:!0,loadDone:!0});var i={},r=this.data.options,n=r.categoryUid,s=r.defaultCategoryName,c=this.data.productTemplate,u=[];if(n||s)o.map((function(t,e){t.CategoryUidTxt==n||t.DisplayName==s?i=t:t.SubCategories&&0!=t.SubCategories.length&&t.SubCategories.map((function(e,a){e.CategoryUidTxt!=n&&e.DisplayName!=s||((i=e).isSub=!0,i.parentCategory=t)}))}));else for(var h=0;h<o.length;h++){var p=o[h]||{};if("15"!=p.CategoryUid&&"16"!=p.CategoryUid&&"17"!=p.CategoryUid){i=p;break}}console.log("firstCategory",i);var C=this.data.categoryImgIconObj,y={},m=function(t){t.EShopCategoryImageUrl?t.EShopCategoryImageUrl=a.limitCategoryImage(t.EShopCategoryImageUrl):C[t.CategoryId]?t.IconClassName=C[t.CategoryId]:t.IconClassName="iconfont icon-All_categories_default_icon",t.PosterImageUrl&&(t.PosterImageUrl=a.limitCategoryImage(t.PosterImageUrl,1))};o.map((function(t,e){0==e?y[t.CategoryUidTxt]=1:e==o.length-1&&(y[t.CategoryUidTxt]=2),C[t.CategoryId]&&u.push(t),m(t),t.SubCategories&&t.SubCategories.length>0&&t.SubCategories.map((function(e){m(t),e.ParentCategoryId=t.CategoryId}))}));c.categoryUids=i.CategoryUidTxt,i.ComboCategoryUid>0&&(c.ComboCategoryUid=i.ComboCategoryUid),y[c.categoryUids]&&(c.isTopOrDowm=y[c.categoryUids]);var f=[];i.SubCategories&&this.data.categoryLayoutType>1&&(f=i.SubCategories),this.setData({loaded:!0,loadDone:!0,cateSortObj:y,categories:o,aestheticData:[],parentData:[],subCategories:f,firstCategory:i,categoryId:i.CategoryId,productTemplate:c},(function(){d.hideLoading(),a.createSelectorQuery().select("#ProductContainer").boundingClientRect((function(t){a.setData({productViewTop:t.top})})).exec(),a.createSelectorQuery().in(a.selectComponent("#FooterTabBar")).select(".tabbar_container ").boundingClientRect((function(t){a.setData({productContainerHeight:a.data.windowHeight-a.data.topBarHeight-t.height-60})})).exec()}))},limitCategoryImage:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return t&&-1==t.indexOf("pospal.cn")&&(t="https://img.pospal.cn/".concat(0==e?"EShopCategoryImage":"EShopCategoryPosterImage","/").concat(t)),1!=e||this.data.productTemplate.isShowPoster||(t=null),t},getProHeightObj:function(t){console.log("  getProHeightObj ",t),this.setData({proHeightObj:t.detail,loadDone:!0},(function(){}))},tapCategoryFn:function(t){var e=this.data.productTemplate,a=this.data.shoppingContainerHeight,o=t.detail,i=o.parentCategoryId,r=o.categoryLevel,n=o.isStandView,s=o.category;if(e.categoryUids=t.detail.categoryUids,e.categories=t.detail.categories,this.data.isLoadAllProduct){var l=t.detail.category.CategoryId,c=this.data.proHeightObj;if(console.log(l,c),c&&l){var d,g=null===(d=c.find((function(t){return t.id=="C"+l})))||void 0===d?void 0:d.top;g-=this.data.topBarHeight,h=!0,wx.pageScrollTo({scrollTop:g,duration:300,pagesScorllTop:g})}}else{if(2==this.data.layoutType){var u=this.data.categories.filter((function(t){return t.CategoryUidTxt==e.categoryUids}))[0];if(n){var p=this.selectComponent("#subCategoryList");p&&p.clearSubCategoies&&p.clearSubCategoies();var C=[];if(!u&&i){var y=this.data.categories.filter((function(t){return t.CategoryId==i}))[0];if(y&&y.SubCategories){var m=y.SubCategories.filter((function(t){return t.CategoryUidTxt==e.categoryUids}))[0];m&&m.SubCategories&&(C=m.SubCategories)}}this.data.categoryLayoutType>1&&(C=u.SubCategories||[]),e.hideCategoryName=C.length>0,this.setData({subCategories:C,productHeaderHeight:C.length>0?this.data.headerHeight+this.rpxAndPx(98):this.data.headerHeight,productContainerHeight:C.length>0?a-this.rpxAndPx(98):a})}else{var f=Number(r.substring(1)),w=Number(r.substring(0,1));this.rpxAndPx(98+98*w+98*f);this.setData({productHeaderHeight:this.data.headerHeight+this.rpxAndPx(98*w+98*f),productContainerHeight:a-this.rpxAndPx(98*w+98*f)})}}else if(0==this.data.layoutType){var S=Number(r.substring(1)),b=Number(r.substring(0,1)),T=this.data.beforshoppingContainerHeight-this.rpxAndPx(98*b+98*S)+this.rpxAndPx(98);this.setData({productContainerHeight:T})}e.tags="",this.data.isTagCategory&&!this.data.categoryImgIconObj[e.categoryUids]&&t.detail.name&&(e.tags=t.detail.name,e.categoryUids="",e.categories="",e._tageId=s.CategoryId),e.PosterImageUrl=s.PosterImageUrl,this.setData({productTemplate:e}),wx.pageScrollTo({scrollTop:this.data.productViewTop,duration:300,pagesScrollTop:this.data.productViewTop})}},tapOpenAttrsFn:function(t){if(console.log("open attr view",t.detail,t),t.detail.choseInitData){var e=1;!0===t.detail.isRemoveCart&&(e=2),!0===t.detail.isReturnData&&(e=0),this.setData({attrCommonData:t.detail.choseInitData,showAttrCommonView:!0,attrViewType:e,hideAttrCloseBtn:!!t.detail.hideCloseButton})}},tapCloseAttrsFn:function(t){console.log("clost attr view",t),this.setData({showAttrCommonView:!1})},rpxAndPx:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return c.rpxToPx(t,e)},lookScrollTouchMove:function(t){},onPageScroll:(0,n.default)((function(t){var e=this,a=this.data,o=a.isLoadAllProduct,i=a.isTagsLayoutType,r=a.hideNav,n=a.windowHeight;o?this.allProductOnScroll(t):i&&r?this.navOnScroll(t):(c.globalData.__IsCanAutoScrollToUpper=t.scrollTop<2,wx.createSelectorQuery().select("#PageView").boundingClientRect((function(a){var o;(c.globalData.__IsCategoriesCanSlide=a.height-n-t.scrollTop<50,c.globalData.__IsCategoriesCanSlide)&&(null===(o=e.selectComponent("#ProductContainer"))||void 0===o||o.loadNextProduct())})).exec())}),200),allProductOnScroll:function(t){if(h)setTimeout((function(){h=!1}),500);else{var e=t.scrollTop,a=this.data.proHeightObj||[];if(a&&e>a[0].top){var o=null;e+=this.data.headerHeight;for(var i=0;i<a.length;i++){var r=a[i];if(r.top<e&&r.bottom>e){o=r.category,r;break}}o&&(o.ParentCategoryId&&(o.isListeningChange=!0),this.setData({pagesScorllTop:e,firstCategory:o}))}else a[0]&&this.setData({pagesScorllTop:e,firstCategory:a[0].category})}},navOnScroll:function(t){var e=t.scrollTop,a=this.data.navOpacity;console.log(e),e<25&&0!=a?this.setData({navOpacity:0}):e>150&&1!=a?this.setData({navOpacity:1}):e>25&&e<150&&this.setData({navOpacity:(e-25)/250})},getBarInfo:function(t){var e=t.detail,a=e.topBarHeight,o=(e.statusBarHeight,e.windowHeight);this.setData({topBarHeight:a,windowHeight:o,bodyHeight:o,shoppingContainerHeight:o-a,headerHeight:0})},watchTouchMove2:function(t){t.detail.scrollTop,this.data.shoppingContainerHeight},prodcutPackageSayToDowdom:function(t){t.detail.isToDowm;t.detail.isMoveDowm&&wx.pageScrollTo({scrollTop:this.data.productViewTop,duration:300,pagesScrollTop:this.data.productViewTop})},tallMustTapCate:function(t){console.log("tallmust tap cate",t),this._categoryListView||(this._categoryListView=this.selectComponent("#CategoryList")),this._categoryListView.tapNextCategory(t.detail.isbottom)},cartAnimationInit:function(){var t=this;c.getPageStructure("footer").then((function(e){var a=e.filter((function(t){return"底部标签栏"==t.name}))[0].template;0!=a.layoutType&&(a.list.forEach((function(e){"购物车"===e.name&&t.setData({isShowAddAnimation:!0})})),3!=a.layoutType?wx.createSelectorQuery().in(t.selectComponent("#FooterTabBar")).select(".cartPosition").boundingClientRect((function(e){e&&t.setData({cartViewPosition:{left:e.left+28,top:e.top+5}})})).exec():t.setData({isShowAddAnimation:!0}))}))},addCartAnimation:function(t){console.log("addCartAnimation",t),this.addCartAnimationFn(t.detail,t.detail.isSmaller)},addCartAnimationFn:function(t,e){var a=this;if(!this.data.cartIconViewClass.calssName&&this.data.isShowAddAnimation){null!==u&&clearTimeout(u);var o=this.data.cartViewPosition;console.log(o);var i=o.top;this.data.isLoadAllProduct&&this.data.pagesScorllTop&&(i+=this.data.pagesScorllTop);var r=e?"getSmaller":"",n=t.detail,s=n.x,l=n.y;this.setData({cartIconViewClass:{calssName:"do  "+r,left:"left:"+(s-12)+"px",top:"top:"+(l-12)+"px"}}),u=setTimeout((function(){a.setData({cartIconViewClass:{calssName:"do  "+r,left:"left:"+o.left+"px",top:"top:"+i+"px"}}),u=setTimeout((function(){a.setData({cartIconViewClass:{calssName:"",left:"",top:""}}),u=null}),610)}),5)}},goAccount:function(){wx.navigateTo({url:"/accountSubpages/pages/account/account/account"})},goOrder:function(){wx.navigateTo({url:"/subPages/scanCodeOrder/table/table"})},selectPeople:function(){var t=this;(0,l.getTable)((function(e){t.setData({isLaodMustOrder:!0,showEditPeople:!1})}),!0)},changePeople:function(){this.setData({isLaodMustOrder:!1,showEditPeople:!0})},tapOverMustOrder:function(){this.setData({showHotPat:!0})}}); 
 			}); 	require("subPages/scanCodeOrder/shopping/fast.js");
 		__wxRoute = 'subPages/scanCodeOrder/details/details';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'subPages/scanCodeOrder/details/details.js';	define("subPages/scanCodeOrder/details/details.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../modules/server/fetch.js"),e=require("../../../modules/store/theme.js"),a=getApp(),o=require("../../../modules/services/cartService.js").initCartService();Page({mixins:[require("../../../modules/colorMixin.js")],data:{product:{},loadDone:!1,showAttrCommonView:!1},onLoad:function(t){var o=t.productid;this.setData({currencySymbol:a.getCurrencySymbol(),buttonIcon:(0,e.getThemeButtonIcon)()}),o?(this.loadProduct(o),this.summary()):wx.showModal({title:"提示",content:"商品信息有误！",showCancel:!1,success:function(t){wx.navigateBack()},fail:function(){},complete:function(){}})},loadProduct:function(e){var o=this;(0,t.fetch)({url:"wxapi/product/Attributes",params:{id:e,hasPrice:1!=a.getGlobalByKey("_showZeroProduct")&&null,includeTag:!0,incAttrPro:!0}}).then((function(t){if(t){var e=t.data;if(void 0===e.name&&void 0===e.id)return void wx.showModal({title:"提示",content:"商品信息有误！",showCancel:!1,success:function(t){wx.navigateBack()},fail:function(){},complete:function(){}});var a=e.productimages.map((function(t){return t.imagepath}));e.defaultproductimage.spuImages&&e.defaultproductimage.spuImages.length>0&&(a=e.defaultproductimage.spuImages),o.loadDetailId(e),e.productImages=a.map((function(t){return t.replace("_200x200","_640x640")})),o.setData({product:e,loadDone:!0})}else wx.showModal({title:"提示",content:"网络错误，请稍候再试或联系客服。",showCancel:!1,success:function(t){self.errorBack()}})}))},loadDetailId:function(e){var a=this;if(this.setData({productSpu:e.attribute5||""}),e.attribute5||e.barcode.indexOf("-")>0){var o={};if(e.attribute5){if(o.spu=e.attribute5,1==e.attribute7)return void this.setData({detailId:e.id})}else o.barcode=e.barcode;(0,t.fetch)({url:"wxapi/product/ListSeries",params:o}).then((function(t){a.setData({detailId:t.products.map((function(t){return Number(t.id)})).sort((function(t,e){return t-e}))[0]})}))}else this.setData({detailId:e.id})},cartEventHandler:function(t,e,a){switch(e){case"reload":this.summary();break;case"add":case"minus":case"update":this.summary()}},summary:function(){var t=o.summary(),e=(t.amount,t.quantity);this.setData({totalInCart:e})},onShow:function(){},onUnload:function(){},showCart:function(){wx.redirectTo({url:"/subPages/scanCodeOrder/shoppingCart/shoppingCart"})},addCart:function(){this.setData({showAttrCommonView:!0})},tapCloseAttrsFn:function(t){t.detail.isConfirmAddToCart&&wx.navigateBack({fail:function(){wx.redirectTo({url:"/subPages/scanCodeOrder/shopping/fast"})}})}}); 
 			}); 	require("subPages/scanCodeOrder/details/details.js");
 	