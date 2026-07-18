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
Z([3,'page'])
Z([3,'page-content'])
Z([1,48])
Z([3,'__l'])
Z([1,true])
Z([3,'填写信息'])
Z([3,'67722db9-1'])
Z([3,'body pall10'])
Z([[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]])
Z([[4],[[5],[[5],[1,'mb15']],[[2,'?:'],[[2,'||'],[[2,'!'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,9]]]],[[2,'!'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,8]]]]],[1,'card-raduis'],[1,'']]]])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,9]]],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,8]]]])
Z([3,'shouhuo'])
Z([3,'__e'])
Z([3,'btn'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'click_is_type']],[[4],[[5],[1,2]]]]]]]]]]])
Z([[2,'=='],[[7],[3,'is_type']],[1,2]])
Z([[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,9]]])
Z(z[12])
Z(z[13])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'click_is_type']],[[4],[[5],[1,1]]]]]]]]]]])
Z([[2,'=='],[[7],[3,'is_type']],[1,1]])
Z(z[15])
Z(z[20])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,2]]]])
Z([3,'card mb15'])
Z([[6],[[7],[3,'$root']],[3,'g2']])
Z([3,'display:flex;align-items:center;justify-content:space-between;font-size:24rpx;'])
Z([[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]])
Z([3,'display:flex;align-items:center;line-height:normal;color:#797B8B;'])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,0]]],[[6],[[7],[3,'ginfo']],[3,'refund_info']]])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,1]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,3]]],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,8]]]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,2]]],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'used_week']],[1,0]]],[[2,'<'],[[6],[[7],[3,'ginfo']],[3,'disable_week_days']],[1,127]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,1]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]])
Z([[2,'||'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,3]]],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,8]]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,2]]],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'used_week']],[1,0]]],[[2,'<'],[[6],[[7],[3,'ginfo']],[3,'disable_week_days']],[1,127]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]]])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,3]]],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,8]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,2]]],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'used_week']],[1,0]]],[[2,'<'],[[6],[[7],[3,'ginfo']],[3,'disable_week_days']],[1,127]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]])
Z(z[34])
Z([[6],[[7],[3,'$root']],[3,'g4']])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'buyReadShow']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'display:flex;align-items:center;justify-content:flex-end;'])
Z(z[3])
Z([3,'#797B8B'])
Z([3,'12'])
Z([3,'forward'])
Z([3,'67722db9-2'])
Z(z[8])
Z([[2,'=='],[[6],[[7],[3,'ginfo']],[3,'scate_id']],[1,'14020000']])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[[2,'||'],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,6]]],[[7],[3,'calendarForcedDisplay']]]],[[2,'!'],[[2,'!'],[[7],[3,'bginfo']]]]])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[12])
Z([[7],[3,'buyForm']])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'playTimeChange']]]]]]]],[[4],[[5],[[5],[1,'^roomChange']],[[4],[[5],[[4],[[5],[1,'roomChange']]]]]]]],[[4],[[5],[[5],[1,'^update']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]]])
Z([[7],[3,'dayrange']])
Z([[7],[3,'calendarForcedDisplay']])
Z([[7],[3,'bginfo']])
Z([[7],[3,'mall_conf']])
Z([[7],[3,'moinfo']])
Z([3,'67722db9-3'])
Z([[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]])
Z([3,'goods-join'])
Z([3,'content'])
Z([[6],[[7],[3,'$root']],[3,'g6']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g7']],[1,0]])
Z([3,'k'])
Z([3,'item'])
Z([[7],[3,'bixuanList']])
Z(z[65])
Z([[2,'||'],[[2,'<'],[[7],[3,'k']],[[7],[3,'bixuanLimit']]],[[7],[3,'bixuanShow']]])
Z([[4],[[5],[[5],[1,'danpiao']],[[2,'?:'],[[2,'||'],[[2,'<='],[[6],[[7],[3,'ginfo']],[3,'rgoods_num']],[1,0]],[[2,'&'],[[6],[[7],[3,'item']],[3,'flags']],[[2,'<<'],[1,1],[1,0]]]],[1,'bixuan'],[1,'']]]])
Z(z[3])
Z([3,'#fff'])
Z([3,'14'])
Z([3,'checkmarkempty'])
Z([[2,'+'],[1,'67722db9-4-'],[[7],[3,'k']]])
Z([3,'y'])
Z([[6],[[7],[3,'item']],[3,'play_time_statu']])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'goods_type']],[1,12]])
Z(z[12])
Z([3,'x acenter explainTime'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showDanpiaoReadPopop']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'bixuanList']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z(z[3])
Z(z[41])
Z(z[42])
Z(z[43])
Z([[2,'+'],[1,'67722db9-5-'],[[7],[3,'k']]])
Z(z[77])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g8']],[[7],[3,'bixuanLimit']]])
Z(z[12])
Z([3,'rgoodMore'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[3])
Z([3,'moreIcon'])
Z(z[41])
Z([3,'16'])
Z([[2,'?:'],[[7],[3,'bixuanShow']],[1,'top'],[1,'bottom']])
Z([3,'67722db9-6'])
Z([[2,'>'],[[2,'-'],[[6],[[7],[3,'ginfo']],[3,'rgoods_num']],[[6],[[7],[3,'$root']],[3,'g10']]],[1,0]])
Z(z[62])
Z(z[65])
Z(z[66])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[65])
Z([[2,'||'],[[2,'<'],[[7],[3,'k']],[1,3]],[[7],[3,'zixuanShow']]])
Z(z[12])
Z([[4],[[5],[[5],[1,'danpiao']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g17']],[1,'select'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'rgoodsSelect']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'zixuanList']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z(z[3])
Z(z[72])
Z(z[73])
Z(z[74])
Z([[2,'+'],[1,'67722db9-7-'],[[7],[3,'k']]])
Z(z[76])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'play_time_statu']])
Z([[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_type']],[1,12]])
Z(z[12])
Z(z[80])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showDanpiaoReadPopop']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'zixuanList']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z(z[3])
Z(z[41])
Z(z[42])
Z(z[43])
Z([[2,'+'],[1,'67722db9-8-'],[[7],[3,'k']]])
Z(z[114])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g18']],[1,3]])
Z(z[12])
Z(z[90])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[3])
Z(z[93])
Z(z[41])
Z(z[95])
Z([[2,'?:'],[[7],[3,'zixuanShow']],[1,'top'],[1,'bottom']])
Z([3,'67722db9-9'])
Z([3,'index'])
Z([3,'s'])
Z([[6],[[7],[3,'ginfo']],[3,'spec_list']])
Z([3,'spec_id'])
Z([[2,'&&'],[[6],[[7],[3,'s']],[3,'show']],[[2,'||'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'&&'],[[2,'>'],[[7],[3,'index']],[1,0]],[[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,8]],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,16]]]]]]]])
Z([3,'i'])
Z(z[66])
Z([[6],[[7],[3,'s']],[3,'val_lists']])
Z(z[140])
Z(z[12])
Z([[4],[[5],[[5],[[5],[1,'spec-item']],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'s']],[3,'val']],[[6],[[7],[3,'item']],[3,'value']]],[1,'spec-bgc'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disable']],[1,'spec-disable'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'clickSpec']],[[4],[[5],[[5],[[5],[1,'$0']],[[7],[3,'index']]],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[5],[[4],[[5],[[5],[[5],[1,'ginfo.spec_list']],[1,'spec_id']],[[6],[[7],[3,'s']],[3,'spec_id']]]]],[[4],[[5],[[5],[[5],[1,'val_lists']],[1,'']],[[7],[3,'i']]]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'ginfo.spec_list']],[1,'spec_id']],[[6],[[7],[3,'s']],[3,'spec_id']]],[1,'name']]]]]]]]]]]]]]])
Z([3,'spec-status'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'s']],[3,'val']],[[6],[[7],[3,'item']],[3,'value']]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]]])
Z([[6],[[7],[3,'item']],[3,'disable']])
Z([[2,'&&'],[[6],[[7],[3,'ginfo']],[3,'isDamo']],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'isDamo']],[1,1]]])
Z([3,'time-box'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g20']],[1,0]])
Z(z[135])
Z(z[136])
Z([[7],[3,'time_list']])
Z([3,'spot_id'])
Z(z[140])
Z(z[66])
Z([[6],[[7],[3,'s']],[3,'list']])
Z([3,'id'])
Z(z[12])
Z([[4],[[5],[[5],[[5],[1,'spec-item']],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'s']],[3,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'spec-bgc'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disable']],[1,'spec-disable'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'timeChange']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'time_list']],[1,'spot_id']],[[6],[[7],[3,'s']],[3,'spot_id']]]]]]],[[4],[[5],[[5],[[4],[[5],[[5],[[5],[1,'time_list']],[1,'spot_id']],[[6],[[7],[3,'s']],[3,'spot_id']]]]],[[4],[[5],[[5],[[5],[1,'list']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]]]]]]]]]]]]]]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'disable']]])
Z(z[147])
Z([[2,'=='],[[6],[[7],[3,'s']],[3,'id']],[[6],[[7],[3,'item']],[3,'id']]])
Z(z[149])
Z([[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,8]],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,16]]]]])
Z([[7],[3,'hasInv']])
Z(z[3])
Z([3,'67722db9-10'])
Z([[4],[[5],[1,'default']]])
Z(z[3])
Z([1,12])
Z([[2,'+'],[[2,'+'],[1,'67722db9-11'],[1,',']],[1,'67722db9-10']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-12'],[1,',']],[1,'67722db9-10']])
Z(z[172])
Z(z[3])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'sizeChange']]]]]]]]])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'max_num']],[1,0]],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'max_num']],[1,100]])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'min_num']],[1,0]],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'min_num']],[1,1]])
Z([[6],[[7],[3,'buyForm']],[3,'size']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-13'],[1,',']],[1,'67722db9-12']])
Z([[6],[[7],[3,'$root']],[3,'g21']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g22']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'buyForm']],[3,'playersNum']],[1,0]],[[7],[3,'hasInv']]])
Z(z[65])
Z([3,'p'])
Z([[6],[[7],[3,'$root']],[3,'l2']])
Z(z[65])
Z([3,'card mb15 playerForm'])
Z(z[3])
Z([[2,'+'],[1,'67722db9-14-'],[[7],[3,'k']]])
Z(z[172])
Z(z[3])
Z([1,16])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-15-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-14-'],[[7],[3,'k']]]])
Z(z[172])
Z([[2,'&&'],[[7],[3,'has_format']],[[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,8]],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,16]]]]]])
Z(z[3])
Z([1,8])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-16-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-14-'],[[7],[3,'k']]]])
Z(z[172])
Z([3,'addDis'])
Z([[6],[[7],[3,'p']],[3,'g27']])
Z(z[3])
Z(z[12])
Z(z[41])
Z([3,'iconfont'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'addPlayer']]]]]]]]])
Z(z[95])
Z([3,'margin-right:10px;margin-bottom:2px;'])
Z([3,'icon-plus'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-17-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-16-'],[[7],[3,'k']]]])
Z([[2,'>'],[[7],[3,'k']],[1,0]])
Z(z[3])
Z(z[12])
Z([3,'player-close'])
Z(z[41])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'delPlayer']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'k']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z([3,'20'])
Z([3,'close'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-18-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-16-'],[[7],[3,'k']]]])
Z([[2,'!'],[[7],[3,'maskLoad']]])
Z(z[3])
Z(z[4])
Z([3,'170rpx'])
Z([[2,'+'],[1,'67722db9-19-'],[[7],[3,'k']]])
Z(z[172])
Z([[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,3]]])
Z(z[3])
Z([3,'真实姓名'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-20-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-19-'],[[7],[3,'k']]]])
Z(z[172])
Z([3,'width:100%;'])
Z(z[3])
Z(z[12])
Z(z[12])
Z([3,'playerInput playerInputName'])
Z([1,false])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'nameValid']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'k']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'name']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z(z[244])
Z([3,'请填写真实姓名'])
Z([3,'font-size:28rpx'])
Z([3,'text'])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'name']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-21-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-20-'],[[7],[3,'k']]]])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'nameError']])
Z([[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,5]]])
Z(z[3])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-22-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-19-'],[[7],[3,'k']]]])
Z([[4],[[5],[[5],[1,'default']],[1,'label']]])
Z([3,'label'])
Z([3,'width:170rpx;'])
Z([[2,'>'],[[6],[[7],[3,'p']],[3,'g28']],[1,1]])
Z(z[3])
Z(z[12])
Z(z[12])
Z([3,'form_select'])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'cardValid']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'k']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'card_type']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'ginfo']],[3,'card_types']])
Z([1,160])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'card_type']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-23-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-22-'],[[7],[3,'k']]]])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'p']],[3,'m2']]],[1,'width: calc(100% - 150rpx);'],[1,'width:100%; flex: 1;']])
Z(z[3])
Z(z[12])
Z(z[12])
Z([3,'playerInput'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'cardValid']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'k']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'card']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z(z[244])
Z([[2,'+'],[1,'请填写'],[[6],[[7],[3,'p']],[3,'m3']]])
Z(z[248])
Z(z[249])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'card']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-24-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-22-'],[[7],[3,'k']]]])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'cardError']])
Z([[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,4]]])
Z(z[3])
Z([3,'手机号'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-25-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-19-'],[[7],[3,'k']]]])
Z(z[172])
Z([3,'x acenter'])
Z([[2,'?:'],[[6],[[7],[3,'p']],[3,'m5']],[1,'width: calc(100% - 60rpx); font-size: 28rpx;'],[1,'width:100%; font-size: 28rpx; flex: 1;']])
Z([[7],[3,'showPhoneCountry']])
Z(z[290])
Z(z[3])
Z(z[12])
Z([3,'#999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'getInternationalCode']],[[4],[[5],[[5],[[7],[3,'k']]],[1,'player']]]]]]]]]]])
Z(z[73])
Z([3,'bottom'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-26-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-25-'],[[7],[3,'k']]]])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[274])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'mobileValid']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'k']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'mobile']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z(z[244])
Z([3,'请填写手机号'])
Z(z[248])
Z(z[249])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'mobile']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-27-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-25-'],[[7],[3,'k']]]])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'mobileError']])
Z([[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,9]]])
Z(z[3])
Z([3,'邮箱地址'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-28-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-19-'],[[7],[3,'k']]]])
Z(z[172])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'p']],[3,'m6']]],[1,'width: calc(100% - 150rpx); '],[1,'width:100%; flex: 1;']])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[274])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'emailValid']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'k']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'email']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buyForm.players']],[1,'']],[[7],[3,'k']]]]]]]]]]]]]]]])
Z(z[244])
Z([3,'请填写邮箱地址'])
Z(z[248])
Z(z[249])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'email']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-29-'],[[7],[3,'k']]],[1,',']],[[2,'+'],[1,'67722db9-28-'],[[7],[3,'k']]]])
Z([[6],[[6],[[7],[3,'p']],[3,'$orig']],[3,'emailError']])
Z([[6],[[7],[3,'$root']],[3,'m7']])
Z(z[228])
Z(z[3])
Z(z[4])
Z(z[231])
Z([3,'67722db9-30'])
Z(z[172])
Z(z[3])
Z([3,'姓名'])
Z(z[4])
Z([[2,'+'],[[2,'+'],[1,'67722db9-31'],[1,',']],[1,'67722db9-30']])
Z(z[172])
Z(z[239])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[1,'nameValid2']],[[4],[[5],[1,2]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'name']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'wuliuItem']]]]]]]]]]])
Z(z[244])
Z([3,'收货人姓名'])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'wuliuItem']],[3,'name']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-32'],[1,',']],[1,'67722db9-31']])
Z([[7],[3,'nameWLError']])
Z(z[3])
Z(z[285])
Z(z[4])
Z([[2,'+'],[[2,'+'],[1,'67722db9-33'],[1,',']],[1,'67722db9-30']])
Z(z[172])
Z(z[288])
Z([3,'font-size:28rpx;width:100%;flex:1;'])
Z(z[290])
Z(z[290])
Z(z[3])
Z(z[12])
Z(z[294])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'getInternationalCode']],[[4],[[5],[[5],[1,'']],[1,'wuliuItem']]]]]]]]]]])
Z(z[73])
Z(z[297])
Z([[2,'+'],[[2,'+'],[1,'67722db9-34'],[1,',']],[1,'67722db9-33']])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[1,'mobileValid2']],[[4],[[5],[1,2]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'mobile']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'wuliuItem']]]]]]]]]]])
Z(z[244])
Z([3,'收货人手机号'])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'wuliuItem']],[3,'mobile']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-35'],[1,',']],[1,'67722db9-33']])
Z([[7],[3,'mobileWLError']])
Z(z[3])
Z([3,'地区'])
Z(z[4])
Z([[2,'+'],[[2,'+'],[1,'67722db9-36'],[1,',']],[1,'67722db9-30']])
Z(z[172])
Z(z[3])
Z(z[12])
Z([3,'citySelect'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'area_num']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'wuliuItem']]]]]]]]]]])
Z([[7],[3,'cityData']])
Z([3,'请选择所在区域'])
Z([[6],[[7],[3,'wuliuItem']],[3,'area_num']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-37'],[1,',']],[1,'67722db9-36']])
Z(z[3])
Z([3,'详细地址'])
Z(z[4])
Z([[2,'+'],[[2,'+'],[1,'67722db9-38'],[1,',']],[1,'67722db9-30']])
Z(z[172])
Z(z[3])
Z(z[12])
Z(z[244])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'address_txt_id_n']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'wuliuItem']]]]]]]]]]])
Z(z[244])
Z([3,'如街道、门牌号、小区、乡镇、 村等'])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'wuliuItem']],[3,'address_txt_id_n']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-39'],[1,',']],[1,'67722db9-38']])
Z([[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'|'],[[2,'|'],[[2,'|'],[[2,'|'],[[2,'|'],[[2,'|'],[[2,'<<'],[1,1],[1,0]],[[2,'<<'],[1,1],[1,1]]],[[2,'<<'],[1,1],[1,2]]],[[2,'<<'],[1,1],[1,7]]],[[2,'<<'],[1,1],[1,8]]],[[2,'<<'],[1,1],[1,11]]],[[2,'<<'],[1,1],[1,10]]]],[[7],[3,'hasInv']]],[[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'|'],[[2,'|'],[[2,'|'],[[2,'|'],[[2,'<<'],[1,1],[1,0]],[[2,'<<'],[1,1],[1,1]]],[[2,'<<'],[1,1],[1,2]]],[[2,'<<'],[1,1],[1,8]]],[[2,'<<'],[1,1],[1,10]]]]],[[2,'!'],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'|'],[[2,'<<'],[1,1],[1,7]],[[2,'<<'],[1,1],[1,11]]]]]]]])
Z(z[228])
Z(z[3])
Z(z[4])
Z(z[231])
Z([3,'67722db9-40'])
Z(z[172])
Z([[2,'&&'],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,0]]],[[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,2]]]]]])
Z(z[3])
Z([3,'联系人'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-41'],[1,',']],[1,'67722db9-40']])
Z(z[172])
Z([3,'width:100%;flex:1;'])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[1,'nameValid2']],[[4],[[5],[1,1]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'name']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'contact']]]]]]]]]]])
Z(z[244])
Z([3,'请填写联系人姓名'])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'contact']],[3,'name']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-42'],[1,',']],[1,'67722db9-41']])
Z([[7],[3,'nameError']])
Z([[2,'&&'],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,2]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]]])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-43'],[1,',']],[1,'67722db9-40']])
Z(z[256])
Z(z[257])
Z(z[258])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g29']],[1,1]])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[263])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'cardValid2']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'card_type']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'contact']]]]]]]]]]])
Z([[6],[[7],[3,'ginfo']],[3,'contact_card_types']])
Z(z[267])
Z([[6],[[7],[3,'contact']],[3,'card_type']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-44'],[1,',']],[1,'67722db9-43']])
Z(z[423])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[274])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[1,'cardValid2']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'card']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'contact']]]]]]]]]]])
Z(z[244])
Z([[2,'+'],[1,'请填写'],[[6],[[7],[3,'$root']],[3,'m9']]])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'contact']],[3,'card']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-45'],[1,',']],[1,'67722db9-43']])
Z([[7],[3,'contactError']])
Z([[2,'&&'],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,1]]],[[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[[2,'=='],[[7],[3,'is_type']],[1,2]]]]])
Z(z[3])
Z([3,'联系手机'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-46'],[1,',']],[1,'67722db9-40']])
Z(z[172])
Z(z[288])
Z(z[361])
Z(z[290])
Z(z[290])
Z(z[3])
Z(z[12])
Z(z[294])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'getInternationalCode']],[[4],[[5],[[5],[1,'']],[1,'contact']]]]]]]]]]])
Z(z[73])
Z(z[297])
Z([[2,'+'],[[2,'+'],[1,'67722db9-47'],[1,',']],[1,'67722db9-46']])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[[5],[1,'mobileValid2']],[[4],[[5],[1,1]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'mobile']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'contact']]]]]]]]]]])
Z(z[244])
Z([3,'请填写联系手机号'])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'contact']],[3,'mobile']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-48'],[1,',']],[1,'67722db9-46']])
Z([[7],[3,'mobileError']])
Z([[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,8]]])
Z(z[3])
Z(z[314])
Z([[2,'+'],[[2,'+'],[1,'67722db9-49'],[1,',']],[1,'67722db9-40']])
Z(z[172])
Z(z[423])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[244])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[1,'emailValid2']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'email']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'contact']]]]]]]]]]])
Z(z[244])
Z(z[324])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'contact']],[3,'email']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-50'],[1,',']],[1,'67722db9-49']])
Z([[7],[3,'emailError']])
Z([[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,10]]])
Z(z[3])
Z([3,'预计到店'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-51'],[1,',']],[1,'67722db9-40']])
Z(z[172])
Z([[2,'||'],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,7]]],[[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,11]]]])
Z(z[3])
Z([3,'备注'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-52'],[1,',']],[1,'67722db9-40']])
Z(z[172])
Z(z[3])
Z(z[12])
Z(z[244])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'remarks']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'buyForm']]]]]]]]]]])
Z(z[244])
Z([[7],[3,'placeholderMark']])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'buyForm']],[3,'remarks']])
Z([[2,'+'],[[2,'+'],[1,'67722db9-53'],[1,',']],[1,'67722db9-52']])
Z([[6],[[7],[3,'$root']],[3,'g30']])
Z(z[135])
Z(z[66])
Z([[7],[3,'attr_list']])
Z(z[135])
Z(z[3])
Z(z[4])
Z([3,'90px'])
Z([[2,'+'],[1,'67722db9-54-'],[[7],[3,'index']]])
Z(z[172])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,7]])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-55-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'67722db9-54-'],[[7],[3,'index']]]])
Z(z[172])
Z(z[3])
Z(z[12])
Z(z[274])
Z(z[244])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'attr_value']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'attr_list']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z(z[244])
Z([[2,'+'],[1,'请填写'],[[6],[[7],[3,'item']],[3,'name']]])
Z(z[248])
Z(z[249])
Z([[6],[[7],[3,'item']],[3,'attr_value']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-56-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'67722db9-55-'],[[7],[3,'index']]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,9]])
Z(z[3])
Z([3,'x'])
Z(z[544])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-57-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'67722db9-54-'],[[7],[3,'index']]]])
Z(z[172])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,10]])
Z(z[3])
Z(z[544])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-58-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'67722db9-54-'],[[7],[3,'index']]]])
Z(z[172])
Z([[6],[[7],[3,'$root']],[3,'m11']])
Z(z[12])
Z([3,'payItem flex_center_between'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'getCoupon']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[135])
Z(z[66])
Z([[6],[[7],[3,'$root']],[3,'l3']])
Z([3,'member_coupon_id'])
Z(z[3])
Z(z[12])
Z(z[41])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'couponDel']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z(z[95])
Z([3,'flex-shrink:0;'])
Z([3,'clear'])
Z([[2,'+'],[1,'67722db9-59-'],[[7],[3,'index']]])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'item']],[3,'g31']],[1,1]]])
Z([[6],[[7],[3,'ginfo']],[3,'need_order_check']])
Z([3,'display:flex;align-items:center;'])
Z([[7],[3,'buy_flag']])
Z(z[3])
Z(z[12])
Z([3,'#FF4C15'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'e5']]]]]]]]])
Z([3,'17'])
Z([3,'margin-top:2px;'])
Z([3,'circle'])
Z([3,'67722db9-60'])
Z(z[3])
Z(z[12])
Z(z[591])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'e6']]]]]]]]])
Z(z[593])
Z(z[594])
Z([3,'checkbox-filled'])
Z([3,'67722db9-61'])
Z(z[3])
Z([3,'67722db9-62'])
Z(z[172])
Z(z[3])
Z(z[205])
Z([[2,'+'],[[2,'+'],[1,'67722db9-63'],[1,',']],[1,'67722db9-62']])
Z(z[172])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'mall_conf']],[[6],[[7],[3,'mall_conf']],[3,'show_coupon_open']]],[[2,'>'],[[6],[[7],[3,'mall_conf']],[3,'show_coupon_open']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'create_pt']]],[[2,'!'],[[7],[3,'pt_id']]]])
Z(z[3])
Z(z[200])
Z([[2,'+'],[[2,'+'],[1,'67722db9-64'],[1,',']],[1,'67722db9-62']])
Z(z[172])
Z(z[39])
Z(z[169])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showPayInfo']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'margin-right:20rpx;line-height:40px;color:#797B8B;font-size:24rpx;'])
Z(z[3])
Z([3,'down-icon'])
Z(z[41])
Z(z[73])
Z(z[297])
Z([[2,'+'],[[2,'+'],[1,'67722db9-65'],[1,',']],[1,'67722db9-64']])
Z([[2,'||'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'sold_begin_time']],[1,0]],[[2,'<'],[[7],[3,'nowTime']],[[6],[[7],[3,'ginfo']],[3,'sold_begin_time']]]],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'sold_end_time']],[1,0]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'ginfo']],[3,'sold_end_time']]]]])
Z([[2,'||'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'sold_begin_daytime']],[1,0]],[[2,'<'],[[7],[3,'nowHi']],[[6],[[7],[3,'ginfo']],[3,'sold_begin_daytime']]]],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'sold_end_daytime']],[1,0]],[[2,'>'],[[7],[3,'nowHi']],[[6],[[7],[3,'ginfo']],[3,'sold_end_daytime']]]]])
Z([3,'btns'])
Z([[2,'&&'],[[7],[3,'hasInv']],[[7],[3,'isBuy']]])
Z([[2,'!'],[[7],[3,'isBuy']]])
Z([[2,'!'],[[7],[3,'hasInv']]])
Z(z[3])
Z([3,'vue-ref'])
Z([3,'popupPayInfo'])
Z(z[244])
Z(z[297])
Z([3,'67722db9-66'])
Z(z[172])
Z([3,'popup-refund'])
Z(z[3])
Z(z[12])
Z(z[226])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'detailClose_payinfo']]]]]]]]])
Z([3,'30'])
Z(z[226])
Z([[2,'+'],[[2,'+'],[1,'67722db9-67'],[1,',']],[1,'67722db9-66']])
Z([3,'popupContent'])
Z([[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g38']],[1,0]])
Z(z[135])
Z(z[66])
Z([[6],[[7],[3,'$root']],[3,'l4']])
Z(z[135])
Z(z[3])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-68-'],[[7],[3,'index']]],[1,',']],[1,'67722db9-66']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-69-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'67722db9-68-'],[[7],[3,'index']]]])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-70-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'67722db9-68-'],[[7],[3,'index']]]])
Z(z[172])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-71'],[1,',']],[1,'67722db9-66']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-72'],[1,',']],[1,'67722db9-71']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-73'],[1,',']],[1,'67722db9-71']])
Z(z[172])
Z([[2,'&&'],[[2,'=='],[[7],[3,'is_type']],[1,2]],[[2,'!='],[[2,'||'],[[6],[[6],[[7],[3,'moinfo']],[3,'money_info']],[3,'kuaidi_money']],[1,0]],[1,0]]])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-74'],[1,',']],[1,'67722db9-66']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-75'],[1,',']],[1,'67722db9-74']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-76'],[1,',']],[1,'67722db9-74']])
Z(z[172])
Z([[2,'!='],[[2,'||'],[[6],[[6],[[7],[3,'moinfo']],[3,'money_info']],[3,'deposit_money']],[1,0]],[1,0]])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-77'],[1,',']],[1,'67722db9-66']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-78'],[1,',']],[1,'67722db9-77']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-79'],[1,',']],[1,'67722db9-77']])
Z(z[172])
Z([[2,'>'],[[7],[3,'coupon_money']],[1,0]])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-80'],[1,',']],[1,'67722db9-66']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-81'],[1,',']],[1,'67722db9-80']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-82'],[1,',']],[1,'67722db9-80']])
Z(z[172])
Z([[2,'!='],[[2,'||'],[[7],[3,'pt_money']],[1,0]],[1,0]])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-83'],[1,',']],[1,'67722db9-66']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-84'],[1,',']],[1,'67722db9-83']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-85'],[1,',']],[1,'67722db9-83']])
Z(z[172])
Z([[2,'!='],[[2,'||'],[[7],[3,'flash_money']],[1,0]],[1,0]])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-86'],[1,',']],[1,'67722db9-66']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-87'],[1,',']],[1,'67722db9-86']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-88'],[1,',']],[1,'67722db9-86']])
Z(z[172])
Z([[2,'&'],[[6],[[6],[[7],[3,'ginfo']],[3,'ginfoMerge']],[3,'needs']],[[2,'<<'],[1,1],[1,6]]])
Z([[7],[3,'room_show']])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e7']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'text-align:center;color:#797B8B;font-size:28rpx;'])
Z(z[740])
Z(z[3])
Z(z[41])
Z(z[42])
Z([3,'top'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-89'],[1,',']],[1,'67722db9-66']])
Z(z[3])
Z(z[41])
Z(z[42])
Z(z[297])
Z([[2,'+'],[[2,'+'],[1,'67722db9-90'],[1,',']],[1,'67722db9-66']])
Z(z[703])
Z(z[739])
Z(z[3])
Z(z[636])
Z([3,'danpiaoReadPopop'])
Z(z[244])
Z([3,'67722db9-91'])
Z(z[172])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-92'],[1,',']],[1,'67722db9-91']])
Z(z[172])
Z([[2,'>'],[[6],[[7],[3,'currentClickGood']],[3,'used_begin_time']],[1,0]])
Z(z[3])
Z([1,24])
Z([[2,'+'],[[2,'+'],[1,'67722db9-93'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z(z[766])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-94'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z([[6],[[7],[3,'$root']],[3,'g59']])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-95'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z([[6],[[7],[3,'$root']],[3,'g60']])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-96'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z([[2,'>'],[[6],[[7],[3,'currentClickGood']],[3,'sold_begin_time']],[1,0]])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-97'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z(z[786])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-98'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z([[6],[[7],[3,'$root']],[3,'g64']])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-99'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z([[6],[[7],[3,'$root']],[3,'g65']])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-100'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'currentClickGood']],[3,'sold_begin_daytime']],[1,0]],[[2,'>'],[[6],[[7],[3,'currentClickGood']],[3,'sold_end_daytime']],[1,0]]])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-101'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z(z[806])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-102'],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z([[6],[[7],[3,'$root']],[3,'g71']])
Z([3,'__i0__'])
Z(z[66])
Z([[6],[[7],[3,'currentClickGood']],[3,'buy_reading_list']])
Z([3,'rela_id'])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-103-'],[[7],[3,'__i0__']]],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-104-'],[[7],[3,'__i0__']]],[1,',']],[1,'67722db9-92']])
Z(z[172])
Z(z[3])
Z(z[636])
Z([3,'popupBuyRead'])
Z(z[244])
Z([3,'67722db9-105'])
Z(z[172])
Z(z[3])
Z([[2,'+'],[[2,'+'],[1,'67722db9-106'],[1,',']],[1,'67722db9-105']])
Z(z[172])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]])
Z([3,'read-item'])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-107'],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-108'],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z([[6],[[7],[3,'$root']],[3,'g72']])
Z([[6],[[7],[3,'$root']],[3,'g73']])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,0]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]]])
Z([3,'font-size:14px;padding:15px 0px;color:#797B8B;white-space:pre-wrap;line-height:50rpx;'])
Z([[6],[[7],[3,'main_refund_info']],[3,'ban_refund']])
Z([3,'refundi'])
Z(z[66])
Z([[6],[[7],[3,'$root']],[3,'l6']])
Z(z[853])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'refund_type']],[1,1]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'refund_type']],[1,1]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'time_type']],[1,'99']]])
Z([3,'_span'])
Z([[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_fixed']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_scale']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'refund_day']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_fixed']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_fixed']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_scale']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_scale']],[1,0]])
Z(z[861])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,1]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]]])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-109'],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-110'],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z([[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,27]]])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-111'],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[1,'67722db9-112'],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z([3,'__i1__'])
Z(z[66])
Z([[7],[3,'buy_reading_list']])
Z(z[820])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-113-'],[[7],[3,'__i1__']]],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z(z[3])
Z(z[768])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67722db9-114-'],[[7],[3,'__i1__']]],[1,',']],[1,'67722db9-106']])
Z(z[172])
Z(z[3])
Z(z[636])
Z([3,'popupshouhuoEdit'])
Z(z[244])
Z([3,'67722db9-115'])
Z(z[172])
Z([[7],[3,'popupshouhuoEditVisible']])
Z([3,'popupBody popup-center'])
Z(z[3])
Z(z[12])
Z(z[41])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'renzhengClose']]]]]]]]])
Z([3,'24'])
Z(z[226])
Z([[2,'+'],[[2,'+'],[1,'67722db9-116'],[1,',']],[1,'67722db9-115']])
Z(z[3])
Z([3,'180rpx'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-117'],[1,',']],[1,'67722db9-115']])
Z(z[172])
Z(z[3])
Z(z[236])
Z([[2,'+'],[[2,'+'],[1,'67722db9-118'],[1,',']],[1,'67722db9-117']])
Z(z[172])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[244])
Z(z[428])
Z([[7],[3,'name_fixed']])
Z(z[244])
Z(z[247])
Z(z[248])
Z(z[249])
Z(z[433])
Z([[2,'+'],[[2,'+'],[1,'67722db9-119'],[1,',']],[1,'67722db9-118']])
Z(z[435])
Z(z[3])
Z([3,'证件号码'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-120'],[1,',']],[1,'67722db9-117']])
Z(z[172])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[244])
Z(z[458])
Z(z[244])
Z([3,'请填写证件号'])
Z(z[248])
Z(z[249])
Z(z[463])
Z([[2,'+'],[[2,'+'],[1,'67722db9-121'],[1,',']],[1,'67722db9-120']])
Z(z[465])
Z(z[3])
Z([1,30])
Z([[2,'+'],[[2,'+'],[1,'67722db9-122'],[1,',']],[1,'67722db9-115']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-123'],[1,',']],[1,'67722db9-122']])
Z(z[172])
Z(z[3])
Z(z[174])
Z([[2,'+'],[[2,'+'],[1,'67722db9-124'],[1,',']],[1,'67722db9-122']])
Z(z[172])
Z(z[3])
Z(z[636])
Z([3,'popupshouhuoPop'])
Z(z[244])
Z([3,'67722db9-125'])
Z(z[172])
Z(z[3])
Z(z[636])
Z([3,'orderCheck'])
Z(z[244])
Z([3,'67722db9-126'])
Z(z[172])
Z([3,'popupDialog'])
Z(z[3])
Z(z[12])
Z(z[41])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'orderCheckClose']]]]]]]]])
Z(z[908])
Z(z[226])
Z([[2,'+'],[[2,'+'],[1,'67722db9-127'],[1,',']],[1,'67722db9-126']])
Z(z[12])
Z([3,'popupButton flex_center'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'readCheck']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[3])
Z([3,'popupIcon'])
Z([3,'#FFF'])
Z([3,'18'])
Z([3,'checkbox'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-128'],[1,',']],[1,'67722db9-126']])
Z(z[3])
Z(z[636])
Z([3,'popupArriveTime'])
Z(z[244])
Z([3,'67722db9-129'])
Z(z[172])
Z(z[3])
Z(z[636])
Z([3,'popupQrcode'])
Z([3,'dialog'])
Z([3,'67722db9-130'])
Z(z[172])
Z(z[3])
Z(z[12])
Z(z[12])
Z([3,'关闭'])
Z([3,'已关注'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'gotoCancel']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'gotoConfirm']]]]]]]]])
Z([1,0])
Z([3,'base'])
Z([3,'扫码关注公众号享贴心服务'])
Z([[2,'+'],[[2,'+'],[1,'67722db9-131'],[1,',']],[1,'67722db9-130']])
Z(z[172])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[12])
Z([[2,'||'],[[6],[[7],[3,'ginfo']],[3,'card_types']],[[4],[[5]]]])
Z(z[636])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'playerDialogClose']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'playerConfirm']]]]]]]],[[4],[[5],[[5],[1,'^update']],[[4],[[5],[[4],[[5],[1,'getPlayerList']]]]]]]]])
Z([3,'playerDialogRef'])
Z([[7],[3,'is_one_player']])
Z([[7],[3,'playerNeed']])
Z([[7],[3,'playerHas']])
Z([[7],[3,'playerTitle']])
Z([[7],[3,'playerShow']])
Z([3,'67722db9-132'])
Z(z[3])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'pageRefresh']]]]]]]]])
Z([[7],[3,'errType']])
Z([[7],[3,'errShow']])
Z([3,'67722db9-133'])
Z(z[3])
Z(z[12])
Z(z[12])
Z(z[636])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^popClose']],[[4],[[5],[[4],[[5],[1,'e10']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'addressConfirm']]]]]]]]])
Z([3,'addressManageRef'])
Z([[2,'?:'],[[7],[3,'wuliuItem']],[[6],[[7],[3,'wuliuItem']],[3,'rela_id']],[1,'-1']])
Z([[7],[3,'isAddressManage']])
Z([3,'67722db9-134'])
Z(z[3])
Z(z[12])
Z(z[12])
Z([[7],[3,'couponInfo']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'couponConfirm']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e11']]]]]]]]])
Z([[7],[3,'couponShow']])
Z([3,'67722db9-135'])
Z(z[3])
Z([3,'request-img-sign'])
Z([3,'67722db9-136'])
Z([[7],[3,'maskLoad']])
Z(z[3])
Z(z[12])
Z(z[12])
Z([[7],[3,'privacyData']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e12']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'e13']]]]]]]]])
Z([[7],[3,'privacyShow']])
Z([3,'67722db9-137'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_1
}
function gz$gwx2_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_2)return __WXML_GLOBAL__.ops_cached.$gwx2_2
__WXML_GLOBAL__.ops_cached.$gwx2_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page_content y data-v-e4d16a0a'])
Z([1,35])
Z([3,'__l'])
Z([3,'data-v-e4d16a0a'])
Z([[7],[3,'navBack']])
Z([[7],[3,'navTitle']])
Z([3,'2552956b-1'])
Z([[7],[3,'currentCity']])
Z([[2,'!'],[[7],[3,'showMore']]])
Z([3,'idx'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'g0']])
Z([[7],[3,'isSearch']])
Z([3,'y data-v-e4d16a0a'])
Z([[2,'+'],[1,'overflow: hidden; background: #FFFFFF; padding: 0 10rpx;'],[[2,'?:'],[[7],[3,'showMore']],[1,'flex: 1;'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g2']],[1,0]])
Z([[7],[3,'showMore']])
Z(z[8])
Z([3,'index'])
Z(z[10])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z(z[20])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'g3']],[1,0]])
Z(z[2])
Z([3,'__e'])
Z(z[26])
Z(z[3])
Z([[6],[[7],[3,'$root']],[3,'a0']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'privacyConfirm']]]]]]]]])
Z([[7],[3,'privacyShow']])
Z([3,'2552956b-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_2);return __WXML_GLOBAL__.ops_cached.$gwx2_2
}
function gz$gwx2_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_3)return __WXML_GLOBAL__.ops_cached.$gwx2_3
__WXML_GLOBAL__.ops_cached.$gwx2_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-3f86748f vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^maskClick']],[[4],[[5],[[4],[[5],[1,'popupClose']]]]]]]]])
Z([3,'couponList'])
Z([1,false])
Z([3,'9d6ec352-1'])
Z([[4],[[5],[1,'default']]])
Z(z[1])
Z([3,'popupContent data-v-3f86748f'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'getMoreList']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z([[2,'!'],[[7],[3,'is_empty']]])
Z([3,'__i0__'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'coupon_id'])
Z([3,'listBox data-v-3f86748f'])
Z([3,'listItem data-v-3f86748f'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'m1']],[1,0]])
Z([3,'info data-v-3f86748f'])
Z([[2,'&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'flags']],[[2,'<<'],[1,1],[1,4]]])
Z([[2,'&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'flags']],[[2,'<<'],[1,1],[1,5]]])
Z([[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'if_get']]])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx2_3);return __WXML_GLOBAL__.ops_cached.$gwx2_3
}
function gz$gwx2_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_4)return __WXML_GLOBAL__.ops_cached.$gwx2_4
__WXML_GLOBAL__.ops_cached.$gwx2_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-68b82ede'])
Z([[2,'>'],[[6],[[7],[3,'ginfo']],[3,'goods_id']],[1,0]])
Z([3,'page data-v-68b82ede'])
Z([3,'__e'])
Z([3,'nav-box data-v-68b82ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'pageBack']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'bound_top']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'bound_height']],[1,'px']]],[1,';']]])
Z([3,'__l'])
Z(z[0])
Z([3,'#000000'])
Z([3,'24'])
Z([3,'back'])
Z([3,'ae4caad6-1'])
Z([3,'page-content data-v-68b82ede'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,1]])
Z(z[7])
Z([3,'swiperSlider data-v-68b82ede'])
Z([[7],[3,'picCurrent']])
Z([[6],[[7],[3,'ginfo']],[3,'pic_list']])
Z([3,'ae4caad6-2'])
Z([3,'title-box data-v-68b82ede'])
Z([[2,'&&'],[[7],[3,'isGroupBuy']],[[2,'!'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'status']],[1,2]],[[2,'<='],[[6],[[7],[3,'ginfo']],[3,'num_total']],[1,0]]],[[7],[3,'is_use_time']]]]])
Z([3,'price-box data-v-68b82ede'])
Z([3,'price data-v-68b82ede'])
Z([[2,'!='],[[6],[[7],[3,'ginfo']],[3,'suggest_price_min']],[[6],[[7],[3,'ginfo']],[3,'suggest_price_max']]])
Z(z[24])
Z([[6],[[7],[3,'$root']],[3,'m3']])
Z(z[7])
Z(z[3])
Z([3,'data-v-68b82ede vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^timeDownEnd']],[[4],[[5],[[4],[[5],[1,'onTimeDownStartGroup']]]]]]]]])
Z([3,'countdownGroupStart'])
Z([[6],[[7],[3,'$root']],[3,'g1']])
Z([3,'ae4caad6-3'])
Z(z[7])
Z(z[3])
Z(z[29])
Z([[4],[[5],[[4],[[5],[[5],[1,'^timeDownEnd']],[[4],[[5],[[4],[[5],[1,'onTimeDownEndGroup']]]]]]]]])
Z([3,'countdownGroup'])
Z([[6],[[7],[3,'$root']],[3,'g2']])
Z([3,'ae4caad6-4'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'flashRuleInfo']],[[6],[[7],[3,'flashRuleInfo']],[3,'rule_id']]],[[2,'!'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'status']],[1,2]],[[2,'<='],[[6],[[7],[3,'ginfo']],[3,'num_total']],[1,0]]],[[7],[3,'is_use_time']]]]])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[24])
Z([[6],[[7],[3,'$root']],[3,'m8']])
Z(z[7])
Z(z[3])
Z(z[29])
Z([[4],[[5],[[4],[[5],[[5],[1,'^timeDownEnd']],[[4],[[5],[[4],[[5],[1,'onTimeDownStartFlash']]]]]]]]])
Z([3,'countdownFlashStart'])
Z([[6],[[7],[3,'$root']],[3,'g3']])
Z([3,'ae4caad6-5'])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'flashRuleInfo']],[3,'type']],[1,'2']])
Z(z[7])
Z(z[3])
Z(z[29])
Z([[4],[[5],[[4],[[5],[[5],[1,'^timeDownEnd']],[[4],[[5],[[4],[[5],[1,'onTimeDownEndFlash']]]]]]]]])
Z([3,'countdownFlashEnd'])
Z([[6],[[7],[3,'$root']],[3,'g4']])
Z([3,'ae4caad6-6'])
Z(z[22])
Z(z[7])
Z(z[0])
Z([1,true])
Z([3,'display:flex;align-items:center;'])
Z([3,'ae4caad6-7'])
Z([[4],[[5],[1,'default']]])
Z(z[23])
Z(z[24])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'m10']],[[6],[[7],[3,'$root']],[3,'m11']]])
Z([[2,'>'],[[7],[3,'discount']],[1,0]])
Z([[7],[3,'showQiangGou']])
Z(z[74])
Z(z[7])
Z(z[3])
Z(z[29])
Z([[4],[[5],[[4],[[5],[[5],[1,'^timeDownEnd']],[[4],[[5],[[4],[[5],[1,'onTimeDownEndQiangGou']]]]]]]]])
Z([3,'countdown'])
Z([[6],[[7],[3,'$root']],[3,'g5']])
Z([3,'ae4caad6-8'])
Z([3,'pall15 data-v-68b82ede'])
Z([3,'goods-title-box data-v-68b82ede'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[1,'border-radius:20rpx;'],[1,'']])
Z(z[7])
Z(z[0])
Z([1,24])
Z([[6],[[7],[3,'ginfo']],[3,'goods_rebate_info']])
Z([[7],[3,'mallRebateMainSwicth']])
Z([3,'20rpx 0rpx'])
Z([[2,'?:'],[[6],[[7],[3,'ginfo']],[3,'goods_rebate_info']],[[6],[[6],[[7],[3,'ginfo']],[3,'goods_rebate_info']],[3,'rebate_money']],[1,'']])
Z([3,'ae4caad6-9'])
Z([[6],[[7],[3,'$root']],[3,'g6']])
Z([3,'goods-buy data-v-68b82ede'])
Z([[2,'?:'],[[6],[[7],[3,'$root']],[3,'g7']],[1,'padding-top: 20rpx;border-top: 2rpx solid #F2F3F9;'],[1,'']])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'ginfo']],[3,'pro_sold']],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'goods_sales']]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'pro_num']],[1,'充足']],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'goods_stock']]])
Z([[6],[[7],[3,'ginfo']],[3,'area_info']])
Z([[6],[[7],[3,'$root']],[3,'g8']])
Z([[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]])
Z([3,'shiwu data-v-68b82ede'])
Z([3,'height:100%;'])
Z([[6],[[7],[3,'$root']],[3,'g9']])
Z(z[3])
Z([3,'shiwu_top data-v-68b82ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'show_report']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'goods_id']]]]]]]]]]])
Z([3,'align-items:flex-start;'])
Z(z[0])
Z([3,'display:flex;'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'previewReportList']])
Z([[6],[[7],[3,'item']],[3,'backgroundURL']])
Z([[7],[3,'has_more']])
Z([[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'|'],[[2,'<<'],[1,1],[1,8]],[[2,'<<'],[1,1],[1,9]]]])
Z(z[3])
Z(z[107])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'show_popup']],[[4],[[5],[1,'shiwuInfo']]]]]]]]]]])
Z(z[0])
Z([[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,8]]])
Z([[2,'!='],[[6],[[7],[3,'ginfo']],[3,'fahuo_time_limit']],[1,0]])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,8]]],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,9]]]])
Z([[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,9]]])
Z([[6],[[7],[3,'$root']],[3,'g10']])
Z([[2,'>'],[[6],[[7],[3,'ginfo']],[3,'open_flags2']],[1,1]])
Z(z[3])
Z(z[107])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'show_popup']],[[4],[[5],[1,'bzfw']]]]]]]]]]])
Z(z[112])
Z(z[113])
Z([[7],[3,'bzfw_list']])
Z([3,'spec_id'])
Z([[6],[[7],[3,'item']],[3,'show']])
Z([[7],[3,'point_show']])
Z([[6],[[7],[3,'$root']],[3,'g11']])
Z(z[112])
Z(z[113])
Z([[6],[[7],[3,'ginfo']],[3,'salePoint']])
Z(z[112])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'$root']],[3,'g12']])
Z([3,'goods-refund data-v-68b82ede'])
Z([[6],[[7],[3,'$root']],[3,'g13']])
Z([[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,1]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,3]]],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,8]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,2]]],[[2,'>'],[[6],[[7],[3,'ginfo']],[3,'used_week']],[1,0]]],[[2,'<'],[[6],[[7],[3,'ginfo']],[3,'disable_week_days']],[1,127]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,6]]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g15']],[1,0]])
Z([3,'mt15 buy-read data-v-68b82ede'])
Z(z[112])
Z(z[113])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[112])
Z([3,'infoItem data-v-68b82ede'])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'phone']],[[6],[[7],[3,'ginfo']],[3,'phone']]])
Z(z[3])
Z([3,'row mt10 data-v-68b82ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'item',[[6],[[7],[3,'item']],[3,'$orig']]])
Z([3,'address data-v-68b82ede'])
Z([[6],[[7],[3,'user']],[3,'latitude']])
Z(z[162])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g17']],[1,1]])
Z(z[3])
Z([3,'x jcenter acenter data-v-68b82ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeShowShopList']],[[4],[[5],[1,1]]]]]]]]]]])
Z([3,'font-size:24rpx;color:#797B8B;margin-top:10rpx;line-height:normal;'])
Z(z[7])
Z(z[0])
Z([3,'#797B8B'])
Z([3,'12'])
Z([3,'bottom'])
Z([3,'ae4caad6-10'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,2]],[[7],[3,'roomInfo']]])
Z([3,'mt15 data-v-68b82ede'])
Z([[7],[3,'showPeitao']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g18']],[1,0]])
Z(z[3])
Z([3,'x jcenter acenter mt15 data-v-68b82ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'changeShowPeitao']]]]]]]]])
Z([3,'font-size:28rpx;color:#797B8B;line-height:normal;'])
Z(z[7])
Z(z[0])
Z(z[171])
Z(z[172])
Z([3,'margin-left:4rpx;'])
Z([[2,'?:'],[[7],[3,'showPeitao']],[1,'top'],[1,'bottom']])
Z([3,'ae4caad6-11'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g19']],[1,0]])
Z([[6],[[7],[3,'$root']],[3,'g20']])
Z(z[112])
Z(z[113])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z(z[112])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z(z[66])
Z(z[7])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'g22']])
Z([3,'font-size: 22rpx'])
Z([[2,'+'],[1,'ae4caad6-12-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'$root']],[3,'g23']])
Z([3,'buy-card data-v-68b82ede'])
Z([[6],[[7],[3,'ginfo']],[3,'content']])
Z([3,'buy-read-card data-v-68b82ede'])
Z([[2,'?:'],[[7],[3,'ginfoHtmlReadShow']],[1,''],[1,'overflow: hidden;']])
Z([[7],[3,'showGinfoHtmlReadBtn']])
Z(z[7])
Z(z[0])
Z(z[205])
Z(z[66])
Z([3,'ae4caad6-13'])
Z(z[208])
Z([[6],[[7],[3,'$root']],[3,'g24']])
Z(z[206])
Z(z[205])
Z([[7],[3,'buyReadShow']])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,12]]])
Z([[6],[[7],[3,'$root']],[3,'g25']])
Z([[6],[[7],[3,'$root']],[3,'g26']])
Z([[6],[[7],[3,'$root']],[3,'g28']])
Z([3,'content data-v-68b82ede'])
Z([[6],[[7],[3,'main_refund_info']],[3,'ban_refund']])
Z([3,'refundi'])
Z(z[113])
Z([[6],[[7],[3,'$root']],[3,'l2']])
Z(z[225])
Z(z[0])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'refund_type']],[1,1]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'refund_type']],[1,1]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'time_type']],[1,'99']]])
Z([3,'_span data-v-68b82ede'])
Z([[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_fixed']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_scale']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'refund_day']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_fixed']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_fixed']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_scale']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'free_scale']],[1,0]])
Z(z[234])
Z([[2,'&&'],[[2,'&'],[[6],[[7],[3,'ginfo']],[3,'tag_flags']],[[2,'<<'],[1,1],[1,1]]],[[2,'!'],[[2,'=='],[[6],[[7],[3,'ginfo']],[3,'goods_type']],[1,5]]]])
Z([[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'<<'],[1,1],[1,27]]])
Z(z[7])
Z(z[0])
Z(z[66])
Z(z[66])
Z([[7],[3,'foot_fixed']])
Z([3,'ae4caad6-14'])
Z([[7],[3,'is_sold_time']])
Z(z[7])
Z(z[29])
Z([3,'shiwuInfo'])
Z([1,false])
Z([3,'ae4caad6-15'])
Z(z[69])
Z([[7],[3,'shiwuInfoVisible']])
Z([3,'popup-buy shiwu-info data-v-68b82ede'])
Z(z[7])
Z(z[3])
Z(z[0])
Z(z[171])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'close_popup']],[[4],[[5],[1,'shiwuInfo']]]]]]]]]]])
Z(z[10])
Z([3,'close'])
Z([[2,'+'],[[2,'+'],[1,'ae4caad6-16'],[1,',']],[1,'ae4caad6-15']])
Z(z[122])
Z([[2,'&'],[[6],[[7],[3,'ginfo']],[3,'open_flags']],[[2,'&'],[[2,'<<'],[1,1],[1,8]],[[2,'<<'],[1,1],[1,9]]]])
Z(z[125])
Z(z[0])
Z([3,'padding-left:10px;'])
Z([[2,'!='],[[6],[[7],[3,'ginfo']],[3,'ziti_list']],[1,undefined]])
Z(z[269])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'ginfo']],[3,'ziti_list']],[1,undefined]],[1,false]])
Z(z[7])
Z(z[29])
Z([3,'popupShopList'])
Z(z[66])
Z([3,'ae4caad6-17'])
Z(z[69])
Z([[7],[3,'popupShopListVisible']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g36']],[1,0]])
Z(z[112])
Z(z[113])
Z([[6],[[7],[3,'$root']],[3,'l3']])
Z(z[112])
Z(z[155])
Z(z[156])
Z(z[3])
Z(z[158])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'mapClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'ginfo.shop_list']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z(z[161])
Z(z[162])
Z(z[162])
Z(z[7])
Z(z[29])
Z([3,'groupRuler'])
Z(z[251])
Z([3,'ae4caad6-18'])
Z(z[69])
Z([[7],[3,'isGroupBuy']])
Z([3,'group-ruler-popup data-v-68b82ede'])
Z(z[7])
Z(z[3])
Z(z[0])
Z(z[171])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'close_popup']],[[4],[[5],[1,'groupRuler']]]]]]]]]]])
Z(z[10])
Z(z[262])
Z([[2,'+'],[[2,'+'],[1,'ae4caad6-19'],[1,',']],[1,'ae4caad6-18']])
Z(z[66])
Z(z[7])
Z(z[29])
Z([3,'countdownGroupPopup'])
Z([[6],[[7],[3,'$root']],[3,'g38']])
Z([[2,'+'],[[2,'+'],[1,'ae4caad6-20'],[1,',']],[1,'ae4caad6-18']])
Z(z[7])
Z(z[29])
Z([3,'groupList'])
Z(z[251])
Z([3,'ae4caad6-21'])
Z(z[69])
Z(z[298])
Z(z[255])
Z(z[7])
Z(z[3])
Z(z[0])
Z(z[171])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'close_popup']],[[4],[[5],[1,'groupList']]]]]]]]]]])
Z(z[10])
Z(z[262])
Z([[2,'+'],[[2,'+'],[1,'ae4caad6-22'],[1,',']],[1,'ae4caad6-21']])
Z(z[112])
Z(z[113])
Z([[6],[[7],[3,'$root']],[3,'l4']])
Z(z[112])
Z(z[66])
Z(z[7])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'g40']])
Z(z[201])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'ae4caad6-23-'],[[7],[3,'index']]],[1,',']],[1,'ae4caad6-21']])
Z(z[7])
Z(z[3])
Z(z[3])
Z(z[0])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e9']]]]]]]],[[4],[[5],[[5],[1,'^addSpecCart']],[[4],[[5],[[4],[[5],[1,'getCartNum']]]]]]]]])
Z([[7],[3,'ginfo']])
Z([[7],[3,'specShow']])
Z([3,'ae4caad6-24'])
Z(z[7])
Z(z[29])
Z([3,'bzfw'])
Z(z[251])
Z([3,'ae4caad6-25'])
Z(z[69])
Z([[7],[3,'bzfwVisible']])
Z(z[255])
Z(z[7])
Z(z[3])
Z(z[0])
Z(z[171])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'close_popup']],[[4],[[5],[1,'bzfw']]]]]]]]]]])
Z(z[10])
Z(z[262])
Z([[2,'+'],[[2,'+'],[1,'ae4caad6-26'],[1,',']],[1,'ae4caad6-25']])
Z(z[112])
Z(z[113])
Z(z[133])
Z(z[112])
Z(z[135])
Z(z[7])
Z(z[29])
Z([3,'rebateList'])
Z(z[251])
Z([3,'ae4caad6-27'])
Z(z[69])
Z([[7],[3,'rebateListVisible']])
Z([3,'__i2__'])
Z(z[113])
Z([[6],[[7],[3,'$root']],[3,'l5']])
Z([3,'rela_id'])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'sku_show']])
Z([3,'table-cell data-v-68b82ede'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'m20']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'m22']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'m23']],[1,0]])
Z(z[3])
Z([3,'close-btn data-v-68b82ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'close_popup']],[[4],[[5],[1,'rebateList']]]]]]]]]]])
Z(z[7])
Z(z[0])
Z([3,'#d6d7dc'])
Z(z[10])
Z([3,'closeempty'])
Z([[2,'+'],[[2,'+'],[1,'ae4caad6-28'],[1,',']],[1,'ae4caad6-27']])
Z(z[7])
Z(z[29])
Z([3,'popupQrcode'])
Z([3,'dialog'])
Z([3,'ae4caad6-29'])
Z(z[69])
Z(z[7])
Z(z[3])
Z(z[3])
Z([3,'关闭'])
Z(z[0])
Z([3,'已关注'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'gotoCancel']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'gotoConfirm']]]]]]]]])
Z([1,0])
Z([3,'base'])
Z([3,'扫码关注公众号享贴心服务'])
Z([[2,'+'],[[2,'+'],[1,'ae4caad6-30'],[1,',']],[1,'ae4caad6-29']])
Z(z[69])
Z([3,'top-box data-v-68b82ede'])
Z([[2,'+'],[[2,'+'],[1,'bottom:'],[[2,'+'],[[2,'+'],[1,95],[[7],[3,'app_bottom']]],[1,'px']]],[1,';']])
Z([[7],[3,'topShow']])
Z(z[102])
Z(z[3])
Z([3,'top-item data-v-68b82ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goCart']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'position:relative;'])
Z([[2,'>'],[[7],[3,'cartNum']],[1,0]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[[2,'!'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'open_customer']]]]])
Z(z[7])
Z(z[3])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'pageRefresh']]]]]]]]])
Z([[7],[3,'errType']])
Z([[7],[3,'errShow']])
Z([3,'ae4caad6-31'])
Z(z[7])
Z(z[29])
Z([3,'tnciShare'])
Z(z[345])
Z([3,'pages/goods/infoa'])
Z([3,'ae4caad6-32'])
Z(z[7])
Z(z[3])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e10']]]]]]]]])
Z([[7],[3,'goods_id']])
Z([[7],[3,'couponShow']])
Z([3,'ae4caad6-33'])
Z(z[7])
Z(z[29])
Z([3,'closingNoticePopupBox'])
Z([3,'ae4caad6-34'])
Z(z[7])
Z(z[3])
Z(z[3])
Z(z[0])
Z([[7],[3,'privacyData']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e11']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'privacyConfirm']]]]]]]]])
Z([[7],[3,'privacyShow']])
Z([3,'ae4caad6-35'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_4);return __WXML_GLOBAL__.ops_cached.$gwx2_4
}
function gz$gwx2_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_5)return __WXML_GLOBAL__.ops_cached.$gwx2_5
__WXML_GLOBAL__.ops_cached.$gwx2_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page_content y data-v-636e40f7'])
Z([[7],[3,'isSearch']])
Z([3,'y data-v-636e40f7'])
Z([[2,'+'],[1,'overflow: hidden; background: #FFFFFF; padding: 0 10rpx;'],[[2,'?:'],[[7],[3,'showMore']],[1,'flex: 1;'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,0]])
Z([[7],[3,'showMore']])
Z([[2,'!'],[[7],[3,'showMore']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_5);return __WXML_GLOBAL__.ops_cached.$gwx2_5
}
function gz$gwx2_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_6)return __WXML_GLOBAL__.ops_cached.$gwx2_6
__WXML_GLOBAL__.ops_cached.$gwx2_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,32])
Z([3,'__l'])
Z([1,true])
Z([3,'选座'])
Z([3,'0bd04ce1-1'])
Z(z[1])
Z([3,'__e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'pageRefresh']]]]]]]]])
Z([[7],[3,'errType']])
Z([[7],[3,'errShow']])
Z([3,'0bd04ce1-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_6);return __WXML_GLOBAL__.ops_cached.$gwx2_6
}
function gz$gwx2_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_7)return __WXML_GLOBAL__.ops_cached.$gwx2_7
__WXML_GLOBAL__.ops_cached.$gwx2_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page data-v-f670747e'])
Z([[2,'!'],[[7],[3,'link']]])
Z([3,'__e'])
Z([3,'nav-box data-v-f670747e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'pageBack']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'bound_top']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'bound_height']],[1,'px']]],[1,';']]])
Z([3,'__l'])
Z([3,'data-v-f670747e'])
Z([3,'#000000'])
Z([3,'24'])
Z([3,'back'])
Z([3,'14317365-1'])
Z(z[6])
Z([3,'data-v-f670747e vue-ref'])
Z([3,'imgPopup'])
Z([1,false])
Z([3,'14317365-2'])
Z([[4],[[5],[1,'default']]])
Z([[7],[3,'link']])
Z(z[6])
Z(z[2])
Z(z[7])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'pageRefresh']]]]]]]]])
Z([[7],[3,'errType']])
Z([[7],[3,'errShow']])
Z([3,'14317365-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_7);return __WXML_GLOBAL__.ops_cached.$gwx2_7
}
function gz$gwx2_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_8)return __WXML_GLOBAL__.ops_cached.$gwx2_8
__WXML_GLOBAL__.ops_cached.$gwx2_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page data-v-394492a1'])
Z([3,'page_content data-v-394492a1'])
Z([1,38])
Z([3,'__l'])
Z([3,'data-v-394492a1'])
Z([[7],[3,'navBack']])
Z([[7],[3,'navTitle']])
Z([3,'21637af6-1'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'mall_conf']],[[6],[[7],[3,'mall_conf']],[3,'conf_info']]],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']]],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'search_module_location']]])
Z([3,'scrollContent data-v-394492a1'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'searchForm']],[3,'cate_id']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchForm']],[3,'cate_id']]],[[7],[3,'mall_conf']]],[[6],[[7],[3,'mall_conf']],[3,'conf_info']]],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']]],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'search_module_location']]])
Z([1,false])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchForm']],[3,'cate_id']]],[[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'mall_conf']],[[6],[[7],[3,'mall_conf']],[3,'conf_info']]],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']]],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'search_module_location']]]]])
Z([3,'__e'])
Z([3,'sv data-v-394492a1'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'searchGoodsMore']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[2,'+'],[1,'calc('],[[7],[3,'scrollHeight']]],[1,' - 80rpx)']]],[1,';']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[19])
Z(z[14])
Z([3,'list-box data-v-394492a1'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'buy']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goodList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[1,'list-item']],[1,'data-v-394492a1']],[[2,'?:'],[[2,'=='],[[7],[3,'show_column']],[1,'1']],[1,'flex_between'],[1,'']]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'flash_rule_info']],[[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'flash_rule_info']],[3,'status_n']],[1,'进行中']]])
Z([3,'item-right-bottom data-v-394492a1'])
Z(z[3])
Z(z[4])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_rebate_info']])
Z([[7],[3,'mallRebateMainSwicth']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_rebate_info']],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_rebate_info']],[3,'rebate_money']],[1,'']])
Z([[2,'+'],[1,'21637af6-2-'],[[7],[3,'index']]])
Z([3,'buyBox flex_center data-v-394492a1'])
Z([[6],[[7],[3,'item']],[3,'m0']])
Z([[6],[[7],[3,'item']],[3,'m1']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'area_info']])
Z(z[27])
Z([[2,'!='],[[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'flash_rule_info']],[3,'goods_list']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_id']]],[3,'min_flash_money']],[[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'flash_rule_info']],[3,'goods_list']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_id']]],[3,'max_flash_money']]])
Z([3,'priceBox data-v-394492a1'])
Z([[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'suggest_price_min']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'suggest_price_max']]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'m5']],[[6],[[7],[3,'item']],[3,'m6']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'discount']],[1,0]])
Z(z[12])
Z([3,'buyBox flex_center_between data-v-394492a1'])
Z(z[4])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'pro_sold']],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'goods_sales']]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'pro_num']],[1,'充足']],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'goods_stock']]])
Z(z[38])
Z([3,'rgba(0, 0, 0, 0)'])
Z(z[3])
Z([3,'data-v-394492a1 vue-ref'])
Z([3,'popupShopList'])
Z(z[12])
Z([3,'21637af6-3'])
Z([[4],[[5],[1,'default']]])
Z([[7],[3,'popupShopListVisible']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z(z[51])
Z(z[3])
Z(z[53])
Z([3,'popupAreaList'])
Z(z[12])
Z([3,'21637af6-4'])
Z(z[57])
Z([[7],[3,'popupAreaListVisible']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'system']],[1,'mp-xhs']],[[6],[[7],[3,'mall_conf']],[3,'conf_info']]],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']]],[[2,'!'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'open_customer']]]]])
Z([[7],[3,'isIndex']])
Z(z[3])
Z(z[4])
Z([3,'21637af6-5'])
Z(z[3])
Z(z[14])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'pageRefresh']]]]]]]]])
Z([[7],[3,'errType']])
Z([[7],[3,'errShow']])
Z([3,'21637af6-6'])
Z(z[3])
Z(z[53])
Z([3,'closingNoticePopupBox'])
Z([3,'21637af6-7'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_8);return __WXML_GLOBAL__.ops_cached.$gwx2_8
}
function gz$gwx2_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_9)return __WXML_GLOBAL__.ops_cached.$gwx2_9
__WXML_GLOBAL__.ops_cached.$gwx2_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content data-v-d7bbf826'])
Z([1,35])
Z([3,'__l'])
Z([3,'data-v-d7bbf826'])
Z([1,false])
Z([[7],[3,'navTitle']])
Z([3,'1fc20a8e-1'])
Z(z[2])
Z([3,'__e'])
Z([3,'data-v-d7bbf826 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'changeDate']]]]]]]]])
Z([3,'mstatucalendar'])
Z([[7],[3,'firstDay']])
Z([3,'1fc20a8e-2'])
Z(z[8])
Z(z[8])
Z([3,'sv data-v-d7bbf826'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'searchListMore']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,100])
Z([[7],[3,'topItem']])
Z([1,true])
Z([3,'true'])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'scrollHeight']],[1,'px']]],[1,';']])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[24])
Z(z[8])
Z([3,'list-box data-v-d7bbf826'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'dataList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([3,'memberBuyInfo y data-v-d7bbf826'])
Z(z[2])
Z(z[3])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_rebate_info']])
Z([[7],[3,'mallRebateMainSwicth']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_rebate_info']],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'goods_rebate_info']],[3,'rebate_money']],[1,'']])
Z([[2,'+'],[1,'1fc20a8e-3-'],[[7],[3,'index']]])
Z([3,'buyBox data-v-d7bbf826'])
Z([3,'x data-v-d7bbf826'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'pro_sold']],[[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'goods_sales']]])
Z([[6],[[6],[[6],[[7],[3,'mall_conf']],[3,'conf_info']],[3,'switch_info']],[3,'goods_stock']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'area_info']])
Z([3,'priceBox data-v-d7bbf826'])
Z([[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'suggest_price_min']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'suggest_price_max']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'market_price_min']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'suggest_price_min']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'discount']],[1,0]])
Z([[7],[3,'isIndex']])
Z(z[2])
Z(z[3])
Z([[7],[3,'menuData']])
Z([3,'1fc20a8e-4'])
Z(z[2])
Z(z[8])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'pageRefresh']]]]]]]]])
Z([[7],[3,'errType']])
Z([[7],[3,'errShow']])
Z([3,'1fc20a8e-5'])
Z(z[2])
Z(z[9])
Z([3,'closingNoticePopupBox'])
Z([3,'1fc20a8e-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_9);return __WXML_GLOBAL__.ops_cached.$gwx2_9
}
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/goods/buya.wxml','./pages/goods/cityList.wxml','./pages/goods/components/good-coupon.wxml','./pages/goods/infoa.wxml','./pages/goods/internationalCodeList.wxml','./pages/goods/linka.wxml','./pages/goods/linkafile.wxml','./pages/goods/lista.wxml','./pages/goods/schedulingLista.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',1,e,s,gg)
var fE=_mz(z,'navbar',['addtop',2,'bind:__l',1,'isback',2,'name',3,'vueId',4],[],e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',7,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,8,e,s,gg)){hG.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',9,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,10,e,s,gg)){oP.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',11,e,s,gg)
var hU=_mz(z,'view',['bindtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,15,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,16,e,s,gg)){cT.wxVkey=1
var cW=_mz(z,'view',['bindtap',17,'class',1,'data-event-opts',2],[],e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,20,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(cT,cW)
}
cT.wxXCkey=1
_(oP,fS)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,21,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(bO,oR)
if(_oz(z,22,e,s,gg)){oR.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
_(hG,bO)
}
var oH=_v()
_(cF,oH)
if(_oz(z,23,e,s,gg)){oH.wxVkey=1
}
var lY=_n('view')
_rz(z,lY,'class',24,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,25,e,s,gg)){aZ.wxVkey=1
var o6=_n('view')
_rz(z,o6,'style',26,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,27,e,s,gg)){f7.wxVkey=1
var h9=_n('view')
_rz(z,h9,'style',28,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,29,e,s,gg)){o0.wxVkey=1
var aDB=_v()
_(o0,aDB)
if(_oz(z,30,e,s,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,31,e,s,gg)){cAB.wxVkey=1
var tEB=_v()
_(cAB,tEB)
if(_oz(z,32,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
var oBB=_v()
_(h9,oBB)
if(_oz(z,33,e,s,gg)){oBB.wxVkey=1
var eFB=_v()
_(oBB,eFB)
if(_oz(z,34,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
}
var lCB=_v()
_(h9,lCB)
if(_oz(z,35,e,s,gg)){lCB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
_(f7,h9)
}
var c8=_v()
_(o6,c8)
if(_oz(z,36,e,s,gg)){c8.wxVkey=1
var bGB=_mz(z,'view',['bindtap',37,'data-event-opts',1,'style',2],[],e,s,gg)
var oHB=_mz(z,'uni-icons',['bind:__l',40,'color',1,'size',2,'type',3,'vueId',4],[],e,s,gg)
_(bGB,oHB)
_(c8,bGB)
}
f7.wxXCkey=1
c8.wxXCkey=1
c8.wxXCkey=3
_(aZ,o6)
}
var t1=_v()
_(lY,t1)
if(_oz(z,45,e,s,gg)){t1.wxVkey=1
var xIB=_v()
_(t1,xIB)
if(_oz(z,46,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
}
var e2=_v()
_(lY,e2)
if(_oz(z,47,e,s,gg)){e2.wxVkey=1
var oJB=_mz(z,'buy-calendar',['bind:__l',48,'bind:change',1,'bind:roomChange',2,'bind:update',3,'buyForm',4,'data-event-opts',5,'dayrange',6,'forcedDisplay',7,'ginfo',8,'mall_conf',9,'moinfo',10,'vueId',11],[],e,s,gg)
_(e2,oJB)
}
var b3=_v()
_(lY,b3)
if(_oz(z,60,e,s,gg)){b3.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',61,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',62,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,63,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,64,e,s,gg)){cOB.wxVkey=1
var lQB=_v()
_(cOB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
if(_oz(z,69,eTB,tSB,gg)){xWB.wxVkey=1
var oXB=_n('view')
_rz(z,oXB,'class',70,eTB,tSB,gg)
var cZB=_mz(z,'uni-icons',['bind:__l',71,'color',1,'size',2,'type',3,'vueId',4],[],eTB,tSB,gg)
_(oXB,cZB)
var h1B=_n('view')
_rz(z,h1B,'class',76,eTB,tSB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,77,eTB,tSB,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,78,eTB,tSB,gg)){c3B.wxVkey=1
var o4B=_mz(z,'view',['catchtap',79,'class',1,'data-event-opts',2],[],eTB,tSB,gg)
var l5B=_mz(z,'uni-icons',['bind:__l',82,'color',1,'size',2,'type',3,'vueId',4],[],eTB,tSB,gg)
_(o4B,l5B)
_(c3B,o4B)
}
o2B.wxXCkey=1
c3B.wxXCkey=1
c3B.wxXCkey=3
_(oXB,h1B)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,87,eTB,tSB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
_(xWB,oXB)
}
xWB.wxXCkey=1
xWB.wxXCkey=3
return bUB
}
lQB.wxXCkey=4
_2z(z,67,aRB,e,s,gg,lQB,'item','k','k')
}
var oPB=_v()
_(hMB,oPB)
if(_oz(z,88,e,s,gg)){oPB.wxVkey=1
var a6B=_mz(z,'view',['bindtap',89,'class',1,'data-event-opts',2],[],e,s,gg)
var t7B=_mz(z,'uni-icons',['bind:__l',92,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(a6B,t7B)
_(oPB,a6B)
}
oNB.wxXCkey=1
cOB.wxXCkey=1
cOB.wxXCkey=3
oPB.wxXCkey=1
oPB.wxXCkey=3
_(fKB,hMB)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,98,e,s,gg)){cLB.wxVkey=1
var e8B=_n('view')
_rz(z,e8B,'class',99,e,s,gg)
var o0B=_v()
_(e8B,o0B)
var xAC=function(fCC,oBC,cDC,gg){
var oFC=_v()
_(cDC,oFC)
if(_oz(z,104,fCC,oBC,gg)){oFC.wxVkey=1
var cGC=_mz(z,'view',['bindtap',105,'class',1,'data-event-opts',2],[],fCC,oBC,gg)
var lIC=_mz(z,'uni-icons',['bind:__l',108,'color',1,'size',2,'type',3,'vueId',4],[],fCC,oBC,gg)
_(cGC,lIC)
var aJC=_n('view')
_rz(z,aJC,'class',113,fCC,oBC,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,114,fCC,oBC,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(aJC,eLC)
if(_oz(z,115,fCC,oBC,gg)){eLC.wxVkey=1
var bMC=_mz(z,'view',['catchtap',116,'class',1,'data-event-opts',2],[],fCC,oBC,gg)
var oNC=_mz(z,'uni-icons',['bind:__l',119,'color',1,'size',2,'type',3,'vueId',4],[],fCC,oBC,gg)
_(bMC,oNC)
_(eLC,bMC)
}
tKC.wxXCkey=1
eLC.wxXCkey=1
eLC.wxXCkey=3
_(cGC,aJC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,124,fCC,oBC,gg)){oHC.wxVkey=1
}
oHC.wxXCkey=1
_(oFC,cGC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
return cDC
}
o0B.wxXCkey=4
_2z(z,102,xAC,e,s,gg,o0B,'item','k','k')
var b9B=_v()
_(e8B,b9B)
if(_oz(z,125,e,s,gg)){b9B.wxVkey=1
var xOC=_mz(z,'view',['bindtap',126,'class',1,'data-event-opts',2],[],e,s,gg)
var oPC=_mz(z,'uni-icons',['bind:__l',129,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(xOC,oPC)
_(b9B,xOC)
}
b9B.wxXCkey=1
b9B.wxXCkey=3
_(cLB,e8B)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
_(b3,fKB)
}
var fQC=_v()
_(lY,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_v()
_(cUC,lWC)
if(_oz(z,139,oTC,hSC,gg)){lWC.wxVkey=1
var aXC=_v()
_(lWC,aXC)
var tYC=function(b1C,eZC,o2C,gg){
var o4C=_mz(z,'view',['bindtap',144,'class',1,'data-event-opts',2],[],b1C,eZC,gg)
var f5C=_n('view')
_rz(z,f5C,'class',147,b1C,eZC,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,148,b1C,eZC,gg)){c6C.wxVkey=1
}
else{c6C.wxVkey=2
var h7C=_v()
_(c6C,h7C)
if(_oz(z,149,b1C,eZC,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
}
c6C.wxXCkey=1
_(o4C,f5C)
_(o2C,o4C)
return o2C
}
aXC.wxXCkey=2
_2z(z,142,tYC,oTC,hSC,gg,aXC,'item','i','i')
}
lWC.wxXCkey=1
return cUC
}
fQC.wxXCkey=2
_2z(z,137,cRC,e,s,gg,fQC,'s','index','spec_id')
var o4=_v()
_(lY,o4)
if(_oz(z,150,e,s,gg)){o4.wxVkey=1
var o8C=_n('view')
_rz(z,o8C,'class',151,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,152,e,s,gg)){c9C.wxVkey=1
var o0C=_v()
_(c9C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_v()
_(eDD,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_mz(z,'view',['bindtap',161,'class',1,'data-event-opts',2],[],fID,oHD,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,164,fID,oHD,gg)){cMD.wxVkey=1
}
var oND=_n('view')
_rz(z,oND,'class',165,fID,oHD,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,166,fID,oHD,gg)){lOD.wxVkey=1
}
else{lOD.wxVkey=2
var aPD=_v()
_(lOD,aPD)
if(_oz(z,167,fID,oHD,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
}
lOD.wxXCkey=1
_(oLD,oND)
cMD.wxXCkey=1
_(cJD,oLD)
return cJD
}
oFD.wxXCkey=2
_2z(z,159,xGD,tCD,aBD,gg,oFD,'item','i','id')
return eDD
}
o0C.wxXCkey=2
_2z(z,155,lAD,e,s,gg,o0C,'s','index','spot_id')
}
else{c9C.wxVkey=2
}
c9C.wxXCkey=1
_(o4,o8C)
}
var x5=_v()
_(lY,x5)
if(_oz(z,168,e,s,gg)){x5.wxVkey=1
var tQD=_v()
_(x5,tQD)
if(_oz(z,169,e,s,gg)){tQD.wxVkey=1
var eRD=_mz(z,'uni-row',['bind:__l',170,'vueId',1,'vueSlots',2],[],e,s,gg)
var bSD=_mz(z,'uni-col',['bind:__l',173,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(eRD,bSD)
var oTD=_mz(z,'uni-col',['bind:__l',177,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var xUD=_mz(z,'buy-number',['bind:__l',181,'bind:change',1,'data-event-opts',2,'max',3,'min',4,'size',5,'vueId',6],[],e,s,gg)
_(oTD,xUD)
_(eRD,oTD)
_(tQD,eRD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
}
else{x5.wxVkey=2
var oVD=_v()
_(x5,oVD)
if(_oz(z,188,e,s,gg)){oVD.wxVkey=1
var fWD=_v()
_(oVD,fWD)
if(_oz(z,189,e,s,gg)){fWD.wxVkey=1
}
fWD.wxXCkey=1
}
oVD.wxXCkey=1
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
x5.wxXCkey=1
x5.wxXCkey=3
_(cF,lY)
var cI=_v()
_(cF,cI)
if(_oz(z,190,e,s,gg)){cI.wxVkey=1
var cXD=_v()
_(cI,cXD)
var hYD=function(c1D,oZD,o2D,gg){
var a4D=_n('view')
_rz(z,a4D,'class',195,c1D,oZD,gg)
var e6D=_mz(z,'uni-row',['bind:__l',196,'vueId',1,'vueSlots',2],[],c1D,oZD,gg)
var b7D=_mz(z,'uni-col',['bind:__l',199,'span',1,'vueId',2,'vueSlots',3],[],c1D,oZD,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,203,c1D,oZD,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
_(e6D,b7D)
var x9D=_mz(z,'uni-col',['bind:__l',204,'span',1,'vueId',2,'vueSlots',3],[],c1D,oZD,gg)
var o0D=_n('view')
_rz(z,o0D,'class',208,c1D,oZD,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,209,c1D,oZD,gg)){fAE.wxVkey=1
var hCE=_mz(z,'uni-icons',['bind:__l',210,'bind:click',1,'color',2,'customPrefix',3,'data-event-opts',4,'size',5,'style',6,'type',7,'vueId',8],[],c1D,oZD,gg)
_(fAE,hCE)
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,219,c1D,oZD,gg)){cBE.wxVkey=1
var oDE=_mz(z,'uni-icons',['bind:__l',220,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],c1D,oZD,gg)
_(cBE,oDE)
}
fAE.wxXCkey=1
fAE.wxXCkey=3
cBE.wxXCkey=1
cBE.wxXCkey=3
_(x9D,o0D)
_(e6D,x9D)
_(a4D,e6D)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,228,c1D,oZD,gg)){t5D.wxVkey=1
var cEE=_mz(z,'uni-forms',['bind:__l',229,'border',1,'labelWidth',2,'vueId',3,'vueSlots',4],[],c1D,oZD,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,234,c1D,oZD,gg)){oFE.wxVkey=1
var eJE=_mz(z,'uni-forms-item',['bind:__l',235,'label',1,'vueId',2,'vueSlots',3],[],c1D,oZD,gg)
var bKE=_n('view')
_rz(z,bKE,'style',239,c1D,oZD,gg)
var xME=_mz(z,'uni-easyinput',['bind:__l',240,'bind:blur',1,'bind:input',2,'class',3,'clearable',4,'data-event-opts',5,'inputBorder',6,'placeholder',7,'placeholderStyle',8,'type',9,'value',10,'vueId',11],[],c1D,oZD,gg)
_(bKE,xME)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,252,c1D,oZD,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
_(eJE,bKE)
_(oFE,eJE)
}
var lGE=_v()
_(cEE,lGE)
if(_oz(z,253,c1D,oZD,gg)){lGE.wxVkey=1
var oNE=_mz(z,'uni-forms-item',['bind:__l',254,'vueId',1,'vueSlots',2],[],c1D,oZD,gg)
var fOE=_mz(z,'view',['slot',257,'style',1],[],c1D,oZD,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,259,c1D,oZD,gg)){cPE.wxVkey=1
var hQE=_mz(z,'uni-data-select',['bind:__l',260,'bind:change',1,'bind:input',2,'class',3,'clear',4,'data-event-opts',5,'localdata',6,'paddingBottom',7,'value',8,'vueId',9],[],c1D,oZD,gg)
_(cPE,hQE)
}
else{cPE.wxVkey=2
}
cPE.wxXCkey=1
cPE.wxXCkey=3
_(oNE,fOE)
var oRE=_n('view')
_rz(z,oRE,'style',270,c1D,oZD,gg)
var oTE=_mz(z,'uni-easyinput',['bind:__l',271,'bind:blur',1,'bind:input',2,'class',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],c1D,oZD,gg)
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,282,c1D,oZD,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(oNE,oRE)
_(lGE,oNE)
}
var aHE=_v()
_(cEE,aHE)
if(_oz(z,283,c1D,oZD,gg)){aHE.wxVkey=1
var lUE=_mz(z,'uni-forms-item',['bind:__l',284,'label',1,'vueId',2,'vueSlots',3],[],c1D,oZD,gg)
var aVE=_n('view')
var eXE=_mz(z,'view',['class',288,'style',1],[],c1D,oZD,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,290,c1D,oZD,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(eXE,oZE)
if(_oz(z,291,c1D,oZD,gg)){oZE.wxVkey=1
var x1E=_mz(z,'uni-icons',['bind:__l',292,'bind:click',1,'color',2,'data-event-opts',3,'size',4,'type',5,'vueId',6],[],c1D,oZD,gg)
_(oZE,x1E)
}
var o2E=_mz(z,'uni-easyinput',['bind:__l',299,'bind:blur',1,'bind:input',2,'class',3,'clearable',4,'data-event-opts',5,'inputBorder',6,'placeholder',7,'placeholderStyle',8,'type',9,'value',10,'vueId',11],[],c1D,oZD,gg)
_(eXE,o2E)
bYE.wxXCkey=1
oZE.wxXCkey=1
oZE.wxXCkey=3
_(aVE,eXE)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,311,c1D,oZD,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
_(lUE,aVE)
_(aHE,lUE)
}
var tIE=_v()
_(cEE,tIE)
if(_oz(z,312,c1D,oZD,gg)){tIE.wxVkey=1
var f3E=_mz(z,'uni-forms-item',['bind:__l',313,'label',1,'vueId',2,'vueSlots',3],[],c1D,oZD,gg)
var c4E=_n('view')
_rz(z,c4E,'style',317,c1D,oZD,gg)
var o6E=_mz(z,'uni-easyinput',['bind:__l',318,'bind:blur',1,'bind:input',2,'class',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],c1D,oZD,gg)
_(c4E,o6E)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,329,c1D,oZD,gg)){h5E.wxVkey=1
}
h5E.wxXCkey=1
_(f3E,c4E)
_(tIE,f3E)
}
oFE.wxXCkey=1
oFE.wxXCkey=3
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
tIE.wxXCkey=1
tIE.wxXCkey=3
_(t5D,cEE)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
_(o2D,a4D)
return o2D
}
cXD.wxXCkey=4
_2z(z,193,hYD,e,s,gg,cXD,'p','k','k')
}
var oJ=_v()
_(cF,oJ)
if(_oz(z,330,e,s,gg)){oJ.wxVkey=1
var c7E=_v()
_(oJ,c7E)
if(_oz(z,331,e,s,gg)){c7E.wxVkey=1
var o8E=_mz(z,'uni-forms',['bind:__l',332,'border',1,'labelWidth',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var l9E=_mz(z,'uni-forms-item',['bind:__l',337,'label',1,'required',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var a0E=_n('view')
_rz(z,a0E,'style',342,e,s,gg)
var eBF=_mz(z,'uni-easyinput',['bind:__l',343,'bind:blur',1,'bind:input',2,'clearable',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],e,s,gg)
_(a0E,eBF)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,354,e,s,gg)){tAF.wxVkey=1
}
tAF.wxXCkey=1
_(l9E,a0E)
_(o8E,l9E)
var bCF=_mz(z,'uni-forms-item',['bind:__l',355,'label',1,'required',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var oDF=_n('view')
var oFF=_mz(z,'view',['class',360,'style',1],[],e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,362,e,s,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,363,e,s,gg)){cHF.wxVkey=1
var hIF=_mz(z,'uni-icons',['bind:__l',364,'bind:click',1,'color',2,'data-event-opts',3,'size',4,'type',5,'vueId',6],[],e,s,gg)
_(cHF,hIF)
}
var oJF=_mz(z,'uni-easyinput',['bind:__l',371,'bind:blur',1,'bind:input',2,'clearable',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],e,s,gg)
_(oFF,oJF)
fGF.wxXCkey=1
cHF.wxXCkey=1
cHF.wxXCkey=3
_(oDF,oFF)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,382,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
_(bCF,oDF)
_(o8E,bCF)
var cKF=_mz(z,'uni-forms-item',['bind:__l',383,'label',1,'required',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var oLF=_mz(z,'vv-select-area',['bind:__l',388,'bind:input',1,'class',2,'data-event-opts',3,'list',4,'placeholder',5,'value',6,'vueId',7],[],e,s,gg)
_(cKF,oLF)
_(o8E,cKF)
var lMF=_mz(z,'uni-forms-item',['bind:__l',396,'label',1,'required',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var aNF=_mz(z,'uni-easyinput',['bind:__l',401,'bind:input',1,'clearable',2,'data-event-opts',3,'inputBorder',4,'placeholder',5,'placeholderStyle',6,'type',7,'value',8,'vueId',9],[],e,s,gg)
_(lMF,aNF)
_(o8E,lMF)
_(c7E,o8E)
}
c7E.wxXCkey=1
c7E.wxXCkey=3
}
var lK=_v()
_(cF,lK)
if(_oz(z,411,e,s,gg)){lK.wxVkey=1
var tOF=_v()
_(lK,tOF)
if(_oz(z,412,e,s,gg)){tOF.wxVkey=1
var ePF=_mz(z,'uni-forms',['bind:__l',413,'border',1,'labelWidth',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,418,e,s,gg)){bQF.wxVkey=1
var hWF=_mz(z,'uni-forms-item',['bind:__l',419,'label',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var oXF=_n('view')
_rz(z,oXF,'style',423,e,s,gg)
var oZF=_mz(z,'uni-easyinput',['bind:__l',424,'bind:blur',1,'bind:input',2,'clearable',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],e,s,gg)
_(oXF,oZF)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,435,e,s,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
_(hWF,oXF)
_(bQF,hWF)
}
var oRF=_v()
_(ePF,oRF)
if(_oz(z,436,e,s,gg)){oRF.wxVkey=1
var l1F=_mz(z,'uni-forms-item',['bind:__l',437,'vueId',1,'vueSlots',2],[],e,s,gg)
var a2F=_mz(z,'view',['slot',440,'style',1],[],e,s,gg)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,442,e,s,gg)){t3F.wxVkey=1
var e4F=_mz(z,'uni-data-select',['bind:__l',443,'bind:change',1,'bind:input',2,'class',3,'clear',4,'data-event-opts',5,'localdata',6,'paddingBottom',7,'value',8,'vueId',9],[],e,s,gg)
_(t3F,e4F)
}
else{t3F.wxVkey=2
}
t3F.wxXCkey=1
t3F.wxXCkey=3
_(l1F,a2F)
var b5F=_n('view')
_rz(z,b5F,'style',453,e,s,gg)
var x7F=_mz(z,'uni-easyinput',['bind:__l',454,'bind:blur',1,'bind:input',2,'class',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],e,s,gg)
_(b5F,x7F)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,465,e,s,gg)){o6F.wxVkey=1
}
o6F.wxXCkey=1
_(l1F,b5F)
_(oRF,l1F)
}
var xSF=_v()
_(ePF,xSF)
if(_oz(z,466,e,s,gg)){xSF.wxVkey=1
var o8F=_mz(z,'uni-forms-item',['bind:__l',467,'label',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var f9F=_n('view')
var hAG=_mz(z,'view',['class',471,'style',1],[],e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,473,e,s,gg)){oBG.wxVkey=1
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,474,e,s,gg)){cCG.wxVkey=1
var oDG=_mz(z,'uni-icons',['bind:__l',475,'bind:click',1,'color',2,'data-event-opts',3,'size',4,'type',5,'vueId',6],[],e,s,gg)
_(cCG,oDG)
}
var lEG=_mz(z,'uni-easyinput',['bind:__l',482,'bind:blur',1,'bind:input',2,'clearable',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],e,s,gg)
_(hAG,lEG)
oBG.wxXCkey=1
cCG.wxXCkey=1
cCG.wxXCkey=3
_(f9F,hAG)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,493,e,s,gg)){c0F.wxVkey=1
}
c0F.wxXCkey=1
_(o8F,f9F)
_(xSF,o8F)
}
var oTF=_v()
_(ePF,oTF)
if(_oz(z,494,e,s,gg)){oTF.wxVkey=1
var aFG=_mz(z,'uni-forms-item',['bind:__l',495,'label',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var tGG=_n('view')
_rz(z,tGG,'style',499,e,s,gg)
var bIG=_mz(z,'uni-easyinput',['bind:__l',500,'bind:blur',1,'bind:input',2,'clearable',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],e,s,gg)
_(tGG,bIG)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,511,e,s,gg)){eHG.wxVkey=1
}
eHG.wxXCkey=1
_(aFG,tGG)
_(oTF,aFG)
}
var fUF=_v()
_(ePF,fUF)
if(_oz(z,512,e,s,gg)){fUF.wxVkey=1
var oJG=_mz(z,'uni-forms-item',['bind:__l',513,'label',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(fUF,oJG)
}
var cVF=_v()
_(ePF,cVF)
if(_oz(z,517,e,s,gg)){cVF.wxVkey=1
var xKG=_mz(z,'uni-forms-item',['bind:__l',518,'label',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var oLG=_mz(z,'uni-easyinput',['bind:__l',522,'bind:input',1,'clearable',2,'data-event-opts',3,'inputBorder',4,'placeholder',5,'placeholderStyle',6,'type',7,'value',8,'vueId',9],[],e,s,gg)
_(xKG,oLG)
_(cVF,xKG)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
oRF.wxXCkey=1
oRF.wxXCkey=3
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
fUF.wxXCkey=1
fUF.wxXCkey=3
cVF.wxXCkey=1
cVF.wxXCkey=3
_(tOF,ePF)
}
tOF.wxXCkey=1
tOF.wxXCkey=3
}
var aL=_v()
_(cF,aL)
if(_oz(z,532,e,s,gg)){aL.wxVkey=1
var fMG=_v()
_(aL,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_mz(z,'uni-forms',['bind:__l',537,'border',1,'labelWidth',2,'vueId',3,'vueSlots',4],[],oPG,hOG,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,542,oPG,hOG,gg)){aTG.wxVkey=1
var bWG=_mz(z,'uni-forms-item',['bind:__l',543,'label',1,'vueId',2,'vueSlots',3],[],oPG,hOG,gg)
var oXG=_mz(z,'uni-easyinput',['bind:__l',547,'bind:input',1,'class',2,'clearable',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],oPG,hOG,gg)
_(bWG,oXG)
_(aTG,bWG)
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,558,oPG,hOG,gg)){tUG.wxVkey=1
var xYG=_mz(z,'uni-forms-item',['bind:__l',559,'class',1,'label',2,'vueId',3,'vueSlots',4],[],oPG,hOG,gg)
_(tUG,xYG)
}
var eVG=_v()
_(lSG,eVG)
if(_oz(z,564,oPG,hOG,gg)){eVG.wxVkey=1
var oZG=_mz(z,'uni-forms-item',['bind:__l',565,'label',1,'vueId',2,'vueSlots',3],[],oPG,hOG,gg)
_(eVG,oZG)
}
aTG.wxXCkey=1
aTG.wxXCkey=3
tUG.wxXCkey=1
tUG.wxXCkey=3
eVG.wxXCkey=1
eVG.wxXCkey=3
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=4
_2z(z,535,cNG,e,s,gg,fMG,'item','index','index')
}
var tM=_v()
_(cF,tM)
if(_oz(z,569,e,s,gg)){tM.wxVkey=1
var f1G=_mz(z,'view',['bindtap',570,'class',1,'data-event-opts',2],[],e,s,gg)
var c2G=_v()
_(f1G,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var t9G=_mz(z,'uni-icons',['bind:__l',577,'catch:click',1,'color',2,'data-event-opts',3,'size',4,'style',5,'type',6,'vueId',7],[],c5G,o4G,gg)
_(o6G,t9G)
var a8G=_v()
_(o6G,a8G)
if(_oz(z,585,c5G,o4G,gg)){a8G.wxVkey=1
}
a8G.wxXCkey=1
return o6G
}
c2G.wxXCkey=4
_2z(z,575,h3G,e,s,gg,c2G,'item','index','member_coupon_id')
_(tM,f1G)
}
var eN=_v()
_(cF,eN)
if(_oz(z,586,e,s,gg)){eN.wxVkey=1
var e0G=_n('view')
_rz(z,e0G,'style',587,e,s,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,588,e,s,gg)){bAH.wxVkey=1
var oBH=_mz(z,'uni-icons',['bind:__l',589,'bind:click',1,'color',2,'data-event-opts',3,'size',4,'style',5,'type',6,'vueId',7],[],e,s,gg)
_(bAH,oBH)
}
else{bAH.wxVkey=2
var xCH=_mz(z,'uni-icons',['bind:__l',597,'bind:click',1,'color',2,'data-event-opts',3,'size',4,'style',5,'type',6,'vueId',7],[],e,s,gg)
_(bAH,xCH)
}
bAH.wxXCkey=1
bAH.wxXCkey=3
bAH.wxXCkey=3
_(eN,e0G)
}
var oDH=_mz(z,'uni-row',['bind:__l',605,'vueId',1,'vueSlots',2],[],e,s,gg)
var fEH=_mz(z,'uni-col',['bind:__l',608,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,612,e,s,gg)){cFH.wxVkey=1
var hGH=_v()
_(cFH,hGH)
if(_oz(z,613,e,s,gg)){hGH.wxVkey=1
}
hGH.wxXCkey=1
}
cFH.wxXCkey=1
_(oDH,fEH)
var oHH=_mz(z,'uni-col',['bind:__l',614,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var cIH=_n('view')
_rz(z,cIH,'style',618,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,619,e,s,gg)){oJH.wxVkey=1
var aLH=_mz(z,'view',['bindtap',620,'data-event-opts',1,'style',2],[],e,s,gg)
var tMH=_mz(z,'uni-icons',['bind:__l',623,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(aLH,tMH)
_(oJH,aLH)
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,629,e,s,gg)){lKH.wxVkey=1
}
else{lKH.wxVkey=2
var eNH=_v()
_(lKH,eNH)
if(_oz(z,630,e,s,gg)){eNH.wxVkey=1
}
else{eNH.wxVkey=2
var bOH=_n('view')
_rz(z,bOH,'class',631,e,s,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,632,e,s,gg)){oPH.wxVkey=1
}
else{oPH.wxVkey=2
var xQH=_v()
_(oPH,xQH)
if(_oz(z,633,e,s,gg)){xQH.wxVkey=1
}
else{xQH.wxVkey=2
var oRH=_v()
_(xQH,oRH)
if(_oz(z,634,e,s,gg)){oRH.wxVkey=1
}
oRH.wxXCkey=1
}
xQH.wxXCkey=1
}
oPH.wxXCkey=1
_(eNH,bOH)
}
eNH.wxXCkey=1
}
oJH.wxXCkey=1
oJH.wxXCkey=3
lKH.wxXCkey=1
_(oHH,cIH)
_(oDH,oHH)
_(cF,oDH)
var fSH=_mz(z,'uni-popup',['bind:__l',635,'class',1,'data-ref',2,'safeArea',3,'type',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var cTH=_n('view')
_rz(z,cTH,'class',642,e,s,gg)
var hUH=_mz(z,'uni-icons',['bind:__l',643,'bind:click',1,'class',2,'data-event-opts',3,'size',4,'type',5,'vueId',6],[],e,s,gg)
_(cTH,hUH)
var oVH=_n('view')
_rz(z,oVH,'class',650,e,s,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,651,e,s,gg)){cWH.wxVkey=1
var oXH=_n('view')
var lYH=_v()
_(oXH,lYH)
if(_oz(z,652,e,s,gg)){lYH.wxVkey=1
var x5H=_v()
_(lYH,x5H)
var o6H=function(c8H,f7H,h9H,gg){
var cAI=_mz(z,'uni-row',['bind:__l',657,'vueId',1,'vueSlots',2],[],c8H,f7H,gg)
var oBI=_mz(z,'uni-col',['bind:__l',660,'span',1,'vueId',2,'vueSlots',3],[],c8H,f7H,gg)
_(cAI,oBI)
var lCI=_mz(z,'uni-col',['bind:__l',664,'span',1,'vueId',2,'vueSlots',3],[],c8H,f7H,gg)
_(cAI,lCI)
_(h9H,cAI)
return h9H
}
x5H.wxXCkey=4
_2z(z,655,o6H,e,s,gg,x5H,'item','index','index')
}
else{lYH.wxVkey=2
var aDI=_mz(z,'uni-row',['bind:__l',668,'vueId',1,'vueSlots',2],[],e,s,gg)
var tEI=_mz(z,'uni-col',['bind:__l',671,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(aDI,tEI)
var eFI=_mz(z,'uni-col',['bind:__l',675,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(aDI,eFI)
_(lYH,aDI)
}
var aZH=_v()
_(oXH,aZH)
if(_oz(z,679,e,s,gg)){aZH.wxVkey=1
var bGI=_mz(z,'uni-row',['bind:__l',680,'vueId',1,'vueSlots',2],[],e,s,gg)
var oHI=_mz(z,'uni-col',['bind:__l',683,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(bGI,oHI)
var xII=_mz(z,'uni-col',['bind:__l',687,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(bGI,xII)
_(aZH,bGI)
}
var t1H=_v()
_(oXH,t1H)
if(_oz(z,691,e,s,gg)){t1H.wxVkey=1
var oJI=_mz(z,'uni-row',['bind:__l',692,'vueId',1,'vueSlots',2],[],e,s,gg)
var fKI=_mz(z,'uni-col',['bind:__l',695,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oJI,fKI)
var cLI=_mz(z,'uni-col',['bind:__l',699,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oJI,cLI)
_(t1H,oJI)
}
var e2H=_v()
_(oXH,e2H)
if(_oz(z,703,e,s,gg)){e2H.wxVkey=1
var hMI=_mz(z,'uni-row',['bind:__l',704,'vueId',1,'vueSlots',2],[],e,s,gg)
var oNI=_mz(z,'uni-col',['bind:__l',707,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(hMI,oNI)
var cOI=_mz(z,'uni-col',['bind:__l',711,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(hMI,cOI)
_(e2H,hMI)
}
var b3H=_v()
_(oXH,b3H)
if(_oz(z,715,e,s,gg)){b3H.wxVkey=1
var oPI=_mz(z,'uni-row',['bind:__l',716,'vueId',1,'vueSlots',2],[],e,s,gg)
var lQI=_mz(z,'uni-col',['bind:__l',719,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oPI,lQI)
var aRI=_mz(z,'uni-col',['bind:__l',723,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oPI,aRI)
_(b3H,oPI)
}
var o4H=_v()
_(oXH,o4H)
if(_oz(z,727,e,s,gg)){o4H.wxVkey=1
var tSI=_mz(z,'uni-row',['bind:__l',728,'vueId',1,'vueSlots',2],[],e,s,gg)
var eTI=_mz(z,'uni-col',['bind:__l',731,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(tSI,eTI)
var bUI=_mz(z,'uni-col',['bind:__l',735,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(tSI,bUI)
_(o4H,tSI)
}
lYH.wxXCkey=1
lYH.wxXCkey=3
lYH.wxXCkey=3
aZH.wxXCkey=1
aZH.wxXCkey=3
t1H.wxXCkey=1
t1H.wxXCkey=3
e2H.wxXCkey=1
e2H.wxXCkey=3
b3H.wxXCkey=1
b3H.wxXCkey=3
o4H.wxXCkey=1
o4H.wxXCkey=3
_(cWH,oXH)
}
else{cWH.wxVkey=2
var oVI=_n('view')
var xWI=_v()
_(oVI,xWI)
if(_oz(z,739,e,s,gg)){xWI.wxVkey=1
var cZI=_v()
_(xWI,cZI)
if(_oz(z,740,e,s,gg)){cZI.wxVkey=1
}
var h1I=_mz(z,'view',['bindtap',741,'data-event-opts',1,'style',2],[],e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,744,e,s,gg)){o2I.wxVkey=1
var c3I=_mz(z,'uni-icons',['bind:__l',745,'color',1,'size',2,'type',3,'vueId',4],[],e,s,gg)
_(o2I,c3I)
}
else{o2I.wxVkey=2
var o4I=_mz(z,'uni-icons',['bind:__l',750,'color',1,'size',2,'type',3,'vueId',4],[],e,s,gg)
_(o2I,o4I)
}
o2I.wxXCkey=1
o2I.wxXCkey=3
o2I.wxXCkey=3
_(xWI,h1I)
cZI.wxXCkey=1
}
else{xWI.wxVkey=2
}
var oXI=_v()
_(oVI,oXI)
if(_oz(z,755,e,s,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(oVI,fYI)
if(_oz(z,756,e,s,gg)){fYI.wxVkey=1
}
xWI.wxXCkey=1
xWI.wxXCkey=3
oXI.wxXCkey=1
fYI.wxXCkey=1
_(cWH,oVI)
}
cWH.wxXCkey=1
cWH.wxXCkey=3
cWH.wxXCkey=3
_(cTH,oVH)
_(fSH,cTH)
_(cF,fSH)
var l5I=_mz(z,'uni-popup',['bind:__l',757,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var a6I=_mz(z,'uni-row',['bind:__l',763,'vueId',1,'vueSlots',2],[],e,s,gg)
var t7I=_v()
_(a6I,t7I)
if(_oz(z,766,e,s,gg)){t7I.wxVkey=1
var oHJ=_mz(z,'uni-col',['bind:__l',767,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(t7I,oHJ)
}
var e8I=_v()
_(a6I,e8I)
if(_oz(z,771,e,s,gg)){e8I.wxVkey=1
var lIJ=_mz(z,'uni-col',['bind:__l',772,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(e8I,lIJ)
}
var b9I=_v()
_(a6I,b9I)
if(_oz(z,776,e,s,gg)){b9I.wxVkey=1
var aJJ=_mz(z,'uni-col',['bind:__l',777,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(b9I,aJJ)
}
var o0I=_v()
_(a6I,o0I)
if(_oz(z,781,e,s,gg)){o0I.wxVkey=1
var tKJ=_mz(z,'uni-col',['bind:__l',782,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(o0I,tKJ)
}
var xAJ=_v()
_(a6I,xAJ)
if(_oz(z,786,e,s,gg)){xAJ.wxVkey=1
var eLJ=_mz(z,'uni-col',['bind:__l',787,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(xAJ,eLJ)
}
var oBJ=_v()
_(a6I,oBJ)
if(_oz(z,791,e,s,gg)){oBJ.wxVkey=1
var bMJ=_mz(z,'uni-col',['bind:__l',792,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oBJ,bMJ)
}
var fCJ=_v()
_(a6I,fCJ)
if(_oz(z,796,e,s,gg)){fCJ.wxVkey=1
var oNJ=_mz(z,'uni-col',['bind:__l',797,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(fCJ,oNJ)
}
var cDJ=_v()
_(a6I,cDJ)
if(_oz(z,801,e,s,gg)){cDJ.wxVkey=1
var xOJ=_mz(z,'uni-col',['bind:__l',802,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(cDJ,xOJ)
}
var hEJ=_v()
_(a6I,hEJ)
if(_oz(z,806,e,s,gg)){hEJ.wxVkey=1
var oPJ=_mz(z,'uni-col',['bind:__l',807,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(hEJ,oPJ)
}
var oFJ=_v()
_(a6I,oFJ)
if(_oz(z,811,e,s,gg)){oFJ.wxVkey=1
var fQJ=_mz(z,'uni-col',['bind:__l',812,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oFJ,fQJ)
}
var cGJ=_v()
_(a6I,cGJ)
if(_oz(z,816,e,s,gg)){cGJ.wxVkey=1
var cRJ=_v()
_(cGJ,cRJ)
var hSJ=function(cUJ,oTJ,oVJ,gg){
var aXJ=_n('view')
var tYJ=_mz(z,'uni-col',['bind:__l',821,'span',1,'vueId',2,'vueSlots',3],[],cUJ,oTJ,gg)
_(aXJ,tYJ)
var eZJ=_mz(z,'uni-col',['bind:__l',825,'span',1,'vueId',2,'vueSlots',3],[],cUJ,oTJ,gg)
_(aXJ,eZJ)
_(oVJ,aXJ)
return oVJ
}
cRJ.wxXCkey=4
_2z(z,819,hSJ,e,s,gg,cRJ,'item','__i0__','rela_id')
}
t7I.wxXCkey=1
t7I.wxXCkey=3
e8I.wxXCkey=1
e8I.wxXCkey=3
b9I.wxXCkey=1
b9I.wxXCkey=3
o0I.wxXCkey=1
o0I.wxXCkey=3
xAJ.wxXCkey=1
xAJ.wxXCkey=3
oBJ.wxXCkey=1
oBJ.wxXCkey=3
fCJ.wxXCkey=1
fCJ.wxXCkey=3
cDJ.wxXCkey=1
cDJ.wxXCkey=3
hEJ.wxXCkey=1
hEJ.wxXCkey=3
oFJ.wxXCkey=1
oFJ.wxXCkey=3
cGJ.wxXCkey=1
cGJ.wxXCkey=3
_(l5I,a6I)
_(cF,l5I)
var b1J=_mz(z,'uni-popup',['bind:__l',829,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var o2J=_mz(z,'uni-row',['bind:__l',835,'vueId',1,'vueSlots',2],[],e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,838,e,s,gg)){x3J.wxVkey=1
var h7J=_n('view')
_rz(z,h7J,'class',839,e,s,gg)
var o8J=_mz(z,'uni-col',['bind:__l',840,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(h7J,o8J)
var c9J=_mz(z,'uni-col',['bind:__l',844,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,848,e,s,gg)){o0J.wxVkey=1
var lAK=_v()
_(o0J,lAK)
if(_oz(z,849,e,s,gg)){lAK.wxVkey=1
}
lAK.wxXCkey=1
}
o0J.wxXCkey=1
_(h7J,c9J)
_(x3J,h7J)
}
var o4J=_v()
_(o2J,o4J)
if(_oz(z,850,e,s,gg)){o4J.wxVkey=1
var aBK=_n('view')
_rz(z,aBK,'style',851,e,s,gg)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,852,e,s,gg)){tCK.wxVkey=1
}
else{tCK.wxVkey=2
var eDK=_v()
_(tCK,eDK)
var bEK=function(xGK,oFK,oHK,gg){
var cJK=_n('view')
var hKK=_v()
_(cJK,hKK)
if(_oz(z,857,xGK,oFK,gg)){hKK.wxVkey=1
}
else{hKK.wxVkey=2
var oLK=_v()
_(hKK,oLK)
if(_oz(z,858,xGK,oFK,gg)){oLK.wxVkey=1
}
else{oLK.wxVkey=2
var cMK=_n('label')
_rz(z,cMK,'class',859,xGK,oFK,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,860,xGK,oFK,gg)){oNK.wxVkey=1
var lOK=_v()
_(oNK,lOK)
if(_oz(z,861,xGK,oFK,gg)){lOK.wxVkey=1
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,862,xGK,oFK,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(oNK,tQK)
if(_oz(z,863,xGK,oFK,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(oNK,eRK)
if(_oz(z,864,xGK,oFK,gg)){eRK.wxVkey=1
}
lOK.wxXCkey=1
aPK.wxXCkey=1
tQK.wxXCkey=1
eRK.wxXCkey=1
}
else{oNK.wxVkey=2
var bSK=_v()
_(oNK,bSK)
if(_oz(z,865,xGK,oFK,gg)){bSK.wxVkey=1
}
bSK.wxXCkey=1
}
oNK.wxXCkey=1
_(oLK,cMK)
}
oLK.wxXCkey=1
}
hKK.wxXCkey=1
_(oHK,cJK)
return oHK
}
eDK.wxXCkey=2
_2z(z,855,bEK,e,s,gg,eDK,'item','refundi','refundi')
}
tCK.wxXCkey=1
_(o4J,aBK)
}
var f5J=_v()
_(o2J,f5J)
if(_oz(z,866,e,s,gg)){f5J.wxVkey=1
var oTK=_n('view')
var xUK=_mz(z,'uni-col',['bind:__l',867,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oTK,xUK)
var oVK=_mz(z,'uni-col',['bind:__l',871,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oTK,oVK)
_(f5J,oTK)
}
var c6J=_v()
_(o2J,c6J)
if(_oz(z,875,e,s,gg)){c6J.wxVkey=1
var fWK=_n('view')
var cXK=_mz(z,'uni-col',['bind:__l',876,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(fWK,cXK)
var hYK=_mz(z,'uni-col',['bind:__l',880,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(fWK,hYK)
_(c6J,fWK)
}
var oZK=_v()
_(o2J,oZK)
var c1K=function(l3K,o2K,a4K,gg){
var e6K=_n('view')
var b7K=_mz(z,'uni-col',['bind:__l',888,'span',1,'vueId',2,'vueSlots',3],[],l3K,o2K,gg)
_(e6K,b7K)
var o8K=_mz(z,'uni-col',['bind:__l',892,'span',1,'vueId',2,'vueSlots',3],[],l3K,o2K,gg)
_(e6K,o8K)
_(a4K,e6K)
return a4K
}
oZK.wxXCkey=4
_2z(z,886,c1K,e,s,gg,oZK,'item','__i1__','rela_id')
x3J.wxXCkey=1
x3J.wxXCkey=3
o4J.wxXCkey=1
f5J.wxXCkey=1
f5J.wxXCkey=3
c6J.wxXCkey=1
c6J.wxXCkey=3
_(b1J,o2J)
_(cF,b1J)
var x9K=_mz(z,'uni-popup',['bind:__l',896,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,902,e,s,gg)){o0K.wxVkey=1
var fAL=_n('view')
_rz(z,fAL,'class',903,e,s,gg)
var cBL=_mz(z,'uni-icons',['bind:__l',904,'bind:click',1,'color',2,'data-event-opts',3,'size',4,'type',5,'vueId',6],[],e,s,gg)
_(fAL,cBL)
var hCL=_mz(z,'uni-forms',['bind:__l',911,'labelWidth',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var oDL=_mz(z,'uni-forms-item',['bind:__l',915,'label',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var cEL=_n('view')
var lGL=_mz(z,'uni-easyinput',['bind:__l',919,'bind:blur',1,'bind:input',2,'clearable',3,'data-event-opts',4,'disabled',5,'inputBorder',6,'placeholder',7,'placeholderStyle',8,'type',9,'value',10,'vueId',11],[],e,s,gg)
_(cEL,lGL)
var oFL=_v()
_(cEL,oFL)
if(_oz(z,931,e,s,gg)){oFL.wxVkey=1
}
oFL.wxXCkey=1
_(oDL,cEL)
_(hCL,oDL)
var aHL=_mz(z,'uni-forms-item',['bind:__l',932,'label',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var tIL=_n('view')
var bKL=_mz(z,'uni-easyinput',['bind:__l',936,'bind:blur',1,'bind:input',2,'clearable',3,'data-event-opts',4,'inputBorder',5,'placeholder',6,'placeholderStyle',7,'type',8,'value',9,'vueId',10],[],e,s,gg)
_(tIL,bKL)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,947,e,s,gg)){eJL.wxVkey=1
}
eJL.wxXCkey=1
_(aHL,tIL)
_(hCL,aHL)
_(fAL,hCL)
var oLL=_mz(z,'uni-row',['bind:__l',948,'gutter',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var xML=_mz(z,'uni-col',['bind:__l',952,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oLL,xML)
var oNL=_mz(z,'uni-col',['bind:__l',956,'span',1,'vueId',2,'vueSlots',3],[],e,s,gg)
_(oLL,oNL)
_(fAL,oLL)
_(o0K,fAL)
}
o0K.wxXCkey=1
o0K.wxXCkey=3
_(cF,x9K)
var fOL=_mz(z,'uni-popup',['bind:__l',960,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(cF,fOL)
var cPL=_mz(z,'uni-popup',['bind:__l',966,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var hQL=_n('view')
_rz(z,hQL,'class',972,e,s,gg)
var oRL=_mz(z,'uni-icons',['bind:__l',973,'bind:click',1,'color',2,'data-event-opts',3,'size',4,'type',5,'vueId',6],[],e,s,gg)
_(hQL,oRL)
var cSL=_mz(z,'view',['bindtap',980,'class',1,'data-event-opts',2],[],e,s,gg)
var oTL=_mz(z,'uni-icons',['bind:__l',983,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(cSL,oTL)
_(hQL,cSL)
_(cPL,hQL)
_(cF,cPL)
var lUL=_mz(z,'uni-popup',['bind:__l',989,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(cF,lUL)
var aVL=_mz(z,'uni-popup',['bind:__l',995,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var tWL=_mz(z,'uni-popup-dialog',['bind:__l',1001,'bind:cancel',1,'bind:confirm',2,'cancelText',3,'confirmText',4,'data-event-opts',5,'duration',6,'mode',7,'title',8,'vueId',9,'vueSlots',10],[],e,s,gg)
_(aVL,tWL)
_(cF,aVL)
var eXL=_mz(z,'player-dialog',['bind:__l',1012,'bind:close',1,'bind:confirm',2,'bind:update',3,'card_type_list',4,'class',5,'data-event-opts',6,'data-ref',7,'is_one_player',8,'need',9,'playerHas',10,'playerTitle',11,'visible',12,'vueId',13],[],e,s,gg)
_(cF,eXL)
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
_(oD,cF)
_(oB,oD)
var bYL=_mz(z,'tnci-error',['bind:__l',1026,'bind:refresh',1,'data-event-opts',2,'errType',3,'visible',4,'vueId',5],[],e,s,gg)
_(oB,bYL)
var oZL=_mz(z,'address-manage',['bind:__l',1032,'bind:confirm',1,'bind:popClose',2,'class',3,'data-event-opts',4,'data-ref',5,'rela_id',6,'visible',7,'vueId',8],[],e,s,gg)
_(oB,oZL)
var x1L=_mz(z,'buy-coupon',['bind:__l',1041,'bind:close',1,'bind:confirm',2,'binfo',3,'data-event-opts',4,'visible',5,'vueId',6],[],e,s,gg)
_(oB,x1L)
var o2L=_mz(z,'tnci-img-sign',['bind:__l',1048,'sign_id',1,'vueId',2],[],e,s,gg)
_(oB,o2L)
var xC=_v()
_(oB,xC)
if(_oz(z,1051,e,s,gg)){xC.wxVkey=1
}
var f3L=_mz(z,'tnci-privacy',['bind:__l',1052,'bind:close',1,'bind:confirm',2,'data',3,'data-event-opts',4,'visible',5,'vueId',6],[],e,s,gg)
_(oB,f3L)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx2_2()
var h5L=_n('view')
_rz(z,h5L,'class',0,e,s,gg)
var a0L=_mz(z,'navbar',['addtop',1,'bind:__l',1,'class',2,'isback',3,'name',4,'vueId',5],[],e,s,gg)
_(h5L,a0L)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,7,e,s,gg)){o6L.wxVkey=1
}
var c7L=_v()
_(h5L,c7L)
if(_oz(z,8,e,s,gg)){c7L.wxVkey=1
var tAM=_v()
_(c7L,tAM)
var eBM=function(oDM,bCM,xEM,gg){
var fGM=_v()
_(xEM,fGM)
if(_oz(z,13,oDM,bCM,gg)){fGM.wxVkey=1
}
fGM.wxXCkey=1
return xEM
}
tAM.wxXCkey=2
_2z(z,11,eBM,e,s,gg,tAM,'item','idx','idx')
}
var o8L=_v()
_(h5L,o8L)
if(_oz(z,14,e,s,gg)){o8L.wxVkey=1
var cHM=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,17,e,s,gg)){hIM.wxVkey=1
}
var oJM=_v()
_(cHM,oJM)
if(_oz(z,18,e,s,gg)){oJM.wxVkey=1
}
hIM.wxXCkey=1
oJM.wxXCkey=1
_(o8L,cHM)
}
var l9L=_v()
_(h5L,l9L)
if(_oz(z,19,e,s,gg)){l9L.wxVkey=1
var cKM=_v()
_(l9L,cKM)
var oLM=function(aNM,lMM,tOM,gg){
var bQM=_v()
_(tOM,bQM)
if(_oz(z,24,aNM,lMM,gg)){bQM.wxVkey=1
}
bQM.wxXCkey=1
return tOM
}
cKM.wxXCkey=2
_2z(z,22,oLM,e,s,gg,cKM,'item','index','index')
}
var oRM=_mz(z,'tnci-privacy',['bind:__l',25,'bind:close',1,'bind:confirm',2,'class',3,'data',4,'data-event-opts',5,'visible',6,'vueId',7],[],e,s,gg)
_(h5L,oRM)
o6L.wxXCkey=1
c7L.wxXCkey=1
o8L.wxXCkey=1
l9L.wxXCkey=1
_(r,h5L)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx2_3()
var oTM=_mz(z,'uni-popup',['bind:__l',0,'bind:maskClick',1,'class',1,'data-event-opts',2,'data-ref',3,'safeArea',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var fUM=_mz(z,'scroll-view',['bindscrolltolower',8,'class',1,'data-event-opts',2,'scrollY',3],[],e,s,gg)
var cVM=_v()
_(fUM,cVM)
if(_oz(z,12,e,s,gg)){cVM.wxVkey=1
var hWM=_v()
_(cVM,hWM)
var oXM=function(oZM,cYM,l1M,gg){
var t3M=_n('view')
_rz(z,t3M,'class',17,oZM,cYM,gg)
var b5M=_n('view')
_rz(z,b5M,'class',18,oZM,cYM,gg)
var o6M=_v()
_(b5M,o6M)
if(_oz(z,19,oZM,cYM,gg)){o6M.wxVkey=1
}
var o8M=_n('view')
_rz(z,o8M,'class',20,oZM,cYM,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,21,oZM,cYM,gg)){f9M.wxVkey=1
}
else{f9M.wxVkey=2
var c0M=_v()
_(f9M,c0M)
if(_oz(z,22,oZM,cYM,gg)){c0M.wxVkey=1
}
c0M.wxXCkey=1
}
f9M.wxXCkey=1
_(b5M,o8M)
var x7M=_v()
_(b5M,x7M)
if(_oz(z,23,oZM,cYM,gg)){x7M.wxVkey=1
}
o6M.wxXCkey=1
x7M.wxXCkey=1
_(t3M,b5M)
var e4M=_v()
_(t3M,e4M)
if(_oz(z,24,oZM,cYM,gg)){e4M.wxVkey=1
}
e4M.wxXCkey=1
_(l1M,t3M)
return l1M
}
hWM.wxXCkey=2
_2z(z,15,oXM,e,s,gg,hWM,'item','__i0__','coupon_id')
}
else{cVM.wxVkey=2
}
cVM.wxXCkey=1
_(oTM,fUM)
_(r,oTM)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx2_4()
var oBN=_n('view')
_rz(z,oBN,'class',0,e,s,gg)
var cCN=_v()
_(oBN,cCN)
if(_oz(z,1,e,s,gg)){cCN.wxVkey=1
var oDN=_n('view')
_rz(z,oDN,'class',2,e,s,gg)
var aFN=_mz(z,'view',['bindtap',3,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var tGN=_mz(z,'uni-icons',['bind:__l',7,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(aFN,tGN)
_(oDN,aFN)
var eHN=_n('view')
_rz(z,eHN,'class',13,e,s,gg)
var bIN=_v()
_(eHN,bIN)
if(_oz(z,14,e,s,gg)){bIN.wxVkey=1
var fMN=_mz(z,'swiper-slider',['bind:__l',15,'class',1,'current',2,'list',3,'vueId',4],[],e,s,gg)
_(bIN,fMN)
}
var cNN=_n('view')
_rz(z,cNN,'class',20,e,s,gg)
var hON=_v()
_(cNN,hON)
if(_oz(z,21,e,s,gg)){hON.wxVkey=1
var oPN=_n('view')
_rz(z,oPN,'class',22,e,s,gg)
var oRN=_n('view')
_rz(z,oRN,'class',23,e,s,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,24,e,s,gg)){lSN.wxVkey=1
}
var aTN=_v()
_(oRN,aTN)
if(_oz(z,25,e,s,gg)){aTN.wxVkey=1
}
lSN.wxXCkey=1
aTN.wxXCkey=1
_(oPN,oRN)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,26,e,s,gg)){cQN.wxVkey=1
var tUN=_mz(z,'tnci-countdown',['bind:__l',27,'bind:timeDownEnd',1,'class',2,'data-event-opts',3,'data-ref',4,'endDate',5,'vueId',6],[],e,s,gg)
_(cQN,tUN)
}
else{cQN.wxVkey=2
var eVN=_mz(z,'tnci-countdown',['bind:__l',34,'bind:timeDownEnd',1,'class',2,'data-event-opts',3,'data-ref',4,'endDate',5,'vueId',6],[],e,s,gg)
_(cQN,eVN)
}
cQN.wxXCkey=1
cQN.wxXCkey=3
cQN.wxXCkey=3
_(hON,oPN)
}
else{hON.wxVkey=2
var bWN=_v()
_(hON,bWN)
if(_oz(z,41,e,s,gg)){bWN.wxVkey=1
var oXN=_n('view')
_rz(z,oXN,'class',42,e,s,gg)
var oZN=_n('view')
_rz(z,oZN,'class',43,e,s,gg)
var f1N=_v()
_(oZN,f1N)
if(_oz(z,44,e,s,gg)){f1N.wxVkey=1
}
var c2N=_v()
_(oZN,c2N)
if(_oz(z,45,e,s,gg)){c2N.wxVkey=1
}
f1N.wxXCkey=1
c2N.wxXCkey=1
_(oXN,oZN)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,46,e,s,gg)){xYN.wxVkey=1
var h3N=_mz(z,'tnci-countdown',['bind:__l',47,'bind:timeDownEnd',1,'class',2,'data-event-opts',3,'data-ref',4,'endDate',5,'vueId',6],[],e,s,gg)
_(xYN,h3N)
}
else{xYN.wxVkey=2
var o4N=_n('view')
_rz(z,o4N,'class',54,e,s,gg)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,55,e,s,gg)){c5N.wxVkey=1
}
else{c5N.wxVkey=2
var o6N=_mz(z,'tnci-countdown',['bind:__l',56,'bind:timeDownEnd',1,'class',2,'data-event-opts',3,'data-ref',4,'endDate',5,'vueId',6],[],e,s,gg)
_(c5N,o6N)
}
c5N.wxXCkey=1
c5N.wxXCkey=3
_(xYN,o4N)
}
xYN.wxXCkey=1
xYN.wxXCkey=3
xYN.wxXCkey=3
_(bWN,oXN)
}
else{bWN.wxVkey=2
var l7N=_n('view')
_rz(z,l7N,'class',63,e,s,gg)
var e0N=_mz(z,'v',['bind:__l',64,'class',1,'iew',2,'style',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var oBO=_n('view')
_rz(z,oBO,'class',70,e,s,gg)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,71,e,s,gg)){xCO.wxVkey=1
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,72,e,s,gg)){oDO.wxVkey=1
}
xCO.wxXCkey=1
oDO.wxXCkey=1
_(e0N,oBO)
var bAO=_v()
_(e0N,bAO)
if(_oz(z,73,e,s,gg)){bAO.wxVkey=1
}
bAO.wxXCkey=1
_(l7N,e0N)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,74,e,s,gg)){a8N.wxVkey=1
}
var t9N=_v()
_(l7N,t9N)
if(_oz(z,75,e,s,gg)){t9N.wxVkey=1
var fEO=_mz(z,'tnci-countdown',['bind:__l',76,'bind:timeDownEnd',1,'class',2,'data-event-opts',3,'data-ref',4,'endDate',5,'vueId',6],[],e,s,gg)
_(t9N,fEO)
}
a8N.wxXCkey=1
t9N.wxXCkey=1
t9N.wxXCkey=3
_(bWN,l7N)
}
bWN.wxXCkey=1
bWN.wxXCkey=3
bWN.wxXCkey=3
}
var cFO=_n('view')
_rz(z,cFO,'class',83,e,s,gg)
var lKO=_mz(z,'view',['class',84,'style',1],[],e,s,gg)
var bOO=_mz(z,'tnci-promotion',['bind:__l',86,'class',1,'fontSize',2,'goodsRebateInfo',3,'mallRebateMainSwicth',4,'margin',5,'money',6,'vueId',7],[],e,s,gg)
_(lKO,bOO)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,94,e,s,gg)){aLO.wxVkey=1
}
var oPO=_mz(z,'view',['class',95,'style',1],[],e,s,gg)
var oRO=_n('view')
_rz(z,oRO,'class',97,e,s,gg)
var fSO=_v()
_(oRO,fSO)
if(_oz(z,98,e,s,gg)){fSO.wxVkey=1
}
var cTO=_v()
_(oRO,cTO)
if(_oz(z,99,e,s,gg)){cTO.wxVkey=1
}
fSO.wxXCkey=1
cTO.wxXCkey=1
_(oPO,oRO)
var xQO=_v()
_(oPO,xQO)
if(_oz(z,100,e,s,gg)){xQO.wxVkey=1
}
xQO.wxXCkey=1
_(lKO,oPO)
var tMO=_v()
_(lKO,tMO)
if(_oz(z,101,e,s,gg)){tMO.wxVkey=1
}
var eNO=_v()
_(lKO,eNO)
if(_oz(z,102,e,s,gg)){eNO.wxVkey=1
var hUO=_mz(z,'view',['class',103,'style',1],[],e,s,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,105,e,s,gg)){oVO.wxVkey=1
var aZO=_mz(z,'view',['bindtap',106,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var t1O=_mz(z,'view',['class',110,'style',1],[],e,s,gg)
var b3O=_v()
_(t1O,b3O)
var o4O=function(o6O,x5O,f7O,gg){
var h9O=_v()
_(f7O,h9O)
if(_oz(z,115,o6O,x5O,gg)){h9O.wxVkey=1
}
h9O.wxXCkey=1
return f7O
}
b3O.wxXCkey=2
_2z(z,114,o4O,e,s,gg,b3O,'item','index','')
var e2O=_v()
_(t1O,e2O)
if(_oz(z,116,e,s,gg)){e2O.wxVkey=1
}
e2O.wxXCkey=1
_(aZO,t1O)
_(oVO,aZO)
}
var cWO=_v()
_(hUO,cWO)
if(_oz(z,117,e,s,gg)){cWO.wxVkey=1
var o0O=_mz(z,'view',['bindtap',118,'class',1,'data-event-opts',2],[],e,s,gg)
var cAP=_n('view')
_rz(z,cAP,'class',121,e,s,gg)
var oBP=_v()
_(cAP,oBP)
if(_oz(z,122,e,s,gg)){oBP.wxVkey=1
var tEP=_v()
_(oBP,tEP)
if(_oz(z,123,e,s,gg)){tEP.wxVkey=1
}
tEP.wxXCkey=1
}
var lCP=_v()
_(cAP,lCP)
if(_oz(z,124,e,s,gg)){lCP.wxVkey=1
}
var aDP=_v()
_(cAP,aDP)
if(_oz(z,125,e,s,gg)){aDP.wxVkey=1
}
oBP.wxXCkey=1
lCP.wxXCkey=1
aDP.wxXCkey=1
_(o0O,cAP)
_(cWO,o0O)
}
var oXO=_v()
_(hUO,oXO)
if(_oz(z,126,e,s,gg)){oXO.wxVkey=1
}
var lYO=_v()
_(hUO,lYO)
if(_oz(z,127,e,s,gg)){lYO.wxVkey=1
var eFP=_mz(z,'view',['bindtap',128,'class',1,'data-event-opts',2],[],e,s,gg)
var bGP=_v()
_(eFP,bGP)
var oHP=function(oJP,xIP,fKP,gg){
var hMP=_v()
_(fKP,hMP)
if(_oz(z,135,oJP,xIP,gg)){hMP.wxVkey=1
var oNP=_v()
_(hMP,oNP)
if(_oz(z,136,oJP,xIP,gg)){oNP.wxVkey=1
}
oNP.wxXCkey=1
}
hMP.wxXCkey=1
return fKP
}
bGP.wxXCkey=2
_2z(z,133,oHP,e,s,gg,bGP,'item','index','spec_id')
_(lYO,eFP)
}
oVO.wxXCkey=1
cWO.wxXCkey=1
oXO.wxXCkey=1
lYO.wxXCkey=1
_(eNO,hUO)
}
aLO.wxXCkey=1
tMO.wxXCkey=1
eNO.wxXCkey=1
_(cFO,lKO)
var hGO=_v()
_(cFO,hGO)
if(_oz(z,137,e,s,gg)){hGO.wxVkey=1
var cOP=_v()
_(hGO,cOP)
var oPP=function(aRP,lQP,tSP,gg){
var bUP=_v()
_(tSP,bUP)
if(_oz(z,142,aRP,lQP,gg)){bUP.wxVkey=1
}
bUP.wxXCkey=1
return tSP
}
cOP.wxXCkey=2
_2z(z,140,oPP,e,s,gg,cOP,'item','index','index')
}
var oHO=_v()
_(cFO,oHO)
if(_oz(z,143,e,s,gg)){oHO.wxVkey=1
var oVP=_n('view')
_rz(z,oVP,'class',144,e,s,gg)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,145,e,s,gg)){xWP.wxVkey=1
}
var oXP=_v()
_(oVP,oXP)
if(_oz(z,146,e,s,gg)){oXP.wxVkey=1
}
var fYP=_v()
_(oVP,fYP)
if(_oz(z,147,e,s,gg)){fYP.wxVkey=1
}
var cZP=_v()
_(oVP,cZP)
if(_oz(z,148,e,s,gg)){cZP.wxVkey=1
}
xWP.wxXCkey=1
oXP.wxXCkey=1
fYP.wxXCkey=1
cZP.wxXCkey=1
_(oHO,oVP)
}
var cIO=_v()
_(cFO,cIO)
if(_oz(z,149,e,s,gg)){cIO.wxVkey=1
var h1P=_n('view')
_rz(z,h1P,'class',150,e,s,gg)
var c3P=_v()
_(h1P,c3P)
var o4P=function(a6P,l5P,t7P,gg){
var b9P=_n('view')
_rz(z,b9P,'class',155,a6P,l5P,gg)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,156,a6P,l5P,gg)){o0P.wxVkey=1
}
var xAQ=_mz(z,'view',['bindtap',157,'class',1,'data-event-opts',2,'data-event-params',3],[],a6P,l5P,gg)
var oBQ=_n('view')
_rz(z,oBQ,'class',161,a6P,l5P,gg)
var fCQ=_v()
_(oBQ,fCQ)
if(_oz(z,162,a6P,l5P,gg)){fCQ.wxVkey=1
}
var cDQ=_v()
_(oBQ,cDQ)
if(_oz(z,163,a6P,l5P,gg)){cDQ.wxVkey=1
}
fCQ.wxXCkey=1
cDQ.wxXCkey=1
_(xAQ,oBQ)
_(b9P,xAQ)
o0P.wxXCkey=1
_(t7P,b9P)
return t7P
}
c3P.wxXCkey=2
_2z(z,153,o4P,e,s,gg,c3P,'item','index','index')
var o2P=_v()
_(h1P,o2P)
if(_oz(z,164,e,s,gg)){o2P.wxVkey=1
var hEQ=_mz(z,'view',['bindtap',165,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var oFQ=_mz(z,'uni-icons',['bind:__l',169,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(hEQ,oFQ)
_(o2P,hEQ)
}
o2P.wxXCkey=1
o2P.wxXCkey=3
_(cIO,h1P)
}
var oJO=_v()
_(cFO,oJO)
if(_oz(z,175,e,s,gg)){oJO.wxVkey=1
var cGQ=_n('view')
_rz(z,cGQ,'class',176,e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,177,e,s,gg)){oHQ.wxVkey=1
}
var lIQ=_v()
_(cGQ,lIQ)
if(_oz(z,178,e,s,gg)){lIQ.wxVkey=1
var aJQ=_mz(z,'view',['bindtap',179,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var tKQ=_mz(z,'uni-icons',['bind:__l',183,'class',1,'color',2,'size',3,'style',4,'type',5,'vueId',6],[],e,s,gg)
_(aJQ,tKQ)
_(lIQ,aJQ)
}
oHQ.wxXCkey=1
lIQ.wxXCkey=1
lIQ.wxXCkey=3
_(oJO,cGQ)
}
hGO.wxXCkey=1
oHO.wxXCkey=1
cIO.wxXCkey=1
cIO.wxXCkey=3
oJO.wxXCkey=1
oJO.wxXCkey=3
_(cNN,cFO)
hON.wxXCkey=1
hON.wxXCkey=3
hON.wxXCkey=3
_(eHN,cNN)
var oJN=_v()
_(eHN,oJN)
if(_oz(z,190,e,s,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(eHN,xKN)
if(_oz(z,191,e,s,gg)){xKN.wxVkey=1
var eLQ=_v()
_(xKN,eLQ)
var bMQ=function(xOQ,oNQ,oPQ,gg){
var cRQ=_v()
_(oPQ,cRQ)
if(_oz(z,196,xOQ,oNQ,gg)){cRQ.wxVkey=1
var hSQ=_mz(z,'tnci-countdown',['auto',197,'bind:__l',1,'class',2,'endDate',3,'fontSize',4,'vueId',5],[],xOQ,oNQ,gg)
_(cRQ,hSQ)
}
cRQ.wxXCkey=1
cRQ.wxXCkey=3
return oPQ
}
eLQ.wxXCkey=4
_2z(z,194,bMQ,e,s,gg,eLQ,'item','index','index')
}
var oLN=_v()
_(eHN,oLN)
if(_oz(z,203,e,s,gg)){oLN.wxVkey=1
var oTQ=_n('view')
_rz(z,oTQ,'class',204,e,s,gg)
var cUQ=_v()
_(oTQ,cUQ)
if(_oz(z,205,e,s,gg)){cUQ.wxVkey=1
var lWQ=_mz(z,'view',['class',206,'style',1],[],e,s,gg)
var aXQ=_v()
_(lWQ,aXQ)
if(_oz(z,208,e,s,gg)){aXQ.wxVkey=1
}
var eZQ=_mz(z,'mp-html',['bind:__l',209,'class',1,'content',2,'selectable',3,'vueId',4],[],e,s,gg)
_(lWQ,eZQ)
var tYQ=_v()
_(lWQ,tYQ)
if(_oz(z,214,e,s,gg)){tYQ.wxVkey=1
}
aXQ.wxXCkey=1
tYQ.wxXCkey=1
_(cUQ,lWQ)
}
var oVQ=_v()
_(oTQ,oVQ)
if(_oz(z,215,e,s,gg)){oVQ.wxVkey=1
var b1Q=_n('view')
_rz(z,b1Q,'class',216,e,s,gg)
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,217,e,s,gg)){o2Q.wxVkey=1
}
var x3Q=_v()
_(b1Q,x3Q)
if(_oz(z,218,e,s,gg)){x3Q.wxVkey=1
var o4Q=_v()
_(x3Q,o4Q)
if(_oz(z,219,e,s,gg)){o4Q.wxVkey=1
var o8Q=_v()
_(o4Q,o8Q)
if(_oz(z,220,e,s,gg)){o8Q.wxVkey=1
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,221,e,s,gg)){c9Q.wxVkey=1
}
c9Q.wxXCkey=1
}
o8Q.wxXCkey=1
}
var f5Q=_v()
_(x3Q,f5Q)
if(_oz(z,222,e,s,gg)){f5Q.wxVkey=1
var o0Q=_n('view')
_rz(z,o0Q,'class',223,e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,224,e,s,gg)){lAR.wxVkey=1
}
else{lAR.wxVkey=2
var aBR=_v()
_(lAR,aBR)
var tCR=function(bER,eDR,oFR,gg){
var oHR=_n('view')
_rz(z,oHR,'class',229,bER,eDR,gg)
var fIR=_v()
_(oHR,fIR)
if(_oz(z,230,bER,eDR,gg)){fIR.wxVkey=1
}
else{fIR.wxVkey=2
var cJR=_v()
_(fIR,cJR)
if(_oz(z,231,bER,eDR,gg)){cJR.wxVkey=1
}
else{cJR.wxVkey=2
var hKR=_n('label')
_rz(z,hKR,'class',232,bER,eDR,gg)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,233,bER,eDR,gg)){oLR.wxVkey=1
var cMR=_v()
_(oLR,cMR)
if(_oz(z,234,bER,eDR,gg)){cMR.wxVkey=1
}
var oNR=_v()
_(oLR,oNR)
if(_oz(z,235,bER,eDR,gg)){oNR.wxVkey=1
}
var lOR=_v()
_(oLR,lOR)
if(_oz(z,236,bER,eDR,gg)){lOR.wxVkey=1
}
var aPR=_v()
_(oLR,aPR)
if(_oz(z,237,bER,eDR,gg)){aPR.wxVkey=1
}
cMR.wxXCkey=1
oNR.wxXCkey=1
lOR.wxXCkey=1
aPR.wxXCkey=1
}
else{oLR.wxVkey=2
var tQR=_v()
_(oLR,tQR)
if(_oz(z,238,bER,eDR,gg)){tQR.wxVkey=1
}
tQR.wxXCkey=1
}
oLR.wxXCkey=1
_(cJR,hKR)
}
cJR.wxXCkey=1
}
fIR.wxXCkey=1
_(oFR,oHR)
return oFR
}
aBR.wxXCkey=2
_2z(z,227,tCR,e,s,gg,aBR,'item','refundi','refundi')
}
lAR.wxXCkey=1
_(f5Q,o0Q)
}
var c6Q=_v()
_(x3Q,c6Q)
if(_oz(z,239,e,s,gg)){c6Q.wxVkey=1
}
var h7Q=_v()
_(x3Q,h7Q)
if(_oz(z,240,e,s,gg)){h7Q.wxVkey=1
}
o4Q.wxXCkey=1
f5Q.wxXCkey=1
c6Q.wxXCkey=1
h7Q.wxXCkey=1
}
o2Q.wxXCkey=1
x3Q.wxXCkey=1
_(oVQ,b1Q)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
oVQ.wxXCkey=1
_(oLN,oTQ)
}
var eRR=_mz(z,'tnci-footer',['bind:__l',241,'class',1,'hasLicense',2,'hasLink',3,'is_fixed',4,'vueId',5],[],e,s,gg)
_(eHN,eRR)
bIN.wxXCkey=1
bIN.wxXCkey=3
oJN.wxXCkey=1
xKN.wxXCkey=1
xKN.wxXCkey=3
oLN.wxXCkey=1
oLN.wxXCkey=3
_(oDN,eHN)
var lEN=_v()
_(oDN,lEN)
if(_oz(z,247,e,s,gg)){lEN.wxVkey=1
}
var bSR=_mz(z,'uni-popup',['bind:__l',248,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,254,e,s,gg)){oTR.wxVkey=1
var xUR=_n('view')
_rz(z,xUR,'class',255,e,s,gg)
var oZR=_mz(z,'uni-icons',['bind:__l',256,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(xUR,oZR)
var oVR=_v()
_(xUR,oVR)
if(_oz(z,264,e,s,gg)){oVR.wxVkey=1
}
var fWR=_v()
_(xUR,fWR)
if(_oz(z,265,e,s,gg)){fWR.wxVkey=1
}
var cXR=_v()
_(xUR,cXR)
if(_oz(z,266,e,s,gg)){cXR.wxVkey=1
var c1R=_mz(z,'view',['class',267,'style',1],[],e,s,gg)
var o2R=_v()
_(c1R,o2R)
if(_oz(z,269,e,s,gg)){o2R.wxVkey=1
}
var l3R=_v()
_(c1R,l3R)
if(_oz(z,270,e,s,gg)){l3R.wxVkey=1
}
o2R.wxXCkey=1
l3R.wxXCkey=1
_(cXR,c1R)
}
var hYR=_v()
_(xUR,hYR)
if(_oz(z,271,e,s,gg)){hYR.wxVkey=1
}
oVR.wxXCkey=1
fWR.wxXCkey=1
cXR.wxXCkey=1
hYR.wxXCkey=1
_(oTR,xUR)
}
oTR.wxXCkey=1
oTR.wxXCkey=3
_(oDN,bSR)
var a4R=_mz(z,'uni-popup',['bind:__l',272,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var t5R=_v()
_(a4R,t5R)
if(_oz(z,278,e,s,gg)){t5R.wxVkey=1
var e6R=_v()
_(t5R,e6R)
if(_oz(z,279,e,s,gg)){e6R.wxVkey=1
var b7R=_v()
_(e6R,b7R)
var o8R=function(o0R,x9R,fAS,gg){
var hCS=_n('view')
_rz(z,hCS,'class',284,o0R,x9R,gg)
var oDS=_v()
_(hCS,oDS)
if(_oz(z,285,o0R,x9R,gg)){oDS.wxVkey=1
}
var cES=_mz(z,'view',['bindtap',286,'class',1,'data-event-opts',2],[],o0R,x9R,gg)
var oFS=_n('view')
_rz(z,oFS,'class',289,o0R,x9R,gg)
var lGS=_v()
_(oFS,lGS)
if(_oz(z,290,o0R,x9R,gg)){lGS.wxVkey=1
}
var aHS=_v()
_(oFS,aHS)
if(_oz(z,291,o0R,x9R,gg)){aHS.wxVkey=1
}
lGS.wxXCkey=1
aHS.wxXCkey=1
_(cES,oFS)
_(hCS,cES)
oDS.wxXCkey=1
_(fAS,hCS)
return fAS
}
b7R.wxXCkey=2
_2z(z,282,o8R,e,s,gg,b7R,'item','index','index')
}
e6R.wxXCkey=1
}
t5R.wxXCkey=1
_(oDN,a4R)
var tIS=_mz(z,'uni-popup',['bind:__l',292,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var eJS=_v()
_(tIS,eJS)
if(_oz(z,298,e,s,gg)){eJS.wxVkey=1
var bKS=_n('view')
_rz(z,bKS,'class',299,e,s,gg)
var oLS=_mz(z,'uni-icons',['bind:__l',300,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(bKS,oLS)
var xMS=_mz(z,'tnci-countdown',['auto',308,'bind:__l',1,'class',2,'data-ref',3,'endDate',4,'vueId',5],[],e,s,gg)
_(bKS,xMS)
_(eJS,bKS)
}
eJS.wxXCkey=1
eJS.wxXCkey=3
_(oDN,tIS)
var oNS=_mz(z,'uni-popup',['bind:__l',314,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var fOS=_v()
_(oNS,fOS)
if(_oz(z,320,e,s,gg)){fOS.wxVkey=1
var cPS=_n('view')
_rz(z,cPS,'class',321,e,s,gg)
var hQS=_mz(z,'uni-icons',['bind:__l',322,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(cPS,hQS)
var oRS=_v()
_(cPS,oRS)
var cSS=function(lUS,oTS,aVS,gg){
var eXS=_mz(z,'tnci-countdown',['auto',334,'bind:__l',1,'class',2,'endDate',3,'fontSize',4,'vueId',5],[],lUS,oTS,gg)
_(aVS,eXS)
return aVS
}
oRS.wxXCkey=4
_2z(z,332,cSS,e,s,gg,oRS,'item','index','index')
_(fOS,cPS)
}
fOS.wxXCkey=1
fOS.wxXCkey=3
_(oDN,oNS)
var bYS=_mz(z,'good-spec-dialog',['bind:__l',340,'bind:addSpecCart',1,'bind:close',2,'class',3,'data-event-opts',4,'good_info',5,'visible',6,'vueId',7],[],e,s,gg)
_(oDN,bYS)
var oZS=_mz(z,'uni-popup',['bind:__l',348,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var x1S=_v()
_(oZS,x1S)
if(_oz(z,354,e,s,gg)){x1S.wxVkey=1
var o2S=_n('view')
_rz(z,o2S,'class',355,e,s,gg)
var f3S=_mz(z,'uni-icons',['bind:__l',356,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(o2S,f3S)
var c4S=_v()
_(o2S,c4S)
var h5S=function(c7S,o6S,o8S,gg){
var a0S=_v()
_(o8S,a0S)
if(_oz(z,368,c7S,o6S,gg)){a0S.wxVkey=1
}
a0S.wxXCkey=1
return o8S
}
c4S.wxXCkey=2
_2z(z,366,h5S,e,s,gg,c4S,'item','index','index')
_(x1S,o2S)
}
x1S.wxXCkey=1
x1S.wxXCkey=3
_(oDN,oZS)
var tAT=_mz(z,'uni-popup',['bind:__l',369,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var eBT=_v()
_(tAT,eBT)
if(_oz(z,375,e,s,gg)){eBT.wxVkey=1
var bCT=_v()
_(eBT,bCT)
var oDT=function(oFT,xET,fGT,gg){
var hIT=_v()
_(fGT,hIT)
if(_oz(z,380,oFT,xET,gg)){hIT.wxVkey=1
var oJT=_n('view')
_rz(z,oJT,'class',381,oFT,xET,gg)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,382,oFT,xET,gg)){cKT.wxVkey=1
}
var oLT=_v()
_(oJT,oLT)
if(_oz(z,383,oFT,xET,gg)){oLT.wxVkey=1
}
var lMT=_v()
_(oJT,lMT)
if(_oz(z,384,oFT,xET,gg)){lMT.wxVkey=1
}
cKT.wxXCkey=1
oLT.wxXCkey=1
lMT.wxXCkey=1
_(hIT,oJT)
}
hIT.wxXCkey=1
return fGT
}
bCT.wxXCkey=2
_2z(z,378,oDT,e,s,gg,bCT,'item','__i2__','rela_id')
}
var aNT=_mz(z,'view',['bindtap',385,'class',1,'data-event-opts',2],[],e,s,gg)
var tOT=_mz(z,'uni-icons',['bind:__l',388,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(aNT,tOT)
_(tAT,aNT)
eBT.wxXCkey=1
_(oDN,tAT)
var ePT=_mz(z,'uni-popup',['bind:__l',394,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var bQT=_mz(z,'uni-popup-dialog',['bind:__l',400,'bind:cancel',1,'bind:confirm',2,'cancelText',3,'class',4,'confirmText',5,'data-event-opts',6,'duration',7,'mode',8,'title',9,'vueId',10,'vueSlots',11],[],e,s,gg)
_(ePT,bQT)
_(oDN,ePT)
var oRT=_mz(z,'view',['class',412,'style',1],[],e,s,gg)
var xST=_v()
_(oRT,xST)
if(_oz(z,414,e,s,gg)){xST.wxVkey=1
}
var oTT=_v()
_(oRT,oTT)
if(_oz(z,415,e,s,gg)){oTT.wxVkey=1
var cVT=_mz(z,'view',['bindtap',416,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var hWT=_v()
_(cVT,hWT)
if(_oz(z,420,e,s,gg)){hWT.wxVkey=1
}
hWT.wxXCkey=1
_(oTT,cVT)
}
var fUT=_v()
_(oRT,fUT)
if(_oz(z,421,e,s,gg)){fUT.wxVkey=1
}
xST.wxXCkey=1
oTT.wxXCkey=1
fUT.wxXCkey=1
_(oDN,oRT)
var oXT=_mz(z,'tnci-error',['bind:__l',422,'bind:refresh',1,'class',2,'data-event-opts',3,'errType',4,'visible',5,'vueId',6],[],e,s,gg)
_(oDN,oXT)
var cYT=_mz(z,'tnci-good-share',['bind:__l',429,'class',1,'data-ref',2,'ginfo',3,'page',4,'vueId',5],[],e,s,gg)
_(oDN,cYT)
lEN.wxXCkey=1
_(cCN,oDN)
}
var oZT=_mz(z,'good-coupon',['bind:__l',435,'bind:close',1,'class',2,'data-event-opts',3,'gid',4,'visible',5,'vueId',6],[],e,s,gg)
_(oBN,oZT)
var l1T=_mz(z,'tnci-close-shop-notice',['bind:__l',442,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(oBN,l1T)
var a2T=_mz(z,'tnci-privacy',['bind:__l',446,'bind:close',1,'bind:confirm',2,'class',3,'data',4,'data-event-opts',5,'visible',6,'vueId',7],[],e,s,gg)
_(oBN,a2T)
cCN.wxXCkey=1
cCN.wxXCkey=3
_(r,oBN)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx2_5()
var e4T=_n('view')
_rz(z,e4T,'class',0,e,s,gg)
var b5T=_v()
_(e4T,b5T)
if(_oz(z,1,e,s,gg)){b5T.wxVkey=1
var x7T=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var o8T=_v()
_(x7T,o8T)
if(_oz(z,4,e,s,gg)){o8T.wxVkey=1
}
var f9T=_v()
_(x7T,f9T)
if(_oz(z,5,e,s,gg)){f9T.wxVkey=1
}
o8T.wxXCkey=1
f9T.wxXCkey=1
_(b5T,x7T)
}
var o6T=_v()
_(e4T,o6T)
if(_oz(z,6,e,s,gg)){o6T.wxVkey=1
}
b5T.wxXCkey=1
o6T.wxXCkey=1
_(r,e4T)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx2_6()
var hAU=_n('view')
var oBU=_mz(z,'navbar',['addtop',0,'bind:__l',1,'isback',1,'name',2,'vueId',3],[],e,s,gg)
_(hAU,oBU)
var cCU=_mz(z,'tnci-error',['bind:__l',5,'bind:refresh',1,'data-event-opts',2,'errType',3,'visible',4,'vueId',5],[],e,s,gg)
_(hAU,cCU)
_(r,hAU)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx2_7()
var lEU=_n('view')
_rz(z,lEU,'class',0,e,s,gg)
var aFU=_v()
_(lEU,aFU)
if(_oz(z,1,e,s,gg)){aFU.wxVkey=1
var eHU=_mz(z,'view',['bindtap',2,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var bIU=_mz(z,'uni-icons',['bind:__l',6,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(eHU,bIU)
_(aFU,eHU)
}
var oJU=_mz(z,'uni-popup',['bind:__l',12,'class',1,'data-ref',2,'safeArea',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(lEU,oJU)
var tGU=_v()
_(lEU,tGU)
if(_oz(z,18,e,s,gg)){tGU.wxVkey=1
}
var xKU=_mz(z,'tnci-error',['bind:__l',19,'bind:refresh',1,'class',2,'data-event-opts',3,'errType',4,'visible',5,'vueId',6],[],e,s,gg)
_(lEU,xKU)
aFU.wxXCkey=1
aFU.wxXCkey=3
tGU.wxXCkey=1
_(r,lEU)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx2_8()
var fMU=_n('view')
_rz(z,fMU,'class',0,e,s,gg)
var oPU=_n('view')
_rz(z,oPU,'class',1,e,s,gg)
var oRU=_mz(z,'navbar',['addtop',2,'bind:__l',1,'class',2,'isback',3,'name',4,'vueId',5],[],e,s,gg)
_(oPU,oRU)
var cQU=_v()
_(oPU,cQU)
if(_oz(z,8,e,s,gg)){cQU.wxVkey=1
}
var lSU=_n('view')
_rz(z,lSU,'class',9,e,s,gg)
var aTU=_v()
_(lSU,aTU)
if(_oz(z,10,e,s,gg)){aTU.wxVkey=1
}
var tUU=_v()
_(lSU,tUU)
if(_oz(z,11,e,s,gg)){tUU.wxVkey=1
var bWU=_v()
_(tUU,bWU)
if(_oz(z,12,e,s,gg)){bWU.wxVkey=1
}
bWU.wxXCkey=1
}
var eVU=_v()
_(lSU,eVU)
if(_oz(z,13,e,s,gg)){eVU.wxVkey=1
}
var oXU=_mz(z,'scroll-view',['bindscrolltolower',14,'class',1,'data-event-opts',2,'scrollY',3,'style',4],[],e,s,gg)
var xYU=_v()
_(oXU,xYU)
var oZU=function(c2U,f1U,h3U,gg){
var c5U=_mz(z,'view',['bindtap',23,'class',1,'data-event-opts',2],[],c2U,f1U,gg)
var o6U=_n('view')
_rz(z,o6U,'class',26,c2U,f1U,gg)
var l7U=_v()
_(o6U,l7U)
if(_oz(z,27,c2U,f1U,gg)){l7U.wxVkey=1
}
var a8U=_n('view')
_rz(z,a8U,'class',28,c2U,f1U,gg)
var bAV=_mz(z,'tnci-promotion',['bind:__l',29,'class',1,'goodsRebateInfo',2,'mallRebateMainSwicth',3,'money',4,'vueId',5],[],c2U,f1U,gg)
_(a8U,bAV)
var oBV=_n('view')
_rz(z,oBV,'class',35,c2U,f1U,gg)
var xCV=_v()
_(oBV,xCV)
if(_oz(z,36,c2U,f1U,gg)){xCV.wxVkey=1
}
var oDV=_v()
_(oBV,oDV)
if(_oz(z,37,c2U,f1U,gg)){oDV.wxVkey=1
}
var fEV=_v()
_(oBV,fEV)
if(_oz(z,38,c2U,f1U,gg)){fEV.wxVkey=1
}
xCV.wxXCkey=1
oDV.wxXCkey=1
fEV.wxXCkey=1
_(a8U,oBV)
var t9U=_v()
_(a8U,t9U)
if(_oz(z,39,c2U,f1U,gg)){t9U.wxVkey=1
var cFV=_v()
_(t9U,cFV)
if(_oz(z,40,c2U,f1U,gg)){cFV.wxVkey=1
}
cFV.wxXCkey=1
}
else{t9U.wxVkey=2
var hGV=_n('view')
_rz(z,hGV,'class',41,c2U,f1U,gg)
var oHV=_v()
_(hGV,oHV)
if(_oz(z,42,c2U,f1U,gg)){oHV.wxVkey=1
}
var cIV=_v()
_(hGV,cIV)
if(_oz(z,43,c2U,f1U,gg)){cIV.wxVkey=1
}
var oJV=_v()
_(hGV,oJV)
if(_oz(z,44,c2U,f1U,gg)){oJV.wxVkey=1
}
oHV.wxXCkey=1
cIV.wxXCkey=1
oJV.wxXCkey=1
_(t9U,hGV)
}
var e0U=_v()
_(a8U,e0U)
if(_oz(z,45,c2U,f1U,gg)){e0U.wxVkey=1
var lKV=_n('view')
_rz(z,lKV,'class',46,c2U,f1U,gg)
var tMV=_n('view')
_rz(z,tMV,'class',47,c2U,f1U,gg)
var eNV=_v()
_(tMV,eNV)
if(_oz(z,48,c2U,f1U,gg)){eNV.wxVkey=1
}
var bOV=_v()
_(tMV,bOV)
if(_oz(z,49,c2U,f1U,gg)){bOV.wxVkey=1
}
eNV.wxXCkey=1
bOV.wxXCkey=1
_(lKV,tMV)
var aLV=_v()
_(lKV,aLV)
if(_oz(z,50,c2U,f1U,gg)){aLV.wxVkey=1
}
aLV.wxXCkey=1
_(e0U,lKV)
}
t9U.wxXCkey=1
e0U.wxXCkey=1
_(o6U,a8U)
l7U.wxXCkey=1
_(c5U,o6U)
_(h3U,c5U)
return h3U
}
xYU.wxXCkey=4
_2z(z,21,oZU,e,s,gg,xYU,'item','index','index')
_(lSU,oXU)
aTU.wxXCkey=1
tUU.wxXCkey=1
eVU.wxXCkey=1
_(oPU,lSU)
cQU.wxXCkey=1
_(fMU,oPU)
var oPV=_mz(z,'uni-popup',['backgroundColor',51,'bind:__l',1,'class',2,'data-ref',3,'safeArea',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var xQV=_v()
_(oPV,xQV)
if(_oz(z,58,e,s,gg)){xQV.wxVkey=1
var oRV=_v()
_(xQV,oRV)
if(_oz(z,59,e,s,gg)){oRV.wxVkey=1
}
oRV.wxXCkey=1
}
xQV.wxXCkey=1
_(fMU,oPV)
var fSV=_mz(z,'uni-popup',['backgroundColor',60,'bind:__l',1,'class',2,'data-ref',3,'safeArea',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var cTV=_v()
_(fSV,cTV)
if(_oz(z,67,e,s,gg)){cTV.wxVkey=1
var hUV=_v()
_(cTV,hUV)
if(_oz(z,68,e,s,gg)){hUV.wxVkey=1
}
hUV.wxXCkey=1
}
cTV.wxXCkey=1
_(fMU,fSV)
var cNU=_v()
_(fMU,cNU)
if(_oz(z,69,e,s,gg)){cNU.wxVkey=1
}
var hOU=_v()
_(fMU,hOU)
if(_oz(z,70,e,s,gg)){hOU.wxVkey=1
var oVV=_mz(z,'tnci-bottom-tabbar',['bind:__l',71,'class',1,'vueId',2],[],e,s,gg)
_(hOU,oVV)
}
var cWV=_mz(z,'tnci-error',['bind:__l',74,'bind:refresh',1,'class',2,'data-event-opts',3,'errType',4,'visible',5,'vueId',6],[],e,s,gg)
_(fMU,cWV)
var oXV=_mz(z,'tnci-close-shop-notice',['bind:__l',81,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(fMU,oXV)
cNU.wxXCkey=1
hOU.wxXCkey=1
hOU.wxXCkey=3
_(r,fMU)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx2_9()
var aZV=_n('view')
_rz(z,aZV,'class',0,e,s,gg)
var e2V=_mz(z,'navbar',['addtop',1,'bind:__l',1,'class',2,'isback',3,'name',4,'vueId',5],[],e,s,gg)
_(aZV,e2V)
var b3V=_mz(z,'statu-calendar',['bind:__l',7,'bind:change',1,'class',2,'data-event-opts',3,'data-ref',4,'firstDay',5,'vueId',6],[],e,s,gg)
_(aZV,b3V)
var o4V=_mz(z,'scroll-view',['bindscroll',14,'bindscrolltolower',1,'class',2,'data-event-opts',3,'lowerThreshold',4,'scrollIntoView',5,'scrollWithAnimation',6,'scrollY',7,'style',8],[],e,s,gg)
var x5V=_v()
_(o4V,x5V)
if(_oz(z,23,e,s,gg)){x5V.wxVkey=1
}
var o6V=_v()
_(o4V,o6V)
var f7V=function(h9V,c8V,o0V,gg){
var oBW=_mz(z,'view',['bindtap',28,'class',1,'data-event-opts',2],[],h9V,c8V,gg)
var lCW=_n('view')
_rz(z,lCW,'class',31,h9V,c8V,gg)
var aDW=_mz(z,'tnci-promotion',['bind:__l',32,'class',1,'goodsRebateInfo',2,'mallRebateMainSwicth',3,'money',4,'vueId',5],[],h9V,c8V,gg)
_(lCW,aDW)
var tEW=_n('view')
_rz(z,tEW,'class',38,h9V,c8V,gg)
var bGW=_n('view')
_rz(z,bGW,'class',39,h9V,c8V,gg)
var oHW=_v()
_(bGW,oHW)
if(_oz(z,40,h9V,c8V,gg)){oHW.wxVkey=1
}
var xIW=_v()
_(bGW,xIW)
if(_oz(z,41,h9V,c8V,gg)){xIW.wxVkey=1
}
oHW.wxXCkey=1
xIW.wxXCkey=1
_(tEW,bGW)
var eFW=_v()
_(tEW,eFW)
if(_oz(z,42,h9V,c8V,gg)){eFW.wxVkey=1
}
eFW.wxXCkey=1
_(lCW,tEW)
var oJW=_n('view')
_rz(z,oJW,'class',43,h9V,c8V,gg)
var fKW=_v()
_(oJW,fKW)
if(_oz(z,44,h9V,c8V,gg)){fKW.wxVkey=1
}
var cLW=_v()
_(oJW,cLW)
if(_oz(z,45,h9V,c8V,gg)){cLW.wxVkey=1
}
var hMW=_v()
_(oJW,hMW)
if(_oz(z,46,h9V,c8V,gg)){hMW.wxVkey=1
}
fKW.wxXCkey=1
cLW.wxXCkey=1
hMW.wxXCkey=1
_(lCW,oJW)
_(oBW,lCW)
_(o0V,oBW)
return o0V
}
o6V.wxXCkey=4
_2z(z,26,f7V,e,s,gg,o6V,'item','index','index')
x5V.wxXCkey=1
_(aZV,o4V)
var t1V=_v()
_(aZV,t1V)
if(_oz(z,47,e,s,gg)){t1V.wxVkey=1
var oNW=_mz(z,'tnci-bottom-tabbar',['bind:__l',48,'class',1,'menuData',2,'vueId',3],[],e,s,gg)
_(t1V,oNW)
}
var cOW=_mz(z,'tnci-error',['bind:__l',52,'bind:refresh',1,'class',2,'data-event-opts',3,'errType',4,'visible',5,'vueId',6],[],e,s,gg)
_(aZV,cOW)
var oPW=_mz(z,'tnci-close-shop-notice',['bind:__l',59,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(aZV,oPW)
t1V.wxXCkey=1
t1V.wxXCkey=3
_(r,aZV)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/goods/buya.json'] = {"navigationBarTitleText":"填写信息","usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","uni-row":"/uni_modules/uni-row/components/uni-row/uni-row","uni-col":"/uni_modules/uni-row/components/uni-col/uni-col","uni-forms":"/uni_modules/uni-forms/components/uni-forms/uni-forms","uni-forms-item":"/uni_modules/uni-forms/components/uni-forms-item/uni-forms-item","uni-easyinput":"/uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput","uni-data-select":"/uni_modules/uni-data-select/components/uni-data-select/uni-data-select","uni-popup":"/uni_modules/uni-popup/components/uni-popup/uni-popup","uni-popup-dialog":"/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog","tnci-error":"/components/tnci-error/tnci-error","tnci-img-sign":"/components/tnci-img-sign/tnci-img-sign","tnci-privacy":"/components/tnci-privacy/tnci-privacy","navbar":"/components/navBar","vv-select-area":"/components/vv-select-area/vv-select-area","player-dialog":"/components/player-dialog/player-dialog","buy-calendar":"/components/buy-calendar/buy-calendar","buy-number":"/components/buy-number/buy-number","address-manage":"/components/address-manage","buy-coupon":"/components/buy-coupon/buy-coupon"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/buya.wxml'] = [$gwx2, './pages/goods/buya.wxml'];else __wxAppCode__['pages/goods/buya.wxml'] = $gwx2( './pages/goods/buya.wxml' );
		__wxAppCode__['pages/goods/cityList.json'] = {"navigationBarTitleText":"选择城市","usingComponents":{"tnci-privacy":"/components/tnci-privacy/tnci-privacy","navbar":"/components/navBar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/cityList.wxml'] = [$gwx2, './pages/goods/cityList.wxml'];else __wxAppCode__['pages/goods/cityList.wxml'] = $gwx2( './pages/goods/cityList.wxml' );
		__wxAppCode__['pages/goods/components/good-coupon.json'] = {"usingComponents":{"uni-popup":"/uni_modules/uni-popup/components/uni-popup/uni-popup"},"component":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/components/good-coupon.wxml'] = [$gwx2, './pages/goods/components/good-coupon.wxml'];else __wxAppCode__['pages/goods/components/good-coupon.wxml'] = $gwx2( './pages/goods/components/good-coupon.wxml' );
		__wxAppCode__['pages/goods/infoa.json'] = {"navigationBarTitleText":"产品详情","usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","tnci-countdown":"/components/tnci-countdown/tnci-countdown","tnci-promotion":"/components/tnci-promotion/tnci-promotion","mp-html":"/components/mp-html/mp-html","tnci-footer":"/components/tnci-footer/tnci-footer","uni-popup":"/uni_modules/uni-popup/components/uni-popup/uni-popup","uni-popup-dialog":"/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog","tnci-error":"/components/tnci-error/tnci-error","tnci-good-share":"/components/tnci-good-share/tnci-good-share","tnci-close-shop-notice":"/components/tnci-close-shop-notice/tnci-close-shop-notice","tnci-privacy":"/components/tnci-privacy/tnci-privacy","navbar":"/components/navBar","swiper-slider":"/components/swiper-slider/swiper-slider","good-spec-dialog":"/components/good-spec-dialog/good-spec-dialog","good-coupon":"/pages/goods/components/good-coupon"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/infoa.wxml'] = [$gwx2, './pages/goods/infoa.wxml'];else __wxAppCode__['pages/goods/infoa.wxml'] = $gwx2( './pages/goods/infoa.wxml' );
		__wxAppCode__['pages/goods/internationalCodeList.json'] = {"navigationBarTitleText":"国际区号","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/internationalCodeList.wxml'] = [$gwx2, './pages/goods/internationalCodeList.wxml'];else __wxAppCode__['pages/goods/internationalCodeList.wxml'] = $gwx2( './pages/goods/internationalCodeList.wxml' );
		__wxAppCode__['pages/goods/linka.json'] = {"navigationBarTitleText":"选座","usingComponents":{"tnci-error":"/components/tnci-error/tnci-error"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/linka.wxml'] = [$gwx2, './pages/goods/linka.wxml'];else __wxAppCode__['pages/goods/linka.wxml'] = $gwx2( './pages/goods/linka.wxml' );
		__wxAppCode__['pages/goods/linkafile.json'] = {"navigationBarTitleText":"文件预览","usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","uni-popup":"/uni_modules/uni-popup/components/uni-popup/uni-popup","tnci-error":"/components/tnci-error/tnci-error"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/linkafile.wxml'] = [$gwx2, './pages/goods/linkafile.wxml'];else __wxAppCode__['pages/goods/linkafile.wxml'] = $gwx2( './pages/goods/linkafile.wxml' );
		__wxAppCode__['pages/goods/lista.json'] = {"navigationBarTitleText":"产品列表","usingComponents":{"tnci-promotion":"/components/tnci-promotion/tnci-promotion","uni-popup":"/uni_modules/uni-popup/components/uni-popup/uni-popup","tnci-bottom-tabbar":"/components/tnci-bottom-tabbar/tnci-bottom-tabbar","tnci-error":"/components/tnci-error/tnci-error","tnci-close-shop-notice":"/components/tnci-close-shop-notice/tnci-close-shop-notice","navbar":"/components/navBar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/lista.wxml'] = [$gwx2, './pages/goods/lista.wxml'];else __wxAppCode__['pages/goods/lista.wxml'] = $gwx2( './pages/goods/lista.wxml' );
		__wxAppCode__['pages/goods/schedulingLista.json'] = {"navigationBarTitleText":"排期","usingComponents":{"statu-calendar":"/components/statu-calendar/statu-calendar","tnci-promotion":"/components/tnci-promotion/tnci-promotion","tnci-bottom-tabbar":"/components/tnci-bottom-tabbar/tnci-bottom-tabbar","tnci-error":"/components/tnci-error/tnci-error","tnci-close-shop-notice":"/components/tnci-close-shop-notice/tnci-close-shop-notice","navbar":"/components/navBar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/schedulingLista.wxml'] = [$gwx2, './pages/goods/schedulingLista.wxml'];else __wxAppCode__['pages/goods/schedulingLista.wxml'] = $gwx2( './pages/goods/schedulingLista.wxml' );
	
	define("pages/goods/common/vendor.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/common/vendor"],{233:function(n){n.exports=JSON.parse('{"list":[{"short":"AD","name":"安道尔共和国","en":"Andorra","tel":"376","flag":"../../static/flag/ad.png"},{"short":"AE","name":"阿拉伯联合酋长国","en":"UnitedArabEmirates","tel":"971","flag":"../../static/flag/ae.png"},{"short":"AF","name":"阿富汗","en":"Afghanistan","tel":"93","flag":"../../static/flag/af.png"},{"short":"AG","name":"安提瓜和巴布达","en":"AntiguaandBarbuda","tel":"1268","flag":"../../static/flag/ag.png"},{"short":"AI","name":"安圭拉岛","en":"Anguilla","tel":"1264","flag":"../../static/flag/ai.png"},{"short":"AL","name":"阿尔巴尼亚","en":"Albania","tel":"355","flag":"../../static/flag/al.png"},{"short":"AM","name":"阿美尼亚","en":"Armenia","tel":"374","flag":"../../static/flag/am.png"},{"short":"SH","name":"阿森松","en":"Ascension","tel":"247","flag":"../../static/flag/sh.png"},{"short":"AO","name":"安哥拉","en":"Angola","tel":"244","flag":"../../static/flag/ao.png"},{"short":"AR","name":"阿根廷","en":"Argentina","tel":"54","flag":"../../static/flag/ar.png"},{"short":"AT","name":"奥地利","en":"Austria","tel":"43","flag":"../../static/flag/at.png"},{"short":"AU","name":"澳大利亚","en":"Australia","tel":"61","flag":"../../static/flag/au.png"},{"short":"AZ","name":"阿塞拜疆","en":"Azerbaijan","tel":"994","flag":"../../static/flag/az.png"},{"short":"BB","name":"巴巴多斯","en":"Barbados","tel":"1246","flag":"../../static/flag/bb.png"},{"short":"BD","name":"孟加拉国","en":"Bangladesh","tel":"880","flag":"../../static/flag/bd.png"},{"short":"BE","name":"比利时","en":"Belgium","tel":"32","flag":"../../static/flag/be.png"},{"short":"BF","name":"布基纳法索","en":"Burkina-faso","tel":"226","flag":"../../static/flag/bf.png"},{"short":"BG","name":"保加利亚","en":"Bulgaria","tel":"359","flag":"../../static/flag/bg.png"},{"short":"BH","name":"巴林","en":"Bahrain","tel":"973","flag":"../../static/flag/bh.png"},{"short":"BI","name":"布隆迪","en":"Burundi","tel":"257","flag":"../../static/flag/bi.png"},{"short":"BJ","name":"贝宁","en":"Benin","tel":"229","flag":"../../static/flag/bj.png"},{"short":"BL","name":"巴勒斯坦","en":"Palestine","tel":"970","flag":"../../static/flag/bl.png"},{"short":"BM","name":"百慕大群岛","en":"BermudaIs.","tel":"1441","flag":"../../static/flag/bm.png"},{"short":"BN","name":"文莱","en":"Brunei","tel":"673","flag":"../../static/flag/bn.png"},{"short":"BO","name":"玻利维亚","en":"Bolivia","tel":"591","flag":"../../static/flag/bo.png"},{"short":"BR","name":"巴西","en":"Brazil","tel":"55","flag":"../../static/flag/br.png"},{"short":"BS","name":"巴哈马","en":"Bahamas","tel":"1242","flag":"../../static/flag/bs.png"},{"short":"BW","name":"博茨瓦纳","en":"Botswana","tel":"267","flag":"../../static/flag/bw.png"},{"short":"BY","name":"白俄罗斯","en":"Belarus","tel":"375","flag":"../../static/flag/by.png"},{"short":"BZ","name":"伯利兹","en":"Belize","tel":"501","flag":"../../static/flag/bz.png"},{"short":"CA","name":"加拿大","en":"Canada","tel":"1","flag":"../../static/flag/ca.png"},{"short":"","name":"开曼群岛","en":"CaymanIs.","tel":"1345","flag":"../../static/flag/.png"},{"short":"CF","name":"中非共和国","en":"CentralAfricanRepublic","tel":"236","flag":"../../static/flag/cf.png"},{"short":"CG","name":"刚果","en":"Congo","tel":"242","flag":"../../static/flag/cg.png"},{"short":"CH","name":"瑞士","en":"Switzerland","tel":"41","flag":"../../static/flag/ch.png"},{"short":"CK","name":"库克群岛","en":"CookIs.","tel":"682","flag":"../../static/flag/ck.png"},{"short":"CL","name":"智利","en":"Chile","tel":"56","flag":"../../static/flag/cl.png"},{"short":"CM","name":"喀麦隆","en":"Cameroon","tel":"237","flag":"../../static/flag/cm.png"},{"short":"CN","name":"中国","en":"China","tel":"86","flag":"../../static/flag/cn.png"},{"short":"CO","name":"哥伦比亚","en":"Colombia","tel":"57","flag":"../../static/flag/co.png"},{"short":"CR","name":"哥斯达黎加","en":"CostaRica","tel":"506","flag":"../../static/flag/cr.png"},{"short":"CU","name":"古巴","en":"Cuba","tel":"53","flag":"../../static/flag/cu.png"},{"short":"CY","name":"塞浦路斯","en":"Cyprus","tel":"357","flag":"../../static/flag/cy.png"},{"short":"CZ","name":"捷克","en":"CzechRepublic","tel":"420","flag":"../../static/flag/cz.png"},{"short":"DE","name":"德国","en":"Germany","tel":"49","flag":"../../static/flag/de.png"},{"short":"DJ","name":"吉布提","en":"Djibouti","tel":"253","flag":"../../static/flag/dj.png"},{"short":"DK","name":"丹麦","en":"Denmark","tel":"45","flag":"../../static/flag/dk.png"},{"short":"DO","name":"多米尼加共和国","en":"DominicaRep.","tel":"1890","flag":"../../static/flag/do.png"},{"short":"DZ","name":"阿尔及利亚","en":"Algeria","tel":"213","flag":"../../static/flag/dz.png"},{"short":"EC","name":"厄瓜多尔","en":"Ecuador","tel":"593","flag":"../../static/flag/ec.png"},{"short":"EE","name":"爱沙尼亚","en":"Estonia","tel":"372","flag":"../../static/flag/ee.png"},{"short":"EG","name":"埃及","en":"Egypt","tel":"20","flag":"../../static/flag/eg.png"},{"short":"ES","name":"西班牙","en":"Spain","tel":"34","flag":"../../static/flag/es.png"},{"short":"ET","name":"埃塞俄比亚","en":"Ethiopia","tel":"251","flag":"../../static/flag/et.png"},{"short":"FI","name":"芬兰","en":"Finland","tel":"358","flag":"../../static/flag/fi.png"},{"short":"FJ","name":"斐济","en":"Fiji","tel":"679","flag":"../../static/flag/fj.png"},{"short":"FR","name":"法国","en":"France","tel":"33","flag":"../../static/flag/fr.png"},{"short":"GA","name":"加蓬","en":"Gabon","tel":"241","flag":"../../static/flag/ga.png"},{"short":"GB","name":"英国","en":"UnitedKiongdom","tel":"44","flag":"../../static/flag/gb.png"},{"short":"GD","name":"格林纳达","en":"Grenada","tel":"1809","flag":"../../static/flag/gd.png"},{"short":"GE","name":"格鲁吉亚","en":"Georgia","tel":"995","flag":"../../static/flag/ge.png"},{"short":"GF","name":"法属圭亚那","en":"FrenchGuiana","tel":"594","flag":"../../static/flag/gf.png"},{"short":"GH","name":"加纳","en":"Ghana","tel":"233","flag":"../../static/flag/gh.png"},{"short":"GI","name":"直布罗陀","en":"Gibraltar","tel":"350","flag":"../../static/flag/gi.png"},{"short":"GM","name":"冈比亚","en":"Gambia","tel":"220","flag":"../../static/flag/gm.png"},{"short":"GN","name":"几内亚","en":"Guinea","tel":"224","flag":"../../static/flag/gn.png"},{"short":"GR","name":"希腊","en":"Greece","tel":"30","flag":"../../static/flag/gr.png"},{"short":"GT","name":"危地马拉","en":"Guatemala","tel":"502","flag":"../../static/flag/gt.png"},{"short":"GU","name":"关岛","en":"Guam","tel":"1671","flag":"../../static/flag/gu.png"},{"short":"GY","name":"圭亚那","en":"Guyana","tel":"592","flag":"../../static/flag/gy.png"},{"short":"HK","name":"香港(中国)","en":"Hongkong","tel":"852","flag":"../../static/flag/hk.png"},{"short":"HN","name":"洪都拉斯","en":"Honduras","tel":"504","flag":"../../static/flag/hn.png"},{"short":"HT","name":"海地","en":"Haiti","tel":"509","flag":"../../static/flag/ht.png"},{"short":"HU","name":"匈牙利","en":"Hungary","tel":"36","flag":"../../static/flag/hu.png"},{"short":"ID","name":"印度尼西亚","en":"Indonesia","tel":"62","flag":"../../static/flag/id.png"},{"short":"IE","name":"爱尔兰","en":"Ireland","tel":"353","flag":"../../static/flag/ie.png"},{"short":"IL","name":"以色列","en":"Israel","tel":"972","flag":"../../static/flag/il.png"},{"short":"IN","name":"印度","en":"India","tel":"91","flag":"../../static/flag/in.png"},{"short":"IQ","name":"伊拉克","en":"Iraq","tel":"964","flag":"../../static/flag/iq.png"},{"short":"IR","name":"伊朗","en":"Iran","tel":"98","flag":"../../static/flag/ir.png"},{"short":"IS","name":"冰岛","en":"Iceland","tel":"354","flag":"../../static/flag/is.png"},{"short":"IT","name":"意大利","en":"Italy","tel":"39","flag":"../../static/flag/it.png"},{"short":"","name":"科特迪瓦","en":"IvoryCoast","tel":"225","flag":"../../static/flag/.png"},{"short":"JM","name":"牙买加","en":"Jamaica","tel":"1876","flag":"../../static/flag/jm.png"},{"short":"JO","name":"约旦","en":"Jordan","tel":"962","flag":"../../static/flag/jo.png"},{"short":"JP","name":"日本","en":"Japan","tel":"81","flag":"../../static/flag/jp.png"},{"short":"KE","name":"肯尼亚","en":"Kenya","tel":"254","flag":"../../static/flag/ke.png"},{"short":"KG","name":"吉尔吉斯坦","en":"Kyrgyzstan","tel":"331","flag":"../../static/flag/kg.png"},{"short":"KH","name":"柬埔寨","en":"Kampuchea(Cambodia)","tel":"855","flag":"../../static/flag/kh.png"},{"short":"KP","name":"朝鲜","en":"NorthKorea","tel":"850","flag":"../../static/flag/kp.png"},{"short":"KR","name":"韩国","en":"Korea","tel":"82","flag":"../../static/flag/kr.png"},{"short":"KT","name":"科特迪瓦共和国","en":"RepublicofIvoryCoast","tel":"225","flag":"../../static/flag/kt.png"},{"short":"KW","name":"科威特","en":"Kuwait","tel":"965","flag":"../../static/flag/kw.png"},{"short":"KZ","name":"哈萨克斯坦","en":"Kazakstan","tel":"327","flag":"../../static/flag/kz.png"},{"short":"LA","name":"老挝","en":"Laos","tel":"856","flag":"../../static/flag/la.png"},{"short":"LB","name":"黎巴嫩","en":"Lebanon","tel":"961","flag":"../../static/flag/lb.png"},{"short":"LC","name":"圣卢西亚","en":"St.Lucia","tel":"1758","flag":"../../static/flag/lc.png"},{"short":"LI","name":"列支敦士登","en":"Liechtenstein","tel":"423","flag":"../../static/flag/li.png"},{"short":"LK","name":"斯里兰卡","en":"SriLanka","tel":"94","flag":"../../static/flag/lk.png"},{"short":"LR","name":"利比里亚","en":"Liberia","tel":"231","flag":"../../static/flag/lr.png"},{"short":"LS","name":"莱索托","en":"Lesotho","tel":"266","flag":"../../static/flag/ls.png"},{"short":"LT","name":"立陶宛","en":"Lithuania","tel":"370","flag":"../../static/flag/lt.png"},{"short":"LU","name":"卢森堡","en":"Luxembourg","tel":"352","flag":"../../static/flag/lu.png"},{"short":"LV","name":"拉脱维亚","en":"Latvia","tel":"371","flag":"../../static/flag/lv.png"},{"short":"LY","name":"利比亚","en":"Libya","tel":"218","flag":"../../static/flag/ly.png"},{"short":"MA","name":"摩洛哥","en":"Morocco","tel":"212","flag":"../../static/flag/ma.png"},{"short":"MC","name":"摩纳哥","en":"Monaco","tel":"377","flag":"../../static/flag/mc.png"},{"short":"MD","name":"摩尔多瓦","en":"Moldova,Republicof","tel":"373","flag":"../../static/flag/md.png"},{"short":"MG","name":"马达加斯加","en":"Madagascar","tel":"261","flag":"../../static/flag/mg.png"},{"short":"ML","name":"马里","en":"Mali","tel":"223","flag":"../../static/flag/ml.png"},{"short":"MM","name":"缅甸","en":"Burma","tel":"95","flag":"../../static/flag/mm.png"},{"short":"MN","name":"蒙古","en":"Mongolia","tel":"976","flag":"../../static/flag/mn.png"},{"short":"MO","name":"澳门（中国）","en":"Macao","tel":"853","flag":"../../static/flag/mo.png"},{"short":"MS","name":"蒙特塞拉特岛","en":"MontserratIs","tel":"1664","flag":"../../static/flag/ms.png"},{"short":"MT","name":"马耳他","en":"Malta","tel":"356","flag":"../../static/flag/mt.png"},{"short":"","name":"马里亚那群岛","en":"MarianaIs","tel":"1670","flag":"../../static/flag/.png"},{"short":"","name":"马提尼克","en":"Martinique","tel":"596","flag":"../../static/flag/.png"},{"short":"MU","name":"毛里求斯","en":"Mauritius","tel":"230","flag":"../../static/flag/mu.png"},{"short":"MV","name":"马尔代夫","en":"Maldives","tel":"960","flag":"../../static/flag/mv.png"},{"short":"MW","name":"马拉维","en":"Malawi","tel":"265","flag":"../../static/flag/mw.png"},{"short":"MX","name":"墨西哥","en":"Mexico","tel":"52","flag":"../../static/flag/mx.png"},{"short":"MY","name":"马来西亚","en":"Malaysia","tel":"60","flag":"../../static/flag/my.png"},{"short":"MZ","name":"莫桑比克","en":"Mozambique","tel":"258","flag":"../../static/flag/mz.png"},{"short":"NA","name":"纳米比亚","en":"Namibia","tel":"264","flag":"../../static/flag/na.png"},{"short":"NE","name":"尼日尔","en":"Niger","tel":"977","flag":"../../static/flag/ne.png"},{"short":"NG","name":"尼日利亚","en":"Nigeria","tel":"234","flag":"../../static/flag/ng.png"},{"short":"NI","name":"尼加拉瓜","en":"Nicaragua","tel":"505","flag":"../../static/flag/ni.png"},{"short":"NL","name":"荷兰","en":"Netherlands","tel":"31","flag":"../../static/flag/nl.png"},{"short":"NO","name":"挪威","en":"Norway","tel":"47","flag":"../../static/flag/no.png"},{"short":"NP","name":"尼泊尔","en":"Nepal","tel":"977","flag":"../../static/flag/np.png"},{"short":"NR","name":"瑙鲁","en":"Nauru","tel":"674","flag":"../../static/flag/nr.png"},{"short":"NZ","name":"新西兰","en":"NewZealand","tel":"64","flag":"../../static/flag/nz.png"},{"short":"OM","name":"阿曼","en":"Oman","tel":"968","flag":"../../static/flag/om.png"},{"short":"PA","name":"巴拿马","en":"Panama","tel":"507","flag":"../../static/flag/pa.png"},{"short":"PE","name":"秘鲁","en":"Peru","tel":"51","flag":"../../static/flag/pe.png"},{"short":"PF","name":"法属玻利尼西亚","en":"FrenchPolynesia","tel":"689","flag":"../../static/flag/pf.png"},{"short":"PG","name":"巴布亚新几内亚","en":"PapuaNewCuinea","tel":"675","flag":"../../static/flag/pg.png"},{"short":"PH","name":"菲律宾","en":"Philippines","tel":"63","flag":"../../static/flag/ph.png"},{"short":"PK","name":"巴基斯坦","en":"Pakistan","tel":"92","flag":"../../static/flag/pk.png"},{"short":"PL","name":"波兰","en":"Poland","tel":"48","flag":"../../static/flag/pl.png"},{"short":"PR","name":"波多黎各","en":"PuertoRico","tel":"1787","flag":"../../static/flag/pr.png"},{"short":"PT","name":"葡萄牙","en":"Portugal","tel":"351","flag":"../../static/flag/pt.png"},{"short":"PY","name":"巴拉圭","en":"Paraguay","tel":"595","flag":"../../static/flag/py.png"},{"short":"QA","name":"卡塔尔","en":"Qatar","tel":"974","flag":"../../static/flag/qa.png"},{"short":"","name":"留尼旺","en":"Reunion","tel":"262","flag":"../../static/flag/.png"},{"short":"RO","name":"罗马尼亚","en":"Romania","tel":"40","flag":"../../static/flag/ro.png"},{"short":"RU","name":"俄罗斯","en":"Russia","tel":"7","flag":"../../static/flag/ru.png"},{"short":"SA","name":"沙特阿拉伯","en":"SaudiArabia","tel":"966","flag":"../../static/flag/sa.png"},{"short":"SB","name":"所罗门群岛","en":"SolomonIs","tel":"677","flag":"../../static/flag/sb.png"},{"short":"SC","name":"塞舌尔","en":"Seychelles","tel":"248","flag":"../../static/flag/sc.png"},{"short":"SD","name":"苏丹","en":"Sudan","tel":"249","flag":"../../static/flag/sd.png"},{"short":"SE","name":"瑞典","en":"Sweden","tel":"46","flag":"../../static/flag/se.png"},{"short":"SG","name":"新加坡","en":"Singapore","tel":"65","flag":"../../static/flag/sg.png"},{"short":"SI","name":"斯洛文尼亚","en":"Slovenia","tel":"386","flag":"../../static/flag/si.png"},{"short":"SK","name":"斯洛伐克","en":"Slovakia","tel":"421","flag":"../../static/flag/sk.png"},{"short":"SL","name":"塞拉利昂","en":"SierraLeone","tel":"232","flag":"../../static/flag/sl.png"},{"short":"SM","name":"圣马力诺","en":"SanMarino","tel":"378","flag":"../../static/flag/sm.png"},{"short":"AS","name":"东萨摩亚(美)","en":"SamoaEastern","tel":"684","flag":"../../static/flag/as.png"},{"short":"WS","name":"西萨摩亚","en":"SanMarino","tel":"685","flag":"../../static/flag/ws.png"},{"short":"SN","name":"塞内加尔","en":"Senegal","tel":"221","flag":"../../static/flag/sn.png"},{"short":"SO","name":"索马里","en":"Somali","tel":"252","flag":"../../static/flag/so.png"},{"short":"SR","name":"苏里南","en":"Suriname","tel":"597","flag":"../../static/flag/sr.png"},{"short":"ST","name":"圣多美和普林西比","en":"SaoTomeandPrincipe","tel":"239","flag":"../../static/flag/st.png"},{"short":"SV","name":"萨尔瓦多","en":"EISalvador","tel":"503","flag":"../../static/flag/sv.png"},{"short":"SY","name":"叙利亚","en":"Syria","tel":"963","flag":"../../static/flag/sy.png"},{"short":"SZ","name":"斯威士兰","en":"Swaziland","tel":"268","flag":"../../static/flag/sz.png"},{"short":"TD","name":"乍得","en":"Chad","tel":"235","flag":"../../static/flag/td.png"},{"short":"TG","name":"多哥","en":"Togo","tel":"228","flag":"../../static/flag/tg.png"},{"short":"TH","name":"泰国","en":"Thailand","tel":"66","flag":"../../static/flag/th.png"},{"short":"TJ","name":"塔吉克斯坦","en":"Tajikstan","tel":"992","flag":"../../static/flag/tj.png"},{"short":"TM","name":"土库曼斯坦","en":"Turkmenistan","tel":"993","flag":"../../static/flag/tm.png"},{"short":"TN","name":"突尼斯","en":"Tunisia","tel":"216","flag":"../../static/flag/tn.png"},{"short":"TO","name":"汤加","en":"Tonga","tel":"676","flag":"../../static/flag/to.png"},{"short":"TR","name":"土耳其","en":"Turkey","tel":"90","flag":"../../static/flag/tr.png"},{"short":"TT","name":"特立尼达和多巴哥","en":"TrinidadandTobago","tel":"1809","flag":"../../static/flag/tt.png"},{"short":"TW","name":"台湾（中国）","en":"Taiwan","tel":"886","flag":"../../static/flag/tw.png"},{"short":"TZ","name":"坦桑尼亚","en":"Tanzania","tel":"255","flag":"../../static/flag/tz.png"},{"short":"UA","name":"乌克兰","en":"Ukraine","tel":"380","flag":"../../static/flag/ua.png"},{"short":"UG","name":"乌干达","en":"Uganda","tel":"256","flag":"../../static/flag/ug.png"},{"short":"US","name":"美国","en":"UnitedStatesofAmerica","tel":"1","flag":"../../static/flag/us.png"},{"short":"UY","name":"乌拉圭","en":"Uruguay","tel":"598","flag":"../../static/flag/uy.png"},{"short":"UZ","name":"乌兹别克斯坦","en":"Uzbekistan","tel":"233","flag":"../../static/flag/uz.png"},{"short":"VC","name":"圣文森特岛","en":"SaintVincent","tel":"1784","flag":"../../static/flag/vc.png"},{"short":"VE","name":"委内瑞拉","en":"Venezuela","tel":"58","flag":"../../static/flag/ve.png"},{"short":"VN","name":"越南","en":"Vietnam","tel":"84","flag":"../../static/flag/vn.png"},{"short":"YE","name":"也门","en":"Yemen","tel":"967","flag":"../../static/flag/ye.png"},{"short":"YU","name":"南斯拉夫","en":"Yugoslavia","tel":"381","flag":"../../static/flag/yu.png"},{"short":"ZA","name":"南非","en":"SouthAfrica","tel":"27","flag":"../../static/flag/za.png"},{"short":"ZM","name":"赞比亚","en":"Zambia","tel":"260","flag":"../../static/flag/zm.png"},{"short":"ZR","name":"扎伊尔","en":"Zaire","tel":"243","flag":"../../static/flag/zr.png"},{"short":"ZW","name":"津巴布韦","en":"Zimbabwe","tel":"263","flag":"../../static/flag/zw.png"}]}')},242:function(n,u,g){var i=g(243),h={WITH_TONE_MARK:"WITH_TONE_MARK",WITHOUT_TONE:"WITHOUT_TONE",WITH_TONE_NUMBER:"WITH_TONE_NUMBER",FIRST_LETTER:"FIRST_LETTER",convertToPinyinString:function(n,u,g){return i.PinyinHelper.convertToPinyinString(n,u,g)},getShortPinyin:function(n){return i.PinyinHelper.getShortPinyin(n)}};n.exports=h},243:function(n,u,g){var i=g(4);Object.defineProperty(u,"__esModule",{value:!0}),u.PinyinHelper=u.PinyinFormat=void 0;var h=i(g(23)),l=i(g(24)),t=g(244),d=g(248),f={WITH_TONE_MARK:"WITH_TONE_MARK",WITHOUT_TONE:"WITHOUT_TONE",WITH_TONE_NUMBER:"WITH_TONE_NUMBER",FIRST_LETTER:"FIRST_LETTER"};u.PinyinFormat=f;var a=t.PinyinResource.getPinyinResource(),e=t.PinyinResource.getMutilPinyinResource(),y="aeiouv",o="āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ",s=function(){function n(){(0,h.default)(this,n)}return(0,l.default)(n,null,[{key:"_convertWithToneNumber",value:function(n){for(var u=n.split(","),g=u.length-1;g>=0;g--){for(var i=!1,h=u[g].replace("ü","v"),l=h.length-1;l>=0;l--){var t=h.charAt(l);if(t<"a"||t>"z"){var d=o.indexOf(t),f=d%4+1,a=y.charAt((d-d%4)/4);u[g]=h.replace(t,a)+f,i=!0;break}}i||(u[g]=h+"5")}return u}},{key:"_convertWithoutTone",value:function(n){for(var u=o.length-1;u>=0;u--){var g=o.charAt(u),i=y.charAt((u-u%4)/4);n=n.replace(new RegExp(g,"gm"),i)}return n.replace("ü","v").split(",")}},{key:"_formatPinyin",value:function(n,u){return u==f.WITH_TONE_MARK?n.split(","):u==f.WITH_TONE_NUMBER?this._convertWithToneNumber(n):u==f.WITHOUT_TONE||u==f.FIRST_LETTER?this._convertWithoutTone(n):[]}},{key:"_convertToPinyinArray",value:function(n,u){var g=a[n];if(void 0!==g){for(var i=[],h=this._formatPinyin(g,u),l=0;l<h.length;l++)i.push(h[l]);return i}return[]}},{key:"_getWords",value:function(n){for(var u=1;u<6;u++){if(void 0!==e[n.substring(0,u)])return[n.substring(0,u)]}return[]}},{key:"convertToPinyinString",value:function(n,u,g){for(var i=[""],h=0,l=0,t=(n=d.ChineseHelper.convertToSimplifiedChinese(n)).length,a="";l<t;){var y=n.substring(l),o=this._getWords(y);if(0==o.length){var s=n.charAt(l);if(d.ChineseHelper.isChinese(s)||"〇"==s){var z=this._convertToPinyinArray(s,g);z.length>0?g==f.FIRST_LETTER?i[++h]=z[0].charAt(0):i[++h]=z[0]+u:i[h]+=n.charAt(l)}else i[h]+=n.charAt(l);l++}else{for(var c=o[o.length-1],j=(z=this._formatPinyin(e[c],g),0),x=z.length;j<x;j++)g==f.FIRST_LETTER?i[++h]=z[j].charAt(0):i[++h]=z[j]+u;l+=c.length}}for(l=0;l<i.length;++l)if(""!==i[l]){new RegExp(u+"$").test(i[l])?a+=i[l].replace("undefined","").substring(0,i[l].length-u.length)+u:a+=i[l].replace("undefined","")+u}return a[a.length-1]===u?a.substring(0,a.length-u.length):a}},{key:"getShortPinyin",value:function(n){return this.convertToPinyinString(n,"",f.FIRST_LETTER)}},{key:"hasMultiPinyin",value:function(n){var u=a[n];return void 0!==n&&u.split(",").length>1}},{key:"addPinyinDictResource",value:function(n){a=Object.assign(n,a)}},{key:"addMutilPinyinDictResource",value:function(n){e=Object.assign(n,e)}}]),n}();u.PinyinHelper=s},244:function(n,u,g){var i=g(4);Object.defineProperty(u,"__esModule",{value:!0}),u.PinyinResource=void 0;var h=i(g(23)),l=i(g(24)),t=g(245),d=g(246),f=g(247),a=function(){function n(){(0,h.default)(this,n)}return(0,l.default)(n,null,[{key:"getPinyinResource",value:function(){return f.pinyin_dict}},{key:"getMutilPinyinResource",value:function(){return d.mutil_pinyin_dict}},{key:"getChineseResource",value:function(){return t.chinese_dict}}]),n}();u.PinyinResource=a},245:function(n,u,g){var i=g(4);Object.defineProperty(u,"__esModule",{value:!0}),u.chinese_dict=void 0;var h,l=i(g(11)),t=(h={"臺":"台","萬":"万","與":"与","醜":"丑","專":"专","業":"业","叢":"丛","東":"东","絲":"丝","丟":"丢","兩":"两","嚴":"严","喪":"丧","個":"个","爿":"丬","豐":"丰","臨":"临","為":"为","麗":"丽","舉":"举","麼":"么","義":"义","烏":"乌","樂":"乐","喬":"乔","習":"习","鄉":"乡","書":"书","買":"买","亂":"乱","爭":"争","於":"于","虧":"亏","雲":"云","亙":"亘","亞":"亚","產":"产","畝":"亩","親":"亲","褻":"亵","嚲":"亸","億":"亿","僅":"仅","從":"从","侖":"仑","倉":"仓","儀":"仪","們":"们","價":"价","眾":"众","優":"优","夥":"伙","會":"会","傴":"伛","傘":"伞","偉":"伟","傳":"传","傷":"伤","倀":"伥","倫":"伦","傖":"伧","偽":"伪","佇":"伫","體":"体","餘":"余","傭":"佣","僉":"佥","俠":"侠","侶":"侣","僥":"侥","偵":"侦","側":"侧","僑":"侨","儈":"侩","儕":"侪","儂":"侬","俁":"俣","儔":"俦","儼":"俨","倆":"俩","儷":"俪","儉":"俭","債":"债","傾":"倾","傯":"偬","僂":"偻","僨":"偾","償":"偿","儻":"傥","儐":"傧","儲":"储","儺":"傩","兒":"儿","兌":"兑","兗":"兖","黨":"党","蘭":"兰","關":"关","興":"兴","茲":"兹","養":"养","獸":"兽","囅":"冁","內":"内","岡":"冈","冊":"册","寫":"写","軍":"军","農":"农","塚":"冢","馮":"冯","衝":"冲","決":"决","況":"况","凍":"冻","淨":"净","淒":"凄","準":"准","涼":"凉","淩":"凌","減":"减","湊":"凑","凜":"凛","幾":"几","鳳":"凤","鳧":"凫","憑":"凭","凱":"凯","擊":"击","氹":"凼","鑿":"凿","芻":"刍","劃":"划","劉":"刘","則":"则","剛":"刚","創":"创","刪":"删","彆":"别","剗":"刬","剄":"刭","製":"制","劊":"刽","劌":"刿","剴":"剀","劑":"剂","剮":"剐","劍":"剑","剝":"剥","劇":"剧","勸":"劝","辦":"办","務":"务","勱":"劢","動":"动","勵":"励","勁":"劲","勞":"劳","勢":"势","勳":"勋","猛":"勐","勩":"勚","勻":"匀","匭":"匦","匱":"匮","區":"区","醫":"医","華":"华","協":"协","單":"单","賣":"卖","盧":"卢","鹵":"卤","臥":"卧","衛":"卫","卻":"却","巹":"卺","廠":"厂","廳":"厅","曆":"历","厲":"厉","壓":"压","厭":"厌","厙":"厍","廁":"厕","廂":"厢","厴":"厣","廈":"厦","廚":"厨","廄":"厩","廝":"厮","縣":"县","參":"参","靉":"叆","靆":"叇","雙":"双","發":"发","變":"变","敘":"叙","疊":"叠","隻":"只","葉":"叶","號":"号","歎":"叹","嘰":"叽","籲":"吁","後":"后","嚇":"吓","呂":"吕","嗎":"吗","唚":"吣","噸":"吨","聽":"听","啟":"启","吳":"吴","嘸":"呒","囈":"呓","嘔":"呕","嚦":"呖","唄":"呗","員":"员","咼":"呙","嗆":"呛","嗚":"呜","嗬":"呵","詠":"咏","哢":"咔","嚨":"咙","嚀":"咛","噝":"咝","吒":"咤","谘":"咨","噅":"咴","鹹":"咸","呱":"哌","響":"响","啞":"哑","噠":"哒","嘵":"哓","嗶":"哔","噦":"哕","嘩":"哗","噲":"哙","嚌":"哜","噥":"哝","喲":"哟","嘜":"唛","嗊":"唝","嘮":"唠","啢":"唡","嗩":"唢","唕":"唣","喚":"唤","唿":"忽","嘖":"啧","嗇":"啬","囀":"啭","齧":"啮","囉":"啰","嘽":"啴","嘯":"啸","噴":"喷","嘍":"喽","嚳":"喾","囁":"嗫","噯":"嗳","噓":"嘘","嚶":"嘤","囑":"嘱","嚕":"噜","劈":"噼","囂":"嚣","謔":"嚯","團":"团","園":"园","囪":"囱","圍":"围","圇":"囵","國":"国","圖":"图","圓":"圆","聖":"圣","壙":"圹","場":"场","阪":"坂","壞":"坏","塊":"块","堅":"坚","壇":"坛","壢":"坜","壩":"坝","塢":"坞","墳":"坟","墜":"坠","壟":"垄"},(0,l.default)(h,"壟","垅"),(0,l.default)(h,"壚","垆"),(0,l.default)(h,"壘","垒"),(0,l.default)(h,"墾","垦"),(0,l.default)(h,"坰","垧"),(0,l.default)(h,"堊","垩"),(0,l.default)(h,"墊","垫"),(0,l.default)(h,"埡","垭"),(0,l.default)(h,"墶","垯"),(0,l.default)(h,"壋","垱"),(0,l.default)(h,"塏","垲"),(0,l.default)(h,"堖","垴"),(0,l.default)(h,"塒","埘"),(0,l.default)(h,"塤","埙"),(0,l.default)(h,"堝","埚"),(0,l.default)(h,"墊","埝"),(0,l.default)(h,"垵","埯"),(0,l.default)(h,"塹","堑"),(0,l.default)(h,"墮","堕"),(0,l.default)(h,"壪","塆"),(0,l.default)(h,"牆","墙"),(0,l.default)(h,"壯","壮"),(0,l.default)(h,"聲","声"),(0,l.default)(h,"殼","壳"),(0,l.default)(h,"壺","壶"),(0,l.default)(h,"壼","壸"),(0,l.default)(h,"處","处"),(0,l.default)(h,"備","备"),(0,l.default)(h,"複","复"),(0,l.default)(h,"夠","够"),(0,l.default)(h,"頭","头"),(0,l.default)(h,"誇","夸"),(0,l.default)(h,"夾","夹"),(0,l.default)(h,"奪","夺"),(0,l.default)(h,"奩","奁"),(0,l.default)(h,"奐","奂"),(0,l.default)(h,"奮","奋"),(0,l.default)(h,"獎","奖"),(0,l.default)(h,"奧","奥"),(0,l.default)(h,"妝","妆"),(0,l.default)(h,"婦","妇"),(0,l.default)(h,"媽","妈"),(0,l.default)(h,"嫵","妩"),(0,l.default)(h,"嫗","妪"),(0,l.default)(h,"媯","妫"),(0,l.default)(h,"姍","姗"),(0,l.default)(h,"薑","姜"),(0,l.default)(h,"婁","娄"),(0,l.default)(h,"婭","娅"),(0,l.default)(h,"嬈","娆"),(0,l.default)(h,"嬌","娇"),(0,l.default)(h,"孌","娈"),(0,l.default)(h,"娛","娱"),(0,l.default)(h,"媧","娲"),(0,l.default)(h,"嫻","娴"),(0,l.default)(h,"嫿","婳"),(0,l.default)(h,"嬰","婴"),(0,l.default)(h,"嬋","婵"),(0,l.default)(h,"嬸","婶"),(0,l.default)(h,"媼","媪"),(0,l.default)(h,"嬡","嫒"),(0,l.default)(h,"嬪","嫔"),(0,l.default)(h,"嬙","嫱"),(0,l.default)(h,"嬤","嬷"),(0,l.default)(h,"孫","孙"),(0,l.default)(h,"學","学"),(0,l.default)(h,"孿","孪"),(0,l.default)(h,"寧","宁"),(0,l.default)(h,"寶","宝"),(0,l.default)(h,"實","实"),(0,l.default)(h,"寵","宠"),(0,l.default)(h,"審","审"),(0,l.default)(h,"憲","宪"),(0,l.default)(h,"宮","宫"),(0,l.default)(h,"寬","宽"),(0,l.default)(h,"賓","宾"),(0,l.default)(h,"寢","寝"),(0,l.default)(h,"對","对"),(0,l.default)(h,"尋","寻"),(0,l.default)(h,"導","导"),(0,l.default)(h,"壽","寿"),(0,l.default)(h,"將","将"),(0,l.default)(h,"爾","尔"),(0,l.default)(h,"塵","尘"),(0,l.default)(h,"嘗","尝"),(0,l.default)(h,"堯","尧"),(0,l.default)(h,"尷","尴"),(0,l.default)(h,"屍","尸"),(0,l.default)(h,"儘","尽"),(0,l.default)(h,"層","层"),(0,l.default)(h,"屭","屃"),(0,l.default)(h,"屜","屉"),(0,l.default)(h,"屆","届"),(0,l.default)(h,"屬","属"),(0,l.default)(h,"屢","屡"),(0,l.default)(h,"屨","屦"),(0,l.default)(h,"嶼","屿"),(0,l.default)(h,"歲","岁"),(0,l.default)(h,"豈","岂"),(0,l.default)(h,"嶇","岖"),(0,l.default)(h,"崗","岗"),(0,l.default)(h,"峴","岘"),(0,l.default)(h,"嶴","岙"),(0,l.default)(h,"嵐","岚"),(0,l.default)(h,"島","岛"),(0,l.default)(h,"嶺","岭"),(0,l.default)(h,"嶽","岳"),(0,l.default)(h,"崠","岽"),(0,l.default)(h,"巋","岿"),(0,l.default)(h,"嶨","峃"),(0,l.default)(h,"嶧","峄"),(0,l.default)(h,"峽","峡"),(0,l.default)(h,"嶢","峣"),(0,l.default)(h,"嶠","峤"),(0,l.default)(h,"崢","峥"),(0,l.default)(h,"巒","峦"),(0,l.default)(h,"嶗","崂"),(0,l.default)(h,"崍","崃"),(0,l.default)(h,"嶮","崄"),(0,l.default)(h,"嶄","崭"),(0,l.default)(h,"嶸","嵘"),(0,l.default)(h,"嶔","嵚"),(0,l.default)(h,"崳","嵛"),(0,l.default)(h,"嶁","嵝"),(0,l.default)(h,"脊","嵴"),(0,l.default)(h,"巔","巅"),(0,l.default)(h,"鞏","巩"),(0,l.default)(h,"巰","巯"),(0,l.default)(h,"幣","币"),(0,l.default)(h,"帥","帅"),(0,l.default)(h,"師","师"),(0,l.default)(h,"幃","帏"),(0,l.default)(h,"帳","帐"),(0,l.default)(h,"簾","帘"),(0,l.default)(h,"幟","帜"),(0,l.default)(h,"帶","带"),(0,l.default)(h,"幀","帧"),(0,l.default)(h,"幫","帮"),(0,l.default)(h,"幬","帱"),(0,l.default)(h,"幘","帻"),(0,l.default)(h,"幗","帼"),(0,l.default)(h,"冪","幂"),(0,l.default)(h,"襆","幞"),(0,l.default)(h,"並","并"),(0,l.default)(h,"廣","广"),(0,l.default)(h,"莊","庄"),(0,l.default)(h,"慶","庆"),(0,l.default)(h,"廬","庐"),(0,l.default)(h,"廡","庑"),(0,l.default)(h,"庫","库"),(0,l.default)(h,"應","应"),(0,l.default)(h,"廟","庙"),(0,l.default)(h,"龐","庞"),(0,l.default)(h,"廢","废"),(0,l.default)(h,"廎","庼"),(0,l.default)(h,"廩","廪"),(0,l.default)(h,"開","开"),(0,l.default)(h,"異","异"),(0,l.default)(h,"棄","弃"),(0,l.default)(h,"張","张"),(0,l.default)(h,"彌","弥"),(0,l.default)(h,"弳","弪"),(0,l.default)(h,"彎","弯"),(0,l.default)(h,"彈","弹"),(0,l.default)(h,"強","强"),(0,l.default)(h,"歸","归"),(0,l.default)(h,"當","当"),(0,l.default)(h,"錄","录"),(0,l.default)(h,"彠","彟"),(0,l.default)(h,"彥","彦"),(0,l.default)(h,"徹","彻"),(0,l.default)(h,"徑","径"),(0,l.default)(h,"徠","徕"),(0,l.default)(h,"禦","御"),(0,l.default)(h,"憶","忆"),(0,l.default)(h,"懺","忏"),(0,l.default)(h,"誌","志"),(0,l.default)(h,"憂","忧"),(0,l.default)(h,"愾","忾"),(0,l.default)(h,"懷","怀"),(0,l.default)(h,"態","态"),(0,l.default)(h,"慫","怂"),(0,l.default)(h,"憮","怃"),(0,l.default)(h,"慪","怄"),(0,l.default)(h,"悵","怅"),(0,l.default)(h,"愴","怆"),(0,l.default)(h,"憐","怜"),(0,l.default)(h,"總","总"),(0,l.default)(h,"懟","怼"),(0,l.default)(h,"懌","怿"),(0,l.default)(h,"戀","恋"),(0,l.default)(h,"懇","恳"),(0,l.default)(h,"惡","恶"),(0,l.default)(h,"慟","恸"),(0,l.default)(h,"懨","恹"),(0,l.default)(h,"愷","恺"),(0,l.default)(h,"惻","恻"),(0,l.default)(h,"惱","恼"),(0,l.default)(h,"惲","恽"),(0,l.default)(h,"悅","悦"),(0,l.default)(h,"愨","悫"),(0,l.default)(h,"懸","悬"),(0,l.default)(h,"慳","悭"),(0,l.default)(h,"憫","悯"),(0,l.default)(h,"驚","惊"),(0,l.default)(h,"懼","惧"),(0,l.default)(h,"慘","惨"),(0,l.default)(h,"懲","惩"),(0,l.default)(h,"憊","惫"),(0,l.default)(h,"愜","惬"),(0,l.default)(h,"慚","惭"),(0,l.default)(h,"憚","惮"),(0,l.default)(h,"慣","惯"),(0,l.default)(h,"湣","愍"),(0,l.default)(h,"慍","愠"),(0,l.default)(h,"憤","愤"),(0,l.default)(h,"憒","愦"),(0,l.default)(h,"願","愿"),(0,l.default)(h,"懾","慑"),(0,l.default)(h,"憖","慭"),(0,l.default)(h,"怵","憷"),(0,l.default)(h,"懣","懑"),(0,l.default)(h,"懶","懒"),(0,l.default)(h,"懍","懔"),(0,l.default)(h,"戇","戆"),(0,l.default)(h,"戔","戋"),(0,l.default)(h,"戲","戏"),(0,l.default)(h,"戧","戗"),(0,l.default)(h,"戰","战"),(0,l.default)(h,"戩","戬"),(0,l.default)(h,"戶","户"),(0,l.default)(h,"紮","扎"),(0,l.default)(h,"撲","扑"),(0,l.default)(h,"扡","扦"),(0,l.default)(h,"執","执"),(0,l.default)(h,"擴","扩"),(0,l.default)(h,"捫","扪"),(0,l.default)(h,"掃","扫"),(0,l.default)(h,"揚","扬"),(0,l.default)(h,"擾","扰"),(0,l.default)(h,"撫","抚"),(0,l.default)(h,"拋","抛"),(0,l.default)(h,"摶","抟"),(0,l.default)(h,"摳","抠"),(0,l.default)(h,"掄","抡"),(0,l.default)(h,"搶","抢"),(0,l.default)(h,"護","护"),(0,l.default)(h,"報","报"),(0,l.default)(h,"擔","担"),(0,l.default)(h,"擬","拟"),(0,l.default)(h,"攏","拢"),(0,l.default)(h,"揀","拣"),(0,l.default)(h,"擁","拥"),(0,l.default)(h,"攔","拦"),(0,l.default)(h,"擰","拧"),(0,l.default)(h,"撥","拨"),(0,l.default)(h,"擇","择"),(0,l.default)(h,"拚","拼"),(0,l.default)(h,"掛","挂"),(0,l.default)(h,"摯","挚"),(0,l.default)(h,"攣","挛"),(0,l.default)(h,"掗","挜"),(0,l.default)(h,"撾","挝"),(0,l.default)(h,"撻","挞"),(0,l.default)(h,"挾","挟"),(0,l.default)(h,"撓","挠"),(0,l.default)(h,"擋","挡"),(0,l.default)(h,"撟","挢"),(0,l.default)(h,"掙","挣"),(0,l.default)(h,"擠","挤"),(0,l.default)(h,"揮","挥"),(0,l.default)(h,"撏","挦"),(0,l.default)(h,"撈","捞"),(0,l.default)(h,"損","损"),(0,l.default)(h,"撿","捡"),(0,l.default)(h,"換","换"),(0,l.default)(h,"搗","捣"),(0,l.default)(h,"據","据"),(0,l.default)(h,"撚","捻"),(0,l.default)(h,"擄","掳"),(0,l.default)(h,"摑","掴"),(0,l.default)(h,"擲","掷"),(0,l.default)(h,"撣","掸"),(0,l.default)(h,"摻","掺"),(0,l.default)(h,"摜","掼"),(0,l.default)(h,"摣","揸"),(0,l.default)(h,"攬","揽"),(0,l.default)(h,"撳","揿"),(0,l.default)(h,"攙","搀"),(0,l.default)(h,"擱","搁"),(0,l.default)(h,"摟","搂"),(0,l.default)(h,"攪","搅"),(0,l.default)(h,"攜","携"),(0,l.default)(h,"攝","摄"),(0,l.default)(h,"攄","摅"),(0,l.default)(h,"擺","摆"),(0,l.default)(h,"搖","摇"),(0,l.default)(h,"擯","摈"),(0,l.default)(h,"攤","摊"),(0,l.default)(h,"攖","撄"),(0,l.default)(h,"撐","撑"),(0,l.default)(h,"攆","撵"),(0,l.default)(h,"擷","撷"),(0,l.default)(h,"擼","撸"),(0,l.default)(h,"攛","撺"),(0,l.default)(h,"擻","擞"),(0,l.default)(h,"攢","攒"),(0,l.default)(h,"敵","敌"),(0,l.default)(h,"斂","敛"),(0,l.default)(h,"數","数"),(0,l.default)(h,"齋","斋"),(0,l.default)(h,"斕","斓"),(0,l.default)(h,"鬥","斗"),(0,l.default)(h,"斬","斩"),(0,l.default)(h,"斷","断"),(0,l.default)(h,"無","无"),(0,l.default)(h,"舊","旧"),(0,l.default)(h,"時","时"),(0,l.default)(h,"曠","旷"),(0,l.default)(h,"暘","旸"),(0,l.default)(h,"曇","昙"),(0,l.default)(h,"晝","昼"),(0,l.default)(h,"曨","昽"),(0,l.default)(h,"顯","显"),(0,l.default)(h,"晉","晋"),(0,l.default)(h,"曬","晒"),(0,l.default)(h,"曉","晓"),(0,l.default)(h,"曄","晔"),(0,l.default)(h,"暈","晕"),(0,l.default)(h,"暉","晖"),(0,l.default)(h,"暫","暂"),(0,l.default)(h,"曖","暧"),(0,l.default)(h,"劄","札"),(0,l.default)(h,"術","术"),(0,l.default)(h,"樸","朴"),(0,l.default)(h,"機","机"),(0,l.default)(h,"殺","杀"),(0,l.default)(h,"雜","杂"),(0,l.default)(h,"權","权"),(0,l.default)(h,"條","条"),(0,l.default)(h,"來","来"),(0,l.default)(h,"楊","杨"),(0,l.default)(h,"榪","杩"),(0,l.default)(h,"傑","杰"),(0,l.default)(h,"鬆","松"),(0,l.default)(h,"極","极"),(0,l.default)(h,"構","构"),(0,l.default)(h,"樅","枞"),(0,l.default)(h,"樞","枢"),(0,l.default)(h,"棗","枣"),(0,l.default)(h,"櫪","枥"),(0,l.default)(h,"梘","枧"),(0,l.default)(h,"棖","枨"),(0,l.default)(h,"槍","枪"),(0,l.default)(h,"楓","枫"),(0,l.default)(h,"梟","枭"),(0,l.default)(h,"櫃","柜"),(0,l.default)(h,"檸","柠"),(0,l.default)(h,"檉","柽"),(0,l.default)(h,"梔","栀"),(0,l.default)(h,"柵","栅"),(0,l.default)(h,"標","标"),(0,l.default)(h,"棧","栈"),(0,l.default)(h,"櫛","栉"),(0,l.default)(h,"櫳","栊"),(0,l.default)(h,"棟","栋"),(0,l.default)(h,"櫨","栌"),(0,l.default)(h,"櫟","栎"),(0,l.default)(h,"欄","栏"),(0,l.default)(h,"樹","树"),(0,l.default)(h,"棲","栖"),(0,l.default)(h,"樣","样"),(0,l.default)(h,"欒","栾"),(0,l.default)(h,"棬","桊"),(0,l.default)(h,"椏","桠"),(0,l.default)(h,"橈","桡"),(0,l.default)(h,"楨","桢"),(0,l.default)(h,"檔","档"),(0,l.default)(h,"榿","桤"),(0,l.default)(h,"橋","桥"),(0,l.default)(h,"樺","桦"),(0,l.default)(h,"檜","桧"),(0,l.default)(h,"槳","桨"),(0,l.default)(h,"樁","桩"),(0,l.default)(h,"夢","梦"),(0,l.default)(h,"檮","梼"),(0,l.default)(h,"棶","梾"),(0,l.default)(h,"檢","检"),(0,l.default)(h,"欞","棂"),(0,l.default)(h,"槨","椁"),(0,l.default)(h,"櫝","椟"),(0,l.default)(h,"槧","椠"),(0,l.default)(h,"欏","椤"),(0,l.default)(h,"橢","椭"),(0,l.default)(h,"樓","楼"),(0,l.default)(h,"欖","榄"),(0,l.default)(h,"櫬","榇"),(0,l.default)(h,"櫚","榈"),(0,l.default)(h,"櫸","榉"),(0,l.default)(h,"檟","槚"),(0,l.default)(h,"檻","槛"),(0,l.default)(h,"檳","槟"),(0,l.default)(h,"櫧","槠"),(0,l.default)(h,"橫","横"),(0,l.default)(h,"檣","樯"),(0,l.default)(h,"櫻","樱"),(0,l.default)(h,"櫫","橥"),(0,l.default)(h,"櫥","橱"),(0,l.default)(h,"櫓","橹"),(0,l.default)(h,"櫞","橼"),(0,l.default)(h,"簷","檐"),(0,l.default)(h,"檁","檩"),(0,l.default)(h,"歡","欢"),(0,l.default)(h,"歟","欤"),(0,l.default)(h,"歐","欧"),(0,l.default)(h,"殲","歼"),(0,l.default)(h,"歿","殁"),(0,l.default)(h,"殤","殇"),(0,l.default)(h,"殘","残"),(0,l.default)(h,"殞","殒"),(0,l.default)(h,"殮","殓"),(0,l.default)(h,"殫","殚"),(0,l.default)(h,"殯","殡"),(0,l.default)(h,"毆","殴"),(0,l.default)(h,"毀","毁"),(0,l.default)(h,"轂","毂"),(0,l.default)(h,"畢","毕"),(0,l.default)(h,"斃","毙"),(0,l.default)(h,"氈","毡"),(0,l.default)(h,"毿","毵"),(0,l.default)(h,"氌","氇"),(0,l.default)(h,"氣","气"),(0,l.default)(h,"氫","氢"),(0,l.default)(h,"氬","氩"),(0,l.default)(h,"氳","氲"),(0,l.default)(h,"彙","汇"),(0,l.default)(h,"漢","汉"),(0,l.default)(h,"汙","污"),(0,l.default)(h,"湯","汤"),(0,l.default)(h,"洶","汹"),(0,l.default)(h,"遝","沓"),(0,l.default)(h,"溝","沟"),(0,l.default)(h,"冇","没"),(0,l.default)(h,"灃","沣"),(0,l.default)(h,"漚","沤"),(0,l.default)(h,"瀝","沥"),(0,l.default)(h,"淪","沦"),(0,l.default)(h,"滄","沧"),(0,l.default)(h,"渢","沨"),(0,l.default)(h,"溈","沩"),(0,l.default)(h,"滬","沪"),(0,l.default)(h,"濔","沵"),(0,l.default)(h,"濘","泞"),(0,l.default)(h,"淚","泪"),(0,l.default)(h,"澩","泶"),(0,l.default)(h,"瀧","泷"),(0,l.default)(h,"瀘","泸"),(0,l.default)(h,"濼","泺"),(0,l.default)(h,"瀉","泻"),(0,l.default)(h,"潑","泼"),(0,l.default)(h,"澤","泽"),(0,l.default)(h,"涇","泾"),(0,l.default)(h,"潔","洁"),(0,l.default)(h,"灑","洒"),(0,l.default)(h,"窪","洼"),(0,l.default)(h,"浹","浃"),(0,l.default)(h,"淺","浅"),(0,l.default)(h,"漿","浆"),(0,l.default)(h,"澆","浇"),(0,l.default)(h,"湞","浈"),(0,l.default)(h,"溮","浉"),(0,l.default)(h,"濁","浊"),(0,l.default)(h,"測","测"),(0,l.default)(h,"澮","浍"),(0,l.default)(h,"濟","济"),(0,l.default)(h,"瀏","浏"),(0,l.default)(h,"滻","浐"),(0,l.default)(h,"渾","浑"),(0,l.default)(h,"滸","浒"),(0,l.default)(h,"濃","浓"),(0,l.default)(h,"潯","浔"),(0,l.default)(h,"濜","浕"),(0,l.default)(h,"塗","涂"),(0,l.default)(h,"湧","涌"),(0,l.default)(h,"濤","涛"),(0,l.default)(h,"澇","涝"),(0,l.default)(h,"淶","涞"),(0,l.default)(h,"漣","涟"),(0,l.default)(h,"潿","涠"),(0,l.default)(h,"渦","涡"),(0,l.default)(h,"溳","涢"),(0,l.default)(h,"渙","涣"),(0,l.default)(h,"滌","涤"),(0,l.default)(h,"潤","润"),(0,l.default)(h,"澗","涧"),(0,l.default)(h,"漲","涨"),(0,l.default)(h,"澀","涩"),(0,l.default)(h,"澱","淀"),(0,l.default)(h,"淵","渊"),(0,l.default)(h,"淥","渌"),(0,l.default)(h,"漬","渍"),(0,l.default)(h,"瀆","渎"),(0,l.default)(h,"漸","渐"),(0,l.default)(h,"澠","渑"),(0,l.default)(h,"漁","渔"),(0,l.default)(h,"瀋","渖"),(0,l.default)(h,"滲","渗"),(0,l.default)(h,"溫","温"),(0,l.default)(h,"遊","游"),(0,l.default)(h,"灣","湾"),(0,l.default)(h,"濕","湿"),(0,l.default)(h,"潰","溃"),(0,l.default)(h,"濺","溅"),(0,l.default)(h,"漵","溆"),(0,l.default)(h,"漊","溇"),(0,l.default)(h,"潷","滗"),(0,l.default)(h,"滾","滚"),(0,l.default)(h,"滯","滞"),(0,l.default)(h,"灩","滟"),(0,l.default)(h,"灄","滠"),(0,l.default)(h,"滿","满"),(0,l.default)(h,"瀅","滢"),(0,l.default)(h,"濾","滤"),(0,l.default)(h,"濫","滥"),(0,l.default)(h,"灤","滦"),(0,l.default)(h,"濱","滨"),(0,l.default)(h,"灘","滩"),(0,l.default)(h,"澦","滪"),(0,l.default)(h,"濫","漤"),(0,l.default)(h,"瀠","潆"),(0,l.default)(h,"瀟","潇"),(0,l.default)(h,"瀲","潋"),(0,l.default)(h,"濰","潍"),(0,l.default)(h,"潛","潜"),(0,l.default)(h,"瀦","潴"),(0,l.default)(h,"瀾","澜"),(0,l.default)(h,"瀨","濑"),(0,l.default)(h,"瀕","濒"),(0,l.default)(h,"灝","灏"),(0,l.default)(h,"滅","灭"),(0,l.default)(h,"燈","灯"),(0,l.default)(h,"靈","灵"),(0,l.default)(h,"災","灾"),(0,l.default)(h,"燦","灿"),(0,l.default)(h,"煬","炀"),(0,l.default)(h,"爐","炉"),(0,l.default)(h,"燉","炖"),(0,l.default)(h,"煒","炜"),(0,l.default)(h,"熗","炝"),(0,l.default)(h,"點","点"),(0,l.default)(h,"煉","炼"),(0,l.default)(h,"熾","炽"),(0,l.default)(h,"爍","烁"),(0,l.default)(h,"爛","烂"),(0,l.default)(h,"烴","烃"),(0,l.default)(h,"燭","烛"),(0,l.default)(h,"煙","烟"),(0,l.default)(h,"煩","烦"),(0,l.default)(h,"燒","烧"),(0,l.default)(h,"燁","烨"),(0,l.default)(h,"燴","烩"),(0,l.default)(h,"燙","烫"),(0,l.default)(h,"燼","烬"),(0,l.default)(h,"熱","热"),(0,l.default)(h,"煥","焕"),(0,l.default)(h,"燜","焖"),(0,l.default)(h,"燾","焘"),(0,l.default)(h,"煆","煅"),(0,l.default)(h,"糊","煳"),(0,l.default)(h,"溜","熘"),(0,l.default)(h,"愛","爱"),(0,l.default)(h,"爺","爷"),(0,l.default)(h,"牘","牍"),(0,l.default)(h,"犛","牦"),(0,l.default)(h,"牽","牵"),(0,l.default)(h,"犧","牺"),(0,l.default)(h,"犢","犊"),(0,l.default)(h,"強","强"),(0,l.default)(h,"狀","状"),(0,l.default)(h,"獷","犷"),(0,l.default)(h,"獁","犸"),(0,l.default)(h,"猶","犹"),(0,l.default)(h,"狽","狈"),(0,l.default)(h,"麅","狍"),(0,l.default)(h,"獮","狝"),(0,l.default)(h,"獰","狞"),(0,l.default)(h,"獨","独"),(0,l.default)(h,"狹","狭"),(0,l.default)(h,"獅","狮"),(0,l.default)(h,"獪","狯"),(0,l.default)(h,"猙","狰"),(0,l.default)(h,"獄","狱"),(0,l.default)(h,"猻","狲"),(0,l.default)(h,"獫","猃"),(0,l.default)(h,"獵","猎"),(0,l.default)(h,"獼","猕"),(0,l.default)(h,"玀","猡"),(0,l.default)(h,"豬","猪"),(0,l.default)(h,"貓","猫"),(0,l.default)(h,"蝟","猬"),(0,l.default)(h,"獻","献"),(0,l.default)(h,"獺","獭"),(0,l.default)(h,"璣","玑"),(0,l.default)(h,"璵","玙"),(0,l.default)(h,"瑒","玚"),(0,l.default)(h,"瑪","玛"),(0,l.default)(h,"瑋","玮"),(0,l.default)(h,"環","环"),(0,l.default)(h,"現","现"),(0,l.default)(h,"瑲","玱"),(0,l.default)(h,"璽","玺"),(0,l.default)(h,"瑉","珉"),(0,l.default)(h,"玨","珏"),(0,l.default)(h,"琺","珐"),(0,l.default)(h,"瓏","珑"),(0,l.default)(h,"璫","珰"),(0,l.default)(h,"琿","珲"),(0,l.default)(h,"璡","琎"),(0,l.default)(h,"璉","琏"),(0,l.default)(h,"瑣","琐"),(0,l.default)(h,"瓊","琼"),(0,l.default)(h,"瑤","瑶"),(0,l.default)(h,"璦","瑷"),(0,l.default)(h,"璿","璇"),(0,l.default)(h,"瓔","璎"),(0,l.default)(h,"瓚","瓒"),(0,l.default)(h,"甕","瓮"),(0,l.default)(h,"甌","瓯"),(0,l.default)(h,"電","电"),(0,l.default)(h,"畫","画"),(0,l.default)(h,"暢","畅"),(0,l.default)(h,"佘","畲"),(0,l.default)(h,"疇","畴"),(0,l.default)(h,"癤","疖"),(0,l.default)(h,"療","疗"),(0,l.default)(h,"瘧","疟"),(0,l.default)(h,"癘","疠"),(0,l.default)(h,"瘍","疡"),(0,l.default)(h,"鬁","疬"),(0,l.default)(h,"瘡","疮"),(0,l.default)(h,"瘋","疯"),(0,l.default)(h,"皰","疱"),(0,l.default)(h,"屙","疴"),(0,l.default)(h,"癰","痈"),(0,l.default)(h,"痙","痉"),(0,l.default)(h,"癢","痒"),(0,l.default)(h,"瘂","痖"),(0,l.default)(h,"癆","痨"),(0,l.default)(h,"瘓","痪"),(0,l.default)(h,"癇","痫"),(0,l.default)(h,"癡","痴"),(0,l.default)(h,"癉","瘅"),(0,l.default)(h,"瘮","瘆"),(0,l.default)(h,"瘞","瘗"),(0,l.default)(h,"瘺","瘘"),(0,l.default)(h,"癟","瘪"),(0,l.default)(h,"癱","瘫"),(0,l.default)(h,"癮","瘾"),(0,l.default)(h,"癭","瘿"),(0,l.default)(h,"癩","癞"),(0,l.default)(h,"癬","癣"),(0,l.default)(h,"癲","癫"),(0,l.default)(h,"臒","癯"),(0,l.default)(h,"皚","皑"),(0,l.default)(h,"皺","皱"),(0,l.default)(h,"皸","皲"),(0,l.default)(h,"盞","盏"),(0,l.default)(h,"鹽","盐"),(0,l.default)(h,"監","监"),(0,l.default)(h,"蓋","盖"),(0,l.default)(h,"盜","盗"),(0,l.default)(h,"盤","盘"),(0,l.default)(h,"瞘","眍"),(0,l.default)(h,"眥","眦"),(0,l.default)(h,"矓","眬"),(0,l.default)(h,"著","着"),(0,l.default)(h,"睜","睁"),(0,l.default)(h,"睞","睐"),(0,l.default)(h,"瞼","睑"),(0,l.default)(h,"瞞","瞒"),(0,l.default)(h,"矚","瞩"),(0,l.default)(h,"矯","矫"),(0,l.default)(h,"磯","矶"),(0,l.default)(h,"礬","矾"),(0,l.default)(h,"礦","矿"),(0,l.default)(h,"碭","砀"),(0,l.default)(h,"碼","码"),(0,l.default)(h,"磚","砖"),(0,l.default)(h,"硨","砗"),(0,l.default)(h,"硯","砚"),(0,l.default)(h,"碸","砜"),(0,l.default)(h,"礪","砺"),(0,l.default)(h,"礱","砻"),(0,l.default)(h,"礫","砾"),(0,l.default)(h,"礎","础"),(0,l.default)(h,"硜","硁"),(0,l.default)(h,"矽","硅"),(0,l.default)(h,"碩","硕"),(0,l.default)(h,"硤","硖"),(0,l.default)(h,"磽","硗"),(0,l.default)(h,"磑","硙"),(0,l.default)(h,"礄","硚"),(0,l.default)(h,"確","确"),(0,l.default)(h,"鹼","硷"),(0,l.default)(h,"礙","碍"),(0,l.default)(h,"磧","碛"),(0,l.default)(h,"磣","碜"),(0,l.default)(h,"堿","碱"),(0,l.default)(h,"镟","碹"),(0,l.default)(h,"滾","磙"),(0,l.default)(h,"禮","礼"),(0,l.default)(h,"禕","祎"),(0,l.default)(h,"禰","祢"),(0,l.default)(h,"禎","祯"),(0,l.default)(h,"禱","祷"),(0,l.default)(h,"禍","祸"),(0,l.default)(h,"稟","禀"),(0,l.default)(h,"祿","禄"),(0,l.default)(h,"禪","禅"),(0,l.default)(h,"離","离"),(0,l.default)(h,"禿","秃"),(0,l.default)(h,"稈","秆"),(0,l.default)(h,"種","种"),(0,l.default)(h,"積","积"),(0,l.default)(h,"稱","称"),(0,l.default)(h,"穢","秽"),(0,l.default)(h,"穠","秾"),(0,l.default)(h,"穭","稆"),(0,l.default)(h,"稅","税"),(0,l.default)(h,"穌","稣"),(0,l.default)(h,"穩","稳"),(0,l.default)(h,"穡","穑"),(0,l.default)(h,"窮","穷"),(0,l.default)(h,"竊","窃"),(0,l.default)(h,"竅","窍"),(0,l.default)(h,"窯","窑"),(0,l.default)(h,"竄","窜"),(0,l.default)(h,"窩","窝"),(0,l.default)(h,"窺","窥"),(0,l.default)(h,"竇","窦"),(0,l.default)(h,"窶","窭"),(0,l.default)(h,"豎","竖"),(0,l.default)(h,"競","竞"),(0,l.default)(h,"篤","笃"),(0,l.default)(h,"筍","笋"),(0,l.default)(h,"筆","笔"),(0,l.default)(h,"筧","笕"),(0,l.default)(h,"箋","笺"),(0,l.default)(h,"籠","笼"),(0,l.default)(h,"籩","笾"),(0,l.default)(h,"築","筑"),(0,l.default)(h,"篳","筚"),(0,l.default)(h,"篩","筛"),(0,l.default)(h,"簹","筜"),(0,l.default)(h,"箏","筝"),(0,l.default)(h,"籌","筹"),(0,l.default)(h,"簽","签"),(0,l.default)(h,"簡","简"),(0,l.default)(h,"籙","箓"),(0,l.default)(h,"簀","箦"),(0,l.default)(h,"篋","箧"),(0,l.default)(h,"籜","箨"),(0,l.default)(h,"籮","箩"),(0,l.default)(h,"簞","箪"),(0,l.default)(h,"簫","箫"),(0,l.default)(h,"簣","篑"),(0,l.default)(h,"簍","篓"),(0,l.default)(h,"籃","篮"),(0,l.default)(h,"籬","篱"),(0,l.default)(h,"籪","簖"),(0,l.default)(h,"籟","籁"),(0,l.default)(h,"糴","籴"),(0,l.default)(h,"類","类"),(0,l.default)(h,"秈","籼"),(0,l.default)(h,"糶","粜"),(0,l.default)(h,"糲","粝"),(0,l.default)(h,"粵","粤"),(0,l.default)(h,"糞","粪"),(0,l.default)(h,"糧","粮"),(0,l.default)(h,"糝","糁"),(0,l.default)(h,"餱","糇"),(0,l.default)(h,"係","系"),(0,l.default)(h,"緊","紧"),(0,l.default)(h,"縶","絷"),(0,l.default)(h,"糸","纟"),(0,l.default)(h,"糾","纠"),(0,l.default)(h,"紆","纡"),(0,l.default)(h,"紅","红"),(0,l.default)(h,"紂","纣"),(0,l.default)(h,"纖","纤"),(0,l.default)(h,"紇","纥"),(0,l.default)(h,"約","约"),(0,l.default)(h,"級","级"),(0,l.default)(h,"紈","纨"),(0,l.default)(h,"纊","纩"),(0,l.default)(h,"紀","纪"),(0,l.default)(h,"紉","纫"),(0,l.default)(h,"緯","纬"),(0,l.default)(h,"紜","纭"),(0,l.default)(h,"紘","纮"),(0,l.default)(h,"純","纯"),(0,l.default)(h,"紕","纰"),(0,l.default)(h,"紗","纱"),(0,l.default)(h,"綱","纲"),(0,l.default)(h,"納","纳"),(0,l.default)(h,"紝","纴"),(0,l.default)(h,"縱","纵"),(0,l.default)(h,"綸","纶"),(0,l.default)(h,"紛","纷"),(0,l.default)(h,"紙","纸"),(0,l.default)(h,"紋","纹"),(0,l.default)(h,"紡","纺"),(0,l.default)(h,"紵","纻"),(0,l.default)(h,"紖","纼"),(0,l.default)(h,"紐","纽"),(0,l.default)(h,"紓","纾"),(0,l.default)(h,"線","线"),(0,l.default)(h,"紺","绀"),(0,l.default)(h,"絏","绁"),(0,l.default)(h,"紱","绂"),(0,l.default)(h,"練","练"),(0,l.default)(h,"組","组"),(0,l.default)(h,"紳","绅"),(0,l.default)(h,"細","细"),(0,l.default)(h,"織","织"),(0,l.default)(h,"終","终"),(0,l.default)(h,"縐","绉"),(0,l.default)(h,"絆","绊"),(0,l.default)(h,"紼","绋"),(0,l.default)(h,"絀","绌"),(0,l.default)(h,"紹","绍"),(0,l.default)(h,"繹","绎"),(0,l.default)(h,"經","经"),(0,l.default)(h,"紿","绐"),(0,l.default)(h,"綁","绑"),(0,l.default)(h,"絨","绒"),(0,l.default)(h,"結","结"),(0,l.default)(h,"絝","绔"),(0,l.default)(h,"繞","绕"),(0,l.default)(h,"絰","绖"),(0,l.default)(h,"絎","绗"),(0,l.default)(h,"繪","绘"),(0,l.default)(h,"給","给"),(0,l.default)(h,"絢","绚"),(0,l.default)(h,"絳","绛"),(0,l.default)(h,"絡","络"),(0,l.default)(h,"絕","绝"),(0,l.default)(h,"絞","绞"),(0,l.default)(h,"統","统"),(0,l.default)(h,"綆","绠"),(0,l.default)(h,"綃","绡"),(0,l.default)(h,"絹","绢"),(0,l.default)(h,"繡","绣"),(0,l.default)(h,"綌","绤"),(0,l.default)(h,"綏","绥"),(0,l.default)(h,"絛","绦"),(0,l.default)(h,"繼","继"),(0,l.default)(h,"綈","绨"),(0,l.default)(h,"績","绩"),(0,l.default)(h,"緒","绪"),(0,l.default)(h,"綾","绫"),(0,l.default)(h,"緓","绬"),(0,l.default)(h,"續","续"),(0,l.default)(h,"綺","绮"),(0,l.default)(h,"緋","绯"),(0,l.default)(h,"綽","绰"),(0,l.default)(h,"緔","绱"),(0,l.default)(h,"緄","绲"),(0,l.default)(h,"繩","绳"),(0,l.default)(h,"維","维"),(0,l.default)(h,"綿","绵"),(0,l.default)(h,"綬","绶"),(0,l.default)(h,"繃","绷"),(0,l.default)(h,"綢","绸"),(0,l.default)(h,"綯","绹"),(0,l.default)(h,"綹","绺"),(0,l.default)(h,"綣","绻"),(0,l.default)(h,"綜","综"),(0,l.default)(h,"綻","绽"),(0,l.default)(h,"綰","绾"),(0,l.default)(h,"綠","绿"),(0,l.default)(h,"綴","缀"),(0,l.default)(h,"緇","缁"),(0,l.default)(h,"緙","缂"),(0,l.default)(h,"緗","缃"),(0,l.default)(h,"緘","缄"),(0,l.default)(h,"緬","缅"),(0,l.default)(h,"纜","缆"),(0,l.default)(h,"緹","缇"),(0,l.default)(h,"緲","缈"),(0,l.default)(h,"緝","缉"),(0,l.default)(h,"縕","缊"),(0,l.default)(h,"繢","缋"),(0,l.default)(h,"緦","缌"),(0,l.default)(h,"綞","缍"),(0,l.default)(h,"緞","缎"),(0,l.default)(h,"緶","缏"),(0,l.default)(h,"線","缐"),(0,l.default)(h,"緱","缑"),(0,l.default)(h,"縋","缒"),(0,l.default)(h,"緩","缓"),(0,l.default)(h,"締","缔"),(0,l.default)(h,"縷","缕"),(0,l.default)(h,"編","编"),(0,l.default)(h,"緡","缗"),(0,l.default)(h,"緣","缘"),(0,l.default)(h,"縉","缙"),(0,l.default)(h,"縛","缚"),(0,l.default)(h,"縟","缛"),(0,l.default)(h,"縝","缜"),(0,l.default)(h,"縫","缝"),(0,l.default)(h,"縗","缞"),(0,l.default)(h,"縞","缟"),(0,l.default)(h,"纏","缠"),(0,l.default)(h,"縭","缡"),(0,l.default)(h,"縊","缢"),(0,l.default)(h,"縑","缣"),(0,l.default)(h,"繽","缤"),(0,l.default)(h,"縹","缥"),(0,l.default)(h,"縵","缦"),(0,l.default)(h,"縲","缧"),(0,l.default)(h,"纓","缨"),(0,l.default)(h,"縮","缩"),(0,l.default)(h,"繆","缪"),(0,l.default)(h,"繅","缫"),(0,l.default)(h,"纈","缬"),(0,l.default)(h,"繚","缭"),(0,l.default)(h,"繕","缮"),(0,l.default)(h,"繒","缯"),(0,l.default)(h,"韁","缰"),(0,l.default)(h,"繾","缱"),(0,l.default)(h,"繰","缲"),(0,l.default)(h,"繯","缳"),(0,l.default)(h,"繳","缴"),(0,l.default)(h,"纘","缵"),(0,l.default)(h,"罌","罂"),(0,l.default)(h,"網","网"),(0,l.default)(h,"羅","罗"),(0,l.default)(h,"罰","罚"),(0,l.default)(h,"罷","罢"),(0,l.default)(h,"羆","罴"),(0,l.default)(h,"羈","羁"),(0,l.default)(h,"羥","羟"),(0,l.default)(h,"羨","羡"),(0,l.default)(h,"翹","翘"),(0,l.default)(h,"翽","翙"),(0,l.default)(h,"翬","翚"),(0,l.default)(h,"耮","耢"),(0,l.default)(h,"耬","耧"),(0,l.default)(h,"聳","耸"),(0,l.default)(h,"恥","耻"),(0,l.default)(h,"聶","聂"),(0,l.default)(h,"聾","聋"),(0,l.default)(h,"職","职"),(0,l.default)(h,"聹","聍"),(0,l.default)(h,"聯","联"),(0,l.default)(h,"聵","聩"),(0,l.default)(h,"聰","聪"),(0,l.default)(h,"肅","肃"),(0,l.default)(h,"腸","肠"),(0,l.default)(h,"膚","肤"),(0,l.default)(h,"膁","肷"),(0,l.default)(h,"腎","肾"),(0,l.default)(h,"腫","肿"),(0,l.default)(h,"脹","胀"),(0,l.default)(h,"脅","胁"),(0,l.default)(h,"膽","胆"),(0,l.default)(h,"勝","胜"),(0,l.default)(h,"朧","胧"),(0,l.default)(h,"腖","胨"),(0,l.default)(h,"臚","胪"),(0,l.default)(h,"脛","胫"),(0,l.default)(h,"膠","胶"),(0,l.default)(h,"脈","脉"),(0,l.default)(h,"膾","脍"),(0,l.default)(h,"臟","脏"),(0,l.default)(h,"臍","脐"),(0,l.default)(h,"腦","脑"),(0,l.default)(h,"膿","脓"),(0,l.default)(h,"臠","脔"),(0,l.default)(h,"腳","脚"),(0,l.default)(h,"脫","脱"),(0,l.default)(h,"腡","脶"),(0,l.default)(h,"臉","脸"),(0,l.default)(h,"臘","腊"),(0,l.default)(h,"醃","腌"),(0,l.default)(h,"膕","腘"),(0,l.default)(h,"齶","腭"),(0,l.default)(h,"膩","腻"),(0,l.default)(h,"靦","腼"),(0,l.default)(h,"膃","腽"),(0,l.default)(h,"騰","腾"),(0,l.default)(h,"臏","膑"),(0,l.default)(h,"臢","臜"),(0,l.default)(h,"輿","舆"),(0,l.default)(h,"艤","舣"),(0,l.default)(h,"艦","舰"),(0,l.default)(h,"艙","舱"),(0,l.default)(h,"艫","舻"),(0,l.default)(h,"艱","艰"),(0,l.default)(h,"豔","艳"),(0,l.default)(h,"艸","艹"),(0,l.default)(h,"藝","艺"),(0,l.default)(h,"節","节"),(0,l.default)(h,"羋","芈"),(0,l.default)(h,"薌","芗"),(0,l.default)(h,"蕪","芜"),(0,l.default)(h,"蘆","芦"),(0,l.default)(h,"蓯","苁"),(0,l.default)(h,"葦","苇"),(0,l.default)(h,"藶","苈"),(0,l.default)(h,"莧","苋"),(0,l.default)(h,"萇","苌"),(0,l.default)(h,"蒼","苍"),(0,l.default)(h,"苧","苎"),(0,l.default)(h,"蘇","苏"),(0,l.default)(h,"檾","苘"),(0,l.default)(h,"蘋","苹"),(0,l.default)(h,"範","范"),(0,l.default)(h,"莖","茎"),(0,l.default)(h,"蘢","茏"),(0,l.default)(h,"蔦","茑"),(0,l.default)(h,"塋","茔"),(0,l.default)(h,"煢","茕"),(0,l.default)(h,"繭","茧"),(0,l.default)(h,"荊","荆"),(0,l.default)(h,"薦","荐"),(0,l.default)(h,"薘","荙"),(0,l.default)(h,"莢","荚"),(0,l.default)(h,"蕘","荛"),(0,l.default)(h,"蓽","荜"),(0,l.default)(h,"蕎","荞"),(0,l.default)(h,"薈","荟"),(0,l.default)(h,"薺","荠"),(0,l.default)(h,"蕩","荡"),(0,l.default)(h,"榮","荣"),(0,l.default)(h,"葷","荤"),(0,l.default)(h,"滎","荥"),(0,l.default)(h,"犖","荦"),(0,l.default)(h,"熒","荧"),(0,l.default)(h,"蕁","荨"),(0,l.default)(h,"藎","荩"),(0,l.default)(h,"蓀","荪"),(0,l.default)(h,"蔭","荫"),(0,l.default)(h,"蕒","荬"),(0,l.default)(h,"葒","荭"),(0,l.default)(h,"葤","荮"),(0,l.default)(h,"藥","药"),(0,l.default)(h,"蒞","莅"),(0,l.default)(h,"蓧","莜"),(0,l.default)(h,"萊","莱"),(0,l.default)(h,"蓮","莲"),(0,l.default)(h,"蒔","莳"),(0,l.default)(h,"萵","莴"),(0,l.default)(h,"薟","莶"),(0,l.default)(h,"獲","获"),(0,l.default)(h,"蕕","莸"),(0,l.default)(h,"瑩","莹"),(0,l.default)(h,"鶯","莺"),(0,l.default)(h,"蓴","莼"),(0,l.default)(h,"蘀","萚"),(0,l.default)(h,"蘿","萝"),(0,l.default)(h,"螢","萤"),(0,l.default)(h,"營","营"),(0,l.default)(h,"縈","萦"),(0,l.default)(h,"蕭","萧"),(0,l.default)(h,"薩","萨"),(0,l.default)(h,"蔥","葱"),(0,l.default)(h,"蕆","蒇"),(0,l.default)(h,"蕢","蒉"),(0,l.default)(h,"蔣","蒋"),(0,l.default)(h,"蔞","蒌"),(0,l.default)(h,"藍","蓝"),(0,l.default)(h,"薊","蓟"),(0,l.default)(h,"蘺","蓠"),(0,l.default)(h,"蕷","蓣"),(0,l.default)(h,"鎣","蓥"),(0,l.default)(h,"驀","蓦"),(0,l.default)(h,"薔","蔷"),(0,l.default)(h,"蘞","蔹"),(0,l.default)(h,"藺","蔺"),(0,l.default)(h,"藹","蔼"),(0,l.default)(h,"蘄","蕲"),(0,l.default)(h,"蘊","蕴"),(0,l.default)(h,"藪","薮"),(0,l.default)(h,"槁","藁"),(0,l.default)(h,"蘚","藓"),(0,l.default)(h,"虜","虏"),(0,l.default)(h,"慮","虑"),(0,l.default)(h,"虛","虚"),(0,l.default)(h,"蟲","虫"),(0,l.default)(h,"虯","虬"),(0,l.default)(h,"蟣","虮"),(0,l.default)(h,"雖","虽"),(0,l.default)(h,"蝦","虾"),(0,l.default)(h,"蠆","虿"),(0,l.default)(h,"蝕","蚀"),(0,l.default)(h,"蟻","蚁"),(0,l.default)(h,"螞","蚂"),(0,l.default)(h,"蠶","蚕"),(0,l.default)(h,"蠔","蚝"),(0,l.default)(h,"蜆","蚬"),(0,l.default)(h,"蠱","蛊"),(0,l.default)(h,"蠣","蛎"),(0,l.default)(h,"蟶","蛏"),(0,l.default)(h,"蠻","蛮"),(0,l.default)(h,"蟄","蛰"),(0,l.default)(h,"蛺","蛱"),(0,l.default)(h,"蟯","蛲"),(0,l.default)(h,"螄","蛳"),(0,l.default)(h,"蠐","蛴"),(0,l.default)(h,"蛻","蜕"),(0,l.default)(h,"蝸","蜗"),(0,l.default)(h,"蠟","蜡"),(0,l.default)(h,"蠅","蝇"),(0,l.default)(h,"蟈","蝈"),(0,l.default)(h,"蟬","蝉"),(0,l.default)(h,"蠍","蝎"),(0,l.default)(h,"螻","蝼"),(0,l.default)(h,"蠑","蝾"),(0,l.default)(h,"螿","螀"),(0,l.default)(h,"蟎","螨"),(0,l.default)(h,"蠨","蟏"),(0,l.default)(h,"釁","衅"),(0,l.default)(h,"銜","衔"),(0,l.default)(h,"補","补"),(0,l.default)(h,"襯","衬"),(0,l.default)(h,"袞","衮"),(0,l.default)(h,"襖","袄"),(0,l.default)(h,"嫋","袅"),(0,l.default)(h,"褘","袆"),(0,l.default)(h,"襪","袜"),(0,l.default)(h,"襲","袭"),(0,l.default)(h,"襏","袯"),(0,l.default)(h,"裝","装"),(0,l.default)(h,"襠","裆"),(0,l.default)(h,"褌","裈"),(0,l.default)(h,"褳","裢"),(0,l.default)(h,"襝","裣"),(0,l.default)(h,"褲","裤"),(0,l.default)(h,"襇","裥"),(0,l.default)(h,"褸","褛"),(0,l.default)(h,"襤","褴"),(0,l.default)(h,"繈","襁"),(0,l.default)(h,"襴","襕"),(0,l.default)(h,"見","见"),(0,l.default)(h,"觀","观"),(0,l.default)(h,"覎","觃"),(0,l.default)(h,"規","规"),(0,l.default)(h,"覓","觅"),(0,l.default)(h,"視","视"),(0,l.default)(h,"覘","觇"),(0,l.default)(h,"覽","览"),(0,l.default)(h,"覺","觉"),(0,l.default)(h,"覬","觊"),(0,l.default)(h,"覡","觋"),(0,l.default)(h,"覿","觌"),(0,l.default)(h,"覥","觍"),(0,l.default)(h,"覦","觎"),(0,l.default)(h,"覯","觏"),(0,l.default)(h,"覲","觐"),(0,l.default)(h,"覷","觑"),(0,l.default)(h,"觴","觞"),(0,l.default)(h,"觸","触"),(0,l.default)(h,"觶","觯"),(0,l.default)(h,"讋","詟"),(0,l.default)(h,"譽","誉"),(0,l.default)(h,"謄","誊"),(0,l.default)(h,"訁","讠"),(0,l.default)(h,"計","计"),(0,l.default)(h,"訂","订"),(0,l.default)(h,"訃","讣"),(0,l.default)(h,"認","认"),(0,l.default)(h,"譏","讥"),(0,l.default)(h,"訐","讦"),(0,l.default)(h,"訌","讧"),(0,l.default)(h,"討","讨"),(0,l.default)(h,"讓","让"),(0,l.default)(h,"訕","讪"),(0,l.default)(h,"訖","讫"),(0,l.default)(h,"訓","训"),(0,l.default)(h,"議","议"),(0,l.default)(h,"訊","讯"),(0,l.default)(h,"記","记"),(0,l.default)(h,"訒","讱"),(0,l.default)(h,"講","讲"),(0,l.default)(h,"諱","讳"),(0,l.default)(h,"謳","讴"),(0,l.default)(h,"詎","讵"),(0,l.default)(h,"訝","讶"),(0,l.default)(h,"訥","讷"),(0,l.default)(h,"許","许"),(0,l.default)(h,"訛","讹"),(0,l.default)(h,"論","论"),(0,l.default)(h,"訩","讻"),(0,l.default)(h,"訟","讼"),(0,l.default)(h,"諷","讽"),(0,l.default)(h,"設","设"),(0,l.default)(h,"訪","访"),(0,l.default)(h,"訣","诀"),(0,l.default)(h,"證","证"),(0,l.default)(h,"詁","诂"),(0,l.default)(h,"訶","诃"),(0,l.default)(h,"評","评"),(0,l.default)(h,"詛","诅"),(0,l.default)(h,"識","识"),(0,l.default)(h,"詗","诇"),(0,l.default)(h,"詐","诈"),(0,l.default)(h,"訴","诉"),(0,l.default)(h,"診","诊"),(0,l.default)(h,"詆","诋"),(0,l.default)(h,"謅","诌"),(0,l.default)(h,"詞","词"),(0,l.default)(h,"詘","诎"),(0,l.default)(h,"詔","诏"),(0,l.default)(h,"詖","诐"),(0,l.default)(h,"譯","译"),(0,l.default)(h,"詒","诒"),(0,l.default)(h,"誆","诓"),(0,l.default)(h,"誄","诔"),(0,l.default)(h,"試","试"),(0,l.default)(h,"詿","诖"),(0,l.default)(h,"詩","诗"),(0,l.default)(h,"詰","诘"),(0,l.default)(h,"詼","诙"),(0,l.default)(h,"誠","诚"),(0,l.default)(h,"誅","诛"),(0,l.default)(h,"詵","诜"),(0,l.default)(h,"話","话"),(0,l.default)(h,"誕","诞"),(0,l.default)(h,"詬","诟"),(0,l.default)(h,"詮","诠"),(0,l.default)(h,"詭","诡"),(0,l.default)(h,"詢","询"),(0,l.default)(h,"詣","诣"),(0,l.default)(h,"諍","诤"),(0,l.default)(h,"該","该"),(0,l.default)(h,"詳","详"),(0,l.default)(h,"詫","诧"),(0,l.default)(h,"諢","诨"),(0,l.default)(h,"詡","诩"),(0,l.default)(h,"譸","诪"),(0,l.default)(h,"誡","诫"),(0,l.default)(h,"誣","诬"),(0,l.default)(h,"語","语"),(0,l.default)(h,"誚","诮"),(0,l.default)(h,"誤","误"),(0,l.default)(h,"誥","诰"),(0,l.default)(h,"誘","诱"),(0,l.default)(h,"誨","诲"),(0,l.default)(h,"誑","诳"),(0,l.default)(h,"說","说"),(0,l.default)(h,"誦","诵"),(0,l.default)(h,"誒","诶"),(0,l.default)(h,"請","请"),(0,l.default)(h,"諸","诸"),(0,l.default)(h,"諏","诹"),(0,l.default)(h,"諾","诺"),(0,l.default)(h,"讀","读"),(0,l.default)(h,"諑","诼"),(0,l.default)(h,"誹","诽"),(0,l.default)(h,"課","课"),(0,l.default)(h,"諉","诿"),(0,l.default)(h,"諛","谀"),(0,l.default)(h,"誰","谁"),(0,l.default)(h,"諗","谂"),(0,l.default)(h,"調","调"),(0,l.default)(h,"諂","谄"),(0,l.default)(h,"諒","谅"),(0,l.default)(h,"諄","谆"),(0,l.default)(h,"誶","谇"),(0,l.default)(h,"談","谈"),(0,l.default)(h,"誼","谊"),(0,l.default)(h,"謀","谋"),(0,l.default)(h,"諶","谌"),(0,l.default)(h,"諜","谍"),(0,l.default)(h,"謊","谎"),(0,l.default)(h,"諫","谏"),(0,l.default)(h,"諧","谐"),(0,l.default)(h,"謔","谑"),(0,l.default)(h,"謁","谒"),(0,l.default)(h,"謂","谓"),(0,l.default)(h,"諤","谔"),(0,l.default)(h,"諭","谕"),(0,l.default)(h,"諼","谖"),(0,l.default)(h,"讒","谗"),(0,l.default)(h,"諮","谘"),(0,l.default)(h,"諳","谙"),(0,l.default)(h,"諺","谚"),(0,l.default)(h,"諦","谛"),(0,l.default)(h,"謎","谜"),(0,l.default)(h,"諞","谝"),(0,l.default)(h,"諝","谞"),(0,l.default)(h,"謨","谟"),(0,l.default)(h,"讜","谠"),(0,l.default)(h,"謖","谡"),(0,l.default)(h,"謝","谢"),(0,l.default)(h,"謠","谣"),(0,l.default)(h,"謗","谤"),(0,l.default)(h,"諡","谥"),(0,l.default)(h,"謙","谦"),(0,l.default)(h,"謐","谧"),(0,l.default)(h,"謹","谨"),(0,l.default)(h,"謾","谩"),(0,l.default)(h,"謫","谪"),(0,l.default)(h,"譾","谫"),(0,l.default)(h,"謬","谬"),(0,l.default)(h,"譚","谭"),(0,l.default)(h,"譖","谮"),(0,l.default)(h,"譙","谯"),(0,l.default)(h,"讕","谰"),(0,l.default)(h,"譜","谱"),(0,l.default)(h,"譎","谲"),(0,l.default)(h,"讞","谳"),(0,l.default)(h,"譴","谴"),(0,l.default)(h,"譫","谵"),(0,l.default)(h,"讖","谶"),(0,l.default)(h,"穀","谷"),(0,l.default)(h,"豶","豮"),(0,l.default)(h,"貝","贝"),(0,l.default)(h,"貞","贞"),(0,l.default)(h,"負","负"),(0,l.default)(h,"貟","贠"),(0,l.default)(h,"貢","贡"),(0,l.default)(h,"財","财"),(0,l.default)(h,"責","责"),(0,l.default)(h,"賢","贤"),(0,l.default)(h,"敗","败"),(0,l.default)(h,"賬","账"),(0,l.default)(h,"貨","货"),(0,l.default)(h,"質","质"),(0,l.default)(h,"販","贩"),(0,l.default)(h,"貪","贪"),(0,l.default)(h,"貧","贫"),(0,l.default)(h,"貶","贬"),(0,l.default)(h,"購","购"),(0,l.default)(h,"貯","贮"),(0,l.default)(h,"貫","贯"),(0,l.default)(h,"貳","贰"),(0,l.default)(h,"賤","贱"),(0,l.default)(h,"賁","贲"),(0,l.default)(h,"貰","贳"),(0,l.default)(h,"貼","贴"),(0,l.default)(h,"貴","贵"),(0,l.default)(h,"貺","贶"),(0,l.default)(h,"貸","贷"),(0,l.default)(h,"貿","贸"),(0,l.default)(h,"費","费"),(0,l.default)(h,"賀","贺"),(0,l.default)(h,"貽","贻"),(0,l.default)(h,"賊","贼"),(0,l.default)(h,"贄","贽"),(0,l.default)(h,"賈","贾"),(0,l.default)(h,"賄","贿"),(0,l.default)(h,"貲","赀"),(0,l.default)(h,"賃","赁"),(0,l.default)(h,"賂","赂"),(0,l.default)(h,"贓","赃"),(0,l.default)(h,"資","资"),(0,l.default)(h,"賅","赅"),(0,l.default)(h,"贐","赆"),(0,l.default)(h,"賕","赇"),(0,l.default)(h,"賑","赈"),(0,l.default)(h,"賚","赉"),(0,l.default)(h,"賒","赊"),(0,l.default)(h,"賦","赋"),(0,l.default)(h,"賭","赌"),(0,l.default)(h,"齎","赍"),(0,l.default)(h,"贖","赎"),(0,l.default)(h,"賞","赏"),(0,l.default)(h,"賜","赐"),(0,l.default)(h,"贔","赑"),(0,l.default)(h,"賙","赒"),(0,l.default)(h,"賡","赓"),(0,l.default)(h,"賠","赔"),(0,l.default)(h,"賧","赕"),(0,l.default)(h,"賴","赖"),(0,l.default)(h,"賵","赗"),(0,l.default)(h,"贅","赘"),(0,l.default)(h,"賻","赙"),(0,l.default)(h,"賺","赚"),(0,l.default)(h,"賽","赛"),(0,l.default)(h,"賾","赜"),(0,l.default)(h,"贗","赝"),(0,l.default)(h,"讚","赞"),(0,l.default)(h,"贇","赟"),(0,l.default)(h,"贈","赠"),(0,l.default)(h,"贍","赡"),(0,l.default)(h,"贏","赢"),(0,l.default)(h,"贛","赣"),(0,l.default)(h,"赬","赪"),(0,l.default)(h,"趙","赵"),(0,l.default)(h,"趕","赶"),(0,l.default)(h,"趨","趋"),(0,l.default)(h,"趲","趱"),(0,l.default)(h,"躉","趸"),(0,l.default)(h,"躍","跃"),(0,l.default)(h,"蹌","跄"),(0,l.default)(h,"蹠","跖"),(0,l.default)(h,"躒","跞"),(0,l.default)(h,"踐","践"),(0,l.default)(h,"躂","跶"),(0,l.default)(h,"蹺","跷"),(0,l.default)(h,"蹕","跸"),(0,l.default)(h,"躚","跹"),(0,l.default)(h,"躋","跻"),(0,l.default)(h,"踴","踊"),(0,l.default)(h,"躊","踌"),(0,l.default)(h,"蹤","踪"),(0,l.default)(h,"躓","踬"),(0,l.default)(h,"躑","踯"),(0,l.default)(h,"躡","蹑"),(0,l.default)(h,"蹣","蹒"),(0,l.default)(h,"躕","蹰"),(0,l.default)(h,"躥","蹿"),(0,l.default)(h,"躪","躏"),(0,l.default)(h,"躦","躜"),(0,l.default)(h,"軀","躯"),(0,l.default)(h,"車","车"),(0,l.default)(h,"軋","轧"),(0,l.default)(h,"軌","轨"),(0,l.default)(h,"軒","轩"),(0,l.default)(h,"軑","轪"),(0,l.default)(h,"軔","轫"),(0,l.default)(h,"轉","转"),(0,l.default)(h,"軛","轭"),(0,l.default)(h,"輪","轮"),(0,l.default)(h,"軟","软"),(0,l.default)(h,"轟","轰"),(0,l.default)(h,"軲","轱"),(0,l.default)(h,"軻","轲"),(0,l.default)(h,"轤","轳"),(0,l.default)(h,"軸","轴"),(0,l.default)(h,"軹","轵"),(0,l.default)(h,"軼","轶"),(0,l.default)(h,"軤","轷"),(0,l.default)(h,"軫","轸"),(0,l.default)(h,"轢","轹"),(0,l.default)(h,"軺","轺"),(0,l.default)(h,"輕","轻"),(0,l.default)(h,"軾","轼"),(0,l.default)(h,"載","载"),(0,l.default)(h,"輊","轾"),(0,l.default)(h,"轎","轿"),(0,l.default)(h,"輈","辀"),(0,l.default)(h,"輇","辁"),(0,l.default)(h,"輅","辂"),(0,l.default)(h,"較","较"),(0,l.default)(h,"輒","辄"),(0,l.default)(h,"輔","辅"),(0,l.default)(h,"輛","辆"),(0,l.default)(h,"輦","辇"),(0,l.default)(h,"輩","辈"),(0,l.default)(h,"輝","辉"),(0,l.default)(h,"輥","辊"),(0,l.default)(h,"輞","辋"),(0,l.default)(h,"輬","辌"),(0,l.default)(h,"輟","辍"),(0,l.default)(h,"輜","辎"),(0,l.default)(h,"輳","辏"),(0,l.default)(h,"輻","辐"),(0,l.default)(h,"輯","辑"),(0,l.default)(h,"轀","辒"),(0,l.default)(h,"輸","输"),(0,l.default)(h,"轡","辔"),(0,l.default)(h,"轅","辕"),(0,l.default)(h,"轄","辖"),(0,l.default)(h,"輾","辗"),(0,l.default)(h,"轆","辘"),(0,l.default)(h,"轍","辙"),(0,l.default)(h,"轔","辚"),(0,l.default)(h,"辭","辞"),(0,l.default)(h,"辯","辩"),(0,l.default)(h,"辮","辫"),(0,l.default)(h,"邊","边"),(0,l.default)(h,"遼","辽"),(0,l.default)(h,"達","达"),(0,l.default)(h,"遷","迁"),(0,l.default)(h,"過","过"),(0,l.default)(h,"邁","迈"),(0,l.default)(h,"運","运"),(0,l.default)(h,"還","还"),(0,l.default)(h,"這","这"),(0,l.default)(h,"進","进"),(0,l.default)(h,"遠","远"),(0,l.default)(h,"違","违"),(0,l.default)(h,"連","连"),(0,l.default)(h,"遲","迟"),(0,l.default)(h,"邇","迩"),(0,l.default)(h,"逕","迳"),(0,l.default)(h,"跡","迹"),(0,l.default)(h,"適","适"),(0,l.default)(h,"選","选"),(0,l.default)(h,"遜","逊"),(0,l.default)(h,"遞","递"),(0,l.default)(h,"邐","逦"),(0,l.default)(h,"邏","逻"),(0,l.default)(h,"遺","遗"),(0,l.default)(h,"遙","遥"),(0,l.default)(h,"鄧","邓"),(0,l.default)(h,"鄺","邝"),(0,l.default)(h,"鄔","邬"),(0,l.default)(h,"郵","邮"),(0,l.default)(h,"鄒","邹"),(0,l.default)(h,"鄴","邺"),(0,l.default)(h,"鄰","邻"),(0,l.default)(h,"鬱","郁"),(0,l.default)(h,"郤","郄"),(0,l.default)(h,"郟","郏"),(0,l.default)(h,"鄶","郐"),(0,l.default)(h,"鄭","郑"),(0,l.default)(h,"鄆","郓"),(0,l.default)(h,"酈","郦"),(0,l.default)(h,"鄖","郧"),(0,l.default)(h,"鄲","郸"),(0,l.default)(h,"醞","酝"),(0,l.default)(h,"醱","酦"),(0,l.default)(h,"醬","酱"),(0,l.default)(h,"釅","酽"),(0,l.default)(h,"釃","酾"),(0,l.default)(h,"釀","酿"),(0,l.default)(h,"釋","释"),(0,l.default)(h,"裡","里"),(0,l.default)(h,"钜","鉅"),(0,l.default)(h,"鑒","鉴"),(0,l.default)(h,"鑾","銮"),(0,l.default)(h,"鏨","錾"),(0,l.default)(h,"釓","钆"),(0,l.default)(h,"釔","钇"),(0,l.default)(h,"針","针"),(0,l.default)(h,"釘","钉"),(0,l.default)(h,"釗","钊"),(0,l.default)(h,"釙","钋"),(0,l.default)(h,"釕","钌"),(0,l.default)(h,"釷","钍"),(0,l.default)(h,"釺","钎"),(0,l.default)(h,"釧","钏"),(0,l.default)(h,"釤","钐"),(0,l.default)(h,"鈒","钑"),(0,l.default)(h,"釩","钒"),(0,l.default)(h,"釣","钓"),(0,l.default)(h,"鍆","钔"),(0,l.default)(h,"釹","钕"),(0,l.default)(h,"鍚","钖"),(0,l.default)(h,"釵","钗"),(0,l.default)(h,"鈃","钘"),(0,l.default)(h,"鈣","钙"),(0,l.default)(h,"鈈","钚"),(0,l.default)(h,"鈦","钛"),(0,l.default)(h,"鈍","钝"),(0,l.default)(h,"鈔","钞"),(0,l.default)(h,"鐘","钟"),(0,l.default)(h,"鈉","钠"),(0,l.default)(h,"鋇","钡"),(0,l.default)(h,"鋼","钢"),(0,l.default)(h,"鈑","钣"),(0,l.default)(h,"鈐","钤"),(0,l.default)(h,"鑰","钥"),(0,l.default)(h,"欽","钦"),(0,l.default)(h,"鈞","钧"),(0,l.default)(h,"鎢","钨"),(0,l.default)(h,"鉤","钩"),(0,l.default)(h,"鈧","钪"),(0,l.default)(h,"鈁","钫"),(0,l.default)(h,"鈥","钬"),(0,l.default)(h,"鈄","钭"),(0,l.default)(h,"鈕","钮"),(0,l.default)(h,"鈀","钯"),(0,l.default)(h,"鈺","钰"),(0,l.default)(h,"錢","钱"),(0,l.default)(h,"鉦","钲"),(0,l.default)(h,"鉗","钳"),(0,l.default)(h,"鈷","钴"),(0,l.default)(h,"缽","钵"),(0,l.default)(h,"鈳","钶"),(0,l.default)(h,"鉕","钷"),(0,l.default)(h,"鈽","钸"),(0,l.default)(h,"鈸","钹"),(0,l.default)(h,"鉞","钺"),(0,l.default)(h,"鑽","钻"),(0,l.default)(h,"鉬","钼"),(0,l.default)(h,"鉭","钽"),(0,l.default)(h,"鉀","钾"),(0,l.default)(h,"鈿","钿"),(0,l.default)(h,"鈾","铀"),(0,l.default)(h,"鐵","铁"),(0,l.default)(h,"鉑","铂"),(0,l.default)(h,"鈴","铃"),(0,l.default)(h,"鑠","铄"),(0,l.default)(h,"鉛","铅"),(0,l.default)(h,"鉚","铆"),(0,l.default)(h,"鈰","铈"),(0,l.default)(h,"鉉","铉"),(0,l.default)(h,"鉈","铊"),(0,l.default)(h,"鉍","铋"),(0,l.default)(h,"鈹","铍"),(0,l.default)(h,"鐸","铎"),(0,l.default)(h,"鉶","铏"),(0,l.default)(h,"銬","铐"),(0,l.default)(h,"銠","铑"),(0,l.default)(h,"鉺","铒"),(0,l.default)(h,"銪","铕"),(0,l.default)(h,"鋏","铗"),(0,l.default)(h,"鋣","铘"),(0,l.default)(h,"鐃","铙"),(0,l.default)(h,"銍","铚"),(0,l.default)(h,"鐺","铛"),(0,l.default)(h,"銅","铜"),(0,l.default)(h,"鋁","铝"),(0,l.default)(h,"銱","铞"),(0,l.default)(h,"銦","铟"),(0,l.default)(h,"鎧","铠"),(0,l.default)(h,"鍘","铡"),(0,l.default)(h,"銖","铢"),(0,l.default)(h,"銑","铣"),(0,l.default)(h,"鋌","铤"),(0,l.default)(h,"銩","铥"),(0,l.default)(h,"銛","铦"),(0,l.default)(h,"鏵","铧"),(0,l.default)(h,"銓","铨"),(0,l.default)(h,"鉿","铪"),(0,l.default)(h,"銚","铫"),(0,l.default)(h,"鉻","铬"),(0,l.default)(h,"銘","铭"),(0,l.default)(h,"錚","铮"),(0,l.default)(h,"銫","铯"),(0,l.default)(h,"鉸","铰"),(0,l.default)(h,"銥","铱"),(0,l.default)(h,"鏟","铲"),(0,l.default)(h,"銃","铳"),(0,l.default)(h,"鐋","铴"),(0,l.default)(h,"銨","铵"),(0,l.default)(h,"銀","银"),(0,l.default)(h,"銣","铷"),(0,l.default)(h,"鑄","铸"),(0,l.default)(h,"鐒","铹"),(0,l.default)(h,"鋪","铺"),(0,l.default)(h,"鋙","铻"),(0,l.default)(h,"錸","铼"),(0,l.default)(h,"鋱","铽"),(0,l.default)(h,"鏈","链"),(0,l.default)(h,"鏗","铿"),(0,l.default)(h,"銷","销"),(0,l.default)(h,"鎖","锁"),(0,l.default)(h,"鋰","锂"),(0,l.default)(h,"鋥","锃"),(0,l.default)(h,"鋤","锄"),(0,l.default)(h,"鍋","锅"),(0,l.default)(h,"鋯","锆"),(0,l.default)(h,"鋨","锇"),(0,l.default)(h,"鏽","锈"),(0,l.default)(h,"銼","锉"),(0,l.default)(h,"鋝","锊"),(0,l.default)(h,"鋒","锋"),(0,l.default)(h,"鋅","锌"),(0,l.default)(h,"鋶","锍"),(0,l.default)(h,"鐦","锎"),(0,l.default)(h,"鐧","锏"),(0,l.default)(h,"銳","锐"),(0,l.default)(h,"銻","锑"),(0,l.default)(h,"鋃","锒"),(0,l.default)(h,"鋟","锓"),(0,l.default)(h,"鋦","锔"),(0,l.default)(h,"錒","锕"),(0,l.default)(h,"錆","锖"),(0,l.default)(h,"鍺","锗"),(0,l.default)(h,"錯","错"),(0,l.default)(h,"錨","锚"),(0,l.default)(h,"錡","锜"),(0,l.default)(h,"錁","锞"),(0,l.default)(h,"錕","锟"),(0,l.default)(h,"錩","锠"),(0,l.default)(h,"錫","锡"),(0,l.default)(h,"錮","锢"),(0,l.default)(h,"鑼","锣"),(0,l.default)(h,"錘","锤"),(0,l.default)(h,"錐","锥"),(0,l.default)(h,"錦","锦"),(0,l.default)(h,"鍁","锨"),(0,l.default)(h,"錈","锩"),(0,l.default)(h,"錇","锫"),(0,l.default)(h,"錟","锬"),(0,l.default)(h,"錠","锭"),(0,l.default)(h,"鍵","键"),(0,l.default)(h,"鋸","锯"),(0,l.default)(h,"錳","锰"),(0,l.default)(h,"錙","锱"),(0,l.default)(h,"鍥","锲"),(0,l.default)(h,"鍈","锳"),(0,l.default)(h,"鍇","锴"),(0,l.default)(h,"鏘","锵"),(0,l.default)(h,"鍶","锶"),(0,l.default)(h,"鍔","锷"),(0,l.default)(h,"鍤","锸"),(0,l.default)(h,"鍬","锹"),(0,l.default)(h,"鍾","锺"),(0,l.default)(h,"鍛","锻"),(0,l.default)(h,"鎪","锼"),(0,l.default)(h,"鍠","锽"),(0,l.default)(h,"鍰","锾"),(0,l.default)(h,"鎄","锿"),(0,l.default)(h,"鍍","镀"),(0,l.default)(h,"鎂","镁"),(0,l.default)(h,"鏤","镂"),(0,l.default)(h,"鎡","镃"),(0,l.default)(h,"鏌","镆"),(0,l.default)(h,"鎮","镇"),(0,l.default)(h,"鎛","镈"),(0,l.default)(h,"鎘","镉"),(0,l.default)(h,"鑷","镊"),(0,l.default)(h,"鐫","镌"),(0,l.default)(h,"鎳","镍"),(0,l.default)(h,"鎿","镎"),(0,l.default)(h,"鎦","镏"),(0,l.default)(h,"鎬","镐"),(0,l.default)(h,"鎊","镑"),(0,l.default)(h,"鎰","镒"),(0,l.default)(h,"鎔","镕"),(0,l.default)(h,"鏢","镖"),(0,l.default)(h,"鏜","镗"),(0,l.default)(h,"鏍","镙"),(0,l.default)(h,"鏰","镚"),(0,l.default)(h,"鏞","镛"),(0,l.default)(h,"鏡","镜"),(0,l.default)(h,"鏑","镝"),(0,l.default)(h,"鏃","镞"),(0,l.default)(h,"鏇","镟"),(0,l.default)(h,"鏐","镠"),(0,l.default)(h,"鐔","镡"),(0,l.default)(h,"钁","镢"),(0,l.default)(h,"鐐","镣"),(0,l.default)(h,"鏷","镤"),(0,l.default)(h,"鑥","镥"),(0,l.default)(h,"鐓","镦"),(0,l.default)(h,"鑭","镧"),(0,l.default)(h,"鐠","镨"),(0,l.default)(h,"鑹","镩"),(0,l.default)(h,"鏹","镪"),(0,l.default)(h,"鐙","镫"),(0,l.default)(h,"鑊","镬"),(0,l.default)(h,"鐳","镭"),(0,l.default)(h,"鐶","镮"),(0,l.default)(h,"鐲","镯"),(0,l.default)(h,"鐮","镰"),(0,l.default)(h,"鐿","镱"),(0,l.default)(h,"鑔","镲"),(0,l.default)(h,"鑣","镳"),(0,l.default)(h,"鑞","镴"),(0,l.default)(h,"鑲","镶"),(0,l.default)(h,"長","长"),(0,l.default)(h,"門","门"),(0,l.default)(h,"閂","闩"),(0,l.default)(h,"閃","闪"),(0,l.default)(h,"閆","闫"),(0,l.default)(h,"閈","闬"),(0,l.default)(h,"閉","闭"),(0,l.default)(h,"問","问"),(0,l.default)(h,"闖","闯"),(0,l.default)(h,"閏","闰"),(0,l.default)(h,"闈","闱"),(0,l.default)(h,"閒","闲"),(0,l.default)(h,"閎","闳"),(0,l.default)(h,"間","间"),(0,l.default)(h,"閔","闵"),(0,l.default)(h,"閌","闶"),(0,l.default)(h,"悶","闷"),(0,l.default)(h,"閘","闸"),(0,l.default)(h,"鬨","闹"),(0,l.default)(h,"閨","闺"),(0,l.default)(h,"聞","闻"),(0,l.default)(h,"闥","闼"),(0,l.default)(h,"閩","闽"),(0,l.default)(h,"閭","闾"),(0,l.default)(h,"闓","闿"),(0,l.default)(h,"閥","阀"),(0,l.default)(h,"閣","阁"),(0,l.default)(h,"閡","阂"),(0,l.default)(h,"閫","阃"),(0,l.default)(h,"鬮","阄"),(0,l.default)(h,"閱","阅"),(0,l.default)(h,"閬","阆"),(0,l.default)(h,"闍","阇"),(0,l.default)(h,"閾","阈"),(0,l.default)(h,"閹","阉"),(0,l.default)(h,"閶","阊"),(0,l.default)(h,"鬩","阋"),(0,l.default)(h,"閿","阌"),(0,l.default)(h,"閽","阍"),(0,l.default)(h,"閻","阎"),(0,l.default)(h,"閼","阏"),(0,l.default)(h,"闡","阐"),(0,l.default)(h,"闌","阑"),(0,l.default)(h,"闃","阒"),(0,l.default)(h,"闠","阓"),(0,l.default)(h,"闊","阔"),(0,l.default)(h,"闋","阕"),(0,l.default)(h,"闔","阖"),(0,l.default)(h,"闐","阗"),(0,l.default)(h,"闒","阘"),(0,l.default)(h,"闕","阙"),(0,l.default)(h,"闞","阚"),(0,l.default)(h,"闤","阛"),(0,l.default)(h,"隊","队"),(0,l.default)(h,"陽","阳"),(0,l.default)(h,"陰","阴"),(0,l.default)(h,"陣","阵"),(0,l.default)(h,"階","阶"),(0,l.default)(h,"際","际"),(0,l.default)(h,"陸","陆"),(0,l.default)(h,"隴","陇"),(0,l.default)(h,"陳","陈"),(0,l.default)(h,"陘","陉"),(0,l.default)(h,"陝","陕"),(0,l.default)(h,"隉","陧"),(0,l.default)(h,"隕","陨"),(0,l.default)(h,"險","险"),(0,l.default)(h,"隨","随"),(0,l.default)(h,"隱","隐"),(0,l.default)(h,"隸","隶"),(0,l.default)(h,"雋","隽"),(0,l.default)(h,"難","难"),(0,l.default)(h,"雛","雏"),(0,l.default)(h,"讎","雠"),(0,l.default)(h,"靂","雳"),(0,l.default)(h,"霧","雾"),(0,l.default)(h,"霽","霁"),(0,l.default)(h,"黴","霉"),(0,l.default)(h,"靄","霭"),(0,l.default)(h,"靚","靓"),(0,l.default)(h,"靜","静"),(0,l.default)(h,"麵","面"),(0,l.default)(h,"靨","靥"),(0,l.default)(h,"韃","鞑"),(0,l.default)(h,"鞽","鞒"),(0,l.default)(h,"韉","鞯"),(0,l.default)(h,"韝","鞴"),(0,l.default)(h,"韋","韦"),(0,l.default)(h,"韌","韧"),(0,l.default)(h,"韍","韨"),(0,l.default)(h,"韓","韩"),(0,l.default)(h,"韙","韪"),(0,l.default)(h,"韞","韫"),(0,l.default)(h,"韜","韬"),(0,l.default)(h,"韻","韵"),(0,l.default)(h,"頁","页"),(0,l.default)(h,"頂","顶"),(0,l.default)(h,"頃","顷"),(0,l.default)(h,"頇","顸"),(0,l.default)(h,"項","项"),(0,l.default)(h,"順","顺"),(0,l.default)(h,"須","须"),(0,l.default)(h,"頊","顼"),(0,l.default)(h,"頑","顽"),(0,l.default)(h,"顧","顾"),(0,l.default)(h,"頓","顿"),(0,l.default)(h,"頎","颀"),(0,l.default)(h,"頒","颁"),(0,l.default)(h,"頌","颂"),(0,l.default)(h,"頏","颃"),(0,l.default)(h,"預","预"),(0,l.default)(h,"顱","颅"),(0,l.default)(h,"領","领"),(0,l.default)(h,"頗","颇"),(0,l.default)(h,"頸","颈"),(0,l.default)(h,"頡","颉"),(0,l.default)(h,"頰","颊"),(0,l.default)(h,"頲","颋"),(0,l.default)(h,"頜","颌"),(0,l.default)(h,"潁","颍"),(0,l.default)(h,"熲","颎"),(0,l.default)(h,"頦","颏"),(0,l.default)(h,"頤","颐"),(0,l.default)(h,"頻","频"),(0,l.default)(h,"頮","颒"),(0,l.default)(h,"頹","颓"),(0,l.default)(h,"頷","颔"),(0,l.default)(h,"頴","颕"),(0,l.default)(h,"穎","颖"),(0,l.default)(h,"顆","颗"),(0,l.default)(h,"題","题"),(0,l.default)(h,"顒","颙"),(0,l.default)(h,"顎","颚"),(0,l.default)(h,"顓","颛"),(0,l.default)(h,"顏","颜"),(0,l.default)(h,"額","额"),(0,l.default)(h,"顳","颞"),(0,l.default)(h,"顢","颟"),(0,l.default)(h,"顛","颠"),(0,l.default)(h,"顙","颡"),(0,l.default)(h,"顥","颢"),(0,l.default)(h,"纇","颣"),(0,l.default)(h,"顫","颤"),(0,l.default)(h,"顬","颥"),(0,l.default)(h,"顰","颦"),(0,l.default)(h,"顴","颧"),(0,l.default)(h,"風","风"),(0,l.default)(h,"颺","飏"),(0,l.default)(h,"颭","飐"),(0,l.default)(h,"颮","飑"),(0,l.default)(h,"颯","飒"),(0,l.default)(h,"颶","飓"),(0,l.default)(h,"颸","飔"),(0,l.default)(h,"颼","飕"),(0,l.default)(h,"颻","飖"),(0,l.default)(h,"飀","飗"),(0,l.default)(h,"飄","飘"),(0,l.default)(h,"飆","飙"),(0,l.default)(h,"飆","飚"),(0,l.default)(h,"飛","飞"),(0,l.default)(h,"饗","飨"),(0,l.default)(h,"饜","餍"),(0,l.default)(h,"飣","饤"),(0,l.default)(h,"饑","饥"),(0,l.default)(h,"飥","饦"),(0,l.default)(h,"餳","饧"),(0,l.default)(h,"飩","饨"),(0,l.default)(h,"餼","饩"),(0,l.default)(h,"飪","饪"),(0,l.default)(h,"飫","饫"),(0,l.default)(h,"飭","饬"),(0,l.default)(h,"飯","饭"),(0,l.default)(h,"飲","饮"),(0,l.default)(h,"餞","饯"),(0,l.default)(h,"飾","饰"),(0,l.default)(h,"飽","饱"),(0,l.default)(h,"飼","饲"),(0,l.default)(h,"飿","饳"),(0,l.default)(h,"飴","饴"),(0,l.default)(h,"餌","饵"),(0,l.default)(h,"饒","饶"),(0,l.default)(h,"餉","饷"),(0,l.default)(h,"餄","饸"),(0,l.default)(h,"餎","饹"),(0,l.default)(h,"餃","饺"),(0,l.default)(h,"餏","饻"),(0,l.default)(h,"餅","饼"),(0,l.default)(h,"餑","饽"),(0,l.default)(h,"餖","饾"),(0,l.default)(h,"餓","饿"),(0,l.default)(h,"餘","馀"),(0,l.default)(h,"餒","馁"),(0,l.default)(h,"餕","馂"),(0,l.default)(h,"餜","馃"),(0,l.default)(h,"餛","馄"),(0,l.default)(h,"餡","馅"),(0,l.default)(h,"館","馆"),(0,l.default)(h,"餷","馇"),(0,l.default)(h,"饋","馈"),(0,l.default)(h,"餶","馉"),(0,l.default)(h,"餿","馊"),(0,l.default)(h,"饞","馋"),(0,l.default)(h,"饁","馌"),(0,l.default)(h,"饃","馍"),(0,l.default)(h,"餺","馎"),(0,l.default)(h,"餾","馏"),(0,l.default)(h,"饈","馐"),(0,l.default)(h,"饉","馑"),(0,l.default)(h,"饅","馒"),(0,l.default)(h,"饊","馓"),(0,l.default)(h,"饌","馔"),(0,l.default)(h,"饢","馕"),(0,l.default)(h,"馬","马"),(0,l.default)(h,"馭","驭"),(0,l.default)(h,"馱","驮"),(0,l.default)(h,"馴","驯"),(0,l.default)(h,"馳","驰"),(0,l.default)(h,"驅","驱"),(0,l.default)(h,"馹","驲"),(0,l.default)(h,"駁","驳"),(0,l.default)(h,"驢","驴"),(0,l.default)(h,"駔","驵"),(0,l.default)(h,"駛","驶"),(0,l.default)(h,"駟","驷"),(0,l.default)(h,"駙","驸"),(0,l.default)(h,"駒","驹"),(0,l.default)(h,"騶","驺"),(0,l.default)(h,"駐","驻"),(0,l.default)(h,"駝","驼"),(0,l.default)(h,"駑","驽"),(0,l.default)(h,"駕","驾"),(0,l.default)(h,"驛","驿"),(0,l.default)(h,"駘","骀"),(0,l.default)(h,"驍","骁"),(0,l.default)(h,"罵","骂"),(0,l.default)(h,"駰","骃"),(0,l.default)(h,"驕","骄"),(0,l.default)(h,"驊","骅"),(0,l.default)(h,"駱","骆"),(0,l.default)(h,"駭","骇"),(0,l.default)(h,"駢","骈"),(0,l.default)(h,"驫","骉"),(0,l.default)(h,"驪","骊"),(0,l.default)(h,"騁","骋"),(0,l.default)(h,"驗","验"),(0,l.default)(h,"騂","骍"),(0,l.default)(h,"駸","骎"),(0,l.default)(h,"駿","骏"),(0,l.default)(h,"騏","骐"),(0,l.default)(h,"騎","骑"),(0,l.default)(h,"騍","骒"),(0,l.default)(h,"騅","骓"),(0,l.default)(h,"騌","骔"),(0,l.default)(h,"驌","骕"),(0,l.default)(h,"驂","骖"),(0,l.default)(h,"騙","骗"),(0,l.default)(h,"騭","骘"),(0,l.default)(h,"騤","骙"),(0,l.default)(h,"騷","骚"),(0,l.default)(h,"騖","骛"),(0,l.default)(h,"驁","骜"),(0,l.default)(h,"騮","骝"),(0,l.default)(h,"騫","骞"),(0,l.default)(h,"騸","骟"),(0,l.default)(h,"驃","骠"),(0,l.default)(h,"騾","骡"),(0,l.default)(h,"驄","骢"),(0,l.default)(h,"驏","骣"),(0,l.default)(h,"驟","骤"),(0,l.default)(h,"驥","骥"),(0,l.default)(h,"驦","骦"),(0,l.default)(h,"驤","骧"),(0,l.default)(h,"髏","髅"),(0,l.default)(h,"髖","髋"),(0,l.default)(h,"髕","髌"),(0,l.default)(h,"鬢","鬓"),(0,l.default)(h,"魘","魇"),(0,l.default)(h,"魎","魉"),(0,l.default)(h,"魚","鱼"),(0,l.default)(h,"魛","鱽"),(0,l.default)(h,"魢","鱾"),(0,l.default)(h,"魷","鱿"),(0,l.default)(h,"魨","鲀"),(0,l.default)(h,"魯","鲁"),(0,l.default)(h,"魴","鲂"),(0,l.default)(h,"魺","鲄"),(0,l.default)(h,"鮁","鲅"),(0,l.default)(h,"鮃","鲆"),(0,l.default)(h,"鯰","鲇"),(0,l.default)(h,"鱸","鲈"),(0,l.default)(h,"鮋","鲉"),(0,l.default)(h,"鮓","鲊"),(0,l.default)(h,"鮒","鲋"),(0,l.default)(h,"鮊","鲌"),(0,l.default)(h,"鮑","鲍"),(0,l.default)(h,"鱟","鲎"),(0,l.default)(h,"鮍","鲏"),(0,l.default)(h,"鮐","鲐"),(0,l.default)(h,"鮭","鲑"),(0,l.default)(h,"鮚","鲒"),(0,l.default)(h,"鮳","鲓"),(0,l.default)(h,"鮪","鲔"),(0,l.default)(h,"鮞","鲕"),(0,l.default)(h,"鮦","鲖"),(0,l.default)(h,"鰂","鲗"),(0,l.default)(h,"鮜","鲘"),(0,l.default)(h,"鱠","鲙"),(0,l.default)(h,"鱭","鲚"),(0,l.default)(h,"鮫","鲛"),(0,l.default)(h,"鮮","鲜"),(0,l.default)(h,"鮺","鲝"),(0,l.default)(h,"鯗","鲞"),(0,l.default)(h,"鱘","鲟"),(0,l.default)(h,"鯁","鲠"),(0,l.default)(h,"鱺","鲡"),(0,l.default)(h,"鰱","鲢"),(0,l.default)(h,"鰹","鲣"),(0,l.default)(h,"鯉","鲤"),(0,l.default)(h,"鰣","鲥"),(0,l.default)(h,"鰷","鲦"),(0,l.default)(h,"鯀","鲧"),(0,l.default)(h,"鯊","鲨"),(0,l.default)(h,"鯇","鲩"),(0,l.default)(h,"鮶","鲪"),(0,l.default)(h,"鯽","鲫"),(0,l.default)(h,"鯒","鲬"),(0,l.default)(h,"鯖","鲭"),(0,l.default)(h,"鯪","鲮"),(0,l.default)(h,"鯕","鲯"),(0,l.default)(h,"鯫","鲰"),(0,l.default)(h,"鯡","鲱"),(0,l.default)(h,"鯤","鲲"),(0,l.default)(h,"鯧","鲳"),(0,l.default)(h,"鯝","鲴"),(0,l.default)(h,"鯢","鲵"),(0,l.default)(h,"鯰","鲶"),(0,l.default)(h,"鯛","鲷"),(0,l.default)(h,"鯨","鲸"),(0,l.default)(h,"鯵","鲹"),(0,l.default)(h,"鯴","鲺"),(0,l.default)(h,"鯔","鲻"),(0,l.default)(h,"鱝","鲼"),(0,l.default)(h,"鰈","鲽"),(0,l.default)(h,"鰏","鲾"),(0,l.default)(h,"鱨","鲿"),(0,l.default)(h,"鯷","鳀"),(0,l.default)(h,"鰮","鳁"),(0,l.default)(h,"鰃","鳂"),(0,l.default)(h,"鰓","鳃"),(0,l.default)(h,"鱷","鳄"),(0,l.default)(h,"鰍","鳅"),(0,l.default)(h,"鰒","鳆"),(0,l.default)(h,"鰉","鳇"),(0,l.default)(h,"鰁","鳈"),(0,l.default)(h,"鱂","鳉"),(0,l.default)(h,"鯿","鳊"),(0,l.default)(h,"鰠","鳋"),(0,l.default)(h,"鼇","鳌"),(0,l.default)(h,"鰭","鳍"),(0,l.default)(h,"鰨","鳎"),(0,l.default)(h,"鰥","鳏"),(0,l.default)(h,"鰩","鳐"),(0,l.default)(h,"鰟","鳑"),(0,l.default)(h,"鰜","鳒"),(0,l.default)(h,"鰳","鳓"),(0,l.default)(h,"鰾","鳔"),(0,l.default)(h,"鱈","鳕"),(0,l.default)(h,"鱉","鳖"),(0,l.default)(h,"鰻","鳗"),(0,l.default)(h,"鰵","鳘"),(0,l.default)(h,"鱅","鳙"),(0,l.default)(h,"鰼","鳛"),(0,l.default)(h,"鱖","鳜"),(0,l.default)(h,"鱔","鳝"),(0,l.default)(h,"鱗","鳞"),(0,l.default)(h,"鱒","鳟"),(0,l.default)(h,"鱯","鳠"),(0,l.default)(h,"鱤","鳡"),(0,l.default)(h,"鱧","鳢"),(0,l.default)(h,"鱣","鳣"),(0,l.default)(h,"鳥","鸟"),(0,l.default)(h,"鳩","鸠"),(0,l.default)(h,"雞","鸡"),(0,l.default)(h,"鳶","鸢"),(0,l.default)(h,"鳴","鸣"),(0,l.default)(h,"鳲","鸤"),(0,l.default)(h,"鷗","鸥"),(0,l.default)(h,"鴉","鸦"),(0,l.default)(h,"鶬","鸧"),(0,l.default)(h,"鴇","鸨"),(0,l.default)(h,"鴆","鸩"),(0,l.default)(h,"鴣","鸪"),(0,l.default)(h,"鶇","鸫"),(0,l.default)(h,"鸕","鸬"),(0,l.default)(h,"鴨","鸭"),(0,l.default)(h,"鴞","鸮"),(0,l.default)(h,"鴦","鸯"),(0,l.default)(h,"鴒","鸰"),(0,l.default)(h,"鴟","鸱"),(0,l.default)(h,"鴝","鸲"),(0,l.default)(h,"鴛","鸳"),(0,l.default)(h,"鴬","鸴"),(0,l.default)(h,"鴕","鸵"),(0,l.default)(h,"鷥","鸶"),(0,l.default)(h,"鷙","鸷"),(0,l.default)(h,"鴯","鸸"),(0,l.default)(h,"鴰","鸹"),(0,l.default)(h,"鵂","鸺"),(0,l.default)(h,"鴴","鸻"),(0,l.default)(h,"鵃","鸼"),(0,l.default)(h,"鴿","鸽"),(0,l.default)(h,"鸞","鸾"),(0,l.default)(h,"鴻","鸿"),(0,l.default)(h,"鵐","鹀"),(0,l.default)(h,"鵓","鹁"),(0,l.default)(h,"鸝","鹂"),(0,l.default)(h,"鵑","鹃"),(0,l.default)(h,"鵠","鹄"),(0,l.default)(h,"鵝","鹅"),(0,l.default)(h,"鵒","鹆"),(0,l.default)(h,"鷳","鹇"),(0,l.default)(h,"鵜","鹈"),(0,l.default)(h,"鵡","鹉"),(0,l.default)(h,"鵲","鹊"),(0,l.default)(h,"鶓","鹋"),(0,l.default)(h,"鵪","鹌"),(0,l.default)(h,"鶤","鹍"),(0,l.default)(h,"鵯","鹎"),(0,l.default)(h,"鵬","鹏"),(0,l.default)(h,"鵮","鹐"),(0,l.default)(h,"鶉","鹑"),(0,l.default)(h,"鶊","鹒"),(0,l.default)(h,"鵷","鹓"),(0,l.default)(h,"鷫","鹔"),(0,l.default)(h,"鶘","鹕"),(0,l.default)(h,"鶡","鹖"),(0,l.default)(h,"鶚","鹗"),(0,l.default)(h,"鶻","鹘"),(0,l.default)(h,"鶿","鹚"),(0,l.default)(h,"鶥","鹛"),(0,l.default)(h,"鶩","鹜"),(0,l.default)(h,"鷊","鹝"),(0,l.default)(h,"鷂","鹞"),(0,l.default)(h,"鶲","鹟"),(0,l.default)(h,"鶹","鹠"),(0,l.default)(h,"鶺","鹡"),(0,l.default)(h,"鷁","鹢"),(0,l.default)(h,"鶼","鹣"),(0,l.default)(h,"鶴","鹤"),(0,l.default)(h,"鷖","鹥"),(0,l.default)(h,"鸚","鹦"),(0,l.default)(h,"鷓","鹧"),(0,l.default)(h,"鷚","鹨"),(0,l.default)(h,"鷯","鹩"),(0,l.default)(h,"鷦","鹪"),(0,l.default)(h,"鷲","鹫"),(0,l.default)(h,"鷸","鹬"),(0,l.default)(h,"鷺","鹭"),(0,l.default)(h,"鸇","鹯"),(0,l.default)(h,"鷹","鹰"),(0,l.default)(h,"鸌","鹱"),(0,l.default)(h,"鸏","鹲"),(0,l.default)(h,"鸛","鹳"),(0,l.default)(h,"鸘","鹴"),(0,l.default)(h,"鹺","鹾"),(0,l.default)(h,"麥","麦"),(0,l.default)(h,"麩","麸"),(0,l.default)(h,"黃","黄"),(0,l.default)(h,"黌","黉"),(0,l.default)(h,"黶","黡"),(0,l.default)(h,"黷","黩"),(0,l.default)(h,"黲","黪"),(0,l.default)(h,"黽","黾"),(0,l.default)(h,"黿","鼋"),(0,l.default)(h,"鼂","鼌"),(0,l.default)(h,"鼉","鼍"),(0,l.default)(h,"鞀","鼗"),(0,l.default)(h,"鼴","鼹"),(0,l.default)(h,"齇","齄"),(0,l.default)(h,"齊","齐"),(0,l.default)(h,"齏","齑"),(0,l.default)(h,"齒","齿"),(0,l.default)(h,"齔","龀"),(0,l.default)(h,"齕","龁"),(0,l.default)(h,"齗","龂"),(0,l.default)(h,"齟","龃"),(0,l.default)(h,"齡","龄"),(0,l.default)(h,"齙","龅"),(0,l.default)(h,"齠","龆"),(0,l.default)(h,"齜","龇"),(0,l.default)(h,"齦","龈"),(0,l.default)(h,"齬","龉"),(0,l.default)(h,"齪","龊"),(0,l.default)(h,"齲","龋"),(0,l.default)(h,"齷","龌"),(0,l.default)(h,"龍","龙"),(0,l.default)(h,"龔","龚"),(0,l.default)(h,"龕","龛"),(0,l.default)(h,"龜","龟"),h);u.chinese_dict=t},246:function(n,u,g){var i=g(4);Object.defineProperty(u,"__esModule",{value:!0}),u.mutil_pinyin_dict=void 0;var h,l=i(g(11)),t=(h={"阿訇":"ā,hōng","阿罗汉":"ā,luó,hàn","阿木林":"ā,mù,lín","阿姨":"ā,yí","阿谀":"ē,yú","阿附":"ē,fù","阿胶":"ē,jiāo","阿弥陀佛":"ē,mí,tuó,fó","了解":"liǎo,jiě","了如指掌":"liǎo,rú,zhǐ,zhǎng","一目了然":"yī,mù,liǎo,rán","俩人":"liǎ,rén","你们俩":"nǐ,mēn,liǎ","我们俩":"wǒ,mēn,liǎ","他们俩":"tā,mēn,liǎ","子弹":"zǐ,dàn","炮弹":"pào,dàn","弹药":"dàn,yào","调查":"diào,chá","声调":"shēng,diào","音乐":"yīn,yuè","乐曲":"yuè,qǔ","乐器":"yuè,qì","乐谱":"yuè,pǔ","缝隙":"fèng,xì","胸脯":"xiōng,pú","裂缝":"liè,fèng","干部":"gàn,bù","才干":"cái,gàn","干劲":"gàn,jìn","骨干":"gǔ,gàn","爱好":"ài,hào","恶心":"ě,xīn","挨个":"āi,gè","挨近":"āi,jìn","挨打":"ái,dǎ","挨说":"ái,shuō","拗口":"ào,kǒu","执拗":"zhí,niù","翅膀":"chì,bǎng","蛤蚌":"gé,bàng","蚌埠":"bèng,bù","薄弱":"bó,ruò","稀薄":"xī,bó","单薄":"dān,bó","淡薄":"dàn,bó","尖嘴薄舌":"jiān,zuǐ,bó,shé","厚薄":"hòu,báo","碉堡":"diāo,bǎo","堡垒":"bǎo,lěi","堡子":"bǔ,zi","吴堡":"wú,bǔ","瓦窑堡":"wǎ,yáo,bǔ","柴沟堡":"chái,gōu,bǔ","十里堡":"shí,lǐ,pù","暴露":"bào,lòu","一曝十寒":"yī,pù,shí,hán","背脊":"bèi,jǐ","背景":"bèi,jǐng","背静":"bèi,jìng","手臂":"shǒu,bì","臂膀":"bì,bǎng","胳臂":"gē,bei","复辟":"fù,bì","裨益":"bì,yì","裨补":"bì,bǔ","骠骑":"piào,qí","骠勇":"piào,yǒng","屏除":"bǐng,chú","屏气":"bǐng,qì","屏弃":"bǐng,qì","屏息":"bǐng,xī","屏幕":"píng,mù","屏风":"píng,fēng","屏藩":"píng,fān","剥削":"bō,xuē","淡泊":"dàn,bó","漂泊":"piāo,bó","停泊":"tíng,bó","湖泊":"hú,pō","血泊":"xuè,pō","大伯":"dà,bó","伯伯":"bó,bo","老伯":"lǎo,bó","大伯子":"dà,bǎi,zǐ","颠簸":"diān,bǒ","簸箕":"bò,ji","胳膊":"gē,bo","萝卜":"luó,bo","矿藏":"kuàng,cáng","宝藏":"bǎo,zàng","不差累黍":"bù,chà,lěi,shǔ","不差":"bù,chà","偏差":"piān,chā","色差":"sè,chā","差别":"chā,bié","视差":"shì,chā","误差":"wù,chā","电势差":"diàn,shì,chā","一念之差":"yī,niàn,zhī,chā","差池":"chā,chí","言差语错":"yán,chā,yǔ,cuò","一差二错":"yī,chā,èr,cuò","阴差阳错":"yīn,chā,yáng,cuò","差等":"chā,děng","差额":"chā,é","差价":"chā,jià","差强人意":"chā,qiǎng,rén,yì","差数":"chā,shù","差异":"chā,yì","差不多":"chà,bù,duō","差不离":"chà,bù,lí","差点":"chà,diǎn","参差":"cēn,cī","颤动":"chàn,dòng","发颤":"fā,chàn","战栗":"zhàn,lì","颤栗":"zhàn,lì","打颤":"dǎ,zhàn","场合":"chǎng,hé","场所":"chǎng,suǒ","冷场":"lěng,chǎng","捧场":"pěng,chǎng","外场":"wài,cháng","圩场":"xū,cháng","场院":"cháng,yuàn","一场雨":"yī,cháng,yǔ","排场":"pái,chang","嘲讽":"cháo,fěng","嘲骂":"cháo,mà","嘲笑":"cháo,xiào","安步当车":"ān,bù,dāng,chē","杯水车薪":"bēi,shuǐ,chē,xīn","闭门造车":"bì,mén,zào,chē","螳臂当车":"táng,bì,dāng,chē","称心":"chèn,xīn","称意":"chēng,yì","称职":"chèn,zhí","对称":"duì,chèn","相称":"xiāng,chèn","包乘制":"bāo,chéng,zhì","乘便":"chéng,biàn","乘风破浪":"chéng,fēng,pò,làng","乘客":"chéng,kè","乘势":"chéng,shì","乘兴":"chéng,xìng","澄清":"chéng,qīng","尺寸":"chǐ,cùn","尺头":"chǐ,tóu","冲床":"chòng,chuáng","冲模":"chòng,mú","装模作样":"zhuāng,mú,zuò,yàng","遗臭万年":"yí,chòu,wàn,nián","粘贴":"zhān,tiē","校舍":"xiào,shè","数学":"shù,xué","数字":"shù,zì","数目":"shù,mù","退避三舍":"tuì,bì,sān,shè","乳臭":"rǔ,xiù","铜臭":"tóng,xiù","处罚":"chǔ,fá","处分":"chǔ,fèn","处决":"chǔ,jué","处理":"chǔ,lǐ","处女":"chǔ,nǚ","处置":"chǔ,zhì","畜力":"chù,lì","家畜":"jiā,chù","牲畜":"shēng,chù","幼畜":"yòu,chù","畜产":"xù,chǎn","畜牧":"xù,mù","畜养":"xù,yǎng","草创":"cǎo,chuàng","创举":"chuàng,jǔ","首创":"shǒu,chuàng","创造":"chuàng,zào","创作":"chuàng,zuò","创伤":"chuāng,shāng","重创":"zhòng,chuāng","绰绰有余":"chuò,chuò,yǒu,yú","宽绰":"kuān,chuo","枞树":"cōng,shù","枞阳":"zōng,yáng","万头攒动":"wàn,tóu,cuán,dòng","万箭攒心":"wàn,jiàn,cuán,xīn","报答":"bào,dá","答复":"dá,fù","搭理":"dā,lǐ","答应":"dā,yìng","苏打":"sū,dá","大夫":"dài,fū","大王":"dài,wáng","大城":"dài,chéng","逮捕":"dài,bǔ","当地":"dāng,dì","当年":"dāng,nián","当日":"dāng,rì","当天":"dàng,tiān","当时":"dāng,shí","适当":"shì,dàng","颠倒":"diān,dǎo","颠三倒四":"diān,sān,dǎo,sì","倾箱倒箧":"qīng,xiāng,dǎo,qiè","排山倒海":"pái,shān,dǎo,hǎi","倒板":"dǎo,bǎn","倒仓":"dǎo,cāng","倒嚼":"dǎo,jiào","倒嗓":"dǎo,sǎng","倒戈":"dǎo,gē","潦倒":"liáo,dǎo","提防":"dī,fáng","的确":"dí,què","打点":"dǎ,diǎn","都市":"dū,shì","首都":"shǒu,dū","大都":"dà,dū","撺掇":"cuān,duo","掂掇":"diān,duo","忖度":"cǔn,duó","度德量力":"duó,dé,liàng,lì","理发":"lǐ,fà","脱发":"tuō,fà","结发":"jié,fà","牌坊":"pái,fāng","坊巷":"fāng,xiàng","粉坊":"fěn,fáng","磨坊":"mò,fáng","碾坊":"niǎn,fáng","染坊":"rǎn,fáng","油坊":"yóu,fáng","谷坊":"gǔ,fáng","葛藤":"gé,téng","葛布":"gé,bù","瓜葛":"guā,gé","补给":"bǔ,jǐ","供给":"gōng,jǐ","给予":"jǐ,yǔ","配给":"pèi,jǐ","自给自足":"zì,jǐ,zì,zú","重荷":"zhòng,hè","负荷":"fù,hè","恐吓":"kǒng,hè","威吓":"wēi,hè","系鞋带":"jì,xié,dài","系绳子":"jì,shéng,zǐ","放假":"fàng,jià","假期":"jià,qī","请假":"qǐng,jià","暑假":"shǔ,jià","五更":"wǔ,gēng","三更":"sān,gēng","更生":"gēng,shēng","脖颈":"bó,gěng","提供":"tí,gōng","供销":"gōng,xiāo","口供":"kǒu,gòng","翻供":"fān,gòng","上供":"shàng,gòng","勾当":"gòu,dàng","估衣":"gù,yī","骨碌":"gū,lu","骨朵":"gū,duǒ","冠心病":"guān,xīn,bìng","秦桧":"qín,guì","哈达":"hǎ,dá","哈什蚂":"hà,shí,mǎ","可汗":"kè,hán","巷道":"hàng,dào","寒号":"hán,hào","唱和":"chàng,hè","附和":"fù,hè","曲高和寡":"qǔ,gāo,hè,guǎ","搀和":"chān,huo","搅合":"jiǎo,hé","暖和":"nuǎn,huo","热和":"rè,huo","软和":"ruǎn,huo","一丘之貉":"yī,qiū,zhī,hé","貉绒":"háo,róng","貉子":"háo,zi","喝彩":"hè,cǎi","喝道":"hè,dào","喝令":"hè,lìng","喝止":"hè,zhǐ","呼幺喝六":"hū,yāo,hè,liù","蛮横":"mán,hèng","横财":"hèng,cái","饥荒":"jī,huāng","奇数":"jī,shù","通缉":"tōng,jī","侦缉":"zhēn,jī","茶几":"chá,jī","条几":"tiáo,jī","雪茄":"xuě,jiā","夹带":"jiā,dài","夹道":"jiā,dào","间道":"jiàn,dào","间谍":"jiàn,dié","间断":"jiàn,duàn","间或":"jiàn,huò","间接":"jiàn,jiē","间距":"jiàn,jù","间隙":"jiàn,xì","挑拨离间":"tiǎo,bō,lí,jiàn","味同嚼蜡":"wèi,tóng,jiáo,là","咬文嚼字":"yǎo,wén,jiáo,zì","咀嚼":"jǔ,jué","侥幸":"jiǎo,xìng","角斗":"jué,dòu","口觉":"kǒu,jué","主角":"zhǔ,jué","配角":"pèi,jué","角力":"jué,lì","围剿":"wéi,jiǎo","剿说":"chāo,shuō","剿袭":"chāo,xí","校勘":"jiào,kān","校样":"jiào,yàng","校正":"jiào,zhèng","校对":"jiào,duì","校订":"jiào,dìng","结巴":"jiē,bā","结实":"jiē,shi","芥菜":"jiè,cài","芥末":"jiè,mò","芥蓝菜":"gài,lán,cài","刚劲":"gāng,jìng","强劲":"qiáng,jìng","劲敌":"jìng,dí","疾风劲草":"jí,fēng,jìng,cǎo","矩形":"jǔ,xíng","规矩":"guī,ju","龟裂":"jūn,liè","卡子":"qiǎ,zi","关卡":"guān,qiǎ","看管":"kān,guǎn","看护":"kān,hù","看守":"kān,shǒu","看门":"kān,mén","坷垃":"kē,lā","贝壳":"bèi,ké","脑壳":"nǎo,ké","驳壳枪":"bó,ké,qiāng","地壳":"dì,qiào","甲壳":"jiǎ,qiào","躯壳":"qū,qiào","空心吃药":"kōng,xīn,chī,yào","空白":"kòng,bái","钻空":"zuān,kòng","溃烂":"kuì,làn","溃脓":"huì,nóng","烙印":"lào,yìn","烙铁":"lào,tiě","烙饼":"lào,bǐng","炮烙":"páo,luò","勒逼":"lè,bī","勒令":"lè,lìng","勒派":"lè,pài","勒索":"lè,suǒ","悬崖勒马":"xuán,yá,lè,mǎ","擂台":"lèi,tái","打擂":"dǎ,lèi","累赘":"léi,zhuì","带累":"dài,lěi","累及":"lěi,jí","连累":"lián,lěi","牵累":"qiān,lěi","管窥蠡测":"guǎn,kuī,lí,cè","蠡县":"lǐ,xiàn","范蠡":"fàn,lǐ","打量":"dǎ,liang","掂量":"diān,liang","思量":"sī,liang","估量":"gū,liang","测量":"cè,liáng","衡量":"héng,liáng","量体裁衣":"liáng,tǐ,cái,yī","笼子":"lóng,zi","牢笼":"láo,lóng","笼络":"lǒng,luò","笼统":"lǒng,tǒng","笼罩":"lǒng,zhào","佝偻":"gōu,lóu","伛偻":"yǔ,lǚ","赤身露体":"chì,shēn,lù,tǐ","露天":"lù,tiān","露骨":"lù,gǔ","抛头露面":"pāo,tóu,lù,miàn","露富":"lòu,fù","露苗":"lòu,miáo","露相":"lòu,xiàng","露马脚":"lòu,mǎ,jiǎo","捋胡子":"lǚ,hú,zǐ","绿林":"lù,lín","鸭绿江":"yā,lù,jiāng","络腮":"luò,sāi","落膘":"luò,biāo","落花生":"luò,huā,shēng","着落":"zhuó,luò","落价":"lào,jià","落色":"lào,shǎi","落枕":"lào,zhěn","落炕":"lào,kàng","落子":"lào,zǐ","丢三落四":"diū,sān,là,sì","瓜蔓":"guā,wàn","蔓延":"màn,yán","不蔓不枝":"bù,màn,bù,zhī","压蔓":"yā,wàn","流氓":"liú,máng","秘鲁":"bì,lǔ","靡费":"mí,fèi","风靡":"fēng,mǐ","萎靡":"wěi,mǐ","披靡":"pī,mǐ","泌阳":"bì,yáng","模子":"mú,zǐ","模具":"mú,jù","模样":"mú,yàng","困难":"kùn,nán","难兄难弟":"nàn,xiōng,nàn,dì","排忧解难":"pái,yōu,jiě,nán","发难":"fā,nàn","刁难":"diāo,nàn","责难":"zé,nàn","尿脬":"suī,pāo","率领":"shuài,lǐng","草率":"cǎo,shuài","坦率":"tǎn,shuài","出没":"chū,mò","没落":"mò,luò","出没无常":"chū,mò,wú,cháng","没收":"mò,shōu","宁可":"nìng,kě","宁愿":"nìng,yuàn","安宁":"ān,níng","里弄":"lǐ,lòng","弄堂":"lòng,táng","疟疾":"nüè,jí","发疟子":"fā,yào,zǐ","婀娜":"ē,nuó","袅娜":"niǎo,nuó","排子车":"pǎi,zǐ,chē","迫击炮":"pǎi,jī,pào","心宽体胖":"xīn,kuān,tǐ,pán","喷嚏":"pēn,tì","喷香":"pèn,xiāng","嚏喷":"tì,pen","唱片儿":"chàng,piān,er","画片儿":"huà,piān,er","相片儿":"xiàng,piān,er","影片儿":"yǐng,piān,er","仆从":"pú,cóng","朴刀":"pō,dāo","朴硝":"pò,xiāo","厚朴":"hòu,pò","曝光":"bào,guāng","蹊跷":"qī,qiāo","荨麻":"xún,má","打哈欠":"dǎ,hā,qiàn","勉强":"miǎn,qiǎng","牵强":"qiān,qiǎng","强词夺理":"qiǎng,cí,duó,lǐ","强迫":"qiǎng,pò","强颜欢笑":"qiǎng,yán,huān,xiào","倔强":"jué,jiàng","翘首":"qiáo,shǒu","翘楚":"qiáo,chǔ","连翘":"lián,qiáo","亲家":"qìng,jiā","大曲":"dà,qū","红曲":"hóng,qǔ","苣荬菜":"qǔ,mǎi,cài","懒散":"lǎn,sǎn","零散":"líng,sǎn","散漫":"sǎn,màn","哭丧":"kū,sang","丧事":"sāng,shì","扫兴":"sǎo,xìng","扫帚":"sào,zhǒu","色子":"shǎi,zǐ","活塞":"huó,sāi","瓶塞":"píng,sāi","煞尾":"shā,wěi","煞白":"shà,bái","厦门":"xià,mén","紫衫":"zǐ,shān","红杉":"hóng,shān","水杉":"shuǐ,shān","杉木":"shā,mù","苫布":"shàn,bù","草苫":"cǎo,shān","宿舍":"sù,shè","什么":"shén,me","桑葚":"sāng,shèn","桑葚儿":"sāng,rèn,er","似的":"shì,de","钥匙":"yào,shi","游说":"yóu,shuì","说服":"shuì,fú","数见不鲜":"shuò,jiàn,bù,xiān","不遂":"bù,suí","毛遂自荐":"máo,suí,zì,jiàn","半身不遂":"bàn,shēn,bù,suí","莎草":"suō,cǎo","缩砂密":"sù,shā,mì","重沓":"chóng,tà","疲沓":"pí,ta","妥帖":"tuǒ,tiē","服服帖帖":"fú,fu,tiē,tiē","俯首帖耳":"fǔ,shǒu,tiē,ěr","请帖":"qǐng,tiě","字帖儿":"zì,tiě,ér","字帖":"zì,tiè","碑帖":"bēi,tiè","瓦刀":"wà,dāo","圩子":"wéi,zǐ","委靡":"wěi,mǐ","尾巴":"wěi,bā","马尾巴":"mǎ,yǐ,bā","乌拉":"wù,la","屡见不鲜":"lǚ,jiàn,bù,xiān","相机行事":"xiàng,jī,xíng,shì","银行":"yín,háng","内省":"nèi,xǐng","反省":"fǎn,xǐng","省亲":"xǐng,qīn","不省人事":"bù,xǐng,rén,shì","星宿":"xīng,xiù","二十八宿":"èr,shí,bā,xiù","苜蓿":"mù,xu","削减":"xuē,jiǎn","瘦削":"shòu,xuē","切削":"qiē,xiāo","削铅笔":"xiāo,qiān,bǐ","削球":"xiāo,qiú","贫血":"pín,xuè","心血":"xīn,xuè","呕心沥血":"ǒu,xīn,lì,xuè","血泪":"xuè,lèi","狗血喷头":"gǒu,xuè,pēn,tóu","殷红":"yān,hóng","锁钥":"suǒ,yuè","弃甲曳兵":"qì,jiǎ,yè,bīng","摇曳":"yáo,yè","曳光弹":"yè,guāng,dàn","树荫":"shù,yīn","林荫道":"lín,yīn,dào","应届":"yīng,jiè","应许":"yīng,xǔ","应承":"yìng,chéng","应付":"yìng,fù","应声":"yīng,shēng","应时":"yìng,shí","应验":"yìng,yàn","应傲":"yìng,ào","应用":"yìng,yòng","应运":"yìng,yùn","应征":"yìng,zhēng","里应外合":"lǐ,yìng,wài,hé","呼吁":"hū,yù","晕倒":"yūn,dǎo","头晕":"tóu,yūn","月晕":"yuè,yùn","血晕":"xiě,yùn","晕车":"yūn,chē","登载":"dēng,zǎi","记载":"jì,zǎi","搭载":"dā,zài","怨声载道":"yuàn,shēng,zài,dào","重载":"chóng,zǎi","转载":"zhuǎn,zǎi","装载":"zhuāng,zài","千载难逢":"qiān,zǎi,nán,féng","载歌载舞":"zài,gē,zài,wǔ","选择":"xuǎn,zé","择不开":"zhái,bù,kāi","择菜":"zhái,cài","择席":"zhái,xí","轧钢":"zhá,gāng","轧辊":"zhá,gǔn","着慌":"zháo,huāng","着急":"zháo,jí","着凉":"zháo,liáng","着忙":"zháo,máng","着水":"zhe,shuǐ","着迷":"zháo,mí","着手":"zhuó,shǒu","着眼":"zhuó,yǎn","着意":"zhuó,yì","着重":"zhuó,zhòng","不着边际":"bù,zhuó,biān,jì","失着":"shī,zhāo","骨殖":"gǔ,shi","中奖":"zhòng,jiǎng","中靶":"zhòng,bǎ","种子":"zhǒng,zi","播种":"bō,zhǒng","种植":"zhòng,zhí","种树":"zhòng,shù","种花":"zhòng,huā","种草":"zhòng,cǎo","压轴":"yā,zhòu","属望":"zhǔ,wàng","土著":"tǔ,zhù","运转":"yùn,zhuǎn","经幢":"jīng,chuáng","钻探":"zuān,tàn","钻孔":"zuān,kǒng","钻床":"zuàn,chuáng","钻杆":"zuàn,gǎn","钻具":"zuàn,jù","柞蚕":"zuò,cán","柞绸":"zuò,chóu","柞水":"zhà,shuǐ","作坊":"zuō,fang","传记":"zhuàn,jì","水浒传":"shuǐ,hǔ,zhuàn","传说":"chuán,shuō","传闻":"chuán,wén","传问":"chuán,wèn","传承":"chuán,chéng","左传":"zuǒ,zhuàn","转身":"zhuǎn,shēn","转动":"zhuàn,dòng","转速":"zhuàn,sù","背包":"bēi,bāo","投奔":"tóu,bèn","扁担":"biǎn,dàn","扁舟":"piān,zhōu","便宜":"pián,yi","便宜行事":"biàn,yí,xíng,shì","古刹":"gǔ,chà","刹车":"shā,chē","禅让":"shàn,ràng","封禅":"fēng,shàn","称呼":"chēng,hū","称道":"chēng,dào","伺候":"cì,hòu","攒动":"cuán,dòng","攒射":"cuán,shè","积攒":"jī,zǎn","单于":"chán,yú","提溜":"dī,liū","目的":"mù,dì","粮囤":"liáng,dùn","囤积":"tún,jī","更换":"gēng,huàn","更事":"gēng,shì","枸橘":"gōu,jú","枸杞":"gǒu,qǐ","吐谷浑":"tǔ,yù,hún","大汗":"dà,hán","引吭高歌":"yǐn,háng,gāo,gē","吭声":"kēng,shēng","和面":"huó,miàn","和泥":"huó,ní","和药":"huò,yào","会计":"kuài,jì","财会":"cái,kuài","哄堂":"hōng,táng","哄骗":"hǒng,piàn","起哄":"qǐ,hòng","豁口":"huō,kǒu","奇偶":"jī,ǒu","几案":"jī,àn","茄子":"qié,zi","将校":"jiàng,xiào","将兵":"jiàng,bīng","僬侥":"jiāo,yáo","龟兹":"qiū,cí","苤蓝":"piě,lan","勒紧":"lēi,jǐn","脉脉":"mò,mò","埋怨":"mán,yuàn","悄然":"qiǎo,rán","悄寂":"qiǎo,jì","切磋":"qiē,cuō","切割":"qiē,gē","弯曲":"wān,qū","曲调":"qǔ,diào","曲艺":"qǔ,yì","曲牌":"qǔ,pái","堵塞":"dǔ,sè","阻塞":"zǔ,sè","塞翁失马":"sài,wēng,shī,mǎ","边塞":"biān,sài","塞外":"sài,wài","折本":"shé,běn","什物":"shí,wù","什锦":"shí,jǐn","标识":"biāo,zhì","博闻强识":"bó,wén,qiáng,zhì","相似":"xiāng,sì","说客":"shuì,kè","数落":"shǔ,luò","沓子":"tà,zǐ","调皮":"tiáo,pí","调换":"diào,huàn","拓本":"tà,běn","拓片":"tà,piàn","尉迟":"yù,chí","尉犁":"yù,lí","鲜见":"xiǎn,jiàn","行伍":"háng,wǔ","行市":"háng,shì","殷殷":"yǐn,yǐn","佣金":"yòng,jīn","佣钱":"yòng,qián","熨帖":"yù,tiē","熨烫":"yùn,tàng","参与":"cān,yù","吁求":"yù,qiú","耕种":"gēng,zhòng","属文":"zhǔ,wén","属意":"zhǔ,yì","正月":"zhēng,yuè","正旦":"zhēng,dàn","丽水":"lí,shuǐ","台州":"tāi,zhōu","作为":"zuò,wéi","成为":"chéng,wéi","为难":"wéi,nán"},(0,l.default)(h,"轧钢","zhá,gāng"),(0,l.default)(h,"咽喉","yān,hóu"),(0,l.default)(h,"呜咽","wū,yè"),(0,l.default)(h,"哽咽","gěng,yè"),(0,l.default)(h,"鲜为人知","xiǎn,wéi,rén,zhī"),(0,l.default)(h,"羽扇纶巾","yǔ,shàn,guān,jīn"),(0,l.default)(h,"惟妙惟肖","wéi,miào,wéi,xiào"),(0,l.default)(h,"一唱一和","yī,chàng,yī,hè"),(0,l.default)(h,"寡廉鲜耻","guǎ,lián,xiǎn,chǐ"),(0,l.default)(h,"自怨自艾","zì,yuàn,zì,yì"),(0,l.default)(h,"歃血为盟","shà,xuè,wéi,méng"),(0,l.default)(h,"揠苗助长","yà,miáo,zhù,zhǎng"),(0,l.default)(h,"各奔前程","gè,bèn,qián,chéng"),(0,l.default)(h,"创巨痛深","chuāng,jù,tòng,shēn"),(0,l.default)(h,"大而无当","dà,ér,wú,dàng"),(0,l.default)(h,"大腹便便","dà,fù,pián,pián"),(0,l.default)(h,"箪食壶浆","dān,sì,hú,jiāng"),(0,l.default)(h,"刀耕火种","dāo,gēng,huǒ,zhòng"),(0,l.default)(h,"等量齐观","děng,liàng,qí,guān"),(0,l.default)(h,"法家拂士","fǎ,jiā,bì,shì"),(0,l.default)(h,"飞来横祸","fēi,lái,hèng,huò"),(0,l.default)(h,"封妻荫子","fēng,qī,yìn,zǐ"),(0,l.default)(h,"好吃好喝","hào,chī,hào,hē"),(0,l.default)(h,"好吃懒做","hào,chī,lǎn,zuò"),(0,l.default)(h,"好吹牛","hào,chuī,niú"),(0,l.default)(h,"好大喜功","hào,dà,xǐ,gōng"),(0,l.default)(h,"好动","hào,dòng"),(0,l.default)(h,"好学","hào,xué"),(0,l.default)(h,"好好学习","hǎo,hǎo,xué,xí"),(0,l.default)(h,"好高骛远","hào,gāo,wù,yuǎn"),(0,l.default)(h,"好古","hào,gǔ"),(0,l.default)(h,"好管闲事","hào,guǎn,xián,shì"),(0,l.default)(h,"好客","hào,kè"),(0,l.default)(h,"好奇","hào,qí"),(0,l.default)(h,"好色","hào,sè"),(0,l.default)(h,"好胜","hào,shèng"),(0,l.default)(h,"喜好","xǐ,hào"),(0,l.default)(h,"厌恶","yàn,wù"),(0,l.default)(h,"好逸恶劳","hào,yì,wù,láo"),(0,l.default)(h,"公诸同好","gōng,zhū,tóng,hào"),(0,l.default)(h,"冠盖相属","guān,gài,xiāng,zhǔ"),(0,l.default)(h,"荷枪实弹","hè,qiāng,shí,tán"),(0,l.default)(h,"哭天抢地","kū,tiān,qiāng,dì"),(0,l.default)(h,"患难与共","huàn,nàn,yǔ,gòng"),(0,l.default)(h,"吉人天相","jí,rén,tiān,xiàng"),(0,l.default)(h,"济济一堂","jǐ,jǐ,yī,táng"),(0,l.default)(h,"间不容发","jiān,bù,róng,fà"),(0,l.default)(h,"教学相长","jiào,xué,xiāng,zhǎng"),(0,l.default)(h,"令人发指","lìng,rén,fà,zhǐ"),(0,l.default)(h,"深恶痛疾","shēn,wù,tòng,jí"),(0,l.default)(h,"拾级而上","shè,jí,ér,shàng"),(0,l.default)(h,"敷衍塞责","fū,yǎn,sè,zé"),(0,l.default)(h,"否极泰来","pǐ,jí,tài,lái"),(0,l.default)(h,"呱呱坠地","gū,gū,zhuì,dì"),(0,l.default)(h,"直言贾祸","zhí,yán,gǔ,huò"),(0,l.default)(h,"图穷匕见","tú,qióng,bǐ,xiàn"),(0,l.default)(h,"虚与委蛇","xū,yǔ,wēi,yí"),(0,l.default)(h,"力能扛鼎","lì,néng,gāng,dǐng"),(0,l.default)(h,"如法炮制","rú,fǎ,páo,zhì"),(0,l.default)(h,"泥古不化","nì,gǔ,bù,huà"),(0,l.default)(h,"重庆","chóng,qìng"),(0,l.default)(h,"柏林","bó,lín"),(0,l.default)(h,"并州","bīng,zhōu"),(0,l.default)(h,"吐蕃","tǔ,bō"),(0,l.default)(h,"大埔","dà,bù"),(0,l.default)(h,"黄埔","huáng,pǔ"),(0,l.default)(h,"宝坻","bǎo,dǐ"),(0,l.default)(h,"白纸坊","bái,zhǐ,fāng"),(0,l.default)(h,"东阿","dōng,ē"),(0,l.default)(h,"东莞","dōng,guǎn"),(0,l.default)(h,"涡河","guō,hé"),(0,l.default)(h,"镐京","hào,jīng"),(0,l.default)(h,"华山","huà,shān"),(0,l.default)(h,"济南","jǐ,nán"),(0,l.default)(h,"六安","lù,ān"),(0,l.default)(h,"渑池","miǎn,chí"),(0,l.default)(h,"天姥山","tiān,mǔ,shān"),(0,l.default)(h,"中牟","zhōng,mù"),(0,l.default)(h,"蔚县","yù,xiàn"),(0,l.default)(h,"浒墅关","xǔ,shù,guān"),(0,l.default)(h,"莘庄","xīn,zhuāng"),(0,l.default)(h,"监利","jiàn,lì"),(0,l.default)(h,"歙县","shè,xiàn"),(0,l.default)(h,"燕山","yān,shān"),(0,l.default)(h,"处方","chǔ,fāng"),(0,l.default)(h,"扒手","pá,shǒu"),(0,l.default)(h,"扒草","pá,cǎo"),(0,l.default)(h,"数据","shù,jù"),(0,l.default)(h,"重新","chóng,xīn"),(0,l.default)(h,"无数","wú,shù"),(0,l.default)(h,"成都","chéng,dū"),(0,l.default)(h,"重来","chóng,lái"),(0,l.default)(h,"重复","chóng,fù"),(0,l.default)(h,"重申","chóng,shēn"),(0,l.default)(h,"重阳","chóng,yáng"),(0,l.default)(h,"重逢","chóng,féng"),(0,l.default)(h,"重沓","chóng,tà"),(0,l.default)(h,"重叠","chóng,dié"),(0,l.default)(h,"重霄","chóng,xiāo"),(0,l.default)(h,"重唱","chóng,chàng"),(0,l.default)(h,"重洋","chóng,yáng"),(0,l.default)(h,"重峦叠嶂","chóng,luán,dié,zhàng"),(0,l.default)(h,"成长","chéng,zhǎng"),(0,l.default)(h,"膀胱","páng,guāng"),(0,l.default)(h,"膀肿","pāng,zhǒng"),(0,l.default)(h,"膀胱区疼痛","páng,guāng,qū,téng,tòng"),(0,l.default)(h,"膀胱镜","páng,guāng,jìng"),(0,l.default)(h,"洪洞","hóng,dòng"),(0,l.default)(h,"一撮儿盐","yīcuōryán"),(0,l.default)(h,"一撮盐","yīcuōyán"),(0,l.default)(h,"一撮毛","yīzuǒmáo"),(0,l.default)(h,"枪杆","qiānggǎn"),(0,l.default)(h,"烟杆","yāngǎn"),(0,l.default)(h,"东涌","dōngchōng"),(0,l.default)(h,"西涌","xīchōng"),(0,l.default)(h,"东西涌","dōngxīchōng"),(0,l.default)(h,"霞涌","xiáchōng"),(0,l.default)(h,"葵涌","kuíchōng"),h);u.mutil_pinyin_dict=t},247:function(n,u,g){Object.defineProperty(u,"__esModule",{value:!0}),u.pinyin_dict=void 0;u.pinyin_dict={"〇":"líng","一":"yī","丁":"dīng,zhēng","丂":"kǎo,qiǎo,yú","七":"qī","丄":"shàng","丅":"xià","丆":"hǎn","万":"wàn,mò","丈":"zhàng","三":"sān","上":"shàng,shǎng","下":"xià","丌":"qí,jī","不":"bù,fǒu","与":"yǔ,yù,yú","丏":"miǎn","丐":"gài","丑":"chǒu","丒":"chǒu","专":"zhuān","且":"qiě,jū","丕":"pī","世":"shì","丗":"shì","丘":"qiū","丙":"bǐng","业":"yè","丛":"cóng","东":"dōng","丝":"sī","丞":"chéng","丟":"diū","丠":"qiū","両":"liǎng","丢":"diū","丣":"yǒu","两":"liǎng","严":"yán","並":"bìng","丧":"sàng,sāng","丨":"gǔn","丩":"jiū","个":"gè,gě","丫":"yā","丬":"pán","中":"zhōng,zhòng","丮":"jǐ","丯":"jiè","丰":"fēng","丱":"guàn,kuàng","串":"chuàn","丳":"chǎn","临":"lín","丵":"zhuó","丶":"zhǔ","丷":"bā","丸":"wán","丹":"dān","为":"wèi,wéi","主":"zhǔ","丼":"jǐng","丽":"lì,lí","举":"jǔ","丿":"piě","乀":"fú","乁":"yí,jí","乂":"yì","乃":"nǎi","乄":"wǔ","久":"jiǔ","乆":"jiǔ","乇":"tuō,zhé","么":"me,mó,ma,yāo","义":"yì","乊":"yī","之":"zhī","乌":"wū","乍":"zhà","乎":"hū","乏":"fá","乐":"lè,yuè,yào,lào","乑":"yín","乒":"pīng","乓":"pāng","乔":"qiáo","乕":"hǔ","乖":"guāi","乗":"chéng,shèng","乘":"chéng,shèng","乙":"yǐ","乚":"háo,yǐ","乛":"yǐ","乜":"miē,niè","九":"jiǔ","乞":"qǐ","也":"yě","习":"xí","乡":"xiāng","乢":"gài","乣":"jiǔ","乤":"xià","乥":"null","书":"shū","乧":"dǒu","乨":"shǐ","乩":"jī","乪":"náng","乫":"jiā","乬":"jù","乭":"shí","乮":"mǎo","乯":"hū","买":"mǎi","乱":"luàn","乲":"null","乳":"rǔ","乴":"xué","乵":"yǎn","乶":"fǔ","乷":"shā","乸":"nǎ","乹":"qián","乺":"suǒ","乻":"yú","乼":"zhù","乽":"zhě","乾":"qián,gān","乿":"zhì,luàn","亀":"guī","亁":"qián","亂":"luàn","亃":"lǐn,lìn","亄":"yì","亅":"jué","了":"le,liǎo","亇":"gè,mā","予":"yú,yǔ","争":"zhēng","亊":"shì","事":"shì","二":"èr","亍":"chù","于":"yú","亏":"kuī","亐":"yú","云":"yún","互":"hù","亓":"qí","五":"wǔ","井":"jǐng","亖":"sì","亗":"suì","亘":"gèn","亙":"gèn","亚":"yà","些":"xiē,suò","亜":"yà","亝":"qí,zhāi","亞":"yà,yā","亟":"jí,qì","亠":"tóu","亡":"wáng,wú","亢":"kàng","亣":"dà","交":"jiāo","亥":"hài","亦":"yì","产":"chǎn","亨":"hēng,pēng","亩":"mǔ","亪":"ye","享":"xiǎng","京":"jīng","亭":"tíng","亮":"liàng","亯":"xiǎng","亰":"jīng","亱":"yè","亲":"qīn,qìng","亳":"bó","亴":"yòu","亵":"xiè","亶":"dǎn,dàn","亷":"lián","亸":"duǒ","亹":"wěi,mén","人":"rén","亻":"rén","亼":"jí","亽":"jí","亾":"wáng","亿":"yì","什":"shén,shí","仁":"rén","仂":"lè","仃":"dīng","仄":"zè","仅":"jǐn,jìn","仆":"pū,pú","仇":"chóu,qiú","仈":"bā","仉":"zhǎng","今":"jīn","介":"jiè","仌":"bīng","仍":"réng","从":"cóng,zòng","仏":"fó","仐":"jīn,sǎn","仑":"lún","仒":"bīng","仓":"cāng","仔":"zǐ,zī,zǎi","仕":"shì","他":"tā","仗":"zhàng","付":"fù","仙":"xiān","仚":"xiān","仛":"tuō,chà,duó","仜":"hóng","仝":"tóng","仞":"rèn","仟":"qiān","仠":"gǎn,hàn","仡":"yì,gē","仢":"bó","代":"dài","令":"lìng,líng,lǐng","以":"yǐ","仦":"chào","仧":"cháng,zhǎng","仨":"sā","仩":"cháng","仪":"yí","仫":"mù","们":"mén","仭":"rèn","仮":"fǎn","仯":"chào,miǎo","仰":"yǎng,áng","仱":"qián","仲":"zhòng","仳":"pǐ,pí","仴":"wò","仵":"wǔ","件":"jiàn","价":"jià,jiè,jie","仸":"yǎo,fó","仹":"fēng","仺":"cāng","任":"rèn,rén","仼":"wáng","份":"fèn,bīn","仾":"dī","仿":"fǎng","伀":"zhōng","企":"qǐ","伂":"pèi","伃":"yú","伄":"diào","伅":"dùn","伆":"wěn","伇":"yì","伈":"xǐn","伉":"kàng","伊":"yī","伋":"jí","伌":"ài","伍":"wǔ","伎":"jì,qí","伏":"fú","伐":"fá","休":"xiū,xǔ","伒":"jìn,yín","伓":"pī","伔":"dǎn","伕":"fū","伖":"tǎng","众":"zhòng","优":"yōu","伙":"huǒ","会":"huì,kuài","伛":"yǔ","伜":"cuì","伝":"yún","伞":"sǎn","伟":"wěi","传":"chuán,zhuàn","伡":"chē,jū","伢":"yá","伣":"qiàn","伤":"shāng","伥":"chāng","伦":"lún","伧":"cāng,chen","伨":"xùn","伩":"xìn","伪":"wěi","伫":"zhù","伬":"chǐ","伭":"xián,xuán","伮":"nú,nǔ","伯":"bó,bǎi,bà","估":"gū,gù","伱":"nǐ","伲":"nǐ,nì","伳":"xiè","伴":"bàn","伵":"xù","伶":"líng","伷":"zhòu","伸":"shēn","伹":"qū","伺":"cì,sì","伻":"bēng","似":"sì,shì","伽":"jiā,qié,gā","伾":"pī","伿":"yì","佀":"sì","佁":"yǐ,chì","佂":"zhēng","佃":"diàn,tián","佄":"hān,gàn","佅":"mài","但":"dàn","佇":"zhù","佈":"bù","佉":"qū","佊":"bǐ","佋":"zhāo,shào","佌":"cǐ","位":"wèi","低":"dī","住":"zhù","佐":"zuǒ","佑":"yòu","佒":"yǎng","体":"tǐ,tī","佔":"zhàn,diān","何":"hé,hē,hè","佖":"bì","佗":"tuó","佘":"shé","余":"yú","佚":"yì,dié","佛":"fó,fú,bì,bó","作":"zuò","佝":"gōu,kòu","佞":"nìng","佟":"tóng","你":"nǐ","佡":"xiān","佢":"qú","佣":"yōng,yòng","佤":"wǎ","佥":"qiān","佦":"yòu","佧":"kǎ","佨":"bāo","佩":"pèi","佪":"huí,huái","佫":"gé","佬":"lǎo","佭":"xiáng","佮":"gé","佯":"yáng","佰":"bǎi","佱":"fǎ","佲":"mǐng","佳":"jiā","佴":"èr,nài","併":"bìng","佶":"jí","佷":"hěn","佸":"huó","佹":"guǐ","佺":"quán","佻":"tiāo","佼":"jiǎo","佽":"cì","佾":"yì","使":"shǐ","侀":"xíng","侁":"shēn","侂":"tuō","侃":"kǎn","侄":"zhí","侅":"gāi","來":"lái","侇":"yí","侈":"chǐ","侉":"kuǎ","侊":"gōng","例":"lì","侌":"yīn","侍":"shì","侎":"mǐ","侏":"zhū","侐":"xù","侑":"yòu","侒":"ān","侓":"lù","侔":"móu","侕":"ér","侖":"lún","侗":"dòng,tóng,tǒng","侘":"chà","侙":"chì","侚":"xùn","供":"gòng,gōng","侜":"zhōu","依":"yī","侞":"rú","侟":"cún,jiàn","侠":"xiá","価":"sì","侢":"dài","侣":"lǚ","侤":"ta","侥":"jiǎo,yáo","侦":"zhēn","侧":"cè,zè,zhāi","侨":"qiáo","侩":"kuài","侪":"chái","侫":"nìng","侬":"nóng","侭":"jǐn","侮":"wǔ","侯":"hóu,hòu","侰":"jiǒng","侱":"chěng,tǐng","侲":"zhèn,zhēn","侳":"zuò","侴":"hào","侵":"qīn","侶":"lǚ","侷":"jú","侸":"shù,dōu","侹":"tǐng","侺":"shèn","侻":"tuó,tuì","侼":"bó","侽":"nán","侾":"xiāo","便":"biàn,pián","俀":"tuǐ","俁":"yǔ","係":"xì","促":"cù","俄":"é","俅":"qiú","俆":"xú","俇":"guàng","俈":"kù","俉":"wù","俊":"jùn","俋":"yì","俌":"fǔ","俍":"liáng","俎":"zǔ","俏":"qiào,xiào","俐":"lì","俑":"yǒng","俒":"hùn","俓":"jìng","俔":"qiàn","俕":"sàn","俖":"pěi","俗":"sú","俘":"fú","俙":"xī","俚":"lǐ","俛":"fǔ","俜":"pīng","保":"bǎo","俞":"yú,yù,shù","俟":"sì,qí","俠":"xiá","信":"xìn,shēn","俢":"xiū","俣":"yǔ","俤":"dì","俥":"chē,jū","俦":"chóu","俧":"zhì","俨":"yǎn","俩":"liǎng,liǎ","俪":"lì","俫":"lái","俬":"sī","俭":"jiǎn","修":"xiū","俯":"fǔ","俰":"huò","俱":"jù","俲":"xiào","俳":"pái","俴":"jiàn","俵":"biào","俶":"chù,tì","俷":"fèi","俸":"fèng","俹":"yà","俺":"ǎn","俻":"bèi","俼":"yù","俽":"xīn","俾":"bǐ","俿":"hǔ,chí","倀":"chāng","倁":"zhī","倂":"bìng","倃":"jiù","倄":"yáo","倅":"cuì,zú","倆":"liǎng,liǎ","倇":"wǎn","倈":"lái","倉":"cāng","倊":"zǒng","個":"gè,gě","倌":"guān","倍":"bèi","倎":"tiǎn","倏":"shū","倐":"shū","們":"mén","倒":"dǎo,dào","倓":"tán,tàn","倔":"juè,jué","倕":"chuí","倖":"xìng","倗":"péng","倘":"tǎng,cháng","候":"hòu","倚":"yǐ","倛":"qī","倜":"tì","倝":"gàn","倞":"liàng,jìng","借":"jiè","倠":"suī","倡":"chàng,chāng","倢":"jié","倣":"fǎng","値":"zhí","倥":"kōng,kǒng","倦":"juàn","倧":"zōng","倨":"jù","倩":"qiàn","倪":"ní","倫":"lún","倬":"zhuō","倭":"wō,wēi","倮":"luǒ","倯":"sōng","倰":"lèng","倱":"hùn","倲":"dōng","倳":"zì","倴":"bèn","倵":"wǔ","倶":"jù","倷":"nǎi","倸":"cǎi","倹":"jiǎn","债":"zhài","倻":"yē","值":"zhí","倽":"shà","倾":"qīng","倿":"nìng","偀":"yīng","偁":"chēng,chèn","偂":"qián","偃":"yǎn","偄":"ruǎn","偅":"zhòng,tóng","偆":"chǔn","假":"jiǎ,jià","偈":"jì,jié","偉":"wěi","偊":"yǔ","偋":"bǐng,bìng","偌":"ruò","偍":"tí","偎":"wēi","偏":"piān","偐":"yàn","偑":"fēng","偒":"tǎng,dàng","偓":"wò","偔":"è","偕":"xié","偖":"chě","偗":"shěng","偘":"kǎn","偙":"dì","做":"zuò","偛":"chā","停":"tíng","偝":"bèi","偞":"xiè","偟":"huáng","偠":"yǎo","偡":"zhàn","偢":"chǒu,qiào","偣":"ān","偤":"yóu","健":"jiàn","偦":"xū","偧":"zhā","偨":"cī","偩":"fù","偪":"bī","偫":"zhì","偬":"zǒng","偭":"miǎn","偮":"jí","偯":"yǐ","偰":"xiè","偱":"xún","偲":"cāi,sī","偳":"duān","側":"cè,zè,zhāi","偵":"zhēn","偶":"ǒu","偷":"tōu","偸":"tōu","偹":"bèi","偺":"zán,zá,zǎ","偻":"lǚ,lóu","偼":"jié","偽":"wěi","偾":"fèn","偿":"cháng","傀":"kuǐ,guī","傁":"sǒu","傂":"zhì,sī","傃":"sù","傄":"xiā","傅":"fù","傆":"yuàn,yuán","傇":"rǒng","傈":"lì","傉":"nù","傊":"yùn","傋":"jiǎng,gòu","傌":"mà","傍":"bàng","傎":"diān","傏":"táng","傐":"hào","傑":"jié","傒":"xī,xì","傓":"shān","傔":"qiàn,jiān","傕":"què,jué","傖":"cāng,chen","傗":"chù","傘":"sǎn","備":"bèi","傚":"xiào","傛":"róng","傜":"yáo","傝":"tà,tàn","傞":"suō","傟":"yǎng","傠":"fá","傡":"bìng","傢":"jiā","傣":"dǎi","傤":"zài","傥":"tǎng","傦":"gǔ","傧":"bīn","储":"chǔ","傩":"nuó","傪":"cān,càn","傫":"lěi","催":"cuī","傭":"yōng","傮":"zāo,cáo","傯":"zǒng","傰":"péng","傱":"sǒng","傲":"ào","傳":"chuán,zhuàn","傴":"yǔ","債":"zhài","傶":"qī,còu","傷":"shāng","傸":"chuǎng","傹":"jìng","傺":"chì","傻":"shǎ","傼":"hàn","傽":"zhāng","傾":"qīng","傿":"yān,yàn","僀":"dì","僁":"xiè","僂":"lǚ,lóu","僃":"bèi","僄":"piào,biāo","僅":"jǐn,jìn","僆":"liàn","僇":"lù","僈":"màn","僉":"qiān","僊":"xiān","僋":"tǎn,tàn","僌":"yíng","働":"dòng","僎":"zhuàn","像":"xiàng","僐":"shàn","僑":"qiáo","僒":"jiǒng","僓":"tuǐ,tuí","僔":"zǔn","僕":"pú","僖":"xī","僗":"láo","僘":"chǎng","僙":"guāng","僚":"liáo","僛":"qī","僜":"chēng,dēng","僝":"zhàn,zhuàn,chán","僞":"wěi","僟":"jī","僠":"bō","僡":"huì","僢":"chuǎn","僣":"tiě,jiàn","僤":"dàn","僥":"jiǎo,yáo","僦":"jiù","僧":"sēng","僨":"fèn","僩":"xiàn","僪":"yù,jú","僫":"è,wù,wū","僬":"jiāo","僭":"jiàn","僮":"tóng,zhuàng","僯":"lǐn","僰":"bó","僱":"gù","僲":"xiān","僳":"sù","僴":"xiàn","僵":"jiāng","僶":"mǐn","僷":"yè","僸":"jìn","價":"jià,jie","僺":"qiào","僻":"pì","僼":"fēng","僽":"zhòu","僾":"ài","僿":"sài","儀":"yí","儁":"jùn","儂":"nóng","儃":"chán,tǎn,shàn","億":"yì","儅":"dāng,dàng","儆":"jǐng","儇":"xuān","儈":"kuài","儉":"jiǎn","儊":"chù","儋":"dān,dàn","儌":"jiǎo","儍":"shǎ","儎":"zài","儏":"càn","儐":"bīn,bìn","儑":"án,àn","儒":"rú","儓":"tái","儔":"chóu","儕":"chái","儖":"lán","儗":"nǐ,yì","儘":"jǐn","儙":"qiàn","儚":"méng","儛":"wǔ","儜":"níng","儝":"qióng","儞":"nǐ","償":"cháng","儠":"liè","儡":"lěi","儢":"lǚ","儣":"kuǎng","儤":"bào","儥":"yù","儦":"biāo","儧":"zǎn","儨":"zhì","儩":"sì","優":"yōu","儫":"háo","儬":"qìng","儭":"chèn","儮":"lì","儯":"téng","儰":"wěi","儱":"lǒng,lóng,lòng","儲":"chǔ","儳":"chán,chàn","儴":"ráng,xiāng","儵":"shū","儶":"huì,xié","儷":"lì","儸":"luó","儹":"zǎn","儺":"nuó","儻":"tǎng","儼":"yǎn","儽":"léi","儾":"nàng,nāng","儿":"ér","兀":"wù","允":"yǔn","兂":"zān","元":"yuán","兄":"xiōng","充":"chōng","兆":"zhào","兇":"xiōng","先":"xiān","光":"guāng","兊":"duì,ruì,yuè","克":"kè","兌":"duì,ruì,yuè","免":"miǎn","兎":"tù","兏":"cháng,zhǎng","児":"ér","兑":"duì,ruì,yuè","兒":"ér","兓":"qīn","兔":"tù","兕":"sì","兖":"yǎn","兗":"yǎn","兘":"shǐ","兙":"null","党":"dǎng","兛":"null","兜":"dōu","兝":"null","兞":"null","兟":"shēn","兠":"dōu","兡":"null","兢":"jīng","兣":"null","兤":"huǎng","入":"rù","兦":"wáng","內":"nèi","全":"quán","兩":"liǎng","兪":"yú,shù","八":"bā","公":"gōng","六":"liù,lù","兮":"xī","兯":"han","兰":"lán","共":"gòng,gōng","兲":"tiān","关":"guān","兴":"xìng,xīng","兵":"bīng","其":"qí,jī","具":"jù","典":"diǎn","兹":"zī,cí","兺":"null","养":"yǎng","兼":"jiān","兽":"shòu","兾":"jì","兿":"yì","冀":"jì","冁":"chǎn","冂":"jiōng","冃":"mào","冄":"rǎn","内":"nèi,nà","円":"yuán","冇":"mǎo","冈":"gāng","冉":"rǎn","冊":"cè","冋":"jiōng","册":"cè","再":"zài","冎":"guǎ","冏":"jiǒng","冐":"mào","冑":"zhòu","冒":"mào,mò","冓":"gòu","冔":"xú","冕":"miǎn","冖":"mì","冗":"rǒng","冘":"yín,yóu","写":"xiě","冚":"kǎn","军":"jūn","农":"nóng","冝":"yí","冞":"mí","冟":"shì","冠":"guàn,guān","冡":"měng","冢":"zhǒng","冣":"zuì","冤":"yuān","冥":"míng","冦":"kòu","冧":"lín","冨":"fù","冩":"xiě","冪":"mì","冫":"bīng","冬":"dōng","冭":"tài","冮":"gāng","冯":"féng,píng","冰":"bīng","冱":"hù","冲":"chōng,chòng","决":"jué","冴":"yà","况":"kuàng","冶":"yě","冷":"lěng","冸":"pàn","冹":"fā","冺":"mǐn","冻":"dòng","冼":"xiǎn","冽":"liè","冾":"qià","冿":"jiān","净":"jìng,chēng","凁":"sōu","凂":"měi","凃":"tú","凄":"qī","凅":"gù","准":"zhǔn","凇":"sōng","凈":"jìng,chēng","凉":"liáng,liàng","凊":"qìng","凋":"diāo","凌":"líng","凍":"dòng","凎":"gàn","减":"jiǎn","凐":"yīn","凑":"còu","凒":"ái","凓":"lì","凔":"cāng","凕":"mǐng","凖":"zhǔn","凗":"cuī","凘":"sī","凙":"duó","凚":"jìn","凛":"lǐn","凜":"lǐn","凝":"níng","凞":"xī","凟":"dú","几":"jǐ,jī","凡":"fán","凢":"fán","凣":"fán","凤":"fèng","凥":"jū","処":"chù,chǔ","凧":"zhēng","凨":"fēng","凩":"mù","凪":"zhǐ","凫":"fú","凬":"fēng","凭":"píng","凮":"fēng","凯":"kǎi","凰":"huáng","凱":"kǎi","凲":"gān","凳":"dèng","凴":"píng","凵":"kǎn,qiǎn","凶":"xiōng","凷":"kuài","凸":"tū","凹":"āo,wā","出":"chū","击":"jī","凼":"dàng","函":"hán","凾":"hán","凿":"záo","刀":"dāo","刁":"diāo","刂":"dāo","刃":"rèn","刄":"rèn","刅":"chuāng","分":"fēn,fèn","切":"qiē,qiè","刈":"yì","刉":"jī","刊":"kān","刋":"qiàn","刌":"cǔn","刍":"chú","刎":"wěn","刏":"jī","刐":"dǎn","刑":"xíng","划":"huá,huà","刓":"wán","刔":"jué","刕":"lí","刖":"yuè","列":"liè","刘":"liú","则":"zé","刚":"gāng","创":"chuàng,chuāng","刜":"fú","初":"chū","刞":"qù","刟":"diāo","删":"shān","刡":"mǐn","刢":"líng","刣":"zhōng","判":"pàn","別":"bié,biè","刦":"jié","刧":"jié","刨":"páo,bào","利":"lì","刪":"shān","别":"bié,biè","刬":"chǎn,chàn","刭":"jǐng","刮":"guā","刯":"gēng","到":"dào","刱":"chuàng","刲":"kuī","刳":"kū","刴":"duò","刵":"èr","制":"zhì","刷":"shuā,shuà","券":"quàn,xuàn","刹":"chà,shā","刺":"cì,cī","刻":"kè","刼":"jié","刽":"guì","刾":"cì","刿":"guì","剀":"kǎi","剁":"duò","剂":"jì","剃":"tì","剄":"jǐng","剅":"lóu","剆":"luǒ","則":"zé","剈":"yuān","剉":"cuò","削":"xiāo,xuē","剋":"kēi,kè","剌":"là,lá","前":"qián","剎":"chà,shā","剏":"chuàng","剐":"guǎ","剑":"jiàn","剒":"cuò","剓":"lí","剔":"tī","剕":"fèi","剖":"pōu","剗":"chǎn,chàn","剘":"qí","剙":"chuàng","剚":"zì","剛":"gāng","剜":"wān","剝":"bāo,bō","剞":"jī","剟":"duō","剠":"qíng","剡":"yǎn,shàn","剢":"dū,zhuó","剣":"jiàn","剤":"jì","剥":"bō,bāo","剦":"yān","剧":"jù","剨":"huò","剩":"shèng","剪":"jiǎn","剫":"duó","剬":"zhì,duān","剭":"wū","剮":"guǎ","副":"fù,pì","剰":"shèng","剱":"jiàn","割":"gē","剳":"dá,zhá","剴":"kǎi","創":"chuàng,chuāng","剶":"chuán","剷":"chǎn","剸":"tuán,zhuān","剹":"lù,jiū","剺":"lí","剻":"pēng","剼":"shān","剽":"piāo","剾":"kōu","剿":"jiǎo,chāo","劀":"guā","劁":"qiāo","劂":"jué","劃":"huá,huà","劄":"zhā,zhá","劅":"zhuó","劆":"lián","劇":"jù","劈":"pī,pǐ","劉":"liú","劊":"guì","劋":"jiǎo,chāo","劌":"guì","劍":"jiàn","劎":"jiàn","劏":"tāng","劐":"huō","劑":"jì","劒":"jiàn","劓":"yì","劔":"jiàn","劕":"zhì","劖":"chán","劗":"zuān","劘":"mó","劙":"lí","劚":"zhú","力":"lì","劜":"yà","劝":"quàn","办":"bàn","功":"gōng","加":"jiā","务":"wù","劢":"mài","劣":"liè","劤":"jìn,jìng","劥":"kēng","劦":"xié,liè","劧":"zhǐ","动":"dòng","助":"zhù,chú","努":"nǔ","劫":"jié","劬":"qú","劭":"shào","劮":"yì","劯":"zhǔ","劰":"miǎo","励":"lì","劲":"jìn,jìng","劳":"láo","労":"láo","劵":"juàn","劶":"kǒu","劷":"yáng","劸":"wā","効":"xiào","劺":"móu","劻":"kuāng","劼":"jié","劽":"liè","劾":"hé","势":"shì","勀":"kè","勁":"jìn,jìng","勂":"gào","勃":"bó,bèi","勄":"mǐn","勅":"chì","勆":"láng","勇":"yǒng","勈":"yǒng","勉":"miǎn","勊":"kè","勋":"xūn","勌":"juàn,juān","勍":"qíng","勎":"lù","勏":"bù","勐":"měng","勑":"chì","勒":"lè,lēi","勓":"kài","勔":"miǎn","動":"dòng","勖":"xù","勗":"xù","勘":"kān","務":"wù","勚":"yì","勛":"xūn","勜":"wěng,yǎng","勝":"shèng","勞":"láo","募":"mù","勠":"lù","勡":"piāo","勢":"shì","勣":"jì","勤":"qín","勥":"jiàng","勦":"jiǎo,chāo","勧":"quàn","勨":"xiàng","勩":"yì","勪":"qiāo","勫":"fān","勬":"juān","勭":"tóng,dòng","勮":"jù","勯":"dān","勰":"xié","勱":"mài","勲":"xūn","勳":"xūn","勴":"lǜ","勵":"lì","勶":"chè","勷":"ráng,xiāng","勸":"quàn","勹":"bāo","勺":"sháo","勻":"yún","勼":"jiū","勽":"bào","勾":"gōu,gòu","勿":"wù","匀":"yún","匁":"null","匂":"xiōng","匃":"gài","匄":"gài","包":"bāo","匆":"cōng","匇":"yì","匈":"xiōng","匉":"pēng","匊":"jū","匋":"táo,yáo","匌":"gé","匍":"pú","匎":"è","匏":"páo","匐":"fú","匑":"gōng","匒":"dá","匓":"jiù","匔":"gōng","匕":"bǐ","化":"huà,huā","北":"běi,bèi","匘":"nǎo","匙":"chí,shi","匚":"fāng","匛":"jiù","匜":"yí","匝":"zā","匞":"jiàng","匟":"kàng","匠":"jiàng","匡":"kuāng","匢":"hū","匣":"xiá","匤":"qū","匥":"fán","匦":"guǐ","匧":"qiè","匨":"zāng,cáng","匩":"kuāng","匪":"fěi","匫":"hū","匬":"yǔ","匭":"guǐ","匮":"kuì,guì","匯":"huì","匰":"dān","匱":"kuì,guì","匲":"lián","匳":"lián","匴":"suǎn","匵":"dú","匶":"jiù","匷":"jué","匸":"xì","匹":"pǐ","区":"qū,ōu","医":"yī","匼":"kē,qià","匽":"yǎn,yàn","匾":"biǎn","匿":"nì","區":"qū,ōu","十":"shí","卂":"xùn","千":"qiān","卄":"niàn","卅":"sà","卆":"zú","升":"shēng","午":"wǔ","卉":"huì","半":"bàn","卋":"shì","卌":"xì","卍":"wàn","华":"huá,huà,huā","协":"xié","卐":"wàn","卑":"bēi","卒":"zú,cù","卓":"zhuó","協":"xié","单":"dān,shàn,chán","卖":"mài","南":"nán,nā","単":"dān","卙":"jí","博":"bó","卛":"shuài,lǜ","卜":"bǔ,bo","卝":"guàn,kuàng","卞":"biàn","卟":"bǔ","占":"zhàn,zhān","卡":"kǎ,qiǎ","卢":"lú","卣":"yǒu","卤":"lǔ","卥":"xī","卦":"guà","卧":"wò","卨":"xiè","卩":"jié","卪":"jié","卫":"wèi","卬":"yǎng,áng","卭":"qióng","卮":"zhī","卯":"mǎo","印":"yìn","危":"wēi","卲":"shào","即":"jí","却":"què","卵":"luǎn","卶":"chǐ","卷":"juǎn,juàn","卸":"xiè","卹":"xù","卺":"jǐn","卻":"què","卼":"wù","卽":"jí","卾":"è","卿":"qīng","厀":"xī","厁":"sān","厂":"chǎng,ān,hàn","厃":"wēi,yán","厄":"è","厅":"tīng","历":"lì","厇":"zhé,zhái","厈":"hàn,àn","厉":"lì","厊":"yǎ","压":"yā,yà","厌":"yàn","厍":"shè","厎":"dǐ","厏":"zhǎ,zhǎi","厐":"páng","厑":"yá","厒":"qiè","厓":"yá","厔":"zhì,shī","厕":"cè","厖":"máng","厗":"tí","厘":"lí","厙":"shè","厚":"hòu","厛":"tīng","厜":"zuī","厝":"cuò","厞":"fèi","原":"yuán","厠":"cè","厡":"yuán","厢":"xiāng","厣":"yǎn","厤":"lì","厥":"jué","厦":"shà,xià","厧":"diān","厨":"chú","厩":"jiù","厪":"jǐn","厫":"áo","厬":"guǐ","厭":"yàn","厮":"sī","厯":"lì","厰":"chǎng","厱":"qiān,lán","厲":"lì","厳":"yán","厴":"yǎn","厵":"yuán","厶":"sī,mǒu","厷":"gōng,hóng","厸":"lín,miǎo","厹":"róu,qiú","厺":"qù","去":"qù","厼":"null","厽":"lěi","厾":"dū","县":"xiàn,xuán","叀":"zhuān","叁":"sān","参":"cān,shēn,cēn,sān","參":"cān,shēn,cēn,sān","叄":"cān,shēn,cēn,sān","叅":"cān,shēn,cēn,sān","叆":"ài","叇":"dài","又":"yòu","叉":"chā,chá,chǎ","及":"jí","友":"yǒu","双":"shuāng","反":"fǎn","収":"shōu","叏":"guái","叐":"bá","发":"fā,fà","叒":"ruò","叓":"lì","叔":"shū","叕":"zhuó,yǐ,lì,jué","取":"qǔ","受":"shòu","变":"biàn","叙":"xù","叚":"jiǎ","叛":"pàn","叜":"sǒu","叝":"jí","叞":"wèi,yù","叟":"sǒu","叠":"dié","叡":"ruì","叢":"cóng","口":"kǒu","古":"gǔ","句":"jù,gōu","另":"lìng","叧":"guǎ","叨":"dāo,tāo","叩":"kòu","只":"zhǐ,zhī","叫":"jiào","召":"zhào,shào","叭":"bā","叮":"dīng","可":"kě,kè","台":"tái,tāi","叱":"chì","史":"shǐ","右":"yòu","叴":"qiú","叵":"pǒ","叶":"yè,xié","号":"hào,háo","司":"sī","叹":"tàn","叺":"chǐ","叻":"lè","叼":"diāo","叽":"jī","叾":"null","叿":"hōng,hóng","吀":"miē","吁":"xū,yù","吂":"máng","吃":"chī","各":"gè,gě","吅":"xuān,sòng","吆":"yāo","吇":"zǐ","合":"hé,gě","吉":"jí","吊":"diào","吋":"dòu,cùn","同":"tóng,tòng","名":"míng","后":"hòu","吏":"lì","吐":"tǔ,tù","向":"xiàng","吒":"zhà,zhā","吓":"xià,hè","吔":"yē","吕":"lǚ","吖":"yā,ā","吗":"ma,má,mǎ","吘":"ǒu","吙":"huō","吚":"yī","君":"jūn","吜":"chǒu","吝":"lìn","吞":"tūn","吟":"yín","吠":"fèi","吡":"pǐ,bǐ","吢":"qìn","吣":"qìn","吤":"jiè,gè","吥":"bù","否":"fǒu,pǐ","吧":"bā,ba","吨":"dūn","吩":"fēn","吪":"é,huā","含":"hán","听":"tīng","吭":"háng,kēng","吮":"shǔn","启":"qǐ","吰":"hóng","吱":"zhī,zī","吲":"yǐn,shěn","吳":"wú","吴":"wú","吵":"chǎo,chāo","吶":"nà,nè","吷":"xuè,chuò,jué","吸":"xī","吹":"chuī","吺":"dōu,rú","吻":"wěn","吼":"hǒu","吽":"hǒu,hōng,ōu","吾":"wú,yù","吿":"gào","呀":"yā,ya","呁":"jùn","呂":"lǚ","呃":"è","呄":"gé","呅":"wěn","呆":"dāi","呇":"qǐ","呈":"chéng","呉":"wú","告":"gào","呋":"fū","呌":"jiào","呍":"hōng","呎":"chǐ","呏":"shēng","呐":"nà,nè","呑":"tūn,tiān","呒":"fǔ","呓":"yì","呔":"dāi","呕":"ǒu,ōu,òu","呖":"lì","呗":"bei,bài","员":"yuán,yún,yùn","呙":"wāi,hé,wǒ,wā,guǎ,guō","呚":"huá,qì","呛":"qiāng,qiàng","呜":"wū","呝":"è","呞":"shī","呟":"juǎn","呠":"pěn","呡":"wěn,mǐn","呢":"ne,ní","呣":"móu","呤":"líng","呥":"rán","呦":"yōu","呧":"dǐ","周":"zhōu","呩":"shì","呪":"zhòu","呫":"tiè,chè","呬":"xì","呭":"yì","呮":"qì,zhī","呯":"píng","呰":"zǐ,cī","呱":"guā,gū,guǎ","呲":"zī,cī","味":"wèi","呴":"xǔ,hǒu,gòu","呵":"hē,a,kē","呶":"náo","呷":"xiā","呸":"pēi","呹":"yì","呺":"xiāo,háo","呻":"shēn","呼":"hū","命":"mìng","呾":"dá,dàn","呿":"qū","咀":"jǔ,zuǐ","咁":"xián,gān","咂":"zā","咃":"tuō","咄":"duō","咅":"pǒu","咆":"páo","咇":"bì","咈":"fú","咉":"yǎng","咊":"hé,hè","咋":"zǎ,zé,zhā","和":"hé,hè,huó,huò,hú","咍":"hāi","咎":"jiù","咏":"yǒng","咐":"fù","咑":"dā","咒":"zhòu","咓":"wǎ","咔":"kǎ","咕":"gū","咖":"kā,gā","咗":"zuo","咘":"bù","咙":"lóng","咚":"dōng","咛":"níng","咜":"tuō","咝":"sī","咞":"xiàn,xián","咟":"huò","咠":"qì","咡":"èr","咢":"è","咣":"guāng","咤":"zhà","咥":"dié,xī","咦":"yí","咧":"liē,liě,lié,lie","咨":"zī","咩":"miē","咪":"mī","咫":"zhǐ","咬":"yǎo","咭":"jī,xī,qià","咮":"zhòu","咯":"kǎ,luò,lo,gē","咰":"shù,xún","咱":"zán,zá,zǎ","咲":"xiào","咳":"ké,hāi","咴":"huī","咵":"kuā","咶":"huài,shì","咷":"táo","咸":"xián","咹":"è,àn","咺":"xuǎn,xuān","咻":"xiū","咼":"wāi,hé,wǒ,wā,guǎ,guō","咽":"yàn,yān,yè","咾":"lǎo","咿":"yī","哀":"āi","品":"pǐn","哂":"shěn","哃":"tóng","哄":"hōng,hǒng,hòng","哅":"xiōng","哆":"duō","哇":"wā,wa","哈":"hā,hǎ,hà","哉":"zāi","哊":"yòu","哋":"diè,dì","哌":"pài","响":"xiǎng","哎":"āi","哏":"gén,hěn","哐":"kuāng","哑":"yǎ,yā","哒":"dā","哓":"xiāo","哔":"bì","哕":"yuě,huì","哖":"nián","哗":"huá,huā","哘":"xíng","哙":"kuài","哚":"duǒ","哛":"null","哜":"jì,jiē,zhāi","哝":"nóng","哞":"mōu","哟":"yō,yo","哠":"hào","員":"yuán,yún,yùn","哢":"lòng","哣":"pǒu","哤":"máng","哥":"gē","哦":"ò,ó,é","哧":"chī","哨":"shào","哩":"li,lǐ,lī","哪":"nǎ,něi,na,né","哫":"zú","哬":"hè","哭":"kū","哮":"xiào","哯":"xiàn","哰":"láo","哱":"pò,bā,bō","哲":"zhé","哳":"zhā","哴":"liàng,láng","哵":"bā","哶":"miē","哷":"liè,lǜ","哸":"suī","哹":"fú","哺":"bǔ","哻":"hān","哼":"hēng","哽":"gěng","哾":"chuò,yuè","哿":"gě,jiā","唀":"yòu","唁":"yàn","唂":"gū","唃":"gū","唄":"bei,bài","唅":"hán,hàn","唆":"suō","唇":"chún","唈":"yì","唉":"āi,ài","唊":"jiá,qiǎn","唋":"tǔ,tù","唌":"dàn,xián,yán","唍":"wǎn","唎":"lì","唏":"xī","唐":"táng","唑":"zuò","唒":"qiú","唓":"chē","唔":"wù,wú","唕":"zào","唖":"yǎ","唗":"dōu","唘":"qǐ","唙":"dí","唚":"qìn","唛":"mài","唜":"null","唝":"gòng,hǒng,gǒng","唞":"dóu","唟":"null","唠":"lào,láo","唡":"liǎng","唢":"suǒ","唣":"zào","唤":"huàn","唥":"léng","唦":"shā","唧":"jī","唨":"zǔ","唩":"wō,wěi","唪":"fěng","唫":"jìn,yín","唬":"hǔ,xià","唭":"qì","售":"shòu","唯":"wéi","唰":"shuā","唱":"chàng","唲":"ér,wā","唳":"lì","唴":"qiàng","唵":"ǎn","唶":"jiè,zé,jí","唷":"yō","唸":"niàn","唹":"yū","唺":"tiǎn","唻":"lài","唼":"shà","唽":"xī","唾":"tuò","唿":"hū","啀":"ái","啁":"zhōu,zhāo,tiào","啂":"gòu","啃":"kěn","啄":"zhuó","啅":"zhuó,zhào","商":"shāng","啇":"dí","啈":"hèng","啉":"lán,lín","啊":"ā,á,ǎ,à,a","啋":"cǎi","啌":"qiāng","啍":"zhūn,tūn,xiāng,duǐ","啎":"wǔ","問":"wèn","啐":"cuì,qi","啑":"shà,jié,dié,tì","啒":"gǔ","啓":"qǐ","啔":"qǐ","啕":"táo","啖":"dàn","啗":"dàn","啘":"yuē,wā","啙":"zǐ,cǐ","啚":"bǐ,tú","啛":"cuì","啜":"chuò,chuài","啝":"hé","啞":"yǎ,yā","啟":"qǐ","啠":"zhé","啡":"fēi","啢":"liǎng","啣":"xián","啤":"pí","啥":"shá","啦":"lā,la","啧":"zé","啨":"qíng,yīng","啩":"guà","啪":"pā","啫":"zé,shì","啬":"sè","啭":"zhuàn","啮":"niè","啯":"guō","啰":"luō,luó,luo","啱":"yán","啲":"dī","啳":"quán","啴":"tān,chǎn,tuō","啵":"bo","啶":"dìng","啷":"lāng","啸":"xiào","啹":"jú","啺":"táng","啻":"chì","啼":"tí","啽":"ān,án","啾":"jiū","啿":"dàn","喀":"kā","喁":"yóng","喂":"wèi","喃":"nán","善":"shàn","喅":"yù","喆":"zhé","喇":"lǎ","喈":"jiē","喉":"hóu","喊":"hǎn","喋":"dié,zhá","喌":"zhōu","喍":"chái","喎":"wāi","喏":"nuò,rě","喐":"huò,guó,xù","喑":"yīn","喒":"zán,zá,zǎ","喓":"yāo","喔":"ō,wō","喕":"miǎn","喖":"hú","喗":"yǔn","喘":"chuǎn","喙":"huì","喚":"huàn","喛":"huàn,yuán,xuǎn,hé","喜":"xǐ","喝":"hē,hè,yè","喞":"jī","喟":"kuì","喠":"zhǒng,chuáng","喡":"wéi,wèi","喢":"shà","喣":"xǔ","喤":"huáng","喥":"duó,zhà","喦":"yán","喧":"xuān","喨":"liàng","喩":"yù","喪":"sàng,sāng","喫":"chī","喬":"qiáo,jiāo","喭":"yàn","單":"dān,shàn,chán","喯":"bēn,pèn","喰":"cān,sūn,qī","喱":"lí","喲":"yō,yo","喳":"zhā,chā","喴":"wēi","喵":"miāo","営":"yíng","喷":"pēn,pèn","喸":"null","喹":"kuí","喺":"xí","喻":"yù","喼":"jiē","喽":"lóu,lou","喾":"kù","喿":"zào,qiāo","嗀":"hù","嗁":"tí","嗂":"yáo","嗃":"hè,xiāo,xiào,hù","嗄":"shà,á","嗅":"xiù","嗆":"qiāng,qiàng","嗇":"sè","嗈":"yōng","嗉":"sù","嗊":"gòng,hǒng,gǒng","嗋":"xié","嗌":"yì,ài","嗍":"suō","嗎":"ma,má,mǎ","嗏":"chā","嗐":"hài","嗑":"kē,kè","嗒":"dā,tà","嗓":"sǎng","嗔":"chēn","嗕":"rù","嗖":"sōu","嗗":"wā,gǔ","嗘":"jī","嗙":"bēng,pǎng","嗚":"wū","嗛":"xián,qiàn,qiè","嗜":"shì","嗝":"gé","嗞":"zī","嗟":"jiē","嗠":"lào","嗡":"wēng","嗢":"wà","嗣":"sì","嗤":"chī","嗥":"háo","嗦":"suō","嗧":"null","嗨":"hāi,hēi","嗩":"suǒ","嗪":"qín","嗫":"niè","嗬":"hē","嗭":"zi","嗮":"sǎi","嗯":"èn","嗰":"gě","嗱":"ná","嗲":"diǎ","嗳":"ài,ǎi,āi","嗴":"qiāng","嗵":"tōng","嗶":"bì","嗷":"áo","嗸":"áo","嗹":"lián","嗺":"zuī,suī","嗻":"zhē,zhè,zhù,zhe","嗼":"mò","嗽":"sòu","嗾":"sǒu","嗿":"tǎn","嘀":"dí","嘁":"qī","嘂":"jiào","嘃":"chōng","嘄":"jiào,dǎo","嘅":"kǎi,gě","嘆":"tàn","嘇":"shān,càn","嘈":"cáo","嘉":"jiā","嘊":"ái","嘋":"xiào","嘌":"piāo","嘍":"lóu,lou","嘎":"gā,gá,gǎ","嘏":"gǔ","嘐":"xiāo,jiāo","嘑":"hū","嘒":"huì","嘓":"guō","嘔":"ǒu,ōu,òu","嘕":"xiān","嘖":"zé","嘗":"cháng","嘘":"xū,shī","嘙":"pó","嘚":"dē,dēi","嘛":"má,ma","嘜":"mà","嘝":"hú","嘞":"lei,lē","嘟":"dū","嘠":"gā,gá,gǎ","嘡":"tāng","嘢":"yě","嘣":"bēng","嘤":"yīng","嘥":"sāi","嘦":"jiào","嘧":"mì","嘨":"xiào","嘩":"huá,huā","嘪":"mǎi","嘫":"rán","嘬":"zuō","嘭":"pēng","嘮":"lào,láo","嘯":"xiào","嘰":"jī","嘱":"zhǔ","嘲":"cháo,zhāo","嘳":"kuì","嘴":"zuǐ","嘵":"xiāo","嘶":"sī","嘷":"háo","嘸":"fǔ","嘹":"liáo","嘺":"qiáo,qiào","嘻":"xī","嘼":"shòu,chù,xù","嘽":"tān,chǎn","嘾":"dàn,tán","嘿":"hēi,mò","噀":"xùn","噁":"ě","噂":"zūn","噃":"fān,bo","噄":"chī","噅":"huī","噆":"zǎn","噇":"chuáng","噈":"cù,zā,hé","噉":"dàn","噊":"jué","噋":"tūn,kuò","噌":"cēng","噍":"jiào","噎":"yē","噏":"xī","噐":"qì","噑":"háo","噒":"lián","噓":"xū,shī","噔":"dēng","噕":"huī","噖":"yín","噗":"pū","噘":"juē","噙":"qín","噚":"xún","噛":"niè","噜":"lū","噝":"sī","噞":"yǎn","噟":"yīng","噠":"dā","噡":"zhān","噢":"ō","噣":"zhòu,zhuó","噤":"jìn","噥":"nóng","噦":"yuě,huì","噧":"xiè","器":"qì","噩":"è","噪":"zào","噫":"yī","噬":"shì","噭":"jiào,qiào,chī","噮":"yuàn","噯":"ài,ǎi,āi","噰":"yōng,yǒng","噱":"jué,xué","噲":"kuài","噳":"yǔ","噴":"pēn,pèn","噵":"dào","噶":"gá","噷":"xīn,hěn,hèn","噸":"dūn","噹":"dāng","噺":"xīn","噻":"sāi","噼":"pī","噽":"pǐ","噾":"yīn","噿":"zuǐ","嚀":"níng","嚁":"dí","嚂":"làn","嚃":"tà","嚄":"huò,ǒ","嚅":"rú","嚆":"hāo","嚇":"hè,xià","嚈":"yàn","嚉":"duō","嚊":"xiù,pì","嚋":"zhōu,chóu","嚌":"jì,jiē,zhāi","嚍":"jìn","嚎":"háo","嚏":"tì","嚐":"cháng","嚑":"xūn","嚒":"mē","嚓":"cā,chā","嚔":"tì","嚕":"lū","嚖":"huì","嚗":"bào,bó,pào","嚘":"yōu","嚙":"niè","嚚":"yín","嚛":"hù","嚜":"mèi,me,mò","嚝":"hōng","嚞":"zhé","嚟":"lí","嚠":"liú","嚡":"xié,hái","嚢":"náng","嚣":"xiāo","嚤":"mō","嚥":"yàn","嚦":"lì","嚧":"lú","嚨":"lóng","嚩":"pó","嚪":"dàn","嚫":"chèn","嚬":"pín","嚭":"pǐ","嚮":"xiàng","嚯":"huò","嚰":"mè","嚱":"xī","嚲":"duǒ","嚳":"kù","嚴":"yán","嚵":"chán","嚶":"yīng","嚷":"rǎng,rāng","嚸":"diǎn","嚹":"lá","嚺":"tà","嚻":"xiāo","嚼":"jiáo,jué,jiào","嚽":"chuò","嚾":"huàn,huān","嚿":"huò","囀":"zhuàn","囁":"niè","囂":"xiāo","囃":"zá,cà","囄":"lí","囅":"chǎn","囆":"chài","囇":"lì","囈":"yì","囉":"luō,luó,luo","囊":"náng,nāng","囋":"zàn,zá,cān","囌":"sū","囍":"xǐ","囎":"zèng","囏":"jiān","囐":"yàn,zá,niè","囑":"zhǔ","囒":"lán","囓":"niè","囔":"nāng","囕":"null","囖":"luó,luō,luo","囗":"wéi,guó","囘":"huí","囙":"yīn","囚":"qiú","四":"sì","囜":"nín","囝":"jiǎn,nān","回":"huí","囟":"xìn","因":"yīn","囡":"nān","团":"tuán","団":"tuán","囤":"tún,dùn","囥":"kàng","囦":"yuān","囧":"jiǒng","囨":"piān","囩":"yún","囪":"cōng","囫":"hú","囬":"huí","园":"yuán","囮":"é","囯":"guó","困":"kùn","囱":"cōng","囲":"wéi,tōng","図":"tú","围":"wéi","囵":"lún","囶":"guó","囷":"qūn","囸":"rì","囹":"líng","固":"gù","囻":"guó","囼":"tāi","国":"guó","图":"tú","囿":"yòu","圀":"guó","圁":"yín","圂":"hùn","圃":"pǔ","圄":"yǔ","圅":"hán","圆":"yuán","圇":"lún","圈":"quān,juàn,juān","圉":"yǔ","圊":"qīng","國":"guó","圌":"chuán,chuí","圍":"wéi","圎":"yuán","圏":"quān,juàn,juān","圐":"kū","圑":"pǔ","園":"yuán","圓":"yuán","圔":"yà","圕":"tuān","圖":"tú","圗":"tú","團":"tuán","圙":"lüè","圚":"huì","圛":"yì","圜":"huán,yuán","圝":"luán","圞":"luán","土":"tǔ","圠":"yà","圡":"tǔ","圢":"tǐng","圣":"shèng","圤":"pú","圥":"lù","圦":"kuài","圧":"yā","在":"zài","圩":"xū,wéi","圪":"gē","圫":"yù,zhūn","圬":"wū","圭":"guī","圮":"pǐ","圯":"yí","地":"dì,de","圱":"qiān,sú","圲":"qiān","圳":"zhèn","圴":"zhuó","圵":"dàng","圶":"qià","圷":"xià","圸":"shān","圹":"kuàng","场":"chǎng,cháng","圻":"qí,yín","圼":"niè","圽":"mò","圾":"jī","圿":"jiá","址":"zhǐ","坁":"zhǐ,zhì","坂":"bǎn","坃":"xūn","坄":"yì","坅":"qǐn","坆":"méi,fén","均":"jūn","坈":"rǒng,kēng","坉":"tún,dùn","坊":"fāng,fáng","坋":"bèn,fèn","坌":"bèn","坍":"tān","坎":"kǎn","坏":"huài","坐":"zuò","坑":"kēng","坒":"bì","坓":"jǐng","坔":"dì,làn","坕":"jīng","坖":"jì","块":"kuài","坘":"dǐ","坙":"jīng","坚":"jiān","坛":"tán","坜":"lì","坝":"bà","坞":"wù","坟":"fén","坠":"zhuì","坡":"pō","坢":"bàn,pǎn","坣":"táng","坤":"kūn","坥":"qū","坦":"tǎn","坧":"zhǐ","坨":"tuó","坩":"gān","坪":"píng","坫":"diàn","坬":"guà","坭":"ní","坮":"tái","坯":"pī","坰":"jiōng","坱":"yǎng","坲":"fó","坳":"ào","坴":"lù","坵":"qiū","坶":"mù,mǔ","坷":"kě,kē","坸":"gòu","坹":"xuè","坺":"fá","坻":"dǐ,chí","坼":"chè","坽":"líng","坾":"zhù","坿":"fù","垀":"hū","垁":"zhì","垂":"chuí","垃":"lā","垄":"lǒng","垅":"lǒng","垆":"lú","垇":"ào","垈":"dài","垉":"páo","垊":"mín","型":"xíng","垌":"dòng,tóng","垍":"jì","垎":"hè","垏":"lǜ","垐":"cí","垑":"chǐ","垒":"lěi","垓":"gāi","垔":"yīn","垕":"hòu","垖":"duī","垗":"zhào","垘":"fú","垙":"guāng","垚":"yáo","垛":"duǒ,duò","垜":"duǒ,duò","垝":"guǐ","垞":"chá","垟":"yáng","垠":"yín","垡":"fá","垢":"gòu","垣":"yuán","垤":"dié","垥":"xié","垦":"kěn","垧":"shǎng","垨":"shǒu","垩":"è","垪":"bìng","垫":"diàn","垬":"hóng","垭":"yā","垮":"kuǎ","垯":"dá","垰":"kǎ","垱":"dàng","垲":"kǎi","垳":"háng","垴":"nǎo","垵":"ǎn","垶":"xīng","垷":"xiàn","垸":"yuàn,huán","垹":"bāng","垺":"póu,fú","垻":"bà","垼":"yì","垽":"yìn","垾":"hàn","垿":"xù","埀":"chuí","埁":"cén","埂":"gěng","埃":"āi","埄":"běng,fēng","埅":"dì,fáng","埆":"què,jué","埇":"yǒng","埈":"jùn","埉":"xiá,jiā","埊":"dì","埋":"mái,mán","埌":"làng","埍":"juǎn","城":"chéng","埏":"yán,shān","埐":"qín,jīn","埑":"zhé","埒":"liè","埓":"liè","埔":"pǔ,bù","埕":"chéng","埖":"huā","埗":"bù","埘":"shí","埙":"xūn","埚":"guō","埛":"jiōng","埜":"yě","埝":"niàn","埞":"dī","域":"yù","埠":"bù","埡":"yà","埢":"quán","埣":"suì,sù","埤":"pí,pì","埥":"qīng,zhēng","埦":"wǎn,wān","埧":"jù","埨":"lǔn","埩":"zhēng,chéng","埪":"kōng","埫":"chǒng,shǎng","埬":"dōng","埭":"dài","埮":"tán,tàn","埯":"ǎn","埰":"cǎi,cài","埱":"chù,tòu","埲":"běng","埳":"xiàn,kǎn","埴":"zhí","埵":"duǒ","埶":"yì,shì","執":"zhí","埸":"yì","培":"péi","基":"jī","埻":"zhǔn","埼":"qí","埽":"sào,sǎo","埾":"jù","埿":"ní","堀":"kū","堁":"kè","堂":"táng","堃":"kūn","堄":"nì","堅":"jiān","堆":"duī","堇":"jīn","堈":"gāng","堉":"yù","堊":"è","堋":"péng,bèng","堌":"gù","堍":"tù","堎":"lèng","堏":"fāng","堐":"yá","堑":"qiàn,jiàn","堒":"kūn","堓":"àn","堔":"shēn","堕":"duò,huī","堖":"nǎo","堗":"tū","堘":"chéng","堙":"yīn","堚":"huán","堛":"bì","堜":"liàn","堝":"guō","堞":"dié","堟":"zhuàn","堠":"hòu","堡":"bǎo,bǔ,pù","堢":"bǎo","堣":"yú","堤":"dī","堥":"máo,móu,wǔ","堦":"jiē","堧":"ruán","堨":"è,ài,yè","堩":"gèng","堪":"kān","堫":"zōng","堬":"yú","堭":"huáng","堮":"è","堯":"yáo","堰":"yàn","報":"bào","堲":"jí","堳":"méi","場":"chǎng,cháng","堵":"dǔ","堶":"tuó","堷":"yìn","堸":"féng","堹":"zhòng","堺":"jiè","堻":"jīn","堼":"fēng","堽":"gāng","堾":"chuǎn","堿":"jiǎn","塀":"píng","塁":"lěi","塂":"jiǎng","塃":"huāng","塄":"léng","塅":"duàn","塆":"wān","塇":"xuān","塈":"jì","塉":"jí","塊":"kuài","塋":"yíng","塌":"tā","塍":"chéng","塎":"yǒng","塏":"kǎi","塐":"sù","塑":"sù","塒":"shí","塓":"mì","塔":"tǎ","塕":"wěng","塖":"chéng","塗":"tú","塘":"táng","塙":"què","塚":"zhǒng","塛":"lì","塜":"péng","塝":"bàng","塞":"sāi,sài,sè","塟":"zàng","塠":"duī","塡":"tián","塢":"wù","塣":"zhèng","塤":"xūn","塥":"gé","塦":"zhèn","塧":"ài","塨":"gōng","塩":"yán","塪":"xiàn","填":"tián,zhèn","塬":"yuán","塭":"wēn","塮":"xiè","塯":"liù","塰":"hǎi","塱":"lǎng","塲":"cháng,chǎng","塳":"péng","塴":"bèng","塵":"chén","塶":"lù","塷":"lǔ","塸":"ōu,qiū","塹":"qiàn","塺":"méi","塻":"mò","塼":"zhuān,tuán","塽":"shuǎng","塾":"shú","塿":"lǒu","墀":"chí","墁":"màn","墂":"biāo","境":"jìng","墄":"qī","墅":"shù","墆":"zhì,dì","墇":"zhàng","墈":"kàn","墉":"yōng","墊":"diàn","墋":"chěn","墌":"zhǐ,zhuó","墍":"xì","墎":"guō","墏":"qiǎng","墐":"jìn","墑":"dì","墒":"shāng","墓":"mù","墔":"cuī","墕":"yàn","墖":"tǎ","増":"zēng","墘":"qián","墙":"qiáng","墚":"liáng","墛":"wèi","墜":"zhuì","墝":"qiāo","增":"zēng","墟":"xū","墠":"shàn","墡":"shàn","墢":"fá","墣":"pú","墤":"kuài,tuí","墥":"tuǎn,dǒng","墦":"fán","墧":"qiáo,què","墨":"mò","墩":"dūn","墪":"dūn","墫":"zūn,dūn","墬":"dì","墭":"shèng","墮":"duò,huī","墯":"duò","墰":"tán","墱":"dèng","墲":"wú","墳":"fén","墴":"huáng","墵":"tán","墶":"dā","墷":"yè","墸":"zhù","墹":"jiàn","墺":"ào","墻":"qiáng","墼":"jī","墽":"qiāo,áo","墾":"kěn","墿":"yì,tú","壀":"pí","壁":"bì","壂":"diàn","壃":"jiāng","壄":"yě","壅":"yōng","壆":"xué,bó,jué","壇":"tán","壈":"lǎn","壉":"jù","壊":"huài","壋":"dàng","壌":"rǎng","壍":"qiàn","壎":"xūn","壏":"xiàn,làn","壐":"xǐ","壑":"hè","壒":"ài","壓":"yā,yà","壔":"dǎo","壕":"háo","壖":"ruán","壗":"jìn","壘":"lěi","壙":"kuàng","壚":"lú","壛":"yán","壜":"tán","壝":"wéi","壞":"huài","壟":"lǒng","壠":"lǒng","壡":"ruǐ","壢":"lì","壣":"lín","壤":"rǎng","壥":"chán","壦":"xūn","壧":"yán","壨":"lěi","壩":"bà","壪":"wān","士":"shì","壬":"rén","壭":"san","壮":"zhuàng","壯":"zhuàng","声":"shēng","壱":"yī","売":"mài","壳":"ké,qiào","壴":"zhù","壵":"zhuàng","壶":"hú","壷":"hú","壸":"kǔn","壹":"yī","壺":"hú","壻":"xù","壼":"kǔn","壽":"shòu","壾":"mǎng","壿":"cún","夀":"shòu","夁":"yī","夂":"zhǐ,zhōng","夃":"gǔ,yíng","处":"chù,chǔ","夅":"jiàng,xiáng","夆":"féng,fēng,páng","备":"bèi","夈":"zhāi","変":"biàn","夊":"suī","夋":"qūn","夌":"líng","复":"fù","夎":"cuò","夏":"xià","夐":"xiòng,xuàn","夑":"xiè","夒":"náo","夓":"xià","夔":"kuí","夕":"xī","外":"wài","夗":"yuàn,wǎn,wān,yuān","夘":"mǎo,wǎn","夙":"sù","多":"duō","夛":"duō","夜":"yè","夝":"qíng","夞":"null","够":"gòu","夠":"gòu","夡":"qì","夢":"mèng","夣":"mèng","夤":"yín","夥":"huǒ","夦":"chěn","大":"dà,dài,tài","夨":"cè","天":"tiān","太":"tài","夫":"fū,fú","夬":"guài","夭":"yāo","央":"yāng","夯":"hāng,bèn","夰":"gǎo","失":"shī","夲":"tāo,běn","夳":"tài","头":"tóu,tou","夵":"yǎn,tāo","夶":"bǐ","夷":"yí","夸":"kuā,kuà","夹":"jiá,jiā,gā","夺":"duó","夻":"huà","夼":"kuǎng","夽":"yǔn","夾":"jiá,jiā,gā","夿":"bā","奀":"ēn","奁":"lián","奂":"huàn","奃":"dī,tì","奄":"yǎn,yān","奅":"pào","奆":"juàn","奇":"qí,jī","奈":"nài","奉":"fèng","奊":"xié","奋":"fèn","奌":"diǎn","奍":"quān,juàn","奎":"kuí","奏":"zòu","奐":"huàn","契":"qì,qiè,xiè","奒":"kāi","奓":"shē,chǐ,zhà","奔":"bēn,bèn","奕":"yì","奖":"jiǎng","套":"tào","奘":"zàng,zhuǎng","奙":"běn","奚":"xī","奛":"huǎng","奜":"fěi","奝":"diāo","奞":"xùn,zhuì","奟":"bēng","奠":"diàn","奡":"ào","奢":"shē","奣":"wěng","奤":"pò,hǎ,tǎi","奥":"ào,yù","奦":"wù","奧":"ào,yù","奨":"jiǎng","奩":"lián","奪":"duó","奫":"yūn","奬":"jiǎng","奭":"shì","奮":"fèn","奯":"huò","奰":"bì","奱":"luán","奲":"duǒ,chě","女":"nǚ,rǔ","奴":"nú","奵":"dǐng,dīng,tiǎn","奶":"nǎi","奷":"qiān","奸":"jiān","她":"tā,jiě","奺":"jiǔ","奻":"nuán","奼":"chà","好":"hǎo,hào","奾":"xiān","奿":"fàn","妀":"jǐ","妁":"shuò","如":"rú","妃":"fēi,pèi","妄":"wàng","妅":"hóng","妆":"zhuāng","妇":"fù","妈":"mā","妉":"dān","妊":"rèn","妋":"fū,yōu","妌":"jìng","妍":"yán","妎":"hài,jiè","妏":"wèn","妐":"zhōng","妑":"pā","妒":"dù","妓":"jì","妔":"kēng,háng","妕":"zhòng","妖":"yāo","妗":"jìn","妘":"yún","妙":"miào","妚":"fǒu,pēi,pī","妛":"chī","妜":"yuè,jué","妝":"zhuāng","妞":"niū","妟":"yàn","妠":"nà,nàn","妡":"xīn","妢":"fén","妣":"bǐ","妤":"yú","妥":"tuǒ","妦":"fēng","妧":"wàn,yuán","妨":"fáng","妩":"wǔ","妪":"yù","妫":"guī","妬":"dù","妭":"bá","妮":"nī","妯":"zhóu","妰":"zhuó","妱":"zhāo","妲":"dá","妳":"nǐ,nǎi","妴":"yuàn","妵":"tǒu","妶":"xián,xuán,xù","妷":"zhí,yì","妸":"ē","妹":"mèi","妺":"mò","妻":"qī,qì","妼":"bì","妽":"shēn","妾":"qiè","妿":"ē","姀":"hé","姁":"xǔ,xū","姂":"fá","姃":"zhēng","姄":"mín","姅":"bàn","姆":"mǔ","姇":"fū,fú","姈":"líng","姉":"zǐ","姊":"zǐ","始":"shǐ","姌":"rǎn","姍":"shān,shàn","姎":"yāng","姏":"mán","姐":"jiě","姑":"gū","姒":"sì","姓":"xìng","委":"wěi,wēi","姕":"zī","姖":"jù","姗":"shān,shàn","姘":"pīn","姙":"rèn","姚":"yáo","姛":"dòng","姜":"jiāng","姝":"shū","姞":"jí","姟":"gāi","姠":"xiàng","姡":"huá,huó","姢":"juān","姣":"jiāo,xiáo","姤":"gòu,dù","姥":"lǎo,mǔ","姦":"jiān","姧":"jiān","姨":"yí","姩":"nián,niàn","姪":"zhí","姫":"zhěn","姬":"jī","姭":"xiàn","姮":"héng","姯":"guāng","姰":"xún,jūn","姱":"kuā,hù","姲":"yàn","姳":"mǐng","姴":"liè","姵":"pèi","姶":"è,yà","姷":"yòu","姸":"yán","姹":"chà","姺":"shēn,xiān","姻":"yīn","姼":"shí","姽":"guǐ","姾":"quán","姿":"zī","娀":"sōng","威":"wēi","娂":"hóng","娃":"wá","娄":"lóu","娅":"yà","娆":"ráo,rǎo","娇":"jiāo","娈":"luán","娉":"pīng","娊":"xiàn","娋":"shào,shāo","娌":"lǐ","娍":"chéng,shèng","娎":"xiē","娏":"máng","娐":"fū","娑":"suō","娒":"wǔ,mǔ","娓":"wěi","娔":"kè","娕":"chuò,lài","娖":"chuò","娗":"tǐng","娘":"niáng","娙":"xíng","娚":"nán","娛":"yú","娜":"nuó,nà","娝":"pōu,bǐ","娞":"něi,suī","娟":"juān","娠":"shēn","娡":"zhì","娢":"hán","娣":"dì","娤":"zhuāng","娥":"é","娦":"pín","娧":"tuì","娨":"mǎn","娩":"miǎn","娪":"wú,wù,yú","娫":"yán","娬":"wǔ","娭":"xī,āi","娮":"yán","娯":"yú","娰":"sì","娱":"yú","娲":"wā","娳":"lì","娴":"xián","娵":"jū","娶":"qǔ","娷":"zhuì,shuì","娸":"qī","娹":"xián","娺":"zhuó","娻":"dōng,dòng","娼":"chāng","娽":"lù","娾":"ǎi,ái,è","娿":"ē,ě","婀":"ē","婁":"lóu","婂":"mián","婃":"cóng","婄":"péi,pǒu,bù","婅":"jú","婆":"pó","婇":"cǎi","婈":"líng","婉":"wǎn","婊":"biǎo","婋":"xiāo","婌":"shū","婍":"qǐ","婎":"huī","婏":"fù,fàn","婐":"wǒ","婑":"wǒ","婒":"tán","婓":"fēi","婔":"fēi","婕":"jié","婖":"tiān","婗":"ní,nǐ","婘":"juàn,quán","婙":"jìng","婚":"hūn","婛":"jīng","婜":"qiān,jǐn","婝":"diàn","婞":"xìng","婟":"hù","婠":"wān,wà","婡":"lái,lài","婢":"bì","婣":"yīn","婤":"zhōu,chōu","婥":"chuò,nào","婦":"fù","婧":"jìng","婨":"lún","婩":"nüè","婪":"lán","婫":"hùn,kūn","婬":"yín","婭":"yà","婮":"jū","婯":"lì","婰":"diǎn","婱":"xián","婲":"huā","婳":"huà","婴":"yīng","婵":"chán","婶":"shěn","婷":"tíng","婸":"dàng,yáng","婹":"yǎo","婺":"wù","婻":"nàn","婼":"ruò,chuò","婽":"jiǎ","婾":"tōu,yú","婿":"xù","媀":"yú,yù","媁":"wéi,wěi","媂":"dì,tí","媃":"róu","媄":"měi","媅":"dān","媆":"ruǎn,nèn","媇":"qīn","媈":"huī","媉":"wò","媊":"qián","媋":"chūn","媌":"miáo","媍":"fù","媎":"jiě","媏":"duān","媐":"yí,pèi","媑":"zhòng","媒":"méi","媓":"huáng","媔":"mián,miǎn","媕":"ān","媖":"yīng","媗":"xuān","媘":"jiē","媙":"wēi","媚":"mèi","媛":"yuàn,yuán","媜":"zhēng","媝":"qiū","媞":"tí","媟":"xiè","媠":"tuó,duò","媡":"liàn","媢":"mào","媣":"rǎn","媤":"sī","媥":"piān","媦":"wèi","媧":"wā","媨":"cù","媩":"hú","媪":"ǎo","媫":"jié","媬":"bǎo","媭":"xū","媮":"tōu,yú","媯":"guī","媰":"chú,zòu","媱":"yáo","媲":"pì","媳":"xí","媴":"yuán","媵":"yìng","媶":"róng","媷":"rù","媸":"chī","媹":"liú","媺":"měi","媻":"pán","媼":"ǎo","媽":"mā","媾":"gòu","媿":"kuì","嫀":"qín,shēn","嫁":"jià","嫂":"sǎo","嫃":"zhēn,zhěn","嫄":"yuán","嫅":"jiē,suǒ","嫆":"róng","嫇":"míng,mǐng","嫈":"yīng","嫉":"jí","嫊":"sù","嫋":"niǎo","嫌":"xián","嫍":"tāo","嫎":"páng","嫏":"láng","嫐":"nǎo","嫑":"biáo","嫒":"ài","嫓":"pì","嫔":"pín","嫕":"yì","嫖":"piáo,piāo","嫗":"yù","嫘":"léi","嫙":"xuán","嫚":"màn","嫛":"yī","嫜":"zhāng","嫝":"kāng","嫞":"yōng","嫟":"nì","嫠":"lí","嫡":"dí","嫢":"guī","嫣":"yān","嫤":"jǐn,jìn","嫥":"zhuān","嫦":"cháng","嫧":"zé","嫨":"hān,nǎn","嫩":"nèn","嫪":"lào","嫫":"mó","嫬":"zhē","嫭":"hù","嫮":"hù","嫯":"ào","嫰":"nèn","嫱":"qiáng","嫲":"mā,má","嫳":"piè","嫴":"gū","嫵":"wǔ","嫶":"qiáo","嫷":"tuǒ","嫸":"zhǎn","嫹":"miáo","嫺":"xián","嫻":"xián","嫼":"mò","嫽":"liáo","嫾":"lián","嫿":"huà","嬀":"guī","嬁":"dēng","嬂":"zhí","嬃":"xū","嬄":"yī","嬅":"huà","嬆":"xī","嬇":"kuì","嬈":"ráo,rǎo","嬉":"xī","嬊":"yàn","嬋":"chán","嬌":"jiāo","嬍":"měi","嬎":"fàn","嬏":"fān","嬐":"xiān,yǎn,jìn","嬑":"yì","嬒":"huì","嬓":"jiào","嬔":"fù","嬕":"shì","嬖":"bì","嬗":"shàn","嬘":"suì","嬙":"qiáng","嬚":"liǎn","嬛":"huán,xuān,qióng","嬜":"xīn","嬝":"niǎo","嬞":"dǒng","嬟":"yǐ","嬠":"cān","嬡":"ài","嬢":"niáng","嬣":"níng","嬤":"mó","嬥":"tiǎo","嬦":"chóu","嬧":"jìn","嬨":"cí","嬩":"yú","嬪":"pín","嬫":"róng","嬬":"rú","嬭":"nǎi","嬮":"yān,yàn","嬯":"tái","嬰":"yīng","嬱":"qiàn","嬲":"niǎo","嬳":"yuè","嬴":"yíng","嬵":"mián","嬶":"bí","嬷":"mó","嬸":"shěn","嬹":"xìng","嬺":"nì","嬻":"dú","嬼":"liǔ","嬽":"yuān","嬾":"lǎn","嬿":"yàn","孀":"shuāng","孁":"líng","孂":"jiǎo","孃":"niáng","孄":"lǎn","孅":"xiān,qiān","孆":"yīng","孇":"shuāng","孈":"xié,huī","孉":"huān,quán","孊":"mǐ","孋":"lì,lí","孌":"luán","孍":"yǎn","孎":"zhú,chuò","孏":"lǎn","子":"zǐ","孑":"jié","孒":"jué","孓":"jué","孔":"kǒng","孕":"yùn","孖":"zī,mā","字":"zì","存":"cún","孙":"sūn,xùn","孚":"fú","孛":"bèi","孜":"zī","孝":"xiào","孞":"xìn","孟":"mèng","孠":"sì","孡":"tāi","孢":"bāo","季":"jì","孤":"gū","孥":"nú","学":"xué","孧":"yòu,niū","孨":"zhuǎn","孩":"hái","孪":"luán","孫":"sūn,xùn","孬":"nāo","孭":"miē","孮":"cóng","孯":"qiān","孰":"shú","孱":"chán,càn","孲":"yā","孳":"zī","孴":"nǐ","孵":"fū","孶":"zī","孷":"lí","學":"xué","孹":"bò","孺":"rú","孻":"nái","孼":"niè","孽":"niè","孾":"yīng","孿":"luán","宀":"mián","宁":"níng,nìng,zhù","宂":"rǒng","它":"tā","宄":"guǐ","宅":"zhái","宆":"qióng","宇":"yǔ","守":"shǒu","安":"ān","宊":"tū,jiā","宋":"sòng","完":"wán","宍":"ròu","宎":"yǎo","宏":"hóng","宐":"yí","宑":"jǐng","宒":"zhūn","宓":"mì,fú","宔":"zhǔ","宕":"dàng","宖":"hóng","宗":"zōng","官":"guān","宙":"zhòu","定":"dìng","宛":"wǎn,yuān","宜":"yí","宝":"bǎo","实":"shí","実":"shí","宠":"chǒng","审":"shěn","客":"kè","宣":"xuān","室":"shì","宥":"yòu","宦":"huàn","宧":"yí","宨":"tiǎo","宩":"shǐ","宪":"xiàn","宫":"gōng","宬":"chéng","宭":"qún","宮":"gōng","宯":"xiāo","宰":"zǎi","宱":"zhà","宲":"bǎo,shí","害":"hài","宴":"yàn","宵":"xiāo","家":"jiā,jia,jie","宷":"shěn","宸":"chén","容":"róng","宺":"huāng,huǎng","宻":"mì","宼":"kòu","宽":"kuān","宾":"bīn","宿":"sù,xiǔ,xiù","寀":"cǎi,cài","寁":"zǎn","寂":"jì","寃":"yuān","寄":"jì","寅":"yín","密":"mì","寇":"kòu","寈":"qīng","寉":"hè","寊":"zhēn","寋":"jiàn","富":"fù","寍":"níng,nìng","寎":"bǐng,bìng","寏":"huán","寐":"mèi","寑":"qǐn","寒":"hán","寓":"yù","寔":"shí","寕":"níng,nìng","寖":"qǐn,jìn","寗":"níng,nìng","寘":"zhì","寙":"yǔ","寚":"bǎo","寛":"kuān","寜":"níng,nìng","寝":"qǐn","寞":"mò","察":"chá","寠":"jù,lóu","寡":"guǎ","寢":"qǐn","寣":"hū","寤":"wù","寥":"liáo","實":"shí","寧":"níng,nìng","寨":"zhài","審":"shěn","寪":"wěi","寫":"xiě,xiè","寬":"kuān","寭":"huì","寮":"liáo","寯":"jùn","寰":"huán","寱":"yì","寲":"yí","寳":"bǎo","寴":"qīn,qìn","寵":"chǒng","寶":"bǎo","寷":"fēng","寸":"cùn","对":"duì","寺":"sì","寻":"xún","导":"dǎo","寽":"lüè,luó","対":"duì","寿":"shòu","尀":"pǒ","封":"fēng","専":"zhuān","尃":"fū","射":"shè,yè,yì","尅":"kè,kēi","将":"jiāng,jiàng","將":"jiāng,jiàng","專":"zhuān","尉":"wèi,yù","尊":"zūn","尋":"xún","尌":"shù,zhù","對":"duì","導":"dǎo","小":"xiǎo","尐":"jié,jí","少":"shǎo,shào","尒":"ěr","尓":"ěr","尔":"ěr","尕":"gǎ","尖":"jiān","尗":"shú","尘":"chén","尙":"shàng","尚":"shàng","尛":"mó","尜":"gá","尝":"cháng","尞":"liáo","尟":"xiǎn","尠":"xiǎn","尡":"hùn","尢":"yóu","尣":"wāng","尤":"yóu","尥":"liào","尦":"liào","尧":"yáo","尨":"lóng,máng,méng,páng","尩":"wāng","尪":"wāng","尫":"wāng","尬":"gà","尭":"yáo","尮":"duò","尯":"kuì,kuǐ","尰":"zhǒng","就":"jiù","尲":"gān","尳":"gǔ","尴":"gān","尵":"tuí","尶":"gān","尷":"gān","尸":"shī","尹":"yǐn","尺":"chǐ,chě","尻":"kāo","尼":"ní","尽":"jìn,jǐn","尾":"wěi,yǐ","尿":"niào,suī","局":"jú","屁":"pì","层":"céng","屃":"xì","屄":"bī","居":"jū","屆":"jiè","屇":"tián","屈":"qū","屉":"tì","届":"jiè","屋":"wū","屌":"diǎo","屍":"shī","屎":"shǐ","屏":"píng,bǐng","屐":"jī","屑":"xiè","屒":"zhěn","屓":"xì","屔":"ní","展":"zhǎn","屖":"xī","屗":"wěi","屘":"mǎn","屙":"ē","屚":"lòu","屛":"pǐng,bǐng","屜":"tì","屝":"fèi","属":"shǔ,zhǔ","屟":"xiè,tì","屠":"tú","屡":"lǚ","屢":"lǚ","屣":"xǐ","層":"céng","履":"lǚ","屦":"jù","屧":"xiè","屨":"jù","屩":"juē","屪":"liáo","屫":"juē","屬":"shǔ,zhǔ","屭":"xì","屮":"chè,cǎo","屯":"tún,zhūn","屰":"nì,jǐ","山":"shān","屲":"wā","屳":"xiān","屴":"lì","屵":"àn","屶":"huì","屷":"huì","屸":"hóng,lóng","屹":"yì","屺":"qǐ","屻":"rèn","屼":"wù","屽":"hàn,àn","屾":"shēn","屿":"yǔ","岀":"chū","岁":"suì","岂":"qǐ,kǎi","岃":"rèn","岄":"yuè","岅":"bǎn","岆":"yǎo","岇":"áng","岈":"yá","岉":"wù","岊":"jié","岋":"è","岌":"jí","岍":"qiān","岎":"fén","岏":"wán","岐":"qí","岑":"cén","岒":"qián","岓":"qí","岔":"chà","岕":"jiè","岖":"qū","岗":"gǎng","岘":"xiàn","岙":"ào","岚":"lán","岛":"dǎo","岜":"bā","岝":"zuò","岞":"zuò","岟":"yǎng","岠":"jù","岡":"gāng","岢":"kě","岣":"gǒu","岤":"xuè","岥":"pō","岦":"lì","岧":"tiáo","岨":"jū,jǔ","岩":"yán","岪":"fú","岫":"xiù","岬":"jiǎ","岭":"lǐng,líng","岮":"tuó","岯":"pī","岰":"ào","岱":"dài","岲":"kuàng","岳":"yuè","岴":"qū","岵":"hù","岶":"pò","岷":"mín","岸":"àn","岹":"tiáo","岺":"lǐng,líng","岻":"dī","岼":"píng","岽":"dōng","岾":"zhān","岿":"kuī","峀":"xiù","峁":"mǎo","峂":"tóng","峃":"xué","峄":"yì","峅":"biàn","峆":"hé","峇":"kè,bā","峈":"luò","峉":"é","峊":"fù,niè","峋":"xún","峌":"dié","峍":"lù","峎":"ěn","峏":"ér","峐":"gāi","峑":"quán","峒":"tóng,dòng","峓":"yí","峔":"mǔ","峕":"shí","峖":"ān","峗":"wéi","峘":"huán","峙":"zhì,shì","峚":"mì","峛":"lǐ","峜":"fǎ","峝":"tóng","峞":"wéi","峟":"yòu","峠":"qiǎ","峡":"xiá","峢":"lǐ","峣":"yáo","峤":"qiáo,jiào","峥":"zhēng","峦":"luán","峧":"jiāo","峨":"é","峩":"é","峪":"yù","峫":"xié,yé","峬":"bū","峭":"qiào","峮":"qún","峯":"fēng","峰":"fēng","峱":"náo","峲":"lǐ","峳":"yōu","峴":"xiàn","峵":"róng","島":"dǎo","峷":"shēn","峸":"chéng","峹":"tú","峺":"gěng","峻":"jùn","峼":"gào","峽":"xiá","峾":"yín","峿":"wú","崀":"lǎng","崁":"kàn","崂":"láo","崃":"lái","崄":"xiǎn","崅":"què","崆":"kōng","崇":"chóng","崈":"chóng","崉":"tà","崊":"lín","崋":"huà","崌":"jū","崍":"lái","崎":"qí","崏":"mín","崐":"kūn","崑":"kūn","崒":"zú,cuì","崓":"gù","崔":"cuī","崕":"yá","崖":"yá","崗":"gǎng,gāng","崘":"lún","崙":"lún","崚":"líng,léng","崛":"jué","崜":"duǒ","崝":"zhēng","崞":"guō","崟":"yín","崠":"dōng,dòng","崡":"hán","崢":"zhēng","崣":"wěi","崤":"xiáo","崥":"pí,bǐ","崦":"yān","崧":"sōng","崨":"jié","崩":"bēng","崪":"zú","崫":"jué","崬":"dōng","崭":"zhǎn,chán","崮":"gù","崯":"yín","崰":"zī","崱":"zè","崲":"huáng","崳":"yú","崴":"wēi,wǎi","崵":"yáng,dàng","崶":"fēng","崷":"qiú","崸":"yáng","崹":"tí","崺":"yǐ","崻":"zhì,shì","崼":"shì,dié","崽":"zǎi","崾":"yǎo","崿":"è","嵀":"zhù","嵁":"kān,zhàn","嵂":"lǜ","嵃":"yǎn","嵄":"měi","嵅":"hán","嵆":"jī","嵇":"jī","嵈":"huàn","嵉":"tíng","嵊":"shèng","嵋":"méi","嵌":"qiàn,kàn","嵍":"wù,máo","嵎":"yú","嵏":"zōng","嵐":"lán","嵑":"kě,jié","嵒":"yán","嵓":"yán","嵔":"wēi,wěi","嵕":"zōng","嵖":"chá","嵗":"suì","嵘":"róng","嵙":"kē","嵚":"qīn","嵛":"yú","嵜":"qí","嵝":"lǒu","嵞":"tú","嵟":"cuī","嵠":"xī","嵡":"wěng","嵢":"cāng","嵣":"táng,dàng","嵤":"róng,yíng","嵥":"jié","嵦":"kǎi,ái","嵧":"liú","嵨":"wù","嵩":"sōng","嵪":"kāo,qiāo","嵫":"zī","嵬":"wéi","嵭":"bēng","嵮":"diān","嵯":"cuó","嵰":"qīn,qiǎn","嵱":"yǒng","嵲":"niè","嵳":"cuó","嵴":"jǐ","嵵":"shí","嵶":"ruò","嵷":"sǒng","嵸":"zǒng","嵹":"jiàng","嵺":"liáo","嵻":"kāng","嵼":"chǎn","嵽":"dié,dì","嵾":"cēn","嵿":"dǐng","嶀":"tū","嶁":"lǒu","嶂":"zhàng","嶃":"zhǎn,chán","嶄":"zhǎn,chán","嶅":"áo,ào","嶆":"cáo","嶇":"qū","嶈":"qiāng","嶉":"wěi","嶊":"zuǐ","嶋":"dǎo","嶌":"dǎo","嶍":"xí","嶎":"yù","嶏":"pǐ,pèi","嶐":"lóng","嶑":"xiàng","嶒":"céng","嶓":"bō","嶔":"qīn","嶕":"jiāo","嶖":"yān","嶗":"láo","嶘":"zhàn","嶙":"lín","嶚":"liáo","嶛":"liáo","嶜":"qín","嶝":"dèng","嶞":"tuò","嶟":"zūn","嶠":"jiào,qiáo","嶡":"jué,guì","嶢":"yáo","嶣":"jiāo","嶤":"yáo","嶥":"jué","嶦":"zhān,shàn","嶧":"yì","嶨":"xué","嶩":"náo","嶪":"yè","嶫":"yè","嶬":"yí","嶭":"niè","嶮":"xiǎn","嶯":"jí","嶰":"xiè,jiè","嶱":"kě,jié","嶲":"guī,xī,juàn","嶳":"dì","嶴":"ào","嶵":"zuì","嶶":"wēi","嶷":"yí","嶸":"róng","嶹":"dǎo","嶺":"lǐng","嶻":"jié","嶼":"yǔ","嶽":"yuè","嶾":"yǐn","嶿":"rū","巀":"jié","巁":"lì,liè","巂":"guī,xī,juàn","巃":"lóng","巄":"lóng","巅":"diān","巆":"yíng,hōng","巇":"xī","巈":"jú","巉":"chán","巊":"yǐng","巋":"kuī","巌":"yán","巍":"wēi","巎":"náo","巏":"quán","巐":"chǎo","巑":"cuán","巒":"luán","巓":"diān","巔":"diān","巕":"niè","巖":"yán","巗":"yán","巘":"yǎn","巙":"kuí","巚":"yǎn","巛":"chuān","巜":"kuài","川":"chuān","州":"zhōu","巟":"huāng","巠":"jīng,xíng","巡":"xún","巢":"cháo","巣":"cháo","巤":"liè","工":"gōng","左":"zuǒ","巧":"qiǎo","巨":"jù","巩":"gǒng","巪":"jù","巫":"wū","巬":"gū","巭":"gū","差":"chà,chā,chāi,cī","巯":"qiú","巰":"qiú","己":"jǐ","已":"yǐ","巳":"sì","巴":"bā","巵":"zhī","巶":"zhāo","巷":"xiàng,hàng","巸":"yí","巹":"jǐn","巺":"xùn","巻":"juǎn,juàn","巼":"null","巽":"xùn","巾":"jīn","巿":"fú","帀":"zā","币":"bì","市":"shì","布":"bù","帄":"dīng","帅":"shuài","帆":"fān","帇":"niè","师":"shī","帉":"fēn","帊":"pà","帋":"zhǐ","希":"xī","帍":"hù","帎":"dàn","帏":"wéi","帐":"zhàng","帑":"nú,tǎng","帒":"dài","帓":"mò,wà","帔":"pèi","帕":"pà","帖":"tiě,tiè,tiē","帗":"fú","帘":"lián","帙":"zhì","帚":"zhǒu","帛":"bó","帜":"zhì","帝":"dì","帞":"mò","帟":"yì","帠":"yì","帡":"píng","帢":"qià","帣":"juàn,juǎn","帤":"rú","帥":"shuài","带":"dài","帧":"zhēn","帨":"shuì","帩":"qiāo","帪":"zhēn","師":"shī","帬":"qún","席":"xí","帮":"bāng","帯":"dài","帰":"guī","帱":"chóu,dào","帲":"píng","帳":"zhàng","帴":"jiǎn,jiān,sàn","帵":"wān","帶":"dài","帷":"wéi","常":"cháng","帹":"shà,qiè","帺":"qí,jì","帻":"zé","帼":"guó","帽":"mào","帾":"zhǔ","帿":"hóu","幀":"zhēn","幁":"zhèng","幂":"mì","幃":"wéi","幄":"wò","幅":"fú","幆":"yì","幇":"bāng","幈":"píng","幉":"dié","幊":"gōng","幋":"pán","幌":"huǎng","幍":"tāo","幎":"mì","幏":"jià","幐":"téng","幑":"huī","幒":"zhōng","幓":"shān,qiāo,shēn","幔":"màn","幕":"mù","幖":"biāo","幗":"guó","幘":"zé","幙":"mù","幚":"bāng","幛":"zhàng","幜":"jǐng","幝":"chǎn,chàn","幞":"fú","幟":"zhì","幠":"hū","幡":"fān","幢":"chuáng,zhuàng","幣":"bì","幤":"bì","幥":"zhǎng","幦":"mì","幧":"qiāo","幨":"chān,chàn","幩":"fén","幪":"méng","幫":"bāng","幬":"chóu,dào","幭":"miè","幮":"chú","幯":"jié","幰":"xiǎn","幱":"lán","干":"gān,gàn","平":"píng","年":"nián","幵":"jiān","并":"bìng,bīng","幷":"bìng,bīng","幸":"xìng","幹":"gàn","幺":"yāo","幻":"huàn","幼":"yòu","幽":"yōu","幾":"jǐ,jī","广":"guǎng,ān","庀":"pǐ","庁":"tīng","庂":"zè","広":"guǎng","庄":"zhuāng","庅":"mó,mā,me","庆":"qìng","庇":"bì","庈":"qín","庉":"dùn,tún","床":"chuáng","庋":"guǐ","庌":"yǎ","庍":"bài,tīng","庎":"jiè","序":"xù","庐":"lú","庑":"wǔ","庒":"zhuāng","库":"kù","应":"yīng,yìng","底":"dǐ,de","庖":"páo","店":"diàn","庘":"yā","庙":"miào","庚":"gēng","庛":"cì","府":"fǔ","庝":"tóng","庞":"páng","废":"fèi","庠":"xiáng","庡":"yǐ","庢":"zhì","庣":"tiāo","庤":"zhì","庥":"xiū","度":"dù,duó","座":"zuò","庨":"xiāo","庩":"tú","庪":"guǐ","庫":"kù","庬":"páng,máng,méng","庭":"tíng","庮":"yóu","庯":"bū","庰":"bìng,píng","庱":"chěng","庲":"lái","庳":"bēi","庴":"cuò,jī","庵":"ān","庶":"shù","康":"kāng","庸":"yōng","庹":"tuǒ","庺":"sōng","庻":"shù","庼":"qǐng","庽":"yù","庾":"yǔ","庿":"miào","廀":"sōu","廁":"cè","廂":"xiāng","廃":"fèi","廄":"jiù","廅":"è","廆":"guī,wěi,huì","廇":"liù","廈":"shà,xià","廉":"lián","廊":"láng","廋":"sōu","廌":"zhì","廍":"bù","廎":"qǐng","廏":"jiù","廐":"jiù","廑":"jǐn,qín","廒":"áo","廓":"kuò","廔":"lóu","廕":"yìn","廖":"liào","廗":"dài","廘":"lù","廙":"yì","廚":"chú","廛":"chán","廜":"tú","廝":"sī","廞":"xīn","廟":"miào","廠":"chǎng","廡":"wǔ","廢":"fèi","廣":"guǎng","廤":"kù","廥":"kuài","廦":"bì","廧":"qiáng,sè","廨":"xiè","廩":"lǐn","廪":"lǐn","廫":"liáo","廬":"lú","廭":"jì","廮":"yǐng","廯":"xiān","廰":"tīng","廱":"yōng","廲":"lí","廳":"tīng","廴":"yǐn,yìn","廵":"xún","延":"yán","廷":"tíng","廸":"dí","廹":"pò,pǎi","建":"jiàn","廻":"huí","廼":"nǎi","廽":"huí","廾":"gǒng","廿":"niàn","开":"kāi","弁":"biàn","异":"yì","弃":"qì","弄":"nòng,lòng","弅":"fèn","弆":"jǔ","弇":"yǎn","弈":"yì","弉":"zàng","弊":"bì","弋":"yì","弌":"yī","弍":"èr","弎":"sān","式":"shì","弐":"èr","弑":"shì","弒":"shì","弓":"gōng","弔":"diào","引":"yǐn","弖":"hù","弗":"fú","弘":"hóng","弙":"wū","弚":"tuí","弛":"chí","弜":"jiàng","弝":"bà","弞":"shěn","弟":"dì,tì,tuí","张":"zhāng","弡":"jué,zhāng","弢":"tāo","弣":"fǔ","弤":"dǐ","弥":"mí,mǐ","弦":"xián","弧":"hú","弨":"chāo","弩":"nǔ","弪":"jìng","弫":"zhěn","弬":"yi","弭":"mǐ","弮":"juàn,quān","弯":"wān","弰":"shāo","弱":"ruò","弲":"xuān,yuān","弳":"jìng","弴":"diāo","張":"zhāng","弶":"jiàng","強":"qiáng,qiǎng,jiàng","弸":"péng","弹":"tán,dàn","强":"qiáng,qiǎng,jiàng","弻":"bì","弼":"bì","弽":"shè","弾":"tán,dàn","弿":"jiǎn","彀":"gòu","彁":"gē","彂":"fā","彃":"bì","彄":"kōu","彅":"jiǎn","彆":"biè","彇":"xiāo","彈":"tán,dàn","彉":"guō","彊":"qiáng,qiǎng,jiàng","彋":"hóng","彌":"mí,mǐ","彍":"guō","彎":"wān","彏":"jué","彐":"jì,xuě","彑":"jì","归":"guī","当":"dāng,dàng","彔":"lù","录":"lù","彖":"tuàn","彗":"huì","彘":"zhì","彙":"huì","彚":"huì","彛":"yí","彜":"yí","彝":"yí","彞":"yí","彟":"huò","彠":"huò","彡":"shān,xiǎn","形":"xíng","彣":"wén","彤":"tóng","彥":"yàn","彦":"yàn","彧":"yù","彨":"chī","彩":"cǎi","彪":"biāo","彫":"diāo","彬":"bīn","彭":"péng,bāng","彮":"yǒng","彯":"piāo,piào","彰":"zhāng","影":"yǐng","彲":"chī","彳":"chì","彴":"zhuó,bó","彵":"tuǒ,yí","彶":"jí","彷":"páng,fǎng","彸":"zhōng","役":"yì","彺":"wǎng","彻":"chè","彼":"bǐ","彽":"dī","彾":"líng","彿":"fù","往":"wǎng","征":"zhēng","徂":"cú","徃":"wǎng","径":"jìng","待":"dài,dāi","徆":"xī","徇":"xùn","很":"hěn","徉":"yáng","徊":"huái","律":"lǜ","後":"hòu","徍":"jiā,wàng,wā","徎":"chěng,zhèng","徏":"zhì","徐":"xú","徑":"jìng","徒":"tú","従":"cóng","徔":"cóng","徕":"lái,lài","徖":"cóng","得":"dé,děi,de","徘":"pái","徙":"xǐ","徚":"dōng","徛":"jì","徜":"cháng","徝":"zhì","從":"cóng,zòng","徟":"zhōu","徠":"lái,lài","御":"yù","徢":"xiè","徣":"jiè","徤":"jiàn","徥":"shì,tǐ","徦":"jiǎ,xiá","徧":"biàn","徨":"huáng","復":"fù","循":"xún","徫":"wěi","徬":"páng","徭":"yáo","微":"wēi","徯":"xī","徰":"zhēng","徱":"piào","徲":"tí,chí","徳":"dé","徴":"zhēng,zhǐ","徵":"zhēng,zhǐ","徶":"bié","德":"dé","徸":"zhǒng,chōng","徹":"chè","徺":"jiǎo,yáo","徻":"huì","徼":"jiǎo,jiào","徽":"huī","徾":"méi","徿":"lòng,lǒng","忀":"xiāng","忁":"bào","忂":"qú,jù","心":"xīn","忄":"xīn","必":"bì","忆":"yì","忇":"lè","忈":"rén","忉":"dāo","忊":"dìng,tìng","忋":"gǎi","忌":"jì","忍":"rěn","忎":"rén","忏":"chàn","忐":"tǎn","忑":"tè","忒":"tè,tuī","忓":"gān,hàn","忔":"yì,qì","忕":"shì,tài","忖":"cǔn","志":"zhì","忘":"wàng","忙":"máng","忚":"xī,liě","忛":"fān","応":"yīng,yìng","忝":"tiǎn","忞":"mǐn,wěn,mín","忟":"mǐn,wěn,mín","忠":"zhōng","忡":"chōng","忢":"wù","忣":"jí","忤":"wǔ","忥":"xì","忦":"jiá","忧":"yōu","忨":"wán","忩":"cōng","忪":"sōng,zhōng","快":"kuài","忬":"yù,shū","忭":"biàn","忮":"zhì","忯":"qí,shì","忰":"cuì","忱":"chén","忲":"tài","忳":"tún,zhūn,dùn","忴":"qián,qín","念":"niàn","忶":"hún","忷":"xiōng","忸":"niǔ","忹":"kuáng,wǎng","忺":"xiān","忻":"xīn","忼":"kāng,hàng","忽":"hū","忾":"kài,xì","忿":"fèn","怀":"huái","态":"tài","怂":"sǒng","怃":"wǔ","怄":"òu","怅":"chàng","怆":"chuàng","怇":"jù","怈":"yì","怉":"bǎo,bào","怊":"chāo","怋":"mín,mén","怌":"pēi","怍":"zuò,zhà","怎":"zěn","怏":"yàng","怐":"kòu,jù","怑":"bàn","怒":"nù","怓":"náo,niú","怔":"zhēng","怕":"pà","怖":"bù","怗":"tiē,zhān","怘":"hù,gù","怙":"hù","怚":"cū,jù,zū","怛":"dá","怜":"lián","思":"sī,sāi","怞":"yóu,chóu","怟":"dì","怠":"dài","怡":"yí","怢":"tū,dié","怣":"yóu","怤":"fū","急":"jí","怦":"pēng","性":"xìng","怨":"yuàn","怩":"ní","怪":"guài","怫":"fú","怬":"xì","怭":"bì","怮":"yōu,yào","怯":"qiè","怰":"xuàn","怱":"cōng","怲":"bǐng","怳":"huǎng","怴":"xù,xuè","怵":"chù","怶":"bì,pī","怷":"shù","怸":"xī,shù","怹":"tān","怺":"yǒng","总":"zǒng","怼":"duì","怽":"mì","怾":"null","怿":"yì","恀":"shì","恁":"nèn,nín","恂":"xún","恃":"shì","恄":"xì","恅":"lǎo","恆":"héng","恇":"kuāng","恈":"móu","恉":"zhǐ","恊":"xié","恋":"liàn","恌":"tiāo,yáo","恍":"huǎng","恎":"dié","恏":"hào","恐":"kǒng","恑":"guǐ","恒":"héng","恓":"xī,qī,xù","恔":"xiào,jiǎo","恕":"shù","恖":"sī","恗":"hū,kuā","恘":"qiū","恙":"yàng","恚":"huì","恛":"huí","恜":"chì","恝":"jiá","恞":"yí","恟":"xiōng","恠":"guài","恡":"lìn","恢":"huī","恣":"zì","恤":"xù","恥":"chǐ","恦":"shàng","恧":"nǜ","恨":"hèn","恩":"ēn","恪":"kè","恫":"dòng","恬":"tián","恭":"gōng","恮":"quán,zhuān","息":"xī","恰":"qià","恱":"yuè","恲":"pēng","恳":"kěn","恴":"dé","恵":"huì","恶":"è,wù,ě,wū","恷":"qiū","恸":"tòng","恹":"yān","恺":"kǎi","恻":"cè","恼":"nǎo","恽":"yùn","恾":"máng","恿":"yǒng","悀":"yǒng","悁":"yuān,juàn","悂":"pī,pǐ","悃":"kǔn","悄":"qiāo,qiǎo","悅":"yuè","悆":"yù,shū","悇":"tú","悈":"jiè,kè","悉":"xī","悊":"zhé","悋":"lìn","悌":"tì","悍":"hàn","悎":"hào,jiào","悏":"qiè","悐":"tì","悑":"bù","悒":"yì","悓":"qiàn","悔":"huǐ","悕":"xī","悖":"bèi","悗":"mán,mèn","悘":"yī,yì","悙":"hēng,hèng","悚":"sǒng","悛":"quān","悜":"chěng","悝":"kuī,lǐ","悞":"wù","悟":"wù","悠":"yōu","悡":"lí","悢":"liàng","患":"huàn","悤":"cōng","悥":"yì,niàn","悦":"yuè","悧":"lì","您":"nín","悩":"nǎo","悪":"è","悫":"què","悬":"xuán","悭":"qiān","悮":"wù","悯":"mǐn","悰":"cóng","悱":"fěi","悲":"bēi","悳":"dé","悴":"cuì","悵":"chàng","悶":"mèn,mēn","悷":"lì","悸":"jì","悹":"guàn","悺":"guàn","悻":"xìng","悼":"dào","悽":"qī","悾":"kōng,kǒng","悿":"tiǎn","惀":"lǔn,lùn","惁":"xī","惂":"kǎn","惃":"gǔn","惄":"nì","情":"qíng","惆":"chóu","惇":"dūn","惈":"guǒ","惉":"zhān","惊":"jīng","惋":"wǎn","惌":"yuān,wǎn","惍":"jīn","惎":"jì","惏":"lán,lín","惐":"yù,xù","惑":"huò","惒":"hé,hè","惓":"juàn,quán","惔":"tán,dàn","惕":"tì","惖":"tì","惗":"niàn","惘":"wǎng","惙":"chuò,chuì","惚":"hū","惛":"hūn,mèn","惜":"xī","惝":"chǎng","惞":"xīn","惟":"wéi","惠":"huì","惡":"è,wù,ě,wū","惢":"ruǐ,suǒ","惣":"zǒng","惤":"jiān","惥":"yǒng","惦":"diàn","惧":"jù","惨":"cǎn","惩":"chéng","惪":"dé","惫":"bèi","惬":"qiè","惭":"cán","惮":"dàn,dá","惯":"guàn","惰":"duò","惱":"nǎo","惲":"yùn","想":"xiǎng","惴":"zhuì","惵":"dié","惶":"huáng","惷":"chǔn","惸":"qióng","惹":"rě","惺":"xīng","惻":"cè","惼":"biǎn","惽":"mǐn","惾":"zōng","惿":"tí,shì","愀":"qiǎo","愁":"chóu","愂":"bèi","愃":"xuān","愄":"wēi","愅":"gé","愆":"qiān","愇":"wěi","愈":"yù","愉":"yú,tōu","愊":"bì","愋":"xuān","愌":"huàn","愍":"mǐn","愎":"bì","意":"yì","愐":"miǎn","愑":"yǒng","愒":"qì,kài","愓":"dàng,shāng,táng,yáng","愔":"yīn","愕":"è","愖":"chén,xìn,dān","愗":"mào","愘":"kè,qià","愙":"kè","愚":"yú","愛":"ài","愜":"qiè","愝":"yǎn","愞":"nuò","感":"gǎn","愠":"yùn","愡":"còng,sōng","愢":"sāi,sī,sǐ","愣":"lèng","愤":"fèn","愥":"yīng","愦":"kuì","愧":"kuì","愨":"què","愩":"gōng,gòng,hǒng","愪":"yún","愫":"sù","愬":"sù,shuò","愭":"qí","愮":"yáo,yào","愯":"sǒng","愰":"huàng","愱":"jí","愲":"gǔ","愳":"jù","愴":"chuàng","愵":"nì","愶":"xié","愷":"kǎi","愸":"zhěng","愹":"yǒng","愺":"cǎo","愻":"xùn","愼":"shèn","愽":"bó","愾":"kài,xì","愿":"yuàn","慀":"xì,xié","慁":"hùn","慂":"yǒng","慃":"yǎng","慄":"lì","慅":"sāo,cǎo","慆":"tāo","慇":"yīn","慈":"cí","慉":"xù,chù","慊":"qiàn,qiè","態":"tài","慌":"huāng","慍":"yùn","慎":"shèn","慏":"mǐng","慐":"gōng,gòng,hǒng","慑":"shè","慒":"cáo,cóng","慓":"piāo","慔":"mù","慕":"mù","慖":"guó","慗":"chì","慘":"cǎn","慙":"cán","慚":"cán","慛":"cuī","慜":"mín","慝":"tè","慞":"zhāng","慟":"tòng","慠":"áo,ào","慡":"shuǎng","慢":"màn","慣":"guàn","慤":"què","慥":"zào","慦":"jiù","慧":"huì","慨":"kǎi","慩":"lián,liǎn","慪":"òu","慫":"sǒng","慬":"jǐn,qín,jìn","慭":"yìn","慮":"lǜ","慯":"shāng","慰":"wèi","慱":"tuán","慲":"mán","慳":"qiān","慴":"shè","慵":"yōng","慶":"qìng","慷":"kāng","慸":"dì,chì","慹":"zhí,zhé","慺":"lǚ,lóu","慻":"juàn","慼":"qī","慽":"qī","慾":"yù","慿":"píng","憀":"liáo","憁":"còng","憂":"yōu","憃":"chōng","憄":"zhī,zhì","憅":"tòng","憆":"chēng","憇":"qì","憈":"qū","憉":"péng","憊":"bèi","憋":"biē","憌":"qióng","憍":"jiāo","憎":"zēng","憏":"chì","憐":"lián","憑":"píng","憒":"kuì","憓":"huì","憔":"qiáo","憕":"chéng,dèng,zhèng","憖":"yìn","憗":"yìn","憘":"xǐ,xī","憙":"xǐ","憚":"dàn,dá","憛":"tán","憜":"duò","憝":"duì","憞":"duì,dùn,tūn","憟":"sù","憠":"jué","憡":"cè","憢":"xiāo,jiāo","憣":"fān","憤":"fèn","憥":"láo","憦":"lào,láo","憧":"chōng","憨":"hān","憩":"qì","憪":"xián,xiàn","憫":"mǐn","憬":"jǐng","憭":"liǎo,liáo","憮":"wǔ","憯":"cǎn","憰":"jué","憱":"cù","憲":"xiàn","憳":"tǎn","憴":"shéng","憵":"pī","憶":"yì","憷":"chù","憸":"xiān","憹":"náo,nǎo,náng","憺":"dàn","憻":"tǎn","憼":"jǐng,jìng","憽":"sōng","憾":"hàn","憿":"jiǎo,jǐ","懀":"wèi","懁":"xuān,huān","懂":"dǒng","懃":"qín","懄":"qín","懅":"jù","懆":"cǎo,sāo,sào","懇":"kěn","懈":"xiè","應":"yīng,yìng","懊":"ào","懋":"mào","懌":"yì","懍":"lǐn","懎":"sè","懏":"jùn","懐":"huái","懑":"mèn","懒":"lǎn","懓":"ài","懔":"lǐn","懕":"yān","懖":"guō","懗":"xià","懘":"chì","懙":"yǔ,yú","懚":"yìn","懛":"dāi","懜":"mèng,méng,měng","懝":"ài,yì,nǐ","懞":"méng,měng","懟":"duì","懠":"qí,jī,jì","懡":"mǒ","懢":"lán,xiàn","懣":"mèn","懤":"chóu","懥":"zhì","懦":"nuò","懧":"nuò","懨":"yān","懩":"yǎng","懪":"bó","懫":"zhì","懬":"kuàng","懭":"kuǎng","懮":"yōu,yǒu","懯":"fū","懰":"liú,liǔ","懱":"miè","懲":"chéng","懳":"huì","懴":"chàn","懵":"měng","懶":"lǎn","懷":"huái","懸":"xuán","懹":"ràng","懺":"chàn","懻":"jì","懼":"jù","懽":"huān","懾":"shè","懿":"yì","戀":"liàn","戁":"nǎn","戂":"mí,mó","戃":"tǎng","戄":"jué","戅":"gàng,zhuàng","戆":"gàng,zhuàng","戇":"gàng,zhuàng","戈":"gē","戉":"yuè","戊":"wù","戋":"jiān","戌":"xū","戍":"shù","戎":"róng","戏":"xì,hū","成":"chéng","我":"wǒ","戒":"jiè","戓":"gē","戔":"jiān","戕":"qiāng","或":"huò","戗":"qiāng,qiàng","战":"zhàn","戙":"dòng","戚":"qī","戛":"jiá","戜":"dié","戝":"zéi","戞":"jiá","戟":"jǐ","戠":"zhí","戡":"kān","戢":"jí","戣":"kuí","戤":"gài","戥":"děng","戦":"zhàn","戧":"qiāng,qiàng","戨":"gē","戩":"jiǎn","截":"jié","戫":"yù","戬":"jiǎn","戭":"yǎn","戮":"lù","戯":"xì,hū","戰":"zhàn","戱":"xì,hū","戲":"xì,hū","戳":"chuō","戴":"dài","戵":"qú","戶":"hù","户":"hù","戸":"hù","戹":"è","戺":"shì","戻":"tì","戼":"mǎo","戽":"hù","戾":"lì","房":"fáng","所":"suǒ","扁":"biǎn,piān","扂":"diàn","扃":"jiōng","扄":"shǎng,jiōng","扅":"yí","扆":"yǐ","扇":"shàn,shān","扈":"hù","扉":"fēi","扊":"yǎn","手":"shǒu","扌":"shǒu","才":"cái","扎":"zā,zhā,zhá","扏":"qiú","扐":"lè,lì,cái","扑":"pū","扒":"bā,pá","打":"dǎ,dá","扔":"rēng","払":"fǎn,fú","扖":"rù","扗":"zài","托":"tuō","扙":"zhàng","扚":"diǎo,dí,yuē,lì","扛":"káng,gāng","扜":"yū,wū","扝":"yū,wū,kū","扞":"hàn","扟":"shēn","扠":"chā","扡":"tuō,chǐ,yǐ","扢":"gǔ,xì,gē,jié","扣":"kòu","扤":"wù","扥":"dèn","扦":"qiān","执":"zhí","扨":"rèn","扩":"kuò","扪":"mén","扫":"sǎo,sào","扬":"yáng","扭":"niǔ","扮":"bàn","扯":"chě","扰":"rǎo","扱":"xī,chā,qì","扲":"qián,qín","扳":"bān","扴":"jiá","扵":"yú","扶":"fú","扷":"bā,ào","扸":"xī,zhé","批":"pī","扺":"zhǐ","扻":"zhì,sǔn,kǎn","扼":"è","扽":"dèn","找":"zhǎo","承":"chéng","技":"jì","抁":"yǎn","抂":"kuáng,wǎng,zài","抃":"biàn","抄":"chāo","抅":"jū","抆":"wěn","抇":"hú,gǔ","抈":"yuè","抉":"jué","把":"bǎ,bà","抋":"qìn","抌":"dǎn,shěn","抍":"zhěng","抎":"yǔn","抏":"wán","抐":"nè,nì,ruì,nà","抑":"yì","抒":"shū","抓":"zhuā","抔":"póu","投":"tóu","抖":"dǒu","抗":"kàng","折":"zhé,zhē,shé","抙":"póu,pōu,fū","抚":"fǔ","抛":"pāo","抜":"bá","抝":"ǎo,ào,niù","択":"zé","抟":"tuán","抠":"kōu","抡":"lūn,lún","抢":"qiǎng,qiāng,chēng","抣":"yún","护":"hù","报":"bào","抦":"bǐng","抧":"zhǐ,zhǎi","抨":"pēng","抩":"nán","抪":"bù,pū","披":"pī","抬":"tái","抭":"yǎo,tāo","抮":"zhěn","抯":"zhā","抰":"yāng","抱":"bào","抲":"hē,hè,qiā","抳":"nǐ,ní","抴":"yè","抵":"dǐ","抶":"chì","抷":"pī,pēi","抸":"jiā","抹":"mǒ,mò,mā","抺":"mèi","抻":"chēn","押":"yā","抽":"chōu","抾":"qū","抿":"mǐn","拀":"zhù","拁":"jiā,yá","拂":"fú,bì","拃":"zhǎ","拄":"zhǔ","担":"dān,dàn,dǎn","拆":"chāi,cā","拇":"mǔ","拈":"niān","拉":"lā,lá","拊":"fǔ","拋":"pāo","拌":"bàn,pàn","拍":"pāi","拎":"līn","拏":"ná","拐":"guǎi","拑":"qián","拒":"jù","拓":"tuò,tà,zhí","拔":"bá","拕":"tuō","拖":"tuō","拗":"ào,niù,ǎo","拘":"jū,gōu","拙":"zhuō","拚":"pīn,pàn,fān","招":"zhāo","拜":"bài","拝":"bài","拞":"dǐ","拟":"nǐ","拠":"jù","拡":"kuò","拢":"lǒng","拣":"jiǎn","拤":"qiǎ","拥":"yōng","拦":"lán","拧":"nǐng,níng,nìng","拨":"bō","择":"zé,zhái","拪":"qiān","拫":"hén","括":"kuò,guā","拭":"shì","拮":"jié,jiá","拯":"zhěng","拰":"nǐn","拱":"gǒng","拲":"gǒng","拳":"quán","拴":"shuān","拵":"cún,zùn","拶":"zā,zǎn","拷":"kǎo","拸":"yí,chǐ,hài","拹":"xié","拺":"cè,sè,chuò","拻":"huī","拼":"pīn","拽":"zhuài,zhuāi,yè","拾":"shí,shè","拿":"ná","挀":"bāi","持":"chí","挂":"guà","挃":"zhì","挄":"kuò,guāng","挅":"duò","挆":"duǒ,duò","指":"zhǐ","挈":"qiè","按":"àn","挊":"nòng","挋":"zhèn","挌":"gé","挍":"jiào","挎":"kuà,kū","挏":"dòng","挐":"rú,ná","挑":"tiāo,tiǎo","挒":"liè","挓":"zhā","挔":"lǚ","挕":"dié,shè","挖":"wā","挗":"jué","挘":"liě","挙":"jǔ","挚":"zhì","挛":"luán","挜":"yà,yǎ","挝":"wō,zhuā","挞":"tà","挟":"xié,jiā","挠":"náo","挡":"dǎng,dàng","挢":"jiǎo","挣":"zhèng,zhēng","挤":"jǐ","挥":"huī","挦":"xián","挧":"yǔ","挨":"āi,ái","挩":"tuō,shuì","挪":"nuó","挫":"cuò","挬":"bó","挭":"gěng","挮":"tǐ,tì","振":"zhèn","挰":"chéng","挱":"suō,shā","挲":"suō,shā","挳":"kēng,qiān","挴":"měi","挵":"nòng","挶":"jú","挷":"bàng,péng","挸":"jiǎn","挹":"yì","挺":"tǐng","挻":"shān","挼":"ruó","挽":"wǎn","挾":"xié,jiā","挿":"chā","捀":"péng","捁":"jiǎo,kù","捂":"wǔ","捃":"jùn","捄":"jiù","捅":"tǒng","捆":"kǔn","捇":"huò,chì","捈":"tú,shū,chá","捉":"zhuō","捊":"póu,pōu,fū","捋":"luō,lǚ","捌":"bā","捍":"hàn","捎":"shāo,shào","捏":"niē","捐":"juān","捑":"zè","捒":"shù,sǒng,sōu","捓":"yé,yú","捔":"jué,zhuó","捕":"bǔ","捖":"wán","捗":"bù,pú,zhì","捘":"zùn","捙":"yè","捚":"zhāi","捛":"lǚ","捜":"sōu","捝":"tuō,shuì","捞":"lāo","损":"sǔn","捠":"bāng","捡":"jiǎn","换":"huàn","捣":"dǎo","捤":"wěi","捥":"wàn,wǎn,wān,yù","捦":"qín","捧":"pěng","捨":"shě","捩":"liè","捪":"mín","捫":"mén","捬":"fǔ,fù,bǔ","捭":"bǎi","据":"jù,jū","捯":"dáo","捰":"wǒ,luò,luǒ","捱":"ái","捲":"juǎn,quán","捳":"yuè","捴":"zǒng","捵":"chēn","捶":"chuí","捷":"jié","捸":"tū","捹":"bèn","捺":"nà","捻":"niǎn,niē","捼":"ruó,wěi,ré","捽":"zuó","捾":"wò,xiá","捿":"qī","掀":"xiān","掁":"chéng","掂":"diān","掃":"sǎo,sào","掄":"lūn,lún","掅":"qìng,qiàn","掆":"gāng","掇":"duō","授":"shòu","掉":"diào","掊":"pǒu,póu","掋":"dǐ","掌":"zhǎng","掍":"hùn","掎":"jǐ","掏":"tāo","掐":"qiā","掑":"qí","排":"pái,pǎi","掓":"shū","掔":"qiān,wàn","掕":"líng","掖":"yè,yē","掗":"yà,yǎ","掘":"jué","掙":"zhēng,zhèng","掚":"liǎng","掛":"guà","掜":"nǐ,niè,yì","掝":"huò,xù","掞":"shàn,yàn,yǎn","掟":"zhěng,dìng","掠":"lüè","採":"cǎi","探":"tàn","掣":"chè","掤":"bīng","接":"jiē","掦":"tì","控":"kòng","推":"tuī","掩":"yǎn","措":"cuò","掫":"zōu,zhōu,chōu","掬":"jū","掭":"tiàn","掮":"qián","掯":"kèn","掰":"bāi","掱":"pá","掲":"jiē","掳":"lǔ","掴":"guó","掵":"mìng","掶":"jié","掷":"zhì","掸":"dǎn,shàn","掹":"mēng","掺":"chān,xiān,càn,shǎn","掻":"sāo","掼":"guàn","掽":"pèng","掾":"yuàn","掿":"nuò","揀":"jiǎn","揁":"zhēng,kēng","揂":"jiū,yóu","揃":"jiǎn,jiān","揄":"yú","揅":"yán","揆":"kuí","揇":"nǎn","揈":"hōng","揉":"róu","揊":"pì,chè","揋":"wēi","揌":"sāi","揍":"zòu","揎":"xuān","描":"miáo","提":"tí,dī,dǐ","揑":"niē","插":"chā","揓":"shì","揔":"zǒng,sōng","揕":"zhèn,zhēn","揖":"yī","揗":"xún","揘":"huáng,yóng","揙":"biǎn","揚":"yáng","換":"huàn","揜":"yǎn","揝":"zǎn,zuàn","揞":"ǎn","揟":"xū,jū","揠":"yà","握":"wò","揢":"ké,qiā","揣":"chuài,chuǎi,chuāi,tuán,zhuī","揤":"jí","揥":"tì,dì","揦":"là,lá","揧":"là","揨":"chéng","揩":"kāi","揪":"jiū","揫":"jiū","揬":"tú","揭":"jiē,qì","揮":"huī","揯":"gèn","揰":"chòng,dǒng","揱":"xiāo","揲":"shé,dié,yè","揳":"xiē","援":"yuán","揵":"qián,jiàn,jiǎn","揶":"yé","揷":"chā","揸":"zhā","揹":"bēi","揺":"yáo","揻":"wēi","揼":"bèng","揽":"lǎn","揾":"wèn","揿":"qìn","搀":"chān","搁":"gē,gé","搂":"lǒu,lōu","搃":"zǒng","搄":"gèn","搅":"jiǎo","搆":"gòu","搇":"qìn","搈":"róng","搉":"què","搊":"chōu,zǒu","搋":"chuāi","搌":"zhǎn","損":"sǔn","搎":"sūn","搏":"bó","搐":"chù","搑":"róng,náng,nǎng","搒":"bàng,péng","搓":"cuō","搔":"sāo","搕":"kē,è","搖":"yáo","搗":"dǎo","搘":"zhī","搙":"nù,nuò,nòu","搚":"lā,xié,xiàn","搛":"jiān","搜":"sōu","搝":"qiǔ","搞":"gǎo","搟":"xiǎn,xiān","搠":"shuò","搡":"sǎng","搢":"jìn","搣":"miè","搤":"è","搥":"chuí","搦":"nuò","搧":"shān","搨":"tà","搩":"jié,zhé","搪":"táng","搫":"pán,bān,pó","搬":"bān","搭":"dā","搮":"lì","搯":"tāo","搰":"hú","搱":"zhì,nái","搲":"wā,wǎ,wà","搳":"huá","搴":"qiān","搵":"wèn","搶":"qiāng,qiǎng,chēng","搷":"tián,shēn","搸":"zhēn","搹":"è","携":"xié","搻":"ná,nuò","搼":"quán","搽":"chá","搾":"zhà","搿":"gé","摀":"wǔ","摁":"èn","摂":"shè","摃":"gāng","摄":"shè,niè","摅":"shū","摆":"bǎi","摇":"yáo","摈":"bìn","摉":"sōu","摊":"tān","摋":"sà,shā,shǎi","摌":"chǎn,sùn","摍":"suō","摎":"jiū,liú,liáo,jiǎo,náo","摏":"chōng","摐":"chuāng","摑":"guó","摒":"bìng","摓":"féng,pěng","摔":"shuāi","摕":"dì,tú,zhí","摖":"qì,jì,chá","摗":"sōu,sǒng","摘":"zhāi","摙":"liǎn,liàn","摚":"chēng","摛":"chī","摜":"guàn","摝":"lù","摞":"luò","摟":"lǒu,lōu","摠":"zǒng","摡":"gài,xì","摢":"hù,chū","摣":"zhā","摤":"qiāng","摥":"tàng","摦":"huà","摧":"cuī","摨":"zhì,nái","摩":"mó,mā","摪":"jiāng,qiàng","摫":"guī","摬":"yǐng","摭":"zhí","摮":"áo,qiáo","摯":"zhì","摰":"niè,chè","摱":"mán,màn","摲":"chàn,cán","摳":"kōu","摴":"chū","摵":"sè,mí,sù","摶":"tuán","摷":"jiǎo,chāo","摸":"mō","摹":"mó","摺":"zhé","摻":"chān,xiān,càn,shǎn","摼":"kēng,qiān","摽":"biào,biāo","摾":"jiàng","摿":"yáo","撀":"gòu","撁":"qiān","撂":"liào","撃":"jī","撄":"yīng","撅":"juē,jué","撆":"piē","撇":"piē,piě","撈":"lāo","撉":"dūn","撊":"xiàn","撋":"ruán","撌":"guì","撍":"zǎn,zān,zēn,qián","撎":"yī","撏":"xián","撐":"chēng","撑":"chēng","撒":"sā,sǎ","撓":"náo","撔":"hòng","撕":"sī","撖":"hàn","撗":"héng,guàng","撘":"dā","撙":"zǔn","撚":"niǎn","撛":"lǐn","撜":"zhěng,chéng","撝":"huī,wéi","撞":"zhuàng","撟":"jiǎo","撠":"jǐ","撡":"cāo","撢":"dǎn","撣":"dǎn,shàn","撤":"chè","撥":"bō","撦":"chě","撧":"juē","撨":"xiāo,sōu","撩":"liāo,liáo","撪":"bèn","撫":"fǔ","撬":"qiào","播":"bō","撮":"cuō,zuǒ","撯":"zhuó","撰":"zhuàn","撱":"wěi,tuǒ","撲":"pū","撳":"qìn","撴":"dūn","撵":"niǎn","撶":"huá","撷":"xié","撸":"lū","撹":"jiǎo","撺":"cuān","撻":"tà","撼":"hàn","撽":"qiào,yāo,jī","撾":"zhuā,wō","撿":"jiǎn","擀":"gǎn","擁":"yōng","擂":"léi,lèi","擃":"nǎng","擄":"lǔ","擅":"shàn","擆":"zhuó","擇":"zé,zhái","擈":"pǔ","擉":"chuò","擊":"jī","擋":"dǎng,dàng","擌":"sè","操":"cāo","擎":"qíng","擏":"qíng,jǐng","擐":"huàn","擑":"jiē","擒":"qín","擓":"kuǎi","擔":"dān,dàn","擕":"xié","擖":"qiā,jiā,yè","擗":"pǐ,bò","擘":"bò,bāi","擙":"ào","據":"jù,jū","擛":"yè","擜":"è","擝":"mēng","擞":"sòu,sǒu","擟":"mí","擠":"jǐ","擡":"tái","擢":"zhuó","擣":"dǎo","擤":"xǐng","擥":"lǎn","擦":"cā","擧":"jǔ","擨":"yē","擩":"rǔ","擪":"yè","擫":"yè","擬":"nǐ","擭":"huò","擮":"jié","擯":"bìn","擰":"níng,nǐng,nìng","擱":"gē,gé","擲":"zhì","擳":"zhì,jié","擴":"kuò","擵":"mó","擶":"jiàn","擷":"xié","擸":"liè,là","擹":"tān","擺":"bǎi","擻":"sǒu,sòu","擼":"lū","擽":"lì,luò,yuè","擾":"rǎo","擿":"tī,zhì,zhāi","攀":"pān","攁":"yǎng","攂":"léi,lèi","攃":"cā,sǎ","攄":"shū","攅":"zǎn","攆":"niǎn","攇":"xiǎn","攈":"jùn,pèi","攉":"huō","攊":"lì,luò","攋":"là,lài","攌":"huàn","攍":"yíng","攎":"lú,luó","攏":"lǒng","攐":"qiān","攑":"qiān","攒":"zǎn,cuán","攓":"qiān","攔":"lán","攕":"xiān,jiān","攖":"yīng","攗":"méi","攘":"rǎng","攙":"chān","攚":"wěng","攛":"cuān","攜":"xié","攝":"shè,niè","攞":"luó","攟":"jùn","攠":"mí,mǐ,mó","攡":"chī","攢":"zǎn,cuán","攣":"luán","攤":"tān","攥":"zuàn","攦":"lì,shài","攧":"diān","攨":"wā","攩":"dǎng","攪":"jiǎo","攫":"jué","攬":"lǎn","攭":"lì,luǒ","攮":"nǎng","支":"zhī","攰":"guì","攱":"guǐ,guì","攲":"qī,yǐ,jī","攳":"xún","攴":"pū","攵":"pū","收":"shōu","攷":"kǎo","攸":"yōu","改":"gǎi","攺":"yǐ","攻":"gōng","攼":"gān,hàn","攽":"bān","放":"fàng","政":"zhèng","敀":"pò","敁":"diān","敂":"kòu","敃":"mǐn","敄":"wù,móu","故":"gù","敆":"hé","敇":"cè","效":"xiào","敉":"mǐ","敊":"chù,shōu","敋":"gé,guó,è","敌":"dí","敍":"xù","敎":"jiào,jiāo","敏":"mǐn","敐":"chén","救":"jiù","敒":"shēn","敓":"duó,duì","敔":"yǔ","敕":"chì","敖":"áo","敗":"bài","敘":"xù","教":"jiào,jiāo","敚":"duó,duì","敛":"liǎn","敜":"niè","敝":"bì","敞":"chǎng","敟":"diǎn","敠":"duō,què","敡":"yì","敢":"gǎn","散":"sàn,sǎn","敤":"kě","敥":"yàn","敦":"dūn,duì","敧":"qī,yǐ,jī","敨":"tǒu","敩":"xiào,xué","敪":"duō,què","敫":"jiǎo","敬":"jìng","敭":"yáng","敮":"xiá","敯":"mǐn","数":"shǔ,shù,shuò","敱":"ái,zhú","敲":"qiāo","敳":"ái","整":"zhěng","敵":"dí","敶":"chén","敷":"fū","數":"shǔ,shù,shuò","敹":"liáo","敺":"qū","敻":"xiòng,xuàn","敼":"yǐ","敽":"jiǎo","敾":"shàn","敿":"jiǎo","斀":"zhuó,zhú","斁":"yì,dù","斂":"liǎn","斃":"bì","斄":"lí,tái","斅":"xiào","斆":"xiào","文":"wén","斈":"xué","斉":"qí","斊":"qí","斋":"zhāi","斌":"bīn","斍":"jué,jiào","斎":"zhāi","斏":"láng","斐":"fěi,fēi","斑":"bān","斒":"bān","斓":"lán","斔":"yǔ,zhōng","斕":"lán","斖":"wěi,mén","斗":"dòu,dǒu","斘":"shēng","料":"liào","斚":"jiǎ","斛":"hú","斜":"xié","斝":"jiǎ","斞":"yǔ","斟":"zhēn","斠":"jiào","斡":"wò,guǎn","斢":"tǒu,tiǎo","斣":"dòu","斤":"jīn","斥":"chì","斦":"yín,zhì","斧":"fǔ","斨":"qiāng","斩":"zhǎn","斪":"qú","斫":"zhuó","斬":"zhǎn","断":"duàn","斮":"zhuó","斯":"sī","新":"xīn","斱":"zhuó","斲":"zhuó","斳":"qín","斴":"lín","斵":"zhuó","斶":"chù","斷":"duàn","斸":"zhú","方":"fāng","斺":"chǎn,jiè","斻":"háng","於":"yú,wū","施":"shī","斾":"pèi","斿":"liú,yóu","旀":"mèi","旁":"páng,bàng","旂":"qí","旃":"zhān","旄":"máo,mào","旅":"lǚ","旆":"pèi","旇":"pī,bì","旈":"liú","旉":"fū","旊":"fǎng","旋":"xuán,xuàn","旌":"jīng","旍":"jīng","旎":"nǐ","族":"zú","旐":"zhào","旑":"yǐ","旒":"liú","旓":"shāo","旔":"jiàn","旕":"null","旖":"yǐ","旗":"qí","旘":"zhì","旙":"fān","旚":"piāo","旛":"fān","旜":"zhān","旝":"kuài","旞":"suì","旟":"yú","无":"wú","旡":"jì","既":"jì","旣":"jì","旤":"huò","日":"rì","旦":"dàn","旧":"jiù","旨":"zhǐ","早":"zǎo","旪":"xié","旫":"tiāo","旬":"xún","旭":"xù","旮":"gā","旯":"lá","旰":"gàn,hàn","旱":"hàn","旲":"tái,yīng","旳":"dì,dí,de","旴":"xū,xù","旵":"chǎn","时":"shí","旷":"kuàng","旸":"yáng","旹":"shí","旺":"wàng","旻":"mín","旼":"mín","旽":"tūn,zhùn","旾":"chūn","旿":"wù,wǔ","昀":"yún","昁":"bèi","昂":"áng","昃":"zè","昄":"bǎn","昅":"jié","昆":"kūn","昇":"shēng","昈":"hù","昉":"fǎng","昊":"hào","昋":"guì","昌":"chāng","昍":"xuān","明":"míng","昏":"hūn","昐":"fēn","昑":"qǐn","昒":"hū","易":"yì","昔":"xī","昕":"xīn","昖":"yán","昗":"zè","昘":"fǎng","昙":"tán","昚":"shèn","昛":"jù","昜":"yáng","昝":"zǎn","昞":"bǐng","星":"xīng","映":"yìng","昡":"xuàn","昢":"pò","昣":"zhěn","昤":"líng","春":"chūn","昦":"hào","昧":"mèi","昨":"zuó","昩":"mò","昪":"biàn","昫":"xù","昬":"hūn","昭":"zhāo","昮":"zòng","是":"shì","昰":"shì","昱":"yù","昲":"fèi","昳":"dié,yì","昴":"mǎo","昵":"nì","昶":"chǎng","昷":"wēn","昸":"dōng","昹":"ǎi","昺":"bǐng","昻":"áng","昼":"zhòu","昽":"lóng","显":"xiǎn","昿":"kuàng","晀":"tiǎo","晁":"cháo","時":"shí","晃":"huǎng,huàng","晄":"huǎng","晅":"xuān","晆":"kuí","晇":"xù,kuā","晈":"jiǎo","晉":"jìn","晊":"zhì","晋":"jìn","晌":"shǎng","晍":"tóng","晎":"hǒng","晏":"yàn","晐":"gāi","晑":"xiǎng","晒":"shài","晓":"xiǎo","晔":"yè","晕":"yūn,yùn","晖":"huī","晗":"hán","晘":"hàn","晙":"jùn","晚":"wǎn","晛":"xiàn","晜":"kūn","晝":"zhòu","晞":"xī","晟":"shèng,chéng","晠":"shèng","晡":"bū","晢":"zhé","晣":"zhé","晤":"wù","晥":"wǎn","晦":"huì","晧":"hào","晨":"chén","晩":"wǎn","晪":"tiǎn","晫":"zhuó","晬":"zuì","晭":"zhǒu","普":"pǔ","景":"jǐng,yǐng","晰":"xī","晱":"shǎn","晲":"nǐ","晳":"xī","晴":"qíng","晵":"qǐ,dù","晶":"jīng","晷":"guǐ","晸":"zhěng","晹":"yì","智":"zhì","晻":"àn,ǎn,yǎn","晼":"wǎn","晽":"lín","晾":"liàng","晿":"chēng","暀":"wǎng,wàng","暁":"xiǎo","暂":"zàn","暃":"fēi","暄":"xuān","暅":"xuǎn","暆":"yí","暇":"xiá","暈":"yūn,yùn","暉":"huī","暊":"xǔ","暋":"mǐn,mín","暌":"kuí","暍":"yē","暎":"yìng","暏":"shǔ,dǔ","暐":"wěi","暑":"shǔ","暒":"qíng","暓":"mào","暔":"nán","暕":"jiǎn,lán","暖":"nuǎn","暗":"àn","暘":"yáng","暙":"chūn","暚":"yáo","暛":"suǒ","暜":"pǔ","暝":"míng","暞":"jiǎo","暟":"kǎi","暠":"hào","暡":"wěng","暢":"chàng","暣":"qì","暤":"hào","暥":"yàn","暦":"lì","暧":"ài","暨":"jì","暩":"jì","暪":"mèn","暫":"zàn","暬":"xiè","暭":"hào","暮":"mù","暯":"mù","暰":"cōng","暱":"nì","暲":"zhāng","暳":"huì","暴":"bào,pù","暵":"hàn","暶":"xuán","暷":"chuán","暸":"liáo","暹":"xiān","暺":"tǎn","暻":"jǐng","暼":"piē","暽":"lín","暾":"tūn","暿":"xī,xǐ","曀":"yì","曁":"jì","曂":"huàng","曃":"dài","曄":"yè","曅":"yè","曆":"lì","曇":"tán","曈":"tóng","曉":"xiǎo","曊":"fèi","曋":"shěn","曌":"zhào","曍":"hào","曎":"yì","曏":"xiàng","曐":"xīng","曑":"shēn","曒":"jiǎo","曓":"bào","曔":"jìng","曕":"yàn","曖":"ài","曗":"yè","曘":"rú","曙":"shǔ","曚":"méng","曛":"xūn","曜":"yào","曝":"pù,bào","曞":"lì","曟":"chén","曠":"kuàng","曡":"dié","曢":"liǎo","曣":"yàn","曤":"huò","曥":"lú","曦":"xī","曧":"róng","曨":"lóng","曩":"nǎng","曪":"luǒ","曫":"luán","曬":"shài","曭":"tǎng","曮":"yǎn","曯":"zhú","曰":"yuē","曱":"yuē","曲":"qǔ,qū","曳":"yè","更":"gèng,gēng","曵":"yè","曶":"hū,hù","曷":"hé","書":"shū","曹":"cáo","曺":"cáo","曻":"shēng","曼":"màn","曽":"céng,zēng","曾":"céng,zēng","替":"tì","最":"zuì","朁":"cǎn,qián,jiàn","朂":"xù","會":"huì,kuài","朄":"yǐn","朅":"hé,qiè","朆":"fēn","朇":"bì,pí","月":"yuè","有":"yǒu,yòu","朊":"ruǎn","朋":"péng","朌":"fén,bān","服":"fú,fù","朎":"líng","朏":"fěi,kū","朐":"qú,xù,chǔn","朑":"tì","朒":"nǜ,gǎ","朓":"tiǎo","朔":"shuò","朕":"zhèn","朖":"lǎng","朗":"lǎng","朘":"juān,zuī","朙":"míng","朚":"huāng,máng,wáng","望":"wàng","朜":"tūn","朝":"cháo,zhāo","朞":"jī","期":"qī,jī","朠":"yīng","朡":"zōng","朢":"wàng","朣":"tóng,chuáng","朤":"lǎng","朥":"láo","朦":"méng","朧":"lóng","木":"mù","朩":"null","未":"wèi","末":"mò","本":"běn","札":"zhá","朮":"shù,shú,zhú","术":"shù,shú,zhú","朰":"null","朱":"zhū,shú","朲":"rén","朳":"bā","朴":"pǔ,pò,pō,piáo","朵":"duǒ","朶":"duǒ","朷":"dāo,tiáo,mù","朸":"lì","朹":"qiú,guǐ","机":"jī","朻":"jiū","朼":"bǐ","朽":"xiǔ","朾":"chéng,chēng","朿":"cì","杀":"shā","杁":"rù","杂":"zá","权":"quán","杄":"qiān","杅":"yú,wū","杆":"gān,gǎn","杇":"wū","杈":"chā,chà","杉":"shān,shā","杊":"xún","杋":"fán","杌":"wù","杍":"zǐ","李":"lǐ","杏":"xìng","材":"cái","村":"cūn","杒":"rèn,ér","杓":"sháo,biāo","杔":"tuō,zhé","杕":"dì,duò","杖":"zhàng","杗":"máng","杘":"chì","杙":"yì","杚":"gū,gài","杛":"gōng","杜":"dù","杝":"yí,lì,lí,duò,tuò","杞":"qǐ","束":"shù","杠":"gàng,gāng","条":"tiáo,tiāo","杢":"jié","杣":"mián","杤":"wàn","来":"lái","杦":"jiǔ","杧":"máng","杨":"yáng","杩":"mǎ,mà","杪":"miǎo","杫":"sì,zhǐ,xǐ","杬":"yuán,wán","杭":"háng","杮":"fèi,bèi","杯":"bēi","杰":"jié","東":"dōng","杲":"gǎo","杳":"yǎo","杴":"xiān","杵":"chǔ","杶":"chūn","杷":"pá","杸":"shū,duì","杹":"huà","杺":"xīn","杻":"niǔ,chǒu","杼":"zhù","杽":"chǒu","松":"sōng","板":"bǎn","枀":"sōng","极":"jí","枂":"wò,yuè","枃":"jìn","构":"gòu","枅":"jī","枆":"máo","枇":"pí","枈":"pī,mì","枉":"wǎng","枊":"àng","枋":"fāng,bìng","枌":"fén","枍":"yì","枎":"fú,fū","枏":"nán","析":"xī","枑":"hù,dǐ","枒":"yā","枓":"dōu","枔":"xín","枕":"zhěn","枖":"yǎo,yāo","林":"lín","枘":"ruì","枙":"ě,è","枚":"méi","枛":"zhào","果":"guǒ","枝":"zhī,qí","枞":"cōng,zōng","枟":"yùn","枠":"huà","枡":"shēng","枢":"shū","枣":"zǎo","枤":"dì,duò","枥":"lì","枦":"lú","枧":"jiǎn","枨":"chéng","枩":"sōng","枪":"qiāng","枫":"fēng","枬":"zhān","枭":"xiāo","枮":"xiān,zhēn","枯":"kū","枰":"píng","枱":"sì,tái","枲":"xǐ","枳":"zhǐ","枴":"guǎi","枵":"xiāo","架":"jià","枷":"jiā","枸":"gǒu,jǔ","枹":"bāo,fú","枺":"mò","枻":"yì,xiè","枼":"yè","枽":"yè","枾":"shì","枿":"niè","柀":"bǐ","柁":"tuó,duò","柂":"yí,duò,lí","柃":"líng","柄":"bǐng","柅":"nǐ,chì","柆":"lā","柇":"hé","柈":"pán,bàn","柉":"fán","柊":"zhōng","柋":"dài","柌":"cí","柍":"yǎng,yàng,yāng,yīng","柎":"fū,fǔ,fù","柏":"bǎi,bó,bò","某":"mǒu","柑":"gān","柒":"qī","染":"rǎn","柔":"róu","柕":"mào","柖":"sháo,shào","柗":"sōng","柘":"zhè","柙":"xiá","柚":"yòu,yóu","柛":"shēn","柜":"guì,jǔ","柝":"tuò","柞":"zuò,zhà","柟":"nán","柠":"níng","柡":"yǒng","柢":"dǐ,chí","柣":"zhì,dié","柤":"zhā,zǔ,zū","查":"chá,zhā","柦":"dàn","柧":"gū","柨":"bù,pū","柩":"jiù","柪":"āo,ào","柫":"fú","柬":"jiǎn","柭":"bā,fú,pèi,bó,biē","柮":"duò,zuó,wù","柯":"kē","柰":"nài","柱":"zhù","柲":"bì,bié","柳":"liǔ","柴":"chái","柵":"shān","柶":"sì","柷":"zhù","柸":"bēi,pēi","柹":"shì,fèi","柺":"guǎi","査":"chá,zhā","柼":"yǎo","柽":"chēng","柾":"jiù","柿":"shì","栀":"zhī","栁":"liǔ","栂":"méi","栃":"lì","栄":"róng","栅":"zhà,shān,shi,cè","栆":"zǎo","标":"biāo","栈":"zhàn","栉":"zhì","栊":"lóng","栋":"dòng","栌":"lú","栍":"null","栎":"lì,yuè","栏":"lán","栐":"yǒng","树":"shù","栒":"xún","栓":"shuān","栔":"qì,qiè","栕":"chén","栖":"qī,xī","栗":"lì","栘":"yí","栙":"xiáng","栚":"zhèn","栛":"lì","栜":"sè","栝":"guā,tiǎn","栞":"kān","栟":"bēn,bīng","栠":"rěn","校":"xiào,jiào","栢":"bǎi","栣":"rěn","栤":"bìng","栥":"zī","栦":"chóu","栧":"yì,xiè","栨":"cì","栩":"xǔ","株":"zhū","栫":"jiàn,zùn","栬":"zuì","栭":"ér","栮":"ěr","栯":"yǒu,yù","栰":"fá","栱":"gǒng","栲":"kǎo","栳":"lǎo","栴":"zhān","栵":"liè","栶":"yīn","样":"yàng","核":"hé,hú","根":"gēn","栺":"zhī,yì","栻":"shì","格":"gé","栽":"zāi","栾":"luán","栿":"fú","桀":"jié","桁":"héng,háng","桂":"guì","桃":"táo","桄":"guāng,guàng","桅":"wéi","框":"kuàng","桇":"rú","案":"àn","桉":"ān","桊":"juàn","桋":"yí,tí","桌":"zhuō","桍":"kū","桎":"zhì","桏":"qióng","桐":"tóng","桑":"sāng","桒":"sāng","桓":"huán","桔":"jié,jú","桕":"jiù","桖":"xuè","桗":"duò","桘":"chuí","桙":"yú,móu","桚":"zā,zǎn","桛":"null","桜":"yīng","桝":"jié","桞":"liǔ","桟":"zhàn","桠":"yā","桡":"ráo,náo","桢":"zhēn","档":"dàng","桤":"qī","桥":"qiáo","桦":"huà","桧":"guì,huì","桨":"jiǎng","桩":"zhuāng","桪":"xún","桫":"suō","桬":"shā","桭":"chén,zhèn","桮":"bēi","桯":"tīng,yíng","桰":"guā","桱":"jìng","桲":"bó","桳":"bèn,fàn","桴":"fú","桵":"ruí","桶":"tǒng","桷":"jué","桸":"xī","桹":"láng","桺":"liǔ","桻":"fēng,fèng","桼":"qī","桽":"wěn","桾":"jūn","桿":"gǎn","梀":"sù,yìn","梁":"liáng","梂":"qiú","梃":"tǐng,tìng","梄":"yǒu","梅":"méi","梆":"bāng","梇":"lòng","梈":"pēng","梉":"zhuāng","梊":"dì","梋":"xuān,juān,xié","梌":"tú,chá","梍":"zào","梎":"āo,yòu","梏":"gù","梐":"bì","梑":"dí","梒":"hán","梓":"zǐ","梔":"zhī","梕":"rèn,ér","梖":"bèi","梗":"gěng","梘":"jiǎn","梙":"huàn","梚":"wǎn","梛":"nuó","梜":"jiā","條":"tiáo,tiāo","梞":"jì","梟":"xiāo","梠":"lǚ","梡":"kuǎn","梢":"shāo,sào","梣":"chén","梤":"fēn","梥":"sōng","梦":"mèng","梧":"wú","梨":"lí","梩":"sì,qǐ","梪":"dòu","梫":"qǐn","梬":"yǐng","梭":"suō","梮":"jū","梯":"tī","械":"xiè","梱":"kǔn","梲":"zhuō","梳":"shū","梴":"chān,yán","梵":"fàn","梶":"wěi","梷":"jìng","梸":"lí","梹":"bīn,bīng","梺":"xià","梻":"fó","梼":"chóu,táo,dào","梽":"zhì","梾":"lái","梿":"lián,liǎn","检":"jiǎn","棁":"zhuō","棂":"líng","棃":"lí","棄":"qì","棅":"bǐng","棆":"lún","棇":"cōng,sōng","棈":"qiàn","棉":"mián","棊":"qí","棋":"qí","棌":"cǎi","棍":"gùn,hùn","棎":"chán","棏":"dé,zhé","棐":"fěi","棑":"pái,bèi,pèi","棒":"bàng","棓":"bàng,pǒu,bèi,bēi","棔":"hūn","棕":"zōng","棖":"chéng","棗":"zǎo","棘":"jí","棙":"lì,liè","棚":"péng","棛":"yù","棜":"yù","棝":"gù","棞":"jùn","棟":"dòng","棠":"táng","棡":"gāng","棢":"wǎng","棣":"dì,dài,tì","棤":"què","棥":"fán","棦":"chēng","棧":"zhàn","棨":"qǐ","棩":"yuān","棪":"yǎn,yàn","棫":"yù","棬":"quān,juàn","棭":"yì","森":"sēn","棯":"rěn,shěn","棰":"chuí","棱":"léng,lēng,líng","棲":"qī","棳":"zhuō","棴":"fú,sù","棵":"kē","棶":"lái","棷":"zōu,sǒu","棸":"zōu","棹":"zhào,zhuō","棺":"guān","棻":"fēn","棼":"fén","棽":"chēn,shēn","棾":"qíng","棿":"ní,nǐ","椀":"wǎn","椁":"guǒ","椂":"lù","椃":"háo","椄":"jiē,qiè","椅":"yǐ,yī","椆":"chóu,zhòu,diāo","椇":"jǔ","椈":"jú","椉":"chéng,shèng","椊":"zú,cuì","椋":"liáng","椌":"qiāng,kōng","植":"zhí","椎":"zhuī,chuí","椏":"yā","椐":"jū","椑":"bēi","椒":"jiāo","椓":"zhuó","椔":"zī","椕":"bīn","椖":"péng","椗":"dìng","椘":"chǔ","椙":"chāng","椚":"mēn","椛":"huā","検":"jiǎn","椝":"guī","椞":"xì","椟":"dú","椠":"qiàn","椡":"dào","椢":"guì","椣":"diǎn","椤":"luó","椥":"zhī","椦":"quān,juàn,quán","椧":"null","椨":"fǔ","椩":"gēng","椪":"pèng","椫":"shàn","椬":"yí","椭":"tuǒ","椮":"sēn","椯":"duǒ,chuán","椰":"yē","椱":"fù","椲":"wěi,huī","椳":"wēi","椴":"duàn","椵":"jiǎ,jiā","椶":"zōng","椷":"jiān,hán","椸":"yí","椹":"zhēn,shèn","椺":"xí","椻":"yàn,yà","椼":"yǎn","椽":"chuán","椾":"jiān","椿":"chūn","楀":"yǔ","楁":"hé","楂":"zhā,chá","楃":"wò","楄":"piān","楅":"bī","楆":"yāo","楇":"guō,kuǎ","楈":"xū","楉":"ruò","楊":"yáng","楋":"là","楌":"yán","楍":"běn","楎":"huī","楏":"kuí","楐":"jiè","楑":"kuí","楒":"sī","楓":"fēng","楔":"xiē","楕":"tuǒ","楖":"jí,zhì","楗":"jiàn","楘":"mù","楙":"máo","楚":"chǔ","楛":"kǔ,hù","楜":"hú","楝":"liàn","楞":"léng","楟":"tíng","楠":"nán","楡":"yú","楢":"yóu,yǒu","楣":"méi","楤":"sǒng,cōng","楥":"xuàn,yuán","楦":"xuàn","楧":"yǎng,yàng,yīng","楨":"zhēn","楩":"pián","楪":"dié,yè","楫":"jí","楬":"jiē","業":"yè","楮":"chǔ","楯":"shǔn,dùn","楰":"yú","楱":"còu,zòu","楲":"wēi","楳":"méi","楴":"dì,dǐ,shì","極":"jí","楶":"jié","楷":"kǎi,jiē","楸":"qiū","楹":"yíng","楺":"róu,ròu","楻":"huáng","楼":"lóu","楽":"lè,yuè","楾":"quán","楿":"xiāng","榀":"pǐn","榁":"shǐ","概":"gài","榃":"tán","榄":"lǎn","榅":"wēn,yùn","榆":"yú","榇":"chèn","榈":"lǘ","榉":"jǔ","榊":"shén","榋":"chū","榌":"bī,pi","榍":"xiè","榎":"jiǎ","榏":"yì","榐":"zhǎn,niǎn,zhèn","榑":"fú,fù,bó","榒":"nuò","榓":"mì","榔":"láng","榕":"róng","榖":"gǔ","榗":"jiàn,jìn","榘":"jǔ","榙":"tā","榚":"yǎo","榛":"zhēn","榜":"bǎng,bàng","榝":"shā,xiè","榞":"yuán","榟":"zǐ","榠":"míng","榡":"sù","榢":"jià","榣":"yáo","榤":"jié","榥":"huàng","榦":"gàn","榧":"fěi","榨":"zhà","榩":"qián","榪":"mà,mā","榫":"sǔn","榬":"yuán","榭":"xiè","榮":"róng","榯":"shí","榰":"zhī","榱":"cuī","榲":"wēn","榳":"tíng","榴":"liú","榵":"róng","榶":"táng","榷":"què","榸":"zhāi","榹":"sì","榺":"shèng","榻":"tà","榼":"kē","榽":"xī","榾":"gù","榿":"qī","槀":"gǎo","槁":"gǎo","槂":"sūn","槃":"pán","槄":"tāo","槅":"gé","槆":"chūn","槇":"diān","槈":"nòu","槉":"jí","槊":"shuò","構":"gòu","槌":"chuí","槍":"qiāng","槎":"chá","槏":"qiǎn,lián,xiàn","槐":"huái","槑":"méi","槒":"xù","槓":"gàng","槔":"gāo","槕":"zhuō","槖":"tuó","槗":"qiáo","様":"yàng","槙":"diān,zhěn,zhēn","槚":"jiǎ","槛":"jiàn,kǎn","槜":"zuì","槝":"dǎo","槞":"lóng","槟":"bīn,bīng","槠":"zhū","槡":"sāng","槢":"xí,dié","槣":"jī,guī","槤":"lián,liǎn","槥":"huì","槦":"róng,yōng","槧":"qiàn","槨":"guǒ","槩":"gài","槪":"gài","槫":"tuán,shuàn,quán","槬":"huà","槭":"qì,sè","槮":"sēn","槯":"cuī,zhǐ","槰":"pèng","槱":"yǒu,chǎo","槲":"hú","槳":"jiǎng","槴":"hù","槵":"huàn","槶":"guì","槷":"niè","槸":"yì","槹":"gāo","槺":"kāng","槻":"guī","槼":"guī","槽":"cáo","槾":"màn,wàn","槿":"jǐn","樀":"dī","樁":"zhuāng","樂":"lè,yuè,yào,lào","樃":"láng","樄":"chén","樅":"cōng,zōng","樆":"lí,chī","樇":"xiū","樈":"qíng","樉":"shǎng","樊":"fán","樋":"tōng","樌":"guàn","樍":"zé","樎":"sù","樏":"léi,lěi","樐":"lǔ","樑":"liáng","樒":"mì","樓":"lóu","樔":"cháo,jiǎo,chāo","樕":"sù","樖":"kē","樗":"chū","樘":"táng","標":"biāo","樚":"lù","樛":"jiū,liáo","樜":"zhè","樝":"zhā","樞":"shū","樟":"zhāng","樠":"mán","模":"mó,mú","樢":"niǎo,mù","樣":"yàng","樤":"tiáo","樥":"péng","樦":"zhù","樧":"shā,xiè","樨":"xī","権":"quán","横":"héng,hèng","樫":"jiān","樬":"cōng","樭":"jī","樮":"yān","樯":"qiáng","樰":"xuě","樱":"yīng","樲":"èr","樳":"xún","樴":"zhí","樵":"qiáo","樶":"zuī","樷":"cóng","樸":"pǔ","樹":"shù","樺":"huà","樻":"guì","樼":"zhēn","樽":"zūn","樾":"yuè","樿":"shàn","橀":"xī","橁":"chūn","橂":"diàn","橃":"fá,fèi","橄":"gǎn","橅":"mó","橆":"wú","橇":"qiāo","橈":"ráo,náo","橉":"lìn","橊":"liú","橋":"qiáo","橌":"xiàn","橍":"rùn","橎":"fǎn","橏":"zhǎn,jiǎn","橐":"tuó","橑":"liáo","橒":"yún","橓":"shùn","橔":"tuí,dūn","橕":"chēng","橖":"táng,chēng","橗":"méng","橘":"jú","橙":"chéng","橚":"sù,qiū","橛":"jué","橜":"jué","橝":"tán,diàn","橞":"huì","機":"jī","橠":"nuó","橡":"xiàng","橢":"tuǒ","橣":"níng","橤":"ruǐ","橥":"zhū","橦":"tóng,chuáng","橧":"zēng,céng","橨":"fén,fèn,fèi","橩":"qióng","橪":"rǎn,yān","橫":"héng,hèng","橬":"qián","橭":"gū","橮":"liǔ","橯":"lào","橰":"gāo","橱":"chú","橲":"xǐ","橳":"shèng","橴":"zǐ","橵":"zān","橶":"jǐ","橷":"dōu","橸":"jīng","橹":"lǔ","橺":"xiàn","橻":"cū,chu","橼":"yuán","橽":"tà","橾":"shū,qiāo","橿":"jiāng","檀":"tán","檁":"lǐn","檂":"nóng","檃":"yǐn","檄":"xí","檅":"huì","檆":"shān","檇":"zuì","檈":"xuán","檉":"chēng","檊":"gàn","檋":"jū","檌":"zuì","檍":"yì","檎":"qín","檏":"pǔ","檐":"yán","檑":"léi","檒":"fēng","檓":"huǐ","檔":"dàng","檕":"jì","檖":"suì","檗":"bò","檘":"píng,bò","檙":"chéng","檚":"chǔ","檛":"zhuā","檜":"guì,huì","檝":"jí","檞":"jiě","檟":"jiǎ","檠":"qíng","檡":"zhái,shì,tú","檢":"jiǎn","檣":"qiáng","檤":"dào","檥":"yǐ","檦":"biāo,biǎo","檧":"sōng","檨":"shē","檩":"lǐn","檪":"lì","檫":"chá","檬":"méng","檭":"yín","檮":"chóu,táo,dǎo","檯":"tái","檰":"mián","檱":"qí","檲":"tuán","檳":"bīn,bīng","檴":"huò","檵":"jì","檶":"qiān,lián","檷":"nǐ,mí","檸":"níng","檹":"yī","檺":"gǎo","檻":"jiàn,kǎn","檼":"yǐn","檽":"nòu,ruǎn,rú","檾":"qǐng","檿":"yǎn","櫀":"qí","櫁":"mì","櫂":"zhào","櫃":"guì","櫄":"chūn","櫅":"jī,jì","櫆":"kuí","櫇":"pó","櫈":"dèng","櫉":"chú","櫊":"gé","櫋":"mián","櫌":"yōu","櫍":"zhì","櫎":"huǎng,guǒ,gǔ","櫏":"qiān","櫐":"lěi","櫑":"léi,lěi","櫒":"sà","櫓":"lǔ","櫔":"lì","櫕":"cuán","櫖":"lǜ,chū","櫗":"miè,mèi","櫘":"huì","櫙":"ōu","櫚":"lǘ","櫛":"zhì","櫜":"gāo","櫝":"dú","櫞":"yuán","櫟":"lì,yuè","櫠":"fèi","櫡":"zhuó,zhù","櫢":"sǒu","櫣":"lián,liǎn","櫤":"jiàng","櫥":"chú","櫦":"qìng","櫧":"zhū","櫨":"lú","櫩":"yán","櫪":"lì","櫫":"zhū","櫬":"chèn","櫭":"jué,jì","櫮":"è","櫯":"sū","櫰":"huái,guī","櫱":"niè","櫲":"yù","櫳":"lóng","櫴":"là,lài","櫵":"qiáo","櫶":"xiǎn","櫷":"guī","櫸":"jǔ","櫹":"xiāo","櫺":"líng","櫻":"yīng","櫼":"jiān","櫽":"yǐn","櫾":"yòu,yóu","櫿":"yíng","欀":"xiāng","欁":"nóng","欂":"bó","欃":"chán,zhàn","欄":"lán","欅":"jǔ","欆":"shuāng","欇":"shè","欈":"wéi,zuì","欉":"cóng","權":"quán","欋":"qú","欌":"cáng","欍":"jiù","欎":"yù","欏":"luó","欐":"lì","欑":"cuán","欒":"luán","欓":"dǎng","欔":"qú","欕":"yán","欖":"lǎn","欗":"lán","欘":"zhú","欙":"léi","欚":"lǐ","欛":"bà","欜":"náng","欝":"yù","欞":"líng","欟":"guàn","欠":"qiàn","次":"cì","欢":"huān","欣":"xīn","欤":"yú","欥":"yù,yì","欦":"qiān,xiān","欧":"ōu","欨":"xū","欩":"chāo","欪":"chù,qù,xì","欫":"qì","欬":"kài,ài","欭":"yì,yīn","欮":"jué","欯":"xì,kài","欰":"xù","欱":"hē","欲":"yù","欳":"kuài","欴":"láng","欵":"kuǎn","欶":"shuò,sòu","欷":"xī","欸":"èi,ěi,ǎi","欹":"qī","欺":"qī","欻":"xū,chuā","欼":"chǐ,chuài","欽":"qīn","款":"kuǎn","欿":"kǎn,qiàn","歀":"kuǎn","歁":"kǎn,kè","歂":"chuǎn,chuán","歃":"shà","歄":"guā","歅":"yān,yīn","歆":"xīn","歇":"xiē","歈":"yú","歉":"qiàn","歊":"xiāo","歋":"yē","歌":"gē","歍":"wū","歎":"tàn","歏":"jìn,qūn","歐":"ōu","歑":"hū","歒":"tì","歓":"huān","歔":"xū","歕":"pēn","歖":"xǐ","歗":"xiào","歘":"xū","歙":"xī,shè","歚":"shàn","歛":"liǎn,hān","歜":"chù","歝":"yì","歞":"è","歟":"yú","歠":"chuò","歡":"huān","止":"zhǐ","正":"zhèng,zhēng","此":"cǐ","步":"bù","武":"wǔ","歧":"qí","歨":"bù","歩":"bù","歪":"wāi","歫":"jù","歬":"qián","歭":"zhì,chí","歮":"sè","歯":"chǐ","歰":"sè,shà","歱":"zhǒng","歲":"suì","歳":"suì","歴":"lì","歵":"zé","歶":"yú","歷":"lì","歸":"guī","歹":"dǎi","歺":"è","死":"sǐ","歼":"jiān","歽":"zhé","歾":"mò,wěn","歿":"mò","殀":"yāo","殁":"mò","殂":"cú","殃":"yāng","殄":"tiǎn","殅":"shēng","殆":"dài","殇":"shāng","殈":"xù","殉":"xùn","殊":"shū","残":"cán","殌":"jǐng","殍":"piǎo","殎":"qià","殏":"qiú","殐":"sù","殑":"qíng,jìng","殒":"yǔn","殓":"liàn","殔":"yì","殕":"fǒu,bó","殖":"zhí,shi","殗":"yè,yān,yàn","殘":"cán","殙":"hūn,mèi","殚":"dān","殛":"jí","殜":"dié","殝":"zhēn","殞":"yǔn","殟":"wēn","殠":"chòu","殡":"bìn","殢":"tì","殣":"jìn","殤":"shāng","殥":"yín","殦":"chī","殧":"jiù","殨":"kuì,huì","殩":"cuàn","殪":"yì","殫":"dān","殬":"dù","殭":"jiāng","殮":"liàn","殯":"bìn","殰":"dú","殱":"jiān","殲":"jiān","殳":"shū","殴":"ōu","段":"duàn","殶":"zhù","殷":"yīn,yān,yǐn","殸":"qìng,kēng,shēng","殹":"yì","殺":"shā","殻":"ké,qiào","殼":"ké,qiào","殽":"xiáo,yáo,xiào","殾":"xùn","殿":"diàn","毀":"huǐ","毁":"huǐ","毂":"gǔ","毃":"qiāo","毄":"jī","毅":"yì","毆":"ōu","毇":"huǐ","毈":"duàn","毉":"yī","毊":"xiāo","毋":"wú","毌":"guàn,wān","母":"mǔ","毎":"měi","每":"měi","毐":"ǎi","毑":"jiě","毒":"dú,dài","毓":"yù","比":"bǐ","毕":"bì","毖":"bì","毗":"pí","毘":"pí","毙":"bì","毚":"chán","毛":"máo","毜":"háo","毝":"cǎi","毞":"bǐ","毟":"liě","毠":"jiā","毡":"zhān","毢":"sāi","毣":"mù","毤":"tuò","毥":"xún,xùn","毦":"ěr","毧":"róng","毨":"xiǎn","毩":"jū","毪":"mú","毫":"háo","毬":"qiú","毭":"dòu,nuò","毮":"shā","毯":"tǎn","毰":"péi","毱":"jū","毲":"duō","毳":"cuì","毴":"bī","毵":"sān","毶":"sān","毷":"mào","毸":"sāi,suī","毹":"shū","毺":"shū","毻":"tuò","毼":"hé","毽":"jiàn","毾":"tà","毿":"sān","氀":"lǘ","氁":"mú","氂":"máo","氃":"tóng","氄":"rǒng","氅":"chǎng","氆":"pǔ","氇":"lǔ","氈":"zhān","氉":"sào","氊":"zhān","氋":"méng","氌":"lǔ","氍":"qú","氎":"dié","氏":"shì,zhī","氐":"dī,dǐ","民":"mín","氒":"jué","氓":"méng,máng","气":"qì","氕":"piē","氖":"nǎi","気":"qì","氘":"dāo","氙":"xiān","氚":"chuān","氛":"fēn","氜":"yáng,rì","氝":"nèi","氞":"nèi","氟":"fú","氠":"shēn","氡":"dōng","氢":"qīng","氣":"qì","氤":"yīn","氥":"xī","氦":"hài","氧":"yǎng","氨":"ān","氩":"yà","氪":"kè","氫":"qīng","氬":"yà","氭":"dōng","氮":"dàn","氯":"lǜ","氰":"qíng","氱":"yǎng","氲":"yūn","氳":"yūn","水":"shuǐ","氵":"shuǐ","氶":"zhěng,chéng,zhèng","氷":"bīng","永":"yǒng","氹":"dàng","氺":"shuǐ","氻":"lè","氼":"nì","氽":"tǔn","氾":"fàn","氿":"guǐ,jiǔ","汀":"tīng","汁":"zhī","求":"qiú","汃":"bīn,pà,pā","汄":"zè","汅":"miǎn","汆":"cuān","汇":"huì","汈":"diāo","汉":"hàn","汊":"chà","汋":"zhuó,què","汌":"chuàn","汍":"wán","汎":"fàn","汏":"tài,dà","汐":"xī","汑":"tuō","汒":"máng","汓":"qiú","汔":"qì","汕":"shàn","汖":"pìn","汗":"hàn,hán","汘":"qiān","汙":"wū","汚":"wū","汛":"xùn","汜":"sì","汝":"rǔ","汞":"gǒng","江":"jiāng","池":"chí","污":"wū","汢":"tu","汣":"jiǔ","汤":"tāng,shāng","汥":"zhī,jì","汦":"zhǐ","汧":"qiān","汨":"mì","汩":"gǔ,yù","汪":"wāng","汫":"jǐng","汬":"jǐng","汭":"ruì","汮":"jūn","汯":"hóng","汰":"tài","汱":"tài","汲":"jí","汳":"biàn","汴":"biàn","汵":"gàn,hán,cén","汶":"wèn,mén","汷":"zhōng","汸":"fāng,pāng","汹":"xiōng","決":"jué","汻":"hǔ,huǎng","汼":"niú,yóu","汽":"qì","汾":"fén","汿":"xù","沀":"xù","沁":"qìn","沂":"yí","沃":"wò","沄":"yún","沅":"yuán","沆":"hàng","沇":"yǎn","沈":"shěn,chén","沉":"chén","沊":"dàn","沋":"yóu","沌":"dùn","沍":"hù","沎":"huò","沏":"qī","沐":"mù","沑":"nǜ,niǔ","沒":"méi,mò","沓":"tà,dá","沔":"miǎn","沕":"mì,wù","沖":"chōng","沗":"hóng,pāng","沘":"bǐ","沙":"shā,shà","沚":"zhǐ","沛":"pèi","沜":"pàn","沝":"zhuǐ,zǐ","沞":"zā","沟":"gōu","沠":"pài","没":"méi,mò","沢":"zé","沣":"fēng","沤":"òu,ōu","沥":"lì","沦":"lún","沧":"cāng","沨":"fēng","沩":"wéi","沪":"hù","沫":"mò","沬":"mèi","沭":"shù","沮":"jǔ,jù","沯":"zá","沰":"tuō,duó","沱":"tuó","沲":"tuó,duò","河":"hé","沴":"lì","沵":"mǐ,lì","沶":"yí,chí","沷":"fā","沸":"fèi","油":"yóu","沺":"tián","治":"zhì","沼":"zhǎo","沽":"gū","沾":"zhān","沿":"yán","泀":"sī","況":"kuàng","泂":"jiǒng","泃":"jū","泄":"xiè,yì","泅":"qiú","泆":"yì,dié","泇":"jiā","泈":"zhōng","泉":"quán","泊":"bó,pō","泋":"huì","泌":"mì,bì","泍":"bēn,bèn","泎":"zé","泏":"chù,shè","泐":"lè","泑":"yōu,yòu,āo","泒":"gū","泓":"hóng","泔":"gān","法":"fǎ","泖":"mǎo","泗":"sì","泘":"hū","泙":"pēng,píng","泚":"cǐ","泛":"fàn","泜":"zhī","泝":"sù","泞":"nìng","泟":"chēng","泠":"líng","泡":"pào,pāo","波":"bō","泣":"qì","泤":"sì","泥":"ní,nì","泦":"jú","泧":"yuè,sà","注":"zhù","泩":"shēng","泪":"lèi","泫":"xuàn","泬":"jué,xuè","泭":"fú","泮":"pàn","泯":"mǐn","泰":"tài","泱":"yāng","泲":"jǐ","泳":"yǒng","泴":"guàn","泵":"bèng","泶":"xué","泷":"lóng,shuāng","泸":"lú","泹":"dàn","泺":"luò,pō","泻":"xiè","泼":"pō","泽":"zé,shì","泾":"jīng","泿":"yín","洀":"pán","洁":"jié","洂":"yè","洃":"huī","洄":"huí","洅":"zài","洆":"chéng","洇":"yīn","洈":"wéi","洉":"hòu","洊":"jiàn","洋":"yáng","洌":"liè","洍":"sì","洎":"jì","洏":"ér","洐":"xíng","洑":"fú,fù","洒":"sǎ,xǐ","洓":"sè,qì,zì","洔":"zhǐ","洕":"yìn","洖":"wú","洗":"xǐ,xiǎn","洘":"kǎo,kào","洙":"zhū","洚":"jiàng","洛":"luò","洜":"luò","洝":"àn,yàn,è","洞":"dòng","洟":"yí","洠":"sì","洡":"lěi,lèi","洢":"yī","洣":"mǐ","洤":"quán","津":"jīn","洦":"pò","洧":"wěi","洨":"xiáo","洩":"xiè","洪":"hóng","洫":"xù","洬":"sù,shuò","洭":"kuāng","洮":"táo","洯":"qiè,jié","洰":"jù","洱":"ěr","洲":"zhōu","洳":"rù","洴":"píng","洵":"xún","洶":"xiōng","洷":"zhì","洸":"guāng","洹":"huán","洺":"míng","活":"huó","洼":"wā","洽":"qià","派":"pài","洿":"wū","浀":"qū","流":"liú","浂":"yì","浃":"jiā","浄":"jìng","浅":"qiǎn,jiān","浆":"jiāng,jiàng","浇":"jiāo","浈":"zhēn","浉":"shī","浊":"zhuó","测":"cè","浌":"fá","浍":"kuài,huì","济":"jì,jǐ","浏":"liú","浐":"chǎn","浑":"hún","浒":"hǔ,xǔ","浓":"nóng","浔":"xún","浕":"jìn","浖":"liè","浗":"qiú","浘":"wěi","浙":"zhè","浚":"jùn,xùn","浛":"hán","浜":"bāng","浝":"máng","浞":"zhuó","浟":"yōu,dí","浠":"xī","浡":"bó","浢":"dòu","浣":"huàn","浤":"hóng","浥":"yì","浦":"pǔ","浧":"yǐng,chéng,yíng","浨":"lǎn","浩":"hào","浪":"làng","浫":"hǎn","浬":"lǐ","浭":"gēng","浮":"fú","浯":"wú","浰":"lì","浱":"chún","浲":"féng,hóng","浳":"yì","浴":"yù","浵":"tóng","浶":"láo","海":"hǎi","浸":"jìn","浹":"jiā","浺":"chōng","浻":"jiǒng,jiōng","浼":"měi","浽":"suī,něi","浾":"chēng","浿":"pèi","涀":"xiàn","涁":"shèn","涂":"tú","涃":"kùn","涄":"pīng","涅":"niè","涆":"hàn","涇":"jīng","消":"xiāo","涉":"shè","涊":"niǎn","涋":"tū","涌":"yǒng,chōng","涍":"xiào","涎":"xián","涏":"tǐng","涐":"é","涑":"sù","涒":"tūn,yūn","涓":"juān","涔":"cén","涕":"tì","涖":"lì","涗":"shuì","涘":"sì","涙":"lèi","涚":"shuì","涛":"tāo","涜":"dú","涝":"lào","涞":"lái","涟":"lián","涠":"wéi","涡":"wō,guō","涢":"yún","涣":"huàn","涤":"dí","涥":"hēng","润":"rùn","涧":"jiàn","涨":"zhǎng,zhàng","涩":"sè","涪":"fú","涫":"guān","涬":"xìng","涭":"shòu,tāo","涮":"shuàn","涯":"yá","涰":"chuò","涱":"zhàng","液":"yè","涳":"kōng,náng","涴":"wǎn,wò,yuān","涵":"hán","涶":"tuō,tuò","涷":"dōng","涸":"hé","涹":"wō","涺":"jū","涻":"shè","涼":"liáng,liàng","涽":"hūn","涾":"tà","涿":"zhuō","淀":"diàn","淁":"qiè,jí","淂":"dé","淃":"juàn","淄":"zī","淅":"xī","淆":"xiáo","淇":"qí","淈":"gǔ","淉":"guǒ,guàn","淊":"yān","淋":"lín,lìn","淌":"tǎng,chǎng","淍":"zhōu","淎":"pěng","淏":"hào","淐":"chāng","淑":"shū","淒":"qī","淓":"fāng","淔":"zhí","淕":"lù","淖":"nào,chuò,zhuō","淗":"jú","淘":"táo","淙":"cóng","淚":"lèi","淛":"zhè","淜":"píng,péng","淝":"féi","淞":"sōng","淟":"tiǎn","淠":"pì,pèi","淡":"dàn","淢":"yù,xù","淣":"ní","淤":"yū","淥":"lù","淦":"gàn","淧":"mì","淨":"jìng,chēng","淩":"líng","淪":"lún","淫":"yín","淬":"cuì","淭":"qú","淮":"huái","淯":"yù","淰":"niǎn,shěn","深":"shēn","淲":"biāo,hǔ","淳":"chún,zhūn","淴":"hū","淵":"yuān","淶":"lái","混":"hùn,hún","淸":"qīng","淹":"yān","淺":"qiǎn","添":"tiān","淼":"miǎo","淽":"zhǐ","淾":"yǐn","淿":"bó","渀":"bèn","渁":"yuān","渂":"wèn,mín","渃":"ruò,rè,luò","渄":"fēi","清":"qīng","渆":"yuān","渇":"kě","済":"jì,jǐ","渉":"shè","渊":"yuān","渋":"sè","渌":"lù","渍":"zì","渎":"dú,dòu","渏":"yī","渐":"jiàn,jiān","渑":"miǎn,shéng","渒":"pài","渓":"xī","渔":"yú","渕":"yuān","渖":"shěn","渗":"shèn","渘":"róu","渙":"huàn","渚":"zhǔ","減":"jiǎn","渜":"nuǎn,nuán","渝":"yú","渞":"qiú,wù","渟":"tíng,tīng","渠":"qú,jù","渡":"dù","渢":"fēng","渣":"zhā","渤":"bó","渥":"wò","渦":"wō,guō","渧":"tí,dī,dì","渨":"wěi","温":"wēn","渪":"rú","渫":"xiè","測":"cè","渭":"wèi","渮":"hé","港":"gǎng,jiǎng","渰":"yān,yǎn","渱":"hóng","渲":"xuàn","渳":"mǐ","渴":"kě","渵":"máo","渶":"yīng","渷":"yǎn","游":"yóu","渹":"hōng,qìng","渺":"miǎo","渻":"shěng","渼":"měi","渽":"zāi","渾":"hún","渿":"nài","湀":"guǐ","湁":"chì","湂":"è","湃":"pài","湄":"méi","湅":"liàn","湆":"qì","湇":"qì","湈":"méi","湉":"tián","湊":"còu","湋":"wéi","湌":"cān","湍":"tuān","湎":"miǎn","湏":"huì,mǐn,xū","湐":"pò","湑":"xǔ,xū","湒":"jí","湓":"pén","湔":"jiān","湕":"jiǎn","湖":"hú","湗":"fèng","湘":"xiāng","湙":"yì","湚":"yìn","湛":"zhàn","湜":"shí","湝":"jiē","湞":"zhēn","湟":"huáng","湠":"tàn","湡":"yú","湢":"bì","湣":"mǐn,hūn","湤":"shī","湥":"tū","湦":"shēng","湧":"yǒng","湨":"jú","湩":"dòng","湪":"tuàn,nuǎn","湫":"qiū,jiǎo","湬":"qiū,jiǎo","湭":"qiú","湮":"yān,yīn","湯":"tāng,shāng","湰":"lóng","湱":"huò","湲":"yuán","湳":"nǎn","湴":"bàn,pán","湵":"yǒu","湶":"quán","湷":"zhuāng,hún","湸":"liàng","湹":"chán","湺":"xián","湻":"chún","湼":"niè","湽":"zī","湾":"wān","湿":"shī","満":"mǎn","溁":"yíng","溂":"là","溃":"kuì,huì","溄":"féng,hóng","溅":"jiàn,jiān","溆":"xù","溇":"lóu","溈":"wéi","溉":"gài","溊":"bō","溋":"yíng","溌":"pō","溍":"jìn","溎":"yàn,guì","溏":"táng","源":"yuán","溑":"suǒ","溒":"yuán","溓":"lián,liǎn,nián,xián,xiàn","溔":"yǎo","溕":"méng","準":"zhǔn","溗":"chéng","溘":"kè","溙":"tài","溚":"dá,tǎ","溛":"wā","溜":"liū,liù","溝":"gōu","溞":"sāo","溟":"míng","溠":"zhà","溡":"shí","溢":"yì","溣":"lùn","溤":"mǎ","溥":"pǔ","溦":"wēi","溧":"lì","溨":"zāi","溩":"wù","溪":"xī","溫":"wēn","溬":"qiāng","溭":"zé","溮":"shī","溯":"sù","溰":"ái","溱":"zhēn,qín","溲":"sōu","溳":"yún","溴":"xiù","溵":"yīn","溶":"róng","溷":"hùn","溸":"sù","溹":"suò","溺":"nì,niào","溻":"tā","溼":"shī","溽":"rù","溾":"āi","溿":"pàn","滀":"chù,xù","滁":"chú","滂":"pāng","滃":"wěng,wēng","滄":"cāng","滅":"miè","滆":"gé","滇":"diān","滈":"hào,xuè","滉":"huàng","滊":"qì,xì,xiē","滋":"zī","滌":"dí","滍":"zhì","滎":"xíng,yíng","滏":"fǔ","滐":"jié","滑":"huá","滒":"gē","滓":"zǐ","滔":"tāo","滕":"téng","滖":"suī","滗":"bì","滘":"jiào","滙":"huì","滚":"gǔn","滛":"yín","滜":"zé,hào","滝":"lóng","滞":"zhì","滟":"yàn","滠":"shè","满":"mǎn","滢":"yíng","滣":"chún","滤":"lǜ","滥":"làn","滦":"luán","滧":"yáo","滨":"bīn","滩":"tān","滪":"yù","滫":"xiǔ","滬":"hù","滭":"bì","滮":"biāo","滯":"zhì","滰":"jiàng","滱":"kòu","滲":"shèn","滳":"shāng","滴":"dī","滵":"mì","滶":"áo","滷":"lǔ","滸":"hǔ,xǔ","滹":"hū","滺":"yōu","滻":"chǎn","滼":"fàn","滽":"yōng","滾":"gǔn","滿":"mǎn","漀":"qǐng","漁":"yú","漂":"piāo,piǎo,piào","漃":"jì","漄":"yá","漅":"cháo","漆":"qī","漇":"xǐ","漈":"jì","漉":"lù","漊":"lóu","漋":"lóng","漌":"jǐn","漍":"guó","漎":"cóng,sǒng","漏":"lòu","漐":"zhí","漑":"gài","漒":"qiáng","漓":"lí","演":"yǎn","漕":"cáo","漖":"jiào","漗":"cōng","漘":"chún","漙":"tuán,zhuān","漚":"òu,ōu","漛":"téng","漜":"yě","漝":"xí","漞":"mì","漟":"táng","漠":"mò","漡":"shāng","漢":"hàn","漣":"lián","漤":"lǎn","漥":"wā","漦":"chí","漧":"gān","漨":"féng,péng","漩":"xuán","漪":"yī","漫":"màn","漬":"zì","漭":"mǎng","漮":"kāng","漯":"luò,tà","漰":"bēn,pēng","漱":"shù","漲":"zhǎng,zhàng","漳":"zhāng","漴":"chóng,zhuàng","漵":"xù","漶":"huàn","漷":"huǒ,huò,kuò","漸":"jiàn,jiān","漹":"yān","漺":"shuǎng","漻":"liáo,liú","漼":"cuǐ,cuī","漽":"tí","漾":"yàng","漿":"jiāng,jiàng","潀":"cóng,zǒng","潁":"yǐng","潂":"hóng","潃":"xiǔ","潄":"shù","潅":"guàn","潆":"yíng","潇":"xiāo","潈":"cóng,zōng","潉":"kūn","潊":"xù","潋":"liàn","潌":"zhì","潍":"wéi","潎":"pì,piē","潏":"yù","潐":"jiào,qiáo","潑":"pō","潒":"dàng,xiàng","潓":"huì","潔":"jié","潕":"wǔ","潖":"pá","潗":"jí","潘":"pān","潙":"wéi","潚":"sù","潛":"qián","潜":"qián","潝":"xī,yà","潞":"lù","潟":"xì","潠":"xùn","潡":"dùn","潢":"huáng,guāng","潣":"mǐn","潤":"rùn","潥":"sù","潦":"lǎo,lào,liáo","潧":"zhēn","潨":"cōng,zòng","潩":"yì","潪":"zhí,zhì","潫":"wān","潬":"tān,shàn","潭":"tán","潮":"cháo","潯":"xún","潰":"kuì,huì","潱":"yē","潲":"shào","潳":"tú,zhā","潴":"zhū","潵":"sàn,sǎ","潶":"hēi","潷":"bì","潸":"shān","潹":"chán","潺":"chán","潻":"shǔ","潼":"tóng","潽":"pū","潾":"lín","潿":"wéi","澀":"sè","澁":"sè","澂":"chéng","澃":"jiǒng","澄":"chéng,dèng","澅":"huà","澆":"jiāo","澇":"lào","澈":"chè","澉":"gǎn","澊":"cūn,cún","澋":"jǐng","澌":"sī","澍":"shù,zhù","澎":"péng","澏":"hán","澐":"yún","澑":"liū,liù","澒":"hòng,gǒng","澓":"fú","澔":"hào","澕":"hé","澖":"xián","澗":"jiàn","澘":"shān","澙":"xì","澚":"ào,yù","澛":"lǔ","澜":"lán","澝":"nìng","澞":"yú","澟":"lǐn","澠":"miǎn,shéng","澡":"zǎo","澢":"dāng","澣":"huàn","澤":"zé,shì","澥":"xiè","澦":"yù","澧":"lǐ","澨":"shì","澩":"xué","澪":"líng","澫":"wàn,màn","澬":"zī","澭":"yōng,yǒng","澮":"kuài,huì","澯":"càn","澰":"liàn","澱":"diàn","澲":"yè","澳":"ào","澴":"huán","澵":"zhēn","澶":"chán","澷":"màn","澸":"gǎn","澹":"dàn,tán","澺":"yì","澻":"suì","澼":"pì","澽":"jù","澾":"tà","澿":"qín","激":"jī","濁":"zhuó","濂":"lián","濃":"nóng","濄":"guō,wō","濅":"jìn","濆":"fén,pēn","濇":"sè","濈":"jí,shà","濉":"suī","濊":"huì,huò","濋":"chǔ","濌":"tà","濍":"sōng","濎":"dǐng,tìng","濏":"sè","濐":"zhǔ","濑":"lài","濒":"bīn","濓":"lián","濔":"mǐ,nǐ","濕":"shī","濖":"shù","濗":"mì","濘":"nìng","濙":"yíng","濚":"yíng","濛":"méng","濜":"jìn","濝":"qí","濞":"bì,pì","濟":"jì,jǐ","濠":"háo","濡":"rú","濢":"cuì,zuǐ","濣":"wò","濤":"tāo","濥":"yǐn","濦":"yīn","濧":"duì","濨":"cí","濩":"huò,hù","濪":"qìng","濫":"làn","濬":"jùn,xùn","濭":"ǎi,kài,kè","濮":"pú","濯":"zhuó,zhào","濰":"wéi","濱":"bīn","濲":"gǔ","濳":"qián","濴":"yíng","濵":"bīn","濶":"kuò","濷":"fèi","濸":"cāng","濹":"mè","濺":"jiàn,jiān","濻":"wěi,duì","濼":"luò,pō","濽":"zàn,cuán","濾":"lǜ","濿":"lì","瀀":"yōu","瀁":"yǎng,yàng","瀂":"lǔ","瀃":"sì","瀄":"zhì","瀅":"yíng","瀆":"dú,dòu","瀇":"wǎng,wāng","瀈":"huī","瀉":"xiè","瀊":"pán","瀋":"shěn","瀌":"biāo","瀍":"chán","瀎":"miè,mò","瀏":"liú","瀐":"jiān","瀑":"pù,bào","瀒":"sè","瀓":"chéng,dèng","瀔":"gǔ","瀕":"bīn","瀖":"huò","瀗":"xiàn","瀘":"lú","瀙":"qìn","瀚":"hàn","瀛":"yíng","瀜":"róng","瀝":"lì","瀞":"jìng","瀟":"xiāo","瀠":"yíng","瀡":"suǐ","瀢":"wěi,duì","瀣":"xiè","瀤":"huái,wāi","瀥":"xuè","瀦":"zhū","瀧":"lóng,shuāng","瀨":"lài","瀩":"duì","瀪":"fàn","瀫":"hú","瀬":"lài","瀭":"shū","瀮":"lián","瀯":"yíng","瀰":"mí","瀱":"jì","瀲":"liàn","瀳":"jiàn,zùn","瀴":"yīng,yǐng,yìng","瀵":"fèn","瀶":"lín","瀷":"yì","瀸":"jiān","瀹":"yuè","瀺":"chán","瀻":"dài","瀼":"ráng,nǎng","瀽":"jiǎn","瀾":"lán","瀿":"fán","灀":"shuàng","灁":"yuān","灂":"zhuó,jiào,zé","灃":"fēng","灄":"shè","灅":"lěi","灆":"lán","灇":"cóng","灈":"qú","灉":"yōng","灊":"qián","灋":"fǎ","灌":"guàn","灍":"jué","灎":"yàn","灏":"hào","灐":"yíng","灑":"sǎ","灒":"zàn,cuán","灓":"luán,luàn","灔":"yàn","灕":"lí","灖":"mǐ","灗":"shàn","灘":"tān","灙":"dǎng,tǎng","灚":"jiǎo","灛":"chǎn","灜":"yíng","灝":"hào","灞":"bà","灟":"zhú","灠":"lǎn","灡":"lán","灢":"nǎng","灣":"wān","灤":"luán","灥":"xún,quán,quàn","灦":"xiǎn","灧":"yàn","灨":"gàn","灩":"yàn","灪":"yù","火":"huǒ","灬":"huǒ,biāo","灭":"miè","灮":"guāng","灯":"dēng","灰":"huī","灱":"xiāo","灲":"xiāo","灳":"huī","灴":"hōng","灵":"líng","灶":"zào","灷":"zhuàn","灸":"jiǔ","灹":"zhà,yù","灺":"xiè","灻":"chì","灼":"zhuó","災":"zāi","灾":"zāi","灿":"càn","炀":"yáng","炁":"qì","炂":"zhōng","炃":"fén,bèn","炄":"niǔ","炅":"jiǒng,guì","炆":"wén","炇":"pū","炈":"yì","炉":"lú","炊":"chuī","炋":"pī","炌":"kài","炍":"pàn","炎":"yán","炏":"yán","炐":"pàng,fēng","炑":"mù","炒":"chǎo","炓":"liào","炔":"quē","炕":"kàng","炖":"dùn","炗":"guāng","炘":"xìn","炙":"zhì","炚":"guāng","炛":"guāng","炜":"wěi","炝":"qiàng","炞":"biān","炟":"dá","炠":"xiá","炡":"zhēng","炢":"zhú","炣":"kě","炤":"zhào,zhāo","炥":"fú","炦":"bá","炧":"xiè","炨":"xiè","炩":"lìng","炪":"zhuō,chù","炫":"xuàn","炬":"jù","炭":"tàn","炮":"pào,páo,bāo","炯":"jiǒng","炰":"páo,fǒu","炱":"tái","炲":"tái","炳":"bǐng","炴":"yǎng","炵":"tōng","炶":"shǎn,qián,shān","炷":"zhù","炸":"zhà,zhá","点":"diǎn","為":"wéi,wèi","炻":"shí","炼":"liàn","炽":"chì","炾":"huǎng","炿":"zhōu","烀":"hū","烁":"shuò","烂":"làn","烃":"tīng","烄":"jiǎo,yào","烅":"xù","烆":"héng","烇":"quǎn","烈":"liè","烉":"huàn","烊":"yáng,yàng","烋":"xiāo","烌":"xiū","烍":"xiǎn","烎":"yín","烏":"wū","烐":"zhōu","烑":"yáo","烒":"shì","烓":"wēi","烔":"tóng,dòng","烕":"miè","烖":"zāi","烗":"kài","烘":"hōng","烙":"lào,luò","烚":"xiá","烛":"zhú","烜":"xuǎn","烝":"zhēng","烞":"pò","烟":"yān","烠":"huí,huǐ","烡":"guāng","烢":"chè","烣":"huī","烤":"kǎo","烥":"jù","烦":"fán","烧":"shāo","烨":"yè","烩":"huì","烪":"null","烫":"tàng","烬":"jìn","热":"rè","烮":"liè","烯":"xī","烰":"fú,páo","烱":"jiǒng","烲":"xiè,chè","烳":"pǔ","烴":"tīng","烵":"zhuó","烶":"tǐng","烷":"wán","烸":"hǎi","烹":"pēng","烺":"lǎng","烻":"yàn","烼":"xù","烽":"fēng","烾":"chì","烿":"róng","焀":"hú","焁":"xī","焂":"shū","焃":"hè","焄":"xūn,hūn","焅":"kù","焆":"juān,yè","焇":"xiāo","焈":"xī","焉":"yān","焊":"hàn","焋":"zhuàng","焌":"qū,jùn","焍":"dì","焎":"xiè,chè","焏":"jí,qì","焐":"wù","焑":"yān","焒":"lǚ","焓":"hán","焔":"yàn","焕":"huàn","焖":"mèn","焗":"jú","焘":"dào","焙":"bèi","焚":"fén","焛":"lìn","焜":"kūn","焝":"hùn","焞":"tūn","焟":"xī","焠":"cuì","無":"wú","焢":"hōng","焣":"chǎo,jù","焤":"fǔ","焥":"wò,ài","焦":"jiāo","焧":"zǒng,cōng","焨":"fèng","焩":"píng","焪":"qióng","焫":"ruò","焬":"xī,yì","焭":"qióng","焮":"xìn","焯":"zhuō,chāo","焰":"yàn","焱":"yàn","焲":"yì","焳":"jué","焴":"yù","焵":"gàng","然":"rán","焷":"pí","焸":"xiǒng,yīng","焹":"gàng","焺":"shēng","焻":"chàng","焼":"shāo","焽":"xiǒng,yīng","焾":"niǎn","焿":"gēng","煀":"qū","煁":"chén","煂":"hè","煃":"kuǐ","煄":"zhǒng","煅":"duàn","煆":"xiā","煇":"huī,yùn,xūn","煈":"fèng","煉":"liàn","煊":"xuān","煋":"xīng","煌":"huáng","煍":"jiǎo,qiāo","煎":"jiān","煏":"bì","煐":"yīng","煑":"zhǔ","煒":"wěi","煓":"tuān","煔":"shǎn,qián,shān","煕":"xī,yí","煖":"nuǎn","煗":"nuǎn","煘":"chán","煙":"yān","煚":"jiǒng","煛":"jiǒng","煜":"yù","煝":"mèi","煞":"shā,shà","煟":"wèi","煠":"yè,zhá","煡":"jìn","煢":"qióng","煣":"róu","煤":"méi","煥":"huàn","煦":"xù","照":"zhào","煨":"wēi","煩":"fán","煪":"qiú","煫":"suì","煬":"yáng,yàng","煭":"liè","煮":"zhǔ","煯":"jiē","煰":"zào","煱":"guā","煲":"bāo","煳":"hú","煴":"yūn,yǔn","煵":"nǎn","煶":"shì","煷":"huǒ","煸":"biān","煹":"gòu","煺":"tuì","煻":"táng","煼":"chǎo","煽":"shān","煾":"ēn,yūn","煿":"bó","熀":"huǎng","熁":"xié","熂":"xì","熃":"wù","熄":"xī","熅":"yūn,yǔn","熆":"hé","熇":"hè,xiāo","熈":"xī","熉":"yún","熊":"xióng","熋":"xióng","熌":"shǎn","熍":"qióng","熎":"yào","熏":"xūn,xùn","熐":"mì","熑":"lián","熒":"yíng","熓":"wǔ","熔":"róng","熕":"gòng","熖":"yàn","熗":"qiàng","熘":"liū","熙":"xī","熚":"bì","熛":"biāo","熜":"cōng,zǒng","熝":"lù,āo","熞":"jiān","熟":"shú","熠":"yì","熡":"lóu","熢":"péng,fēng","熣":"suī,cuǐ","熤":"yì","熥":"tēng","熦":"jué","熧":"zōng","熨":"yùn,yù","熩":"hù","熪":"yí","熫":"zhì","熬":"āo,áo","熭":"wèi","熮":"liǔ","熯":"hàn,rǎn","熰":"ōu,ǒu","熱":"rè","熲":"jiǒng","熳":"màn","熴":"kūn","熵":"shāng","熶":"cuàn","熷":"zèng","熸":"jiān","熹":"xī","熺":"xī","熻":"xī","熼":"yì","熽":"xiào","熾":"chì","熿":"huáng,huǎng","燀":"chǎn,dǎn,chàn","燁":"yè","燂":"tán","燃":"rán","燄":"yàn","燅":"xún","燆":"qiāo","燇":"jùn","燈":"dēng","燉":"dùn","燊":"shēn","燋":"jiāo,qiáo,jué,zhuó","燌":"fén","燍":"sī","燎":"liáo,liǎo","燏":"yù","燐":"lín","燑":"tóng,dòng","燒":"shāo","燓":"fén","燔":"fán","燕":"yàn,yān","燖":"xún","燗":"làn","燘":"měi","燙":"tàng","燚":"yì","燛":"jiǒng","燜":"mèn","燝":"zhǔ","燞":"jiǎo","營":"yíng","燠":"yù","燡":"yì","燢":"xué","燣":"lán","燤":"tài,liè","燥":"zào","燦":"càn","燧":"suì","燨":"xī","燩":"què","燪":"zǒng","燫":"lián","燬":"huǐ","燭":"zhú","燮":"xiè","燯":"líng","燰":"wēi","燱":"yì","燲":"xié","燳":"zhào","燴":"huì","燵":"dá","燶":"nóng","燷":"lán","燸":"xū","燹":"xiǎn","燺":"hè","燻":"xūn","燼":"jìn","燽":"chóu","燾":"dào","燿":"yào","爀":"hè","爁":"làn","爂":"biāo","爃":"róng,yíng","爄":"lì,liè","爅":"mò","爆":"bào","爇":"ruò","爈":"lǜ","爉":"là,liè","爊":"āo","爋":"xūn,xùn","爌":"kuàng,huǎng","爍":"shuò","爎":"liáo,liǎo","爏":"lì","爐":"lú","爑":"jué","爒":"liáo,liǎo","爓":"yàn,xún","爔":"xī","爕":"xiè","爖":"lóng","爗":"yè","爘":"cān","爙":"rǎng","爚":"yuè","爛":"làn","爜":"cóng","爝":"jué","爞":"chóng","爟":"guàn","爠":"qú","爡":"chè","爢":"mí","爣":"tǎng","爤":"làn","爥":"zhú","爦":"lǎn,làn","爧":"líng","爨":"cuàn","爩":"yù","爪":"zhǎo,zhuǎ","爫":"zhǎo,zhuǎ","爬":"pá","爭":"zhēng","爮":"páo","爯":"chēng,chèn","爰":"yuán","爱":"ài","爲":"wéi,wèi","爳":"han","爴":"jué","爵":"jué","父":"fù,fǔ","爷":"yé","爸":"bà","爹":"diē","爺":"yé","爻":"yáo","爼":"zǔ","爽":"shuǎng","爾":"ěr","爿":"pán","牀":"chuáng","牁":"kē","牂":"zāng","牃":"dié","牄":"qiāng","牅":"yōng","牆":"qiáng","片":"piàn,piān","版":"bǎn","牉":"pàn","牊":"cháo","牋":"jiān","牌":"pái","牍":"dú","牎":"chuāng","牏":"yú","牐":"zhá","牑":"biān,miàn","牒":"dié","牓":"bǎng","牔":"bó","牕":"chuāng","牖":"yǒu","牗":"yǒu,yōng","牘":"dú","牙":"yá","牚":"chēng,chèng","牛":"niú","牜":"niú","牝":"pìn","牞":"jiū,lè","牟":"móu,mù","牠":"tā","牡":"mǔ","牢":"láo","牣":"rèn","牤":"māng","牥":"fāng","牦":"máo","牧":"mù","牨":"gāng","物":"wù","牪":"yàn","牫":"gē,qiú","牬":"bèi","牭":"sì","牮":"jiàn","牯":"gǔ","牰":"yòu,chōu","牱":"kē","牲":"shēng","牳":"mǔ","牴":"dǐ","牵":"qiān","牶":"quàn","牷":"quán","牸":"zì","特":"tè","牺":"xī","牻":"máng","牼":"kēng","牽":"qiān","牾":"wǔ","牿":"gù","犀":"xī","犁":"lí","犂":"lí","犃":"pǒu","犄":"jī","犅":"gāng","犆":"zhí,tè","犇":"bēn","犈":"quán","犉":"chún","犊":"dú","犋":"jù","犌":"jiā","犍":"jiān,qián","犎":"fēng","犏":"piān","犐":"kē","犑":"jú","犒":"kào","犓":"chú","犔":"xì","犕":"bèi","犖":"luò","犗":"jiè","犘":"má","犙":"sān","犚":"wèi","犛":"máo,lí","犜":"dūn","犝":"tóng","犞":"qiáo","犟":"jiàng","犠":"xī","犡":"lì","犢":"dú","犣":"liè","犤":"pái","犥":"piāo","犦":"bào","犧":"xī","犨":"chōu","犩":"wéi","犪":"kuí","犫":"chōu","犬":"quǎn","犭":"quǎn","犮":"quǎn,bá","犯":"fàn","犰":"qiú","犱":"jǐ","犲":"chái","犳":"zhuó,bào","犴":"hān,àn","犵":"gē","状":"zhuàng","犷":"guǎng","犸":"mǎ","犹":"yóu","犺":"kàng,gǎng","犻":"pèi,fèi","犼":"hǒu","犽":"yà","犾":"yín","犿":"huān,fān","狀":"zhuàng","狁":"yǔn","狂":"kuáng","狃":"niǔ","狄":"dí","狅":"kuáng","狆":"zhòng","狇":"mù","狈":"bèi","狉":"pī","狊":"jú","狋":"yí,quán,chí","狌":"shēng,xīng","狍":"páo","狎":"xiá","狏":"tuó,yí","狐":"hú","狑":"líng","狒":"fèi","狓":"pī","狔":"nǐ","狕":"yǎo","狖":"yòu","狗":"gǒu","狘":"xuè","狙":"jū","狚":"dàn","狛":"bó","狜":"kǔ","狝":"xiǎn","狞":"níng","狟":"huán,huān","狠":"hěn","狡":"jiǎo","狢":"hé,mò","狣":"zhào","狤":"jié","狥":"xùn","狦":"shān","狧":"tà,shì","狨":"róng","狩":"shòu","狪":"tóng,dòng","狫":"lǎo","独":"dú","狭":"xiá","狮":"shī","狯":"kuài","狰":"zhēng","狱":"yù","狲":"sūn","狳":"yú","狴":"bì","狵":"máng,dòu","狶":"xī,shǐ","狷":"juàn","狸":"lí","狹":"xiá","狺":"yín","狻":"suān","狼":"láng","狽":"bèi","狾":"zhì","狿":"yán","猀":"shā","猁":"lì","猂":"hàn","猃":"xiǎn","猄":"jīng","猅":"pái","猆":"fēi","猇":"xiāo","猈":"bài,pí","猉":"qí","猊":"ní","猋":"biāo","猌":"yìn","猍":"lái","猎":"liè","猏":"jiān,yàn","猐":"qiāng","猑":"kūn","猒":"yàn","猓":"guō","猔":"zòng","猕":"mí","猖":"chāng","猗":"yī,yǐ","猘":"zhì","猙":"zhēng","猚":"yá,wèi","猛":"měng","猜":"cāi","猝":"cù","猞":"shē","猟":"liè","猠":"null","猡":"luó","猢":"hú","猣":"zōng","猤":"guì","猥":"wěi","猦":"fēng","猧":"wō","猨":"yuán","猩":"xīng","猪":"zhū","猫":"māo,máo","猬":"wèi","猭":"chuàn,chuān","献":"xiàn","猯":"tuān,tuàn","猰":"yà,jiá,qiè","猱":"náo","猲":"xiē,hè,gé,hài","猳":"jiā","猴":"hóu","猵":"biān,piàn","猶":"yóu","猷":"yóu","猸":"méi","猹":"chá","猺":"yáo","猻":"sūn","猼":"bó,pò","猽":"míng","猾":"huá","猿":"yuán","獀":"sōu","獁":"mǎ","獂":"huán","獃":"dāi","獄":"yù","獅":"shī","獆":"háo","獇":"qiāng","獈":"yì","獉":"zhēn","獊":"cāng","獋":"háo,gāo","獌":"màn","獍":"jìng","獎":"jiǎng","獏":"mò","獐":"zhāng","獑":"chán","獒":"áo","獓":"áo","獔":"háo","獕":"suǒ","獖":"fén,fèn","獗":"jué","獘":"bì","獙":"bì","獚":"huáng","獛":"pú","獜":"lín,lìn","獝":"xù","獞":"tóng","獟":"yào,xiāo","獠":"liáo","獡":"shuò,xī","獢":"xiāo","獣":"shòu","獤":"dūn","獥":"jiào","獦":"gé,liè,xiē","獧":"juàn","獨":"dú","獩":"huì","獪":"kuài","獫":"xiǎn","獬":"xiè","獭":"tǎ","獮":"xiǎn","獯":"xūn","獰":"níng","獱":"biān,piàn","獲":"huò","獳":"nòu,rú","獴":"méng","獵":"liè","獶":"náo,nǎo,yōu","獷":"guǎng","獸":"shòu","獹":"lú","獺":"tǎ","獻":"xiàn","獼":"mí","獽":"ráng","獾":"huān","獿":"náo,yōu","玀":"luó","玁":"xiǎn","玂":"qí","玃":"jué","玄":"xuán","玅":"miào","玆":"zī","率":"lǜ,shuài","玈":"lú","玉":"yù","玊":"sù","王":"wáng,wàng","玌":"qiú","玍":"gǎ","玎":"dīng","玏":"lè","玐":"bā","玑":"jī","玒":"hóng","玓":"dì","玔":"chuàn","玕":"gān","玖":"jiǔ","玗":"yú","玘":"qǐ","玙":"yú","玚":"chàng,yáng","玛":"mǎ","玜":"hóng","玝":"wǔ","玞":"fū","玟":"mín,wén","玠":"jiè","玡":"yà","玢":"bīn,fēn","玣":"biàn","玤":"bàng","玥":"yuè","玦":"jué","玧":"mén,yǔn","玨":"jué","玩":"wán","玪":"jiān,qián","玫":"méi","玬":"dǎn","玭":"pín","玮":"wěi","环":"huán","现":"xiàn","玱":"qiāng,cāng","玲":"líng","玳":"dài","玴":"yì","玵":"án,gān","玶":"píng","玷":"diàn","玸":"fú","玹":"xuán,xián","玺":"xǐ","玻":"bō","玼":"cī,cǐ","玽":"gǒu","玾":"jiǎ","玿":"sháo","珀":"pò","珁":"cí","珂":"kē","珃":"rǎn","珄":"shēng","珅":"shēn","珆":"yí,tāi","珇":"zǔ,jù","珈":"jiā","珉":"mín","珊":"shān","珋":"liǔ","珌":"bì","珍":"zhēn","珎":"zhēn","珏":"jué","珐":"fà","珑":"lóng","珒":"jīn","珓":"jiào","珔":"jiàn","珕":"lì","珖":"guāng","珗":"xiān","珘":"zhōu","珙":"gǒng","珚":"yān","珛":"xiù","珜":"yáng","珝":"xǔ","珞":"luò","珟":"sù","珠":"zhū","珡":"qín","珢":"yín,kèn","珣":"xún","珤":"bǎo","珥":"ěr","珦":"xiàng","珧":"yáo","珨":"xiá","珩":"héng","珪":"guī","珫":"chōng","珬":"xù","班":"bān","珮":"pèi","珯":"lǎo","珰":"dāng","珱":"yīng","珲":"hún,huī","珳":"wén","珴":"é","珵":"chéng","珶":"dì,tí","珷":"wǔ","珸":"wú","珹":"chéng","珺":"jùn","珻":"méi","珼":"bèi","珽":"tǐng","現":"xiàn","珿":"chù","琀":"hán","琁":"xuán,qióng","琂":"yán","球":"qiú","琄":"xuàn","琅":"láng","理":"lǐ","琇":"xiù","琈":"fú,fū","琉":"liú","琊":"yá","琋":"xī","琌":"líng","琍":"lí","琎":"jīn","琏":"liǎn","琐":"suǒ","琑":"suǒ","琒":"fēng","琓":"wán","琔":"diàn","琕":"pín,bǐng","琖":"zhǎn","琗":"cuì,sè","琘":"mín","琙":"yù","琚":"jū","琛":"chēn","琜":"lái","琝":"mín","琞":"shèng","琟":"wéi,yù","琠":"tiǎn,tiàn","琡":"shū","琢":"zhuó,zuó","琣":"běng,pěi","琤":"chēng","琥":"hǔ","琦":"qí","琧":"è","琨":"kūn","琩":"chāng","琪":"qí","琫":"běng","琬":"wǎn","琭":"lù","琮":"cóng","琯":"guǎn","琰":"yǎn","琱":"diāo","琲":"bèi","琳":"lín","琴":"qín","琵":"pí","琶":"pá","琷":"què","琸":"zhuó","琹":"qín","琺":"fà","琻":"jīn","琼":"qióng","琽":"dǔ","琾":"jiè","琿":"hún,huī","瑀":"yǔ","瑁":"mào","瑂":"méi","瑃":"chūn","瑄":"xuān","瑅":"tí","瑆":"xīng","瑇":"dài","瑈":"róu","瑉":"mín","瑊":"jiān","瑋":"wěi","瑌":"ruǎn","瑍":"huàn","瑎":"xié,jiē","瑏":"chuān","瑐":"jiǎn","瑑":"zhuàn","瑒":"chàng,yáng","瑓":"liàn","瑔":"quán","瑕":"xiá","瑖":"duàn","瑗":"yuàn","瑘":"yé","瑙":"nǎo","瑚":"hú","瑛":"yīng","瑜":"yú","瑝":"huáng","瑞":"ruì","瑟":"sè","瑠":"liú","瑡":"shī","瑢":"róng","瑣":"suǒ","瑤":"yáo","瑥":"wēn","瑦":"wǔ","瑧":"zhēn","瑨":"jìn","瑩":"yíng","瑪":"mǎ","瑫":"tāo","瑬":"liú","瑭":"táng","瑮":"lì","瑯":"láng","瑰":"guī","瑱":"tiàn,tián,zhèn","瑲":"qiāng,cāng","瑳":"cuō","瑴":"jué","瑵":"zhǎo","瑶":"yáo","瑷":"ài","瑸":"bīn,pián","瑹":"tú,shū","瑺":"cháng","瑻":"kūn","瑼":"zhuān","瑽":"cōng","瑾":"jǐn","瑿":"yī","璀":"cuǐ","璁":"cōng","璂":"qí","璃":"lí","璄":"jǐng","璅":"zǎo,suǒ","璆":"qiú","璇":"xuán","璈":"áo","璉":"liǎn","璊":"mén","璋":"zhāng","璌":"yín","璍":"yè","璎":"yīng","璏":"zhì","璐":"lù","璑":"wú","璒":"dēng","璓":"xiù","璔":"zēng","璕":"xún","璖":"qú","璗":"dàng","璘":"lín","璙":"liáo","璚":"qióng,jué","璛":"sù","璜":"huáng","璝":"guī","璞":"pú","璟":"jǐng","璠":"fán","璡":"jīn","璢":"liú","璣":"jī","璤":"huì","璥":"jǐng","璦":"ài","璧":"bì","璨":"càn","璩":"qú","璪":"zǎo","璫":"dāng","璬":"jiǎo","璭":"guǎn","璮":"tǎn","璯":"huì,kuài","環":"huán","璱":"sè","璲":"suì","璳":"tián","璴":"chǔ","璵":"yú","璶":"jìn","璷":"lú,fū","璸":"bīn,pián","璹":"shú","璺":"wèn","璻":"zuǐ","璼":"lán","璽":"xǐ","璾":"jì,zī","璿":"xuán","瓀":"ruǎn","瓁":"wò","瓂":"gài","瓃":"léi","瓄":"dú","瓅":"lì","瓆":"zhì","瓇":"róu","瓈":"lí","瓉":"zàn","瓊":"qióng","瓋":"tì","瓌":"guī","瓍":"suí","瓎":"là","瓏":"lóng","瓐":"lú","瓑":"lì","瓒":"zàn","瓓":"làn","瓔":"yīng","瓕":"mí,xǐ","瓖":"xiāng","瓗":"qióng,wěi,wèi","瓘":"guàn","瓙":"dào","瓚":"zàn","瓛":"huán,yè,yà","瓜":"guā","瓝":"bó","瓞":"dié","瓟":"bó,páo","瓠":"hù","瓡":"zhí,hú","瓢":"piáo","瓣":"bàn","瓤":"ráng","瓥":"lì","瓦":"wǎ,wà","瓧":"null","瓨":"xiáng,hóng","瓩":"null","瓪":"bǎn","瓫":"pén","瓬":"fǎng","瓭":"dǎn","瓮":"wèng","瓯":"ōu","瓰":"null","瓱":"null","瓲":"null","瓳":"hú","瓴":"líng","瓵":"yí","瓶":"píng","瓷":"cí","瓸":"bǎi,wǎ","瓹":"juàn,juān","瓺":"cháng","瓻":"chī","瓼":"null","瓽":"dàng","瓾":"wā","瓿":"bù","甀":"zhuì","甁":"píng","甂":"biān","甃":"zhòu","甄":"zhēn","甅":"null","甆":"cí","甇":"yīng","甈":"qì","甉":"xián","甊":"lǒu","甋":"dì","甌":"ōu","甍":"méng","甎":"zhuān","甏":"bèng","甐":"lìn","甑":"zèng","甒":"wǔ","甓":"pì","甔":"dān","甕":"wèng","甖":"yīng","甗":"yǎn","甘":"gān","甙":"dài","甚":"shèn,shén","甛":"tián","甜":"tián","甝":"hán","甞":"cháng","生":"shēng","甠":"qíng","甡":"shēn","產":"chǎn","産":"chǎn","甤":"ruí","甥":"shēng","甦":"sū","甧":"shēn","用":"yòng","甩":"shuǎi","甪":"lù","甫":"fǔ","甬":"yǒng","甭":"béng","甮":"béng","甯":"níng,nìng","田":"tián","由":"yóu","甲":"jiǎ","申":"shēn","甴":"yóu,zhá","电":"diàn","甶":"fú","男":"nán","甸":"diàn,tián,shèng","甹":"pīng","町":"tǐng,dīng","画":"huà","甼":"tǐng,dīng","甽":"zhèn","甾":"zāi,zī","甿":"méng","畀":"bì","畁":"bì,qí","畂":"mǔ","畃":"xún","畄":"liú","畅":"chàng","畆":"mǔ","畇":"yún","畈":"fàn","畉":"fú","畊":"gēng","畋":"tián","界":"jiè","畍":"jiè","畎":"quǎn","畏":"wèi","畐":"fú,bì","畑":"tián","畒":"mǔ","畓":"duō","畔":"pàn","畕":"jiāng","畖":"wā","畗":"dá,fú","畘":"nán","留":"liú","畚":"běn","畛":"zhěn","畜":"chù,xù","畝":"mǔ","畞":"mǔ","畟":"cè,jì","畠":"zāi,zī","畡":"gāi","畢":"bì","畣":"dá","畤":"zhì,chóu,shì","略":"lüè","畦":"qí","畧":"lüè","畨":"fān,pān","畩":"yī","番":"fān,pān","畫":"huà","畬":"shē,yú","畭":"shē","畮":"mǔ","畯":"jùn","異":"yì","畱":"liú","畲":"shē","畳":"dié","畴":"chóu","畵":"huà","當":"dāng,dàng,dǎng","畷":"zhuì","畸":"jī","畹":"wǎn","畺":"jiāng,jiàng","畻":"chéng","畼":"chàng","畽":"tuǎn","畾":"léi","畿":"jī","疀":"chā","疁":"liú","疂":"dié","疃":"tuǎn","疄":"lín,lìn","疅":"jiāng","疆":"jiāng,qiáng","疇":"chóu","疈":"pì","疉":"dié","疊":"dié","疋":"pǐ,yǎ,shū","疌":"jié,qiè","疍":"dàn","疎":"shū","疏":"shū","疐":"zhì,dì","疑":"yí,nǐ","疒":"nè","疓":"nǎi","疔":"dīng","疕":"bǐ","疖":"jiē","疗":"liáo","疘":"gāng","疙":"gē,yì","疚":"jiù","疛":"zhǒu","疜":"xià","疝":"shàn","疞":"xū","疟":"nüè,yào","疠":"lì,lài","疡":"yáng","疢":"chèn","疣":"yóu","疤":"bā","疥":"jiè","疦":"jué,xuè","疧":"qí","疨":"yǎ,xiā","疩":"cuì","疪":"bì","疫":"yì","疬":"lì","疭":"zòng","疮":"chuāng","疯":"fēng","疰":"zhù","疱":"pào","疲":"pí","疳":"gān","疴":"kē","疵":"cī","疶":"xuē","疷":"zhī","疸":"dǎn","疹":"zhěn","疺":"fá,biǎn","疻":"zhǐ","疼":"téng","疽":"jū","疾":"jí","疿":"fèi,féi","痀":"gōu","痁":"shān,diàn","痂":"jiā","痃":"xuán","痄":"zhà","病":"bìng","痆":"niè","症":"zhèng,zhēng","痈":"yōng","痉":"jìng","痊":"quán","痋":"téng,chóng","痌":"tōng,tóng","痍":"yí","痎":"jiē","痏":"wěi,yòu,yù","痐":"huí","痑":"tān,shǐ","痒":"yǎng","痓":"zhì","痔":"zhì","痕":"hén","痖":"yǎ","痗":"mèi","痘":"dòu","痙":"jìng","痚":"xiāo","痛":"tòng","痜":"tū","痝":"máng","痞":"pǐ","痟":"xiāo","痠":"suān","痡":"pū,pù","痢":"lì","痣":"zhì","痤":"cuó","痥":"duó","痦":"wù","痧":"shā","痨":"láo","痩":"shòu","痪":"huàn","痫":"xián","痬":"yì","痭":"bēng,péng","痮":"zhàng","痯":"guǎn","痰":"tán","痱":"fèi,féi","痲":"má","痳":"má,lìn","痴":"chī","痵":"jì","痶":"tiǎn,diàn","痷":"ān,yè,è","痸":"chì","痹":"bì","痺":"bì","痻":"mín","痼":"gù","痽":"duī","痾":"kē,ē","痿":"wěi","瘀":"yū","瘁":"cuì","瘂":"yǎ","瘃":"zhú","瘄":"cù","瘅":"dàn,dān","瘆":"shèn","瘇":"zhǒng","瘈":"zhì,chì","瘉":"yù","瘊":"hóu","瘋":"fēng","瘌":"là","瘍":"yáng","瘎":"chén","瘏":"tú","瘐":"yǔ","瘑":"guō","瘒":"wén","瘓":"huàn","瘔":"kù","瘕":"jiǎ,xiá,xiā","瘖":"yīn","瘗":"yì","瘘":"lòu","瘙":"sào","瘚":"jué","瘛":"chì","瘜":"xī","瘝":"guān","瘞":"yì","瘟":"wēn","瘠":"jí","瘡":"chuāng","瘢":"bān","瘣":"huì,lěi","瘤":"liú","瘥":"chài,cuó","瘦":"shòu","瘧":"nüè,yào","瘨":"diān,chēn","瘩":"dá,da","瘪":"biē,biě","瘫":"tān","瘬":"zhàng","瘭":"biāo","瘮":"shèn","瘯":"cù","瘰":"luǒ","瘱":"yì","瘲":"zòng","瘳":"chōu","瘴":"zhàng","瘵":"zhài","瘶":"sòu","瘷":"sè","瘸":"qué","瘹":"diào","瘺":"lòu","瘻":"lòu","瘼":"mò","瘽":"qín","瘾":"yǐn","瘿":"yǐng","癀":"huáng","癁":"fú","療":"liáo","癃":"lóng","癄":"qiáo,jiào","癅":"liú","癆":"láo","癇":"xián","癈":"fèi","癉":"dàn,dān","癊":"yìn","癋":"hè","癌":"ái","癍":"bān","癎":"xián","癏":"guān","癐":"guì,wēi","癑":"nòng,nóng","癒":"yù","癓":"wēi","癔":"yì","癕":"yōng","癖":"pǐ","癗":"lěi","癘":"lì,lài","癙":"shǔ","癚":"dàn","癛":"lǐn","癜":"diàn","癝":"lǐn","癞":"lài","癟":"biē,biě","癠":"jì","癡":"chī","癢":"yǎng","癣":"xuǎn","癤":"jiē","癥":"zhēng","癦":"mèng","癧":"lì","癨":"huò","癩":"lài","癪":"jī","癫":"diān","癬":"xuǎn","癭":"yǐng","癮":"yǐn","癯":"qú","癰":"yōng","癱":"tān","癲":"diān","癳":"luǒ","癴":"luán","癵":"luán","癶":"bō","癷":"bō,bǒ","癸":"guǐ","癹":"bá","発":"fā","登":"dēng","發":"fā","白":"bái","百":"bǎi","癿":"qié","皀":"jí,bī","皁":"zào","皂":"zào","皃":"mào","的":"de,dí,dì","皅":"pā,bà","皆":"jiē","皇":"huáng","皈":"guī","皉":"cǐ","皊":"líng","皋":"gāo,háo","皌":"mò","皍":"jí","皎":"jiǎo","皏":"pěng","皐":"gāo,yáo","皑":"ái","皒":"é","皓":"hào","皔":"hàn","皕":"bì","皖":"wǎn","皗":"chóu","皘":"qiàn","皙":"xī","皚":"ái","皛":"xiǎo","皜":"hào","皝":"huàng","皞":"hào","皟":"zé","皠":"cuǐ","皡":"hào","皢":"xiǎo","皣":"yè","皤":"pó","皥":"hào","皦":"jiǎo","皧":"ài","皨":"xīng","皩":"huàng","皪":"lì,luò,bō","皫":"piǎo","皬":"hé","皭":"jiào","皮":"pí","皯":"gǎn","皰":"pào","皱":"zhòu","皲":"jūn","皳":"qiú","皴":"cūn","皵":"què","皶":"zhā","皷":"gǔ","皸":"jūn","皹":"jūn","皺":"zhòu","皻":"zhā,cǔ","皼":"gǔ","皽":"zhāo,zhǎn,dǎn","皾":"dú","皿":"mǐn","盀":"qǐ","盁":"yíng","盂":"yú","盃":"bēi","盄":"diào","盅":"zhōng","盆":"pén","盇":"hé","盈":"yíng","盉":"hé","益":"yì","盋":"bō","盌":"wǎn","盍":"hé","盎":"àng","盏":"zhǎn","盐":"yán","监":"jiān,jiàn","盒":"hé","盓":"yū","盔":"kuī","盕":"fàn","盖":"gài,gě,hé","盗":"dào","盘":"pán","盙":"fǔ","盚":"qiú","盛":"shèng,chéng","盜":"dào","盝":"lù","盞":"zhǎn","盟":"méng","盠":"lí","盡":"jìn","盢":"xù","監":"jiān,jiàn","盤":"pán","盥":"guàn","盦":"ān","盧":"lú","盨":"xǔ","盩":"zhōu,chóu","盪":"dàng","盫":"ān","盬":"gǔ","盭":"lì","目":"mù","盯":"dīng","盰":"gàn","盱":"xū","盲":"máng","盳":"máng,wàng","直":"zhí","盵":"qì","盶":"yuǎn","盷":"xián,tián","相":"xiāng,xiàng","盹":"dǔn","盺":"xīn","盻":"xì,pǎn","盼":"pàn","盽":"fēng","盾":"dùn","盿":"mín","眀":"míng","省":"shěng,xǐng","眂":"shì","眃":"yún,hùn","眄":"miǎn","眅":"pān","眆":"fǎng","眇":"miǎo","眈":"dān","眉":"méi","眊":"mào","看":"kàn,kān","県":"xiàn","眍":"kōu","眎":"shì","眏":"yāng,yǎng,yìng","眐":"zhēng","眑":"yǎo,āo,ǎo","眒":"shēn","眓":"huò","眔":"dà","眕":"zhěn","眖":"kuàng","眗":"jū,xū,kōu","眘":"shèn","眙":"yí,chì","眚":"shěng","眛":"mèi","眜":"mò,miè","眝":"zhù","眞":"zhēn","真":"zhēn","眠":"mián","眡":"shì","眢":"yuān","眣":"dié,tì","眤":"nì","眥":"zì","眦":"zì","眧":"chǎo","眨":"zhǎ","眩":"xuàn","眪":"bǐng,fǎng","眫":"pàng,pán","眬":"lóng","眭":"guì,suī","眮":"tóng","眯":"mī,mí","眰":"dié,zhì","眱":"dì","眲":"nè","眳":"míng","眴":"xuàn,shùn,xún","眵":"chī","眶":"kuàng","眷":"juàn","眸":"móu","眹":"zhèn","眺":"tiào","眻":"yáng","眼":"yǎn","眽":"mò","眾":"zhòng","眿":"mò","着":"zhuó,zháo,zhāo,zhe","睁":"zhēng","睂":"méi","睃":"suō","睄":"qiáo,shào,xiāo","睅":"hàn","睆":"huǎn","睇":"dì","睈":"chěng","睉":"cuó,zhuài","睊":"juàn","睋":"é","睌":"miǎn","睍":"xiàn","睎":"xī","睏":"kùn","睐":"lài","睑":"jiǎn","睒":"shǎn","睓":"tiǎn","睔":"gùn","睕":"wān","睖":"lèng","睗":"shì","睘":"qióng","睙":"lì","睚":"yá","睛":"jīng","睜":"zhēng","睝":"lí","睞":"lài","睟":"suì,zuì","睠":"juàn","睡":"shuì","睢":"huī,suī","督":"dū","睤":"bì","睥":"bì,pì","睦":"mù","睧":"hūn","睨":"nì","睩":"lù","睪":"yì,zé,gāo","睫":"jié","睬":"cǎi","睭":"zhǒu","睮":"yú","睯":"hūn","睰":"mà","睱":"xià","睲":"xǐng,xìng","睳":"huī","睴":"hùn","睵":"zāi","睶":"chǔn","睷":"jiān","睸":"mèi","睹":"dǔ","睺":"hóu","睻":"xuān","睼":"tí","睽":"kuí","睾":"gāo","睿":"ruì","瞀":"mào","瞁":"xù","瞂":"fá","瞃":"wò","瞄":"miáo","瞅":"chǒu","瞆":"guì,wèi,kuì","瞇":"mī,mí","瞈":"wěng","瞉":"kòu,jì","瞊":"dàng","瞋":"chēn","瞌":"kē","瞍":"sǒu","瞎":"xiā","瞏":"qióng,huán","瞐":"mò","瞑":"míng","瞒":"mán,mén","瞓":"fèn","瞔":"zé","瞕":"zhàng","瞖":"yì","瞗":"diāo,dōu","瞘":"kōu","瞙":"mò","瞚":"shùn","瞛":"cōng","瞜":"lóu,lǘ,lou","瞝":"chī","瞞":"mán,mén","瞟":"piǎo","瞠":"chēng","瞡":"guī","瞢":"méng,měng","瞣":"wàn","瞤":"rún,shùn","瞥":"piē","瞦":"xī","瞧":"qiáo","瞨":"pú","瞩":"zhǔ","瞪":"dèng","瞫":"shěn","瞬":"shùn","瞭":"liǎo,liào","瞮":"chè","瞯":"xián,jiàn","瞰":"kàn","瞱":"yè","瞲":"xuè","瞳":"tóng","瞴":"wǔ,mí","瞵":"lín","瞶":"guì,kuì","瞷":"jiàn","瞸":"yè","瞹":"ài","瞺":"huì","瞻":"zhān","瞼":"jiǎn","瞽":"gǔ","瞾":"zhào","瞿":"qú,jù","矀":"wéi","矁":"chǒu","矂":"sào","矃":"nǐng,chēng","矄":"xūn","矅":"yào","矆":"huò,yuè","矇":"mēng","矈":"mián","矉":"pín","矊":"mián","矋":"lěi","矌":"kuàng,guō","矍":"jué","矎":"xuān","矏":"mián","矐":"huò","矑":"lú","矒":"méng,měng","矓":"lóng","矔":"guàn,quán","矕":"mǎn,mán","矖":"xǐ","矗":"chù","矘":"tǎng","矙":"kàn","矚":"zhǔ","矛":"máo","矜":"jīn,qín,guān","矝":"jīn,qín,guān","矞":"yù,xù,jué","矟":"shuò","矠":"zé","矡":"jué","矢":"shǐ","矣":"yǐ","矤":"shěn","知":"zhī,zhì","矦":"hóu,hòu","矧":"shěn","矨":"yǐng","矩":"jǔ","矪":"zhōu","矫":"jiǎo,jiáo","矬":"cuó","短":"duǎn","矮":"ǎi","矯":"jiǎo,jiáo","矰":"zēng","矱":"yuē","矲":"bà","石":"shí,dàn","矴":"dìng","矵":"qì","矶":"jī","矷":"zǐ","矸":"gān","矹":"wù","矺":"zhé","矻":"kū","矼":"gāng,qiāng,kòng","矽":"xī","矾":"fán","矿":"kuàng","砀":"dàng","码":"mǎ","砂":"shā","砃":"dān","砄":"jué","砅":"lì","砆":"fū","砇":"mín","砈":"è","砉":"xū,huā","砊":"kāng","砋":"zhǐ","砌":"qì,qiè","砍":"kǎn","砎":"jiè","砏":"pīn,bīn,fēn","砐":"è","砑":"yà","砒":"pī","砓":"zhé","研":"yán,yàn","砕":"suì","砖":"zhuān","砗":"chē","砘":"dùn","砙":"wǎ","砚":"yàn","砛":"jīn","砜":"fēng","砝":"fǎ","砞":"mò","砟":"zhǎ","砠":"jū","砡":"yù","砢":"kē,luǒ","砣":"tuó","砤":"tuó","砥":"dǐ","砦":"zhài","砧":"zhēn","砨":"ě","砩":"fú,fèi","砪":"mǔ","砫":"zhù,zhǔ","砬":"lì,lā,lá","砭":"biān","砮":"nǔ","砯":"pīng","砰":"pēng","砱":"líng","砲":"pào","砳":"lè","破":"pò","砵":"bō","砶":"pò","砷":"shēn","砸":"zá","砹":"ài","砺":"lì","砻":"lóng","砼":"tóng","砽":"yòng","砾":"lì","砿":"kuàng","础":"chǔ","硁":"kēng","硂":"quán","硃":"zhū","硄":"kuāng,guāng","硅":"guī","硆":"è","硇":"náo","硈":"qià","硉":"lù","硊":"wěi,guì","硋":"ài","硌":"luò,gè","硍":"kèn,xiàn,gǔn,yǐn","硎":"xíng","硏":"yán,yàn","硐":"dòng","硑":"pēng,píng","硒":"xī","硓":"lǎo","硔":"hóng","硕":"shuò,shí","硖":"xiá","硗":"qiāo","硘":"qíng","硙":"wéi,wèi","硚":"qiáo","硛":"null","硜":"kēng","硝":"xiāo","硞":"què,kè,kù","硟":"chàn","硠":"láng","硡":"hōng","硢":"yù","硣":"xiāo","硤":"xiá","硥":"mǎng,bàng","硦":"luò,lòng","硧":"yǒng,tóng","硨":"chē","硩":"chè","硪":"wò","硫":"liú","硬":"yìng","硭":"máng","确":"què","硯":"yàn","硰":"shā","硱":"kǔn","硲":"yù","硳":"null","硴":"huā","硵":"lǔ","硶":"chěn","硷":"jiǎn","硸":"nüè","硹":"sōng","硺":"zhuó","硻":"kēng,kěng","硼":"péng","硽":"yān,yǎn","硾":"zhuì,chuí,duǒ","硿":"kōng","碀":"chēng","碁":"qí","碂":"zòng,cóng","碃":"qìng","碄":"lín","碅":"jūn","碆":"bō","碇":"dìng","碈":"mín","碉":"diāo","碊":"jiān,zhàn","碋":"hè","碌":"lù,liù","碍":"ài","碎":"suì","碏":"què,xī","碐":"léng","碑":"bēi","碒":"yín","碓":"duì","碔":"wǔ","碕":"qí","碖":"lún,lǔn,lùn","碗":"wǎn","碘":"diǎn","碙":"náo,gāng","碚":"bèi","碛":"qì","碜":"chěn","碝":"ruǎn","碞":"yán","碟":"dié","碠":"dìng","碡":"zhóu","碢":"tuó","碣":"jié,yà","碤":"yīng","碥":"biǎn","碦":"kè","碧":"bì","碨":"wěi,wèi","碩":"shuò,shí","碪":"zhēn","碫":"duàn","碬":"xiá","碭":"dàng","碮":"tí,dī","碯":"nǎo","碰":"pèng","碱":"jiǎn","碲":"dì","碳":"tàn","碴":"chá,chā","碵":"tián","碶":"qì","碷":"dùn","碸":"fēng","碹":"xuàn","確":"què","碻":"què,qiāo","碼":"mǎ","碽":"gōng","碾":"niǎn","碿":"sù,xiè","磀":"é","磁":"cí","磂":"liú,liù","磃":"sī,tí","磄":"táng","磅":"bàng,páng","磆":"huá,kě,gū","磇":"pī","磈":"kuǐ,wěi","磉":"sǎng","磊":"lěi","磋":"cuō","磌":"tián","磍":"xiá,qià,yà","磎":"xī","磏":"lián,qiān","磐":"pán","磑":"ái,wèi","磒":"yǔn","磓":"duī","磔":"zhé","磕":"kē","磖":"lá,lā","磗":"zhuān","磘":"yáo","磙":"gǔn","磚":"zhuān","磛":"chán","磜":"qì","磝":"áo,qiāo","磞":"pēng,pèng","磟":"liù","磠":"lǔ","磡":"kàn","磢":"chuǎng","磣":"chěn","磤":"yīn,yǐn","磥":"lěi,léi","磦":"biāo","磧":"qì","磨":"mó,mò","磩":"qì,zhú","磪":"cuī","磫":"zōng","磬":"qìng","磭":"chuò","磮":"lún","磯":"jī","磰":"shàn","磱":"láo,luò","磲":"qú","磳":"zēng","磴":"dèng","磵":"jiàn","磶":"xì","磷":"lín","磸":"dìng","磹":"diàn","磺":"huáng","磻":"pán,bō","磼":"jí,shé","磽":"qiāo","磾":"dī","磿":"lì","礀":"jiàn","礁":"jiāo","礂":"xī","礃":"zhǎng","礄":"qiáo","礅":"dūn","礆":"jiǎn","礇":"yù","礈":"zhuì","礉":"hé,qiāo,qiào","礊":"kè,huò","礋":"zé","礌":"léi,lěi","礍":"jié","礎":"chǔ","礏":"yè","礐":"què,hú","礑":"dàng","礒":"yǐ","礓":"jiāng","礔":"pī","礕":"pī","礖":"yù","礗":"pīn","礘":"è,qì","礙":"ài","礚":"kē","礛":"jiān","礜":"yù","礝":"ruǎn","礞":"méng","礟":"pào","礠":"cí","礡":"bō","礢":"yǎng","礣":"miè","礤":"cǎ","礥":"xián,xín","礦":"kuàng","礧":"léi,lěi,lèi","礨":"lěi","礩":"zhì","礪":"lì","礫":"lì","礬":"fán","礭":"què","礮":"pào","礯":"yīng","礰":"lì","礱":"lóng","礲":"lóng","礳":"mò","礴":"bó","礵":"shuāng","礶":"guàn","礷":"jiān","礸":"cǎ","礹":"yán,yǎn","示":"shì","礻":"shì","礼":"lǐ","礽":"réng","社":"shè","礿":"yuè","祀":"sì","祁":"qí","祂":"tā","祃":"mà","祄":"xiè","祅":"yāo","祆":"xiān","祇":"zhǐ,qí","祈":"qí","祉":"zhǐ","祊":"bēng,fāng","祋":"duì","祌":"zhòng","祍":"rèn","祎":"yī","祏":"shí","祐":"yòu","祑":"zhì","祒":"tiáo","祓":"fú","祔":"fù","祕":"mì,bì","祖":"zǔ","祗":"zhī","祘":"suàn","祙":"mèi","祚":"zuò","祛":"qū","祜":"hù","祝":"zhù","神":"shén","祟":"suì","祠":"cí","祡":"chái","祢":"mí","祣":"lǚ","祤":"yǔ","祥":"xiáng","祦":"wú","祧":"tiāo","票":"piào,piāo","祩":"zhù","祪":"guǐ","祫":"xiá","祬":"zhī","祭":"jì,zhài","祮":"gào","祯":"zhēn","祰":"gào","祱":"shuì,lèi","祲":"jìn","祳":"shèn","祴":"gāi","祵":"kǔn","祶":"dì","祷":"dǎo","祸":"huò","祹":"táo","祺":"qí","祻":"gù","祼":"guàn","祽":"zuì","祾":"líng","祿":"lù","禀":"bǐng","禁":"jīn,jìn","禂":"dǎo","禃":"zhí","禄":"lù","禅":"chán,shàn","禆":"bì,pí","禇":"chǔ","禈":"huī","禉":"yǒu","禊":"xì","禋":"yīn","禌":"zī","禍":"huò","禎":"zhēn","福":"fú","禐":"yuàn","禑":"xú","禒":"xiǎn","禓":"shāng,yáng","禔":"tí,zhǐ","禕":"yī","禖":"méi","禗":"sī","禘":"dì","禙":"bèi","禚":"zhuó","禛":"zhēn","禜":"yíng","禝":"jì","禞":"gào","禟":"táng","禠":"sī","禡":"mà","禢":"tà","禣":"fù","禤":"xuān","禥":"qí","禦":"yù","禧":"xǐ","禨":"jī,jì","禩":"sì","禪":"shàn,chán","禫":"dàn","禬":"guì","禭":"suì","禮":"lǐ","禯":"nóng","禰":"mí","禱":"dǎo","禲":"lì","禳":"ráng","禴":"yuè","禵":"tí","禶":"zàn","禷":"lèi","禸":"róu","禹":"yǔ","禺":"yú,yù,ǒu","离":"lí","禼":"xiè","禽":"qín","禾":"hé","禿":"tū","秀":"xiù","私":"sī","秂":"rén","秃":"tū","秄":"zǐ,zì","秅":"chá,ná","秆":"gǎn","秇":"yì,zhí","秈":"xiān","秉":"bǐng","秊":"nián","秋":"qiū","秌":"qiū","种":"zhǒng,zhòng,chóng","秎":"fèn","秏":"hào,mào","秐":"yún","科":"kē","秒":"miǎo","秓":"zhī","秔":"jīng","秕":"bǐ","秖":"zhǐ","秗":"yù","秘":"mì,bì","秙":"kù,kū","秚":"bàn","秛":"pī","秜":"ní,nì","秝":"lì","秞":"yóu","租":"zū","秠":"pī","秡":"bó","秢":"líng","秣":"mò","秤":"chèng","秥":"nián","秦":"qín","秧":"yāng","秨":"zuó","秩":"zhì","秪":"dī","秫":"shú","秬":"jù","秭":"zǐ","秮":"huó,kuò","积":"jī","称":"chēng,chèn,chèng","秱":"tóng","秲":"shì,zhì","秳":"huó,kuò","秴":"huō","秵":"yīn","秶":"zī","秷":"zhì","秸":"jiē","秹":"rěn","秺":"dù","移":"yí","秼":"zhū","秽":"huì","秾":"nóng","秿":"fù,pū","稀":"xī","稁":"gǎo","稂":"láng","稃":"fū","稄":"xùn,zè","稅":"shuì","稆":"lǚ","稇":"kǔn","稈":"gǎn","稉":"jīng","稊":"tí","程":"chéng","稌":"tú,shǔ","稍":"shāo,shào","税":"shuì","稏":"yà","稐":"lǔn","稑":"lù","稒":"gū","稓":"zuó","稔":"rěn","稕":"zhùn,zhǔn","稖":"bàng","稗":"bài","稘":"jī,qí","稙":"zhī","稚":"zhì","稛":"kǔn","稜":"léng,lēng,líng","稝":"péng","稞":"kē","稟":"bǐng","稠":"chóu","稡":"zuì,zú,sū","稢":"yù","稣":"sū","稤":"lüè","稥":"xiāng","稦":"yī","稧":"xì,qiè","稨":"biǎn","稩":"jì","稪":"fú","稫":"pì,bì","稬":"nuò","稭":"jiē","種":"zhǒng,zhòng","稯":"zōng,zǒng","稰":"xǔ,xū","稱":"chēng,chèn,chèng","稲":"dào","稳":"wěn","稴":"xián,jiān,liàn","稵":"zī,jiū","稶":"yù","稷":"jì","稸":"xù","稹":"zhěn","稺":"zhì","稻":"dào","稼":"jià","稽":"jī,qǐ","稾":"gǎo","稿":"gǎo","穀":"gǔ","穁":"róng","穂":"suì","穃":"ròng","穄":"jì","穅":"kāng","穆":"mù","穇":"cǎn,shān,cēn","穈":"mén,méi","穉":"zhì","穊":"jì","穋":"lù","穌":"sū","積":"jī","穎":"yǐng","穏":"wěn","穐":"qiū","穑":"sè","穒":"null","穓":"yì","穔":"huáng","穕":"qiè","穖":"jǐ,jì","穗":"suì","穘":"xiāo,rào","穙":"pú","穚":"jiāo","穛":"zhuō,bó","穜":"tóng,zhǒng","穝":"zuō","穞":"lǔ","穟":"suì","穠":"nóng","穡":"sè","穢":"huì","穣":"ráng","穤":"nuò","穥":"yǔ","穦":"pīn","穧":"jì","穨":"tuí","穩":"wěn","穪":"chēng,chèn,chèng","穫":"huò","穬":"kuàng","穭":"lǚ","穮":"biāo,pāo","穯":"sè","穰":"ráng","穱":"zhuō,jué","穲":"lí","穳":"cuán,zàn","穴":"xué","穵":"wā","究":"jiū","穷":"qióng","穸":"xī","穹":"qióng","空":"kōng,kòng,kǒng","穻":"yū,yǔ","穼":"shēn","穽":"jǐng","穾":"yào","穿":"chuān","窀":"zhūn","突":"tū","窂":"láo","窃":"qiè","窄":"zhǎi","窅":"yǎo","窆":"biǎn","窇":"báo","窈":"yǎo","窉":"bìng","窊":"wā","窋":"zhú,kū","窌":"jiào,liáo,liù","窍":"qiào","窎":"diào","窏":"wū","窐":"wā,guī","窑":"yáo","窒":"zhì","窓":"chuāng","窔":"yào","窕":"tiǎo,yáo","窖":"jiào","窗":"chuāng","窘":"jiǒng","窙":"xiāo","窚":"chéng","窛":"kòu","窜":"cuàn","窝":"wō","窞":"dàn","窟":"kū","窠":"kē","窡":"zhuó","窢":"huò","窣":"sū","窤":"guān","窥":"kuī","窦":"dòu","窧":"zhuō","窨":"yìn,xūn","窩":"wō","窪":"wā","窫":"yà,yē","窬":"yú","窭":"jù","窮":"qióng","窯":"yáo","窰":"yáo","窱":"tiǎo","窲":"cháo","窳":"yǔ","窴":"tián,diān,yǎn","窵":"diào","窶":"jù","窷":"liào","窸":"xī","窹":"wù","窺":"kuī","窻":"chuāng","窼":"chāo,kē","窽":"kuǎn,cuàn","窾":"kuǎn,cuàn","窿":"lóng","竀":"chēng,chèng","竁":"cuì","竂":"liáo","竃":"zào","竄":"cuàn","竅":"qiào","竆":"qióng","竇":"dòu","竈":"zào","竉":"lǒng","竊":"qiè","立":"lì","竌":"chù","竍":"shí","竎":"fù","竏":"qiān","竐":"chù,qì","竑":"hóng","竒":"qí","竓":"háo","竔":"shēng","竕":"fēn","竖":"shù","竗":"miào","竘":"qǔ,kǒu","站":"zhàn","竚":"zhù","竛":"líng","竜":"lóng","竝":"bìng","竞":"jìng","竟":"jìng","章":"zhāng","竡":"bǎi","竢":"sì","竣":"jùn","竤":"hóng","童":"tóng","竦":"sǒng","竧":"jìng,zhěn","竨":"diào","竩":"yì","竪":"shù","竫":"jìng","竬":"qǔ","竭":"jié","竮":"píng","端":"duān","竰":"lí","竱":"zhuǎn","竲":"céng,zēng","竳":"dēng","竴":"cūn","竵":"wāi","競":"jìng","竷":"kǎn,kàn","竸":"jìng","竹":"zhú","竺":"zhú,dǔ","竻":"lè,jīn","竼":"péng","竽":"yú","竾":"chí","竿":"gān","笀":"máng","笁":"zhú","笂":"wán","笃":"dǔ","笄":"jī","笅":"jiǎo,jiào","笆":"bā","笇":"suàn","笈":"jí","笉":"qǐn","笊":"zhào","笋":"sǔn","笌":"yá","笍":"zhuì,ruì","笎":"yuán","笏":"hù","笐":"háng,hàng","笑":"xiào","笒":"cén,jìn,hán","笓":"pí,bì","笔":"bǐ","笕":"jiǎn","笖":"yǐ","笗":"dōng","笘":"shān","笙":"shēng","笚":"dā,xiá,nà","笛":"dí","笜":"zhú","笝":"nà","笞":"chī","笟":"gū","笠":"lì","笡":"qiè","笢":"mǐn","笣":"bāo","笤":"tiáo","笥":"sì","符":"fú","笧":"cè","笨":"bèn","笩":"fá","笪":"dá","笫":"zǐ","第":"dì","笭":"líng","笮":"zuó,zé","笯":"nú","笰":"fú,fèi","笱":"gǒu","笲":"fán","笳":"jiā","笴":"gě","笵":"fàn","笶":"shǐ","笷":"mǎo","笸":"pǒ","笹":"tì","笺":"jiān","笻":"qióng","笼":"lóng,lǒng","笽":"mǐn","笾":"biān","笿":"luò","筀":"guì","筁":"qū","筂":"chí","筃":"yīn","筄":"yào","筅":"xiǎn","筆":"bǐ","筇":"qióng","筈":"kuò","等":"děng","筊":"jiǎo,jiào","筋":"jīn","筌":"quán","筍":"sǔn","筎":"rú","筏":"fá","筐":"kuāng","筑":"zhù,zhú","筒":"tǒng","筓":"jī","答":"dá,dā","筕":"háng","策":"cè","筗":"zhòng","筘":"kòu","筙":"lái","筚":"bì","筛":"shāi","筜":"dāng","筝":"zhēng","筞":"cè","筟":"fū","筠":"yún,jūn","筡":"tú","筢":"pá","筣":"lí","筤":"láng,làng","筥":"jǔ","筦":"guǎn","筧":"jiǎn","筨":"hán","筩":"tǒng","筪":"xiá","筫":"zhì,zhǐ","筬":"chéng","筭":"suàn","筮":"shì","筯":"zhù","筰":"zuó","筱":"xiǎo","筲":"shāo","筳":"tíng","筴":"cè","筵":"yán","筶":"gào","筷":"kuài","筸":"gān","筹":"chóu","筺":"kuāng","筻":"gàng","筼":"yún","筽":"o","签":"qiān","筿":"xiǎo","简":"jiǎn","箁":"póu,bù,fú,pú","箂":"lái","箃":"zōu","箄":"pái,bēi","箅":"bì","箆":"bì","箇":"gè","箈":"tái,chí","箉":"guǎi,dài","箊":"yū","箋":"jiān","箌":"zhào,dào","箍":"gū","箎":"chí","箏":"zhēng","箐":"qìng,jīng","箑":"shà","箒":"zhǒu","箓":"lù","箔":"bó","箕":"jī","箖":"lín,lǐn","算":"suàn","箘":"jùn,qūn","箙":"fú","箚":"zhá","箛":"gū","箜":"kōng","箝":"qián","箞":"quān","箟":"jùn","箠":"chuí","管":"guǎn","箢":"wǎn,yuān","箣":"cè","箤":"zú","箥":"pǒ","箦":"zé","箧":"qiè","箨":"tuò","箩":"luó","箪":"dān","箫":"xiāo","箬":"ruò","箭":"jiàn","箮":"xuān","箯":"biān","箰":"sǔn","箱":"xiāng","箲":"xiǎn","箳":"píng","箴":"zhēn","箵":"xīng","箶":"hú","箷":"shī,yí","箸":"zhù","箹":"yuē,yào,chuò","箺":"chūn","箻":"lǜ","箼":"wū","箽":"dǒng","箾":"shuò,xiāo,qiào","箿":"jí","節":"jié","篁":"huáng","篂":"xīng","篃":"mèi","範":"fàn","篅":"chuán","篆":"zhuàn","篇":"piān","篈":"fēng","築":"zhù,zhú","篊":"hóng","篋":"qiè","篌":"hóu","篍":"qiū","篎":"miǎo","篏":"qiàn","篐":"gū","篑":"kuì","篒":"yì","篓":"lǒu","篔":"yún","篕":"hé","篖":"táng","篗":"yuè","篘":"chōu","篙":"gāo","篚":"fěi","篛":"ruò","篜":"zhēng","篝":"gōu","篞":"niè","篟":"qiàn","篠":"xiǎo","篡":"cuàn","篢":"gōng,gǎn,lǒng","篣":"péng,páng","篤":"dǔ","篥":"lì","篦":"bì","篧":"zhuó,huò","篨":"chú","篩":"shāi","篪":"chí","篫":"zhù","篬":"qiāng,cāng","篭":"lóng,lǒng","篮":"lán","篯":"jiǎn,jiān","篰":"bù","篱":"lí","篲":"huì","篳":"bì","篴":"zhú,dí","篵":"cōng","篶":"yān","篷":"péng","篸":"cēn,zān,cǎn","篹":"zhuàn,zuàn,suǎn","篺":"pí","篻":"piǎo,biāo","篼":"dōu","篽":"yù","篾":"miè","篿":"tuán,zhuān","簀":"zé","簁":"shāi","簂":"guó,guì","簃":"yí","簄":"hù","簅":"chǎn","簆":"kòu","簇":"cù","簈":"píng","簉":"zào","簊":"jī","簋":"guǐ","簌":"sù","簍":"lǒu","簎":"cè,jí","簏":"lù","簐":"niǎn","簑":"suō","簒":"cuàn","簓":"diāo","簔":"suō","簕":"lè","簖":"duàn","簗":"zhù","簘":"xiāo","簙":"bó","簚":"mì,miè","簛":"shāi","簜":"dàng","簝":"liáo","簞":"dān","簟":"diàn","簠":"fǔ","簡":"jiǎn","簢":"mǐn","簣":"kuì","簤":"dài","簥":"jiāo","簦":"dēng","簧":"huáng","簨":"sǔn,zhuàn","簩":"láo","簪":"zān","簫":"xiāo","簬":"lù","簭":"shì","簮":"zān","簯":"qí","簰":"pái","簱":"qí","簲":"pái","簳":"gǎn,gàn","簴":"jù","簵":"lù","簶":"lù","簷":"yán","簸":"bò,bǒ","簹":"dāng","簺":"sài","簻":"zhuā","簼":"gōu","簽":"qiān","簾":"lián","簿":"bù,bó","籀":"zhòu","籁":"lài","籂":"shi","籃":"lán","籄":"kuì","籅":"yú","籆":"yuè","籇":"háo","籈":"zhēn,jiān","籉":"tái","籊":"tì","籋":"niè","籌":"chóu","籍":"jí","籎":"yí","籏":"qí","籐":"téng","籑":"zhuàn","籒":"zhòu","籓":"fān,pān,biān","籔":"sǒu,shǔ","籕":"zhòu","籖":"qiān","籗":"zhuó","籘":"téng","籙":"lù","籚":"lú","籛":"jiǎn,jiān","籜":"tuò","籝":"yíng","籞":"yù","籟":"lài","籠":"lóng,lǒng","籡":"qiè","籢":"lián","籣":"lán","籤":"qiān","籥":"yuè","籦":"zhōng","籧":"qú","籨":"lián","籩":"biān","籪":"duàn","籫":"zuǎn","籬":"lí","籭":"shāi","籮":"luó","籯":"yíng","籰":"yuè","籱":"zhuó","籲":"yù","米":"mǐ","籴":"dí","籵":"fán","籶":"shēn","籷":"zhé","籸":"shēn","籹":"nǚ","籺":"hé","类":"lèi","籼":"xiān","籽":"zǐ","籾":"ní","籿":"cùn","粀":"zhàng","粁":"qiān","粂":"zhāi","粃":"bǐ","粄":"bǎn","粅":"wù","粆":"shā,chǎo","粇":"kāng,jīng","粈":"róu","粉":"fěn","粊":"bì","粋":"cuì","粌":"yǐn","粍":"zhé","粎":"mǐ","粏":"tà","粐":"hù","粑":"bā","粒":"lì","粓":"gān","粔":"jù","粕":"pò","粖":"yù","粗":"cū","粘":"nián,zhān","粙":"zhòu","粚":"chī","粛":"sù","粜":"tiào","粝":"lì","粞":"xī","粟":"sù","粠":"hóng","粡":"tóng","粢":"zī,cí","粣":"cè,sè","粤":"yuè","粥":"zhōu,yù","粦":"lín","粧":"zhuāng","粨":"bǎi","粩":"lāo","粪":"fèn","粫":"ér","粬":"qū","粭":"hé","粮":"liáng","粯":"xiàn","粰":"fū,fú","粱":"liáng","粲":"càn","粳":"jīng","粴":"lǐ","粵":"yuè","粶":"lù","粷":"jú","粸":"qí","粹":"cuì","粺":"bài","粻":"zhāng","粼":"lín","粽":"zòng","精":"jīng","粿":"guǒ","糀":"huā","糁":"sǎn,shēn","糂":"shēn","糃":"táng","糄":"biān,biǎn","糅":"róu","糆":"miàn","糇":"hóu","糈":"xǔ","糉":"zòng","糊":"hū,hú,hù","糋":"jiàn","糌":"zān","糍":"cí","糎":"lí","糏":"xiè","糐":"fū","糑":"nuò","糒":"bèi","糓":"gǔ,gòu","糔":"xiǔ","糕":"gāo","糖":"táng","糗":"qiǔ","糘":"jiā","糙":"cāo","糚":"zhuāng","糛":"táng","糜":"mí,méi","糝":"sǎn,shēn","糞":"fèn","糟":"zāo","糠":"kāng","糡":"jiàng","糢":"mó","糣":"sǎn,shēn","糤":"sǎn","糥":"nuò","糦":"xī","糧":"liáng","糨":"jiàng","糩":"kuài","糪":"bó","糫":"huán","糬":"shǔ","糭":"zòng","糮":"xiàn","糯":"nuò","糰":"tuán","糱":"niè","糲":"lì","糳":"zuò","糴":"dí","糵":"niè","糶":"tiào","糷":"làn","糸":"mì,sī","糹":"sī","糺":"jiū,jiǔ","系":"xì,jì","糼":"gōng","糽":"zhēng,zhěng","糾":"jiū","糿":"gōng","紀":"jì","紁":"chà,chǎ","紂":"zhòu","紃":"xún","約":"yuē,yāo","紅":"hóng,gōng","紆":"yū","紇":"hé,gē","紈":"wán","紉":"rèn","紊":"wěn","紋":"wén,wèn","紌":"qiú","納":"nà","紎":"zī","紏":"tǒu","紐":"niǔ","紑":"fóu","紒":"jì,jié,jiè","紓":"shū","純":"chún","紕":"pī,pí,bǐ","紖":"zhèn","紗":"shā","紘":"hóng","紙":"zhǐ","級":"jí","紛":"fēn","紜":"yún","紝":"rèn","紞":"dǎn","紟":"jīn,jìn","素":"sù","紡":"fǎng","索":"suǒ","紣":"cuì","紤":"jiǔ","紥":"zhā,zā","紦":"hā","紧":"jǐn","紨":"fū,fù","紩":"zhì","紪":"qī","紫":"zǐ","紬":"chōu,chóu","紭":"hóng","紮":"zhā,zā","累":"léi,lěi,lèi","細":"xì","紱":"fú","紲":"xiè","紳":"shēn","紴":"bō,bì","紵":"zhù","紶":"qū,qǔ","紷":"líng","紸":"zhù","紹":"shào","紺":"gàn","紻":"yǎng","紼":"fú","紽":"tuó","紾":"zhěn,tiǎn","紿":"dài","絀":"chù","絁":"shī","終":"zhōng","絃":"xián","組":"zǔ","絅":"jiōng,jiǒng","絆":"bàn","絇":"qú","絈":"mò","絉":"shù","絊":"zuì","絋":"kuàng","経":"jīng","絍":"rèn","絎":"háng","絏":"xiè","結":"jié,jiē","絑":"zhū","絒":"chóu","絓":"guà,kuā","絔":"bǎi,mò","絕":"jué","絖":"kuàng","絗":"hú","絘":"cì","絙":"huán,gēng","絚":"gēng","絛":"tāo","絜":"xié,jié","絝":"kù","絞":"jiǎo","絟":"quán,shuān","絠":"gǎi,ǎi","絡":"luò,lào","絢":"xuàn","絣":"bēng,bīng,pēng","絤":"xiàn","絥":"fú","給":"gěi,jǐ","絧":"tōng,tóng,dòng","絨":"róng","絩":"tiào,diào,dào","絪":"yīn","絫":"lěi,lèi,léi","絬":"xiè","絭":"juàn","絮":"xù","絯":"gāi,hài","絰":"dié","統":"tǒng","絲":"sī","絳":"jiàng","絴":"xiáng","絵":"huì","絶":"jué","絷":"zhí","絸":"jiǎn","絹":"juàn","絺":"chī,zhǐ","絻":"miǎn,wèn,mán,wàn","絼":"zhèn","絽":"lǚ","絾":"chéng","絿":"qiú","綀":"shū","綁":"bǎng","綂":"tǒng","綃":"xiāo","綄":"huán,huàn,wàn","綅":"qīn,xiān","綆":"gěng","綇":"xū","綈":"tí,tì","綉":"xiù","綊":"xié","綋":"hóng","綌":"xì","綍":"fú","綎":"tīng","綏":"suí","綐":"duì","綑":"kǔn","綒":"fū","經":"jīng","綔":"hù","綕":"zhī","綖":"yán,xiàn","綗":"jiǒng","綘":"féng","継":"jì","続":"xù","綛":"rěn","綜":"zōng,zèng","綝":"lín,chēn","綞":"duǒ","綟":"lì,liè","綠":"lǜ","綡":"jīng","綢":"chóu","綣":"quǎn","綤":"shào","綥":"qí","綦":"qí","綧":"zhǔn,zhùn","綨":"jī,qí","綩":"wǎn","綪":"qiàn,qīng,zhēng","綫":"xiàn","綬":"shòu","維":"wéi","綮":"qìng,qǐ","綯":"táo","綰":"wǎn","綱":"gāng","網":"wǎng","綳":"bēng,běng,bèng","綴":"zhuì","綵":"cǎi","綶":"guǒ","綷":"cuì","綸":"lún,guān","綹":"liǔ","綺":"qǐ","綻":"zhàn","綼":"bì","綽":"chuò,chāo","綾":"líng","綿":"mián","緀":"qī","緁":"jī","緂":"tián,tǎn,chān","緃":"zōng","緄":"gǔn","緅":"zōu","緆":"xī","緇":"zī","緈":"xìng","緉":"liǎng","緊":"jǐn","緋":"fēi","緌":"ruí","緍":"mín","緎":"yù","総":"zǒng","緐":"fán","緑":"lǜ,lù","緒":"xù","緓":"yīng","緔":"shàng","緕":"zī","緖":"xù","緗":"xiāng","緘":"jiān","緙":"kè","線":"xiàn","緛":"ruǎn,ruàn","緜":"mián","緝":"jī,qī","緞":"duàn","緟":"chóng,zhòng","締":"dì","緡":"mín","緢":"miáo,máo","緣":"yuán","緤":"xiè,yè","緥":"bǎo","緦":"sī","緧":"qiū","編":"biān","緩":"huǎn","緪":"gēng,gèng","緫":"zǒng","緬":"miǎn","緭":"wèi","緮":"fù","緯":"wěi","緰":"tōu,xū,shū","緱":"gōu","緲":"miǎo","緳":"xié","練":"liàn","緵":"zōng,zòng","緶":"biàn,pián","緷":"gǔn,yùn","緸":"yīn","緹":"tí","緺":"guā,wō","緻":"zhì","緼":"yùn,yūn,wēn","緽":"chēng","緾":"chán","緿":"dài","縀":"xié","縁":"yuán","縂":"zǒng","縃":"xū","縄":"shéng","縅":"wēi","縆":"gēng,gèng","縇":"null","縈":"yíng","縉":"jìn","縊":"yì","縋":"zhuì","縌":"nì","縍":"bāng,bàng","縎":"gǔ,hú","縏":"pán","縐":"zhòu","縑":"jiān","縒":"cī,cuò,suǒ","縓":"quán","縔":"shuǎng","縕":"yùn,yūn,wēn","縖":"xiá","縗":"cuī,suī,shuāi","縘":"xì","縙":"róng,rǒng,ròng","縚":"tāo","縛":"fù","縜":"yún","縝":"zhěn","縞":"gǎo","縟":"rù","縠":"hú","縡":"zài,zēng","縢":"téng","縣":"xiàn,xuán","縤":"sù","縥":"zhěn","縦":"zòng","縧":"tāo","縨":"huǎng","縩":"cài","縪":"bì","縫":"féng,fèng","縬":"cù","縭":"lí","縮":"suō,sù","縯":"yǎn,yǐn","縰":"xǐ","縱":"zòng,zǒng","縲":"léi","縳":"zhuàn,juàn","縴":"qiàn","縵":"màn","縶":"zhí","縷":"lǚ","縸":"mù,mò","縹":"piǎo,piāo","縺":"lián","縻":"mí","縼":"xuàn","總":"zǒng","績":"jì","縿":"shān","繀":"suì","繁":"fán,pó","繂":"lǜ","繃":"bēng,běng,bèng","繄":"yī","繅":"sāo","繆":"móu,miù,miào,mù,liǎo","繇":"yáo,yóu,zhòu","繈":"qiǎng","繉":"shéng","繊":"xiān","繋":"jì","繌":"zōng,zòng","繍":"xiù","繎":"rán","繏":"xuàn","繐":"suì","繑":"qiāo","繒":"zēng,zèng","繓":"zuǒ","織":"zhī,zhì","繕":"shàn","繖":"sǎn","繗":"lín","繘":"jú,jué","繙":"fān","繚":"liáo","繛":"chuō,chuò","繜":"zūn,zǔn","繝":"jiàn","繞":"rào","繟":"chǎn,chán","繠":"ruǐ","繡":"xiù","繢":"huì,huí","繣":"huà","繤":"zuǎn","繥":"xī","繦":"qiǎng","繧":"wén","繨":"da","繩":"shéng","繪":"huì","繫":"xì,jì","繬":"sè","繭":"jiǎn","繮":"jiāng","繯":"huán","繰":"qiāo,sāo","繱":"cōng","繲":"xiè","繳":"jiǎo,zhuó","繴":"bì","繵":"dàn,tán,chán","繶":"yì","繷":"nǒng","繸":"suì","繹":"yì","繺":"shā","繻":"rú","繼":"jì","繽":"bīn","繾":"qiǎn","繿":"lán","纀":"pú,fú","纁":"xūn","纂":"zuǎn","纃":"zī","纄":"péng","纅":"yào,lì","纆":"mò","纇":"lèi","纈":"xiè","纉":"zuǎn","纊":"kuàng","纋":"yōu","續":"xù","纍":"léi","纎":"xiān","纏":"chán","纐":"jiǎo","纑":"lú","纒":"chán","纓":"yīng","纔":"cái","纕":"xiāng,rǎng","纖":"xiān","纗":"zuī","纘":"zuǎn","纙":"luò","纚":"lí,xǐ,lǐ,sǎ","纛":"dào","纜":"lǎn","纝":"léi","纞":"liàn","纟":"sī","纠":"jiū","纡":"yū","红":"hóng,gōng","纣":"zhòu","纤":"xiān,qiàn","纥":"hé,gē","约":"yuē,yāo","级":"jí","纨":"wán","纩":"kuàng","纪":"jì,jǐ","纫":"rèn","纬":"wěi","纭":"yún","纮":"hóng","纯":"chún","纰":"pī,pí,bǐ","纱":"shā","纲":"gāng","纳":"nà","纴":"rèn","纵":"zòng,zǒng","纶":"lún,guān","纷":"fēn","纸":"zhǐ","纹":"wén,wèn","纺":"fǎng","纻":"zhù","纼":"zhèn","纽":"niǔ","纾":"shū","线":"xiàn","绀":"gàn","绁":"xiè","绂":"fú","练":"liàn","组":"zǔ","绅":"shēn","细":"xì","织":"zhī,zhì","终":"zhōng","绉":"zhòu","绊":"bàn","绋":"fú","绌":"chù","绍":"shào","绎":"yì","经":"jīng","绐":"dài","绑":"bǎng","绒":"róng","结":"jié,jiē","绔":"kù","绕":"rào","绖":"dié","绗":"háng","绘":"huì","给":"gěi,jǐ","绚":"xuàn","绛":"jiàng","络":"luò,lào","绝":"jué","绞":"jiǎo","统":"tǒng","绠":"gěng","绡":"xiāo","绢":"juàn","绣":"xiù","绤":"xì","绥":"suí","绦":"tāo","继":"jì","绨":"tí,tì","绩":"jì","绪":"xù","绫":"líng","绬":"yīng","续":"xù","绮":"qǐ","绯":"fēi","绰":"chuò,chāo","绱":"shàng","绲":"gǔn","绳":"shéng","维":"wéi","绵":"mián","绶":"shòu","绷":"bēng,běng,bèng","绸":"chóu","绹":"táo","绺":"liǔ","绻":"quǎn","综":"zōng,zèng","绽":"zhàn","绾":"wǎn","绿":"lǜ,lù","缀":"zhuì","缁":"zī","缂":"kè","缃":"xiāng","缄":"jiān","缅":"miǎn","缆":"lǎn","缇":"tí","缈":"miǎo","缉":"jī,qī","缊":"yùn,yūn,wēn","缋":"huì,huí","缌":"sī","缍":"duǒ","缎":"duàn","缏":"biàn,pián","缐":"xiàn","缑":"gōu","缒":"zhuì","缓":"huǎn","缔":"dì","缕":"lǚ","编":"biān","缗":"mín","缘":"yuán","缙":"jìn","缚":"fù","缛":"rù","缜":"zhěn","缝":"féng,fèng","缞":"cuī,suī,shuāi","缟":"gǎo","缠":"chán","缡":"lí","缢":"yì","缣":"jiān","缤":"bīn","缥":"piǎo,piāo","缦":"màn","缧":"léi","缨":"yīng","缩":"suō,sù","缪":"móu,miù,miào,mù,liǎo","缫":"sāo","缬":"xié","缭":"liáo","缮":"shàn","缯":"zēng,zèng","缰":"jiāng","缱":"qiǎn","缲":"qiāo,sāo","缳":"huán","缴":"jiǎo,zhuó","缵":"zuǎn","缶":"fǒu","缷":"xiè","缸":"gāng","缹":"fǒu","缺":"quē","缻":"fǒu","缼":"quē","缽":"bō","缾":"píng","缿":"xiàng","罀":"zhào","罁":"gāng","罂":"yīng","罃":"yīng","罄":"qìng","罅":"xià","罆":"guàn","罇":"zūn","罈":"tán","罉":"chēng","罊":"qì","罋":"wèng","罌":"yīng","罍":"léi","罎":"tán","罏":"lú","罐":"guàn","网":"wǎng","罒":"wǎng","罓":"wǎng","罔":"wǎng","罕":"hǎn","罖":"wǎng","罗":"luó","罘":"fú","罙":"shēn","罚":"fá","罛":"gū","罜":"zhǔ","罝":"jū","罞":"máo","罟":"gǔ","罠":"mín","罡":"gāng","罢":"bà,ba,pí","罣":"guà","罤":"tí","罥":"juàn","罦":"fú","罧":"shēn","罨":"yǎn","罩":"zhào","罪":"zuì","罫":"guǎi,guà","罬":"zhuó","罭":"yù","置":"zhì","罯":"ǎn","罰":"fá","罱":"lǎn","署":"shǔ","罳":"sī","罴":"pí","罵":"mà","罶":"liǔ","罷":"bà,ba,pí","罸":"fá","罹":"lí","罺":"cháo","罻":"wèi","罼":"bì","罽":"jì","罾":"zēng","罿":"chōng","羀":"liǔ","羁":"jī","羂":"juàn","羃":"mì","羄":"zhào","羅":"luó","羆":"pí","羇":"jī","羈":"jī","羉":"luán","羊":"yáng,xiáng","羋":"mǐ","羌":"qiāng","羍":"dá","美":"měi","羏":"yáng,xiáng","羐":"líng","羑":"yǒu","羒":"fén","羓":"bā","羔":"gāo","羕":"yàng","羖":"gǔ","羗":"qiāng","羘":"zāng","羙":"měi,gāo","羚":"líng","羛":"yì,xī","羜":"zhù","羝":"dī","羞":"xiū","羟":"qiǎng","羠":"yí","羡":"xiàn","羢":"róng","羣":"qún","群":"qún","羥":"qiǎng","羦":"huán","羧":"suō","羨":"xiàn","義":"yì","羪":"yōu","羫":"qiāng,kòng","羬":"qián,xián,yán","羭":"yú","羮":"gēng","羯":"jié","羰":"tāng","羱":"yuán","羲":"xī","羳":"fán","羴":"shān","羵":"fén","羶":"shān","羷":"liǎn","羸":"léi","羹":"gēng","羺":"nóu","羻":"qiàng","羼":"chàn","羽":"yǔ","羾":"hóng,gòng","羿":"yì","翀":"chōng","翁":"wēng","翂":"fēn","翃":"hóng","翄":"chì","翅":"chì","翆":"cuì","翇":"fú","翈":"xiá","翉":"běn","翊":"yì","翋":"là","翌":"yì","翍":"pī,bì,pō","翎":"líng","翏":"liù","翐":"zhì","翑":"qú,yù","習":"xí","翓":"xié","翔":"xiáng","翕":"xī","翖":"xī","翗":"ké","翘":"qiáo,qiào","翙":"huì","翚":"huī","翛":"xiāo","翜":"shà","翝":"hóng","翞":"jiāng","翟":"dí,zhái","翠":"cuì","翡":"fěi","翢":"dào,zhōu","翣":"shà","翤":"chì","翥":"zhù","翦":"jiǎn","翧":"xuān","翨":"chì","翩":"piān","翪":"zōng","翫":"wán","翬":"huī","翭":"hóu","翮":"hé","翯":"hè","翰":"hàn","翱":"áo","翲":"piāo","翳":"yì","翴":"lián","翵":"hóu,qú","翶":"áo","翷":"lín","翸":"pěn","翹":"qiáo,qiào","翺":"áo","翻":"fān","翼":"yì","翽":"huì","翾":"xuān","翿":"dào","耀":"yào","老":"lǎo","耂":"lǎo","考":"kǎo","耄":"mào","者":"zhě","耆":"qí,shì","耇":"gǒu","耈":"gǒu","耉":"gǒu","耊":"dié","耋":"dié","而":"ér","耍":"shuǎ","耎":"ruǎn,nuò","耏":"ér,nài","耐":"nài","耑":"duān,zhuān","耒":"lěi","耓":"tīng","耔":"zǐ","耕":"gēng","耖":"chào","耗":"hào","耘":"yún","耙":"bà,pá","耚":"pī","耛":"sì,chí","耜":"sì","耝":"qù,chú","耞":"jiā","耟":"jù","耠":"huō","耡":"chú","耢":"lào","耣":"lún,lǔn","耤":"jí,jiè","耥":"tǎng","耦":"ǒu","耧":"lóu","耨":"nòu","耩":"jiǎng","耪":"pǎng","耫":"zhá,zé","耬":"lóu","耭":"jī","耮":"lào","耯":"huò","耰":"yōu","耱":"mò","耲":"huái","耳":"ěr","耴":"yì","耵":"dīng","耶":"yé,yē","耷":"dā","耸":"sǒng","耹":"qín","耺":"yún,yíng","耻":"chǐ","耼":"dān","耽":"dān","耾":"hóng","耿":"gěng","聀":"zhí","聁":"pàn","聂":"niè","聃":"dān","聄":"zhěn","聅":"chè","聆":"líng","聇":"zhēng","聈":"yǒu","聉":"wà,tuǐ,zhuó","聊":"liáo","聋":"lóng","职":"zhí","聍":"níng","聎":"tiāo","聏":"ér,nǜ","聐":"yà","聑":"tiē,zhé","聒":"guō","聓":"xù","联":"lián","聕":"hào","聖":"shèng","聗":"liè","聘":"pìn","聙":"jīng","聚":"jù","聛":"bǐ","聜":"dǐ,zhì","聝":"guó","聞":"wén","聟":"xù","聠":"pīng","聡":"cōng","聢":"dìng","聣":"ní","聤":"tíng","聥":"jǔ","聦":"cōng","聧":"kuī","聨":"lián","聩":"kuì","聪":"cōng","聫":"lián","聬":"wēng","聭":"kuì","聮":"lián","聯":"lián","聰":"cōng","聱":"áo","聲":"shēng","聳":"sǒng","聴":"tīng","聵":"kuì","聶":"niè","職":"zhí","聸":"dān","聹":"níng","聺":"qié","聻":"nǐ,jiàn","聼":"tīng","聽":"tīng","聾":"lóng","聿":"yù","肀":"yù","肁":"zhào","肂":"sì","肃":"sù","肄":"yì","肅":"sù","肆":"sì","肇":"zhào","肈":"zhào","肉":"ròu","肊":"yì","肋":"lèi,lē","肌":"jī","肍":"qiú","肎":"kěn","肏":"cào","肐":"gē","肑":"bó,dí","肒":"huàn","肓":"huāng","肔":"chǐ","肕":"rèn","肖":"xiāo,xiào","肗":"rǔ","肘":"zhǒu","肙":"yuān","肚":"dù,dǔ","肛":"gāng","肜":"róng,chēn","肝":"gān","肞":"chāi","肟":"wò","肠":"cháng","股":"gǔ","肢":"zhī","肣":"qín,hán,hàn","肤":"fū","肥":"féi","肦":"bān","肧":"pēi","肨":"pàng,pán,pàn","肩":"jiān","肪":"fáng","肫":"zhūn,chún","肬":"yóu","肭":"nà","肮":"āng","肯":"kěn","肰":"rán","肱":"gōng","育":"yù","肳":"wěn","肴":"yáo","肵":"qí","肶":"pí,bǐ,bì","肷":"qiǎn","肸":"xī","肹":"xī","肺":"fèi","肻":"kěn","肼":"jǐng","肽":"tài","肾":"shèn","肿":"zhǒng","胀":"zhàng","胁":"xié","胂":"shèn","胃":"wèi","胄":"zhòu","胅":"dié","胆":"dǎn","胇":"fèi,bì","胈":"bá","胉":"bó","胊":"qú","胋":"tián","背":"bēi,bèi","胍":"guā","胎":"tāi","胏":"zǐ,fèi","胐":"fěi,kū","胑":"zhī","胒":"nì","胓":"píng,pēng","胔":"zì","胕":"fū,fú,zhǒu","胖":"pàng,pán,pàn","胗":"zhēn","胘":"xián","胙":"zuò","胚":"pēi","胛":"jiǎ","胜":"shèng","胝":"zhī","胞":"bāo","胟":"mǔ","胠":"qū","胡":"hú","胢":"qià","胣":"chǐ","胤":"yìn","胥":"xū","胦":"yāng","胧":"lóng","胨":"dòng","胩":"kǎ","胪":"lú","胫":"jìng","胬":"nǔ","胭":"yān","胮":"pāng","胯":"kuà","胰":"yí","胱":"guāng","胲":"hǎi","胳":"gē,gé","胴":"dòng","胵":"chī","胶":"jiāo","胷":"xiōng","胸":"xiōng","胹":"ér","胺":"àn","胻":"héng","胼":"pián","能":"néng,nài","胾":"zì","胿":"guī,kuì","脀":"zhēng","脁":"tiǎo","脂":"zhī","脃":"cuì","脄":"méi","脅":"xié","脆":"cuì","脇":"xié","脈":"mài","脉":"mài,mò","脊":"jǐ","脋":"xié","脌":"nín","脍":"kuài","脎":"sà","脏":"zàng","脐":"qí","脑":"nǎo","脒":"mǐ","脓":"nóng","脔":"luán","脕":"wàn","脖":"bó","脗":"wěn","脘":"wǎn","脙":"xiū","脚":"jiǎo","脛":"jìng","脜":"róu","脝":"hēng","脞":"cuǒ","脟":"liè","脠":"shān","脡":"tǐng","脢":"méi","脣":"chún","脤":"shèn","脥":"jiá","脦":"tè","脧":"juān","脨":"cù","脩":"xiū","脪":"xìn","脫":"tuō","脬":"pāo","脭":"chéng","脮":"něi","脯":"fǔ,pú","脰":"dòu","脱":"tuō","脲":"niào","脳":"nǎo","脴":"pǐ","脵":"gǔ","脶":"luó","脷":"lì","脸":"liǎn","脹":"zhàng","脺":"cuī","脻":"jiē","脼":"liǎng","脽":"shuí","脾":"pí","脿":"biāo","腀":"lún","腁":"pián","腂":"guò","腃":"juàn","腄":"chuí","腅":"dàn","腆":"tiǎn","腇":"něi","腈":"jīng","腉":"nái","腊":"là,xī","腋":"yè","腌":"ā,yān","腍":"rèn","腎":"shèn","腏":"zhuì","腐":"fǔ","腑":"fǔ","腒":"jū","腓":"féi","腔":"qiāng","腕":"wàn","腖":"dòng","腗":"pí","腘":"guó","腙":"zōng","腚":"dìng","腛":"wò","腜":"méi","腝":"ruǎn","腞":"zhuàn","腟":"chì","腠":"còu","腡":"luó","腢":"ǒu","腣":"dì","腤":"ān","腥":"xīng","腦":"nǎo","腧":"shù","腨":"shuàn","腩":"nǎn","腪":"yùn","腫":"zhǒng","腬":"róu","腭":"è","腮":"sāi","腯":"tú","腰":"yāo","腱":"jiàn","腲":"wěi","腳":"jiǎo","腴":"yú","腵":"jiā","腶":"duàn","腷":"bì","腸":"cháng","腹":"fù","腺":"xiàn","腻":"nì","腼":"miǎn","腽":"wà","腾":"téng","腿":"tuǐ","膀":"bǎng","膁":"qiǎn","膂":"lǚ","膃":"wà","膄":"shòu","膅":"táng","膆":"sù","膇":"zhuì","膈":"gé","膉":"yì","膊":"bó","膋":"liáo","膌":"jí","膍":"pí","膎":"xié","膏":"gāo,gào","膐":"lǚ","膑":"bìn","膒":"ōu","膓":"cháng","膔":"lù,biāo","膕":"guó","膖":"pāng","膗":"chuái","膘":"biāo","膙":"jiǎng","膚":"fū","膛":"táng","膜":"mó","膝":"xī","膞":"zhuān,chuán,chún,zhuǎn","膟":"lǜ","膠":"jiāo","膡":"yìng","膢":"lǘ","膣":"zhì","膤":"xuě","膥":"cūn","膦":"lìn","膧":"tóng","膨":"péng","膩":"nì","膪":"chuài","膫":"liáo","膬":"cuì","膭":"kuì","膮":"xiāo","膯":"tēng","膰":"fán,pán","膱":"zhí","膲":"jiāo","膳":"shàn","膴":"hū,wǔ","膵":"cuì","膶":"rùn","膷":"xiāng","膸":"suǐ","膹":"fèn","膺":"yīng","膻":"shān,dàn","膼":"zhuā","膽":"dǎn","膾":"kuài","膿":"nóng","臀":"tún","臁":"lián","臂":"bì,bei","臃":"yōng","臄":"jué","臅":"chù","臆":"yì","臇":"juǎn","臈":"là,gé","臉":"liǎn","臊":"sāo,sào","臋":"tún","臌":"gǔ","臍":"qí","臎":"cuì","臏":"bìn","臐":"xūn","臑":"nào","臒":"wò,yuè","臓":"zàng","臔":"xiàn","臕":"biāo","臖":"xìng","臗":"kuān","臘":"là","臙":"yān","臚":"lú","臛":"huò","臜":"zā","臝":"luǒ","臞":"qú","臟":"zàng","臠":"luán","臡":"ní,luán","臢":"zā","臣":"chén","臤":"qiān,xián","臥":"wò","臦":"guàng,jiǒng","臧":"zāng,zàng,cáng","臨":"lín","臩":"guǎng,jiǒng","自":"zì","臫":"jiǎo","臬":"niè","臭":"chòu,xiù","臮":"jì","臯":"gāo","臰":"chòu","臱":"mián,biān","臲":"niè","至":"zhì","致":"zhì","臵":"gé","臶":"jiàn","臷":"dié,zhí","臸":"zhī,jìn","臹":"xiū","臺":"tái","臻":"zhēn","臼":"jiù","臽":"xiàn","臾":"yú","臿":"chā","舀":"yǎo","舁":"yú","舂":"chōng","舃":"xì","舄":"xì","舅":"jiù","舆":"yú","與":"yǔ","興":"xīng","舉":"jǔ","舊":"jiù","舋":"xìn","舌":"shé","舍":"shě,shè","舎":"shè","舏":"jiǔ","舐":"shì","舑":"tān","舒":"shū","舓":"shì","舔":"tiǎn","舕":"tàn","舖":"pù","舗":"pù","舘":"guǎn","舙":"huà","舚":"tiàn","舛":"chuǎn","舜":"shùn","舝":"xiá","舞":"wǔ","舟":"zhōu","舠":"dāo","舡":"chuán","舢":"shān","舣":"yǐ","舤":"fán","舥":"pā","舦":"tài","舧":"fán","舨":"bǎn","舩":"chuán","航":"háng","舫":"fǎng","般":"bān","舭":"bǐ","舮":"lú","舯":"zhōng","舰":"jiàn","舱":"cāng","舲":"líng","舳":"zhú","舴":"zé","舵":"duò","舶":"bó","舷":"xián","舸":"gě","船":"chuán","舺":"xiá","舻":"lú","舼":"qióng","舽":"páng","舾":"xī","舿":"kuā","艀":"fú","艁":"zào","艂":"féng","艃":"lí","艄":"shāo","艅":"yú","艆":"láng","艇":"tǐng","艈":"yù","艉":"wěi","艊":"bó","艋":"měng","艌":"niàn","艍":"jū","艎":"huáng","艏":"shǒu","艐":"kè","艑":"biàn","艒":"mù","艓":"dié","艔":"dào","艕":"bàng","艖":"chā","艗":"yì","艘":"sōu","艙":"cāng","艚":"cáo","艛":"lóu","艜":"dài","艝":"xuě","艞":"yào","艟":"chōng","艠":"dēng","艡":"dāng","艢":"qiáng","艣":"lǔ","艤":"yǐ","艥":"jí","艦":"jiàn","艧":"huò","艨":"méng","艩":"qí","艪":"lǔ","艫":"lú","艬":"chán","艭":"shuāng","艮":"gèn","良":"liáng","艰":"jiān","艱":"jiān","色":"sè","艳":"yàn","艴":"fú","艵":"pīng","艶":"yàn","艷":"yàn","艸":"cǎo","艹":"ǎo","艺":"yì","艻":"lè","艼":"dǐng","艽":"jiāo,qiú","艾":"ài,yì","艿":"nǎi","芀":"tiáo","芁":"qiú","节":"jié,jiē","芃":"péng","芄":"wán","芅":"yì","芆":"chāi,chā","芇":"mián","芈":"mǐ","芉":"gǎn","芊":"qiān","芋":"yù","芌":"yù","芍":"sháo","芎":"xiōng","芏":"dù","芐":"hù,xià","芑":"qǐ","芒":"máng","芓":"zì,zǐ","芔":"huì,hū","芕":"suī","芖":"zhì","芗":"xiāng","芘":"bì,pí","芙":"fú","芚":"tún,chūn","芛":"wěi","芜":"wú","芝":"zhī","芞":"qì","芟":"shān","芠":"wén","芡":"qiàn","芢":"rén","芣":"fú","芤":"kōu","芥":"jiè,gài","芦":"lú","芧":"xù,zhù","芨":"jī","芩":"qín","芪":"qí","芫":"yuán,yán","芬":"fēn","芭":"bā","芮":"ruì","芯":"xīn,xìn","芰":"jì","花":"huā","芲":"lún,huā","芳":"fāng","芴":"wù,hū","芵":"jué","芶":"gōu,gǒu","芷":"zhǐ","芸":"yún","芹":"qín","芺":"ǎo","芻":"chú","芼":"máo,mào","芽":"yá","芾":"fèi,fú","芿":"réng","苀":"háng","苁":"cōng","苂":"chán,yín","苃":"yǒu","苄":"biàn","苅":"yì","苆":"qiē","苇":"wěi","苈":"lì","苉":"pǐ","苊":"è","苋":"xiàn","苌":"cháng","苍":"cāng","苎":"zhù","苏":"sū,sù","苐":"dì,tí","苑":"yuàn","苒":"rǎn","苓":"líng","苔":"tái,tāi","苕":"tiáo,sháo","苖":"dí","苗":"miáo","苘":"qǐng","苙":"lì,jī","苚":"yòng","苛":"kē,hē","苜":"mù","苝":"bèi","苞":"bāo","苟":"gǒu","苠":"mín","苡":"yǐ","苢":"yǐ","苣":"jù,qǔ","苤":"piě","若":"ruò,rě","苦":"kǔ","苧":"zhù,níng","苨":"nǐ","苩":"pā,bó","苪":"bǐng","苫":"shān,shàn","苬":"xiú","苭":"yǎo","苮":"xiān","苯":"běn","苰":"hóng","英":"yīng","苲":"zuó,zhǎ","苳":"dōng","苴":"jū,chá","苵":"dié","苶":"nié","苷":"gān","苸":"hū","苹":"píng,pēng","苺":"méi","苻":"fú","苼":"shēng,ruí","苽":"gū","苾":"bì","苿":"wèi","茀":"fú","茁":"zhuó","茂":"mào","范":"fàn","茄":"qié","茅":"máo","茆":"máo","茇":"bá","茈":"zǐ","茉":"mò","茊":"zī","茋":"zhǐ","茌":"chí","茍":"jì","茎":"jīng","茏":"lóng","茐":"cōng","茑":"niǎo","茒":"yuán","茓":"xué","茔":"yíng","茕":"qióng","茖":"gè","茗":"míng","茘":"lì","茙":"róng","茚":"yìn","茛":"gèn","茜":"qiàn","茝":"chǎi","茞":"chén","茟":"yù","茠":"hāo","茡":"zì","茢":"liè","茣":"wú","茤":"jì","茥":"guī","茦":"cì","茧":"jiǎn","茨":"cí","茩":"hòu","茪":"guāng","茫":"máng","茬":"chá","茭":"jiāo","茮":"jiāo","茯":"fú","茰":"yú","茱":"zhū","茲":"zī","茳":"jiāng","茴":"huí","茵":"yīn","茶":"chá","茷":"fá","茸":"róng","茹":"rú","茺":"chōng","茻":"mǎng","茼":"tóng","茽":"zhòng","茾":"qiān","茿":"zhú","荀":"xún","荁":"huán","荂":"fū","荃":"quán","荄":"gāi","荅":"dá","荆":"jīng","荇":"xìng","荈":"chuǎn","草":"cǎo","荊":"jīng","荋":"ér","荌":"àn","荍":"qiáo","荎":"chí","荏":"rěn","荐":"jiàn","荑":"yí,tí","荒":"huāng","荓":"píng","荔":"lì","荕":"jīn","荖":"lǎo","荗":"shù","荘":"zhuāng","荙":"dá","荚":"jiá","荛":"ráo","荜":"bì","荝":"cè","荞":"qiáo","荟":"huì","荠":"jì,qí","荡":"dàng","荢":"zì","荣":"róng","荤":"hūn","荥":"xíng,yīng","荦":"luò","荧":"yíng","荨":"qián,xún","荩":"jìn","荪":"sūn","荫":"yīn,yìn","荬":"mǎi","荭":"hóng","荮":"zhòu","药":"yào","荰":"dù","荱":"wěi","荲":"lí","荳":"dòu","荴":"fū","荵":"rěn","荶":"yín","荷":"hé,hè","荸":"bí","荹":"bù","荺":"yǔn","荻":"dí","荼":"tú","荽":"suī","荾":"suī","荿":"chéng","莀":"chén","莁":"wú","莂":"bié","莃":"xī","莄":"gěng","莅":"lì","莆":"pú","莇":"zhù","莈":"mò","莉":"lì","莊":"zhuāng","莋":"zuó","莌":"tuō","莍":"qiú","莎":"suō,shā","莏":"suō","莐":"chén","莑":"péng,fēng","莒":"jǔ","莓":"méi","莔":"méng","莕":"xìng","莖":"jìng","莗":"chē","莘":"shēn,xīn","莙":"jūn","莚":"yán","莛":"tíng","莜":"yóu","莝":"cuò","莞":"wǎn,guǎn,guān","莟":"hàn","莠":"yǒu","莡":"cuò","莢":"jiá","莣":"wáng","莤":"sù,yóu","莥":"niǔ","莦":"shāo,xiāo","莧":"xiàn","莨":"làng,liáng","莩":"fú,piǎo","莪":"é","莫":"mò,mù","莬":"wèn,wǎn,miǎn","莭":"jié","莮":"nán","莯":"mù","莰":"kǎn","莱":"lái","莲":"lián","莳":"shì,shí","莴":"wō","莵":"tù,tú","莶":"xiān,liǎn","获":"huò","莸":"yóu","莹":"yíng","莺":"yīng","莻":"null","莼":"chún","莽":"mǎng","莾":"mǎng","莿":"cì","菀":"wǎn,yùn","菁":"jīng","菂":"dì","菃":"qú","菄":"dōng","菅":"jiān","菆":"zōu,chù","菇":"gū","菈":"lā","菉":"lù","菊":"jú","菋":"wèi","菌":"jūn,jùn","菍":"niè,rěn","菎":"kūn","菏":"hé","菐":"pú","菑":"zī,zì,zāi","菒":"gǎo","菓":"guǒ","菔":"fú","菕":"lún","菖":"chāng","菗":"chóu","菘":"sōng","菙":"chuí","菚":"zhàn","菛":"mén","菜":"cài","菝":"bá","菞":"lí","菟":"tù,tú","菠":"bō","菡":"hàn","菢":"bào","菣":"qìn","菤":"juǎn","菥":"xī","菦":"qín","菧":"dǐ","菨":"jiē,shà","菩":"pú","菪":"dàng","菫":"jǐn","菬":"qiáo,zhǎo","菭":"tái,zhī,chí","菮":"gēng","華":"huá,huà,huā","菰":"gū","菱":"líng","菲":"fēi,fěi","菳":"qín,qīn,jīn","菴":"ān","菵":"wǎng","菶":"běng","菷":"zhǒu","菸":"yān","菹":"zū","菺":"jiān","菻":"lǐn,má","菼":"tǎn","菽":"shū","菾":"tián,tiàn","菿":"dào","萀":"hǔ","萁":"qí","萂":"hé","萃":"cuì","萄":"táo","萅":"chūn","萆":"bì","萇":"cháng","萈":"huán","萉":"fèi","萊":"lái","萋":"qī","萌":"méng","萍":"píng","萎":"wěi","萏":"dàn","萐":"shà","萑":"huán","萒":"yǎn","萓":"yí","萔":"tiáo","萕":"qí","萖":"wǎn","萗":"cè","萘":"nài","萙":"zhěn","萚":"tuò","萛":"jiū","萜":"tiē","萝":"luó","萞":"bì","萟":"yì","萠":"pān","萡":"bó","萢":"pāo","萣":"dìng","萤":"yíng","营":"yíng","萦":"yíng","萧":"xiāo","萨":"sà","萩":"qiū","萪":"kē","萫":"xiāng","萬":"wàn","萭":"yǔ","萮":"yú","萯":"fù","萰":"liàn","萱":"xuān","萲":"xuān","萳":"nǎn","萴":"cè","萵":"wō","萶":"chǔn","萷":"shāo","萸":"yú","萹":"biān","萺":"mào","萻":"ān","萼":"è","落":"luò,là,lào","萾":"yíng","萿":"kuò","葀":"kuò","葁":"jiāng","葂":"miǎn","葃":"zuò","葄":"zuò","葅":"zū","葆":"bǎo","葇":"róu","葈":"xǐ","葉":"yè","葊":"ān","葋":"qú","葌":"jiān","葍":"fú","葎":"lǜ","葏":"jīng","葐":"pén","葑":"fēng","葒":"hóng","葓":"hóng","葔":"hóu","葕":"xìng","葖":"tū","著":"zhù,zhuó,zhe","葘":"zī","葙":"xiāng","葚":"shèn","葛":"gé,gě","葜":"qiā","葝":"qíng","葞":"mǐ","葟":"huáng","葠":"shēn","葡":"pú","葢":"gài","董":"dǒng","葤":"zhòu","葥":"qián","葦":"wěi","葧":"bó","葨":"wēi","葩":"pā","葪":"jì","葫":"hú","葬":"zàng","葭":"jiā","葮":"duàn","葯":"yào","葰":"jùn","葱":"cōng","葲":"quán","葳":"wēi","葴":"zhēn","葵":"kuí","葶":"tíng","葷":"hūn","葸":"xǐ","葹":"shī","葺":"qì","葻":"lán","葼":"zōng","葽":"yāo","葾":"yuān","葿":"méi","蒀":"yūn","蒁":"shù","蒂":"dì","蒃":"zhuàn","蒄":"guān","蒅":"rǎn","蒆":"xuē","蒇":"chǎn","蒈":"kǎi","蒉":"kuì,kuài","蒊":"huā","蒋":"jiǎng","蒌":"lóu","蒍":"wěi","蒎":"pài","蒏":"yòng","蒐":"sōu","蒑":"yīn","蒒":"shī","蒓":"chún","蒔":"shì,shí","蒕":"yūn","蒖":"zhēn","蒗":"làng","蒘":"rú,ná","蒙":"mēng,méng,měng","蒚":"lì","蒛":"quē","蒜":"suàn","蒝":"yuán,huán","蒞":"lì","蒟":"jǔ","蒠":"xī","蒡":"bàng","蒢":"chú","蒣":"xú,shú","蒤":"tú","蒥":"liú","蒦":"huò","蒧":"diǎn","蒨":"qiàn","蒩":"zū,jù","蒪":"pò","蒫":"cuó","蒬":"yuān","蒭":"chú","蒮":"yù","蒯":"kuǎi","蒰":"pán","蒱":"pú","蒲":"pú","蒳":"nà","蒴":"shuò","蒵":"xí,xì","蒶":"fén","蒷":"yún","蒸":"zhēng","蒹":"jiān","蒺":"jí","蒻":"ruò","蒼":"cāng","蒽":"ēn","蒾":"mí","蒿":"hāo","蓀":"sūn","蓁":"zhēn","蓂":"míng","蓃":"sōu,sǒu","蓄":"xù","蓅":"liú","蓆":"xí","蓇":"gū","蓈":"láng","蓉":"róng","蓊":"wěng","蓋":"gài,gě,hé","蓌":"cuò","蓍":"shī","蓎":"táng","蓏":"luǒ","蓐":"rù","蓑":"suō","蓒":"xuān","蓓":"bèi","蓔":"yǎo,zhuó","蓕":"guì","蓖":"bì","蓗":"zǒng","蓘":"gǔn","蓙":"zuò","蓚":"tiáo","蓛":"cè","蓜":"pèi","蓝":"lán","蓞":"dàn","蓟":"jì","蓠":"lí","蓡":"shēn","蓢":"lǎng","蓣":"yù","蓤":"líng","蓥":"yíng","蓦":"mò","蓧":"diào,tiáo,dí","蓨":"tiáo","蓩":"mǎo","蓪":"tōng","蓫":"zhú","蓬":"péng","蓭":"ān","蓮":"lián","蓯":"cōng","蓰":"xǐ","蓱":"píng","蓲":"qiū,xū,fū","蓳":"jǐn","蓴":"chún","蓵":"jié","蓶":"wéi","蓷":"tuī","蓸":"cáo","蓹":"yù","蓺":"yì","蓻":"zí,jú","蓼":"liǎo,lù","蓽":"bì","蓾":"lǔ","蓿":"xù","蔀":"bù","蔁":"zhāng","蔂":"léi","蔃":"qiáng","蔄":"màn","蔅":"yán","蔆":"líng","蔇":"jì","蔈":"biāo","蔉":"gǔn","蔊":"hàn","蔋":"dí","蔌":"sù","蔍":"lù","蔎":"shè","蔏":"shāng","蔐":"dí","蔑":"miè","蔒":"hūn","蔓":"màn,wàn","蔔":"bo","蔕":"dì","蔖":"cuó","蔗":"zhè","蔘":"shēn","蔙":"xuàn","蔚":"wèi","蔛":"hú","蔜":"áo","蔝":"mǐ","蔞":"lóu","蔟":"cù","蔠":"zhōng","蔡":"cài","蔢":"pó","蔣":"jiǎng","蔤":"mì","蔥":"cōng","蔦":"niǎo","蔧":"huì","蔨":"juàn","蔩":"yín","蔪":"jiān","蔫":"niān","蔬":"shū","蔭":"yīn","蔮":"guó","蔯":"chén","蔰":"hù","蔱":"shā","蔲":"kòu","蔳":"qiàn","蔴":"má","蔵":"zàng","蔶":"zé","蔷":"qiáng","蔸":"dōu","蔹":"liǎn","蔺":"lìn","蔻":"kòu","蔼":"ǎi","蔽":"bì","蔾":"lí","蔿":"wěi","蕀":"jí","蕁":"qián,xún","蕂":"shèng","蕃":"fán","蕄":"méng","蕅":"ǒu","蕆":"chǎn","蕇":"diǎn","蕈":"xùn","蕉":"jiāo","蕊":"ruǐ","蕋":"ruǐ","蕌":"lěi","蕍":"yú","蕎":"qiáo","蕏":"zhū","蕐":"huá","蕑":"jiān","蕒":"mǎi","蕓":"yún","蕔":"bāo","蕕":"yóu","蕖":"qú","蕗":"lù","蕘":"ráo","蕙":"huì","蕚":"è","蕛":"tí","蕜":"fěi","蕝":"jué","蕞":"zuì","蕟":"fà","蕠":"rú","蕡":"fén","蕢":"kuì","蕣":"shùn","蕤":"ruí","蕥":"yǎ","蕦":"xū","蕧":"fù","蕨":"jué","蕩":"dàng","蕪":"wú","蕫":"dǒng","蕬":"sī","蕭":"xiāo","蕮":"xì","蕯":"sà","蕰":"yùn","蕱":"shāo","蕲":"qí","蕳":"jiān","蕴":"yùn","蕵":"sūn","蕶":"líng","蕷":"yù","蕸":"xiá","蕹":"wèng","蕺":"jí","蕻":"hòng","蕼":"sì","蕽":"nóng","蕾":"lěi","蕿":"xuān","薀":"yùn","薁":"yù","薂":"xí,xiào","薃":"hào","薄":"báo,bó,bò","薅":"hāo","薆":"ài","薇":"wēi","薈":"huì","薉":"huì","薊":"jì","薋":"cí,zī","薌":"xiāng","薍":"wàn,luàn","薎":"miè","薏":"yì","薐":"léng","薑":"jiāng","薒":"càn","薓":"shēn","薔":"qiáng,sè","薕":"lián","薖":"kē","薗":"yuán","薘":"dá","薙":"tì","薚":"tāng","薛":"xuē","薜":"bì","薝":"zhān","薞":"sūn","薟":"xiān,liǎn","薠":"fán","薡":"dǐng","薢":"xiè","薣":"gǔ","薤":"xiè","薥":"shǔ","薦":"jiàn","薧":"hāo,kǎo","薨":"hōng","薩":"sà","薪":"xīn","薫":"xūn","薬":"yào","薭":"bài","薮":"sǒu","薯":"shǔ","薰":"xūn","薱":"duì","薲":"pín","薳":"yuǎn,wěi","薴":"níng","薵":"chóu,zhòu","薶":"mái,wō","薷":"rú","薸":"piáo","薹":"tái","薺":"jì,qí","薻":"zǎo","薼":"chén","薽":"zhēn","薾":"ěr","薿":"nǐ","藀":"yíng","藁":"gǎo","藂":"cóng","藃":"xiāo,hào","藄":"qí","藅":"fá","藆":"jiǎn","藇":"xù,yù,xū","藈":"kuí","藉":"jiè,jí","藊":"biǎn","藋":"diào,zhuó","藌":"mí","藍":"lán","藎":"jìn","藏":"cáng,zàng","藐":"miǎo","藑":"qióng","藒":"qì","藓":"xiǎn","藔":"liáo","藕":"ǒu","藖":"xián","藗":"sù","藘":"lǘ","藙":"yì","藚":"xù","藛":"xiě","藜":"lí","藝":"yì","藞":"lǎ","藟":"lěi","藠":"jiào","藡":"dí","藢":"zhǐ","藣":"bēi","藤":"téng","藥":"yào","藦":"mò","藧":"huàn","藨":"biāo,pāo","藩":"fān","藪":"sǒu","藫":"tán","藬":"tuī","藭":"qióng","藮":"qiáo","藯":"wèi","藰":"liú,liǔ","藱":"huì,huí","藲":"ōu","藳":"gǎo","藴":"yùn","藵":"bǎo","藶":"lì","藷":"shǔ","藸":"zhū,chú","藹":"ǎi","藺":"lìn","藻":"zǎo","藼":"xuān","藽":"qìn","藾":"lài","藿":"huò","蘀":"tuò","蘁":"wù","蘂":"ruǐ","蘃":"ruǐ","蘄":"qí","蘅":"héng","蘆":"lú","蘇":"sū","蘈":"tuí","蘉":"máng","蘊":"yùn","蘋":"pín,píng","蘌":"yù","蘍":"xūn","蘎":"jì","蘏":"jiōng","蘐":"xuān","蘑":"mó","蘒":"qiū","蘓":"sū","蘔":"jiōng","蘕":"péng","蘖":"niè","蘗":"bò","蘘":"ráng","蘙":"yì","蘚":"xiǎn","蘛":"yú","蘜":"jú","蘝":"liǎn","蘞":"liǎn","蘟":"yǐn","蘠":"qiáng","蘡":"yīng","蘢":"lóng","蘣":"tǒu","蘤":"huā","蘥":"yuè","蘦":"lìng","蘧":"qú","蘨":"yáo","蘩":"fán","蘪":"mí","蘫":"lán","蘬":"guī","蘭":"lán","蘮":"jì","蘯":"dàng","蘰":"màn","蘱":"lèi","蘲":"léi","蘳":"huī","蘴":"fēng","蘵":"zhī","蘶":"wèi","蘷":"kuí","蘸":"zhàn","蘹":"huái","蘺":"lí","蘻":"jì","蘼":"mí","蘽":"lěi","蘾":"huài","蘿":"luó","虀":"jī","虁":"kuí","虂":"lù","虃":"jiān","虄":"null","虅":"téng","虆":"léi","虇":"quǎn","虈":"xiāo","虉":"yì","虊":"luán","虋":"mén","虌":"biē","虍":"hū","虎":"hǔ","虏":"lǔ","虐":"nüè","虑":"lǜ","虒":"sī","虓":"xiāo","虔":"qián","處":"chǔ","虖":"hū","虗":"xū","虘":"cuó","虙":"fú","虚":"xū","虛":"xū","虜":"lǔ","虝":"hǔ","虞":"yú","號":"hào,háo","虠":"jiāo","虡":"jù","虢":"guó","虣":"bào","虤":"yán","虥":"zhàn","虦":"zhàn","虧":"kuī","虨":"bīn","虩":"xì","虪":"shù","虫":"chóng","虬":"qiú","虭":"diāo","虮":"jǐ","虯":"qiú","虰":"dīng","虱":"shī","虲":"xiā","虳":"jué","虴":"zhé","虵":"shé","虶":"yú","虷":"hán","虸":"zǐ","虹":"hóng","虺":"huǐ,huī","虻":"méng","虼":"gè","虽":"suī","虾":"xiā,hā","虿":"chài","蚀":"shí","蚁":"yǐ","蚂":"mǎ,mā,mà","蚃":"xiǎng","蚄":"fāng,bàng","蚅":"è","蚆":"bā","蚇":"chǐ","蚈":"qiān","蚉":"wén","蚊":"wén","蚋":"ruì","蚌":"bàng,bèng","蚍":"pí","蚎":"yuè","蚏":"yuè","蚐":"jūn","蚑":"qí","蚒":"tóng","蚓":"yǐn","蚔":"qí,zhǐ","蚕":"cán","蚖":"yuán,wán","蚗":"jué,quē","蚘":"huí","蚙":"qín,qián","蚚":"qí","蚛":"zhòng","蚜":"yá","蚝":"háo","蚞":"mù","蚟":"wáng","蚠":"fén","蚡":"fén","蚢":"háng","蚣":"gōng,zhōng","蚤":"zǎo","蚥":"fù,fǔ","蚦":"rán","蚧":"jiè","蚨":"fú","蚩":"chī","蚪":"dǒu","蚫":"bào","蚬":"xiǎn","蚭":"ní","蚮":"dài,dé","蚯":"qiū","蚰":"yóu","蚱":"zhà","蚲":"píng","蚳":"chí","蚴":"yòu","蚵":"kē","蚶":"hān","蚷":"jù","蚸":"lì","蚹":"fù","蚺":"rán","蚻":"zhá","蚼":"gǒu,qú,xù","蚽":"pí","蚾":"pí,bǒ","蚿":"xián","蛀":"zhù","蛁":"diāo","蛂":"bié","蛃":"bīng","蛄":"gū","蛅":"zhān","蛆":"qū","蛇":"shé,yí","蛈":"tiě","蛉":"líng","蛊":"gǔ","蛋":"dàn","蛌":"tún","蛍":"yíng","蛎":"lì","蛏":"chēng","蛐":"qū","蛑":"móu","蛒":"gé,luò","蛓":"cì","蛔":"huí","蛕":"huí","蛖":"máng,bàng","蛗":"fù","蛘":"yáng","蛙":"wā","蛚":"liè","蛛":"zhū","蛜":"yī","蛝":"xián","蛞":"kuò","蛟":"jiāo","蛠":"lì","蛡":"yì,xǔ","蛢":"píng","蛣":"jié","蛤":"gé,há","蛥":"shé","蛦":"yí","蛧":"wǎng","蛨":"mò","蛩":"qióng","蛪":"qiè,ní","蛫":"guǐ","蛬":"qióng","蛭":"zhì","蛮":"mán","蛯":"lǎo","蛰":"zhé","蛱":"jiá","蛲":"náo","蛳":"sī","蛴":"qí","蛵":"xíng","蛶":"jiè","蛷":"qiú","蛸":"xiāo","蛹":"yǒng","蛺":"jiá","蛻":"tuì","蛼":"chē","蛽":"bèi","蛾":"é,yǐ","蛿":"hàn","蜀":"shǔ","蜁":"xuán","蜂":"fēng","蜃":"shèn","蜄":"shèn","蜅":"fǔ","蜆":"xiǎn","蜇":"zhé","蜈":"wú","蜉":"fú","蜊":"lì","蜋":"láng","蜌":"bì","蜍":"chú","蜎":"yuān","蜏":"yǒu","蜐":"jié","蜑":"dàn","蜒":"yán","蜓":"tíng","蜔":"diàn","蜕":"tuì","蜖":"huí","蜗":"wō","蜘":"zhī","蜙":"zhōng","蜚":"fēi","蜛":"jū","蜜":"mì","蜝":"qí","蜞":"qí","蜟":"yù","蜠":"jùn","蜡":"là","蜢":"měng","蜣":"qiāng","蜤":"sī","蜥":"xī","蜦":"lún","蜧":"lì","蜨":"dié","蜩":"tiáo","蜪":"táo","蜫":"kūn","蜬":"hán","蜭":"hàn","蜮":"yù","蜯":"bàng","蜰":"féi","蜱":"pí","蜲":"wēi","蜳":"dūn","蜴":"yì","蜵":"yuān","蜶":"suò","蜷":"quán","蜸":"qiǎn","蜹":"ruì","蜺":"ní","蜻":"qīng","蜼":"wèi","蜽":"liǎng","蜾":"guǒ","蜿":"wān","蝀":"dōng","蝁":"è","蝂":"bǎn","蝃":"dì","蝄":"wǎng","蝅":"cán","蝆":"yǎng","蝇":"yíng","蝈":"guō","蝉":"chán","蝊":"dìng","蝋":"là","蝌":"kē","蝍":"jí","蝎":"xiē","蝏":"tíng","蝐":"mào","蝑":"xū","蝒":"mián","蝓":"yú","蝔":"jiē","蝕":"shí","蝖":"xuān","蝗":"huáng","蝘":"yǎn","蝙":"biān","蝚":"róu","蝛":"wēi","蝜":"fù","蝝":"yuán","蝞":"mèi","蝟":"wèi","蝠":"fú","蝡":"rú","蝢":"xié","蝣":"yóu","蝤":"qiú","蝥":"máo","蝦":"xiā,hā","蝧":"yīng","蝨":"shī","蝩":"chóng","蝪":"tāng","蝫":"zhū","蝬":"zōng","蝭":"dì","蝮":"fù","蝯":"yuán","蝰":"kuí","蝱":"méng","蝲":"là","蝳":"dài","蝴":"hú","蝵":"qiū","蝶":"dié","蝷":"lì","蝸":"wō","蝹":"yūn","蝺":"qǔ","蝻":"nǎn","蝼":"lóu","蝽":"chūn","蝾":"róng","蝿":"yíng","螀":"jiāng","螁":"tuì","螂":"láng","螃":"páng","螄":"sī","螅":"xī","螆":"cì","螇":"xī,qī","螈":"yuán","螉":"wēng","螊":"lián","螋":"sōu","螌":"bān","融":"róng","螎":"róng","螏":"jí","螐":"wū","螑":"xiù","螒":"hàn","螓":"qín","螔":"yí","螕":"bī,pí","螖":"huá","螗":"táng","螘":"yǐ","螙":"dù","螚":"nài,něng","螛":"hé,xiá","螜":"hú","螝":"guì,huǐ","螞":"mǎ,mā,mà","螟":"míng","螠":"yì","螡":"wén","螢":"yíng","螣":"téng","螤":"zhōng","螥":"cāng","螦":"sāo","螧":"qí","螨":"mǎn","螩":"dāo","螪":"shāng","螫":"shì,zhē","螬":"cáo","螭":"chī","螮":"dì","螯":"áo","螰":"lù","螱":"wèi","螲":"dié,zhì","螳":"táng","螴":"chén","螵":"piāo","螶":"qú,jù","螷":"pí","螸":"yú","螹":"chán,jiàn","螺":"luó","螻":"lóu","螼":"qǐn","螽":"zhōng","螾":"yǐn","螿":"jiāng","蟀":"shuài","蟁":"wén","蟂":"xiāo","蟃":"wàn","蟄":"zhé","蟅":"zhè","蟆":"má,mò","蟇":"má","蟈":"guō","蟉":"liú","蟊":"máo","蟋":"xī","蟌":"cōng","蟍":"lí","蟎":"mǎn","蟏":"xiāo","蟐":"chán","蟑":"zhāng","蟒":"mǎng,měng","蟓":"xiàng","蟔":"mò","蟕":"zuī","蟖":"sī","蟗":"qiū","蟘":"tè","蟙":"zhí","蟚":"péng","蟛":"péng","蟜":"jiǎo","蟝":"qú","蟞":"biē,bié","蟟":"liáo","蟠":"pán","蟡":"guǐ","蟢":"xǐ","蟣":"jǐ","蟤":"zhuān","蟥":"huáng","蟦":"fèi,bēn","蟧":"láo,liáo","蟨":"jué","蟩":"jué","蟪":"huì","蟫":"yín,xún","蟬":"chán","蟭":"jiāo","蟮":"shàn","蟯":"náo","蟰":"xiāo","蟱":"wú","蟲":"chóng","蟳":"xún","蟴":"sī","蟵":"chú","蟶":"chēng","蟷":"dāng","蟸":"lí","蟹":"xiè","蟺":"shàn","蟻":"yǐ","蟼":"jǐng","蟽":"dá","蟾":"chán","蟿":"qì","蠀":"cī","蠁":"xiǎng","蠂":"shè","蠃":"luǒ","蠄":"qín","蠅":"yíng","蠆":"chài","蠇":"lì","蠈":"zéi","蠉":"xuān","蠊":"lián","蠋":"zhú","蠌":"zé","蠍":"xiē","蠎":"mǎng","蠏":"xiè","蠐":"qí","蠑":"róng","蠒":"jiǎn","蠓":"měng","蠔":"háo","蠕":"rú","蠖":"huò","蠗":"zhuó","蠘":"jié","蠙":"pín","蠚":"hē","蠛":"miè","蠜":"fán","蠝":"lěi","蠞":"jié","蠟":"là","蠠":"mǐn","蠡":"lǐ","蠢":"chǔn","蠣":"lì","蠤":"qiū","蠥":"niè","蠦":"lú","蠧":"dù","蠨":"xiāo","蠩":"zhū","蠪":"lóng","蠫":"lí","蠬":"lóng","蠭":"fēng","蠮":"yē","蠯":"pí","蠰":"náng","蠱":"gǔ","蠲":"juān","蠳":"yīng","蠴":"shǔ","蠵":"xī","蠶":"cán","蠷":"qú","蠸":"quán","蠹":"dù","蠺":"cán","蠻":"mán","蠼":"qú","蠽":"jié","蠾":"zhú","蠿":"zhuó","血":"xiě,xuè","衁":"huāng","衂":"nǜ","衃":"pēi","衄":"nǜ","衅":"xìn","衆":"zhòng","衇":"mài","衈":"ěr","衉":"kè","衊":"miè","衋":"xì","行":"xíng,háng","衍":"yǎn","衎":"kàn","衏":"yuàn","衐":"qú","衑":"líng","衒":"xuàn","術":"shù","衔":"xián","衕":"tòng","衖":"xiàng","街":"jiē","衘":"xián","衙":"yá","衚":"hú","衛":"wèi","衜":"dào","衝":"chōng","衞":"wèi","衟":"dào","衠":"zhūn","衡":"héng","衢":"qú","衣":"yī","衤":"yī","补":"bǔ","衦":"gǎn","衧":"yú","表":"biǎo","衩":"chà","衪":"yì","衫":"shān","衬":"chèn","衭":"fū","衮":"gǔn","衯":"fēn","衰":"shuāi,cuī","衱":"jié","衲":"nà","衳":"zhōng","衴":"dǎn","衵":"rì","衶":"zhòng","衷":"zhōng","衸":"jiè","衹":"zhǐ","衺":"xié","衻":"rán","衼":"zhī","衽":"rèn","衾":"qīn","衿":"jīn","袀":"jūn","袁":"yuán","袂":"mèi","袃":"chài","袄":"ǎo","袅":"niǎo","袆":"huī","袇":"rán","袈":"jiā","袉":"tuó,tuō","袊":"lǐng,líng","袋":"dài","袌":"bào,páo,pào","袍":"páo","袎":"yào","袏":"zuò","袐":"bì","袑":"shào","袒":"tǎn","袓":"jù,jiē","袔":"hè,kè","袕":"xué","袖":"xiù","袗":"zhěn","袘":"yí,yì","袙":"pà","袚":"fú","袛":"dī","袜":"wà","袝":"fù","袞":"gǔn","袟":"zhì","袠":"zhì","袡":"rán","袢":"pàn","袣":"yì","袤":"mào","袥":"tuō","袦":"nà,jué","袧":"gōu","袨":"xuàn","袩":"zhé","袪":"qū","被":"bèi,pī","袬":"yù","袭":"xí","袮":"mí","袯":"bó","袰":"bō","袱":"fú","袲":"chǐ,nuǒ","袳":"chǐ,qǐ,duǒ,nuǒ","袴":"kù","袵":"rèn","袶":"péng","袷":"jiá,jié,qiā","袸":"jiàn,zùn","袹":"bó,mò","袺":"jié","袻":"ér","袼":"gē","袽":"rú","袾":"zhū","袿":"guī,guà","裀":"yīn","裁":"cái","裂":"liè,liě","裃":"kǎ","裄":"háng","装":"zhuāng","裆":"dāng","裇":"xū","裈":"kūn","裉":"kèn","裊":"niǎo","裋":"shù","裌":"jiá","裍":"kǔn","裎":"chéng,chěng","裏":"lǐ","裐":"juān","裑":"shēn","裒":"póu","裓":"gé,jiē","裔":"yì","裕":"yù","裖":"zhěn","裗":"liú","裘":"qiú","裙":"qún","裚":"jì","裛":"yì","補":"bǔ","裝":"zhuāng","裞":"shuì","裟":"shā","裠":"qún","裡":"lǐ","裢":"lián","裣":"liǎn","裤":"kù","裥":"jiǎn","裦":"bāo","裧":"chān","裨":"pí,bì","裩":"kūn","裪":"táo","裫":"yuàn","裬":"líng","裭":"chǐ","裮":"chāng","裯":"chóu,dāo","裰":"duō","裱":"biǎo","裲":"liǎng","裳":"cháng,shang","裴":"péi","裵":"péi","裶":"fēi","裷":"yuān,gǔn","裸":"luǒ","裹":"guǒ","裺":"yǎn,ān","裻":"dú","裼":"xī,tì","製":"zhì","裾":"jū","裿":"yǐ","褀":"qí","褁":"guǒ","褂":"guà","褃":"kèn","褄":"qī","褅":"tì","褆":"tí","複":"fù","褈":"chóng","褉":"xiè","褊":"biǎn","褋":"dié","褌":"kūn","褍":"duān","褎":"xiù","褏":"xiù","褐":"hè","褑":"yuàn","褒":"bāo","褓":"bǎo","褔":"fù,fú","褕":"yú","褖":"tuàn","褗":"yǎn","褘":"huī","褙":"bèi","褚":"zhǔ,chǔ","褛":"lǚ","褜":"páo","褝":"dān","褞":"yùn","褟":"tā","褠":"gōu","褡":"dā","褢":"huái","褣":"róng","褤":"yuán","褥":"rù","褦":"nài","褧":"jiǒng","褨":"suǒ","褩":"bān","褪":"tuì,tùn","褫":"chǐ","褬":"sǎng","褭":"niǎo","褮":"yīng","褯":"jiè","褰":"qiān","褱":"huái","褲":"kù","褳":"lián","褴":"lán","褵":"lí","褶":"zhě","褷":"shī","褸":"lǚ","褹":"yì","褺":"diē","褻":"xiè","褼":"xiān","褽":"wèi","褾":"biǎo","褿":"cáo","襀":"jì","襁":"qiǎng","襂":"sēn","襃":"bāo","襄":"xiāng","襅":"bì","襆":"fú","襇":"jiǎn","襈":"zhuàn","襉":"jiǎn","襊":"cuì","襋":"jí","襌":"dān","襍":"zá","襎":"fán","襏":"bó","襐":"xiàng","襑":"xín","襒":"bié","襓":"ráo","襔":"mǎn","襕":"lán","襖":"ǎo","襗":"zé","襘":"guì","襙":"cào","襚":"suì","襛":"nóng","襜":"chān","襝":"liǎn","襞":"bì","襟":"jīn","襠":"dāng","襡":"shǔ","襢":"tǎn","襣":"bì","襤":"lán","襥":"fú","襦":"rú","襧":"zhǐ","襨":"null","襩":"shǔ","襪":"wà","襫":"shì","襬":"bǎi","襭":"xié","襮":"bó","襯":"chèn","襰":"lǎi","襱":"lóng","襲":"xí","襳":"xiān","襴":"lán","襵":"zhě","襶":"dài","襷":"jǔ","襸":"zàn","襹":"shī","襺":"jiǎn","襻":"pàn","襼":"yì","襽":"lán","襾":"yà","西":"xī","覀":"yà","要":"yào,yāo","覂":"fěng","覃":"tán,qín","覄":"fù","覅":"fiào","覆":"fù","覇":"bà","覈":"hé","覉":"jī","覊":"jī","見":"jiàn,xiàn","覌":"guān,guàn","覍":"biàn","覎":"yàn","規":"guī","覐":"jué,jiào","覑":"piǎn","覒":"mào","覓":"mì","覔":"mì","覕":"piē,miè","視":"shì","覗":"sì","覘":"chān","覙":"zhěn","覚":"jué,jiào","覛":"mì","覜":"tiào","覝":"lián","覞":"yào","覟":"zhì","覠":"jūn","覡":"xī","覢":"shǎn","覣":"wēi","覤":"xì","覥":"tiǎn","覦":"yú","覧":"lǎn","覨":"è","覩":"dǔ","親":"qīn,qìng","覫":"pǎng","覬":"jì","覭":"míng","覮":"yíng,yǐng","覯":"gòu","覰":"qū,qù","覱":"zhàn,zhān","覲":"jìn","観":"guān,guàn","覴":"dèng","覵":"jiàn,biǎn","覶":"luó,luǎn","覷":"qù,qū","覸":"jiàn","覹":"wéi","覺":"jué,jiào","覻":"qù,qū","覼":"luó","覽":"lǎn","覾":"shěn","覿":"dí","觀":"guān,guàn","见":"jiàn,xiàn","观":"guān,guàn","觃":"yàn","规":"guī","觅":"mì","视":"shì","觇":"chān","览":"lǎn","觉":"jué,jiào","觊":"jì","觋":"xí","觌":"dí","觍":"tiǎn","觎":"yú","觏":"gòu","觐":"jìn","觑":"qù,qū","角":"jiǎo,jué","觓":"qiú","觔":"jīn","觕":"cū","觖":"jué","觗":"zhì","觘":"chào","觙":"jí","觚":"gū","觛":"dàn","觜":"zī,zuǐ","觝":"dǐ","觞":"shāng","觟":"huà,xiè","觠":"quán","觡":"gé","觢":"shì","解":"jiě,jiè,xiè","觤":"guǐ","觥":"gōng","触":"chù","觧":"jiě,jiè,xiè","觨":"hùn","觩":"qiú","觪":"xīng","觫":"sù","觬":"ní","觭":"jī,qí","觮":"jué","觯":"zhì","觰":"zhā","觱":"bì","觲":"xīng","觳":"hú","觴":"shāng","觵":"gōng","觶":"zhì","觷":"xué,hù","觸":"chù","觹":"xī","觺":"yí","觻":"lì,lù","觼":"jué","觽":"xī","觾":"yàn","觿":"xī","言":"yán","訁":"yán","訂":"dìng","訃":"fù","訄":"qiú","訅":"qiú","訆":"jiào","訇":"hōng","計":"jì","訉":"fàn","訊":"xùn","訋":"diào","訌":"hòng","訍":"chài","討":"tǎo","訏":"xū","訐":"jié","訑":"dàn","訒":"rèn","訓":"xùn","訔":"yín","訕":"shàn","訖":"qì","託":"tuō","記":"jì","訙":"xùn","訚":"yín","訛":"é","訜":"fēn","訝":"yà","訞":"yāo","訟":"sòng","訠":"shěn","訡":"yín","訢":"xīn","訣":"jué","訤":"xiáo","訥":"nè","訦":"chén","訧":"yóu","訨":"zhǐ","訩":"xiōng","訪":"fǎng","訫":"xìn","訬":"chāo","設":"shè","訮":"yán","訯":"sǎ","訰":"zhùn","許":"xū","訲":"yì","訳":"yì","訴":"sù","訵":"chī","訶":"hē","訷":"shēn","訸":"hé","訹":"xù","診":"zhěn","註":"zhù","証":"zhèng","訽":"gòu","訾":"zī","訿":"zǐ","詀":"zhān","詁":"gǔ","詂":"fù","詃":"jiǎn","詄":"dié","詅":"líng","詆":"dǐ","詇":"yàng","詈":"lì","詉":"náo","詊":"pàn","詋":"zhòu","詌":"gàn","詍":"yì","詎":"jù","詏":"yào","詐":"zhà","詑":"tuó","詒":"yí,dài","詓":"qǔ","詔":"zhào","評":"píng","詖":"bì","詗":"xiòng","詘":"qū","詙":"bá","詚":"dá","詛":"zǔ","詜":"tāo","詝":"zhǔ","詞":"cí","詟":"zhé","詠":"yǒng","詡":"xǔ","詢":"xún","詣":"yì","詤":"huǎng","詥":"hé","試":"shì","詧":"chá","詨":"xiào","詩":"shī","詪":"hěn","詫":"chà","詬":"gòu","詭":"guǐ","詮":"quán","詯":"huì","詰":"jié","話":"huà","該":"gāi","詳":"xiáng","詴":"wēi","詵":"shēn","詶":"chóu","詷":"tóng","詸":"mí","詹":"zhān","詺":"míng","詻":"luò","詼":"huī","詽":"yán","詾":"xiōng","詿":"guà","誀":"èr","誁":"bìng","誂":"tiǎo,diào","誃":"yí,chǐ,chì","誄":"lěi","誅":"zhū","誆":"kuāng","誇":"kuā,kuà","誈":"wū","誉":"yù","誊":"téng","誋":"jì","誌":"zhì","認":"rèn","誎":"cù","誏":"lǎng,làng","誐":"é","誑":"kuáng","誒":"ēi,éi,ěi,èi,xī","誓":"shì","誔":"tǐng","誕":"dàn","誖":"bèi,bó","誗":"chán","誘":"yòu","誙":"kēng","誚":"qiào","誛":"qīn","誜":"shuà","誝":"ān","語":"yǔ,yù","誟":"xiào","誠":"chéng","誡":"jiè","誢":"xiàn","誣":"wū","誤":"wù","誥":"gào","誦":"sòng","誧":"bū","誨":"huì","誩":"jìng","說":"shuō,shuì,yuè","誫":"zhèn","説":"shuō,shuì,yuè","読":"dú","誮":"huā","誯":"chàng","誰":"shuí,shéi","誱":"jié","課":"kè","誳":"qū,juè","誴":"cóng","誵":"xiáo","誶":"suì","誷":"wǎng","誸":"xián","誹":"fěi","誺":"chī,lài","誻":"tà","誼":"yì","誽":"nì,ná","誾":"yín","調":"diào,tiáo","諀":"pǐ,bēi","諁":"zhuó","諂":"chǎn","諃":"chēn","諄":"zhūn","諅":"jì,jī","諆":"qī","談":"tán","諈":"zhuì","諉":"wěi","諊":"jū","請":"qǐng","諌":"dǒng","諍":"zhèng","諎":"zé,zuò,zhǎ,cuò","諏":"zōu","諐":"qiān","諑":"zhuó","諒":"liàng","諓":"jiàn","諔":"chù,jí","諕":"xià,háo","論":"lùn,lún","諗":"shěn","諘":"biǎo","諙":"huà","諚":"biàn","諛":"yú","諜":"dié","諝":"xū","諞":"piǎn","諟":"shì,dì","諠":"xuān","諡":"shì","諢":"hùn","諣":"huà,guā","諤":"è","諥":"zhòng","諦":"dì","諧":"xié","諨":"fú","諩":"pǔ","諪":"tíng","諫":"jiàn","諬":"qǐ","諭":"yù","諮":"zī","諯":"zhuān","諰":"xǐ,shāi,āi","諱":"huì","諲":"yīn","諳":"ān","諴":"xián","諵":"nán,nàn","諶":"chén","諷":"fěng","諸":"zhū","諹":"yáng","諺":"yàn","諻":"huáng","諼":"xuān","諽":"gé","諾":"nuò","諿":"xǔ","謀":"móu","謁":"yè","謂":"wèi","謃":"xīng","謄":"téng","謅":"zhōu","謆":"shàn","謇":"jiǎn","謈":"bó","謉":"kuì","謊":"huǎng","謋":"huò","謌":"gē","謍":"yíng","謎":"mí","謏":"xiǎo","謐":"mì","謑":"xǐ","謒":"qiāng","謓":"chēn","謔":"xuè","謕":"tí","謖":"sù","謗":"bàng","謘":"chí","謙":"qiān","謚":"shì","講":"jiǎng","謜":"yuán","謝":"xiè","謞":"hè","謟":"tāo","謠":"yáo","謡":"yáo","謢":"lū","謣":"yú","謤":"biāo","謥":"còng","謦":"qǐng","謧":"lí","謨":"mó","謩":"mó","謪":"shāng","謫":"zhé","謬":"miù","謭":"jiǎn","謮":"zé","謯":"jiē","謰":"lián","謱":"lóu","謲":"càn","謳":"ōu","謴":"gùn","謵":"xí","謶":"zhuó","謷":"áo","謸":"áo","謹":"jǐn","謺":"zhé","謻":"yí","謼":"hū","謽":"jiàng","謾":"mán","謿":"cháo","譀":"hàn","譁":"huá","譂":"chǎn","譃":"xū","譄":"zēng","譅":"sè","譆":"xī","譇":"zhā","譈":"duì","證":"zhèng","譊":"náo","譋":"lán","譌":"é","譍":"yīng","譎":"jué","譏":"jī","譐":"zǔn","譑":"jiǎo","譒":"bò","譓":"huì","譔":"zhuàn","譕":"wú","譖":"zèn","譗":"zhá","識":"shí","譙":"qiáo","譚":"tán","譛":"jiàn","譜":"pǔ","譝":"shéng","譞":"xuān","譟":"zào","譠":"tán","譡":"dǎng","譢":"suì","譣":"xiǎn","譤":"jī","譥":"jiào","警":"jǐng","譧":"zhàn","譨":"nóng","譩":"yī","譪":"ǎi","譫":"zhān","譬":"pì","譭":"huǐ","譮":"huà","譯":"yì","議":"yì","譱":"shàn","譲":"ràng","譳":"ròu","譴":"qiǎn","譵":"duì","譶":"tà","護":"hù","譸":"zhōu","譹":"háo","譺":"ài","譻":"yīng","譼":"jiān","譽":"yù","譾":"jiǎn","譿":"huì","讀":"dú","讁":"zhé","讂":"juàn,xuān","讃":"zàn","讄":"lěi","讅":"shěn","讆":"wèi","讇":"chǎn","讈":"lì","讉":"yí,tuī","變":"biàn","讋":"zhé","讌":"yàn","讍":"è","讎":"chóu","讏":"wèi","讐":"chóu","讑":"yào","讒":"chán","讓":"ràng","讔":"yǐn","讕":"lán","讖":"chèn","讗":"xié","讘":"niè","讙":"huān","讚":"zàn","讛":"yì","讜":"dǎng","讝":"zhán","讞":"yàn","讟":"dú","讠":"yán","计":"jì","订":"dìng","讣":"fù","认":"rèn","讥":"jī","讦":"jié","讧":"hòng","讨":"tǎo","让":"ràng","讪":"shàn","讫":"qì","讬":"tuō","训":"xùn","议":"yì","讯":"xùn","记":"jì","讱":"rèn","讲":"jiǎng","讳":"huì","讴":"ōu","讵":"jù","讶":"yà","讷":"nè","许":"xǔ,hǔ","讹":"é","论":"lùn,lún","讻":"xiōng","讼":"sòng","讽":"fěng","设":"shè","访":"fǎng","诀":"jué","证":"zhèng","诂":"gǔ","诃":"hē","评":"píng","诅":"zǔ","识":"shí,zhì","诇":"xiòng","诈":"zhà","诉":"sù","诊":"zhěn","诋":"dǐ","诌":"zhōu","词":"cí","诎":"qū","诏":"zhào","诐":"bì","译":"yì","诒":"yí,dài","诓":"kuāng","诔":"lěi","试":"shì","诖":"guà","诗":"shī","诘":"jié,jí","诙":"huī","诚":"chéng","诛":"zhū","诜":"shēn","话":"huà","诞":"dàn","诟":"gòu","诠":"quán","诡":"guǐ","询":"xún","诣":"yì","诤":"zhèng","该":"gāi","详":"xiáng,yáng","诧":"chà","诨":"hùn","诩":"xǔ","诪":"zhōu,chóu","诫":"jiè","诬":"wū","语":"yǔ,yù","诮":"qiào","误":"wù","诰":"gào","诱":"yòu","诲":"huì","诳":"kuáng","说":"shuō,shuì,yuè","诵":"sòng","诶":"ēi,éi,ěi,èi,xī","请":"qǐng","诸":"zhū","诹":"zōu","诺":"nuò","读":"dú,dòu","诼":"zhuó","诽":"fěi","课":"kè","诿":"wěi","谀":"yú","谁":"shuí","谂":"shěn","调":"tiáo,diào,zhōu","谄":"chǎn","谅":"liàng","谆":"zhūn","谇":"suì","谈":"tán","谉":"shěn","谊":"yì","谋":"móu","谌":"chén,shèn","谍":"dié","谎":"huǎng","谏":"jiàn","谐":"xié","谑":"xuè","谒":"yè","谓":"wèi","谔":"è","谕":"yù","谖":"xuān","谗":"chán","谘":"zī","谙":"ān","谚":"yàn","谛":"dì","谜":"mí","谝":"piǎn","谞":"xū","谟":"mó","谠":"dǎng","谡":"sù","谢":"xiè","谣":"yáo","谤":"bàng","谥":"shì","谦":"qiān","谧":"mì","谨":"jǐn","谩":"mán","谪":"zhé","谫":"jiǎn","谬":"miù","谭":"tán","谮":"zèn","谯":"qiáo","谰":"lán","谱":"pǔ","谲":"jué","谳":"yàn","谴":"qiǎn","谵":"zhān","谶":"chèn","谷":"gǔ","谸":"qiān","谹":"hóng","谺":"xiā","谻":"jí","谼":"hóng","谽":"hān","谾":"hōng","谿":"xī","豀":"xī","豁":"huō,huò,huá","豂":"liáo","豃":"hǎn","豄":"dú","豅":"lóng","豆":"dòu","豇":"jiāng","豈":"qǐ,kǎi","豉":"chǐ","豊":"lǐ","豋":"dēng","豌":"wān","豍":"bī","豎":"shù","豏":"xiàn","豐":"fēng","豑":"zhì","豒":"zhì","豓":"yàn","豔":"yàn","豕":"shǐ","豖":"chù","豗":"huī","豘":"tún","豙":"yì","豚":"tún","豛":"yì","豜":"jiān","豝":"bā","豞":"hòu","豟":"è","豠":"chú","象":"xiàng","豢":"huàn","豣":"jiān,yàn","豤":"kěn","豥":"gāi","豦":"jù","豧":"fú","豨":"xī","豩":"bīn","豪":"háo","豫":"yù","豬":"zhū","豭":"jiā","豮":"fén","豯":"xī","豰":"hù","豱":"wēn","豲":"huán","豳":"bīn","豴":"dí","豵":"zōng","豶":"fén","豷":"yì","豸":"zhì","豹":"bào","豺":"chái","豻":"àn","豼":"pí","豽":"nà","豾":"pī","豿":"gǒu","貀":"nà","貁":"yòu","貂":"diāo","貃":"mò","貄":"sì","貅":"xiū","貆":"huán,huān","貇":"kěn,kūn","貈":"hé,mò","貉":"hé,háo,mò","貊":"mò","貋":"àn","貌":"mào","貍":"lí","貎":"ní","貏":"bǐ","貐":"yǔ","貑":"jiā","貒":"tuān,tuàn","貓":"māo,máo","貔":"pí","貕":"xī","貖":"yì","貗":"jù,lóu","貘":"mò","貙":"chū","貚":"tán","貛":"huān","貜":"jué","貝":"bèi","貞":"zhēn","貟":"yuán,yún,yùn","負":"fù","財":"cái","貢":"gòng","貣":"dài","貤":"yì,yí","貥":"háng","貦":"wán","貧":"pín","貨":"huò","販":"fàn","貪":"tān","貫":"guàn","責":"zé,zhài","貭":"zhì","貮":"èr","貯":"zhù","貰":"shì","貱":"bì","貲":"zī","貳":"èr","貴":"guì","貵":"piǎn","貶":"biǎn","買":"mǎi","貸":"dài","貹":"shèng","貺":"kuàng","費":"fèi","貼":"tiē","貽":"yí","貾":"chí","貿":"mào","賀":"hè","賁":"bì,bēn","賂":"lù","賃":"lìn","賄":"huì","賅":"gāi","賆":"pián","資":"zī","賈":"jiǎ,gǔ,jià","賉":"xù","賊":"zéi","賋":"jiǎo","賌":"gāi","賍":"zāng","賎":"jiàn","賏":"yīng","賐":"jùn","賑":"zhèn","賒":"shē","賓":"bīn","賔":"bīn","賕":"qiú","賖":"shē","賗":"chuàn","賘":"zāng","賙":"zhōu","賚":"lài","賛":"zàn","賜":"cì","賝":"chēn","賞":"shǎng","賟":"tiǎn","賠":"péi","賡":"gēng","賢":"xián","賣":"mài","賤":"jiàn","賥":"suì","賦":"fù","賧":"dǎn","賨":"cóng","賩":"cóng","質":"zhì","賫":"jī","賬":"zhàng","賭":"dǔ","賮":"jìn","賯":"xiōng,mín","賰":"chǔn","賱":"yǔn","賲":"bǎo","賳":"zāi","賴":"lài","賵":"fèng","賶":"càng","賷":"jī","賸":"shèng","賹":"ài","賺":"zhuàn,zuàn","賻":"fù","購":"gòu","賽":"sài","賾":"zé","賿":"liáo","贀":"yì","贁":"bài","贂":"chěn","贃":"wàn,zhuàn","贄":"zhì","贅":"zhuì","贆":"biāo","贇":"yūn","贈":"zèng","贉":"dàn","贊":"zàn","贋":"yàn","贌":"pú","贍":"shàn","贎":"wàn","贏":"yíng","贐":"jìn","贑":"gàn","贒":"xián","贓":"zāng","贔":"bì","贕":"dú","贖":"shú","贗":"yàn","贘":"shǎng","贙":"xuàn","贚":"lòng","贛":"gàn","贜":"zāng","贝":"bèi","贞":"zhēn","负":"fù","贠":"yuán,yùn","贡":"gòng","财":"cái","责":"zé,zhài","贤":"xián","败":"bài","账":"zhàng","货":"huò","质":"zhì","贩":"fàn","贪":"tān","贫":"pín","贬":"biǎn","购":"gòu","贮":"zhù","贯":"guàn","贰":"èr","贱":"jiàn","贲":"bì,bēn","贳":"shì","贴":"tiē","贵":"guì","贶":"kuàng","贷":"dài","贸":"mào","费":"fèi","贺":"hè","贻":"yí","贼":"zéi","贽":"zhì","贾":"jiǎ,gǔ","贿":"huì","赀":"zī","赁":"lìn","赂":"lù","赃":"zāng","资":"zī","赅":"gāi","赆":"jìn","赇":"qiú","赈":"zhèn","赉":"lài","赊":"shē","赋":"fù","赌":"dǔ","赍":"jī","赎":"shú","赏":"shǎng","赐":"cì","赑":"bì","赒":"zhōu","赓":"gēng","赔":"péi","赕":"dǎn","赖":"lài","赗":"fèng","赘":"zhuì","赙":"fù","赚":"zhuàn","赛":"sài","赜":"zé","赝":"yàn","赞":"zàn","赟":"yūn","赠":"zèng","赡":"shàn","赢":"yíng","赣":"gàn","赤":"chì","赥":"xī","赦":"shè","赧":"nǎn","赨":"tóng","赩":"xì","赪":"chēng","赫":"hè","赬":"chēng","赭":"zhě","赮":"xiá","赯":"táng","走":"zǒu","赱":"zǒu","赲":"lì","赳":"jiū","赴":"fù","赵":"zhào","赶":"gǎn","起":"qǐ","赸":"shàn","赹":"qióng","赺":"yǐn","赻":"xiǎn","赼":"zī","赽":"jué","赾":"qǐn","赿":"chí","趀":"cī","趁":"chèn","趂":"chèn","趃":"dié,tú","趄":"qiè,jū","超":"chāo","趆":"dī","趇":"xì","趈":"zhān","趉":"jué","越":"yuè","趋":"qū,cù","趌":"jí,jié","趍":"qū","趎":"chú","趏":"guā,huó","趐":"xuè","趑":"zī","趒":"tiào","趓":"duǒ","趔":"liè","趕":"gǎn","趖":"suō","趗":"cù","趘":"xí","趙":"zhào","趚":"sù","趛":"yǐn","趜":"jú","趝":"jiàn","趞":"què,qì,jí","趟":"tàng,tāng","趠":"chuō,zhuó","趡":"cuǐ","趢":"lù","趣":"qù,cù","趤":"dàng","趥":"qiū","趦":"zī","趧":"tí","趨":"qū,cù","趩":"chì","趪":"huáng","趫":"qiáo","趬":"qiāo","趭":"jiào","趮":"zào","趯":"tì,yuè","趰":"ěr","趱":"zǎn","趲":"zǎn","足":"zú","趴":"pā","趵":"bào,bō","趶":"kuà,wù","趷":"kē","趸":"dǔn","趹":"jué,guì","趺":"fū","趻":"chěn","趼":"jiǎn","趽":"fāng,fàng,páng","趾":"zhǐ","趿":"tā","跀":"yuè","跁":"bà,páo","跂":"qí,qǐ","跃":"yuè","跄":"qiāng,qiàng","跅":"tuò","跆":"tái","跇":"yì","跈":"jiàn,chén","跉":"líng","跊":"mèi","跋":"bá","跌":"diē","跍":"kū","跎":"tuó","跏":"jiā","跐":"cī,cǐ","跑":"pǎo,páo","跒":"qiǎ","跓":"zhù","跔":"jū","跕":"diǎn,tiē,dié","跖":"zhí","跗":"fū","跘":"pán,bàn","跙":"jū,jù,qiè","跚":"shān","跛":"bǒ","跜":"ní","距":"jù","跞":"lì,luò","跟":"gēn","跠":"yí","跡":"jì","跢":"dài,duò,duō,chí","跣":"xiǎn","跤":"jiāo","跥":"duò","跦":"zhū","跧":"quán","跨":"kuà","跩":"zhuǎi","跪":"guì","跫":"qióng","跬":"kuǐ","跭":"xiáng","跮":"dié","路":"lù","跰":"pián,bèng","跱":"zhì","跲":"jié","跳":"tiào,táo","跴":"cǎi","践":"jiàn","跶":"dá","跷":"qiāo","跸":"bì","跹":"xiān","跺":"duò","跻":"jī","跼":"jú","跽":"jì","跾":"shū,chōu","跿":"tú","踀":"chuò","踁":"jìng","踂":"niè","踃":"xiāo","踄":"bù","踅":"xué","踆":"qūn","踇":"mǔ","踈":"shū","踉":"liáng,liàng","踊":"yǒng","踋":"jiǎo","踌":"chóu","踍":"qiāo","踎":"móu","踏":"tà","踐":"jiàn","踑":"jī","踒":"wō","踓":"wěi","踔":"chuō","踕":"jié","踖":"jí","踗":"niè","踘":"jū","踙":"niè","踚":"lún","踛":"lù","踜":"lèng","踝":"huái","踞":"jù","踟":"chí","踠":"wǎn","踡":"quán","踢":"tī","踣":"bó","踤":"zú","踥":"qiè","踦":"qī","踧":"cù","踨":"zōng","踩":"cǎi","踪":"zōng","踫":"pèng","踬":"zhì","踭":"zhēng","踮":"diǎn","踯":"zhí","踰":"yú","踱":"duó","踲":"dùn","踳":"chuǎn","踴":"yǒng","踵":"zhǒng","踶":"dì","踷":"zhě","踸":"chěn","踹":"chuài","踺":"jiàn","踻":"guā","踼":"táng","踽":"jǔ","踾":"fú","踿":"cù","蹀":"dié","蹁":"pián","蹂":"róu","蹃":"nuò","蹄":"tí","蹅":"chǎ","蹆":"tuǐ","蹇":"jiǎn","蹈":"dǎo","蹉":"cuō","蹊":"qī,xī","蹋":"tà","蹌":"qiāng","蹍":"niǎn","蹎":"diān","蹏":"tí","蹐":"jí","蹑":"niè","蹒":"pán","蹓":"liū","蹔":"zàn","蹕":"bì","蹖":"chōng","蹗":"lù","蹘":"liáo","蹙":"cù","蹚":"tāng","蹛":"dài","蹜":"sù","蹝":"xǐ","蹞":"kuǐ","蹟":"jì","蹠":"zhí","蹡":"qiāng","蹢":"dí","蹣":"pán","蹤":"zōng","蹥":"lián","蹦":"bèng","蹧":"zāo","蹨":"niǎn","蹩":"bié","蹪":"tuí","蹫":"jú","蹬":"dēng","蹭":"cèng","蹮":"xiān","蹯":"fán","蹰":"chú","蹱":"zhōng","蹲":"dūn","蹳":"bō","蹴":"cù","蹵":"cù","蹶":"jué,juě","蹷":"jué","蹸":"lìn","蹹":"tà","蹺":"qiāo","蹻":"qiāo","蹼":"pǔ","蹽":"liāo","蹾":"dūn","蹿":"cuān","躀":"guàn","躁":"zào","躂":"tà","躃":"bì","躄":"bì","躅":"zhú","躆":"jù","躇":"chú","躈":"qiào","躉":"dǔn","躊":"chóu","躋":"jī","躌":"wǔ","躍":"yuè","躎":"niǎn","躏":"lìn","躐":"liè","躑":"zhí","躒":"lì,luò","躓":"zhì","躔":"chán","躕":"chú","躖":"duàn","躗":"wèi","躘":"lóng,lǒng","躙":"lìn","躚":"xiān","躛":"wèi","躜":"zuān","躝":"lán","躞":"xiè","躟":"ráng","躠":"sǎ,xiè","躡":"niè","躢":"tà","躣":"qú","躤":"jí","躥":"cuān","躦":"zuān","躧":"xǐ","躨":"kuí","躩":"jué","躪":"lìn","身":"shēn","躬":"gōng","躭":"dān","躮":"fēn","躯":"qū","躰":"tǐ","躱":"duǒ","躲":"duǒ","躳":"gōng","躴":"láng","躵":"rěn","躶":"luǒ","躷":"ǎi","躸":"jī","躹":"jū","躺":"tǎng","躻":"kōng","躼":"lào","躽":"yǎn","躾":"měi","躿":"kāng","軀":"qū","軁":"lóu","軂":"lào","軃":"duǒ","軄":"zhí","軅":"yàn","軆":"tǐ","軇":"dào","軈":"yīng","軉":"yù","車":"chē,jū","軋":"yà,zhá,gá","軌":"guǐ","軍":"jūn","軎":"wèi","軏":"yuè","軐":"xìn,xiàn","軑":"dài","軒":"xuān","軓":"fàn,guǐ","軔":"rèn","軕":"shān","軖":"kuáng","軗":"shū","軘":"tún","軙":"chén","軚":"dài","軛":"è","軜":"nà","軝":"qí","軞":"máo","軟":"ruǎn","軠":"kuáng","軡":"qián","転":"zhuàn,zhuǎn","軣":"hōng","軤":"hū","軥":"qú","軦":"kuàng","軧":"dǐ","軨":"líng","軩":"dài","軪":"āo,ào","軫":"zhěn","軬":"fàn","軭":"kuāng","軮":"yǎng","軯":"pēng","軰":"bèi","軱":"gū","軲":"gū","軳":"páo","軴":"zhù","軵":"rǒng","軶":"è","軷":"bá","軸":"zhóu,zhòu","軹":"zhǐ","軺":"yáo","軻":"kē,kě","軼":"yì,dié","軽":"qīng","軾":"shì","軿":"píng","輀":"ér","輁":"gǒng","輂":"jú","較":"jiào","輄":"guāng","輅":"lù","輆":"kǎi","輇":"quán","輈":"zhōu","載":"zài","輊":"zhì","輋":"shē","輌":"liàng","輍":"yù","輎":"shāo","輏":"yóu","輐":"wàn","輑":"yǐn","輒":"zhé","輓":"wǎn","輔":"fǔ","輕":"qīng","輖":"zhōu","輗":"ní","輘":"líng","輙":"zhé","輚":"hàn","輛":"liàng","輜":"zī","輝":"huī","輞":"wǎng","輟":"chuò","輠":"guǒ","輡":"kǎn","輢":"yǐ","輣":"péng","輤":"qiàn","輥":"gǔn","輦":"niǎn","輧":"píng","輨":"guǎn","輩":"bèi","輪":"lún","輫":"pái","輬":"liáng","輭":"ruǎn","輮":"róu","輯":"jí","輰":"yáng","輱":"xián","輲":"chuán","輳":"còu","輴":"chūn","輵":"gé","輶":"yóu","輷":"hōng","輸":"shū","輹":"fù","輺":"zī","輻":"fú","輼":"wēn","輽":"fàn","輾":"zhǎn","輿":"yú","轀":"wēn","轁":"tāo","轂":"gǔ","轃":"zhēn","轄":"xiá","轅":"yuán","轆":"lù","轇":"jiāo","轈":"cháo","轉":"zhuǎn","轊":"wèi","轋":"hūn","轌":"xuě","轍":"zhé","轎":"jiào","轏":"zhàn","轐":"bú","轑":"lǎo","轒":"fén","轓":"fān","轔":"lín","轕":"gé","轖":"sè","轗":"kǎn","轘":"huàn","轙":"yǐ","轚":"jí","轛":"duì","轜":"ér","轝":"yú","轞":"jiàn","轟":"hōng","轠":"léi","轡":"pèi","轢":"lì","轣":"lì","轤":"lú","轥":"lìn","车":"chē,jū","轧":"yà,zhá","轨":"guǐ","轩":"xuān","轪":"dài","轫":"rèn","转":"zhuǎn,zhuàn,zhuǎi","轭":"è","轮":"lún","软":"ruǎn","轰":"hōng","轱":"gū","轲":"kē","轳":"lú","轴":"zhóu,zhòu","轵":"zhǐ","轶":"yì","轷":"hū","轸":"zhěn","轹":"lì","轺":"yáo","轻":"qīng","轼":"shì","载":"zài,zǎi","轾":"zhì","轿":"jiào","辀":"zhōu","辁":"quán","辂":"lù","较":"jiào","辄":"zhé","辅":"fǔ","辆":"liàng","辇":"niǎn","辈":"bèi","辉":"huī","辊":"gǔn","辋":"wǎng","辌":"liáng","辍":"chuò","辎":"zī","辏":"còu","辐":"fú","辑":"jí","辒":"wēn","输":"shū","辔":"pèi","辕":"yuán","辖":"xiá","辗":"zhǎn,niǎn","辘":"lù","辙":"zhé","辚":"lín","辛":"xīn","辜":"gū","辝":"cí","辞":"cí","辟":"pì,bì","辠":"zuì","辡":"biàn","辢":"là","辣":"là","辤":"cí","辥":"xuē","辦":"bàn","辧":"biàn","辨":"biàn","辩":"biàn","辪":"xuē","辫":"biàn","辬":"bān","辭":"cí","辮":"biàn","辯":"biàn","辰":"chén","辱":"rǔ","農":"nóng","辳":"nóng","辴":"zhěn","辵":"chuò","辶":"chuò","辷":"yī","辸":"réng","边":"biān","辺":"dào,biān","辻":"shi","込":"yū","辽":"liáo","达":"dá","辿":"chān","迀":"gān","迁":"qiān","迂":"yū","迃":"yū","迄":"qì","迅":"xùn","迆":"yǐ,yí","过":"guò,guo,guō","迈":"mài","迉":"qī","迊":"zā","迋":"wàng,kuāng","迌":"tù","迍":"zhūn","迎":"yíng","迏":"dá","运":"yùn","近":"jìn","迒":"háng","迓":"yà","返":"fǎn","迕":"wǔ","迖":"dá","迗":"é","还":"hái,huán","这":"zhè,zhèi","迚":"dá","进":"jìn","远":"yuǎn,yuàn","违":"wéi","连":"lián","迟":"chí","迠":"chè","迡":"chí","迢":"tiáo","迣":"zhì,lì","迤":"yǐ,yí","迥":"jiǒng","迦":"jiā","迧":"chén","迨":"dài","迩":"ěr","迪":"dí","迫":"pò,pǎi","迬":"zhù,wǎng","迭":"dié","迮":"zé","迯":"táo","述":"shù","迱":"yǐ,yí","迲":"null","迳":"jìng","迴":"huí","迵":"dòng","迶":"yòu","迷":"mí","迸":"bèng","迹":"jì","迺":"nǎi","迻":"yí","迼":"jié","追":"zhuī,duī","迾":"liè","迿":"xùn","退":"tuì","送":"sòng","适":"shì","逃":"táo","逄":"páng","逅":"hòu","逆":"nì","逇":"dùn","逈":"jiǒng","选":"xuǎn","逊":"xùn","逋":"bū","逌":"yōu","逍":"xiāo","逎":"qiú","透":"tòu","逐":"zhú","逑":"qiú","递":"dì","逓":"dì","途":"tú","逕":"jìng","逖":"tì","逗":"dòu","逘":"yǐ","這":"zhè","通":"tōng","逛":"guàng","逜":"wǔ","逝":"shì","逞":"chěng","速":"sù","造":"zào","逡":"qūn","逢":"féng","連":"lián","逤":"suò","逥":"huí","逦":"lǐ","逧":"gǔ","逨":"lái","逩":"bèn","逪":"cuò","逫":"zhú","逬":"bèng","逭":"huàn","逮":"dài","逯":"lù","逰":"yóu","週":"zhōu","進":"jìn","逳":"yù","逴":"chuō","逵":"kuí","逶":"wēi","逷":"tì","逸":"yì","逹":"dá","逺":"yuǎn","逻":"luó","逼":"bī","逽":"nuò","逾":"yú","逿":"dàng","遀":"suí","遁":"dùn","遂":"suì","遃":"yǎn","遄":"chuán","遅":"chí","遆":"dì,tí","遇":"yù","遈":"shí","遉":"zhēn","遊":"yóu","運":"yùn","遌":"è","遍":"biàn","過":"guò","遏":"è","遐":"xiá","遑":"huáng","遒":"qiú","道":"dào","達":"dá","違":"wéi","遖":"nán","遗":"yí","遘":"gòu","遙":"yáo","遚":"chòu","遛":"liù","遜":"xùn","遝":"tà","遞":"dì","遟":"chí","遠":"yuǎn","遡":"sù","遢":"tà","遣":"qiǎn","遤":"mǎ","遥":"yáo","遦":"guàn","遧":"zhāng","遨":"áo","適":"shì","遪":"cà","遫":"chì","遬":"sù","遭":"zāo","遮":"zhē","遯":"dùn","遰":"dì","遱":"lóu","遲":"chí","遳":"cuō","遴":"lín","遵":"zūn","遶":"rào","遷":"qiān","選":"xuǎn","遹":"yù","遺":"yí","遻":"è","遼":"liáo","遽":"jù","遾":"shì","避":"bì","邀":"yāo","邁":"mài","邂":"xiè","邃":"suì","還":"huán,hái","邅":"zhān","邆":"téng","邇":"ěr","邈":"miǎo","邉":"biān","邊":"biān","邋":"lā","邌":"lí,chí","邍":"yuán","邎":"yáo","邏":"luó","邐":"lǐ","邑":"yì","邒":"tíng","邓":"dèng","邔":"qǐ","邕":"yōng","邖":"shān","邗":"hán","邘":"yú","邙":"máng","邚":"rú","邛":"qióng","邜":"xī","邝":"kuàng","邞":"fū","邟":"kàng,háng","邠":"bīn","邡":"fāng","邢":"xíng","那":"nà,nǎ,nèi,nā","邤":"xīn","邥":"shěn","邦":"bāng","邧":"yuán","邨":"cūn","邩":"huǒ","邪":"xié,yá,yé,yú,xú","邫":"bāng","邬":"wū","邭":"jù","邮":"yóu","邯":"hán","邰":"tái","邱":"qiū","邲":"bì","邳":"pī","邴":"bǐng","邵":"shào","邶":"bèi","邷":"wǎ","邸":"dǐ","邹":"zōu","邺":"yè","邻":"lín","邼":"kuāng","邽":"guī","邾":"zhū","邿":"shī","郀":"kū","郁":"yù","郂":"gāi,hái","郃":"hé","郄":"qiè,xì","郅":"zhì","郆":"jí","郇":"xún,huán","郈":"hòu","郉":"xíng","郊":"jiāo","郋":"xí","郌":"guī","郍":"nà","郎":"láng,làng","郏":"jiá","郐":"kuài","郑":"zhèng","郒":"láng","郓":"yùn","郔":"yán","郕":"chéng","郖":"dòu","郗":"xī","郘":"lǚ","郙":"fǔ","郚":"wú","郛":"fú","郜":"gào","郝":"hǎo","郞":"láng","郟":"jiá","郠":"gěng","郡":"jùn","郢":"yǐng","郣":"bó","郤":"xì","郥":"bèi","郦":"lì,zhí","郧":"yún","部":"bù","郩":"xiáo,ǎo","郪":"qī","郫":"pí","郬":"qīng","郭":"guō","郮":"zhōu","郯":"tán","郰":"zōu","郱":"píng","郲":"lái","郳":"ní","郴":"chēn","郵":"yóu","郶":"bù","郷":"xiāng","郸":"dān","郹":"jú","郺":"yōng","郻":"qiāo","郼":"yī","都":"dōu,dū","郾":"yǎn","郿":"méi","鄀":"ruò","鄁":"bèi","鄂":"è","鄃":"shū","鄄":"juàn","鄅":"yǔ","鄆":"yùn","鄇":"hóu","鄈":"kuí","鄉":"xiāng","鄊":"xiāng","鄋":"sōu","鄌":"táng","鄍":"míng","鄎":"xī","鄏":"rǔ","鄐":"chù","鄑":"zī","鄒":"zōu","鄓":"yì","鄔":"wū","鄕":"xiāng","鄖":"yún","鄗":"hào","鄘":"yōng","鄙":"bǐ","鄚":"mào","鄛":"cháo","鄜":"fū","鄝":"liǎo","鄞":"yín","鄟":"zhuān","鄠":"hù","鄡":"qiāo","鄢":"yān","鄣":"zhāng","鄤":"màn","鄥":"qiāo","鄦":"xǔ","鄧":"dèng","鄨":"bì","鄩":"xún","鄪":"bì","鄫":"zēng","鄬":"wéi","鄭":"zhèng","鄮":"mào","鄯":"shàn","鄰":"lín","鄱":"pó","鄲":"dān","鄳":"méng","鄴":"yè","鄵":"cào","鄶":"kuài","鄷":"fēng","鄸":"méng","鄹":"zōu","鄺":"kuàng","鄻":"liǎn","鄼":"zàn","鄽":"chán","鄾":"yōu","鄿":"qí","酀":"yàn","酁":"chán","酂":"cuó,zàn","酃":"líng","酄":"huān","酅":"xī","酆":"fēng","酇":"cuó,zàn","酈":"lì","酉":"yǒu","酊":"dīng,dǐng","酋":"qiú","酌":"zhuó","配":"pèi","酎":"zhòu","酏":"yǐ","酐":"gān","酑":"yú","酒":"jiǔ","酓":"yǎn","酔":"zuì","酕":"máo","酖":"dān","酗":"xù","酘":"dòu","酙":"zhēn","酚":"fēn","酛":"yuán","酜":"fū","酝":"yùn","酞":"tài","酟":"tiān","酠":"qiǎ","酡":"tuó","酢":"zuò","酣":"hān","酤":"gū","酥":"sū","酦":"pō","酧":"chóu","酨":"zài","酩":"mǐng","酪":"lào","酫":"chuò","酬":"chóu","酭":"yòu","酮":"tóng","酯":"zhǐ","酰":"xiān","酱":"jiàng","酲":"chéng","酳":"yìn","酴":"tú","酵":"jiào","酶":"méi","酷":"kù","酸":"suān","酹":"lèi","酺":"pú","酻":"zuì","酼":"hǎi","酽":"yàn","酾":"shī","酿":"niàng","醀":"wéi","醁":"lù","醂":"lǎn","醃":"yān","醄":"táo","醅":"pēi","醆":"zhǎn","醇":"chún","醈":"tán,dàn","醉":"zuì","醊":"zhuì","醋":"cù","醌":"kūn","醍":"tí,tǐ","醎":"xián","醏":"dū","醐":"hú","醑":"xǔ","醒":"xǐng","醓":"tǎn","醔":"qiú,chōu","醕":"chún","醖":"yùn","醗":"pō,fā","醘":"kē","醙":"sōu","醚":"mí","醛":"quán","醜":"chǒu","醝":"cuō","醞":"yùn","醟":"yòng","醠":"àng","醡":"zhà","醢":"hǎi","醣":"táng","醤":"jiàng","醥":"piǎo","醦":"chǎn,chěn","醧":"yù","醨":"lí","醩":"zāo","醪":"láo","醫":"yī","醬":"jiàng","醭":"bú","醮":"jiào","醯":"xī","醰":"tán","醱":"pō,fā","醲":"nóng","醳":"yì,shì","醴":"lǐ","醵":"jù","醶":"yàn,liǎn,xiān","醷":"yì","醸":"niàng","醹":"rú","醺":"xūn","醻":"chóu","醼":"yàn","醽":"líng","醾":"mí","醿":"mí","釀":"niàng,niáng","釁":"xìn","釂":"jiào","釃":"shī","釄":"mí","釅":"yàn","釆":"biàn","采":"cǎi,cài","釈":"shì","釉":"yòu","释":"shì","釋":"shì","里":"lǐ","重":"zhòng,chóng","野":"yě","量":"liàng,liáng,liang","釐":"lí,xǐ,xī","金":"jīn","釒":"jīn","釓":"gá","釔":"yǐ","釕":"liǎo,liào","釖":"dāo","釗":"zhāo","釘":"dīng,dìng","釙":"pō","釚":"qiú","釛":"hé","釜":"fǔ","針":"zhēn","釞":"zhí","釟":"bā","釠":"luàn","釡":"fǔ","釢":"nǎi","釣":"diào","釤":"shān,shàn","釥":"qiǎo,jiǎo","釦":"kòu","釧":"chuàn","釨":"zǐ","釩":"fán","釪":"huá,yú","釫":"huá,wū","釬":"hàn","釭":"gāng","釮":"qí","釯":"máng","釰":"rì,rèn,jiàn","釱":"dì,dài","釲":"sì","釳":"xì","釴":"yì","釵":"chāi","釶":"shī,yí","釷":"tǔ","釸":"xī","釹":"nǚ","釺":"qiān","釻":"qiú","釼":"rì,rèn,jiàn","釽":"pī,zhāo","釾":"yé,yá","釿":"jīn","鈀":"bǎ","鈁":"fāng","鈂":"chén","鈃":"xíng","鈄":"dǒu","鈅":"yuè","鈆":"qiān","鈇":"fū","鈈":"bù","鈉":"nà","鈊":"xīn","鈋":"é","鈌":"jué","鈍":"dùn","鈎":"gōu","鈏":"yǐn","鈐":"qián","鈑":"bǎn","鈒":"sà","鈓":"rèn","鈔":"chāo","鈕":"niǔ","鈖":"fēn","鈗":"yǔn","鈘":"yǐ","鈙":"qín","鈚":"pī","鈛":"guō","鈜":"hóng","鈝":"yín","鈞":"jūn","鈟":"diào","鈠":"yì","鈡":"zhōng","鈢":"xǐ","鈣":"gài","鈤":"rì","鈥":"huǒ","鈦":"tài","鈧":"kàng","鈨":"yuán","鈩":"lú","鈪":"è","鈫":"qín","鈬":"duó","鈭":"zī","鈮":"ní","鈯":"tú","鈰":"shì","鈱":"mín","鈲":"gū","鈳":"kē","鈴":"líng","鈵":"bǐng","鈶":"sì","鈷":"gǔ","鈸":"bó","鈹":"pí","鈺":"yù","鈻":"sì","鈼":"zuó","鈽":"bū","鈾":"yóu","鈿":"diàn","鉀":"jiǎ","鉁":"zhēn","鉂":"shǐ","鉃":"shì","鉄":"tiě","鉅":"jù","鉆":"zuān","鉇":"shī","鉈":"tā,tuó","鉉":"xuàn","鉊":"zhāo","鉋":"bào,páo","鉌":"hé","鉍":"bì","鉎":"shēng","鉏":"chú","鉐":"shí","鉑":"bó","鉒":"zhù","鉓":"chì","鉔":"zā","鉕":"pǒ","鉖":"tóng","鉗":"qián","鉘":"fú","鉙":"zhǎi","鉚":"mǎo","鉛":"qiān","鉜":"fú","鉝":"lì","鉞":"yuè","鉟":"pī","鉠":"yāng","鉡":"bàn","鉢":"bō","鉣":"jié","鉤":"gōu","鉥":"shù","鉦":"zhēng","鉧":"mǔ","鉨":"xǐ","鉩":"xǐ","鉪":"dì","鉫":"jiā","鉬":"mù","鉭":"tǎn","鉮":"shén","鉯":"yǐ","鉰":"sī","鉱":"kuàng","鉲":"kǎ","鉳":"běi","鉴":"jiàn","鉵":"tóng","鉶":"xíng","鉷":"hóng","鉸":"jiǎo","鉹":"chǐ","鉺":"ěr","鉻":"gè","鉼":"bǐng,píng","鉽":"shì","鉾":"máo","鉿":"hā,kē","銀":"yín","銁":"jūn","銂":"zhōu","銃":"chòng","銄":"xiǎng,jiōng","銅":"tóng","銆":"mò","銇":"lèi","銈":"jī","銉":"yù,sì","銊":"xù,huì","銋":"rén,rěn","銌":"zùn","銍":"zhì","銎":"qióng","銏":"shàn,shuò","銐":"chì,lì","銑":"xiǎn,xǐ","銒":"xíng","銓":"quán","銔":"pī","銕":"tiě","銖":"zhū","銗":"hóu,xiàng","銘":"míng","銙":"kuǎ","銚":"diào,tiáo,yáo","銛":"xiān,kuò,tiǎn,guā","銜":"xián","銝":"xiū","銞":"jūn","銟":"chā","銠":"lǎo","銡":"jí","銢":"pǐ","銣":"rú","銤":"mǐ","銥":"yī","銦":"yīn","銧":"guāng","銨":"ǎn","銩":"diū","銪":"yǒu","銫":"sè","銬":"kào","銭":"qián","銮":"luán","銯":"sī","銰":"āi","銱":"diào","銲":"hàn","銳":"ruì","銴":"shì,zhì","銵":"kēng","銶":"qiú","銷":"xiāo","銸":"zhé,niè","銹":"xiù","銺":"zàng","銻":"tī","銼":"cuò","銽":"xiān,kuò,tiǎn,guā","銾":"hòng,gǒng","銿":"zhōng,yōng","鋀":"tōu,tù,dòu","鋁":"lǚ","鋂":"méi,méng","鋃":"láng","鋄":"wàn,jiǎn","鋅":"xīn","鋆":"yún","鋇":"bèi","鋈":"wù","鋉":"sù","鋊":"yù","鋋":"chán","鋌":"tǐng,dìng","鋍":"bó","鋎":"hàn","鋏":"jiá","鋐":"hóng","鋑":"juān,jiān,cuān","鋒":"fēng","鋓":"chān","鋔":"wǎn","鋕":"zhì","鋖":"sī,tuó","鋗":"xuān,juān,juàn","鋘":"huá,wú,wū","鋙":"wú","鋚":"tiáo","鋛":"kuàng","鋜":"zhuó,chuò","鋝":"lüè","鋞":"xíng,xìng,jīng","鋟":"qǐn","鋠":"shèn","鋡":"hán","鋢":"lüè","鋣":"yé","鋤":"chú","鋥":"zèng","鋦":"jū,jú","鋧":"xiàn","鋨":"é","鋩":"máng","鋪":"pū,pù","鋫":"lí","鋬":"pàn","鋭":"ruì","鋮":"chéng","鋯":"gào","鋰":"lǐ","鋱":"tè","鋲":"bīng","鋳":"zhù","鋴":"zhèn","鋵":"tū","鋶":"liǔ","鋷":"zuì,niè","鋸":"jù,jū","鋹":"chǎng","鋺":"yuǎn,yuān,wǎn,wān","鋻":"jiān,jiàn","鋼":"gāng,gàng","鋽":"diào","鋾":"táo","鋿":"shǎng","錀":"lún","錁":"kè","錂":"líng","錃":"pī","錄":"lù","錅":"lí","錆":"qīng","錇":"péi","錈":"juǎn","錉":"mín","錊":"zuì","錋":"péng","錌":"àn","錍":"pī","錎":"xiàn","錏":"yā","錐":"zhuī","錑":"lèi","錒":"ā","錓":"kōng","錔":"tà","錕":"kūn","錖":"dú","錗":"nèi","錘":"chuí","錙":"zī","錚":"zhēng","錛":"bēn","錜":"niè","錝":"cóng","錞":"chún","錟":"tán","錠":"dìng","錡":"qí","錢":"qián","錣":"zhuì","錤":"jī","錥":"yù","錦":"jǐn","錧":"guǎn","錨":"máo","錩":"chāng","錪":"tiǎn","錫":"xī","錬":"liàn","錭":"diāo","錮":"gù","錯":"cuò","錰":"shù","錱":"zhēn","録":"lù","錳":"měng","錴":"lù","錵":"huā","錶":"biǎo","錷":"gá","錸":"lái","錹":"kěn","錺":"fāng","錻":"bū","錼":"nài","錽":"wàn","錾":"zàn","錿":"hǔ","鍀":"dé","鍁":"xiān","鍂":"piān","鍃":"huò","鍄":"liàng","鍅":"fǎ","鍆":"mén","鍇":"kǎi","鍈":"yāng","鍉":"chí","鍊":"liàn","鍋":"guō","鍌":"xiǎn","鍍":"dù","鍎":"tú","鍏":"wéi","鍐":"zōng","鍑":"fù","鍒":"róu","鍓":"jí","鍔":"è","鍕":"jūn","鍖":"chěn","鍗":"tí","鍘":"zhá","鍙":"hù","鍚":"yáng","鍛":"duàn","鍜":"xiá","鍝":"yú","鍞":"kēng","鍟":"shēng","鍠":"huáng","鍡":"wěi","鍢":"fù","鍣":"zhāo","鍤":"chā","鍥":"qiè","鍦":"shī","鍧":"hōng","鍨":"kuí","鍩":"nuò","鍪":"móu","鍫":"qiāo","鍬":"qiāo","鍭":"hóu","鍮":"tōu","鍯":"cōng","鍰":"huán","鍱":"yè","鍲":"mín","鍳":"jiàn","鍴":"duān","鍵":"jiàn","鍶":"sī","鍷":"kuí","鍸":"hú","鍹":"xuān","鍺":"zhě","鍻":"jié","鍼":"zhēn","鍽":"biān","鍾":"zhōng","鍿":"zī","鎀":"xiū","鎁":"yé","鎂":"měi","鎃":"pài","鎄":"āi","鎅":"jiè","鎆":"qián","鎇":"méi","鎈":"cuō,chā","鎉":"dā,tà","鎊":"bàng","鎋":"xiá","鎌":"lián","鎍":"suǒ,sè","鎎":"kài","鎏":"liú","鎐":"yáo,zú","鎑":"yè,tà,gé","鎒":"nòu","鎓":"wēng","鎔":"róng","鎕":"táng","鎖":"suǒ","鎗":"qiāng,chēng","鎘":"gé,lì","鎙":"shuò","鎚":"chuí","鎛":"bó","鎜":"pán","鎝":"dā","鎞":"bī,bì,pī","鎟":"sǎng","鎠":"gāng","鎡":"zī","鎢":"wū","鎣":"yíng","鎤":"huàng","鎥":"tiáo","鎦":"liú,liù","鎧":"kǎi","鎨":"sǔn","鎩":"shā","鎪":"sōu","鎫":"wàn,jiǎn","鎬":"gǎo,hào","鎭":"zhèn","鎮":"zhèn","鎯":"láng","鎰":"yì","鎱":"yuán","鎲":"tǎng","鎳":"niè","鎴":"xí","鎵":"jiā","鎶":"gē","鎷":"mǎ","鎸":"juān","鎹":"sòng","鎺":"zǔ","鎻":"suǒ","鎼":"xià","鎽":"fēng","鎾":"wēn","鎿":"ná","鏀":"lǔ","鏁":"suǒ","鏂":"ōu","鏃":"zú,chuò","鏄":"tuán","鏅":"xiū,xiù","鏆":"guàn","鏇":"xuàn","鏈":"liàn","鏉":"shòu,sōu","鏊":"ào","鏋":"mǎn","鏌":"mò","鏍":"luó","鏎":"bì","鏏":"wèi","鏐":"liú","鏑":"dí,dī","鏒":"sǎn,qiāo,càn","鏓":"cōng","鏔":"yí","鏕":"lù,áo","鏖":"áo","鏗":"kēng","鏘":"qiāng","鏙":"cuī","鏚":"qī","鏛":"shǎng","鏜":"tāng,táng","鏝":"màn","鏞":"yōng","鏟":"chǎn","鏠":"fēng","鏡":"jìng","鏢":"biāo","鏣":"shù","鏤":"lòu","鏥":"xiù","鏦":"cōng","鏧":"lóng","鏨":"zàn","鏩":"jiàn,zàn","鏪":"cáo","鏫":"lí","鏬":"xià","鏭":"xī","鏮":"kāng","鏯":"shuǎng","鏰":"bèng","鏱":"zhāng","鏲":"qiān","鏳":"zhēng","鏴":"lù","鏵":"huá","鏶":"jí","鏷":"pú","鏸":"huì,suì,ruì","鏹":"qiǎng,qiāng","鏺":"pō","鏻":"lín","鏼":"sè","鏽":"xiù","鏾":"sǎn,xiàn,sà","鏿":"chēng","鐀":"guì","鐁":"sī","鐂":"liú","鐃":"náo","鐄":"huáng","鐅":"piě","鐆":"suì","鐇":"fán","鐈":"qiáo","鐉":"quān","鐊":"xī","鐋":"tàng","鐌":"xiàng","鐍":"jué","鐎":"jiāo","鐏":"zūn","鐐":"liào","鐑":"qì","鐒":"láo","鐓":"duī","鐔":"xín","鐕":"zān","鐖":"jī","鐗":"jiǎn","鐘":"zhōng","鐙":"dèng","鐚":"yā","鐛":"yǐng","鐜":"duī","鐝":"jué","鐞":"nòu","鐟":"zān","鐠":"pǔ","鐡":"tiě","鐢":"fán","鐣":"chēng","鐤":"dǐng","鐥":"shàn","鐦":"kāi","鐧":"jiǎn","鐨":"fèi","鐩":"suì","鐪":"lǔ","鐫":"juān","鐬":"huì","鐭":"yù","鐮":"lián","鐯":"zhuō","鐰":"qiāo","鐱":"jiàn","鐲":"zhuó","鐳":"léi","鐴":"bì","鐵":"tiě","鐶":"huán","鐷":"yè","鐸":"duó","鐹":"guò","鐺":"dāng,chēng","鐻":"jù","鐼":"fén","鐽":"dá","鐾":"bèi","鐿":"yì","鑀":"ài","鑁":"zōng","鑂":"xùn","鑃":"diào","鑄":"zhù","鑅":"héng","鑆":"zhuì","鑇":"jī","鑈":"niè","鑉":"hé","鑊":"huò","鑋":"qīng","鑌":"bīn","鑍":"yīng","鑎":"guì","鑏":"níng","鑐":"xū","鑑":"jiàn","鑒":"jiàn","鑓":"qiǎn","鑔":"chǎ","鑕":"zhì","鑖":"miè","鑗":"lí","鑘":"léi","鑙":"jī","鑚":"zuān","鑛":"kuàng","鑜":"shǎng","鑝":"péng","鑞":"là","鑟":"dú","鑠":"shuò","鑡":"chuò","鑢":"lǜ","鑣":"biāo","鑤":"bào","鑥":"lǔ","鑦":"xián","鑧":"kuān","鑨":"lóng","鑩":"è","鑪":"lú","鑫":"xīn","鑬":"jiàn","鑭":"lán","鑮":"bó","鑯":"jiān","鑰":"yuè","鑱":"chán","鑲":"xiāng","鑳":"jiàn","鑴":"xī","鑵":"guàn","鑶":"cáng","鑷":"niè","鑸":"lěi","鑹":"cuān","鑺":"qú","鑻":"pàn","鑼":"luó","鑽":"zuān","鑾":"luán","鑿":"záo","钀":"niè","钁":"jué","钂":"tǎng","钃":"zhú","钄":"làn","钅":"jīn","钆":"gá","钇":"yǐ","针":"zhēn","钉":"dīng,dìng","钊":"zhāo","钋":"pō","钌":"liǎo,liào","钍":"tǔ","钎":"qiān","钏":"chuàn","钐":"shān,shàn","钑":"sà,xì","钒":"fán","钓":"diào","钔":"mén","钕":"nǚ","钖":"yáng","钗":"chāi","钘":"xíng","钙":"gài","钚":"bù","钛":"tài","钜":"jù","钝":"dùn","钞":"chāo","钟":"zhōng","钠":"nà","钡":"bèi","钢":"gāng,gàng","钣":"bǎn","钤":"qián","钥":"yuè,yào","钦":"qīn","钧":"jūn","钨":"wū","钩":"gōu","钪":"kàng","钫":"fāng","钬":"huǒ","钭":"dǒu","钮":"niǔ","钯":"bǎ,pá","钰":"yù","钱":"qián","钲":"zhēng,zhèng","钳":"qián","钴":"gǔ","钵":"bō","钶":"kē","钷":"pǒ","钸":"bū","钹":"bó","钺":"yuè","钻":"zuān,zuàn","钼":"mù","钽":"tǎn","钾":"jiǎ","钿":"diàn,tián","铀":"yóu","铁":"tiě","铂":"bó","铃":"líng","铄":"shuò","铅":"qiān,yán","铆":"mǎo","铇":"bào,páo","铈":"shì","铉":"xuàn","铊":"tā,tuó","铋":"bì","铌":"ní","铍":"pí,pī","铎":"duó","铏":"xíng","铐":"kào","铑":"lǎo","铒":"ěr","铓":"máng","铔":"yā,yà","铕":"yǒu","铖":"chéng","铗":"jiá","铘":"yé","铙":"náo","铚":"zhì","铛":"dāng,chēng","铜":"tóng","铝":"lǚ","铞":"diào","铟":"yīn","铠":"kǎi","铡":"zhá","铢":"zhū","铣":"xiǎn,xǐ","铤":"tǐng,dìng","铥":"diū","铦":"xiān,kuò,tiǎn,guā","铧":"huá","铨":"quán","铩":"shā","铪":"hā,kē","铫":"diào,tiáo,yáo","铬":"gè","铭":"míng","铮":"zhēng","铯":"sè","铰":"jiǎo","铱":"yī","铲":"chǎn","铳":"chòng","铴":"tàng,tāng","铵":"ǎn","银":"yín","铷":"rú","铸":"zhù","铹":"láo","铺":"pū,pù","铻":"wú","铼":"lái","铽":"tè","链":"liàn","铿":"kēng","销":"xiāo","锁":"suǒ","锂":"lǐ","锃":"zèng","锄":"chú","锅":"guō","锆":"gào","锇":"é","锈":"xiù","锉":"cuò","锊":"lüè","锋":"fēng","锌":"xīn","锍":"liǔ","锎":"kāi","锏":"jiǎn","锐":"ruì","锑":"tī","锒":"láng","锓":"qǐn","锔":"jū","锕":"ā","锖":"qiāng","锗":"zhě","锘":"nuò","错":"cuò","锚":"máo","锛":"bēn","锜":"qí","锝":"dé","锞":"kè","锟":"kūn","锠":"chāng","锡":"xī","锢":"gù","锣":"luó","锤":"chuí","锥":"zhuī","锦":"jǐn","锧":"zhì","锨":"xiān","锩":"juǎn","锪":"huò","锫":"péi","锬":"tán","锭":"dìng","键":"jiàn","锯":"jù","锰":"měng","锱":"zī","锲":"qiè","锳":"yīng","锴":"kǎi","锵":"qiāng","锶":"sī","锷":"è","锸":"chā","锹":"qiāo","锺":"zhōng","锻":"duàn","锼":"sōu","锽":"huáng","锾":"huán","锿":"āi","镀":"dù","镁":"měi","镂":"lòu","镃":"zī","镄":"fèi","镅":"méi","镆":"mò","镇":"zhèn","镈":"bó","镉":"gé,lì","镊":"niè","镋":"tǎng","镌":"juān","镍":"niè","镎":"ná","镏":"liú","镐":"gǎo,hào","镑":"bàng","镒":"yì","镓":"jiā","镔":"bīn","镕":"róng","镖":"biāo","镗":"tāng","镘":"màn","镙":"luó","镚":"bèng","镛":"yōng","镜":"jìng","镝":"dí","镞":"zú","镟":"xuàn","镠":"liú","镡":"xín","镢":"jué","镣":"liào","镤":"pú","镥":"lǔ","镦":"duī","镧":"lán","镨":"pǔ","镩":"cuān","镪":"qiǎng","镫":"dèng","镬":"huò","镭":"léi","镮":"huán","镯":"zhuó","镰":"lián","镱":"yì","镲":"chǎ","镳":"biāo","镴":"là","镵":"chán","镶":"xiāng","長":"cháng,zhǎng","镸":"cháng","镹":"jiǔ","镺":"ǎo","镻":"dié","镼":"jié","镽":"liǎo","镾":"mí","长":"cháng,zhǎng","門":"mén","閁":"mà","閂":"shuān","閃":"shǎn","閄":"huò,shǎn","閅":"mén","閆":"yán","閇":"bì","閈":"hàn,bì","閉":"bì","閊":"shān","開":"kāi","閌":"kāng,kàng","閍":"bēng","閎":"hóng","閏":"rùn","閐":"sàn","閑":"xián","閒":"xián,jiān,jiàn","間":"jiān,jiàn","閔":"mǐn","閕":"xiā,xiǎ","閖":"shuǐ","閗":"dòu","閘":"zhá","閙":"nào","閚":"zhān","閛":"pēng,pèng","閜":"xiǎ,kě","閝":"líng","閞":"biàn,guān","閟":"bì","閠":"rùn","閡":"hé","関":"guān","閣":"gé","閤":"hé,gé","閥":"fá","閦":"chù","閧":"hòng,xiàng","閨":"guī","閩":"mǐn","閪":"sē,xī","閫":"kǔn","閬":"làng","閭":"lǘ","閮":"tíng,tǐng","閯":"shà","閰":"jú","閱":"yuè","閲":"yuè","閳":"chǎn","閴":"qù","閵":"lìn","閶":"chāng","閷":"shā","閸":"kǔn","閹":"yān","閺":"wén","閻":"yán","閼":"è,yān","閽":"hūn","閾":"yù","閿":"wén","闀":"hòng","闁":"bāo","闂":"hòng,juǎn,xiàng","闃":"qù","闄":"yǎo","闅":"wén","闆":"bǎn,pàn","闇":"àn","闈":"wéi","闉":"yīn","闊":"kuò","闋":"què","闌":"lán","闍":"dū,shé","闎":"quán","闏":"null","闐":"tián","闑":"niè","闒":"tà","闓":"kǎi","闔":"hé","闕":"què,quē","闖":"chuǎng","闗":"guān","闘":"dòu","闙":"qǐ","闚":"kuī","闛":"táng,tāng,chāng","關":"guān","闝":"piáo","闞":"kàn,hǎn","闟":"xì,sè,tà","闠":"huì","闡":"chǎn","闢":"pì","闣":"dāng,dàng","闤":"huán","闥":"tà","闦":"wén","闧":"tā","门":"mén","闩":"shuān","闪":"shǎn","闫":"yán","闬":"hàn,bì","闭":"bì","问":"wèn","闯":"chuǎng","闰":"rùn","闱":"wéi","闲":"xián","闳":"hóng","间":"jiān,jiàn","闵":"mǐn","闶":"kàng,kāng","闷":"mèn,mēn","闸":"zhá","闹":"nào","闺":"guī","闻":"wén","闼":"tà","闽":"mǐn","闾":"lǘ","闿":"kǎi","阀":"fá","阁":"gé","阂":"hé","阃":"kǔn","阄":"jiū","阅":"yuè","阆":"làng","阇":"dū,shé","阈":"yù","阉":"yān","阊":"chāng","阋":"xì","阌":"wén","阍":"hūn","阎":"yán","阏":"è","阐":"chǎn","阑":"lán","阒":"qù","阓":"huì","阔":"kuò","阕":"què","阖":"hé","阗":"tián","阘":"tà","阙":"quē,què","阚":"kàn","阛":"huán","阜":"fù","阝":"fǔ","阞":"lè","队":"duì","阠":"xìn","阡":"qiān","阢":"wù","阣":"yì","阤":"tuó","阥":"yīn","阦":"yáng","阧":"dǒu","阨":"è","阩":"shēng","阪":"bǎn","阫":"péi","阬":"kēng","阭":"yǔn","阮":"ruǎn","阯":"zhǐ","阰":"pí","阱":"jǐng","防":"fáng","阳":"yáng","阴":"yīn","阵":"zhèn","阶":"jiē","阷":"chēng","阸":"è","阹":"qū","阺":"dǐ","阻":"zǔ","阼":"zuò","阽":"diàn","阾":"lín","阿":"ā,ē","陀":"tuó","陁":"tuó","陂":"bēi,pí,pō","陃":"bǐng","附":"fù","际":"jì","陆":"lù","陇":"lǒng","陈":"chén","陉":"xíng","陊":"duò","陋":"lòu","陌":"mò","降":"jiàng,xiáng","陎":"shū","陏":"duò","限":"xiàn","陑":"ér","陒":"guǐ","陓":"yū","陔":"gāi","陕":"shǎn","陖":"jùn","陗":"qiào","陘":"xíng","陙":"chún","陚":"wǔ","陛":"bì","陜":"xiá","陝":"shǎn","陞":"shēng","陟":"zhì","陠":"pū","陡":"dǒu","院":"yuàn","陣":"zhèn","除":"chú","陥":"xiàn","陦":"dǎo","陧":"niè","陨":"yǔn","险":"xiǎn","陪":"péi","陫":"fèi","陬":"zōu","陭":"qí","陮":"duì","陯":"lún","陰":"yīn","陱":"jū","陲":"chuí","陳":"chén","陴":"pī","陵":"líng","陶":"táo","陷":"xiàn","陸":"lù","陹":"shēng","険":"xiǎn","陻":"yīn","陼":"zhǔ","陽":"yáng","陾":"réng","陿":"xiá","隀":"chóng","隁":"yàn,yǎn","隂":"yīn","隃":"yú,yáo,shù","隄":"dī","隅":"yú","隆":"lóng","隇":"wēi","隈":"wēi","隉":"niè","隊":"duì,zhuì","隋":"suí,duò","隌":"àn","隍":"huáng","階":"jiē","随":"suí","隐":"yǐn,yìn","隑":"qí,gāi,ái","隒":"yǎn","隓":"huī,duò","隔":"gé","隕":"yǔn","隖":"wù","隗":"wěi,kuí","隘":"ài","隙":"xì","隚":"táng","際":"jì","障":"zhàng","隝":"dǎo","隞":"áo","隟":"xì","隠":"yǐn,yìn","隡":"sà","隢":"rǎo","隣":"lín","隤":"tuí","隥":"dèng","隦":"pí","隧":"suì","隨":"suí","隩":"ào,yù","險":"xiǎn","隫":"fén","隬":"nǐ","隭":"ér","隮":"jī","隯":"dǎo","隰":"xí","隱":"yǐn,yìn","隲":"zhì","隳":"huī,duò","隴":"lǒng","隵":"xī","隶":"lì","隷":"lì","隸":"lì","隹":"zhuī,cuī,wéi","隺":"hú,hè","隻":"zhī","隼":"sǔn","隽":"jùn,juàn","难":"nán,nàn,nuó","隿":"yì","雀":"què,qiāo,qiǎo","雁":"yàn","雂":"qín","雃":"jiān","雄":"xióng","雅":"yǎ","集":"jí","雇":"gù","雈":"huán","雉":"zhì","雊":"gòu","雋":"jùn,juàn","雌":"cí","雍":"yōng","雎":"jū","雏":"chú","雐":"hū","雑":"zá","雒":"luò","雓":"yú","雔":"chóu","雕":"diāo","雖":"suī","雗":"hàn","雘":"huò","雙":"shuāng","雚":"guàn,huán","雛":"chú","雜":"zá","雝":"yōng","雞":"jī","雟":"guī,xī","雠":"chóu","雡":"liù","離":"lí","難":"nán,nàn,nuó","雤":"yù","雥":"zá","雦":"chóu","雧":"jí","雨":"yǔ,yù","雩":"yú","雪":"xuě","雫":"nǎ","雬":"fǒu","雭":"sè,xí","雮":"mù","雯":"wén","雰":"fēn","雱":"pāng","雲":"yún","雳":"lì","雴":"chì","雵":"yāng","零":"líng","雷":"léi","雸":"án","雹":"báo","雺":"wù,méng","電":"diàn","雼":"dàng","雽":"hū,hù","雾":"wù","雿":"diào","需":"xū","霁":"jì","霂":"mù","霃":"chén","霄":"xiāo","霅":"zhá","霆":"tíng","震":"zhèn","霈":"pèi","霉":"méi","霊":"líng","霋":"qī","霌":"zhōu","霍":"huò","霎":"shà","霏":"fēi","霐":"hóng","霑":"zhān","霒":"yīn","霓":"ní","霔":"shù","霕":"tún","霖":"lín","霗":"líng","霘":"dòng","霙":"yīng","霚":"wù","霛":"líng","霜":"shuāng","霝":"líng","霞":"xiá","霟":"hóng","霠":"yīn","霡":"mài","霢":"mài","霣":"yǔn","霤":"liù","霥":"mèng","霦":"bīn","霧":"wù","霨":"wèi","霩":"kuò","霪":"yín","霫":"xí","霬":"yì","霭":"ǎi","霮":"dàn","霯":"tèng","霰":"xiàn","霱":"yù","露":"lòu,lù","霳":"lóng","霴":"dài","霵":"jí","霶":"pāng","霷":"yáng","霸":"bà","霹":"pī","霺":"wēi","霻":"fēng","霼":"xì","霽":"jì","霾":"mái","霿":"méng","靀":"méng","靁":"léi","靂":"lì","靃":"huò","靄":"ǎi","靅":"fèi","靆":"dài","靇":"lóng","靈":"lìng","靉":"ài","靊":"fēng","靋":"lì","靌":"bǎo","靍":"hè","靎":"hè","靏":"hè","靐":"bìng","靑":"qīng","青":"qīng","靓":"jìng,liàng","靔":"tiān","靕":"zhèng","靖":"jìng","靗":"chēng","靘":"qìng","静":"jìng","靚":"jìng","靛":"diàn","靜":"jìng","靝":"tiān","非":"fēi","靟":"fēi","靠":"kào","靡":"mí","面":"miàn","靣":"miàn","靤":"pào","靥":"yè","靦":"miǎn","靧":"huì","靨":"yè","革":"gé","靪":"dīng","靫":"chá","靬":"jiān","靭":"rèn","靮":"dí","靯":"dù","靰":"wù","靱":"rèn","靲":"qín","靳":"jìn","靴":"xuē","靵":"niǔ","靶":"bǎ","靷":"yǐn","靸":"sǎ","靹":"nà","靺":"mò","靻":"zǔ","靼":"dá","靽":"bàn","靾":"xiè","靿":"yào","鞀":"táo","鞁":"bèi","鞂":"jiē","鞃":"hóng","鞄":"páo","鞅":"yāng,yàng","鞆":"bǐng","鞇":"yīn","鞈":"gé,tà,sǎ","鞉":"táo","鞊":"jié,jí","鞋":"xié","鞌":"ān","鞍":"ān","鞎":"hén","鞏":"gǒng","鞐":"qiǎ","鞑":"dá","鞒":"qiáo","鞓":"tīng","鞔":"mán,mèn","鞕":"biān,yìng","鞖":"suī","鞗":"tiáo","鞘":"qiào,shāo","鞙":"xuān,juān","鞚":"kòng","鞛":"běng","鞜":"tà","鞝":"shàng,zhǎng","鞞":"bǐng,pí,bì,bēi","鞟":"kuò","鞠":"jū","鞡":"la","鞢":"xiè,dié","鞣":"róu","鞤":"bāng","鞥":"null","鞦":"qiū","鞧":"qiū","鞨":"hé","鞩":"qiào","鞪":"mù,móu","鞫":"jū","鞬":"jiàn,jiān","鞭":"biān","鞮":"dī","鞯":"jiān","鞰":"wēn,yùn","鞱":"tāo","鞲":"gōu","鞳":"tà","鞴":"bèi","鞵":"xié","鞶":"pán","鞷":"gé","鞸":"bì,bǐng","鞹":"kuò","鞺":"tāng","鞻":"lóu","鞼":"guì","鞽":"qiáo","鞾":"xuē","鞿":"jī","韀":"jiān","韁":"jiāng","韂":"chàn","韃":"dá","韄":"huò","韅":"xiǎn","韆":"qiān","韇":"dú","韈":"wā","韉":"jiān","韊":"lán","韋":"wéi","韌":"rèn","韍":"fú","韎":"mèi,wà","韏":"quàn","韐":"gé","韑":"wěi","韒":"qiào","韓":"hán","韔":"chàng","韕":"kuò","韖":"rǒu","韗":"yùn","韘":"shè,xiè","韙":"wěi","韚":"gé","韛":"bài","韜":"tāo","韝":"gōu","韞":"yùn","韟":"gāo","韠":"bì","韡":"wěi","韢":"suì","韣":"dú","韤":"wà","韥":"dú","韦":"wéi","韧":"rèn","韨":"fú","韩":"hán","韪":"wěi","韫":"yùn,wēn","韬":"tāo","韭":"jiǔ","韮":"jiǔ","韯":"xiān","韰":"xiè","韱":"xiān","韲":"jī","音":"yīn","韴":"zá","韵":"yùn","韶":"sháo","韷":"lè","韸":"péng","韹":"huáng","韺":"yīng","韻":"yùn","韼":"péng","韽":"ān","韾":"yīn","響":"xiǎng","頀":"hù","頁":"yè","頂":"dǐng","頃":"qǐng","頄":"qiú","項":"xiàng","順":"shùn","頇":"hān","須":"xū","頉":"yí","頊":"xù","頋":"ě","頌":"sòng","頍":"kuǐ","頎":"qí","頏":"háng","預":"yù","頑":"wán","頒":"bān","頓":"dùn","頔":"dí","頕":"dān","頖":"pàn","頗":"pō","領":"lǐng","頙":"chè","頚":"jǐng","頛":"lèi","頜":"hé","頝":"qiāo","頞":"è","頟":"é","頠":"wěi","頡":"jié","頢":"kuò","頣":"shěn","頤":"yí","頥":"yí","頦":"kē","頧":"duǐ","頨":"yǔ","頩":"pīng","頪":"lèi","頫":"fǔ","頬":"jiá","頭":"tóu","頮":"huì","頯":"kuí","頰":"jiá","頱":"luō","頲":"tǐng","頳":"chēng","頴":"yǐng","頵":"jūn","頶":"hú","頷":"hàn","頸":"jǐng","頹":"tuí","頺":"tuí","頻":"bīn","頼":"lài","頽":"tuí","頾":"zī","頿":"zī","顀":"chuí","顁":"dìng","顂":"lài","顃":"tán","顄":"hàn","顅":"qiān","顆":"kē","顇":"cuì","顈":"jiǒng","顉":"qīn","顊":"yí","顋":"sāi","題":"tí","額":"é","顎":"è","顏":"yán","顐":"wèn","顑":"kǎn","顒":"yóng","顓":"zhuān","顔":"yán","顕":"xiǎn","顖":"xìn","顗":"yǐ","願":"yuàn","顙":"sǎng","顚":"diān","顛":"diān","顜":"jiǎng","顝":"kuī","類":"lèi","顟":"láo","顠":"piǎo","顡":"wài","顢":"mān","顣":"cù","顤":"yáo","顥":"hào","顦":"qiáo","顧":"gù","顨":"xùn","顩":"yǎn","顪":"huì","顫":"chàn","顬":"rú","顭":"méng","顮":"bīn","顯":"xiǎn","顰":"pín","顱":"lú","顲":"lǎn","顳":"niè","顴":"quán","页":"yè","顶":"dǐng","顷":"qǐng","顸":"hān","项":"xiàng","顺":"shùn","须":"xū","顼":"xū","顽":"wán","顾":"gù","顿":"dùn","颀":"qí","颁":"bān","颂":"sòng","颃":"háng","预":"yù","颅":"lú","领":"lǐng","颇":"pō","颈":"jǐng,gěng","颉":"jié,xié,jiá","颊":"jiá","颋":"tǐng","颌":"hé,gé","颍":"yǐng","颎":"jiǒng","颏":"kē","颐":"yí","频":"pín,bīn","颒":"huì","颓":"tuí","颔":"hàn","颕":"yǐng","颖":"yǐng","颗":"kē","题":"tí","颙":"yóng","颚":"è","颛":"zhuān","颜":"yán","额":"é","颞":"niè","颟":"mān","颠":"diān","颡":"sǎng","颢":"hào","颣":"lèi","颤":"chàn,zhàn","颥":"rú","颦":"pín","颧":"quán","風":"fēng,fěng","颩":"biāo,diū","颪":"guā","颫":"fú","颬":"xiā","颭":"zhǎn","颮":"biāo","颯":"sà","颰":"bá,fú","颱":"tái","颲":"liè","颳":"guā","颴":"xuàn","颵":"xiāo","颶":"jù","颷":"biāo","颸":"sī","颹":"wěi","颺":"yáng","颻":"yáo","颼":"sōu","颽":"kǎi","颾":"sāo,sōu","颿":"fān","飀":"liú","飁":"xí","飂":"liù,liáo","飃":"piāo","飄":"piāo","飅":"liú","飆":"biāo","飇":"biāo","飈":"biāo","飉":"liáo","飊":"biāo","飋":"sè","飌":"fēng","飍":"xiū","风":"fēng,fěng","飏":"yáng","飐":"zhǎn","飑":"biāo","飒":"sà","飓":"jù","飔":"sī","飕":"sōu","飖":"yáo","飗":"liú","飘":"piāo","飙":"biāo","飚":"biāo","飛":"fēi","飜":"fān","飝":"fēi","飞":"fēi","食":"shí,sì,yì","飠":"shí","飡":"cān","飢":"jī","飣":"dìng","飤":"sì","飥":"tuō","飦":"zhān","飧":"sūn","飨":"xiǎng","飩":"tún","飪":"rèn","飫":"yù","飬":"yǎng,juàn","飭":"chì","飮":"yǐn,yìn","飯":"fàn","飰":"fàn","飱":"sūn","飲":"yǐn,yìn","飳":"zhù,tǒu","飴":"yí,sì","飵":"zuò,zé,zhā","飶":"bì","飷":"jiě","飸":"tāo","飹":"bǎo","飺":"cí","飻":"tiè","飼":"sì","飽":"bǎo","飾":"shì","飿":"duò","餀":"hài","餁":"rèn","餂":"tiǎn","餃":"jiǎo","餄":"hé","餅":"bǐng","餆":"yáo","餇":"tóng","餈":"cí","餉":"xiǎng","養":"yǎng","餋":"juàn","餌":"ěr","餍":"yàn","餎":"lè","餏":"xī","餐":"cān","餑":"bō","餒":"něi","餓":"è","餔":"bū","餕":"jùn","餖":"dòu","餗":"sù","餘":"yú","餙":"shì","餚":"yáo","餛":"hún","餜":"guǒ","餝":"shì","餞":"jiàn","餟":"chuò","餠":"bǐng","餡":"xiàn","餢":"bù","餣":"yè","餤":"dàn","餥":"fēi","餦":"zhāng","餧":"wèi","館":"guǎn","餩":"è","餪":"nuǎn","餫":"yùn","餬":"hú","餭":"huáng","餮":"tiè","餯":"huì","餰":"jiān","餱":"hóu","餲":"ài","餳":"xíng","餴":"fēn","餵":"wèi","餶":"gǔ","餷":"chā","餸":"sòng","餹":"táng","餺":"bó","餻":"gāo","餼":"xì","餽":"kuì","餾":"liù","餿":"sōu","饀":"táo","饁":"yè","饂":"wēn","饃":"mó","饄":"táng","饅":"mán","饆":"bì","饇":"yù","饈":"xiū","饉":"jǐn","饊":"sǎn","饋":"kuì","饌":"zhuàn","饍":"shàn","饎":"xī","饏":"dàn","饐":"yì","饑":"jī","饒":"ráo","饓":"chēng","饔":"yōng","饕":"tāo","饖":"wèi","饗":"xiǎng","饘":"zhān","饙":"fēn","饚":"hài","饛":"méng","饜":"yàn","饝":"mó","饞":"chán","饟":"xiǎng,náng","饠":"luó","饡":"zàn","饢":"náng","饣":"shí","饤":"dìng","饥":"jī","饦":"tuō","饧":"xíng","饨":"tún","饩":"xì","饪":"rèn","饫":"yù","饬":"chì","饭":"fàn","饮":"yǐn","饯":"jiàn","饰":"shì","饱":"bǎo","饲":"sì","饳":"duò","饴":"yí","饵":"ěr","饶":"ráo","饷":"xiǎng","饸":"hé","饹":"gē,le","饺":"jiǎo","饻":"xī","饼":"bǐng","饽":"bō","饾":"dòu","饿":"è","馀":"yú","馁":"něi","馂":"jùn","馃":"guǒ","馄":"hún","馅":"xiàn","馆":"guǎn","馇":"chā","馈":"kuì","馉":"gǔ","馊":"sōu","馋":"chán","馌":"yè","馍":"mó","馎":"bó","馏":"liù,liú","馐":"xiū","馑":"jǐn","馒":"mán","馓":"sǎn","馔":"zhuàn","馕":"náng,nǎng","首":"shǒu","馗":"kuí","馘":"guó","香":"xiāng","馚":"fēn","馛":"bó","馜":"ní","馝":"bì","馞":"bó","馟":"tú","馠":"hān","馡":"fēi","馢":"jiān","馣":"ān","馤":"ài","馥":"fù","馦":"xiān","馧":"yūn,wò","馨":"xīn","馩":"fén","馪":"pīn","馫":"xīn","馬":"mǎ","馭":"yù","馮":"féng,píng","馯":"hàn,hán","馰":"dí","馱":"tuó,duò","馲":"tuō,zhé","馳":"chí","馴":"xùn","馵":"zhù","馶":"zhī,shì","馷":"pèi","馸":"xìn,jìn","馹":"rì","馺":"sà","馻":"yǔn","馼":"wén","馽":"zhí","馾":"dǎn,dàn","馿":"lú","駀":"yóu","駁":"bó","駂":"bǎo","駃":"jué,kuài","駄":"tuó,duò","駅":"yì","駆":"qū","駇":"wén","駈":"qū","駉":"jiōng","駊":"pǒ","駋":"zhāo","駌":"yuān","駍":"pēng","駎":"zhòu","駏":"jù","駐":"zhù","駑":"nú","駒":"jū","駓":"pī","駔":"zǎng","駕":"jià","駖":"líng","駗":"zhěn","駘":"tái,dài","駙":"fù","駚":"yǎng","駛":"shǐ","駜":"bì","駝":"tuó","駞":"tuó","駟":"sì","駠":"liú","駡":"mà","駢":"pián","駣":"táo","駤":"zhì","駥":"róng","駦":"téng","駧":"dòng","駨":"xún,xuān","駩":"quán","駪":"shēn","駫":"jiōng","駬":"ěr","駭":"hài","駮":"bó","駯":"zhū","駰":"yīn","駱":"luò","駲":"zhōu","駳":"dàn","駴":"hài","駵":"liú","駶":"jú","駷":"sǒng","駸":"qīn","駹":"máng","駺":"liáng,láng","駻":"hàn","駼":"tú","駽":"xuān","駾":"tuì","駿":"jùn","騀":"ě","騁":"chěng","騂":"xīng","騃":"sì","騄":"lù","騅":"zhuī","騆":"zhōu","騇":"shè","騈":"pián","騉":"kūn","騊":"táo","騋":"lái","騌":"zōng","騍":"kè","騎":"qí","騏":"qí","騐":"yàn","騑":"fēi","騒":"sāo","験":"yàn","騔":"gé","騕":"yǎo","騖":"wù","騗":"piàn","騘":"cōng","騙":"piàn","騚":"qián","騛":"fēi","騜":"huáng","騝":"qián","騞":"huō","騟":"yú","騠":"tí","騡":"quán","騢":"xiá","騣":"zōng","騤":"kuí","騥":"róu","騦":"sī","騧":"guā","騨":"tuó","騩":"guī","騪":"sōu","騫":"qiān","騬":"chéng","騭":"zhì","騮":"liú","騯":"péng","騰":"téng","騱":"xí","騲":"cǎo","騳":"dú","騴":"yàn","騵":"yuán","騶":"zōu","騷":"sāo","騸":"shàn","騹":"qí","騺":"zhì","騻":"shuāng","騼":"lù","騽":"xí","騾":"luó","騿":"zhāng","驀":"mò","驁":"ào","驂":"cān","驃":"piào","驄":"cōng","驅":"qū","驆":"bì","驇":"zhì","驈":"yù","驉":"xū","驊":"huá","驋":"bō","驌":"sù","驍":"xiāo","驎":"lín","驏":"zhàn","驐":"dūn","驑":"liú","驒":"tuó","驓":"céng","驔":"diàn","驕":"jiāo","驖":"tiě","驗":"yàn","驘":"luó","驙":"zhān","驚":"jīng","驛":"yì","驜":"yè","驝":"tuó","驞":"pīn","驟":"zhòu","驠":"yàn","驡":"lóng","驢":"lǘ","驣":"téng","驤":"xiāng","驥":"jì","驦":"shuāng","驧":"jú","驨":"xí","驩":"huān","驪":"lí","驫":"biāo","马":"mǎ","驭":"yù","驮":"tuó","驯":"xùn","驰":"chí","驱":"qū","驲":"rì","驳":"bó","驴":"lǘ","驵":"zǎng","驶":"shǐ","驷":"sì","驸":"fù","驹":"jū","驺":"zōu","驻":"zhù","驼":"tuó","驽":"nú","驾":"jià","驿":"yì","骀":"tái","骁":"xiāo","骂":"mà","骃":"yīn","骄":"jiāo","骅":"huá","骆":"luò","骇":"hài","骈":"pián","骉":"biāo","骊":"lí","骋":"chěng","验":"yàn","骍":"xīng","骎":"qīn","骏":"jùn","骐":"qí","骑":"qí","骒":"kè","骓":"zhuī","骔":"zōng","骕":"sù","骖":"cān","骗":"piàn","骘":"zhì","骙":"kuí","骚":"sāo,sǎo","骛":"wù","骜":"áo","骝":"liú","骞":"qiān","骟":"shàn","骠":"biāo,piào","骡":"luó","骢":"cōng","骣":"chǎn","骤":"zhòu","骥":"jì","骦":"shuāng","骧":"xiāng","骨":"gǔ,gū","骩":"wěi","骪":"wěi","骫":"wěi","骬":"yú","骭":"gàn","骮":"yì","骯":"āng","骰":"tóu","骱":"jiè","骲":"bào","骳":"bèi,mó","骴":"cī","骵":"tǐ","骶":"dǐ","骷":"kū","骸":"hái","骹":"qiāo,xiāo","骺":"hóu","骻":"kuà","骼":"gé","骽":"tuǐ","骾":"gěng","骿":"pián","髀":"bì","髁":"kē","髂":"qià","髃":"yú","髄":"suí","髅":"lóu","髆":"bó","髇":"xiāo","髈":"bǎng","髉":"bó,jué","髊":"cī","髋":"kuān","髌":"bìn","髍":"mó","髎":"liáo","髏":"lóu","髐":"xiāo","髑":"dú","髒":"zāng","髓":"suǐ","體":"tǐ,tī","髕":"bìn","髖":"kuān","髗":"lú","高":"gāo","髙":"gāo","髚":"qiào","髛":"kāo","髜":"qiǎo","髝":"láo","髞":"sào","髟":"biāo","髠":"kūn","髡":"kūn","髢":"dí","髣":"fǎng","髤":"xiū","髥":"rán","髦":"máo","髧":"dàn","髨":"kūn","髩":"bìn","髪":"fà","髫":"tiáo","髬":"pī","髭":"zī","髮":"fà","髯":"rán","髰":"tì","髱":"bào","髲":"bì,pǒ","髳":"máo,méng","髴":"fú","髵":"ér","髶":"èr","髷":"qū","髸":"gōng","髹":"xiū","髺":"kuò,yuè","髻":"jì","髼":"péng","髽":"zhuā","髾":"shāo","髿":"shā","鬀":"tì","鬁":"lì","鬂":"bìn","鬃":"zōng","鬄":"tì","鬅":"péng","鬆":"sōng","鬇":"zhēng","鬈":"quán","鬉":"zōng","鬊":"shùn","鬋":"jiǎn","鬌":"duǒ","鬍":"hú","鬎":"là","鬏":"jiū","鬐":"qí","鬑":"lián","鬒":"zhěn","鬓":"bìn","鬔":"péng","鬕":"mà","鬖":"sān","鬗":"mán","鬘":"mán","鬙":"sēng","鬚":"xū","鬛":"liè","鬜":"qiān","鬝":"qiān","鬞":"nóng","鬟":"huán","鬠":"kuò","鬡":"níng","鬢":"bìn","鬣":"liè","鬤":"ráng","鬥":"dòu","鬦":"dòu","鬧":"nào","鬨":"hòng","鬩":"xì","鬪":"dòu","鬫":"kàn","鬬":"dòu","鬭":"dòu","鬮":"jiū","鬯":"chàng","鬰":"yù","鬱":"yù","鬲":"gé,lì","鬳":"yàn","鬴":"fǔ","鬵":"zèng","鬶":"guī","鬷":"zōng","鬸":"liù","鬹":"guī","鬺":"shāng","鬻":"yù","鬼":"guǐ","鬽":"mèi","鬾":"jì","鬿":"qí","魀":"gà","魁":"kuí","魂":"hún","魃":"bá","魄":"pò","魅":"mèi","魆":"xū","魇":"yǎn","魈":"xiāo","魉":"liǎng","魊":"yù","魋":"tuí","魌":"qī","魍":"wǎng","魎":"liǎng","魏":"wèi","魐":"gān","魑":"chī","魒":"piāo","魓":"bì","魔":"mó","魕":"jī","魖":"xū","魗":"chǒu","魘":"yǎn","魙":"zhān","魚":"yú","魛":"dāo","魜":"rén","魝":"jì","魞":"bā,bà","魟":"hóng","魠":"tuō","魡":"diào","魢":"jǐ","魣":"yú","魤":"é","魥":"jì","魦":"shā","魧":"háng","魨":"tún","魩":"mò","魪":"jiè","魫":"shěn","魬":"bǎn","魭":"yuán","魮":"pí","魯":"lǔ","魰":"wén","魱":"hú","魲":"lú","魳":"zā","魴":"fáng","魵":"fén","魶":"nà","魷":"yóu","魸":"piàn","魹":"mó","魺":"hé","魻":"xiá","魼":"qū","魽":"hān","魾":"pī","魿":"líng","鮀":"tuó","鮁":"bà","鮂":"qiú","鮃":"píng","鮄":"fú","鮅":"bì","鮆":"cǐ,jì","鮇":"wèi","鮈":"jū","鮉":"diāo","鮊":"bó,bà","鮋":"yóu","鮌":"gǔn","鮍":"pí","鮎":"nián","鮏":"xīng","鮐":"tái","鮑":"bào","鮒":"fù","鮓":"zhǎ,zhà","鮔":"jù","鮕":"gū","鮖":"shí","鮗":"dōng","鮘":"chou,dài","鮙":"tǎ","鮚":"jié","鮛":"shū","鮜":"hòu","鮝":"xiǎng","鮞":"ér","鮟":"ān","鮠":"wéi","鮡":"zhào","鮢":"zhū","鮣":"yìn","鮤":"liè","鮥":"luò,gé","鮦":"tóng","鮧":"yí","鮨":"yì","鮩":"bìng","鮪":"wěi","鮫":"jiāo","鮬":"kū","鮭":"guī,xié","鮮":"xiān,xiǎn","鮯":"gé","鮰":"huí","鮱":"lǎo","鮲":"fú","鮳":"kào","鮴":"xiū","鮵":"tuō","鮶":"jūn","鮷":"tí","鮸":"miǎn","鮹":"shāo","鮺":"zhǎ","鮻":"suō","鮼":"qīn","鮽":"yú","鮾":"něi","鮿":"zhé","鯀":"gǔn","鯁":"gěng","鯂":"sū","鯃":"wú","鯄":"qiú","鯅":"shān","鯆":"pū,bū","鯇":"huàn","鯈":"tiáo","鯉":"lǐ","鯊":"shā","鯋":"shā","鯌":"kào","鯍":"méng","鯎":"chéng","鯏":"lí","鯐":"zǒu","鯑":"xī","鯒":"yǒng","鯓":"shēn","鯔":"zī","鯕":"qí","鯖":"qīng","鯗":"xiǎng","鯘":"něi","鯙":"chún","鯚":"jì","鯛":"diāo","鯜":"qiè","鯝":"gù","鯞":"zhǒu","鯟":"dōng","鯠":"lái","鯡":"fēi","鯢":"ní","鯣":"yì,sī","鯤":"kūn","鯥":"lù","鯦":"jiù","鯧":"chāng","鯨":"jīng","鯩":"lún","鯪":"líng","鯫":"zōu","鯬":"lí","鯭":"měng","鯮":"zōng","鯯":"zhì","鯰":"nián","鯱":"hǔ","鯲":"yú","鯳":"dǐ","鯴":"shī","鯵":"shēn","鯶":"huàn","鯷":"tí","鯸":"hóu","鯹":"xīng","鯺":"zhū","鯻":"là","鯼":"zōng","鯽":"jì","鯾":"biān","鯿":"biān","鰀":"huàn","鰁":"quán","鰂":"zéi","鰃":"wēi","鰄":"wēi","鰅":"yú","鰆":"chūn","鰇":"róu","鰈":"dié","鰉":"huáng","鰊":"liàn","鰋":"yǎn","鰌":"qiū","鰍":"qiū","鰎":"jiǎn","鰏":"bī","鰐":"è","鰑":"yáng","鰒":"fù","鰓":"sāi,xǐ","鰔":"jiān","鰕":"xiā","鰖":"tuǒ","鰗":"hú","鰘":"shì","鰙":"ruò","鰚":"xuān","鰛":"wēn","鰜":"jiān","鰝":"hào","鰞":"wū","鰟":"páng","鰠":"sāo","鰡":"liú","鰢":"mǎ","鰣":"shí","鰤":"shī","鰥":"guān","鰦":"zī","鰧":"téng","鰨":"tǎ","鰩":"yáo","鰪":"è","鰫":"yóng","鰬":"qián","鰭":"qí","鰮":"wēn","鰯":"ruò","鰰":"shén","鰱":"lián","鰲":"áo","鰳":"lè","鰴":"huī","鰵":"mǐn","鰶":"jì","鰷":"tiáo","鰸":"qū","鰹":"jiān","鰺":"shēn","鰻":"mán","鰼":"xí","鰽":"qiú","鰾":"piào","鰿":"jì","鱀":"jì","鱁":"zhú","鱂":"jiāng","鱃":"xiū","鱄":"zhuān","鱅":"yōng","鱆":"zhāng","鱇":"kāng","鱈":"xuě","鱉":"biē","鱊":"yù","鱋":"qū","鱌":"xiàng","鱍":"bō","鱎":"jiǎo","鱏":"xún","鱐":"sù","鱑":"huáng","鱒":"zūn","鱓":"shàn","鱔":"shàn","鱕":"fān","鱖":"guì","鱗":"lín","鱘":"xún","鱙":"yáo","鱚":"xǐ","鱛":"zēng","鱜":"xiāng","鱝":"fèn","鱞":"guān","鱟":"hòu","鱠":"kuài","鱡":"zéi","鱢":"sāo","鱣":"zhān","鱤":"gǎn","鱥":"guì","鱦":"yìng","鱧":"lǐ","鱨":"cháng","鱩":"léi","鱪":"shǔ","鱫":"ài","鱬":"rú","鱭":"jì","鱮":"xù","鱯":"hù","鱰":"shǔ","鱱":"lǐ","鱲":"liè","鱳":"lè","鱴":"miè","鱵":"zhēn","鱶":"xiǎng","鱷":"è","鱸":"lú","鱹":"guàn","鱺":"lí","鱻":"xiān","鱼":"yú","鱽":"dāo","鱾":"jǐ","鱿":"yóu","鲀":"tún","鲁":"lǔ","鲂":"fáng","鲃":"bā,bà","鲄":"hé,gě","鲅":"bà","鲆":"píng","鲇":"nián","鲈":"lú","鲉":"yóu","鲊":"zhǎ,zhà","鲋":"fù","鲌":"bó,bà","鲍":"bào","鲎":"hòu","鲏":"pí","鲐":"tái","鲑":"guī,xié","鲒":"jié","鲓":"kào","鲔":"wěi","鲕":"ér","鲖":"tóng","鲗":"zéi","鲘":"hòu","鲙":"kuài","鲚":"jì","鲛":"jiāo","鲜":"xiān,xiǎn","鲝":"zhǎ","鲞":"xiǎng","鲟":"xún","鲠":"gěng","鲡":"lí","鲢":"lián","鲣":"jiān","鲤":"lǐ","鲥":"shí","鲦":"tiáo","鲧":"gǔn","鲨":"shā","鲩":"huàn","鲪":"jūn","鲫":"jì","鲬":"yǒng","鲭":"qīng","鲮":"líng","鲯":"qí","鲰":"zōu","鲱":"fēi","鲲":"kūn","鲳":"chāng","鲴":"gù","鲵":"ní","鲶":"nián","鲷":"diāo","鲸":"jīng","鲹":"shēn","鲺":"shī","鲻":"zī","鲼":"fèn","鲽":"dié","鲾":"bī","鲿":"cháng","鳀":"tí","鳁":"wēn","鳂":"wēi","鳃":"sāi,xǐ","鳄":"è","鳅":"qiū","鳆":"fù","鳇":"huáng","鳈":"quán","鳉":"jiāng","鳊":"biān","鳋":"sāo","鳌":"áo","鳍":"qí","鳎":"tǎ","鳏":"guān","鳐":"yáo","鳑":"páng","鳒":"jiān","鳓":"lè","鳔":"biào","鳕":"xuě","鳖":"biē","鳗":"mán","鳘":"mǐn","鳙":"yōng","鳚":"wèi","鳛":"xí","鳜":"guì,jué","鳝":"shàn","鳞":"lín","鳟":"zūn","鳠":"hù","鳡":"gǎn","鳢":"lǐ","鳣":"zhān,shàn","鳤":"guǎn","鳥":"niǎo,diǎo","鳦":"yǐ","鳧":"fú","鳨":"lì","鳩":"jiū","鳪":"bú","鳫":"yàn","鳬":"fú","鳭":"diāo,zhāo","鳮":"jī","鳯":"fèng","鳰":"rù","鳱":"gān,hàn,yàn","鳲":"shī","鳳":"fèng","鳴":"míng","鳵":"bǎo","鳶":"yuān","鳷":"zhī","鳸":"hù","鳹":"qín","鳺":"fū,guī","鳻":"bān,fén","鳼":"wén","鳽":"jiān,qiān,zhān","鳾":"shī","鳿":"yù","鴀":"fǒu","鴁":"yāo","鴂":"jué","鴃":"jué","鴄":"pǐ","鴅":"huān","鴆":"zhèn","鴇":"bǎo","鴈":"yàn","鴉":"yā","鴊":"zhèng","鴋":"fāng","鴌":"fèng","鴍":"wén","鴎":"ōu","鴏":"dài","鴐":"jiā","鴑":"rú","鴒":"líng","鴓":"miè","鴔":"fú","鴕":"tuó","鴖":"mín","鴗":"lì","鴘":"biǎn","鴙":"zhì","鴚":"gē","鴛":"yuān","鴜":"cí","鴝":"qú","鴞":"xiāo","鴟":"chī","鴠":"dàn","鴡":"jū","鴢":"yāo","鴣":"gū","鴤":"zhōng","鴥":"yù","鴦":"yāng","鴧":"yù","鴨":"yā","鴩":"dié","鴪":"yù","鴫":"tián","鴬":"yīng","鴭":"duī","鴮":"wū","鴯":"ér","鴰":"guā","鴱":"ài","鴲":"zhī","鴳":"yàn","鴴":"héng","鴵":"xiāo","鴶":"jiá","鴷":"liè","鴸":"zhū","鴹":"yáng","鴺":"yí","鴻":"hóng","鴼":"lù","鴽":"rú","鴾":"móu","鴿":"gē","鵀":"rén","鵁":"jiāo","鵂":"xiū","鵃":"zhōu","鵄":"chī","鵅":"luò","鵆":"héng","鵇":"nián","鵈":"ě","鵉":"luán","鵊":"jiá","鵋":"jì","鵌":"tú","鵍":"huān","鵎":"tuǒ","鵏":"bū","鵐":"wú","鵑":"jiān","鵒":"yù","鵓":"bó","鵔":"jùn","鵕":"jùn","鵖":"bī","鵗":"xī","鵘":"jùn","鵙":"jú","鵚":"tū","鵛":"jìng","鵜":"tí","鵝":"é","鵞":"é","鵟":"kuáng","鵠":"hú","鵡":"wǔ","鵢":"shēn","鵣":"lài","鵤":"zān","鵥":"pàn","鵦":"lù","鵧":"pí","鵨":"shū","鵩":"fú","鵪":"ān","鵫":"zhuó","鵬":"péng","鵭":"qín","鵮":"qiān","鵯":"bēi","鵰":"diāo","鵱":"lù","鵲":"què","鵳":"jiān","鵴":"jú","鵵":"tù","鵶":"yā","鵷":"yuān","鵸":"qí","鵹":"lí","鵺":"yè","鵻":"zhuī","鵼":"kōng","鵽":"duò","鵾":"kūn","鵿":"shēng","鶀":"qí","鶁":"jīng","鶂":"yì","鶃":"yì","鶄":"jīng","鶅":"zī","鶆":"lái","鶇":"dōng","鶈":"qī","鶉":"chún","鶊":"gēng","鶋":"jū","鶌":"qū","鶍":"yì","鶎":"zūn","鶏":"jī","鶐":"shù","鶑":"yīng","鶒":"chì","鶓":"miáo","鶔":"róu","鶕":"ān","鶖":"qiū","鶗":"tí,chí","鶘":"hú","鶙":"tí,chí","鶚":"è","鶛":"jiē","鶜":"máo","鶝":"fú,bì","鶞":"chūn","鶟":"tú","鶠":"yǎn","鶡":"hé,jiè","鶢":"yuán","鶣":"piān,biǎn","鶤":"kūn","鶥":"méi","鶦":"hú","鶧":"yīng","鶨":"chuàn,zhì","鶩":"wù","鶪":"jú","鶫":"dōng","鶬":"cāng,qiāng","鶭":"fǎng","鶮":"hè,hú","鶯":"yīng","鶰":"yuán","鶱":"xiān","鶲":"wēng","鶳":"shī","鶴":"hè","鶵":"chú","鶶":"táng","鶷":"xiá","鶸":"ruò","鶹":"liú","鶺":"jī","鶻":"gǔ,hú","鶼":"jiān","鶽":"sǔn,xùn","鶾":"hàn","鶿":"cí","鷀":"cí","鷁":"yì","鷂":"yào","鷃":"yàn","鷄":"jī","鷅":"lì","鷆":"tián","鷇":"kòu","鷈":"tī","鷉":"tī","鷊":"yì","鷋":"tú","鷌":"mǎ","鷍":"xiāo","鷎":"gāo","鷏":"tián","鷐":"chén","鷑":"jì","鷒":"tuán","鷓":"zhè","鷔":"áo","鷕":"yǎo","鷖":"yī","鷗":"ōu","鷘":"chì","鷙":"zhì","鷚":"liù","鷛":"yōng","鷜":"lóu,lǚ","鷝":"bì","鷞":"shuāng","鷟":"zhuó","鷠":"yú","鷡":"wú","鷢":"jué","鷣":"yín","鷤":"tí","鷥":"sī","鷦":"jiāo","鷧":"yì","鷨":"huá","鷩":"bì","鷪":"yīng","鷫":"sù","鷬":"huáng","鷭":"fán","鷮":"jiāo","鷯":"liáo","鷰":"yàn","鷱":"gāo","鷲":"jiù","鷳":"xián","鷴":"xián","鷵":"tú","鷶":"mǎi","鷷":"zūn","鷸":"yù","鷹":"yīng","鷺":"lù","鷻":"tuán","鷼":"xián","鷽":"xué","鷾":"yì","鷿":"pì","鸀":"zhǔ","鸁":"luó","鸂":"xī","鸃":"yì","鸄":"jī","鸅":"zé","鸆":"yú","鸇":"zhān","鸈":"yè","鸉":"yáng","鸊":"pì","鸋":"níng","鸌":"hù","鸍":"mí","鸎":"yīng","鸏":"méng","鸐":"dí","鸑":"yuè","鸒":"yù","鸓":"lěi","鸔":"bǔ","鸕":"lú","鸖":"hè","鸗":"lóng","鸘":"shuāng","鸙":"yuè","鸚":"yīng","鸛":"guàn","鸜":"qú","鸝":"lí","鸞":"luán","鸟":"niǎo","鸠":"jiū","鸡":"jī","鸢":"yuān","鸣":"míng","鸤":"shī","鸥":"ōu","鸦":"yā","鸧":"cāng","鸨":"bǎo","鸩":"zhèn","鸪":"gū","鸫":"dōng","鸬":"lú","鸭":"yā","鸮":"xiāo","鸯":"yāng","鸰":"líng","鸱":"chī","鸲":"qú","鸳":"yuān","鸴":"xué","鸵":"tuó","鸶":"sī","鸷":"zhì","鸸":"ér","鸹":"guā","鸺":"xiū","鸻":"héng","鸼":"zhōu","鸽":"gē","鸾":"luán","鸿":"hóng","鹀":"wú","鹁":"bó","鹂":"lí","鹃":"juān","鹄":"hú","鹅":"é","鹆":"yù","鹇":"xián","鹈":"tí","鹉":"wǔ","鹊":"què","鹋":"miáo","鹌":"ān","鹍":"kūn","鹎":"bēi","鹏":"péng","鹐":"qiān","鹑":"chún","鹒":"gēng","鹓":"yuān","鹔":"sù","鹕":"hú","鹖":"hé","鹗":"è","鹘":"gǔ","鹙":"qiū","鹚":"cí","鹛":"méi","鹜":"wù","鹝":"yì","鹞":"yào","鹟":"wēng","鹠":"liú","鹡":"jī","鹢":"yì","鹣":"jiān","鹤":"hè","鹥":"yī","鹦":"yīng","鹧":"zhè","鹨":"liù","鹩":"liáo","鹪":"jiāo","鹫":"jiù","鹬":"yù","鹭":"lù","鹮":"huán","鹯":"zhān","鹰":"yīng","鹱":"hù","鹲":"méng","鹳":"guàn","鹴":"shuāng","鹵":"lǔ","鹶":"jīn","鹷":"líng","鹸":"jiǎn","鹹":"xián","鹺":"cuó","鹻":"jiǎn","鹼":"jiǎn","鹽":"yán","鹾":"cuó","鹿":"lù","麀":"yōu","麁":"cū","麂":"jǐ","麃":"páo,biāo","麄":"cū","麅":"páo","麆":"zhù,cū","麇":"jūn,qún","麈":"zhǔ","麉":"jiān","麊":"mí","麋":"mí","麌":"yǔ","麍":"liú","麎":"chén","麏":"jūn","麐":"lín","麑":"ní","麒":"qí","麓":"lù","麔":"jiù","麕":"jūn","麖":"jīng","麗":"lì,lí","麘":"xiāng","麙":"xián","麚":"jiā","麛":"mí","麜":"lì","麝":"shè","麞":"zhāng","麟":"lín","麠":"jīng","麡":"qí","麢":"líng","麣":"yán","麤":"cū","麥":"mài","麦":"mài","麧":"hé","麨":"chǎo","麩":"fū","麪":"miàn","麫":"miàn","麬":"fū","麭":"pào","麮":"qù","麯":"qū","麰":"móu","麱":"fū","麲":"xiàn","麳":"lái","麴":"qū","麵":"miàn","麶":"chi","麷":"fēng","麸":"fū","麹":"qū","麺":"miàn","麻":"má","麼":"me,mó","麽":"me,mó","麾":"huī","麿":"mí","黀":"zōu","黁":"nún","黂":"fén","黃":"huáng","黄":"huáng","黅":"jīn","黆":"guāng","黇":"tiān","黈":"tǒu","黉":"hóng","黊":"huà","黋":"kuàng","黌":"hóng","黍":"shǔ","黎":"lí","黏":"nián","黐":"chī","黑":"hēi","黒":"hēi","黓":"yì","黔":"qián","黕":"dǎn","黖":"xì","黗":"tún","默":"mò","黙":"mò","黚":"qián","黛":"dài","黜":"chù","黝":"yǒu","點":"diǎn","黟":"yī","黠":"xiá","黡":"yǎn","黢":"qū","黣":"měi","黤":"yǎn","黥":"qíng","黦":"yuè","黧":"lí","黨":"dǎng","黩":"dú","黪":"cǎn","黫":"yān","黬":"yǎn","黭":"yǎn","黮":"dàn,shèn","黯":"àn","黰":"zhěn,yān","黱":"dài","黲":"cǎn","黳":"yī","黴":"méi","黵":"dǎn,zhǎn","黶":"yǎn","黷":"dú","黸":"lú","黹":"zhǐ","黺":"fěn","黻":"fú","黼":"fǔ","黽":"mǐn,miǎn,měng","黾":"mǐn,miǎn,měng","黿":"yuán","鼀":"cù","鼁":"qù","鼂":"cháo","鼃":"wā","鼄":"zhū","鼅":"zhī","鼆":"měng","鼇":"áo","鼈":"biē","鼉":"tuó","鼊":"bì","鼋":"yuán","鼌":"cháo","鼍":"tuó","鼎":"dǐng","鼏":"mì","鼐":"nài","鼑":"dǐng","鼒":"zī","鼓":"gǔ","鼔":"gǔ","鼕":"dōng","鼖":"fén","鼗":"táo","鼘":"yuān","鼙":"pí","鼚":"chāng","鼛":"gāo","鼜":"cào","鼝":"yuān","鼞":"tāng","鼟":"tēng","鼠":"shǔ","鼡":"shǔ","鼢":"fén","鼣":"fèi","鼤":"wén","鼥":"bá","鼦":"diāo","鼧":"tuó","鼨":"zhōng","鼩":"qú","鼪":"shēng","鼫":"shí","鼬":"yòu","鼭":"shí","鼮":"tíng","鼯":"wú","鼰":"jú","鼱":"jīng","鼲":"hún","鼳":"jú","鼴":"yǎn","鼵":"tū","鼶":"sī","鼷":"xī","鼸":"xiàn","鼹":"yǎn","鼺":"léi","鼻":"bí","鼼":"yào","鼽":"qiú","鼾":"hān","鼿":"wù","齀":"wù","齁":"hōu","齂":"xiè","齃":"è","齄":"zhā","齅":"xiù","齆":"wèng","齇":"zhā","齈":"nòng","齉":"nàng","齊":"qí","齋":"zhāi","齌":"jì","齍":"zī","齎":"jí","齏":"jī","齐":"qí","齑":"jī","齒":"chǐ","齓":"chèn","齔":"chèn","齕":"hé","齖":"yá","齗":"yīn","齘":"xiè","齙":"bāo","齚":"zé","齛":"xiè","齜":"zī","齝":"chī","齞":"yàn","齟":"jǔ","齠":"tiáo","齡":"líng","齢":"líng","齣":"chū","齤":"quán","齥":"xiè","齦":"yín","齧":"niè","齨":"jiù","齩":"yǎo","齪":"chuò","齫":"yǔn","齬":"yǔ","齭":"chǔ","齮":"yǐ","齯":"ní","齰":"zé","齱":"zōu","齲":"qǔ","齳":"yǔn","齴":"yǎn","齵":"yú","齶":"è","齷":"wò","齸":"yì","齹":"cī","齺":"zōu","齻":"diān","齼":"chǔ","齽":"jìn","齾":"yà","齿":"chǐ","龀":"chèn","龁":"hé","龂":"yín,kěn","龃":"jǔ","龄":"líng","龅":"bāo","龆":"tiáo","龇":"zī","龈":"yín,kěn","龉":"yǔ","龊":"chuò","龋":"qǔ","龌":"wò","龍":"lóng,lǒng","龎":"páng","龏":"gōng,wò","龐":"páng","龑":"yǎn","龒":"lóng","龓":"lóng,lǒng","龔":"gōng","龕":"kān","龖":"dá","龗":"líng","龘":"dá","龙":"lóng","龚":"gōng","龛":"kān","龜":"guī,jūn,qiū","龝":"qiū","龞":"biē","龟":"guī,jūn,qiū","龠":"yuè","龡":"chuī","龢":"hé","龣":"jiǎo","龤":"xié","龥":"yuè"}},248:function(n,u,g){var i=g(4);Object.defineProperty(u,"__esModule",{value:!0}),u.ChineseHelper=void 0;var h=i(g(23)),l=i(g(24)),t=g(244),d=/^[\u4e00-\u9fa5]+$/,f=t.PinyinResource.getChineseResource(),a=function(){function n(){(0,h.default)(this,n)}return(0,l.default)(n,null,[{key:"_convertCharToSimplifiedChinese",value:function(n){var u=f[n];return void 0===u?n:u}},{key:"_convertCharToTraditionalChinese",value:function(n){for(var u in f)if(f[u]==n)return u;return n}},{key:"convertToSimplifiedChinese",value:function(n){for(var u="",g=0;g<n.length;g++){var i=n.charAt(g);u+=this._convertCharToSimplifiedChinese(i)}return u}},{key:"convertToTraditionalChinese",value:function(n){for(var u="",g=0;g<n.length;g++){var i=n.charAt(g);u+=this._convertCharToTraditionalChinese(i)}return u}},{key:"isTraditionalChinese",value:function(n){return void 0!==f[n]}},{key:"isChinese",value:function(n){return"〇"==n||d.test(n)}},{key:"containsChinese",value:function(n){for(var u=0;u<n.length;u++)if(this.isChinese(n.charAt(u)))return!0;return!1}},{key:"addChineseDictResource",value:function(n){f=Object.assign(n,f)}}]),n}();u.ChineseHelper=a}}]); 
 			}); 
		__wxRoute = 'pages/goods/components/good-coupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/components/good-coupon.js';	define("pages/goods/components/good-coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/components/good-coupon"],{1130:function(o,t,e){e.r(t);var n=e(1131),i=e(1133);for(var a in i)["default"].indexOf(a)<0&&function(o){e.d(t,o,(function(){return i[o]}))}(a);e(1135);var s=e(32),r=Object(s.default)(i.default,n.render,n.staticRenderFns,!1,null,"3f86748f",null,!1,n.components,void 0);r.options.__file="pages/goods/components/good-coupon.vue",t.default=r.exports},1131:function(o,t,e){e.r(t);var n=e(1132);e.d(t,"render",(function(){return n.render})),e.d(t,"staticRenderFns",(function(){return n.staticRenderFns})),e.d(t,"recyclableRender",(function(){return n.recyclableRender})),e.d(t,"components",(function(){return n.components}))},1132:function(o,t,e){var n;e.r(t),e.d(t,"render",(function(){return i})),e.d(t,"staticRenderFns",(function(){return s})),e.d(t,"recyclableRender",(function(){return a})),e.d(t,"components",(function(){return n}));try{n={uniPopup:function(){return e.e("uni_modules/uni-popup/components/uni-popup/uni-popup").then(e.bind(null,984))}}}catch(o){if(-1===o.message.indexOf("Cannot find module")||-1===o.message.indexOf(".vue"))throw o;console.error(o.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var i=function(){var o=this,t=(o.$createElement,o._self._c,o.is_empty?null:o.__map(o.list,(function(t,e){var n=o.__get_orig(t),i=Number((t.money/1e3).toFixed(2)),a=Number(t.full_val);return{$orig:n,m0:i,m1:a,m2:a>0&&"1"==t.type?Number((t.full_val/1e3).toFixed(2)):null,g0:"1"==t.valid_type?o.Tnci.getFormatDate(t.start_time,"Y.m.d"):null,g1:"1"==t.valid_type?o.Tnci.getFormatDate(t.expire_time,"Y.m.d"):null,m3:"1"!=t.valid_type?Number(t.active_time):null}})));o.$mp.data=Object.assign({},{$root:{l0:t}})},a=!1,s=[];i._withStripped=!0},1133:function(o,t,e){e.r(t);var n=e(1134),i=e.n(n);for(var a in n)["default"].indexOf(a)<0&&function(o){e.d(t,o,(function(){return n[o]}))}(a);t.default=i.a},1134:function(o,t,e){(function(o){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var e={props:{visible:{type:Boolean,default:!1},gid:{type:String,default:""}},watch:{visible:{handler:function(o){o&&this.gid&&(this.app_bottom=getApp().globalData.bottom,this.form.page=1,this.form.goods_id=this.gid,this.getList(),this.$refs.couponList.open("bottom"))},immediate:!0,deep:!0}},data:function(){return{app_bottom:0,form:{staus:"1",time_type:"1",page:1,limit:99,goods_id:""},origin_list:[],list:[],params:{},is_empty:!1}},methods:{getList:function(o){var t=this;this.form.page=o||this.form.page,this.Tnci.ajax.get("/Mall/User/Coupon/centera.php",this.form).then((function(o){var e=[];o.data.data.map((function(o){o.if_get?e.push(o):!o.if_get&&Number(o.take_max_limit)>0&&Number(o.is_get_count)==Number(o.take_max_limit)&&(o.ban_msg="该券最多只可领取".concat(o.take_max_limit,"张"),e.push(o))})),1!=t.form.page&&(e=t.list.concat(e)),t.list=e,t.is_empty=t.list.length<=0,t.params=o.data.params}))},getMoreList:function(){this.params.has_more&&(this.form.page+=1,this.getList())},getGoods:function(o){var t={};16&o.flags?t={goods_id:o.goods_ids_ok_.join(",")}:32&o.flags&&(t={goods_id_skip:o.goods_ids_no_.join(",")}),this.Tnci.goto("/pages/goods/lista?noIndex=1&title=".concat(o.name,"&param=").concat(encodeURIComponent(JSON.stringify(t))))},take:function(t){var e=this;this.Tnci.ajax.post("/Mall/User/Coupon/getCoupona.php",{coupon_id:t.coupon_id_}).then((function(t){var n=e;o.showModal({content:"领取成功",showCancel:!1,success:function(){n.getList(1)}})}))},popupClose:function(){this.$refs.couponList.close(),this.$emit("close")}}};t.default=e}).call(this,e(2).default)},1135:function(o,t,e){e.r(t);var n=e(1136),i=e.n(n);for(var a in n)["default"].indexOf(a)<0&&function(o){e.d(t,o,(function(){return n[o]}))}(a);t.default=i.a},1136:function(o,t,e){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/goods/components/good-coupon-create-component",{"pages/goods/components/good-coupon-create-component":function(o,t,e){e("2").createComponent(e(1130))}},[["pages/goods/components/good-coupon-create-component"]]]); 
 			}); 	require("pages/goods/components/good-coupon.js");
 		__wxRoute = 'pages/goods/lista';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/lista.js';	define("pages/goods/lista.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/lista"],{173:function(e,t,i){(function(e,t){var o=i(4);i(26),o(i(25));var s=o(i(174));e.__webpack_require_UNI_MP_PLUGIN__=i,t(s.default)}).call(this,i(1).default,i(2).createPage)},174:function(e,t,i){i.r(t);var o=i(175),s=i(177);for(var n in s)["default"].indexOf(n)<0&&function(e){i.d(t,e,(function(){return s[e]}))}(n);i(179);var a=i(32),r=Object(a.default)(s.default,o.render,o.staticRenderFns,!1,null,"394492a1",null,!1,o.components,void 0);r.options.__file="pages/goods/lista.vue",t.default=r.exports},175:function(e,t,i){i.r(t);var o=i(176);i.d(t,"render",(function(){return o.render})),i.d(t,"staticRenderFns",(function(){return o.staticRenderFns})),i.d(t,"recyclableRender",(function(){return o.recyclableRender})),i.d(t,"components",(function(){return o.components}))},176:function(e,t,i){var o;i.r(t),i.d(t,"render",(function(){return s})),i.d(t,"staticRenderFns",(function(){return a})),i.d(t,"recyclableRender",(function(){return n})),i.d(t,"components",(function(){return o}));try{o={tnciPromotion:function(){return i.e("components/tnci-promotion/tnci-promotion").then(i.bind(null,1102))},uniPopup:function(){return i.e("uni_modules/uni-popup/components/uni-popup/uni-popup").then(i.bind(null,984))},tnciBottomTabbar:function(){return Promise.all([i.e("common/vendor"),i.e("components/tnci-bottom-tabbar/tnci-bottom-tabbar")]).then(i.bind(null,882))},tnciError:function(){return i.e("components/tnci-error/tnci-error").then(i.bind(null,868))},tnciCloseShopNotice:function(){return i.e("components/tnci-close-shop-notice/tnci-close-shop-notice").then(i.bind(null,903))}}}catch(e){if(-1===e.message.indexOf("Cannot find module")||-1===e.message.indexOf(".vue"))throw e;console.error(e.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var s=function(){var e=this,t=(e.$createElement,e._self._c,e.__map(e.goodList,(function(t,i){var o=e.__get_orig(t),s=Number(t.num_sold)>0&&e.mall_conf.conf_info.switch_info.goods_sales,n=Number(t.num_sold)>0&&e.mall_conf.conf_info.switch_info.goods_sales&&t.area_info,a=t.flash_rule_info&&"进行中"===t.flash_rule_info.status_n?Number((t.flash_rule_info.goods_list[t.goods_id].min_flash_money/1e3).toFixed(2)):null,r=t.flash_rule_info&&"进行中"===t.flash_rule_info.status_n?Number((t.suggest_price_min/1e3).toFixed(2)):null,c=t.flash_rule_info&&"进行中"===t.flash_rule_info.status_n?null:Number((t.suggest_price_min/1e3).toFixed(2)),l=t.flash_rule_info&&"进行中"===t.flash_rule_info.status_n?null:Number(t.market_price_min),d=t.flash_rule_info&&"进行中"===t.flash_rule_info.status_n?null:Number(t.suggest_price_min);return{$orig:o,m0:s,m1:n,m2:a,m3:r,m4:c,m5:l,m6:d,m7:(!t.flash_rule_info||"进行中"!==t.flash_rule_info.status_n)&&l>d?Number((t.market_price_min/1e3).toFixed(2)):null}}))),i=Number(e.safeHeight),o=e.popupShopListVisible?e.goodsTypeList.length:null,s=e.popupAreaListVisible?e.selectCityAreas.length:null;e._isMounted||(e.e0=function(t){e.show_column="2"},e.e1=function(t){e.show_column="1"}),e.$mp.data=Object.assign({},{$root:{l0:t,m8:i,g0:o,g1:s}})},n=!1,a=[];s._withStripped=!0},177:function(e,t,i){i.r(t);var o=i(178),s=i.n(o);for(var n in o)["default"].indexOf(n)<0&&function(e){i.d(t,e,(function(){return o[e]}))}(n);t.default=s.a},178:function(e,t,i){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=getApp(),s={components:{navbar:function(){i.e("components/navBar").then(function(){return resolve(i(875))}.bind(null,i)).catch(i.oe)}},data:function(){return{isIndex:!1,navTitle:"产品列表",navBack:!0,goodList:[],user:{longitude:"",latitude:""},sdata:{type:1,sort:"DESC"},searchForm:{page:1,limit:10,search:"",g_sort_type:"gm.weight_sort=>DESC",goods_type_skip:15},goods_list_more:"more",safeHeight:"",bound_top:0,app_bottom:0,errType:2,errShow:!1,mall_conf:{},mallRebateMainSwicth:!1,show_column:"1",scrollHeight:"auto",goodsTypeList:[{id:"0",name:"全部"}],selectGoodsType:{id:"0",name:"全部"},popupShopListVisible:!1,cityData:[],cityNextData:[],selectArea:{id:"0",name:"全部行政区划"},selectCity:{id:"0",name:"全部"},popupAreaListVisible:!1,selectCityAreas:[],myAreaList:[],system:""}},watch:{navTitle:function(t){e.setNavigationBarTitle({title:t})}},onLoad:function(t){if(this.pageShow=!0,t.search&&(this.searchForm.search=t.search.includes("%")?decodeURIComponent(t.search):t.search),t.isSearch&&(this.navTitle="搜索结果"),t.title&&(this.navTitle=t.title.includes("%")?decodeURIComponent(t.title):t.title),t.param){var i=decodeURIComponent(t.param);for(var o in i=t.title.includes("%")?decodeURIComponent(i):i,i=JSON.parse(i))"0"!=i[o]&&(this.searchForm[o]=i[o],"goods_type"==o&&(this.selectGoodsType.code=i[o]))}this.pageRefresh("storage"),this.system=this.Tnci.system,e.$on("on_select_city_back",this.onSelectCityBack)},onUnload:function(){e.$off("on_select_city_back",this.onSelectCityBack)},onReady:function(){this.app_bottom=o.globalData.bottom,this.safeHeight=this.app_bottom,this.bound_top=o.globalData.bound_top;var t=this;this.$nextTick((function(){e.getSystemInfo({success:function(i){i.windowHeight,e.createSelectorQuery().select(".scrollBox").boundingClientRect((function(e){var i=e.top+t.bound_top;t.scrollHeight="calc(100vh - ".concat(i,"px)")})).exec()}})}))},methods:{handleContact:function(){},handleContactKefu:function(){},getMallConf:function(){var t=this;this.Tnci.getMallConf().then((function(i){t.mall_conf=i,t.mallRebateMainSwicth=e.getStorageSync("mall_rebate_main_swicth")||!1,t.searchForm.cate_id&&(t.show_column=i.conf_info.goods_show_column),t.mall_conf&&t.mall_conf.conf_info&&t.mall_conf.conf_info.switch_info&&t.mall_conf.conf_info.switch_info.search_module_location||(t.searchForm.area_num="")}))},searchGoods:function(){var e=this;this.goods_list_more="loading",this.searchForm.area_num=this.selectArea&&this.selectArea.id>0?this.selectArea.id:this.selectCity&&this.selectCity.id>0?this.selectCity.id:"",this.selectGoodsType.code>0?this.searchForm.goods_type=this.selectGoodsType.code:delete this.searchForm.goods_type,this.Tnci.ajax.get("/Mall/Goods/lista.php",this.searchForm).then((function(t){e.Tnci.each(t.data.data||[],(function(t,i){var o=(i.suggest_price_min/1e3/(i.market_price_min/1e3)).toFixed(2);if(o=o<1?(10*o).toFixed(1):0,i.discount=o,i.shop_list.length>0){var s=i.shop_list[0].city_txt;(s.includes("直辖")||s.includes("市辖"))&&(s=i.shop_list[0].prov_txt),i.area_info=s.replace("市","").replace("省","").replace("区","");var n=i.shop_list[0].area_txt;(n.includes("直辖")||n.includes("市辖"))&&(n=""),n.includes("族自治县")&&(n=n.slice(0,2)),n.length>2&&(n=n.replace("区","")),n.length>2&&(n=n.replace("市","")),n.length>2&&(n=n.replace("县","")),i.area_info==n&&(n=""),n&&(n=" · "+n),i.area3=n}var a=Number(i.num_sold);i.pro_sold=a>0?a>1e4?Math.round(a/1e3)/10+"w":a:"";var r=Number(i.num_total);(i.pro_num=r>999?"充足":r,e.searchForm.goods_id_skip)?e.searchForm.goods_id_skip.split(",").indexOf(i.goods_id_)<0&&e.goodList.push(i):e.goodList.push(i)})),e.goods_list_more=t.data.params.has_more?"more":"no-more"}))},searchGoodsKeyword:function(){this.goodList=[],this.searchForm.page=1,this.navTitle="搜索结果",this.searchGoods()},searchGoodsMore:function(){"more"===this.goods_list_more&&(this.searchForm.page++,this.searchGoods())},listSort:function(e){var t=this.sdata,i=t.type!=e,o="";e>1?(t.sort=i?"DESC":"DESC"==t.sort?"ASC":"DESC",o=2==e?"gn.num_sold":"gfp.suggest_price"):(t.sort="DESC",o="gm.weight_sort"),t.type=e,this.sdata=t,this.searchForm.g_sort_type=o+"=>"+t.sort,this.searchForm.page=1,this.goodList=[],this.searchGoods()},buy:function(t){var i="/pages/goods/infoa?goods_id=".concat(t.goods_id_);t.douyin_info&&(i+="&dy_goods_id=".concat(t.douyin_info.dy_goods_id_)),e.navigateTo({url:i})},getLocation:function(){var t=this;e.getLocation({type:"wgs84",success:function(e){t.user.longitude=e.longitude,t.user.latitude=e.latitude}})},getGoodsTypeSelecta:function(){var e=this;this.Tnci.ajax.get("/Mall/Goods/goodsTypeSelecta.php").then((function(t){e.goodsTypeList=[{id:"0",name:"全部"}],e.goodsTypeList=e.goodsTypeList.concat(t.data.data).filter((function(e){return"15"!=e.code}))}))},showPopup:function(t){var i=this;if("popupAreaList"==t){if(0==Number(this.selectCity.id))return e.showModal({title:"温馨提示",content:"请先选择城市",showCancel:!1});this.selectCityAreas=[];var o=this.cityNextData.filter((function(e){return e.id==i.selectCity.id}));if(o.length>0){var s=o[0].childs;(s=s.filter((function(e){return i.myAreaList.find((function(t){return t.area_num==e.id}))}))).length>0&&(this.selectCityAreas=JSON.parse(JSON.stringify(s)))}this.selectCityAreas.unshift({id:"0",name:"全部行政区划"})}this[t+"Visible"]=!0,this.$refs[t].open("bottom")},onSelectGoodsType:function(e){this.selectGoodsType=e,this.closePopup("popupShopList"),this.searchForm.page=1,this.goodList=[],this.searchGoods()},onSelectArea:function(e){this.selectArea=e,this.closePopup("popupAreaList"),this.searchForm.page=1,this.goodList=[],this.searchGoods()},closePopup:function(e){this.$refs[e].close()},replaceArea:function(e,t){var i=e;return t<3&&"市辖区"!=e&&(i=i.replace("市","").replace("省","")),i.includes("族自治区")&&(i=i.slice(0,2)),i.includes("族自治县")&&(i=i.slice(0,2)),i.includes("族自治州")&&(i=i.slice(0,2)),3==t&&((i=i.replace("自治州","").replace("自治县","").replace("自治区","")).length>2&&(i=i.replace("市","")),i.length>2&&(i=i.replace("县",""))),i=i.replace("自治州","").replace("自治县","").replace("自治区","")},getarea:function(){var t=this;this.cityData=[],this.cityNextData=[],this.Tnci.ajax.get("/Sys/Public/citySelecta.php").then((function(i){var o=[];for(var s in i.data.data){var n={id:s,name:t.replaceArea(i.data.data[s].name,1),childs:[]};for(var a in 5e5!=n.id&&81e4!=n.id&&82e4!=n.id&&71e4!=n.id||t.cityData.push({id:s,name:t.replaceArea(i.data.data[s].name,2)}),i.data.data[s].list){i.data.data[s].list&&Object.keys(i.data.data[s].list).length>1?5e5!=n.id&&469e3!=a&&659e3!=a&&419e3!=a&&429e3!=a&&t.cityData.push({id:a,name:t.replaceArea(i.data.data[s].list[a].name,2)}):5e5!=s&&t.cityData.push({id:s,name:t.replaceArea(i.data.data[s].name,2)});var r={id:a,name:t.replaceArea(i.data.data[s].list[a].name,2),childs:[]};for(var c in i.data.data[s].list[a].list){var l={id:c,name:null==i.data.data[s].list[a].list[c].name?"":t.replaceArea(i.data.data[s].list[a].list[c].name,3)};469e3!=a&&659e3!=a&&419e3!=a&&429e3!=a||t.cityData.push(l),r.childs.push(l)}n.childs.push(r),5e5==s&&11e4==s&&12e4==s&&31e4==s||t.cityNextData.push(r)}if(5e5==s){var d=JSON.parse(JSON.stringify(n));d.childs=n.childs[0].childs.concat(n.childs[1].childs),t.cityNextData.push(d)}if(11e4==s||12e4==s||31e4==s){var u=JSON.parse(JSON.stringify(n));u.childs=n.childs[0].childs,t.cityNextData.push(u)}81e4!=n.id&&82e4!=n.id&&71e4!=n.id||t.cityNextData.push(n),o.push(n),e.setStorageSync("cityNextData",t.cityNextData)}}))},getMyArea:function(){var t=this;this.Tnci.ajax.get("/Mall/Goods/getAreaLista.php").then((function(i){t.myAreaList=i.data.data,e.setStorageSync("myAreaList",t.myAreaList)}))},onSelectCity:function(){e.navigateTo({url:"/pages/goods/cityList?type=goods"})},onSelectCityBack:function(e){e&&"goods"==e.type&&(this.selectCity=e,this.selectArea={id:"0",name:"全部行政区划"},this.searchForm.page=1,this.goodList=[],this.searchGoods())},pageRefresh:function(t){this.errShow=!1,this.getMallConf(),"storage"==t?(this.cityNextData=e.getStorageSync("cityNextData")||"",this.myAreaList=e.getStorageSync("myAreaList")||"",this.cityNextData||this.getarea(),this.myAreaList||this.getMyArea()):(this.getarea(),this.getMyArea()),this.getGoodsTypeSelecta(),"产品列表"==this.navTitle&&(this.searchForm.search=""),this.selectCity=e.getStorageSync("selectCity")?e.getStorageSync("selectCity"):this.selectCity,this.searchForm.page=1,this.goodList=[],this.searchGoods()}}};t.default=s}).call(this,i(2).default)},179:function(e,t,i){i.r(t);var o=i(180),s=i.n(o);for(var n in o)["default"].indexOf(n)<0&&function(e){i.d(t,e,(function(){return o[e]}))}(n);t.default=s.a},180:function(e,t,i){}},[[173,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/goods/lista.js");
 		__wxRoute = 'pages/goods/infoa';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/infoa.js';	define("pages/goods/infoa.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/infoa"],{181:function(e,o,t){(function(e,o){var n=t(4);t(26),n(t(25));var i=n(t(182));e.__webpack_require_UNI_MP_PLUGIN__=t,o(i.default)}).call(this,t(1).default,t(2).createPage)},182:function(e,o,t){t.r(o);var n=t(183),i=t(185);for(var s in i)["default"].indexOf(s)<0&&function(e){t.d(o,e,(function(){return i[e]}))}(s);t(188),t(190),t(192);var a=t(32),r=Object(a.default)(i.default,n.render,n.staticRenderFns,!1,null,"68b82ede",null,!1,n.components,void 0);r.options.__file="pages/goods/infoa.vue",o.default=r.exports},183:function(e,o,t){t.r(o);var n=t(184);t.d(o,"render",(function(){return n.render})),t.d(o,"staticRenderFns",(function(){return n.staticRenderFns})),t.d(o,"recyclableRender",(function(){return n.recyclableRender})),t.d(o,"components",(function(){return n.components}))},184:function(e,o,t){var n;t.r(o),t.d(o,"render",(function(){return i})),t.d(o,"staticRenderFns",(function(){return a})),t.d(o,"recyclableRender",(function(){return s})),t.d(o,"components",(function(){return n}));try{n={uniIcons:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(t.bind(null,976))},tnciCountdown:function(){return t.e("components/tnci-countdown/tnci-countdown").then(t.bind(null,1109))},tnciPromotion:function(){return t.e("components/tnci-promotion/tnci-promotion").then(t.bind(null,1102))},mpHtml:function(){return Promise.all([t.e("common/vendor"),t.e("components/mp-html/mp-html")]).then(t.bind(null,936))},tnciFooter:function(){return t.e("components/tnci-footer/tnci-footer").then(t.bind(null,944))},uniPopup:function(){return t.e("uni_modules/uni-popup/components/uni-popup/uni-popup").then(t.bind(null,984))},uniPopupDialog:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog")]).then(t.bind(null,991))},tnciError:function(){return t.e("components/tnci-error/tnci-error").then(t.bind(null,868))},tnciGoodShare:function(){return Promise.all([t.e("common/vendor"),t.e("components/tnci-good-share/tnci-good-share")]).then(t.bind(null,1116))},tnciCloseShopNotice:function(){return t.e("components/tnci-close-shop-notice/tnci-close-shop-notice").then(t.bind(null,903))},tnciPrivacy:function(){return t.e("components/tnci-privacy/tnci-privacy").then(t.bind(null,1044))}}}catch(e){if(-1===e.message.indexOf("Cannot find module")||-1===e.message.indexOf(".vue"))throw e;console.error(e.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var i=function(){var e=this,o=(e.$createElement,e._self._c,e.ginfo.goods_id>0?e.ginfo.pic_list.length:null),t=e.ginfo.goods_id>0&&e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?Number((e.ginfo.suggest_price_min/1e3-e.ruleGroupInfo.pt_money_fixed/1e3).toFixed(2)):null,n=e.ginfo.goods_id>0&&e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&t>0?Number((e.ginfo.suggest_price_min/1e3-e.ruleGroupInfo.pt_money_fixed/1e3).toFixed(2)):null,i=e.ginfo.goods_id>0&&e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?Number((e.ginfo.suggest_price_min/1e3).toFixed(2)):null,s=e.ginfo.goods_id>0&&e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?1e3*Number(e.ruleGroupInfo.start_time)>(new Date).getTime()&&!e.showEndTime:null,a=e.ginfo.goods_id>0&&e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&s?e.Tnci.getFormatDate(e.ruleGroupInfo.start_time):null,r=e.ginfo.goods_id>0&&e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&!s?e.Tnci.getFormatDate(e.ruleGroupInfo.end_time):null,u=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?Number((e.flashRuleInfo.goods_list[e.ginfo.goods_id].min_flash_money/1e3).toFixed(2)):null,l=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.ginfo.suggest_price_min!=e.ginfo.suggest_price_max?Number((e.flashRuleInfo.goods_list[e.ginfo.goods_id].max_flash_money/1e3).toFixed(2)):null,f=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?Number((e.ginfo.suggest_price_min/1e3).toFixed(2)):null,g=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.ginfo.suggest_price_min!=e.ginfo.suggest_price_max?Number((e.ginfo.suggest_price_max/1e3).toFixed(2)):null,d=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?1e3*Number(e.flashRuleInfo.start_time)>(new Date).getTime()&&!e.showFlashEndTime:null,c=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&d?e.Tnci.getFormatDate(e.flashRuleInfo.start_time):null,_=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&!d&&"2"!==e.flashRuleInfo.type?e.Tnci.getFormatDate(e.flashRuleInfo.end_time):null,h=!(e.ginfo.goods_id>0)||e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)||e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?null:Number((e.ginfo.suggest_price_min/1e3).toFixed(2)),p=!(e.ginfo.goods_id>0)||e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)||e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?null:Number(e.ginfo.market_price_min),m=!(e.ginfo.goods_id>0)||e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)||e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)?null:Number(e.ginfo.suggest_price_min),y=e.ginfo.goods_id>0&&(!e.isGroupBuy||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&(!e.flashRuleInfo||!e.flashRuleInfo.rule_id||2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)&&p>m?Number((e.ginfo.market_price_min/1e3).toFixed(2)):null,b=!(e.ginfo.goods_id>0)||e.isGroupBuy&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)||e.flashRuleInfo&&e.flashRuleInfo.rule_id&&!(2==e.ginfo.status||e.ginfo.num_total<=0||e.is_use_time)||!e.showQiangGou?null:e.Tnci.getFormatDate(e.ginfo.sold_end_time),w=e.ginfo.goods_id>0?e.mall_conf.show_coupon_open&&e.mall_conf.show_coupon_open>0&&e.couponTag.length>0:null,v=e.ginfo.goods_id>0?e.mall_conf.show_coupon_open&&e.mall_conf.show_coupon_open>0&&e.couponTag.length>0:null,T=e.ginfo.goods_id>0?e.mallRebateMainSwicth&&e.ginfo.rebate_list&&Array.isArray(e.ginfo.rebate_list)&&e.commission_show:null,x=e.ginfo.goods_id>0&&5==e.ginfo.goods_type?e.previewReportList.length:null,S=e.ginfo.goods_id>0&&5==e.ginfo.goods_type?e.ginfo.spec_list&&e.ginfo.spec_list.length>0:null,I=e.ginfo.goods_id>0?e.ginfo.salePoint&&e.ginfo.salePoint.length>0:null,F=e.ginfo.goods_id>0?!(5==e.ginfo.goods_type)&&(1&e.ginfo.tag_flags&&e.ginfo.refund_info_list.length>0||2&e.ginfo.tag_flags&&6!=e.ginfo.goods_type&&12!=e.ginfo.goods_type||8&e.ginfo.tag_flags&&8==e.ginfo.goods_type||4&e.ginfo.tag_flags&&e.ginfo.used_week>0&&e.ginfo.disable_week_days<127&&6!=e.ginfo.goods_type&&12!=e.ginfo.goods_type):null,R=e.ginfo.goods_id>0&&F?1&e.ginfo.tag_flags&&e.ginfo.refund_info_list.length>0:null,k=e.ginfo.goods_id>0&&F&&4&e.ginfo.tag_flags&&e.ginfo.used_week>0&&e.ginfo.disable_week_days<127&&6!=e.ginfo.goods_type&&12!=e.ginfo.goods_type&&!e.existDisableFestival&&96!=e.ginfo.disable_week_days&&31!=e.ginfo.disable_week_days?0==e.ginfo.disable_week_days&&0==e.ginfo.disable_days.length:null,G=e.ginfo.goods_id>0?e.ginfo.shop_list.length:null,N=e.ginfo.goods_id>0&&G>0?e.__map(e.ginfo.shop_list.slice(0,1),(function(o,t){return{$orig:e.__get_orig(o),g16:e.user.latitude?e.Tnci.getDistance(e.user.latitude,e.user.longitude,o.lat/1e6,o.lng/1e6):null}})):null,D=e.ginfo.goods_id>0&&G>0?e.ginfo.shop_list.length:null,P=e.ginfo.goods_id>0&&2==e.ginfo.goods_type&&e.roomInfo?e.roomInfo.peitaoList.length:null,B=e.ginfo.goods_id>0?e.ginfo.project_list.length:null,$=e.ginfo.goods_id>0?e.isGroupBuy&&e.groupList.length>0&&2&e.ruleGroupInfo.flags:null,L=e.ginfo.goods_id>0&&$?e.groupList.length:null,C=e.ginfo.goods_id>0&&$?e.__map(e.groupList,(function(o,t){return{$orig:e.__get_orig(o),m13:t<2?Number(e.ruleGroupInfo.success_num):null,m14:t<2?Number(o.orders_num):null,g22:t<2?e.Tnci.getFormatDate(e.timeRemaining(o)):null}})):null,A=e.ginfo.goods_id>0?e.ginfo.content||5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type||1&e.ginfo.tag_flags&&!(5==e.ginfo.goods_type)&&e.ginfo.refund_list.length>0||2&e.ginfo.tag_flags&&!(5==e.ginfo.goods_type)||e.ginfo.buy_reading.length>0:null,j=e.ginfo.goods_id>0&&A?5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type||1&e.ginfo.tag_flags&&!(5==e.ginfo.goods_type)&&e.ginfo.refund_list.length>0||2&e.ginfo.tag_flags&&!(5==e.ginfo.goods_type)||e.ginfo.buy_reading.length>0:null,H=e.ginfo.goods_id>0&&A&&j&&e.buyReadShow&&5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type?e.useTimeTxt(e.ginfo):null,M=e.ginfo.goods_id>0&&A&&j&&e.buyReadShow&&5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type?e.ginfo.disable_week_days>0||e.ginfo.disable_days.length>0:null,E=e.ginfo.goods_id>0&&A&&j&&e.buyReadShow&&5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type&&M?e.ginfo.disable_week_days>0&&e.ginfo.disable_days.length>0:null,U=e.ginfo.goods_id>0&&A&&j&&e.buyReadShow&&5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type&&M?e.ginfo.disable_days.join("、"):null,O=e.ginfo.goods_id>0&&A&&j&&e.buyReadShow?1&e.ginfo.tag_flags&&!(5==e.ginfo.goods_type)&&e.ginfo.refund_list.length>0:null,Y=e.ginfo.goods_id>0&&A&&j&&e.buyReadShow&&O&&!e.main_refund_info.ban_refund?e.__map(e.ginfo.refund_list,(function(o,t){return{$orig:e.__get_orig(o),m16:1!=o.refund_type&&(1==o.refund_type||"99"!=o.time_type)&&(o.free_fixed>0||o.free_scale>0)&&o.free_fixed>0?Number((o.free_fixed/1e3).toFixed(2)):null,m17:1!=o.refund_type&&(1==o.refund_type||"99"!=o.time_type)&&(o.free_fixed>0||o.free_scale>0)&&o.free_scale>0?Number((o.free_scale/100).toFixed(2)):null}})):null,Q=e.ginfo.goods_id>0&&e.is_sold_time&&(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time)?"00:00:00"==e.Tnci.getFormatDate(e.ginfo.sold_begin_time,"H:i:s")&&"23:59:59"==e.Tnci.getFormatDate(e.ginfo.sold_end_time,"H:i:s"):null,z=e.ginfo.goods_id>0&&e.is_sold_time&&(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time)&&Q?e.Tnci.getFormatDate(e.ginfo.sold_begin_time,"Y/m/d"):null,V=e.ginfo.goods_id>0&&e.is_sold_time&&(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time)&&Q?e.Tnci.getFormatDate(e.ginfo.sold_end_time,"Y/m/d"):null,W=e.ginfo.goods_id>0&&e.is_sold_time&&(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time)&&!Q?e.Tnci.getFormatDate(e.ginfo.sold_begin_time,"Y/m/d H:i"):null,J=e.ginfo.goods_id>0&&e.is_sold_time&&(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time)&&!Q?e.Tnci.getFormatDate(e.ginfo.sold_end_time,"Y/m/d H:i"):null,q=e.ginfo.goods_id>0&&e.is_sold_time&&!(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time)?e.Tnci.hi2Str(e.ginfo.sold_begin_daytime):null,X=e.ginfo.goods_id>0&&e.is_sold_time&&!(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time)?e.Tnci.hi2Str(e.ginfo.sold_end_daytime):null,K=e.ginfo.goods_id>0&&e.popupShopListVisible?e.ginfo.shop_list.length:null,Z=e.ginfo.goods_id>0&&e.popupShopListVisible&&K>0?e.__map(e.ginfo.shop_list,(function(o,t){return{$orig:e.__get_orig(o),g37:e.user.latitude?e.Tnci.getDistance(e.user.latitude,e.user.longitude,o.lat/1e6,o.lng/1e6):null}})):null,ee=e.ginfo.goods_id>0&&e.isGroupBuy?e.Tnci.getFormatDate(e.ruleGroupInfo.end_time):null,oe=e.ginfo.goods_id>0&&e.isGroupBuy?e.groupList.length:null,te=e.ginfo.goods_id>0&&e.isGroupBuy?e.__map(e.groupList,(function(o,t){return{$orig:e.__get_orig(o),m18:Number(e.ruleGroupInfo.success_num),m19:Number(o.orders_num),g40:e.Tnci.getFormatDate(e.timeRemaining(o))}})):null,ne=e.ginfo.goods_id>0&&e.rebateListVisible?e.__map(e.ginfo.rebate_list,(function(o,t){var n=e.__get_orig(o),i=o.sku_show?Number(o.show_fixed):null,s=o.sku_show&&i>0?Number((o.show_fixed/1e3).toFixed(2)):null,a=o.sku_show?Number(o.show_fixed)>0&&Number(o.show_scale)>0:null,r=o.sku_show?Number(o.show_scale):null;return{$orig:n,m20:i,m21:s,m22:a,m23:r,m24:o.sku_show&&r>0?Number((o.show_scale/100).toFixed(2)):null}})):null;e._isMounted||(e.e0=function(o){e.couponShow=!0},e.e1=function(o){e.specShow=!0},e.e2=function(o,t){var n=arguments[arguments.length-1].currentTarget.dataset,i=n.eventParams||n["event-params"];return t=i.item,e.addPhone(t)},e.e3=function(o,t){var n=arguments[arguments.length-1].currentTarget.dataset,i=n.eventParams||n["event-params"];return t=i.item,e.mapClick(t)},e.e4=function(o){e.ginfoHtmlReadShow=!e.ginfoHtmlReadShow},e.e5=function(o){e.ginfoHtmlReadShow=!e.ginfoHtmlReadShow},e.e6=function(o){e.buyReadShow=!e.buyReadShow},e.e7=function(o){e.privacyData={type:"user"},e.privacyShow=!0},e.e8=function(o){e.privacyData={type:"share"},e.privacyShow=!0},e.e9=function(o){e.specShow=!1},e.e10=function(o){e.couponShow=!1},e.e11=function(o){e.privacyShow=!1}),e.$mp.data=Object.assign({},{$root:{g0:o,m0:t,m1:n,m2:i,m3:s,g1:a,g2:r,m4:u,m5:l,m6:f,m7:g,m8:d,g3:c,g4:_,m9:h,m10:p,m11:m,m12:y,g5:b,g6:w,g7:v,g8:T,g9:x,g10:S,g11:I,g12:F,g13:R,g14:k,g15:G,l0:N,g17:D,g18:P,g19:B,g20:$,g21:L,l1:C,g23:A,g24:j,m15:H,g25:M,g26:E,g27:U,g28:O,l2:Y,g29:Q,g30:z,g31:V,g32:W,g33:J,g34:q,g35:X,g36:K,l3:Z,g38:ee,g39:oe,l4:te,l5:ne}})},s=!1,a=[];i._withStripped=!0},185:function(e,o,t){t.r(o);var n=t(186),i=t.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){t.d(o,e,(function(){return n[e]}))}(s);o.default=i.a},186:function(e,o,t){(function(e,n){var i=t(4);Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var s=i(t(34)),a=i(t(36)),r=i(t(11)),u=(i(t(106)),i(t(187))),l=getApp(),f={components:{navbar:function(){t.e("components/navBar").then(function(){return resolve(t(875))}.bind(null,t)).catch(t.oe)},swiperSlider:function(){t.e("components/swiper-slider/swiper-slider").then(function(){return resolve(t(1058))}.bind(null,t)).catch(t.oe)},goodSpecDialog:function(){Promise.all([t.e("common/vendor"),t.e("components/good-spec-dialog/good-spec-dialog")]).then(function(){return resolve(t(1123))}.bind(null,t)).catch(t.oe)},goodCoupon:function(){t.e("pages/goods/components/good-coupon").then(function(){return resolve(t(1130))}.bind(null,t)).catch(t.oe)},mpHtml:function(){Promise.all([t.e("common/vendor"),t.e("components/mp-html/mp-html")]).then(function(){return resolve(t(936))}.bind(null,t)).catch(t.oe)}},onShareAppMessage:function(o){this.is_share=!0;var t=e.getStorageSync("login_id")||"",n=this.ginfo.name||"产品页面",i=this.Tnci.getNowPage().route+"?goods_id="+this.goods_id;return this.dy_goods_id&&(i+="&dy_goods_id="+this.dy_goods_id),t&&(i+="&s_id="+t),{title:n,path:i}},onPageScroll:function(e){e.scrollTop>200?this.topShow=!0:this.topShow=!1},data:function(){var e;return e={commission:"",commission_show:!1,has_more:!1,previewReportList:[],tagReportList:[],tagList:[{value:"1",name:"农残0检出"},{value:"2",name:"兽残0检出"},{value:"3",name:"防腐/添加剂0检出"},{value:"4",name:"绿色食品"},{value:"5",name:"有机产品"},{value:"6",name:"区域农产品"},{value:"7",name:"清真食品"},{value:"8",name:"天然无公害"}],reportList:[],bzfwVisible:!1,point_show:!1,bzfw_list:[{show:!0,name:"品质保障",src:"quality_assurance",content:"严格把关，品质无忧！我们拥有专业的品控团队，对每一件商品进行严格把关，确保品质上乘。在这里，您可以享受到高品质带来的愉悦与满足感。"},{show:!0,name:"极速退款",src:"fast_refund",content:"无需等待，轻松购物！体验极速退款，让您的购物没有后顾之忧。"},{show:!0,name:"7天无理由退货",src:"sevendays_return",content:"放心购物，七天内可无理由退货！我们对产品有信心，您有退货的权利。"}],goods_id:"",dy_goods_id:"",ginfo:{buy_reading:[],disable_days:[],project_list:[]},picCurrent:0,buyForm:{size:1,play_time:this.Tnci.getFormatDate(new Date,"Y/m/d")},info:{contact_card_type:0,contact_card:"",spec_radios:[]},players:[],user:{longitude:"",latitude:""},app_bottom:0,app_width:0,bound_top:0,bound_height:0,discount:0,specShow:!1,topShow:!1,level:1,nowTime:parseInt((new Date).getTime()/1e3),nowHi:this.Tnci.getFormatDate(new Date,"Hi"),is_sold_time:!1,is_use_time:!1,has_phone:!1,system:this.Tnci.system,isbind:!1,errType:2,errShow:!1,mall_conf:{},mallRebateMainSwicth:!1,buyReadShow:!0,ginfoHtmlReadShow:!1,showGinfoHtmlReadBtn:!1,cartNum:0,cvsW:650,cvsH:520,miniGetPhoneNumberDisabled:!1,foot_fixed:!1,isLock:!1,loginAutoBackPageType:"",privacyShow:!1,privacyData:{},has_privacy:!1,shareInfo:{},shiwuInfoVisible:!1,popupShopListVisible:!1,is_share:!1,scene:0,couponTag:[],couponShow:!1,showQiangGou:!1,main_refund_info:{ban_refund:!1,can_refund:!1},showPeitao:!1,roomInfo:"",peitaoNames:{peitao_flags1:"洗漱用品",peitao_flags2:"家具布局",peitao_flags3:"网络通讯",peitao_flags4:"卫浴设施",peitao_flags5:"食品餐具"},peitaoIcons:{peitao_flags1:"https://tncifilev1.sjdzp.com/jumpa/P/32c61jYBWXY92YNsOY3R",peitao_flags2:"https://tncifilev1.sjdzp.com/jumpa/P/32c6gTBaBXY92YN-NmV0",peitao_flags3:"https://tncifilev1.sjdzp.com/jumpa/P/32c6hGVWV3Y92dFbw1TR",peitao_flags4:"https://tncifilev1.sjdzp.com/jumpa/P/32c6hjJWBHY92dEDSbl0",peitao_flags5:"https://tncifilev1.sjdzp.com/jumpa/P/32c6hGVRWHY92dEuzBt0"},isGroupBuy:!1,groupList:[],ruleGroupInfo:{},showEndTime:!1,showFlashEndTime:!1,rebateListVisible:!1},(0,r.default)(e,"rebateListVisible",!1),(0,r.default)(e,"followWechatAccount",!1),(0,r.default)(e,"followQrcode",""),(0,r.default)(e,"flashRuleInfo",{}),(0,r.default)(e,"uinfo",{}),e},computed:{buyAgainBtnTxt:function(){var e="立即购买";switch(this.ginfo.goods_type){case"1":case"8":e="立即购票";break;case"2":case"3":case"4":e="立即预订"}return this.isGroupBuy&&(e="原价购买"),e},shareHeight:function(){return this.app_width/1.25+l.globalData.bottom+("ios"==l.globalData.os?0:33)},existDisableFestival:function(){if(7==this.ginfo.disable_days.length&&!this.ginfo.disable_days.find((function(e){return/\d/.test(e)})))return!0;return!1}},methods:{show_report:function(e){var o="/pages/goods/linkafile?ids=".concat(e);this.Tnci.goto(o,"navigateTo")},changeShowPeitao:function(){this.showPeitao=!this.showPeitao},useTimeTxt:function(e){var o="使用";switch(e.goods_type){case"1":o="游玩";break;case"8":o="观看";break;case"2":o="入住";break;case"3":case"4":o="使用"}return e.valid_day>0&&!Boolean(64&e.needs)?1==e.valid_day?"· 下单日期当天有效":"· 下单日期当天起".concat(e.valid_day,"天内有效（包含购票当日）"):e.valid_day>0&&Boolean(64&e.needs)?1==e.valid_day?"· ".concat(o,"日期当天有效"):"· ".concat(o,"日期当天起").concat(e.valid_day,"天内有效（包含").concat(o,"日当日）"):Boolean(64&e.needs)?"· ".concat(o,"日期当天起至").concat(this.Tnci.getFormatDate(e.used_end_time,"Y/m/d"),"期间可用"):"· ".concat(this.Tnci.getFormatDate(e.used_begin_time,"Y/m/d"),"~").concat(this.Tnci.getFormatDate(e.used_end_time,"Y/m/d"),"期间可用")},handleContactKefu:function(){},getShareImage:function(o,t,n){var i=this;return(0,a.default)(s.default.mark((function r(){var l,f,g;return s.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!(l=i).goodInfoShareImageUrl){r.next=3;break}return r.abrupt("return",o({title:t,path:n,imageUrl:l.goodInfoShareImageUrl}));case 3:if(e.showLoading({title:"加载中"}),!i.$refs.tnciShare){r.next=8;break}i.$refs.tnciShare.getDownSharePica(3,function(){var e=(0,a.default)(s.default.mark((function e(a){return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a&&i.shareCommon(a,(function(e){o({title:t,path:n,imageUrl:e})}));case 1:case"end":return e.stop()}}),e)})));return function(o){return e.apply(this,arguments)}}()),r.next=20;break;case 8:return f=i.ginfo.pic_id_url?i.ginfo.pic_id_url:i.ginfo.pic_list&&i.ginfo.pic_list.length>0?i.ginfo.pic_list[0]:"",r.next=11,u.default.getImageInfo(f);case 11:if(!(g=r.sent).path){r.next=16;break}i.shareCommon(g.path,(function(e){o({title:t,path:n,imageUrl:e})})),r.next=20;break;case 16:return e.hideLoading(),l.goodInfoShareImageUrl="",console.log("海报制作失败：主图信息返回失败"),r.abrupt("return",o({title:t,path:n,imageUrl:l.goodInfoShareImageUrl}));case 20:case"end":return r.stop()}}),r)})))()},shareCommon:function(o,t){var n=this;return(0,a.default)(s.default.mark((function i(){var a,r,l,f,g,d,c,_,h;return s.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:a=n,r=n.shareInfo.btnBg,l=n.shareInfo.discountBg,r.path&&l.path?(f=" 'PingFang SC',tahoma,arial,'helvetica neue','hiragino sans gb','microsoft yahei',sans-serif",g=e.createCanvasContext("goodInfoShareCanva",n),u.default.fillRoundRect(g,0,0,n.cvsW,n.cvsH,20,"#ffffff"),g.save(),g.clip(),g.drawImage(o,0,0,a.cvsW,416),g.restore(),u.default.drawImgCover(g,r,0,416,a.cvsW,104),g.setFillStyle("#FFFFFF"),g.font="bold 24px"+f,g.setFontSize(24),g.fillText("￥",26,487),g.font="bold 48px"+f,g.setFontSize(48),d=Number((a.ginfo.suggest_price_min/1e3).toFixed(2)),g.fillText(d,50,487),a.discount>0&&(c=a.discount+"折",_=c.indexOf(".")>-1?20*(c.length-2)+30:20*(c.length-1)+30,h=(d+"").indexOf(".")>-1?30*((d+"").length-1)+70:30*(d+"").length+60,u.default.drawImgCover(g,l,h,443,33,50),u.default.fillRoundRect(g,h+20,443,_+16,50,8,"#FFFFFF"),g.font="bold 30px"+f,g.setFontSize(30),g.setFillStyle("#FF3B53"),g.fillText(c,h+20,481)),g.draw(!1,(function(){e.canvasToTempFilePath({width:a.cvsW,height:a.cvsH,canvasId:"goodInfoShareCanva",success:function(o){e.hideLoading(),console.log("海报制作成功",o),a.goodInfoShareImageUrl=o.tempFilePath,t(a.goodInfoShareImageUrl)},fail:function(o){e.hideLoading(),console.log("海报制作失败：",o),a.goodInfoShareImageUrl="",t(a.goodInfoShareImageUrl)}},a)}),500)):(e.hideLoading(),console.log("海报制作失败：配图信息返回失败"),a.goodInfoShareImageUrl="",t(a.goodInfoShareImageUrl));case 4:case"end":return i.stop()}}),i)})))()},changeShowShopList:function(e){1==e?(this.popupShopListVisible=!0,this.$refs.popupShopList.open("bottom")):this.$refs.popupShopList.close()},getMallConf:function(){var o=this;this.Tnci.getMallConf(!0).then((function(t){o.mall_conf=t,o.mallRebateMainSwicth=e.getStorageSync("mall_rebate_main_swicth")||!1,t.conf_info.switch_info&&t.conf_info.switch_info.open_location&&o.getLocation()}))},getAuthInfo:function(){e.getStorageSync("login_id")?this.has_phone=!0:this.has_phone=!1,e.getStorageSync("privacy")?this.has_privacy=!0:this.has_privacy=!1},prepareShareInfo:function(){var e=this;return(0,a.default)(s.default.mark((function o(){var t;return s.default.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(e.shareInfo.goodsImgBase64){o.next=9;break}return(t=e.ginfo.pic_id_url?e.ginfo.pic_id_url:e.ginfo.pic_list&&e.ginfo.pic_list.length>0?e.ginfo.pic_list[0]:"")&&e.Tnci.ajax.post("/Mall/Index/getDownSharePica.php",{pic_url:t}).then((function(o){e.shareInfo.goodsImgBase64=o.data.data})),o.next=5,u.default.getImageInfo("https://tncifilev1.sjdzp.com/jumpa/P/32c60ThRBTECwzwu2Wd0");case 5:return e.shareInfo.btnBg=o.sent,o.next=8,u.default.getImageInfo("https://tncifilev1.sjdzp.com/jumpa/P/32c61mJbADECw0OX6J3R");case 8:e.shareInfo.discountBg=o.sent;case 9:case"end":return o.stop()}}),o)})))()},getGinfo:function(){var e=this;this.Tnci.ajax.get("/Mall/Goods/infoa.php",{goods_id:this.goods_id}).then((function(o){e.ginfo=e.parseGinfo(o.data.data),o.data.data.report_list&&Array.isArray(o.data.data.report_list)&&o.data.data.report_list.length>0&&(e.reportList=o.data.data.report_list),e.reportList.map((function(o,t){var n=o.file_list.filter((function(e){return 1==e.type})).length>0?o.file_list.filter((function(e){return 1==e.type}))[0].url:"";e.previewReportList.length<6&&e.previewReportList.push({backgroundURL:n}),e.has_more=e.previewReportList.length<e.reportList.length;var i=e.tagList.filter((function(e){return e.value==o.check_result}))[0].name,s="",a="";t%3==0?(s="rgb(228,212,255)",a="rgb(143,76,253)"):t%2==1?(s="rgb(255,212,212)",a="rgb(253,20,20)"):(s="rgb(215,241,210)",a="rgb(54,189,28)"),e.tagReportList.some((function(e){return e.name==i}))||e.tagReportList.push({name:i,background:s,color:a})})),e.bzfw_list[0].show=Boolean(4&Number(e.ginfo.open_flags2)),e.bzfw_list[1].show=Boolean(8&Number(e.ginfo.open_flags2)),e.bzfw_list[2].show=Boolean(16&Number(e.ginfo.open_flags2)),e.point_show=e.bzfw_list.filter((function(e){return e.show})).length>1,e.getPageHeight(),e.getCouponList();var t=(e.ginfo.suggest_price_min/1e3/(e.ginfo.market_price_min/1e3)).toFixed(2);e.discount=t<1?(10*t).toFixed(1):0;var n=e.Tnci.getFormatDate(e.ginfo.used_end_time,"Y/m/d H:i:s");if(new Date(n)<=new Date&&5!=e.ginfo.goods_type&&(e.is_use_time=!0),e.ginfo.rebate_list&&Array.isArray(e.ginfo.rebate_list)){var i=[];e.ginfo.rebate_list.forEach((function(o){var t=e.ginfo.spec_sku_list.find((function(e){return e.spec_sku_id==o.spec_sku_id}));o.sku_name=t?t.sku_txt_list.split(",").map((function(e){return e.split("||")[1]})).join("/"):"",o.show_fixed=e.uinfo.level&&1==e.uinfo.level?o.vip_fixed||0:o.fixed||0,o.show_scale=e.uinfo.level&&1==e.uinfo.level?o.vip_scale||0:o.scale||0,o.sku_show=Boolean(Number(o.show_fixed)>0||Number(o.show_scale)>0),i.push({num:(e.uinfo.level&&1==e.uinfo.level?o.rebate_vip_money||0:o.rebate_money||0)/1e3})})),i=i.filter((function(e){return e.num>0})),e.ginfo.rebate_type=e.ginfo.rebate_list[0].rebate_type;var s=i.reduce((function(e,o){return Math.max(e,o.num)}),-1/0),a=i.reduce((function(e,o){return Math.min(e,o.num)}),1/0),r=a===s?"".concat(a.toFixed(2)):"".concat(a.toFixed(2),"-").concat(s.toFixed(2));e.commission=r,e.commission_show=Boolean(!!r&&"0.00"!=r)}if(e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time||e.ginfo.sold_begin_daytime>0&&e.nowHi<e.ginfo.sold_begin_daytime||e.ginfo.sold_end_daytime>0&&e.nowHi>e.ginfo.sold_end_daytime?e.is_sold_time=!0:e.is_sold_time=!1,e.ginfo.sold_begin_time>0&&e.nowTime>e.ginfo.sold_begin_time&&e.ginfo.sold_end_time>0&&e.nowTime<e.ginfo.sold_end_time&&1==e.ginfo.status?(e.showQiangGou=!0,"mp-toutiao"==e.system?setTimeout((function(){e.$refs.countdown&&e.$refs.countdown.open()}),2e3):e.$nextTick((function(){setTimeout((function(){e.$refs.countdown&&e.$refs.countdown.open()}),100)}))):e.onTimeDownEndQiangGou(),5==e.ginfo.goods_type&&(e.getCartNum(),"addCart"==e.loginAutoBackPageType&&setTimeout((function(){e.addCart(),e.loginAutoBackPageType=""}),100)),2==e.ginfo.goods_type&&e.ginfo.room_id&&e.ginfo.room_list.length>0){e.roomInfo=e.ginfo.room_list.find((function(o){return o.room_id==e.ginfo.room_id})),Array.isArray(e.roomInfo.bed_list)||(e.roomInfo.bed_list=[],e.roomInfo.bed_type_v&&e.roomInfo.bed_list.push({bed_type_n:e.roomInfo.bed_type_n,bed_spec:"",bed_num:""}));var u=e.roomInfo.fuwu_v.split(","),l=e.roomInfo.fuwu_n.split(",");e.Tnci.each(u,(function(o,t){1==t||2==t?(e.roomInfo.win=String(t),e.roomInfo.winName=l[o]||""):4==t||8==t||16==t?(e.roomInfo.bed=String(t),e.roomInfo.bedName=l[o]||""):32!=t&&64!=t&&128!=t&&256!=t&&512!=t||(e.roomInfo.net=String(t),e.roomInfo.netName=l[o]||"")}));for(var f=[],g=1;g<6;g++){var d="peitao_flags"+g;e.roomInfo[d+"_n"]&&f.push({code:d,peitaos:e.roomInfo[d+"_n"].split(",")})}e.roomInfo.peitaoList=f}else e.roomInfo="";e.isGroupBuy&&(e.$nextTick((function(){setTimeout((function(){e.$refs.countdownGroup&&e.$refs.countdownGroup.open(),e.$refs.countdownGroupStart&&e.$refs.countdownGroupStart.open()}),100)})),e.$nextTick((function(){setTimeout((function(){e.$refs.index&&e.$refs.index.open()}),100)})))}))},parseGinfo:function(e){e.content=this.parseGinfoContent(e.content),(e=this.parseGinfoRefund(e)).contact_card_types=[];var o=e.contact_card_type_v?e.contact_card_type_v.split(","):[],t=e.contact_card_type_n?e.contact_card_type_n.split(","):[];this.Tnci.each(t,(function(t,n){e.contact_card_types.push({value:o[t],text:n})})),this.info.contact_card_type=o[0]||"",e.card_types=[];var n=e.card_type_v?e.card_type_v.split(","):[],i=e.card_type_n?e.card_type_n.split(","):[];this.Tnci.each(i,(function(o,t){e.card_types.push({value:n[o],text:t})})),8&e.open_flags&&this.Tnci.each(e.spec_list,(function(e,o){o.val_lists=o.val_list.split(",").map((function(e){return{text:e,value:e,disable:!1}})),o.val=o.val_lists[0].text})),e.show_shouhuo_type=!1,e.shouhuo_type="kuaidi",32&e.open_flags&&(768&e.open_flags?e.show_shouhuo_type=!0:(e.show_shouhuo_type=!1,512&e.open_flags&&(e.shouhuo_type="ziti")));var s=Number(e.num_sold);e.pro_sold=s>0?s>1e4?Math.round(s/1e3)/10+"w":s:"";var a=Number(e.num_total);if(e.pro_num=a>999?"充足":a,e.shop_list.length>0){e.shop_list.forEach((function(e){var o=e.city_txt;(o.includes("直辖")||o.includes("市辖"))&&(o=e.prov_txt,e.city_txt=""),e.area_info=o,e.prov_txt==e.city_txt&&(e.prov_txt=""),e.city_txt==e.area_txt&&(e.city_txt=""),e.address.includes(e.prov_txt)&&(e.prov_txt=""),e.address.includes(e.city_txt)&&(e.city_txt=""),e.address.includes(e.area_txt)&&(e.area_txt="")})),e.area_info=e.shop_list[0].area_info.replace("市","").replace("省","").replace("区","");var r=e.shop_list[0].area_txt;(r.includes("直辖")||r.includes("市辖"))&&(r=""),r.includes("族自治县")&&(r=r.slice(0,2)),r.length>2&&(r=r.replace("区","")),r.length>2&&(r=r.replace("市","")),r.length>2&&(r=r.replace("县","")),e.area_info==r&&(r=""),r&&(r=" · "+r),e.area3=r}else e.area_info="";e.suggest_price_min=e.price_info.suggest_price,e.suggest_price_max=e.price_info.suggest_price,e.market_price_min=e.price_info.market_price,e.market_price_max=e.price_info.market_price,e.spec_sku_list&&e.spec_sku_list.length>0&&e.spec_sku_list.map((function(o){Number(e.suggest_price_min)>Number(o.suggest_price)&&(e.suggest_price_min=o.suggest_price),Number(e.suggest_price_max)<Number(o.suggest_price)&&(e.suggest_price_max=o.suggest_price),Number(e.market_price_min)>Number(o.market_price)&&(e.market_price_min=o.market_price),Number(e.market_price_max)<Number(o.market_price)&&(e.market_price_max=o.market_price)})),e.num_sold=parseInt(e.num_sold);var u=["1","4","5","8","9"];e.buy_reading=e.buy_txt_list.filter((function(e){return u.includes(e.type)&&e.content}));var l=e.buy_txt_list.filter((function(e){return"13"===e.type}));return l&&l.length>0&&(e.salePoint=l[0].content.split(";")),e.project_list=(e.other_list||[]).filter((function(e){return 2==e.type})),this.parseGinfoDisableDays(e),e},parseGinfoDisableDays:function(e){var o=this;if(e.disable_week_days=0,e.disable_days=[],e.disable_week_n="",e.disable_use_txt_id_n){var t=JSON.parse(e.disable_use_txt_id_n);if(e.disable_week_days=t.disable_week_days||0,e.disable_week_days>0){var n=[];[{code:1,name:"每周一"},{code:2,name:"每周二"},{code:4,name:"每周三"},{code:8,name:"每周四"},{code:16,name:"每周五"},{code:32,name:"每周六"},{code:64,name:"每周日"}].map((function(o){e.disable_week_days&o.code&&n.push(o.name)})),e.disable_week_n=n.join("、")}var i=t.disable_days&&t.disable_days.length>0?t.disable_days.map((function(e){return o.Tnci.getFormatDate(e,"Y-m-d")})):[],s=[];if(i.length>0)JSON.parse(JSON.stringify(this.Tnci.festival_list)).map((function(e){e.date.filter((function(e){return i.indexOf(e)>=0})).length==e.date.length&&(s.push(e.name),i=i.filter((function(o){return e.date.indexOf(o)<0})))}));for(var a=[],r=0,u=0;u<i.length;u++)if(0==u)a[0]=[i[0]];else{var l=new Date(i[u]),f=new Date(i[u-1]);1==Math.round(Math.abs((l-f)/864e5))?a[r].push(i[u]):a[++r]=[i[u]]}var g=a.map((function(e){return 1==e.length?o.Tnci.getFormatDate(e[0],"Y年m月d日"):o.Tnci.getFormatDate(e[0],"Y年m月d日")+"-"+o.Tnci.getFormatDate(e[e.length-1],"Y年m月d日")}));i=s.concat(g),e.disable_days=i}return e},parseGinfoRefund:function(e){var o=[],t=JSON.parse(JSON.stringify(e.refund_list)),n=e.refund_list.find((function(e){return 1==e.refund_type})),i=e.refund_list.find((function(e){return 1!=e.refund_type&&99==e.time_type}));return n?(e.is_refund=!1,this.main_refund_info.ban_refund=!0):(e.is_refund=!0,this.main_refund_info.ban_refund=!1),this.main_refund_info.can_refund=!!i,t.length>0&&(t.sort((function(e,o){if("1"==e.time_type){if("1"==o.time_type)return e.time<1440&&o.time<1440?e.time-o.time:o.time-e.time;if("2"==o.time_type)return-1}if("2"==e.time_type){if("1"==o.time_type)return 1;if("2"==o.time_type)return e.time-o.time}})),t.unshift(t.splice(t.length-1,1)[0]),t.map((function(e,o){"99"==e.time_type&&t.unshift(t.splice(o,1)[0])})),t.forEach((function(e,t){var n,i=parseInt(Number(e.time)/1440),s=Number(e.time-1440*i);n=0==s?"23:59":(Math.floor(s/60).toString().length<2?"0"+Math.floor(s/60).toString():Math.floor(s/60).toString())+":"+((s%60).toString().length<2?"0"+(s%60).toString():(s%60).toString()),e.refund_day=i,e.refund_time=n,0==t&&("1"==e.refund_type?o.push("不可退"):"1"!==e.refund_type&&"99"==e.time_type?o.push("随时退"):o.push("条件退"))}))),e.refund_list=t,e.refund_info_list=o,e},parseGinfoContent:function(e){return"<p><br></p>"==e&&(e=""),e=(e=(e=(e=(e=(e=e.replace(/\s+class="[^"]*"/g,"")).replaceAll("<img",'<img class="content-img" referrerPolicy="no-referrer" style="max-width: 100% !important;height: auto !important;vertical-align: top !important;"')).replaceAll("<table",'<table class="table"')).replaceAll("<th",'<th class="th"')).replaceAll("<td",'<td class="td"')).replaceAll("<tr",'<tr class="tr"')},getLocation:function(){var o=this;setTimeout((function(){var t=o;e.getLocation({type:"wgs84",success:function(e){t.user.longitude=e.longitude,t.user.latitude=e.latitude}})}),800)},addPhone:function(o){var t=o.phone.split(";").filter((function(e){return!!e}));if(this.ginfo.phone){var n=this.ginfo.phone.split(";").filter((function(e){return!!e}));n.length>0&&(t=n)}t.length<=1?e.makePhoneCall({phoneNumber:t[0]}):e.showActionSheet({itemList:t,success:function(o){e.makePhoneCall({phoneNumber:t[o.tapIndex]})}})},mapClick:function(o){e.openLocation({latitude:o.lat/1e6,longitude:o.lng/1e6,name:o.name,address:o.address})},show_popup:function(e){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bottom";this[e+"Visible"]=!0,this.$refs[e].open(o)},close_popup:function(e){this.$refs[e].close()},picChange:function(e){this.picCurrent=e.detail.current},addCart:function(){if(!this.has_privacy&&"mp-weixin"==this.system)return this.privacyData={type:"cart"},this.privacyShow=!0;if(!this.has_phone)return this.bindPhone("","addCart");if(this.ginfo.spec_list&&this.ginfo.spec_list.length>0)this.specShow=!0;else{var o=e.getStorageSync("cart_list")||[],t={cart_id:(new Date).getTime().toString(),good_id_:this.ginfo.goods_id_,name:this.ginfo.name,pic_list:this.ginfo.pic_list,suggest_price:this.ginfo.suggest_price_min,num_total:1,wuliu_price:this.ginfo.wuliu_price,flags:this.ginfo.open_flags,max_num:Number(this.ginfo.max_num),nees_card:Boolean(4&this.ginfo.needs)};if(o.some((function(e){return e.good_id_===t.good_id_}))){var n=o.findIndex((function(e){return e.good_id_===t.good_id_}));o[n].num_total++}else o.push(t);e.setStorageSync("cart_list",o),e.showToast({title:"添加成功",type:"success"}),this.getCartNum()}},getCartNum:function(){var o=e.getStorageSync("cart_list")||[];this.cartNum=o.length},pageBack:function(){if(getCurrentPages().length>1)e.navigateBack({delta:1});else{var o=this.Tnci.getExtConf().home_page||"/pages/page/showa";e.reLaunch({url:o})}},pageTop:function(){this.topShow=!1,e.pageScrollTo({scrollTop:0,duration:500})},goCart:function(){if(!this.has_phone)return this.bindPhone("/pages/cart/lista");e.reLaunch({url:"/pages/cart/lista"})},goto:function(o){var t="";if(1==this.level?t="index"==o?"/pages/page/showa":"/pages/user/indexa":3==this.level&&(t="index"==o?"/pages/v3/index/indexa":"/pages/user/indexa?v=3"),!this.has_phone&&"index"!=o)return this.bindPhone(t);e.reLaunch({url:t})},buy:function(){var o=this;if(1===this.mall_conf.weixin_service&&this.mall_conf.conf_info.switch_info.orders_need_wx){if(2===this.followWechatAccount){var t=this.Tnci.getNowUrl();return e.setStorageSync("loginAutoBackPage",encodeURIComponent(t)),this.Tnci.member.loginAuto((function(e){o.Tnci.afterLoginBackPage()})),!1}if(3===this.followWechatAccount)return this.getfollowWechatQrcode(),!1}var n="/pages/goods/buya?goods_id=".concat(this.ginfo.goods_id_,"&v=").concat(this.level);return this.dy_goods_id&&(n+="&dy_goods_id=".concat(this.dy_goods_id)),this.has_privacy||"mp-weixin"!=this.system?this.has_phone?void this.getCloseMall(1,(function(){o.Tnci.goto(n)})):this.bindPhone(n):(this.privacyData={type:"buy"},this.privacyShow=!0)},buyGroup:function(){var o=this;if(!(1e3*Number(this.ruleGroupInfo.start_time)>(new Date).getTime())){var t="/pages/goods/buya?goods_id=".concat(this.ginfo.goods_id_,"&v=").concat(this.level,"&create_pt=1");return this.dy_goods_id&&(t+="&dy_goods_id=".concat(this.dy_goods_id)),this.has_privacy||"mp-weixin"!=this.system?this.has_phone?void this.getCloseMall(1,(function(){o.Tnci.goto(t)})):this.bindPhone(t):(this.privacyData={type:"buy"},this.privacyShow=!0)}e.showToast({icon:"none",title:"活动未开始"})},getPhoneNumber:function(o,t){var n=this;o.detail.code||o.detail.encryptedData&&o.detail.iv?(this.miniGetPhoneNumberDisabled=!0,setTimeout((function(){n.miniGetPhoneNumberDisabled=!1}),6e3),this.Tnci.member.loginAuto((function(i){n.Tnci.member.getPhone(o.detail,(function(o){n.getAuthInfo(),"addcart"==t||"share"==t?(n.pageRefresh(),e.showToast({icon:"none",title:"授权成功，请重新操作"})):"buy"==t?n.buy():"card"==t?n.goCart():n.goto(t)}))}))):this.Tnci.miniGetPhoneNumberFail(o)},bindPhone:function(){var o=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";e.setStorageSync("loginAutoBackPageType",n),this.isLock||(this.isLock=!0,setTimeout((function(){o.isLock=!1}),2e3),t||(t=this.Tnci.getNowUrl()),e.setStorageSync("loginAutoBackPage",encodeURIComponent(t)),this.Tnci.member.loginAuto((function(e){o.Tnci.afterLoginBackPage()}),!0,this.scene))},privacyConfirm:function(o){e.setStorageSync("privacy","1"),this.getAuthInfo(),"user"==o.type?this.goto("user"):"cart"==o.type?this.addCart():"buy"==o.type?this.buy():"share"==o.type&&e.showToast({icon:"none",title:"请重新操作分享"})},pageRefresh:function(){var e=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.loginAutoBackPageType=o,this.errShow=!1,this.is_share=!1,this.nowTime=parseInt((new Date).getTime()/1e3),this.nowHi=this.Tnci.getFormatDate(new Date,"Hi"),this.getAuthInfo(),this.Tnci.member.getInfo((function(o){e.uinfo=o||null,e.getGinfo()}),!0),this.getMallConf(),this.getFollowInfo(),this.getFlashRuleInfo(this.goods_id)},openShare:function(){if(1154==this.scene)return this.Tnci.goto("/pages/page/showa");this.$refs.tnciShare.openShare()},initView:function(e){var o=this;this.goods_id=e,this.Tnci.member.getInfo((function(e){o.uinfo=e||null,o.getGinfo()}),!0),this.getMallConf(),this.getAuthInfo(),this.getFlashRuleInfo(e),this.getFollowInfo()},getCouponList:function(){var o=this,t=e.getStorageSync("login_id")||"";this.mall_conf.show_coupon_open&&this.mall_conf.show_coupon_open>0&&t?this.Tnci.ajax.get("/Mall/User/Coupon/centera.php",{page:1,limit:99,staus:"1",time_type:"1",goods_id:this.goods_id}).then((function(e){var t=[],n=e.data.data.filter((function(e){return e.if_get}));n.findIndex((function(e){return Boolean(1&e.flags)}))>=0&&t.push("新人专享"),n.map((function(e){var o="";Number(e.full_val)>0&&("1"==e.type?o+="满"+Number((e.full_val/1e3).toFixed(2))+"元":o+="满"+e.full_val+"件"),o+="减"+Number((e.money/1e3).toFixed(2))+"元",t.push(o)})),o.couponTag=t})):this.couponTag=[]},handleContact:function(){},getPageHeight:function(){var o=this,t=this;t.app_bottom,setTimeout((function(){e.getSystemInfo({success:function(o){var n=o.windowHeight;e.createSelectorQuery().select(".page-content").boundingClientRect((function(e){e.height<n?t.foot_fixed=!0:t.foot_fixed=!1})).exec()}}),setTimeout((function(){e.createSelectorQuery().select(".content-box").boundingClientRect((function(e){console.log("元素的高度",e),e&&e.height>900?o.showGinfoHtmlReadBtn=!0:o.showGinfoHtmlReadBtn=!1})).exec()}),500)}),500)},onTimeDownEndQiangGou:function(){var e=this;this.$refs.countdown&&this.$refs.countdown.close(),setTimeout((function(){e.showQiangGou=!1}),50)},onTimeDownEndGroup:function(){var e=this;this.$refs.countdownGroup&&this.$refs.countdownGroup.close(),setTimeout((function(){e.isGroupBuy=!1}),50)},onTimeDownStartGroup:function(){var e=this;this.$refs.countdownGroupStart&&this.$refs.countdownGroupStart.close(),this.showEndTime=!0,this.$nextTick((function(){setTimeout((function(){e.$refs.countdownGroup&&e.$refs.countdownGroup.open()}),100)}))},onTimeDownEndFlash:function(){var e=this;this.$refs.countdownFlashEnd&&this.$refs.countdownFlashEnd.close(),setTimeout((function(){e.flashRuleInfo={}}),100)},onTimeDownStartFlash:function(){var e=this;this.$refs.countdownFlashStart&&this.$refs.countdownFlashStart.close(),this.showFlashEndTime=!0,this.$nextTick((function(){setTimeout((function(){e.$refs.countdownFlashEnd&&e.$refs.countdownFlashEnd.open()}),100)}))},joinGroup:function(e){var o="/pages/group/infoa?pt_id=".concat(e.pt_id_);this.Tnci.goto(o)},viewAllGroup:function(){this.$refs.groupList.open("bottom")},getRuleList:function(e){var o=this;this.Tnci.ajax.get("/Mall/Pt/ptRuleInfoa.php",{goods_id:e}).then((function(e){e.data.ok&&(console.log("规则信息==",e.data.data),o.ruleGroupInfo=e.data.data,o.Tnci.ajax.get("/Mall/Pt/listProcessPta.php",{rule_id:o.ruleGroupInfo.rule_id_}).then((function(e){e.data.ok&&(o.groupList=e.data.data,console.log("拼团列表信息==",e.data.data))})))}))},timeRemaining:function(e){var o=e.begin_pt_time,t=this.ruleGroupInfo.valid_time;return Number(o)+Number(t)},getFollowInfo:function(){var e=this;this.Tnci.ajax.post("/Mall/Index/getCheckSubscribea.php").then((function(o){console.log("是否关注公众号",o),e.followWechatAccount=o.data.data.err_type}))},getfollowWechatQrcode:function(){var e=this;this.Tnci.ajax.post("/Mall/Index/getSubscribeQrcodea.php").then((function(o){o.data.ok&&(e.followQrcode=o.data.data.qrcode_url,e.$refs.popupQrcode.open())}))},gotoCancel:function(){this.$refs.popupQrcode.close(),this.pageRefresh()},gotoConfirm:function(){this.$refs.popupQrcode.close(),this.pageRefresh()},getFlashRuleInfo:function(e){var o=this;this.Tnci.ajax.get("/Mall/Flash/flashRuleInfoa.php",{goods_id:e}).then((function(e){o.flashRuleInfo=e.data.data,console.log("this.flashRuleInfo==",o.flashRuleInfo),o.flashRuleInfo&&o.flashRuleInfo.rule_id&&o.$nextTick((function(){setTimeout((function(){o.$refs.countdownFlashEnd&&o.$refs.countdownFlashEnd.open(),o.$refs.countdownFlashStart&&o.$refs.countdownFlashStart.open()}),200)}))}))}},onShow:function(){var o=this;this.is_share&&(this.is_share=!1),this.isbind&&(this.pageRefresh(),e.showToast({icon:"none",title:"授权成功，请重新操作"}));var t=n.getLaunchOptionsSync();this.scene=t.scene,this.$nextTick((function(){setTimeout((function(){o.$refs.popupQrcode.close()}),100)}))},onLoad:function(o){var t=this;o.v&&(this.level=o.v),this.loginAutoBackPageType=e.getStorageSync("loginAutoBackPageType")||"",this.loginAutoBackPageType&&e.removeStorageSync("loginAutoBackPageType");var n=this.Tnci.getQuery("goods_id")||"";if(this.dy_goods_id=this.Tnci.getQuery("dy_goods_id")||"",this.isGroupBuy=o.isGroupBuy,this.isGroupBuy&&this.getRuleList(n),o.scene){var i=this.Tnci.sceneToArr(o.scene);i.goods_id&&(n=i.goods_id,this.initView(n)),i.g&&this.Tnci.ajax.get("/Mall/Index/getQrcodeQuerya.php",i).then((function(o){n=o.data.data.g_,o.data.data.m_&&(e.setStorageSync("s_id",o.data.data.m_),setTimeout((function(){t.Tnci.member.bindMemberHigher()}),1e3)),t.initView(n)})).catch((function(e){}))}else this.initView(n)},onUnload:function(){this.$refs.countdown&&this.$refs.countdown.close(),this.$refs.countdownGroup&&this.$refs.countdownGroup.close(),this.$refs.countdownGroupStart&&this.$refs.countdownGroupStart.close(),this.$refs.countdownFlashEnd&&this.$refs.countdownFlashEnd.close(),this.$refs.countdownFlashStart&&this.$refs.countdownFlashStart.close()},mounted:function(){this.app_bottom=l.globalData.bottom+10,this.app_width=l.globalData.width||390,this.bound_top=l.globalData.bound_top,this.bound_height=l.globalData.bound_height}};o.default=f}).call(this,t(2).default,t(1).default)},188:function(e,o,t){t.r(o);var n=t(189),i=t.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){t.d(o,e,(function(){return n[e]}))}(s);o.default=i.a},189:function(e,o,t){},190:function(e,o,t){t.r(o);var n=t(191),i=t.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){t.d(o,e,(function(){return n[e]}))}(s);o.default=i.a},191:function(e,o,t){},192:function(e,o,t){t.r(o);var n=t(193),i=t.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){t.d(o,e,(function(){return n[e]}))}(s);o.default=i.a},193:function(e,o,t){}},[[181,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/goods/infoa.js");
 		__wxRoute = 'pages/goods/buya';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/buya.js';	define("pages/goods/buya.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Objectentries"),require("../../@babel/runtime/helpers/Arrayincludes"),require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/buya"],{194:function(e,t,i){(function(e,t){var o=i(4);i(26),o(i(25));var n=o(i(195));e.__webpack_require_UNI_MP_PLUGIN__=i,t(n.default)}).call(this,i(1).default,i(2).createPage)},195:function(e,t,i){i.r(t);var o=i(196),n=i(198);for(var s in n)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return n[e]}))}(s);i(201),i(203);var a=i(32),r=Object(a.default)(n.default,o.render,o.staticRenderFns,!1,null,null,null,!1,o.components,void 0);r.options.__file="pages/goods/buya.vue",t.default=r.exports},196:function(e,t,i){i.r(t);var o=i(197);i.d(t,"render",(function(){return o.render})),i.d(t,"staticRenderFns",(function(){return o.staticRenderFns})),i.d(t,"recyclableRender",(function(){return o.recyclableRender})),i.d(t,"components",(function(){return o.components}))},197:function(e,t,i){var o;i.r(t),i.d(t,"render",(function(){return n})),i.d(t,"staticRenderFns",(function(){return a})),i.d(t,"recyclableRender",(function(){return s})),i.d(t,"components",(function(){return o}));try{o={uniIcons:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(i.bind(null,976))},uniRow:function(){return i.e("uni_modules/uni-row/components/uni-row/uni-row").then(i.bind(null,962))},uniCol:function(){return i.e("uni_modules/uni-row/components/uni-col/uni-col").then(i.bind(null,969))},uniForms:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-forms/components/uni-forms/uni-forms")]).then(i.bind(null,1003))},uniFormsItem:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-forms/components/uni-forms-item/uni-forms-item")]).then(i.bind(null,1016))},uniEasyinput:function(){return i.e("uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput").then(i.bind(null,1037))},uniDataSelect:function(){return i.e("uni_modules/uni-data-select/components/uni-data-select/uni-data-select").then(i.bind(null,1137))},uniPopup:function(){return i.e("uni_modules/uni-popup/components/uni-popup/uni-popup").then(i.bind(null,984))},uniPopupDialog:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog")]).then(i.bind(null,991))},tnciError:function(){return i.e("components/tnci-error/tnci-error").then(i.bind(null,868))},tnciImgSign:function(){return i.e("components/tnci-img-sign/tnci-img-sign").then(i.bind(null,1144))},tnciPrivacy:function(){return i.e("components/tnci-privacy/tnci-privacy").then(i.bind(null,1044))}}}catch(e){if(-1===e.message.indexOf("Cannot find module")||-1===e.message.indexOf(".vue"))throw e;console.error(e.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var n=function(){var e=this,t=(e.$createElement,e._self._c,5==e.ginfo.goods_type&&2==e.is_type&&e.wuliuItem.name?e.Tnci.strEncry(e.wuliuItem.mobile||"",1):null),i=5==e.ginfo.goods_type&&4&e.ginfo.ginfoMerge.needs&&e.contact.name&&e.contact.card?e.Tnci.strEncry(e.contact.card,2):null,o=5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type||1&e.ginfo.tag_flags&&5!=e.ginfo.goods_type||2&e.ginfo.tag_flags&&5!=e.ginfo.goods_type||e.buy_reading_list.length>0,n=o&&5!=e.ginfo.goods_type&&4&e.ginfo.tag_flags&&e.ginfo.used_week>0&&e.ginfo.disable_week_days<127&&6!=e.ginfo.goods_type&&12!=e.ginfo.goods_type&&!e.existDisableFestival&&96!=e.ginfo.disable_week_days&&31!=e.ginfo.disable_week_days?0==e.ginfo.disable_week_days&&0==e.ginfo.disable_days.length:null,s=o?5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type||1&e.ginfo.tag_flags&&5!=e.ginfo.goods_type||2&e.ginfo.tag_flags&&5!=e.ginfo.goods_type||e.buy_reading_list.length>0:null,a=5==e.ginfo.goods_type?(e.moinfo.money_info.sold_price/1e3).toFixed(2):null,r=6==e.ginfo.goods_type?e.ginfo.rgoods_num>0&&e.bixuanList.length>0&&e.ginfo.rgoods_num!=e.bixuanList.length:null,l=6==e.ginfo.goods_type?e.bixuanList.length:null,c=6==e.ginfo.goods_type?e.bixuanList.length:null,d=6==e.ginfo.goods_type&&c>e.bixuanLimit&&!e.bixuanShow?e.bixuanList.length:null,u=6==e.ginfo.goods_type?e.bixuanList.length:null,_=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.rgoods_ids.length:null,g=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.bixuanList.length:null,f=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.bixuanList.length:null,h=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.ginfo.goods_list.length:null,m=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.bixuanList.length:null,p=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.bixuanList.length:null,y=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.__map(e.zixuanList,(function(t,i){return{$orig:e.__get_orig(t),g17:i<3||e.zixuanShow?e.rgoods_ids.includes(t.goods_id_):null}})):null,b=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0?e.zixuanList.length:null,v=6==e.ginfo.goods_type&&e.ginfo.rgoods_num-u>0&&b>3&&!e.zixuanShow?e.zixuanList.length:null,k=e.ginfo.isDamo&&1==e.ginfo.isDamo?e.time_list.length:null,w=8==e.ginfo.goods_type&&65536&e.ginfo.open_flags?e.ginfo.spec_list.length>0&&8==e.ginfo.goods_type&&65536&e.ginfo.open_flags:null,F=8==e.ginfo.goods_type&&65536&e.ginfo.open_flags&&w?e.seatCheckedList.length:null,C=8==e.ginfo.goods_type&&65536&e.ginfo.open_flags&&w&&F>0?e.seatCheckedList.length:null,x=8==e.ginfo.goods_type&&65536&e.ginfo.open_flags&&w?e.seatCheckedList.length:null,M=8==e.ginfo.goods_type&&65536&e.ginfo.open_flags?e.seatCheckedList.length:null,S=8==e.ginfo.goods_type&&65536&e.ginfo.open_flags&&0!==M?e.__map(e.seatCheckedList,(function(t,i){return{$orig:e.__get_orig(t),m0:e.getTicketName(t.specs),g26:(t.suggest_price/1e3).toFixed(2)}})):null,T=e.buyForm.playersNum>0&&e.hasInv?e.__map(e.buyForm.players,(function(t,i){var o=e.__get_orig(t),n=!e.is_one_player&&e.is_float_player&&(i>0||1==e.buyForm.size&&1==e.buyForm.players.length),s=!e.maskLoad&&32&e.ginfo.ginfoMerge.needs?e.ginfo.card_types.length:null;return{$orig:o,g27:n,g28:s,m1:e.maskLoad||!(32&e.ginfo.ginfoMerge.needs)||s>1?null:e.formatCardName(t.card_type),m2:!e.maskLoad&&32&e.ginfo.ginfoMerge.needs?Boolean(8&e.ginfo.ginfoMerge.needs):null,m3:!e.maskLoad&&32&e.ginfo.ginfoMerge.needs?e.formatCardName(t.card_type):null,m4:!e.maskLoad&&32&e.ginfo.ginfoMerge.needs&&t.cardError?e.formatCardName(t.card_type):null,m5:!e.maskLoad&&16&e.ginfo.ginfoMerge.needs?!Boolean(8&e.ginfo.ginfoMerge.needs)&&!Boolean(32&e.ginfo.ginfoMerge.needs):null,m6:!e.maskLoad&&512&e.ginfo.ginfoMerge.needs?Boolean(56&e.ginfo.ginfoMerge.needs):null}})):null,I=Boolean(32&e.ginfo.open_flags)&&5!=e.ginfo.goods_type&&e.hasInv,N=3463&e.ginfo.ginfoMerge.needs&&e.hasInv&&(!(5==e.ginfo.goods_type&&1287&e.ginfo.ginfoMerge.needs)||2176&e.ginfo.ginfoMerge.needs)&&!e.maskLoad&&4&e.ginfo.ginfoMerge.needs&&5!=e.ginfo.goods_type?e.ginfo.contact_card_types.length:null,L=3463&e.ginfo.ginfoMerge.needs&&e.hasInv&&(!(5==e.ginfo.goods_type&&1287&e.ginfo.ginfoMerge.needs)||2176&e.ginfo.ginfoMerge.needs)&&!e.maskLoad&&4&e.ginfo.ginfoMerge.needs&&5!=e.ginfo.goods_type&&!(N>1)?e.formatCardName(e.contact.card_type):null,P=3463&e.ginfo.ginfoMerge.needs&&e.hasInv&&(!(5==e.ginfo.goods_type&&1287&e.ginfo.ginfoMerge.needs)||2176&e.ginfo.ginfoMerge.needs)&&!e.maskLoad&&4&e.ginfo.ginfoMerge.needs&&5!=e.ginfo.goods_type?e.formatCardName(e.contact.card_type):null,E=3463&e.ginfo.ginfoMerge.needs&&e.hasInv&&(!(5==e.ginfo.goods_type&&1287&e.ginfo.ginfoMerge.needs)||2176&e.ginfo.ginfoMerge.needs)&&!e.maskLoad&&4&e.ginfo.ginfoMerge.needs&&5!=e.ginfo.goods_type&&e.contactError?e.formatCardName(e.contact.card_type):null,O=4096&e.ginfo.needs&&e.attr_list.length,z=e.mall_conf&&e.mall_conf.show_coupon_open&&e.mall_conf.show_coupon_open>0&&Number(e.moinfo.money_info.sold_price_total)>0&&!e.create_pt&&!e.pt_id,D=z?e.__map(e.couponList,(function(t,i){return{$orig:e.__get_orig(t),m12:Number((t.money/1e3).toFixed(2)),g31:e.couponList.length}})):null,A=(e.real_sold_price_total/1e3).toFixed(2),j=e.mall_conf&&e.mall_conf.show_coupon_open&&e.mall_conf.show_coupon_open>0&&!e.create_pt&&!e.pt_id?(e.coupon_money/1e3).toFixed(2):null,G=e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time?e.Tnci.getFormatDate(e.ginfo.sold_begin_time,"Y/m/d"):null,$=e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time?e.Tnci.getFormatDate(e.ginfo.sold_end_time,"Y/m/d"):null,J=e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time||!(e.ginfo.sold_begin_daytime>0&&e.nowHi<e.ginfo.sold_begin_daytime||e.ginfo.sold_end_daytime>0&&e.nowHi>e.ginfo.sold_end_daytime)?null:e.Tnci.hi2Str(e.ginfo.sold_begin_daytime),R=e.ginfo.sold_begin_time>0&&e.nowTime<e.ginfo.sold_begin_time||e.ginfo.sold_end_time>0&&e.nowTime>e.ginfo.sold_end_time||!(e.ginfo.sold_begin_daytime>0&&e.nowHi<e.ginfo.sold_begin_daytime||e.ginfo.sold_end_daytime>0&&e.nowHi>e.ginfo.sold_end_daytime)?null:e.Tnci.hi2Str(e.ginfo.sold_end_daytime),B=2!=e.ginfo.goods_type?e.seatPriceList.length:null,V=2!=e.ginfo.goods_type&&B>0?e.__map(e.seatPriceList,(function(t,i){return{$orig:e.__get_orig(t),g39:(t.price/1e3).toFixed(2)}})):null,W=2==e.ginfo.goods_type||B>0||5!=e.ginfo.goods_type?null:(e.moinfo.money_info.sold_price/1e3).toFixed(2),U=2==e.ginfo.goods_type||B>0||5==e.ginfo.goods_type?null:((e.moinfo.money_info.sold_price||0)/1e3).toFixed(2),Y=2!=e.ginfo.goods_type&&2==e.is_type&&0!=(e.moinfo.money_info.kuaidi_money||0)?(e.moinfo.money_info.kuaidi_money/1e3).toFixed(2):null,Z=2!=e.ginfo.goods_type&&0!=(e.moinfo.money_info.deposit_money||0)?(e.moinfo.money_info.deposit_money/1e3).toFixed(2):null,H=2!=e.ginfo.goods_type&&e.coupon_money>0?(e.coupon_money/1e3).toFixed(2):null,Q=2!=e.ginfo.goods_type&&0!=(e.pt_money||0)?(Number(this.pt_money||0)*this.buyForm.size/1e3).toFixed(2):null,q=2!=e.ginfo.goods_type&&0!=(e.flash_money||0)?(Number(this.flash_money||0)*this.buyForm.size/1e3).toFixed(2):null,X=2!=e.ginfo.goods_type?(e.real_sold_price_total/1e3).toFixed(2):null,K=2==e.ginfo.goods_type&&64&e.ginfo.ginfoMerge.needs?e.room_list.length:null,ee=2==e.ginfo.goods_type&&64&e.ginfo.ginfoMerge.needs?((e.room_price_total||0)/1e3).toFixed(2):null,te=2==e.ginfo.goods_type&&64&e.ginfo.ginfoMerge.needs&&e.room_show?e.__map(e.room_list,(function(t,i){return{$orig:e.__get_orig(t),g50:e.Tnci.getFormatDate(t.date,"m/d"),g51:(t.data.price/1e3).toFixed(2)}})):null,ie=2!=e.ginfo.goods_type||64&e.ginfo.ginfoMerge.needs?null:(e.moinfo.money_info.sold_price/1e3).toFixed(2),oe=2==e.ginfo.goods_type&&64&e.ginfo.ginfoMerge.needs?(e.room_price_total*e.buyForm.size/1e3).toFixed(2):null,ne=2!=e.ginfo.goods_type||64&e.ginfo.ginfoMerge.needs?null:(Number(e.moinfo.money_info.sold_price_total||0)/1e3+Number(e.moinfo.money_info.kuaidi_money||0)/1e3).toFixed(2),se=2==e.ginfo.goods_type&&e.coupon_money>0?(e.coupon_money/1e3).toFixed(2):null,ae=2==e.ginfo.goods_type&&64&e.ginfo.ginfoMerge.needs?e.room_list.length:null,re=2==e.ginfo.goods_type&&64&e.ginfo.ginfoMerge.needs?((e.room_price_total*e.buyForm.size-e.coupon_money)/1e3).toFixed(2):null,le=2!=e.ginfo.goods_type||64&e.ginfo.ginfoMerge.needs?null:(e.real_sold_price_total/1e3).toFixed(2),ce=e.currentClickGood.used_begin_time>0?e.useTimeTxt(e.currentClickGood):null,de=127!=e.currentClickGood.used_week&&e.currentClickGood.used_week_list&&e.currentClickGood.used_week_list.length>0,ue=127!=e.currentClickGood.used_week&&e.currentClickGood.used_week_list&&e.currentClickGood.used_week_list.length>0,_e=ue?e.currentClickGood.used_week_list.join("、"):null,ge=e.currentClickGood.sold_begin_time>0?e.Tnci.getFormatDate(e.currentClickGood.sold_begin_time):null,fe=e.currentClickGood.sold_begin_time>0&&e.currentClickGood.sold_end_time>0&&e.currentClickGood.sold_end_time!=e.currentClickGood.sold_begin_time?e.Tnci.getFormatDate(e.currentClickGood.sold_end_time):null,he=127!=e.currentClickGood.sold_week&&e.currentClickGood.sold_week_list&&e.currentClickGood.sold_week_list.length>0,me=127!=e.currentClickGood.sold_week&&e.currentClickGood.sold_week_list&&e.currentClickGood.sold_week_list.length>0,pe=me?e.currentClickGood.sold_week_list.join("、"):null,ye=e.currentClickGood.sold_begin_daytime>0||e.currentClickGood.sold_end_daytime>0?e.currentClickGood.sold_begin_daytime.slice(0,2):null,be=e.currentClickGood.sold_begin_daytime>0||e.currentClickGood.sold_end_daytime>0?e.currentClickGood.sold_begin_daytime.slice(2,4):null,ve=e.currentClickGood.sold_begin_daytime>0||e.currentClickGood.sold_end_daytime>0?e.currentClickGood.sold_end_daytime.slice(0,2):null,ke=e.currentClickGood.sold_begin_daytime>0||e.currentClickGood.sold_end_daytime>0?e.currentClickGood.sold_end_daytime.slice(2,4):null,we=e.currentClickGood.buy_reading_list&&e.currentClickGood.buy_reading_list.length>0,Fe=5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type?e.useTimeTxt(e.ginfo):null,Ce=5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type?e.ginfo.disable_week_days>0||e.ginfo.disable_days.length>0:null,xe=5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type&&Ce?e.ginfo.disable_week_days>0&&e.ginfo.disable_days.length>0:null,Me=5!=e.ginfo.goods_type&&12!=e.ginfo.goods_type&&Ce?e.ginfo.disable_days.join("、"):null,Se=1&e.ginfo.tag_flags&&5!=e.ginfo.goods_type&&!e.main_refund_info.ban_refund?e.__map(e.ginfo.refund_list,(function(t,i){return{$orig:e.__get_orig(t),m15:1!=t.refund_type&&(1==t.refund_type||"99"!=t.time_type)&&(t.free_fixed>0||t.free_scale>0)&&t.free_fixed>0?Number((t.free_fixed/1e3).toFixed(2)):null,m16:1!=t.refund_type&&(1==t.refund_type||"99"!=t.time_type)&&(t.free_fixed>0||t.free_scale>0)&&t.free_scale>0?Number((t.free_scale/100).toFixed(2)):null}})):null;e._isMounted||(e.e0=function(t){e.isAddressManage=!0},e.e1=function(t){return e.is_change=t},e.e2=function(t){e.bixuanShow=!e.bixuanShow},e.e3=function(t){e.zixuanShow=!e.zixuanShow},e.e4=function(t){t.stopPropagation(),e.isAddressManage=!0},e.e5=function(t){e.buy_flag=!1},e.e6=function(t){e.buy_flag=!0},e.e7=function(t){e.room_show=!e.room_show},e.e8=function(t,i){var o=arguments[arguments.length-1].currentTarget.dataset,n=o.eventParams||o["event-params"];i=n.item,e.arrive_time=i},e.e9=function(t){e.contact.arrive_time=e.arrive_time,e.arriveClose()},e.e10=function(t){e.isAddressManage=!1},e.e11=function(t){e.couponShow=!1},e.e12=function(t){e.privacyShow=!1},e.e13=function(t){e.privacyShow=!1}),e.$mp.data=Object.assign({},{$root:{g0:t,g1:i,g2:o,g3:n,g4:s,g5:a,g6:r,g7:l,g8:c,g9:d,g10:u,g11:_,g12:g,g13:f,g14:h,g15:m,g16:p,l0:y,g18:b,g19:v,g20:k,g21:w,g22:F,g23:C,g24:x,g25:M,l1:S,l2:T,m7:I,g29:N,m8:L,m9:P,m10:E,g30:O,m11:z,l3:D,g32:A,g33:j,g34:G,g35:$,g36:J,g37:R,g38:B,l4:V,g40:W,g41:U,g42:Y,g43:Z,g44:H,g45:Q,g46:q,g47:X,g48:K,g49:ee,l5:te,g52:ie,g53:oe,g54:ne,g55:se,g56:ae,g57:re,g58:le,m13:ce,g59:de,g60:ue,g61:_e,g62:ge,g63:fe,g64:he,g65:me,g66:pe,g67:ye,g68:be,g69:ve,g70:ke,g71:we,m14:Fe,g72:Ce,g73:xe,g74:Me,l6:Se}})},s=!1,a=[];n._withStripped=!0},198:function(e,t,i){i.r(t);var o=i(199),n=i.n(o);for(var s in o)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return o[e]}))}(s);t.default=n.a},199:function(e,t,i){(function(e,o){var n=i(4);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var s=n(i(34)),a=n(i(13)),r=n(i(36)),l=n(i(200));l.default.type="Mall";var c={components:{navbar:function(){i.e("components/navBar").then(function(){return resolve(i(875))}.bind(null,i)).catch(i.oe)},vvSelectArea:function(){i.e("components/vv-select-area/vv-select-area").then(function(){return resolve(i(1149))}.bind(null,i)).catch(i.oe)},playerDialog:function(){i.e("components/player-dialog/player-dialog").then(function(){return resolve(i(1156))}.bind(null,i)).catch(i.oe)},buyCalendar:function(){i.e("components/buy-calendar/buy-calendar").then(function(){return resolve(i(1163))}.bind(null,i)).catch(i.oe)},buyNumber:function(){i.e("components/buy-number/buy-number").then(function(){return resolve(i(1095))}.bind(null,i)).catch(i.oe)},addressManage:function(){i.e("components/address-manage").then(function(){return resolve(i(1072))}.bind(null,i)).catch(i.oe)},buyCoupon:function(){i.e("components/buy-coupon/buy-coupon").then(function(){return resolve(i(1170))}.bind(null,i)).catch(i.oe)}},data:function(){return{attr_list:[],attr_list_checked:[],showPhoneCountry:!1,ginfo:{price_info:{suggest_price:0},ginfoMerge:{},order_reading:{},spec_list:[],disable_days:[]},bound_top:getApp().globalData.bound_top,is_type:2,name_fixed:!0,shiwu_price:0,cityData:[],chooseZitiItem:{},zitiItem:{},wuliuItem:{country_code:86},edit_wuliu_flag:!1,buyForm:{size:1,play_time:this.Tnci.getFormatDate(new Date,"Y/m/d"),leav_time:"",players:[],playersNum:0,playersNumMin:0,remarks:"",ziti_txt_id:""},rgoods_ids:[],bginfo:null,bkey:"",players:[],contact:{name:"",mobile:"",country_code:86,card:"",card_type:"1",email:"",arrive_time:"14:00"},isContact:!1,playerShowList:[],ziti_list_array:[],editType:0,app_bottom:0,playerForm:{rela_id:0,name:"",mobile:"",card_type:"",card:"",area_num:"",address_txt_id_n:""},isAddressManage:!1,moinfo:{money_info:{}},ordersCheckMsg:"",nowTime:parseInt((new Date).getTime()/1e3),nowHi:this.Tnci.getFormatDate(new Date,"Hi"),is_shua:!1,buy_flag:!0,buy_reading:!1,buy_reading_list:[],is_downxia:!0,xiadanFlag:!1,playerShow:!1,playerIndex:0,playerHas:[],playerNeed:{},is_one_player:!1,is_float_player:!1,room_list:[],room_price_total:0,room_show:!1,playerTitle:"客人",sizeTitle:"选择数量",level:1,no_spec:!1,scence:"",has_format:!1,errType:2,errShow:!1,seatCheckedList:[],lastCheckSeatParams:"",seatFloors:"",scenic:"",changCi:"",dy_goods_id:"",uinfo:{},contactError:!1,emailError:!1,nameError:!1,mobileError:!1,nameWLError:!1,mobileWLError:!1,calendarForcedDisplay:!1,bixuanList:[],bixuanShow:!1,zixuanList:[],zixuanShow:!1,currentClickGood:"",weaks:[{code:1,name:"星期一"},{code:2,name:"星期二"},{code:4,name:"星期三"},{code:8,name:"星期四"},{code:16,name:"星期五"},{code:32,name:"星期六"},{code:64,name:"星期天"}],hasInv:!0,isBuy:!0,maskLoad:!0,popupshouhuoEditVisible:!1,mall_conf:{},g_buy_ing:!1,scrollHeight:"auto",privacyShow:!1,privacyData:{},isBuyCheck:!0,is_change:!0,old_param:"",old_time:null,time_list:[],couponShow:!1,couponInfo:null,couponList:[],readShow:!1,main_refund_info:{ban_refund:!1,can_refund:!1},arrive_time:"",arrive_time_list:["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00","次日00:00","次日01:00","次日02:00","次日03:00","次日04:00","次日05:00","次日06:00"],pay_mode:"",pay_list:[{code:"",name:"微信支付",icon:"https://tncifilev1.sjdzp.com/jumpa/P/32c61TVQUXZ3T4COrjHR"},{code:"1",name:"余额支付",icon:"https://tncifilev1.sjdzp.com/jumpa/P/32c60TBWAHZ3T4AEo2J0"}],user_phone:e.getStorageSync("user_phone")||"",create_pt:"",pt_id:"",rebateListVisible:!1,followWechatAccount:!1,followQrcode:"",chooseAlipayPlayer:[],pt_money:"0",flash_money:"0",flash_money_total:0}},onShareAppMessage:function(){var t=e.getStorageSync("login_id")||"",i=this.ginfo.name||"产品页面",o="/pages/goods/infoa?goods_id="+this.ginfo.goods_id_;return this.dy_goods_id&&(o+="&dy_goods_id="+this.dy_goods_id),t&&(o+="&s_id="+t),{title:i,path:o,imageUrl:this.ginfo.pic_id_url}},onLoad:function(e){e.v&&(this.level=e.v),e.create_pt&&(this.create_pt=e.create_pt),e.pt_id&&(this.pt_id=e.pt_id)},onShow:function(){var e=this,t=o.getLaunchOptionsSync();this.scene=t.scene,this.$nextTick((function(){setTimeout((function(){e.$refs.popupQrcode.close()}),100)}))},computed:{watchPriceParams:function(){return JSON.stringify(this.getOrdersPostData())},dayrange:function(){return 2==this.ginfo.goods_type&&0==this.ginfo.jiudian_gtype},watchSpeclist:function(){return JSON.stringify(this.ginfo.spec_list||[])},wuliuParams:function(){return JSON.stringify(this.wuliuItem)},wuliuItemAddress:function(){return Array.from(new Set([this.wuliuItem.prov_txt,this.wuliuItem.city_txt,this.wuliuItem.area_txt,this.wuliuItem.address_txt_id_n])).join("")},real_sold_price_total:function(){var e=this.moinfo.money_info;return Number(e.sold_price_total||0)+Number(e.kuaidi_money||0)+Number(e.deposit_money||0)-this.coupon_money-Number(this.pt_money||0)*this.buyForm.size-this.flash_money_total},coupon_money:function(){var e=0;return this.couponList.map((function(t){e+=Number(t.money)})),e>this.moinfo.money_info.sold_price_total&&(e=this.moinfo.money_info.sold_price_total),e},bixuanLimit:function(){return this.ginfo.rgoods_num>0&&this.ginfo.rgoods_num!=this.bixuanList.length?1:3},seatPriceList:function(){return this.getSeatPrice()},existDisableFestival:function(){if(7==this.ginfo.disable_days.length&&!this.ginfo.disable_days.find((function(e){return/\d/.test(e)})))return!0;return!1},placeholderMark:function(){return 128&this.ginfo.ginfoMerge.needs?"备注信息（必填）":"备注信息（选填）"}},watch:{watchPriceParams:function(){var e=this;if(!this.no_spec&&(this.ordersCheck(),5==this.ginfo.goods_type)){var t=JSON.parse(this.watchPriceParams);this.ginfo.spec_sku_list?this.ginfo.spec_sku_list.filter((function(i){t.sku_txt_list==i.sku_txt_list&&(e.shiwu_price=i.suggest_price*e.buyForm.size)})):this.shiwu_price=this.ginfo.price_info.suggest_price*this.buyForm.size}},watchSpeclist:function(e){var t=JSON.parse(e);if(t.length>0){this.changCi=t[0].val;var i=t.find((function(e){return"票种"==e.name}));this.scenic=this.has_format&&i?i.val:""}},rgoods_ids:function(){this.ginfo.ginfoMerge=this.ginfoMerge(this.ginfo),this.is_shua=!0,this.updateWhenMerge(this.ginfo),this.sizeChange(this.buyForm.size)},"buyForm.play_time":function(e,t){e!==this.lastCheckSeatParams.play_time&&(this.seatCheckedList=[],8==this.ginfo.goods_type&&65536&this.ginfo.open_flags&&(this.buyForm.size=1)),this.taopiaoParse(),this.playTimeCheck()},changCi:function(e,t){e!==this.lastCheckSeatParams.specs&&(this.seatCheckedList=[],8==this.ginfo.goods_type&&65536&this.ginfo.open_flags&&(this.buyForm.size=1))},wuliuParams:function(e){this.wuliuItem.name&&5==this.ginfo.goods_type&&2==this.is_type&&(this.contact.name=this.wuliuItem.name)},is_type:function(e){1==e?this.name_fixed=!1:(this.name_fixed=!0,this.contact.name=this.wuliuItem.name)}},methods:{useTimeTxt:function(e){var t="使用";switch(e.goods_type){case"1":t="游玩";break;case"8":t="观看";break;case"2":t="入住";break;case"3":case"4":t="使用"}return e.valid_day>0&&!Boolean(64&e.needs)?1==e.valid_day?"· 下单日期当天有效":"· 下单日期当天起".concat(e.valid_day,"天内有效（包含购票当日）"):e.valid_day>0&&Boolean(64&e.needs)?1==e.valid_day?"· ".concat(t,"日期当天有效"):"· ".concat(t,"日期当天起").concat(e.valid_day,"天内有效（包含").concat(t,"日当日）"):Boolean(64&e.needs)?"· ".concat(t,"日期当天起至").concat(this.Tnci.getFormatDate(e.used_end_time,"Y/m/d"),"期间可用"):"· ".concat(this.Tnci.getFormatDate(e.used_begin_time,"Y/m/d"),"~").concat(this.Tnci.getFormatDate(e.used_end_time,"Y/m/d"),"期间可用")},pageInit:function(){this.scrollHeight="calc(100vh - ".concat(Number(this.bound_top+48),"px)")},mapClick:function(t){e.openLocation({latitude:t.lat/1e6,longitude:t.lng/1e6,name:t.text,address:t.address})},readCheck:function(){this.buy_flag=!1,this.orderCheckClose(),this.xiadanFlag&&this.orderSubmit()},orderCheckClose:function(){this.$refs.orderCheck.close()},orderCheckOpen:function(){this.$refs.orderCheck.open("bottom")},click_is_type:function(e){this.is_type=e},openZitiList:function(){this.chooseZitiItem=JSON.parse(JSON.stringify(this.zitiItem)),this.$refs.popupshouhuoPop.open("bottom")},click_item:function(e){var t=this;this.ginfo.ziti_list.forEach((function(i){i.rela_id==e.rela_id?((i.click=!0)||(i.click=!0),t.chooseZitiItem=i):i.click=!1}))},clickOk_address:function(){this.zitiItem=JSON.parse(JSON.stringify(this.chooseZitiItem)),this.$refs.popupshouhuoPop.close()},renzhengOpen:function(){!this.wuliuItem||!this.wuliuItem.name||this.contact&&this.contact.name||(this.contact.name=this.wuliuItem.name),this.contact.card_type="1",this.popupshouhuoEditVisible=!0,this.$refs.popupshouhuoEdit.open("bottom")},renzhengClose:function(){this.$refs.popupshouhuoEdit.close()},rgoodsSelect:function(e){this.ginfo.rgoods_num<=0||e.play_time_statu||(1&e.flags||(this.rgoods_ids.includes(e.goods_id_)?this.rgoods_ids=this.rgoods_ids.filter((function(t){return t!=e.goods_id_})):(this.rgoods_ids.length==this.ginfo.rgoods_num?this.rgoods_ids.splice(this.rgoods_ids.length-1,1,e.goods_id_):this.rgoods_ids.push(e.goods_id_),this.buyForm.size<e.min_num&&(this.is_shua=!0,this.sizeChange(Number(e.min_num))))),this.playTimeCheck())},attrlistChange:function(e,t){this.attr_list_checked.filter((function(e){return e.attr_fid==t})).length>0&&(this.attr_list_checked=this.attr_list_checked.filter((function(e){return e.attr_fid!=t}))),this.attr_list_checked.push({attr_fid:t,val:e.detail.value})},getArrList:function(){var e=this;this.ginfo&&this.ginfo.attr_list&&Array.isArray(this.ginfo.attr_list)&&this.ginfo.attr_list.map((function(t,i){0==e.attr_list.filter((function(e){return e.attr_fid==t.attr_fid})).length&&(t.g_name=e.ginfo.name,t.goods_id=e.goods_id_,9!=t.type&&10!=t.type||!t.select_values||(t.select_values_list=t.select_values.split(",").map((function(e){return{attr_fid:t.attr_fid,name:e,checked:!1}}))),e.attr_list.push(t))})),console.log(this.attr_list,"this.attr_list")},getGinfo:function(e,t,i){var o=this;e=e||this.Tnci.getQuery("goods_id")||"",t=t||this.dy_goods_id,this.Tnci.ajax.get("/Mall/Goods/infoa.php",{goods_id:e,dy_goods_id:t}).then((function(e){var t=o.parseGinfo(e.data.data);if(o.ginfo=o.parseGinfos(t),o.getPlayerList(),o.sizeChange(o.ginfo.ginfoMerge.min_num>0?Number(o.ginfo.ginfoMerge.min_num):1),o.seatfloors="",o.ginfo.spec_list){var n=o.ginfo.spec_list.find((function(e){return"楼层"==e.name}));if(n){var s=n.val_list.split(",");o.seatFloors=s}}o.taopiaoParse(),5!=o.ginfo.goods_type&&(64&o.ginfo.ginfoMerge.needs||o.calendarForcedDisplay)||(o.is_change=!1,o.maskLoad=!1),o.getYLTime(),i&&i();var a=o;setTimeout((function(){a.bginfo=a.ginfo,8&a.ginfo.open_flags&&a.specCheck(),o.getArrList()}),500)}))},parseGinfos:function(e){if(e.buy_txt_list){var t=["1","4","5","8","9"];e.buy_reading=e.buy_txt_list.filter((function(e){return t.includes(e.type)&&e.content})),e.order_reading=e.buy_txt_list.find((function(e){return 3==e.type})),this.buy_reading_list=e.buy_reading,0==this.buy_reading_list.length?this.buy_reading=!1:this.buy_reading=!0}var i=Boolean(16384&e.open_flags);return i&&!e.order_reading&&(i=!1),e.need_order_check=i,2==e.goods_type?(this.playerTitle="入住人",this.sizeTitle="入住间数"):1==e.goods_type?this.playerTitle="游客":8==e.goods_type&&(this.playerTitle="观众"),Boolean(32&e.open_flags)&&5!=e.goods_type&&this.getarea(),e},parseGinfo:function(e){var t=this;return 8==e.goods_type&&65536&e.open_flags&&(this.has_format=!0),e.content=e.content.replaceAll("<img",'<img style="max-width:100%"'),6==e.goods_type&&(e.rgoods_num>0?(this.bixuanList=e.goods_list.filter((function(e){return 1&e.flags})),this.zixuanList=e.goods_list.filter((function(e){return!(1&e.flags)})),this.rgoods_ids=this.bixuanList.map((function(e){return e.goods_id_}))):(this.rgoods_ids=e.goods_list.map((function(e){return e.goods_id_})),this.bixuanList=e.goods_list)),e.ginfoMerge=this.ginfoMerge(e),this.updateWhenMerge(e),(e=this.parseGinfoRefund(e)).spec_list&&e.spec_list.length>0&&this.Tnci.each(e.spec_list,(function(t,i){i.show=!0,"8"==e.goods_type&&"区域"==i.name&&(i.show=!1),i.val_lists=i.val_list.split(",").map((function(e){return{text:e,value:e,disable:!1,status:""}})),i.val=i.val_lists[0].text})),5==e.goods_type&&(512&e.open_flags?(e.ziti_list.forEach((function(e,i){var o=e.open_time>0?[e.open_time.substr(0,2)+":"+e.open_time.substr(2,2)+":00",e.open_time.substr(4,2)+":"+e.open_time.substr(6,2)+":00"]:["",""];e.startTime=o.join("-"),0==i?(e.click=!0,t.zitiItem=e):e.click=!1})),this.ziti_list_array=e.ziti_list):e.ziti_list=[]),this.parseGinfoDisableDays(e),e},parseGinfoDisableDays:function(e){var t=this;if(e.disable_week_days=0,e.disable_days=[],e.disable_week_n="",e.disable_days_date=[],e.disable_week_list=[],e.disable_use_txt_id_n){var i=JSON.parse(e.disable_use_txt_id_n);if(e.disable_week_days=i.disable_week_days||0,e.disable_week_days>0){var o=[];[{code:1,name:"每周一"},{code:2,name:"每周二"},{code:4,name:"每周三"},{code:8,name:"每周四"},{code:16,name:"每周五"},{code:32,name:"每周六"},{code:64,name:"每周日"}].map((function(t){e.disable_week_days&t.code&&o.push(t.name)})),e.disable_week_list=o,e.disable_week_n=o.join("、")}var n=i.disable_days&&i.disable_days.length>0?i.disable_days.map((function(e){return t.Tnci.getFormatDate(e,"Y-m-d")})):[];e.disable_days_date=JSON.parse(JSON.stringify(n));var s=[];if(n.length>0)JSON.parse(JSON.stringify(this.Tnci.festival_list)).map((function(e){e.date.filter((function(e){return n.indexOf(e)>=0})).length==e.date.length&&(s.push(e.name),n=n.filter((function(t){return e.date.indexOf(t)<0})))}));for(var a=[],r=0,l=0;l<n.length;l++)if(0==l)a[0]=[n[0]];else{var c=new Date(n[l]),d=new Date(n[l-1]);1==Math.round(Math.abs((c-d)/864e5))?a[r].push(n[l]):a[++r]=[n[l]]}var u=a.map((function(e){return 1==e.length?t.Tnci.getFormatDate(e[0],"Y年m月d日"):t.Tnci.getFormatDate(e[0],"Y年m月d日")+"-"+t.Tnci.getFormatDate(e[e.length-1],"Y年m月d日")}));n=s.concat(u),e.disable_days=n}return e},ginfoMerge:function(e){var t,i=6==e.goods_type?e.goods_list:[e],o=6==e.goods_type?this.rgoods_ids:[e.goods_id_],n=4294967295,s={},a={},r={needs:e.needs,contact_card_type:n,contact_card_type_m:{},card_type:n,card_type_m:{},card_num_type:0,card_num_type_n:"每1份需要1个客人信息"};this.Tnci.each(o,(function(e,o){(t=i.find((function(e){return e.goods_id_==o})))&&(r.needs=(r.needs||0)|t.needs,4&t.needs&&(r.contact_card_type&=Number(t.contact_card_type),Object.assign(s,t.contact_card_type_m)),32&t.needs&&(r.card_type&=Number(t.card_type),Object.assign(a,t.card_type_m)),t.card_num_type>r.card_num_type&&(r.card_num_type=t.card_num_type,r.card_num_type_n=t.card_num_type_n),r.max_num=Math.min(r.max_num||9999,t.max_num||9999),r.min_num=Math.max(r.min_num||1,t.min_num||1))})),6==e.goods_type&&(1&r.needs||2&r.needs||4&r.needs||8&r.needs||16&r.needs||32&r.needs||(r.needs=1|(r.needs||0),r.needs=2|(r.needs||0))),r.contact_card_type==n&&(r.contact_card_type=0),r.card_type==n&&(r.card_type=0);for(var l=1;l<=4294967295;l*=2)s.hasOwnProperty(l)&&(r.contact_card_type_m[l]=s[l]),a.hasOwnProperty(l)&&(r.card_type_m[l]=a[l]);return r.contact_card_types=Object.entries(r.contact_card_type_m).map((function(e){return{value:e[0],text:e[1]}})),r.card_types=Object.entries(r.card_type_m).map((function(e){return{value:e[0],text:e[1]}})),r},updateWhenMerge:function(e){var t=this;(e.contact_card_types=e.ginfoMerge.contact_card_types,e.contact_card_types.length>0)&&(e.contact_card_types.find((function(e){return e.value==t.contact.card_type}))||(this.contact.card_type=e.contact_card_types[0].value));if(e.card_types=e.ginfoMerge.card_types,568&e.ginfoMerge.needs){var i=String(e.ginfoMerge.card_num_type>0?e.ginfoMerge.card_num_type:"10000"),o=parseInt(i.substr(0,1)),n=parseInt(i.substr(1,2)),s=parseInt(i.substr(3,2));this.is_shua&&(n=this.buyForm.size,this.is_shua=!1);var a=Math.ceil(this.buyForm.size/n);1e4==i?(this.is_one_player=!0,this.buyForm.playersNum=1,this.buyForm.playersNumMin=1):(this.is_one_player=!1,this.buyForm.playersNum=a*s,this.buyForm.playersNumMin=2==o?1:0,this.is_float_player=2==o)}else this.buyForm.playersNum=0,this.buyForm.playersNumMin=0},parseGinfoRefund:function(e){var t=[],i=JSON.parse(JSON.stringify(e.refund_list)),o=e.refund_list.find((function(e){return 1==e.refund_type})),n=e.refund_list.find((function(e){return 1!=e.refund_type&&99==e.time_type}));return o?(e.is_refund=!1,this.main_refund_info.ban_refund=!0):(e.is_refund=!0,this.main_refund_info.ban_refund=!1),this.main_refund_info.can_refund=!!n,i.length>0&&(i.sort((function(e,t){if("1"==e.time_type){if("1"==t.time_type)return e.time<1440&&t.time<1440?e.time-t.time:t.time-e.time;if("2"==t.time_type)return-1}if("2"==e.time_type){if("1"==t.time_type)return 1;if("2"==t.time_type)return e.time-t.time}})),i.unshift(i.splice(i.length-1,1)[0]),i.map((function(e,t){"99"==e.time_type&&i.unshift(i.splice(t,1)[0])})),i.forEach((function(e,i){var o,n=parseInt(Number(e.time)/1440),s=Number(e.time-1440*n);o=0==s?"23:59":(Math.floor(s/60).toString().length<2?"0"+Math.floor(s/60).toString():Math.floor(s/60).toString())+":"+((s%60).toString().length<2?"0"+(s%60).toString():(s%60).toString()),e.refund_day=n,e.refund_time=o,0==i&&("1"==e.refund_type?t.push("不可退"):"1"!==e.refund_type&&"99"==e.time_type?t.push("随时退"):t.push("条件退"))}))),e.refund_list=i,e.refund_info=t.join(),e},getYLTime:function(){var e=this;if(this.ginfo.isDamo&&1==this.ginfo.isDamo){if(!this.buyForm.play_time)return void(this.time_list.length>0&&this.time_list.forEach((function(e){e.id="",e.list.forEach((function(e){e.stock=0,e.disable=!0,e.status="无票"}))})));this.Tnci.ajax.get("/Mall/Goods/getYlxhTimeSlotLista.php",{goods_id:this.ginfo.goods_id_,play_time:this.buyForm.play_time}).then((function(t){var i=[],o=t.data.data;if(o&&"[]"!=JSON.stringify(o)){for(var n in o)i.push(Object.assign({},o[n],{id:"",spot_id:n}));var s=Number(e.Tnci.getFormatDate(new Date,"YmdHis"));i.forEach((function(t){t.list.forEach((function(t){var i=t.name.replaceAll(" ","").replaceAll(":","").split("-"),o=(Number(e.buyForm.play_time.replaceAll("/","")+i[0]),Number(e.buyForm.play_time.replaceAll("/","")+i[1]));s>=o?(t.disable=!0,t.status="停售"):Number(t.stock)<=0?(t.disable=!0,t.status="无票"):(t.disable=!1,t.status="")}));var i=t.list.find((function(e){return!e.disable}));t.id=i?i.id:""}))}e.time_list=i}))}},timeChange:function(e,t){t.disable||(e.id=t.id)},getPlayerList:function(e){var t=this;this.Tnci.ajax.get("/Mall/User/Player/lista.php",{}).then((function(e){var i=e.data.data;i.forEach((function(e,t){e.country_code=e.country_code_n>0?e.country_code_n:86,0!=e.area_num&&(e.isCheck=!1,e.selectClick=!1,e.area_num=[e.prov_num,e.city_num,e.area_num])})),t.players=i}))},playTimeChange:function(e){this.buyForm.play_time=e.play_time,this.dayrange&&(this.buyForm.leav_time=e.leav_time),8&this.ginfo.open_flags&&this.specCheck(),this.getYLTime()},roomChange:function(e){this.room_list=e;var t=0;this.room_list.forEach((function(e){t+=Number(e.data.price)})),this.room_price_total=t},buyReadShow:function(){this.$refs.popupBuyRead.open("bottom")},buyReadClose:function(){this.$refs.popupBuyRead.close()},showPayInfo:function(){this.$refs.popupPayInfo.open()},detailClose_payinfo:function(){this.$refs.popupPayInfo.close()},addressConfirm:function(e){this.wuliuItem=e,this.nameValid2(2),this.mobileValid2(2),this.isAddressManage=!1},orderMsg:function(){var t=this;if(1===this.mall_conf.weixin_service&&this.mall_conf.conf_info.switch_info.orders_need_wx){if(2===this.followWechatAccount){var i=this.Tnci.getNowUrl();return e.setStorageSync("loginAutoBackPage",encodeURIComponent(i)),this.Tnci.member.loginAuto((function(e){t.Tnci.afterLoginBackPage()})),!1}if(3===this.followWechatAccount)return this.getfollowWechatQrcode(),!1}if(this.ordersCheckMsg){e.showModal({content:this.ordersCheckMsg,showCancel:!1})}},orderSubmit:function(){var t=this;if(this.g_buy_ing)return console.log("重复点击运行了");if(this.g_buy_ing=!0,setTimeout((function(){t.g_buy_ing=!1}),5e3),1===this.mall_conf.weixin_service&&this.mall_conf.conf_info.switch_info.orders_need_wx){if(2===this.followWechatAccount){var i=this.Tnci.getNowUrl();return e.setStorageSync("loginAutoBackPage",encodeURIComponent(i)),this.Tnci.member.loginAuto((function(e){t.Tnci.afterLoginBackPage()})),!1}if(3===this.followWechatAccount)return this.getfollowWechatQrcode(),!1}var o=this.buyForm.playersNum*this.buyForm.size,n=this.buyForm.playersNumMin*this.buyForm.size||o;if(8==this.ginfo.goods_type&&65536&this.ginfo.open_flags&&this.seatCheckedList.length<1)return e.showModal({content:"请选择座位",showCancel:!1}),!1;if(this.ginfo.need_order_check&&this.buy_flag)return this.xiadanFlag=!0,this.orderCheckOpen(),!1;if(6==this.ginfo.goods_type&&!this.playTimeCheck())return!1;var s=this.getOrdersPostData();4096&this.ginfo.needs&&(this.attr_list.forEach((function(e,i){var o;10==e.type?(o=t.attr_list_checked.filter((function(t){return t.attr_fid==e.attr_fid}))).length>0&&(e.attr_value=o[0].val,Array.isArray(e.attr_value)&&(e.attr_value=e.attr_value.join(","))):9==e.type&&((o=t.attr_list_checked.filter((function(t){return t.attr_fid==e.attr_fid}))).length>0&&(e.attr_value=o[0].val))})),s.attr_list=JSON.stringify(this.attr_list));var a=0,r=0,l=0,c=0;if((this.nameError||this.nameWLError)&&l++,this.contactError&&r++,(this.mobileError||this.mobileWLError)&&a++,this.emailError&&c++,this.buyForm.players.map((function(e){e.nameError&&l++,e.cardError&&r++,e.mobileError&&a++,e.emailError&&c++})),l>0)return e.showModal({content:"请填写正确的姓名！",showCancel:!1});if(r>0)return e.showModal({content:"请填写正确的证件号！",showCancel:!1});if(a>0)return e.showModal({content:"请填写正确的手机号！",showCancel:!1});if(c>0)return e.showModal({content:"请填写正确的邮箱地址！",showCancel:!1});if(4&this.ginfo.ginfoMerge.needs&&!s.contact_card&&5==this.ginfo.goods_type)return e.showModal({content:"请填写实名认证信息！",showCancel:!1});if(128&this.ginfo.ginfoMerge.needs&&!s.remarks)return e.showModal({content:"请填写备注！",showCancel:!1});if(this.has_format&&!(8==this.ginfo.goods_type&&65536&this.ginfo.open_flags&&this.seatCheckedList.length>0)){var d="";s.sku_txt_list.split(",").map((function(e){var t=e.split("||");"区域"==t[0]&&(t[1]="*"),d+="".concat(t[0],"||").concat(t[1],",")}));var u=d.split(",");s.sku_txt_list=u.slice(0,-1).toString()}if(this.ginfo.spec_list&&"[]"!=JSON.stringify(this.ginfo.spec_list)){var _=[];this.ginfo.spec_list.map((function(e){e.name&&e.val&&_.push(e.name+"||"+e.val)})),this.ginfo.spec_sku_list.filter((function(e){return e.sku_txt_list==_.join(",")})).length&&(s.spec_sku_id=this.ginfo.spec_sku_list.filter((function(e){return e.sku_txt_list==_.join(",")}))[0].spec_sku_id)}if(this.ginfo.ginfoMerge.max_num>0&&this.buyForm.size>this.ginfo.ginfoMerge.max_num)return e.showModal({content:"该产品限购"+this.ginfo.ginfoMerge.max_num+"件！",showCancel:!1}),!1;if(this.dayrange&&!this.buyForm.leav_time&&64&this.ginfo.needs)return e.showModal({content:"请选择离店日期",showCancel:!1}),!1;if(1==this.ginfo.isDamo){if(!(this.time_list.length>0))return e.showModal({content:"当前日期无时段可购买",showCancel:!1}),!1;var g=0;if(this.time_list.map((function(e){""==e.id&&g++})),g>0)return e.showModal({content:"请选择时段",showCancel:!1}),!1}if(5==this.ginfo.goods_type){if(1==this.is_type){if(0==Object.keys(this.zitiItem).length)return e.showModal({content:"请选择自提点！",showCancel:!1}),!1}else if(0==Object.keys(this.wuliuItem).length)return e.showModal({content:"请选择物流快递地址！",showCancel:!1}),!1;if(delete s.player_list_array,s.s_id=e.getStorageSync("s_id")||e.getStorageSync("login_id"),this.create_pt&&(s.create_pt=this.create_pt),this.pt_id&&(s.pt_id=this.pt_id),e.getStorageSync("login_id")){if("mp-toutiao"==this.Tnci.system&&this.dy_goods_id)return this.createOrder(s);this.Tnci.ajax.post("/Mall/Goods/buya.php",s).then((function(e){t.goOrderInfo(e.data.data.orders_id)}))}else e.setStorageSync("loginAutoBackPage",encodeURIComponent(this.Tnci.getNowUrl())),this.Tnci.member.loginAuto((function(e){t.Tnci.afterLoginBackPage()}))}else if(!this.is_one_player&&(this.buyForm.players.length<n||this.buyForm.players.length>o))e.showModal({content:"请确认产品和"+this.playerTitle+"数量！",showCancel:!1});else{if(8==this.ginfo.goods_type&&65536&this.ginfo.open_flags&&this.seatCheckedList.length>0&&this.seatCheckedList.length>1)if(this.seatCheckedList.find((function(e){return e.specs!=t.seatCheckedList[0].specs}))){var f=[];this.seatCheckedList.forEach((function(e,i){var o=e.specs.split(","),n="";2==o.length&&(n="场次||"+t.ginfo.spec_list[0].val+",区域||"+o[0]+",票种||"+o[1]),3==o.length&&(n="场次||"+t.ginfo.spec_list[0].val+",区域||"+o[0]+",楼层||"+o[1]+",票种||"+o[2]);var a={};s.player_list_array&&s.player_list_array.length>0&&(a=s.player_list_array[i]?s.player_list_array[i]:s.player_list_array[0]),a.remark=s.remark;var r=f.find((function(e){return e.sku_txt_list==n}));if(r){if(r.size=Number(r.size)+1,r.seat_id=r.seat_id+","+e.seat_id,r.player_list&&!t.is_one_player){var l=JSON.parse(r.player_list);l.push(a),r.player_list=JSON.stringify(l)}}else f.push({goods_id:t.ginfo.goods_id_,size:1,sku_txt_list:n,player_list:JSON.stringify([a]),seat_id:e.seat_id})})),s.goods_list=JSON.stringify(f),s.goods_id=1,delete s.sku_txt_list,delete s.size,delete s.seat_id,delete s.player_list,delete s.remark}if(delete s.player_list_array,s.s_id=e.getStorageSync("h5_s_id")||e.getStorageSync("s_id")||e.getStorageSync("login_id"),console.log("buya_s_id",e.getStorageSync("s_id"),e.getStorageSync("h5_s_id"),e.getStorageSync("login_id")),this.create_pt&&(s.create_pt=this.create_pt),this.pt_id&&(s.pt_id=this.pt_id),e.getStorageSync("login_id")){if("mp-toutiao"==this.Tnci.system)return this.createOrder(s);this.Tnci.ajax.post("/Mall/Goods/buya.php",s).then((function(e){t.goOrderInfo(e.data.data.orders_id)}))}else e.setStorageSync("loginAutoBackPage",encodeURIComponent(this.Tnci.getNowUrl())),this.Tnci.member.loginAuto((function(e){t.Tnci.afterLoginBackPage()}))}},createOrder:function(e){var t=this,i={};if(8&this.ginfo.open_flags){var o=[],n=0;if((1==e.goods_id?JSON.parse(e.goods_list):[e]).map((function(i){var s=t.ginfo.spec_sku_list.find((function(e){return e.sku_txt_list==i.sku_txt_list})),a=1==e.goods_id?s.suggest_price:t.moinfo.money_info.sold_price;o.push({skuId:s.sku_txt_id,skuType:2,quantity:parseInt(i.size),price:parseInt(parseFloat(a)/10),goodsInfo:{goodsName:t.ginfo.name,goodsPhoto:t.ginfo.pic_id_url,goodsId:t.ginfo.dy_goods_info.product_id,goodsType:1,goodsLabels:[],dateRule:""}}),n+=parseInt(parseFloat(a*i.size)/10)})),this.moinfo.money_info.kuaidi_money&&this.moinfo.money_info.kuaidi_money>0){var s=parseInt(parseFloat(this.moinfo.money_info.kuaidi_money)/10),a=(new Date).getTime().toString();o.push({skuId:a,skuType:2,quantity:1,price:s,goodsInfo:{goodsName:this.ginfo.name,goodsPhoto:this.ginfo.pic_id_url,goodsId:this.ginfo.dy_goods_info.product_id,goodsType:1,goodsLabels:[],dateRule:""},extraInfo:{ticketName:this.ginfo.name,date:this.Tnci.getFormatDate(this.buyForm.play_time,"Y-m-d"),feeType:16}}),e.dy_kuaidi_money=s,e.kuaidi_sku_id=a,n+=s}i=Object.assign({},i,{skuList:o})}else{var r=this.moinfo.money_info.sold_price||this.ginfo.price_info.suggest_price||0,l=[{quantity:parseInt(this.buyForm.size),price:parseInt(parseFloat(r)/10),goodsName:this.ginfo.name,goodsPhoto:this.ginfo.pic_id_url,goodsId:this.ginfo.dy_goods_info.product_id,goodsType:1,goodsLabels:[],dateRule:""}];n=parseInt(parseFloat(r*this.buyForm.size)/10),i=Object.assign({},i,{goodsList:l})}i=Object.assign({},i,{payment:{totalAmount:n},callbackData:e});var c={};1&this.ginfo.ginfoMerge.needs&&(c.contactName=this.contact.name||""),2&this.ginfo.ginfoMerge.needs&&(c.phoneNumber=this.contact.mobile||"",c.country_code=this.contact.country_code||86),(c.contactName||c.phoneNumber)&&(i.contactInfo=c),this.buyForm.remarks&&(i.note=this.buyForm.remarks);var d=this;console.log("createOrder",i),tt.createOrder(Object.assign(i,{success:function(e){d.Tnci.ajax.get("/Mall/User/Orders/lista.php",{orders_id:e.outOrderNo}).then((function(t){var i=t.data.data.find((function(t){return t.orders_id==e.outOrderNo}));i&&d.goOrderInfo(i.orders_id_)}))},fail:function(e){if(console.log("createOrder",e),3==e.errNo||4==e.errNo||9==e.errNo)d.Tnci.ajax.get("/Mall/User/Orders/lista.php",{orders_id:e.outOrderNo}).then((function(t){var i=t.data.data.find((function(t){return t.orders_id==e.outOrderNo}));i&&d.goOrderInfo(i.orders_id_)}));else{var t={api:"createOrder",data:i,result:e};d.Tnci.ajax.post("/Mall/Index/uploadErrorloga.php",{err_json:JSON.stringify(t)});var o={21517:"创建订单（预下单），服务端错误",21518:"订单数据错误，无法生成订单",21521:"order-status 非法",21522:"order-id 非法",21523:"refund-id 非法",21524:"订单为 1.0 版本，但缺少 refund-total-amount",21526:"继续支付获取订单信息失败，服务端内部错误",21527:"继续支付获取订单信息失败，服务端参数校验不通过",21528:"申请退款获取订单信息失败，服务端内部错误",21529:"申请退款获取订单信息失败，服务端参数校验不通过",21530:"申请退款获取订单信息失败，服务端返回数据缺少商品信息",21531:"申请退款获取订单信息失败，订单无可退款订单，订单可退份数等于 0",21532:"查看退款详情 获取退款详情失败",21533:"bind:applyrefund 调用失败",21534:"bind:applyrefund 返回类型错误",21535:"申请退款失败，服务端错误",21536:"获取小程序主体名称失败，服务端错误",21537:"查询退款详情失败，服务端错误",21538:"内部订单号和外部订单号均未填入",21539:"退款商品列表和 refundTotalAmount 均未填入",21540:"商品价格计算结果和传入的总价 totalAmount 不同",21550:"用户未登陆",1e4:"支付失败",10001:"调起微信失败",10002:"微信未安装",1:"支付超时",2:"支付失败",3:"支付关闭",4:"支付取消",9:"订单状态开发者自行获取"},n=o[e.errNo]?o[e.errNo]+"("+e.errMsg+")":e.errMsg;tt.hideLoading(),tt.showModal({content:n+"；错误码："+e.errNo,confirmText:"好的",showCancel:!1})}}}))},goOrderInfo:function(t){var i=this,o=e.getStorageSync("contact_info")||null;o?(this.contact.name&&(o.name=this.contact.name),this.contact.mobile&&(o.mobile=this.contact.mobile,o.country_code=this.contact.country_code&&this.contact.country_code>0?this.contact.country_code:86),this.contact.card&&(o.card=this.contact.card),this.contact.card_type&&(o.card_type=this.contact.card_type),this.contact.email&&(o.email=this.contact.email),this.contact.arrive_time&&(o.arrive_time=this.contact.arrive_time)):o=this.contact,e.setStorageSync("contact_info",o),e.setStorageSync("wuliu_choose",this.wuliuItem);var n="/pages/orders/infoa";1&this.ginfo.open_flags?n="/pages/orders/subscribe/infoa":"5"==this.ginfo.goods_type||"8"==this.ginfo.goods_type&&32&this.ginfo.open_flags?n="/pages/orders/shiwu/infoa":"8"==this.ginfo.goods_type&&65536&this.ginfo.open_flags&&(n="/pages/orders/jcyc/infoa"),n+="?orders_id=".concat(t,"&goods_id=").concat(this.ginfo.goods_id_,"&v=").concat(this.level),this.dy_goods_id&&(n+="&dy_goods_id=".concat(this.dy_goods_id));var s="5"==this.ginfo.goods_type?"1":"1,3";return this.Tnci.subscribeMessage(s,"",(function(o){if(o.ok){var s=Object.assign({},o,{template_ids:o.template_ids.join(","),other_id:t});delete s.ok,i.Tnci.ajax.post("/Mall/Message/savetTmplIdsa.php",s).then((function(t){console.log("savetTmplIdsa",t),e.redirectTo({url:n})}))}else e.redirectTo({url:n})}))},getarea:function(){var e=this;this.Tnci.ajax.get("/Sys/Public/citySelecta.php").then((function(t){var i=[];for(var o in t.data.data){var n={id:o,name:t.data.data[o].name,childs:[]};for(var s in t.data.data[o].list){var a={id:s,name:t.data.data[o].list[s].name,childs:[]};for(var r in t.data.data[o].list[s].list){var l={id:r,name:null==t.data.data[o].list[s].list[r].name?"":t.data.data[o].list[s].list[r].name};a.childs.push(l)}n.childs.push(a)}i.push(n)}e.cityData=i}))},getOrdersPostData:function(){var e=this,t=this.buyForm.players[0]||{},i={size:this.buyForm.size,goods_id:this.ginfo.goods_id_,remarks:this.buyForm.remarks};if(this.scene&&(i.scene=this.scene),(64&this.ginfo.needs||this.calendarForcedDisplay)&&(i.play_time=this.buyForm.play_time),this.dayrange&&(i.leav_time=this.buyForm.leav_time),6==this.ginfo.goods_type&&(i.goods_list=JSON.stringify(this.rgoods_ids.map((function(t){var i={goods_id:t};return e.calendarForcedDisplay&&(i.play_time=e.buyForm.play_time),i})))),1&this.ginfo.ginfoMerge.needs&&(i.contact_name=this.contact.name||""),2&this.ginfo.ginfoMerge.needs&&(i.contact_mobile=this.contact.mobile>0?this.contact.mobile:"",i.country_code=this.contact.country_code>0?this.contact.country_code:86,!i.contact_mobile&&t.mobile&&(i.contact_mobile=t.mobile||"",i.country_code=t.country_code>0?t.country_code:86)),4&this.ginfo.ginfoMerge.needs&&(i.contact_card_type=this.contact.card_type||"1",i.contact_card=this.contact.card),256&this.ginfo.ginfoMerge.needs&&(i.contact_email=this.contact.email||""),1024&this.ginfo.ginfoMerge.needs&&(i.arrive_time=this.contact.arrive_time||""),(5==this.ginfo.goods_type||8==this.ginfo.goods_type&&Boolean(32&this.ginfo.open_flags))&&(1==this.is_type?i.ziti_txt_id=this.zitiItem.ziti_txt_id:this.wuliuItem.area_num&&(i.contact_name=this.wuliuItem.name||"",i.contact_mobile=this.wuliuItem.mobile||"",i.country_code=this.wuliuItem.country_code||86,i.area_num=this.wuliuItem.area_num[2],i.address=this.wuliuItem.address_txt_id_n)),568&this.ginfo.ginfoMerge.needs){var o=[];this.buyForm.players.map((function(t){var i={};8&e.ginfo.ginfoMerge.needs&&(i.name=t.name),16&e.ginfo.ginfoMerge.needs&&(i.mobile=t.mobile,i.country_code=t.country_code),32&e.ginfo.ginfoMerge.needs&&(i.card=t.card,i.card_type=t.card_type||"1"),512&e.ginfo.ginfoMerge.needs&&(i.email=t.email),o.push(i)})),i.player_list_array=o,i.player_list=JSON.stringify(o)}if(8&this.ginfo.open_flags&&this.ginfo.spec_list&&(i.sku_txt_list=this.ginfo.spec_list.map((function(e){return"".concat(e.name,"||").concat(e.val)})).join(",")),8==this.ginfo.goods_type&&65536&this.ginfo.open_flags&&this.seatCheckedList.length>0){i.seat_id=this.seatCheckedList.map((function(e){return e.seat_id})).join(","),i.size=this.seatCheckedList.length;var n=this.seatCheckedList[0].specs.split(",");2==n.length&&(i.sku_txt_list="场次||"+this.ginfo.spec_list[0].val+",区域||"+n[0]+",票种||"+n[1]),3==n.length&&(i.sku_txt_list="场次||"+this.ginfo.spec_list[0].val+",区域||"+n[0]+",楼层||"+n[1]+",票种||"+n[2])}if(1!=this.is_type&&(5==this.ginfo.goods_type||8==this.ginfo.goods_type&&Boolean(32&this.ginfo.open_flags))&&(2&this.ginfo.ginfoMerge.needs||(i.contact_mobile=this.wuliuItem.mobile||"",i.country_code=this.wuliuItem.country_code||86),1&this.ginfo.ginfoMerge.needs||(i.contact_name=this.wuliuItem.name||"")),this.time_list.length>0){var s=[];this.time_list.map((function(e){var t=e.list.find((function(t){return e.id==t.id}));s.push({id:e.id,spot_id:e.spot_id,name:t?t.name:""})})),i.ylxs_time_slot=JSON.stringify(s)}return this.couponList.length>0&&(i.member_coupon_ids=this.couponList.map((function(e){return e.member_coupon_id_})).join(",")),i},ordersCheck:function(){var e=this,t=this.getOrdersPostData();return l.default.ordersCheck("Mall",t).then((function(i){if(console.log("ordersCheck",i),i.ok?(e.ordersCheckMsg="",e.moinfo.money_info.sold_price?e.moinfo.money_info.num_total=i.data.money_info.num_total:e.moinfo=i.data,e.isBuy=!0,e.hasInv=Boolean(Number(e.moinfo.money_info.num_total)>0)):(i.data?e.moinfo.money_info.sold_price?e.moinfo.money_info.num_total=i.data.money_info.num_total:e.moinfo=i.data:e.moinfo.money_info={sold_price:e.ginfo.price_info.suggest_price,sold_price_total:e.ginfo.price_info.suggest_price*e.buyForm.size},e.ordersCheckMsg=i.msg,e.isBuy=!1),e.buyCheckPrice(),!e.old_param){e.old_param=JSON.stringify(t);var o=e;o.old_time=setInterval((function(){var e=o.getOrdersPostData();JSON.stringify(e)!==o.old_param||o.is_change?o.old_param=JSON.stringify(e):(o.maskLoad=!1,clearInterval(o.old_time))}),1e3)}}))},buyCheckPrice:function(e){var t=this;this.isBuyCheck&&(this.isBuyCheck=!1,delete(e=this.getOrdersPostData()).player_list_array,e.act_type="ordersCheckPrice",this.create_pt&&(e.create_pt=this.create_pt),this.pt_id&&(e.pt_id=this.pt_id),this.Tnci.ajax.post("/Mall/Goods/buya.php",e,{custom_then:!0},!1).then((function(e){if(e.data.ok){var i=e.data.data;t.flash_money_total=Number(i.flash_money||0)*t.buyForm.size,i.deposit_money=i.deposit_info?i.deposit_info.deposit_money_total:0;var o=Object.assign({},t.moinfo.money_info,i);t.pt_money=i.pt_money,t.moinfo.money_info=o,8==t.ginfo.goods_type&&65536&t.ginfo.open_flags&&(t.moinfo.money_info.sold_price_total=t.seatCheckedList.reduce((function(e,t){return e+Number(t.suggest_price)}),0))}var n=t;setTimeout((function(){n.isBuyCheck=!0}),1e3)})))},clickSpec:function(e,t,i){var o=this;if(!e.disable){this.ginfo.spec_list[t].val=e.value,this.specCheck();var n=JSON.parse(this.watchPriceParams);this.ginfo.spec_sku_list.filter((function(e){n.sku_txt_list==e.sku_txt_list&&(o.shiwu_price=e.price)}))}},specCheck:function(){var e=this;return(0,r.default)(s.default.mark((function t(){var i,o,n,a,r,l;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(""==e.buyForm.play_time){t.next=9;break}return e.no_spec=!1,i=JSON.parse(JSON.stringify(e.ginfo.spec_list)),o=JSON.parse(JSON.stringify(e.ginfo.spec_sku_list)),n=e.Tnci.getFormatDate(e.buyForm.play_time||new Date,"ymd"),a=e.ginfo.price_info.goods_price_id_,r=e.getOrdersPostData(),t.next=5,e.Tnci.buy.ordersCheckSpec(i,o,a,r.sku_txt_list,n,e.has_format);case 5:return l=t.sent,t.abrupt("return",e.ginfo.spec_list=l);case 9:e.no_spec=!0,e.ginfo.spec_list.forEach((function(e){e.val="",e.val_lists.forEach((function(e){e.disable=!0,e.status="售罄"}))}));case 11:case"end":return t.stop()}}),t)})))()},getLocation:function(){e.getLocation({type:"wgs84",success:function(e){}})},pageRefresh:function(){this.maskLoad=!0,l.default.clearDay(),this.buyForm.size=1,this.buyForm.players=[],this.errShow=!1,this.bginfo=null,this.bkey=(new Date).getTime(),this.old_param="",this.old_time=null,this.getGinfo(),this.is_shua=!0,this.seatCheckedList=[],this.couponShow=!1,this.couponInfo=null,this.couponList=[],this.isBuyCheck=!0,this.getMallConf(),this.ordersCheck(),this.getFollowInfo()},getGoodsSeata:function(t){var i=this;this.Tnci.ajax.get("/Mall/Goods/getSeata.php",t).then((function(t){var o=t.data.data;i.ginfo.spec_list.forEach((function(t){"区域"==t.name&&(t.val_lists.forEach((function(e){var t=o.seat_list.filter((function(t){return t.specs.includes(e.value)})),i=o.seat_list.filter((function(t){if(t.specs.includes(e.value))return"11"==t.status||"2"==t.status})),n=i.filter((function(e){return"2"==e.status})),s=i.filter((function(e){return"11"==e.status})),a=t.length-n.length;e.num_total=(s.length/a*100).toFixed(1)})),t.val_lists=t.val_lists.filter((function(e){return e.num_total<=t.next_show_num})),0==t.val_lists.length?(i.is_downxia=!1,e.showModal({title:"温馨提示",content:"当前场次没有座位了,请选择其它场次或日期",showCancel:!1})):(t.val=t.val_lists[0].text,i.is_downxia=!0))}))}))},addPlayer:function(){var t=this.buyForm.size;if(this.buyForm.playersNum>0&&!this.is_one_player){var i=this.buyForm.players.length,o=this.buyForm.playersNum*t;if(i<o)this.buyForm.players.push({name:"",mobile:"",country_code:86,card:"",card_type:"1",cardError:!1,mobileError:!1,nameError:!1,email:"",emailError:!1});else if(i>=o)return e.showToast({icon:"error",title:"当前可添加的人数已满"})}},sizeChange:function(e){if(this.buyForm.size=e,this.buyForm.playersNum>0&&!this.is_one_player){var t=this.buyForm.players.length,i=this.buyForm.playersNum*this.buyForm.size,o=this.buyForm.playersNumMin*this.buyForm.size||i;if(t<o)for(var n=t;n<o;n++)this.buyForm.players.push({name:"",mobile:"",country_code:86,card:"",card_type:"1",cardError:!1,mobileError:!1,nameError:!1,email:"",emailError:!1});else t>i&&this.buyForm.players.splice(i)}else this.is_one_player&&(0==this.buyForm.players.length?this.buyForm.players=[{name:"",mobile:"",country_code:86,card:"",card_type:"1",cardError:!1,mobileError:!1,nameError:!1,email:"",emailError:!1}]:this.buyForm.players.length>1&&this.buyForm.players.splice(1))},delPlayer:function(t,i){if(this.is_float_player){var o=this.buyForm.players.length-1,n=this.buyForm.playersNum*this.buyForm.size,s=this.buyForm.playersNumMin*this.buyForm.size||n;if(o<s)return e.showModal({title:"提示",content:"入住间数为".concat(this.buyForm.size,"，请最少输入").concat(s,"位入住人信息"),showCancel:!1})}else this.buyForm.size=Math.ceil(this.buyForm.players.length/this.buyForm.playersNum);this.buyForm.players.splice(i,1),this.seatCheckedList.length<i+1||this.seatCheckedList.splice(i,1)},syncAlipayPlayer:function(){var t=this;initAlipayConcat({appId:"xxx",defaultSelected:t.chooseAlipayPlayer,needSelectedNum:null,callback:function(i){console.log(i),t.chooseAlipayPlayer=i.data;var o=[];i.data.forEach((function(e){var i={name:e.name,mobile:e.mobile,card_type:"1",card:e.certNo,country_code:86,email:""},n=t.Tnci.ajax.post("/Mall/User/Player/edita.php",i);o.push(n)})),Promise.all(o).then((function(i){console.log("result===",i),e.showToast({title:"保存成功"}),t.getPlayerList()}))}})},playerReplace:function(e){var t=this;console.log("this.buyForm.players==",this.buyForm.players),this.playerIndex=e;var i=[];this.buyForm.players.map((function(e){var o=e.name+(16&t.ginfo.ginfoMerge.needs?e.mobile:"")+(32&t.ginfo.ginfoMerge.needs?e.card:"");o&&i.push(o)})),this.playerHas=i,this.playerNeed={need_mobile:16&this.ginfo.ginfoMerge.needs,need_card:32&this.ginfo.ginfoMerge.needs,need_email:512&this.ginfo.ginfoMerge.needs},this.playerShow=!0},playerDialogClose:function(){this.playerShow=!1},playerConfirm:function(e){var t=this;this.$nextTick((function(){t.playerDialogClose(),e.map((function(e,i){var o=t.players.find((function(t){return t.rela_id==e}));o&&(0==i?(t.buyForm.players[t.playerIndex].name=o.name,t.buyForm.players[t.playerIndex].mobile=o.mobile,t.buyForm.players[t.playerIndex].country_code=o.country_code,t.buyForm.players[t.playerIndex].card=o.card,t.buyForm.players[t.playerIndex].card_type=o.card_type||t.ginfo.card_type||"1",t.buyForm.players[t.playerIndex].cardError=!1,t.buyForm.players[t.playerIndex].email=o.email,t.buyForm.players[t.playerIndex].emailError=!1,t.nameValid(t.buyForm.players[t.playerIndex],t.playerIndex),t.mobileValid(t.buyForm.players[t.playerIndex],t.playerIndex)):t.is_one_player||(8==t.ginfo.goods_type&&65536&t.ginfo.open_flags||t.buyForm.players[t.playerIndex+i]?t.fillPlayersInfo(t.playerIndex+i,o):t.buyForm.players.push({name:o.name,mobile:o.mobile,country_code:o.country_code,card:o.card,card_type:o.card_type||t.ginfo.card_type||"1",cardError:!1,mobileError:!1,nameError:!1,email:o.email,emailError:!1})))})),!t.is_one_player&&t.buyForm.players.length>t.buyForm.size&&(t.buyForm.size=Math.ceil(t.buyForm.players.length/t.buyForm.playersNum))}))},fillPlayersInfo:function(e,t){this.buyForm.players[e]&&(this.buyForm.players[e].name||this.buyForm.players[e].mobile||this.buyForm.players[e].card?this.fillPlayersInfo(e+1,t):(this.buyForm.players[e].name=t.name,this.buyForm.players[e].mobile=t.mobile,this.buyForm.players[e].country_code=t.country_code,this.buyForm.players[e].card=t.card,this.buyForm.players[e].card_type=t.card_type||this.ginfo.card_type||"1",this.buyForm.players[e].cardError=!1,this.buyForm.players[e].email=t.email,this.buyForm.players[e].emailError=!1,this.nameValid(this.buyForm.players[e],e),this.mobileValid(this.buyForm.players[e],e)))},cardValid:function(e,t){var i=this;this.$nextTick((function(){"1"==e.card_type?i.Tnci.IDCardValid(e.card)?i.buyForm.players[t].cardError=!1:i.buyForm.players[t].cardError=!0:i.Tnci.CommonCardValid(e.card)?i.buyForm.players[t].cardError=!1:i.buyForm.players[t].cardError=!0}))},emailValid:function(e,t){var i=this;this.$nextTick((function(){i.buyForm.players[t].emailError=!/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(e.email)}))},cardValid2:function(e){var t=this;this.$nextTick((function(){1==e?4&t.ginfo.ginfoMerge.needs?"1"==t.contact.card_type?t.Tnci.IDCardValid(t.contact.card)?t.contactError=!1:t.contactError=!0:t.Tnci.CommonCardValid(t.contact.card)?t.contactError=!1:t.contactError=!0:t.contactError=!1:"1"==t.contact.card_type?t.Tnci.IDCardValid(t.contact.card)?t.contactError=!1:t.contactError=!0:t.Tnci.CommonCardValid(t.contact.card)?t.contactError=!1:t.contactError=!0}))},emailValid2:function(e,t){var i=this;this.$nextTick((function(){i.emailError=!/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(i.contact.email)}))},mobileValid:function(e,t){var i=this;this.$nextTick((function(){!(16&i.ginfo.ginfoMerge.needs)||i.showPhoneCountry&&86!=e.country_code||/^[1][3-9][0-9]{9}$/.test(e.mobile)?i.buyForm.players[t].mobileError=!1:i.buyForm.players[t].mobileError=!0}))},mobileValid2:function(e){var t=this;this.$nextTick((function(){1==e?!(2&t.ginfo.ginfoMerge.needs)||t.showPhoneCountry&&86!=t.contact.country_code||/^[1][3-9][0-9]{9}$/.test(t.contact.mobile)?t.mobileError=!1:t.mobileError=!0:t.showPhoneCountry&&86!=t.wuliuItem.country_code||/^[1][3-9][0-9]{9}$/.test(t.wuliuItem.mobile)?t.mobileWLError=!1:t.mobileWLError=!0}))},nameValid:function(e,t){var i=this;this.$nextTick((function(){8&i.ginfo.ginfoMerge.needs&&/[^\a-\z\A-\Z\u4E00-\u9FA5\ ]/g.test(e.name)?i.buyForm.players[t].nameError=!0:i.buyForm.players[t].nameError=!1}))},nameValid2:function(e){var t=this;this.$nextTick((function(){1==e?1&t.ginfo.ginfoMerge.needs&&/[^\a-\z\A-\Z\u4E00-\u9FA5\ ]/g.test(t.contact.name)?t.nameError=!0:t.nameError=!1:/[^\a-\z\A-\Z\u4E00-\u9FA5\ ]/g.test(t.wuliuItem.name)?t.nameWLError=!0:t.nameWLError=!1}))},seatCheck:function(){var t=this;if(this.buyForm.play_time&&this.ginfo.spec_list[0].val){var i=this.buyForm.play_time;if(!(64&this.ginfo.needs)){var o=this.ginfo.spec_sku_list.find((function(e){return e.sku_txt_list.includes("场次||"+t.ginfo.spec_list[0].val)}));i=o.with_date&&"0"!==o.with_date?this.Tnci.getFormatDate(o.with_date,"Y/m/d"):this.Tnci.getFormatDate(new Date,"Y/m/d"),this.buyForm.play_time=i}var n={goods_id:this.ginfo.goods_id_,play_time:i,specs:this.ginfo.spec_list[0].val,system:this.Tnci.system};this.seatCheckedList.length>0&&(n.seats_checked=this.seatCheckedList.map((function(e){return e.seat_id})).join(",")),this.dy_goods_id&&(n.dy_goods_id=this.dy_goods_id),this.lastCheckSeatParams={play_time:i,specs:this.ginfo.spec_list[0].val},e.navigateTo({url:"/pages/goods/linka?params="+encodeURIComponent(JSON.stringify(n))})}else e.showModal({title:"温馨提示",content:"请先选择时间与场次",showCancel:!1})},seatchange:function(e){e&&(this.seatCheckedList=e,this.sizeChange(this.seatCheckedList.length))},getSeatPrice:function(){var e=[];return this.seatCheckedList.length>0&&this.seatCheckedList.map((function(t){var i=t.specs.replaceAll(",","-"),o=e.findIndex((function(e){return e.name==i}));o>=0?e[o].size++:e.push({name:i,size:1,price:t.suggest_price})})),e},getTicketName:function(e){if(e){var t=e.split(",");if(t.length>0)return t.splice(t.length-1,1),t.join(",").replaceAll(",","/")}return""},taopiaoParse:function(){var t=this;if(6==this.ginfo.goods_type&&this.ginfo.goods_list.length>0){var i=Boolean(64&this.ginfo.needs);if(this.ginfo.goods_list.some((function(e){64&e.needs&&(i=!0)})),this.buyForm.play_time&&i){var o=new Date(this.buyForm.play_time).getTime()/1e3,n=parseInt((new Date).getTime()/1e3),s=this.Tnci.getFormatDate(new Date,"Hi"),a=(new Date).getDay();this.ginfo.goods_list.forEach((function(e){if(e.buy_reading_list=e.buy_txt_list.filter((function(e){return 1==e.type&&e.content})),e.play_time_statu="",2!=e.status)if(o<e.used_begin_time||o>e.used_end_time)e.play_time_statu="不可用";else{if(127!=e.used_week||127!=e.sold_week){e.used_week_list=[],e.sold_week_list=[];for(var i=0;i<7;i++)127!=e.used_week&&(t.weaks[i].code&e.used_week?e.used_week_list.push(t.weaks[i].name):a===i&&(e.play_time_statu="即将开售")),127!=e.sold_week&&(t.weaks[i].code&e.sold_week?e.sold_week_list.push(t.weaks[i].name):a===i&&(e.play_time_statu="即将开售"))}(e.sold_begin_time>0&&n<e.sold_begin_time||e.sold_end_time>0&&n>e.sold_end_time||e.sold_begin_daytime>0&&s<e.sold_begin_daytime||e.sold_end_daytime>0&&s>e.sold_end_daytime)&&(e.sold_begin_time>0&&n<e.sold_begin_time||e.sold_begin_daytime>0&&s<e.sold_begin_daytime?e.play_time_statu="即将开售":e.play_time_statu="已停售")}else e.play_time_statu="已下架"}))}if(this.bixuanList&&this.bixuanList.length>0&&(this.Tnci.each(this.bixuanList,(function(e,i){i.used_begin_time>t.ginfo.used_begin_time&&(t.ginfo.used_begin_time=i.used_begin_time),i.used_end_time<t.ginfo.used_end_time&&(t.ginfo.used_end_time=i.used_end_time)})),i&&this.ginfo.used_begin_time>this.ginfo.used_end_time))return e.showModal({title:"提示",content:"必选品有效期冲突，请联系客服"});this.calendarForcedDisplay=i}},playTimeCheck:function(){var t=this;if(this.buyForm.play_time&&6==this.ginfo.goods_type&&this.ginfo.goods_list&&this.ginfo.goods_list.length>0){var i=new Date(this.buyForm.play_time).getTime()/1e3,o=function(o){var n=t.ginfo.goods_list.find((function(e){return e.goods_id_==t.rgoods_ids[o]}));if(n){if(i<n.used_begin_time)return e.showModal({title:"提示",content:"".concat(n.name,"在").concat(t.buyForm.play_time,"不可使用，请更换产品"),showCancel:!1}),{v:!1};if(i>n.used_end_time)return e.showModal({title:"提示",content:"".concat(n.name,"在").concat(t.buyForm.play_time,"不可使用，请更换产品"),showCancel:!1}),{v:!1}}};for(var n in this.rgoods_ids){var s=o(n);if("object"===(0,a.default)(s))return s.v}}return!0},showDanpiaoReadPopop:function(e){this.currentClickGood=e,this.$refs.danpiaoReadPopop.open("bottom")},closeDanpiaoReadPopop:function(){this.$refs.danpiaoReadPopop.close()},getShouhuoList:function(){var t=this;this.Tnci.ajax.get("/Mall/User/Player/lista.php",{}).then((function(i){var o=i.data.data.filter((function(e){return 0!=e.area_num}));if(o.length>0){o[0].isCheck=!0,o[0].selectClick=!0,o[0].area_num=[o[0].prov_num,o[0].city_num,o[0].area_num];var n=Array.from(new Set([o[0].prov_txt,o[0].city_txt,o[0].area_txt,o[0].address_txt_id_n]));o[0].address=n.join(""),t.wuliuItem=o[0],e.setStorageSync("wuliu_default",o[0])}}))},formatCardName:function(e){return this.Tnci.cartTypeMap[e]||"证件信息"},getMallConf:function(){var e=this;this.Tnci.getMallConf().then((function(t){e.mall_conf=t,e.showPhoneCountry=!!e.Tnci.mall_conf&&e.Tnci.mall_conf.showPhoneCountry}))},getInternationalCode:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";e.navigateTo({url:"/pages/goods/internationalCodeList?type="+i+"_"+t})},onSelectCountryCode:function(e){if(e.type)if("playerDialog"==e.type)this.$refs.playerDialogRef&&this.$refs.playerDialogRef.setCountryCode(e.tel);else if(e.type.includes("player")){var t=e.type.split("_")[1];this.buyForm.players[t].country_code=e.tel,this.mobileValid(this.buyForm.players[t],t)}else e.type.includes("contact")?(this.contact.country_code=e.tel,this.mobileValid2(1)):e.type.includes("shouhuoAddressDialog")?this.$refs.addressManageRef&&this.$refs.addressManageRef.setCountryCode(e.tel):e.type.includes("wuliuItem")&&(this.wuliuItem.country_code=e.tel)},arriveChange:function(){this.arrive_time=this.contact.arrive_time,this.$refs.popupArriveTime.open("bottom")},arriveClose:function(){this.$refs.popupArriveTime.close()},getCoupon:function(){this.couponInfo={gids:this.ginfo.goods_id_,size:this.buyForm.size,price:this.moinfo.money_info.sold_price_total,cids:this.couponList.map((function(e){return e.member_coupon_id_}))},this.couponShow=!0},couponConfirm:function(e){this.couponShow=!1,this.couponList=e},couponDel:function(e){this.couponList.splice(e,1)},getPhone:function(e,t){1==e?this.contact.mobile=this.user_phone:2==e?this.buyForm.players[t].mobile=this.user_phone:this.wuliuItem.mobile=this.user_phone},getPhoneNumber:function(t,i){var o=this,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;if(console.log("getPhoneNumber",t,i,n),t.detail.code||t.detail.encryptedData&&t.detail.iv){var s={phone_code:e.getStorageSync("login_code"),encryptedData:t.detail.encryptedData,iv:t.detail.iv,get_phone:1};this.Tnci.ajax.post("/Mall/Login/getMiniPhonea.php",s).then((function(t){var s=t.data.data.phone_info;o.user_phone=s.phone,e.setStorageSync("user_phone",s.phone),o.getPhone(i,n)}))}else this.Tnci.miniGetPhoneNumberFail(t)},getFollowInfo:function(){var e=this;this.Tnci.ajax.post("/Mall/Index/getCheckSubscribea.php").then((function(t){console.log("是否关注公众号",t),e.followWechatAccount=t.data.data.err_type}))},getfollowWechatQrcode:function(){var e=this;this.Tnci.ajax.post("/Mall/Index/getSubscribeQrcodea.php").then((function(t){t.data.ok&&(e.followQrcode=t.data.data.qrcode_url,e.$refs.popupQrcode.open())}))},gotoCancel:function(){this.$refs.popupQrcode.close(),this.pageRefresh()},gotoConfirm:function(){this.$refs.popupQrcode.close(),this.pageRefresh()}},mounted:function(){var t=this;this.getMallConf(),l.default.clearDay(),this.wuliuItem=e.getStorageSync("wuliu_default")||{country_code:86};var i=e.getStorageSync("wuliu_choose")||null;i&&(this.wuliuItem=i),this.wuliuItem.country_code=this.wuliuItem.country_code&&this.wuliuItem.country_code>0?this.wuliuItem.country_code:86,e.getStorageSync("wuliu_default")||e.getStorageSync("wuliu_choose")||this.getShouhuoList(),this.dy_goods_id=this.Tnci.getQuery("dy_goods_id")||"",this.getGinfo("","",(function(){var i=e.getStorageSync("contact_info")||null;i&&(t.contact=Object.assign({},i,{country_code:i.country_code&&i.country_code>0?i.country_code:86,email:i.email||"",arrive_time:i.arrive_time||"14:00"}),t.ginfo.contact_card_types.length>0&&t.ginfo.contact_card_types[0].value!=t.contact.card_type&&(t.contact.card_type=t.ginfo.contact_card_types[0].value,t.contact.card=""),"5"!=t.ginfo.goods_type&&(t.contact.name&&t.nameValid2(1),t.contact.mobile&&t.mobileValid2(1),t.contact.card&&t.cardValid2(1)),512&t.ginfo.open_flags&&!(256&t.ginfo.open_flags)&&(t.is_type=1)),512&t.ginfo.open_flags&&!(256&t.ginfo.open_flags)&&(t.is_type=1)})),this.getFollowInfo(),this.app_bottom=getApp().globalData.bottom,e.$on("seatchange",this.seatchange),e.$on("select_country_code",this.onSelectCountryCode),this.Tnci.member.getInfo((function(e){t.uinfo=e})),this.pageInit()},onUnload:function(){clearInterval(this.old_time),e.$off("seatchange",this.seatchange)}};t.default=c}).call(this,i(2).default,i(1).default)},201:function(e,t,i){i.r(t);var o=i(202),n=i.n(o);for(var s in o)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return o[e]}))}(s);t.default=n.a},202:function(e,t,i){},203:function(e,t,i){i.r(t);var o=i(204),n=i.n(o);for(var s in o)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return o[e]}))}(s);t.default=n.a},204:function(e,t,i){}},[[194,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/goods/buya.js");
 		__wxRoute = 'pages/goods/linka';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/linka.js';	define("pages/goods/linka.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/linka"],{205:function(e,n,o){(function(e,n){var t=o(4);o(26),t(o(25));var r=t(o(206));e.__webpack_require_UNI_MP_PLUGIN__=o,n(r.default)}).call(this,o(1).default,o(2).createPage)},206:function(e,n,o){o.r(n);var t=o(207),r=o(209);for(var a in r)["default"].indexOf(a)<0&&function(e){o.d(n,e,(function(){return r[e]}))}(a);var i=o(32),d=Object(i.default)(r.default,t.render,t.staticRenderFns,!1,null,null,null,!1,t.components,void 0);d.options.__file="pages/goods/linka.vue",n.default=d.exports},207:function(e,n,o){o.r(n);var t=o(208);o.d(n,"render",(function(){return t.render})),o.d(n,"staticRenderFns",(function(){return t.staticRenderFns})),o.d(n,"recyclableRender",(function(){return t.recyclableRender})),o.d(n,"components",(function(){return t.components}))},208:function(e,n,o){var t;o.r(n),o.d(n,"render",(function(){return r})),o.d(n,"staticRenderFns",(function(){return i})),o.d(n,"recyclableRender",(function(){return a})),o.d(n,"components",(function(){return t}));try{t={tnciError:function(){return o.e("components/tnci-error/tnci-error").then(o.bind(null,868))}}}catch(e){if(-1===e.message.indexOf("Cannot find module")||-1===e.message.indexOf(".vue"))throw e;console.error(e.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},a=!1,i=[];r._withStripped=!0},209:function(e,n,o){o.r(n);var t=o(210),r=o.n(t);for(var a in t)["default"].indexOf(a)<0&&function(e){o.d(n,e,(function(){return t[e]}))}(a);n.default=r.a},210:function(e,n,o){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o={data:function(){return{link:"",bound_top:getApp().globalData.bound_top,errType:2,errShow:!1,goods_id_:"",dy_goods_id:""}},onLoad:function(e){console.log(e.params),console.log(this.Tnci.host);var n=e.params||"";if(n){var o=JSON.parse(decodeURIComponent(n));this.goods_id_=o.goods_id,this.dy_goods_id=o.dy_goods_id||""}this.link="https://"+this.Tnci.host+"/Sys/mobileMall/checkSeat/checkSeat.html?params="+n+"&t="+Date.now()},mounted:function(){},methods:{pageRefresh:function(){this.errShow=!1},messageFn:function(n){var o="";n.detail?o=n.detail.data[0]:n.data&&(o=n.data.data.arg),o&&o.seats&&e.$emit("seatchange",o.seats)}},onShareAppMessage:function(){var n="",o=e.getStorageSync("login_id")||"";return this.goods_id_?(n="/pages/goods/infoa?goods_id="+this.goods_id_,this.dy_goods_id&&(n+="&dy_goods_id="+this.dy_goods_id),o&&(n+="&s_id="+o)):(n="/pages/index/indexa",o&&(n+="?s_id="+o)),{path:n}}};n.default=o}).call(this,o(2).default)}},[[205,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/goods/linka.js");
 		__wxRoute = 'pages/goods/linkafile';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/linkafile.js';	define("pages/goods/linkafile.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/linkafile"],{211:function(n,e,o){(function(n,e){var t=o(4);o(26),t(o(25));var r=t(o(212));n.__webpack_require_UNI_MP_PLUGIN__=o,e(r.default)}).call(this,o(1).default,o(2).createPage)},212:function(n,e,o){o.r(e);var t=o(213),r=o(215);for(var i in r)["default"].indexOf(i)<0&&function(n){o.d(e,n,(function(){return r[n]}))}(i);o(217);var u=o(32),a=Object(u.default)(r.default,t.render,t.staticRenderFns,!1,null,"f670747e",null,!1,t.components,void 0);a.options.__file="pages/goods/linkafile.vue",e.default=a.exports},213:function(n,e,o){o.r(e);var t=o(214);o.d(e,"render",(function(){return t.render})),o.d(e,"staticRenderFns",(function(){return t.staticRenderFns})),o.d(e,"recyclableRender",(function(){return t.recyclableRender})),o.d(e,"components",(function(){return t.components}))},214:function(n,e,o){var t;o.r(e),o.d(e,"render",(function(){return r})),o.d(e,"staticRenderFns",(function(){return u})),o.d(e,"recyclableRender",(function(){return i})),o.d(e,"components",(function(){return t}));try{t={uniIcons:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(o.bind(null,976))},uniPopup:function(){return o.e("uni_modules/uni-popup/components/uni-popup/uni-popup").then(o.bind(null,984))},tnciError:function(){return o.e("components/tnci-error/tnci-error").then(o.bind(null,868))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},i=!1,u=[];r._withStripped=!0},215:function(n,e,o){o.r(e);var t=o(216),r=o.n(t);for(var i in t)["default"].indexOf(i)<0&&function(n){o.d(e,n,(function(){return t[n]}))}(i);e.default=r.a},216:function(n,e,o){(function(n){var t=o(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r,i=t(o(11)),u=getApp(),a=(r={data:function(){var n;return n={link:"",url:"",bound_top:0,bound_height:0,replist:[],title:"文件预览"},(0,i.default)(n,"link",""),(0,i.default)(n,"bound_top",getApp().globalData.bound_top),(0,i.default)(n,"errType",2),(0,i.default)(n,"errShow",!1),(0,i.default)(n,"goods_id_",""),(0,i.default)(n,"dy_goods_id",""),n},onLoad:function(n){console.log(n,"option"),this.show_report(n)},mounted:function(){},methods:{showPopup:function(n){if(console.log(n,"v"),this.url=n.url,2!=n.type)this.$refs.imgPopup.open("center");else{var e=encodeURIComponent(n.url),o="/pages/goods/linkafile?url=".concat(e);this.Tnci.goto(o,"navigateTo")}},pageRefresh:function(){this.errShow=!1},pageBack:function(e){n.navigateBack({delta:1})},errBack:function(e){n.showToast({title:e,icon:"error"}),setTimeout((function(){n.navigateBack({delta:1})}),1500)},show_report:function(n){var e=this;if(n.url){var o=decodeURIComponent(n.url);return console.log(o,"paramsObject"),void(this.link=o)}this.Tnci.ajax.get("/Mall/Goods/infoa.php",{goods_id:n.ids}).then((function(n){var o=n.data.data;if(!(o.report_list&&Array.isArray(o.report_list)&&o.report_list.length>0))return e.errBack("暂无可预览的图片");o.report_list.map((function(n){n.file_list.map((function(n){n.img_url=2==n.type?"https://tncifilev1.sjdzp.com/jumpa/P/32c6hjlUUnai3i-r4wvR":n.url}))})),setTimeout((function(){e.replist=o.report_list}),0)})).catch((function(n){e.errBack(n)}))}}},(0,i.default)(r,"mounted",(function(){this.bound_top=u.globalData.bound_top,this.bound_height=u.globalData.bound_height})),(0,i.default)(r,"onShareAppMessage",(function(){var e="",o=n.getStorageSync("login_id")||"";return this.goods_id_?(e="/pages/goods/infoa?goods_id="+this.goods_id_,this.dy_goods_id&&(e+="&dy_goods_id="+this.dy_goods_id),o&&(e+="&s_id="+o)):(e="/pages/index/indexa",o&&(e+="?s_id="+o)),{path:e}})),r);e.default=a}).call(this,o(2).default)},217:function(n,e,o){o.r(e);var t=o(218),r=o.n(t);for(var i in t)["default"].indexOf(i)<0&&function(n){o.d(e,n,(function(){return t[n]}))}(i);e.default=r.a},218:function(n,e,o){}},[[211,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/goods/linkafile.js");
 		__wxRoute = 'pages/goods/schedulingLista';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/schedulingLista.js';	define("pages/goods/schedulingLista.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/schedulingLista"],{219:function(e,t,n){(function(e,t){var o=n(4);n(26),o(n(25));var i=o(n(220));e.__webpack_require_UNI_MP_PLUGIN__=n,t(i.default)}).call(this,n(1).default,n(2).createPage)},220:function(e,t,n){n.r(t);var o=n(221),i=n(223);for(var a in i)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return i[e]}))}(a);n(225);var r=n(32),s=Object(r.default)(i.default,o.render,o.staticRenderFns,!1,null,"d7bbf826",null,!1,o.components,void 0);s.options.__file="pages/goods/schedulingLista.vue",t.default=s.exports},221:function(e,t,n){n.r(t);var o=n(222);n.d(t,"render",(function(){return o.render})),n.d(t,"staticRenderFns",(function(){return o.staticRenderFns})),n.d(t,"recyclableRender",(function(){return o.recyclableRender})),n.d(t,"components",(function(){return o.components}))},222:function(e,t,n){var o;n.r(t),n.d(t,"render",(function(){return i})),n.d(t,"staticRenderFns",(function(){return r})),n.d(t,"recyclableRender",(function(){return a})),n.d(t,"components",(function(){return o}));try{o={statuCalendar:function(){return n.e("components/statu-calendar/statu-calendar").then(n.bind(null,1177))},tnciPromotion:function(){return n.e("components/tnci-promotion/tnci-promotion").then(n.bind(null,1102))},tnciBottomTabbar:function(){return Promise.all([n.e("common/vendor"),n.e("components/tnci-bottom-tabbar/tnci-bottom-tabbar")]).then(n.bind(null,882))},tnciError:function(){return n.e("components/tnci-error/tnci-error").then(n.bind(null,868))},tnciCloseShopNotice:function(){return n.e("components/tnci-close-shop-notice/tnci-close-shop-notice").then(n.bind(null,903))}}}catch(e){if(-1===e.message.indexOf("Cannot find module")||-1===e.message.indexOf(".vue"))throw e;console.error(e.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var i=function(){var e=this,t=(e.$createElement,e._self._c,0===e.dataList.length&&!e.firstSearch),n=e.__map(e.dataList,(function(t,n){return{$orig:e.__get_orig(t),m0:Number((t.suggest_price_min/1e3).toFixed(2)),m1:t.suggest_price_min!=t.suggest_price_max?Number((t.suggest_price_max/1e3).toFixed(2)):null,m2:t.market_price_min>t.suggest_price_min?Number((t.market_price_min/1e3).toFixed(2)):null}}));e.$mp.data=Object.assign({},{$root:{g0:t,l0:n}})},a=!1,r=[];i._withStripped=!0},223:function(e,t,n){n.r(t);var o=n(224),i=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);t.default=i.a},224:function(e,t,n){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=getApp(),i={components:{navbar:function(){n.e("components/navBar").then(function(){return resolve(n(875))}.bind(null,n)).catch(n.oe)}},data:function(){return{navTitle:"演出",navBack:!1,isIndex:!0,scrollHeight:"",safeHeight:"",dataList:[],searchForm:{page:1,limit:10,search:"",used_begin_time:"",goods_type:"8"},firstDay:"",level:1,bound_top:0,app_bottom:0,errType:2,errShow:!1,totalNum:0,mall_conf:{},mallRebateMainSwicth:!1,topItem:"",menuData:[],firstSearch:!0}},mounted:function(){this.menuData=e.getStorageSync("menuData")||[],this.getMallConf(),this.firstSearch=!0,this.searchList()},onReady:function(){var t=this;this.app_bottom=o.globalData.bottom,this.bound_top=o.globalData.bound_top,e.getSystemInfo({success:function(n){var o=n.windowHeight;e.createSelectorQuery().select(".sv").boundingClientRect((function(e){t.safeHeight=t.app_bottom+50,t.scrollHeight=o-e.top-t.bound_top-t.safeHeight})).exec()}})},methods:{getMallConf:function(){var t=this;this.Tnci.getMallConf().then((function(n){t.mall_conf=n,t.mallRebateMainSwicth=e.getStorageSync("mall_rebate_main_swicth")||!1}))},changeDate:function(e){this.searchForm.page=1,this.searchForm.used_begin_time=e,this.searchList()},scroll:function(e){this.topItem=""},searchList:function(){var e=this;this.data_list_more="loading",this.Tnci.ajax.get("/Mall/Goods/schedulingLista.php",this.searchForm).then((function(t){1==e.searchForm.page&&(e.dataList=[],e.firstSearch&&(e.firstDay=e.Tnci.getFormatDate(new Date(1e3*t.data.params.used_begin_time),"Y-m-d"),e.$refs.mstatucalendar.initView(e.firstDay),e.firstSearch=!1),e.topItem="all"),e.Tnci.each(t.data.data||[],(function(t,n){var o=(n.suggest_price_min/1e3/(n.market_price_min/1e3)).toFixed(2);if(o=o<1?(10*o).toFixed(1):0,n.discount=o,n.shop_list.length>0){var i=n.shop_list[0].city_txt;(i.includes("直辖")||i.includes("市辖"))&&(i=n.shop_list[0].prov_txt),n.area_info=i.replace("市","").replace("省","").replace("区","");var a=n.shop_list[0].area_txt;(a.includes("直辖")||a.includes("市辖"))&&(a=""),a.includes("族自治县")&&(a=a.slice(0,2)),a.length>2&&(a=a.replace("区","").replace("市","").replace("县","")),a&&(a=" · "+a),n.area3=a}var r=Number(n.num_sold);n.pro_sold=r>0?r>1e4?Math.round(r/1e3)/10+"w":r:"";var s=Number(n.num_total);n.pro_num=s>999?"充足":s,e.dataList.push(n)})),e.data_list_more=t.data.params.has_more?"more":"no-more"}))},searchListMore:function(){"more"===this.data_list_more&&(this.searchForm.page++,this.searchList())},goDetail:function(e){var t="/pages/goods/infoa?goods_id=".concat(e.goods_id_);e.douyin_info&&(t+="&dy_goods_id=".concat(e.douyin_info.dy_goods_id_)),this.Tnci.goto(t,"navigateTo")},pageRefresh:function(){this.firstSearch=!0,this.errShow=!1,this.searchForm={page:1,limit:10,search:"",used_begin_time:"",goods_type:"8"},this.dataList=[],this.searchList(),this.getMallConf()}}};t.default=i}).call(this,n(2).default)},225:function(e,t,n){n.r(t);var o=n(226),i=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);t.default=i.a},226:function(e,t,n){}},[[219,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/goods/schedulingLista.js");
 		__wxRoute = 'pages/goods/internationalCodeList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/internationalCodeList.js';	define("pages/goods/internationalCodeList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/internationalCodeList"],{227:function(Y,Z,L){(function(Y,Z){var X=L(4);L(26),X(L(25));var J=X(L(228));Y.__webpack_require_UNI_MP_PLUGIN__=L,Z(J.default)}).call(this,L(1).default,L(2).createPage)},228:function(Y,Z,L){L.r(Z);var X=L(229),J=L(231);for(var S in J)["default"].indexOf(S)<0&&function(Y){L.d(Z,Y,(function(){return J[Y]}))}(S);L(234);var C=L(32),Q=Object(C.default)(J.default,X.render,X.staticRenderFns,!1,null,"636e40f7",null,!1,X.components,void 0);Q.options.__file="pages/goods/internationalCodeList.vue",Z.default=Q.exports},229:function(Y,Z,L){L.r(Z);var X=L(230);L.d(Z,"render",(function(){return X.render})),L.d(Z,"staticRenderFns",(function(){return X.staticRenderFns})),L.d(Z,"recyclableRender",(function(){return X.recyclableRender})),L.d(Z,"components",(function(){return X.components}))},230:function(Y,Z,L){L.r(Z),L.d(Z,"render",(function(){return X})),L.d(Z,"staticRenderFns",(function(){return S})),L.d(Z,"recyclableRender",(function(){return J})),L.d(Z,"components",(function(){}));var X=function(){var Y=this,Z=(Y.$createElement,Y._self._c,Y.isSearch?Y.searchResult.length:null),L=Y.isSearch?Y.searchResult.length:null;Y._isMounted||(Y.e0=function(Z){Y.showMore=!Y.showMore}),Y.$mp.data=Object.assign({},{$root:{g0:Z,g1:L}})},J=!1,S=[];X._withStripped=!0},231:function(Y,Z,L){L.r(Z);var X=L(232),J=L.n(X);for(var S in X)["default"].indexOf(S)<0&&function(Y){L.d(Z,Y,(function(){return X[Y]}))}(S);Z.default=J.a},232:function(Y,Z,L){(function(Y){var X=L(4);Object.defineProperty(Z,"__esModule",{value:!0}),Z.default=void 0;var J=X(L(13)),S=X(L(11)),C=X(L(233)),Q={data:function(){var Y;return{type:"",safeHeight:getApp().globalData.bottom,searchForm:{search:""},isSearch:!1,searchResult:[],showMore:!1,charsABC:["A","B","D","E","F","G","H","J","K","L","M","N","P","Q","R","S","T","W","X","Y","Z"],strChineseFirstPY:"YDYQSXMWZSSXJBYMGCCZQPSSQBYCDSCDQLDYLYBSSJGYZZJJFKCCLZDHWDWZJLJPFYYNWJJTMYHZWZHFLZPPQHGSCYYYNJQYXXGJHHSDSJNKKTMOMLCRXYPSNQSECCQZGGLLYJLMYZZSECYKYYHQWJSSGGYXYZYJWWKDJHYCHMYXJTLXJYQBYXZLDWRDJRWYSRLDZJPCBZJJBRCFTLECZSTZFXXZHTRQHYBDLYCZSSYMMRFMYQZPWWJJYFCRWFDFZQPYDDWYXKYJAWJFFXYPSFTZYHHYZYSWCJYXSCLCXXWZZXNBGNNXBXLZSZSBSGPYSYZDHMDZBQBZCWDZZYYTZHBTSYYBZGNTNXQYWQSKBPHHLXGYBFMJEBJHHGQTJCYSXSTKZHLYCKGLYSMZXYALMELDCCXGZYRJXSDLTYZCQKCNNJWHJTZZCQLJSTSTBNXBTYXCEQXGKWJYFLZQLYHYXSPSFXLMPBYSXXXYDJCZYLLLSJXFHJXPJBTFFYABYXBHZZBJYZLWLCZGGBTSSMDTJZXPTHYQTGLJSCQFZKJZJQNLZWLSLHDZBWJNCJZYZSQQYCQYRZCJJWYBRTWPYFTWEXCSKDZCTBZHYZZYYJXZCFFZZMJYXXSDZZOTTBZLQWFCKSZSXFYRLNYJMBDTHJXSQQCCSBXYYTSYFBXDZTGBCNSLCYZZPSAZYZZSCJCSHZQYDXLBPJLLMQXTYDZXSQJTZPXLCGLQTZWJBHCTSYJSFXYEJJTLBGXSXJMYJQQPFZASYJNTYDJXKJCDJSZCBARTDCLYJQMWNQNCLLLKBYBZZSYHQQLTWLCCXTXLLZNTYLNEWYZYXCZXXGRKRMTCNDNJTSYYSSDQDGHSDBJGHRWRQLYBGLXHLGTGXBQJDZPYJSJYJCTMRNYMGRZJCZGJMZMGXMPRYXKJNYMSGMZJYMKMFXMLDTGFBHCJHKYLPFMDXLQJJSMTQGZSJLQDLDGJYCALCMZCSDJLLNXDJFFFFJCZFMZFFPFKHKGDPSXKTACJDHHZDDCRRCFQYJKQCCWJDXHWJLYLLZGCFCQDSMLZPBJJPLSBCJGGDCKKDEZSQCCKJGCGKDJTJDLZYCXKLQSCGJCLTFPCQCZGWPJDQYZJJBYJHSJDZWGFSJGZKQCCZLLPSPKJGQJHZZLJPLGJGJJTHJJYJZCZMLZLYQBGJWMLJKXZDZNJQSYZMLJLLJKYWXMKJLHSKJGBMCLYYMKXJQLBMLLKMDXXKWYXYSLMLPSJQQJQXYXFJTJDXMXXLLCXQBSYJBGWYMBGGBCYXPJYGPEPFGDJGBHBNSQJYZJKJKHXQFGQZKFHYGKHDKLLSDJQXPQYKYBNQSXQNSZSWHBSXWHXWBZZXDMNSJBSBKBBZKLYLXGWXDRWYQZMYWSJQLCJXXJXKJEQXSCYETLZHLYYYSDZPAQYZCMTLSHTZCFYZYXYLJSDCJQAGYSLCQLYYYSHMRQQKLDXZSCSSSYDYCJYSFSJBFRSSZQSBXXPXJYSDRCKGJLGDKZJZBDKTCSYQPYHSTCLDJDHMXMCGXYZHJDDTMHLTXZXYLYMOHYJCLTYFBQQXPFBDFHHTKSQHZYYWCNXXCRWHOWGYJLEGWDQCWGFJYCSNTMYTOLBYGWQWESJPWNMLRYDZSZTXYQPZGCWXHNGPYXSHMYQJXZTDPPBFYHZHTJYFDZWKGKZBLDNTSXHQEEGZZYLZMMZYJZGXZXKHKSTXNXXWYLYAPSTHXDWHZYMPXAGKYDXBHNHXKDPJNMYHYLPMGOCSLNZHKXXLPZZLBMLSFBHHGYGYYGGBHSCYAQTYWLXTZQCEZYDQDQMMHTKLLSZHLSJZWFYHQSWSCWLQAZYNYTLSXTHAZNKZZSZZLAXXZWWCTGQQTDDYZTCCHYQZFLXPSLZYGPZSZNGLNDQTBDLXGTCTAJDKYWNSYZLJHHZZCWNYYZYWMHYCHHYXHJKZWSXHZYXLYSKQYSPSLYZWMYPPKBYGLKZHTYXAXQSYSHXASMCHKDSCRSWJPWXSGZJLWWSCHSJHSQNHCSEGNDAQTBAALZZMSSTDQJCJKTSCJAXPLGGXHHGXXZCXPDMMHLDGTYBYSJMXHMRCPXXJZCKZXSHMLQXXTTHXWZFKHCCZDYTCJYXQHLXDHYPJQXYLSYYDZOZJNYXQEZYSQYAYXWYPDGXDDXSPPYZNDLTWRHXYDXZZJHTCXMCZLHPYYYYMHZLLHNXMYLLLMDCPPXHMXDKYCYRDLTXJCHHZZXZLCCLYLNZSHZJZZLNNRLWHYQSNJHXYNTTTKYJPYCHHYEGKCTTWLGQRLGGTGTYGYHPYHYLQYQGCWYQKPYYYTTTTLHYHLLTYTTSPLKYZXGZWGPYDSSZZDQXSKCQNMJJZZBXYQMJRTFFBTKHZKBXLJJKDXJTLBWFZPPTKQTZTGPDGNTPJYFALQMKGXBDCLZFHZCLLLLADPMXDJHLCCLGYHDZFGYDDGCYYFGYDXKSSEBDHYKDKDKHNAXXYBPBYYHXZQGAFFQYJXDMLJCSQZLLPCHBSXGJYNDYBYQSPZWJLZKSDDTACTBXZDYZYPJZQSJNKKTKNJDJGYYPGTLFYQKASDNTCYHBLWDZHBBYDWJRYGKZYHEYYFJMSDTYFZJJHGCXPLXHLDWXXJKYTCYKSSSMTWCTTQZLPBSZDZWZXGZAGYKTYWXLHLSPBCLLOQMMZSSLCMBJCSZZKYDCZJGQQDSMCYTZQQLWZQZXSSFPTTFQMDDZDSHDTDWFHTDYZJYQJQKYPBDJYYXTLJHDRQXXXHAYDHRJLKLYTWHLLRLLRCXYLBWSRSZZSYMKZZHHKYHXKSMDSYDYCJPBZBSQLFCXXXNXKXWYWSDZYQOGGQMMYHCDZTTFJYYBGSTTTYBYKJDHKYXBELHTYPJQNFXFDYKZHQKZBYJTZBXHFDXKDASWTAWAJLDYJSFHBLDNNTNQJTJNCHXFJSRFWHZFMDRYJYJWZPDJKZYJYMPCYZNYNXFBYTFYFWYGDBNZZZDNYTXZEMMQBSQEHXFZMBMFLZZSRXYMJGSXWZJSPRYDJSJGXHJJGLJJYNZZJXHGXKYMLPYYYCXYTWQZSWHWLYRJLPXSLSXMFSWWKLCTNXNYNPSJSZHDZEPTXMYYWXYYSYWLXJQZQXZDCLEEELMCPJPCLWBXSQHFWWTFFJTNQJHJQDXHWLBYZNFJLALKYYJLDXHHYCSTYYWNRJYXYWTRMDRQHWQCMFJDYZMHMYYXJWMYZQZXTLMRSPWWCHAQBXYGZYPXYYRRCLMPYMGKSJSZYSRMYJSNXTPLNBAPPYPYLXYYZKYNLDZYJZCZNNLMZHHARQMPGWQTZMXXMLLHGDZXYHXKYXYCJMFFYYHJFSBSSQLXXNDYCANNMTCJCYPRRNYTYQNYYMBMSXNDLYLYSLJRLXYSXQMLLYZLZJJJKYZZCSFBZXXMSTBJGNXYZHLXNMCWSCYZYFZLXBRNNNYLBNRTGZQYSATSWRYHYJZMZDHZGZDWYBSSCSKXSYHYTXXGCQGXZZSHYXJSCRHMKKBXCZJYJYMKQHZJFNBHMQHYSNJNZYBKNQMCLGQHWLZNZSWXKHLJHYYBQLBFCDSXDLDSPFZPSKJYZWZXZDDXJSMMEGJSCSSMGCLXXKYYYLNYPWWWGYDKZJGGGZGGSYCKNJWNJPCXBJJTQTJWDSSPJXZXNZXUMELPXFSXTLLXCLJXJJLJZXCTPSWXLYDHLYQRWHSYCSQYYBYAYWJJJQFWQCQQCJQGXALDBZZYJGKGXPLTZYFXJLTPADKYQHPMATLCPDCKBMTXYBHKLENXDLEEGQDYMSAWHZMLJTWYGXLYQZLJEEYYBQQFFNLYXRDSCTGJGXYYNKLLYQKCCTLHJLQMKKZGCYYGLLLJDZGYDHZWXPYSJBZKDZGYZZHYWYFQYTYZSZYEZZLYMHJJHTSMQWYZLKYYWZCSRKQYTLTDXWCTYJKLWSQZWBDCQYNCJSRSZJLKCDCDTLZZZACQQZZDDXYPLXZBQJYLZLLLQDDZQJYJYJZYXNYYYNYJXKXDAZWYRDLJYYYRJLXLLDYXJCYWYWNQCCLDDNYYYNYCKCZHXXCCLGZQJGKWPPCQQJYSBZZXYJSQPXJPZBSBDSFNSFPZXHDWZTDWPPTFLZZBZDMYYPQJRSDZSQZSQXBDGCPZSWDWCSQZGMDHZXMWWFYBPDGPHTMJTHZSMMBGZMBZJCFZWFZBBZMQCFMBDMCJXLGPNJBBXGYHYYJGPTZGZMQBQTCGYXJXLWZKYDPDYMGCFTPFXYZTZXDZXTGKMTYBBCLBJASKYTSSQYYMSZXFJEWLXLLSZBQJJJAKLYLXLYCCTSXMCWFKKKBSXLLLLJYXTYLTJYYTDPJHNHNNKBYQNFQYYZBYYESSESSGDYHFHWTCJBSDZZTFDMXHCNJZYMQWSRYJDZJQPDQBBSTJGGFBKJBXTGQHNGWJXJGDLLTHZHHYYYYYYSXWTYYYCCBDBPYPZYCCZYJPZYWCBDLFWZCWJDXXHYHLHWZZXJTCZLCDPXUJCZZZLYXJJTXPHFXWPYWXZPTDZZBDZCYHJHMLXBQXSBYLRDTGJRRCTTTHYTCZWMXFYTWWZCWJWXJYWCSKYBZSCCTZQNHXNWXXKHKFHTSWOCCJYBCMPZZYKBNNZPBZHHZDLSYDDYTYFJPXYNGFXBYQXCBHXCPSXTYZDMKYSNXSXLHKMZXLYHDHKWHXXSSKQYHHCJYXGLHZXCSNHEKDTGZXQYPKDHEXTYKCNYMYYYPKQYYYKXZLTHJQTBYQHXBMYHSQCKWWYLLHCYYLNNEQXQWMCFBDCCMLJGGXDQKTLXKGNQCDGZJWYJJLYHHQTTTNWCHMXCXWHWSZJYDJCCDBQCDGDNYXZTHCQRXCBHZTQCBXWGQWYYBXHMBYMYQTYEXMQKYAQYRGYZSLFYKKQHYSSQYSHJGJCNXKZYCXSBXYXHYYLSTYCXQTHYSMGSCPMMGCCCCCMTZTASMGQZJHKLOSQYLSWTMXSYQKDZLJQQYPLSYCZTCQQPBBQJZCLPKHQZYYXXDTDDTSJCXFFLLCHQXMJLWCJCXTSPYCXNDTJSHJWXDQQJSKXYAMYLSJHMLALYKXCYYDMNMDQMXMCZNNCYBZKKYFLMCHCMLHXRCJJHSYLNMTJZGZGYWJXSRXCWJGJQHQZDQJDCJJZKJKGDZQGJJYJYLXZXXCDQHHHEYTMHLFSBDJSYYSHFYSTCZQLPBDRFRZTZYKYWHSZYQKWDQZRKMSYNBCRXQBJYFAZPZZEDZCJYWBCJWHYJBQSZYWRYSZPTDKZPFPBNZTKLQYHBBZPNPPTYZZYBQNYDCPJMMCYCQMCYFZZDCMNLFPBPLNGQJTBTTNJZPZBBZNJKLJQYLNBZQHKSJZNGGQSZZKYXSHPZSNBCGZKDDZQANZHJKDRTLZLSWJLJZLYWTJNDJZJHXYAYNCBGTZCSSQMNJPJYTYSWXZFKWJQTKHTZPLBHSNJZSYZBWZZZZLSYLSBJHDWWQPSLMMFBJDWAQYZTCJTBNNWZXQXCDSLQGDSDPDZHJTQQPSWLYYJZLGYXYZLCTCBJTKTYCZJTQKBSJLGMGZDMCSGPYNJZYQYYKNXRPWSZXMTNCSZZYXYBYHYZAXYWQCJTLLCKJJTJHGDXDXYQYZZBYWDLWQCGLZGJGQRQZCZSSBCRPCSKYDZNXJSQGXSSJMYDNSTZTPBDLTKZWXQWQTZEXNQCZGWEZKSSBYBRTSSSLCCGBPSZQSZLCCGLLLZXHZQTHCZMQGYZQZNMCOCSZJMMZSQPJYGQLJYJPPLDXRGZYXCCSXHSHGTZNLZWZKJCXTCFCJXLBMQBCZZWPQDNHXLJCTHYZLGYLNLSZZPCXDSCQQHJQKSXZPBAJYEMSMJTZDXLCJYRYYNWJBNGZZTMJXLTBSLYRZPYLSSCNXPHLLHYLLQQZQLXYMRSYCXZLMMCZLTZSDWTJJLLNZGGQXPFSKYGYGHBFZPDKMWGHCXMSGDXJMCJZDYCABXJDLNBCDQYGSKYDQTXDJJYXMSZQAZDZFSLQXYJSJZYLBTXXWXQQZBJZUFBBLYLWDSLJHXJYZJWTDJCZFQZQZZDZSXZZQLZCDZFJHYSPYMPQZMLPPLFFXJJNZZYLSJEYQZFPFZKSYWJJJHRDJZZXTXXGLGHYDXCSKYSWMMZCWYBAZBJKSHFHJCXMHFQHYXXYZFTSJYZFXYXPZLCHMZMBXHZZSXYFYMNCWDABAZLXKTCSHHXKXJJZJSTHYGXSXYYHHHJWXKZXSSBZZWHHHCWTZZZPJXSNXQQJGZYZYWLLCWXZFXXYXYHXMKYYSWSQMNLNAYCYSPMJKHWCQHYLAJJMZXHMMCNZHBHXCLXTJPLTXYJHDYYLTTXFSZHYXXSJBJYAYRSMXYPLCKDUYHLXRLNLLSTYZYYQYGYHHSCCSMZCTZQXKYQFPYYRPFFLKQUNTSZLLZMWWTCQQYZWTLLMLMPWMBZSSTZRBPDDTLQJJBXZCSRZQQYGWCSXFWZLXCCRSZDZMCYGGDZQSGTJSWLJMYMMZYHFBJDGYXCCPSHXNZCSBSJYJGJMPPWAFFYFNXHYZXZYLREMZGZCYZSSZDLLJCSQFNXZKPTXZGXJJGFMYYYSNBTYLBNLHPFZDCYFBMGQRRSSSZXYSGTZRNYDZZCDGPJAFJFZKNZBLCZSZPSGCYCJSZLMLRSZBZZLDLSLLYSXSQZQLYXZLSKKBRXBRBZCYCXZZZEEYFGKLZLYYHGZSGZLFJHGTGWKRAAJYZKZQTSSHJJXDCYZUYJLZYRZDQQHGJZXSSZBYKJPBFRTJXLLFQWJHYLQTYMBLPZDXTZYGBDHZZRBGXHWNJTJXLKSCFSMWLSDQYSJTXKZSCFWJLBXFTZLLJZLLQBLSQMQQCGCZFPBPHZCZJLPYYGGDTGWDCFCZQYYYQYSSCLXZSKLZZZGFFCQNWGLHQYZJJCZLQZZYJPJZZBPDCCMHJGXDQDGDLZQMFGPSYTSDYFWWDJZJYSXYYCZCYHZWPBYKXRYLYBHKJKSFXTZJMMCKHLLTNYYMSYXYZPYJQYCSYCWMTJJKQYRHLLQXPSGTLYYCLJSCPXJYZFNMLRGJJTYZBXYZMSJYJHHFZQMSYXRSZCWTLRTQZSSTKXGQKGSPTGCZNJSJCQCXHMXGGZTQYDJKZDLBZSXJLHYQGGGTHQSZPYHJHHGYYGKGGCWJZZYLCZLXQSFTGZSLLLMLJSKCTBLLZZSZMMNYTPZSXQHJCJYQXYZXZQZCPSHKZZYSXCDFGMWQRLLQXRFZTLYSTCTMJCXJJXHJNXTNRZTZFQYHQGLLGCXSZSJDJLJCYDSJTLNYXHSZXCGJZYQPYLFHDJSBPCCZHJJJQZJQDYBSSLLCMYTTMQTBHJQNNYGKYRQYQMZGCJKPDCGMYZHQLLSLLCLMHOLZGDYYFZSLJCQZLYLZQJESHNYLLJXGJXLYSYYYXNBZLJSSZCQQCJYLLZLTJYLLZLLBNYLGQCHXYYXOXCXQKYJXXXYKLXSXXYQXCYKQXQCSGYXXYQXYGYTQOHXHXPYXXXULCYEYCHZZCBWQBBWJQZSCSZSSLZYLKDESJZWMYMCYTSDSXXSCJPQQSQYLYYZYCMDJDZYWCBTJSYDJKCYDDJLBDJJSODZYSYXQQYXDHHGQQYQHDYXWGMMMAJDYBBBPPBCMUUPLJZSMTXERXJMHQNUTPJDCBSSMSSSTKJTSSMMTRCPLZSZMLQDSDMJMQPNQDXCFYNBFSDQXYXHYAYKQYDDLQYYYSSZBYDSLNTFQTZQPZMCHDHCZCWFDXTMYQSPHQYYXSRGJCWTJTZZQMGWJJTJHTQJBBHWZPXXHYQFXXQYWYYHYSCDYDHHQMNMTMWCPBSZPPZZGLMZFOLLCFWHMMSJZTTDHZZYFFYTZZGZYSKYJXQYJZQBHMBZZLYGHGFMSHPZFZSNCLPBQSNJXZSLXXFPMTYJYGBXLLDLXPZJYZJYHHZCYWHJYLSJEXFSZZYWXKZJLUYDTMLYMQJPWXYHXSKTQJEZupxXZHHMHWQPWQLYJJQJJZSZCPHJLCHHNXJLQWZJHBMZYXBDHHYPZLHLHLGFWLCHYYTLHJXCJMSCPXSTKPNHQXSRTYXXTESYJCTLSSLSTDLLLWWYHDHRJZSFGXTSYCZYNYHTDHWJSLHTZDQDJZXXQHGYLTZPHCSQFCLNJTCLZPFSTPDYNYLGMJLLYCQHYSSHCHYLHQYQTMZYPBYWRFQYKQSYSLZDQJMPXYYSSRHZJNYWTQDFZBWWTWWRXCWHGYHXMKMYYYQMSMZHNGCEPMLQQMTCWCTMMPXJPJJHFXYYZSXZHTYBMSTSYJTTQQQYYLHYNPYQZLCYZHZWSMYLKFJXLWGXYPJYTYSYXYMZCKTTWLKSMZSYLMPWLZWXWQZSSAQSYXYRHSSNTSRAPXCPWCMGDXHXZDZYFJHGZTTSBJHGYZSZYSMYCLLLXBTYXHBBZJKSSDMALXHYCFYGMQYPJYCQXJLLLJGSLZGQLYCJCCZOTYXMTMTTLLWTGPXYMZMKLPSZZZXHKQYSXCTYJZYHXSHYXZKXLZWPSQPYHJWPJPWXQQYLXSDHMRSLZZYZWTTCYXYSZZSHBSCCSTPLWSSCJCHNLCGCHSSPHYLHFHHXJSXYLLNYLSZDHZXYLSXLWZYKCLDYAXZCMDDYSPJTQJZLNWQPSSSWCTSTSZLBLNXSMNYYMJQBQHRZWTYYDCHQLXKPZWBGQYBKFCMZWPZLLYYLSZYDWHXPSBCMLJBSCGBHXLQHYRLJXYSWXWXZSLDFHLSLYNJLZYFLYJYCDRJLFSYZFSLLCQYQFGJYHYXZLYLMSTDJCYHBZLLNWLXXYGYYHSMGDHXXHHLZZJZXCZZZCYQZFNGWPYLCPKPYYPMCLQKDGXZGGWQBDXZZKZFBXXLZXJTPJPTTBYTSZZDWSLCHZHSLTYXHQLHYXXXYYZYSWTXZKHLXZXZPYHGCHKCFSYHUTJRLXFJXPTZTWHPLYXFCRHXSHXKYXXYHZQDXQWULHYHMJTBFLKHTXCWHJFWJCFPQRYQXCYYYQYGRPYWSGSUNGWCHKZDXYFLXXHJJBYZWTSXXNCYJJYMSWZJQRMHXZWFQSYLZJZGBHYNSLBGTTCSYBYXXWXYHXYYXNSQYXMQYWRGYQLXBBZLJSYLPSYTJZYHYZAWLRORJMKSCZJXXXYXCHDYXRYXXJDTSQFXLYLTSFFYXLMTYJMJUYYYXLTZCSXQZQHZXLYYXZHDNBRXXXJCTYHLBRLMBRLLAXKYLLLJLYXXLYCRYLCJTGJCMTLZLLCYZZPZPCYAWHJJFYBDYYZSMPCKZDQYQPBPCJPDCYZMDPBCYYDYCNNPLMTMLRMFMMGWYZBSJGYGSMZQQQZTXMKQWGXLLPJGZBQCDJJJFPKJKCXBLJMSWMDTQJXLDLPPBXCWRCQFBFQJCZAHZGMYKPHYYHZYKNDKZMBPJYXPXYHLFPNYYGXJDBKXNXHJMZJXSTRSTLDXSKZYSYBZXJLXYSLBZYSLHXJPFXPQNBYLLJQKYGZMCYZZYMCCSLCLHZFWFWYXZMWSXTYNXJHPYYMCYSPMHYSMYDYSHQYZCHMJJMZCAAGCFJBBHPLYZYLXXSDJGXDHKXXTXXNBHRMLYJSLTXMRHNLXQJXYZLLYSWQGDLBJHDCGJYQYCMHWFMJYBMBYJYJWYMDPWHXQLDYGPDFXXBCGJSPCKRSSYZJMSLBZZJFLJJJLGXZGYXYXLSZQYXBEXYXHGCXBPLDYHWETTWWCJMBTXCHXYQXLLXFLYXLLJLSSFWDPZSMYJCLMWYTCZPCHQEKCQBWLCQYDPLQPPQZQFJQDJHYMMCXTXDRMJWRHXCJZYLQXDYYNHYYHRSLSRSYWWZJYMTLTLLGTQCJZYABTCKZCJYCCQLJZQXALMZYHYWLWDXZXQDLLQSHGPJFJLJHJABCQZDJGTKHSSTCYJLPSWZLXZXRWGLDLZRLZXTGSLLLLZLYXXWGDZYGBDPHZPBRLWSXQBPFDWOFMWHLYPCBJCCLDMBZPBZZLCYQXLDOMZBLZWPDWYYGDSTTHCSQSCCRSSSYSLFYBFNTYJSZDFNDPDHDZZMBBLSLCMYFFGTJJQWFTMTPJWFNLBZCMMJTGBDZLQLPYFHYYMJYLSDCHDZJWJCCTLJCLDTLJJCPDDSQDSSZYBNDBJLGGJZXSXNLYCYBJXQYCBYLZCFZPPGKCXZDZFZTJJFJSJXZBNZYJQTTYJYHTYCZHYMDJXTTMPXSPLZCDWSLSHXYPZGTFMLCJTYCBPMGDKWYCYZCDSZZYHFLYCTYGWHKJYYLSJCXGYWJCBLLCSNDDBTZBSCLYZCZZSSQDLLMQYYHFSLQLLXFTYHABXGWNYWYYPLLSDLDLLBJCYXJZMLHLJDXYYQYTDLLLBUGBFDFBBQJZZMDPJHGCLGMJJPGAEHHBWCQXAXHHHZCHXYPHJAXHLPHJPGPZJQCQZGJJZZUZDMQYYBZZPHYHYBWHAZYJHYKFGDPFQSDLZMLJXKXGALXZDAGLMDGXMWZQYXXDXXPFDMMSSYMPFMDMMKXKSYZYSHDZKXSYSMMZZZMSYDNZZCZXFPLSTMZDNMXCKJMZTYYMZMZZMSXHHDCZJEMXXKLJSTLWLSQLYJZLLZJSSDPPMHNLZJCZYHMXXHGZCJMDHXTKGRMXFWMCGMWKDTKSXQMMMFZZYDKMSCLCMPCGMHSPXQPZDSSLCXKYXTWLWJYAHZJGZQMCSNXYYMMPMLKJXMHLMLQMXCTKZMJQYSZJSYSZHSYJZJCDAJZYBSDQJZGWZQQXFKDMSDJLFWEHKZQKJPEYPZYSZCDWYJFFMZZYLTTDZZEFMZLBNPPLPLPEPSZALLTYLKCKQZKGENQLWAGYXYDPXLHSXQQWQCQXQCLHYXXMLYCCWLYMQYSKGCHLCJNSZKPYZKCQZQLJPDMDZHLASXLBYDWQLWDNBQCRYDDZTJYBKBWSZDXDTNPJDTCTQDFXQQMGNXECLTTBKPWSLCTYQLPWYZZKLPYGZCQQPLLKCCYLPQMZCZQCLJSLQZDJXLDDHPZQDLJJXZQDXYZQKZLJCYQDYJPPYPQYKJYRMPCBYMCXKLLZLLFQPYLLLMBSGLCYSSLRSYSQTMXYXZQZFDZUYSYZTFFMZZSMZQHZSSCCMLYXWTPZGXZJGZGSJSGKDDHTQGGZLLBJDZLCBCHYXYZHZFYWXYZYMSDBZZYJGTSMTFXQYXQSTDGSLNXDLRYZZLRYYLXQHTXSRTZNGZXBNQQZFMYKMZJBZYMKBPNLYZPBLMCNQYZZZSJZHJCTZKHYZZJRDYZHNPXGLFZTLKGJTCTSSYLLGZRZBBQZZKLPKLCZYSSUYXBJFPNJZZXCDWXZYJXZZDJJKGGRSRJKMSMZJLSJYWQSKYHQJSXPJZZZLSNSHRNYPZTWCHKLPSRZLZXYJQXQKYSJYCZTLQZYBBYBWZPQDWWYZCYTJCJXCKCWDKKZXSGKDZXWWYYJQYYTCYTDLLXWKCZKKLCCLZCQQDZLQLCSFQCHQHSFSMQZZLNBJJZBSJHTSZDYSJQJPDLZCDCWJKJZZLPYCGMZWDJJBSJQZSYZYHHXJPBJYDSSXDZNCGLQMBTSFSBPDZDLZNFGFJGFSMPXJQLMBLGQCYYXBQKDJJQYRFKZTJDHCZKLBSDZCFJTPLLJGXHYXZCSSZZXSTJYGKGCKGYOQXJPLZPBPGTGYJZGHZQZZLBJLSQFZGKQQJZGYCZBZQTLDXRJXBSXXPZXHYZYCLWDXJJHXMFDZPFZHQHQMQGKSLYHTYCGFRZGNQXCLPDLBZCSCZQLLJBLHBZCYPZZPPDYMZZSGYHCKCPZJGSLJLNSCDSLDLXBMSTLDDFJMKDJDHZLZXLSZQPQPGJLLYBDSZGQLBZLSLKYYHZTTNTJYQTZZPSZQZTLLJTYYLLQLLQYZQLBDZLSLYYZYMDFSZSNHLXZNCZQZPBWSKRFBSYZMTHBLGJPMCZZLSTLXSHTCSYZLZBLFEQHLXFLCJLYLJQCBZLZJHHSSTBRMHXZHJZCLXFNBGXGTQJCZTMSFZKJMSSNXLJKBHSJXNTNLZDNTLMSJXGZJYJCZXYJYJWRWWQNZTNFJSZPZSHZJFYRDJSFSZJZBJFZQZZHZLXFYSBZQLZSGYFTZDCSZXZJBQMSZKJRHYJZCKMJKHCHGTXKXQGLXPXFXTRTYLXJXHDTSJXHJZJXZWZLCQSBTXWXGXTXXHXFTSDKFJHZYJFJXRZSDLLLTQSQQZQWZXSYQTWGWBZCGZLLYZBCLMQQTZHZXZXLJFRMYZFLXYSQXXJKXRMQDZDMMYYBSQBHGZMWFWXGMXLZPYYTGZYCCDXYZXYWGSYJYZNBHPZJSQSYXSXRTFYZGRHZTXSZZTHCBFCLSYXZLZQMZLMPLMXZJXSFLBYZMYQHXJSXRXSQZZZSSLYFRCZJRCRXHHZXQYDYHXSJJHZCXZBTYNSYSXJBQLPXZQPYMLXZKYXLXCJLCYSXXZZLXDLLLJJYHZXGYJWKJRWYHCPSGNRZLFZWFZZNSXGXFLZSXZZZBFCSYJDBRJKRDHHGXJLJJTGXJXXSTJTJXLYXQFCSGSWMSBCTLQZZWLZZKXJMLTMJYHSDDBXGZHDLBMYJFRZFSGCLYJBPMLYSMSXLSZJQQHJZFXGFQFQBPXZGYYQXGZTCQWYLTLGWSGWHRLFSFGZJMGMGBGTJFSYZZGZYZAFLSSPMLPFLCWBJZCLJJMZLPJJLYMQDMYYYFBGYGYZMLYZDXQYXRQQQHSYYYQXYLJTYXFSFSLLGNQCYHYCWFHCCCFXPYLYPLLZYXXXXXKQHHXSHJZCFZSCZJXCPZWHHHHHAPYLQALPQAFYHXDYLUKMZQGGGDDESRNNZLTZGCHYPPYSQJJHCLLJTOLNJPZLJLHYMHEYDYDSQYCDDHGZUNDZCLZYZLLZNTNYZGSLHSLPJJBDGWXPCDUTJCKLKCLWKLLCASSTKZZDNQNTTLYYZSSYSSZZRYLJQKCQDHHCRXRZYDGRGCWCGZQFFFPPJFZYNAKRGYWYQPQXXFKJTSZZXSWZDDFBBXTBGTZKZNPZZPZXZPJSZBMQHKCYXYLDKLJNYPKYGHGDZJXXEAHPNZKZTZCMXCXMMJXNKSZQNMNLWBWWXJKYHCPSTMCSQTZJYXTPCTPDTNNPGLLLZSJLSPBLPLQHDTNJNLYYRSZFFJFQWDPHZDWMRZCCLODAXNSSNYZRESTYJWJYJDBCFXNMWTTBYLWSTSZGYBLJPXGLBOCLHPCBJLTMXZLJYLZXCLTPNCLCKXTPZJSWCYXSFYSZDKNTLBYJCYJLLSTGQCBXRYZXBXKLYLHZLQZLNZCXWJZLJZJNCJHXMNZZGJZZXTZJXYCYYCXXJYYXJJXSSSJSTSSTTPPGQTCSXWZDCSYFPTFBFHFBBLZJCLZZDBXGCXLQPXKFZFLSYLTUWBMQJHSZBMDDBCYSCCLDXYCDDQLYJJWMQLLCSGLJJSYFPYYCCYLTJANTJJPWYCMMGQYYSXDXQMZHSZXPFTWWZQSWQRFKJLZJQQYFBRXJHHFWJJZYQAZMYFRHCYYBYQWLPEXCCZSTYRLTTDMQLYKMBBGMYYJPRKZNPBSXYXBHYZDJDNGHPMFSGMWFZMFQMMBCMZZCJJLCNUXYQLMLRYGQZCYXZLWJGCJCGGMCJNFYZZJHYCPRRCMTZQZXHFQGTJXCCJEAQCRJYHPLQLSZDJRBCQHQDYRHYLYXJSYMHZYDWLDFRYHBPYDTSSCNWBXGLPZMLZZTQSSCPJMXXYCSJYTYCGHYCJWYRXXLFEMWJNMKLLSWTXHYYYNCMMCWJDQDJZGLLJWJRKHPZGGFLCCSCZMCBLTBHBQJXQDSPDJZZGKGLFQYWBZYZJLTSTDHQHCTCBCHFLQMPWDSHYYTQWCNZZJTLBYMBPDYYYXSQKXWYYFLXXNCWCXYPMAELYKKJMZZZBRXYYQJFLJPFHHHYTZZXSGQQMHSPGDZQWBWPJHZJDYSCQWZKTXXSQLZYYMYSDZGRXCKKUJLWPYSYSCSYZLRMLQSYLJXBCXTLWDQZPCYCYKPPPNSXFYZJJRCEMHSZMSXLXGLRWGCSTLRSXBZGBZGZTCPLUJLSLYLYMTXMTZPALZXPXJTJWTCYYZLBLXBZLQMYLXPGHDSLSSDMXMBDZZSXWHAMLCZCPJMCNHJYSNSYGCHSKQMZZQDLLKABLWJXSFMOCDXJRRLYQZKJMYBYQLYHETFJZFRFKSRYXFJTWDSXXSYSQJYSLYXWJHSNLXYYXHBHAWHHJZXWMYLJCSSLKYDZTXBZSYFDXGXZJKHSXXYBSSXDPYNZWRPTQZCZENYGCXQFJYKJBZMLJCMQQXUOXSLYXXLYLLJDZBTYMHPFSTTQQWLHOKYBLZZALZXQLHZWRRQHLSTMYPYXJJXMQSJFNBXYXYJXXYQYLTHYLQYFMLKLJTMLLHSZWKZHLJMLHLJKLJSTLQXYLMBHHLNLZXQJHXCFXXLHYHJJGBYZZKBXSCQDJQDSUJZYYHZHHMGSXCSYMXFEBCQWWRBPYYJQTYZCYQYQQZYHMWFFHGZFRJFCDPXNTQYZPDYKHJLFRZXPPXZDBBGZQSTLGDGYLCQMLCHHMFYWLZYXKJLYPQHSYWMQQGQZMLZJNSQXJQSYJYCBEHSXFSZPXZWFLLBCYYJDYTDTHWZSFJMQQYJLMQXXLLDTTKHHYBFPWTYYSQQWNQWLGWDEBZWCMYGCULKJXTMXMYJSXHYBRWFYMWFRXYQMXYSZTZZTFYKMLDHQDXWYYNLCRYJBLPSXCXYWLSPRRJWXHQYPHTYDNXHHMMYWYTZCSQMTSSCCDALWZTCPQPYJLLQZYJSWXMZZMMYLMXCLMXCZMXMZSQTZPPQQBLPGXQZHFLJJHYTJSRXWZXSCCDLXTYJDCQJXSLQYCLZXLZZXMXQRJMHRHZJBHMFLJLMLCLQNLDXZLLLPYPSYJYSXCQQDCMQJZZXHNPNXZMEKMXHYKYQLXSXTXJYYHWDCWDZHQYYBGYBCYSCFGPSJNZDYZZJZXRZRQJJYMCANYRJTLDPPYZBSTJKXXZYPFDWFGZZRPYMTNGXZQBYXNBUFNQKRJQZMJEGRZGYCLKXZDSKKNSXKCLJSPJYYZLQQJYBZSSQLLLKJXTBKTYLCCDDBLSPPFYLGYDTZJYQGGKQTTFZXBDKTYYHYBBFYTYYBCLPDYTGDHRYRNJSPTCSNYJQHKLLLZSLYDXXWBCJQSPXBPJZJCJDZFFXXBRMLAZHCSNDLBJDSZBLPRZTSWSBXBCLLXXLZDJZSJPYLYXXYFTFFFBHJJXGBYXJPMMMPSSJZJMTLYZJXSWXTYLEDQPJMYGQZJGDJLQJWJQLLSJGJGYGMSCLJJXDTYGJQJQJCJZCJGDZZSXQGSJGGCXHQXSNQLZZBXHSGZXCXYLJXYXYYDFQQJHJFXDHCTXJYRXYSQTJXYEFYYSSYYJXNCYZXFXMSYSZXYYSCHSHXZZZGZZZGFJDLTYLNPZGYJYZYYQZPBXQBDZTZCZYXXYHHSQXSHDHGQHJHGYWSZTMZMLHYXGEBTYLZKQWYTJZRCLEKYSTDBCYKQQSAYXCJXWWGSBHJYZYDHCSJKQCXSWXFLTYNYZPZCCZJQTZWJQDZZZQZLJJXLSBHPYXXPSXSHHEZTXFPTLQYZZXHYTXNCFZYYHXGNXMYWXTZSJPTHHGYMXMXQZXTSBCZYJYXXTYYZYPCQLMMSZMJZZLLZXGXZAAJZYXJMZXWDXZSXZDZXLEYJJZQBHZWZZZQTZPSXZTDSXJJJZNYAZPHXYYSRNQDTHZHYYKYJHDZXZLSWCLYBZYECWCYCRYLCXNHZYDZYDYJDFRJJHTRSQTXYXJRJHOJYNXELXSFSFJZGHPZSXZSZDZCQZBYYKLSGSJHCZSHDGQGXYZGXCHXZJWYQWGYHKSSEQZZNDZFKWYSSTCLZSTSYMCDHJXXYWEYXCZAYDMPXMDSXYBSQMJMZJMTZQLPJYQZCGQHXJHHLXXHLHDLDJQCLDWBSXFZZYYSCHTYTYYBHECXHYKGJPXHHYZJFXHWHBDZFYZBCAPNPGNYDMSXHMMMMAMYNBYJTMPXYYMCTHJBZYFCGTYHWPHFTWZZEZSBZEGPFMTSKFTYCMHFLLHGPZJXZJGZJYXZSBBQSCZZLZCCSTPGXMJSFTCCZJZDJXCYBZLFCJSYZFGSZLYBCWZZBYZDZYPSWYJZXZBDSYUXLZZBZFYGCZXBZHZFTPBGZGEJBSTGKDMFHYZZJHZLLZZGJQZLSFDJSSCBZGPDLFZFZSZYZYZSYGCXSNXXCHCZXTZZLJFZGQSQYXZJQDCCZTQCDXZJYQJQCHXZTDLGSCXZSYQJQTZWLQDQZTQCHQQJZYEZZZPBWKDJFCJPZTYPQYQTTYNLMBDKTJZPQZQZZFPZSBNJLGYJDXJDZZKZGQKXDLPZJTCJDQBXDJQJSTCKNXBXZMSLYJCQMTJQWWCJQNJNLLLHJCWQTBZQYDZCZPZZDZYDDCYZZZCCJTTJFZDPRRTZTJDCQTQZDTJNPLZBCLLCTZSXKJZQZPZLBZRBTJDCXFCZDBCCJJLTQQPLDCGZDBBZJCQDCJWYNLLZYZCCDWLLXWZLXRXNTQQCZXKQLSGDFQTDDGLRLAJJTKUYMKQLLTZYTDYYCZGJWYXDXFRSKSTQTENQMRKQZHHQKDLDAZFKYPBGGPZREBZZYKZZSPEGJXGYKQZZZSLYSYYYZWFQZYLZZLZHWCHKYPQGNPGBLPLRRJYXCCSYYHSFZFYBZYYTGZXYLXCZWXXZJZBLFFLGSKHYJZEYJHLPLLLLCZGXDRZELRHGKLZZYHZLYQSZZJZQLJZFLNBHGWLCZCFJYSPYXZLZLXGCCPZBLLCYBBBBUBBCBPCRNNZCZYRBFSRLDCGQYYQXYGMQZWTZYTYJXYFWTEHZZJYWLCCNTZYJJZDEDPZDZTSYQJHDYMBJNYJZLXTSSTPHNDJXXBYXQTZQDDTJTDYYTGWSCSZQFLSHLGLBCZPHDLYZJYCKWTYTYLBNYTSDSYCCTYSZYYEBHEXHQDTWNYGYCLXTSZYSTQMYGZAZCCSZZDSLZCLZRQXYYELJSBYMXSXZTEMBBLLYYLLYTDQYSHYMRQWKFKBFXNXSBYCHXBWJYHTQBPBSBWDZYLKGZSKYHXQZJXHXJXGNLJKZLYYCDXLFYFGHLJGJYBXQLYBXQPQGZTZPLNCYPXDJYQYDYMRBESJYYHKXXSTMXRCZZYWXYQYBMCLLYZHQYZWQXDBXBZWZMSLPDMYSKFMZKLZCYQYCZLQXFZZYDQZPZYGYJYZMZXDZFYFYTTQTZHGSPCZMLCCYTZXJCYTJMKSLPZHYSNZLLYTPZCTZZCKTXDHXXTQCYFKSMQCCYYAZHTJPCYLZLYJBJXTPNYLJYYNRXSYLMMNXJSMYBCSYSYLZYLXJJQYLDZLPQBFZZBLFNDXQKCZFYWHGQMRDSXYCYTXNQQJZYYPFZXDYZFPRXEJDGYQBXRCNFYYQPGHYJDYZXGRHTKYLNWDZNTSMPKLBTHBPYSZBZTJZSZZJTYYXZPHSSZZBZCZPTQFZMYFLYPYBBJQXZMXXDJMTSYSKKBJZXHJCKLPSMKYJZCXTMLJYXRZZQSLXXQPYZXMKYXXXJCLJPRMYYGADYSKQLSNDHYZKQXZYZTCGHZTLMLWZYBWSYCTBHJHJFCWZTXWYTKZLXQSHLYJZJXTMPLPYCGLTBZZTLZJCYJGDTCLKLPLLQPJMZPAPXYZLKKTKDZCZZBNZDYDYQZJYJGMCTXLTGXSZLMLHBGLKFWNWZHDXUHLFMKYSLGXDTWWFRJEJZTZHYDXYKSHWFZCQSHKTMQQHTZHYMJDJSKHXZJZBZZXYMPAGQMSTPXLSKLZYNWRTSQLSZBPSPSGZWYHTLKSSSWHZZLYYTNXJGMJSZSUFWNLSOZTXGXLSAMMLBWLDSZYLAKQCQCTMYCFJBSLXCLZZCLXXKSBZQCLHJPSQPLSXXCKSLNHPSFQQYTXYJZLQLDXZQJZDYYDJNZPTUZDSKJFSLJHYLZSQZLBTXYDGTQFDBYAZXDZHZJNHHQBYKNXJJQCZMLLJZKSPLDYCLBBLXKLELXJLBQYCXJXGCNLCQPLZLZYJTZLJGYZDZPLTQCSXFDMNYCXGBTJDCZNBGBQYQJWGKFHTNPYQZQGBKPBBYZMTJDYTBLSQMPSXTBNPDXKLEMYYCJYNZCTLDYKZZXDDXHQSHDGMZSJYCCTAYRZLPYLTLKXSLZCGGEXCLFXLKJRTLQJAQZNCMBYDKKCXGLCZJZXJHPTDJJMZQYKQSECQZDSHHADMLZFMMZBGNTJNNLGBYJBRBTMLBYJDZXLCJLPLDLPCQDHLXZLYCBLCXZZJADJLNZMMSSSMYBHBSQKBHRSXXJMXSDZNZPXLGBRHWGGFCXGMSKLLTSJYYCQLTSKYWYYHYWXBXQYWPYWYKQLSQPTNTKHQCWDQKTWPXXHCPTHTWUMSSYHBWCRWXHJMKMZNGWTMLKFGHKJYLSYYCXWHYECLQHKQHTTQKHFZLDXQWYZYYDESBPKYRZPJFYYZJCEQDZZDLATZBBFJLLCXDLMJSSXEGYGSJQXCWBXSSZPDYZCXDNYXPPZYDLYJCZPLTXLSXYZYRXCYYYDYLWWNZSAHJSYQYHGYWWAXTJZDAXYSRLTDPSSYYFNEJDXYZHLXLLLZQZSJNYQYQQXYJGHZGZCYJCHZLYCDSHWSHJZYJXCLLNXZJJYYXNFXMWFPYLCYLLABWDDHWDXJMCXZTZPMLQZHSFHZYNZTLLDYWLSLXHYMMYLMBWWKYXYADTXYLLDJPYBPWUXJMWMLLSAFDLLYFLBHHHBQQLTZJCQJLDJTFFKMMMBYTHYGDCQRDDWRQJXNBYSNWZDBYYTBJHPYBYTTJXAAHGQDQTMYSTQXKBTZPKJLZRBEQQSSMJJBDJOTGTBXPGBKTLHQXJJJCTHXQDWJLWRFWQGWSHCKRYSWGFTGYGBXSDWDWRFHWYTJJXXXJYZYSLPYYYPAYXHYDQKXSHXYXGSKQHYWFDDDPPLCJLQQEEWXKSYYKDYPLTJTHKJLTCYYHHJTTPLTZZCDLTHQKZXQYSTEEYWYYZYXXYYSTTJKLLPZMCYHQGXYHSRMBXPLLNQYDQHXSXXWGDQBSHYLLPJJJTHYJKYPPTHYYKTYEZYENMDSHLCRPQFDGFXZPSFTLJXXJBSWYYSKSFLXLPPLBBBLBSFXFYZBSJSSYLPBBFFFFSSCJDSTZSXZRYYSYFFSYZYZBJTBCTSBSDHRTJJBYTCXYJEYLXCBNEBJDSYXYKGSJZBXBYTFZWGENYHHTHZHHXFWGCSTBGXKLSXYWMTMBYXJSTZSCDYQRCYTWXZFHMYMCXLZNSDJTTTXRYCFYJSBSDYERXJLJXBBDEYNJGHXGCKGSCYMBLXJMSZNSKGXFBNBPTHFJAAFXYXFPXMYPQDTZCXZZPXRSYWZDLYBBKTYQPQJPZYPZJZNJPZJLZZFYSBTTSLMPTZRTDXQSJEHBZYLZDHLJSQMLHTXTJECXSLZZSPKTLZKQQYFSYGYWPCPQFHQHYTQXZKRSGTTSQCZLPTXCDYYZXSQZSLXLZMYCPCQBZYXHBSXLZDLTCDXTYLZJYYZPZYZLTXJSJXHLPMYTXCQRBLZSSFJZZTNJYTXMYJHLHPPLCYXQJQQKZZSCPZKSWALQSBLCCZJSXGWWWYGYKTJBBZTDKHXHKGTGPBKQYSLPXPJCKBMLLXDZSTBKLGGQKQLSBKKTFXRMDKBFTPZFRTBBRFERQGXYJPZSSTLBZTPSZQZSJDHLJQLZBPMSMMSXLQQNHKNBLRDDNXXDHDDJCYYGYLXGZLXSYGMQQGKHBPMXYXLYTQWLWGCPBMQXCYZYDRJBHTDJYHQSHTMJSBYPLWHLZFFNYPMHXXHPLTBQPFBJWQDBYGPNZTPFZJGSDDTQSHZEAWZZYLLTYYBWJKXXGHLFKXDJTMSZSQYNZGGSWQSPHTLSSKMCLZXYSZQZXNCJDQGZDLFNYKLJCJLLZLMZZNHYDSSHTHZZLZZBBHQZWWYCRZHLYQQJBEYFXXXWHSRXWQHWPSLMSSKZTTYGYQQWRSLALHMJTQJSMXQBJJZJXZYZKXBYQXBJXSHZTSFJLXMXZXFGHKZSZGGYLCLSARJYHSLLLMZXELGLXYDJYTLFBHBPNLYZFBBHPTGJKWETZHKJJXZXXGLLJLSTGSHJJYQLQZFKCGNNDJSSZFDBCTWWSEQFHQJBSAQTGYPQLBXBMMYWXGSLZHGLZGQYFLZBYFZJFRYSFMBYZHQGFWZSYFYJJPHZBYYZFFWODGRLMFTWLBZGYCQXCDJYGZYYYYTYTYDWEGAZYHXJLZYYHLRMGRXXZCLHNELJJTJTPWJYBJJBXJJTJTEEKHWSLJPLPSFYZPQQBDLQJJTYYQLYZKDKSQJYYQZLDQTGJQYZJSUCMRYQTHTEJMFCTYHYPKMHYZWJDQFHYYXWSHCTXRLJHQXHCCYYYJLTKTTYTMXGTCJTZAYYOCZLYLBSZYWJYTSJYHBYSHFJLYGJXXTMZYYLTXXYPZLXYJZYZYYPNHMYMDYYLBLHLSYYQQLLNJJYMSOYQBZGDLYXYLCQYXTSZEGXHZGLHWBLJHEYXTWQMAKBPQCGYSHHEGQCMWYYWLJYJHYYZLLJJYLHZYHMGSLJLJXCJJYCLYCJPCPZJZJMMYLCQLNQLJQJSXYJMLSZLJQLYCMMHCFMMFPQQMFYLQMCFFQMMMMHMZNFHHJGTTHHKHSLNCHHYQDXTMMQDCYZYXYQMYQYLTDCYYYZAZZCYMZYDLZFFFMMYCQZWZZMABTBYZTDMNZZGGDFTYPCGQYTTSSFFWFDTZQSSYSTWXJHXYTSXXYLBYQHWWKXHZXWZNNZZJZJJQJCCCHYYXBZXZCYZTLLCQXYNJYCYYCYNZZQYYYEWYCZDCJYCCHYJLBTZYYCQWMPWPYMLGKDLDLGKQQBGYCHJXY",oMultiDiff:(Y={19969:"DZ",19975:"WM",19988:"QJ",20048:"YL",20056:"SC",20060:"NM",20094:"QG",20127:"QJ",20167:"QC",20193:"YG",20250:"KH",20256:"ZC",20282:"SC",20285:"QJG",20291:"TD",20314:"YD",20340:"NE",20375:"TD",20389:"YJ",20391:"CZ",20415:"PB",20446:"YS",20447:"SQ",20504:"TC",20608:"KG",20854:"QJ",20857:"ZC",20911:"PF"},(0,S.default)(Y,"20504","TC"),(0,S.default)(Y,"20608","KG"),(0,S.default)(Y,"20854","QJ"),(0,S.default)(Y,"20857","ZC"),(0,S.default)(Y,"20911","PF"),(0,S.default)(Y,"20985","AW"),(0,S.default)(Y,"21032","PB"),(0,S.default)(Y,"21048","XQ"),(0,S.default)(Y,"21049","SC"),(0,S.default)(Y,"21089","YS"),(0,S.default)(Y,"21119","JC"),(0,S.default)(Y,"21242","SB"),(0,S.default)(Y,"21273","SC"),(0,S.default)(Y,"21305","YP"),(0,S.default)(Y,"21306","QO"),(0,S.default)(Y,"21330","ZC"),(0,S.default)(Y,"21333","SDC"),(0,S.default)(Y,"21345","QK"),(0,S.default)(Y,"21378","CA"),(0,S.default)(Y,"21397","SC"),(0,S.default)(Y,"21414","XS"),(0,S.default)(Y,"21442","SC"),(0,S.default)(Y,"21477","JG"),(0,S.default)(Y,"21480","TD"),(0,S.default)(Y,"21484","ZS"),(0,S.default)(Y,"21494","YX"),(0,S.default)(Y,"21505","YX"),(0,S.default)(Y,"21512","HG"),(0,S.default)(Y,"21523","XH"),(0,S.default)(Y,"21537","PB"),(0,S.default)(Y,"21542","PF"),(0,S.default)(Y,"21549","KH"),(0,S.default)(Y,"21571","E"),(0,S.default)(Y,"21574","DA"),(0,S.default)(Y,"21588","TD"),(0,S.default)(Y,"21589","O"),(0,S.default)(Y,"21618","ZC"),(0,S.default)(Y,"21621","KHA"),(0,S.default)(Y,"21632","ZJ"),(0,S.default)(Y,"21654","KG"),(0,S.default)(Y,"21679","LKG"),(0,S.default)(Y,"21683","KH"),(0,S.default)(Y,"21710","A"),(0,S.default)(Y,"21719","YH"),(0,S.default)(Y,"21734","WOE"),(0,S.default)(Y,"21769","A"),(0,S.default)(Y,"21780","WN"),(0,S.default)(Y,"21804","XH"),(0,S.default)(Y,"21834","A"),(0,S.default)(Y,"21899","ZD"),(0,S.default)(Y,"21903","RN"),(0,S.default)(Y,"21908","WO"),(0,S.default)(Y,"21939","ZC"),(0,S.default)(Y,"21956","SA"),(0,S.default)(Y,"21964","YA"),(0,S.default)(Y,"21970","TD"),(0,S.default)(Y,"22003","A"),(0,S.default)(Y,"22031","JG"),(0,S.default)(Y,"22040","XS"),(0,S.default)(Y,"22060","ZC"),(0,S.default)(Y,"22066","ZC"),(0,S.default)(Y,"22079","MH"),(0,S.default)(Y,"22129","XJ"),(0,S.default)(Y,"22179","XA"),(0,S.default)(Y,"22237","NJ"),(0,S.default)(Y,"22244","TD"),(0,S.default)(Y,"22280","JQ"),(0,S.default)(Y,"22300","YH"),(0,S.default)(Y,"22313","XW"),(0,S.default)(Y,"22331","YQ"),(0,S.default)(Y,"22343","YJ"),(0,S.default)(Y,"22351","PH"),(0,S.default)(Y,"22395","DC"),(0,S.default)(Y,"22412","TD"),(0,S.default)(Y,"22484","PB"),(0,S.default)(Y,"22500","PB"),(0,S.default)(Y,"22534","ZD"),(0,S.default)(Y,"22549","DH"),(0,S.default)(Y,"22561","PB"),(0,S.default)(Y,"22612","TD"),(0,S.default)(Y,"22771","KQ"),(0,S.default)(Y,"22831","HB"),(0,S.default)(Y,"22841","JG"),(0,S.default)(Y,"22855","QJ"),(0,S.default)(Y,"22865","XQ"),(0,S.default)(Y,"23013","ML"),(0,S.default)(Y,"23081","WM"),(0,S.default)(Y,"23487","SX"),(0,S.default)(Y,"23558","QJ"),(0,S.default)(Y,"23561","YW"),(0,S.default)(Y,"23586","YW"),(0,S.default)(Y,"23614","YW"),(0,S.default)(Y,"23615","SN"),(0,S.default)(Y,"23631","PB"),(0,S.default)(Y,"23646","ZS"),(0,S.default)(Y,"23663","ZT"),(0,S.default)(Y,"23673","YG"),(0,S.default)(Y,"23762","TD"),(0,S.default)(Y,"23769","ZS"),(0,S.default)(Y,"23780","QJ"),(0,S.default)(Y,"23884","QK"),(0,S.default)(Y,"24055","XH"),(0,S.default)(Y,"24113","DC"),(0,S.default)(Y,"24162","ZC"),(0,S.default)(Y,"24191","GA"),(0,S.default)(Y,"24273","QJ"),(0,S.default)(Y,"24324","NL"),(0,S.default)(Y,"24377","TD"),(0,S.default)(Y,"24378","QJ"),(0,S.default)(Y,"24439","PF"),(0,S.default)(Y,"24554","ZS"),(0,S.default)(Y,"24683","TD"),(0,S.default)(Y,"24694","WE"),(0,S.default)(Y,"24733","LK"),(0,S.default)(Y,"24925","TN"),(0,S.default)(Y,"25094","ZG"),(0,S.default)(Y,"25100","XQ"),(0,S.default)(Y,"25103","XH"),(0,S.default)(Y,"25153","PB"),(0,S.default)(Y,"25170","PB"),(0,S.default)(Y,"25179","KG"),(0,S.default)(Y,"25203","PB"),(0,S.default)(Y,"25240","ZS"),(0,S.default)(Y,"25282","FB"),(0,S.default)(Y,"25303","NA"),(0,S.default)(Y,"25324","KG"),(0,S.default)(Y,"25341","ZY"),(0,S.default)(Y,"25373","WZ"),(0,S.default)(Y,"25375","XJ"),(0,S.default)(Y,"25384","A"),(0,S.default)(Y,"25457","A"),(0,S.default)(Y,"25528","SD"),(0,S.default)(Y,"25530","SC"),(0,S.default)(Y,"25552","TD"),(0,S.default)(Y,"25774","ZC"),(0,S.default)(Y,"25874","ZC"),(0,S.default)(Y,"26044","YW"),(0,S.default)(Y,"26080","WM"),(0,S.default)(Y,"26292","PB"),(0,S.default)(Y,"26333","PB"),(0,S.default)(Y,"26355","ZY"),(0,S.default)(Y,"26366","CZ"),(0,S.default)(Y,"26397","ZC"),(0,S.default)(Y,"26399","QJ"),(0,S.default)(Y,"26415","ZS"),(0,S.default)(Y,"26451","SB"),(0,S.default)(Y,"26526","ZC"),(0,S.default)(Y,"26552","JG"),(0,S.default)(Y,"26561","TD"),(0,S.default)(Y,"26588","JG"),(0,S.default)(Y,"26597","CZ"),(0,S.default)(Y,"26629","ZS"),(0,S.default)(Y,"26638","YL"),(0,S.default)(Y,"26646","XQ"),(0,S.default)(Y,"26653","KG"),(0,S.default)(Y,"26657","XJ"),(0,S.default)(Y,"26727","HG"),(0,S.default)(Y,"26894","ZC"),(0,S.default)(Y,"26937","ZS"),(0,S.default)(Y,"26946","ZC"),(0,S.default)(Y,"26999","KJ"),(0,S.default)(Y,"27099","KJ"),(0,S.default)(Y,"27449","YQ"),(0,S.default)(Y,"27481","XS"),(0,S.default)(Y,"27542","ZS"),(0,S.default)(Y,"27663","ZS"),(0,S.default)(Y,"27748","TS"),(0,S.default)(Y,"27784","SC"),(0,S.default)(Y,"27788","ZD"),(0,S.default)(Y,"27795","TD"),(0,S.default)(Y,"27812","O"),(0,S.default)(Y,"27850","PB"),(0,S.default)(Y,"27852","MB"),(0,S.default)(Y,"27895","SL"),(0,S.default)(Y,"27898","PL"),(0,S.default)(Y,"27973","QJ"),(0,S.default)(Y,"27981","KH"),(0,S.default)(Y,"27986","HX"),(0,S.default)(Y,"27994","XJ"),(0,S.default)(Y,"28044","YC"),(0,S.default)(Y,"28065","WG"),(0,S.default)(Y,"28177","SM"),(0,S.default)(Y,"28267","QJ"),(0,S.default)(Y,"28291","KH"),(0,S.default)(Y,"28337","ZQ"),(0,S.default)(Y,"28463","TL"),(0,S.default)(Y,"28548","DC"),(0,S.default)(Y,"28601","TD"),(0,S.default)(Y,"28689","PB"),(0,S.default)(Y,"28805","JG"),(0,S.default)(Y,"28820","QG"),(0,S.default)(Y,"28846","PB"),(0,S.default)(Y,"28952","TD"),(0,S.default)(Y,"28975","ZC"),(0,S.default)(Y,"29100","A"),(0,S.default)(Y,"29325","QJ"),(0,S.default)(Y,"29575","SL"),(0,S.default)(Y,"29602","FB"),(0,S.default)(Y,"30010","TD"),(0,S.default)(Y,"30044","CX"),(0,S.default)(Y,"30058","PF"),(0,S.default)(Y,"30091","YSP"),(0,S.default)(Y,"30111","YN"),(0,S.default)(Y,"30229","XJ"),(0,S.default)(Y,"30427","SC"),(0,S.default)(Y,"30465","SX"),(0,S.default)(Y,"30631","YQ"),(0,S.default)(Y,"30655","QJ"),(0,S.default)(Y,"30684","QJG"),(0,S.default)(Y,"30707","SD"),(0,S.default)(Y,"30729","XH"),(0,S.default)(Y,"30796","LG"),(0,S.default)(Y,"30917","PB"),(0,S.default)(Y,"31074","NM"),(0,S.default)(Y,"31085","JZ"),(0,S.default)(Y,"31109","SC"),(0,S.default)(Y,"31181","ZC"),(0,S.default)(Y,"31192","MLB"),(0,S.default)(Y,"31293","JQ"),(0,S.default)(Y,"31400","YX"),(0,S.default)(Y,"31584","YJ"),(0,S.default)(Y,"31896","ZN"),(0,S.default)(Y,"31909","ZY"),(0,S.default)(Y,"31995","XJ"),(0,S.default)(Y,"32321","PF"),(0,S.default)(Y,"32327","ZY"),(0,S.default)(Y,"32418","HG"),(0,S.default)(Y,"32420","XQ"),(0,S.default)(Y,"32421","HG"),(0,S.default)(Y,"32438","LG"),(0,S.default)(Y,"32473","GJ"),(0,S.default)(Y,"32488","TD"),(0,S.default)(Y,"32521","QJ"),(0,S.default)(Y,"32527","PB"),(0,S.default)(Y,"32562","ZSQ"),(0,S.default)(Y,"32564","JZ"),(0,S.default)(Y,"32735","ZD"),(0,S.default)(Y,"32793","PB"),(0,S.default)(Y,"33071","PF"),(0,S.default)(Y,"33098","XL"),(0,S.default)(Y,"33100","YA"),(0,S.default)(Y,"33152","PB"),(0,S.default)(Y,"33261","CX"),(0,S.default)(Y,"33324","BP"),(0,S.default)(Y,"33333","TD"),(0,S.default)(Y,"33406","YA"),(0,S.default)(Y,"33426","WM"),(0,S.default)(Y,"33432","PB"),(0,S.default)(Y,"33445","JG"),(0,S.default)(Y,"33486","ZN"),(0,S.default)(Y,"33493","TS"),(0,S.default)(Y,"33507","QJ"),(0,S.default)(Y,"33540","QJ"),(0,S.default)(Y,"33544","ZC"),(0,S.default)(Y,"33564","XQ"),(0,S.default)(Y,"33617","YT"),(0,S.default)(Y,"33632","QJ"),(0,S.default)(Y,"33636","XH"),(0,S.default)(Y,"33637","YX"),(0,S.default)(Y,"33694","WG"),(0,S.default)(Y,"33705","PF"),(0,S.default)(Y,"33728","YW"),(0,S.default)(Y,"33882","SR"),(0,S.default)(Y,"34067","WM"),(0,S.default)(Y,"34074","YW"),(0,S.default)(Y,"34121","QJ"),(0,S.default)(Y,"34255","ZC"),(0,S.default)(Y,"34259","XL"),(0,S.default)(Y,"34425","JH"),(0,S.default)(Y,"34430","XH"),(0,S.default)(Y,"34485","KH"),(0,S.default)(Y,"34503","YS"),(0,S.default)(Y,"34532","HG"),(0,S.default)(Y,"34552","XS"),(0,S.default)(Y,"34558","YE"),(0,S.default)(Y,"34593","ZL"),(0,S.default)(Y,"34660","YQ"),(0,S.default)(Y,"34892","XH"),(0,S.default)(Y,"34928","SC"),(0,S.default)(Y,"34999","QJ"),(0,S.default)(Y,"35048","PB"),(0,S.default)(Y,"35059","SC"),(0,S.default)(Y,"35098","ZC"),(0,S.default)(Y,"35203","TQ"),(0,S.default)(Y,"35265","JX"),(0,S.default)(Y,"35299","JX"),(0,S.default)(Y,"35782","SZ"),(0,S.default)(Y,"35828","YS"),(0,S.default)(Y,"35830","E"),(0,S.default)(Y,"35843","TD"),(0,S.default)(Y,"35895","YG"),(0,S.default)(Y,"35977","MH"),(0,S.default)(Y,"36158","JG"),(0,S.default)(Y,"36228","QJ"),(0,S.default)(Y,"36426","XQ"),(0,S.default)(Y,"36466","DC"),(0,S.default)(Y,"36710","JC"),(0,S.default)(Y,"36711","ZYG"),(0,S.default)(Y,"36767","PB"),(0,S.default)(Y,"36866","SK"),(0,S.default)(Y,"36951","YW"),(0,S.default)(Y,"37034","YX"),(0,S.default)(Y,"37063","XH"),(0,S.default)(Y,"37218","ZC"),(0,S.default)(Y,"37325","ZC"),(0,S.default)(Y,"38063","PB"),(0,S.default)(Y,"38079","TD"),(0,S.default)(Y,"38085","QY"),(0,S.default)(Y,"38107","DC"),(0,S.default)(Y,"38116","TD"),(0,S.default)(Y,"38123","YD"),(0,S.default)(Y,"38224","HG"),(0,S.default)(Y,"38241","XTC"),(0,S.default)(Y,"38271","ZC"),(0,S.default)(Y,"38415","YE"),(0,S.default)(Y,"38426","KH"),(0,S.default)(Y,"38461","YD"),(0,S.default)(Y,"38463","AE"),(0,S.default)(Y,"38466","PB"),(0,S.default)(Y,"38477","XJ"),(0,S.default)(Y,"38518","YT"),(0,S.default)(Y,"38551","WK"),(0,S.default)(Y,"38585","ZC"),(0,S.default)(Y,"38704","XS"),(0,S.default)(Y,"38739","LJ"),(0,S.default)(Y,"38761","GJ"),(0,S.default)(Y,"38808","SQ"),(0,S.default)(Y,"39048","JG"),(0,S.default)(Y,"39049","XJ"),(0,S.default)(Y,"39052","HG"),(0,S.default)(Y,"39076","CZ"),(0,S.default)(Y,"39271","XT"),(0,S.default)(Y,"39534","TD"),(0,S.default)(Y,"39552","TD"),(0,S.default)(Y,"39584","PB"),(0,S.default)(Y,"39647","SB"),(0,S.default)(Y,"39730","LG"),(0,S.default)(Y,"39748","TPB"),(0,S.default)(Y,"40109","ZQ"),(0,S.default)(Y,"40479","ND"),(0,S.default)(Y,"40516","HG"),(0,S.default)(Y,"40536","HG"),(0,S.default)(Y,"40583","QJ"),(0,S.default)(Y,"40765","YQ"),(0,S.default)(Y,"40784","QJ"),(0,S.default)(Y,"40840","YK"),(0,S.default)(Y,"40863","QJG"),Y),wxaSortPickerData:{wxaSortPickertoView:"",view:{scrollHeight:"500px"},textData:null,dataType:"dataType"},scrollHeight:0}},onLoad:function(Y){Y&&Y.type&&(this.type=Y.type),this.initPage()},methods:{searchGoodsKeyword:function(){var Y=this;Y.searchForm.search?(Y.searchResult=C.default.list.filter((function(Z){return Z.name.includes(Y.searchForm.search)||Z.tel.includes(Y.searchForm.search)})),Y.showMore=!0):Y.showMore=!1,Y.isSearch=!!Y.searchForm.search},initPage:function(){var Y=C.default.list;this.init(Y)},init:function(Y,Z){var L=this;if(Y.length<=0)return!1;var X=L.wxaSortPickerData;void 0===X&&(X={}),L.buildTextData(L,Y)},wxaSortPickerItemTap:function(Z){var L={type:this.type,tel:Z};Y.$emit("select_country_code",L),Y.navigateBack()},wxaSortPickerTemTagTap:function(Y){var Z=this.wxaSortPickerData;Z.wxaSortPickertoView=Y.target.dataset.tag,this.wxaSortPickerData=Z},makePy:function(Y){if("string"!=typeof Y)throw new Error(-1,"函数makePy需要字符串类型参数!");for(var Z=new Array,L=0,X=Y.length;L<X;L++){var J=Y.charAt(L);Z.push(this.checkCh(J))}return this.mkRslt(Z)},checkCh:function(Y){var Z=this,L=Y.charCodeAt(0);return L>40869||L<19968?Y:Z.oMultiDiff[L]?Z.oMultiDiff[L]:Z.strChineseFirstPY.charAt(L-19968)},mkRslt:function(Y){for(var Z=[""],L=0,X=Y.length;L<X;L++){var J=Y[L],S=J.length;if(1==S)for(var C=0;C<Z.length;C++)Z[C]+=J;else{var Q=Z.slice(0);for(Z=[],C=0;C<S;C++){for(var H=Q.slice(0),T=0;T<H.length;T++)H[T]+=J.charAt(C);Z=Z.concat(H)}}}return Z},trim:function(Y){return Y.replace(/(^\s*)|(\s*$)/g,"")},query:function(Y){var Z=this.trim(Y);if(Z)return this.makePy(Z)},buildTextData:function(Y,Z){"object"===(0,J.default)(Z[0])&&(Y.dataType="object");var L=[];this.charsABC.forEach((function(Y){L.push({tag:Y,textArray:[]})}));var X=Y.charsABC;if("object"==Y.dataType)for(var S=0;S<Z.length;S++){var C=Z[S],Q=C.name.substr(0,1);Q=Q.toUpperCase();var H=Y.query(Q)[0],T=X.indexOf(H);-1==T&&(T=26),L[T].textArray.push(C)}else for(S=0;S<Z.length;S++)Q=(C=Z[S]).substr(0,1),H=Y.query(Q)[0],T=X.indexOf(H),L[T].textArray.push(C);var D=Y.wxaSortPickerData;void 0===D&&(D={}),D.textData=L,Y.wxaSortPickerData=D}}};Z.default=Q}).call(this,L(2).default)},234:function(Y,Z,L){L.r(Z);var X=L(235),J=L.n(X);for(var S in X)["default"].indexOf(S)<0&&function(Y){L.d(Z,Y,(function(){return X[Y]}))}(S);Z.default=J.a},235:function(Y,Z,L){}},[[227,"common/runtime","common/vendor","pages/goods/common/vendor"]]]); 
 			}); 	require("pages/goods/internationalCodeList.js");
 		__wxRoute = 'pages/goods/cityList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/goods/cityList.js';	define("pages/goods/cityList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/goods/cityList"],{236:function(t,e,a){(function(t,e){var i=a(4);a(26),i(a(25));var n=i(a(237));t.__webpack_require_UNI_MP_PLUGIN__=a,e(n.default)}).call(this,a(1).default,a(2).createPage)},237:function(t,e,a){a.r(e);var i=a(238),n=a(240);for(var r in n)["default"].indexOf(r)<0&&function(t){a.d(e,t,(function(){return n[t]}))}(r);a(249);var o=a(32),c=Object(o.default)(n.default,i.render,i.staticRenderFns,!1,null,"e4d16a0a",null,!1,i.components,void 0);c.options.__file="pages/goods/cityList.vue",e.default=c.exports},238:function(t,e,a){a.r(e);var i=a(239);a.d(e,"render",(function(){return i.render})),a.d(e,"staticRenderFns",(function(){return i.staticRenderFns})),a.d(e,"recyclableRender",(function(){return i.recyclableRender})),a.d(e,"components",(function(){return i.components}))},239:function(t,e,a){var i;a.r(e),a.d(e,"render",(function(){return n})),a.d(e,"staticRenderFns",(function(){return o})),a.d(e,"recyclableRender",(function(){return r})),a.d(e,"components",(function(){return i}));try{i={tnciPrivacy:function(){return a.e("components/tnci-privacy/tnci-privacy").then(a.bind(null,1044))}}}catch(t){if(-1===t.message.indexOf("Cannot find module")||-1===t.message.indexOf(".vue"))throw t;console.error(t.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var n=function(){var t=this,e=(t.$createElement,t._self._c,t.showMore?null:t.__map(t.charsABC,(function(e,a){return{$orig:t.__get_orig(e),g0:t.wxaSortPickerData.textData&&t.wxaSortPickerData.textData[a]&&t.wxaSortPickerData.textData[a].textArray.length>0}}))),a=t.isSearch?t.searchResult.length:null,i=t.isSearch?t.searchResult.length:null,n=t.showMore?null:t.__map(t.wxaSortPickerData.textData,(function(e,a){return{$orig:t.__get_orig(e),g3:e.textArray.length}}));t._isMounted||(t.e0=function(e){t.showMore=!t.showMore},t.e1=function(e){t.privacyShow=!1}),t.$mp.data=Object.assign({},{$root:{l0:e,g1:a,g2:i,l1:n,a0:{}}})},r=!1,o=[];n._withStripped=!0},240:function(t,e,a){a.r(e);var i=a(241),n=a.n(i);for(var r in i)["default"].indexOf(r)<0&&function(t){a.d(e,t,(function(){return i[t]}))}(r);e.default=n.a},241:function(t,e,a){(function(t){var i=a(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=i(a(242)),r={components:{navbar:function(){a.e("components/navBar").then(function(){return resolve(a(875))}.bind(null,a)).catch(a.oe)}},data:function(){return{navTitle:"选择城市",navBack:!0,type:"",safeHeight:getApp().globalData.bottom,searchForm:{search:""},isSearch:!1,searchResult:[],showMore:!1,charsABC:["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"],wxaSortPickerData:{wxaSortPickertoView:"",view:{scrollHeight:"500px"},textData:null,dataType:"dataType"},scrollHeight:0,cityData:[],guoWaiCityData:[],cityType:1,oldSelectCityList:[],currentCity:"",privacyShow:!1,shendata:[],myCityData:[],myGuoWaiCityData:[]}},onLoad:function(e){e&&e.type&&(this.type=e.type),this.oldSelectCityList=t.getStorageSync("oldSelectCityList")||[{id:"0",name:"全部"}],this.currentCity=t.getStorageSync("currentCity")||"",t.getStorageSync("myCityData")&&t.getStorageSync("myGuoWaiCityData")?(this.myCityData=t.getStorageSync("myCityData"),this.myGuoWaiCityData=t.getStorageSync("myGuoWaiCityData"),this.initPage()):this.getarea()},methods:{getTreePathByItem:function(t,e){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"code",i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"list";for(var n in t){if(t[n][a]==e)return[t[n]];if(t[n].hasOwnProperty(i)){var r=this.getTreePathByItem(t[n][i],e,a,i);if(r)return r.concat(t[n])}}},privacyConfirm:function(e){t.setStorageSync("privacy","1")},chooseCurrentCity:function(){var t=this,e=(2==this.cityType?this.myGuoWaiCityData:this.myCityData).filter((function(e){return t.currentCity.id==e.id}));e&&e.length>0&&(this.searchResult=e,this.isSearch=!0,this.showMore=!0)},getLocation:function(){var e=this;t.getLocation({type:"wgs84",success:function(a){console.log(a),e.Tnci.ajax.get("/Mall/Index/getCityInfoa.php",{longitude:a.longitude,latitude:a.latitude}).then((function(a){if(a.data.data&&a.data.data.regeocode&&a.data.data.regeocode.addressComponent){var i="";i=a.data.data.regeocode.addressComponent.city&&a.data.data.regeocode.addressComponent.city.length>0?a.data.data.regeocode.addressComponent.city:a.data.data.regeocode.addressComponent.province,console.log("定位地点：",i);var n=(2==e.cityType?e.myGuoWaiCityData:e.myCityData).filter((function(t){return i.includes(t.name)}));n&&n.length>0?(e.currentCity=n[0],e.searchResult=n,e.isSearch=!0,e.showMore=!0):(e.currentCity="",t.showModal({title:"温馨提示",content:"定位失败",showCancel:!1})),t.setStorageSync("currentCity",e.currentCity)}}))}})},replaceArea:function(t,e){var a=t;return e<3&&"市辖区"!=t&&(a=a.replace("市","").replace("省","")),a.includes("族自治区")&&(a=a.slice(0,2)),a.includes("族自治县")&&(a=a.slice(0,2)),a.includes("族自治州")&&(a=a.slice(0,2)),3==e&&((a=a.replace("自治州","").replace("自治县","").replace("自治区","")).length>2&&(a=a.replace("市","")),a.length>2&&(a=a.replace("县",""))),a=a.replace("自治州","").replace("自治县","").replace("自治区","").replace("特别行政区","")},getarea:function(){var t=this;this.cityData=[],this.Tnci.ajax.get("/Sys/Public/citySelecta.php?system=gaode").then((function(e){var a=[];for(var i in e.data.data){var n={id:i,name:t.replaceArea(e.data.data[i].name,1),childs:[]};for(var r in 5e5!=n.id&&81e4!=n.id&&82e4!=n.id&&71e4!=n.id||t.cityData.push({id:i,name:t.replaceArea(e.data.data[i].name,2)}),e.data.data[i].list){9e5!=n.id?e.data.data[i].list&&Object.keys(e.data.data[i].list).length>1?5e5!=n.id&&469e3!=r&&659e3!=r&&419e3!=r&&429e3!=r&&t.cityData.push({id:r,name:t.replaceArea(e.data.data[i].list[r].name,2)}):5e5!=i&&t.cityData.push({id:i,name:t.replaceArea(e.data.data[i].name,2)}):t.guoWaiCityData.push({id:r,name:e.data.data[i].list[r].name});var o={id:r,name:t.replaceArea(e.data.data[i].list[r].name,2),childs:[]};for(var c in e.data.data[i].list[r].list){var s={id:c,name:null==e.data.data[i].list[r].list[c].name?"":t.replaceArea(e.data.data[i].list[r].list[c].name,3)};469e3!=r&&659e3!=r&&419e3!=r&&429e3!=r||t.cityData.push(s),o.childs.push(s)}n.childs.push(o)}a.push(n)}t.shendata=a,t.getMyArea()}))},getMyArea:function(){var e=this;this.Tnci.ajax.get("/Mall/Goods/getAreaLista.php").then((function(a){var i=a.data.data;e.myCityData=[],e.myGuoWaiCityData=[],i.forEach((function(t){var a=e.getTreePathByItem(e.shendata,t.area_num,"id","childs");Array.isArray(a)&&a.forEach((function(t){var a=e.cityData.find((function(e){return e.id==t.id})),i=e.myCityData.find((function(e){return e.id==t.id}));a&&!i&&e.myCityData.push(a);var n=e.guoWaiCityData.find((function(e){return e.id==t.id})),r=e.myGuoWaiCityData.find((function(e){return e.id==t.id}));n&&!r&&e.myGuoWaiCityData.push(n)}))})),t.setStorageSync("myCityData",e.myCityData),t.setStorageSync("myGuoWaiCityData",e.myGuoWaiCityData),e.initPage()}))},searchGoodsKeyword:function(){var t=this,e=2==this.cityType?this.myGuoWaiCityData:this.myCityData;t.searchForm.search?(t.searchResult=e.filter((function(e){return e.name.includes(t.searchForm.search)})),t.showMore=!0):t.showMore=!1,t.isSearch=!!t.searchForm.search},initPage:function(t){var e=2==t?this.myGuoWaiCityData:this.myCityData;this.cityType=t||1,this.initPinyin(e),this.searchGoodsKeyword()},initPinyin:function(t){var e=this,a=[];this.charsABC.forEach((function(t){a.push({tag:t,textArray:[]})}));for(var i=e.charsABC,r=0;r<t.length;r++){var o=t[r],c=n.default.convertToPinyinString(o.name,",",n.default.WITHOUT_TONE).split(",")[0].substr(0,1);c=c.toUpperCase();var s=i.indexOf(c);-1==s&&(s=26),a[s].textArray.push(o)}var d=e.wxaSortPickerData;void 0===d&&(d={}),d.textData=a,e.wxaSortPickerData=d},wxaSortPickerItemTap:function(e){var a=JSON.parse(JSON.stringify(this.oldSelectCityList)),i=a.findIndex((function(t){return t.id==e.id}));-1==i?a.unshift(e):0!=i&&(a.splice(i,1),a.unshift(e)),a.length>5&&(a=a.slice(0,5)),0==a.filter((function(t){return t.id&&t.id<1})).length&&(a=a.slice(0,4)).push({id:"0",name:"全部"}),t.setStorageSync("oldSelectCityList",a),t.setStorageSync("selectCity",e);var n=JSON.parse(JSON.stringify(e));n.type=this.type,t.$emit("on_select_city_back",n),t.navigateBack()},wxaSortPickerTemTagTap:function(t){console.log(t);var e=this,a=e.wxaSortPickerData;a.wxaSortPickertoView=t.target.dataset.tag,e.wxaSortPickerData=a,setTimeout((function(){e.wxaSortPickerData.wxaSortPickertoView=""}),100)},pageRefresh:function(){this.getarea()}}};e.default=r}).call(this,a(2).default)},249:function(t,e,a){a.r(e);var i=a(250),n=a.n(i);for(var r in i)["default"].indexOf(r)<0&&function(t){a.d(e,t,(function(){return i[t]}))}(r);e.default=n.a},250:function(t,e,a){}},[[236,"common/runtime","common/vendor","pages/goods/common/vendor"]]]); 
 			}); 	require("pages/goods/cityList.js");
 	