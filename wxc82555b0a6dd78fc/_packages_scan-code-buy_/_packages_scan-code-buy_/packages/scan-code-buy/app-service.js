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
Z([3,'_p'])
Z(z[0])
Z(z[0])
Z([3,'onDrag'])
Z(z[0])
Z([[2,'?:'],[[7],[3,'catchMove']],[1,'noop'],[1,'']])
Z([3,'t-swipe-cell'])
Z([3,'cell'])
Z([[9],[[9],[[9],[[8],'tap',[[9],[[8],'en',[1,'onClick']],[[8],'et',[1,'stop']]]],[[8],'touchstart',[[8],'en',[1,'startDrag']]]],[[8],'touchend',[[8],'en',[1,'endDrag']]]],[[8],'touchcancel',[[8],'en',[1,'endDrag']]]])
Z([[7],[3,'wrapperStyle']])
Z([[7],[3,'leftWidth']])
Z(z[0])
Z([3,'t-swipe-cell__left'])
Z([3,'left'])
Z([[8],'tap',[[9],[[8],'en',[1,'onClick']],[[8],'et',[1,'stop']]]])
Z(z[13])
Z([[7],[3,'rightWidth']])
Z(z[0])
Z([a,[3,'t-swipe-cell__right '],[[7],[3,'rightClass']]])
Z([3,'right'])
Z(z[14])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_1
}
function gz$gwx2_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_2)return __WXML_GLOBAL__.ops_cached.$gwx2_2
__WXML_GLOBAL__.ops_cached.$gwx2_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_2);return __WXML_GLOBAL__.ops_cached.$gwx2_2
}
function gz$gwx2_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_3)return __WXML_GLOBAL__.ops_cached.$gwx2_3
__WXML_GLOBAL__.ops_cached.$gwx2_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([[6],[[7],[3,'_popupOpt']],[3,'overlay']])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([3,'van-sku-container'])
Z([[6],[[7],[3,'useSlots']],[3,'skuHeader']])
Z([3,'sku-header'])
Z(z[0])
Z(z[1])
Z([[8],'preview',[[8],'en',[1,'onPreviewImage']]])
Z([[7],[3,'hideStock']])
Z([[6],[[7],[3,'currentSkuImage']],[3,'imgUrl']])
Z([[7],[3,'originPrice']])
Z([[7],[3,'price']])
Z([[7],[3,'priceTag']])
Z([[7],[3,'selectedText']])
Z([[7],[3,'stock']])
Z([[7],[3,'stockThreshold']])
Z([[7],[3,'useSlots']])
Z([3,'sku-header-price'])
Z(z[24])
Z([3,'sku-header-origin-price'])
Z(z[26])
Z([3,'sku-header-extra'])
Z([a,[3,'van-sku-body '],[[2,'?:'],[[2,'!=='],[[7],[3,'bodyHeight']],[1,'auto']],[1,'fix-height'],[1,'']]])
Z([a,[3,'height:'],[[7],[3,'bodyHeight']]])
Z([3,'sku-body-top'])
Z([[6],[[7],[3,'useSlots']],[3,'skuGroup']])
Z([3,'sku-group'])
Z([3,'index'])
Z([3,'skuTreeItem'])
Z([[6],[[7],[3,'sku']],[3,'tree']])
Z(z[34])
Z(z[0])
Z([[7],[3,'skuTreeItem']])
Z([3,'i'])
Z([3,'skuValue'])
Z([[6],[[7],[3,'skuTreeItem']],[3,'v']])
Z(z[40])
Z(z[0])
Z(z[1])
Z([[8],'select',[[8],'en',[1,'onSelect']]])
Z([[7],[3,'selectedSku']])
Z([[6],[[7],[3,'skuTreeItem']],[3,'kS']])
Z([[6],[[7],[3,'sku']],[3,'list']])
Z([[7],[3,'skuValue']])
Z([3,'sku-group-extra'])
Z([[6],[[7],[3,'useSlots']],[3,'skuStepper']])
Z([3,'sku-stepper'])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[7],[3,'customStepperConfig']])
Z([[9],[[9],[[8],'change',[[8],'en',[1,'stepperChange']]],[[8],'overLimit',[[8],'en',[1,'onOverLimit']]]],[[8],'stepperState',[[8],'en',[1,'onStepperState']]]])
Z([[7],[3,'hideQuotaText']])
Z([[7],[3,'quota']])
Z([[7],[3,'quotaUsed']])
Z([[7],[3,'selectedNum']])
Z([[6],[[7],[3,'sku']],[3,'stockNum']])
Z([[7],[3,'startSaleNum']])
Z([[7],[3,'stepperTitle']])
Z(z[21])
Z([[6],[[7],[3,'useSlots']],[3,'skuMessage']])
Z([3,'sku-message'])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'child'])
Z([[9],[[9],[[8],'message',[[8],'en',[1,'onMessage']]],[[8],'showdatepicker',[[8],'en',[1,'showDatePicker']]]],[[8],'indextype',[[8],'en',[1,'indexType']]]])
Z([[7],[3,'messageConfig']])
Z([[7],[3,'messages']])
Z([3,'sku-body-bottom'])
Z([3,'sku-actions-top'])
Z([[6],[[7],[3,'useSlots']],[3,'skuActions']])
Z([3,'sku-actions'])
Z([[7],[3,'addCartText']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[7],[3,'buyText']])
Z([[9],[[8],'cart',[[8],'en',[1,'onAddCart']]],[[8],'buy',[[8],'en',[1,'onBuy']]]])
Z([[7],[3,'showAddCartBtn']])
Z([[7],[3,'showBuyBtn']])
Z([[7],[3,'timeFlag']])
Z(z[0])
Z(z[5])
Z(z[2])
Z([[7],[3,'showDatePicker']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'cancel',[[8],'en',[1,'onCancel']]],[[8],'confirm',[[8],'en',[1,'onConfirm']]]])
Z([[7],[3,'formatter']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'dataType']],[1,'time']],[1,''],[[7],[3,'minDate']]])
Z([[7],[3,'title']])
Z([[7],[3,'dataType']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'dataType']],[1,'time']],[[7],[3,'timeCurrent']],[[7],[3,'currentDate']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_3);return __WXML_GLOBAL__.ops_cached.$gwx2_3
}
function gz$gwx2_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_4)return __WXML_GLOBAL__.ops_cached.$gwx2_4
__WXML_GLOBAL__.ops_cached.$gwx2_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-sku-actions'])
Z([[7],[3,'showAddCartBtn']])
Z([[7],[3,'showBuyBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_4);return __WXML_GLOBAL__.ops_cached.$gwx2_4
}
function gz$gwx2_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_5)return __WXML_GLOBAL__.ops_cached.$gwx2_5
__WXML_GLOBAL__.ops_cached.$gwx2_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-sku-header__goods-info'])
Z([[6],[[7],[3,'useSlots']],[3,'skuHeaderPrice']])
Z([3,'sku-header-price'])
Z([3,'_tic'])
Z([[7],[3,'price']])
Z([[7],[3,'priceTag']])
Z([[6],[[7],[3,'useSlots']],[3,'skuHeaderOriginPrice']])
Z([3,'sku-header-origin-price'])
Z([[2,'>'],[[7],[3,'originPrice']],[1,0]])
Z([[2,'!'],[[7],[3,'hideStock']]])
Z([[7],[3,'selectedText']])
Z([3,'sku-header-extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_5);return __WXML_GLOBAL__.ops_cached.$gwx2_5
}
function gz$gwx2_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_6)return __WXML_GLOBAL__.ops_cached.$gwx2_6
__WXML_GLOBAL__.ops_cached.$gwx2_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'priceTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_6);return __WXML_GLOBAL__.ops_cached.$gwx2_6
}
function gz$gwx2_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_7)return __WXML_GLOBAL__.ops_cached.$gwx2_7
__WXML_GLOBAL__.ops_cached.$gwx2_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'_tic'])
Z([1,true])
Z([1,false])
Z([3,'sku-message__input'])
Z(z[3])
Z([[6],[[7],[3,'message']],[3,'name']])
Z([[6],[[7],[3,'message']],[3,'placeholder']])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'required']],[1,1]])
Z([[6],[[7],[3,'message']],[3,'type']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_7);return __WXML_GLOBAL__.ops_cached.$gwx2_7
}
function gz$gwx2_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_8)return __WXML_GLOBAL__.ops_cached.$gwx2_8
__WXML_GLOBAL__.ops_cached.$gwx2_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'message'])
Z([[7],[3,'messageList']])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'image']])
Z([3,'_tic'])
Z([3,'van-sku-messages__image-cell'])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'required']],[1,1]])
Z([[6],[[7],[3,'message']],[3,'name']])
Z([3,'6.2em'])
Z([3,'_p'])
Z([a,[3,'van-sku-messages__image-cell-value '],[[2,'?:'],[[6],[[6],[[7],[3,'messageValues']],[[7],[3,'index']]],[3,'value']],[1,'van-sku-messages__image-cell--active'],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'onChoose']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z(z[5])
Z([3,'photograph'])
Z([3,'18px'])
Z(z[5])
Z([3,'#fff'])
Z([3,'cross'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'date']],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'time']]],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'datetime']]])
Z(z[5])
Z(z[10])
Z(z[10])
Z(z[10])
Z([[9],[[9],[[8],'confirm',[[9],[[8],'en',[1,'onDateTimerPicker']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]],[[8],'showdatepicker',[[8],'en',[1,'showDatePicker']]]],[[8],'indextype',[[8],'en',[1,'indexType']]]])
Z([[7],[3,'index']])
Z([[7],[3,'message']])
Z([[6],[[6],[[7],[3,'messageValues']],[[7],[3,'index']]],[3,'value']])
Z(z[5])
Z(z[10])
Z(z[10])
Z([[2,'!'],[[6],[[7],[3,'message']],[3,'multiple']]])
Z([[9],[[8],'blur',[[9],[[8],'en',[1,'onBlur']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]],[[8],'input',[[9],[[8],'en',[1,'onInput']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]]])
Z(z[8])
Z([3,'200'])
Z([[6],[[7],[3,'message']],[3,'placeholder']])
Z(z[7])
Z([[6],[[7],[3,'message']],[3,'type']])
Z(z[27])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'idcard']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_8);return __WXML_GLOBAL__.ops_cached.$gwx2_8
}
function gz$gwx2_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_9)return __WXML_GLOBAL__.ops_cached.$gwx2_9
__WXML_GLOBAL__.ops_cached.$gwx2_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([a,[3,'van-sku-row__item '],[[2,'?:'],[[7],[3,'choosed']],[1,'van-sku-row__item--active'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[7],[3,'choosable']]],[1,'van-sku-row__item--disabled'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'onSelect']]])
Z([[6],[[7],[3,'skuValue']],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_9);return __WXML_GLOBAL__.ops_cached.$gwx2_9
}
function gz$gwx2_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_10)return __WXML_GLOBAL__.ops_cached.$gwx2_10
__WXML_GLOBAL__.ops_cached.$gwx2_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-sku-row'])
Z([[6],[[7],[3,'skuRow']],[3,'isMultiple']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_10);return __WXML_GLOBAL__.ops_cached.$gwx2_10
}
function gz$gwx2_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_11)return __WXML_GLOBAL__.ops_cached.$gwx2_11
__WXML_GLOBAL__.ops_cached.$gwx2_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-sku-stepper-stock'])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z([3,'van-sku__stepper'])
Z([[9],[[8],'change',[[8],'en',[1,'onChange']]],[[8],'overlimit',[[8],'en',[1,'onOverLimit']]]])
Z([[7],[3,'disableStepperInput']])
Z([1,true])
Z([[7],[3,'stepperLimit']])
Z([[7],[3,'stepperMinLimit']])
Z([3,'small'])
Z([[7],[3,'currentNum']])
Z([[7],[3,'quotaText']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_11);return __WXML_GLOBAL__.ops_cached.$gwx2_11
}
function gz$gwx2_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_12)return __WXML_GLOBAL__.ops_cached.$gwx2_12
__WXML_GLOBAL__.ops_cached.$gwx2_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'skuPrice']],[3,'oldPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_12);return __WXML_GLOBAL__.ops_cached.$gwx2_12
}
function gz$gwx2_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_13)return __WXML_GLOBAL__.ops_cached.$gwx2_13
__WXML_GLOBAL__.ops_cached.$gwx2_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_13);return __WXML_GLOBAL__.ops_cached.$gwx2_13
}
function gz$gwx2_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_14)return __WXML_GLOBAL__.ops_cached.$gwx2_14
__WXML_GLOBAL__.ops_cached.$gwx2_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'addCartText']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[7],[3,'skuBuyBtnText']])
Z([[7],[3,'customStepperConfig']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'skuClose',[[8],'en',[1,'setSkuHide']]],[[8],'skuSelected',[[8],'en',[1,'onSkuSelected']]]],[[8],'skuData',[[8],'en',[1,'onSkuData']]]],[[8],'skuOverLimit',[[8],'en',[1,'onSkuOverLimit']]]],[[8],'stepperChange',[[8],'en',[1,'onSkuNumChange']]]],[[8],'buyClicked',[[8],'en',[1,'onSkuBuy']]]],[[8],'addCart',[[8],'en',[1,'onSkuAddCart']]]],[[8],'openPreview',[[8],'en',[1,'onPreview']]]])
Z([[7],[3,'_goods']])
Z([[6],[[7],[3,'innerSkuData']],[3,'hideStock']])
Z([[7],[3,'popupOpt']])
Z([1,false])
Z([[7],[3,'quota']])
Z([[7],[3,'quotaUsed']])
Z([1,true])
Z([[7],[3,'showSku']])
Z([[7],[3,'showSkuAddCartBtn']])
Z([[7],[3,'showSkuBuyBtn']])
Z([[7],[3,'innerSkuData']])
Z([[6],[[7],[3,'limit']],[3,'startSaleNum']])
Z([[7],[3,'skuUseSlots']])
Z(z[1])
Z([[7],[3,'skuPrice']])
Z([[7],[3,'priceTags']])
Z([3,'sku-header-price'])
Z(z[1])
Z(z[27])
Z([3,'sku-header-origin-price'])
Z([[7],[3,'isCustomSkuBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_14);return __WXML_GLOBAL__.ops_cached.$gwx2_14
}
function gz$gwx2_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_15)return __WXML_GLOBAL__.ops_cached.$gwx2_15
__WXML_GLOBAL__.ops_cached.$gwx2_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z([[7],[3,'bizType']])
Z([[7],[3,'customTrade']])
Z([[9],[[9],[[8],'skuTrade',[[8],'en',[1,'onSkuTrade']]],[[8],'skuClose',[[8],'en',[1,'onSkuClose']]]],[[8],'skuFetchError',[[8],'en',[1,'onSkuFetchError']]]])
Z([[7],[3,'goods']])
Z([[7],[3,'hideSkuStepper']])
Z([[7],[3,'initialSku']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'popupOpt']])
Z([[7],[3,'show']])
Z([[7],[3,'skuScene']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_15);return __WXML_GLOBAL__.ops_cached.$gwx2_15
}
function gz$gwx2_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_16)return __WXML_GLOBAL__.ops_cached.$gwx2_16
__WXML_GLOBAL__.ops_cached.$gwx2_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_16);return __WXML_GLOBAL__.ops_cached.$gwx2_16
}
function gz$gwx2_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_17)return __WXML_GLOBAL__.ops_cached.$gwx2_17
__WXML_GLOBAL__.ops_cached.$gwx2_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'submit'])
Z([[6],[[7],[3,'formatPrice']],[1,1]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'submit-btn'])
Z([[6],[[7],[3,'themeColors']],[3,'linearColor']])
Z([3,'submit-btn-embed'])
Z([[8],'tap',[[8],'en',[1,'onSubmit']]])
Z([[7],[3,'disableSubmit']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx2_17);return __WXML_GLOBAL__.ops_cached.$gwx2_17
}
function gz$gwx2_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_18)return __WXML_GLOBAL__.ops_cached.$gwx2_18
__WXML_GLOBAL__.ops_cached.$gwx2_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([1,true])
Z([3,'choose-goods-list-popup'])
Z([[8],'close',[[8],'en',[1,'close']]])
Z([3,'bottom'])
Z(z[3])
Z([[7],[3,'show']])
Z([[7],[3,'isGoodsListShow']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'goodsListShow']])
Z(z[10])
Z([[7],[3,'item']])
Z(z[0])
Z(z[1])
Z([[8],'buttonClick',[[9],[[8],'en',[1,'onItemCardBtnClick']],[[8],'args',[[4],[[5],[[6],[[6],[[7],[3,'item']],[3,'actionOpt']],[3,'alias']]]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_18);return __WXML_GLOBAL__.ops_cached.$gwx2_18
}
function gz$gwx2_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_19)return __WXML_GLOBAL__.ops_cached.$gwx2_19
__WXML_GLOBAL__.ops_cached.$gwx2_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods'])
Z([3,'goods-info'])
Z([[6],[[7],[3,'goodsTagList']],[3,'length']])
Z([3,'item'])
Z([[7],[3,'goodsTagList']])
Z(z[3])
Z([3,'_tic'])
Z([[7],[3,'themeGeneralAlpha10Color']])
Z([3,'goods-tags__tag'])
Z([1,true])
Z([[7],[3,'themeGeneralColor']])
Z([[6],[[7],[3,'goods']],[3,'sku']])
Z([3,'_p'])
Z([3,'goods-sku-container'])
Z([[8],'tap',[[8],'en',[1,'changeSku']]])
Z(z[6])
Z([3,'goods-sku-arrow'])
Z([3,'arrow-down'])
Z([3,'goods-tail'])
Z([[2,'!=='],[[7],[3,'payPriceStr']],[[7],[3,'originPriceStr']]])
Z(z[6])
Z(z[12])
Z(z[12])
Z([3,'stepperVal'])
Z([[8],'change',[[8],'en',[1,'onChangeNum']]])
Z([[7],[3,'maxNum']])
Z([3,'1'])
Z([[7],[3,'stepperMinusStyle']])
Z([[7],[3,'stepperPlusStyle']])
Z([3,'round'])
Z([[7],[3,'stepperVal']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_19);return __WXML_GLOBAL__.ops_cached.$gwx2_19
}
function gz$gwx2_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_20)return __WXML_GLOBAL__.ops_cached.$gwx2_20
__WXML_GLOBAL__.ops_cached.$gwx2_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleDelete']]])
Z([1,64])
Z([[2,'!'],[[7],[3,'invalid']]])
Z(z[1])
Z(z[2])
Z(z[2])
Z([[9],[[8],'changeSku',[[8],'en',[1,'changeSku']]],[[8],'changeNum',[[8],'en',[1,'changeNum']]]])
Z([[7],[3,'goods']])
Z([[7],[3,'themeGeneralAlpha10Color']])
Z([[7],[3,'themeGeneralColor']])
Z(z[1])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx2_20);return __WXML_GLOBAL__.ops_cached.$gwx2_20
}
function gz$gwx2_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_21)return __WXML_GLOBAL__.ops_cached.$gwx2_21
__WXML_GLOBAL__.ops_cached.$gwx2_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'goods']],[3,'errorMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_21);return __WXML_GLOBAL__.ops_cached.$gwx2_21
}
function gz$gwx2_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_22)return __WXML_GLOBAL__.ops_cached.$gwx2_22
__WXML_GLOBAL__.ops_cached.$gwx2_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cart-goods-list'])
Z([3,'scan-container'])
Z([[7],[3,'computedMarginTop']])
Z([3,'_p'])
Z(z[3])
Z(z[3])
Z([3,'toolbar'])
Z([[9],[[9],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]])
Z(z[3])
Z([3,'delete-wrap'])
Z([[8],'tap',[[8],'en',[1,'onEmptyCart']]])
Z([3,'_tic'])
Z([3,'delete-wrap__icon'])
Z([3,'delete-o'])
Z([3,'14px'])
Z([[2,'||'],[[6],[[7],[3,'goodsList']],[3,'length']],[[6],[[7],[3,'unavailableItems']],[3,'length']]])
Z([3,'goods-list'])
Z([[6],[[7],[3,'goodsList']],[3,'length']])
Z([3,'item'])
Z([[7],[3,'goodsList']])
Z([3,'skuId'])
Z(z[11])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[9],[[9],[[8],'changeSku',[[8],'en',[1,'changeSku']]],[[8],'changeNum',[[8],'en',[1,'changeNum']]]],[[8],'deleteGoods',[[8],'en',[1,'deleteSingleGoods']]]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'themeColors']],[3,'themeGeneralAlpha10Color']])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([[6],[[7],[3,'unavailableItems']],[3,'length']])
Z(z[18])
Z([[7],[3,'unavailableItems']])
Z(z[20])
Z(z[11])
Z(z[3])
Z([[8],'deleteGoods',[[8],'en',[1,'deleteSingleGoods']]])
Z(z[26])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx2_22);return __WXML_GLOBAL__.ops_cached.$gwx2_22
}
function gz$gwx2_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_23)return __WXML_GLOBAL__.ops_cached.$gwx2_23
__WXML_GLOBAL__.ops_cached.$gwx2_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_23);return __WXML_GLOBAL__.ops_cached.$gwx2_23
}
function gz$gwx2_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_24)return __WXML_GLOBAL__.ops_cached.$gwx2_24
__WXML_GLOBAL__.ops_cached.$gwx2_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_24);return __WXML_GLOBAL__.ops_cached.$gwx2_24
}
function gz$gwx2_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_25)return __WXML_GLOBAL__.ops_cached.$gwx2_25
__WXML_GLOBAL__.ops_cached.$gwx2_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_25);return __WXML_GLOBAL__.ops_cached.$gwx2_25
}
function gz$gwx2_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_26)return __WXML_GLOBAL__.ops_cached.$gwx2_26
__WXML_GLOBAL__.ops_cached.$gwx2_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_26);return __WXML_GLOBAL__.ops_cached.$gwx2_26
}
function gz$gwx2_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_27)return __WXML_GLOBAL__.ops_cached.$gwx2_27
__WXML_GLOBAL__.ops_cached.$gwx2_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_27);return __WXML_GLOBAL__.ops_cached.$gwx2_27
}
function gz$gwx2_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_28)return __WXML_GLOBAL__.ops_cached.$gwx2_28
__WXML_GLOBAL__.ops_cached.$gwx2_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c UpSbUA'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b25-2']]])
Z([3,'_tic'])
Z([3,'module consume changed'])
Z([3,'true'])
Z([3,'b25-2'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b25-3']]])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'b25-3'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b25-4']]])
Z(z[5])
Z(z[7])
Z([3,'b25-4'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b25-6']]])
Z(z[5])
Z(z[7])
Z([3,'b25-6'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b25-5']]])
Z(z[5])
Z(z[7])
Z([3,'b25-5'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b25-7']]])
Z(z[5])
Z([1,true])
Z(z[7])
Z([3,'b25-7'])
Z(z[5])
Z([3,'van-toast'])
Z(z[28])
Z(z[5])
Z([3,'van-dialog'])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx2_28);return __WXML_GLOBAL__.ops_cached.$gwx2_28
}
function gz$gwx2_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_29)return __WXML_GLOBAL__.ops_cached.$gwx2_29
__WXML_GLOBAL__.ops_cached.$gwx2_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'_pageStyle']])
Z([3,'r-c ILCiux'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b26-1']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b26-1'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b26-2']]])
Z(z[3])
Z(z[4])
Z([3,'b26-2'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b26-3']]])
Z(z[3])
Z(z[4])
Z([3,'b26-3'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b26-4']]])
Z(z[3])
Z(z[4])
Z([3,'b26-4'])
Z(z[3])
Z([3,'van-toast'])
Z([1,true])
Z(z[3])
Z([3,'van-dialog'])
Z(z[20])
Z(z[3])
Z([3,'_p'])
Z([[8],'setShare',[[8],'en',[1,'handleSalesmanSetShare']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_29);return __WXML_GLOBAL__.ops_cached.$gwx2_29
}
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.wxml','./packages/scan-code-buy/bear/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.wxml','./packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.wxml','./packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.wxml','./packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.wxml','./packages/scan-code-buy/scan-cart/index.wxml','./packages/scan-code-buy/scan-dashboard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_1()
var oB=_mz(z,'view',['bind:touchcancel',0,'bind:touchend',1,'bind:touchstart',1,'capture-bind:touchmove',2,'catch:tap',3,'catchtouchmove',4,'class',5,'data-key',6,'data-t',7],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'style',9,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,10,e,s,gg)){oD.wxVkey=1
var cF=_mz(z,'view',['catch:tap',11,'class',1,'data-key',2,'data-t',3],[],e,s,gg)
var hG=_n('slot')
_rz(z,hG,'name',15,e,s,gg)
_(cF,hG)
_(oD,cF)
}
var oH=_n('slot')
_(xC,oH)
var fE=_v()
_(xC,fE)
if(_oz(z,16,e,s,gg)){fE.wxVkey=1
var cI=_mz(z,'view',['catch:tap',17,'class',1,'data-key',2,'data-t',3],[],e,s,gg)
var oJ=_n('slot')
_rz(z,oJ,'name',21,e,s,gg)
_(cI,oJ)
_(fE,cI)
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx2_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx2_3()
var tM=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'data-t',2,'overlay',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',9,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,10,e,s,gg)){bO.wxVkey=1
var oR=_n('slot')
_rz(z,oR,'name',11,e,s,gg)
_(bO,oR)
}
else{bO.wxVkey=2
var fS=_mz(z,'c',['bind:_init',12,'bind:preview',1,'data-t',2,'hideStock',3,'imgUrl',4,'originPrice',5,'price',6,'priceTag',7,'selectedText',8,'stock',9,'stockThreshold',10,'useSlots',11],[],e,s,gg)
var cT=_n('view')
_rz(z,cT,'slot',24,e,s,gg)
var hU=_n('slot')
_rz(z,hU,'name',25,e,s,gg)
_(cT,hU)
_(fS,cT)
var oV=_n('view')
_rz(z,oV,'slot',26,e,s,gg)
var cW=_n('slot')
_rz(z,cW,'name',27,e,s,gg)
_(oV,cW)
_(fS,oV)
var oX=_n('slot')
_rz(z,oX,'name',28,e,s,gg)
_(fS,oX)
_(bO,fS)
}
var lY=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
var b3=_n('slot')
_rz(z,b3,'name',31,e,s,gg)
_(lY,b3)
var aZ=_v()
_(lY,aZ)
if(_oz(z,32,e,s,gg)){aZ.wxVkey=1
var o4=_n('slot')
_rz(z,o4,'name',33,e,s,gg)
_(aZ,o4)
}
else{aZ.wxVkey=2
var x5=_v()
_(aZ,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'h',['bind:_init',38,'skuRow',1],[],c8,f7,gg)
var oBB=_v()
_(cAB,oBB)
var lCB=function(tEB,aDB,eFB,gg){
var oHB=_mz(z,'g',['bind:_init',44,'bind:select',1,'data-t',2,'selectedSku',3,'skuKeyStr',4,'skuList',5,'skuValue',6],[],tEB,aDB,gg)
_(eFB,oHB)
return eFB
}
oBB.wxXCkey=4
_2z(z,42,lCB,c8,f7,gg,oBB,'skuValue','i','i')
_(h9,cAB)
return h9
}
x5.wxXCkey=4
_2z(z,36,o6,e,s,gg,x5,'skuTreeItem','index','index')
}
var xIB=_n('slot')
_rz(z,xIB,'name',51,e,s,gg)
_(lY,xIB)
var t1=_v()
_(lY,t1)
if(_oz(z,52,e,s,gg)){t1.wxVkey=1
var oJB=_n('slot')
_rz(z,oJB,'name',53,e,s,gg)
_(t1,oJB)
}
else{t1.wxVkey=2
var fKB=_mz(z,'d',['bind:_init',54,'bind:change',1,'bind:over-limit',2,'bind:stepper-state',3,'customStepperConfig',4,'data-t',5,'hideQuotaText',6,'quota',7,'quotaUsed',8,'selectedNum',9,'skuStockNum',10,'startSaleNum',11,'stepperTitle',12,'stock',13],[],e,s,gg)
_(t1,fKB)
}
var e2=_v()
_(lY,e2)
if(_oz(z,68,e,s,gg)){e2.wxVkey=1
var cLB=_n('slot')
_rz(z,cLB,'name',69,e,s,gg)
_(e2,cLB)
}
else{e2.wxVkey=2
var hMB=_mz(z,'e',['bind:_init',70,'bind:indextype',1,'bind:message',2,'bind:showdatepicker',3,'data-ref',4,'data-t',5,'messageConfig',6,'messages',7],[],e,s,gg)
_(e2,hMB)
}
var oNB=_n('slot')
_rz(z,oNB,'name',78,e,s,gg)
_(lY,oNB)
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
e2.wxXCkey=1
e2.wxXCkey=3
_(eN,lY)
var cOB=_n('slot')
_rz(z,cOB,'name',79,e,s,gg)
_(eN,cOB)
var oP=_v()
_(eN,oP)
if(_oz(z,80,e,s,gg)){oP.wxVkey=1
var oPB=_n('slot')
_rz(z,oPB,'name',81,e,s,gg)
_(oP,oPB)
}
else{oP.wxVkey=2
var lQB=_mz(z,'f',['addCartText',82,'bind:_init',1,'bind:buy',2,'bind:cart',3,'buyText',4,'data-t',5,'showAddCartBtn',6,'showBuyBtn',7],[],e,s,gg)
_(oP,lQB)
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,90,e,s,gg)){xQ.wxVkey=1
var aRB=_mz(z,'a',['bind:_init',91,'position',1,'round',2,'show',3],[],e,s,gg)
var tSB=_mz(z,'b',['bind:_init',95,'bind:cancel',1,'bind:confirm',2,'data-t',3,'formatter',4,'minDate',5,'title',6,'type',7,'value',8],[],e,s,gg)
_(aRB,tSB)
_(xQ,aRB)
}
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
oP.wxXCkey=3
xQ.wxXCkey=1
xQ.wxXCkey=3
_(tM,eN)
_(r,tM)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx2_4()
var bUB=_n('view')
_rz(z,bUB,'class',0,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,1,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,2,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
_(r,bUB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx2_5()
var fYB=_n('view')
_rz(z,fYB,'class',0,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,1,e,s,gg)){cZB.wxVkey=1
var o4B=_n('slot')
_rz(z,o4B,'name',2,e,s,gg)
_(cZB,o4B)
}
else{cZB.wxVkey=2
var l5B=_mz(z,'a',['bind:_init',3,'price',1,'priceTag',2],[],e,s,gg)
_(cZB,l5B)
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,6,e,s,gg)){h1B.wxVkey=1
var a6B=_n('slot')
_rz(z,a6B,'name',7,e,s,gg)
_(h1B,a6B)
}
else if(_oz(z,8,e,s,gg)){h1B.wxVkey=2
}
var o2B=_v()
_(fYB,o2B)
if(_oz(z,9,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(fYB,c3B)
if(_oz(z,10,e,s,gg)){c3B.wxVkey=1
}
var t7B=_n('slot')
_rz(z,t7B,'name',11,e,s,gg)
_(fYB,t7B)
cZB.wxXCkey=1
cZB.wxXCkey=3
h1B.wxXCkey=1
o2B.wxXCkey=1
c3B.wxXCkey=1
_(r,fYB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx2_6()
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
}
b9B.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx2_7()
var xAC=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oBC=_mz(z,'a',['bind:_init',2,'center',1,'enableNative',2,'inputClass',3,'isLink',4,'label',5,'placeholder',6,'readonly',7,'required',8,'type',9,'value',10],[],e,s,gg)
_(xAC,oBC)
_(r,xAC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx2_8()
var cDC=_v()
_(r,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_n('view')
var tKC=_v()
_(aJC,tKC)
if(_oz(z,4,cGC,oFC,gg)){tKC.wxVkey=1
var bMC=_mz(z,'a',['bind:_init',5,'class',1,'required',2,'title',3,'titleWidth',4],[],cGC,oFC,gg)
var oNC=_mz(z,'view',['bind:tap',10,'class',1,'data-t',2],[],cGC,oFC,gg)
var xOC=_mz(z,'b',['bind:_init',13,'name',1,'size',2],[],cGC,oFC,gg)
_(oNC,xOC)
var oPC=_mz(z,'b',['bind:_init',16,'color',1,'name',2],[],cGC,oFC,gg)
_(oNC,oPC)
_(bMC,oNC)
_(tKC,bMC)
}
else if(_oz(z,19,cGC,oFC,gg)){tKC.wxVkey=2
var fQC=_mz(z,'d',['bind:_init',20,'bind:confirm',1,'bind:indextype',2,'bind:showdatepicker',3,'data-t',4,'index',5,'message',6,'value',7],[],cGC,oFC,gg)
_(tKC,fQC)
}
else{tKC.wxVkey=3
var cRC=_mz(z,'c',['bind:_init',28,'bind:blur',1,'bind:input',2,'center',3,'data-t',4,'label',5,'maxlength',6,'placeholder',7,'required',8,'type',9,'value',10],[],cGC,oFC,gg)
_(tKC,cRC)
}
var eLC=_v()
_(aJC,eLC)
if(_oz(z,39,cGC,oFC,gg)){eLC.wxVkey=1
}
tKC.wxXCkey=1
tKC.wxXCkey=3
tKC.wxXCkey=3
tKC.wxXCkey=3
eLC.wxXCkey=1
_(oHC,aJC)
return oHC
}
cDC.wxXCkey=4
_2z(z,2,hEC,e,s,gg,cDC,'message','index','index')
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx2_9()
var oTC=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,3,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(r,oTC)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx2_10()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,1,e,s,gg)){aXC.wxVkey=1
}
var tYC=_n('slot')
_(lWC,tYC)
aXC.wxXCkey=1
_(r,lWC)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx2_11()
var b1C=_n('view')
_rz(z,b1C,'class',0,e,s,gg)
var x3C=_mz(z,'a',['bind:_init',1,'bind:change',1,'bind:overlimit',2,'class',3,'data-t',4,'disableInput',5,'integer',6,'max',7,'min',8,'size',9,'value',10],[],e,s,gg)
_(b1C,x3C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,12,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
_(r,b1C)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx2_12()
var f5C=_v()
_(r,f5C)
if(_oz(z,0,e,s,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx2_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx2_14()
var o8C=_mz(z,'a',['addCartText',0,'bind:_init',1,'bind:add-cart',1,'bind:buy-clicked',2,'bind:open-preview',3,'bind:sku-close',4,'bind:sku-data',5,'bind:sku-over-limit',6,'bind:sku-selected',7,'bind:stepper-change',8,'buyText',9,'customStepperConfig',10,'data-t',11,'goods',12,'hideStock',13,'popupOpt',14,'previewOnClickImage',15,'quota',16,'quotaUsed',17,'resetStepperOnHide',18,'show',19,'showAddCartBtn',20,'showBuyBtn',21,'sku',22,'startSaleNum',23,'useSlots',24],[],e,s,gg)
var o0C=_mz(z,'b',['bind:_init',26,'skuPrice',1,'skuPriceTags',2,'slot',3],[],e,s,gg)
_(o8C,o0C)
var lAD=_mz(z,'c',['bind:_init',30,'skuPrice',1,'slot',2],[],e,s,gg)
_(o8C,lAD)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,33,e,s,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
_(r,o8C)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx2_15()
var tCD=_mz(z,'a',['bind:_init',0,'bind:sku-close',1,'bind:sku-fetch-error',1,'bind:sku-trade',2,'bizType',3,'customTrade',4,'data-t',5,'goods',6,'hideSkuStepper',7,'initialSku',8,'offlineId',9,'popupOpt',10,'show',11,'skuScene',12],[],e,s,gg)
_(r,tCD)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx2_16()
var bED=_mz(z,'a',['bind:_init',0,'noAutoAuth',1,'zIndex',1],[],e,s,gg)
_(r,bED)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx2_17()
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,1,e,s,gg)){oHD.wxVkey=1
}
var fID=_mz(z,'a',['bind:_init',2,'bind:tap',1,'class',2,'color',3,'customClass',4,'data-t',5,'disabled',6,'round',7],[],e,s,gg)
_(xGD,fID)
oHD.wxXCkey=1
_(r,xGD)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx2_18()
var hKD=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeOnClickOverlay',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'show',7],[],e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,9,e,s,gg)){oLD.wxVkey=1
var cMD=_v()
_(oLD,cMD)
var oND=function(aPD,lOD,tQD,gg){
var bSD=_mz(z,'a',['_opt',14,'bind:_init',1,'bind:button-click',2,'data-t',3],[],aPD,lOD,gg)
_(tQD,bSD)
return tQD
}
cMD.wxXCkey=4
_2z(z,12,oND,e,s,gg,cMD,'item','index','index')
}
oLD.wxXCkey=1
oLD.wxXCkey=3
_(r,hKD)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx2_19()
var xUD=_n('view')
_rz(z,xUD,'class',0,e,s,gg)
var oVD=_n('view')
_rz(z,oVD,'class',1,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,2,e,s,gg)){fWD.wxVkey=1
var hYD=_v()
_(fWD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_mz(z,'a',['bind:_init',6,'color',1,'customClass',2,'round',3,'textColor',4],[],o2D,c1D,gg)
_(l3D,t5D)
return l3D
}
hYD.wxXCkey=4
_2z(z,4,oZD,e,s,gg,hYD,'item','index','item')
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,11,e,s,gg)){cXD.wxVkey=1
var e6D=_mz(z,'view',['bind:tap',12,'class',1,'data-t',2],[],e,s,gg)
var b7D=_mz(z,'b',['bind:_init',15,'customClass',1,'name',2],[],e,s,gg)
_(e6D,b7D)
_(cXD,e6D)
}
fWD.wxXCkey=1
fWD.wxXCkey=3
cXD.wxXCkey=1
cXD.wxXCkey=3
_(xUD,oVD)
var o8D=_n('view')
_rz(z,o8D,'class',18,e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,19,e,s,gg)){x9D.wxVkey=1
}
var o0D=_mz(z,'c',['bind:_init',20,'bind:change',1,'bind:input',2,'data-model-id',3,'data-t',4,'max',5,'min',6,'minusStyle',7,'plusStyle',8,'theme',9,'value',10],[],e,s,gg)
_(o8D,o0D)
x9D.wxXCkey=1
_(xUD,o8D)
_(r,xUD)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx2_20()
var cBE=_mz(z,'a',['asyncClose',0,'bind:_init',1,'bind:close',1,'data-t',2,'rightWidth',3],[],e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,5,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'b',['bind:_init',6,'bind:change-num',1,'bind:change-sku',2,'data-t',3,'goods',4,'themeGeneralAlpha10Color',5,'themeGeneralColor',6],[],e,s,gg)
_(hCE,oDE)
}
else{hCE.wxVkey=2
var cEE=_mz(z,'c',['bind:_init',13,'goods',1],[],e,s,gg)
_(hCE,cEE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
hCE.wxXCkey=3
_(r,cBE)
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx2_21()
var lGE=_v()
_(r,lGE)
if(_oz(z,0,e,s,gg)){lGE.wxVkey=1
}
lGE.wxXCkey=1
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx2_22()
var tIE=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var eJE=_mz(z,'view',['bind:touchend',3,'bind:touchmove',1,'bind:touchstart',2,'class',3,'data-t',4],[],e,s,gg)
var bKE=_mz(z,'view',['bind:tap',8,'class',1,'data-t',2],[],e,s,gg)
var oLE=_mz(z,'a',['bind:_init',11,'customClass',1,'name',2,'size',3],[],e,s,gg)
_(bKE,oLE)
_(eJE,bKE)
_(tIE,eJE)
var xME=_n('view')
var oNE=_v()
_(xME,oNE)
if(_oz(z,15,e,s,gg)){oNE.wxVkey=1
var fOE=_n('view')
_rz(z,fOE,'class',16,e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,17,e,s,gg)){cPE.wxVkey=1
var oRE=_v()
_(cPE,oRE)
var cSE=function(lUE,oTE,aVE,gg){
var eXE=_mz(z,'b',['bind:_init',21,'bind:change-num',1,'bind:change-sku',2,'bind:delete-goods',3,'data-t',4,'goods',5,'themeGeneralAlpha10Color',6,'themeGeneralColor',7],[],lUE,oTE,gg)
_(aVE,eXE)
return aVE
}
oRE.wxXCkey=4
_2z(z,19,cSE,e,s,gg,oRE,'item','index','skuId')
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,29,e,s,gg)){hQE.wxVkey=1
var bYE=_v()
_(hQE,bYE)
var oZE=function(o2E,x1E,f3E,gg){
var h5E=_mz(z,'b',['bind:_init',33,'bind:delete-goods',1,'data-t',2,'goods',3,'invalid',4],[],o2E,x1E,gg)
_(f3E,h5E)
return f3E
}
bYE.wxXCkey=4
_2z(z,31,oZE,e,s,gg,bYE,'item','index','skuId')
}
cPE.wxXCkey=1
cPE.wxXCkey=3
hQE.wxXCkey=1
hQE.wxXCkey=3
_(oNE,fOE)
}
else{oNE.wxVkey=2
}
oNE.wxXCkey=1
oNE.wxXCkey=3
_(tIE,xME)
_(r,tIE)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx2_23()
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx2_24()
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx2_25()
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx2_26()
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx2_27()
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx2_28()
var eBF=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var bCF=_n('view')
_rz(z,bCF,'style',2,e,s,gg)
var oDF=_n('view')
_rz(z,oDF,'class',3,e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,4,e,s,gg)){xEF.wxVkey=1
var cKF=_mz(z,'a',['bind:_init',5,'bypass',1,'nr',2,'rmId',3],[],e,s,gg)
_(xEF,cKF)
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,9,e,s,gg)){oFF.wxVkey=1
var oLF=_mz(z,'b',['bind:_init',10,'bypass',1,'nr',2,'rmId',3],[],e,s,gg)
_(oFF,oLF)
}
var fGF=_v()
_(oDF,fGF)
if(_oz(z,14,e,s,gg)){fGF.wxVkey=1
var lMF=_mz(z,'c',['bind:_init',15,'nr',1,'rmId',2],[],e,s,gg)
_(fGF,lMF)
}
var cHF=_v()
_(oDF,cHF)
if(_oz(z,18,e,s,gg)){cHF.wxVkey=1
var aNF=_mz(z,'d',['bind:_init',19,'nr',1,'rmId',2],[],e,s,gg)
_(cHF,aNF)
}
var hIF=_v()
_(oDF,hIF)
if(_oz(z,22,e,s,gg)){hIF.wxVkey=1
var tOF=_mz(z,'e',['bind:_init',23,'nr',1,'rmId',2],[],e,s,gg)
_(hIF,tOF)
}
var oJF=_v()
_(oDF,oJF)
if(_oz(z,26,e,s,gg)){oJF.wxVkey=1
var ePF=_mz(z,'f',['bind:_init',27,'noAutoAuth',1,'nr',2,'rmId',3],[],e,s,gg)
_(oJF,ePF)
}
xEF.wxXCkey=1
xEF.wxXCkey=3
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
cHF.wxXCkey=1
cHF.wxXCkey=3
hIF.wxXCkey=1
hIF.wxXCkey=3
oJF.wxXCkey=1
oJF.wxXCkey=3
_(bCF,oDF)
var bQF=_mz(z,'g',['bind:_init',31,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(bCF,bQF)
var oRF=_mz(z,'h',['bind:_init',34,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(bCF,oRF)
_(eBF,bCF)
_(r,eBF)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx2_29()
var oTF=_n('view')
var fUF=_n('view')
_rz(z,fUF,'style',0,e,s,gg)
var cVF=_n('view')
_rz(z,cVF,'class',1,e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,2,e,s,gg)){hWF.wxVkey=1
var l1F=_mz(z,'a',['bind:_init',3,'nr',1,'rmId',2],[],e,s,gg)
_(hWF,l1F)
}
var oXF=_v()
_(cVF,oXF)
if(_oz(z,6,e,s,gg)){oXF.wxVkey=1
var a2F=_mz(z,'b',['bind:_init',7,'nr',1,'rmId',2],[],e,s,gg)
_(oXF,a2F)
}
var cYF=_v()
_(cVF,cYF)
if(_oz(z,10,e,s,gg)){cYF.wxVkey=1
var t3F=_mz(z,'c',['bind:_init',11,'nr',1,'rmId',2],[],e,s,gg)
_(cYF,t3F)
}
var oZF=_v()
_(cVF,oZF)
if(_oz(z,14,e,s,gg)){oZF.wxVkey=1
var e4F=_mz(z,'d',['bind:_init',15,'nr',1,'rmId',2],[],e,s,gg)
_(oZF,e4F)
}
hWF.wxXCkey=1
hWF.wxXCkey=3
oXF.wxXCkey=1
oXF.wxXCkey=3
cYF.wxXCkey=1
cYF.wxXCkey=3
oZF.wxXCkey=1
oZF.wxXCkey=3
_(fUF,cVF)
var b5F=_mz(z,'e',['bind:_init',18,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(fUF,b5F)
var o6F=_mz(z,'f',['bind:_init',21,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(fUF,o6F)
_(oTF,fUF)
var x7F=_mz(z,'g',['bind:_init',24,'bind:set-share',1,'data-t',2],[],e,s,gg)
_(oTF,x7F)
_(r,oTF)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.wxml'] = [$gwx2, './packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.wxml'];else __wxAppCode__['packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.wxml'] = $gwx2( './packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/bear/index.json'] = {"usingComponents":{"_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/bear/index.wxml'] = [$gwx2, './packages/scan-code-buy/bear/index.wxml'];else __wxAppCode__['packages/scan-code-buy/bear/index.wxml'] = $gwx2( './packages/scan-code-buy/bear/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/datetime-picker/index","c":"./sku-header/index","d":"./sku-stepper/index","e":"./sku-messages/index","f":"./sku-actions/index","g":"./sku-row-item/index","h":"./sku-row/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.json'] = {"component":true,"usingComponents":{"a":"./sku-header-price","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/icon/index","c":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","d":"./date-time-field","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/stepper/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.json'] = {"component":true,"usingComponents":{"a":"./../base-sku/index","b":"./components/sku-price","c":"./components/sku-origin-price","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../components/biz-sku/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = [$gwx2, './packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = $gwx2( './packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/item-card/index","b":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","b":"/@y-open/vt/dist/icon/index","c":"/packages/async-tee/@y-open/vt/dist/stepper/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.json'] = {"component":true,"usingComponents":{"a":"../../../@y-open/vt/dist/swipe-cell/index","b":"./Goods","c":"./InvalidGoods","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./../components/GoodsItem","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.wxml'] = [$gwx2, './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.wxml'];else __wxAppCode__['packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.wxml'] = $gwx2( './packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.wxml' );
		__wxAppCode__['packages/scan-code-buy/scan-cart/index.json'] = {"navigationBarTitleText":"购物车","enablePullDownRefresh":false,"disableScroll":true,"usingComponents":{"a":"./../rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main","b":"./../rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main","c":"./../rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main","d":"./../rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main","e":"./../rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main","f":"./../rt/ppt-protocol-local/widgets/rt/InjectProtocol","g":"./../../async-tee/@y-open/vt/dist/toast/index","h":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/scan-cart/index.wxml'] = [$gwx2, './packages/scan-code-buy/scan-cart/index.wxml'];else __wxAppCode__['packages/scan-code-buy/scan-cart/index.wxml'] = $gwx2( './packages/scan-code-buy/scan-cart/index.wxml' );
		__wxAppCode__['packages/scan-code-buy/scan-dashboard/index.json'] = {"usingComponents":{"a":"./../rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main","b":"./../rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main","c":"./../rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main","d":"./../rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main","e":"./../../async-tee/@y-open/vt/dist/toast/index","f":"./../../async-tee/@y-open/vt/dist/dialog/index","g":"./../../async-main/components/showcase/components/salesman-cube/index","_":"../../../components/_/index"},"componentPlaceholder":{"e":"_","f":"_","g":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/scan-code-buy/scan-dashboard/index.wxml'] = [$gwx2, './packages/scan-code-buy/scan-dashboard/index.wxml'];else __wxAppCode__['packages/scan-code-buy/scan-dashboard/index.wxml'] = $gwx2( './packages/scan-code-buy/scan-dashboard/index.wxml' );
	
	define("packages/scan-code-buy/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[28],exports.modules={"3q8r":function(e,t,a){var r=a("8VmE").default,o=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.hideShareMenu=t.request=t.openAddress=void 0;var n=o(a("9ZMt"));t.openAddress=function(){return new Promise((e,t)=>{n.default.$native.chooseAddress({success(t){e({address:t.detailInfo,city:t.cityName,county:t.countyName,userName:t.userName,tel:t.telNumber,province:t.provinceName,areaCode:"",postalCode:t.postalCode})},fail:t})})},t.request=function(e){return new Promise((t,a)=>{n.default.$native.request(r({},e,{success:e=>{e.status=e.statusCode,delete e.statusCode,t(e)},fail:a}))})},t.hideShareMenu=function(e){return void 0===e&&(e=["shareAppMessage","shareTimeline"]),new Promise((t,a)=>{n.default.$native.hideShareMenu({menus:e,success:t,fail:a})})}},AMeJ:function(e,t,a){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.getSystemInfo=void 0;var o=r(a("9ZMt")),n=a("cBG9"),s=["pixelRatio","windowWidth","windowHeight","screenWidth","screenHeight"];t.getSystemInfo=function(e){o.default.$native.getSystemInfo({success(t){var a=n.pick(t,s);e.success&&e.success(a)},fail:e.fail})}},"G+md":function(e,t,a){a.d(t,"d",function(){return n}),a.d(t,"c",function(){return s}),a.d(t,"b",function(){return i}),a.d(t,"e",function(){return c}),a.d(t,"a",function(){return u});var r=a("Fcif");function o(e,t){for(var{keys:a,values:r}=t,o=0;o<a.length;o++){if(+e[a[o]]!=+r[o])return!1}return!0}var n=(e,t)=>{var a=t.values.filter(Boolean);return e.length===a.length},s=(e,t)=>e.find(e=>o(e,t))||null,i=(e,t)=>{var{keys:a,values:r}=t;return a.reduce((t,a,o)=>{if(""!==r[a]){var n=e.find(e=>e.kS===a);if(n&&n.v){var s=n.v.find(e=>e.id===+r[o]);s&&t.push(s)}}return t},[])},c=(e,t,a)=>{var{key:n,valueId:s}=a,i=Object(r.a)({},t,{[n]:s}),c=Object.keys(i),u=[];return c.forEach(e=>{if(i[e])return u.push(i[e])}),c.length>u.length||e.filter(e=>o(e,{keys:c,values:u})).reduce((e,t)=>e+=t.stockNum,0)>0};function u(e){var t=[];for(var a of e)a.v&&a.v.forEach(e=>{(e.previewImgUrl||e.imgUrl)&&t.push(e)});return t}},GJfz:function(e,t,a){function r(e){var t="";switch(e){case 1:t="每天";break;case 2:t="每周";break;case 3:t="每月";break;default:t="";}return t}function o(e){var{isHotel:t=0}=e;return t?"间*晚":"件"}function n(e){var{isPoints:t=0}=e;return t?["兑","兑换"]:["购","购买"]}function s(e){var{singleQuota:t=-1,isVirtualTicket:a,isHaitao:r}=e;return t&&t>0?t:a||r?100:-1}function i(e){var{quotaPeriod:t,startSaleNum:a=1,quotaUsed:i=0,quota:c=0}=e,u=s(e),d=r(t),l=o(e),[p]=n(e),h=[];return a>1&&h.push(""+a+l+"起售"),u>0&&c-i>=u?h.push("一次限"+p+u+l):c>0&&h.push(d+"限"+p+c+l),h.join("，")}function c(e){var{quotaPeriod:t,startSaleNum:a=1,limitType:i,quotaUsed:c=0,quota:u=0,action:d}=e,l=s(e),p=r(t),h=o(e),[f,g]=n(e);if("minus"===d)return a>1?"该商品"+a+h+"起售哦":"至少选择一"+h+"商品";if("plus"===d){if(0===i){if(l>0&&u-c>=l)return"一次最多能"+g+l+h;var m="该商品每人"+p+"限"+f+u+h;return c>0&&(m+="，\n你之前已"+g+"了"+c+h+"。"),m}return"该商品库存不足"}return""}a.d(t,"b",function(){return i}),a.d(t,"a",function(){return c})},HXvW:function(e,t,a){a.d(t,"a",function(){return h});var r=a("Fcif"),o=a("US/N"),n=a("AGZf"),s=a("YeA1"),i=a("lgMb"),c=a("NHEX"),u=a.n(c);function d(e){var t=Object(r.a)({goods_id:e.goodsId,num:e.num,sku_id:e.skuId,price:e.price||0},e.messages,e.goodsExtra),a=Object(r.a)({kdt_id:e.kdtId,store_id:e.storeId||0,store_name:e.storeName||"",postage:e.postage||0,activity_alias:e.activityAlias||"",activity_id:e.activityId||0,activity_type:e.activityType||0,use_wxpay:e.useWxpay||0,from:e.from||""},e.commonExtra);return e.from&&(a.from=e.from),{goodsData:t,commonData:a}}function l(e){var{goodsData:t,commonData:a}=d(e),{propertyIds:o}=t;o&&(t.propertyIds=JSON.stringify(o));var n=[];return Object.keys(e.cartMessages).forEach(t=>{n.push(e.cartMessages[t])}),Object(r.a)({},t,a,{messages:JSON.stringify(n)})}function p(e){var{goodsData:t,commonData:a}=d(e);return{goodsList:JSON.stringify([t]),common:JSON.stringify(a)}}class h{preparePostData(e,t){var a,o,n;return Object(r.a)({},(a=t,o=u()(a,"goods.id",0),n=u()(a,"goods.postage",0),{goodsId:o,kdtId:u()(a,"shop.kdtId",0),storeId:u()(a,"shop.multistore.id",0),storeName:u()(a,"shop.multistore.name",0),postage:"string"!=typeof n?n:0}),function(e){var{selectedNum:t=0,selectedSkuComb:a={},messages:o={},cartMessages:n={}}=e,{id:s=0,price:i=0}=a;return Object(r.a)({},a,{skuId:s,num:t,price:i,messages:o,cartMessages:n})}(e),function(e){var{activityId:t,activityType:a,activityAlias:r}=e.activityInfo||{};return{activityId:t,activityAlias:r,activityType:a}}(e),{goodsExtra:{},commonExtra:{}})}buyHandler(e){return Object(o.requestV2)({method:"POST",path:"/wsctrade/order/goodsBook.json",data:p(e)}).catch(function(e){void 0===e&&(e={}),Object(i.b)(e,{message:"下单失败，请稍后重试"})})}addCartHandler(e){return Object(o.requestV2)({path:"/wscshop/trade/cart/goods.json",method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:l(e)}).then(()=>{Object(n.a)("已成功添加到购物车")}).catch(function(e){void 0===e&&(e={}),Object(i.b)(e,{message:"添加失败，请稍后重试"})})}onBuyEnd(e){var{dmc:t}=Object(s.a)();t.navigate("ConfirmOrder",{kdt_id:e.kdtId,book_key:e.bookKey,bookKey:e.bookKey})}}},JLoT:function(e,t,a){a.d(t,"a",function(){return o});var r=new Map;function o(e){var t,a=Math.floor(Math.random()*Math.floor(t))+"",o=function(e,t){return e+"|$|"+t};return{listen(t,n){r.set(o(a,t),n),e.event.listen(t,n)},remove(t){var n=r.get(o(a,t));n&&(e.event.remove(t,n),r.delete(o(a,t)))}}}},QCxY:function(e,t,a){var r=this&&this.__createBinding||(Object.create?function(e,t,a,r){void 0===r&&(r=a),Object.defineProperty(e,r,{enumerable:!0,get:function(){return t[a]}})}:function(e,t,a,r){void 0===r&&(r=a),e[r]=t[a]}),o=this&&this.__exportStar||function(e,t){for(var a in e)"default"===a||t.hasOwnProperty(a)||r(t,e,a)};Object.defineProperty(t,"__esModule",{value:!0}),o(a("g+2k"),t),o(a("3q8r"),t)},QZpY:function(e,t,a){a.d(t,"a",function(){return n}),a.d(t,"b",function(){return s});var r=a("Fcif");function o(e){var t=[];try{t=JSON.parse(e||"[]")||[]}catch(e){}return t}function n(e){var{goodsGroupList:t=[],unavailableItems:a=[]}=e[0]||{};return{goodsList:t.reduce((e,t)=>e.concat(t.goodsList||[]),[]).map(e=>{return Object(r.a)({},e,{sku:(t=e.sku,o(t).map(e=>e.v).join("，")),skuProps:o(e.sku)});var t}),unavailableItems:a}}function s(e){void 0===e&&(e=[]),Array.isArray(e);var t={};return e.forEach(e=>{t[e.k_id]=[e.v_id]}),t}},SgN2:function(e,t,a){a.d(t,"a",function(){return r});var r={QUOTA_LIMIT:0,STOCK_LIMIT:1}},Tjp4:function(e,t,a){a.d(t,"a",function(){return n});var r=a("Fcif"),o=a("zMoS");function n(e){void 0===e&&(e=[]);var t=[],a=[],n=[],s=[{kdtId:Object(o.a)(e,"[0].kdtId"),storeId:Object(o.a)(e,"[0].storeId",0)}];return e.forEach(e=>{var o,s,i,c,u;try{u=JSON.parse(e.extraAttribute||"{}").bizData}catch(e){}var d={kdtId:e.kdtId,goodsId:e.goodsId,skuId:e.skuId,propertyIds:e.propertyIds||[],activityId:e.activityId,activityType:+e.activityType||0},l=null==e||null==(o=e.bizExtension)||null==(s=o.cartBizMark)?void 0:s.tpps,p=Object(r.a)({},d,{storeId:e.storeId||0,price:e.payPrice||0,num:e.num,itemMessage:e.messages||"",extensions:{tpps:l},isSevenDayUnconditionalReturn:e.isSevenDayUnconditionalReturn||!1});e.deliverTime&&(p.deliverTime=e.deliverTime);var h=(null==e||null==(i=e.bizExtension)||null==(c=i.cartBizMark)?void 0:c.promotionMark)||"";h&&(p.promotionMark=h);var f=Object(r.a)({},d,{bizTracePointExt:u,cartCreateTime:e.createdTime,cartUpdateTime:e.updatedTime}),g=Object(r.a)({},d,{activityAlias:e.activityAlias});t.push(p),a.push(f),n.push(g)}),{config:{},items:t,sellers:s,source:{itemSources:a,orderFrom:"cart",orderMark:"online_scan_buy"},ump:{activities:n}}}},TpMD:function(e,t,a){var r=a("Fcif"),o=a("esrA"),n="@wsc-tee-trade/scan-code-buy-dashboard__page-setup",s="@wsc-tee-trade/scan-code-buy-dashboard_shop-banner",i="@wsc-tee-trade/scan-code-buy-dashboard_step-description",c="@wsc-tee-trade/scan-code-buy-dashboard_scan-entry",u="@wsc-tee-trade/scan-code-buy-dashboard_tab-bar",d=Object(o.a)({a:{p:[{routes:["/packages/scan-code-buy/scan-dashboard/index"],containers:[{contentType:"module",contents:["b26-0","b26-1","b26-2","b26-3","b26-4","b26-5"]}],modules:[]}]},m:[["b26-0",n,null],["b26-1",s,null],["b26-2",i,null],["b26-3",c,null],["b26-4",u,{d:{activeIndex:["b26-0","tabBarActiveIndex"]}}],["b26-5","@ext-tee-wsc-decorate/theme-color",null]],e:[[n,{d:"kdtId;2;tabBarActiveIndex;2;shopName;2;shopLogo;2;offlineName;2",el:"tabBarClick",li:"onPullDownRefresh;onPageShow"}],[s,{d:"themeGeneralColor;4;shopName;4;shopLogo;4;offlineName;4"}],[i,{d:"themeGeneralColor;4"}],[c,{d:"themeColors;4;themeCSS;4"}],[u,{d:"themeColors;4;activeIndex;4",e:"tabBarClick"}],["@ext-tee-wsc-decorate/theme-color",{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}]]}),l=a("9ZMt"),p=a("taYb"),h=a("YeA1"),f=a("US/N"),g=a("JQZX");class m{ajax(e){var{url:t,data:a,errorMsg:o="",query:n}=e,{header:s={}}=e;return s=Object(r.a)({"content-type":"application/json"},s),new Promise((i,c)=>Object(f.default)(Object(r.a)({},e,{origin:"h5",path:t,header:s,data:a,query:n,withCredentials:!0})).then(e=>i(e)).catch(function(e){return void 0===e&&(e={}),/request:/.test(e.msg||"")&&(e=Object(r.a)({},e,{msg:"网络错误"})),302===e.code?c(e):c(e.msg||"string"==typeof e?e:o)}))}jsonp(e){return this.ajax(Object(r.a)({dataType:"jsonp"},e))}}["get","post"].forEach(e=>{m.prototype[e]=function(t){return this.ajax(Object(r.a)({method:e},t))}});var v=new m,b=getApp(),y={0:"/packages/scan-code-buy/scan-dashboard/index",1:"/packages/trade/order/list/index?scene=onlineScanBuy",2:"/packages/usercenter/dashboard/index?scene=onlineScanBuy"};var S=a("LTsD");var k=a("0MZB");var I=a("xKtA");var x=a("gAs1");var w=a("jIjC"),_={config:d,builtinBundle:{"@wsc-tee-trade/scan-code-buy-dashboard__page-setup":class{constructor(e){var t=this;this.ctx=e.ctx,this.isUpdatingCartGoodsList=!1,this.isInitFetchOfflineInfo=!0,this.ctx.env.getQueryAsync().then(function(e){void 0===e&&(e={});var{kdtId:a="",offlineId:r=0}=p.a.toCamelCase(e);t.ctx.data.kdtId=a||b.getKdtId();var o=+r;b.updateKdtId(+a),Object(f.setRequestDep)({kdtId:t.ctx.data.kdtId,offlineId:o||Object(f.getRequestDep)().offlineId}),t.ctx.data.tabBarActiveIndex=0,o&&b.setOfflineId(o),t.updateOfflineData(o),b.waitForEnterShop().then(e=>{var{logo:a,shop_name:r}=e;t.ctx.data.shopLogo=a,t.ctx.data.tempShopName=r,o||e.offlineId||(t.ctx.data.shopName=r,function(e,t){var{isMultiStore:a,openHideStore:r}=e;if(a&&!t&&!b.__doingSwitchStore)b.__doingSwitchStore=!0,r?l.default.navigate({url:"/packages/shop/multi-store/select-poi/index/index"}):l.default.navigate({url:"/packages/shop/multi-store/index/index"})}(e,o))})}),this.initEvents()}onPullDownRefresh(){}onPageShow(){this.isInitFetchOfflineInfo||this.updateOfflineData()}initEvents(){Object(h.d)(this,{tabBarClick:e=>{e!==this.ctx.data.tabBarActiveIndex&&l.default.$native.navigateTo({url:y[e]})}})}updateOfflineData(e){this.isInitFetchOfflineInfo=!1;var t,a=e||b.getOfflineId();a&&(t={offlineId:a,kdtId:this.ctx.data.kdtId},v.get({url:"/wscshop/showcase/multistore/detail.json",query:{kdt_id:t.kdtId,id:t.offlineId}})).then(e=>{this.ctx.data.offlineName=e.name}).catch(()=>{this.ctx.data.shopName=this.ctx.data.tempShopName})}onShareAppMessage(e){if(this.webviewShareData)return this.webviewShareData;var{from:t,target:a={}}=e||{},{dataset:r={}}=a,{shareTag:o}=r,{title:n,imageUrl:s}=this.shareData||{},i=this.ctx.env.route,c=[],u=this.options||{};Object(g.a)(u,(e,t)=>{c.push(t+"="+e)});var d={title:n||this.pageTitle,imageUrl:s};return"button"===t&&o&&c.push("shareTag="+o),d.path=i+"?"+c.join("&"),d}},"@wsc-tee-trade/scan-code-buy-dashboard_shop-banner":class{constructor(e){this.ctx=e.ctx,this.widget={widget:S}}},"@wsc-tee-trade/scan-code-buy-dashboard_step-description":class{constructor(e){this.ctx=e.ctx,this.widget={widget:k}}},"@wsc-tee-trade/scan-code-buy-dashboard_scan-entry":class{constructor(e){this.ctx=e.ctx,this.widget={widget:I}}},"@wsc-tee-trade/scan-code-buy-dashboard_tab-bar":class{constructor(e){this.ctx=e.ctx,this.widget={widget:x}}},"@ext-tee-wsc-decorate/theme-color":w.a}},O=l.default.getGlobal("ranta-app-runtime"),F=O.getPageOptions({rantaOptions:Object(r.a)({page:"/packages/scan-code-buy/scan-dashboard/index"},_),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:O,tee:l.default,usedLifecycles:["onPullDownRefresh","onPageShow"]});l.default.page({mixins:[F,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}},{data:()=>({alias:""})}]})},UD07:function(e,t,a){a.d(t,"a",function(){return o});var r=new Map;function o(e){var t,a=Math.floor(Math.random()*Math.floor(t))+"",o=function(e,t){return e+"|$|"+t};return{listen(t,n){r.set(o(a,t),n),e.event.listen(t,n)},remove(t){var n=r.get(o(a,t));n&&(e.event.remove(t,n),r.delete(o(a,t)))}}}},YgaE:function(e,t,a){a.d(t,"a",function(){return l});class r{beforeSkuLoad(e,t){t()}afterSkuLoad(e,t){t()}beforeShow(e,t){t()}afterShow(e){}beforeTrade(e,t){t()}}var o=a("YeA1");class n extends r{beforeSkuLoad(e,t){var{goods:a}=e;if(1!==a.isVirtual)t();else{var{dmc:r}=Object(o.a)();r.navigate("GoodsDetail",{alias:a.alias})}}afterSkuLoad(e,t){var{skuData:a,shop:r,limit:o}=e;!a.noneSku||r.showBuyBtn||r.hideShoppingCart||0!==a.messages.length||1!==o.startSaleNum?t():t({skip:1})}}var s=a("AGZf");class i extends r{beforeTrade(e,t){var{postData:a,goods:r}=e;void 0!==r.supportUnconditionalReturn&&(a.goodsExtra.isSevenDayUnconditionalReturn=r.supportUnconditionalReturn),t()}afterShow(e){var{skuData:{limit:t}}=e;t.quotaUsed>=t.quota&&0!==t.quota&&Object(s.a)("该商品限购"+t.quota+",你之前已经购买"+t.quotaUsed+"件")}}var c={},u="feature",d="goods";function l(e){if(c[e])return c[e];switch(e){case u:c[e]=new n;break;case d:c[e]=new i;break;default:c[e]=new r;}return c[e]}},bPTo:function(e,t,a){var r=a("Fcif"),o=a("esrA"),n="@ext-tee-wsc-decorate/theme-color",s="@wsc-tee-trade/scan-code-buy-cart__page-setup",i="@wsc-tee-trade/scan-code-buy-cart__scan-goods",c="@wsc-tee-trade/scan-code-buy-cart__goods-list",u="@wsc-tee-trade/scan-code-buy-cart__cart-submit",d="@ext-tee-wsc-goods/biz-sku-independent",l="@wsc-tee-trade/scan-code-buy-cart__choose-goods-list",p=Object(o.a)({a:{p:[{routes:["/packages/scan-code-buy/scan-cart/index"],containers:[{contentType:"module",contents:["b25-1","b25-2","b25-3","b25-4","b25-0","b25-6","b25-5","b25-7"]}],modules:[]}]},m:[["b25-0",n,{d:{kdtId:null}}],["b25-1",s,null],["b25-2",i,{e:{close:[["b25-6"],["b25-5","closeSku"]]}},{properties:{bypass:"module consume changed"}}],["b25-3",c,null,{properties:{bypass:"module consume changed"}}],["b25-4",u,null],["b25-5",d,null],["b25-6",l,null],["b25-7","@passport-tee/protocol",null,{properties:{noAutoAuth:!0}}]],e:[[n,{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}],[s,{d:"kdtId;2;bizName;2",li:"onPullDownRefresh;onPageShow"}],[i,{d:"themeGeneralColor;4",e:"showSku;hideSku;showGoodsList;hideGoodsList",el:"addCart;close",pi:"addCart"}],[c,{d:"goodsList;2;unavailableItems;2;themeColors;4;goodsList;6;unavailableItems;6",e:"showSku;hideSku",el:"addCart",lc:"hexToRgb",p:"addCart;refreshCartGoodsList",pi:"refreshCartGoodsList",li:"onPageShow"}],[u,{d:"themeColors;4;goodsList;4"}],[d,{d:"themeCSS;4;offlineId;4",e:"addCart;closeSku",el:"showSku;hideSku"}],[l,{d:"themeCSS;4",e:"showSku;hideSku;close",el:"addCart;showGoodsList;hideGoodsList",pi:"addCart"}],["@passport-tee/protocol",{d:"cloudDesignConfig;4",w:"ProtocolPopup;ProtocolContent;CloudProtocolContent",wc:"ProtocolContent;CloudProtocolContent",p:"invokeProtocolCloud",pi:"invokeAuthCloud"}]]}),h=a("9ZMt"),f=a("jIjC"),g=a("taYb"),m=getApp();var v=a("5ngR");var b=a("TGIX"),y=a("QZpY"),S=a("xe4u"),k=a("uDkA"),I=a("AGZf"),x=getApp();var w=a("tZic");var _=a("2+4r"),O=a.n(_);class F{}F.widgets={Main:O.a};var j=a("6eH1"),D=a.n(j);class C{constructor(e){this.ctx=e.ctx}}C.widgets={Main:D.a};var P=a("QxN7");var T=a("Idik"),A=a.n(T),M=a("HO9F"),q=a.n(M),N=a("H2od"),E=a.n(N),z=a("biOh"),L=a.n(z);class U extends class extends class{constructor(e){this.ctx=e.ctx}resolveProtocol(){return this.__protocolPs||(this.__protocolPs=a.e("packages/async-main/chunk").then(a.t.bind(null,"HsSF",7)).catch(e=>{throw this.__protocolPs=void 0,P.platform.authLogger.logSkynet("Resolve protocol failed",{errMsg:Object(P.getErrorMsg)(e),err:e}),e})),this.__protocolPs}invokeProtocol(){return this.resolveProtocol().then(e=>new e.InvokeProtocol({source:"@ext/protocol_"+Date.now()}))}}{}{constructor(e){super(e),this.initCloudData()}initCloudData(){}}U.widgets={ProtocolPopup:q.a,ProtocolContent:E.a,CloudProtocolContent:L.a,InjectProtocol:A.a};var G={config:p,builtinBundle:{"@ext-tee-wsc-decorate/theme-color":f.a,"@wsc-tee-trade/scan-code-buy-cart__page-setup":class{constructor(e){var t=this;this.ctx=e.ctx,this.isUpdatingCartGoodsList=!1,this.ctx.env.getQueryAsync().then(function(e){void 0===e&&(e={});var{kdtId:a=""}=g.a.toCamelCase(e);t.ctx.data.kdtId=a||m.getKdtId(),t.ctx.data.bizName="cart",t.initEvents()})}onPullDownRefresh(){}onPageShow(){}initEvents(){}},"@wsc-tee-trade/scan-code-buy-cart__scan-goods":class{constructor(e){this.ctx=e.ctx,this.widget={widget:v}}},"@wsc-tee-trade/scan-code-buy-cart__goods-list":class{constructor(e){this.ctx=e.ctx,this.widget={widget:b},this.kdtId=x.getKdtId(),this.init(),this.ctx.process.invoke("refreshCartGoodsList")}onPageShow(){this.ctx.process.invoke("refreshCartGoodsList")}init(){this.ctx.data.goodsList=[],this.ctx.data.unavailableItems=[],this.ctx.process.define("addCart",(e,t)=>{var a=Object(r.a)({},e,{kdtId:this.kdtId,channelId:k.a,dcps:"",bizTracePointExt:"{}"}),o=t&&"function"==typeof t&&t||(()=>{});return Object(S.a)(a).then(()=>{Object(I.a)("加购成功"),this.ctx.process.invoke("refreshCartGoodsList"),o()}).catch(e=>{o(),Object(I.a)(e.msg||e.message||"加购失败")})});var e,t=!1;this.ctx.process.define("refreshCartGoodsList",()=>t?Promise.resolve(e):(t=!0,e=Object(S.d)({kdtId:this.kdtId}).then(e=>{t=!1;var{goodsList:a,unavailableItems:r}=Object(y.a)(e);return this.ctx.data.goodsList=a,this.ctx.data.unavailableItems=r,e}).catch(()=>{t=!1})))}},"@wsc-tee-trade/scan-code-buy-cart__cart-submit":class{constructor(e){this.ctx=e.ctx,this.widget={widget:w}}},"@ext-tee-wsc-goods/biz-sku-independent":F,"@wsc-tee-trade/scan-code-buy-cart__choose-goods-list":C,"@passport-tee/protocol":U}},K=h.default.getGlobal("ranta-app-runtime"),R=K.getPageOptions({rantaOptions:Object(r.a)({page:"/packages/scan-code-buy/scan-cart/index"},G),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:K,tee:h.default,usedLifecycles:["onPageShow","onPullDownRefresh"]});h.default.page({mixins:[R,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},cBG9:function(e,t,a){Object.defineProperty(t,"__esModule",{value:!0}),t.pick=void 0,t.pick=function(e,t){return Object.keys(e).reduce((a,r)=>(t.includes(r)&&(a[r]=e[r]),a),{})}},cBKE:function(e,t,a){a.d(t,"a",function(){return o});var r=getApp();function o(e){return r.request({path:"/wscgoods/tee-app/goods.json",query:e})}},cZFk:function(e,t,a){a.d(t,"a",function(){return oe}),a.d(t,"c",function(){return ne}),a.d(t,"b",function(){return se});var r=a("QCxY"),o=a("Fcif"),n=a("DXKY"),s=a("WLNV"),i=(a("taYb"),a("2wjL")),c=a("YeA1"),{dmc:u}=Object(c.a)(),d=e=>u.domain.readDomain(e).then(e=>"https://"+e.domain),l={cashier:"https://cashier.youzan.com",uic:"https://uic.youzan.com",carmen:"https://open.youzan.com",h5:"https://h5.youzan.com",h5m:"https://h5.m.youzan.com",trade:"https://trade.youzan.com",qiniu:"https://img01.yzcdn.cn",money:"https://money.youzan.com",guang:"https://g.youzan.com",baymax:"https://open.youzan.com/bifrost"},p={origin:"carmen",pathname:"",query:{}};var h=async function(e){var t=((e=Object(s.a)({},p,e)).pathname||"").startsWith("/");return d(e.origin).then(t=>t||l[e.origin]).catch(()=>l[e.origin]).then(a=>{var r=a+(t?"":"/")+e.pathname;return i.a.add(r,e.query)})},f={},g=1;var m={set(e){var t="db_"+g++;return f[t]=e,t},delete(e){delete f[e]},get(e,t){void 0===t&&(t=!0);var a=f[e];return t&&delete f[e],a}},v=a("2ktG"),b=()=>{},y={},S={globalData:{shopInfo:{isMultiStore:!1}},db:m,carmen:function(e){if(!(e=Z(e=Object(s.a)({},R,e))).api)throw new Error("Carmen 接口必须提供 api");return e.path=("/api/oauthentry/"+e.api).replace("//","/"),$(e)},request:Q,logger:{requestError:b,onError:b,getGlobal:b,appError:b},isSwitchTab:()=>Promise.resolve(!1),updateYouzanUserInfo(){},getOfflineId(){var{shopInfo:e={}}=y;return e.offlineId||0},getKdtId:()=>y.kdtId||0,getFansType:()=>"",getSessionId(){var{token:e={}}=y;return e.sessionId||""},getShopConfigData:()=>new Promise(e=>{e({show_buy_btn:!0,hide_shopping_cart:!1})}),getShopInfo:()=>Promise.resolve({}),getImData:()=>new Promise(e=>{e({})}),getUserInfo(){},getPointsName:()=>Promise.resolve({pointsName:"积分"}),getPoints:()=>Q({path:"wscump/integral/user_points.json"})};S.storage=Object(v.a)();var k=function(){return getApp?getApp():S},I=a("x5Yp"),x={};function w(e){try{return Object(I.a)(x)&&wx.getExtConfigSync&&(x=wx.getExtConfigSync()),e?x[e]:x}catch(e){return{}}}var _=a("aOlM"),O=a("3tyi"),F=(a("PZW/"),a("zMoS"),new(a("svh/").d)({state:{config:{grantType:"yz_union",weappType:"",version:w("userVersion")},pluginData:{},token:{},shop:{kdtId:0,im:null,nav:{},vip:null,base:null,store:null,config:null,copyright:{isCustomized:!1,logo:"https://img01.yzcdn.cn/weapp/wsc/jda6QN.png"},theme:{themeClass:"th0",isFantasy:!1,themeFetched:!1,type:0},isMultiStore:!1,autoEntryStore:0,soldOutRecommend:!1,openHideStore:0,multiStoreSwitch:!1,hideTopBar:0,hasBase:!1,logo:"",shop_name:"",shop_type:0,kdt_id:0,service:{},security:{},wechat_sync_shopping_list:0,isServiceDue:!1,virtualGoodsCannotWePay:!1,offlineId:0,chainStoreInfo:{},shop_business_isopen:!0,suspend_message:""},sceneData:{},userInfo:{poi:null}},mutations:{UPDATE_TOKEN(e,t){e.token=t;var a=Object(O.a)(t,["avatar","gender","kdtId","mobile","openId","userId","yzUserId","nickName","fansType","viewTrack2","platformFansId","isDefaultAvatar"]);a.nickname=a.nickName,delete a.nickName,e.userInfo=a},UPDATE_CONFIG(e,t){Object.assign(e.config,t),e.config.appId&&function(e){void 0===e&&(e={});H=Object(o.a)({},H,e),Object(G.setRequestDep)(H)}({appId:e.config.appId,version:e.config.version})},UPDATE_PLUGIN_DATA(e,t){var{pluginData:a}=e;a.pluginHostAppId=t.appId,a.pluginHostOpenId=t.openId},UPDATE_USER_INFO(e,t){e.userInfo=Object(o.a)({},e.userInfo,t,{isDefaultAvatar:!1})},UPDATE_SCENE_DATA(e,t){e.sceneData=Object(o.a)({},e.sceneData,t)},UPDATE_SHOP_DATA(e,t){void 0===t&&(t={}),e.shop=Object(o.a)({},e.shop,t)}}})),{state:j}=(a("Y28S"),F);function D(e){return!(""===(t=e)||null==t||"null"===t||"undefined"===t)&&/[^\s]+~[^\s]+/.test(e);var t}function C(e,t){return void 0===t&&(t={}),i.a.add(e,t).replace(/^http(s)?:\/\/[^/]*\//,"storage://").replace(/access_token=([^&]*)/,"").replace(/app_id=([^&]*)/,"")}function P(e){var t=getApp();if(t&&t.logger){var a=t.logger.getLogParams(),{user:r,context:o}=a,n=null==o?void 0:o.from_params;D(n)&&(e.from_params=n),r.uuid&&(e.uuid=r.uuid,e.ftime=r.ftime)}}var T={inited:!1,cacheKeySet:new Set,cacheKeyMap:Object.create(null),cacheStorage:{}},A=Object(_.a)(()=>{wx.setStorage({key:"request-cache",data:{cacheKeyMap:T.cacheKeyMap,cacheStorage:T.cacheStorage}})},1e3),M=()=>{if(!T.inited){T.inited=!0;var e=Object.create(null);try{e=wx.getStorageSync("request-cache")||{}}catch(e){}var{cacheKeyMap:t={},cacheStorage:a={}}=e,r=+new Date/1e3;Object.keys(t).forEach(e=>{var o=t[e].expireTime-r;o>0&&N(e,a[e],o)})}};function q(e){T.cacheKeySet.delete(e),delete T.cacheKeyMap[e],delete T.cacheStorage[e]}function N(e,t,a){void 0===a&&(a=86400);var r=+new Date/1e3;T.cacheKeySet.add(e),T.cacheKeyMap[e]={key:e,createTime:r,expireTime:r+a},T.cacheStorage[e]=t}function E(e){return"object"==typeof e?JSON.parse(JSON.stringify(e)):e}var z=a("Oq22"),L=a("Qzzd"),U={init:()=>U,mark:z.a,setEnv:L.c,setExtra:L.d,addTrack:()=>{},capture:L.b,captureEvent:()=>{},captureXhr:()=>{},addProcessor:()=>0,removeProcessor:()=>{},addFilter:()=>0,removeFilter:()=>{},addCaptor:()=>0,removeCaptor:()=>{},setPageGroup:()=>{},setOptions:L.e,markRendered:()=>{}},G=a("US/N"),K={config:{},method:"GET",header:{}},R={origin:"carmen",header:{"content-type":"application/x-www-form-urlencoded"}},B={origin:"h5",header:{"content-type":"application/json"}},H={appId:"",version:"",kdtId:"",offlineId:"",accessToken:"",sessionId:"",hasShop:!1,hasToken:!1},J=[],Y=[],V=[];function Q(e){return $(e=Object(s.a)({},B,e))}function Z(e){void 0===e&&(e={});var t=t=>Object(o.a)({},e,{query:Object(o.a)({},e.query,{retail_source:t})}),a=(k()||{}).globalData||{},r=w("userVersion");switch(a.scene){case 1:return t("MINAPP-SCAN-"+(r=r||"3.8.0"));case 2:return t("MINAPP-FREE-"+(r=r||"3.12.0"));case 3:return t("MINAPP-SHELF-"+(r=r||"1.0.0"));default:return e;}}function $(e){return e=Object(s.a)({},K,e),new Promise((t,a)=>{var{success:r,fail:n,complete:s}=e;e.success=e=>{try{r?r(e)&&t(e):t(e),s&&s(e)}catch(e){}},e.fail=e=>{n?n(e)&&a(e):a(e),s&&s(e)},X(e.config,()=>async function(e){void 0===e&&(e={});var t=await te(e),{success:a}=e,r=W(t);e.config||(e.config={});if(e.config.cache){var n=function(e,t){var{url:a,data:r}=e;void 0===t&&(t=null),M();var o=C(a,r);if(T.cacheKeySet.has(o)){var n=+new Date/1e3,s=T.cacheStorage[o];if(s){if("number"==typeof t&&n<T.cacheKeyMap[o].createTime+t)return E(s);if("number"!=typeof t&&n<T.cacheKeyMap[o].expireTime)return E(s)}q(o)}return null}(t,e.config.expire);if(t.method&&"GET"!==t.method)return r(!1,!0);if(e.config.forceRefreshCache||!n)return r(!0,!0);if(n&&(n.fromCache=!0),e.config.needRefresh&&n)return a(Object(o.a)({},n,{cacheData:{refresh:!0,refreshPromise:r(!0,!1)}}));a(n)}else r(!1,!0)}(e))})}function W(e){return(t,a)=>new Promise((t,a)=>{var r=k(),n=r&&r.globalData&&r.globalData.enableHttp2;wx.request(Object(o.a)({},e,{success:e=>t(e),fail:e=>a(e),enableHttp2:n,complete:t=>{try{U.captureXhr({statusCode:t.statusCode||0,method:e.method,url:e.url,params:e.data})}catch(e){var a=k();a.logger&&a.logger.appError({name:"hummer_sdk_error",message:e.message,detail:{}})}}}))}).catch(function(e,t,a){return t=>{var r=t.res||t.message||t||{},o=("carmen"===e.origin?r.error_response:r)||{};if(n.a.trigger("request:api:fail",{requestOptions:e,response:o}),a){var s=o.errMsg||o.msg||o.message||"接口调用失败，请稍后重试";e.fail({code:o.code||-9999,msg:s,res:o})}return Promise.reject("请求失败")}}(e,0,a)).then(function(e,t,a){return r=>{var s=function(e,t){var a=t;if("string"===e.dataType&&"string"==typeof t)try{a=JSON.parse(t)}catch(e){var r=t.toString().replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,"");try{a=JSON.parse(r)}catch(e){}}return a}(e,r.data),i={code:r.code||-9999,msg:r.errMsg||r.msg||"服务器请求失败，请稍后重试",res:s};if(200!==r.statusCode)return n.a.trigger("request:server:fail",{requestOptions:e,response:r}),a&&e.fail(i),Promise.reject(i);r=s;var c="carmen"===e.origin,u="baymax"===e.origin;if(function(e){void 0===e&&(e={});var t=0===e.code,a=!0===e.success;return void 0!==e.response&&!e.error_response||t||a}(r)){var d=c?r.response:r.data;"object"!=typeof d&&(d={value:d}),t&&function(e,t){var{url:a,data:r,expire:o=86400}=e;M();var n=C(a,r);if(T.cacheKeySet.size>25){var s=[...T.cacheKeySet].map(e=>T.cacheKeyMap[e]);s.sort((e,t)=>e.expireTime-t.expireTime);for(var i=T.cacheKeySet.size-25,c=+new Date/1e3,u=0;u<s.length;u+=1){var d=s[u];if(q(d.key),u>i&&d.expireTime>c)break}}N(n,E(t),o),A()}(Object(o.a)({},e,{expire:e._options.config.expire}),d);try{a&&e.success(d)}catch(t){n.a.trigger("request:business:fail",{requestOptions:e,response:r,error:t})}return d}return c&&(r=r.error_response),u&&(r.gw_err_resp?((r=r.gw_err_resp).code=r.err_code,r.msg=r.err_msg):r.msg=r.message),-1===r.code||(40010===r.code||40009===r.code)&&c||4205===r.code?new Promise((r,o)=>{function s(){a&&e.fail(i),o()}function c(){n.a.off("auth:token:fail",s),te(e._options).then(o=>{var n=W(e=o);r(n(t,a))})}if(n.a.once("auth:token:fail",s),H.hasToken&&e.requestTime<H.tokenTime)return X(e._options.config,c);H.hasToken&&(n.a.trigger("auth:login"),H.hasKdtId=!1,H.hasToken=!1,H.hasShop=!1),X(e._options.config,c)}).catch(e=>{}):(n.a.trigger("request:code:fail",{requestOptions:e,response:r}),i.code=r.code,i.msg=r.msg,a&&e.fail(i),Promise.reject(i))}}(e,t,a))}function X(e,t){var a=()=>{if(!e.skipKdtId&&!H.hasKdtId)return ee(Y,t,e);t()},r=()=>{if(!e.skipShopInfo&&!H.hasShop)return ee(V,a,e);a()},o=()=>{if(!e.skipToken&&!H.hasToken)return ee(J,r,e);r()};"low"===e.priority?setTimeout(()=>o(),800):o()}function ee(e,t,a){void 0===a&&(a={}),"high"===a.priority?e.unshift(t):e.push(t)}function te(e){var{method:t,query:r={},path:n,success:s,fail:i,dataType:c="string"}=e,{data:u={},origin:d,header:l={}}=e,{noQuery:p,noStoreId:f,skipToken:g,useCdn:m}=e.config;if(!d)throw new Error("所有请求必须指定 origin:",n);f||(r.store_id=H.offlineId||""),p||(r.app_id=H.appId,r.kdt_id=r.kdt_id||r.kdtId||H.kdtId||"",r.access_token=H.accessToken||"");var v={is_weapp:1,sid:H.sessionId,version:H.version,client:"weapp",bizEnv:"wsc"};g&&(v.skip_sid=1),P(v);try{var b=getApp();b&&b.globalData&&b.globalData.enableCdn&&m&&(l=Object(o.a)({},l),delete v.sid,delete v.uuid,delete r.access_token,"h5"===d&&(d="h5m"))}catch(e){}try{if(/^\/(wscaccount|passport)/.test(n)&&!l["page-path"]){var y,S=getCurrentPages(),I=null==(y=S[S.length-1])?void 0:y.route;l["page-path"]=I}}catch(e){}return l["Extra-Data"]=JSON.stringify(v),h({origin:d,pathname:n,query:r}).then(async r=>{var o=k()||{},{key:n,apis:p=[]}=o.getCryptoInfo()||{},[h]=r.split("?");if(p.indexOf(h)>-1&&n){var{encryptedData:f,encryptedRSAKey:g}=await async function(e,t){var r=await a.e("packages/async-main/chunk").then(a.t.bind(null,"sbP3",7)),{key:o,iv:n}=r.utils.generateKeyAndIv(),s=r.aes.encrypt({data:JSON.stringify(e),key:o,iv:n}),i=r.rsa.encrypt({data:o+":"+n,publicKey:t});return{encryptedData:s,encryptedRSAKey:i}}(u,n);l["x-auth-token"]=g,u={encryptedData:f}}return{origin:d,_options:e,requestTime:Date.now(),url:r,data:u,header:l,method:(t||"GET").toUpperCase(),success:s,fail:i,dataType:c}})}function ae(){}G.beforeHooks.add(e=>{var t=JSON.parse(e.header["Extra-Data"]||"{}");return P(t),e.header["Extra-Data"]=JSON.stringify(t),!0});var re=function(e){var t=e.file,a=e.success||ae,r=e.fail||ae,o=e.progress||ae;!function(e){var t=e.success||ae,a=e.fail||ae;Q({path:"/wscshop/token/upload-image.json",success:e=>{t(e.token)},fail:e=>{a(e)}})}({success(e){d("uploadUp").then(n=>{var s=wx.uploadFile({url:n,filePath:t,name:"file",formData:{token:e,"x:skip_save":1},success:e=>{try{e=JSON.parse(e.data)}catch(e){r({type:"yz:uploadFile",code:-99999,msg:"JSON解析错误"})}0==+e.code?a(e.data):r({type:"yz:uploadFile",code:e.code,msg:e.msg})},fail:e=>{r({type:"wx:uploadFile",code:-99999,msg:e.errMsg})}});o!==ae&&s.onProgressUpdate(o)})},fail(e){r(e)}})};function oe(e){return r.chooseImage(e)}function ne(e){return re(e)}function se(e){return r.previewImage(e)}},cjlx:function(e,t,a){a.d(t,"a",function(){return f});var r=a("US/N"),o=a("Fcif"),n=a("NHEX"),s=a.n(n),i=a("3vAz"),c={[i.a.customerDiscount]:e=>(void 0===e&&(e={}),e.title?"会员价":""),[i.a.presale](e){void 0===e&&(e={});var{isDepositPresale:t,isDepositPresaleOver:a}=e;return t?a?"":"定金预售":"全款预售"}},u={[i.a.timelimitedDiscount]:e=>void 0===e.isStarted||e.isStarted?e.priceTitle||"限时折扣":"",[i.a.groupOn](e){if(void 0===e&&(e={}),"ladderGroupOn"===e.subType)return"人多更优惠";var{joinNum:t,groupType:a}=e;return 1===a?"老带新"+t+"人团":t+"人拼团价"},[i.a.present]:e=>(void 0===e&&(e={}),"赠品")},d=Object(o.a)({},c,u);function l(e){return e.tree&&e.tree.forEach(e=>{e.k_s&&(e.kS=e.k_s,delete e.k_s)}),e}function p(e){var t,a=l(e),r={quota:(t=Object.assign(a,{startSaleNum:s()(a,"itemDataModel.startSaleNum",1)})).quota||0,quotaUsed:t.quotaUsed||0,singleQuota:t.isHaitao||t.isVirtualTicket||t.isVirtualCoupon?100:0,quotaCycle:t.quotaCycle,startSaleNum:t.startSaleNum||1},n=s()(a,"itemActivitySpuModels.0",null);if(delete a.itemActivitySpuModels,n){var i=l(n),c=function(e,t){return void 0===t&&(t={}),Object.keys(t).reduce((e,a)=>"quota"!==a&&void 0!==t[a]?(e[a]=t[a],e):(t[a]>0&&(e[a]=t[a]),e),Object(o.a)({},e))}(r,function(e){return void 0!==e.isStarted&&!1===e.isStarted?{}:{quota:e.quota||0,quotaUsed:e.quotaUsed||0,quotaCycle:e.quotaCycle||0}}(i)),u=function(e,t){var{minPrice:a,maxPrice:r}=t;return t.price=a,e.minPrice!==a&&(t.oldPrice=e.minPrice,t.oldMinPrice=e.minPrice),e.maxPrice!==r&&(t.oldMaxPrice=e.maxPrice),t}(a,i),p=function(e,t){void 0===e&&(e={});var{type:a}=e,r=(t||d)[a];if(r){var o=r(e);if(o)return[{type:a,name:o}]}return[]}(i);return Object.assign(a,u,{limit:c,priceTags:p,goodsId:s()(a,"itemDataModel.itemId",void 0),itemId:s()(a,"itemDataModel.itemId",void 0)})}return Object.assign(a,{limit:r,goodsId:s()(a,"itemDataModel.itemId",void 0),itemId:s()(a,"itemDataModel.itemId",void 0)})}function h(e){return{hideShoppingCart:1==+e.hide_shopping_cart,showBuyBtn:1==+e.show_buy_btn,cartText:JSON.parse(e.custom_cart_name).label||"购物车",buyText:JSON.parse(e.buy_btn_config).label||"立即购买"}}function f(e){return new Promise((t,a)=>{(function(e){return Object(r.requestV2)({path:"/wscgoods/tee-app/sku.json",data:e})})(e).then(e=>{var{skuData:a,shop:r}=e;t({skuData:p(a),shop:h(r)})}).catch(a)})}},"g+2k":function(e,t,a){var r=this&&this.__createBinding||(Object.create?function(e,t,a,r){void 0===r&&(r=a),Object.defineProperty(e,r,{enumerable:!0,get:function(){return t[a]}})}:function(e,t,a,r){void 0===r&&(r=a),e[r]=t[a]}),o=this&&this.__exportStar||function(e,t){for(var a in e)"default"===a||t.hasOwnProperty(a)||r(t,e,a)};Object.defineProperty(t,"__esModule",{value:!0}),o(a("AMeJ"),t)},iqeI:function(e,t,a){a.d(t,"a",function(){return o});var r=getApp();function o(e){return r.request({method:"POST",path:"/wsctrade/order/book.json",data:e})}},irFn:function(e,t,a){a.d(t,"a",function(){return o});var r=getApp();function o(e){return r.request({path:"/wsctrade/scancodebuy/goodsquery/list-by-barcode.json",query:e})}},jIjC:function(e,t,a){a.d(t,"a",function(){return h});var r=a("US/N"),o=a("9ZMt"),n=a("MLLI"),s=a("50K0"),i=a("F6OL"),c=a("3tyi"),u={general:"#f44","main-bg":"#f44","main-text":"#fff","vice-bg":"#f85","vice-text":"#fff","start-bg":"#ff6060","end-bg":"#f44"};function d(e){return"object"!=typeof e||null==e?"":Object.keys(e).map(t=>"--"+t+": "+e[t]).join(";").concat(";")}var l={themeCSS:d(u),themeColors:u,shopStyleSettings:{}};var p={};class h{constructor(e){var{ctx:t}=e;this.ctx=t,this.isSupportCssVar=function(){var{platform:e}=Object(n.b)();if("ios"!==e)return!0;var{system:t}=o.default.$native.getSystemInfoSync();return Object(i.compareVersions)(t.split(" ")[1],"9.3")>-1}(),this.unwatch=null;var{kdtId:a}=t.data;null!=a&&0!=+a&&this.isSupportCssVar?this.prefetchThemeCSS(a):this.setCtxData(l),this.unwatch=t.watch("kdtId",e=>{!this.isSupportCssVar||"number"!=typeof e&&"string"!=typeof e||0==+e||this.update(e)}),this.ctx.process.define("updateAppStyle",()=>{})}prefetchThemeCSS(e){return s.a.getMiniappPrefetchData("shopStyle").then(t=>{if(!t)return this.fetchThemeCSS(e);this.handleThemeCSS(t)}).catch(()=>this.fetchThemeCSS(e))}pageDestroyed(){this.unwatch()}update(e){if(function(e){return("number"==typeof e||"string"==typeof e)&&null!=p[e]}(e))return this.setCtxData(p[e]);this.isUpdating||(this.isUpdating=!0,this.fetchThemeCSS(e).then(t=>{this.isUpdating=!1,p[e]=t,this.setCtxData(t)}).catch(()=>{this.setCtxData(l),this.isUpdating=!1}))}fetchThemeCSS(e){return function(e){var t=null==e?{}:{kdt_id:e};return Object(r.default)({path:"/wscshop/shop/shop_wide_style.json",query:t})}(e).then(e=>this.handleThemeCSS(e))}handleThemeCSS(e){return e?{themeCSS:e.global_theme_vars||e.globalThemeVars||d(e.colors),themeColors:e.colors,themeType:e.type,themeIcon:e.icon,themeTag:e.tag,themeRadius:e.radius,themeButton:e.button,shopStyleSettings:Object(c.a)(e,["colors","radius","tag","icon","button"])}:{}}setCtxData(e){Object.keys(e).forEach(t=>{this.ctx.data[t]=e[t]})}}h.lambdas={hexToRgb:function(e){var t=0,a=0,r=0,o=e=>parseInt(e,16);if(3===(e=e.slice(1)).length||6===e.length)return 3===e.length?(t=17*o(e[0]),a=17*o(e[1]),r=17*o(e[2])):(t=o(e[1])+16*o(e[0]),a=o(e[3])+16*o(e[2]),r=o(e[5])+16*o(e[4])),[t,a,r]}}},lQKI:function(e,t,a){},oMGk:function(e,t,a){a.d(t,"a",function(){return o});var r=new Map;function o(e){var t,a=Math.floor(Math.random()*Math.floor(t))+"",o=function(e,t){return e+"|$|"+t};return{listen(t,n){r.set(o(a,t),n),e.event.listen(t,n)},remove(t){var n=r.get(o(a,t));n&&(e.event.remove(t,n),r.delete(o(a,t)))}}}},pGCT:function(e,t,a){},rJ9H:function(e,t,a){function r(e){return /^\d+(\.\d+)?$/.test(e)}function o(e){return /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/i.test(e)}function n(e){return null!=e}function s(e){return 0===Object.keys(e).length}a.d(t,"d",function(){return r}),a.d(t,"b",function(){return o}),a.d(t,"a",function(){return n}),a.d(t,"c",function(){return s})},repE:function(e,t,a){function r(e){return 0===Object.keys(e).length}a.d(t,"a",function(){return r})},uDkA:function(e,t,a){a.d(t,"a",function(){return r});var r=60},xe4u:function(e,t,a){a.d(t,"d",function(){return s}),a.d(t,"a",function(){return i}),a.d(t,"c",function(){return c}),a.d(t,"b",function(){return d}),a.d(t,"e",function(){return l}),a.d(t,"f",function(){return p});var r=a("Fcif"),o=a("uDkA"),n=getApp();function s(e){return n.request({path:"/wsctrade/cart/goodsList.json",query:Object(r.a)({},e,{channelId:o.a,supportReviveGroup:!0})})}function i(e){return n.request({method:"POST",path:"/wscshop/trade/cart/goods.json",data:e})}function c(e){var t=e.map(e=>({kdtId:e.kdtId,skuId:e.skuId,goodsId:e.goodsId,channelId:o.a,activityId:e.activityId}));return n.request({method:"POST",path:"/wsctrade/cart/deleteBatchList.json",data:{ids:t}})}function u(e){var{kdtId:t,goodsId:a,itemId:r,skuId:o,activityId:n=0,cartId:s=null,activityAlias:i=""}=e,c={kdtId:t,goodsId:a||r,skuId:o,activityId:n,cartId:s,activityAlias:i};return["storeId","channelId"].forEach(t=>{e[t]>0&&(c[t]=e[t])}),c}function d(e){return n.request({method:"POST",path:"/wsctrade/cart/deleteGoods.json",data:Object(r.a)({num:e.num},u(e))})}function l(e){var t=Object(r.a)({},u(e),{messages:e.messages,propertyIds:e.propertyIds,extraAttribute:e.extraAttribute});return n.request({method:"POST",path:"/wsctrade/cart/reselect-goods.json",data:t})}function p(e){return n.request({method:"POST",path:"/wsctrade/cart/updateCartGoodsNum.json",data:Object(r.a)({},u(e),{num:e.num})})}},ykNN:function(e,t,a){function r(e,t){void 0===t&&(t=2);for(var a=e+"";a.length<t;)a="0"+a;return a}function o(e,t){if(void 0===t&&(t="date"),!e)return"";var a=e.getFullYear(),o=e.getMonth()+1,n=e.getDate(),s=a+"-"+r(o)+"-"+r(n);if("datetime"===t){var i=e.getHours(),c=e.getMinutes();s+=" "+r(i)+":"+r(c)}return s}a.d(t,"a",function(){return o})}}; 
 			}); 
		__wxRoute = 'packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.js';	define("packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fh2K",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{fh2K:function(t,e,i){i.r(e);var s,o=i("McrV"),h=i("AOj2"),a=i("kZMD"),r=[],n={options:{multipleSlots:!0},mixins:[a.a,Object(o.a)({externalClasses:["right-class"]})],props:{disabled:Boolean,leftWidth:{type:Number,default:0},rightWidth:{type:Number,default:0},asyncClose:Boolean,name:{type:[Number,String],default:""}},data:()=>({catchMove:!1,wrapperStyle:""}),watch:{leftWidth(t){this.offset>0&&this.swipeMove(t)},rightWidth(t){this.offset<0&&this.swipeMove(-t)}},created(){this.offset=0,r.push(this)},destroyed(){r=r.filter(t=>t!==this)},methods:{open(t){var{leftWidth:e,rightWidth:i,name:s}=this,o="left"===t?e:-i;this.swipeMove(o),this.$emit("open",{position:t,name:s})},close(){this.swipeMove(0)},swipeMove(t){void 0===t&&(t=0),this.offset=Object(h.j)(t,-this.rightWidth,this.leftWidth);var e="translate3d("+this.offset+"px, 0, 0)",i=this.dragging?"none":"transform .6s cubic-bezier(0.18, 0.89, 0.32, 1)";this.wrapperStyle="\n        -webkit-transform: "+e+";\n        -webkit-transition: "+i+";\n        transform: "+e+";\n        transition: "+i+";\n      "},swipeLeaveTransition(){var{leftWidth:t,rightWidth:e}=this,{offset:i}=this;e>0&&-i>.3*e?this.open("right"):t>0&&i>.3*t?this.open("left"):this.swipeMove(0),this.catchMove=!1},startDrag(t){this.disabled||(s=this,this.startOffset=this.offset,this.touchStart(t))},noop(){},onDrag(t){s&&!s.disabled&&(s.touchMove(t),"horizontal"===s.direction&&(s.dragging=!0,s.catchMove=!0,r.filter(t=>t!==s).forEach(t=>t.close()),s.swipeMove(s.startOffset+s.deltaX)))},endDrag(){this.disabled||(this.dragging=!1,this.swipeLeaveTransition())},onClick(t){var{key:e="outside"}=t.currentTarget.dataset;this.$emit("click",e,{bubbles:!0,composed:!0}),this.offset&&(this.asyncClose?this.$emit("close",{position:e,instance:{open:this.open.bind(this),close:this.close.bind(this)},name:this.name}):this.swipeMove(0))}},ud:!0},d=i("9ZMt");e.default=d.default.component(n)}})); 
 			}); 	require("packages/scan-code-buy/@y-open/vt/dist/swipe-cell/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DJii",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{DJii:function(e,t,s){s.r(t);var i=s("Fcif"),u=s("AGZf"),a=s("rJ9H"),r=s("cZFk"),l=s("G+md"),d=s("SgN2"),o=s("ykNN"),c={date:"选择年月日",time:"选择时间",datetime:"选择日期时间"},n={props:{popupOpt:{type:Object,default:()=>({height:"auto",overlay:!0})},show:{type:Boolean,default:!1},sku:{type:Object,default:()=>({})},goods:{type:Object,default:()=>({})},buyText:{type:String,default:"立即购买"},priceTag:String,hideStock:Boolean,addCartText:{type:String,default:"加入购物车"},stepperTitle:{type:String,default:"购买数量"},hideQuotaText:Boolean,resetStepperOnHide:Boolean,disableStepperInput:Boolean,resetSelectedSkuOnHide:Boolean,selectTextExtra:{type:Object,default:()=>({selectValueList:[],unSelectNameList:[]})},quota:{type:Number,default:0},quotaUsed:{type:Number,default:0},startSaleNum:{type:Number,default:1},initialSku:{type:Object,default:()=>({})},stockThreshold:{type:Number,default:50},showSoldoutSku:{type:Boolean,default:!0},showBuyBtn:{type:Boolean,default:!0},showAddCartBtn:{type:Boolean,default:!0},customStepperConfig:{type:Object,default:()=>({customOverLimit:!1})},previewOnClickImage:{type:Boolean,default:!0},safeAreaInsetBottom:{type:Boolean,default:!0},messageConfig:{type:Object,default:()=>({initialMessages:{},placeholderMap:{}})},useSlots:{type:Object,default:()=>({})}},data:()=>({selectedSku:{},selectedNum:1,messageValues:[],timeFlag:!1,dataType:null,index:null,currentDate:new Date().getTime(),timeCurrent:0,minDate:new Date(new Date().getFullYear()-60,0,1).getTime(),formatter:(e,t)=>"year"===e?t+"年":"month"===e?t+"月":"day"===e?t+"日":"hour"===e?t+"时":"minute"===e?t+"分":void 0}),computed:{_popupOpt(){return Object(i.a)({height:"auto",overlay:!0},this.popupOpt)},bodyHeight(){return"auto"===this.popupOpt.height?"auto":"calc("+this.popupOpt.height+" - 120px - 56px - env(safe-area-inset-bottom))"},title(){return c[this.dataType]},goodsId(){return this.goods.id||this.sku.goodsId},messages(){return this.sku.messages||[]},isSkuCombSelected(){return!(this.hasSku&&!Object(l.d)(this.skuTree,this.selectedSkuEntries))},isSkuEmpty(){return Object(a.c)(this.sku)},hasSku(){return!this.sku.noneSku},selectedSkuComb(){return this.isSkuCombSelected?this.hasSku?Object(l.c)(this.skuList,this.selectedSkuEntries):{id:this.sku.collectionId,price:Math.round(100*this.sku.price),stockNum:this.sku.stockNum,pointsPrice:this.sku.pointsPrice}:null},selectedSkuValues(){return Object(l.b)(this.skuTree,this.selectedSkuEntries)},currentSkuImage(){var{imageSkuList:e,selectedSkuEntries:t}=this,s=function(t){var s=e.find(e=>e.id===t);if(s)return{v:s}};for(var i of t.values){var u=s(i);if("object"==typeof u)return u.v}return{imgUrl:this.goods.picture}},price(){return this.selectedSkuComb?(this.selectedSkuComb.price/100).toFixed(2):this.sku.price},originPrice(){return this.selectedSkuComb&&this.selectedSkuComb.originPrice?(this.selectedSkuComb.originPrice/100).toFixed(2):this.sku.originPrice},skuTree(){return this.sku.tree||[]},skuList(){return this.sku.list||[]},imageSkuList(){return[{imgUrl:this.goods.picture}].concat(Object(l.a)(this.skuTree))},stock(){var{stockNum:e}=this.customStepperConfig;return void 0!==e?e:this.selectedSkuComb?this.selectedSkuComb.stockNum:this.sku.stockNum},selectedText(){var{selectValueList:e=[],unSelectNameList:t=[]}=this.selectTextExtra||{};if(this.selectedSkuComb&&!t.length){var s=[...this.selectedSkuValues.map(e=>e.name),...e];return s.length?"已选 "+s.join(" "):""}return"请选择 "+this.skuTree.filter(e=>!this.selectedSku[e.kS]).map(e=>e.k).concat(t).join(" ")},selectedSkuEntries(){var{selectedSku:e}=this;return{keys:Object.keys(e),values:Object.values(e)}}},watch:{show(e){e||this.reset(!1)},initialSku(e){e&&this.reset()},messages(e){var{initialMessages:t}=this.messageConfig;this.messageValues=(e||[]).map(e=>({value:t[e.name]||""}))},skuTree(e){e&&this.reset()}},methods:{indexType(e){this.dataType=e.type,this.index=e.index},showDatePicker(e){this.timeFlag=e},onCancel(){this.timeFlag=!1},onConfirm(e,t){this.timeFlag=!1,"time"!==this.dataType&&(e=Object(o.a)(new Date(e),this.dataType));var s=e.toString();"time"===this.dataType&&-1===s.indexOf(":")&&(e="00:00"),t.detail={value:e},this.$refs.child.onDateTimerPicker(this.index,t)},reset(e){void 0===e&&(e=!0),(this.resetStepperOnHide||e)&&this.resetStepper(),(this.resetSelectedSkuOnHide||e)&&this.resetSelectedSku()},resetStepper(){var{selectedNum:e}=this.initialSku,t=Object(a.a)(e)?e:this.startSaleNum;this.stepperError=null,this.selectedNum=t},resetSelectedSku(){var{skuTree:e,skuList:t,initialSku:s}=this,i={};e.forEach(e=>{var u=e.kS;i[u]="";var a=s[u]||e.v[0].id;a&&Object(l.e)(t,i,{key:u,valueId:a})&&(i[u]=a)}),this.selectedSku=i;var u=this.selectedSkuValues;u.length>0&&this.emitEvent("sku-selected",{skuValue:u[u.length-1],selectedSku:i,selectedSkuComb:this.selectedSkuComb}),this.$emit("sku-reset",{selectedSku:i,selectedSkuComb:this.selectedSkuComb})},validateSku(){return 0===this.selectedNum?"商品已经无法购买啦":this.isSkuCombSelected?this.validateMessages():"请先选择商品规格"},onSelect(e){this.selectedSku=+this.selectedSku[e.skuKeyStr]===e.id?Object(i.a)({},this.selectedSku,{[e.skuKeyStr]:""}):Object(i.a)({},this.selectedSku,{[e.skuKeyStr]:e.id}),this.emitEvent("sku-selected",{skuValue:e,selectedSku:this.selectedSku,selectedSkuComb:this.selectedSkuComb})},onMessage(e){this.messageValues.some((t,s)=>e[s].value!==t.value)&&this.emitEvent("sku-message",this.messageValues),this.messageValues=e},stepperChange(e){this.selectedNum=e,this.emitEvent("stepper-change",e)},onNumChange(e){this.selectedNum=e},onPreviewImage(){var{imageSkuList:e,currentSkuImage:t}=this,s=e.findIndex(e=>e.id===t.id),i={index:-1===s?0:s,imageList:e.map(e=>e.imgUrl)};this.$emit("open-preview",i),this.previewOnClickImage&&Object(r.b)({current:t.imgUrl,urls:i.imageList})},onOverLimit(e){var{action:t,limitType:s,quota:i,quotaUsed:a}=e,{customOverLimit:r}=this.customStepperConfig;r?this.$emit("sku-over-limit",e):"minus"===t?this.startSaleNum>1?Object(u.a)(this.startSaleNum+"件起售"):Object(u.a)("至少选择一件"):"plus"===t&&(s===d.a.QUOTA_LIMIT?a>0?Object(u.a)("每人限购"+i+"件，你已购买"+a+"件"):Object(u.a)("每人限购"+i+"件"):Object(u.a)("库存不足"))},onStepperState(e){this.stepperError=e.valid?null:Object(i.a)({},e,{action:"plus"})},emitEvent(e,t){this.$emit(e,t),this.$emit("sku-data",this.getSkuData())},onAddCart(){this.onBuyOrAddCart("add-cart")},onBuy(){this.onBuyOrAddCart("buy-clicked")},onBuyOrAddCart(e){if(this.stepperError)return this.onOverLimit(this.stepperError);setTimeout(()=>{var t=this.validateSku();t?Object(u.a)(t):this.$emit(e,this.getSkuData())},200)},getSkuData(){return{goodsId:this.goodsId,messages:this.getSkuMessages(),selectedNum:this.selectedNum||1,cartMessages:this.getCartMessages(),selectedSkuComb:this.selectedSkuComb}},onClose(){this.$emit("sku-close",{selectedSkuValues:this.selectedSkuValues,selectedNum:this.selectedNum,selectedSkuComb:this.selectedSkuComb})},getSkuMessages(){return this.messageValues.reduce((e,t,s)=>(e["message_"+s]=t.value,e),{})},getCartMessages(){var{messageValues:e,messages:t}=this;return e.reduce((e,s,i)=>(e[t[i].name]=s.value,e),{})},validateMessages(){for(var{messageValues:e,messages:t}=this,s=0;s<e.length;s++){var{value:i}=e[s],u=t[s];if(""===i){if(1==+u.required)return("image"===u.type?"上传":"填写")+u.name}else{if("tel"===u.type&&!Object(a.d)(i))return"请填写正确的数字格式留言";if("mobile"===u.type&&!/^\d{6,20}$/.test(i))return"手机号长度为6-20位数字";if("email"===u.type&&!Object(a.b)(i))return"请填写正确的邮箱";if("id_no"===u.type&&(i.length<15||i.length>18))return"请填写正确的身份证号码"}}}},ud:!0},h=s("9ZMt");t.default=h.default.component(n)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7/XN",Object.assign({},require("~/v.js").modules,{"7/XN":function(t,r,e){e.r(r);var o={props:{buyText:String,addCartText:String,showAddCartBtn:Boolean,showBuyBtn:Boolean},methods:{onAddCart(){this.$emit("cart")},onBuy(){this.$emit("buy")}},ud:!0},n=e("9ZMt");r.default=n.default.component(o)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-actions/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("270G",Object.assign({},require("~/v.js").modules,{"270G":function(e,r,t){t.r(r);var i={props:{imgUrl:String,price:String,priceTag:String,originPrice:String,selectedText:String,stock:Number,stockThreshold:Number,hideStock:Boolean,useSlots:Object},methods:{onImgClick(){this.$emit("preview")}},ud:!0},o=t("9ZMt");r.default=o.default.component(i)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("od4i",Object.assign({},require("~/v.js").modules,{od4i:function(e,r,t){t.r(r);var i={props:{price:{type:String,default:""},priceTag:{type:String,default:""}},ud:!0},u=t("9ZMt");r.default=u.default.component(i)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-header/sku-header-price.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6Bzv",Object.assign({},require("~/v.js").modules,{"6Bzv":function(e,t,a){a.r(t);var i={date:"选择年月日",time:"选择时间",datetime:"选择日期时间"},s={props:{message:{type:Object,default:()=>({})},value:{type:String,default:""},index:Number},data(){return{showDatePicker:!1,currentDate:"time"===this.message.type?"":new Date().getTime(),minDate:new Date(new Date().getFullYear()-60,0,1).getTime()}},computed:{title(){var{message:e}=this;return i[e.type]}},watch:{value(e){switch(this.message.type){case"time":this.currentDate=e;break;case"date":case"datetime":this.currentDate=new Date(e).getTime();}}},methods:{onClick(){var{message:{type:e},index:t}=this.props,a={type:e,index:t};this.$emit("indextype",a),this.showDatePicker=!0,this.$emit("showdatepicker",this.showDatePicker)}}},r=a("9ZMt");t.default=r.default.component(s)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/date-time-field.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("15I8",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"15I8":function(e,t,s){s.r(t);var a=s("Fcif"),i=s("9ZMt"),r=s("AGZf"),l=s("cZFk"),m=i.default.getEnv(),u={id_no:"请填写身份证号",text:"请填写留言",tel:"请填写数字",email:"请填写邮箱",date:"请选择日期",time:"请选择时间",textarea:"请填写留言",mobile:"请填写手机号"},o={props:{messageConfig:Object,messages:{type:Array,default:()=>[]}},data(){return{messageValues:this.resetMessageValues()}},computed:{messageList(){var{messages:e}=this;return e.map(e=>Object(a.a)({},e,{placeholder:this.getPlaceholder(e),type:this.getType(e),formatter:this.getFormatter(e),required:+e.required}))}},watch:{messages(){this.messageValues=this.resetMessageValues()}},methods:{indexType(e){this.$emit("indextype",e)},showDatePicker(e){this.$emit("showdatepicker",e)},onChoose(e){var{value:t}=this.messageValues[e];if(t)return this.$set(this.messageValues,e,{value:""}),void this.emitEvent();Object(l.a)({sourceType:["camera","album"],sizeType:["compressed"],count:1,success:t=>{var s=t.tempFilePaths[0];Object(l.c)({file:s,success:t=>{this.$set(this.messageValues,e,{value:t.attachment_url})},fail:e=>{Object(r.a)(e.msg||"图片上传失败，请稍后重试")}}),this.$set(this.messageValues,e,{value:s}),this.emitEvent()}})},onBlur(){this.emitEvent()},emitEvent(){this.$emit("message",this.messageValues)},onDateTimerPicker(e,t){this.onInput(e,t),this.emitEvent()},onInput(e,t){var{detail:{value:s}}=t,{formatter:a}=this.messageList[e],i=a(s);this.messageValues[e].value=i},getPlaceholder(e){var t=1==+e.multiple?"textarea":e.type,s=this.messageConfig.placeholderMap||{};return e.placeholder||s[t]||u[t]},getType:e=>1==+e.multiple?"qq"===m?"text":"textarea":"id_no"===e.type?"idcard":"email"===e.type?"text":"tel"===e.type||"mobile"===e.type?"digit":e.datetime>0?"datetime":e.type,getFormatter:e=>"mobile"===e.type||"tel"===e.type?function(e){return e.replace(/[^\d.]/g,"")}:function(e){return e},resetMessageValues(){var{messageConfig:e,messages:t}=this,{initialMessages:s={}}=e;return(t||[]).map(e=>({value:s[e.name]||""}))}}};t.default=i.default.component(o)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-messages/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u7g6",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{u7g6:function(e,t,s){s.r(t);var u=s("Fcif"),i=s("G+md"),r={props:{skuValue:{type:Object,default:()=>({})},skuKeyStr:String,selectedSku:{type:Object,default:()=>({})},skuList:{type:Array,default:()=>[]}},computed:{choosable(){return 0!==this.skuList.length&&Object(i.e)(this.skuList,this.selectedSku,{key:this.skuKeyStr,valueId:this.skuValue.id})},choosed(){return this.skuValue.id===+this.selectedSku[this.skuKeyStr]}},methods:{onSelect(){this.choosable&&this.$emit("select",Object(u.a)({},this.skuValue,{skuKeyStr:this.skuKeyStr}))}},ud:!0},l=s("9ZMt");t.default=l.default.component(r)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row-item/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ssak",Object.assign({},require("~/v.js").modules,{Ssak:function(r,e,s){s.r(e);var t={props:{skuRow:Object},ud:!0},u=s("9ZMt");e.default=u.default.component(t)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-row/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("x1II",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{x1II:function(t,e,i){i.r(e);var s=i("SgN2"),a={props:{stock:Number,selectedNum:Number,stepperTitle:String,disableStepperInput:Boolean,customStepperConfig:Object,quota:{type:Number,default:0},quotaUsed:{type:Number,default:0},startSaleNum:{type:Number,default:1}},data(){return{currentNum:this.selectedNum}},computed:{isLimit(){return this.quota>0&&this.quota-this.quotaUsed<=this.stock},stepperLimit(){var t=this.quota-this.quotaUsed;return this.isLimit?Math.max(0,t):this.stock},limitType(){return this.isLimit?s.a.QUOTA_LIMIT:s.a.STOCK_LIMIT},stepperMinLimit(){return this.startSaleNum<1?1:this.startSaleNum},quotaText(){var{quotaText:t,hideQuotaText:e}=this.customStepperConfig;if(e)return"";if(t)return t;var i=[];return this.startSaleNum>1&&i.push(this.startSaleNum+"件起售"),this.quota>0&&i.push("限购"+this.quota+"件"),i.join("，")}},watch:{selectedNum(t){this.currentNum=t},stepperLimit(t){this.checkState(this.stepperMinLimit,t)},stepperMinLimit(t){this.checkState(t,this.stepperLimit)}},created(){this.checkState(this.stepperMinLimit,this.stepperLimit)},methods:{onOverLimit(t){this.$emit("over-limit",{action:t,limitType:this.limitType,quota:this.quota,quotaUsed:this.quotaUsed,startSaleNum:this.startSaleNum})},onChange(t){var e=parseInt(t,10);this.emitValue(e)},emitValue(t){this.$emit("change",t)},checkState(t,e){this.currentNum<t||t>e?this.emitValue(t):this.currentNum>e&&this.emitValue(e),this.$emit("stepper-state",{valid:t<=e,min:t,max:e,limitType:this.limitType,quota:this.quota,quotaUsed:this.quotaUsed,startSaleNum:this.startSaleNum})}}},u=i("9ZMt");e.default=u.default.component(a)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/base-sku/sku-stepper/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZfVc",Object.assign({},require("~/v.js").modules,{ZfVc:function(r,e,u){u.r(e);var c={name:"GoodsSkuOriginPrice",props:{skuPrice:Object},ud:!0},i=u("9ZMt");e.default=i.default.component(c)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-origin-price.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8xTx",Object.assign({},require("~/v.js").modules,{"8xTx":function(r,e,s){s.r(e);var u={name:"GoodsSkuPrice",props:{skuPrice:Object,skuPriceTags:Array},ud:!0},t=s("9ZMt");e.default=t.default.component(u)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/components/sku-price.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+lKL",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+lKL":function(t,e,i){i.r(e);var s=i("Fcif"),a=i("AGZf"),r=i("lgMb"),o=i("repE"),u=i("GJfz"),n=i("tS13"),h=i("Nvad"),d=i("cjlx"),c=i("5Xe+"),S=i.n(c),k=i("NHEX"),l=i.n(k),p=i("YgaE"),m=i("HXvW"),b={props:{popupOpt:{type:Object,default:()=>({height:"auto",overlay:!0})},show:{type:Boolean,default:!1},skuScene:{type:String,default:n.b.SEL_SKU},bizType:{type:String,default:"default"},customBtnText:{type:String,default:""},goods:{type:Object,default:()=>({})},shop:{type:Object,default:()=>({})},skuData:{type:Object,default:()=>({})},customTrade:{type:Boolean,default:!1},hideSkuStepper:{type:Boolean,default:!1},initialSku:{type:Object,default:()=>({})},offlineId:{type:String,default:""}},data:()=>({get:l.a,showSku:!1,innerSkuData:{},innerShop:{},currentSkuScene:null,selectedSku:null}),computed:{_goods(){return Object(s.a)({id:l()(this.innerSkuData,"itemDataModel.itemId",this.goods.id),picture:l()(this.innerSkuData,"itemDataModel.pictures.0.url",this.goods.picture)},this.goods)},limit(){return this.innerSkuData.limit||{}},useSingleQuota(){var{quota:t,singleQuota:e,quotaUsed:i}=this.limit;return!!e&&(!t||t-i>e)},quota(){var{useSingleQuota:t}=this;return t?this.limit.singleQuota:this.limit.quota||0},quotaUsed(){var{useSingleQuota:t}=this;return t?0:this.limit.quotaUsed||0},quotaText(){var{quotaCycle:t}=this.limit;return Object(u.b)(Object(s.a)({},this.limit,{quotaPeriod:t||0}))},isOverQuotaLimit(){var{quota:t,quotaUsed:e}=this.limit;return e>=t&&0!==t},isMultiBtn(){return this.skuScene===n.b.SEL_SKU},skuBuyBtnText(){var{buyText:t}=this.innerShop,{showSkuAddCartBtn:e}=this;return e?t:"下一步"},addCartText(){var{cartText:t}=this.innerShop;return"加入"+t},showSkuAddCartBtn(){var{isVirtual:t}=this.goods,{hideShoppingCart:e}=this.innerShop,{skuScene:i}=this;return!t&&!e&&(i===n.b.ADD_CART||i===n.b.SEL_SKU)},showSkuBuyBtn(){var{skuScene:t}=this;return t!==n.b.ADD_CART},isCustomSkuBtn(){return this.skuScene===n.b.PREVIEW_SKU},skuPrice(){var{selectedSku:t,innerSkuData:e}=this,i=null;i=t&&t.selectedSkuComb?t.selectedSkuComb:S()(e,["pointsPriceText","minPrice","maxPrice","pointsPrice","oldMinPrice","oldMaxPrice","price","oldPrice"]);var{showPrice:s,showOldPrice:a}=Object(h.a)(i);return{price:s,oldPrice:a}},priceTags(){var{selectedSku:t,innerSkuData:e}=this,{selectedSkuComb:i}=t||{};return i?e.useCustomTags?e.priceTags:i.priceTitle?[{name:i.priceTitle}]:i.notShowPriceTitle?[]:e.priceTags:e.priceTags},customStepperConfig(){var{quotaText:t}=this;return{quotaText:t,customOverLimit:!0}},skuUseSlots(){var{isCustomSkuBtn:t,hideSkuStepper:e}=this;return{skuHeaderPrice:!0,skuHeaderOriginPrice:!0,skuActions:t,skuStepper:e}}},watch:{show(t){t?this.initSkuState():this.setComponentHide()}},destroyed(){this.setSkuHide(),this.bizHook=null,this.bizTrade=null},methods:{initSkuState(){this.bizHook||(this.bizHook=Object(p.a)(this.bizType)),this.bizTrade||(this.bizTrade=new m.a),this.bizHook.beforeSkuLoad(this.returnComponetData(),()=>{this.fetchSkuData()})},fetchSkuData(){if(!Object(o.a)(this.skuData)&&!Object(o.a)(this.shop))return this.innerSkuData=this.skuData,this.innerShop=this.shop,void this.afterSkuLoad();var{alias:t}=this.goods;t&&(t!==this.prevAlias?(this.prevAlias=t,Object(d.a)({alias:t,offlineId:this.shop.offlineId||this.offlineId||0,kdtId:this.shop.kdtId||0}).then(t=>{var{skuData:e,shop:i}=t;this.innerSkuData=e,this.innerShop=i,this.selectedSku=null,this.afterSkuLoad()}).catch(t=>{this.prevAlias=null,this.$emit("sku-fetch-error"),Object(r.b)(t,{message:"商品规格获取失败，请刷新重试"})})):this.afterSkuLoad())},afterSkuLoad(){this.bizHook.afterSkuLoad(this.returnComponetData(),t=>{if(t&&t.skip)return this.onTrade();this.setComponentShow()})},setComponentShow(){this.bizHook.beforeShow(this.returnComponetData(),()=>{this.showSku=!0,this.bizHook.afterShow(this.returnComponetData())})},setComponentHide(){this.showSku=!1},onTrade(){this.prepareToTrade()},prepareToTrade(){var t=this.skuDataForTrade||{messages:{},cartMessages:{},selectedNum:1,selectedSkuComb:{id:this.innerSkuData.collectionId,stock_num:this.innerSkuData.stockNum,price:this.innerSkuData.price}};t.activityInfo=this.innerSkuData.activityInfo;var e=this.bizTrade.preparePostData(t,{goods:this.goods,shop:this.shop});e.goodsId||(e.goodsId=t.goodsId||e.goodsId),this.postData=e,this.bizHook.beforeTrade(this.returnComponetData(),()=>{this.onTradeCommit()})},onTradeCommit(){var t=this.currentSkuScene||this.skuScene,e=t===n.b.ADD_CART;if(!this.customTrade)return e?this.bizTrade.addCartHandler(this.postData).then(()=>{this.setSkuHide()}):void this.bizTrade.buyHandler(this.postData).then(t=>{this.setSkuHide(),this.bizTrade.onBuyEnd(Object(s.a)({},t,{kdtId:this.shop.kdtId}))});this.$emit("sku-trade",{skuScene:t,postData:this.postData})},onSkuOverLimit(t){var e=Object(u.a)(t);e&&Object(a.a)(e)},returnComponetData(){return{goods:this.goods,skuData:this.innerSkuData,shop:this.innerShop,limit:this.limit,skuScene:this.skuScene,postData:this.postData}},onCustomBtnClick(){this.$emit("sku-preview")},onSkuSelected(t){this.selectedSku=t,this.$emit("sku-selected",t)},onSkuData(t){this.$emit("sku-data",t)},onSkuNumChange(t){this.$emit("stepper-change",t)},setSkuHide(){this.setComponentHide(),this.$emit("sku-close")},onPreview(t){this.$emit("open-preview",t)},onSkuAddCart(t){this.skuDataForTrade=t,this.currentSkuScene=n.b.ADD_CART,this.onTrade()},onSkuBuy(t){var{isOverQuotaLimit:e,quota:i,quotaUsed:s}=this;if(e)return Object(a.a)("限购"+i+"件，您已购买"+s+"件。");this.skuDataForTrade=t,this.currentSkuScene=n.b.BUY,this.onTrade()}},ud:!0},D=i("9ZMt");e.default=D.default.component(b)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/components/biz-sku/index.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.js';	define("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RQ4V",Object.assign({},require("~/v.js").modules,{RQ4V:function(e,t,i){i.r(t);var s=i("Fcif"),h=i("YeA1"),o=i("tS13"),a={data:()=>({themeCSS:"",offlineId:"",cacheListenList:new Map,show:!1,skuScene:o.b.ADD_CART,bizType:"feature",goods:{},customTrade:!0,popupOpt:{height:"auto",overlay:!0},hideSkuStepper:!1,initialSku:{}}),created(){Object(h.b)(this,["themeCSS","offlineId"]),this.cacheListenList.set("showSku",e=>{var{alias:t,popupOpt:i={height:"auto",overlay:!0},hideSkuStepper:h=!1,initialSku:o={}}=e||{};this.popupOpt=Object(s.a)({height:"auto",overlay:!0},i),this.goods={alias:t},this.hideSkuStepper=h,this.initialSku=o,this.show=!0}),this.cacheListenList.set("hideSku",()=>{this.show=!1}),this.cacheListenList.forEach((e,t)=>{this.ctx.event.listen(t,e)})},beforeDestroy(){this.show=!1,this.cacheListenList.forEach((e,t)=>{this.ctx.event.remove(t,e)})},methods:{onSkuTrade(e){e.skuScene===o.b.ADD_CART&&this.ctx.event.emit("addCart",e.postData)},onSkuClose(){this.show=!1,this.ctx.event.emit("closeSku",{type:"biz-sku"})},onSkuFetchError(){this.show=!1,this.ctx.event.emit("closeSku",{type:"biz-sku"})}},ud:!0},u=i("9ZMt");t.default=u.default.component(a)}})); 
 			}); 	require("packages/scan-code-buy/rt/ext-tee-wsc-goods-biz-sku-independent-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js';	define("packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MCdK",Object.assign({},require("~/v.js").modules,{MCdK:function(e,t,r){r.r(t);var u={props:{noAutoAuth:{type:Boolean,default:!1},zIndex:{type:Number,default:10001}},ud:!0},d=r("9ZMt");t.default=d.default.component(u)}})); 
 			}); 	require("packages/scan-code-buy/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IKMv",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{IKMv:function(t,e,o){o.r(e);var r=o("9ZMt"),s=o("AGZf"),i=o("2wjL"),a=o("xyw3"),h=o("iqeI"),c=o("Tjp4"),n={data(){return{goodsList:this.ctx.data.goodsList||[],themeColors:{linearColor:""}}},computed:{submitCountStr(){return"("+this.goodsList.length+")"},disableSubmit(){return this.goodsList.length<=0},total(){return this.goodsList.reduce((t,e)=>t+e.payPrice*e.num,0)},formatPrice(){var t=Object(a.a)(this.total).toYuan().split(".");return"00"===t[1]?t.splice(1,1):"0"===t[1].charAt(1)&&(t[1]=t[1].slice(0,1)),t},textColor(){return"color: "+this.themeColors.general+";"}},created(){this.goodsListUnWatch=this.ctx.watch("goodsList",t=>{this.goodsList=t}),this.unwatchThemeColors=this.ctx.watch("themeColors",t=>{this.themeColors={general:t.general,viceText:t["vice-text"],linearColor:"linear-gradient(to right, "+t["start-bg"]+", "+t["end-bg"]+")"}})},destroyed(){this.goodsListUnWatch&&this.goodsListUnWatch(),this.unwatchThemeColors&&this.unwatchThemeColors()},methods:{onSubmit(){if(!this.loading){this.loading=!0;var t=Object(c.a)(this.goodsList);this.cacheOrder({goToBuyData:t})}},cacheOrder(t){var{goToBuyData:e,expressType:o}=t;return"number"==typeof o&&(e.delivery={expressTypeChoice:+o}),Object(h.a)(e).then(t=>{var{bookKey:e}=t;this.loading=!1,r.default.navigate({url:i.a.add("/packages/order/index",{orderFrom:"cart",bookKey:e})})}).catch(t=>{this.loading=!1,Object(s.a)(t.msg||"结算失败，请重试")})}}};e.default=r.default.component(n)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__cart-submit-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5RBL",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"5RBL":function(t,e,i){i.r(e);var s=i("Fcif"),o=i("YeA1"),h=i("cBKE"),c=i("JLoT"),n=getApp(),a={data:()=>({themeCSS:"",cacheListenList:new Map,show:!1,goodsList:[],isGoodsListShow:!1,popupHeight:"auto"}),computed:{goodsListShow(){return this.goodsList.map(t=>Object(s.a)({},t,{type:"card",layout:"horizontal",corner:"circle",imgOpt:Object(s.a)({},t.imgOpt,{cornerMark:!1,fill:"cover",ratio:"1-1"}),titleOpt:Object(s.a)({},t.titleOpt,{bgColor:"transparent",hMargin:0,textAlign:"left",titleFontSize:14,titleFontWeight:"400",vMargin:0}),subTitleOpt:Object(s.a)({},t.subTitleOpt,{bgColor:"transparent",hMargin:0,height:"auto",textAlign:"left",titleColor:"#969799",titleFontSize:12,titleFontWeight:"400",titleLines:1,vMargin:2}),priceOpt:Object(s.a)({},t.priceOpt,{fontSize:16,fontWeight:"400",tagGap:2}),oPriceOpt:Object(s.a)({},t.oPriceOpt,{color:"#c8c9cc",delLine:!0,fontSize:12,tagGap:2}),btnOpt:{type:"icon",corner:"circle",name:"cart-circle-o"}}))},bodyHeight(){return"auto"===this.popupHeight?"auto":"calc("+this.popupHeight+" - 44px - env(safe-area-inset-bottom))"}},watch:{show(t){t||this.ctx.event.emit("close",{type:"choose-goods-list"})}},created(){Object(o.b)(this,["themeCSS"]),this.eventHandler=Object(c.a)(this.ctx),this.eventHandler.listen("addCart",t=>{this.showSkuIng&&(this.showSkuIng=!1,this.ctx.event.emit("hideSku"),this.close(),this.ctx.process.invoke("addCart",{goodsId:t.goodsId,skuId:t.skuId,num:t.num}))}),this.cacheListenList.set("showGoodsList",t=>{var{popupOpt:{height:e="auto"},goodsList:i=[]}=t||{};this.popupHeight=e,this.getGoodsList(i).then(()=>{this.showPopup()}).catch(()=>{this.ctx.event.emit("close",{type:"choose-goods-list"})})}),this.cacheListenList.set("hideGoodsList",()=>{this.show=!1}),this.cacheListenList.forEach((t,e)=>{this.ctx.event.listen(e,t)})},destroyed(){this.show=!1,this.cacheListenList.forEach((t,e)=>{this.ctx.event.remove(e,t)}),this.eventHandler.remove("addCart")},methods:{showPopup(){this.isGoodsListShow=!1,this.$nextTick(()=>{this.isGoodsListShow=!0,this.show=!0})},close(){this.show=!1},getGoodsList(t){return Object(h.a)({itemIds:t.join(","),activityPriceIndependent:1,offlineId:n.getOfflineId()||void 0}).then(t=>{this.goodsList=t.list})},onItemCardBtnClick(t){this.showSkuIng=!0,this.ctx.event.emit("showSku",{popupOpt:{height:this.popupHeight,overlay:!1},alias:t,hideSkuStepper:!0})}},ud:!0},r=i("9ZMt");e.default=r.default.component(a)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__choose-goods-list-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/S01",Object.assign({},require("~/v.js").modules,{"/S01":function(e,t,r){r.r(t);var o=r("xyw3");function s(e){var t=Object(o.a)(e).toYuan().split(".");return"00"===t[1]?t.splice(1,1):"0"===t[1].charAt(1)&&(t[1]=t[1].slice(0,1)),"￥"+t.join(".")}var i={props:{goods:Object,themeGeneralColor:String,themeGeneralAlpha10Color:String},data:()=>({stepperVal:1,themeColors:{}}),computed:{maxNum(){return this.goods.limitNum||this.goods.stockNum},originPriceStr(){return s(this.goods.originPrice)},payPriceStr(){return s(this.goods.payPrice)},goodsTagList(){var{activityTag:e}=this.goods,t=[];return e&&"会员折扣"!==e&&t.push(e),t},stepperPlusStyle(){return"background-color: "+this.themeGeneralColor+";"},stepperMinusStyle(){return"color: "+this.themeGeneralColor+"; border-color: "+this.themeGeneralColor+";"}},watch:{goods(e){e&&(this.stepperVal=e.num)}},mounted(){this.goods&&(this.stepperVal=this.goods.num)},destroyed(){this.unwatchThemeColors&&this.unwatchThemeColors()},methods:{changeSku(){this.$emit("change-sku",this.goods)},onChangeNum(e){this.$emit("change-num",e)}},ud:!0},n=r("9ZMt");t.default=n.default.component(i)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/Goods.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dZ1A",Object.assign({},require("~/v.js").modules,{dZ1A:function(e,t,o){o.r(t);var n=o("Fcif"),s={props:{goods:Object,invalid:Boolean,themeGeneralColor:String,themeGeneralAlpha10Color:String},methods:{handleDelete(e){var{instance:t}=e;this.$emit("delete-goods",this.goods),t&&t.close()},changeSku(e){this.$emit("change-sku",e)},changeNum(e){this.$emit("change-num",Object(n.a)({},this.goods,{num:e}))}},ud:!0},i=o("9ZMt");t.default=i.default.component(s)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/GoodsItem.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("unZk",Object.assign({},require("~/v.js").modules,{unZk:function(e,r,t){t.r(r);var n={props:{goods:{type:Object,required:!0},themeGeneralAlpha10Color:String,themeGeneralColor:String},ud:!0},o=t("9ZMt");r.default=o.default.component(n)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/components/InvalidGoods.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jRTq",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{jRTq:function(t,s,e){e.r(s);var i=e("Fcif"),o=e("AGZf"),a=e("NbSj"),n=e("UD07"),h=e("QZpY"),r=e("xe4u"),c={data:()=>({goodsList:[],unavailableItems:[],deltaMove:0,currentTop:0,scanContainerTop:0,pageYAtStartMove:0,initTop:0,isFullCartView:!1,hasMoveEnd:!1,isScanContainerTopInit:!1,arrowRotate:!1,themeColors:{general:"",themeGeneralAlpha10Color:""}}),computed:{computedMarginTop(){return"top: "+(this.scanContainerTop?this.scanContainerTop+"px":"508rpx")+"; "+(this.hasMoveEnd?"transition: top 0.2s ease-in;":"")}},created(){this.eventHandler=Object(n.a)(this.ctx),this.goodsListUnWatch=this.ctx.watch("goodsList",t=>{this.goodsList=t}),this.unavailableItemsUnWatch=this.ctx.watch("unavailableItems",t=>{this.unavailableItems=t}),this.unwatchThemeColors=this.ctx.watch("themeColors",t=>{var s=t.general,e=this.ctx.lambdas.hexToRgb(s);this.themeColors={general:s,themeGeneralAlpha10Color:"rgba("+e[0]+", "+e[1]+", "+e[2]+", .1)"}}),this.eventHandler.listen("addCart",t=>{if(this.showSkuIng){this.showSkuIng=!1,this.ctx.event.emit("hideSku");var s=this.goodsList.find(s=>s.goodsId===t.goodsId)||{};Object(r.e)(Object(i.a)({},t,{cartId:s.cartId,channelId:s.channelId})).then(()=>{this.ctx.process.invoke("refreshCartGoodsList")}).catch(t=>{Object(o.a)({message:t.msg||t.message||"更新商品规格失败",position:"bottom"})})}})},destroyed(){this.goodsListUnWatch&&this.goodsListUnWatch(),this.unavailableItemsUnWatch&&this.unavailableItemsUnWatch(),this.unwatchThemeColors&&this.unwatchThemeColors(),this.eventHandler.remove("addCart")},methods:{onEmptyCart(){0!==this.goodsList.length||0!==this.unavailableItems.length?a.a.confirm({message:"确认清空购物车内的商品吗？",confirmButtonText:"清空购物车"}).then(t=>{Object(r.c)([...this.goodsList,...this.unavailableItems]).then(()=>{this.ctx.process.invoke("refreshCartGoodsList"),Object(o.a)({message:"清空购物车成功",position:"bottom"})}).catch(t=>{Object(o.a)({message:t.msg||t.message||"清空购物车失败",position:"bottom"})})}).catch(()=>{a.a.close()}):Object(o.a)({message:"没有可清空的商品",position:"bottom"})},deleteSingleGoods(t){Object(r.b)(t).then(()=>{this.ctx.process.invoke("refreshCartGoodsList")}).catch(t=>{Object(o.a)({message:t.msg||t.message||"删除商品失败",position:"bottom"})})},showSku(t){var{alias:s,initialSku:e}=t;this.ctx.event.emit("showSku",{popupOpt:{height:"calc(100vh - 251px)"},alias:s,hideSkuStepper:!0,initialSku:e})},changeSku(t){this.showSkuIng=!0,this.showSku({alias:t.alias,initialSku:Object(h.b)(t.skuProps)})},changeNum(t){Object(r.f)(t).then(()=>{var s=this.goodsList.findIndex(s=>s.goodsId===t.goodsId&&s.skuId===t.skuId);s>=0&&(this.ctx.data.goodsList.splice(s,1,t),this.ctx.data.goodsList=[...this.ctx.data.goodsList])}).catch(s=>{var e=this.goodsList.findIndex(s=>s.goodsId===t.goodsId&&s.skuId===t.skuId),i=this.goodsList[e];if(i){var a=i.limitNum||i.stockNum;t.num>a&&(t.num=a,this.ctx.data.goodsList.splice(e,1,t),this.ctx.data.goodsList=[...this.ctx.data.goodsList])}Object(o.a)({message:s.msg||s.message||"更新商品数量失败",position:"bottom"})})},initScanContainerTop(){this.isScanContainerTopInit=!1;var t=this.createSelectorQuery();t.select("#scan-container").boundingClientRect(),t.exec(t=>{this.currentTop=t[0].top,this.initTop<=0&&(this.initTop=this.currentTop,this.scanContainerTop=this.currentTop),this.isScanContainerTopInit=!0})},onTouchStart(t){var s,e;this.initScanContainerTop(),this.hasMoveEnd=!1,this.pageYAtStartMove=null!=(s=null==(e=t.changedTouches[0])?void 0:e.pageY)?s:0},onTouchMove(t){var s,e,i=(null!=(s=null==(e=t.changedTouches[0])?void 0:e.pageY)?s:0)-this.pageYAtStartMove;this.currentTop+i<60?i=60-this.currentTop:this.currentTop+i>this.initTop&&(i=this.initTop-this.currentTop),this.isScanContainerTopInit&&(this.scanContainerTop=this.currentTop+i)},onTouchEnd(){if(this.isScanContainerTopInit){this.hasMoveEnd=!0,this.isScanContainerTopInit=!1;var{scanContainerTop:t}=this;Math.abs(t-60)<Math.abs(this.initTop-t)?(t=60,this.arrowRotate=!0):(t=this.initTop,this.arrowRotate=!1),this.scanContainerTop=t}}},ud:!0},d=e("9ZMt");s.default=d.default.component(c)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__goods-list-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MRxW",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{MRxW:function(e,t,s){s.r(t);var i=s("9ZMt"),a=s("AGZf"),n=s("irFn"),o=s("oMGk"),d=s("b4An"),h=getApp(),r={data:()=>({src:"",value:""}),created(){this.eventHandler=Object(o.a)(this.ctx),this.eventHandler.listen("addCart",e=>{this.showSkuIng&&(this.showSkuIng=!1,this.ctx.event.emit("hideSku"),this.ctx.event.emit("hideGoodsList"),this.addCart({goodsId:e.goodsId,skuId:e.skuId,num:e.num}))}),this.eventHandler.listen("close",e=>{var{type:t=""}=e;(this._showGoodsList&&"choose-goods-list"===t||this.showSkuIng&&"biz-sku"===t)&&this._endScanDealing(!1)})},destroyed(){this.eventHandler.remove("addCart"),this.eventHandler.remove("close")},methods:{showSku(e){this.showSkuIng=!0,this.ctx.event.emit("showSku",{popupOpt:{height:"calc(100vh - 251px)"},alias:e,hideSkuStepper:!0})},showGoodsList(e){this._showGoodsList=!0,this.ctx.event.emit("showGoodsList",{popupOpt:{height:"calc(100vh - 251px)"},goodsList:e.map(e=>e.itemId)})},onScanCode(e){var t=this;if(!this.isDealingWithScan&&!this.isDealingScanGapBusy){var s=(null==e?void 0:e.detail.result)||this.value;s&&(this.isDealingScanGapBusy=!0,setTimeout(()=>{this.isDealingScanGapBusy=!1},2500),this.isDealingWithScan=!0,this._playScanDoneNote(),this._playVibration(),Object(n.a)({barcode:s,offlineId:h.getOfflineId()||void 0,kdtId:h.getKdtId()}).then(function(e){void 0===e&&(e={});var{successList:s=[],errorList:i=[]}=e,n=s[0],{itemSkuModels:o=[]}=n||{};0===s.length&&0===i.length?(Object(a.a)({message:"商品条码未录入，请联系营业员",position:"top"}),t._endScanDealing()):0===s.length&&i.length?(Object(a.a)({message:"该商品不支持扫码加购，请联系营业员",position:"top"}),t._endScanDealing()):s.length>1?t.showGoodsList(s):o.length<=1?t.addCart({goodsId:n.itemId,skuId:(o[0]||{}).skuId,num:1}):o.length>1&&t.showSku(n.alias)}).catch(e=>{Object(a.a)({message:e.msg||e.message||"商品条码未录入，请联系营业员",position:"top"}),this._endScanDealing()}))}},_endScanDealing(e){void 0===e&&(e=!0),e?this.isDealingWithScan=!1:setTimeout(()=>{this.isDealingWithScan=!1},500)},addCart(e){return this.ctx.process.invoke("addCart",e,this._endScanDealing.bind(this))},_playScanDoneNote(){var e=i.default.$native.createInnerAudioContext();e.autoplay=!0,e.src=Object(d.a)("wsc-minapp/music/retail/scan-done.mp3","cdn"),e.onError(console.error)},_playVibration(){i.default.$native.vibrateShort({type:"heavy"})},onScanError(e){Object(a.a)("scan failed")},onInput(e){this.value=e.value}},ud:!0};t.default=i.default.component(r)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-cart__scan-goods-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("X4Go",Object.assign({},require("~/v.js").modules,{X4Go:function(e,a,t){t.r(a);var r=t("9ZMt"),o=t("YeA1"),i={data:()=>({mainThemeColor:{},themeCSS:""}),created(){Object(o.b)(this,{themeColors:e=>{this.mainThemeColor=e["main-bg"]}})},destroyed(){},methods:{handleClick(){r.default.$native.navigateTo({url:"/packages/scan-code-buy/scan-cart/index"})}},ud:!0};a.default=r.default.component(i)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_scan-entry-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0svk",Object.assign({},require("~/v.js").modules,{"0svk":function(t,h,s){s.r(h);var o={data:()=>({shopName:"",shopLogo:"",offlineName:""}),created(){this.shopNameUnWatch=this.ctx.watch("shopName",t=>{this.shopName=t}),this.offlineNameUnWatch=this.ctx.watch("offlineName",t=>{this.offlineName=t}),this.shopLogoUnWatch=this.ctx.watch("shopLogo",t=>{this.shopLogo=t})},destroyed(){this.shopNameUnWatch&&this.shopNameUnWatch(),this.offlineNameUnWatch&&this.offlineNameUnWatch(),this.shopLogoUnWatch&&this.shopLogoUnWatch()},methods:{},ud:!0},e=s("9ZMt");h.default=e.default.component(o)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_shop-banner-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SqDs",Object.assign({},require("~/v.js").modules,{SqDs:function(e,r,t){t.r(r);var s={data:()=>({shopName:"",logo:""}),created(){},destroyed(){},methods:{},ud:!0},a=t("9ZMt");r.default=a.default.component(s)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_step-description-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.js';	define("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tA22",Object.assign({},require("~/v.js").modules,{tA22:function(e,t,a){a.r(t);var s=a("YeA1"),c={data:()=>({activeColor:"",activeIndex:0,items:[{text:"首页",fontClass:"iconshouye",pagePath:"packages/scan-code-buy/scan-dashboard/index"},{text:"订单",fontClass:"icondingdan",pagePath:"packages/scan-code-buy/scan-order/index"},{text:"我的",fontClass:"iconwode",pagePath:"packages/usercenter/dashboard/index"}]}),created(){Object(s.b)(this,{themeColors:e=>{this.activeColor=e["main-bg"]},activeIndex:e=>{this.activeIndex=+e}})},destroyed(){},methods:{onTabBarClick(e){this.ctx.event.emit("tabBarClick",e)}},ud:!0},n=a("9ZMt");t.default=n.default.component(c)}})); 
 			}); 	require("packages/scan-code-buy/rt/wsc-tee-trade-scan-code-buy-dashboard_tab-bar-local/rt/Main.js");
 		__wxRoute = 'packages/scan-code-buy/bear/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/bear/index.js';	define("packages/scan-code-buy/bear/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("BO44",{BO44:function(r,e){Page({})}}); 
 			}); 	require("packages/scan-code-buy/bear/index.js");
 		__wxRoute = 'packages/scan-code-buy/scan-cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/scan-cart/index.js';	define("packages/scan-code-buy/scan-cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nUdL",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{"2+4r":function(n,i){},"5ngR":function(n,i){},"6eH1":function(n,i){},H2od:function(n,i){},HO9F:function(n,i){},Idik:function(n,i){},TGIX:function(n,i){},biOh:function(n,i){},nUdL:function(n,i,u){u.r(i);u("bPTo"),u("lQKI")},tZic:function(n,i){}})); 
 			}); 	require("packages/scan-code-buy/scan-cart/index.js");
 		__wxRoute = 'packages/scan-code-buy/scan-dashboard/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/scan-code-buy/scan-dashboard/index.js';	define("packages/scan-code-buy/scan-dashboard/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GLPu",Object.assign({},require("../c.js").modules,require("~/v.js").modules,{"0MZB":function(u,r){},GLPu:function(u,r,n){n.r(r);n("TpMD"),n("pGCT")},LTsD:function(u,r){},gAs1:function(u,r){},xKtA:function(u,r){}})); 
 			}); 	require("packages/scan-code-buy/scan-dashboard/index.js");
 	