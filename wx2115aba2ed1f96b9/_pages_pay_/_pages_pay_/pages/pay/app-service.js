/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx12=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx12:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx12 || [];
function gz$gwx12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_1
__WXML_GLOBAL__.ops_cached.$gwx12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-page data-v-4975523f'])
Z([3,'backPage'])
Z([3,'#FFFFFF'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'我的优惠券'])
Z([3,'data-v-4975523f'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[8])
Z([3,'fe186ebc-1'])
Z([3,'content-area data-v-4975523f'])
Z([3,'#444447'])
Z(z[3])
Z(z[4])
Z(z[6])
Z([[7],[3,'current']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickItem']],[[4],[[5],[[4],[[5],[1,'onClickItem']]]]]]]]])
Z([3,'text'])
Z([[7],[3,'list']])
Z([3,'fe186ebc-2'])
Z([3,'content-block data-v-4975523f'])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'params']],[3,'pageNum']],[1,1]],[[2,'=='],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]],[[2,'==='],[[7],[3,'isShow']],[1,true]]])
Z([3,'coupon-list data-v-4975523f'])
Z([3,'couponIndex'])
Z([3,'item'])
Z([[7],[3,'couponList']])
Z([3,'couponKey'])
Z([[2,'=='],[[7],[3,'current']],[1,0]])
Z(z[4])
Z([3,'coupon-data data-v-4975523f'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'jumpToVip']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'couponList']],[1,'couponKey']],[[6],[[7],[3,'item']],[3,'couponKey']]]]]]]]]]]]]]]])
Z([[2,'&&'],[[7],[3,'isShowRule']],[[2,'=='],[[7],[3,'showRuleIndex']],[[7],[3,'couponIndex']]]])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([[2,'=='],[[7],[3,'current']],[1,1]])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([[2,'=='],[[7],[3,'current']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'params']],[3,'pageNum']],[1,1]])
Z(z[3])
Z(z[4])
Z(z[6])
Z([[7],[3,'contentText']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickLoadMore']],[[4],[[5],[[4],[[5],[1,'clickLoadMore']]]]]]]]])
Z([3,'snow'])
Z([[7],[3,'status']])
Z([3,'fe186ebc-3'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[3])
Z(z[6])
Z([3,'fe186ebc-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_1
}
function gz$gwx12_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_2)return __WXML_GLOBAL__.ops_cached.$gwx12_2
__WXML_GLOBAL__.ops_cached.$gwx12_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_2);return __WXML_GLOBAL__.ops_cached.$gwx12_2
}
function gz$gwx12_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_3)return __WXML_GLOBAL__.ops_cached.$gwx12_3
__WXML_GLOBAL__.ops_cached.$gwx12_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_3);return __WXML_GLOBAL__.ops_cached.$gwx12_3
}
function gz$gwx12_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_4)return __WXML_GLOBAL__.ops_cached.$gwx12_4
__WXML_GLOBAL__.ops_cached.$gwx12_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-749a3603'])
Z([3,'backPage'])
Z([3,'#FFFFFF'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'填写订单'])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[8])
Z([1,1])
Z([3,'34d6cd00-1'])
Z([3,'price-content data-v-749a3603'])
Z([[2,'&&'],[[7],[3,'couponTotalCount']],[[2,'>'],[[7],[3,'couponTotalCount']],[1,0]]])
Z(z[4])
Z([3,'price-coupons price-view data-v-749a3603'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showCouponModal']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'price-coupons-right data-v-749a3603'])
Z([[2,'==='],[[7],[3,'couponIsUse']],[1,false]])
Z([[2,'==='],[[7],[3,'couponIsUse']],[1,true]])
Z([[2,'>'],[[7],[3,'oldBalance']],[1,0]])
Z(z[4])
Z([3,'price-balance price-view data-v-749a3603'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'checkBenefit']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'>'],[[7],[3,'myBalanceShow']],[1,0.00]])
Z([3,'price-balance-right data-v-749a3603'])
Z([[2,'==='],[[7],[3,'isUseBalance']],[1,true]])
Z([[2,'==='],[[7],[3,'isUseBalance']],[1,false]])
Z([[2,'>'],[[7],[3,'oldIncome']],[1,0]])
Z(z[4])
Z(z[22])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'checkIncomeBenefit']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'>'],[[7],[3,'myIncomeShow']],[1,0.00]])
Z(z[25])
Z([[2,'==='],[[7],[3,'isUseIncome']],[1,true]])
Z([[2,'==='],[[7],[3,'isUseIncome']],[1,false]])
Z([[2,'==='],[[7],[3,'showProductListTag']],[1,true]])
Z(z[3])
Z(z[4])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closeModal']],[[4],[[5],[[4],[[5],[1,'closeProductListModal']]]]]]]]])
Z([[7],[3,'productListInfoModal']])
Z([[7],[3,'productNum']])
Z([3,'34d6cd00-2'])
Z([[2,'==='],[[7],[3,'showCouponModalTag']],[1,true]])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[0])
Z([[7],[3,'couponAvailbleList']])
Z([[7],[3,'couponBestList']])
Z([[7],[3,'couponDiscountList']])
Z([[7],[3,'couponSelectList']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^couponKeyVal']],[[4],[[5],[[4],[[5],[1,'couponKeyVal']]]]]]]],[[4],[[5],[[5],[1,'^closeModal']],[[4],[[5],[[4],[[5],[1,'closeCouponModal']]]]]]]]])
Z([3,'34d6cd00-3'])
Z([[2,'==='],[[7],[3,'showPayListModalTag']],[1,true]])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[0])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^checkPay']],[[4],[[5],[[4],[[5],[1,'checkPay']]]]]]]],[[4],[[5],[[5],[1,'^closeModal']],[[4],[[5],[[4],[[5],[1,'closePayListModal']]]]]]]]])
Z([[7],[3,'payList']])
Z([[7],[3,'payTitle']])
Z([3,'34d6cd00-4'])
Z(z[3])
Z(z[4])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^submitOrder']],[[4],[[5],[[4],[[5],[1,'submitOrder']]]]]]]]])
Z([[7],[3,'decimalData']])
Z([[7],[3,'payPrice']])
Z([3,'34d6cd00-5'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[3])
Z(z[0])
Z([3,'34d6cd00-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_4);return __WXML_GLOBAL__.ops_cached.$gwx12_4
}
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/pay/couponList.wxml','./pages/pay/payOrder.wxml','./pages/pay/signing.wxml','./pages/pay/submitOrder.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'header-bar',['backName',1,'backgroundColor',1,'bind:__l',2,'bind:backPage',3,'centerText',4,'class',5,'data-event-opts',6,'isSearchBox',7,'isShowBack',8,'vueId',9],[],e,s,gg)
_(oB,oD)
var fE=_n('view')
_rz(z,fE,'class',11,e,s,gg)
var hG=_mz(z,'uni-segmented-control',['activeColor',12,'bind:__l',1,'bind:clickItem',2,'class',3,'current',4,'data-event-opts',5,'styleType',6,'values',7,'vueId',8],[],e,s,gg)
_(fE,hG)
var oH=_n('view')
_rz(z,oH,'class',21,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,22,e,s,gg)){cI.wxVkey=1
}
var oJ=_n('view')
_rz(z,oJ,'class',23,e,s,gg)
var lK=_v()
_(oJ,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
if(_oz(z,28,eN,tM,gg)){xQ.wxVkey=1
var oR=_mz(z,'view',['catchtap',29,'class',1,'data-event-opts',2],[],eN,tM,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,32,eN,tM,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
_(xQ,oR)
}
xQ.wxXCkey=1
return bO
}
lK.wxXCkey=2
_2z(z,26,aL,e,s,gg,lK,'item','couponIndex','couponKey')
var cT=_v()
_(oJ,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
if(_oz(z,37,cW,oV,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
return oX
}
cT.wxXCkey=2
_2z(z,35,hU,e,s,gg,cT,'item','couponIndex','couponKey')
var t1=_v()
_(oJ,t1)
var e2=function(o4,b3,x5,gg){
var f7=_v()
_(x5,f7)
if(_oz(z,42,o4,b3,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
return x5
}
t1.wxXCkey=2
_2z(z,40,e2,e,s,gg,t1,'item','couponIndex','couponKey')
_(oH,oJ)
cI.wxXCkey=1
_(fE,oH)
var cF=_v()
_(fE,cF)
if(_oz(z,43,e,s,gg)){cF.wxVkey=1
var c8=_mz(z,'uni-load-more',['bind:__l',44,'bind:clickLoadMore',1,'class',2,'contentText',3,'data-event-opts',4,'iconType',5,'status',6,'vueId',7],[],e,s,gg)
_(cF,c8)
}
cF.wxXCkey=1
cF.wxXCkey=3
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,52,e,s,gg)){xC.wxVkey=1
var h9=_mz(z,'privacy-confirm',['bind:__l',53,'class',1,'vueId',2],[],e,s,gg)
_(xC,h9)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx12_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx12_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx12_4()
var lCB=_n('view')
_rz(z,lCB,'class',0,e,s,gg)
var oHB=_mz(z,'header-bar',['backName',1,'backgroundColor',1,'bind:__l',2,'bind:backPage',3,'centerText',4,'class',5,'data-event-opts',6,'isSearchBox',7,'isShowBack',8,'showSpaceBetween',9,'vueId',10],[],e,s,gg)
_(lCB,oHB)
var xIB=_n('view')
_rz(z,xIB,'class',12,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,13,e,s,gg)){oJB.wxVkey=1
var hMB=_mz(z,'view',['catchtap',14,'class',1,'data-event-opts',2],[],e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',17,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,18,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,19,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
_(hMB,oNB)
_(oJB,hMB)
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,20,e,s,gg)){fKB.wxVkey=1
var lQB=_mz(z,'view',['catchtap',21,'class',1,'data-event-opts',2],[],e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,24,e,s,gg)){aRB.wxVkey=1
}
var tSB=_n('view')
_rz(z,tSB,'class',25,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,26,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,27,e,s,gg)){bUB.wxVkey=1
}
eTB.wxXCkey=1
bUB.wxXCkey=1
_(lQB,tSB)
aRB.wxXCkey=1
_(fKB,lQB)
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,28,e,s,gg)){cLB.wxVkey=1
var oVB=_mz(z,'view',['catchtap',29,'class',1,'data-event-opts',2],[],e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,32,e,s,gg)){xWB.wxVkey=1
}
var oXB=_n('view')
_rz(z,oXB,'class',33,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,34,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,35,e,s,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(oVB,oXB)
xWB.wxXCkey=1
_(cLB,oVB)
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
_(lCB,xIB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,36,e,s,gg)){aDB.wxVkey=1
var h1B=_mz(z,'product-list-modal',['bind:__l',37,'bind:closeModal',1,'class',2,'data-event-opts',3,'productListInfoModal',4,'productNum',5,'vueId',6],[],e,s,gg)
_(aDB,h1B)
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,44,e,s,gg)){tEB.wxVkey=1
var o2B=_mz(z,'coupon-modal',['bind:__l',45,'bind:closeModal',1,'bind:couponKeyVal',2,'class',3,'couponAvailbleList',4,'couponBestList',5,'couponDiscountList',6,'couponSelectList',7,'data-event-opts',8,'vueId',9],[],e,s,gg)
_(tEB,o2B)
}
var eFB=_v()
_(lCB,eFB)
if(_oz(z,55,e,s,gg)){eFB.wxVkey=1
var c3B=_mz(z,'pay-list-modal',['bind:__l',56,'bind:checkPay',1,'bind:closeModal',2,'class',3,'data-event-opts',4,'payList',5,'payTitle',6,'vueId',7],[],e,s,gg)
_(eFB,c3B)
}
var o4B=_mz(z,'tab-bar',['bind:__l',64,'bind:submitOrder',1,'class',2,'data-event-opts',3,'decimalData',4,'payPrice',5,'vueId',6],[],e,s,gg)
_(lCB,o4B)
var bGB=_v()
_(lCB,bGB)
if(_oz(z,71,e,s,gg)){bGB.wxVkey=1
var l5B=_mz(z,'privacy-confirm',['bind:__l',72,'class',1,'vueId',2],[],e,s,gg)
_(bGB,l5B)
}
aDB.wxXCkey=1
aDB.wxXCkey=3
tEB.wxXCkey=1
tEB.wxXCkey=3
eFB.wxXCkey=1
eFB.wxXCkey=3
bGB.wxXCkey=1
bGB.wxXCkey=3
_(r,lCB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/pay/couponList.json'] = {"backgroundColorTop":"#F2F2F2","backgroundColorBottom":"#F2F2F2","usingComponents":{"header-bar":"/components/common/header/header-bar","tab-bar":"/components/order/tabbar/tabbar","uni-segmented-control":"/components/common/uni-segmented-control/uni-segmented-control","uni-load-more":"/components/common/uni-load-more/uni-load-more","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/couponList.wxml'] = [$gwx12, './pages/pay/couponList.wxml'];else __wxAppCode__['pages/pay/couponList.wxml'] = $gwx12( './pages/pay/couponList.wxml' );
		__wxAppCode__['pages/pay/payOrder.json'] = {"usingComponents":{"login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/payOrder.wxml'] = [$gwx12, './pages/pay/payOrder.wxml'];else __wxAppCode__['pages/pay/payOrder.wxml'] = $gwx12( './pages/pay/payOrder.wxml' );
		__wxAppCode__['pages/pay/signing.json'] = {"usingComponents":{"login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/signing.wxml'] = [$gwx12, './pages/pay/signing.wxml'];else __wxAppCode__['pages/pay/signing.wxml'] = $gwx12( './pages/pay/signing.wxml' );
		__wxAppCode__['pages/pay/submitOrder.json'] = {"usingComponents":{"header-bar":"/components/common/header/header-bar","tab-bar":"/components/order/tabbar/tabbar","product-list-modal":"/components/order/modal/product-list","coupon-modal":"/components/order/modal/choose-coupon","pay-list-modal":"/components/order/modal/pay-list","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/submitOrder.wxml'] = [$gwx12, './pages/pay/submitOrder.wxml'];else __wxAppCode__['pages/pay/submitOrder.wxml'] = $gwx12( './pages/pay/submitOrder.wxml' );
	
	__wxRoute = 'pages/pay/signing';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/pay/signing.js';	define("pages/pay/signing.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/pay/signing"],{"5f4f":function(a,e,t){t.d(e,"b",(function(){return i})),t.d(e,"c",(function(){return s})),t.d(e,"a",(function(){}));var i=function(){this.$createElement;this._self._c},s=[]},6973:function(a,e,t){},"85ba":function(a,e,t){(function(a){t("b7d0"),i(t("66fd"));var e=i(t("ef78"));function i(a){return a&&a.__esModule?a:{default:a}}wx.__webpack_require_UNI_MP_PLUGIN__=t,a(e.default)}).call(this,t("543d").createPage)},"9fee":function(a,e,t){t.r(e);var i=t("add5"),s=t.n(i);for(var r in i)"default"!==r&&function(a){t.d(e,a,(function(){return i[a]}))}(r);e.default=s.a},add5:function(e,t,i){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var s=function(a){return a&&a.__esModule?a:{default:a}}(i("a6cf"));var r={data:function(){return{skuPrice:null,orderNum:null,skuId:null,flag:null,queryPayResTimer:null,payOrderResult:null,userPayResult:null,timerRun:!0,successPayRunTag:!1,failPayRunTag:!1,querySigningResTag:!1}},onLoad:function(t){console.log("=========== signing onLoad start ===========",t,getApp().globalData.userOpenId),t&&"object"===a(t)&&t.skuPrice&&void 0!==t.skuPrice&&(this.skuPrice=t.skuPrice),t&&"object"===a(t)&&t.cartId&&void 0!==t.cartId&&(this.cartId=t.cartId),t&&"object"===a(t)&&t.skuId&&void 0!==t.skuId&&(this.skuId=t.skuId),t&&"object"===a(t)&&t.flag&&void 0!==t.flag&&(this.flag=t.flag),t&&"object"===a(t)&&t.orderNum&&void 0!==t.orderNum&&(this.orderNum=t.orderNum,this.submitPay()),e.showLoading({title:"签约中"});var i=this;setTimeout((function(){i.runTimeQuerySigningStatus()}),3e3),console.log("=========== signing onLoad end ===========")},onShow:function(a){console.log("=========== signing onShow start =========== , options : ",a)},destroyed:function(){this.timerRun=!1,getApp().globalData.payFailUrl=null,getApp().globalData.paySuccessUrl=null,clearTimeout(this.queryPayResTimer),clearInterval(this.queryPayResTimer),this.queryPayResTimer=null},onUnload:function(){this.timerRun=!1,getApp().globalData.payFailUrl=null,getApp().globalData.paySuccessUrl=null,clearTimeout(this.queryPayResTimer),clearInterval(this.queryPayResTimer),this.queryPayResTimer=null},watch:{userPayResult:function(){this.userPayResult&&this.userPayResult&&1==this.payOrderResult&&(console.log("watch userPayResult : ready run successpay"),this.successpay())},payOrderResult:function(){this.payOrderResult&&this.userPayResult&&1==this.payOrderResult&&(console.log("watch payOrderResult : ready run successpay"),this.successpay())}},methods:{runTimeQuerySigningStatus:function(){if(this.timerRun){this.queryPayResTimer&&(clearInterval(this.queryPayResTimer),clearTimeout(this.queryPayResTimer),this.queryPayResTimer=null);var a=this;this.queryPayResTimer=setTimeout((function(){a.querySigningOrderStatus(),a.runTimeQuerySigningStatus()}),2e3)}},runTimeQueryPayStatus:function(){if(this.timerRun){this.queryPayResTimer&&(clearInterval(this.queryPayResTimer),clearTimeout(this.queryPayResTimer),this.queryPayResTimer=null);var a=this;this.queryPayResTimer=setTimeout((function(){a.queryPayOrderStatus(),a.runTimeQueryPayStatus()}),1e3)}},querySigningOrderStatus:function(){var a=this;a.querySigningResTag||(0==getApp().globalData.paySigningSuccess?(a.querySigningResTag=!0,a.$csdn.showToast(getApp().globalData.signResMsg?getApp().globalData.signResMsg:"签约失败"),setTimeout((function(){a.failPay()}),2e3),getApp().globalData.paySigningSuccess=null,getApp().globalData.signResMsg=null):1==getApp().globalData.paySigningSuccess&&(a.querySigningResTag=!0,a.$csdn.showToast(getApp().globalData.signResMsg?getApp().globalData.signResMsg:"签约成功",3e3),setTimeout((function(){a.successpay()}),3500),getApp().globalData.paySigningSuccess=null,getApp().globalData.signResMsg=null))},queryPayOrderStatus:function(){var a=this;if(0!=getApp().globalData.paySigningSuccess){var t={order_number:this.orderNum};s.default.queryPayOrderStatus({data:t,header:{}}).then((function(e){if(e&&(!e||e.data)){var t=e.data.substring(e.data.indexOf("(")+1);t=t.substring(0,t.indexOf(")"));var i=JSON.parse(t);!i||i&&!i.status||(console.log("queryPayOrderStatus : result : status => ",i.status),a.payOrderResult=i.status)}})).catch((function(a){console.log(a)}))}else{e.showToast(getApp().globalData.signResMsg?getApp().globalData.signResMsg:"签约失败");var i=this;setTimeout((function(){i.failPay()}),1500)}},successpay:function(){if(!this.successPayRunTag){this.successPayRunTag=!0;try{var a={a_vip_goodsids_list:getApp().globalData.paySuccReportSkuInfo&&getApp().globalData.paySuccReportSkuInfo.skuIdList?""+getApp().globalData.paySuccReportSkuInfo.skuIdList:"",a_vip_goodsname:getApp().globalData.paySuccReportSkuInfo&&getApp().globalData.paySuccReportSkuInfo.skuNameList?getApp().globalData.paySuccReportSkuInfo.skuNameList:"",a_vip_goods:+this.skuId,a_vip_order_price:this.skuPrice+"",a_vip_order_price1:+this.skuPrice,a_vip_order_num:this.orderNum};this.$csdn.report(this.$reportEventList.mVipPaySuccess,a,this)}catch(a){console.log("report err:",a)}if(getApp().globalData.aVipOrderSite=0,getApp().globalData.paySuccessUrl){var t=getApp().globalData.paySuccessUrl;console.log("surl------------"+t,getApp().globalData.communityConfigInfo),e.redirectTo({url:t,fail:function(){e.switchTab({url:t})}})}else if(getApp().globalData.paySuccessJumpOrderDetail&&getApp().globalData.paySuccessJumpOrderDetail[+this.skuId]){getApp().globalData.paySuccessJumpOrderDetail[+this.skuId]=!1;var i="/pages/order/info?orderId=0&orderNumber="+this.orderNum;e.redirectTo({url:i,fail:function(){e.switchTab({url:i})}})}else if(getApp().globalData.paySuccessJumpOrderDetail&&getApp().globalData.paySuccessJumpOrderDetail[+this.cartId]){getApp().globalData.paySuccessJumpOrderDetail[+this.cartId]=!1;var s="/pages/order/list";e.redirectTo({url:s,fail:function(){e.switchTab({url:s})}})}else getApp().globalData.payFinishBack&&(this.$csdn.back(),getApp().globalData.payFinishBack=null)}},failPay:function(){var a=this;a.failPayRunTag||(a.failPayRunTag=!0,getApp().globalData.payFailUrl?e.redirectTo({url:getApp().globalData.payFailUrl,fail:function(){e.switchTab({url:getApp().globalData.payFailUrl})}}):getApp().globalData.payFinishBack?(a.$csdn.back(),getApp().globalData.payFinishBack=null):a.$csdn.back())},submitPay:function(){var a=this;if(console.log("submitPay run : ",this.orderNum),this.orderNum){var t={orderNumber:this.orderNum,openid:getApp().globalData.userOpenId,appId:"community",flag:this.flag},i=this;s.default.getSigningParam({data:t,header:{}}).then((function(t){if(console.log("getSigningParam : ",t),!t||t&&(200!==t.code||!t.data))return a.$csdn.showToast(t.message),getApp().globalData.aVipOrderSite=0,void setTimeout((function(){i.failPay()}),1500);var s=t.data;wx.navigateToMiniProgram({appId:"wxbd687630cd02ce1d",path:"pages/index/index",extraData:{appid:s.appid,contract_code:s.contract_code,contract_display_account:s.contract_display_account,mch_id:s.mch_id,notify_url:s.notify_url,plan_id:s.plan_id,request_serial:s.request_serial,timestamp:s.timestamp,sign:s.sign},success:function(a){},fail:function(a){console.log("pay fail : res : ",a),getApp().globalData.aVipOrderSite=0,i.failPay()},complete:function(a){e.hideLoading()}})})).catch((function(t){e.hideLoading(),a.$csdn.showToast("签约失败,请重试"),getApp().globalData.aVipOrderSite=0,setTimeout((function(){i.failPay()}),1500)}))}}}};t.default=r}).call(this,i("543d").default)},b5fd:function(a,e,t){var i=t("6973");t.n(i).a},ef78:function(a,e,t){t.r(e);var i=t("5f4f"),s=t("9fee");for(var r in s)"default"!==r&&function(a){t.d(e,a,(function(){return s[a]}))}(r);t("b5fd");var u=t("f0c5"),n=Object(u.a)(s.default,i.b,i.c,!1,null,null,null,!1,i.a,void 0);e.default=n.exports}},[["85ba","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/pay/signing.js");
 		__wxRoute = 'pages/pay/payOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/pay/payOrder.js';	define("pages/pay/payOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/pay/payOrder","components/common/header/header-bar"],{"309f":function(e,t,a){var o=a("95ae");a.n(o).a},"61ea":function(e,t,a){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=function(e){return e&&e.__esModule?e:{default:e}}(a("19c0"));var r={props:{centerColor:{type:String,default:"#000000"},isShowPositionBlock:{type:Boolean,default:!0},backgroundColorText:{type:String,default:"rgba(255,255,255,"},PageScrollTop:{type:Number,default:0},backgroundColor:{type:String,default:"#FFFFFF"},centerText:{type:String,default:""},isShowBack:{type:Boolean,default:!1},isSearchBox:{type:Boolean,default:!1},backName:{type:String,default:"backMethod"},isOpacity:{type:Boolean,default:!1},height:{type:String,default:"88rpx"},sourceName:{type:String,default:""},isPositionTop:{type:Boolean,default:!0},showWhiteBack:{type:Boolean,default:!1}},components:{},data:function(){return{topBlockStyle:null,headerStyle:"",baseHeaderStyle:null,baseHeaderTextStyle:null,positionBlockStyle:null,backStyle:null,params:{size:10},hotWord:"输关键词，搜技术/答案/热点",showWhiteBackTag:null}},watch:{PageScrollTop:function(){this.PageScrollTop>0?(this.showWhiteBackTag=!1,this.baseHeaderTextStyle="height:"+this.headerHeight+"px !important;line-height:"+this.headerHeight+"px !important;color:#000000 !important;"):(this.showWhiteBackTag=!0,this.baseHeaderTextStyle="height:"+this.headerHeight+"px !important;line-height:"+this.headerHeight+"px !important;color:"+this.centerColor+" !important;");var e=this.backgroundColorText+this.PageScrollTop/88+")";this.baseHeaderStyle="background:"+e+";",this.headerStyle="background:"+e+";"}},created:function(){console.log("header-bar created run ========================= > "),console.log(this.$props),this.initCssParams(),this.showWhiteBackTag=this.showWhiteBack,console.log("getSearchBoxHotWordrun finish========================= > ");var e=Math.ceil(9*Math.random());void 0===getApp().globalData.hotWordSearch||null===getApp().globalData.hotWordSearch||getApp().globalData.hotWordSearch.length<e?this.getSearchBoxHotWord():(this.hotWord=getApp().globalData.hotWordSearch[e].product_id,console.log("header-bar created run finish========================= > "))},onReady:function(){console.log("header-bar onReady run ========================= > "),console.log("header-bar onReady run finish========================= > ")},mounted:function(){console.log("header-bar mounted run ========================= > "),console.log("header-bar mounted run finish========================= > ")},destroyed:function(){console.log("header-bar destroyed run ========================= > "),console.log("header-bar destroyed finish ========================= > ")},methods:{initCssParams:function(){this.isOpacity?(this.headerStyle="background-color:rgba(0,0,0,0);",this.baseHeaderStyle="background-color:rgba(0,0,0,0);"):(this.headerStyle="backgroundColor:"+this.backgroundColor+";",this.baseHeaderStyle="background-color:"+this.backgroundColor+";");var t=getApp().globalData.statusBarHeight;this.headerHeight=e.upx2px(parseFloat(this.height)),this.backStyle="height:"+this.headerHeight+"px !important;",this.safeStyle="height:"+this.headerHeight+"px !important;",this.topBlockStyle="height:"+t+"px !important;",this.baseHeaderTextStyle="height:"+this.headerHeight+"px !important;line-height:"+this.headerHeight+"px !important;color:"+this.centerColor+" !important;";var a=parseFloat(t)+parseFloat(this.headerHeight);this.positionBlockStyle="padding-top:"+a+"px;"},back:function(){console.log("header-bar back method run ====> back method name is : "+this.backName),this.$emit(this.backName+"")},getSearchBoxHotWord:function(){var t=this;o.default.getSearchBoxHotWord({data:this.params,header:{}}).then((function(a){if(null!=a){if(a.data.items.length>0){getApp().globalData.hotWordSearch=a.data.items;var o=Math.ceil(9*Math.random());t.hotWord=getApp().globalData.hotWordSearch[o].product_id}}else e.showToast({title:null==a||void 0===a.msg||null===a.msg||""===a.msg?"网络波动，请重试":a.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))},toSearchResult:function(){var t={source:this.sourceName};this.$csdn.report(this.$reportEventList.mSearchBoxClick,t,this),e.navigateTo({url:"/pages/search/search?hotWord="+this.hotWord})}}};t.default=r}).call(this,a("543d").default)},"6f66":function(e,t,a){var o=a("df88");a.n(o).a},"8bfc":function(e,t,a){a.r(t);var o=a("fce2"),r=a("f8c5");for(var i in r)"default"!==i&&function(e){a.d(t,e,(function(){return r[e]}))}(i);a("6f66");var l=a("f0c5"),n=Object(l.a)(r.default,o.b,o.c,!1,null,"711a76cb",null,!1,o.a,void 0);t.default=n.exports},"8dce":function(e,t,a){(function(e){a("b7d0"),o(a("66fd"));var t=o(a("d811"));function o(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=a,e(t.default)}).call(this,a("543d").createPage)},"95ae":function(e,t,a){},d811:function(e,t,a){a.r(t);var o=a("e30f"),r=a("fcee");for(var i in r)"default"!==i&&function(e){a.d(t,e,(function(){return r[e]}))}(i);a("309f");var l=a("f0c5"),n=Object(l.a)(r.default,o.b,o.c,!1,null,null,null,!1,o.a,void 0);t.default=n.exports},df88:function(e,t,a){},df91:function(t,a,o){(function(t){Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0,i(o("8bfc"));var r=i(o("a6cf"));function i(e){return e&&e.__esModule?e:{default:e}}o("e4cc");var l={data:function(){return{skuPrice:null,orderNum:null,skuId:null,flag:null,queryPayResTimer:null,payOrderResult:null,userPayResult:null,timerRun:!0,timerRunCount:0}},onLoad:function(a){var o=this;console.log("=========== pay-order onLoad start ===========",a,getApp().globalData.userOpenId),a&&"object"===e(a)&&a.skuPrice&&void 0!==a.skuPrice&&(this.skuPrice=a.skuPrice),a&&"object"===e(a)&&a.skuId&&void 0!==a.skuId&&(this.skuId=a.skuId),a&&"object"===e(a)&&a.flag&&void 0!==a.flag&&(this.flag=a.flag),a&&"object"===e(a)&&a.orderNum&&void 0!==a.orderNum&&(this.orderNum=a.orderNum,this.submitPay()),t.showLoading({title:"订单支付中"}),setTimeout((function(){o.runTimeQueryPayStatus()}),3e3),console.log("=========== pay-order onLoad end ===========")},destroyed:function(){this.timerRun=!1,getApp().globalData.payFailUrl=null,getApp().globalData.paySuccessUrl=null,getApp().globalData.webviewPaySourcePageUrl=null,clearTimeout(this.queryPayResTimer),clearInterval(this.queryPayResTimer),this.queryPayResTimer=null},onUnload:function(){this.timerRun=!1,getApp().globalData.payFailUrl=null,getApp().globalData.paySuccessUrl=null,getApp().globalData.webviewPaySourcePageUrl=null,clearTimeout(this.queryPayResTimer),clearInterval(this.queryPayResTimer),this.queryPayResTimer=null},watch:{userPayResult:function(){this.userPayResult&&this.userPayResult&&1==this.payOrderResult&&(console.log("watch userPayResult : ready run successpay"),this.successpay())},payOrderResult:function(){this.payOrderResult&&this.userPayResult&&1==this.payOrderResult&&(console.log("watch payOrderResult : ready run successpay"),this.successpay())}},methods:{runTimeQueryPayStatus:function(){var e=this;this.timerRun&&(this.queryPayResTimer&&(clearInterval(this.queryPayResTimer),clearTimeout(this.queryPayResTimer),this.queryPayResTimer=null),this.queryPayResTimer=setTimeout((function(){e.queryPayOrderStatus(),e.runTimeQueryPayStatus(),e.timerRunCount++}),1e3))},queryPayOrderStatus:function(){var e=this,t={order_number:this.orderNum};r.default.queryPayOrderStatus({data:t,header:{}}).then((function(t){if(t&&(!t||t.data)){var a=t.data.substring(t.data.indexOf("(")+1);a=a.substring(0,a.indexOf(")"));var o=JSON.parse(a);!o||o&&!o.status||(console.log("queryPayOrderStatus : result : status => ",o.status),e.payOrderResult=o.status)}})).catch((function(e){console.log(e)}))},successpay:function(){try{var e={a_vip_goodsids_list:getApp().globalData.paySuccReportSkuInfo&&getApp().globalData.paySuccReportSkuInfo.skuIdList?""+getApp().globalData.paySuccReportSkuInfo.skuIdList:"",a_vip_goodsname:getApp().globalData.paySuccReportSkuInfo&&getApp().globalData.paySuccReportSkuInfo.skuNameList?getApp().globalData.paySuccReportSkuInfo.skuNameList:"",a_vip_goods:+this.skuId,a_vip_order_price:this.skuPrice+"",a_vip_order_price1:+this.skuPrice,a_vip_order_num:this.orderNum};this.$csdn.report(this.$reportEventList.payOpenVipSuccess,e,this)}catch(e){console.log("report err:",e)}if(getApp().globalData.webviewPaySourcePageUrl&&(getApp().globalData.webviewPaySuccess=!0),getApp().globalData.paySuccessUrl){var a=getApp().globalData.paySuccessUrl;if(console.log("surl------------"+a,getApp().globalData.communityConfigInfo),-1!=a.indexOf("/pages/webview/webview")){if(getApp().globalData.communityConfigInfo.webviewGoodsMap&&getApp().globalData.communityConfigInfo.webviewGoodsMap[this.skuId]){var o=getApp().globalData.communityConfigInfo.webviewGoodsMap[this.skuId],r=getApp().globalData.webviewUrl;1==o.type?r+=(-1!=getApp().globalData.webviewUrl.indexOf("?")?"&":"?")+"orderStatus=1&activityId="+o.activityId:3==o.type?r+=(-1!=getApp().globalData.webviewUrl.indexOf("?")?"&":"?")+"goodsId="+this.skuId:r+=(-1!=getApp().globalData.webviewUrl.indexOf("?")?"&":"?")+"orderNumber="+this.orderNum+"&u="+getApp().globalData.username,a="/pages/webview/webview?url="+encodeURIComponent(r)}}else-1!=a.indexOf("http")&&(a="/pages/webview/webview?url="+encodeURIComponent(a));console.log("surl------------"+a),t.redirectTo({url:a,fail:function(){t.switchTab({url:a})}})}getApp().globalData.payFinishBack&&(this.$csdn.back(),getApp().globalData.payFinishBack=null)},submitPay:function(){var e=this;if(console.log("submitPay run : ",this.orderNum),this.orderNum){var a={orderNumber:this.orderNum,openid:getApp().globalData.userOpenId,appId:"community",flag:this.flag};r.default.getPaymentParam({data:a,header:{}}).then((function(a){if(console.log("getPaymentParam : ",a),!a||a&&(200!==a.code||!a.data))return t.hideLoading(),e.$csdn.showToast("支付失败,请重试"),void setTimeout((function(){getApp().globalData.payFailUrl?t.redirectTo({url:getApp().globalData.payFailUrl,fail:function(){t.switchTab({url:getApp().globalData.payFailUrl})}}):getApp().globalData.payFinishBack&&(e.$csdn.back(),getApp().globalData.payFinishBack=null)}),1500);var o=a.data;if(!o.need_third_pay)return e.$csdn.showToast("支付成功"),void setTimeout((function(){e.successpay()}),1e3);var r=e,i=o.third_pay_param;if(!i)return e.$csdn.showToast("支付失败，请联系管理员!"),void setTimeout((function(){r.$csdn.back()}),1500);console.log(""),wx.requestPayment({timeStamp:i.timeStamp+"",nonceStr:i.nonceStr+"",package:i.package+"",signType:i.signType+"",paySign:i.paySign+"",success:function(e){console.log("pay success : res : ",e),r.userPayResult=!0},fail:function(e){console.log("pay fail : res : ",e),getApp().globalData.payFailUrl?t.redirectTo({url:getApp().globalData.payFailUrl,fail:function(){t.switchTab({url:getApp().globalData.payFailUrl})}}):getApp().globalData.payFinishBack&&(r.$csdn.back(),getApp().globalData.payFinishBack=null)},complete:function(e){t.hideLoading()}})})).catch((function(a){t.hideLoading(),e.$csdn.showToast("支付失败,请重试");var o=e;setTimeout((function(){getApp().globalData.payFailUrl?t.redirectTo({url:getApp().globalData.payFailUrl,fail:function(){t.switchTab({url:getApp().globalData.payFailUrl})}}):getApp().globalData.payFinishBack?(o.$csdn.back(),getApp().globalData.payFinishBack=null):o.$csdn.back()}),1500)}))}}}};a.default=l}).call(this,o("543d").default)},e30f:function(e,t,a){a.d(t,"b",(function(){return o})),a.d(t,"c",(function(){return r})),a.d(t,"a",(function(){}));var o=function(){this.$createElement;this._self._c},r=[]},f8c5:function(e,t,a){a.r(t);var o=a("61ea"),r=a.n(o);for(var i in o)"default"!==i&&function(e){a.d(t,e,(function(){return o[e]}))}(i);t.default=r.a},fce2:function(e,t,a){a.d(t,"b",(function(){return o})),a.d(t,"c",(function(){return r})),a.d(t,"a",(function(){}));var o=function(){this.$createElement;this._self._c},r=[]},fcee:function(e,t,a){a.r(t);var o=a("df91"),r=a.n(o);for(var i in o)"default"!==i&&function(e){a.d(t,e,(function(){return o[e]}))}(i);t.default=r.a}},[["8dce","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/pay/payOrder.js");
 		__wxRoute = 'pages/pay/submitOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/pay/submitOrder.js';	define("pages/pay/submitOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/pay/submitOrder"],{2936:function(e,t,o){(function(e){o("b7d0"),a(o("66fd"));var t=a(o("55b2"));function a(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=o,e(t.default)}).call(this,o("543d").createPage)},4515:function(e,t,o){var a=o("717a");o.n(a).a},"4ed5":function(t,o,a){(function(t){Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var s=r(a("8227")),n=r(a("a6cf")),i=a("e4cc");function r(e){return e&&e.__esModule?e:{default:e}}function c(e,t){var o;if("undefined"==typeof Symbol||null==e[Symbol.iterator]){if(Array.isArray(e)||(o=function(e,t){if(e){if("string"==typeof e)return d(e,t);var o=Object.prototype.toString.call(e).slice(8,-1);return"Object"===o&&e.constructor&&(o=e.constructor.name),"Map"===o||"Set"===o?Array.from(e):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?d(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){o&&(e=o);var a=0,s=function(){};return{s:s,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(e){throw e},f:s}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var n,i=!0,r=!1;return{s:function(){o=e[Symbol.iterator]()},n:function(){var e=o.next();return i=e.done,e},e:function(e){r=!0,n=e},f:function(){try{i||null==o.return||o.return()}finally{if(r)throw n}}}}function d(e,t){(null==t||t>e.length)&&(t=e.length);for(var o=0,a=new Array(t);o<t;o++)a[o]=e[o];return a}var l={components:{headerBar:function(){Promise.all([a.e("common/vendor"),a.e("components/common/header/header-bar")]).then(function(){return resolve(a("8bfc"))}.bind(null,a)).catch(a.oe)},tabBar:function(){a.e("components/order/tabbar/tabbar").then(function(){return resolve(a("2d76"))}.bind(null,a)).catch(a.oe)},productListModal:function(){a.e("components/order/modal/product-list").then(function(){return resolve(a("a124"))}.bind(null,a)).catch(a.oe)},couponModal:function(){Promise.all([a.e("common/vendor"),a.e("components/order/modal/choose-coupon")]).then(function(){return resolve(a("3473"))}.bind(null,a)).catch(a.oe)},payListModal:function(){a.e("components/order/modal/pay-list").then(function(){return resolve(a("d558"))}.bind(null,a)).catch(a.oe)}},props:{},data:function(){return{downOption:{auto:!1},PageScrollTop:0,positionBlockStyle:"padding-top:64px",baseContentPaddingTopPX:44,baseContentBottomPX:0,empty:!1,addressEmpty:!1,addressDetail:[],productList:[],params:{num:0,size:10},addressId:"",cartId:"",totalPrice:0,myBalance:"0.00",myBalanceShow:"0.00",balanceBenefit:0,isUseBalance:!0,myIncome:"0.00",myIncomeShow:"0.00",incomeBenefit:0,isUseIncome:!1,oldIncome:null,showProductListTag:!1,productListInfoModal:null,productNum:0,showCouponModalTag:!1,couponIsUse:!0,couponList:null,couponPrice:0,couponSelectList:null,couponBestList:null,couponAvailbleList:null,couponDiscountList:null,priceList:null,showPayListModalTag:!1,payList:null,payTitle:"支付方式",payPrice:"",decimalData:"00",isDeliveryWay:1,flagList:null,payImageShow:"",payType:0,couponBenefit:5,noteVal:"",oldBalance:null,remark:[],productPriceParams:{},submitOrderParams:{},payParams:{},wapPayParams:{},couponTotalCount:0,productListInfo:{},couponListInfo:{},payListInfo:{},skuId:"",skuPrice:"",reloadPrice:null,couponInfo:[],couponDesc:"",isPreSale:"false",submitOrderTag:!1,useAddressInfo:null,defaultGoodsPic:null,toSigning:!1}},onLoad:function(o){console.log("=========== submitOrder onLoad start ===========",o),console.log(getApp().globalData),this.initCssParam(),this.baseHeaderPaddingTop=getApp().globalData.headerBarPaddingTop,this.positionBlockStyle=getApp().globalData.detailPositionPaddingTop,void 0!==this.baseHeaderPaddingTop&&null!==this.baseHeaderPaddingTop&&""!==this.baseHeaderPaddingTop||(this.baseHeaderPaddingTop=""),void 0!==this.positionBlockStyle&&null!==this.positionBlockStyle&&""!==this.positionBlockStyle||(this.positionBlockStyle="padding-top:"+t.upx2px(88)+"px"),this.baseContentPaddingTopPX=parseFloat(getApp().globalData.detailPositionPaddingTopValue)+parseFloat(t.upx2px(10)),this.baseContentBottomPX=getApp().globalData.contentBottomPX,o&&"object"===e(o)&&o.addressId&&void 0!==o.addressId&&(this.addressId=o.addressId),o&&"object"===e(o)&&o.cartId&&void 0!==o.cartId&&(this.cartId=o.cartId),o&&2==o.useAddress?this.useAddressInfo=!1:this.useAddressInfo=!0,this.defaultGoodsPic=getApp().globalData.defaultGoodsPic,t.showLoading({title:""}),console.log("=========== submitOrder onLoad end ===========")},onShow:function(){console.log("=========== submitOrder onShow start ==========="),!1!==(0,i.isLoggedIn)()&&(this.initData(),""==this.addressId?this.getAddressList():this.getAddressDetail(),this.getProductList(),console.log("=========== submitOrder onShow end ==========="))},onReady:function(){console.log("=========== submitOrder onReady start ==========="),console.log("=========== submitOrder onReady end ===========")},mounted:function(){},onHide:function(){console.log("=========== submitOrder onHide start ==========="),console.log("=========== submitOrder onHide end ===========")},onUnload:function(){console.log("=========== submitOrder onUnload start ==========="),console.log("=========== submitOrder onUnload end ===========")},onReachBottom:function(){console.log("=========== submitOrder onReachBottom start ==========="),console.log("=========== submitOrder onReachBottom end ===========")},beforeDestroy:function(){console.log("=========== submitOrder beforeDestroy start ==========="),console.log("=========== submitOrder beforeDestroy end ===========")},destroyed:function(){console.log("=========== submitOrder destroyed start ==========="),console.log("=========== submitOrder destroyed end ===========")},watch:{},methods:{initCssParam:function(){this.lastCompStyle=getApp().globalData.contentBottomStyle},initData:function(){},jump:function(e,t){this.$Router.push({path:e,query:t})},getAddressDetail:function(){var e=this,t={id:this.addressId};s.default.getAddressDetail({data:t,header:{}}).then((function(t){if(console.log("getAddressDetail : ",t),!t||t&&200!==t.code){if(401===t.code)return;var o=null==t||void 0===t.message||null===t.message||""===t.message?"网络波动，请重试":t.message;e.$csdn.showToast(o)}else null!==t.data?(e.addressDetail=null,e.addressDetail=t.data,e.addressEmpty=!1):e.addressEmpty=!0})).catch((function(e){console.log(e)}))},getAddressList:function(){var e=this;s.default.getAddressList({data:{},header:{}}).then((function(t){if(console.log("getAddressList : ",t),!t||t&&200!==t.code){if(401===t.code)return;var o=null==t||void 0===t.message||null===t.message||""===t.message?"网络波动，请重试":t.message;e.$csdn.showToast(o)}else t.data.length>0?(e.addressDetail=t.data[0],e.addressId=e.addressDetail.id,e.addressEmpty=!1):e.addressEmpty=!0})).catch((function(e){console.log(e)}))},getProductList:function(){var e=this,o={cartId:this.cartId};n.default.getProductList({data:o,header:{}}).then((function(o){if(t.hideLoading(),!o||o&&200!==o.code){if(401===o.code)return;var a=null==o||void 0===o.message||null===o.message||""===o.message?"网络波动，请重试":o.message;e.$csdn.showToast(a)}else{var s=o.data;e.productList=s.goodsInfo;var n,i="",r=c(e.productList);try{for(r.s();!(n=r.n()).done;){var d,l=c(n.value.goodsInfo);try{for(l.s();!(d=l.n()).done;){i+=d.value.flag+","}}catch(e){l.e(e)}finally{l.f()}}}catch(e){r.e(e)}finally{r.f()}console.log(e.productList);var u=s.goodsInfo&&s.goodsInfo.length>0&&s.goodsInfo[0]&&s.goodsInfo[0].goodsInfo&&s.goodsInfo[0].goodsInfo.length>0?s.goodsInfo[0].goodsInfo[0]:null;console.log("goodsInfo:",u),u&&(e.skuId=u.goodsId),console.log("goodsInfoList: get skuId : ",e.skuId),e.payParams.flagList=i.replace(/,$/g,""),e.totalPrice=s.totalPrice+"",-1===e.totalPrice.indexOf(".")&&(e.totalPrice=s.totalPrice+".00"),e.myBalance=e.myBalanceShow=s.myBalance,e.myIncome=e.myIncomeShow=s.myProfit,e.toSigning=1==s.isContract,e.oldBalance||(e.oldBalance=e.myBalance),e.oldIncome||(e.oldIncome=e.myIncome),e.isDeliveryWay=s.deliveryWay,e.getProductPrice()}})).catch((function(e){console.log(e),t.hideLoading()}))},getProductPrice:function(){var e=this;this.isUseBalance?this.productPriceParams.isUseBalance=1:this.productPriceParams.isUseBalance=0,this.isUseIncome?this.productPriceParams.isUseUserProfit=1:this.productPriceParams.isUseUserProfit=0,this.productPriceParams.cartId=this.cartId,n.default.getProductPrice({data:this.productPriceParams,header:{}}).then((function(t){if(console.log("==============> getProductPrice run "),console.log(t),!t||t&&200!==t.code){if(401===t.code)return;var o=null==t||void 0===t.message||null===t.message||""===t.message?"网络波动，请重试":t.message;e.$csdn.showToast(o)}else{var a=t.data;if(null===e.reloadPrice&&a&&a.availableList&&a.availableList.length>0){e.reloadPrice=!1;var s=a.availableList[0].couponKey;return a.best&&a.best.couponList&&a.best.couponList.length>0&&a.best.couponList[0].couponKey&&(s=a.best.couponList[0].couponKey),e.productPriceParams.couponSelectedList=[],e.productPriceParams.couponSelectedList.push(s),void e.getProductPrice()}e.reloadPrice=!0;for(var n=0;n<a.availableList.length;n++)console.log("list.select.couponList-------",a.select.couponList),a.availableList[n].isCheck=e.getCouponSelectKey(a.select.couponList,a.availableList[n].couponKey);e.couponAvailbleList=a.availableList,e.couponDiscountList=a.disableList,e.couponPrice=a.select.benefit,e.couponTotalCount=e.couponAvailbleList.length,e.priceList=a.discountInfo,e.payPrice=e.priceList.payPrice,e.skuPrice=e.priceList.payPrice,e.balanceBenefit=e.priceList.balanceBenefit,e.incomeBenefit=e.priceList.userProfitBenefit,e.couponBenefit=e.priceList.couponBenefit,e.couponDesc=a.best.couponList.length>0?a.best.couponList[0].groupName+a.best.couponList[0].valueDesc:"",e.isUseBalance&&a.discountInfo.balanceBenefit>0?e.myBalanceShow=e.fomatFloatPrice(e.myBalance,a.discountInfo.balanceBenefit):e.myBalanceShow=e.myBalance,e.isUseIncome&&a.discountInfo.userProfitBenefit>0?e.myIncomeShow=e.fomatFloatPrice(e.myIncome,a.discountInfo.userProfitBenefit):e.myIncomeShow=e.myIncome,e.splitMoney(e.payPrice)}})).catch((function(e){console.log(e)}))},getCouponSelectKey:function(e,t){for(var o=[],a="",s=0;s<e.length;s++)o[s]=e[s].couponKey,a+=e[s].couponKey+",";return console.log("getCouponSelectKey------------",a),this.submitOrderParams.couponKey=""!==a?[a.replace(/,$/g,"")]:null,o.indexOf(t)>-1},couponKeyVal:function(e){console.log("couponKeyVal run :",e),e.length>0?this.couponIsUse=!0:this.couponIsUse=!1,this.productPriceParams.couponSelectedList=e,this.getProductPrice()},getPayList:function(){var e=this;n.default.getPayList({data:this.payParams,header:{}}).then((function(t){if(null!=t&&200===t.code){var o=t.data;if(null!==o)for(var a=0;a<o.length;a++)0==a?(o[a].isCheck=!0,e.payImageShow=o[a].image,e.payType=o[a].type):o[a].isCheck=!1;e.payList=o}else{var s=null==t||void 0===t.message||null===t.message||""===t.message?"网络波动，请重试":t.message;e.$csdn.showToast(s)}})).catch((function(e){console.log(e)}))},submitOrder:function(){var e=this;if(!this.submitOrderTag){this.submitOrderTag=!0,t.showLoading({title:""});var o={referer:(0,i.getMallReferer)()},a=t.getSystemInfoSync();getApp().globalData.deviceId||(getApp().globalData.deviceId=a.deviceId),(!getApp().globalData.deviceType||7!=getApp().globalData.deviceType&&8!=getApp().globalData.deviceType)&&("ios"===a.platform?getApp().globalData.deviceType=8:"android"===a.platform&&(getApp().globalData.deviceType=7)),this.submitOrderParams.isUseBalance=!0===this.isUseBalance?1:0,this.submitOrderParams.isUseUserProfit=!0===this.isUseIncome?1:0,this.submitOrderParams.deviceId=getApp().globalData.deviceId,this.submitOrderParams.deviceType=getApp().globalData.deviceType,this.submitOrderParams.skuId=this.skuId,this.submitOrderParams.skuPrice=this.skuPrice,this.submitOrderParams.referer=(0,i.getMallReferer)(),this.submitOrderParams.cartId=this.cartId,this.submitOrderParams.contactId=-1,this.remark.length>0&&(this.submitOrderParams.remark=this.remark),console.log("this.submitOrderParams",this.submitOrderParams),n.default.submitOrder({data:this.submitOrderParams,header:o}).then((function(o){if(t.hideLoading(),null==o||o&&(200!==o.code||200===o.code&&!o.data)){var a=null==o||void 0===o.msg||null===o.msg||""===o.msg?"网络波动，请重试":o.msg;return e.$csdn.showToast(a),void(e.submitOrderTag=!1)}var s=o.data,n=s.wapPayUrl,i=s.orderNumber;getApp().globalData.payOrderUrl=n;try{var r={a_vip_goods:e.skuId,a_vip_price:e.skuPrice,a_vip_order_num:i,a_vip_order_is_contract:e.toSigning?1:0};e.$csdn.report(e.$reportEventList.submitOrderClick,r,e)}catch(e){console.log("report err:",e)}console.log("payOrder-----------------------------"),e.toSigning?t.redirectTo({url:"/pages/pay/signing?orderNum="+i+"&skuPrice="+e.skuPrice+"&skuId="+e.skuId+"&flag="+s.orderFlag+"&cartId="+e.cartId}):t.redirectTo({url:"/pages/pay/payOrder?orderNum="+i+"&skuPrice="+e.skuPrice+"&skuId="+e.skuId+"&flag="+s.orderFlag+"&cartId="+e.cartId}),e.submitOrderTag=!1})).catch((function(o){t.hideLoading(),e.submitOrderTag=!1,console.log(o);var a=o&&o.message?o.message:"网络波动，请重试";e.$csdn.showToast(a)}))}},checkPay:function(e){for(var t=0;t<this.payList.length;t++)t===e?(this.payList[t].isCheck=!0,this.payImageShow=this.payList[t].image,this.payType=this.payList[t].type):this.payList[t].isCheck=!1},checkBenefit:function(){this.isUseBalance=!this.isUseBalance,this.getProductPrice()},checkIncomeBenefit:function(){this.isUseIncome=!this.isUseIncome,this.getProductPrice()},fomatFloatPrice:function(e,t){var o,a,s;try{o=e.toString().split(".")[1].length}catch(e){o=0}try{a=t.toString().split(".")[1].length}catch(e){a=0}return((e*(s=Math.pow(10,Math.max(o,a)))-t*s)/s).toFixed(o>=a?o:a)},getAttrVal:function(e){var t="";if(e){var o,a=c(e);try{for(a.s();!(o=a.n()).done;){t+=o.value.specValue+","}}catch(e){a.e(e)}finally{a.f()}var s="";return null!=t&&t.length>0&&(s=t.replace(/,$/g,"")+"  "),s}},splitMoney:function(e){e||(e=0);var t=parseFloat(e).toFixed(2).toString();if(t.indexOf(".")>-1){var o=t.split(".");this.payPrice=o[0],this.decimalData=o[1]}else this.payPrice=t,this.decimalData="00"},onKeyInput:function(e,t){var o={},a=!1;if(""!==e.target.value){for(var s=0;s<this.remark.length;s++)this.remark[s].shopId===t&&(this.remark[s].remark=e.target.value,a=!0);a||(o.shopId=t,o.remark=e.target.value,this.remark.push(o))}},showProductListModal:function(e){this.showProductListTag=!0,this.productListInfoModal=e,this.productNum=e.length,this.$emit("modalShowChange",!0)},closeProductListModal:function(){this.showProductListTag=!1,this.$emit("modalShowChange",!1)},showCouponModal:function(){0===this.couponAvailbleList.length?this.$csdn.showToast("无可用优惠券"):(this.showCouponModalTag=!0,this.$emit("modalShowChange",!0))},closeCouponModal:function(){this.showCouponModalTag=!1,this.$emit("modalShowChange",!1)},showPayListModal:function(){this.showPayListModalTag=!0,this.$emit("modalShowChange",!0)},closePayListModal:function(){this.showPayListModalTag=!1,this.$emit("modalShowChange",!1)},showList:function(e){t.navigateTo({url:"/pages/address/list?id="+e+"&cartId="+this.cartId})},showAdd:function(){console.log("showAdd---------------"),t.navigateTo({url:"/pages/address/add?cartId="+this.cartId})},showDetail:function(e){t.navigateTo({url:"/pages/item/detail?skuId="+e})},loadAddressInfo:function(e){e&&(this.addressId=e,this.getAddressDetail())},backPage:function(){this.getAddressList(),this.$csdn.back()},resetAddressId:function(e){e&&(this.addressId=e)},clearAddressId:function(){console.log("clearAddressId : "),this.addressId=""}}};o.default=l}).call(this,a("543d").default)},"55b2":function(e,t,o){o.r(t);var a=o("b7f2"),s=o("5906");for(var n in s)"default"!==n&&function(e){o.d(t,e,(function(){return s[e]}))}(n);o("be0a"),o("4515");var i=o("f0c5"),r=Object(i.a)(s.default,a.b,a.c,!1,null,"749a3603",null,!1,a.a,void 0);t.default=r.exports},5906:function(e,t,o){o.r(t);var a=o("4ed5"),s=o.n(a);for(var n in a)"default"!==n&&function(e){o.d(t,e,(function(){return a[e]}))}(n);t.default=s.a},"717a":function(e,t,o){},a174:function(e,t,o){},b7f2:function(e,t,o){o.d(t,"b",(function(){return a})),o.d(t,"c",(function(){return s})),o.d(t,"a",(function(){}));var a=function(){var e=this,t=(e.$createElement,e._self._c,e.__map(e.productList,(function(t,o){return{$orig:e.__get_orig(t),m0:t.goodsInfo.length>1?null:e.getAttrVal(t.goodsInfo[0].specValues)}})));e.$mp.data=Object.assign({},{$root:{l0:t}})},s=[]},be0a:function(e,t,o){var a=o("a174");o.n(a).a}},[["2936","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/pay/submitOrder.js");
 		__wxRoute = 'pages/pay/couponList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/pay/couponList.js';	define("pages/pay/couponList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/pay/couponList"],{3770:function(n,o,t){var e=t("9f04");t.n(e).a},"5d77":function(n,o,t){},"5d7e":function(n,o,t){t.r(o);var e=t("bb94"),a=t.n(e);for(var u in e)"default"!==u&&function(n){t.d(o,n,(function(){return e[n]}))}(u);o.default=a.a},"622d":function(n,o,t){t.d(o,"b",(function(){return e})),t.d(o,"c",(function(){return a})),t.d(o,"a",(function(){}));var e=function(){this.$createElement;this._self._c},a=[]},9911:function(n,o,t){t.r(o);var e=t("622d"),a=t("5d7e");for(var u in a)"default"!==u&&function(n){t.d(o,n,(function(){return a[n]}))}(u);t("3770"),t("bfcd");var i=t("f0c5"),s=Object(i.a)(a.default,e.b,e.c,!1,null,"4975523f",null,!1,e.a,void 0);o.default=s.exports},"9f04":function(n,o,t){},ab45:function(n,o,t){(function(n){t("b7d0"),e(t("66fd"));var o=e(t("9911"));function e(n){return n&&n.__esModule?n:{default:n}}wx.__webpack_require_UNI_MP_PLUGIN__=t,n(o.default)}).call(this,t("543d").createPage)},bb94:function(n,o,t){(function(n){Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var e=function(n){return n&&n.__esModule?n:{default:n}}(t("efdc"));var a={components:{headerBar:function(){Promise.all([t.e("common/vendor"),t.e("components/common/header/header-bar")]).then(function(){return resolve(t("8bfc"))}.bind(null,t)).catch(t.oe)},tabBar:function(){t.e("components/order/tabbar/tabbar").then(function(){return resolve(t("2d76"))}.bind(null,t)).catch(t.oe)},uniSegmentedControl:function(){t.e("components/common/uni-segmented-control/uni-segmented-control").then(function(){return resolve(t("77e0"))}.bind(null,t)).catch(t.oe)},uniLoadMore:function(){t.e("components/common/uni-load-more/uni-load-more").then(function(){return resolve(t("393e"))}.bind(null,t)).catch(t.oe)}},data:function(){return{isShowRule:!1,showRuleIndex:0,list:["未使用","已使用","已过期"],params:{pageSize:10,pageNum:1},topStyle:null,couponList:[],newData:[],current:0,isShow:!1,status:"more",contentText:{contentdown:"",contentrefresh:"加载中",contentnomore:""},couponConfig:{}}},onShow:function(){this.couponConfig=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.couponJumpUrl?getApp().globalData.communityConfigInfo.couponJumpUrl:{}},onLoad:function(){var o=getApp().globalData.systemInfo.statusBarHeight;this.topStyle="top:"+(+o+n.upx2px(88))+" !important;",this.params.status=0,this.params.pageNum=1,this.params.username=getApp().globalData.username,this.getCouponList()},onReachBottom:function(){console.log("onReachBottom run -> "),this.newData.length>0&&(this.status="more",this.params.pageNum=this.params.pageNum+1,this.getCouponList())},methods:{showMoreRule:function(n,o){this.showRuleIndex=n,this.isShowRule=!0},showMoreRuleClose:function(n,o){this.showRuleIndex=n,this.isShowRule=!1},getCouponList:function(){var o=this;e.default.couponList({data:this.params}).then((function(t){if(n.hideLoading(),!t||t&&200!==t.code){if(401===t.code)return;var e=null==t||void 0===t.message||null===t.message||""===t.message?"网络波动，请重试":t.message;o.$csdn.showToast(e)}else{o.newData=t.data.data,t.data.data.length>0?(t.data.data.length<o.params.pageSize&&(o.status="noMore"),o.couponList=o.couponList.concat(o.newData)):(o.status="noMore",1==o.params.pageNum&&(o.isShow=!0));for(var a=0;a<o.couponList;a++)o.couponList[a].isShowRule=!1}})).catch((function(o){console.log(o),n.hideLoading()}))},onClickItem:function(o){this.couponList=[],this.current=o.currentIndex,this.params.status=o.currentIndex,this.params.pageNum=1,this.getCouponList(),n.pageScrollTo({duration:0,scrollTop:0})},clickLoadMore:function(){console.log("clickLoadMore run -> "),this.params.pageNum=this.params.pageNum+1,this.getCouponList()},backPage:function(){this.$csdn.back()},jumpToVip:function(o){5!=o.platformId||(-1!==o.productId.indexOf(",")?n.navigateTo({url:"/pages/vip/index?vipSite=10"}):this.couponConfig&&this.couponConfig[o.productId]&&n.navigateTo({url:this.couponConfig[o.productId]}))}}};o.default=a}).call(this,t("543d").default)},bfcd:function(n,o,t){var e=t("5d77");t.n(e).a}},[["ab45","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/pay/couponList.js");
 	