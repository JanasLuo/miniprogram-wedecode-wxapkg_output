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
Z([3,'onClickOverlay'])
Z([[7],[3,'closeOnClickOverlay']])
Z([3,'van-action-sheet custom-class'])
Z([[7],[3,'overlay']])
Z([3,'bottom'])
Z([[7],[3,'round']])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'title']])
Z([3,'onClose'])
Z([3,'van-action-sheet__close'])
Z([3,'cross'])
Z([[7],[3,'description']])
Z([[2,'&&'],[[7],[3,'actions']],[[6],[[7],[3,'actions']],[3,'length']]])
Z([[7],[3,'actions']])
Z([3,'index'])
Z([[7],[3,'appParameter']])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[1,''],[1,'onSelect']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'action-sheet__item']],[[8],'disabled',[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]]]]],[3,' '],[[2,'||'],[[6],[[7],[3,'item']],[3,'className']],[1,'']]])
Z([[7],[3,'index']])
Z([3,'van-action-sheet__item--hover'])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[6],[[7],[3,'item']],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[6],[[7],[3,'item']],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'color']],[[2,'+'],[1,'color: '],[[6],[[7],[3,'item']],[3,'color']]],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'loading']]])
Z([[6],[[7],[3,'item']],[3,'subname']])
Z([1,true])
Z([3,'van-action-sheet__loading'])
Z([3,'22px'])
Z([[7],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_1
}
function gz$gwx12_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_2)return __WXML_GLOBAL__.ops_cached.$gwx12_2
__WXML_GLOBAL__.ops_cached.$gwx12_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([[7],[3,'ariaLabel']])
Z([3,'onAgreePrivacyAuthorization'])
Z([3,'onChooseAvatar'])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetRealTimePhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'onClick']])
Z([[7],[3,'businessId']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'button']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'block',[[7],[3,'block']]],[[8],'round',[[7],[3,'round']]]],[[8],'plain',[[7],[3,'plain']]]],[[8],'square',[[7],[3,'square']]]],[[8],'loading',[[7],[3,'loading']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'hairline',[[7],[3,'hairline']]]],[[8],'unclickable',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]]]]]]]],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'van-hairline--surround'],[1,'']]])
Z([[7],[3,'dataset']])
Z([[7],[3,'formType']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'van-button--active hover-class']])
Z([[2,'||'],[[7],[3,'id']],[[7],[3,'buttonId']]])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[7],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[7],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'customStyle',[[7],[3,'customStyle']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'color',[[7],[3,'color']]]],[[8],'plain',[[7],[3,'plain']]]]]])
Z([3,'loading-class'])
Z([[7],[3,'loadingSize']])
Z([[7],[3,'loadingType']])
Z([[7],[3,'loadingText']])
Z([1,true])
Z([[7],[3,'icon']])
Z([3,'van-button__icon'])
Z([[7],[3,'classPrefix']])
Z([3,'line-height: inherit;'])
Z(z[33])
Z([3,'1.2em'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_2);return __WXML_GLOBAL__.ops_cached.$gwx12_2
}
function gz$gwx12_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_3)return __WXML_GLOBAL__.ops_cached.$gwx12_3
__WXML_GLOBAL__.ops_cached.$gwx12_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class van-card'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'card__header']],[[8],'center',[[7],[3,'centered']]]]])
Z([3,'onClickThumb'])
Z([3,'van-card__thumb'])
Z([[7],[3,'thumb']])
Z([1,true])
Z([3,'thumb'])
Z([[7],[3,'tag']])
Z([3,'van-card__tag'])
Z(z[5])
Z([3,'danger'])
Z(z[5])
Z([3,'tag'])
Z([a,[3,'van-card__content '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'card__content']],[[8],'center',[[7],[3,'centered']]]]]])
Z([[7],[3,'title']])
Z(z[5])
Z([3,'title'])
Z([[7],[3,'desc']])
Z(z[5])
Z([3,'desc'])
Z([3,'tags'])
Z([3,'van-card__bottom'])
Z([3,'price-top'])
Z([[2,'||'],[[7],[3,'price']],[[2,'==='],[[7],[3,'price']],[1,0]]])
Z(z[5])
Z([3,'price'])
Z([[2,'||'],[[7],[3,'originPrice']],[[2,'==='],[[7],[3,'originPrice']],[1,0]]])
Z(z[5])
Z([3,'origin-price'])
Z([[7],[3,'num']])
Z(z[5])
Z([3,'num'])
Z([3,'bottom'])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_3);return __WXML_GLOBAL__.ops_cached.$gwx12_3
}
function gz$gwx12_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_4)return __WXML_GLOBAL__.ops_cached.$gwx12_4
__WXML_GLOBAL__.ops_cached.$gwx12_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_4);return __WXML_GLOBAL__.ops_cached.$gwx12_4
}
function gz$gwx12_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_5)return __WXML_GLOBAL__.ops_cached.$gwx12_5
__WXML_GLOBAL__.ops_cached.$gwx12_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'cell']],[[4],[[5],[[5],[[7],[3,'size']]],[[9],[[9],[[9],[[8],'center',[[7],[3,'center']]],[[8],'required',[[7],[3,'required']]]],[[8],'borderless',[[2,'!'],[[7],[3,'border']]]]],[[8],'clickable',[[2,'||'],[[7],[3,'isLink']],[[7],[3,'clickable']]]]]]]]]])
Z([3,'van-cell--hover hover-class'])
Z([3,'70'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'icon']])
Z([3,'van-cell__left-icon-wrap'])
Z([3,'van-cell__left-icon'])
Z(z[5])
Z([1,true])
Z([3,'icon'])
Z([3,'van-cell__title title-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'titleStyle']],[[5],[[9],[[8],'titleWidth',[[7],[3,'titleWidth']]],[[8],'titleStyle',[[7],[3,'titleStyle']]]]]])
Z([[7],[3,'title']])
Z(z[9])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'label']],[[7],[3,'useLabelSlot']]])
Z([3,'van-cell__label label-class'])
Z([[7],[3,'useLabelSlot']])
Z([3,'label'])
Z([[7],[3,'label']])
Z([3,'van-cell__value value-class'])
Z([[2,'||'],[[7],[3,'value']],[[2,'==='],[[7],[3,'value']],[1,0]]])
Z(z[9])
Z([[7],[3,'isLink']])
Z([3,'van-cell__right-icon-wrap right-icon-class'])
Z([3,'van-cell__right-icon'])
Z([[2,'?:'],[[7],[3,'arrowDirection']],[[2,'+'],[[2,'+'],[1,'arrow'],[1,'-']],[[7],[3,'arrowDirection']]],[1,'arrow']])
Z(z[9])
Z([3,'right-icon'])
Z([3,'extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_5);return __WXML_GLOBAL__.ops_cached.$gwx12_5
}
function gz$gwx12_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_6)return __WXML_GLOBAL__.ops_cached.$gwx12_6
__WXML_GLOBAL__.ops_cached.$gwx12_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-count-down'])
Z([[7],[3,'useSlot']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_6);return __WXML_GLOBAL__.ops_cached.$gwx12_6
}
function gz$gwx12_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_7)return __WXML_GLOBAL__.ops_cached.$gwx12_7
__WXML_GLOBAL__.ops_cached.$gwx12_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'arrowDirection']])
Z([[7],[3,'border']])
Z([[7],[3,'center']])
Z([[7],[3,'clickable']])
Z([3,'custom-class van-field'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'leftIcon']])
Z([[7],[3,'isLink']])
Z([[7],[3,'required']])
Z([[7],[3,'size']])
Z([3,'margin-right: 12px;'])
Z([[7],[3,'titleWidth']])
Z([3,'left-icon'])
Z([3,'icon'])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'title'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__body']],[[4],[[5],[[7],[3,'type']]]]]])
Z([3,'onClickInput'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__control']],[[4],[[5],[[5],[[7],[3,'inputAlign']]],[1,'custom']]]]])
Z([3,'input'])
Z([[2,'==='],[[7],[3,'type']],[1,'textarea']])
Z(z[15])
Z([[7],[3,'showClear']])
Z([3,'onClear'])
Z([3,'van-field__clear-root van-field__icon-root'])
Z([[7],[3,'clearIcon']])
Z([3,'onClickIcon'])
Z([3,'van-field__icon-container'])
Z([[2,'||'],[[7],[3,'rightIcon']],[[7],[3,'icon']]])
Z([a,[3,'van-field__icon-root '],[[7],[3,'iconClass']]])
Z([3,'right-icon-class'])
Z(z[30])
Z([3,'right-icon'])
Z(z[13])
Z([3,'button'])
Z([[2,'&&'],[[7],[3,'showWordLimit']],[[7],[3,'maxlength']]])
Z([[7],[3,'errorMessage']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_7);return __WXML_GLOBAL__.ops_cached.$gwx12_7
}
function gz$gwx12_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_8)return __WXML_GLOBAL__.ops_cached.$gwx12_8
__WXML_GLOBAL__.ops_cached.$gwx12_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_8);return __WXML_GLOBAL__.ops_cached.$gwx12_8
}
function gz$gwx12_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_9)return __WXML_GLOBAL__.ops_cached.$gwx12_9
__WXML_GLOBAL__.ops_cached.$gwx12_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_9);return __WXML_GLOBAL__.ops_cached.$gwx12_9
}
function gz$gwx12_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_10)return __WXML_GLOBAL__.ops_cached.$gwx12_10
__WXML_GLOBAL__.ops_cached.$gwx12_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'image']],[[8],'round',[[7],[3,'round']]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]],[[8],'radius',[[7],[3,'radius']]]]]])
Z([[2,'!'],[[7],[3,'error']]])
Z([[2,'&&'],[[7],[3,'loading']],[[7],[3,'showLoading']]])
Z([3,'loading-class van-image__loading'])
Z([[7],[3,'useLoadingSlot']])
Z([3,'loading'])
Z([1,true])
Z([3,'van-image__loading-icon'])
Z([3,'photo'])
Z([[2,'&&'],[[7],[3,'error']],[[7],[3,'showError']]])
Z([3,'error-class van-image__error'])
Z([[7],[3,'useErrorSlot']])
Z([3,'error'])
Z(z[8])
Z([3,'van-image__error-icon'])
Z([3,'photo-fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_10);return __WXML_GLOBAL__.ops_cached.$gwx12_10
}
function gz$gwx12_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_11)return __WXML_GLOBAL__.ops_cached.$gwx12_11
__WXML_GLOBAL__.ops_cached.$gwx12_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]],[[7],[3,'dot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_11);return __WXML_GLOBAL__.ops_cached.$gwx12_11
}
function gz$gwx12_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_12)return __WXML_GLOBAL__.ops_cached.$gwx12_12
__WXML_GLOBAL__.ops_cached.$gwx12_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'fixed']],[[7],[3,'placeholder']]])
Z([3,'van-nav-bar__content'])
Z([3,'onClickLeft'])
Z([3,'van-nav-bar__left'])
Z([[2,'||'],[[7],[3,'leftArrow']],[[7],[3,'leftText']]])
Z([[7],[3,'leftArrow']])
Z([3,'van-nav-bar__arrow'])
Z([3,'arrow-left'])
Z([3,'16px'])
Z([[7],[3,'leftText']])
Z([1,true])
Z([3,'left'])
Z([3,'van-nav-bar__title title-class van-ellipsis'])
Z([[7],[3,'title']])
Z(z[10])
Z([3,'title'])
Z([3,'onClickRight'])
Z([3,'van-nav-bar__right'])
Z([[7],[3,'rightText']])
Z(z[10])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_12);return __WXML_GLOBAL__.ops_cached.$gwx12_12
}
function gz$gwx12_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_13)return __WXML_GLOBAL__.ops_cached.$gwx12_13
__WXML_GLOBAL__.ops_cached.$gwx12_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickOverlay'])
Z([3,'onClose'])
Z([3,'van-share-sheet'])
Z([[7],[3,'closeOnClickOverlay']])
Z([[7],[3,'duration']])
Z([[7],[3,'overlay']])
Z([[7],[3,'overlayStyle']])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'van-share-sheet__header'])
Z([3,'title'])
Z([[7],[3,'title']])
Z([3,'description'])
Z([[7],[3,'description']])
Z([[12],[[6],[[7],[3,'computed']],[3,'isMulti']],[[5],[[7],[3,'options']]]])
Z([[7],[3,'options']])
Z([3,'index'])
Z([3,'onSelect'])
Z([[7],[3,'item']])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z(z[8])
Z(z[20])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx12_13);return __WXML_GLOBAL__.ops_cached.$gwx12_13
}
function gz$gwx12_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_14)return __WXML_GLOBAL__.ops_cached.$gwx12_14
__WXML_GLOBAL__.ops_cached.$gwx12_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'options']])
Z([3,'index'])
Z([3,'onSelect'])
Z([3,'van-share-sheet__option'])
Z([[7],[3,'index']])
Z([3,'van-share-sheet__button'])
Z([[6],[[7],[3,'item']],[3,'openType']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'description']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_14);return __WXML_GLOBAL__.ops_cached.$gwx12_14
}
function gz$gwx12_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_15)return __WXML_GLOBAL__.ops_cached.$gwx12_15
__WXML_GLOBAL__.ops_cached.$gwx12_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'stepper']],[[4],[[5],[[7],[3,'theme']]]]]],[3,' custom-class']])
Z([[7],[3,'showMinus']])
Z([3,'onTap'])
Z([3,'onTouchEnd'])
Z([3,'onTouchStart'])
Z([a,[3,'minus-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'stepper__minus']],[[8],'disabled',[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'disableMinus']]],[[2,'<='],[[7],[3,'currentValue']],[[7],[3,'min']]]]]]]])
Z([3,'minus'])
Z([3,'van-stepper__minus--hover'])
Z([3,'70'])
Z([[12],[[6],[[7],[3,'computed']],[3,'buttonStyle']],[[5],[[8],'buttonSize',[[7],[3,'buttonSize']]]]])
Z(z[6])
Z([[7],[3,'showPlus']])
Z(z[2])
Z(z[3])
Z(z[4])
Z([a,[3,'plus-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'stepper__plus']],[[8],'disabled',[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'disablePlus']]],[[2,'>='],[[7],[3,'currentValue']],[[7],[3,'max']]]]]]]])
Z([3,'plus'])
Z([3,'van-stepper__plus--hover'])
Z(z[8])
Z(z[9])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx12_15);return __WXML_GLOBAL__.ops_cached.$gwx12_15
}
function gz$gwx12_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_16)return __WXML_GLOBAL__.ops_cached.$gwx12_16
__WXML_GLOBAL__.ops_cached.$gwx12_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_16);return __WXML_GLOBAL__.ops_cached.$gwx12_16
}
function gz$gwx12_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_17)return __WXML_GLOBAL__.ops_cached.$gwx12_17
__WXML_GLOBAL__.ops_cached.$gwx12_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'switch']],[[9],[[8],'on',[[2,'==='],[[7],[3,'checked']],[[7],[3,'activeValue']]]],[[8],'disabled',[[7],[3,'disabled']]]]]],[3,' custom-class']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[9],[[9],[[8],'size',[[7],[3,'size']]],[[8],'checked',[[7],[3,'checked']]]],[[8],'activeColor',[[7],[3,'activeColor']]]],[[8],'inactiveColor',[[7],[3,'inactiveColor']]]],[[8],'activeValue',[[7],[3,'activeValue']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[9],[[8],'checked',[[7],[3,'checked']]],[[8],'activeColor',[[7],[3,'activeColor']]]],[[8],'inactiveColor',[[7],[3,'inactiveColor']]]],[[8],'activeValue',[[7],[3,'activeValue']]]]]])
Z([3,'van-switch__loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_17);return __WXML_GLOBAL__.ops_cached.$gwx12_17
}
function gz$gwx12_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_18)return __WXML_GLOBAL__.ops_cached.$gwx12_18
__WXML_GLOBAL__.ops_cached.$gwx12_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldRender']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_18);return __WXML_GLOBAL__.ops_cached.$gwx12_18
}
function gz$gwx12_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_19)return __WXML_GLOBAL__.ops_cached.$gwx12_19
__WXML_GLOBAL__.ops_cached.$gwx12_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'tabs']]]])
Z([3,'onTouchScroll'])
Z([[7],[3,'container']])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([[7],[3,'zIndex']])
Z([a,[[2,'+'],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'tabs--']]],[[7],[3,'type']]],[3,' '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__wrap']],[[8],'scrollable',[[7],[3,'scrollable']]]]],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'line']],[[7],[3,'border']]],[1,'van-hairline--top-bottom'],[1,'']],[3,' wrap-class']])
Z([3,'nav-left'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__nav']],[[4],[[5],[[5],[[7],[3,'type']]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]],[3,' nav-class']])
Z([[12],[[6],[[7],[3,'computed']],[3,'navStyle']],[[5],[[5],[[7],[3,'color']]],[[7],[3,'type']]]])
Z([[2,'==='],[[7],[3,'type']],[1,'line']])
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'onTap'])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'tabClass']],[[5],[[5],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[7],[3,'ellipsis']]]],z[6][2],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tab']],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]])
Z([[7],[3,'index']])
Z([[12],[[6],[[7],[3,'computed']],[3,'tabStyle']],[[5],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'ellipsis',[[7],[3,'ellipsis']]]],[[8],'color',[[7],[3,'color']]]],[[8],'type',[[7],[3,'type']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'titleActiveColor',[[7],[3,'titleActiveColor']]]],[[8],'titleInactiveColor',[[7],[3,'titleInactiveColor']]]],[[8],'swipeThreshold',[[7],[3,'swipeThreshold']]]],[[8],'scrollable',[[7],[3,'scrollable']]]]]])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'info']],[1,null]],[[6],[[7],[3,'item']],[3,'dot']]])
Z([3,'van-tab__title__info'])
Z([[6],[[7],[3,'item']],[3,'dot']])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([3,'nav-right'])
Z([3,'onTouchEnd'])
Z(z[22])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'van-tabs__content'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_19);return __WXML_GLOBAL__.ops_cached.$gwx12_19
}
function gz$gwx12_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_20)return __WXML_GLOBAL__.ops_cached.$gwx12_20
__WXML_GLOBAL__.ops_cached.$gwx12_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_20);return __WXML_GLOBAL__.ops_cached.$gwx12_20
}
function gz$gwx12_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_21)return __WXML_GLOBAL__.ops_cached.$gwx12_21
__WXML_GLOBAL__.ops_cached.$gwx12_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_21);return __WXML_GLOBAL__.ops_cached.$gwx12_21
}
function gz$gwx12_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_22)return __WXML_GLOBAL__.ops_cached.$gwx12_22
__WXML_GLOBAL__.ops_cached.$gwx12_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_22);return __WXML_GLOBAL__.ops_cached.$gwx12_22
}
function gz$gwx12_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_23)return __WXML_GLOBAL__.ops_cached.$gwx12_23
__WXML_GLOBAL__.ops_cached.$gwx12_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_23);return __WXML_GLOBAL__.ops_cached.$gwx12_23
}
function gz$gwx12_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_24)return __WXML_GLOBAL__.ops_cached.$gwx12_24
__WXML_GLOBAL__.ops_cached.$gwx12_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_24);return __WXML_GLOBAL__.ops_cached.$gwx12_24
}
function gz$gwx12_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_25)return __WXML_GLOBAL__.ops_cached.$gwx12_25
__WXML_GLOBAL__.ops_cached.$gwx12_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_25);return __WXML_GLOBAL__.ops_cached.$gwx12_25
}
function gz$gwx12_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_26)return __WXML_GLOBAL__.ops_cached.$gwx12_26
__WXML_GLOBAL__.ops_cached.$gwx12_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_26);return __WXML_GLOBAL__.ops_cached.$gwx12_26
}
function gz$gwx12_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_27)return __WXML_GLOBAL__.ops_cached.$gwx12_27
__WXML_GLOBAL__.ops_cached.$gwx12_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handlePostMessage'])
Z([[7],[3,'viewSrc']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_27);return __WXML_GLOBAL__.ops_cached.$gwx12_27
}
function gz$gwx12_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_28)return __WXML_GLOBAL__.ops_cached.$gwx12_28
__WXML_GLOBAL__.ops_cached.$gwx12_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMessage'])
Z([[7],[3,'pageUrl']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_28);return __WXML_GLOBAL__.ops_cached.$gwx12_28
}
function gz$gwx12_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_29)return __WXML_GLOBAL__.ops_cached.$gwx12_29
__WXML_GLOBAL__.ops_cached.$gwx12_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'activity-card '],[[6],[[7],[3,'activityCardInfo']],[3,'cardClass']]])
Z([[6],[[7],[3,'activityCardInfo']],[3,'isFail']])
Z([3,'top'])
Z([[6],[[7],[3,'activityCardInfo']],[3,'showMoney']])
Z([[6],[[7],[3,'activityCardInfo']],[3,'desc']])
Z([[2,'&&'],[[7],[3,'countDown']],[[6],[[7],[3,'activityCardInfo']],[3,'showTime']]])
Z([3,'bottom'])
Z([[6],[[6],[[7],[3,'activityCardInfo']],[3,'btns']],[3,'length']])
Z([3,'btn'])
Z([[6],[[7],[3,'activityCardInfo']],[3,'btns']])
Z([[6],[[7],[3,'btn']],[3,'key']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'FETCH_NEW']],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'FETCH_OLD']]])
Z([3,'handleBtnClick'])
Z([a,[3,'btn '],[[6],[[7],[3,'btn']],[3,'btnClass']]])
Z([[7],[3,'btn']])
Z([3,'share_ticket'])
Z([3,'splitcoupon'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_29);return __WXML_GLOBAL__.ops_cached.$gwx12_29
}
function gz$gwx12_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_30)return __WXML_GLOBAL__.ops_cached.$gwx12_30
__WXML_GLOBAL__.ops_cached.$gwx12_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'joinPopInfo']])
Z([3,'SET_POP_VISIBLE'])
Z([3,'pop'])
Z([[7],[3,'showPop']])
Z([3,'pop-header'])
Z(z[1])
Z([3,'header-close'])
Z([3,'cross'])
Z([[6],[[7],[3,'joinPopInfo']],[3,'preTitle']])
Z([3,'pop-content'])
Z([[6],[[7],[3,'joinPopInfo']],[3,'title']])
Z([[6],[[7],[3,'joinPopInfo']],[3,'showNumTitle']])
Z([[6],[[7],[3,'joinPopInfo']],[3,'money']])
Z([[2,'==='],[[6],[[7],[3,'joinPopInfo']],[3,'btnType']],[1,'LIMIT']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_30);return __WXML_GLOBAL__.ops_cached.$gwx12_30
}
function gz$gwx12_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_31)return __WXML_GLOBAL__.ops_cached.$gwx12_31
__WXML_GLOBAL__.ops_cached.$gwx12_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_31);return __WXML_GLOBAL__.ops_cached.$gwx12_31
}
function gz$gwx12_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_32)return __WXML_GLOBAL__.ops_cached.$gwx12_32
__WXML_GLOBAL__.ops_cached.$gwx12_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'goods']],[3,'showCouponTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_32);return __WXML_GLOBAL__.ops_cached.$gwx12_32
}
function gz$gwx12_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_33)return __WXML_GLOBAL__.ops_cached.$gwx12_33
__WXML_GLOBAL__.ops_cached.$gwx12_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'goodsList']],[3,'length']])
Z([[7],[3,'goodsList']])
Z([[7],[3,'index']])
Z([a,[3,'goods-list-item '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'goodsList']],[3,'length']],[1,2]],[1,'sample-goods'],[1,'']]])
Z([[7],[3,'item']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx12_33);return __WXML_GLOBAL__.ops_cached.$gwx12_33
}
function gz$gwx12_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_34)return __WXML_GLOBAL__.ops_cached.$gwx12_34
__WXML_GLOBAL__.ops_cached.$gwx12_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header-wrap'])
Z([3,'rules-popup'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'rulesVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_34);return __WXML_GLOBAL__.ops_cached.$gwx12_34
}
function gz$gwx12_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_35)return __WXML_GLOBAL__.ops_cached.$gwx12_35
__WXML_GLOBAL__.ops_cached.$gwx12_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tradeRecord'])
Z([[7],[3,'tradeRecords']])
Z([[7],[3,'index']])
Z([[2,'||'],[[6],[[7],[3,'tradeRecord']],[3,'showEnter']],[[6],[[7],[3,'tradeRecord']],[3,'showLeave']]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_35);return __WXML_GLOBAL__.ops_cached.$gwx12_35
}
function gz$gwx12_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_36)return __WXML_GLOBAL__.ops_cached.$gwx12_36
__WXML_GLOBAL__.ops_cached.$gwx12_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'activity']],[3,'isOpened']])
Z([[7],[3,'currentJoinedList']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'hasMaxMoney']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_36);return __WXML_GLOBAL__.ops_cached.$gwx12_36
}
function gz$gwx12_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_37)return __WXML_GLOBAL__.ops_cached.$gwx12_37
__WXML_GLOBAL__.ops_cached.$gwx12_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'split-coupon'])
Z([[7],[3,'backgroundStyle']])
Z([[6],[[7],[3,'activityCardInfo']],[3,'avatarSlot']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx12_37);return __WXML_GLOBAL__.ops_cached.$gwx12_37
}
function gz$gwx12_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_38)return __WXML_GLOBAL__.ops_cached.$gwx12_38
__WXML_GLOBAL__.ops_cached.$gwx12_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'upLoadController']],[3,'status']],[3,'isUploaded']])
Z([1,true])
Z([3,'eventHandler'])
Z([3,'upload-container container-class'])
Z([3,'chooseImage'])
Z([a,[3,'width: '],[[7],[3,'size']],[3,'px;height: '],[[7],[3,'size']],[3,'px']])
Z([3,'upload-container_add-icon icon-class'])
Z([3,'line-height-patch'])
Z([3,'icon-collect-gift-add-btn'])
Z([a,[3,'font-size:'],[[7],[3,'iconSize']],[3,'px;line-height: '],[[7],[3,'iconSize']],z[5][5]])
Z(z[0])
Z(z[2])
Z(z[4])
Z([3,'uploadedTip'])
Z(z[1])
Z([3,'unUnloadedTip'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_38);return __WXML_GLOBAL__.ops_cached.$gwx12_38
}
function gz$gwx12_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_39)return __WXML_GLOBAL__.ops_cached.$gwx12_39
__WXML_GLOBAL__.ops_cached.$gwx12_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'collectGiftJoinDetail']],[3,'status']],[3,'isUnSubmittedAudit']],[[6],[[6],[[7],[3,'collectGiftJoinDetail']],[3,'status']],[3,'isAuditFault']]])
Z([a,[3,'container_content '],[[2,'?:'],[[6],[[6],[[7],[3,'pageController']],[3,'status']],[3,'isInitializing']],[1,'container-hidden'],[1,'']]])
Z([3,'main'])
Z(z[1])
Z([3,'desc__icon-1'])
Z([3,'icon-collect-gift-share-icon'])
Z([3,'uploadFileFailureHandler'])
Z([3,'uploadFileSuccessHandler'])
Z([3,'align-center'])
Z([3,'80'])
Z([3,'upload-container_uploaded-image-class'])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([1,true])
Z([3,'collect_gift'])
Z([3,'submitHandler'])
Z([3,'container_submit-button'])
Z([[2,'!'],[[6],[[7],[3,'collectGiftDetail']],[3,'isOpen']]])
Z([3,'large'])
Z([3,'primary'])
Z([[6],[[6],[[7],[3,'collectGiftJoinDetail']],[3,'status']],[3,'isWaitForAudit']])
Z([3,'submitted-panel_redirect-button_container'])
Z([[7],[3,'hasSubscribeAbility']])
Z([3,'onSubscribeMessage'])
Z([[2,'?:'],[[7],[3,'isAuthPush']],[1,'submit-panel__button option-button disabled'],[1,'submit-panel__button option-button']])
Z([3,'navigateToHomePage'])
Z([[2,'?:'],[[7],[3,'hasSubscribeAbility']],[1,'submit-panel__button link-button'],[1,'submit-panel__button option-button']])
Z([[6],[[6],[[7],[3,'collectGiftJoinDetail']],[3,'status']],[3,'isAuditSuccess']])
Z([3,'reward-list-wrapper'])
Z([[7],[3,'isMultiOnlineShop']])
Z([[7],[3,'rewardData']])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([3,'closeSubscribeFailPopup'])
Z([3,'https://img01.yzcdn.cn/public_files/2019/12/23/88bee8283256caaf81d194b0c8036db9.png'])
Z([[7],[3,'showSubscirbeFail']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_39);return __WXML_GLOBAL__.ops_cached.$gwx12_39
}
function gz$gwx12_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_40)return __WXML_GLOBAL__.ops_cached.$gwx12_40
__WXML_GLOBAL__.ops_cached.$gwx12_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_40);return __WXML_GLOBAL__.ops_cached.$gwx12_40
}
function gz$gwx12_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_41)return __WXML_GLOBAL__.ops_cached.$gwx12_41
__WXML_GLOBAL__.ops_cached.$gwx12_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'scene']])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'handleBtnClick'])
Z([3,'btn-class'])
Z(z[0])
Z([1,true])
Z(z[2])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx12_41);return __WXML_GLOBAL__.ops_cached.$gwx12_41
}
function gz$gwx12_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_42)return __WXML_GLOBAL__.ops_cached.$gwx12_42
__WXML_GLOBAL__.ops_cached.$gwx12_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_42);return __WXML_GLOBAL__.ops_cached.$gwx12_42
}
function gz$gwx12_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_43)return __WXML_GLOBAL__.ops_cached.$gwx12_43
__WXML_GLOBAL__.ops_cached.$gwx12_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'goodsList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_43);return __WXML_GLOBAL__.ops_cached.$gwx12_43
}
function gz$gwx12_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_44)return __WXML_GLOBAL__.ops_cached.$gwx12_44
__WXML_GLOBAL__.ops_cached.$gwx12_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_44);return __WXML_GLOBAL__.ops_cached.$gwx12_44
}
function gz$gwx12_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_45)return __WXML_GLOBAL__.ops_cached.$gwx12_45
__WXML_GLOBAL__.ops_cached.$gwx12_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_45);return __WXML_GLOBAL__.ops_cached.$gwx12_45
}
function gz$gwx12_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_46)return __WXML_GLOBAL__.ops_cached.$gwx12_46
__WXML_GLOBAL__.ops_cached.$gwx12_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_46);return __WXML_GLOBAL__.ops_cached.$gwx12_46
}
function gz$gwx12_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_47)return __WXML_GLOBAL__.ops_cached.$gwx12_47
__WXML_GLOBAL__.ops_cached.$gwx12_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_47);return __WXML_GLOBAL__.ops_cached.$gwx12_47
}
function gz$gwx12_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_48)return __WXML_GLOBAL__.ops_cached.$gwx12_48
__WXML_GLOBAL__.ops_cached.$gwx12_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'follow-popup'])
Z([[7],[3,'showPop']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_48);return __WXML_GLOBAL__.ops_cached.$gwx12_48
}
function gz$gwx12_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_49)return __WXML_GLOBAL__.ops_cached.$gwx12_49
__WXML_GLOBAL__.ops_cached.$gwx12_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'help__block '],[[2,'?:'],[[7],[3,'marginTop']],[1,'margin-top'],[1,'']]])
Z([3,'fission-goods-container'])
Z([[2,'==='],[[6],[[7],[3,'showList']],[3,'length']],[1,0]])
Z([[7],[3,'showList']])
Z([3,'goodsClick'])
Z([a,[3,'goods-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,1]],[1,'goods-item-single'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([[7],[3,'needBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_49);return __WXML_GLOBAL__.ops_cached.$gwx12_49
}
function gz$gwx12_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_50)return __WXML_GLOBAL__.ops_cached.$gwx12_50
__WXML_GLOBAL__.ops_cached.$gwx12_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'border-radius:4px;top:'],[[7],[3,'imgTop']]])
Z([3,'center'])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_50);return __WXML_GLOBAL__.ops_cached.$gwx12_50
}
function gz$gwx12_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_51)return __WXML_GLOBAL__.ops_cached.$gwx12_51
__WXML_GLOBAL__.ops_cached.$gwx12_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([1,true])
Z([3,'subscribe-fail-popup'])
Z([3,'bottom'])
Z(z[1])
Z([[7],[3,'show']])
Z([3,'subscribe-fail-popup__content'])
Z([3,'desc__icon'])
Z([3,'icon-collect-gift-share-icon'])
Z(z[0])
Z([3,'confirm-button'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_51);return __WXML_GLOBAL__.ops_cached.$gwx12_51
}
function gz$gwx12_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_52)return __WXML_GLOBAL__.ops_cached.$gwx12_52
__WXML_GLOBAL__.ops_cached.$gwx12_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-button'])
Z([3,'prefix'])
Z([[7],[3,'btnText']])
Z([[7],[3,'hasIcon']])
Z([3,'coupon-button__icon'])
Z([[7],[3,'icon']])
Z([3,'suffix'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_52);return __WXML_GLOBAL__.ops_cached.$gwx12_52
}
function gz$gwx12_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_53)return __WXML_GLOBAL__.ops_cached.$gwx12_53
__WXML_GLOBAL__.ops_cached.$gwx12_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([[2,'||'],[[6],[[7],[3,'themeConfig']],[3,'mainColor']],[1,'#fa1919']])
Z([[7],[3,'disabled']])
Z([3,'18px'])
Z([3,'coupon-checkbox__label'])
Z([[7],[3,'unavailable']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_53);return __WXML_GLOBAL__.ops_cached.$gwx12_53
}
function gz$gwx12_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_54)return __WXML_GLOBAL__.ops_cached.$gwx12_54
__WXML_GLOBAL__.ops_cached.$gwx12_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_54);return __WXML_GLOBAL__.ops_cached.$gwx12_54
}
function gz$gwx12_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_55)return __WXML_GLOBAL__.ops_cached.$gwx12_55
__WXML_GLOBAL__.ops_cached.$gwx12_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'statusData']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_55);return __WXML_GLOBAL__.ops_cached.$gwx12_55
}
function gz$gwx12_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_56)return __WXML_GLOBAL__.ops_cached.$gwx12_56
__WXML_GLOBAL__.ops_cached.$gwx12_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_56);return __WXML_GLOBAL__.ops_cached.$gwx12_56
}
function gz$gwx12_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_57)return __WXML_GLOBAL__.ops_cached.$gwx12_57
__WXML_GLOBAL__.ops_cached.$gwx12_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-contentbox '],[[7],[3,'disabledClass']],[3,' '],[[7],[3,'unavailableClass']]])
Z([3,'coupon-contentbox__section coupon-contentbox__content'])
Z([3,'C1'])
Z([3,'coupon-contentbox__slot-default'])
Z([[7],[3,'content']])
Z([[7],[3,'disabled']])
Z([[7],[3,'extra']])
Z([[7],[3,'unavailable']])
Z([3,'coupon-contentbox__section coupon-contentbox__wrap'])
Z([3,'C2'])
Z(z[3])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'unavailable']]],[1,''],[1,'coupon-contentbox__description']])
Z([[7],[3,'description']])
Z(z[5])
Z(z[7])
Z([[7],[3,'validEndTime']])
Z([[7],[3,'validStartTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_57);return __WXML_GLOBAL__.ops_cached.$gwx12_57
}
function gz$gwx12_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_58)return __WXML_GLOBAL__.ops_cached.$gwx12_58
__WXML_GLOBAL__.ops_cached.$gwx12_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-box custom-class'])
Z([[7],[3,'boxCls']])
Z([a,[[7],[3,'themeBgStyle']],[3,' '],[[7],[3,'themeBorderStyle']]])
Z([3,'coupon-box__section'])
Z([3,'A'])
Z([3,'C'])
Z([3,'B'])
Z([3,'D'])
Z([[7],[3,'showCollapse']])
Z([[2,'>='],[[7],[3,'collapse']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_58);return __WXML_GLOBAL__.ops_cached.$gwx12_58
}
function gz$gwx12_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_59)return __WXML_GLOBAL__.ops_cached.$gwx12_59
__WXML_GLOBAL__.ops_cached.$gwx12_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-description custom-class '],[[7],[3,'unavailableClass']],[3,' '],[[7],[3,'disabledClass']]])
Z([[7],[3,'valueStyle']])
Z([[2,'&&'],[[7],[3,'computedDescription']],[[6],[[7],[3,'computedDescription']],[3,'length']]])
Z([3,'coupon-description__content'])
Z([[2,'==='],[[6],[[7],[3,'computedDescription']],[3,'length']],[1,1]])
Z([1,true])
Z([[7],[3,'computedDescription']])
Z([3,'*this'])
Z([[2,'!=='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[7],[3,'computedDescription']],[3,'length']]])
Z([[7],[3,'validEndTime']])
Z([[7],[3,'showTimeData']])
Z([[6],[[7],[3,'timeDate']],[3,'days']])
Z([3,'handleCountDownChange'])
Z([3,'coupon-description__countdown'])
Z([[7],[3,'format']])
Z([[7],[3,'time']])
Z(z[5])
Z([[7],[3,'description']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_59);return __WXML_GLOBAL__.ops_cached.$gwx12_59
}
function gz$gwx12_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_60)return __WXML_GLOBAL__.ops_cached.$gwx12_60
__WXML_GLOBAL__.ops_cached.$gwx12_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_60);return __WXML_GLOBAL__.ops_cached.$gwx12_60
}
function gz$gwx12_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_61)return __WXML_GLOBAL__.ops_cached.$gwx12_61
__WXML_GLOBAL__.ops_cached.$gwx12_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-discountbox'])
Z([3,'coupon-discountbox__section'])
Z([3,'A1'])
Z([[7],[3,'autoFormatValue']])
Z([[7],[3,'autoWidth']])
Z([3,'coupon-discountbox__slot-default'])
Z([[7],[3,'disabled']])
Z([[7],[3,'maxWidth']])
Z([[7],[3,'prefix']])
Z([[7],[3,'themeClass']])
Z([[7],[3,'unavailable']])
Z([[7],[3,'unit']])
Z([[7],[3,'value']])
Z(z[1])
Z([3,'A2'])
Z(z[5])
Z([[7],[3,'description']])
Z(z[6])
Z([1,true])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx12_61);return __WXML_GLOBAL__.ops_cached.$gwx12_61
}
function gz$gwx12_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_62)return __WXML_GLOBAL__.ops_cached.$gwx12_62
__WXML_GLOBAL__.ops_cached.$gwx12_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'collapse']])
Z([3,'custom-coupon-box-action-class'])
Z([3,'custom-coupon-box-class'])
Z([[7],[3,'disabled']])
Z([[7],[3,'displayType']])
Z([[7],[3,'themeClass']])
Z([[7],[3,'unavailable']])
Z([3,'A'])
Z([[7],[3,'autoFormatValue']])
Z([[6],[[7],[3,'coupon']],[3,'threshold']])
Z(z[3])
Z([[7],[3,'discountPrefix']])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'coupon']],[3,'unit']])
Z([[6],[[7],[3,'coupon']],[3,'value']])
Z([3,'36px'])
Z([3,'topLeft'])
Z(z[5])
Z([[7],[3,'topLeftIcon']])
Z([[2,'!'],[[2,'!'],[[7],[3,'topLeftIcon']]]])
Z(z[16])
Z([[6],[[7],[3,'coupon']],[3,'name']])
Z([[6],[[7],[3,'coupon']],[3,'validTime']])
Z(z[3])
Z([[7],[3,'couponNameSuffix']])
Z([3,'C'])
Z([3,'max-width: 100%;'])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'coupon']],[3,'validEndTime']])
Z([[6],[[7],[3,'coupon']],[3,'validStartTime']])
Z([[2,'!'],[[7],[3,'hideBtnWrap']]])
Z([3,'B'])
Z([3,'width: 100%;'])
Z([[7],[3,'isCheckbox']])
Z([3,'handleCheckboxChange'])
Z(z[3])
Z(z[5])
Z(z[6])
Z([[7],[3,'checkboxValue']])
Z([3,'checkbox'])
Z([[6],[[7],[3,'coupon']],[3,'status']])
Z(z[42])
Z([1,true])
Z([3,'handleBtnClick'])
Z([[7],[3,'btnText']])
Z([[7],[3,'btnType']])
Z(z[3])
Z([[7],[3,'btnIcon']])
Z(z[5])
Z(z[6])
Z([3,'btnPrefix'])
Z([3,'prefix'])
Z([3,'btnSuffix'])
Z([3,'suffix'])
Z(z[5])
Z([[7],[3,'getBRUrl']])
Z([[7],[3,'showCheckIn']])
Z([3,'couponExtra'])
Z([3,'D'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_62);return __WXML_GLOBAL__.ops_cached.$gwx12_62
}
function gz$gwx12_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_63)return __WXML_GLOBAL__.ops_cached.$gwx12_63
__WXML_GLOBAL__.ops_cached.$gwx12_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'containerStyle']])
Z([[2,'||'],[[2,'!=='],[[7],[3,'authorizeScene']],[1,'']],[[2,'!=='],[[7],[3,'authTypeList']],[[4],[[5]]]]])
Z([[7],[3,'authTypeList']])
Z([3,'buttonClick'])
Z([3,'auth-btn'])
Z([[7],[3,'authorizeScene']])
Z([3,'guide-button'])
Z([1,true])
Z(z[3])
Z(z[6])
Z([3,'popup-content'])
Z([[7],[3,'customStyle']])
Z(z[7])
Z([[7],[3,'showPop']])
Z([[2,'!'],[[7],[3,'hasPopupSlot']]])
Z(z[7])
Z([3,'popup-container'])
Z([3,'onCancel'])
Z([3,'popup-button'])
Z(z[14])
Z([3,'popup-button-cancel'])
Z([3,'default'])
Z(z[7])
Z(z[20])
Z([[4],[[5],[1,'mobile']]])
Z([3,'onConfirm'])
Z([3,'user-authorize'])
Z(z[14])
Z([3,'popup-button-main'])
Z(z[21])
Z(z[7])
Z(z[28])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_63);return __WXML_GLOBAL__.ops_cached.$gwx12_63
}
function gz$gwx12_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_64)return __WXML_GLOBAL__.ops_cached.$gwx12_64
__WXML_GLOBAL__.ops_cached.$gwx12_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_64);return __WXML_GLOBAL__.ops_cached.$gwx12_64
}
function gz$gwx12_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_65)return __WXML_GLOBAL__.ops_cached.$gwx12_65
__WXML_GLOBAL__.ops_cached.$gwx12_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-item__content'])
Z([[6],[[7],[3,'goods']],[3,'desc']])
Z([3,'handleSkuBtnTap'])
Z([3,'goods-item__desc'])
Z([3,'sku-arrow'])
Z([3,'#DCDCDC'])
Z([3,'arrow-down'])
Z([3,'14px'])
Z([[7],[3,'isMatchPackage']])
Z([3,'general'])
Z([3,'goods-item__price'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_65);return __WXML_GLOBAL__.ops_cached.$gwx12_65
}
function gz$gwx12_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_66)return __WXML_GLOBAL__.ops_cached.$gwx12_66
__WXML_GLOBAL__.ops_cached.$gwx12_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'general'])
Z([3,'package-sku-price'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_66);return __WXML_GLOBAL__.ops_cached.$gwx12_66
}
function gz$gwx12_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_67)return __WXML_GLOBAL__.ops_cached.$gwx12_67
__WXML_GLOBAL__.ops_cached.$gwx12_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'submit-bar van-hairline--top '],[[7],[3,'themeClass']],[3,' submit-bar-class']])
Z([3,'price-section'])
Z([[7],[3,'showSave']])
Z([3,'general'])
Z([3,'package-price'])
Z([1,true])
Z(z[3])
Z(z[4])
Z([3,'goPay'])
Z([3,'btn-class'])
Z([3,'click_buy_now'])
Z(z[3])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isStart']]],[1,'submit-bar-view--disable'],[1,'']])
Z([3,'submit-bar__btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_67);return __WXML_GLOBAL__.ops_cached.$gwx12_67
}
function gz$gwx12_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_68)return __WXML_GLOBAL__.ops_cached.$gwx12_68
__WXML_GLOBAL__.ops_cached.$gwx12_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[2,'?:'],[[7],[3,'activityEnd']],[1,'discount-packages__activity-end'],[1,'']],[3,' page-'],[[7],[3,'deviceType']]])
Z([1,true])
Z([[7],[3,'activityEnd']])
Z([[2,'?:'],[[7],[3,'activityEnd']],[1,'rgba(0 ,0, 0, .8)'],[1,'#f9f9f9']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'activityEnd']]]])
Z([3,'key'])
Z([[7],[3,'packages']])
Z([[7],[3,'key']])
Z([3,'onCheckedListChange'])
Z([[7],[3,'checkedList']])
Z([[7],[3,'mainGoods']])
Z([3,'goods-list main-goods'])
Z([3,'handleShowSku'])
Z(z[10])
Z([[2,'-'],[1,1]])
Z([[7],[3,'isMatchPackage']])
Z([1,0])
Z([3,'title'])
Z([[7],[3,'themeClass']])
Z([[2,'>'],[[6],[[7],[3,'packages']],[3,'length']],[1,1]])
Z([3,'togglePackage'])
Z([[7],[3,'item']])
Z([3,'package-title'])
Z([3,'package-value'])
Z([3,'packageNoop'])
Z([a,[3,'checkboxes-'],[[6],[[6],[[7],[3,'item']],[3,'activity']],[3,'idAlias']]])
Z(z[21])
Z(z[25][2])
Z([3,'icon'])
Z(z[1])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([3,'goods'])
Z([[6],[[7],[3,'item']],[3,'goodsList']])
Z([[6],[[7],[3,'goods']],[3,'id']])
Z([3,'toggleGoods'])
Z([3,'goods-list'])
Z([[6],[[7],[3,'item']],[3,'activity']])
Z([[7],[3,'goods']])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'activity']],[3,'type']],[1,1]])
Z([3,'noop'])
Z([a,z[25][1],z[33],[3,' goods-checkbox']])
Z(z[36])
Z(z[37])
Z(z[38])
Z([[2,'!'],[[6],[[7],[3,'goods']],[3,'totalStock']]])
Z(z[33])
Z(z[28])
Z([[6],[[7],[3,'goods']],[3,'totalStock']])
Z([[6],[[7],[3,'goods']],[3,'checked']])
Z(z[12])
Z(z[37])
Z(z[38])
Z(z[15])
Z(z[7])
Z(z[17])
Z(z[18])
Z([3,'goPay'])
Z(z[15])
Z([[7],[3,'isStart']])
Z([[7],[3,'packagePrice']])
Z([[7],[3,'payGoodsList']])
Z([3,'submit-bar-wrapper'])
Z(z[18])
Z(z[2])
Z([[4],[[5],[[4],[[5],[[5],[1,'share']],[1,'tuwenPoster']]]]])
Z([1,false])
Z([[7],[3,'showSku']])
Z([3,'handlePickSkuFinish'])
Z([3,'handleCloseSku'])
Z([3,'onSkuSelected'])
Z([3,'确定'])
Z([[7],[3,'skuExtraData']])
Z([3,'d'])
Z([[6],[[7],[3,'skuData']],[3,'goods']])
Z(z[1])
Z([[6],[[6],[[7],[3,'skuData']],[3,'sku']],[3,'quota']])
Z([[6],[[6],[[7],[3,'skuData']],[3,'sku']],[3,'quota_used']])
Z(z[67])
Z(z[66])
Z([[6],[[7],[3,'skuData']],[3,'sku']])
Z(z[18])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_68);return __WXML_GLOBAL__.ops_cached.$gwx12_68
}
function gz$gwx12_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_69)return __WXML_GLOBAL__.ops_cached.$gwx12_69
__WXML_GLOBAL__.ops_cached.$gwx12_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_69);return __WXML_GLOBAL__.ops_cached.$gwx12_69
}
function gz$gwx12_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_70)return __WXML_GLOBAL__.ops_cached.$gwx12_70
__WXML_GLOBAL__.ops_cached.$gwx12_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isFetching']]])
Z([[2,'!'],[[7],[3,'totalPrice']]])
Z([3,'gift-cart__container'])
Z([3,'gift-cart__body'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'goodsList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'invalidGoodsList']],[3,'length']]]])
Z([1,true])
Z([[6],[[7],[3,'goodsList']],[3,'length']])
Z([3,'gift-cart__goods-list'])
Z([[7],[3,'goodsList']])
Z([[7],[3,'index']])
Z([[2,'||'],[[7],[3,'showAllCartGoods']],[[2,'<'],[[7],[3,'index']],[1,3]]])
Z([3,'handleGoodsChange'])
Z(z[9])
Z([[7],[3,'item']])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'showAllCartGoods']]],[[2,'>'],[[6],[[7],[3,'goodsList']],[3,'length']],[1,3]]],[[2,'==='],[[2,'+'],[[7],[3,'index']],[1,1]],[1,3]],[[2,'==='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[7],[3,'goodsList']],[3,'length']]]])
Z([3,'gift-cart__view-all van-font-12'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'goodsList']],[3,'length']],[1,3]],[[2,'!'],[[7],[3,'showAllCartGoods']]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'goodsList']],[3,'length']],[1,3]],[[7],[3,'showAllCartGoods']]])
Z([[6],[[7],[3,'invalidGoodsList']],[3,'length']])
Z([[7],[3,'invalidGoodsList']])
Z(z[9])
Z(z[11])
Z(z[9])
Z(z[13])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx12_70);return __WXML_GLOBAL__.ops_cached.$gwx12_70
}
function gz$gwx12_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_71)return __WXML_GLOBAL__.ops_cached.$gwx12_71
__WXML_GLOBAL__.ops_cached.$gwx12_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_71);return __WXML_GLOBAL__.ops_cached.$gwx12_71
}
function gz$gwx12_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_72)return __WXML_GLOBAL__.ops_cached.$gwx12_72
__WXML_GLOBAL__.ops_cached.$gwx12_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'goodsItem']],[3,'invalid']]])
Z([3,'handleStepperChange'])
Z([[6],[[7],[3,'goodsItem']],[3,'maxNum']])
Z([3,'0'])
Z([[6],[[7],[3,'goodsItem']],[3,'num']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_72);return __WXML_GLOBAL__.ops_cached.$gwx12_72
}
function gz$gwx12_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_73)return __WXML_GLOBAL__.ops_cached.$gwx12_73
__WXML_GLOBAL__.ops_cached.$gwx12_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_73);return __WXML_GLOBAL__.ops_cached.$gwx12_73
}
function gz$gwx12_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_74)return __WXML_GLOBAL__.ops_cached.$gwx12_74
__WXML_GLOBAL__.ops_cached.$gwx12_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'order-cell '],[[2,'?:'],[[7],[3,'isFirstCell']],[1,'first-cell'],[1,'']]])
Z([3,'doCellClick'])
Z([[7],[3,'displayedItems']])
Z([[7],[3,'index']])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[7],[3,'mode']],[1,'donate']],[[6],[[7],[3,'item']],[3,'num']]],[1,'']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'thumb']])
Z([3,'thumb-class'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[2,'&&'],[[7],[3,'action']],[[6],[[7],[3,'item']],[3,'status']]])
Z([[7],[3,'status']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,1]],[[2,'!'],[[7],[3,'showAllItems']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_74);return __WXML_GLOBAL__.ops_cached.$gwx12_74
}
function gz$gwx12_75(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_75)return __WXML_GLOBAL__.ops_cached.$gwx12_75
__WXML_GLOBAL__.ops_cached.$gwx12_75=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'gift-list'])
Z([[7],[3,'selectedId']])
Z([3,'handleTabsClick'])
Z([3,'fixed-tabs'])
Z([[7],[3,'tabList']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'loadOrderList'])
Z([3,'handleTabChange'])
Z([3,'50'])
Z(z[0])
Z([3,'height: 100vh;'])
Z([[2,'==='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]])
Z([3,'暂无数据'])
Z(z[0])
Z([[7],[3,'orderList']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'actionDesc']])
Z([[6],[[7],[3,'item']],[3,'actionType']])
Z([3,'onOrderClick'])
Z([3,'doAction'])
Z([[6],[[7],[3,'item']],[3,'alias']])
Z([[6],[[7],[3,'item']],[3,'itemList']])
Z([[6],[[7],[3,'item']],[3,'mode']])
Z([[6],[[7],[3,'item']],[3,'statusDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_75);return __WXML_GLOBAL__.ops_cached.$gwx12_75
}
function gz$gwx12_76(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_76)return __WXML_GLOBAL__.ops_cached.$gwx12_76
__WXML_GLOBAL__.ops_cached.$gwx12_76=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isFetching']]])
Z([3,'gift-goods'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_76);return __WXML_GLOBAL__.ops_cached.$gwx12_76
}
function gz$gwx12_77(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_77)return __WXML_GLOBAL__.ops_cached.$gwx12_77
__WXML_GLOBAL__.ops_cached.$gwx12_77=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isFetching']]])
Z([1,true])
Z([3,'#444'])
Z([3,'open-gift'])
Z([[2,'==='],[[7],[3,'gameType']],[1,2]])
Z([3,'open-gift__desc van-font-14 van-c-black'])
Z([[2,'==='],[[7],[3,'gameType']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'gameType']],[1,2]],[[2,'!'],[[7],[3,'lotteryEnd']]]],[[6],[[7],[3,'countdown']],[3,'second']]])
Z([3,'ump-gift'])
Z([[2,'||'],[[7],[3,'presenterHaveTaken']],[[7],[3,'lotteryEnd']]])
Z(z[1])
Z([[4],[[5],[[5],[1,'mobile']],[1,'nicknameAndAvatar']]])
Z([3,'handleTakeGiftClick'])
Z([[7],[3,'isPresenter']])
Z([3,'account-wx-login'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_77);return __WXML_GLOBAL__.ops_cached.$gwx12_77
}
function gz$gwx12_78(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_78)return __WXML_GLOBAL__.ops_cached.$gwx12_78
__WXML_GLOBAL__.ops_cached.$gwx12_78=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-class'])
Z([[2,'&&'],[[7],[3,'isButtonGroup']],[[7],[3,'giftOrderNo']]])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'onGetUserInfo'])
Z([3,'handleRepresentTap'])
Z([3,'receive-btn receive-btn--left'])
Z([1,true])
Z([[2,'!'],[[7],[3,'isButtonGroup']]])
Z(z[2])
Z(z[3])
Z([3,'handleWholeBtnTap'])
Z([3,'receive-btn receive-btn--whole'])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx12_78);return __WXML_GLOBAL__.ops_cached.$gwx12_78
}
function gz$gwx12_79(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_79)return __WXML_GLOBAL__.ops_cached.$gwx12_79
__WXML_GLOBAL__.ops_cached.$gwx12_79=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'currentAddress']],[3,'tel']])
Z([3,'order-address__wrapper'])
Z([[6],[[7],[3,'logistics']],[3,'title']])
Z([3,'logistics'])
Z([3,'location-o'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_79);return __WXML_GLOBAL__.ops_cached.$gwx12_79
}
function gz$gwx12_80(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_80)return __WXML_GLOBAL__.ops_cached.$gwx12_80
__WXML_GLOBAL__.ops_cached.$gwx12_80=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_80);return __WXML_GLOBAL__.ops_cached.$gwx12_80
}
function gz$gwx12_81(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_81)return __WXML_GLOBAL__.ops_cached.$gwx12_81
__WXML_GLOBAL__.ops_cached.$gwx12_81=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'lotteryInfo']],[3,'userStatus']],[1,'ENGAGE']])
Z([[2,'==='],[[6],[[7],[3,'lotteryInfo']],[3,'userStatus']],[1,'GET']])
Z([[2,'==='],[[6],[[7],[3,'lotteryInfo']],[3,'userStatus']],[1,'FAIL']])
Z([[2,'==='],[[6],[[7],[3,'lotteryInfo']],[3,'userStatus']],[1,'MISSED']])
Z([[2,'==='],[[6],[[7],[3,'lotteryInfo']],[3,'userStatus']],[1,'OPENING']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_81);return __WXML_GLOBAL__.ops_cached.$gwx12_81
}
function gz$gwx12_82(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_82)return __WXML_GLOBAL__.ops_cached.$gwx12_82
__WXML_GLOBAL__.ops_cached.$gwx12_82=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'presenterView']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_82);return __WXML_GLOBAL__.ops_cached.$gwx12_82
}
function gz$gwx12_83(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_83)return __WXML_GLOBAL__.ops_cached.$gwx12_83
__WXML_GLOBAL__.ops_cached.$gwx12_83=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'receiverList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_83);return __WXML_GLOBAL__.ops_cached.$gwx12_83
}
function gz$gwx12_84(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_84)return __WXML_GLOBAL__.ops_cached.$gwx12_84
__WXML_GLOBAL__.ops_cached.$gwx12_84=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isFetching']]])
Z([3,'gift-share'])
Z([1,true])
Z([3,'gift-share__body'])
Z([[2,'?:'],[[7],[3,'presenterView']],[1,''],[1,'padding-bottom: 15px;']])
Z([3,'ump-gift'])
Z([[7],[3,'giftId']])
Z([[7],[3,'message']])
Z([[7],[3,'presenterView']])
Z([3,'handlePickGiftClick'])
Z([[7],[3,'goodsInfo']])
Z(z[8])
Z([[2,'==='],[[7],[3,'gameType']],[1,2]])
Z(z[5])
Z([3,'onGetUserInfo'])
Z(z[9])
Z([3,'handleShareClick'])
Z([3,'gift-share__btn'])
Z([[7],[3,'finallyTaken']])
Z([[7],[3,'gameType']])
Z([[7],[3,'isPresenter']])
Z([[6],[[7],[3,'lotteryInfo']],[3,'isEnd']])
Z([[7],[3,'outDated']])
Z(z[8])
Z([[7],[3,'useUp']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'gameType']],[1,2]],[[2,'!'],[[7],[3,'presenterView']]]])
Z([[7],[3,'lotteryInfo']])
Z([[7],[3,'showFillAddressTips']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'presenterView']]],[[2,'||'],[[2,'!'],[[7],[3,'engage']]],[[7],[3,'outDated']]]])
Z(z[19])
Z([[7],[3,'giftNum']])
Z([[7],[3,'givenNum']])
Z(z[26])
Z([[7],[3,'receiverList']])
Z([[2,'?:'],[[7],[3,'presenterView']],[1,''],[1,'user-list--margin']])
Z([[2,'!'],[[7],[3,'presenterView']]])
Z([[7],[3,'currentAddress']])
Z([[7],[3,'logistics']])
Z(z[5])
Z(z[35])
Z([3,'handleEditAddressClick'])
Z(z[14])
Z(z[9])
Z([3,'handleRepresent'])
Z([[2,'?:'],[[7],[3,'finallyTaken']],[1,'gift-share__receive-btn-group--padding'],[1,'gift-share__receive-btn-group']])
Z(z[18])
Z(z[19])
Z([[7],[3,'giftOrderNo']])
Z(z[20])
Z(z[22])
Z(z[8])
Z(z[24])
Z([[7],[3,'actions']])
Z([3,'closeActionSheet'])
Z(z[53])
Z([3,'handleActionClick'])
Z([3,'取消'])
Z(z[2])
Z([[7],[3,'showActionSheet']])
Z([3,'van-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_84);return __WXML_GLOBAL__.ops_cached.$gwx12_84
}
function gz$gwx12_85(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_85)return __WXML_GLOBAL__.ops_cached.$gwx12_85
__WXML_GLOBAL__.ops_cached.$gwx12_85=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#e0493f'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_85);return __WXML_GLOBAL__.ops_cached.$gwx12_85
}
function gz$gwx12_86(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_86)return __WXML_GLOBAL__.ops_cached.$gwx12_86
__WXML_GLOBAL__.ops_cached.$gwx12_86=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_86);return __WXML_GLOBAL__.ops_cached.$gwx12_86
}
function gz$gwx12_87(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_87)return __WXML_GLOBAL__.ops_cached.$gwx12_87
__WXML_GLOBAL__.ops_cached.$gwx12_87=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMessage'])
Z([[7],[3,'pageUrl']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_87);return __WXML_GLOBAL__.ops_cached.$gwx12_87
}
function gz$gwx12_88(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_88)return __WXML_GLOBAL__.ops_cached.$gwx12_88
__WXML_GLOBAL__.ops_cached.$gwx12_88=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'activity-card '],[[2,'?:'],[[7],[3,'isActionSuccess']],[1,''],[1,'fail-status']]])
Z([[7],[3,'stampCopywriting']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_88);return __WXML_GLOBAL__.ops_cached.$gwx12_88
}
function gz$gwx12_89(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_89)return __WXML_GLOBAL__.ops_cached.$gwx12_89
__WXML_GLOBAL__.ops_cached.$gwx12_89=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeCouponPop'])
Z([3,'coupon-pop'])
Z([[7],[3,'showCouponPop']])
Z(z[0])
Z([3,'coupon-close'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_89);return __WXML_GLOBAL__.ops_cached.$gwx12_89
}
function gz$gwx12_90(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_90)return __WXML_GLOBAL__.ops_cached.$gwx12_90
__WXML_GLOBAL__.ops_cached.$gwx12_90=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-header'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_90);return __WXML_GLOBAL__.ops_cached.$gwx12_90
}
function gz$gwx12_91(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_91)return __WXML_GLOBAL__.ops_cached.$gwx12_91
__WXML_GLOBAL__.ops_cached.$gwx12_91=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'fetchRecordFail']]])
Z([3,'activity-records'])
Z([[7],[3,'fetchRecordIng']])
Z([3,'loading'])
Z([3,'24px'])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'bargainRecords']],[3,'length']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_91);return __WXML_GLOBAL__.ops_cached.$gwx12_91
}
function gz$gwx12_92(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_92)return __WXML_GLOBAL__.ops_cached.$gwx12_92
__WXML_GLOBAL__.ops_cached.$gwx12_92=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isActionSuccess']])
Z([3,'button'])
Z([[7],[3,'actionBtnGroup']])
Z([[6],[[7],[3,'button']],[3,'content']])
Z([a,[[6],[[7],[3,'button']],[3,'class']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,1]],[1,'margin-patch'],[1,'']]])
Z([3,'help_cut'])
Z([[6],[[7],[3,'button']],[3,'isAuthorizeRequired']])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'onHelpCut'])
Z([3,'bargain-userinfo'])
Z([1,true])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx12_92);return __WXML_GLOBAL__.ops_cached.$gwx12_92
}
function gz$gwx12_93(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_93)return __WXML_GLOBAL__.ops_cached.$gwx12_93
__WXML_GLOBAL__.ops_cached.$gwx12_93=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeRules'])
Z([3,'rules-popup'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'rulesVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_93);return __WXML_GLOBAL__.ops_cached.$gwx12_93
}
function gz$gwx12_94(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_94)return __WXML_GLOBAL__.ops_cached.$gwx12_94
__WXML_GLOBAL__.ops_cached.$gwx12_94=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'helpCutUser'])
Z([[7],[3,'helpcutRecords']])
Z([3,'index'])
Z([[2,'||'],[[6],[[7],[3,'helpCutUser']],[3,'showEnter']],[[6],[[7],[3,'helpCutUser']],[3,'showLeave']]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_94);return __WXML_GLOBAL__.ops_cached.$gwx12_94
}
function gz$gwx12_95(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_95)return __WXML_GLOBAL__.ops_cached.$gwx12_95
__WXML_GLOBAL__.ops_cached.$gwx12_95=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_95);return __WXML_GLOBAL__.ops_cached.$gwx12_95
}
function gz$gwx12_96(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_96)return __WXML_GLOBAL__.ops_cached.$gwx12_96
__WXML_GLOBAL__.ops_cached.$gwx12_96=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z(z[0])
Z([3,'block-frameless'])
Z([3,'background-color: var(--overlay-background-color,rgba(0,0,0,0.8))'])
Z([[7],[3,'show']])
Z([[7],[3,'firstCut']])
Z([[7],[3,'options']])
Z(z[5])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx12_96);return __WXML_GLOBAL__.ops_cached.$gwx12_96
}
function gz$gwx12_97(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_97)return __WXML_GLOBAL__.ops_cached.$gwx12_97
__WXML_GLOBAL__.ops_cached.$gwx12_97=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-header'])
Z([[2,'!=='],[[7],[3,'activityStatus']],[1,15]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_97);return __WXML_GLOBAL__.ops_cached.$gwx12_97
}
function gz$gwx12_98(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_98)return __WXML_GLOBAL__.ops_cached.$gwx12_98
__WXML_GLOBAL__.ops_cached.$gwx12_98=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isNewHelpCut']])
Z([3,'onCancel'])
Z(z[1])
Z([3,'onSelect'])
Z([3,'取消'])
Z([[7],[3,'actions']])
Z([[7],[3,'showActionSheet']])
Z([3,'invite-pop'])
Z([[7],[3,'showPoster']])
Z([3,'onClose'])
Z([3,'invite-pop-close'])
Z([3,'close'])
Z([3,'close-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_98);return __WXML_GLOBAL__.ops_cached.$gwx12_98
}
function gz$gwx12_99(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_99)return __WXML_GLOBAL__.ops_cached.$gwx12_99
__WXML_GLOBAL__.ops_cached.$gwx12_99=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'popupOptions']],[3,'type']],[1,'initPopup']])
Z([3,'block-frameless helpcut-simple-popup'])
Z([3,'background-color: transparent;'])
Z([3,'background-color: rgba(0, 0, 0, .8);'])
Z([3,'z-index: 16;'])
Z([1,true])
Z([3,'popup-frameless'])
Z([3,'solt'])
Z([[6],[[7],[3,'popupOptions']],[3,'showInitTitle']])
Z([[6],[[7],[3,'popupOptions']],[3,'showInitGoods']])
Z([[6],[[7],[3,'popupOptions']],[3,'showInitBtn']])
Z([[4],[[5],[[5],[1,'mobile']],[1,'nicknameAndAvatar']]])
Z([3,'toInit'])
Z([3,'frameless-btn a-breath'])
Z(z[5])
Z([3,'clickFramelessOverlay'])
Z([3,'block-frameless'])
Z(z[5])
Z([3,'background-color: var(--overlay-background-color,rgba(0,0,0,0.8))'])
Z(z[5])
Z([[7],[3,'framelessShow']])
Z(z[6])
Z([[2,'||'],[[6],[[7],[3,'helpPopupOptions']],[3,'hasTitle']],[[6],[[7],[3,'popupOptions']],[3,'hasTitle']]])
Z([[6],[[7],[3,'helpPopupOptions']],[3,'showHelpcutRecommend']])
Z([[2,'&&'],[[6],[[7],[3,'popupOptions']],[3,'showRedPacket']],[[2,'!'],[[7],[3,'showRedDetail']]]])
Z(z[24])
Z([[2,'&&'],[[7],[3,'showRedDetail']],[[2,'!'],[[7],[3,'showRedPacket']]]])
Z([[6],[[7],[3,'helpPopupOptions']],[3,'hasCoupon']])
Z([3,'coupon'])
Z([[7],[3,'couponGoodsList']])
Z(z[5])
Z([3,'购买以下商品可用'])
Z(z[27])
Z(z[23])
Z(z[23])
Z([3,'shop'])
Z([3,'entrance'])
Z([3,'extrabtn-icon'])
Z([3,'arrow'])
Z([3,'14px'])
Z([3,'onClose'])
Z(z[5])
Z([3,'block-frame'])
Z(z[5])
Z([[7],[3,'show']])
Z([[6],[[7],[3,'popupOptions']],[3,'needGoodsImg']])
Z([[6],[[7],[3,'popupOptions']],[3,'status']])
Z([[6],[[7],[3,'helpPopupOptions']],[3,'title']])
Z([[6],[[7],[3,'popupOptions']],[3,'tip']])
Z([[6],[[7],[3,'popupOptions']],[3,'needProcess']])
Z([[2,'||'],[[6],[[7],[3,'helpPopupOptions']],[3,'showRecommend']],[[6],[[7],[3,'popupOptions']],[3,'showRecommendTop']]])
Z([[7],[3,'recommendGoodsThree']])
Z(z[5])
Z([[6],[[7],[3,'popupOptions']],[3,'btn']])
Z([[6],[[7],[3,'popupOptions']],[3,'viceBtn']])
Z([[6],[[7],[3,'helpPopupOptions']],[3,'viceBtn']])
Z([[6],[[7],[3,'popupOptions']],[3,'showRecommendBottom']])
Z(z[51])
Z(z[5])
Z([[2,'&&'],[[6],[[7],[3,'popupOptions']],[3,'extraBtn']],[[6],[[6],[[7],[3,'popupOptions']],[3,'extraBtn']],[3,'need']]])
Z([[6],[[6],[[7],[3,'popupOptions']],[3,'extraBtn']],[3,'event']])
Z([3,'extrabtn'])
Z(z[37])
Z(z[38])
Z(z[39])
})(__WXML_GLOBAL__.ops_cached.$gwx12_99);return __WXML_GLOBAL__.ops_cached.$gwx12_99
}
function gz$gwx12_100(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_100)return __WXML_GLOBAL__.ops_cached.$gwx12_100
__WXML_GLOBAL__.ops_cached.$gwx12_100=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'newBargainRecords']],[3,'records']],[[2,'>'],[[6],[[6],[[7],[3,'newBargainRecords']],[3,'records']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'newBargainRecords']],[3,'records']],[3,'length']],[1,3]])
Z([3,'toggleCollapse'])
Z([3,'show-all-button'])
Z([[2,'?:'],[[7],[3,'isCollapse']],[1,'arrow-down'],[1,'arrow-up']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_100);return __WXML_GLOBAL__.ops_cached.$gwx12_100
}
function gz$gwx12_101(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_101)return __WXML_GLOBAL__.ops_cached.$gwx12_101
__WXML_GLOBAL__.ops_cached.$gwx12_101=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-status'])
Z([a,[3,'padding-top: '],[[2,'?:'],[[6],[[7],[3,'newActionExtra']],[3,'needCutDown']],[1,'46'],[1,'24']],[3,'px']])
Z([[6],[[7],[3,'newActionExtra']],[3,'needCutDown']])
Z([[6],[[7],[3,'newActionTip']],[3,'status']])
Z([[6],[[7],[3,'newActionTip']],[3,'tip']])
Z([[6],[[7],[3,'newActionExtra']],[3,'needProcess']])
Z([[6],[[7],[3,'newActionExtra']],[3,'showRecommend']])
Z([[7],[3,'recommendGoodsThree']])
Z([1,true])
Z(z[8])
Z([[7],[3,'newActionBtn']])
Z([[6],[[7],[3,'newActionExtra']],[3,'needStartBtn']])
Z([[6],[[7],[3,'newActionExtra']],[3,'needCurrentBuy']])
Z([3,'handleCurrentBuy'])
Z([3,'restart-button'])
Z([3,'restart-button-icon'])
Z([3,'arrow'])
Z([3,'14px'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_101);return __WXML_GLOBAL__.ops_cached.$gwx12_101
}
function gz$gwx12_102(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_102)return __WXML_GLOBAL__.ops_cached.$gwx12_102
__WXML_GLOBAL__.ops_cached.$gwx12_102=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeCutPop'])
Z([3,'cut-success-pop'])
Z([[7],[3,'showCutSuccess']])
Z(z[0])
Z([3,'cut-close'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_102);return __WXML_GLOBAL__.ops_cached.$gwx12_102
}
function gz$gwx12_103(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_103)return __WXML_GLOBAL__.ops_cached.$gwx12_103
__WXML_GLOBAL__.ops_cached.$gwx12_103=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_103);return __WXML_GLOBAL__.ops_cached.$gwx12_103
}
function gz$gwx12_104(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_104)return __WXML_GLOBAL__.ops_cached.$gwx12_104
__WXML_GLOBAL__.ops_cached.$gwx12_104=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'actions']])
Z([3,'onCancel'])
Z(z[1])
Z([3,'onSelect'])
Z([3,'取消'])
Z([[7],[3,'showActionSheet']])
Z([3,'invite-pop'])
Z([[7],[3,'showPoster']])
Z([3,'onClose'])
Z([3,'invite-pop-close'])
Z([3,'close'])
Z([3,'close-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_104);return __WXML_GLOBAL__.ops_cached.$gwx12_104
}
function gz$gwx12_105(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_105)return __WXML_GLOBAL__.ops_cached.$gwx12_105
__WXML_GLOBAL__.ops_cached.$gwx12_105=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'behavior-verify'])
Z([[7],[3,'sponsorFetched']])
Z([[2,'?:'],[[7],[3,'isNewHelpCut']],[1,'helpcut'],[1,'bargain-purchase']])
Z([[7],[3,'isNewHelpCut']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'!'],[[7],[3,'needFollow']]]],[[7],[3,'hasAuthorized']]])
Z([[7],[3,'isCreator']])
Z([a,[3,'goodsBg '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'recommendGoods']],[3,'length']],[1,0]],[1,''],[1,'demote-goodsBg']]])
Z([[7],[3,'recommendGoods']])
Z([[6],[[7],[3,'bargainDetail']],[3,'showFirstCut']])
Z([[6],[[7],[3,'newActionExtra']],[3,'needPopup']])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[8])
Z([[2,'!'],[[7],[3,'isNewHelpCut']]])
Z(z[15])
Z([3,'togglePopupShow'])
Z([3,'成为粉丝'])
Z([[7],[3,'followExtraData']])
Z([[7],[3,'showFollowPopup']])
Z([3,'成为店铺粉丝才能为我助力'])
Z([3,'handleBuy'])
Z([3,'handleSkuClose'])
Z([3,'立即下单'])
Z([[6],[[7],[3,'skuInfo']],[3,'extraData']])
Z([3,'i'])
Z([[6],[[7],[3,'skuInfo']],[3,'goodsDetail']])
Z(z[0])
Z([1,false])
Z([[7],[3,'showSkuModal']])
Z(z[29])
Z([[6],[[7],[3,'skuInfo']],[3,'sku']])
Z([[7],[3,'themeClass']])
Z(z[4])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_105);return __WXML_GLOBAL__.ops_cached.$gwx12_105
}
function gz$gwx12_106(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_106)return __WXML_GLOBAL__.ops_cached.$gwx12_106
__WXML_GLOBAL__.ops_cached.$gwx12_106=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onWebviewLoad'])
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_106);return __WXML_GLOBAL__.ops_cached.$gwx12_106
}
function gz$gwx12_107(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_107)return __WXML_GLOBAL__.ops_cached.$gwx12_107
__WXML_GLOBAL__.ops_cached.$gwx12_107=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_107);return __WXML_GLOBAL__.ops_cached.$gwx12_107
}
function gz$gwx12_108(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_108)return __WXML_GLOBAL__.ops_cached.$gwx12_108
__WXML_GLOBAL__.ops_cached.$gwx12_108=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_108);return __WXML_GLOBAL__.ops_cached.$gwx12_108
}
function gz$gwx12_109(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_109)return __WXML_GLOBAL__.ops_cached.$gwx12_109
__WXML_GLOBAL__.ops_cached.$gwx12_109=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'draw-notice'])
Z([3,'onChange'])
Z([3,'onFinish'])
Z([3,'time-section'])
Z([[7],[3,'remainTime']])
Z([1,true])
Z([[7],[3,'days']])
Z([[7],[3,'hasSubscribeAbility']])
Z([3,'#07c160'])
Z([3,'onInput'])
Z([[7],[3,'reminderIsOpen']])
Z([3,'notice-switch'])
Z([3,'#c8c9cc'])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_109);return __WXML_GLOBAL__.ops_cached.$gwx12_109
}
function gz$gwx12_110(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_110)return __WXML_GLOBAL__.ops_cached.$gwx12_110
__WXML_GLOBAL__.ops_cached.$gwx12_110=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-card'])
Z([3,'slider-wrap'])
Z([1,true])
Z([3,'onSlider'])
Z(z[2])
Z([3,'slider'])
Z([3,'linear'])
Z([1,3000])
Z([3,'prize'])
Z([[7],[3,'prizeList']])
Z([[7],[3,'index']])
Z([3,'clickPrize'])
Z(z[8])
Z([[7],[3,'prize']])
Z(z[10])
Z([[2,'==='],[[6],[[7],[3,'prize']],[3,'prizeType']],[1,1]])
Z([3,'prize-coupon__value'])
Z([[2,'==='],[[6],[[7],[3,'prize']],[3,'preferentialMode']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'prize']],[3,'preferentialMode']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'prize']],[3,'prizeType']],[1,10]])
Z([[2,'>'],[[6],[[7],[3,'prizeList']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'userDrawResultDTO']],[3,'codeNum']])
Z([[7],[3,'showTip']])
Z([[7],[3,'showLotteryIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_110);return __WXML_GLOBAL__.ops_cached.$gwx12_110
}
function gz$gwx12_111(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_111)return __WXML_GLOBAL__.ops_cached.$gwx12_111
__WXML_GLOBAL__.ops_cached.$gwx12_111=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_111);return __WXML_GLOBAL__.ops_cached.$gwx12_111
}
function gz$gwx12_112(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_112)return __WXML_GLOBAL__.ops_cached.$gwx12_112
__WXML_GLOBAL__.ops_cached.$gwx12_112=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn'])
Z([[7],[3,'actionBtns']])
Z([[6],[[7],[3,'btn']],[3,'type']])
Z([[2,'||'],[[6],[[7],[3,'btn']],[3,'authList']],[[4],[[5]]]])
Z([3,'handleBtnClick'])
Z([a,[3,'card-btn '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,1]],[1,'card-btn__bottom'],[1,'']],[3,' '],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'DISABLE']],[1,'card-btn__disable']],[3,' '],[[2,'?:'],[[6],[[7],[3,'btn']],[3,'subText']],[1,'card-btn__sub'],[1,'']],[3,' '],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'SHARE']],[1,'none-animation']]])
Z(z[2])
Z([[6],[[7],[3,'btn']],[3,'subText']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_112);return __WXML_GLOBAL__.ops_cached.$gwx12_112
}
function gz$gwx12_113(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_113)return __WXML_GLOBAL__.ops_cached.$gwx12_113
__WXML_GLOBAL__.ops_cached.$gwx12_113=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toggleLuckyCode'])
Z([3,'award-content'])
Z([[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,4]],[[2,'!'],[[6],[[7],[3,'userDrawResultDTO']],[3,'lotteryStatus']]]]])
Z(z[0])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'isOpenRank']],[[7],[3,'showBoard']]],[1,'lucky-code'],[1,'']])
Z([[7],[3,'showLuckCode']])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'isOpenRank']],[[7],[3,'showBoard']]],[1,'排行榜'],[1,'我的幸运码']])
Z([[2,'&&'],[[7],[3,'isOpenRank']],[[2,'!'],[[7],[3,'showBoard']]]])
Z([[2,'&&'],[[7],[3,'isOpenRank']],[[7],[3,'showBoard']]])
Z([3,'leader-board'])
Z([3,'toggleContent'])
Z([3,'leader-board__cell'])
Z([3,'cell-detail'])
Z([[7],[3,'avatar']])
Z([3,'幸运码数'])
Z([[7],[3,'nickName']])
Z([[6],[[7],[3,'userDrawResultDTO']],[3,'codeNum']])
Z([3,'arrow'])
Z(z[17])
Z([3,'getRankingList'])
Z([3,'leader-board__lists'])
Z([1,true])
Z([[7],[3,'leaderBoard']])
Z([[6],[[7],[3,'item']],[3,'userId']])
Z([3,'list-detail'])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'nickName']])
Z([[6],[[7],[3,'item']],[3,'weight']])
Z(z[21])
Z([3,'getCodeList'])
Z([3,'code-list'])
Z(z[21])
Z([3,'code'])
Z([[7],[3,'codeList']])
Z([3,'code.id'])
Z([3,'code-detail'])
Z([[6],[[7],[3,'code']],[3,'timeStr']])
Z([[6],[[7],[3,'code']],[3,'imgSrc']])
Z([[6],[[7],[3,'code']],[3,'title']])
Z([3,'code-detail__title'])
Z([[6],[[7],[3,'code']],[3,'code']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_113);return __WXML_GLOBAL__.ops_cached.$gwx12_113
}
function gz$gwx12_114(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_114)return __WXML_GLOBAL__.ops_cached.$gwx12_114
__WXML_GLOBAL__.ops_cached.$gwx12_114=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'pop-container custom-class'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z(z[0])
Z([3,'close-icon'])
Z([3,'cross'])
Z([3,'20'])
Z([[7],[3,'useHeaderSlot']])
Z([3,'header'])
Z(z[3])
Z([[7],[3,'showBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_114);return __WXML_GLOBAL__.ops_cached.$gwx12_114
}
function gz$gwx12_115(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_115)return __WXML_GLOBAL__.ops_cached.$gwx12_115
__WXML_GLOBAL__.ops_cached.$gwx12_115=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toggleRules'])
Z([[7],[3,'rulesVisible']])
Z([3,'活动规则'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_115);return __WXML_GLOBAL__.ops_cached.$gwx12_115
}
function gz$gwx12_116(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_116)return __WXML_GLOBAL__.ops_cached.$gwx12_116
__WXML_GLOBAL__.ops_cached.$gwx12_116=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'handleClick'])
Z([[2,'?:'],[[7],[3,'disabled']],[1,'#c8c9cc'],[1,'#f44']])
Z([3,'task-btn'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_116);return __WXML_GLOBAL__.ops_cached.$gwx12_116
}
function gz$gwx12_117(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_117)return __WXML_GLOBAL__.ops_cached.$gwx12_117
__WXML_GLOBAL__.ops_cached.$gwx12_117=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'carouseItem'])
Z([[7],[3,'carouseList']])
Z([[7],[3,'index']])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'carouseItem']],[3,'showEnter']],[[6],[[7],[3,'carouseItem']],[3,'showLeave']]],[[2,'==='],[[6],[[7],[3,'carouseList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_117);return __WXML_GLOBAL__.ops_cached.$gwx12_117
}
function gz$gwx12_118(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_118)return __WXML_GLOBAL__.ops_cached.$gwx12_118
__WXML_GLOBAL__.ops_cached.$gwx12_118=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_118);return __WXML_GLOBAL__.ops_cached.$gwx12_118
}
function gz$gwx12_119(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_119)return __WXML_GLOBAL__.ops_cached.$gwx12_119
__WXML_GLOBAL__.ops_cached.$gwx12_119=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'邀请好友抽奖，得更多幸运码'])
Z([[7],[3,'showBuy']])
Z([1,false])
Z([3,'goods'])
Z([[7],[3,'taskGoodsList']])
Z([[6],[[7],[3,'goods']],[3,'id']])
Z([[7],[3,'goods']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_119);return __WXML_GLOBAL__.ops_cached.$gwx12_119
}
function gz$gwx12_120(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_120)return __WXML_GLOBAL__.ops_cached.$gwx12_120
__WXML_GLOBAL__.ops_cached.$gwx12_120=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([[7],[3,'showFeature']])
Z([3,'feature'])
Z([[7],[3,'featureList']])
Z([[7],[3,'index']])
Z([3,'toFeature'])
Z([[2,'?:'],[[6],[[7],[3,'feature']],[3,'status']],[1,'已完成'],[1,'去看看']])
Z([[6],[[7],[3,'feature']],[3,'pageAlias']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'feature']],[3,'status']]]])
Z([[2,'?:'],[[6],[[7],[3,'feature']],[3,'status']],[[7],[3,'completeIcon']],[[7],[3,'toViewIcon']]])
Z([3,'个幸运码'])
Z([[6],[[7],[3,'feature']],[3,'winTicketNums']])
Z([3,'奖励'])
Z([[6],[[7],[3,'feature']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_120);return __WXML_GLOBAL__.ops_cached.$gwx12_120
}
function gz$gwx12_121(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_121)return __WXML_GLOBAL__.ops_cached.$gwx12_121
__WXML_GLOBAL__.ops_cached.$gwx12_121=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'成为粉丝'])
Z([[7],[3,'extraData']])
Z([[7],[3,'showFollow']])
Z([3,'成为店铺粉丝才能获得抽奖码'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_121);return __WXML_GLOBAL__.ops_cached.$gwx12_121
}
function gz$gwx12_122(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_122)return __WXML_GLOBAL__.ops_cached.$gwx12_122
__WXML_GLOBAL__.ops_cached.$gwx12_122=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'left'])
Z([3,'left-content'])
Z([[7],[3,'desc']])
Z([3,'desc'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_122);return __WXML_GLOBAL__.ops_cached.$gwx12_122
}
function gz$gwx12_123(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_123)return __WXML_GLOBAL__.ops_cached.$gwx12_123
__WXML_GLOBAL__.ops_cached.$gwx12_123=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'code-pop'])
Z([[7],[3,'showCodePop']])
Z([1,false])
Z([1,true])
Z([3,'code-pop__header'])
Z([3,'header'])
Z([[6],[[7],[3,'activity']],[3,'isOpenRank']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_123);return __WXML_GLOBAL__.ops_cached.$gwx12_123
}
function gz$gwx12_124(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_124)return __WXML_GLOBAL__.ops_cached.$gwx12_124
__WXML_GLOBAL__.ops_cached.$gwx12_124=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSku']])
Z([3,'onBuyClick'])
Z([3,'onSkuClose'])
Z([[6],[[7],[3,'skuInfo']],[3,'buyText']])
Z([[6],[[7],[3,'skuInfo']],[3,'goods']])
Z([[6],[[7],[3,'skuInfo']],[3,'quota']])
Z([[6],[[7],[3,'skuInfo']],[3,'quotaUsed']])
Z(z[0])
Z([1,false])
Z([[6],[[7],[3,'skuInfo']],[3,'sku']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_124);return __WXML_GLOBAL__.ops_cached.$gwx12_124
}
function gz$gwx12_125(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_125)return __WXML_GLOBAL__.ops_cached.$gwx12_125
__WXML_GLOBAL__.ops_cached.$gwx12_125=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'奖品说明'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_125);return __WXML_GLOBAL__.ops_cached.$gwx12_125
}
function gz$gwx12_126(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_126)return __WXML_GLOBAL__.ops_cached.$gwx12_126
__WXML_GLOBAL__.ops_cached.$gwx12_126=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_126);return __WXML_GLOBAL__.ops_cached.$gwx12_126
}
function gz$gwx12_127(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_127)return __WXML_GLOBAL__.ops_cached.$gwx12_127
__WXML_GLOBAL__.ops_cached.$gwx12_127=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_127);return __WXML_GLOBAL__.ops_cached.$gwx12_127
}
function gz$gwx12_128(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_128)return __WXML_GLOBAL__.ops_cached.$gwx12_128
__WXML_GLOBAL__.ops_cached.$gwx12_128=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handsel-pop'])
Z([[7],[3,'showHandselPop']])
Z([1,false])
Z([1,true])
Z([3,'fetchCode'])
Z([3,'handsel-pop-btn'])
Z([3,'free_lottery'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_128);return __WXML_GLOBAL__.ops_cached.$gwx12_128
}
function gz$gwx12_129(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_129)return __WXML_GLOBAL__.ops_cached.$gwx12_129
__WXML_GLOBAL__.ops_cached.$gwx12_129=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header-wrap'])
Z([[7],[3,'showSlider']])
Z([[7],[3,'isOpenRank']])
Z([[2,'==='],[[7],[3,'status']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_129);return __WXML_GLOBAL__.ops_cached.$gwx12_129
}
function gz$gwx12_130(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_130)return __WXML_GLOBAL__.ops_cached.$gwx12_130
__WXML_GLOBAL__.ops_cached.$gwx12_130=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigation-bar'])
Z([a,[3,'padding-top: '],[[6],[[7],[3,'navigationInfo']],[3,'statusBarHeight']],[3,'px; height: '],[[6],[[7],[3,'navigationInfo']],[3,'navHeight']],[3,'px; line-height: '],[[6],[[7],[3,'navigationInfo']],[3,'navHeight']],[3,'px']])
Z([[7],[3,'showHomeIcon']])
Z([1,true])
Z([3,'toBack'])
Z([3,'back-text'])
Z([3,'#fff'])
Z([3,'vertical-align: text-bottom'])
Z([3,'arrow-left'])
Z([3,'20px'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_130);return __WXML_GLOBAL__.ops_cached.$gwx12_130
}
function gz$gwx12_131(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_131)return __WXML_GLOBAL__.ops_cached.$gwx12_131
__WXML_GLOBAL__.ops_cached.$gwx12_131=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'prize-pop'])
Z([[7],[3,'showPrizePop']])
Z([a,[3,'pop-content '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'statusMap']],[3,'DRAWING']]],[1,'pop-content__wait'],[1,'']]])
Z([[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'statusMap']],[3,'DRAWED']]])
Z([[2,'&&'],[[7],[3,'isWin']],[[2,'!'],[[6],[[7],[3,'prizePop']],[3,'isFail']]]])
Z([[6],[[7],[3,'prizePop']],[3,'winCode']])
Z([[6],[[7],[3,'prizePop']],[3,'levelStr']])
Z([[6],[[7],[3,'prizePop']],[3,'stateStr']])
Z([[6],[[7],[3,'prizePop']],[3,'desc']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_131);return __WXML_GLOBAL__.ops_cached.$gwx12_131
}
function gz$gwx12_132(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_132)return __WXML_GLOBAL__.ops_cached.$gwx12_132
__WXML_GLOBAL__.ops_cached.$gwx12_132=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'actions']])
Z([3,'onCancel'])
Z(z[1])
Z([3,'onSelect'])
Z([3,'取消'])
Z([[7],[3,'showSheet']])
Z([3,'onClose'])
Z([3,'share-popup'])
Z([[7],[3,'showPoster']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_132);return __WXML_GLOBAL__.ops_cached.$gwx12_132
}
function gz$gwx12_133(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_133)return __WXML_GLOBAL__.ops_cached.$gwx12_133
__WXML_GLOBAL__.ops_cached.$gwx12_133=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'task-list'])
Z([3,'做任务获取幸运码，提高中奖率'])
Z([[7],[3,'taskList']])
Z([3,'index'])
Z([3,'handleClick'])
Z([1,false])
Z([[6],[[7],[3,'item']],[3,'btnText']])
Z([[7],[3,'item']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'status']]]])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[6],[[7],[3,'item']],[3,'nextDesc']])
Z([[6],[[7],[3,'item']],[3,'num']])
Z([[6],[[7],[3,'item']],[3,'preDesc']])
Z([[6],[[7],[3,'item']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_133);return __WXML_GLOBAL__.ops_cached.$gwx12_133
}
function gz$gwx12_134(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_134)return __WXML_GLOBAL__.ops_cached.$gwx12_134
__WXML_GLOBAL__.ops_cached.$gwx12_134=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'winner-list'])
Z([3,'中奖者名单'])
Z([3,'content'])
Z([[7],[3,'isOpenRank']])
Z([3,'getRankingResult'])
Z([3,'content-ranking'])
Z([1,true])
Z([[7],[3,'rankingResult']])
Z([[6],[[7],[3,'item']],[3,'userId']])
Z([3,'content-list'])
Z([[6],[[7],[3,'item']],[3,'tel']])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z([3,'幸运码数'])
Z([[6],[[7],[3,'item']],[3,'nickName']])
Z([[6],[[7],[3,'item']],[3,'codeNum']])
Z([[6],[[7],[3,'lotteryResult']],[3,'length']])
Z([3,'getLotteryResult'])
Z([3,'content-luck'])
Z(z[6])
Z([[7],[3,'lotteryResult']])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'code']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_134);return __WXML_GLOBAL__.ops_cached.$gwx12_134
}
function gz$gwx12_135(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_135)return __WXML_GLOBAL__.ops_cached.$gwx12_135
__WXML_GLOBAL__.ops_cached.$gwx12_135=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isIphoneX']],[1,'is-iphonex'],[1,'']])
Z([a,[3,'padding-top: '],[[2,'+'],[[6],[[7],[3,'navigationInfo']],[3,'statusBarHeight']],[[6],[[7],[3,'navigationInfo']],[3,'navHeight']]],[3,'px;']])
Z([[7],[3,'showEnd']])
Z([1,true])
Z([[6],[[7],[3,'taskList']],[3,'length']])
Z([[7],[3,'prizeDesc']])
Z([[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'statusMap']],[3,'DRAWED']]])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'statusMap']],[3,'DRAWING']]],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'statusMap']],[3,'DRAWED']]]])
Z([[7],[3,'showRecommend']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_135);return __WXML_GLOBAL__.ops_cached.$gwx12_135
}
function gz$gwx12_136(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_136)return __WXML_GLOBAL__.ops_cached.$gwx12_136
__WXML_GLOBAL__.ops_cached.$gwx12_136=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_136);return __WXML_GLOBAL__.ops_cached.$gwx12_136
}
function gz$gwx12_137(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_137)return __WXML_GLOBAL__.ops_cached.$gwx12_137
__WXML_GLOBAL__.ops_cached.$gwx12_137=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
Z([3,'onMessage'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx12_137);return __WXML_GLOBAL__.ops_cached.$gwx12_137
}
function gz$gwx12_138(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_138)return __WXML_GLOBAL__.ops_cached.$gwx12_138
__WXML_GLOBAL__.ops_cached.$gwx12_138=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideDetail'])
Z([1,true])
Z([3,'rule-detail__popup'])
Z([3,'bottom'])
Z([[7],[3,'showDetail']])
Z([3,'rule-detail__main'])
Z([[7],[3,'description']])
Z([[7],[3,'joinThresholdDesc']])
Z(z[0])
Z(z[1])
Z([3,'rule-detail__button'])
Z([[7],[3,'themeColor']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx12_138);return __WXML_GLOBAL__.ops_cached.$gwx12_138
}
function gz$gwx12_139(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_139)return __WXML_GLOBAL__.ops_cached.$gwx12_139
__WXML_GLOBAL__.ops_cached.$gwx12_139=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([1,true])
Z([3,'fail-popup'])
Z(z[1])
Z([[7],[3,'show']])
Z([3,'overflow: visible;'])
Z([3,'fail-popup__container'])
Z([[2,'==='],[[7],[3,'openType']],[1,'1']])
Z([[7],[3,'recommendGoodsList']])
Z([3,'20px'])
Z(z[1])
Z(z[1])
Z([[7],[3,'openType']])
Z([[7],[3,'orderJumpUrl']])
Z([[7],[3,'filteredTask']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_139);return __WXML_GLOBAL__.ops_cached.$gwx12_139
}
function gz$gwx12_140(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_140)return __WXML_GLOBAL__.ops_cached.$gwx12_140
__WXML_GLOBAL__.ops_cached.$gwx12_140=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_140);return __WXML_GLOBAL__.ops_cached.$gwx12_140
}
function gz$gwx12_141(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_141)return __WXML_GLOBAL__.ops_cached.$gwx12_141
__WXML_GLOBAL__.ops_cached.$gwx12_141=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isWinning']])
Z([3,'hidePopup'])
Z([3,'result-popup result__winning-popup'])
Z([[7],[3,'showResult']])
Z([3,'overflow: visible;'])
Z(z[1])
Z([3,'close-btn'])
Z([3,'close'])
Z([1,true])
Z([3,'result-popup result__unwinning-popup'])
Z([3,'{ zIndex: 1999 }'])
Z(z[3])
Z([3,'result__unwinning-container'])
Z([3,'result-btns__groups'])
Z([[2,'&&'],[[7],[3,'hasLink']],[[7],[3,'isImLink']]])
Z([3,'onContactBack'])
Z([[6],[[7],[3,'im']],[3,'businessId']])
Z([3,'result-btns__message-contact'])
Z([3,'contact'])
Z([[6],[[7],[3,'im']],[3,'sourceParam']])
Z([[7],[3,'hasLink']])
Z(z[8])
Z(z[20])
Z(z[1])
Z(z[6])
Z(z[7])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_141);return __WXML_GLOBAL__.ops_cached.$gwx12_141
}
function gz$gwx12_142(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_142)return __WXML_GLOBAL__.ops_cached.$gwx12_142
__WXML_GLOBAL__.ops_cached.$gwx12_142=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'authTypeList']])
Z([[7],[3,'authorizeScene']])
Z([[7],[3,'beforGuide']])
Z([3,'afterGetGuide'])
Z([3,'handleLevel'])
Z([3,'lottery-btn-wrapper'])
Z([3,'height: 100%;'])
Z([3,'background-color: rgba(0, 0, 0, 0); height: 440px;'])
Z([3,'casino'])
Z([1,true])
Z([[7],[3,'kdtId']])
Z([[7],[3,'redirectUrl']])
Z([[8],'alias',[[7],[3,'alias']]])
Z([3,'lottery__pop--cancel'])
Z([3,'popup-button-cancel'])
Z([3,'close'])
Z([3,'lottery__pop--main'])
Z([3,'popup-button-main'])
Z([3,'linear-gradient(to right, #ff717a, #ff2652)'])
Z(z[9])
Z([[7],[3,'alias']])
Z([[7],[3,'resultAward']])
Z([3,'hideLotteryResult'])
Z([3,'handleClickBtn'])
Z([[7],[3,'isWinning']])
Z([[7],[3,'showResult']])
Z([3,'van-toast'])
Z([3,'van-dialog'])
Z([3,'toggleFollowPopup'])
Z([3,'成为粉丝'])
Z([[7],[3,'followExtraData']])
Z([[7],[3,'showFollowPopup']])
Z([3,'成为店铺粉丝才能参与抽奖'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_142);return __WXML_GLOBAL__.ops_cached.$gwx12_142
}
function gz$gwx12_143(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_143)return __WXML_GLOBAL__.ops_cached.$gwx12_143
__WXML_GLOBAL__.ops_cached.$gwx12_143=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showStartTime']])
Z([3,'timeChange'])
Z([[7],[3,'countDownTime']])
Z([1,true])
Z([[6],[[7],[3,'timeData']],[3,'days']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx12_143);return __WXML_GLOBAL__.ops_cached.$gwx12_143
}
function gz$gwx12_144(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_144)return __WXML_GLOBAL__.ops_cached.$gwx12_144
__WXML_GLOBAL__.ops_cached.$gwx12_144=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_144);return __WXML_GLOBAL__.ops_cached.$gwx12_144
}
function gz$gwx12_145(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_145)return __WXML_GLOBAL__.ops_cached.$gwx12_145
__WXML_GLOBAL__.ops_cached.$gwx12_145=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'qr-popup'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'close'])
Z([3,'close-btn'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_145);return __WXML_GLOBAL__.ops_cached.$gwx12_145
}
function gz$gwx12_146(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_146)return __WXML_GLOBAL__.ops_cached.$gwx12_146
__WXML_GLOBAL__.ops_cached.$gwx12_146=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'winners']],[3,'length']],[1,3]])
Z([3,'toggleCollapseWinner'])
Z([3,'winner-collapse'])
Z([3,'winner-collapse__icon'])
Z([a,[[2,'?:'],[[7],[3,'isCollapse']],[1,'arrow-down'],[1,'arrow-up']],[3,' ']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_146);return __WXML_GLOBAL__.ops_cached.$gwx12_146
}
function gz$gwx12_147(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_147)return __WXML_GLOBAL__.ops_cached.$gwx12_147
__WXML_GLOBAL__.ops_cached.$gwx12_147=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'casino-container__inner'])
Z([a,[3,'background-color: '],[[7],[3,'bgColor']]])
Z([[7],[3,'showLogo']])
Z([3,'closeDetail'])
Z([[7],[3,'description']])
Z([[7],[3,'endDate']])
Z([[7],[3,'joinThresholdDesc']])
Z([[7],[3,'shopName']])
Z([[7],[3,'showDetail']])
Z([[7],[3,'startDate']])
Z(z[10])
Z([[7],[3,'activityStatus']])
Z([[7],[3,'alias']])
Z([[7],[3,'animationList']])
Z([[7],[3,'appTemplateType']])
Z([3,'handleJoined'])
Z([3,'openFailPopup'])
Z([3,'openWecomQrCodePopup'])
Z([3,'openDetail'])
Z([3,'updateTasks'])
Z([[7],[3,'costPoints']])
Z([[7],[3,'followExtraData']])
Z([3,'roulette'])
Z([[7],[3,'pointsName']])
Z(z[10])
Z([[7],[3,'failPopupTasks']])
Z([[7],[3,'unWinningAward']])
Z(z[21])
Z([[6],[[7],[3,'failPopupTasks']],[3,'length']])
Z([3,'完成任务，获取更多抽奖机会'])
Z([[7],[3,'orderJumpUrl']])
Z(z[26])
Z([[7],[3,'showWinnerList']])
Z([[7],[3,'winnerList']])
Z([3,'closeFailPopup'])
Z([[7],[3,'openType']])
Z(z[31])
Z([[7],[3,'recommendGoods']])
Z([[7],[3,'showFailPopup']])
Z(z[26])
Z([3,'closeWecomQrCodePopup'])
Z([[7],[3,'showWecomQrCodePopup']])
Z([[7],[3,'wecomCustomerQrCode']])
Z([1,false])
Z([3,'lottery'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_147);return __WXML_GLOBAL__.ops_cached.$gwx12_147
}
function gz$gwx12_148(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_148)return __WXML_GLOBAL__.ops_cached.$gwx12_148
__WXML_GLOBAL__.ops_cached.$gwx12_148=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_148);return __WXML_GLOBAL__.ops_cached.$gwx12_148
}
function gz$gwx12_149(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_149)return __WXML_GLOBAL__.ops_cached.$gwx12_149
__WXML_GLOBAL__.ops_cached.$gwx12_149=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']],[3,' '],[[2,'?:'],[[7],[3,'filterBarFixed']],[1,'showcase-all-goods--fixed'],[1,'']]])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z([[7],[3,'componentData']])
Z([[7],[3,'list']])
Z([1,true])
Z([3,'van-toast'])
Z([3,'van-notify'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_149);return __WXML_GLOBAL__.ops_cached.$gwx12_149
}
function gz$gwx12_150(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_150)return __WXML_GLOBAL__.ops_cached.$gwx12_150
__WXML_GLOBAL__.ops_cached.$gwx12_150=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_150);return __WXML_GLOBAL__.ops_cached.$gwx12_150
}
function gz$gwx12_151(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_151)return __WXML_GLOBAL__.ops_cached.$gwx12_151
__WXML_GLOBAL__.ops_cached.$gwx12_151=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'path']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_151);return __WXML_GLOBAL__.ops_cached.$gwx12_151
}
function gz$gwx12_152(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_152)return __WXML_GLOBAL__.ops_cached.$gwx12_152
__WXML_GLOBAL__.ops_cached.$gwx12_152=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMessage'])
Z([[7],[3,'pageUrl']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_152);return __WXML_GLOBAL__.ops_cached.$gwx12_152
}
function gz$gwx12_153(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_153)return __WXML_GLOBAL__.ops_cached.$gwx12_153
__WXML_GLOBAL__.ops_cached.$gwx12_153=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'/wscump/presents'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_153);return __WXML_GLOBAL__.ops_cached.$gwx12_153
}
function gz$gwx12_154(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_154)return __WXML_GLOBAL__.ops_cached.$gwx12_154
__WXML_GLOBAL__.ops_cached.$gwx12_154=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPostMessage'])
Z([[7],[3,'src']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx12_154);return __WXML_GLOBAL__.ops_cached.$gwx12_154
}
function gz$gwx12_155(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_155)return __WXML_GLOBAL__.ops_cached.$gwx12_155
__WXML_GLOBAL__.ops_cached.$gwx12_155=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-card'])
Z([3,'block-card'])
Z([3,'share-card__detail'])
Z([3,'title'])
Z([[2,'==='],[[7],[3,'preferentialType']],[[6],[[7],[3,'PreferentialType']],[3,'DENOMINATIONS']]])
Z([[2,'==='],[[7],[3,'preferentialType']],[[6],[[7],[3,'PreferentialType']],[3,'DISCOUNT']]])
Z([[2,'==='],[[7],[3,'preferentialType']],[[6],[[7],[3,'PreferentialType']],[3,'CONVERSION']]])
Z([[2,'==='],[[7],[3,'rewardType']],[[6],[[7],[3,'RewardType']],[3,'POINTS']]])
Z([[7],[3,'validTime']])
Z([[7],[3,'hasLogin']])
Z([1,true])
Z([[4],[[5],[1,'mobile']]])
Z([3,'onLoginClick'])
Z([[7],[3,'rewardTimes']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx12_155);return __WXML_GLOBAL__.ops_cached.$gwx12_155
}
function gz$gwx12_156(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_156)return __WXML_GLOBAL__.ops_cached.$gwx12_156
__WXML_GLOBAL__.ops_cached.$gwx12_156=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isWxVideo']])
Z([[7],[3,'activityInfo']])
Z([[7],[3,'activityQuery']])
Z([3,'setShareTag'])
Z([1,true])
Z([[7],[3,'activityDetailUrl']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx12_156);return __WXML_GLOBAL__.ops_cached.$gwx12_156
}
function gz$gwx12_157(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_157)return __WXML_GLOBAL__.ops_cached.$gwx12_157
__WXML_GLOBAL__.ops_cached.$gwx12_157=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_157);return __WXML_GLOBAL__.ops_cached.$gwx12_157
}
function gz$gwx12_158(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_158)return __WXML_GLOBAL__.ops_cached.$gwx12_158
__WXML_GLOBAL__.ops_cached.$gwx12_158=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'split-coupon-friend-activity-info__container '],[[2,'?:'],[[6],[[7],[3,'activityStatus']],[3,'button']],[1,''],[1,'split-coupon-friend-activity-info__container_no-button']]])
Z([[2,'!'],[[7],[3,'isFinishedBeforeJoin']]])
Z([[7],[3,'hasResult']])
Z([1,true])
Z([[6],[[7],[3,'activityStatus']],[3,'couponShowBottomRightIcon']])
Z([[7],[3,'couponInfo']])
Z([3,'split-coupon-friend-activity-info__coupon_action'])
Z([[6],[[7],[3,'activityStatus']],[3,'couponInvalid']])
Z([3,'flat'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'activityStatus']],[3,'couponInvalid']]],[[2,'!'],[[6],[[7],[3,'activityStatus']],[3,'couponShowBottomRightIcon']]]])
Z([[6],[[6],[[7],[3,'activityStatus']],[3,'couponButton']],[3,'text']])
Z([3,'handleClickBtn'])
Z([3,'split-coupon-friend-activity-info__btn split-coupon-friend-activity-info__btn_use'])
Z([[6],[[7],[3,'activityStatus']],[3,'couponButton']])
Z(z[3])
Z([3,'large'])
Z([3,'danger'])
Z([[6],[[7],[3,'activityStatus']],[3,'helpGetTip']])
Z([[6],[[7],[3,'activityStatus']],[3,'isShowAvatar']])
Z([3,'handleClickAvatar'])
Z([[6],[[7],[3,'activityStatus']],[3,'isShowFailTip']])
Z([[6],[[7],[3,'activityStatus']],[3,'isShowStartCountDown']])
Z([[7],[3,'startDistanceTime']])
Z([[6],[[7],[3,'activityStatus']],[3,'isShowHelpEndCountDown']])
Z(z[3])
Z([[7],[3,'helpDistanceTime']])
Z([[6],[[7],[3,'activityStatus']],[3,'failTip']])
Z(z[3])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'activityStatus']],[3,'button']],[3,'type']],[1,'JOIN']],[[2,'==='],[[6],[[6],[[7],[3,'activityStatus']],[3,'button']],[3,'type']],[1,'START_NEW']]])
Z([3,'join'])
Z([3,'get_coupon'])
Z([[6],[[6],[[7],[3,'activityStatus']],[3,'button']],[3,'text']])
Z([a,[3,'split-coupon-friend-activity-info__btn '],[[2,'?:'],[[6],[[6],[[7],[3,'activityStatus']],[3,'button']],[3,'isPlain']],[1,'split-coupon-friend-activity-info__isPlain'],[1,'']]])
Z([[6],[[6],[[7],[3,'activityStatus']],[3,'button']],[3,'isPlain']])
Z(z[3])
Z(z[15])
Z(z[16])
Z(z[31])
Z(z[11])
Z([a,z[32][1],z[32][2]])
Z([[6],[[7],[3,'activityStatus']],[3,'button']])
Z(z[33])
Z(z[3])
Z(z[15])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx12_158);return __WXML_GLOBAL__.ops_cached.$gwx12_158
}
function gz$gwx12_159(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_159)return __WXML_GLOBAL__.ops_cached.$gwx12_159
__WXML_GLOBAL__.ops_cached.$gwx12_159=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'avatarStyle']],[3,'num']])
Z([3,'index'])
Z([3,'handleClickAvatar'])
Z([a,[3,'friend-avatar__item-wrap '],[[2,'+'],[1,'friend-avatar__item-wrap_'],[[6],[[7],[3,'avatarStyle']],[3,'type']]]])
Z([[7],[3,'index']])
Z([[2,'&&'],[[2,'==='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[7],[3,'avatarStyle']],[3,'num']]],[[2,'==='],[[6],[[7],[3,'avatarStyle']],[3,'type']],[1,3]]])
Z([a,[3,'friend-avatar__item '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'helpUsers']],[[7],[3,'index']]],[[6],[[6],[[7],[3,'helpUsers']],[[7],[3,'index']]],[3,'userPicture']]],[1,'hasUser'],[1,'']]])
Z([a,[3,'zIndex:'],[[2,'-'],[[6],[[7],[3,'avatarStyle']],[3,'num']],[[7],[3,'index']]]])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'helpUsers']],[[7],[3,'index']]]],[[2,'!'],[[6],[[6],[[7],[3,'helpUsers']],[[7],[3,'index']]],[3,'userPicture']]]])
Z([3,'plus'])
Z([3,'12px'])
Z([1,true])
Z([3,'friend-avatar__nickname'])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx12_159);return __WXML_GLOBAL__.ops_cached.$gwx12_159
}
function gz$gwx12_160(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_160)return __WXML_GLOBAL__.ops_cached.$gwx12_160
__WXML_GLOBAL__.ops_cached.$gwx12_160=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'friend-popup'])
Z([[7],[3,'friendShow']])
Z(z[0])
Z([3,'#fff'])
Z([3,'close'])
Z([3,'21px'])
Z([3,'friend-popup__main'])
Z([[6],[[6],[[7],[3,'statusInfo']],[3,'mainText']],[3,'length']])
Z([[2,'&&'],[[6],[[7],[3,'statusInfo']],[3,'isShowCoupon']],[[6],[[7],[3,'helpResult']],[3,'winCoupon']]])
Z([3,'true'])
Z([3,'handleClickCoupon'])
Z([1,false])
Z([3,'去使用'])
Z([[7],[3,'coupon']])
Z([3,'flat'])
Z([3,'friend-popup__btn-wrap'])
Z([[2,'||'],[[6],[[7],[3,'statusInfo']],[3,'buttonWrapStyle']],[1,'']])
Z([[2,'==='],[[6],[[6],[[7],[3,'statusInfo']],[3,'button']],[3,'type']],[1,'help']])
Z([3,'handleHelp'])
Z([3,'get_coupon'])
Z([3,'friend-popup__btn'])
Z([1,true])
Z([3,'large'])
Z([3,'danger'])
Z(z[22])
Z([3,'hendleBtnClick'])
Z(z[21])
Z([[6],[[7],[3,'statusInfo']],[3,'button']])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[6],[[7],[3,'statusInfo']],[3,'subButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_160);return __WXML_GLOBAL__.ops_cached.$gwx12_160
}
function gz$gwx12_161(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_161)return __WXML_GLOBAL__.ops_cached.$gwx12_161
__WXML_GLOBAL__.ops_cached.$gwx12_161=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'formatRecommendGoods']],[[6],[[7],[3,'formatRecommendGoods']],[3,'length']]])
Z([[7],[3,'formatRecommendGoods']])
Z([3,'index'])
Z([3,'gotoGoodsDetail'])
Z([3,'recommend-goods'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'showCouponTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_161);return __WXML_GLOBAL__.ops_cached.$gwx12_161
}
function gz$gwx12_162(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_162)return __WXML_GLOBAL__.ops_cached.$gwx12_162
__WXML_GLOBAL__.ops_cached.$gwx12_162=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toggleRules'])
Z([3,'rules-popup'])
Z([3,'bottom'])
Z([[7],[3,'rulesVisible']])
Z([3,'活动规则'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_162);return __WXML_GLOBAL__.ops_cached.$gwx12_162
}
function gz$gwx12_163(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_163)return __WXML_GLOBAL__.ops_cached.$gwx12_163
__WXML_GLOBAL__.ops_cached.$gwx12_163=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCancel'])
Z(z[0])
Z([3,'onSelect'])
Z([3,'取消'])
Z([[7],[3,'actions']])
Z([[7],[3,'sheetShow']])
Z([3,'onClose'])
Z([3,'share-popup'])
Z([[7],[3,'showPoster']])
Z(z[6])
Z([3,'#fff'])
Z([3,'close'])
Z([3,'21px'])
Z([3,'savePoster'])
Z([3,'share-popup__tip'])
Z([1,true])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_163);return __WXML_GLOBAL__.ops_cached.$gwx12_163
}
function gz$gwx12_164(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_164)return __WXML_GLOBAL__.ops_cached.$gwx12_164
__WXML_GLOBAL__.ops_cached.$gwx12_164=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'start-time'])
Z([3,'needFriend'])
Z([3,'onChange'])
Z([3,'onCountDownFinish'])
Z([a,[3,'start-time__time '],[[2,'?:'],[[2,'&&'],[[7],[3,'time']],[[2,'>'],[[7],[3,'time']],[[7],[3,'ONE_DAY']]]],[1,'start-time__time_more-one-day'],[1,'']]])
Z([[7],[3,'time']])
Z([1,true])
Z([[6],[[7],[3,'timeData']],[3,'days']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_164);return __WXML_GLOBAL__.ops_cached.$gwx12_164
}
function gz$gwx12_165(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_165)return __WXML_GLOBAL__.ops_cached.$gwx12_165
__WXML_GLOBAL__.ops_cached.$gwx12_165=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'split-coupon-friend'])
Z([3,'split-coupon-friend__container'])
Z([[7],[3,'hasResult']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx12_165);return __WXML_GLOBAL__.ops_cached.$gwx12_165
}
function gz$gwx12_166(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_166)return __WXML_GLOBAL__.ops_cached.$gwx12_166
__WXML_GLOBAL__.ops_cached.$gwx12_166=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMessage'])
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_166);return __WXML_GLOBAL__.ops_cached.$gwx12_166
}
function gz$gwx12_167(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_167)return __WXML_GLOBAL__.ops_cached.$gwx12_167
__WXML_GLOBAL__.ops_cached.$gwx12_167=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'overflow: '],[[7],[3,'pageOverflow']]])
Z([3,'wine-tasting-activity'])
Z([[7],[3,'hiddenPage']])
Z([a,[3,'--theme-main-color: '],[[7],[3,'themeColor']],[3,';--cs-nav-bar-height: '],[[7],[3,'navBarHeight']],[3,'px; --cs-bg-img-position: '],[[7],[3,'bgImgPosition']],[3,';--main-bg-color:'],[[2,'?:'],[[6],[[7],[3,'error']],[3,'show']],[1,'#f7f8fa'],[1,'#fff']]])
Z([1,false])
Z([a,[3,'nav-bar '],[[2,'?:'],[[2,'||'],[[7],[3,'showNavBar']],[[6],[[7],[3,'error']],[3,'show']]],[1,'show'],[1,'']]])
Z([1,true])
Z([3,'nav-bar'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'showNavBar']],[[6],[[7],[3,'error']],[3,'show']]],[1,'品鉴会活动'],[1,'']])
Z([3,'98'])
Z([3,'goHome'])
Z([3,'nav-bar-home'])
Z([3,'wap-home-o'])
Z([3,'left'])
Z([[6],[[7],[3,'error']],[3,'show']])
Z([[6],[[7],[3,'error']],[3,'tips']])
Z(z[6])
Z([3,'wine-tasting-img'])
Z([3,'wine-tasting-img-bg'])
Z([3,'contain'])
Z([3,'1000rpx'])
Z([[6],[[7],[3,'info']],[3,'coverPicUrlStr']])
Z([a,[3,'background-image: url('],z[21],[3,')']])
Z([3,'100vw'])
Z([a,[3,'wine-tasting-activity-content '],[[2,'?:'],[[7],[3,'contentRadius']],[1,'radius'],[1,'']]])
Z([3,'activity-content'])
Z([[7],[3,'info']])
Z([[6],[[7],[3,'info']],[3,'content']])
Z(z[26])
Z([[7],[3,'promoterId']])
Z([3,'wine-tasting-activity-footer'])
Z([[6],[[7],[3,'info']],[3,'submitButtonDisabled']])
Z([3,'button-submit disabled'])
Z([[7],[3,'mobile']])
Z([3,'showSubmitPopup'])
Z([3,'button-submit apply'])
Z(z[6])
Z(z[6])
Z([[4],[[5],[1,'mobile']]])
Z(z[34])
Z([3,'wine-tasting-userinfo'])
Z(z[6])
Z(z[35])
Z([3,'appliedPopupClose'])
Z([[7],[3,'appliedPopupShow']])
Z([[6],[[7],[3,'applyPopup']],[3,'info']])
Z([3,'afterSubmit'])
Z(z[34])
Z(z[4])
Z([[6],[[7],[3,'applyPopup']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_167);return __WXML_GLOBAL__.ops_cached.$gwx12_167
}
function gz$gwx12_168(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_168)return __WXML_GLOBAL__.ops_cached.$gwx12_168
__WXML_GLOBAL__.ops_cached.$gwx12_168=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_168);return __WXML_GLOBAL__.ops_cached.$gwx12_168
}
function gz$gwx12_169(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_169)return __WXML_GLOBAL__.ops_cached.$gwx12_169
__WXML_GLOBAL__.ops_cached.$gwx12_169=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'width: 100%;'])
Z([1,true])
Z(z[2])
Z([3,'right'])
Z(z[2])
Z([[7],[3,'show']])
Z([3,'100'])
Z([3,'wrapper'])
Z([3,'onClose'])
Z([3,'custom-nav__left--icon'])
Z([3,'icon-return'])
Z([3,'arrow-left'])
Z([3,'22px'])
Z([3,'sign-in-group'])
Z([3,'sign-in-icon'])
Z([3,'checked'])
Z([3,'sign-in-info'])
Z([[7],[3,'info']])
Z([3,'toggleSubscribeMask'])
Z([[7],[3,'showSubscribeMask']])
Z([3,'101'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_169);return __WXML_GLOBAL__.ops_cached.$gwx12_169
}
function gz$gwx12_170(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_170)return __WXML_GLOBAL__.ops_cached.$gwx12_170
__WXML_GLOBAL__.ops_cached.$gwx12_170=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content-desc'])
Z([3,'content-desc-left'])
Z([3,'desc-icon'])
Z([3,'https://su.yzcdn.cn/public_files/2022/10/03/dizhi@2x.png'])
Z(z[2])
Z([3,'https://b.yzcdn.cn/public_files/2022/10/03/shijian@2x.png'])
Z([[6],[[7],[3,'info']],[3,'organizer']])
Z(z[2])
Z([3,'https://su.yzcdn.cn/public_files/2022/10/03/zhubanfang@2x.png'])
Z([3,'handleLocation'])
Z([3,'content-desc-right'])
Z([3,'desc-icon-2'])
Z([3,'https://b.yzcdn.cn/public_files/2022/10/03/dingwei@3x.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_170);return __WXML_GLOBAL__.ops_cached.$gwx12_170
}
function gz$gwx12_171(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_171)return __WXML_GLOBAL__.ops_cached.$gwx12_171
__WXML_GLOBAL__.ops_cached.$gwx12_171=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([1,true])
Z([a,[3,'background: #F2F2F2;bottom:'],[[7],[3,'popupBottom']],[3,'px;transition: all 0.3s;']])
Z([3,'bottom'])
Z(z[1])
Z([1,false])
Z([[7],[3,'show']])
Z([a,[3,'--theme-main-color: '],[[7],[3,'themeColor']]])
Z([3,'activity-apply-content'])
Z([3,'activity-apply-content-id'])
Z(z[5])
Z([3,'apply-cell-group'])
Z(z[1])
Z(z[5])
Z([3,'onChange'])
Z([3,'inputClick'])
Z(z[1])
Z([3,'min-height: 112rpx;'])
Z([3,'name'])
Z([[6],[[7],[3,'error']],[3,'name']])
Z([[2,'==='],[[7],[3,'focus']],[1,'name']])
Z([3,'姓名'])
Z([3,'label-field'])
Z([3,'15'])
Z([3,'请输入姓名'])
Z(z[5])
Z([3,'120rpx'])
Z([3,'textarea'])
Z([[6],[[7],[3,'info']],[3,'name']])
Z(z[5])
Z(z[14])
Z([[2,'||'],[[6],[[6],[[7],[3,'activityInfo']],[3,'applySettingObj']],[3,'position']],[[6],[[6],[[7],[3,'activityInfo']],[3,'applySettingObj']],[3,'company']]])
Z(z[1])
Z(z[17])
Z([3,'mobile'])
Z(z[1])
Z([[6],[[7],[3,'error']],[3,'mobile']])
Z([3,'手机号'])
Z(z[22])
Z([3,'用于接收邀请通知'])
Z(z[5])
Z(z[26])
Z(z[27])
Z([[6],[[7],[3,'info']],[3,'mobile']])
Z([[6],[[6],[[7],[3,'activityInfo']],[3,'applySettingObj']],[3,'company']])
Z(z[5])
Z(z[14])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'activityInfo']],[3,'applySettingObj']],[3,'position']]]])
Z(z[15])
Z(z[1])
Z(z[17])
Z([3,'company'])
Z([[6],[[7],[3,'error']],[3,'company']])
Z([[2,'==='],[[7],[3,'focus']],[1,'company']])
Z([3,'公司'])
Z(z[22])
Z([3,'30'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'applySettingObj']],[3,'company']],[1,'true']],[1,''],[1,'(选填)']],[3,'为了更好的服务您']])
Z(z[5])
Z(z[26])
Z(z[27])
Z([[6],[[7],[3,'info']],[3,'company']])
Z([[6],[[6],[[7],[3,'activityInfo']],[3,'applySettingObj']],[3,'position']])
Z(z[5])
Z(z[14])
Z(z[5])
Z(z[15])
Z(z[1])
Z(z[17])
Z([3,'position'])
Z([[6],[[7],[3,'error']],[3,'position']])
Z([[2,'==='],[[7],[3,'focus']],[1,'position']])
Z([3,'职位'])
Z(z[22])
Z(z[23])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'activityInfo']],[3,'applySettingObj']],[3,'position']],[1,'true']],[1,''],[1,'(选填)']],z[57][2]])
Z(z[5])
Z(z[26])
Z(z[27])
Z([[6],[[7],[3,'info']],[3,'position']])
Z([3,'onSubmit'])
Z([3,'button-submit apply'])
Z([[7],[3,'loading']])
Z([3,'报名中...'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_171);return __WXML_GLOBAL__.ops_cached.$gwx12_171
}
function gz$gwx12_172(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_172)return __WXML_GLOBAL__.ops_cached.$gwx12_172
__WXML_GLOBAL__.ops_cached.$gwx12_172=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sign-in-group'])
Z([[6],[[7],[3,'signIn']],[3,'status']])
Z([3,'sign-in-icon'])
Z([3,'checked'])
Z([1,true])
Z([3,'sign-in-icon error'])
Z([3,'clear'])
Z([3,'copyright'])
Z([3,'#fff'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_172);return __WXML_GLOBAL__.ops_cached.$gwx12_172
}
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={"m_./packages/ump/components/ump/coupon/description/index.wxml:util":np_12,"m_./packages/ump/helpcut/components/helpcut-status/index.wxml:util":np_13,"p_./packages/ump/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/ump/@vant/weapp/dist/cell/index.wxs":np_1,"p_./packages/ump/@vant/weapp/dist/field/index.wxs":np_2,"p_./packages/ump/@vant/weapp/dist/image/index.wxs":np_3,"p_./packages/ump/@vant/weapp/dist/nav-bar/index.wxs":np_4,"p_./packages/ump/@vant/weapp/dist/share-sheet/index.wxs":np_5,"p_./packages/ump/@vant/weapp/dist/share-sheet/options.wxs":np_6,"p_./packages/ump/@vant/weapp/dist/stepper/index.wxs":np_7,"p_./packages/ump/@vant/weapp/dist/sticky/index.wxs":np_8,"p_./packages/ump/@vant/weapp/dist/switch/index.wxs":np_9,"p_./packages/ump/@vant/weapp/dist/tabs/index.wxs":np_10,"p_./packages/ump/@vant/weapp/dist/tag/index.wxs":np_11,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/ump/@vant/weapp/dist/action-sheet/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/action-sheet/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/action-sheet/index.wxml']['utils']();

f_['./packages/ump/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/button/index.wxs");
f_['./packages/ump/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/card/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/card/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/card/index.wxml']['utils']();

f_['./packages/ump/@vant/weapp/dist/cell-group/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/cell-group/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/cell-group/index.wxml']['utils']();

f_['./packages/ump/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/cell/index.wxs");
f_['./packages/ump/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/cell/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/field/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/field/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/field/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/field/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/field/index.wxs");
f_['./packages/ump/@vant/weapp/dist/field/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/field/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/field/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_inputStyle(nv_autosize){if (nv_autosize && nv_autosize.nv_constructor === 'Object'){return(nv_style(({'nv_min-height':nv_addUnit(nv_autosize.nv_minHeight),'nv_max-height':nv_addUnit(nv_autosize.nv_maxHeight),})))};return('')};nv_module.nv_exports = ({nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/image/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/image/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/image/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/image/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/image/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/image/index.wxs");
f_['./packages/ump/@vant/weapp/dist/image/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/image/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/image/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_rootStyle(nv_data){return(nv_style([({nv_width:nv_addUnit(nv_data.nv_width),nv_height:nv_addUnit(nv_data.nv_height),'nv_border-radius':nv_addUnit(nv_data.nv_radius),}),nv_data.nv_radius ? 'overflow: hidden':null]))};var nv_FIT_MODE_MAP = ({nv_none:'center',nv_fill:'scaleToFill',nv_cover:'aspectFill',nv_contain:'aspectFit',nv_widthFix:'widthFix',nv_heightFix:'heightFix',});function nv_mode(nv_fit){return(nv_FIT_MODE_MAP[((nt_0=(nv_fit),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_mode:nv_mode,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/info/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/info/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/info/index.wxml']['utils']();

f_['./packages/ump/@vant/weapp/dist/nav-bar/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/nav-bar/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/nav-bar/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/nav-bar/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/nav-bar/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/nav-bar/index.wxs");
f_['./packages/ump/@vant/weapp/dist/nav-bar/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/nav-bar/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/nav-bar/index.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_barStyle(nv_data){return(nv_style(({'nv_z-index':nv_data.nv_zIndex,'nv_padding-top':nv_data.nv_safeAreaInsetTop ? nv_data.nv_statusBarHeight + 'px':0,})))};nv_module.nv_exports = ({nv_barStyle:nv_barStyle,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/share-sheet/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/share-sheet/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/share-sheet/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/share-sheet/index.wxs");
f_['./packages/ump/@vant/weapp/dist/share-sheet/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/share-sheet/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/share-sheet/index.wxs");
function np_5(){var nv_module={nv_exports:{}};function nv_isMulti(nv_options){if (nv_options == null || nv_options[(0)] == null){return(false)};return("Array" === nv_options.nv_constructor && "Array" === nv_options[(0)].nv_constructor)};nv_module.nv_exports = ({nv_isMulti:nv_isMulti,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/share-sheet/options.wxml']={};
f_['./packages/ump/@vant/weapp/dist/share-sheet/options.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/share-sheet/options.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/share-sheet/options.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/share-sheet/options.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/share-sheet/options.wxs");
f_['./packages/ump/@vant/weapp/dist/share-sheet/options.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/share-sheet/options.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/share-sheet/options.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_PRESET_ICONS = ['qq','link','weibo','wechat','poster','qrcode','weapp-qrcode','wechat-moments'];function nv_getIconURL(nv_icon){if (nv_PRESET_ICONS.nv_indexOf(nv_icon) !== -1){return('https://img01.yzcdn.cn/vant/share-sheet-' + nv_icon + '.png')};return(nv_icon)};nv_module.nv_exports = ({nv_getIconURL:nv_getIconURL,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/stepper/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/stepper/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/stepper/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/stepper/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/stepper/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/stepper/index.wxs");
f_['./packages/ump/@vant/weapp/dist/stepper/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/stepper/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/stepper/index.wxs");
function np_7(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_buttonStyle(nv_data){return(nv_style(({nv_width:nv_addUnit(nv_data.nv_buttonSize),nv_height:nv_addUnit(nv_data.nv_buttonSize),})))};function nv_inputStyle(nv_data){return(nv_style(({nv_width:nv_addUnit(nv_data.nv_inputWidth),nv_height:nv_addUnit(nv_data.nv_buttonSize),})))};nv_module.nv_exports = ({nv_buttonStyle:nv_buttonStyle,nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/sticky/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/sticky/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/sticky/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/sticky/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/sticky/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/sticky/index.wxs");
f_['./packages/ump/@vant/weapp/dist/sticky/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/sticky/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/sticky/index.wxs");
function np_8(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_wrapStyle(nv_data){return(nv_style(({nv_transform:nv_data.nv_transform ? 'translate3d(0, ' + nv_data.nv_transform + 'px, 0)':'',nv_top:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_offsetTop):'','nv_z-index':nv_data.nv_zIndex,})))};function nv_containerStyle(nv_data){return(nv_style(({nv_height:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_height):'','nv_z-index':nv_data.nv_zIndex,})))};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/switch/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/switch/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/switch/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/switch/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/switch/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/switch/index.wxs");
f_['./packages/ump/@vant/weapp/dist/switch/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/switch/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/switch/index.wxs");
function np_9(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_rootStyle(nv_data){var nv_currentColor = nv_data.nv_checked === nv_data.nv_activeValue ? nv_data.nv_activeColor:nv_data.nv_inactiveColor;return(nv_style(({'nv_font-size':nv_addUnit(nv_data.nv_size),'nv_background-color':nv_currentColor,})))};var nv_BLUE = '#1989fa';var nv_GRAY_DARK = '#969799';function nv_loadingColor(nv_data){return(nv_data.nv_checked === nv_data.nv_activeValue ? nv_data.nv_activeColor || nv_BLUE:nv_data.nv_inactiveColor || nv_GRAY_DARK)};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/tab/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/tab/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/tab/index.wxml']['utils']();

f_['./packages/ump/@vant/weapp/dist/tabs/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/tabs/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/tabs/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/tabs/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/tabs/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/tabs/index.wxs");
f_['./packages/ump/@vant/weapp/dist/tabs/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/tabs/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/tabs/index.wxs");
function np_10(){var nv_module={nv_exports:{}};var nv_utils = nv_require("p_./@vant/weapp/dist/wxs/utils.wxs")();var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_tabClass(nv_active,nv_ellipsis){var nv_classes = ['tab-class'];if (nv_active){nv_classes.nv_push('tab-active-class')};if (nv_ellipsis){nv_classes.nv_push('van-ellipsis')};return(nv_classes.nv_join(' '))};function nv_tabStyle(nv_data){var nv_titleColor = nv_data.nv_active ? nv_data.nv_titleActiveColor:nv_data.nv_titleInactiveColor;var nv_ellipsis = nv_data.nv_scrollable && nv_data.nv_ellipsis;if (nv_data.nv_type === 'card'){return(nv_style(({'nv_border-color':nv_data.nv_color,'nv_background-color':!nv_data.nv_disabled && nv_data.nv_active ? nv_data.nv_color:null,nv_color:nv_titleColor || (!nv_data.nv_disabled && !nv_data.nv_active ? nv_data.nv_color:null),'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};return(nv_style(({nv_color:nv_titleColor,'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};function nv_navStyle(nv_color,nv_type){return(nv_style(({'nv_border-color':nv_type === 'card' && nv_color ? nv_color:null,})))};function nv_trackStyle(nv_data){if (!nv_data.nv_animated){return('')};return(nv_style(({nv_left:-100 * nv_data.nv_currentIndex + '%','nv_transition-duration':nv_data.nv_duration + 's','nv_-webkit-transition-duration':nv_data.nv_duration + 's',})))};function nv_lineStyle(nv_data){return(nv_style(({nv_width:nv_utils.nv_addUnit(nv_data.nv_lineWidth),nv_opacity:nv_data.nv_inited ? 1:0,nv_transform:'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_-webkit-transform':'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_background-color':nv_data.nv_color,nv_height:nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_border-radius':nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,'nv_-webkit-transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,})))};nv_module.nv_exports = ({nv_tabClass:nv_tabClass,nv_tabStyle:nv_tabStyle,nv_trackStyle:nv_trackStyle,nv_lineStyle:nv_lineStyle,nv_navStyle:nv_navStyle,});return nv_module.nv_exports;}

f_['./packages/ump/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/ump/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/ump/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/ump/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/ump/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/ump/@vant/weapp/dist/tag/index.wxs");
f_['./packages/ump/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/ump/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/ump/@vant/weapp/dist/tag/index.wxs");
function np_11(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/ump/components/ump/coupon/description/index.wxml']={};
f_['./packages/ump/components/ump/coupon/description/index.wxml']['util'] =nv_require("m_./packages/ump/components/ump/coupon/description/index.wxml:util");
function np_12(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_padZero = (function (nv_num,nv_targetLength){nv_targetLength=undefined===nv_targetLength?2:nv_targetLength;var nv_str = nv_num + '';while(nv_str.nv_length < nv_targetLength){nv_str = '0' + nv_str};return(nv_str)});return nv_module.nv_exports;}

f_['./packages/ump/helpcut/components/helpcut-status/index.wxml']={};
f_['./packages/ump/helpcut/components/helpcut-status/index.wxml']['util'] =nv_require("m_./packages/ump/helpcut/components/helpcut-status/index.wxml:util");
function np_13(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_itemsFilter = (function (nv_list,nv_start,nv_end){return(nv_list.nv_slice(nv_start,nv_end))});return nv_module.nv_exports;}

var x=['./packages/ump/@vant/weapp/dist/action-sheet/index.wxml','./packages/ump/@vant/weapp/dist/button/index.wxml','./packages/ump/@vant/weapp/dist/card/index.wxml','./packages/ump/@vant/weapp/dist/cell-group/index.wxml','./packages/ump/@vant/weapp/dist/cell/index.wxml','./packages/ump/@vant/weapp/dist/count-down/index.wxml','./packages/ump/@vant/weapp/dist/field/index.wxml','./textarea.wxml','./input.wxml','./packages/ump/@vant/weapp/dist/field/input.wxml','./packages/ump/@vant/weapp/dist/field/textarea.wxml','./packages/ump/@vant/weapp/dist/image/index.wxml','./packages/ump/@vant/weapp/dist/info/index.wxml','./packages/ump/@vant/weapp/dist/nav-bar/index.wxml','./packages/ump/@vant/weapp/dist/share-sheet/index.wxml','./packages/ump/@vant/weapp/dist/share-sheet/options.wxml','./packages/ump/@vant/weapp/dist/stepper/index.wxml','./packages/ump/@vant/weapp/dist/sticky/index.wxml','./packages/ump/@vant/weapp/dist/switch/index.wxml','./packages/ump/@vant/weapp/dist/tab/index.wxml','./packages/ump/@vant/weapp/dist/tabs/index.wxml','./packages/ump/@vant/weapp/dist/tag/index.wxml','./packages/ump/apps/cards/index.wxml','./packages/ump/apps/crazy/help/index.wxml','./packages/ump/apps/crazy/index.wxml','./packages/ump/apps/shake/index.wxml','./packages/ump/apps/zodiac/index.wxml','./packages/ump/bargain-purchase/home/index.wxml','./packages/ump/blind-box/auth/index.wxml','./packages/ump/bundle-purchase/goods-list/index.wxml','./packages/ump/carve-coupon/components/activity-card/index.wxml','./packages/ump/carve-coupon/components/activity-pop/index.wxml','./packages/ump/carve-coupon/components/avatar-list/index.wxml','./packages/ump/carve-coupon/components/goods-item/index.wxml','./packages/ump/carve-coupon/components/goods-list/index.wxml','./packages/ump/carve-coupon/components/header/index.wxml','./packages/ump/carve-coupon/components/join-carousel/index.wxml','./packages/ump/carve-coupon/components/user-list/index.wxml','./packages/ump/carve-coupon/index.wxml','./packages/ump/collect-gift/home/components/uploader/index.wxml','./packages/ump/collect-gift/home/index.wxml','./packages/ump/common/components/icon/index.wxml','./packages/ump/common/components/subscribe-message/index.wxml','./packages/ump/common/components/theme-view/index.wxml','./packages/ump/common/products-featured/index.wxml','./packages/ump/common/rewards-list/index.wxml','./packages/ump/components/account/simple-popup/index.wxml','./packages/ump/components/animate-number/index.wxml','./packages/ump/components/empty/index.wxml','./packages/ump/components/follow-popup/index.wxml','./packages/ump/components/goods-recommend/index.wxml','./packages/ump/components/message/subscribe-message/index.wxml','./packages/ump/components/subscribe-fail-popup/index.wxml','./packages/ump/components/ump/coupon/actions/button/index.wxml','./packages/ump/components/ump/coupon/actions/checkbox/index.wxml','./packages/ump/components/ump/coupon/actions/stamp/index.wxml','./packages/ump/components/ump/coupon/actions/status/index.wxml','./packages/ump/components/ump/coupon/content/content-body/index.wxml','./packages/ump/components/ump/coupon/content/content-box/index.wxml','./packages/ump/components/ump/coupon/coupon-box/index.wxml','./packages/ump/components/ump/coupon/description/index.wxml','./packages/ump/components/ump/coupon/discount-info/discount-body/index.wxml','./packages/ump/components/ump/coupon/discount-info/discount-box/index.wxml','./packages/ump/components/ump/coupon/index.wxml','./packages/ump/components/ump/guide-button/index.wxml','./packages/ump/coupon-pack/fetch/index.wxml','./packages/ump/discount-packages/components/goods-item/index.wxml','./packages/ump/discount-packages/components/sku-header-price/index.wxml','./packages/ump/discount-packages/components/submit-bar/index.wxml','./packages/ump/discount-packages/index.wxml','./packages/ump/fission/index.wxml','./packages/ump/gift/cart/index.wxml','./packages/ump/gift/components/gift-header/index.wxml','./packages/ump/gift/components/goods-item/index.wxml','./packages/ump/gift/components/order-cell-group/index.wxml','./packages/ump/gift/components/order-cell/index.wxml','./packages/ump/gift/gift-list/index.wxml','./packages/ump/gift/goods-list/index.wxml','./packages/ump/gift/open-gift/index.wxml','./packages/ump/gift/share/components/action-btn/index.wxml','./packages/ump/gift/share/components/address-bar/index.wxml','./packages/ump/gift/share/components/gift-goods/index.wxml','./packages/ump/gift/share/components/lottery-status/index.wxml','./packages/ump/gift/share/components/message-input/index.wxml','./packages/ump/gift/share/components/user-list/index.wxml','./packages/ump/gift/share/index.wxml','./packages/ump/gift/using-tips/instructions/index.wxml','./packages/ump/gift/using-tips/rules/index.wxml','./packages/ump/handsel-expand/index.wxml','./packages/ump/helpcut/components/activity-card/index.wxml','./packages/ump/helpcut/components/activity-coupon/index.wxml','./packages/ump/helpcut/components/activity-header/index.wxml','./packages/ump/helpcut/components/activity-records/index.wxml','./packages/ump/helpcut/components/activity-status/index.wxml','./packages/ump/helpcut/components/bargain-rule/index.wxml','./packages/ump/helpcut/components/bargain-user/index.wxml','./packages/ump/helpcut/components/fixed-sku-price/index.wxml','./packages/ump/helpcut/components/helpcut-firstcut/index.wxml','./packages/ump/helpcut/components/helpcut-goods/index.wxml','./packages/ump/helpcut/components/helpcut-invite-post/index.wxml','./packages/ump/helpcut/components/helpcut-popup/index.wxml','./packages/ump/helpcut/components/helpcut-records/index.wxml','./packages/ump/helpcut/components/helpcut-status/index.wxml','./packages/ump/helpcut/components/helpcut-success/index.wxml','./packages/ump/helpcut/components/initiator-info/index.wxml','./packages/ump/helpcut/components/invite-post/index.wxml','./packages/ump/helpcut/index.wxml','./packages/ump/in-sourcing-fission/index.wxml','./packages/ump/integral-store/coupon/index.wxml','./packages/ump/integral-store/index.wxml','./packages/ump/lottery-code/components/draw-notice/index.wxml','./packages/ump/lottery-code/components/goods-card/index.wxml','./packages/ump/lottery-code/components/goods-item/index.wxml','./packages/ump/lottery-code/components/main-btns/index.wxml','./packages/ump/lottery-code/components/my-code/index.wxml','./packages/ump/lottery-code/components/pop-container/index.wxml','./packages/ump/lottery-code/components/rules-content/index.wxml','./packages/ump/lottery-code/components/task-item/index.wxml','./packages/ump/lottery-code/components/tips-content/index.wxml','./packages/ump/lottery-code/components/title-bar/index.wxml','./packages/ump/lottery-code/components/to-buy/index.wxml','./packages/ump/lottery-code/components/to-feature/index.wxml','./packages/ump/lottery-code/components/to-follow/index.wxml','./packages/ump/lottery-code/components/user-item/index.wxml','./packages/ump/lottery-code/containers/code-pop/index.wxml','./packages/ump/lottery-code/containers/code-sku/index.wxml','./packages/ump/lottery-code/containers/description-wrap/index.wxml','./packages/ump/lottery-code/containers/end-card/index.wxml','./packages/ump/lottery-code/containers/goods-list/index.wxml','./packages/ump/lottery-code/containers/handsel-pop/index.wxml','./packages/ump/lottery-code/containers/header-wrap/index.wxml','./packages/ump/lottery-code/containers/navigation-bar/index.wxml','./packages/ump/lottery-code/containers/prize-pop/index.wxml','./packages/ump/lottery-code/containers/share-pop/index.wxml','./packages/ump/lottery-code/containers/task-list/index.wxml','./packages/ump/lottery-code/containers/winner-list/index.wxml','./packages/ump/lottery-code/index.wxml','./packages/ump/meet-reduce-goods/index.wxml','./packages/ump/membercard-groupon/index.wxml','./packages/ump/new-lottery/casino/components/detail/index.wxml','./packages/ump/new-lottery/casino/components/fail-popup/index.wxml','./packages/ump/new-lottery/casino/components/list-container/index.wxml','./packages/ump/new-lottery/casino/components/result/index.wxml','./packages/ump/new-lottery/casino/components/roulette/index.wxml','./packages/ump/new-lottery/casino/components/start-date/index.wxml','./packages/ump/new-lottery/casino/components/task-item/index.wxml','./packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.wxml','./packages/ump/new-lottery/casino/components/winner/index.wxml','./packages/ump/new-lottery/casino/index.wxml','./packages/ump/new-lottery/list/index.wxml','./packages/ump/periodbuy-list/index.wxml','./packages/ump/pintuan/detail/index.wxml','./packages/ump/pintuan/playing-instruction/index.wxml','./packages/ump/plusbuy/index.wxml','./packages/ump/presents/index.wxml','./packages/ump/second-half-discount/index.wxml','./packages/ump/share-benefit/components/share-card/index.wxml','./packages/ump/share-benefit/index.wxml','./packages/ump/sign-in/index.wxml','./packages/ump/split-coupon-friend/components/activity-info/index.wxml','./packages/ump/split-coupon-friend/components/friend-avatar/index.wxml','./packages/ump/split-coupon-friend/components/friend-popup/index.wxml','./packages/ump/split-coupon-friend/components/recommend/index.wxml','./packages/ump/split-coupon-friend/components/rule/index.wxml','./packages/ump/split-coupon-friend/components/share-pop/index.wxml','./packages/ump/split-coupon-friend/components/start-time/index.wxml','./packages/ump/split-coupon-friend/index.wxml','./packages/ump/welike/index.wxml','./packages/ump/wine-tasting/activity/index.wxml','./packages/ump/wine-tasting/components/abnormal/index.wxml','./packages/ump/wine-tasting/components/applied-popup/index.wxml','./packages/ump/wine-tasting/components/desc-card/index.wxml','./packages/ump/wine-tasting/components/submit-popup/index.wxml','./packages/ump/wine-tasting/sign-in/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_1()
var oB=_mz(z,'b',['bind:close',0,'closeOnClickOverlay',1,'customClass',1,'overlay',2,'position',3,'round',4,'safeAreaInsetBottom',5,'show',6,'zIndex',7],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'a',['bind:click',10,'customClass',1,'name',2],[],e,s,gg)
_(xC,hG)
}
var oD=_v()
_(oB,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,14,e,s,gg)){fE.wxVkey=1
var oH=_v()
_(fE,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_mz(z,'button',['appParameter',17,'bindcontact',1,'binderror',2,'bindgetphonenumber',3,'bindgetuserinfo',4,'bindlaunchapp',5,'bindopensetting',6,'bindtap',7,'class',8,'data-index',9,'hoverClass',10,'lang',11,'openType',12,'sendMessageImg',13,'sendMessagePath',14,'sendMessageTitle',15,'sessionFrom',16,'showMessageCard',17,'style',18],[],lK,oJ,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,36,lK,oJ,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
if(_oz(z,37,lK,oJ,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
else{bO.wxVkey=2
var xQ=_mz(z,'c',['customClass',39,'size',1],[],lK,oJ,gg)
_(bO,xQ)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,15,cI,e,s,gg,oH,'item','index','index')
}
var oR=_n('slot')
_(oB,oR)
var cF=_v()
_(oB,cF)
if(_oz(z,41,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx12_2()
var cT=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,26,e,s,gg)){hU.wxVkey=1
var cW=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(hU,cW)
var oV=_v()
_(hU,oV)
if(_oz(z,31,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
else{hU.wxVkey=2
var oX=_v()
_(hU,oX)
if(_oz(z,33,e,s,gg)){oX.wxVkey=1
var lY=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(oX,lY)
}
var aZ=_n('slot')
_(hU,aZ)
oX.wxXCkey=1
oX.wxXCkey=3
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
_(r,cT)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx12_3()
var e2=_n('view')
_rz(z,e2,'class',0,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',1,e,s,gg)
var o4=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,4,e,s,gg)){x5.wxVkey=1
}
else{x5.wxVkey=2
var f7=_n('slot')
_rz(z,f7,'name',6,e,s,gg)
_(x5,f7)
}
var o6=_v()
_(o4,o6)
if(_oz(z,7,e,s,gg)){o6.wxVkey=1
var c8=_mz(z,'a',['customClass',8,'mark',1,'type',2],[],e,s,gg)
_(o6,c8)
}
else{o6.wxVkey=2
var h9=_n('slot')
_rz(z,h9,'name',12,e,s,gg)
_(o6,h9)
}
x5.wxXCkey=1
o6.wxXCkey=1
o6.wxXCkey=3
_(b3,o4)
var o0=_n('view')
_rz(z,o0,'class',13,e,s,gg)
var cAB=_n('view')
var oBB=_v()
_(cAB,oBB)
if(_oz(z,14,e,s,gg)){oBB.wxVkey=1
}
else{oBB.wxVkey=2
var aDB=_n('slot')
_rz(z,aDB,'name',16,e,s,gg)
_(oBB,aDB)
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,17,e,s,gg)){lCB.wxVkey=1
}
else{lCB.wxVkey=2
var tEB=_n('slot')
_rz(z,tEB,'name',19,e,s,gg)
_(lCB,tEB)
}
var eFB=_n('slot')
_rz(z,eFB,'name',20,e,s,gg)
_(cAB,eFB)
oBB.wxXCkey=1
lCB.wxXCkey=1
_(o0,cAB)
var bGB=_n('view')
_rz(z,bGB,'class',21,e,s,gg)
var fKB=_n('slot')
_rz(z,fKB,'name',22,e,s,gg)
_(bGB,fKB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,23,e,s,gg)){oHB.wxVkey=1
}
else{oHB.wxVkey=2
var cLB=_n('slot')
_rz(z,cLB,'name',25,e,s,gg)
_(oHB,cLB)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,26,e,s,gg)){xIB.wxVkey=1
}
else{xIB.wxVkey=2
var hMB=_n('slot')
_rz(z,hMB,'name',28,e,s,gg)
_(xIB,hMB)
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,29,e,s,gg)){oJB.wxVkey=1
}
else{oJB.wxVkey=2
var oNB=_n('slot')
_rz(z,oNB,'name',31,e,s,gg)
_(oJB,oNB)
}
var cOB=_n('slot')
_rz(z,cOB,'name',32,e,s,gg)
_(bGB,cOB)
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
_(o0,bGB)
_(b3,o0)
_(e2,b3)
var oPB=_n('slot')
_rz(z,oPB,'name',33,e,s,gg)
_(e2,oPB)
_(r,e2)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx12_4()
var aRB=_v()
_(r,aRB)
if(_oz(z,0,e,s,gg)){aRB.wxVkey=1
}
var tSB=_n('slot')
_(r,tSB)
aRB.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx12_5()
var bUB=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,5,e,s,gg)){oVB.wxVkey=1
var oXB=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(oVB,oXB)
}
else{oVB.wxVkey=2
var fYB=_n('slot')
_rz(z,fYB,'name',10,e,s,gg)
_(oVB,fYB)
}
var cZB=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,13,e,s,gg)){h1B.wxVkey=1
}
else{h1B.wxVkey=2
var c3B=_n('slot')
_rz(z,c3B,'name',15,e,s,gg)
_(h1B,c3B)
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,16,e,s,gg)){o2B.wxVkey=1
var o4B=_n('view')
_rz(z,o4B,'class',17,e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,18,e,s,gg)){l5B.wxVkey=1
var a6B=_n('slot')
_rz(z,a6B,'name',19,e,s,gg)
_(l5B,a6B)
}
else if(_oz(z,20,e,s,gg)){l5B.wxVkey=2
}
l5B.wxXCkey=1
_(o2B,o4B)
}
h1B.wxXCkey=1
o2B.wxXCkey=1
_(bUB,cZB)
var t7B=_n('view')
_rz(z,t7B,'class',21,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,22,e,s,gg)){e8B.wxVkey=1
}
else{e8B.wxVkey=2
var b9B=_n('slot')
_(e8B,b9B)
}
e8B.wxXCkey=1
_(bUB,t7B)
var xWB=_v()
_(bUB,xWB)
if(_oz(z,24,e,s,gg)){xWB.wxVkey=1
var o0B=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(xWB,o0B)
}
else{xWB.wxVkey=2
var xAC=_n('slot')
_rz(z,xAC,'name',29,e,s,gg)
_(xWB,xAC)
}
var oBC=_n('slot')
_rz(z,oBC,'name',30,e,s,gg)
_(bUB,oBC)
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
_(r,bUB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx12_6()
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,1,e,s,gg)){hEC.wxVkey=1
var oFC=_n('slot')
_(hEC,oFC)
}
else{hEC.wxVkey=2
}
hEC.wxXCkey=1
_(r,cDC)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx12_7()
var oHC=_mz(z,'van-cell',['arrowDirection',0,'border',1,'center',1,'clickable',2,'customClass',3,'customStyle',4,'icon',5,'isLink',6,'required',7,'size',8,'titleStyle',9,'titleWidth',10],[],e,s,gg)
var eLC=_mz(z,'slot',['name',12,'slot',1],[],e,s,gg)
_(oHC,eLC)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,14,e,s,gg)){lIC.wxVkey=1
}
else{lIC.wxVkey=2
var bMC=_mz(z,'slot',['name',16,'slot',1],[],e,s,gg)
_(lIC,bMC)
}
var oNC=_n('view')
_rz(z,oNC,'class',18,e,s,gg)
var fQC=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var cRC=_n('slot')
_rz(z,cRC,'name',21,e,s,gg)
_(fQC,cRC)
_(oNC,fQC)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,22,e,s,gg)){xOC.wxVkey=1
var hSC=e_[x[6]].j
_ic(x[7],e_,x[6],e,s,xOC,gg);
hSC.pop()
}
else{xOC.wxVkey=2
var oTC=e_[x[6]].j
_ic(x[8],e_,x[6],e,s,xOC,gg);
oTC.pop()
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,24,e,s,gg)){oPC.wxVkey=1
var cUC=_mz(z,'van-icon',['catch:touchstart',25,'class',1,'name',2],[],e,s,gg)
_(oPC,cUC)
}
var oVC=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,30,e,s,gg)){lWC.wxVkey=1
var aXC=_mz(z,'van-icon',['class',31,'customClass',1,'name',2],[],e,s,gg)
_(lWC,aXC)
}
var tYC=_n('slot')
_rz(z,tYC,'name',34,e,s,gg)
_(oVC,tYC)
var eZC=_n('slot')
_rz(z,eZC,'name',35,e,s,gg)
_(oVC,eZC)
lWC.wxXCkey=1
lWC.wxXCkey=3
_(oNC,oVC)
var b1C=_n('slot')
_rz(z,b1C,'name',36,e,s,gg)
_(oNC,b1C)
xOC.wxXCkey=1
oPC.wxXCkey=1
oPC.wxXCkey=3
_(oHC,oNC)
var aJC=_v()
_(oHC,aJC)
if(_oz(z,37,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(oHC,tKC)
if(_oz(z,38,e,s,gg)){tKC.wxVkey=1
}
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
_(r,oHC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx12_8()
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx12_9()
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx12_10()
var f5C=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,3,e,s,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,4,e,s,gg)){h7C.wxVkey=1
var c9C=_n('view')
_rz(z,c9C,'class',5,e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,6,e,s,gg)){o0C.wxVkey=1
var lAD=_n('slot')
_rz(z,lAD,'name',7,e,s,gg)
_(o0C,lAD)
}
else{o0C.wxVkey=2
var aBD=_mz(z,'a',['customClass',9,'name',1],[],e,s,gg)
_(o0C,aBD)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
_(h7C,c9C)
}
var o8C=_v()
_(f5C,o8C)
if(_oz(z,11,e,s,gg)){o8C.wxVkey=1
var tCD=_n('view')
_rz(z,tCD,'class',12,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,13,e,s,gg)){eDD.wxVkey=1
var bED=_n('slot')
_rz(z,bED,'name',14,e,s,gg)
_(eDD,bED)
}
else{eDD.wxVkey=2
var oFD=_mz(z,'a',['customClass',16,'name',1],[],e,s,gg)
_(eDD,oFD)
}
eDD.wxXCkey=1
eDD.wxXCkey=3
_(o8C,tCD)
}
c6C.wxXCkey=1
h7C.wxXCkey=1
h7C.wxXCkey=3
o8C.wxXCkey=1
o8C.wxXCkey=3
_(r,f5C)
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx12_11()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx12_12()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
}
var hKD=_n('view')
_rz(z,hKD,'class',1,e,s,gg)
var oLD=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,4,e,s,gg)){cMD.wxVkey=1
var oND=_v()
_(cMD,oND)
if(_oz(z,5,e,s,gg)){oND.wxVkey=1
var aPD=_mz(z,'a',['customClass',6,'name',1,'size',2],[],e,s,gg)
_(oND,aPD)
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,9,e,s,gg)){lOD.wxVkey=1
}
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
}
else{cMD.wxVkey=2
var tQD=_n('slot')
_rz(z,tQD,'name',11,e,s,gg)
_(cMD,tQD)
}
cMD.wxXCkey=1
cMD.wxXCkey=3
_(hKD,oLD)
var eRD=_n('view')
_rz(z,eRD,'class',12,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,13,e,s,gg)){bSD.wxVkey=1
}
else{bSD.wxVkey=2
var oTD=_n('slot')
_rz(z,oTD,'name',15,e,s,gg)
_(bSD,oTD)
}
bSD.wxXCkey=1
_(hKD,eRD)
var xUD=_mz(z,'view',['bind:tap',16,'class',1],[],e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,18,e,s,gg)){oVD.wxVkey=1
}
else{oVD.wxVkey=2
var fWD=_n('slot')
_rz(z,fWD,'name',20,e,s,gg)
_(oVD,fWD)
}
oVD.wxXCkey=1
_(hKD,xUD)
_(r,hKD)
cJD.wxXCkey=1
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx12_13()
var hYD=_mz(z,'a',['bind:click-overlay',0,'bind:close',1,'class',1,'closeOnClickOverlay',2,'duration',3,'overlay',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9,'zIndex',10],[],e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',12,e,s,gg)
var a4D=_n('slot')
_rz(z,a4D,'name',13,e,s,gg)
_(c1D,a4D)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,14,e,s,gg)){o2D.wxVkey=1
}
var t5D=_n('slot')
_rz(z,t5D,'name',15,e,s,gg)
_(c1D,t5D)
var l3D=_v()
_(c1D,l3D)
if(_oz(z,16,e,s,gg)){l3D.wxVkey=1
}
o2D.wxXCkey=1
l3D.wxXCkey=1
_(hYD,c1D)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,17,e,s,gg)){oZD.wxVkey=1
var e6D=_v()
_(oZD,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_mz(z,'b',['bind:select',20,'options',1,'showBorder',2],[],x9D,o8D,gg)
_(o0D,cBE)
return o0D
}
e6D.wxXCkey=4
_2z(z,18,b7D,e,s,gg,e6D,'item','index','index')
}
else{oZD.wxVkey=2
var hCE=_mz(z,'b',['bind:select',24,'options',1],[],e,s,gg)
_(oZD,hCE)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
oZD.wxXCkey=3
_(r,hYD)
return r
}
e_[x[14]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx12_14()
var cEE=_v()
_(r,cEE)
var oFE=function(aHE,lGE,tIE,gg){
var bKE=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],aHE,lGE,gg)
var oLE=_mz(z,'button',['class',5,'openType',1],[],aHE,lGE,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,7,aHE,lGE,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,8,aHE,lGE,gg)){oNE.wxVkey=1
}
xME.wxXCkey=1
oNE.wxXCkey=1
_(bKE,oLE)
_(tIE,bKE)
return tIE
}
cEE.wxXCkey=2
_2z(z,0,oFE,e,s,gg,cEE,'item','index','index')
return r
}
e_[x[15]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx12_15()
var cPE=_n('view')
_rz(z,cPE,'class',0,e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,1,e,s,gg)){hQE.wxVkey=1
var cSE=_mz(z,'view',['bind:tap',2,'bind:touchend',1,'bind:touchstart',2,'class',3,'data-type',4,'hoverClass',5,'hoverStayTime',6,'style',7],[],e,s,gg)
var oTE=_n('slot')
_rz(z,oTE,'name',10,e,s,gg)
_(cSE,oTE)
_(hQE,cSE)
}
var oRE=_v()
_(cPE,oRE)
if(_oz(z,11,e,s,gg)){oRE.wxVkey=1
var lUE=_mz(z,'view',['bind:tap',12,'bind:touchend',1,'bind:touchstart',2,'class',3,'data-type',4,'hoverClass',5,'hoverStayTime',6,'style',7],[],e,s,gg)
var aVE=_n('slot')
_rz(z,aVE,'name',20,e,s,gg)
_(lUE,aVE)
_(oRE,lUE)
}
hQE.wxXCkey=1
oRE.wxXCkey=1
_(r,cPE)
return r
}
e_[x[16]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx12_16()
var eXE=_n('slot')
_(r,eXE)
return r
}
e_[x[17]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx12_17()
var oZE=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,3,e,s,gg)){x1E.wxVkey=1
var o2E=_mz(z,'a',['color',4,'customClass',1],[],e,s,gg)
_(x1E,o2E)
}
x1E.wxXCkey=1
x1E.wxXCkey=3
_(r,oZE)
return r
}
e_[x[18]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx12_18()
var c4E=_v()
_(r,c4E)
if(_oz(z,0,e,s,gg)){c4E.wxVkey=1
var h5E=_n('slot')
_(c4E,h5E)
}
c4E.wxXCkey=1
return r
}
e_[x[19]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx12_19()
var c7E=_n('view')
_rz(z,c7E,'class',0,e,s,gg)
var o8E=_mz(z,'b',['bind:scroll',1,'container',1,'disabled',2,'offsetTop',3,'zIndex',4],[],e,s,gg)
var l9E=_n('view')
_rz(z,l9E,'class',6,e,s,gg)
var a0E=_n('slot')
_rz(z,a0E,'name',7,e,s,gg)
_(l9E,a0E)
var tAF=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,10,e,s,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(tAF,bCF)
var oDF=function(oFF,xEF,fGF,gg){
var hIF=_mz(z,'view',['bind:tap',13,'class',1,'data-index',2,'style',3],[],oFF,xEF,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,17,oFF,xEF,gg)){oJF.wxVkey=1
var cKF=_mz(z,'a',['customClass',18,'dot',1,'info',2],[],oFF,xEF,gg)
_(oJF,cKF)
}
oJF.wxXCkey=1
oJF.wxXCkey=3
_(fGF,hIF)
return fGF
}
bCF.wxXCkey=4
_2z(z,11,oDF,e,s,gg,bCF,'item','index','index')
eBF.wxXCkey=1
_(l9E,tAF)
var oLF=_n('slot')
_rz(z,oLF,'name',21,e,s,gg)
_(l9E,oLF)
_(o8E,l9E)
_(c7E,o8E)
var lMF=_mz(z,'view',['bind:touchcancel',22,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4],[],e,s,gg)
var aNF=_n('slot')
_(lMF,aNF)
_(c7E,lMF)
_(r,c7E)
return r
}
e_[x[20]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx12_20()
var ePF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oRF=_n('slot')
_(ePF,oRF)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,2,e,s,gg)){bQF.wxVkey=1
var xSF=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(bQF,xSF)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
_(r,ePF)
return r
}
e_[x[21]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx12_21()
var fUF=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,fUF)
var cVF=_n('b')
_rz(z,cVF,'noAutoAuth',2,e,s,gg)
_(r,cVF)
return r
}
e_[x[22]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx12_22()
var oXF=_mz(z,'a',['bind:message',0,'src',1],[],e,s,gg)
_(r,oXF)
var cYF=_n('b')
_rz(z,cYF,'noAutoAuth',2,e,s,gg)
_(r,cYF)
return r
}
e_[x[23]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx12_23()
var l1F=_mz(z,'a',['bind:message',0,'src',1],[],e,s,gg)
_(r,l1F)
var a2F=_n('b')
_rz(z,a2F,'noAutoAuth',2,e,s,gg)
_(r,a2F)
return r
}
e_[x[24]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx12_24()
var e4F=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,e4F)
var b5F=_n('b')
_rz(z,b5F,'noAutoAuth',2,e,s,gg)
_(r,b5F)
return r
}
e_[x[25]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx12_25()
var x7F=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,x7F)
var o8F=_n('b')
_rz(z,o8F,'noAutoAuth',2,e,s,gg)
_(r,o8F)
return r
}
e_[x[26]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx12_26()
return r
}
e_[x[27]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx12_27()
var hAG=_mz(z,'a',['bind:message',0,'src',1],[],e,s,gg)
_(r,hAG)
var oBG=_n('b')
_rz(z,oBG,'noAutoAuth',2,e,s,gg)
_(r,oBG)
return r
}
e_[x[28]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx12_28()
var oDG=_mz(z,'a',['bind:message',0,'src',1],[],e,s,gg)
_(r,oDG)
var lEG=_n('b')
_rz(z,lEG,'noAutoAuth',2,e,s,gg)
_(r,lEG)
return r
}
e_[x[29]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx12_29()
var tGG=_n('view')
_rz(z,tGG,'class',0,e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,1,e,s,gg)){eHG.wxVkey=1
}
var fMG=_n('slot')
_rz(z,fMG,'name',2,e,s,gg)
_(tGG,fMG)
var bIG=_v()
_(tGG,bIG)
if(_oz(z,3,e,s,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(tGG,oJG)
if(_oz(z,4,e,s,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(tGG,xKG)
if(_oz(z,5,e,s,gg)){xKG.wxVkey=1
}
var cNG=_n('slot')
_rz(z,cNG,'name',6,e,s,gg)
_(tGG,cNG)
var oLG=_v()
_(tGG,oLG)
if(_oz(z,7,e,s,gg)){oLG.wxVkey=1
var hOG=_v()
_(oLG,hOG)
var oPG=function(oRG,cQG,lSG,gg){
var tUG=_n('view')
var eVG=_v()
_(tUG,eVG)
if(_oz(z,11,oRG,cQG,gg)){eVG.wxVkey=1
var bWG=_mz(z,'a',['bind:next',12,'btnClass',1,'data-item',2,'scene',3,'subscribeScene',4],[],oRG,cQG,gg)
_(eVG,bWG)
}
else{eVG.wxVkey=2
}
eVG.wxXCkey=1
eVG.wxXCkey=3
_(lSG,tUG)
return lSG
}
hOG.wxXCkey=4
_2z(z,9,oPG,e,s,gg,hOG,'btn','index','{{ btn.key }}')
}
eHG.wxXCkey=1
bIG.wxXCkey=1
oJG.wxXCkey=1
xKG.wxXCkey=1
oLG.wxXCkey=1
oLG.wxXCkey=3
_(r,tGG)
return r
}
e_[x[30]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx12_30()
var xYG=_v()
_(r,xYG)
if(_oz(z,0,e,s,gg)){xYG.wxVkey=1
var oZG=_mz(z,'a',['bind:close',1,'customClass',1,'show',2],[],e,s,gg)
var f1G=_n('view')
_rz(z,f1G,'class',4,e,s,gg)
var h3G=_mz(z,'b',['bind:tap',5,'class',1,'name',2],[],e,s,gg)
_(f1G,h3G)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,8,e,s,gg)){c2G.wxVkey=1
}
c2G.wxXCkey=1
_(oZG,f1G)
var o4G=_n('view')
_rz(z,o4G,'class',9,e,s,gg)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,10,e,s,gg)){c5G.wxVkey=1
var a8G=_v()
_(c5G,a8G)
if(_oz(z,11,e,s,gg)){a8G.wxVkey=1
}
a8G.wxXCkey=1
}
var o6G=_v()
_(o4G,o6G)
if(_oz(z,12,e,s,gg)){o6G.wxVkey=1
}
var l7G=_v()
_(o4G,l7G)
if(_oz(z,13,e,s,gg)){l7G.wxVkey=1
}
c5G.wxXCkey=1
o6G.wxXCkey=1
l7G.wxXCkey=1
_(oZG,o4G)
_(xYG,oZG)
}
xYG.wxXCkey=1
xYG.wxXCkey=3
return r
}
e_[x[31]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx12_31()
return r
}
e_[x[32]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx12_32()
var bAH=_v()
_(r,bAH)
if(_oz(z,0,e,s,gg)){bAH.wxVkey=1
}
bAH.wxXCkey=1
return r
}
e_[x[33]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx12_33()
var xCH=_v()
_(r,xCH)
if(_oz(z,0,e,s,gg)){xCH.wxVkey=1
var oDH=_v()
_(xCH,oDH)
var fEH=function(hGH,cFH,oHH,gg){
var oJH=_mz(z,'a',['class',3,'goods',1,'goodsIndex',2],[],hGH,cFH,gg)
_(oHH,oJH)
return oHH
}
oDH.wxXCkey=4
_2z(z,1,fEH,e,s,gg,oDH,'item','index','{{ index }}')
}
xCH.wxXCkey=1
xCH.wxXCkey=3
return r
}
e_[x[34]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx12_34()
var aLH=_n('view')
_rz(z,aLH,'class',0,e,s,gg)
var tMH=_n('a')
_(aLH,tMH)
var eNH=_mz(z,'b',['customClass',1,'position',1,'round',2,'show',3],[],e,s,gg)
_(aLH,eNH)
_(r,aLH)
return r
}
e_[x[35]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx12_35()
var oPH=_v()
_(r,oPH)
var xQH=function(fSH,oRH,cTH,gg){
var oVH=_v()
_(cTH,oVH)
if(_oz(z,3,fSH,oRH,gg)){oVH.wxVkey=1
}
oVH.wxXCkey=1
return cTH
}
oPH.wxXCkey=2
_2z(z,1,xQH,e,s,gg,oPH,'tradeRecord','index','{{ index }}')
return r
}
e_[x[36]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx12_36()
var oXH=_v()
_(r,oXH)
if(_oz(z,0,e,s,gg)){oXH.wxVkey=1
var lYH=_v()
_(oXH,lYH)
var aZH=function(e2H,t1H,b3H,gg){
var x5H=_v()
_(b3H,x5H)
if(_oz(z,3,e2H,t1H,gg)){x5H.wxVkey=1
}
x5H.wxXCkey=1
return b3H
}
lYH.wxXCkey=2
_2z(z,1,aZH,e,s,gg,lYH,'item','index','{{ index }}')
}
oXH.wxXCkey=1
return r
}
e_[x[37]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx12_37()
var f7H=_n('a')
var c8H=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h9H=_n('e')
_(c8H,h9H)
var o0H=_n('b')
var cAI=_v()
_(o0H,cAI)
if(_oz(z,2,e,s,gg)){cAI.wxVkey=1
var oBI=_n('g')
_rz(z,oBI,'slot',3,e,s,gg)
_(cAI,oBI)
}
cAI.wxXCkey=1
cAI.wxXCkey=3
_(c8H,o0H)
var lCI=_n('f')
_(c8H,lCI)
var aDI=_n('d')
_(c8H,aDI)
var tEI=_n('c')
_(c8H,tEI)
_(f7H,c8H)
_(r,f7H)
return r
}
e_[x[38]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx12_38()
var bGI=_v()
_(r,bGI)
if(_oz(z,0,e,s,gg)){bGI.wxVkey=1
}
else{bGI.wxVkey=2
var xII=_mz(z,'view',['catchtap',2,'class',1,'data-event',2,'style',3],[],e,s,gg)
var oJI=_mz(z,'a',['class',6,'customClass',1,'name',2,'style',3],[],e,s,gg)
_(xII,oJI)
_(bGI,xII)
}
var oHI=_v()
_(r,oHI)
if(_oz(z,10,e,s,gg)){oHI.wxVkey=1
var fKI=_mz(z,'view',['catchtap',11,'data-event',1],[],e,s,gg)
var cLI=_n('slot')
_rz(z,cLI,'name',13,e,s,gg)
_(fKI,cLI)
_(oHI,fKI)
}
else{oHI.wxVkey=2
var hMI=_n('slot')
_rz(z,hMI,'name',15,e,s,gg)
_(oHI,hMI)
}
var oNI=_n('b')
_rz(z,oNI,'id',16,e,s,gg)
_(r,oNI)
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
return r
}
e_[x[39]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx12_39()
var oPI=_n('view')
var lQI=_mz(z,'a',['class',0,'fixedBottom',1],[],e,s,gg)
var aRI=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,4,e,s,gg)){tSI.wxVkey=1
var eTI=_mz(z,'c',['class',5,'name',1],[],e,s,gg)
_(tSI,eTI)
var bUI=_mz(z,'d',['binduploadFileFailure',7,'binduploadFileSuccess',1,'containerClass',2,'size',3,'uploadedImageClass',4],[],e,s,gg)
_(tSI,bUI)
var oVI=_mz(z,'g',['authTypeList',12,'isOnce',1],[],e,s,gg)
var xWI=_n('b')
_rz(z,xWI,'type',14,e,s,gg)
var oXI=_mz(z,'h',['bindclick',15,'customClass',1,'disabled',2,'size',3,'type',4],[],e,s,gg)
_(xWI,oXI)
_(oVI,xWI)
_(tSI,oVI)
}
else if(_oz(z,20,e,s,gg)){tSI.wxVkey=2
var fYI=_n('view')
_rz(z,fYI,'class',21,e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,22,e,s,gg)){cZI.wxVkey=1
var h1I=_mz(z,'h',['bindclick',23,'customClass',1],[],e,s,gg)
_(cZI,h1I)
}
var o2I=_mz(z,'h',['bindclick',25,'customClass',1],[],e,s,gg)
_(fYI,o2I)
cZI.wxXCkey=1
cZI.wxXCkey=3
_(tSI,fYI)
}
else if(_oz(z,27,e,s,gg)){tSI.wxVkey=3
var c3I=_mz(z,'e',['customClass',28,'isMultiOnlineShop',1,'rewardData',2],[],e,s,gg)
_(tSI,c3I)
}
tSI.wxXCkey=1
tSI.wxXCkey=3
tSI.wxXCkey=3
tSI.wxXCkey=3
_(lQI,aRI)
_(oPI,lQI)
var o4I=_n('i')
_rz(z,o4I,'id',31,e,s,gg)
_(oPI,o4I)
var l5I=_n('j')
_rz(z,l5I,'id',32,e,s,gg)
_(oPI,l5I)
var a6I=_mz(z,'f',['bind:close',33,'openImageSrc',1,'show',2],[],e,s,gg)
_(oPI,a6I)
_(r,oPI)
return r
}
e_[x[40]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx12_40()
return r
}
e_[x[41]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx12_41()
var b9I=_v()
_(r,b9I)
if(_oz(z,0,e,s,gg)){b9I.wxVkey=1
var o0I=_mz(z,'a',['authTypeList',1,'bind:next',1,'btnClass',2,'scene',3],[],e,s,gg)
var xAJ=_n('slot')
_(o0I,xAJ)
_(b9I,o0I)
}
else{b9I.wxVkey=2
var oBJ=_mz(z,'view',['bind:tap',6,'class',1],[],e,s,gg)
var fCJ=_n('slot')
_(oBJ,fCJ)
_(b9I,oBJ)
}
b9I.wxXCkey=1
b9I.wxXCkey=3
return r
}
e_[x[42]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx12_42()
var hEJ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cGJ=_n('slot')
_(hEJ,cGJ)
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,2,e,s,gg)){oFJ.wxVkey=1
}
oFJ.wxXCkey=1
_(r,hEJ)
return r
}
e_[x[43]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx12_43()
var lIJ=_v()
_(r,lIJ)
if(_oz(z,0,e,s,gg)){lIJ.wxVkey=1
}
lIJ.wxXCkey=1
return r
}
e_[x[44]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx12_44()
return r
}
e_[x[45]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx12_45()
var eLJ=_n('slot')
_(r,eLJ)
return r
}
e_[x[46]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx12_46()
return r
}
e_[x[47]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx12_47()
return r
}
e_[x[48]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx12_48()
var oPJ=_mz(z,'a',['closeOnClickOverlay',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
_(r,oPJ)
return r
}
e_[x[49]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx12_49()
var cRJ=_n('view')
_rz(z,cRJ,'class',0,e,s,gg)
var oTJ=_n('view')
_rz(z,oTJ,'class',1,e,s,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,2,e,s,gg)){cUJ.wxVkey=1
}
var oVJ=_v()
_(oTJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'view',['bind:tap',4,'class',1,'data-index',2],[],tYJ,aXJ,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,7,tYJ,aXJ,gg)){x3J.wxVkey=1
}
x3J.wxXCkey=1
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=2
_2z(z,3,lWJ,e,s,gg,oVJ,'item','index','')
cUJ.wxXCkey=1
_(cRJ,oTJ)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,8,e,s,gg)){hSJ.wxVkey=1
}
hSJ.wxXCkey=1
_(r,cRJ)
return r
}
e_[x[50]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx12_50()
var f5J=_mz(z,'a',['customStyle',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
_(r,f5J)
return r
}
e_[x[51]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx12_51()
var h7J=_mz(z,'c',['bind:close',0,'closeOnClickOverlay',1,'customClass',1,'position',2,'round',3,'show',4],[],e,s,gg)
var o8J=_n('view')
_rz(z,o8J,'class',6,e,s,gg)
var c9J=_mz(z,'a',['customClass',7,'name',1],[],e,s,gg)
_(o8J,c9J)
var o0J=_mz(z,'b',['bind:tap',9,'customClass',1],[],e,s,gg)
_(o8J,o0J)
_(h7J,o8J)
_(r,h7J)
return r
}
e_[x[52]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx12_52()
var aBK=_n('view')
_rz(z,aBK,'class',0,e,s,gg)
var eDK=_n('slot')
_rz(z,eDK,'name',1,e,s,gg)
_(aBK,eDK)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,2,e,s,gg)){tCK.wxVkey=1
var bEK=_v()
_(tCK,bEK)
if(_oz(z,3,e,s,gg)){bEK.wxVkey=1
var oFK=_mz(z,'a',['customClass',4,'name',1],[],e,s,gg)
_(bEK,oFK)
}
bEK.wxXCkey=1
bEK.wxXCkey=3
}
var xGK=_n('slot')
_rz(z,xGK,'name',6,e,s,gg)
_(aBK,xGK)
tCK.wxXCkey=1
tCK.wxXCkey=3
_(r,aBK)
return r
}
e_[x[53]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx12_53()
var fIK=_mz(z,'a',['bind:change',0,'checkedColor',1,'disabled',1,'iconSize',2,'labelClass',3,'unavailable',4,'value',5],[],e,s,gg)
var cJK=_n('slot')
_(fIK,cJK)
_(r,fIK)
return r
}
e_[x[54]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx12_54()
var oLK=_v()
_(r,oLK)
if(_oz(z,0,e,s,gg)){oLK.wxVkey=1
}
oLK.wxXCkey=1
return r
}
e_[x[55]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx12_55()
var oNK=_v()
_(r,oNK)
if(_oz(z,0,e,s,gg)){oNK.wxVkey=1
}
oNK.wxXCkey=1
return r
}
e_[x[56]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx12_56()
return r
}
e_[x[57]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx12_57()
var tQK=_n('view')
_rz(z,tQK,'class',0,e,s,gg)
var eRK=_n('view')
_rz(z,eRK,'class',1,e,s,gg)
var bSK=_n('slot')
_rz(z,bSK,'name',2,e,s,gg)
_(eRK,bSK)
var oTK=_mz(z,'a',['class',3,'content',1,'disabled',2,'extra',3,'unavailable',4],[],e,s,gg)
_(eRK,oTK)
_(tQK,eRK)
var xUK=_n('view')
_rz(z,xUK,'class',8,e,s,gg)
var oVK=_n('slot')
_rz(z,oVK,'name',9,e,s,gg)
_(xUK,oVK)
var fWK=_mz(z,'b',['class',10,'customClass',1,'description',2,'disabled',3,'unavailable',4,'validEndTime',5,'validStartTime',6],[],e,s,gg)
_(xUK,fWK)
_(tQK,xUK)
_(r,tQK)
return r
}
e_[x[58]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx12_58()
var hYK=_n('view')
_rz(z,hYK,'class',0,e,s,gg)
var c1K=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o2K=_n('view')
_rz(z,o2K,'class',3,e,s,gg)
var l3K=_n('slot')
_rz(z,l3K,'name',4,e,s,gg)
_(o2K,l3K)
var a4K=_n('slot')
_rz(z,a4K,'name',5,e,s,gg)
_(o2K,a4K)
var t5K=_n('slot')
_rz(z,t5K,'name',6,e,s,gg)
_(o2K,t5K)
_(c1K,o2K)
var e6K=_n('slot')
_rz(z,e6K,'name',7,e,s,gg)
_(c1K,e6K)
_(hYK,c1K)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,8,e,s,gg)){oZK.wxVkey=1
var b7K=_v()
_(oZK,b7K)
if(_oz(z,9,e,s,gg)){b7K.wxVkey=1
}
b7K.wxXCkey=1
}
oZK.wxXCkey=1
_(r,hYK)
return r
}
e_[x[59]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx12_59()
var o0K=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,2,e,s,gg)){fAL.wxVkey=1
var cBL=_n('view')
_rz(z,cBL,'class',3,e,s,gg)
var hCL=_v()
_(cBL,hCL)
if(_oz(z,4,e,s,gg)){hCL.wxVkey=1
}
else{hCL.wxVkey=2
var oDL=_v()
_(hCL,oDL)
var cEL=function(lGL,oFL,aHL,gg){
var eJL=_v()
_(aHL,eJL)
if(_oz(z,8,lGL,oFL,gg)){eJL.wxVkey=1
}
eJL.wxXCkey=1
return aHL
}
oDL.wxXCkey=2
_2z(z,6,cEL,e,s,gg,oDL,'item','index','*this')
}
hCL.wxXCkey=1
_(fAL,cBL)
}
else if(_oz(z,9,e,s,gg)){fAL.wxVkey=2
var bKL=_v()
_(fAL,bKL)
if(_oz(z,10,e,s,gg)){bKL.wxVkey=1
var oLL=_v()
_(bKL,oLL)
if(_oz(z,11,e,s,gg)){oLL.wxVkey=1
}
oLL.wxXCkey=1
}
bKL.wxXCkey=1
}
var xML=_mz(z,'a',['bind:change',12,'class',1,'format',2,'time',3,'useSlot',4],[],e,s,gg)
_(o0K,xML)
fAL.wxXCkey=1
_(r,o0K)
var x9K=_v()
_(r,x9K)
if(_oz(z,17,e,s,gg)){x9K.wxVkey=1
}
x9K.wxXCkey=1
return r
}
e_[x[60]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx12_60()
return r
}
e_[x[61]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx12_61()
var cPL=_n('view')
_rz(z,cPL,'class',0,e,s,gg)
var hQL=_n('view')
_rz(z,hQL,'class',1,e,s,gg)
var oRL=_n('slot')
_rz(z,oRL,'name',2,e,s,gg)
_(hQL,oRL)
var cSL=_mz(z,'a',['autoFormatValue',3,'autoWidth',1,'class',2,'disabled',3,'maxWidth',4,'prefix',5,'themeClass',6,'unavailable',7,'unit',8,'value',9],[],e,s,gg)
_(hQL,cSL)
_(cPL,hQL)
var oTL=_n('view')
_rz(z,oTL,'class',13,e,s,gg)
var lUL=_n('slot')
_rz(z,lUL,'name',14,e,s,gg)
_(oTL,lUL)
var aVL=_mz(z,'b',['class',15,'description',1,'disabled',2,'isAuthFontSize',3,'unavailable',4],[],e,s,gg)
_(oTL,aVL)
_(cPL,oTL)
_(r,cPL)
return r
}
e_[x[62]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx12_62()
var eXL=_mz(z,'a',['collapse',0,'customActionClass',1,'customClass',1,'disabled',2,'displayType',3,'themeClass',4,'unavailable',5],[],e,s,gg)
var oZL=_n('view')
_rz(z,oZL,'slot',7,e,s,gg)
var x1L=_mz(z,'b',['autoFormatValue',8,'description',1,'disabled',2,'prefix',3,'themeClass',4,'unavailable',5,'unit',6,'value',7],[],e,s,gg)
_(oZL,x1L)
var o2L=_mz(z,'c',['height',16,'position',1,'themeClass',2,'url',3,'visible',4,'width',5],[],e,s,gg)
_(oZL,o2L)
_(eXL,oZL)
var f3L=_mz(z,'d',['content',22,'description',1,'disabled',2,'extra',3,'slot',4,'style',5,'themeClass',6,'unavailable',7,'validEndTime',8,'validStartTime',9],[],e,s,gg)
_(eXL,f3L)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,32,e,s,gg)){bYL.wxVkey=1
var c4L=_mz(z,'view',['slot',33,'style',1],[],e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,35,e,s,gg)){h5L.wxVkey=1
var o6L=_mz(z,'f',['bind:change',36,'disabled',1,'themeClass',2,'unavailable',3,'value',4],[],e,s,gg)
var c7L=_n('slot')
_rz(z,c7L,'name',41,e,s,gg)
_(o6L,c7L)
_(h5L,o6L)
}
else if(_oz(z,42,e,s,gg)){h5L.wxVkey=2
var o8L=_n('g')
_rz(z,o8L,'status',43,e,s,gg)
_(h5L,o8L)
}
else{h5L.wxVkey=3
var l9L=_mz(z,'e',['bind:click-btn',45,'btnText',1,'btnType',2,'disabled',3,'icon',4,'themeClass',5,'unavailable',6],[],e,s,gg)
var a0L=_mz(z,'slot',['name',52,'slot',1],[],e,s,gg)
_(l9L,a0L)
var tAM=_mz(z,'slot',['name',54,'slot',1],[],e,s,gg)
_(l9L,tAM)
_(h5L,l9L)
}
var eBM=_mz(z,'c',['themeClass',56,'url',1,'visible',2],[],e,s,gg)
_(c4L,eBM)
h5L.wxXCkey=1
h5L.wxXCkey=3
h5L.wxXCkey=3
h5L.wxXCkey=3
_(bYL,c4L)
}
var bCM=_mz(z,'slot',['name',59,'slot',1],[],e,s,gg)
_(eXL,bCM)
bYL.wxXCkey=1
bYL.wxXCkey=3
_(r,eXL)
return r
}
e_[x[63]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx12_63()
var xEM=_n('view')
_rz(z,xEM,'style',0,e,s,gg)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,1,e,s,gg)){oFM.wxVkey=1
var fGM=_mz(z,'d',['authTypeList',2,'bind:next',1,'btnClass',2,'scene',3],[],e,s,gg)
var cHM=_n('slot')
_rz(z,cHM,'name',6,e,s,gg)
_(fGM,cHM)
_(oFM,fGM)
}
else{oFM.wxVkey=2
var hIM=_n('view')
_rz(z,hIM,'bindtap',8,e,s,gg)
var oJM=_n('slot')
_rz(z,oJM,'name',9,e,s,gg)
_(hIM,oJM)
_(oFM,hIM)
}
var cKM=_mz(z,'b',['customClass',10,'customStyle',1,'round',2,'show',3],[],e,s,gg)
var oLM=_v()
_(cKM,oLM)
if(_oz(z,14,e,s,gg)){oLM.wxVkey=1
}
else{oLM.wxVkey=2
var lMM=_n('slot')
_rz(z,lMM,'name',16,e,s,gg)
_(oLM,lMM)
}
var aNM=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,19,e,s,gg)){tOM.wxVkey=1
var ePM=_mz(z,'c',['customClass',20,'type',1],[],e,s,gg)
_(tOM,ePM)
}
else{tOM.wxVkey=2
var bQM=_n('slot')
_rz(z,bQM,'name',23,e,s,gg)
_(tOM,bQM)
}
tOM.wxXCkey=1
tOM.wxXCkey=3
_(cKM,aNM)
var oRM=_mz(z,'d',['authTypeList',24,'bind:next',1,'id',2],[],e,s,gg)
var xSM=_v()
_(oRM,xSM)
if(_oz(z,27,e,s,gg)){xSM.wxVkey=1
var oTM=_mz(z,'c',['customClass',28,'type',1],[],e,s,gg)
_(xSM,oTM)
}
else{xSM.wxVkey=2
var fUM=_n('slot')
_rz(z,fUM,'name',31,e,s,gg)
_(xSM,fUM)
}
xSM.wxXCkey=1
xSM.wxXCkey=3
_(cKM,oRM)
oLM.wxXCkey=1
_(xEM,cKM)
var cVM=_n('a')
_rz(z,cVM,'id',32,e,s,gg)
_(xEM,cVM)
oFM.wxXCkey=1
oFM.wxXCkey=3
_(r,xEM)
return r
}
e_[x[64]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx12_64()
var oXM=_n('a')
_rz(z,oXM,'src',0,e,s,gg)
_(r,oXM)
var cYM=_n('b')
_rz(z,cYM,'noAutoAuth',1,e,s,gg)
_(r,cYM)
return r
}
e_[x[65]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx12_65()
var l1M=_n('view')
_rz(z,l1M,'class',0,e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,1,e,s,gg)){a2M.wxVkey=1
var e4M=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var b5M=_mz(z,'b',['class',4,'color',1,'name',2,'size',3],[],e,s,gg)
_(e4M,b5M)
_(a2M,e4M)
}
var t3M=_v()
_(l1M,t3M)
if(_oz(z,8,e,s,gg)){t3M.wxVkey=1
var o6M=_mz(z,'a',['color',9,'customClass',1],[],e,s,gg)
_(t3M,o6M)
}
a2M.wxXCkey=1
a2M.wxXCkey=3
t3M.wxXCkey=1
t3M.wxXCkey=3
_(r,l1M)
return r
}
e_[x[66]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m65=function(e,s,r,gg){
var z=gz$gwx12_66()
var o8M=_mz(z,'a',['color',0,'customClass',1],[],e,s,gg)
_(r,o8M)
return r
}
e_[x[67]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx12_67()
var c0M=_n('view')
_rz(z,c0M,'class',0,e,s,gg)
var hAN=_n('view')
_rz(z,hAN,'class',1,e,s,gg)
var oBN=_v()
_(hAN,oBN)
if(_oz(z,2,e,s,gg)){oBN.wxVkey=1
var cCN=_mz(z,'a',['color',3,'customClass',1],[],e,s,gg)
_(oBN,cCN)
}
else{oBN.wxVkey=2
var oDN=_mz(z,'a',['color',6,'customClass',1],[],e,s,gg)
_(oBN,oDN)
}
oBN.wxXCkey=1
oBN.wxXCkey=3
oBN.wxXCkey=3
_(c0M,hAN)
var lEN=_mz(z,'b',['bind:next',8,'class',1,'scene',2],[],e,s,gg)
var aFN=_mz(z,'a',['bg',11,'class',1,'customClass',2],[],e,s,gg)
_(lEN,aFN)
_(c0M,lEN)
_(r,c0M)
return r
}
e_[x[68]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx12_68()
var bIN=_mz(z,'a',['class',0,'fixedBottom',1,'forbidCopyright',1,'pageBgColor',2],[],e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,4,e,s,gg)){oJN.wxVkey=1
var oLN=_v()
_(oJN,oLN)
var fMN=function(hON,cNN,oPN,gg){
var oRN=_mz(z,'h',['bind:change',8,'value',1],[],hON,cNN,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,10,hON,cNN,gg)){lSN.wxVkey=1
var aTN=_n('j')
_rz(z,aTN,'customClass',11,hON,cNN,gg)
var tUN=_mz(z,'c',['bind:show-sku',12,'goods',1,'goodsIndex',2,'isMatchPackage',3,'packageIndex',4,'slot',5,'themeClass',6],[],hON,cNN,gg)
_(aTN,tUN)
_(lSN,aTN)
}
var eVN=_n('k')
var bWN=_v()
_(eVN,bWN)
if(_oz(z,19,hON,cNN,gg)){bWN.wxVkey=1
var oXN=_mz(z,'j',['bind:click',20,'data-current-package',1,'titleClass',2,'valueClass',3],[],hON,cNN,gg)
var xYN=_mz(z,'g',['catch:tap',24,'class',1,'data-current-package',2,'name',3,'slot',4,'useIconSlot',5,'value',6],[],hON,cNN,gg)
_(oXN,xYN)
_(bWN,oXN)
}
var oZN=_v()
_(eVN,oZN)
var f1N=function(h3N,c2N,o4N,gg){
var o6N=_mz(z,'j',['bind:click',34,'customClass',1,'data-activity',2,'data-goods',3,'data-index',4],[],h3N,c2N,gg)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,39,h3N,c2N,gg)){l7N.wxVkey=1
var a8N=_mz(z,'g',['catch:tap',40,'class',1,'data-activity',2,'data-goods',3,'data-index',4,'disabled',5,'name',6,'slot',7,'useIconSlot',8,'value',9],[],h3N,c2N,gg)
_(l7N,a8N)
}
var t9N=_mz(z,'c',['bind:show-sku',50,'goods',1,'goodsIndex',2,'isMatchPackage',3,'packageIndex',4,'slot',5,'themeClass',6],[],h3N,c2N,gg)
_(o6N,t9N)
l7N.wxXCkey=1
l7N.wxXCkey=3
_(o4N,o6N)
return o4N
}
oZN.wxXCkey=4
_2z(z,32,f1N,hON,cNN,gg,oZN,'goods','index','{{ goods.id }}')
bWN.wxXCkey=1
bWN.wxXCkey=3
_(oRN,eVN)
lSN.wxXCkey=1
lSN.wxXCkey=3
_(oPN,oRN)
return oPN
}
oLN.wxXCkey=4
_2z(z,6,fMN,e,s,gg,oLN,'item','key','{{ key }}')
var e0N=_mz(z,'b',['bind:go-pay',57,'isMatchPackage',1,'isStart',2,'packagePrice',3,'payGoodsList',4,'submitBarClass',5,'themeClass',6],[],e,s,gg)
_(oJN,e0N)
}
var xKN=_v()
_(bIN,xKN)
if(_oz(z,64,e,s,gg)){xKN.wxVkey=1
}
var bAO=_mz(z,'i',['cube',65,'needBindRelation',1],[],e,s,gg)
_(bIN,bAO)
oJN.wxXCkey=1
oJN.wxXCkey=3
xKN.wxXCkey=1
_(r,bIN)
var eHN=_v()
_(r,eHN)
if(_oz(z,67,e,s,gg)){eHN.wxVkey=1
var oBO=_mz(z,'e',['bind:buy',68,'bind:sku-close',1,'bind:sku-selected',2,'buyText',3,'extraData',4,'goods',6,'hideStock',7,'quota',8,'quotaUsed',9,'show',10,'showAddCartBtn',11,'sku',12,'themeClass',13],['wx-sku-header-price',5],e,s,gg)
_(eHN,oBO)
}
var xCO=_n('f')
_rz(z,xCO,'id',82,e,s,gg)
_(r,xCO)
eHN.wxXCkey=1
eHN.wxXCkey=3
return r
}
e_[x[69]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m68=function(e,s,r,gg){
var z=gz$gwx12_69()
var fEO=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,fEO)
return r
}
e_[x[70]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx12_70()
var hGO=_v()
_(r,hGO)
if(_oz(z,0,e,s,gg)){hGO.wxVkey=1
var oHO=_mz(z,'a',['fixedBottom',1,'pageContainerClass',1],[],e,s,gg)
var cIO=_n('c')
_(oHO,cIO)
var oJO=_n('view')
_rz(z,oJO,'class',3,e,s,gg)
var lKO=_v()
_(oJO,lKO)
if(_oz(z,4,e,s,gg)){lKO.wxVkey=1
}
else{lKO.wxVkey=2
var aLO=_v()
_(lKO,aLO)
if(_oz(z,6,e,s,gg)){aLO.wxVkey=1
var eNO=_n('view')
_rz(z,eNO,'class',7,e,s,gg)
var bOO=_v()
_(eNO,bOO)
var oPO=function(oRO,xQO,fSO,gg){
var hUO=_v()
_(fSO,hUO)
if(_oz(z,10,oRO,xQO,gg)){hUO.wxVkey=1
var oVO=_mz(z,'b',['bind:change',11,'data-index',1,'goodsItem',2,'noHairLine',3],[],oRO,xQO,gg)
_(hUO,oVO)
}
hUO.wxXCkey=1
hUO.wxXCkey=3
return fSO
}
bOO.wxXCkey=4
_2z(z,8,oPO,e,s,gg,bOO,'item','index','{{ index }}')
var cWO=_n('view')
_rz(z,cWO,'class',15,e,s,gg)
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
_(eNO,cWO)
_(aLO,eNO)
}
var tMO=_v()
_(lKO,tMO)
if(_oz(z,18,e,s,gg)){tMO.wxVkey=1
var aZO=_v()
_(tMO,aZO)
var t1O=function(b3O,e2O,o4O,gg){
var o6O=_mz(z,'b',['bind:change',21,'data-index',1,'goodsItem',2,'noHairLine',3],[],b3O,e2O,gg)
_(o4O,o6O)
return o4O
}
aZO.wxXCkey=4
_2z(z,19,t1O,e,s,gg,aZO,'item','index','{{ index }}')
}
aLO.wxXCkey=1
aLO.wxXCkey=3
tMO.wxXCkey=1
tMO.wxXCkey=3
}
lKO.wxXCkey=1
lKO.wxXCkey=3
_(oHO,oJO)
_(hGO,oHO)
}
hGO.wxXCkey=1
hGO.wxXCkey=3
return r
}
e_[x[71]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx12_71()
var c8O=_n('slot')
_(r,c8O)
return r
}
e_[x[72]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx12_72()
var o0O=_v()
_(r,o0O)
if(_oz(z,0,e,s,gg)){o0O.wxVkey=1
var cAP=_mz(z,'a',['bind:change',1,'max',1,'min',2,'value',3],[],e,s,gg)
_(o0O,cAP)
}
o0O.wxXCkey=1
o0O.wxXCkey=3
return r
}
e_[x[73]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[74]]={}
var m72=function(e,s,r,gg){
var z=gz$gwx12_73()
var lCP=_n('slot')
_(r,lCP)
return r
}
e_[x[74]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[75]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx12_74()
var tEP=_n('view')
_rz(z,tEP,'class',0,e,s,gg)
var oHP=_n('view')
_rz(z,oHP,'bindtap',1,e,s,gg)
var xIP=_v()
_(oHP,xIP)
var oJP=function(cLP,fKP,hMP,gg){
var cOP=_mz(z,'a',['num',4,'price',1,'thumb',2,'thumbClass',3,'title',4],[],cLP,fKP,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,9,cLP,fKP,gg)){oPP.wxVkey=1
}
oPP.wxXCkey=1
_(hMP,cOP)
return hMP
}
xIP.wxXCkey=4
_2z(z,2,oJP,e,s,gg,xIP,'item','index','{{ index }}')
_(tEP,oHP)
var eFP=_v()
_(tEP,eFP)
if(_oz(z,10,e,s,gg)){eFP.wxVkey=1
}
var bGP=_v()
_(tEP,bGP)
if(_oz(z,11,e,s,gg)){bGP.wxVkey=1
}
eFP.wxXCkey=1
bGP.wxXCkey=1
_(r,tEP)
return r
}
e_[x[75]]={f:m73,j:[],i:[],ti:[],ic:[]}
d_[x[76]]={}
var m74=function(e,s,r,gg){
var z=gz$gwx12_75()
var aRP=_n('a')
_rz(z,aRP,'forbidCopyright',0,e,s,gg)
var tSP=_n('view')
_rz(z,tSP,'class',1,e,s,gg)
var eTP=_mz(z,'d',['active',2,'bind:click',1,'customClass',2],[],e,s,gg)
var bUP=_v()
_(eTP,bUP)
var oVP=function(oXP,xWP,fYP,gg){
var h1P=_mz(z,'e',['name',7,'title',1],[],oXP,xWP,gg)
_(fYP,h1P)
return fYP
}
bUP.wxXCkey=4
_2z(z,5,oVP,e,s,gg,bUP,'item','index','{{ item.id }}')
_(tSP,eTP)
var o2P=_mz(z,'scroll-view',['bindscrolltolower',9,'bindtabchange',1,'lowerThreshold',2,'scrollY',3,'style',4],[],e,s,gg)
var c3P=_v()
_(o2P,c3P)
if(_oz(z,14,e,s,gg)){c3P.wxVkey=1
var o4P=_n('f')
_rz(z,o4P,'text',15,e,s,gg)
_(c3P,o4P)
}
else{c3P.wxVkey=2
var l5P=_n('b')
var a6P=_v()
_(l5P,a6P)
var t7P=function(b9P,e8P,o0P,gg){
var oBQ=_mz(z,'c',['action',19,'actionType',1,'bindcelltap',2,'catchcellaction',3,'giftAlias',4,'items',5,'mode',6,'status',7],[],b9P,e8P,gg)
_(o0P,oBQ)
return o0P
}
a6P.wxXCkey=4
_2z(z,17,t7P,e,s,gg,a6P,'item','index','{{ index }}')
_(c3P,l5P)
}
c3P.wxXCkey=1
c3P.wxXCkey=3
c3P.wxXCkey=3
_(tSP,o2P)
_(aRP,tSP)
_(r,aRP)
return r
}
e_[x[76]]={f:m74,j:[],i:[],ti:[],ic:[]}
d_[x[77]]={}
var m75=function(e,s,r,gg){
var z=gz$gwx12_76()
var cDQ=_v()
_(r,cDQ)
if(_oz(z,0,e,s,gg)){cDQ.wxVkey=1
var hEQ=_n('a')
_rz(z,hEQ,'class',1,e,s,gg)
_(cDQ,hEQ)
}
cDQ.wxXCkey=1
cDQ.wxXCkey=3
return r
}
e_[x[77]]={f:m75,j:[],i:[],ti:[],ic:[]}
d_[x[78]]={}
var m76=function(e,s,r,gg){
var z=gz$gwx12_77()
var cGQ=_v()
_(r,cGQ)
if(_oz(z,0,e,s,gg)){cGQ.wxVkey=1
var oHQ=_mz(z,'a',['forbidCopyright',1,'pageBgColor',1],[],e,s,gg)
var lIQ=_n('view')
_rz(z,lIQ,'class',3,e,s,gg)
var aJQ=_v()
_(lIQ,aJQ)
if(_oz(z,4,e,s,gg)){aJQ.wxVkey=1
}
var tKQ=_n('view')
_rz(z,tKQ,'class',5,e,s,gg)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,6,e,s,gg)){eLQ.wxVkey=1
}
var bMQ=_v()
_(tKQ,bMQ)
if(_oz(z,7,e,s,gg)){bMQ.wxVkey=1
}
eLQ.wxXCkey=1
bMQ.wxXCkey=1
_(lIQ,tKQ)
var oNQ=_n('b')
_rz(z,oNQ,'type',8,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,9,e,s,gg)){xOQ.wxVkey=1
}
else{xOQ.wxVkey=2
var fQQ=_mz(z,'d',['authTypeList',11,'bind:next',1],[],e,s,gg)
_(xOQ,fQQ)
}
var oPQ=_v()
_(oNQ,oPQ)
if(_oz(z,13,e,s,gg)){oPQ.wxVkey=1
}
xOQ.wxXCkey=1
xOQ.wxXCkey=3
oPQ.wxXCkey=1
_(lIQ,oNQ)
aJQ.wxXCkey=1
_(oHQ,lIQ)
_(cGQ,oHQ)
}
var cRQ=_n('c')
_rz(z,cRQ,'id',14,e,s,gg)
_(r,cRQ)
cGQ.wxXCkey=1
cGQ.wxXCkey=3
return r
}
e_[x[78]]={f:m76,j:[],i:[],ti:[],ic:[]}
d_[x[79]]={}
var m77=function(e,s,r,gg){
var z=gz$gwx12_78()
var oTQ=_n('view')
_rz(z,oTQ,'class',0,e,s,gg)
var cUQ=_v()
_(oTQ,cUQ)
if(_oz(z,1,e,s,gg)){cUQ.wxVkey=1
var lWQ=_mz(z,'a',['authTypeList',2,'bindgetuserinfo',1,'bindtap',2,'class',3,'isOnce',4],[],e,s,gg)
_(cUQ,lWQ)
}
var oVQ=_v()
_(oTQ,oVQ)
if(_oz(z,7,e,s,gg)){oVQ.wxVkey=1
var aXQ=_mz(z,'a',['authTypeList',8,'bindgetuserinfo',1,'bindtap',2,'class',3,'isOnce',4],[],e,s,gg)
_(oVQ,aXQ)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
oVQ.wxXCkey=1
oVQ.wxXCkey=3
_(r,oTQ)
return r
}
e_[x[79]]={f:m77,j:[],i:[],ti:[],ic:[]}
d_[x[80]]={}
var m78=function(e,s,r,gg){
var z=gz$gwx12_79()
var eZQ=_v()
_(r,eZQ)
if(_oz(z,0,e,s,gg)){eZQ.wxVkey=1
var b1Q=_n('view')
_rz(z,b1Q,'class',1,e,s,gg)
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,2,e,s,gg)){o2Q.wxVkey=1
var x3Q=_n('a')
var o4Q=_n('b')
_rz(z,o4Q,'name',3,e,s,gg)
_(x3Q,o4Q)
_(o2Q,x3Q)
}
var f5Q=_n('a')
var c6Q=_n('b')
_rz(z,c6Q,'name',4,e,s,gg)
_(f5Q,c6Q)
_(b1Q,f5Q)
o2Q.wxXCkey=1
o2Q.wxXCkey=3
_(eZQ,b1Q)
}
eZQ.wxXCkey=1
eZQ.wxXCkey=3
return r
}
e_[x[80]]={f:m78,j:[],i:[],ti:[],ic:[]}
d_[x[81]]={}
var m79=function(e,s,r,gg){
var z=gz$gwx12_80()
return r
}
e_[x[81]]={f:m79,j:[],i:[],ti:[],ic:[]}
d_[x[82]]={}
var m80=function(e,s,r,gg){
var z=gz$gwx12_81()
var c9Q=_v()
_(r,c9Q)
if(_oz(z,0,e,s,gg)){c9Q.wxVkey=1
}
var o0Q=_v()
_(r,o0Q)
if(_oz(z,1,e,s,gg)){o0Q.wxVkey=1
}
var lAR=_v()
_(r,lAR)
if(_oz(z,2,e,s,gg)){lAR.wxVkey=1
}
var aBR=_v()
_(r,aBR)
if(_oz(z,3,e,s,gg)){aBR.wxVkey=1
}
var tCR=_v()
_(r,tCR)
if(_oz(z,4,e,s,gg)){tCR.wxVkey=1
}
c9Q.wxXCkey=1
o0Q.wxXCkey=1
lAR.wxXCkey=1
aBR.wxXCkey=1
tCR.wxXCkey=1
return r
}
e_[x[82]]={f:m80,j:[],i:[],ti:[],ic:[]}
d_[x[83]]={}
var m81=function(e,s,r,gg){
var z=gz$gwx12_82()
var bER=_v()
_(r,bER)
if(_oz(z,0,e,s,gg)){bER.wxVkey=1
}
bER.wxXCkey=1
return r
}
e_[x[83]]={f:m81,j:[],i:[],ti:[],ic:[]}
d_[x[84]]={}
var m82=function(e,s,r,gg){
var z=gz$gwx12_83()
var xGR=_v()
_(r,xGR)
if(_oz(z,0,e,s,gg)){xGR.wxVkey=1
}
xGR.wxXCkey=1
return r
}
e_[x[84]]={f:m82,j:[],i:[],ti:[],ic:[]}
d_[x[85]]={}
var m83=function(e,s,r,gg){
var z=gz$gwx12_84()
var fIR=_n('a')
var cJR=_v()
_(fIR,cJR)
if(_oz(z,0,e,s,gg)){cJR.wxVkey=1
var hKR=_n('view')
_rz(z,hKR,'class',1,e,s,gg)
var cMR=_n('b')
_rz(z,cMR,'fromShare',2,e,s,gg)
_(hKR,cMR)
var oNR=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var bSR=_n('i')
_rz(z,bSR,'type',5,e,s,gg)
var oTR=_mz(z,'c',['giftId',6,'message',1,'presenterView',2],[],e,s,gg)
_(bSR,oTR)
_(oNR,bSR)
var xUR=_mz(z,'h',['bind:jump',9,'goodsInfo',1],[],e,s,gg)
_(oNR,xUR)
var lOR=_v()
_(oNR,lOR)
if(_oz(z,11,e,s,gg)){lOR.wxVkey=1
var oVR=_v()
_(lOR,oVR)
if(_oz(z,12,e,s,gg)){oVR.wxVkey=1
}
var fWR=_n('i')
_rz(z,fWR,'type',13,e,s,gg)
var cXR=_mz(z,'e',['bind:getuser',14,'bind:jump',1,'bind:share',2,'btnClass',3,'finallyTaken',4,'gameType',5,'isPresenter',6,'lotteryEnd',7,'outDated',8,'presenterView',9,'useUp',10],[],e,s,gg)
_(fWR,cXR)
_(lOR,fWR)
oVR.wxXCkey=1
}
var aPR=_v()
_(oNR,aPR)
if(_oz(z,25,e,s,gg)){aPR.wxVkey=1
var hYR=_n('f')
_rz(z,hYR,'lotteryInfo',26,e,s,gg)
_(aPR,hYR)
}
var tQR=_v()
_(oNR,tQR)
if(_oz(z,27,e,s,gg)){tQR.wxVkey=1
}
var eRR=_v()
_(oNR,eRR)
if(_oz(z,28,e,s,gg)){eRR.wxVkey=1
}
var oZR=_mz(z,'g',['gameType',29,'giftNum',1,'givenNum',2,'lotteryInfo',3,'receiverList',4,'userClass',5],[],e,s,gg)
_(oNR,oZR)
lOR.wxXCkey=1
lOR.wxXCkey=3
aPR.wxXCkey=1
aPR.wxXCkey=3
tQR.wxXCkey=1
eRR.wxXCkey=1
_(hKR,oNR)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,35,e,s,gg)){oLR.wxVkey=1
var c1R=_mz(z,'d',['currentAddress',36,'logistics',1],[],e,s,gg)
_(oLR,c1R)
}
var o2R=_n('i')
_rz(z,o2R,'type',38,e,s,gg)
var l3R=_v()
_(o2R,l3R)
if(_oz(z,39,e,s,gg)){l3R.wxVkey=1
var a4R=_mz(z,'e',['bind:address',40,'bind:getuser',1,'bind:jump',2,'bind:represent',3,'btnClass',4,'finallyTaken',5,'gameType',6,'giftOrderNo',7,'isPresenter',8,'outDated',9,'presenterView',10,'useUp',11],[],e,s,gg)
_(l3R,a4R)
}
l3R.wxXCkey=1
l3R.wxXCkey=3
_(hKR,o2R)
oLR.wxXCkey=1
oLR.wxXCkey=3
_(cJR,hKR)
}
var t5R=_mz(z,'j',['actions',52,'bind:cancel',1,'bind:close',2,'bind:select',3,'cancelText',4,'closeOnClickOverlay',5,'show',6],[],e,s,gg)
_(fIR,t5R)
var e6R=_n('k')
_rz(z,e6R,'id',59,e,s,gg)
_(fIR,e6R)
cJR.wxXCkey=1
cJR.wxXCkey=3
_(r,fIR)
return r
}
e_[x[85]]={f:m83,j:[],i:[],ti:[],ic:[]}
d_[x[86]]={}
var m84=function(e,s,r,gg){
var z=gz$gwx12_85()
var o8R=_mz(z,'a',['forbidCopyright',0,'pageBgColor',1],[],e,s,gg)
_(r,o8R)
return r
}
e_[x[86]]={f:m84,j:[],i:[],ti:[],ic:[]}
d_[x[87]]={}
var m85=function(e,s,r,gg){
var z=gz$gwx12_86()
var o0R=_n('a')
_(r,o0R)
return r
}
e_[x[87]]={f:m85,j:[],i:[],ti:[],ic:[]}
d_[x[88]]={}
var m86=function(e,s,r,gg){
var z=gz$gwx12_87()
var cBS=_mz(z,'a',['bind:message',0,'src',1],[],e,s,gg)
_(r,cBS)
var hCS=_n('b')
_rz(z,hCS,'noAutoAuth',2,e,s,gg)
_(r,hCS)
return r
}
e_[x[88]]={f:m86,j:[],i:[],ti:[],ic:[]}
d_[x[89]]={}
var m87=function(e,s,r,gg){
var z=gz$gwx12_88()
var cES=_n('view')
_rz(z,cES,'class',0,e,s,gg)
var lGS=_n('a')
_(cES,lGS)
var oFS=_v()
_(cES,oFS)
if(_oz(z,1,e,s,gg)){oFS.wxVkey=1
}
oFS.wxXCkey=1
_(r,cES)
return r
}
e_[x[89]]={f:m87,j:[],i:[],ti:[],ic:[]}
d_[x[90]]={}
var m88=function(e,s,r,gg){
var z=gz$gwx12_89()
var tIS=_mz(z,'a',['bind:close',0,'customClass',1,'show',1],[],e,s,gg)
var eJS=_mz(z,'b',['bindclick',3,'class',1,'name',2],[],e,s,gg)
_(tIS,eJS)
_(r,tIS)
return r
}
e_[x[90]]={f:m88,j:[],i:[],ti:[],ic:[]}
d_[x[91]]={}
var m89=function(e,s,r,gg){
var z=gz$gwx12_90()
var oLS=_n('view')
_rz(z,oLS,'class',0,e,s,gg)
var xMS=_n('c')
_(oLS,xMS)
var oNS=_n('a')
_(oLS,oNS)
var fOS=_n('b')
_(oLS,fOS)
_(r,oLS)
return r
}
e_[x[91]]={f:m89,j:[],i:[],ti:[],ic:[]}
d_[x[92]]={}
var m90=function(e,s,r,gg){
var z=gz$gwx12_91()
var hQS=_v()
_(r,hQS)
if(_oz(z,0,e,s,gg)){hQS.wxVkey=1
var oRS=_n('view')
_rz(z,oRS,'class',1,e,s,gg)
var cSS=_v()
_(oRS,cSS)
if(_oz(z,2,e,s,gg)){cSS.wxVkey=1
var oTS=_mz(z,'a',['class',3,'size',1],[],e,s,gg)
_(cSS,oTS)
}
else{cSS.wxVkey=2
var lUS=_v()
_(cSS,lUS)
if(_oz(z,6,e,s,gg)){lUS.wxVkey=1
}
lUS.wxXCkey=1
}
cSS.wxXCkey=1
cSS.wxXCkey=3
_(hQS,oRS)
}
hQS.wxXCkey=1
hQS.wxXCkey=3
return r
}
e_[x[92]]={f:m90,j:[],i:[],ti:[],ic:[]}
d_[x[93]]={}
var m91=function(e,s,r,gg){
var z=gz$gwx12_92()
var tWS=_v()
_(r,tWS)
if(_oz(z,0,e,s,gg)){tWS.wxVkey=1
var eXS=_v()
_(tWS,eXS)
var bYS=function(x1S,oZS,o2S,gg){
var c4S=_mz(z,'a',['class',4,'type',1],[],x1S,oZS,gg)
var h5S=_v()
_(c4S,h5S)
if(_oz(z,6,x1S,oZS,gg)){h5S.wxVkey=1
var o6S=_mz(z,'b',['authTypeList',7,'bind:next',1,'btnClass',2],[],x1S,oZS,gg)
_(h5S,o6S)
}
else{h5S.wxVkey=2
}
h5S.wxXCkey=1
h5S.wxXCkey=3
_(o2S,c4S)
return o2S
}
eXS.wxXCkey=4
_2z(z,2,bYS,e,s,gg,eXS,'button','index','{{ button.content }}')
}
else{tWS.wxVkey=2
}
tWS.wxXCkey=1
tWS.wxXCkey=3
return r
}
e_[x[93]]={f:m91,j:[],i:[],ti:[],ic:[]}
d_[x[94]]={}
var m92=function(e,s,r,gg){
var z=gz$gwx12_93()
var o8S=_mz(z,'a',['bind:close',0,'customClass',1,'position',1,'round',2,'show',3],[],e,s,gg)
_(r,o8S)
return r
}
e_[x[94]]={f:m92,j:[],i:[],ti:[],ic:[]}
d_[x[95]]={}
var m93=function(e,s,r,gg){
var z=gz$gwx12_94()
var a0S=_v()
_(r,a0S)
var tAT=function(bCT,eBT,oDT,gg){
var oFT=_v()
_(oDT,oFT)
if(_oz(z,3,bCT,eBT,gg)){oFT.wxVkey=1
}
oFT.wxXCkey=1
return oDT
}
a0S.wxXCkey=2
_2z(z,1,tAT,e,s,gg,a0S,'helpCutUser','index','index')
return r
}
e_[x[95]]={f:m93,j:[],i:[],ti:[],ic:[]}
d_[x[96]]={}
var m94=function(e,s,r,gg){
var z=gz$gwx12_95()
return r
}
e_[x[96]]={f:m94,j:[],i:[],ti:[],ic:[]}
d_[x[97]]={}
var m95=function(e,s,r,gg){
var z=gz$gwx12_96()
var hIT=_mz(z,'b',['closeOnClickOverlay',0,'closeable',1,'customClass',1,'overlayStyle',2,'show',3],[],e,s,gg)
var oJT=_v()
_(hIT,oJT)
if(_oz(z,5,e,s,gg)){oJT.wxVkey=1
var cKT=_mz(z,'a',['config',6,'max',1,'value',2],[],e,s,gg)
_(oJT,cKT)
}
oJT.wxXCkey=1
oJT.wxXCkey=3
_(r,hIT)
return r
}
e_[x[97]]={f:m95,j:[],i:[],ti:[],ic:[]}
d_[x[98]]={}
var m96=function(e,s,r,gg){
var z=gz$gwx12_97()
var lMT=_n('view')
_rz(z,lMT,'class',0,e,s,gg)
var aNT=_v()
_(lMT,aNT)
if(_oz(z,1,e,s,gg)){aNT.wxVkey=1
var tOT=_n('b')
_(aNT,tOT)
}
var ePT=_n('a')
_(lMT,ePT)
aNT.wxXCkey=1
aNT.wxXCkey=3
_(r,lMT)
return r
}
e_[x[98]]={f:m96,j:[],i:[],ti:[],ic:[]}
d_[x[99]]={}
var m97=function(e,s,r,gg){
var z=gz$gwx12_98()
var oRT=_n('view')
var xST=_v()
_(oRT,xST)
if(_oz(z,0,e,s,gg)){xST.wxVkey=1
var oTT=_mz(z,'a',['bind:cancel',1,'bind:click-overlay',1,'bind:select',2,'cancelText',3,'options',4,'show',5],[],e,s,gg)
_(xST,oTT)
}
var fUT=_mz(z,'b',['customClass',7,'show',1],[],e,s,gg)
var cVT=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var hWT=_mz(z,'c',['name',11,'slot',1],[],e,s,gg)
_(cVT,hWT)
_(fUT,cVT)
_(oRT,fUT)
xST.wxXCkey=1
xST.wxXCkey=3
_(r,oRT)
return r
}
e_[x[99]]={f:m97,j:[],i:[],ti:[],ic:[]}
d_[x[100]]={}
var m98=function(e,s,r,gg){
var z=gz$gwx12_99()
var cYT=_v()
_(r,cYT)
if(_oz(z,0,e,s,gg)){cYT.wxVkey=1
var oZT=_mz(z,'b',['class',1,'customContainerStyle',1,'customOverlayStyle',2,'customPopupStyle',3,'show',4],[],e,s,gg)
var l1T=_mz(z,'view',['class',6,'name',1],[],e,s,gg)
var a2T=_v()
_(l1T,a2T)
if(_oz(z,8,e,s,gg)){a2T.wxVkey=1
}
var t3T=_v()
_(l1T,t3T)
if(_oz(z,9,e,s,gg)){t3T.wxVkey=1
}
var e4T=_v()
_(l1T,e4T)
if(_oz(z,10,e,s,gg)){e4T.wxVkey=1
var b5T=_mz(z,'c',['authTypeList',11,'bind:next',1,'btnClass',2],[],e,s,gg)
_(e4T,b5T)
}
a2T.wxXCkey=1
t3T.wxXCkey=1
e4T.wxXCkey=1
e4T.wxXCkey=3
_(oZT,l1T)
_(cYT,oZT)
}
else{cYT.wxVkey=2
var o6T=_n('view')
var x7T=_mz(z,'d',['bind:click-overlay',15,'customClass',1,'lockScroll',2,'overlayStyle',3,'safeAreaInsetBottom',4,'show',5],[],e,s,gg)
var o8T=_n('slot')
_(x7T,o8T)
var f9T=_n('view')
_rz(z,f9T,'class',21,e,s,gg)
var c0T=_v()
_(f9T,c0T)
if(_oz(z,22,e,s,gg)){c0T.wxVkey=1
}
var hAU=_v()
_(f9T,hAU)
if(_oz(z,23,e,s,gg)){hAU.wxVkey=1
}
var oBU=_v()
_(f9T,oBU)
if(_oz(z,24,e,s,gg)){oBU.wxVkey=1
}
var cCU=_v()
_(f9T,cCU)
if(_oz(z,25,e,s,gg)){cCU.wxVkey=1
}
var oDU=_v()
_(f9T,oDU)
if(_oz(z,26,e,s,gg)){oDU.wxVkey=1
}
var lEU=_v()
_(f9T,lEU)
if(_oz(z,27,e,s,gg)){lEU.wxVkey=1
var bIU=_mz(z,'a',['data-type',28,'list',1,'marginTop',2,'title',3],[],e,s,gg)
_(lEU,bIU)
}
var aFU=_v()
_(f9T,aFU)
if(_oz(z,32,e,s,gg)){aFU.wxVkey=1
}
var tGU=_v()
_(f9T,tGU)
if(_oz(z,33,e,s,gg)){tGU.wxVkey=1
}
var eHU=_v()
_(f9T,eHU)
if(_oz(z,34,e,s,gg)){eHU.wxVkey=1
var oJU=_mz(z,'view',['bind:tap',35,'class',1],[],e,s,gg)
var xKU=_mz(z,'e',['class',37,'name',1,'size',2],[],e,s,gg)
_(oJU,xKU)
_(eHU,oJU)
}
c0T.wxXCkey=1
hAU.wxXCkey=1
oBU.wxXCkey=1
cCU.wxXCkey=1
oDU.wxXCkey=1
lEU.wxXCkey=1
lEU.wxXCkey=3
aFU.wxXCkey=1
tGU.wxXCkey=1
eHU.wxXCkey=1
eHU.wxXCkey=3
_(x7T,f9T)
_(o6T,x7T)
var oLU=_mz(z,'d',['bind:close',40,'closeable',1,'customClass',2,'round',3,'show',4],[],e,s,gg)
var oXU=_n('slot')
_(oLU,oXU)
var fMU=_v()
_(oLU,fMU)
if(_oz(z,45,e,s,gg)){fMU.wxVkey=1
}
var cNU=_v()
_(oLU,cNU)
if(_oz(z,46,e,s,gg)){cNU.wxVkey=1
}
var hOU=_v()
_(oLU,hOU)
if(_oz(z,47,e,s,gg)){hOU.wxVkey=1
}
var oPU=_v()
_(oLU,oPU)
if(_oz(z,48,e,s,gg)){oPU.wxVkey=1
}
var cQU=_v()
_(oLU,cQU)
if(_oz(z,49,e,s,gg)){cQU.wxVkey=1
}
var oRU=_v()
_(oLU,oRU)
if(_oz(z,50,e,s,gg)){oRU.wxVkey=1
var xYU=_mz(z,'a',['list',51,'marginTop',1],[],e,s,gg)
_(oRU,xYU)
}
var lSU=_v()
_(oLU,lSU)
if(_oz(z,53,e,s,gg)){lSU.wxVkey=1
}
var aTU=_v()
_(oLU,aTU)
if(_oz(z,54,e,s,gg)){aTU.wxVkey=1
}
var tUU=_v()
_(oLU,tUU)
if(_oz(z,55,e,s,gg)){tUU.wxVkey=1
}
var eVU=_v()
_(oLU,eVU)
if(_oz(z,56,e,s,gg)){eVU.wxVkey=1
var oZU=_mz(z,'a',['list',57,'marginTop',1],[],e,s,gg)
_(eVU,oZU)
}
var bWU=_v()
_(oLU,bWU)
if(_oz(z,59,e,s,gg)){bWU.wxVkey=1
var f1U=_mz(z,'view',['bind:tap',60,'class',1],[],e,s,gg)
var c2U=_mz(z,'e',['class',62,'name',1,'size',2],[],e,s,gg)
_(f1U,c2U)
_(bWU,f1U)
}
fMU.wxXCkey=1
cNU.wxXCkey=1
hOU.wxXCkey=1
oPU.wxXCkey=1
cQU.wxXCkey=1
oRU.wxXCkey=1
oRU.wxXCkey=3
lSU.wxXCkey=1
aTU.wxXCkey=1
tUU.wxXCkey=1
eVU.wxXCkey=1
eVU.wxXCkey=3
bWU.wxXCkey=1
bWU.wxXCkey=3
_(o6T,oLU)
_(cYT,o6T)
}
cYT.wxXCkey=1
cYT.wxXCkey=3
cYT.wxXCkey=3
return r
}
e_[x[100]]={f:m98,j:[],i:[],ti:[],ic:[]}
d_[x[101]]={}
var m99=function(e,s,r,gg){
var z=gz$gwx12_100()
var o4U=_v()
_(r,o4U)
if(_oz(z,0,e,s,gg)){o4U.wxVkey=1
var c5U=_v()
_(o4U,c5U)
if(_oz(z,1,e,s,gg)){c5U.wxVkey=1
var o6U=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var l7U=_n('a')
_rz(z,l7U,'name',4,e,s,gg)
_(o6U,l7U)
_(c5U,o6U)
}
c5U.wxXCkey=1
c5U.wxXCkey=3
}
o4U.wxXCkey=1
o4U.wxXCkey=3
return r
}
e_[x[101]]={f:m99,j:[],i:[],ti:[],ic:[]}
d_[x[102]]={}
var m100=function(e,s,r,gg){
var z=gz$gwx12_101()
var t9U=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e0U=_v()
_(t9U,e0U)
if(_oz(z,2,e,s,gg)){e0U.wxVkey=1
}
var bAV=_v()
_(t9U,bAV)
if(_oz(z,3,e,s,gg)){bAV.wxVkey=1
}
var oBV=_v()
_(t9U,oBV)
if(_oz(z,4,e,s,gg)){oBV.wxVkey=1
}
var xCV=_v()
_(t9U,xCV)
if(_oz(z,5,e,s,gg)){xCV.wxVkey=1
}
var oDV=_v()
_(t9U,oDV)
if(_oz(z,6,e,s,gg)){oDV.wxVkey=1
var oHV=_mz(z,'a',['list',7,'marginTop',1,'needBtn',2],[],e,s,gg)
_(oDV,oHV)
}
var fEV=_v()
_(t9U,fEV)
if(_oz(z,10,e,s,gg)){fEV.wxVkey=1
}
var cFV=_v()
_(t9U,cFV)
if(_oz(z,11,e,s,gg)){cFV.wxVkey=1
}
var hGV=_v()
_(t9U,hGV)
if(_oz(z,12,e,s,gg)){hGV.wxVkey=1
var cIV=_mz(z,'view',['bind:tap',13,'class',1],[],e,s,gg)
var oJV=_mz(z,'b',['class',15,'name',1,'size',2],[],e,s,gg)
_(cIV,oJV)
_(hGV,cIV)
}
e0U.wxXCkey=1
bAV.wxXCkey=1
oBV.wxXCkey=1
xCV.wxXCkey=1
oDV.wxXCkey=1
oDV.wxXCkey=3
fEV.wxXCkey=1
cFV.wxXCkey=1
hGV.wxXCkey=1
hGV.wxXCkey=3
_(r,t9U)
return r
}
e_[x[102]]={f:m100,j:[],i:[],ti:[],ic:[]}
d_[x[103]]={}
var m101=function(e,s,r,gg){
var z=gz$gwx12_102()
var aLV=_mz(z,'a',['bind:close',0,'customClass',1,'show',1],[],e,s,gg)
var tMV=_mz(z,'b',['bindclick',3,'class',1,'name',2],[],e,s,gg)
_(aLV,tMV)
_(r,aLV)
return r
}
e_[x[103]]={f:m101,j:[],i:[],ti:[],ic:[]}
d_[x[104]]={}
var m102=function(e,s,r,gg){
var z=gz$gwx12_103()
return r
}
e_[x[104]]={f:m102,j:[],i:[],ti:[],ic:[]}
d_[x[105]]={}
var m103=function(e,s,r,gg){
var z=gz$gwx12_104()
var oPV=_n('view')
var xQV=_mz(z,'a',['actions',0,'bind:cancel',1,'bind:click-overlay',1,'bind:select',2,'cancelText',3,'show',4],[],e,s,gg)
_(oPV,xQV)
var oRV=_mz(z,'b',['customClass',6,'show',1],[],e,s,gg)
var fSV=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var cTV=_mz(z,'c',['name',10,'slot',1],[],e,s,gg)
_(fSV,cTV)
_(oRV,fSV)
_(oPV,oRV)
_(r,oPV)
return r
}
e_[x[105]]={f:m103,j:[],i:[],ti:[],ic:[]}
d_[x[106]]={}
var m104=function(e,s,r,gg){
var z=gz$gwx12_105()
var oVV=_n('a')
var cWV=_mz(z,'d',['autoInit',0,'id',1],[],e,s,gg)
var oXV=_v()
_(cWV,oXV)
if(_oz(z,2,e,s,gg)){oXV.wxVkey=1
var lYV=_n('view')
_rz(z,lYV,'class',3,e,s,gg)
var aZV=_v()
_(lYV,aZV)
if(_oz(z,4,e,s,gg)){aZV.wxVkey=1
var b3V=_n('view')
var o4V=_v()
_(b3V,o4V)
if(_oz(z,5,e,s,gg)){o4V.wxVkey=1
var x5V=_n('view')
var o6V=_v()
_(x5V,o6V)
if(_oz(z,6,e,s,gg)){o6V.wxVkey=1
var f7V=_n('view')
var o0V=_n('view')
_rz(z,o0V,'class',7,e,s,gg)
var cAW=_n('n')
_(o0V,cAW)
var oBW=_n('o')
_(o0V,oBW)
var lCW=_n('p')
_(o0V,lCW)
_(f7V,o0V)
var aDW=_n('h')
_rz(z,aDW,'goodsList',8,e,s,gg)
_(f7V,aDW)
var c8V=_v()
_(f7V,c8V)
if(_oz(z,9,e,s,gg)){c8V.wxVkey=1
var tEW=_n('r')
_(c8V,tEW)
}
var h9V=_v()
_(f7V,h9V)
if(_oz(z,10,e,s,gg)){h9V.wxVkey=1
var eFW=_n('q')
_(h9V,eFW)
}
var bGW=_n('k')
_(f7V,bGW)
c8V.wxXCkey=1
c8V.wxXCkey=3
h9V.wxXCkey=1
h9V.wxXCkey=3
_(o6V,f7V)
}
else{o6V.wxVkey=2
var oHW=_n('q')
_(o6V,oHW)
}
o6V.wxXCkey=1
o6V.wxXCkey=3
o6V.wxXCkey=3
_(o4V,x5V)
}
else{o4V.wxVkey=2
var xIW=_n('q')
_(o4V,xIW)
}
o4V.wxXCkey=1
o4V.wxXCkey=3
o4V.wxXCkey=3
_(aZV,b3V)
}
else{aZV.wxVkey=2
var oJW=_n('view')
var fKW=_n('e')
_(oJW,fKW)
var cLW=_n('f')
_(oJW,cLW)
var hMW=_n('g')
_(oJW,hMW)
var oNW=_n('h')
_rz(z,oNW,'goodsList',14,e,s,gg)
_(oJW,oNW)
var cOW=_n('j')
_(oJW,cOW)
_(aZV,oJW)
}
var t1V=_v()
_(lYV,t1V)
if(_oz(z,15,e,s,gg)){t1V.wxVkey=1
var oPW=_n('l')
_(t1V,oPW)
}
var e2V=_v()
_(lYV,e2V)
if(_oz(z,16,e,s,gg)){e2V.wxVkey=1
var lQW=_n('m')
_(e2V,lQW)
}
var aRW=_mz(z,'b',['bind:close',17,'btnText',1,'extraData',2,'show',3,'title',4],[],e,s,gg)
_(lYV,aRW)
var tSW=_mz(z,'c',['bind:buy',22,'bind:sku-close',1,'buyText',2,'extraData',3,'goods',5,'hideStock',6,'resetStepperOnHide',7,'show',8,'showAddCartBtn',9,'sku',10,'themeClass',11],['wx-sku-header-price',4],e,s,gg)
var eTW=_v()
_(tSW,eTW)
if(_oz(z,34,e,s,gg)){eTW.wxVkey=1
}
eTW.wxXCkey=1
_(lYV,tSW)
var bUW=_n('s')
_rz(z,bUW,'id',35,e,s,gg)
_(lYV,bUW)
aZV.wxXCkey=1
aZV.wxXCkey=3
aZV.wxXCkey=3
t1V.wxXCkey=1
t1V.wxXCkey=3
e2V.wxXCkey=1
e2V.wxXCkey=3
_(oXV,lYV)
}
oXV.wxXCkey=1
oXV.wxXCkey=3
_(oVV,cWV)
_(r,oVV)
return r
}
e_[x[106]]={f:m104,j:[],i:[],ti:[],ic:[]}
d_[x[107]]={}
var m105=function(e,s,r,gg){
var z=gz$gwx12_106()
var xWW=_mz(z,'a',['bind:load',0,'src',1],[],e,s,gg)
_(r,xWW)
return r
}
e_[x[107]]={f:m105,j:[],i:[],ti:[],ic:[]}
d_[x[108]]={}
var m106=function(e,s,r,gg){
var z=gz$gwx12_107()
return r
}
e_[x[108]]={f:m106,j:[],i:[],ti:[],ic:[]}
d_[x[109]]={}
var m107=function(e,s,r,gg){
var z=gz$gwx12_108()
return r
}
e_[x[109]]={f:m107,j:[],i:[],ti:[],ic:[]}
d_[x[110]]={}
var m108=function(e,s,r,gg){
var z=gz$gwx12_109()
var h1W=_n('view')
_rz(z,h1W,'class',0,e,s,gg)
var c3W=_mz(z,'a',['bind:change',1,'bind:finish',1,'class',2,'time',3,'useSlot',4],[],e,s,gg)
var o4W=_v()
_(c3W,o4W)
if(_oz(z,6,e,s,gg)){o4W.wxVkey=1
}
o4W.wxXCkey=1
_(h1W,c3W)
var o2W=_v()
_(h1W,o2W)
if(_oz(z,7,e,s,gg)){o2W.wxVkey=1
var l5W=_mz(z,'b',['activeColor',8,'bind:change',1,'checked',2,'customClass',3,'inactiveColor',4,'size',5],[],e,s,gg)
_(o2W,l5W)
}
o2W.wxXCkey=1
o2W.wxXCkey=3
_(r,h1W)
return r
}
e_[x[110]]={f:m108,j:[],i:[],ti:[],ic:[]}
d_[x[111]]={}
var m109=function(e,s,r,gg){
var z=gz$gwx12_110()
var t7W=_n('view')
_rz(z,t7W,'class',0,e,s,gg)
var xAX=_n('view')
_rz(z,xAX,'class',1,e,s,gg)
var fCX=_mz(z,'swiper',['autoplay',2,'bindchange',1,'circular',2,'class',3,'easingFunction',4,'interval',5],[],e,s,gg)
var cDX=_v()
_(fCX,cDX)
var hEX=function(cGX,oFX,oHX,gg){
var aJX=_mz(z,'swiper-item',['bind:tap',11,'class',1,'data-prize',2,'itemId',3],[],cGX,oFX,gg)
var tKX=_v()
_(aJX,tKX)
if(_oz(z,15,cGX,oFX,gg)){tKX.wxVkey=1
var bMX=_n('view')
_rz(z,bMX,'class',16,cGX,oFX,gg)
var oNX=_v()
_(bMX,oNX)
if(_oz(z,17,cGX,oFX,gg)){oNX.wxVkey=1
}
var xOX=_v()
_(bMX,xOX)
if(_oz(z,18,cGX,oFX,gg)){xOX.wxVkey=1
}
oNX.wxXCkey=1
xOX.wxXCkey=1
_(tKX,bMX)
}
var eLX=_v()
_(aJX,eLX)
if(_oz(z,19,cGX,oFX,gg)){eLX.wxVkey=1
}
tKX.wxXCkey=1
eLX.wxXCkey=1
_(oHX,aJX)
return oHX
}
cDX.wxXCkey=2
_2z(z,9,hEX,e,s,gg,cDX,'prize','index','{{ index }}')
_(xAX,fCX)
var oBX=_v()
_(xAX,oBX)
if(_oz(z,20,e,s,gg)){oBX.wxVkey=1
}
oBX.wxXCkey=1
_(t7W,xAX)
var e8W=_v()
_(t7W,e8W)
if(_oz(z,21,e,s,gg)){e8W.wxVkey=1
var oPX=_n('a')
_(e8W,oPX)
}
var fQX=_n('b')
_(t7W,fQX)
var b9W=_v()
_(t7W,b9W)
if(_oz(z,22,e,s,gg)){b9W.wxVkey=1
}
var o0W=_v()
_(t7W,o0W)
if(_oz(z,23,e,s,gg)){o0W.wxVkey=1
}
e8W.wxXCkey=1
e8W.wxXCkey=3
b9W.wxXCkey=1
o0W.wxXCkey=1
_(r,t7W)
return r
}
e_[x[111]]={f:m109,j:[],i:[],ti:[],ic:[]}
d_[x[112]]={}
var m110=function(e,s,r,gg){
var z=gz$gwx12_111()
return r
}
e_[x[112]]={f:m110,j:[],i:[],ti:[],ic:[]}
d_[x[113]]={}
var m111=function(e,s,r,gg){
var z=gz$gwx12_112()
var oTX=_v()
_(r,oTX)
var cUX=function(lWX,oVX,aXX,gg){
var eZX=_mz(z,'a',['authTypeList',3,'bind:next',1,'btnClass',2,'data-type',3],[],lWX,oVX,gg)
var b1X=_v()
_(eZX,b1X)
if(_oz(z,7,lWX,oVX,gg)){b1X.wxVkey=1
}
b1X.wxXCkey=1
_(aXX,eZX)
return aXX
}
oTX.wxXCkey=4
_2z(z,1,cUX,e,s,gg,oTX,'btn','index','{{ btn.type }}')
return r
}
e_[x[113]]={f:m111,j:[],i:[],ti:[],ic:[]}
d_[x[114]]={}
var m112=function(e,s,r,gg){
var z=gz$gwx12_113()
var x3X=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var o4X=_v()
_(x3X,o4X)
if(_oz(z,2,e,s,gg)){o4X.wxVkey=1
}
o4X.wxXCkey=1
_(r,x3X)
var f5X=_mz(z,'a',['bind:close',3,'customClass',1,'show',2,'title',3],[],e,s,gg)
var c6X=_v()
_(f5X,c6X)
if(_oz(z,7,e,s,gg)){c6X.wxVkey=1
}
var h7X=_v()
_(f5X,h7X)
if(_oz(z,8,e,s,gg)){h7X.wxVkey=1
var o8X=_n('view')
_rz(z,o8X,'class',9,e,s,gg)
var c9X=_mz(z,'view',['bind:tap',10,'class',1],[],e,s,gg)
var o0X=_mz(z,'b',['class',12,'imgUrl',1,'label',2,'title',3,'value',4],[],e,s,gg)
_(c9X,o0X)
var lAY=_mz(z,'c',['customClass',17,'name',1],[],e,s,gg)
_(c9X,lAY)
_(o8X,c9X)
var aBY=_mz(z,'scroll-view',['bindscrolltolower',19,'class',1,'scrollY',2],[],e,s,gg)
var tCY=_v()
_(aBY,tCY)
var eDY=function(oFY,bEY,xGY,gg){
var fIY=_mz(z,'b',['customClass',24,'imgUrl',1,'label',2,'title',3,'value',4],[],oFY,bEY,gg)
_(xGY,fIY)
return xGY
}
tCY.wxXCkey=4
_2z(z,22,eDY,e,s,gg,tCY,'item','index','{{ item.userId }}')
_(o8X,aBY)
_(h7X,o8X)
}
else{h7X.wxVkey=2
var cJY=_mz(z,'scroll-view',['bindscrolltolower',30,'class',1,'scrollY',2],[],e,s,gg)
var hKY=_v()
_(cJY,hKY)
var oLY=function(oNY,cMY,lOY,gg){
var tQY=_mz(z,'b',['customClass',36,'desc',1,'imgUrl',2,'title',3,'titleClass',4,'value',5],[],oNY,cMY,gg)
_(lOY,tQY)
return lOY
}
hKY.wxXCkey=4
_2z(z,34,oLY,e,s,gg,hKY,'code','index','code.id')
_(h7X,cJY)
}
c6X.wxXCkey=1
h7X.wxXCkey=1
h7X.wxXCkey=3
h7X.wxXCkey=3
_(r,f5X)
return r
}
e_[x[114]]={f:m112,j:[],i:[],ti:[],ic:[]}
d_[x[115]]={}
var m113=function(e,s,r,gg){
var z=gz$gwx12_114()
var bSY=_mz(z,'b',['bind:close',0,'customClass',1,'position',1,'round',2,'show',3],[],e,s,gg)
var oVY=_mz(z,'a',['bind:tap',5,'customClass',1,'name',2,'size',3],[],e,s,gg)
_(bSY,oVY)
var oTY=_v()
_(bSY,oTY)
if(_oz(z,9,e,s,gg)){oTY.wxVkey=1
var fWY=_n('slot')
_rz(z,fWY,'name',10,e,s,gg)
_(oTY,fWY)
}
else{oTY.wxVkey=2
}
var cXY=_n('slot')
_(bSY,cXY)
var xUY=_v()
_(bSY,xUY)
if(_oz(z,12,e,s,gg)){xUY.wxVkey=1
}
oTY.wxXCkey=1
xUY.wxXCkey=1
_(r,bSY)
return r
}
e_[x[115]]={f:m113,j:[],i:[],ti:[],ic:[]}
d_[x[116]]={}
var m114=function(e,s,r,gg){
var z=gz$gwx12_115()
var oZY=_mz(z,'a',['bind:close',0,'show',1,'title',1],[],e,s,gg)
_(r,oZY)
return r
}
e_[x[116]]={f:m114,j:[],i:[],ti:[],ic:[]}
d_[x[117]]={}
var m115=function(e,s,r,gg){
var z=gz$gwx12_116()
var o2Y=_mz(z,'a',['authTypeList',0,'bind:next',1],[],e,s,gg)
var l3Y=_mz(z,'b',['color',2,'customClass',1,'plain',2],[],e,s,gg)
_(o2Y,l3Y)
_(r,o2Y)
return r
}
e_[x[117]]={f:m115,j:[],i:[],ti:[],ic:[]}
d_[x[118]]={}
var m116=function(e,s,r,gg){
var z=gz$gwx12_117()
var t5Y=_v()
_(r,t5Y)
var e6Y=function(o8Y,b7Y,x9Y,gg){
var fAZ=_v()
_(x9Y,fAZ)
if(_oz(z,3,o8Y,b7Y,gg)){fAZ.wxVkey=1
}
fAZ.wxXCkey=1
return x9Y
}
t5Y.wxXCkey=2
_2z(z,1,e6Y,e,s,gg,t5Y,'carouseItem','index','{{ index }}')
return r
}
e_[x[118]]={f:m116,j:[],i:[],ti:[],ic:[]}
d_[x[119]]={}
var m117=function(e,s,r,gg){
var z=gz$gwx12_118()
return r
}
e_[x[119]]={f:m117,j:[],i:[],ti:[],ic:[]}
d_[x[120]]={}
var m118=function(e,s,r,gg){
var z=gz$gwx12_119()
var oDZ=_mz(z,'a',['bind:close',0,'btnText',1,'show',1,'showBtn',2],[],e,s,gg)
var cEZ=_v()
_(oDZ,cEZ)
var oFZ=function(aHZ,lGZ,tIZ,gg){
var bKZ=_n('b')
_rz(z,bKZ,'goods',7,aHZ,lGZ,gg)
_(tIZ,bKZ)
return tIZ
}
cEZ.wxXCkey=4
_2z(z,5,oFZ,e,s,gg,cEZ,'goods','index','{{ goods.id }}')
_(r,oDZ)
return r
}
e_[x[120]]={f:m118,j:[],i:[],ti:[],ic:[]}
d_[x[121]]={}
var m119=function(e,s,r,gg){
var z=gz$gwx12_120()
var xMZ=_mz(z,'a',['bind:close',0,'show',1],[],e,s,gg)
var oNZ=_v()
_(xMZ,oNZ)
var fOZ=function(hQZ,cPZ,oRZ,gg){
var oTZ=_mz(z,'b',['bind:click',5,'btnText',1,'data-alias',2,'disabled',3,'icon',4,'nextDesc',5,'num',6,'preDesc',7,'title',8],[],hQZ,cPZ,gg)
_(oRZ,oTZ)
return oRZ
}
oNZ.wxXCkey=4
_2z(z,3,fOZ,e,s,gg,oNZ,'feature','index','{{ index }}')
_(r,xMZ)
return r
}
e_[x[121]]={f:m119,j:[],i:[],ti:[],ic:[]}
d_[x[122]]={}
var m120=function(e,s,r,gg){
var z=gz$gwx12_121()
var aVZ=_mz(z,'a',['bind:close',0,'btnText',1,'extraData',1,'show',2,'title',3],[],e,s,gg)
_(r,aVZ)
return r
}
e_[x[122]]={f:m120,j:[],i:[],ti:[],ic:[]}
d_[x[123]]={}
var m121=function(e,s,r,gg){
var z=gz$gwx12_122()
var eXZ=_n('view')
_rz(z,eXZ,'class',0,e,s,gg)
var bYZ=_n('slot')
_(eXZ,bYZ)
var oZZ=_n('view')
_rz(z,oZZ,'class',1,e,s,gg)
var x1Z=_v()
_(oZZ,x1Z)
if(_oz(z,2,e,s,gg)){x1Z.wxVkey=1
}
var o2Z=_n('slot')
_rz(z,o2Z,'name',3,e,s,gg)
_(oZZ,o2Z)
x1Z.wxXCkey=1
_(eXZ,oZZ)
_(r,eXZ)
return r
}
e_[x[123]]={f:m121,j:[],i:[],ti:[],ic:[]}
d_[x[124]]={}
var m122=function(e,s,r,gg){
var z=gz$gwx12_123()
var c4Z=_mz(z,'a',['bind:close',0,'customClass',1,'show',1,'showBtn',2,'useHeaderSlot',3],[],e,s,gg)
var h5Z=_mz(z,'view',['class',5,'slot',1],[],e,s,gg)
var o6Z=_v()
_(h5Z,o6Z)
if(_oz(z,7,e,s,gg)){o6Z.wxVkey=1
}
o6Z.wxXCkey=1
_(c4Z,h5Z)
_(r,c4Z)
return r
}
e_[x[124]]={f:m122,j:[],i:[],ti:[],ic:[]}
d_[x[125]]={}
var m123=function(e,s,r,gg){
var z=gz$gwx12_124()
var o8Z=_v()
_(r,o8Z)
if(_oz(z,0,e,s,gg)){o8Z.wxVkey=1
var l9Z=_mz(z,'a',['bind:buy',1,'bind:sku-close',1,'buyText',2,'goods',3,'quota',4,'quotaUsed',5,'show',6,'showAddCartBtn',7,'sku',8],[],e,s,gg)
_(o8Z,l9Z)
}
o8Z.wxXCkey=1
o8Z.wxXCkey=3
return r
}
e_[x[125]]={f:m123,j:[],i:[],ti:[],ic:[]}
d_[x[126]]={}
var m124=function(e,s,r,gg){
var z=gz$gwx12_125()
var tA1=_n('a')
_rz(z,tA1,'title',0,e,s,gg)
_(r,tA1)
return r
}
e_[x[126]]={f:m124,j:[],i:[],ti:[],ic:[]}
d_[x[127]]={}
var m125=function(e,s,r,gg){
var z=gz$gwx12_126()
return r
}
e_[x[127]]={f:m125,j:[],i:[],ti:[],ic:[]}
d_[x[128]]={}
var m126=function(e,s,r,gg){
var z=gz$gwx12_127()
return r
}
e_[x[128]]={f:m126,j:[],i:[],ti:[],ic:[]}
d_[x[129]]={}
var m127=function(e,s,r,gg){
var z=gz$gwx12_128()
var xE1=_mz(z,'a',['customClass',0,'show',1,'showBtn',1,'useHeaderSlot',2],[],e,s,gg)
var oF1=_mz(z,'b',['bind:next',4,'btnClass',1,'scene',2],[],e,s,gg)
_(xE1,oF1)
_(r,xE1)
return r
}
e_[x[129]]={f:m127,j:[],i:[],ti:[],ic:[]}
d_[x[130]]={}
var m128=function(e,s,r,gg){
var z=gz$gwx12_129()
var cH1=_n('view')
_rz(z,cH1,'class',0,e,s,gg)
var hI1=_v()
_(cH1,hI1)
if(_oz(z,1,e,s,gg)){hI1.wxVkey=1
var oL1=_n('a')
_(hI1,oL1)
}
var lM1=_n('b')
_(cH1,lM1)
var oJ1=_v()
_(cH1,oJ1)
if(_oz(z,2,e,s,gg)){oJ1.wxVkey=1
}
var aN1=_n('c')
_(cH1,aN1)
var cK1=_v()
_(cH1,cK1)
if(_oz(z,3,e,s,gg)){cK1.wxVkey=1
var tO1=_n('d')
_(cK1,tO1)
}
hI1.wxXCkey=1
hI1.wxXCkey=3
oJ1.wxXCkey=1
cK1.wxXCkey=1
cK1.wxXCkey=3
_(r,cH1)
return r
}
e_[x[130]]={f:m128,j:[],i:[],ti:[],ic:[]}
d_[x[131]]={}
var m129=function(e,s,r,gg){
var z=gz$gwx12_130()
var bQ1=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oR1=_v()
_(bQ1,oR1)
if(_oz(z,2,e,s,gg)){oR1.wxVkey=1
}
else{oR1.wxVkey=2
var xS1=_mz(z,'view',['bind:tap',4,'class',1],[],e,s,gg)
var oT1=_mz(z,'a',['color',6,'customStyle',1,'name',2,'size',3],[],e,s,gg)
_(xS1,oT1)
_(oR1,xS1)
}
oR1.wxXCkey=1
oR1.wxXCkey=3
_(r,bQ1)
return r
}
e_[x[131]]={f:m129,j:[],i:[],ti:[],ic:[]}
d_[x[132]]={}
var m130=function(e,s,r,gg){
var z=gz$gwx12_131()
var cV1=_mz(z,'a',['bind:click-overlay',0,'customClass',1,'show',1],[],e,s,gg)
var hW1=_n('view')
_rz(z,hW1,'class',3,e,s,gg)
var oX1=_v()
_(hW1,oX1)
if(_oz(z,4,e,s,gg)){oX1.wxVkey=1
var cY1=_v()
_(oX1,cY1)
if(_oz(z,5,e,s,gg)){cY1.wxVkey=1
}
var oZ1=_v()
_(oX1,oZ1)
if(_oz(z,6,e,s,gg)){oZ1.wxVkey=1
}
var l11=_v()
_(oX1,l11)
if(_oz(z,7,e,s,gg)){l11.wxVkey=1
var t31=_v()
_(l11,t31)
if(_oz(z,8,e,s,gg)){t31.wxVkey=1
}
t31.wxXCkey=1
}
var a21=_v()
_(oX1,a21)
if(_oz(z,9,e,s,gg)){a21.wxVkey=1
}
cY1.wxXCkey=1
oZ1.wxXCkey=1
l11.wxXCkey=1
a21.wxXCkey=1
}
else{oX1.wxVkey=2
}
oX1.wxXCkey=1
_(cV1,hW1)
_(r,cV1)
return r
}
e_[x[132]]={f:m130,j:[],i:[],ti:[],ic:[]}
d_[x[133]]={}
var m131=function(e,s,r,gg){
var z=gz$gwx12_132()
var b51=_n('view')
var o61=_mz(z,'a',['actions',0,'bind:cancel',1,'bind:click-overlay',1,'bind:select',2,'cancelText',3,'show',4],[],e,s,gg)
_(b51,o61)
var x71=_mz(z,'b',['bind:click-overlay',6,'customClass',1,'show',2],[],e,s,gg)
_(b51,x71)
_(r,b51)
return r
}
e_[x[133]]={f:m131,j:[],i:[],ti:[],ic:[]}
d_[x[134]]={}
var m132=function(e,s,r,gg){
var z=gz$gwx12_133()
var f91=_n('view')
_rz(z,f91,'class',0,e,s,gg)
var c01=_n('a')
_rz(z,c01,'title',1,e,s,gg)
_(f91,c01)
var hA2=_v()
_(f91,hA2)
var oB2=function(oD2,cC2,lE2,gg){
var tG2=_mz(z,'b',['bind:click',4,'bottomLine',1,'btnText',2,'data-item',3,'disabled',4,'icon',5,'nextDesc',6,'num',7,'preDesc',8,'title',9],[],oD2,cC2,gg)
_(lE2,tG2)
return lE2
}
hA2.wxXCkey=4
_2z(z,2,oB2,e,s,gg,hA2,'item','index','index')
var eH2=_n('c')
_(f91,eH2)
var bI2=_n('d')
_(f91,bI2)
var oJ2=_n('e')
_(f91,oJ2)
_(r,f91)
return r
}
e_[x[134]]={f:m132,j:[],i:[],ti:[],ic:[]}
d_[x[135]]={}
var m133=function(e,s,r,gg){
var z=gz$gwx12_134()
var oL2=_n('view')
_rz(z,oL2,'class',0,e,s,gg)
var fM2=_n('a')
_rz(z,fM2,'title',1,e,s,gg)
_(oL2,fM2)
var cN2=_n('view')
_rz(z,cN2,'class',2,e,s,gg)
var hO2=_v()
_(cN2,hO2)
if(_oz(z,3,e,s,gg)){hO2.wxVkey=1
var cQ2=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'scrollY',2],[],e,s,gg)
var oR2=_v()
_(cQ2,oR2)
var lS2=function(tU2,aT2,eV2,gg){
var oX2=_mz(z,'b',['customClass',9,'desc',1,'imgUrl',2,'label',3,'title',4,'value',5],[],tU2,aT2,gg)
_(eV2,oX2)
return eV2
}
oR2.wxXCkey=4
_2z(z,7,lS2,e,s,gg,oR2,'item','index','{{ item.userId }}')
_(hO2,cQ2)
}
var oP2=_v()
_(cN2,oP2)
if(_oz(z,15,e,s,gg)){oP2.wxVkey=1
var xY2=_mz(z,'scroll-view',['bindscrolltolower',16,'class',1,'scrollY',2],[],e,s,gg)
var oZ2=_v()
_(xY2,oZ2)
var f12=function(h32,c22,o42,gg){
var o62=_mz(z,'b',['customClass',21,'desc',1,'imgUrl',2,'title',3,'value',4],[],h32,c22,gg)
_(o42,o62)
return o42
}
oZ2.wxXCkey=4
_2z(z,19,f12,e,s,gg,oZ2,'item','index','{{ item.userId }}')
_(oP2,xY2)
}
hO2.wxXCkey=1
hO2.wxXCkey=3
oP2.wxXCkey=1
oP2.wxXCkey=3
_(oL2,cN2)
_(r,oL2)
return r
}
e_[x[135]]={f:m133,j:[],i:[],ti:[],ic:[]}
d_[x[136]]={}
var m134=function(e,s,r,gg){
var z=gz$gwx12_135()
var a82=_mz(z,'a',['pageContainerClass',0,'pageContainerStyle',1],[],e,s,gg)
var bA3=_n('b')
_(a82,bA3)
var t92=_v()
_(a82,t92)
if(_oz(z,2,e,s,gg)){t92.wxVkey=1
var oB3=_n('m')
_(t92,oB3)
}
else{t92.wxVkey=2
var hG3=_n('c')
_(t92,hG3)
var xC3=_v()
_(t92,xC3)
if(_oz(z,4,e,s,gg)){xC3.wxVkey=1
var oH3=_n('d')
_(xC3,oH3)
}
var oD3=_v()
_(t92,oD3)
if(_oz(z,5,e,s,gg)){oD3.wxVkey=1
var cI3=_n('e')
_(oD3,cI3)
}
var fE3=_v()
_(t92,fE3)
if(_oz(z,6,e,s,gg)){fE3.wxVkey=1
var oJ3=_n('f')
_(fE3,oJ3)
}
var cF3=_v()
_(t92,cF3)
if(_oz(z,7,e,s,gg)){cF3.wxVkey=1
var lK3=_n('h')
_(cF3,lK3)
}
var aL3=_n('i')
_(t92,aL3)
var tM3=_n('j')
_(t92,tM3)
var eN3=_n('l')
_(t92,eN3)
var bO3=_n('k')
_(t92,bO3)
xC3.wxXCkey=1
xC3.wxXCkey=3
oD3.wxXCkey=1
oD3.wxXCkey=3
fE3.wxXCkey=1
fE3.wxXCkey=3
cF3.wxXCkey=1
cF3.wxXCkey=3
}
var e02=_v()
_(a82,e02)
if(_oz(z,8,e,s,gg)){e02.wxVkey=1
var oP3=_n('g')
_(e02,oP3)
}
t92.wxXCkey=1
t92.wxXCkey=3
t92.wxXCkey=3
e02.wxXCkey=1
e02.wxXCkey=3
_(r,a82)
return r
}
e_[x[136]]={f:m134,j:[],i:[],ti:[],ic:[]}
d_[x[137]]={}
var m135=function(e,s,r,gg){
var z=gz$gwx12_136()
var oR3=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,oR3)
var fS3=_n('b')
_rz(z,fS3,'noAutoAuth',2,e,s,gg)
_(r,fS3)
return r
}
e_[x[137]]={f:m135,j:[],i:[],ti:[],ic:[]}
d_[x[138]]={}
var m136=function(e,s,r,gg){
var z=gz$gwx12_137()
var hU3=_v()
_(r,hU3)
if(_oz(z,0,e,s,gg)){hU3.wxVkey=1
var oV3=_mz(z,'a',['bind:message',1,'src',1],[],e,s,gg)
_(hU3,oV3)
}
hU3.wxXCkey=1
hU3.wxXCkey=3
return r
}
e_[x[138]]={f:m136,j:[],i:[],ti:[],ic:[]}
d_[x[139]]={}
var m137=function(e,s,r,gg){
var z=gz$gwx12_138()
var oX3=_mz(z,'a',['bind:close',0,'closeable',1,'customClass',1,'position',2,'show',3],[],e,s,gg)
var lY3=_n('view')
_rz(z,lY3,'class',5,e,s,gg)
var aZ3=_v()
_(lY3,aZ3)
if(_oz(z,6,e,s,gg)){aZ3.wxVkey=1
}
var t13=_v()
_(lY3,t13)
if(_oz(z,7,e,s,gg)){t13.wxVkey=1
}
aZ3.wxXCkey=1
t13.wxXCkey=1
_(oX3,lY3)
var e23=_mz(z,'b',['bind:click',8,'block',1,'class',2,'color',3,'round',4],[],e,s,gg)
_(oX3,e23)
_(r,oX3)
return r
}
e_[x[139]]={f:m137,j:[],i:[],ti:[],ic:[]}
d_[x[140]]={}
var m138=function(e,s,r,gg){
var z=gz$gwx12_139()
var o43=_mz(z,'c',['bind:close',0,'closeable',1,'customClass',1,'round',2,'show',3,'style',4],[],e,s,gg)
var x53=_n('view')
_rz(z,x53,'class',6,e,s,gg)
var o63=_v()
_(x53,o63)
if(_oz(z,7,e,s,gg)){o63.wxVkey=1
var f73=_mz(z,'b',['list',8,'marginTop',1,'needBtn',2],[],e,s,gg)
_(o63,f73)
}
else{o63.wxVkey=2
var c83=_mz(z,'a',['openType',12,'orderJumpUrl',1,'tasks',2],[],e,s,gg)
_(o63,c83)
}
o63.wxXCkey=1
o63.wxXCkey=3
o63.wxXCkey=3
_(o43,x53)
_(r,o43)
return r
}
e_[x[140]]={f:m138,j:[],i:[],ti:[],ic:[]}
d_[x[141]]={}
var m139=function(e,s,r,gg){
var z=gz$gwx12_140()
var o03=_n('slot')
_(r,o03)
return r
}
e_[x[141]]={f:m139,j:[],i:[],ti:[],ic:[]}
d_[x[142]]={}
var m140=function(e,s,r,gg){
var z=gz$gwx12_141()
var oB4=_v()
_(r,oB4)
if(_oz(z,0,e,s,gg)){oB4.wxVkey=1
var lC4=_mz(z,'c',['bind:click-overlay',1,'customClass',1,'show',2,'style',3],[],e,s,gg)
var aD4=_mz(z,'a',['bind:tap',5,'class',1,'name',2],[],e,s,gg)
_(lC4,aD4)
_(oB4,lC4)
}
else{oB4.wxVkey=2
var tE4=_mz(z,'c',['customClass',9,'overlayStyle',1,'show',2],[],e,s,gg)
var eF4=_n('view')
_rz(z,eF4,'class',12,e,s,gg)
var oH4=_n('view')
_rz(z,oH4,'class',13,e,s,gg)
var xI4=_v()
_(oH4,xI4)
if(_oz(z,14,e,s,gg)){xI4.wxVkey=1
var oJ4=_mz(z,'b',['bind:contact',15,'businessId',1,'contactClass',2,'openType',3,'sessionFrom',4],[],e,s,gg)
_(xI4,oJ4)
}
else if(_oz(z,20,e,s,gg)){xI4.wxVkey=2
}
else{xI4.wxVkey=3
}
xI4.wxXCkey=1
xI4.wxXCkey=3
_(eF4,oH4)
var bG4=_v()
_(eF4,bG4)
if(_oz(z,22,e,s,gg)){bG4.wxVkey=1
}
bG4.wxXCkey=1
_(tE4,eF4)
var fK4=_mz(z,'a',['bind:tap',23,'class',1,'name',2],[],e,s,gg)
_(tE4,fK4)
_(oB4,tE4)
}
var cL4=_n('d')
_rz(z,cL4,'id',26,e,s,gg)
_(r,cL4)
oB4.wxXCkey=1
oB4.wxXCkey=3
oB4.wxXCkey=3
return r
}
e_[x[142]]={f:m140,j:[],i:[],ti:[],ic:[]}
d_[x[143]]={}
var m141=function(e,s,r,gg){
var z=gz$gwx12_142()
var oN4=_mz(z,'c',['authTypeList',0,'authorizeScene',1,'beforGuide',1,'bind:afterGetGuide',2,'bind:catchGuide',3,'class',4,'containerStyle',5,'customStyle',6,'guideType',7,'hasPopupSlot',8,'kdtId',9,'redirectUrl',10,'requestParam',11],[],e,s,gg)
var cO4=_mz(z,'view',['class',13,'slot',1],[],e,s,gg)
var oP4=_n('d')
_rz(z,oP4,'name',15,e,s,gg)
_(cO4,oP4)
_(oN4,cO4)
var lQ4=_mz(z,'view',['class',16,'slot',1],[],e,s,gg)
var aR4=_mz(z,'e',['color',18,'round',1],[],e,s,gg)
_(lQ4,aR4)
_(oN4,lQ4)
_(r,oN4)
var tS4=_mz(z,'a',['alias',20,'award',1,'bind:close',2,'bind:roulette',3,'isWinning',4,'showResult',5],[],e,s,gg)
_(r,tS4)
var eT4=_n('f')
_rz(z,eT4,'id',26,e,s,gg)
_(r,eT4)
var bU4=_n('g')
_rz(z,bU4,'id',27,e,s,gg)
_(r,bU4)
var oV4=_mz(z,'b',['bind:close',28,'btnText',1,'extraData',2,'show',3,'title',4],[],e,s,gg)
_(r,oV4)
return r
}
e_[x[143]]={f:m141,j:[],i:[],ti:[],ic:[]}
d_[x[144]]={}
var m142=function(e,s,r,gg){
var z=gz$gwx12_143()
var oX4=_v()
_(r,oX4)
if(_oz(z,0,e,s,gg)){oX4.wxVkey=1
var fY4=_mz(z,'a',['bind:change',1,'time',1,'useSlot',2],[],e,s,gg)
var cZ4=_v()
_(fY4,cZ4)
if(_oz(z,4,e,s,gg)){cZ4.wxVkey=1
}
var h14=_v()
_(fY4,h14)
if(_oz(z,5,e,s,gg)){h14.wxVkey=1
}
cZ4.wxXCkey=1
h14.wxXCkey=1
_(oX4,fY4)
}
oX4.wxXCkey=1
oX4.wxXCkey=3
return r
}
e_[x[144]]={f:m142,j:[],i:[],ti:[],ic:[]}
d_[x[145]]={}
var m143=function(e,s,r,gg){
var z=gz$gwx12_144()
return r
}
e_[x[145]]={f:m143,j:[],i:[],ti:[],ic:[]}
d_[x[146]]={}
var m144=function(e,s,r,gg){
var z=gz$gwx12_145()
var o44=_mz(z,'b',['customClass',0,'round',1,'show',1],[],e,s,gg)
var l54=_mz(z,'a',['bind:click',3,'class',1,'name',2],[],e,s,gg)
_(o44,l54)
_(r,o44)
return r
}
e_[x[146]]={f:m144,j:[],i:[],ti:[],ic:[]}
d_[x[147]]={}
var m145=function(e,s,r,gg){
var z=gz$gwx12_146()
var t74=_v()
_(r,t74)
if(_oz(z,0,e,s,gg)){t74.wxVkey=1
var e84=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var b94=_mz(z,'a',['class',3,'name',1],[],e,s,gg)
_(e84,b94)
_(t74,e84)
}
t74.wxXCkey=1
t74.wxXCkey=3
return r
}
e_[x[147]]={f:m145,j:[],i:[],ti:[],ic:[]}
d_[x[148]]={}
var m146=function(e,s,r,gg){
var z=gz$gwx12_147()
var xA5=_n('a')
_rz(z,xA5,'isShowStoreInfo',0,e,s,gg)
var oB5=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fC5=_v()
_(oB5,fC5)
if(_oz(z,3,e,s,gg)){fC5.wxVkey=1
}
var cG5=_mz(z,'c',['bind:close',4,'description',1,'endDate',2,'joinThresholdDesc',3,'shopName',4,'showDetail',5,'startDate',6],[],e,s,gg)
_(oB5,cG5)
var oH5=_n('e')
_rz(z,oH5,'startDate',11,e,s,gg)
_(oB5,oH5)
var lI5=_mz(z,'d',['activityStatus',12,'alias',1,'animationList',2,'appTemplateType',3,'bind:joined',4,'bind:open-fail-popup',5,'bind:open-wecom-qr-code-popup',6,'bind:show-detail',7,'bind:update-tasks',8,'costPoints',9,'followExtraData',10,'id',11,'pointsName',12,'startDate',13,'tasks',14,'unWinningAward',15],[],e,s,gg)
_(oB5,lI5)
var cD5=_v()
_(oB5,cD5)
if(_oz(z,28,e,s,gg)){cD5.wxVkey=1
}
var hE5=_v()
_(oB5,hE5)
if(_oz(z,29,e,s,gg)){hE5.wxVkey=1
var aJ5=_n('h')
_rz(z,aJ5,'title',30,e,s,gg)
var tK5=_mz(z,'g',['orderJumpUrl',31,'tasks',1],[],e,s,gg)
_(aJ5,tK5)
_(hE5,aJ5)
}
var oF5=_v()
_(oB5,oF5)
if(_oz(z,33,e,s,gg)){oF5.wxVkey=1
var eL5=_n('h')
var bM5=_n('b')
_rz(z,bM5,'winners',34,e,s,gg)
_(eL5,bM5)
_(oF5,eL5)
}
var oN5=_mz(z,'f',['bind:close',35,'openType',1,'orderJumpUrl',2,'recommendGoodsList',3,'show',4,'tasks',5],[],e,s,gg)
_(oB5,oN5)
var xO5=_mz(z,'j',['bind:close',41,'show',1,'wecomCustomerQrCode',2],[],e,s,gg)
_(oB5,xO5)
fC5.wxXCkey=1
cD5.wxXCkey=1
hE5.wxXCkey=1
hE5.wxXCkey=3
oF5.wxXCkey=1
oF5.wxXCkey=3
_(xA5,oB5)
var oP5=_mz(z,'i',['needBindRelation',44,'scenes',1],[],e,s,gg)
_(xA5,oP5)
_(r,xA5)
var fQ5=_n('k')
_rz(z,fQ5,'id',46,e,s,gg)
_(r,fQ5)
return r
}
e_[x[148]]={f:m146,j:[],i:[],ti:[],ic:[]}
d_[x[149]]={}
var m147=function(e,s,r,gg){
var z=gz$gwx12_148()
var hS5=_n('a')
_rz(z,hS5,'src',0,e,s,gg)
_(r,hS5)
return r
}
e_[x[149]]={f:m147,j:[],i:[],ti:[],ic:[]}
d_[x[150]]={}
var m148=function(e,s,r,gg){
var z=gz$gwx12_149()
var cU5=_n('a')
_rz(z,cU5,'class',0,e,s,gg)
var oV5=_v()
_(cU5,oV5)
if(_oz(z,1,e,s,gg)){oV5.wxVkey=1
var lW5=_mz(z,'b',['componentData',2,'list',1],[],e,s,gg)
_(oV5,lW5)
}
else{oV5.wxVkey=2
}
var aX5=_n('c')
_rz(z,aX5,'id',5,e,s,gg)
_(cU5,aX5)
var tY5=_n('d')
_rz(z,tY5,'id',6,e,s,gg)
_(cU5,tY5)
oV5.wxXCkey=1
oV5.wxXCkey=3
_(r,cU5)
return r
}
e_[x[150]]={f:m148,j:[],i:[],ti:[],ic:[]}
d_[x[151]]={}
var m149=function(e,s,r,gg){
var z=gz$gwx12_150()
return r
}
e_[x[151]]={f:m149,j:[],i:[],ti:[],ic:[]}
d_[x[152]]={}
var m150=function(e,s,r,gg){
var z=gz$gwx12_151()
var o25=_n('a')
_rz(z,o25,'src',0,e,s,gg)
_(r,o25)
return r
}
e_[x[152]]={f:m150,j:[],i:[],ti:[],ic:[]}
d_[x[153]]={}
var m151=function(e,s,r,gg){
var z=gz$gwx12_152()
var o45=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,o45)
var f55=_n('b')
_rz(z,f55,'noAutoAuth',2,e,s,gg)
_(r,f55)
return r
}
e_[x[153]]={f:m151,j:[],i:[],ti:[],ic:[]}
d_[x[154]]={}
var m152=function(e,s,r,gg){
var z=gz$gwx12_153()
var h75=_n('a')
_rz(z,h75,'src',0,e,s,gg)
_(r,h75)
return r
}
e_[x[154]]={f:m152,j:[],i:[],ti:[],ic:[]}
d_[x[155]]={}
var m153=function(e,s,r,gg){
var z=gz$gwx12_154()
var c95=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,c95)
var o05=_n('b')
_rz(z,o05,'noAutoAuth',2,e,s,gg)
_(r,o05)
return r
}
e_[x[155]]={f:m153,j:[],i:[],ti:[],ic:[]}
d_[x[156]]={}
var m154=function(e,s,r,gg){
var z=gz$gwx12_155()
var aB6=_n('view')
_rz(z,aB6,'class',0,e,s,gg)
var bE6=_n('view')
_rz(z,bE6,'class',1,e,s,gg)
var oF6=_n('view')
_rz(z,oF6,'class',2,e,s,gg)
var oH6=_n('view')
_rz(z,oH6,'class',3,e,s,gg)
var fI6=_v()
_(oH6,fI6)
if(_oz(z,4,e,s,gg)){fI6.wxVkey=1
}
var cJ6=_v()
_(oH6,cJ6)
if(_oz(z,5,e,s,gg)){cJ6.wxVkey=1
}
var hK6=_v()
_(oH6,hK6)
if(_oz(z,6,e,s,gg)){hK6.wxVkey=1
}
var oL6=_v()
_(oH6,oL6)
if(_oz(z,7,e,s,gg)){oL6.wxVkey=1
}
fI6.wxXCkey=1
cJ6.wxXCkey=1
hK6.wxXCkey=1
oL6.wxXCkey=1
_(oF6,oH6)
var xG6=_v()
_(oF6,xG6)
if(_oz(z,8,e,s,gg)){xG6.wxVkey=1
}
xG6.wxXCkey=1
_(bE6,oF6)
var cM6=_n('view')
var oN6=_v()
_(cM6,oN6)
if(_oz(z,9,e,s,gg)){oN6.wxVkey=1
}
else{oN6.wxVkey=2
var lO6=_mz(z,'a',['authTypeList',11,'bind:next',1],[],e,s,gg)
_(oN6,lO6)
}
oN6.wxXCkey=1
oN6.wxXCkey=3
_(bE6,cM6)
_(aB6,bE6)
var tC6=_v()
_(aB6,tC6)
if(_oz(z,13,e,s,gg)){tC6.wxVkey=1
}
var eD6=_v()
_(aB6,eD6)
if(_oz(z,14,e,s,gg)){eD6.wxVkey=1
}
tC6.wxXCkey=1
eD6.wxXCkey=1
_(r,aB6)
return r
}
e_[x[156]]={f:m154,j:[],i:[],ti:[],ic:[]}
d_[x[157]]={}
var m155=function(e,s,r,gg){
var z=gz$gwx12_156()
var tQ6=_n('view')
var eR6=_v()
_(tQ6,eR6)
if(_oz(z,0,e,s,gg)){eR6.wxVkey=1
var bS6=_mz(z,'a',['activityInfo',1,'activityQuery',1,'bind:set-share-tag',2],[],e,s,gg)
_(eR6,bS6)
}
else{eR6.wxVkey=2
var oT6=_n('b')
_rz(z,oT6,'src',5,e,s,gg)
_(eR6,oT6)
}
var xU6=_n('c')
_rz(z,xU6,'noAutoAuth',6,e,s,gg)
_(tQ6,xU6)
eR6.wxXCkey=1
eR6.wxXCkey=3
eR6.wxXCkey=3
_(r,tQ6)
return r
}
e_[x[157]]={f:m155,j:[],i:[],ti:[],ic:[]}
d_[x[158]]={}
var m156=function(e,s,r,gg){
var z=gz$gwx12_157()
return r
}
e_[x[158]]={f:m156,j:[],i:[],ti:[],ic:[]}
d_[x[159]]={}
var m157=function(e,s,r,gg){
var z=gz$gwx12_158()
var cX6=_n('view')
_rz(z,cX6,'class',0,e,s,gg)
var hY6=_v()
_(cX6,hY6)
if(_oz(z,1,e,s,gg)){hY6.wxVkey=1
var c16=_v()
_(hY6,c16)
if(_oz(z,2,e,s,gg)){c16.wxVkey=1
var o86=_mz(z,'a',['autoFormatValue',3,'bottomRightIcon',1,'coupon',2,'customCouponBoxActionClass',3,'disabled',4,'displayType',5,'hideBtnWrap',6],[],e,s,gg)
_(c16,o86)
}
var o26=_v()
_(hY6,o26)
if(_oz(z,10,e,s,gg)){o26.wxVkey=1
var x96=_mz(z,'b',['bindtap',11,'customClass',1,'data-button',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(o26,x96)
}
var l36=_v()
_(hY6,l36)
if(_oz(z,17,e,s,gg)){l36.wxVkey=1
}
var a46=_v()
_(hY6,a46)
if(_oz(z,18,e,s,gg)){a46.wxVkey=1
var o06=_mz(z,'c',['bind:clickAvatar',19,'disabled',1],[],e,s,gg)
_(a46,o06)
}
var t56=_v()
_(hY6,t56)
if(_oz(z,21,e,s,gg)){t56.wxVkey=1
var fA7=_n('d')
_rz(z,fA7,'time',22,e,s,gg)
_(t56,fA7)
}
var e66=_v()
_(hY6,e66)
if(_oz(z,23,e,s,gg)){e66.wxVkey=1
var cB7=_mz(z,'d',['friend',24,'time',1],[],e,s,gg)
_(e66,cB7)
}
var b76=_v()
_(hY6,b76)
if(_oz(z,26,e,s,gg)){b76.wxVkey=1
}
c16.wxXCkey=1
c16.wxXCkey=3
o26.wxXCkey=1
o26.wxXCkey=3
l36.wxXCkey=1
a46.wxXCkey=1
a46.wxXCkey=3
t56.wxXCkey=1
t56.wxXCkey=3
e66.wxXCkey=1
e66.wxXCkey=3
b76.wxXCkey=1
}
else{hY6.wxVkey=2
}
var oZ6=_v()
_(cX6,oZ6)
if(_oz(z,28,e,s,gg)){oZ6.wxVkey=1
var hC7=_mz(z,'e',['bind:next',29,'scene',1],[],e,s,gg)
var oD7=_v()
_(hC7,oD7)
if(_oz(z,31,e,s,gg)){oD7.wxVkey=1
var cE7=_mz(z,'b',['customClass',32,'plain',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(oD7,cE7)
}
oD7.wxXCkey=1
oD7.wxXCkey=3
_(oZ6,hC7)
}
else if(_oz(z,37,e,s,gg)){oZ6.wxVkey=2
var oF7=_mz(z,'b',['bind:tap',38,'customClass',1,'data-button',2,'plain',3,'round',4,'size',5,'type',6],[],e,s,gg)
_(oZ6,oF7)
}
hY6.wxXCkey=1
hY6.wxXCkey=3
oZ6.wxXCkey=1
oZ6.wxXCkey=3
oZ6.wxXCkey=3
_(r,cX6)
return r
}
e_[x[159]]={f:m157,j:[],i:[],ti:[],ic:[]}
d_[x[160]]={}
var m158=function(e,s,r,gg){
var z=gz$gwx12_159()
var aH7=_v()
_(r,aH7)
var tI7=function(bK7,eJ7,oL7,gg){
var oN7=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],bK7,eJ7,gg)
var fO7=_v()
_(oN7,fO7)
if(_oz(z,5,bK7,eJ7,gg)){fO7.wxVkey=1
}
var cP7=_mz(z,'view',['class',6,'style',1],[],bK7,eJ7,gg)
var hQ7=_v()
_(cP7,hQ7)
if(_oz(z,8,bK7,eJ7,gg)){hQ7.wxVkey=1
var oR7=_mz(z,'b',['name',9,'size',1],[],bK7,eJ7,gg)
_(hQ7,oR7)
}
else{hQ7.wxVkey=2
var cS7=_mz(z,'a',['customClass',12,'round',1],[],bK7,eJ7,gg)
_(hQ7,cS7)
}
hQ7.wxXCkey=1
hQ7.wxXCkey=3
hQ7.wxXCkey=3
_(oN7,cP7)
fO7.wxXCkey=1
_(oL7,oN7)
return oL7
}
aH7.wxXCkey=4
_2z(z,0,tI7,e,s,gg,aH7,'item','index','index')
return r
}
e_[x[160]]={f:m158,j:[],i:[],ti:[],ic:[]}
d_[x[161]]={}
var m159=function(e,s,r,gg){
var z=gz$gwx12_160()
var lU7=_mz(z,'a',['bind:click-overlay',0,'customClass',1,'show',1],[],e,s,gg)
var aV7=_mz(z,'b',['bind:tap',3,'color',1,'name',2,'size',3],[],e,s,gg)
_(lU7,aV7)
var tW7=_n('view')
_rz(z,tW7,'class',7,e,s,gg)
var eX7=_v()
_(tW7,eX7)
if(_oz(z,8,e,s,gg)){eX7.wxVkey=1
}
var bY7=_v()
_(tW7,bY7)
if(_oz(z,9,e,s,gg)){bY7.wxVkey=1
var x17=_mz(z,'d',['autoFormatValue',10,'bind:click-btn',1,'btnIcon',2,'btnText',3,'coupon',4,'displayType',5],[],e,s,gg)
_(bY7,x17)
}
var o27=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var f37=_v()
_(o27,f37)
if(_oz(z,18,e,s,gg)){f37.wxVkey=1
var c47=_mz(z,'e',['bind:next',19,'scene',1],[],e,s,gg)
var h57=_mz(z,'c',['customClass',21,'round',1,'size',2,'type',3],[],e,s,gg)
_(c47,h57)
_(f37,c47)
}
else{f37.wxVkey=2
var o67=_mz(z,'c',['bind:tap',26,'customClass',1,'data-button',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(f37,o67)
}
f37.wxXCkey=1
f37.wxXCkey=3
f37.wxXCkey=3
_(tW7,o27)
var oZ7=_v()
_(tW7,oZ7)
if(_oz(z,32,e,s,gg)){oZ7.wxVkey=1
}
eX7.wxXCkey=1
bY7.wxXCkey=1
bY7.wxXCkey=3
oZ7.wxXCkey=1
_(lU7,tW7)
_(r,lU7)
return r
}
e_[x[161]]={f:m159,j:[],i:[],ti:[],ic:[]}
d_[x[162]]={}
var m160=function(e,s,r,gg){
var z=gz$gwx12_161()
var o87=_v()
_(r,o87)
if(_oz(z,0,e,s,gg)){o87.wxVkey=1
var l97=_v()
_(o87,l97)
var a07=function(eB8,tA8,bC8,gg){
var xE8=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-item',3],[],eB8,tA8,gg)
var oF8=_v()
_(xE8,oF8)
if(_oz(z,7,eB8,tA8,gg)){oF8.wxVkey=1
}
oF8.wxXCkey=1
_(bC8,xE8)
return bC8
}
l97.wxXCkey=2
_2z(z,1,a07,e,s,gg,l97,'item','index','index')
}
o87.wxXCkey=1
return r
}
e_[x[162]]={f:m160,j:[],i:[],ti:[],ic:[]}
d_[x[163]]={}
var m161=function(e,s,r,gg){
var z=gz$gwx12_162()
var cH8=_mz(z,'a',['bind:close',0,'customClass',1,'position',1,'show',2,'title',3],[],e,s,gg)
_(r,cH8)
return r
}
e_[x[163]]={f:m161,j:[],i:[],ti:[],ic:[]}
d_[x[164]]={}
var m162=function(e,s,r,gg){
var z=gz$gwx12_163()
var oJ8=_n('view')
var cK8=_mz(z,'a',['bind:cancel',0,'bind:click-overlay',1,'bind:select',1,'cancelText',2,'options',3,'show',4],[],e,s,gg)
_(oJ8,cK8)
var oL8=_mz(z,'b',['bind:click-overlay',6,'customClass',1,'show',2],[],e,s,gg)
var lM8=_mz(z,'c',['bind:tap',9,'color',1,'name',2,'size',3],[],e,s,gg)
_(oL8,lM8)
var aN8=_mz(z,'d',['bind:tap',13,'customClass',1,'round',2,'type',3],[],e,s,gg)
_(oL8,aN8)
_(oJ8,oL8)
_(r,oJ8)
return r
}
e_[x[164]]={f:m162,j:[],i:[],ti:[],ic:[]}
d_[x[165]]={}
var m163=function(e,s,r,gg){
var z=gz$gwx12_164()
var eP8=_n('view')
_rz(z,eP8,'class',0,e,s,gg)
var bQ8=_n('slot')
_rz(z,bQ8,'name',1,e,s,gg)
_(eP8,bQ8)
var oR8=_mz(z,'a',['bind:change',2,'bind:finish',1,'class',2,'time',3,'useSlot',4],[],e,s,gg)
var xS8=_v()
_(oR8,xS8)
if(_oz(z,7,e,s,gg)){xS8.wxVkey=1
}
xS8.wxXCkey=1
_(eP8,oR8)
_(r,eP8)
return r
}
e_[x[165]]={f:m163,j:[],i:[],ti:[],ic:[]}
d_[x[166]]={}
var m164=function(e,s,r,gg){
var z=gz$gwx12_165()
var fU8=_n('a')
var cV8=_n('view')
_rz(z,cV8,'class',0,e,s,gg)
var oX8=_n('view')
_rz(z,oX8,'class',1,e,s,gg)
var oZ8=_n('f')
_(oX8,oZ8)
var cY8=_v()
_(oX8,cY8)
if(_oz(z,2,e,s,gg)){cY8.wxVkey=1
var l18=_n('c')
_(cY8,l18)
}
cY8.wxXCkey=1
cY8.wxXCkey=3
_(cV8,oX8)
var hW8=_v()
_(cV8,hW8)
if(_oz(z,3,e,s,gg)){hW8.wxVkey=1
var a28=_n('b')
_(hW8,a28)
}
var t38=_n('d')
_(cV8,t38)
var e48=_n('e')
_(cV8,e48)
hW8.wxXCkey=1
hW8.wxXCkey=3
_(fU8,cV8)
_(r,fU8)
return r
}
e_[x[166]]={f:m164,j:[],i:[],ti:[],ic:[]}
d_[x[167]]={}
var m165=function(e,s,r,gg){
var z=gz$gwx12_166()
var o68=_mz(z,'a',['bindmessage',0,'src',1],[],e,s,gg)
_(r,o68)
return r
}
e_[x[167]]={f:m165,j:[],i:[],ti:[],ic:[]}
d_[x[168]]={}
var m166=function(e,s,r,gg){
var z=gz$gwx12_167()
var o88=_n('page-meta')
_rz(z,o88,'pageStyle',0,e,s,gg)
var f98=_mz(z,'view',['class',1,'hidden',1,'style',2],[],e,s,gg)
var hA9=_mz(z,'b',['border',4,'customClass',1,'fixed',2,'id',3,'title',4,'zIndex',5],[],e,s,gg)
var oB9=_mz(z,'i',['bind:click',10,'class',1,'name',2,'slot',3],[],e,s,gg)
_(hA9,oB9)
_(f98,hA9)
var c08=_v()
_(f98,c08)
if(_oz(z,14,e,s,gg)){c08.wxVkey=1
var cC9=_n('e')
_rz(z,cC9,'tips',15,e,s,gg)
_(c08,cC9)
}
else{c08.wxVkey=2
var lE9=_mz(z,'a',['class',17,'customClass',1,'fit',2,'height',3,'src',4,'style',5,'width',6],[],e,s,gg)
_(c08,lE9)
var aF9=_mz(z,'view',['class',24,'id',1],[],e,s,gg)
var eH9=_n('d')
_rz(z,eH9,'info',26,e,s,gg)
_(aF9,eH9)
var tG9=_v()
_(aF9,tG9)
if(_oz(z,27,e,s,gg)){tG9.wxVkey=1
var bI9=_n('h')
_rz(z,bI9,'componentData',28,e,s,gg)
_(tG9,bI9)
}
tG9.wxXCkey=1
tG9.wxXCkey=3
_(c08,aF9)
var oD9=_v()
_(c08,oD9)
if(_oz(z,29,e,s,gg)){oD9.wxVkey=1
var oJ9=_n('view')
_rz(z,oJ9,'class',30,e,s,gg)
var xK9=_v()
_(oJ9,xK9)
if(_oz(z,31,e,s,gg)){xK9.wxVkey=1
var oL9=_n('j')
_rz(z,oL9,'customClass',32,e,s,gg)
_(xK9,oL9)
}
else if(_oz(z,33,e,s,gg)){xK9.wxVkey=2
var fM9=_mz(z,'j',['bind:click',34,'customClass',1,'data-flag',2],[],e,s,gg)
_(xK9,fM9)
}
else{xK9.wxVkey=3
var cN9=_mz(z,'k',['authTypeList',38,'bind:next',1,'btnClass',2,'data-flag',3],[],e,s,gg)
var hO9=_n('j')
_rz(z,hO9,'customClass',42,e,s,gg)
_(cN9,hO9)
_(xK9,cN9)
}
xK9.wxXCkey=1
xK9.wxXCkey=3
xK9.wxXCkey=3
xK9.wxXCkey=3
_(oD9,oJ9)
}
oD9.wxXCkey=1
oD9.wxXCkey=3
}
c08.wxXCkey=1
c08.wxXCkey=3
c08.wxXCkey=3
_(o88,f98)
var oP9=_n('g')
_(o88,oP9)
var cQ9=_mz(z,'f',['bind:close',43,'show',1],[],e,s,gg)
_(o88,cQ9)
var oR9=_mz(z,'c',['activityInfo',45,'bind:afterSubmit',1,'bind:close',2,'data-flag',3,'show',4],[],e,s,gg)
_(o88,oR9)
_(r,o88)
return r
}
e_[x[168]]={f:m166,j:[],i:[],ti:[],ic:[]}
d_[x[169]]={}
var m167=function(e,s,r,gg){
var z=gz$gwx12_168()
return r
}
e_[x[169]]={f:m167,j:[],i:[],ti:[],ic:[]}
d_[x[170]]={}
var m168=function(e,s,r,gg){
var z=gz$gwx12_169()
var tU9=_mz(z,'b',['closeOnClickOverlay',0,'customStyle',1,'lockScroll',1,'overlay',2,'position',3,'safeAreaInsetBottom',4,'show',5,'zIndex',6],[],e,s,gg)
var eV9=_n('view')
_rz(z,eV9,'class',8,e,s,gg)
var bW9=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var oX9=_mz(z,'c',['class',11,'name',1,'size',2],[],e,s,gg)
_(bW9,oX9)
_(eV9,bW9)
var xY9=_n('view')
_rz(z,xY9,'class',14,e,s,gg)
var oZ9=_mz(z,'c',['class',15,'name',1],[],e,s,gg)
_(xY9,oZ9)
var f19=_mz(z,'a',['class',17,'info',1],[],e,s,gg)
_(xY9,f19)
_(eV9,xY9)
var c29=_mz(z,'d',['bind:close',19,'show',1,'zIndex',2],[],e,s,gg)
_(eV9,c29)
_(tU9,eV9)
_(r,tU9)
return r
}
e_[x[170]]={f:m168,j:[],i:[],ti:[],ic:[]}
d_[x[171]]={}
var m169=function(e,s,r,gg){
var z=gz$gwx12_170()
var o49=_n('view')
_rz(z,o49,'class',0,e,s,gg)
var c59=_n('view')
_rz(z,c59,'class',1,e,s,gg)
var l79=_mz(z,'a',['class',2,'name',1],[],e,s,gg)
_(c59,l79)
var a89=_mz(z,'a',['class',4,'name',1],[],e,s,gg)
_(c59,a89)
var o69=_v()
_(c59,o69)
if(_oz(z,6,e,s,gg)){o69.wxVkey=1
var t99=_mz(z,'a',['class',7,'name',1],[],e,s,gg)
_(o69,t99)
}
o69.wxXCkey=1
o69.wxXCkey=3
_(o49,c59)
var e09=_mz(z,'view',['bind:tap',9,'class',1],[],e,s,gg)
var bA0=_mz(z,'a',['class',11,'name',1],[],e,s,gg)
_(e09,bA0)
_(o49,e09)
_(r,o49)
return r
}
e_[x[171]]={f:m169,j:[],i:[],ti:[],ic:[]}
d_[x[172]]={}
var m170=function(e,s,r,gg){
var z=gz$gwx12_171()
var xC0=_mz(z,'a',['bind:close',0,'closeable',1,'customStyle',1,'position',2,'round',3,'safeAreaInsetBottom',4,'show',5,'style',6],[],e,s,gg)
var oD0=_mz(z,'view',['class',8,'id',1],[],e,s,gg)
var fE0=_mz(z,'b',['border',10,'customClass',1,'inset',2],[],e,s,gg)
var oH0=_mz(z,'c',['adjustPosition',13,'bind:change',1,'catchtap',2,'center',3,'customStyle',4,'data-name',5,'errorMessage',6,'focus',7,'label',8,'labelClass',9,'maxlength',10,'placeholder',11,'showConfirmBar',12,'titleWidth',13,'type',14,'value',15],[],e,s,gg)
_(fE0,oH0)
var cI0=_mz(z,'c',['adjustPosition',29,'bind:change',1,'border',2,'center',3,'customStyle',4,'data-name',5,'disabled',6,'errorMessage',7,'label',8,'labelClass',9,'placeholder',10,'showConfirmBar',11,'titleWidth',12,'type',13,'value',14],[],e,s,gg)
_(fE0,cI0)
var cF0=_v()
_(fE0,cF0)
if(_oz(z,44,e,s,gg)){cF0.wxVkey=1
var oJ0=_mz(z,'c',['adjustPosition',45,'bind:change',1,'border',2,'catchtap',3,'center',4,'customStyle',5,'data-name',6,'errorMessage',7,'focus',8,'label',9,'labelClass',10,'maxlength',11,'placeholder',12,'showConfirmBar',13,'titleWidth',14,'type',15,'value',16],[],e,s,gg)
_(cF0,oJ0)
}
var hG0=_v()
_(fE0,hG0)
if(_oz(z,62,e,s,gg)){hG0.wxVkey=1
var lK0=_mz(z,'c',['adjustPosition',63,'bind:change',1,'border',2,'catchtap',3,'center',4,'customStyle',5,'data-name',6,'errorMessage',7,'focus',8,'label',9,'labelClass',10,'maxlength',11,'placeholder',12,'showConfirmBar',13,'titleWidth',14,'type',15,'value',16],[],e,s,gg)
_(hG0,lK0)
}
cF0.wxXCkey=1
cF0.wxXCkey=3
hG0.wxXCkey=1
hG0.wxXCkey=3
_(oD0,fE0)
var aL0=_mz(z,'d',['bind:click',80,'customClass',1,'loading',2,'loadingText',3],[],e,s,gg)
_(oD0,aL0)
_(xC0,oD0)
_(r,xC0)
return r
}
e_[x[172]]={f:m170,j:[],i:[],ti:[],ic:[]}
d_[x[173]]={}
var m171=function(e,s,r,gg){
var z=gz$gwx12_172()
var eN0=_n('view')
var bO0=_n('view')
_rz(z,bO0,'class',0,e,s,gg)
var oP0=_v()
_(bO0,oP0)
if(_oz(z,1,e,s,gg)){oP0.wxVkey=1
var xQ0=_mz(z,'a',['class',2,'name',1],[],e,s,gg)
_(oP0,xQ0)
}
else{oP0.wxVkey=2
var oR0=_mz(z,'a',['class',5,'name',1],[],e,s,gg)
_(oP0,oR0)
}
oP0.wxXCkey=1
oP0.wxXCkey=3
oP0.wxXCkey=3
_(eN0,bO0)
var fS0=_mz(z,'b',['class',7,'pageBgColor',1],[],e,s,gg)
_(eN0,fS0)
_(r,eN0)
return r
}
e_[x[173]]={f:m171,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/ump/@vant/weapp/dist/action-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/action-sheet/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/action-sheet/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/action-sheet/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/action-sheet/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/button/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/button/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/card/index.json'] = {"component":true,"usingComponents":{"a":"../tag/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/card/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/card/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/card/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/card/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/cell-group/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/cell-group/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/cell-group/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/cell-group/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/cell-group/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/cell/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/cell/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/count-down/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/count-down/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/count-down/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/count-down/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/count-down/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/field/index.json'] = {"component":true,"usingComponents":{"van-cell":"../cell/index","van-icon":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"van-icon":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/field/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/field/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/field/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/field/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/image/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/image/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/image/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/image/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/image/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/info/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/info/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/info/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/info/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/nav-bar/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/nav-bar/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/nav-bar/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/nav-bar/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/nav-bar/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/share-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"./options","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/share-sheet/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/share-sheet/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/share-sheet/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/share-sheet/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/share-sheet/options.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/share-sheet/options.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/share-sheet/options.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/share-sheet/options.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/share-sheet/options.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/stepper/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/stepper/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/stepper/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/stepper/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/stepper/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/sticky/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/sticky/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/sticky/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/sticky/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/sticky/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/switch/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/switch/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/switch/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/switch/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/switch/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/tab/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/tab/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/tab/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/tab/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/tab/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/tabs/index.json'] = {"component":true,"usingComponents":{"a":"../info/index","b":"../sticky/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/tabs/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/tabs/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/tabs/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/tabs/index.wxml' );
		__wxAppCode__['packages/ump/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/@vant/weapp/dist/tag/index.wxml'] = [$gwx12, './packages/ump/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/ump/@vant/weapp/dist/tag/index.wxml'] = $gwx12( './packages/ump/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/ump/apps/cards/index.json'] = {"navigationBarTitleText":"刮刮乐","usingComponents":{"a":"/components/znb-web-view/index","b":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/apps/cards/index.wxml'] = [$gwx12, './packages/ump/apps/cards/index.wxml'];else __wxAppCode__['packages/ump/apps/cards/index.wxml'] = $gwx12( './packages/ump/apps/cards/index.wxml' );
		__wxAppCode__['packages/ump/apps/crazy/help/index.json'] = {"navigationBarTitleText":"疯狂猜","usingComponents":{"a":"/components/znb-web-view/index","b":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/apps/crazy/help/index.wxml'] = [$gwx12, './packages/ump/apps/crazy/help/index.wxml'];else __wxAppCode__['packages/ump/apps/crazy/help/index.wxml'] = $gwx12( './packages/ump/apps/crazy/help/index.wxml' );
		__wxAppCode__['packages/ump/apps/crazy/index.json'] = {"navigationBarTitleText":"疯狂猜","usingComponents":{"a":"/components/znb-web-view/index","b":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/apps/crazy/index.wxml'] = [$gwx12, './packages/ump/apps/crazy/index.wxml'];else __wxAppCode__['packages/ump/apps/crazy/index.wxml'] = $gwx12( './packages/ump/apps/crazy/index.wxml' );
		__wxAppCode__['packages/ump/apps/shake/index.json'] = {"navigationBarTitleText":"摇一摇","usingComponents":{"a":"/components/znb-web-view/index","b":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/apps/shake/index.wxml'] = [$gwx12, './packages/ump/apps/shake/index.wxml'];else __wxAppCode__['packages/ump/apps/shake/index.wxml'] = $gwx12( './packages/ump/apps/shake/index.wxml' );
		__wxAppCode__['packages/ump/apps/zodiac/index.json'] = {"navigationBarTitleText":"生肖翻翻看","usingComponents":{"a":"/components/znb-web-view/index","b":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/apps/zodiac/index.wxml'] = [$gwx12, './packages/ump/apps/zodiac/index.wxml'];else __wxAppCode__['packages/ump/apps/zodiac/index.wxml'] = $gwx12( './packages/ump/apps/zodiac/index.wxml' );
		__wxAppCode__['packages/ump/bargain-purchase/home/index.json'] = {"navigationBarTitleText":"砍价购","usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/bargain-purchase/home/index.wxml'] = [$gwx12, './packages/ump/bargain-purchase/home/index.wxml'];else __wxAppCode__['packages/ump/bargain-purchase/home/index.wxml'] = $gwx12( './packages/ump/bargain-purchase/home/index.wxml' );
		__wxAppCode__['packages/ump/blind-box/auth/index.json'] = {"navigationBarTitleText":"盲盒","usingComponents":{"a":"/components/znb-web-view/index","b":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/blind-box/auth/index.wxml'] = [$gwx12, './packages/ump/blind-box/auth/index.wxml'];else __wxAppCode__['packages/ump/blind-box/auth/index.wxml'] = $gwx12( './packages/ump/blind-box/auth/index.wxml' );
		__wxAppCode__['packages/ump/bundle-purchase/goods-list/index.json'] = {"navigationBarTitleText":"打包一口价","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/components/znb-web-view/index","b":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/bundle-purchase/goods-list/index.wxml'] = [$gwx12, './packages/ump/bundle-purchase/goods-list/index.wxml'];else __wxAppCode__['packages/ump/bundle-purchase/goods-list/index.wxml'] = $gwx12( './packages/ump/bundle-purchase/goods-list/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/activity-card/index.json'] = {"component":true,"usingComponents":{"a":"../../../common/components/subscribe-message/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/activity-card/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/activity-card/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/activity-card/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/activity-card/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/activity-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/activity-pop/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/activity-pop/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/activity-pop/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/activity-pop/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/avatar-list/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/avatar-list/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/avatar-list/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/avatar-list/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/avatar-list/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/goods-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/goods-item/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/goods-item/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/goods-item/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/goods-item/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/goods-list/index.json'] = {"component":true,"usingComponents":{"a":"../goods-item/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/goods-list/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/goods-list/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/goods-list/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/goods-list/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/header/index.json'] = {"component":true,"usingComponents":{"a":"../join-carousel/index","b":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/header/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/header/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/header/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/header/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/join-carousel/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/join-carousel/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/join-carousel/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/join-carousel/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/join-carousel/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/components/user-list/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/components/user-list/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/components/user-list/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/components/user-list/index.wxml'] = $gwx12( './packages/ump/carve-coupon/components/user-list/index.wxml' );
		__wxAppCode__['packages/ump/carve-coupon/index.json'] = {"enablePullDownRefresh":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"./components/activity-card/index","c":"./components/activity-pop/index","d":"./components/goods-list/index","e":"./components/header/index","f":"./components/user-list/index","g":"./components/avatar-list/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/carve-coupon/index.wxml'] = [$gwx12, './packages/ump/carve-coupon/index.wxml'];else __wxAppCode__['packages/ump/carve-coupon/index.wxml'] = $gwx12( './packages/ump/carve-coupon/index.wxml' );
		__wxAppCode__['packages/ump/collect-gift/home/components/uploader/index.json'] = {"component":true,"usingComponents":{"a":"../../../../common/components/icon/index","b":"/packages/async-main/@vant/weapp/dist/toast/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/collect-gift/home/components/uploader/index.wxml'] = [$gwx12, './packages/ump/collect-gift/home/components/uploader/index.wxml'];else __wxAppCode__['packages/ump/collect-gift/home/components/uploader/index.wxml'] = $gwx12( './packages/ump/collect-gift/home/components/uploader/index.wxml' );
		__wxAppCode__['packages/ump/collect-gift/home/index.json'] = {"component":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"../../../async-main/common/components/form-view/index","c":"../../common/components/icon/index","d":"./components/uploader/index","e":"../../common/rewards-list/index","f":"../../components/subscribe-fail-popup/index","g":"../../../async-main/components/account/user-authorize/index","h":"../../@vant/weapp/dist/button/index","i":"../../../async-main/@vant/weapp/dist/toast/index","j":"../../../async-main/@vant/weapp/dist/notify/index","_":"../../../../components/_/index"},"navigationBarBackgroundColor":"#FFCE00","navigationBarTextStyle":"white","navigationBarTitleText":"收藏有礼","componentPlaceholder":{"b":"_","g":"_","i":"_","j":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/collect-gift/home/index.wxml'] = [$gwx12, './packages/ump/collect-gift/home/index.wxml'];else __wxAppCode__['packages/ump/collect-gift/home/index.wxml'] = $gwx12( './packages/ump/collect-gift/home/index.wxml' );
		__wxAppCode__['packages/ump/common/components/icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/common/components/icon/index.wxml'] = [$gwx12, './packages/ump/common/components/icon/index.wxml'];else __wxAppCode__['packages/ump/common/components/icon/index.wxml'] = $gwx12( './packages/ump/common/components/icon/index.wxml' );
		__wxAppCode__['packages/ump/common/components/subscribe-message/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/common/components/subscribe-message/index.wxml'] = [$gwx12, './packages/ump/common/components/subscribe-message/index.wxml'];else __wxAppCode__['packages/ump/common/components/subscribe-message/index.wxml'] = $gwx12( './packages/ump/common/components/subscribe-message/index.wxml' );
		__wxAppCode__['packages/ump/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/common/components/theme-view/index.wxml'] = [$gwx12, './packages/ump/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/ump/common/components/theme-view/index.wxml'] = $gwx12( './packages/ump/common/components/theme-view/index.wxml' );
		__wxAppCode__['packages/ump/common/products-featured/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/common/products-featured/index.wxml'] = [$gwx12, './packages/ump/common/products-featured/index.wxml'];else __wxAppCode__['packages/ump/common/products-featured/index.wxml'] = $gwx12( './packages/ump/common/products-featured/index.wxml' );
		__wxAppCode__['packages/ump/common/rewards-list/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/common/rewards-list/index.wxml'] = [$gwx12, './packages/ump/common/rewards-list/index.wxml'];else __wxAppCode__['packages/ump/common/rewards-list/index.wxml'] = $gwx12( './packages/ump/common/rewards-list/index.wxml' );
		__wxAppCode__['packages/ump/components/account/simple-popup/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/account/simple-popup/index.wxml'] = [$gwx12, './packages/ump/components/account/simple-popup/index.wxml'];else __wxAppCode__['packages/ump/components/account/simple-popup/index.wxml'] = $gwx12( './packages/ump/components/account/simple-popup/index.wxml' );
		__wxAppCode__['packages/ump/components/animate-number/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/animate-number/index.wxml'] = [$gwx12, './packages/ump/components/animate-number/index.wxml'];else __wxAppCode__['packages/ump/components/animate-number/index.wxml'] = $gwx12( './packages/ump/components/animate-number/index.wxml' );
		__wxAppCode__['packages/ump/components/empty/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/empty/index.wxml'] = [$gwx12, './packages/ump/components/empty/index.wxml'];else __wxAppCode__['packages/ump/components/empty/index.wxml'] = $gwx12( './packages/ump/components/empty/index.wxml' );
		__wxAppCode__['packages/ump/components/follow-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/follow-popup/index.wxml'] = [$gwx12, './packages/ump/components/follow-popup/index.wxml'];else __wxAppCode__['packages/ump/components/follow-popup/index.wxml'] = $gwx12( './packages/ump/components/follow-popup/index.wxml' );
		__wxAppCode__['packages/ump/components/goods-recommend/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/goods-recommend/index.wxml'] = [$gwx12, './packages/ump/components/goods-recommend/index.wxml'];else __wxAppCode__['packages/ump/components/goods-recommend/index.wxml'] = $gwx12( './packages/ump/components/goods-recommend/index.wxml' );
		__wxAppCode__['packages/ump/components/message/subscribe-message/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/message/subscribe-message/index.wxml'] = [$gwx12, './packages/ump/components/message/subscribe-message/index.wxml'];else __wxAppCode__['packages/ump/components/message/subscribe-message/index.wxml'] = $gwx12( './packages/ump/components/message/subscribe-message/index.wxml' );
		__wxAppCode__['packages/ump/components/subscribe-fail-popup/index.json'] = {"component":true,"usingComponents":{"a":"../../common/components/icon/index","b":"../../@vant/weapp/dist/button/index","c":"/@vant/weapp/dist/popup/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/subscribe-fail-popup/index.wxml'] = [$gwx12, './packages/ump/components/subscribe-fail-popup/index.wxml'];else __wxAppCode__['packages/ump/components/subscribe-fail-popup/index.wxml'] = $gwx12( './packages/ump/components/subscribe-fail-popup/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/actions/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/actions/button/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/actions/button/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/actions/button/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/actions/button/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/actions/checkbox/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/checkbox/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/actions/checkbox/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/actions/checkbox/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/actions/checkbox/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/actions/checkbox/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/actions/stamp/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/actions/stamp/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/actions/stamp/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/actions/stamp/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/actions/stamp/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/actions/status/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/actions/status/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/actions/status/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/actions/status/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/actions/status/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/content/content-body/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/content/content-body/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/content/content-body/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/content/content-body/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/content/content-body/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/content/content-box/index.json'] = {"component":true,"usingComponents":{"a":"../content-body/index","b":"../../description/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/content/content-box/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/content/content-box/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/content/content-box/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/content/content-box/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/coupon-box/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/coupon-box/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/coupon-box/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/coupon-box/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/coupon-box/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/description/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/count-down/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/description/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/description/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/description/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/description/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/discount-info/discount-body/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/discount-info/discount-body/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/discount-info/discount-body/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/discount-info/discount-body/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/discount-info/discount-body/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/discount-info/discount-box/index.json'] = {"component":true,"usingComponents":{"a":"../discount-body/index","b":"../../description/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/discount-info/discount-box/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/discount-info/discount-box/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/discount-info/discount-box/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/discount-info/discount-box/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/coupon/index.json'] = {"component":true,"usingComponents":{"a":"./coupon-box/index","b":"./discount-info/discount-box/index","c":"./actions/stamp/index","d":"./content/content-box/index","e":"./actions/button/index","f":"./actions/checkbox/index","g":"./actions/status/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/coupon/index.wxml'] = [$gwx12, './packages/ump/components/ump/coupon/index.wxml'];else __wxAppCode__['packages/ump/components/ump/coupon/index.wxml'] = $gwx12( './packages/ump/components/ump/coupon/index.wxml' );
		__wxAppCode__['packages/ump/components/ump/guide-button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/toast/index","b":"/@vant/weapp/dist/popup/index","c":"../../../@vant/weapp/dist/button/index","d":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/components/ump/guide-button/index.wxml'] = [$gwx12, './packages/ump/components/ump/guide-button/index.wxml'];else __wxAppCode__['packages/ump/components/ump/guide-button/index.wxml'] = $gwx12( './packages/ump/components/ump/guide-button/index.wxml' );
		__wxAppCode__['packages/ump/coupon-pack/fetch/index.json'] = {"navigationBarTitleText":"优惠券礼包","usingComponents":{"a":"/components/znb-web-view/index","b":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/coupon-pack/fetch/index.wxml'] = [$gwx12, './packages/ump/coupon-pack/fetch/index.wxml'];else __wxAppCode__['packages/ump/coupon-pack/fetch/index.wxml'] = $gwx12( './packages/ump/coupon-pack/fetch/index.wxml' );
		__wxAppCode__['packages/ump/discount-packages/components/goods-item/index.json'] = {"component":true,"usingComponents":{"a":"../../../common/components/theme-view/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/discount-packages/components/goods-item/index.wxml'] = [$gwx12, './packages/ump/discount-packages/components/goods-item/index.wxml'];else __wxAppCode__['packages/ump/discount-packages/components/goods-item/index.wxml'] = $gwx12( './packages/ump/discount-packages/components/goods-item/index.wxml' );
		__wxAppCode__['packages/ump/discount-packages/components/sku-header-price/index.json'] = {"component":true,"usingComponents":{"a":"../../../common/components/theme-view/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/discount-packages/components/sku-header-price/index.wxml'] = [$gwx12, './packages/ump/discount-packages/components/sku-header-price/index.wxml'];else __wxAppCode__['packages/ump/discount-packages/components/sku-header-price/index.wxml'] = $gwx12( './packages/ump/discount-packages/components/sku-header-price/index.wxml' );
		__wxAppCode__['packages/ump/discount-packages/components/submit-bar/index.json'] = {"component":true,"usingComponents":{"a":"../../../common/components/theme-view/index","b":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/discount-packages/components/submit-bar/index.wxml'] = [$gwx12, './packages/ump/discount-packages/components/submit-bar/index.wxml'];else __wxAppCode__['packages/ump/discount-packages/components/submit-bar/index.wxml'] = $gwx12( './packages/ump/discount-packages/components/submit-bar/index.wxml' );
		__wxAppCode__['packages/ump/discount-packages/index.json'] = {"navigationBarTitleText":"优惠套餐","usingComponents":{"a":"/pages/common/page-container/index","b":"./components/submit-bar/index","c":"./components/goods-item/index","d":"./components/sku-header-price/index","e":"../../async-main/common/components/base-sku/index","f":"../../async-main/@vant/weapp/dist/toast/index","g":"../../async-main/@vant/weapp/dist/checkbox/index","h":"../../async-main/@vant/weapp/dist/checkbox-group/index","i":"../../async-main/components/showcase/components/salesman-cube/index","j":"../@vant/weapp/dist/cell/index","k":"../@vant/weapp/dist/cell-group/index","_":"../../../components/_/index"},"componentPlaceholder":{"e":"_","f":"_","g":"_","h":"_","i":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/discount-packages/index.wxml'] = [$gwx12, './packages/ump/discount-packages/index.wxml'];else __wxAppCode__['packages/ump/discount-packages/index.wxml'] = $gwx12( './packages/ump/discount-packages/index.wxml' );
		__wxAppCode__['packages/ump/fission/index.json'] = {"navigationBarTitleText":"优惠券礼包","enablePullDownRefresh":true,"usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/fission/index.wxml'] = [$gwx12, './packages/ump/fission/index.wxml'];else __wxAppCode__['packages/ump/fission/index.wxml'] = $gwx12( './packages/ump/fission/index.wxml' );
		__wxAppCode__['packages/ump/gift/cart/index.json'] = {"navigationBarTitleText":"我要送礼","navigationBarBackgroundColor":"#e0493f","navigationBarTextStyle":"white","usingComponents":{"a":"/pages/common/page-container/index","b":"../components/goods-item/index","c":"../components/gift-header/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/cart/index.wxml'] = [$gwx12, './packages/ump/gift/cart/index.wxml'];else __wxAppCode__['packages/ump/gift/cart/index.wxml'] = $gwx12( './packages/ump/gift/cart/index.wxml' );
		__wxAppCode__['packages/ump/gift/components/gift-header/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/components/gift-header/index.wxml'] = [$gwx12, './packages/ump/gift/components/gift-header/index.wxml'];else __wxAppCode__['packages/ump/gift/components/gift-header/index.wxml'] = $gwx12( './packages/ump/gift/components/gift-header/index.wxml' );
		__wxAppCode__['packages/ump/gift/components/goods-item/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/stepper/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/components/goods-item/index.wxml'] = [$gwx12, './packages/ump/gift/components/goods-item/index.wxml'];else __wxAppCode__['packages/ump/gift/components/goods-item/index.wxml'] = $gwx12( './packages/ump/gift/components/goods-item/index.wxml' );
		__wxAppCode__['packages/ump/gift/components/order-cell-group/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/components/order-cell-group/index.wxml'] = [$gwx12, './packages/ump/gift/components/order-cell-group/index.wxml'];else __wxAppCode__['packages/ump/gift/components/order-cell-group/index.wxml'] = $gwx12( './packages/ump/gift/components/order-cell-group/index.wxml' );
		__wxAppCode__['packages/ump/gift/components/order-cell/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/card/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/components/order-cell/index.wxml'] = [$gwx12, './packages/ump/gift/components/order-cell/index.wxml'];else __wxAppCode__['packages/ump/gift/components/order-cell/index.wxml'] = $gwx12( './packages/ump/gift/components/order-cell/index.wxml' );
		__wxAppCode__['packages/ump/gift/gift-list/index.json'] = {"navigationBarTitleText":"礼物记录","enablePullDownRefresh":true,"navigationBarBackgroundColor":"#e0493f","navigationBarTextStyle":"white","usingComponents":{"a":"/pages/common/page-container/index","b":"../components/order-cell-group/index","c":"../components/order-cell/index","d":"../../@vant/weapp/dist/tabs/index","e":"../../@vant/weapp/dist/tab/index","f":"../../components/empty/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/gift-list/index.wxml'] = [$gwx12, './packages/ump/gift/gift-list/index.wxml'];else __wxAppCode__['packages/ump/gift/gift-list/index.wxml'] = $gwx12( './packages/ump/gift/gift-list/index.wxml' );
		__wxAppCode__['packages/ump/gift/goods-list/index.json'] = {"navigationBarTitleText":"挑选礼物","navigationBarBackgroundColor":"#e0493f","navigationBarTextStyle":"white","usingComponents":{"a":"/pages/common/page-container/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/goods-list/index.wxml'] = [$gwx12, './packages/ump/gift/goods-list/index.wxml'];else __wxAppCode__['packages/ump/gift/goods-list/index.wxml'] = $gwx12( './packages/ump/gift/goods-list/index.wxml' );
		__wxAppCode__['packages/ump/gift/open-gift/index.json'] = {"navigationBarTitleText":"抢礼物","usingComponents":{"a":"/pages/common/page-container/index","b":"../../../async-main/common/components/form-view/index","c":"../../../async-main/components/account/wx-login/index","d":"../../../async-main/components/account/user-authorize/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/open-gift/index.wxml'] = [$gwx12, './packages/ump/gift/open-gift/index.wxml'];else __wxAppCode__['packages/ump/gift/open-gift/index.wxml'] = $gwx12( './packages/ump/gift/open-gift/index.wxml' );
		__wxAppCode__['packages/ump/gift/share/components/action-btn/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/share/components/action-btn/index.wxml'] = [$gwx12, './packages/ump/gift/share/components/action-btn/index.wxml'];else __wxAppCode__['packages/ump/gift/share/components/action-btn/index.wxml'] = $gwx12( './packages/ump/gift/share/components/action-btn/index.wxml' );
		__wxAppCode__['packages/ump/gift/share/components/address-bar/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/cell/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/share/components/address-bar/index.wxml'] = [$gwx12, './packages/ump/gift/share/components/address-bar/index.wxml'];else __wxAppCode__['packages/ump/gift/share/components/address-bar/index.wxml'] = $gwx12( './packages/ump/gift/share/components/address-bar/index.wxml' );
		__wxAppCode__['packages/ump/gift/share/components/gift-goods/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/share/components/gift-goods/index.wxml'] = [$gwx12, './packages/ump/gift/share/components/gift-goods/index.wxml'];else __wxAppCode__['packages/ump/gift/share/components/gift-goods/index.wxml'] = $gwx12( './packages/ump/gift/share/components/gift-goods/index.wxml' );
		__wxAppCode__['packages/ump/gift/share/components/lottery-status/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/share/components/lottery-status/index.wxml'] = [$gwx12, './packages/ump/gift/share/components/lottery-status/index.wxml'];else __wxAppCode__['packages/ump/gift/share/components/lottery-status/index.wxml'] = $gwx12( './packages/ump/gift/share/components/lottery-status/index.wxml' );
		__wxAppCode__['packages/ump/gift/share/components/message-input/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/share/components/message-input/index.wxml'] = [$gwx12, './packages/ump/gift/share/components/message-input/index.wxml'];else __wxAppCode__['packages/ump/gift/share/components/message-input/index.wxml'] = $gwx12( './packages/ump/gift/share/components/message-input/index.wxml' );
		__wxAppCode__['packages/ump/gift/share/components/user-list/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/share/components/user-list/index.wxml'] = [$gwx12, './packages/ump/gift/share/components/user-list/index.wxml'];else __wxAppCode__['packages/ump/gift/share/components/user-list/index.wxml'] = $gwx12( './packages/ump/gift/share/components/user-list/index.wxml' );
		__wxAppCode__['packages/ump/gift/share/index.json'] = {"navigationBarTitleText":"我要送礼","usingComponents":{"a":"/pages/common/page-container/index","b":"../components/gift-header/index","c":"./components/message-input/index","d":"./components/address-bar/index","e":"./components/action-btn/index","f":"./components/lottery-status/index","g":"./components/user-list/index","h":"./components/gift-goods/index","i":"../../../async-main/common/components/form-view/index","j":"../../@vant/weapp/dist/action-sheet/index","k":"../../../async-main/@vant/weapp/dist/dialog/index","_":"../../../../components/_/index"},"componentPlaceholder":{"i":"_","k":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/share/index.wxml'] = [$gwx12, './packages/ump/gift/share/index.wxml'];else __wxAppCode__['packages/ump/gift/share/index.wxml'] = $gwx12( './packages/ump/gift/share/index.wxml' );
		__wxAppCode__['packages/ump/gift/using-tips/instructions/index.json'] = {"navigationBarTitleText":"使用说明","navigationBarBackgroundColor":"#e0493f","navigationBarTextStyle":"white","usingComponents":{"a":"/pages/common/page-container/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/using-tips/instructions/index.wxml'] = [$gwx12, './packages/ump/gift/using-tips/instructions/index.wxml'];else __wxAppCode__['packages/ump/gift/using-tips/instructions/index.wxml'] = $gwx12( './packages/ump/gift/using-tips/instructions/index.wxml' );
		__wxAppCode__['packages/ump/gift/using-tips/rules/index.json'] = {"navigationBarTitleText":"用户规则","navigationBarBackgroundColor":"#e0493f","navigationBarTextStyle":"white","usingComponents":{"a":"/pages/common/page-container/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/gift/using-tips/rules/index.wxml'] = [$gwx12, './packages/ump/gift/using-tips/rules/index.wxml'];else __wxAppCode__['packages/ump/gift/using-tips/rules/index.wxml'] = $gwx12( './packages/ump/gift/using-tips/rules/index.wxml' );
		__wxAppCode__['packages/ump/handsel-expand/index.json'] = {"navigationBarTitleText":"助力定金膨胀","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/components/znb-web-view/index","b":"../../async-main/components/account/inject-protocol/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/handsel-expand/index.wxml'] = [$gwx12, './packages/ump/handsel-expand/index.wxml'];else __wxAppCode__['packages/ump/handsel-expand/index.wxml'] = $gwx12( './packages/ump/handsel-expand/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/activity-card/index.json'] = {"component":true,"usingComponents":{"a":"../initiator-info/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/activity-card/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/activity-card/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/activity-card/index.wxml'] = $gwx12( './packages/ump/helpcut/components/activity-card/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/activity-coupon/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/activity-coupon/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/activity-coupon/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/activity-coupon/index.wxml'] = $gwx12( './packages/ump/helpcut/components/activity-coupon/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/activity-header/index.json'] = {"component":true,"usingComponents":{"a":"../bargain-rule/index","b":"../activity-card/index","c":"../bargain-user/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/activity-header/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/activity-header/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/activity-header/index.wxml'] = $gwx12( './packages/ump/helpcut/components/activity-header/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/activity-records/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/activity-records/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/activity-records/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/activity-records/index.wxml'] = $gwx12( './packages/ump/helpcut/components/activity-records/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/activity-status/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/common/components/form-view/index","b":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/activity-status/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/activity-status/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/activity-status/index.wxml'] = $gwx12( './packages/ump/helpcut/components/activity-status/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/bargain-rule/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/bargain-rule/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/bargain-rule/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/bargain-rule/index.wxml'] = $gwx12( './packages/ump/helpcut/components/bargain-rule/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/bargain-user/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/bargain-user/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/bargain-user/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/bargain-user/index.wxml'] = $gwx12( './packages/ump/helpcut/components/bargain-user/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/fixed-sku-price/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/fixed-sku-price/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/fixed-sku-price/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/fixed-sku-price/index.wxml'] = $gwx12( './packages/ump/helpcut/components/fixed-sku-price/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/helpcut-firstcut/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/animate-number/index","b":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/helpcut-firstcut/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/helpcut-firstcut/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/helpcut-firstcut/index.wxml'] = $gwx12( './packages/ump/helpcut/components/helpcut-firstcut/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/helpcut-goods/index.json'] = {"component":true,"usingComponents":{"a":"../bargain-rule/index","b":"../bargain-user/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/helpcut-goods/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/helpcut-goods/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/helpcut-goods/index.wxml'] = $gwx12( './packages/ump/helpcut/components/helpcut-goods/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/helpcut-invite-post/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/share-sheet/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/helpcut-invite-post/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/helpcut-invite-post/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/helpcut-invite-post/index.wxml'] = $gwx12( './packages/ump/helpcut/components/helpcut-invite-post/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/helpcut-popup/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/goods-recommend/index","b":"../../../components/account/simple-popup/index","c":"/packages/async-main/components/account/user-authorize/index","d":"/@vant/weapp/dist/popup/index","e":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/helpcut-popup/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/helpcut-popup/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/helpcut-popup/index.wxml'] = $gwx12( './packages/ump/helpcut/components/helpcut-popup/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/helpcut-records/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/helpcut-records/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/helpcut-records/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/helpcut-records/index.wxml'] = $gwx12( './packages/ump/helpcut/components/helpcut-records/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/helpcut-status/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/goods-recommend/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/helpcut-status/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/helpcut-status/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/helpcut-status/index.wxml'] = $gwx12( './packages/ump/helpcut/components/helpcut-status/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/helpcut-success/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/helpcut-success/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/helpcut-success/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/helpcut-success/index.wxml'] = $gwx12( './packages/ump/helpcut/components/helpcut-success/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/initiator-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/initiator-info/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/initiator-info/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/initiator-info/index.wxml'] = $gwx12( './packages/ump/helpcut/components/initiator-info/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/components/invite-post/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/action-sheet/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/components/invite-post/index.wxml'] = [$gwx12, './packages/ump/helpcut/components/invite-post/index.wxml'];else __wxAppCode__['packages/ump/helpcut/components/invite-post/index.wxml'] = $gwx12( './packages/ump/helpcut/components/invite-post/index.wxml' );
		__wxAppCode__['packages/ump/helpcut/index.json'] = {"navigationBarTitleText":"砍价购","enablePullDownRefresh":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"../components/follow-popup/index","c":"../../async-main/common/components/base-sku/index","d":"../../async-main/@y/behavior-verify/src/miniapp/weapp/index","e":"./components/activity-header/index","f":"./components/activity-status/index","g":"./components/activity-records/index","h":"../common/products-featured/index","i":"./components/fixed-sku-price/index","j":"./components/invite-post/index","k":"./components/helpcut-invite-post/index","l":"./components/activity-coupon/index","m":"./components/helpcut-success/index","n":"./components/helpcut-goods/index","o":"./components/helpcut-status/index","p":"./components/helpcut-records/index","q":"./components/helpcut-popup/index","r":"./components/helpcut-firstcut/index","s":"../../async-main/@vant/weapp/dist/toast/index","_":"../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_","s":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/helpcut/index.wxml'] = [$gwx12, './packages/ump/helpcut/index.wxml'];else __wxAppCode__['packages/ump/helpcut/index.wxml'] = $gwx12( './packages/ump/helpcut/index.wxml' );
		__wxAppCode__['packages/ump/in-sourcing-fission/index.json'] = {"navigationBarTitleText":"活动首页","enablePullDownRefresh":true,"usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/in-sourcing-fission/index.wxml'] = [$gwx12, './packages/ump/in-sourcing-fission/index.wxml'];else __wxAppCode__['packages/ump/in-sourcing-fission/index.wxml'] = $gwx12( './packages/ump/in-sourcing-fission/index.wxml' );
		__wxAppCode__['packages/ump/integral-store/coupon/index.json'] = {"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/integral-store/coupon/index.wxml'] = [$gwx12, './packages/ump/integral-store/coupon/index.wxml'];else __wxAppCode__['packages/ump/integral-store/coupon/index.wxml'] = $gwx12( './packages/ump/integral-store/coupon/index.wxml' );
		__wxAppCode__['packages/ump/integral-store/index.json'] = {"usingComponents":{"_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/integral-store/index.wxml'] = [$gwx12, './packages/ump/integral-store/index.wxml'];else __wxAppCode__['packages/ump/integral-store/index.wxml'] = $gwx12( './packages/ump/integral-store/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/draw-notice/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/count-down/index","b":"../../../@vant/weapp/dist/switch/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/draw-notice/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/draw-notice/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/draw-notice/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/draw-notice/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/goods-card/index.json'] = {"component":true,"usingComponents":{"a":"../my-code/index","b":"../main-btns/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/goods-card/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/goods-card/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/goods-card/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/goods-card/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/goods-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/goods-item/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/goods-item/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/goods-item/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/goods-item/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/main-btns/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/main-btns/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/main-btns/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/main-btns/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/main-btns/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/my-code/index.json'] = {"component":true,"usingComponents":{"a":"../pop-container/index","b":"../user-item/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/my-code/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/my-code/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/my-code/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/my-code/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/pop-container/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/pop-container/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/pop-container/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/pop-container/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/pop-container/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/rules-content/index.json'] = {"component":true,"usingComponents":{"a":"../pop-container/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/rules-content/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/rules-content/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/rules-content/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/rules-content/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/task-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","b":"../../../@vant/weapp/dist/button/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/task-item/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/task-item/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/task-item/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/task-item/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/tips-content/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/tips-content/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/tips-content/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/tips-content/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/tips-content/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/title-bar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/title-bar/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/title-bar/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/title-bar/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/title-bar/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/to-buy/index.json'] = {"component":true,"usingComponents":{"a":"../pop-container/index","b":"../goods-item/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/to-buy/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/to-buy/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/to-buy/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/to-buy/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/to-feature/index.json'] = {"component":true,"usingComponents":{"a":"../pop-container/index","b":"../task-item/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/to-feature/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/to-feature/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/to-feature/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/to-feature/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/to-follow/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/follow-popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/to-follow/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/to-follow/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/to-follow/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/to-follow/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/components/user-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/components/user-item/index.wxml'] = [$gwx12, './packages/ump/lottery-code/components/user-item/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/components/user-item/index.wxml'] = $gwx12( './packages/ump/lottery-code/components/user-item/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/code-pop/index.json'] = {"component":true,"usingComponents":{"a":"../../components/pop-container/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/code-pop/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/code-pop/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/code-pop/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/code-pop/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/code-sku/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/common/components/base-sku/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/code-sku/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/code-sku/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/code-sku/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/code-sku/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/description-wrap/index.json'] = {"component":true,"usingComponents":{"a":"../../components/title-bar/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/description-wrap/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/description-wrap/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/description-wrap/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/description-wrap/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/end-card/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/end-card/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/end-card/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/end-card/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/end-card/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/goods-list/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/goods-list/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/goods-list/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/goods-list/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/goods-list/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/handsel-pop/index.json'] = {"component":true,"usingComponents":{"a":"../../components/pop-container/index","b":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/handsel-pop/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/handsel-pop/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/handsel-pop/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/handsel-pop/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/header-wrap/index.json'] = {"component":true,"usingComponents":{"a":"../../components/tips-content/index","b":"../../components/rules-content/index","c":"../../components/goods-card/index","d":"../../components/draw-notice/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/header-wrap/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/header-wrap/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/header-wrap/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/header-wrap/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/navigation-bar/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/navigation-bar/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/navigation-bar/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/navigation-bar/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/navigation-bar/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/prize-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/prize-pop/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/prize-pop/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/prize-pop/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/prize-pop/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/share-pop/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/action-sheet/index","b":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/share-pop/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/share-pop/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/share-pop/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/share-pop/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/task-list/index.json'] = {"component":true,"usingComponents":{"a":"../../components/title-bar/index","b":"../../components/task-item/index","c":"../../components/to-follow/index","d":"../../components/to-feature/index","e":"../../components/to-buy/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/task-list/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/task-list/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/task-list/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/task-list/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/containers/winner-list/index.json'] = {"component":true,"usingComponents":{"a":"../../components/title-bar/index","b":"../../components/user-item/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/containers/winner-list/index.wxml'] = [$gwx12, './packages/ump/lottery-code/containers/winner-list/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/containers/winner-list/index.wxml'] = $gwx12( './packages/ump/lottery-code/containers/winner-list/index.wxml' );
		__wxAppCode__['packages/ump/lottery-code/index.json'] = {"navigationBarTextStyle":"white","navigationStyle":"custom","usingComponents":{"a":"/pages/common/page-container/index","b":"./containers/navigation-bar/index","c":"./containers/header-wrap/index","d":"./containers/task-list/index","e":"./containers/description-wrap/index","f":"./containers/winner-list/index","g":"./containers/goods-list/index","h":"./containers/prize-pop/index","i":"./containers/share-pop/index","j":"./containers/code-pop/index","k":"./containers/code-sku/index","l":"./containers/handsel-pop/index","m":"./containers/end-card/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/lottery-code/index.wxml'] = [$gwx12, './packages/ump/lottery-code/index.wxml'];else __wxAppCode__['packages/ump/lottery-code/index.wxml'] = $gwx12( './packages/ump/lottery-code/index.wxml' );
		__wxAppCode__['packages/ump/meet-reduce-goods/index.json'] = {"navigationBarTitleText":"满减送","usingComponents":{"a":"/components/znb-web-view/index","b":"../../async-main/components/account/inject-protocol/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/meet-reduce-goods/index.wxml'] = [$gwx12, './packages/ump/meet-reduce-goods/index.wxml'];else __wxAppCode__['packages/ump/meet-reduce-goods/index.wxml'] = $gwx12( './packages/ump/meet-reduce-goods/index.wxml' );
		__wxAppCode__['packages/ump/membercard-groupon/index.json'] = {"navigationBarTitleText":"会员卡拼团","usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/membercard-groupon/index.wxml'] = [$gwx12, './packages/ump/membercard-groupon/index.wxml'];else __wxAppCode__['packages/ump/membercard-groupon/index.wxml'] = $gwx12( './packages/ump/membercard-groupon/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/detail/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/detail/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/detail/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/detail/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/detail/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/fail-popup/index.json'] = {"component":true,"usingComponents":{"a":"../task-item/index","b":"../../../../components/goods-recommend/index","c":"/@vant/weapp/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/fail-popup/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/fail-popup/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/fail-popup/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/fail-popup/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/list-container/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/list-container/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/list-container/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/list-container/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/list-container/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/result/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/components/message/contact/index","c":"/@vant/weapp/dist/popup/index","d":"/packages/async-main/@vant/weapp/dist/toast/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/result/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/result/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/result/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/result/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/roulette/index.json'] = {"component":true,"usingComponents":{"a":"../result/index","b":"../../../../components/follow-popup/index","c":"../../../../components/ump/guide-button/index","d":"/packages/async-main/@vant/weapp/dist/icon/index","e":"../../../../@vant/weapp/dist/button/index","f":"/packages/async-main/@vant/weapp/dist/toast/index","g":"/packages/async-main/@vant/weapp/dist/dialog/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"d":"_","f":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/roulette/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/roulette/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/roulette/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/roulette/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/start-date/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/count-down/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/start-date/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/start-date/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/start-date/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/start-date/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/task-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/task-item/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/task-item/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/task-item/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/task-item/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/components/winner/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/components/winner/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/components/winner/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/components/winner/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/components/winner/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/casino/index.json'] = {"navigationBarTitleText":"幸运大抽奖","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/pages/common/page-container/index","b":"./components/winner/index","c":"./components/detail/index","d":"./components/roulette/index","e":"./components/start-date/index","f":"./components/fail-popup/index","g":"./components/task-item/index","h":"./components/list-container/index","i":"../../../async-main/components/showcase/components/salesman-cube/index","j":"./components/wecom-qr-code-popup/index","k":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"i":"_","k":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/casino/index.wxml'] = [$gwx12, './packages/ump/new-lottery/casino/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/casino/index.wxml'] = $gwx12( './packages/ump/new-lottery/casino/index.wxml' );
		__wxAppCode__['packages/ump/new-lottery/list/index.json'] = {"usingComponents":{"a":"/components/znb-web-view/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/new-lottery/list/index.wxml'] = [$gwx12, './packages/ump/new-lottery/list/index.wxml'];else __wxAppCode__['packages/ump/new-lottery/list/index.wxml'] = $gwx12( './packages/ump/new-lottery/list/index.wxml' );
		__wxAppCode__['packages/ump/periodbuy-list/index.json'] = {"navigationBarTitleText":"周期购商品列表","usingComponents":{"a":"/pages/common/page-container/index","b":"../../async-usecenter/components/showcase/period-buy/index","c":"../../async-main/@vant/weapp/dist/toast/index","d":"../../async-main/@vant/weapp/dist/notify/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/periodbuy-list/index.wxml'] = [$gwx12, './packages/ump/periodbuy-list/index.wxml'];else __wxAppCode__['packages/ump/periodbuy-list/index.wxml'] = $gwx12( './packages/ump/periodbuy-list/index.wxml' );
		__wxAppCode__['packages/ump/pintuan/detail/index.json'] = {"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/pintuan/detail/index.wxml'] = [$gwx12, './packages/ump/pintuan/detail/index.wxml'];else __wxAppCode__['packages/ump/pintuan/detail/index.wxml'] = $gwx12( './packages/ump/pintuan/detail/index.wxml' );
		__wxAppCode__['packages/ump/pintuan/playing-instruction/index.json'] = {"navigationBarTitleText":"多人拼团玩法","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/components/znb-web-view/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/pintuan/playing-instruction/index.wxml'] = [$gwx12, './packages/ump/pintuan/playing-instruction/index.wxml'];else __wxAppCode__['packages/ump/pintuan/playing-instruction/index.wxml'] = $gwx12( './packages/ump/pintuan/playing-instruction/index.wxml' );
		__wxAppCode__['packages/ump/plusbuy/index.json'] = {"navigationBarTitleText":"优惠换购","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/components/znb-web-view/index","b":"../../async-main/components/account/inject-protocol/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/plusbuy/index.wxml'] = [$gwx12, './packages/ump/plusbuy/index.wxml'];else __wxAppCode__['packages/ump/plusbuy/index.wxml'] = $gwx12( './packages/ump/plusbuy/index.wxml' );
		__wxAppCode__['packages/ump/presents/index.json'] = {"navigationBarTitleText":"我的赠品","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/presents/index.wxml'] = [$gwx12, './packages/ump/presents/index.wxml'];else __wxAppCode__['packages/ump/presents/index.wxml'] = $gwx12( './packages/ump/presents/index.wxml' );
		__wxAppCode__['packages/ump/second-half-discount/index.json'] = {"navigationBarTitleText":"第2件半价","usingComponents":{"a":"/components/znb-web-view/index","b":"../../async-main/components/account/inject-protocol/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/second-half-discount/index.wxml'] = [$gwx12, './packages/ump/second-half-discount/index.wxml'];else __wxAppCode__['packages/ump/second-half-discount/index.wxml'] = $gwx12( './packages/ump/second-half-discount/index.wxml' );
		__wxAppCode__['packages/ump/share-benefit/components/share-card/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/share-benefit/components/share-card/index.wxml'] = [$gwx12, './packages/ump/share-benefit/components/share-card/index.wxml'];else __wxAppCode__['packages/ump/share-benefit/components/share-card/index.wxml'] = $gwx12( './packages/ump/share-benefit/components/share-card/index.wxml' );
		__wxAppCode__['packages/ump/share-benefit/index.json'] = {"navigationBarTitleText":"分享有礼","usingComponents":{"a":"./components/share-card/index","b":"/components/znb-web-view/index","c":"../../async-main/components/account/inject-protocol/index","_":"../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/share-benefit/index.wxml'] = [$gwx12, './packages/ump/share-benefit/index.wxml'];else __wxAppCode__['packages/ump/share-benefit/index.wxml'] = $gwx12( './packages/ump/share-benefit/index.wxml' );
		__wxAppCode__['packages/ump/sign-in/index.json'] = {"usingComponents":{"_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/sign-in/index.wxml'] = [$gwx12, './packages/ump/sign-in/index.wxml'];else __wxAppCode__['packages/ump/sign-in/index.wxml'] = $gwx12( './packages/ump/sign-in/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/components/activity-info/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/ump/coupon/index","b":"../../../@vant/weapp/dist/button/index","c":"../friend-avatar/index","d":"../start-time/index","e":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/components/activity-info/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/components/activity-info/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/components/activity-info/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/components/activity-info/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/components/friend-avatar/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/tag/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/components/friend-avatar/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/components/friend-avatar/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/components/friend-avatar/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/components/friend-avatar/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/components/friend-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","c":"../../../@vant/weapp/dist/button/index","d":"../../../components/ump/coupon/index","e":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/components/friend-popup/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/components/friend-popup/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/components/friend-popup/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/components/friend-popup/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/components/recommend/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/components/recommend/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/components/recommend/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/components/recommend/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/components/recommend/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/components/rule/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/components/rule/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/components/rule/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/components/rule/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/components/rule/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/components/share-pop/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/share-sheet/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"../../../@vant/weapp/dist/button/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/components/share-pop/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/components/share-pop/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/components/share-pop/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/components/share-pop/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/components/start-time/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/count-down/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/components/start-time/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/components/start-time/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/components/start-time/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/components/start-time/index.wxml' );
		__wxAppCode__['packages/ump/split-coupon-friend/index.json'] = {"navigationBarTitleText":"好友瓜分券","enablePullDownRefresh":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"./components/friend-popup/index","c":"./components/activity-info/index","d":"./components/recommend/index","e":"./components/share-pop/index","f":"./components/rule/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/split-coupon-friend/index.wxml'] = [$gwx12, './packages/ump/split-coupon-friend/index.wxml'];else __wxAppCode__['packages/ump/split-coupon-friend/index.wxml'] = $gwx12( './packages/ump/split-coupon-friend/index.wxml' );
		__wxAppCode__['packages/ump/welike/index.json'] = {"navigationBarTitleText":"大家喜欢","usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/welike/index.wxml'] = [$gwx12, './packages/ump/welike/index.wxml'];else __wxAppCode__['packages/ump/welike/index.wxml'] = $gwx12( './packages/ump/welike/index.wxml' );
		__wxAppCode__['packages/ump/wine-tasting/activity/index.json'] = {"navigationBarTitleText":"活动详情","navigationStyle":"custom","backgroundColor":"#FFF","usingComponents":{"a":"../../@vant/weapp/dist/image/index","b":"../../@vant/weapp/dist/nav-bar/index","c":"../components/submit-popup/index","d":"../components/desc-card/index","e":"../components/abnormal/index","f":"../components/applied-popup/index","g":"../../../async-main/components/account/inject-protocol/index","h":"../../../async-usecenter/components/showcase/rich-text/index","i":"../../../async-main/@vant/weapp/dist/icon/index","j":"../../@vant/weapp/dist/button/index","k":"../../../async-main/components/account/user-authorize/index","_":"../../../../components/_/index"},"componentPlaceholder":{"g":"_","h":"_","i":"_","k":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/wine-tasting/activity/index.wxml'] = [$gwx12, './packages/ump/wine-tasting/activity/index.wxml'];else __wxAppCode__['packages/ump/wine-tasting/activity/index.wxml'] = $gwx12( './packages/ump/wine-tasting/activity/index.wxml' );
		__wxAppCode__['packages/ump/wine-tasting/components/abnormal/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/wine-tasting/components/abnormal/index.wxml'] = [$gwx12, './packages/ump/wine-tasting/components/abnormal/index.wxml'];else __wxAppCode__['packages/ump/wine-tasting/components/abnormal/index.wxml'] = $gwx12( './packages/ump/wine-tasting/components/abnormal/index.wxml' );
		__wxAppCode__['packages/ump/wine-tasting/components/applied-popup/index.json'] = {"component":true,"usingComponents":{"a":"../desc-card/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"../../../components/message/subscribe-message/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/wine-tasting/components/applied-popup/index.wxml'] = [$gwx12, './packages/ump/wine-tasting/components/applied-popup/index.wxml'];else __wxAppCode__['packages/ump/wine-tasting/components/applied-popup/index.wxml'] = $gwx12( './packages/ump/wine-tasting/components/applied-popup/index.wxml' );
		__wxAppCode__['packages/ump/wine-tasting/components/desc-card/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/wine-tasting/components/desc-card/index.wxml'] = [$gwx12, './packages/ump/wine-tasting/components/desc-card/index.wxml'];else __wxAppCode__['packages/ump/wine-tasting/components/desc-card/index.wxml'] = $gwx12( './packages/ump/wine-tasting/components/desc-card/index.wxml' );
		__wxAppCode__['packages/ump/wine-tasting/components/submit-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../../@vant/weapp/dist/cell-group/index","c":"../../../@vant/weapp/dist/field/index","d":"../../../@vant/weapp/dist/button/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/wine-tasting/components/submit-popup/index.wxml'] = [$gwx12, './packages/ump/wine-tasting/components/submit-popup/index.wxml'];else __wxAppCode__['packages/ump/wine-tasting/components/submit-popup/index.wxml'] = $gwx12( './packages/ump/wine-tasting/components/submit-popup/index.wxml' );
		__wxAppCode__['packages/ump/wine-tasting/sign-in/index.json'] = {"navigationBarTitleText":"签到","navigationBarBackgroundColor":"#FFF","backgroundColor":"#FFF","usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","b":"../../../async-main/pages/common/page-container/components/copyright/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ump/wine-tasting/sign-in/index.wxml'] = [$gwx12, './packages/ump/wine-tasting/sign-in/index.wxml'];else __wxAppCode__['packages/ump/wine-tasting/sign-in/index.wxml'] = $gwx12( './packages/ump/wine-tasting/sign-in/index.wxml' );
	
	define("packages/ump/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[6],exports.modules={"1F7m":function(t,e,n){n.d(e,"a",function(){return r});var r={TINY_PAGE:6,COUPONS:13,BROWSE_GOODS:21,OTHER:14}},"3BQV":function(t,e,n){n.d(e,"c",function(){return s}),n.d(e,"a",function(){return d}),n.d(e,"b",function(){return p}),n.d(e,"d",function(){return l});var r=n("Fcif"),i=n("53ek"),a=n("1Uvd"),o=n("OPDa"),c=getApp(),s=t=>Object(i.a)({sku:{isNoSku:t=>t.sku.none_sku,id:t=>t.sku.collection_id,tree:t=>t.sku.tree},skuForSkuComponent:t=>t.sku},[],t),u=()=>{var t=[0,1,2,3,5,6,7,8,9],e=[13,15,18],n=e.map(e=>t.map(t=>""+e+t)),r=t=>Math.floor(t*Math.random()),i=r(e.length),a=r(t.length),o=n[i][a],c=r(1e4);return o+"****"+(c=c?c+1e3:c)},d=function(t,e,n){void 0===t&&(t=0),void 0===e&&(e=0);var r=e,i=e;isNaN(+e)&&(e=0),isNaN(+t)||+t<=0?t=100:t-e>0&&(t-=e);for(var a=[],o=0;o<10;o++){n||(r=(+e+Math.random()*t).toFixed(2),i=(+e+Math.random()*t).toFixed(2));var c=u(),s=parseInt(3*Math.random()+"",10),d=[c+"发起了砍价",c+"大刀一挥帮好友砍掉了 "+r+" 元",c+"砍价成功了，"+i+" 元购得商品"];a.push({isShort:s<1,message:d[s],mobile:a.concat(u())})}return a},p=(t,e)=>o.a.getPageSpmTypeId()+"~"+t+"~"+e+"~"+Object(a.a)(8),l=t=>{var{et:e="view",ei:n="view",en:i,pt:a="helpCut",params:o={}}=t;c.logger&&c.logger.log({et:e,ei:n,en:i,pt:a,params:Object(r.a)({spm:"helpCut"},o)})}},"4gzz":function(t,e,n){n.d(e,"b",function(){return r}),n.d(e,"a",function(){return i}),n.d(e,"c",function(){return a});var r={phone:/^1\d{10}$/},i=7,a={start:1,singIn:2}},"5C+H":function(t,e,n){n.d(e,"a",function(){return r});var r={url:{activityHomePage:"/packages/ump/collect-gift/home/index",homePage:"/packages/home/dashboard/index",userIntegralCenterPage:"/packages/user/integral/index",usingCouponPage:t=>{var{couponGroupId:e}=t;return"/packages/shop/goods/group/index?pageType=coupon&group_id="+e}},asserts:{guideImages:{step1:"https://img01.yzcdn.cn/public_files/2019/09/24/897fcec40bf6effbc23663d96c4c4da0.png",step2_top:"https://b.yzcdn.cn/public_files/2018/10/22/494fdacec1a0663871dd4999c7caef25.png",step2_bom:"https://img01.yzcdn.cn/public_files/2018/10/22/9912c1434bc9bc29dd729a3144e9b0ed.png",bg:"https://img01.yzcdn.cn/wsc/20180908/images/collect-gift-bg-small.png"},collectGiftShareCover:"https://img01.yzcdn.cn/wsc/20180828/images/collect-gift-share-cover.png"},api:{isShowCollectGift:"wscump/collect_gift/is_show_collect_gift.json",getCollectGift:"wscump/collect_gift/get_collect_gift.json",getCollectGiftJoin:"wscump/collect_gift/get_collect_gift_join.json",joinCollectGift:"wscump/collect_gift/join_collect_gift.json",getChannelAccount:"/wscump/collect_gift/get_channel_account.json"}}},"7rEJ":function(t,e,n){var r={showSheet:!1,showFollow:!1,showFeature:!1,showBuy:!1,showCodePop:!1,showHandselPop:!1,showSku:!1,showPrizePop:!1,reminderIsOpen:!1,showError:!1,cartGoodsNum:0,shareLink:"",voucherAlias:"",shopName:"",pageQuery:{},activity:{},currentTask:{},skuInfo:{},currentTickets:{},userInfo:{},userTicket:{loading:!1,finished:!1,pageNo:1,pageSize:10,codes:[]},navigationInfo:{statusBarHeight:20,navHeight:44},sliderList:[],leaderBoard:[],taskGoodsList:[],recommendGoods:[]},i=n("Fcif"),a=n("Fm61"),o=n("otsx"),c={showEnd(t){var{showError:e,activity:n}=t;return e||!n.joinStatus&&[o.m.DRAWING,o.m.DRAWED].indexOf(n.status)>-1},remainTime(t){var{endAt:e=0}=t.activity;return e-Date.now()},userTasks(t){var{userTaskDTOS:e=[]}=t.activity||{},n={};return e&&e.length&&e.forEach(t=>{n[t.taskType]=t}),n},taskList(t,e){var{tasks:n,joinStatus:r,status:a}=t.activity;if(!r||2!==a)return[];var{userTasks:c={}}=e;return(n||[]).map(t=>{var e=o.n[t.type],n=c[t.type]||{},r=n.status?"已完成":e.btnText;return Object(i.a)({},t,e,n,{num:t.winTicketNums,btnText:r})}).sort((t,e)=>t.status-e.status)},goodsTask(t,e){var{taskList:n}=e;return n.filter(t=>t.type===o.o.GOODS).pop()},prizeInfo(t,e){var{level:n}=t.activity.userDrawResultDTO||{};return e.prizeList.filter(t=>t.level===n)[0]||{}},actionBtns(t,e){var{prizeInfo:n}=e,{status:r=o.m.ING,joinStatus:i,userDrawResultDTO:a={}}=t.activity||{},{prizeType:c}=n,{prizeStatus:s}=a;return o.a[r](i,c,s)},prizeList(t){var{prizes:e=[]}=t.activity;return e.map(t=>{var{prizeType:e,level:n}=t;return t.img=o.i[e]||"",t.levelStr=o.j[n],e===o.l.COUPON&&(t.valueStr=Object(a.b)(t),t.fontSize=t.valueCopywriting.length>5?"18px":"30px",3===t.preferentialMode&&(t.fontSize="16px"),t.showTitle=t.preferentialCopywriting+"券"),e===o.l.MONEY&&(t.title=t.storedMoney+"元店铺红包",t.showTitle="店铺红包"+t.storedMoney+"元"),e===o.l.GOODS&&(t.img=JSON.parse(t.goodsPictureUrl)[0].url,t.showTitle=t.title),t})},featureList(t,e){var{userTasks:n}=e;return n[2]?(n[2].browsePageTasks||[]).sort((t,e)=>t.status-e.status):[]},concat(t){var{areaCode:e,phoneNumber:n=""}=t.activity;return""+(e?e+"-":"")+n},extraData(t){var{alias:e}=t.activity;return{bizCode:4,bizSubCode:1,activityKey:e,feature:{alias:e}}},prizePop(t,e){var n,r,i,{isWin:a,prizeInfo:c}=e,{code:s,level:u,prizeStatus:d,ranking:p,winType:l,sendResult:m}=t.activity.userDrawResultDTO||{},h={},T="",g="",_=d===o.k.FAIL;return a&&!_?(h=o.h[c.prizeType](d),n=o.j[u]+" 等 奖",r=c.title,T=l?"NO."+p:s,c.prizeType===o.l.GOODS&&(i=o.e[d]||""),c.prizeType!==o.l.GOODS&&(i=o.g[d])):a&&_?(n=m,r="",g="奖品发放失败",i="进店逛逛",h={preText:"联系",nextText:"商家",type:"CONCAT"}):(n="很遗憾你没有中奖",r="再接再厉，下次锦鲤就是你",h={preText:"进店",nextText:"逛逛",type:"HOME"}),{isFail:_,winCode:T,levelStr:n,stateStr:g,title:r,desc:i,btnInfo:{type:h.type,text:h.preText+"\n"+h.nextText}}},userRanking(t){var{ranking:e}=t.activity.userDrawResultDTO||{};return 999999===e?"100+":e},isWin(t){var{userDrawResultDTO:e}=t.activity;return e&&2===e.lotteryStatus},myCodeDesc(t,e){var{userRanking:n,isWin:r}=e,{status:i,isOpenRank:a,userDrawResultDTO:c={}}=t.activity;return[o.m.ING,o.m.DRAWING].indexOf(i)>-1&&a?"排名："+n:i===o.m.DRAWED&&r?"恭喜你，抽中"+o.j[c.level]+"等奖":i!==o.m.DRAWED||r?"":"很遗憾，未中奖"},rules(t,e){var{isOpenRank:n,topNum:r,areaCode:i,phoneNumber:a=""}=t.activity,{prizeList:c}=e,s=n?"排行榜前"+r+"名用户直接中一等奖，排除排行榜中奖者后":"",u=c[0]||{},d=c[1],p=d&&d.prizeType===o.l.COUPON?"优惠券":"",l=d?"，抽完二等奖后再从剩余用户中奖码中抽取一等奖"+u.sendNum+"名":"",m=d?"，二等奖为"+p+d.title+"。":"",h=i?i+"-":"",T="";d?T=d.prizeType!==o.l.GOODS?""+p+d.title+"在抽奖结束后30分钟内发放到中奖者账户内，"+u.title+"在抽奖结束后5个工作日内发货。":u.title+"、"+d.title+"在抽奖结束后5个工作日内发货。":T=u.title+"在抽奖结束后5个工作日内发货。";return["开奖时间：活动结束后立即开奖。","1、活动结束后"+s+"，在所有参与用户的抽奖码中随机抽取中奖的抽奖码，抽中者获奖；","2、抽奖优先抽取"+(d?"二等奖":"一等奖")+(d?d.sendNum:u.sendNum)+"名"+l+"，一等奖为"+u.title+m,"3、同一用户本次活动中仅能中奖一次，持有多张中奖码，中奖概率叠加。","4、"+T,"5、客服电话："+h+a]}},s=n("2wjL"),u=n("Hhx2"),d=n("TXmq"),p={GET_ACTIVITY(t,e){var{commit:n,dispatch:r,state:i,getters:a}=t,{alias:c,voucherAlias:u}=i.pageQuery;Object(d.c)({alias:c}).then(t=>{n("SET_ACTIVITY",t);var{joinStatus:i,shareVoucherAlias:d,status:p,hasFollow:l}=t,m="packages/ump/lottery-code/index?alias="+c;if(i){m=s.a.add(m,{voucherAlias:d});var{userTasks:h,goodsTask:T}=a;if(l&&h[1]&&0===h[1].status&&r("JOIN",{eventType:5}),T&&!T.status&&p===o.m.ING&&!e){var g=JSON.stringify(T.goodsIdList||[]);r("GET_GOODS_LIST",{ids:g,type:"SET_TASK_GOODS"})}}u&&!i&&(n("SET_VOUCHER_ALIAS",u),n("TOGGLE_POP_VISIBLE",{name:"showHandselPop",value:!0})),[o.m.DRAWING,o.m.DRAWED].indexOf(p)>-1&&n("TOGGLE_POP_VISIBLE",{name:"showPrizePop",value:!0}),n("SET_SHARE_LINK",m),!e&&r("GET_RECOMMEND_GOODS"),e||2!==p||r("GET_REMINDER_STATE")}).catch(t=>{wx.showToast({title:t.msg||"获取活动信息失败",icon:"none"}),n("SET_ERR_PAGE")})},JOIN(t,e){var{commit:n,state:r,dispatch:a}=t,{alias:o}=r.activity;Object(d.l)(Object(i.a)({alias:o},e)).then(t=>{var{eventType:r}=e,{tickets:i}=t;n("SET_CUR_TICKETS",{title:(5==r?"已关注，":"恭喜你")+"获得"+i.length+"个幸运码",tickets:i}),2===r&&n("TOGGLE_POP_VISIBLE",{name:"showHandselPop",value:!1}),n("TOGGLE_POP_VISIBLE",{name:"showCodePop",value:!0}),a("GET_ACTIVITY",!0)}).catch(t=>{wx.showToast({title:t.msg||"抽奖失败",icon:"none"})})},GET_SLIDER_LIST(t){var{commit:e,state:n}=t,{alias:r}=n.pageQuery;Object(d.j)({alias:r}).then(t=>{t&&t.length&&e("SET_SLIDER_LIST",t||[])})},GET_USER_TICKETS(t,e){var{state:n}=t,{pageNo:r,pageSize:i}=e,{alias:a}=n.activity;return Object(d.k)({pageNo:r,pageSize:i,alias:a})},GET_RANKING_LIST(t,e){var{state:n}=t,{pageNo:r,pageSize:i}=e,{drawActivityId:a}=n.activity;return Object(d.f)({pageNo:r,pageSize:i,drawId:a})},GET_GOODS_LIST(t,e){var{commit:n}=t,{ids:r,type:i}=e;Object(d.e)({ids:r}).then(t=>{n(i,t)})},GET_CART_GOODS_NUM(t){var{state:e,commit:n}=t,r=e.activity.id;Object(d.m)({activityId:r}).then(t=>{var e=(t||[]).length;n("SET_CART_GOODS_NUM",e)})},GET_GOODS_SKU(t,e){var{commit:n}=t,{goods:r,buyText:i,type:a}=e;Object(d.d)({alias:r.alias}).then(t=>{var e=Object(u.a)(t);e.stockNum?(n("SET_SKU_DATA",{sku:e,goods:r,buyText:i,type:a}),n("TOGGLE_POP_VISIBLE",{name:"showSku",value:!0}),n("TOGGLE_POP_VISIBLE",{name:"showBuy",value:!1})):wx.showToast({title:"该商品已售罄！",icon:"none"})})},ADD_CART(t,e){var{commit:n,dispatch:r}=t;Object(d.a)(Object(i.a)({},e)).then(()=>{wx.showToast({title:"已成功添加到购物车",icon:"none"}),n("TOGGLE_POP_VISIBLE",{name:"showSku",value:!1}),r("GET_CART_GOODS_NUM")}).catch(t=>{wx.showToast({title:t.msg||"添加购物车失败，请重试",icon:"none"})})},GET_RECOMMEND_GOODS(t){var{state:e,commit:n}=t,{recommendType:r,recommendGoodsIds:i}=e.activity.recommendGoods,a=JSON.stringify(i);Object(d.g)({type:r,ids:a}).then(t=>{n("SET_RECOMMEND_GOODS",t)})},GET_REMINDER_STATE(t){var{commit:e,state:n}=t,r=n.activity.id;Object(d.h)({activityId:r,bizId:1,subBizId:0}).then(t=>{e("SET_REMINDER_OPEN",+t.value||0)}).catch(t=>{wx.showToast({title:t.msg||"获取开奖通知开启状态失败",icon:"none"})})},SET_REMINDER_STATE(t,e){var{commit:n,state:r}=t,i=r.activity.id;Object(d.n)({activityId:i,bizId:1,subBizId:0,isOpen:e}).then(()=>{n("SET_REMINDER_OPEN",!!e);var t=e?"开启":"关闭";wx.showToast({title:"已"+t+"开奖通知",icon:"none"})}).catch(t=>{wx.showToast({title:t.msg||"设置失败，请重试",icon:"none"})})},GET_RESULT_LIST(t,e){var{state:n}=t,{pageNo:r,pageSize:i,winType:a}=e,{drawActivityId:o}=n.activity;return Object(d.i)({pageNo:r,pageSize:i,drawId:o,winType:a})}},l=n("a1Mm"),m=n("xyw3"),h={INIT_PAGE_QUERY(t,e){t.pageQuery=e},TOGGLE_SHEET_SHOW(t){t.showSheet=!t.showSheet},TOGGLE_TASK_POPUP(t,e){var{name:n,value:r}=e;t[n]=r},SET_ACTIVITY(t,e){var{avatar:n,nickName:r}=e;t.activity=e,t.userInfo={avatar:n,nickName:r}},TOGGLE_POP_VISIBLE(t,e){var{name:n,value:r}=e;t[n]=r},SET_SLIDER_LIST(t,e){t.sliderList=(e||[]).map((t,e)=>Object(i.a)({},t,{text:"获得"+t.num+"张幸运码",show:0===e,avatar:t.avatar||o.d}))},SET_USER_TICKETS(t,e){void 0===e&&(e=[]),t.userTickets=t.userTickets.concat(e)},SET_SHARE_LINK(t,e){t.shareLink=e},SET_VOUCHER_ALIAS(t,e){t.voucherAlias=e},SET_CURRENT_TASK(t,e){t.currentTask=e},SET_TASK_GOODS(t,e){t.taskGoodsList=e.filter(t=>!t.isVirtual).map(t=>{var e=Object(m.a)(t.price).toYuan().split("."),n=e[0],r=e[1];return Object(i.a)({},t,{priceInYuan:n,priceInFen:r})})},SET_CART_GOODS_NUM(t,e){t.cartGoodsNum=e},SET_SKU_DATA(t,e){t.skuInfo=e},SET_CUR_TICKETS(t,e){t.currentTickets=e},SET_SHOP_NAME(t,e){t.shopName=e},SET_REMINDER_OPEN(t,e){t.reminderIsOpen=!!e},SET_USER_INFO(t,e){var{avatar:n,nickName:r}=e;n&&(t.userInfo.avatar=n),r&&(t.userInfo.nickName=r)},SET_RECOMMEND_GOODS(t,e){t.recommendGoods=(e||[]).filter(t=>!t.isVirtual).map((t,e)=>{var{algs:n,alias:r,id:i,imageUrl:o,title:c,url:s,price:u}=t,d=Object(a.d)(t,e);return{id:i,algs:n,alias:r,title:c,url:s,bannerId:Object(a.a)(e),loggerParams:d,price:Object(m.a)(u).toYuan(),imgUrl:Object(l.a)(o,"!290x0.jpg")}})},INIT_NAVIGATION(t,e){t.navigationInfo=e},SET_ERR_PAGE(t){t.showError=!0}};e.a={namespaced:!0,state:r,getters:c,actions:p,mutations:h}},"9CuX":function(t,e,n){n.d(e,"a",function(){return r}),n.d(e,"b",function(){return i});var r={PackageBuy:"packagebuy",CodeLottery:"lotteryCode"},i={PackageBuy:7,CodeLottery:204}},A2ad:function(t,e,n){n.d(e,"a",function(){return a});var r=n("GFa9"),i=n("dUha"),a=t=>{Object(i.b)({alias:t,groupType:"card"}).then(t=>{var{isSwitchTab:e=!0,weappUrl:n="/packages/home/dashboard/index"}=t||{};e?r.a.switchTab({url:n}):r.a.navigate({url:n})}).catch(t=>{var{msg:e}=t;wx.showToast({title:e,icon:"none"})})}},AqvM:function(t,e,n){e.a=t=>[e=>(t(e),Promise.resolve(e)),e=>(t(e),Promise.reject(e))]},CKyg:function(t,e,n){n.d(e,"a",function(){return i});var r=n("2wjL"),i=function(t){try{if(!t&&!t.length)return"";for(var e=0,n="";e<t.length;){var i=t[e].config&&t[e].config.path,a=t[e].config&&t[e].config.link,{type:o}=t[e];if("ZNB.share"===o){if(i){var c=r.a.getAll(i);if(c.src){var s=decodeURIComponent(c.src),u=r.a.getAll(s);u.sl&&(n=u.sl)}}if(a){var d=r.a.getAll(a);n=d.sl,d.sl&&(n=d.sl)}}e++}return n}catch(t){return""}}},CKzp:function(t,e,n){n.d(e,"b",function(){return a}),n.d(e,"c",function(){return o}),n.d(e,"d",function(){return c}),n.d(e,"a",function(){return s});var r=n("5C+H"),i=getApp(),a=()=>i.request({path:r.a.api.getCollectGift}),o=()=>i.request({path:r.a.api.getCollectGiftJoin}),c=t=>i.request({path:r.a.api.joinCollectGift,query:{imgUrl:t}}),s=()=>i.request({path:r.a.api.getChannelAccount})},ETTj:function(t,e,n){n.d(e,"a",function(){return a});n("VQj9");var r=n("cQKx"),i=getApp();function a(t){return new Promise((e,n)=>{i.carmen({api:"youzan.logistics.geo/1.0.0/get",data:{city:t.city,address:""+t.province+t.city+t.county+t.address_detail},method:"GET",success(t){var{lat:n,lng:i}=t,a=Object(r.a)(i,n);e({lat:a.lat,lon:a.lng})},fail:n})})}},EvvC:function(t,e,n){n.d(e,"c",function(){return i}),n.d(e,"b",function(){return a}),n.d(e,"a",function(){return o}),n.d(e,"j",function(){return c}),n.d(e,"i",function(){return s}),n.d(e,"h",function(){return u}),n.d(e,"k",function(){return d}),n.d(e,"l",function(){return p}),n.d(e,"d",function(){return l}),n.d(e,"e",function(){return m}),n.d(e,"g",function(){return h}),n.d(e,"f",function(){return T}),n.d(e,"m",function(){return g});n("53ek");var r=getApp(),i=t=>r.request({path:"/wscump/helpcut/v2/is-in-white-list",query:{activityId:t}}),a=t=>r.request({path:"/wscump/helpcut/v2/get-bargain-records.json",query:t}),o=t=>r.request({path:"/wscump/helpcut/get-bargain-records.json",query:t}),c=t=>r.request({path:"/wscump/helpcut/v2/get-sponsor",query:t}),s=t=>r.request({path:"/wscump/helpcut/get-sponsor",query:t}),u=t=>r.request({method:"POST",path:"/wscump/helpcut/recommend-response.json",data:t}),d=t=>r.request({data:t,path:"/wscump/helpcut/give-buy-rights.json"}),p=t=>r.request({data:t,path:"/wscump/helpcut/helpcut-verify.json"}),l=t=>r.request({method:"POST",path:"/wscump/cardsnap/helpcut-post-v2.json",data:t}),m=t=>r.request({data:t,method:"POST",path:"/wscump/helpcut/get-poster.json"}),h=t=>r.request({path:"/wscump/helpcut/v2/get-helpcut-list",data:t}),T=t=>r.request({path:"/wscump/coupon/coupon_use_redirect.json",data:t}),g=t=>r.request({path:"/wscump/helpcut/set-msg-push.json",method:"POST",data:t})},FkHu:function(t,e,n){n.d(e,"a",function(){return c});var r={selector:"#van-notify",type:"danger",message:"",background:"",duration:3e3,zIndex:110,top:0,color:n("kFi4").f,safeAreaInsetTop:!1,onClick:()=>{},onOpened:()=>{},onClose:()=>{}},i=Object.assign({},r);function a(t){return null==t?{}:"string"==typeof t?{message:t}:t}function o(){var t=getCurrentPages();return t[t.length-1]}function c(t){var e=((t=Object.assign(Object.assign({},i),a(t))).context||o()).selectComponent(t.selector);if(delete t.context,delete t.selector,e)return e.setData(t),e.show(),e}c.clear=function(t){var e=((t=Object.assign(Object.assign({},r),a(t))).context||o()).selectComponent(t.selector);e&&e.hide()},c.setDefaultOptions=t=>{Object.assign(i,t)},c.resetDefaultOptions=()=>{i=Object.assign({},r)}},Fm61:function(t,e,n){n.d(e,"a",function(){return o}),n.d(e,"d",function(){return c}),n.d(e,"b",function(){return s}),n.d(e,"c",function(){return u});var r=n("Fcif"),i=n("lOd/"),a=n("OPDa"),o=t=>"lotteryCode."+a.a.getPageSpmTypeId()+"~recommend_fixed~"+(t+1)+"~"+i.e,c=(t,e)=>{var{id:n,algs:r=""}=t||{},i={component:"recommend_fixed",recommend_name:"推荐商品",banner_id:o(e),alg:r,item_id:n,item_type:"goods",goods_id:n};return JSON.stringify(i)},s=t=>{var{preferentialMode:e,valueCopywriting:n,value:r}=t;return 3===e?"兑换商品":1!==e||r<9999900?n:r/1e6+"万"},u=t=>{var e,n={};null!=(e=t.itemActivitySpuModels)&&e.length&&(n=(t.itemActivitySpuModels||[]).reduce((t,e)=>void 0===t.minPrice||t.minPrice>e.minPrice?e:t));var i=(t.list||[]).map(t=>{var e=(n.list||[]).find(e=>{var{id:n}=e;return n===t.id});return Object(r.a)({},t,e)});return t.list=i,t.maxPrice=n.maxPrice||t.maxPrice,t.minPrice=n.minPrice||t.minPrice,t.oldPrice=n.oldPrice||t.oldPrice,t.price=n.price||t.price,t.priceTitle=n.priceTitle||t.priceTitle,t.type=n.type||t.type,t}},Kleg:function(t,e,n){n.d(e,"a",function(){return s});var r=n("Fcif"),i=n("zMoS"),a=n("lRMv"),o=getApp(),c=!1,s=(t,e)=>{var{umpAlias:n,cardAlias:s,activityType:u=4,query:d}=t;return Promise.all([o.getShopInfo(),o.request({path:"/wscuser/membercard/groupon/getJoinedGroupsCompatLadder.json",data:{ump_alias:n,card_alias:s,activity_type:u,kdt_id:o.getKdtId()}}).then(t=>t).catch(()=>[])]).then(t=>{var[s,u]=t,p=Object(i.a)(u,"0.kdtId");if(p)return o.updateKdtId(p,!1,{mark:"914"}),c||(wx.reLaunch({url:e}),c=!0),!0;var{chainStoreInfo:l}=s,m=l&&l.isMultiOnlineShop,h=l&&l.isRootShop;return!m||!h||(Object(a.g)(Object(r.a)({},d,{umpAlias:n,umpType:"groupOn",redirectUrl:e})),!1)})}},MAT0:function(t,e,n){n.d(e,"c",function(){return a}),n.d(e,"a",function(){return o}),n.d(e,"e",function(){return c}),n.d(e,"d",function(){return s}),n.d(e,"b",function(){return u});var r=n("RY8z"),i=n("otsx"),a=()=>{r.a.switchTab({url:i.f})},o=()=>{r.a.navigate({url:"/packages/user/coupon/list/index?type=promocard&title=我的优惠券"})},c=t=>{r.a.navigate({url:"/packages/trade/order/result/index?orderNo="+t})},s=()=>{r.a.navigate({url:"/packages/pre-card/home/index"})},u=t=>{r.a.navigate({url:"/pages/goods/detail/index?alias="+t})}},N2ab:function(t,e,n){n.d(e,"a",function(){return o}),n.d(e,"c",function(){return c}),n.d(e,"d",function(){return s}),n.d(e,"e",function(){return u}),n.d(e,"b",function(){return d});var r=n("amjV"),i=getApp(),a=t=>(t.query={kdt_id:r.a.kdtId},i.request(t));function o(t){var{alias:e,promoterId:n}=t;return a({path:"/wscump/wine-tasting/api/activity/get.json",method:"post",data:{alias:e,promoterId:n}})}function c(t){var{alias:e}=t;return a({path:"/wscump/wine-tasting/api/activity/checkIn.json",method:"post",data:{alias:e}})}function s(t){var{alias:e,mobile:n,name:r,company:i,position:o,promoterId:c,spreadVoucherAlias:s}=t;return a({path:"/wscump/wine-tasting/api/activity/apply.json",method:"post",data:{alias:e,mobile:n,name:r,company:i,position:o,promoterId:c,spreadVoucherAlias:s}})}function u(t){return a({path:"/wscump/lottery-code/set-reminder-state.json",method:"POST",data:t})}function d(t){return a({path:"/wscump/wine-tasting/api/activity/getTemplateInfo.json",method:"POST",data:t})}},NDSq:function(t,e,n){n.d(e,"b",function(){return d}),n.d(e,"a",function(){return p}),n.d(e,"e",function(){return l}),n.d(e,"c",function(){return m}),n.d(e,"d",function(){return h});var r=n("Fcif"),i=n("jmjq"),a=n.n(i),o=n("q29p"),c=n.n(o),s=n("OPDa"),u=n("1Uvd"),d=t=>{var e="";return t.canUseStartTime&&t.canUseEndTime?e=c()(t.canUseStartTime,"YYYY.MM.DD")+"-"+c()(t.canUseEndTime,"YYYY.MM.DD"):2===t.canUseTimeType?e="领取后"+t.canUseDays+"天内可用":3===t.canUseTimeType&&(e="领取后次日起"+t.canUseDays+"天内可用"),e},p=t=>{var e=a()(t.useRule,!0,!1),n=d(t);return Object(r.a)({},t,{value:t.amount,unit:"元",threshold:"满"+ +e+"元使用",name:t.name,validTime:n})},l=function(t,e){void 0===e&&(e="");var n={"d+":0,"h+":0,"m+":0,"s+":0};if(t>=86400&&(n["d+"]=Math.floor(t/86400),t%=86400),t>=3600&&(n["h+"]=Math.floor(t/3600),t%=3600),t>=60&&(n["m+"]=Math.floor(t/60),n["s+"]=t%60),e){for(var r in n)new RegExp("("+r+")").test(e)&&(e=e.replace(RegExp.$1,1===RegExp.$1.length?n[r]:("00"+n[r]).substr((""+n[r]).length)));return e}return{day:n["d+"],hour:n["h+"],minute:n["m+"],second:n["s+"]}},m=t=>s.a.getPageSpmTypeId()+"~grouponRecommend~"+t+"~"+Object(u.a)(8);function h(){var t=getCurrentPages(),e=t[t.length-1],{options:n}=e,r=e.route+"?";return Object.keys(n).forEach(t=>{r+=t+"="+n[t]+"&"}),r.substring(0,r.length-1)}},O3h0:function(t,e,n){n.d(e,"a",function(){return i}),n.d(e,"b",function(){return a});var r=n("6i0Q");function i(){return r.a.getThemeColor("general")}function a(t,e,n){void 0===t&&(t="成功"),void 0===e&&(e="success"),void 0===n&&(n=2e3),wx.showToast({title:t,icon:e,mask:!0,duration:n})}},PBVU:function(t,e,n){n.d(e,"a",function(){return i});var r=n("jA1y"),i=t=>Object(r.c)({path:"/wscshop/ump/periodBuy/list.json",origin:"h5",data:t})},QBT5:function(t,e,n){n.d(e,"a",function(){return r}),n.d(e,"c",function(){return i}),n.d(e,"f",function(){return o}),n.d(e,"e",function(){return c}),n.d(e,"b",function(){return s}),n.d(e,"g",function(){return d}),n.d(e,"d",function(){return p}),n.d(e,"h",function(){return l});var r="https://img01.yzcdn.cn/public_files/2018/09/07/af3aa756277cb619b9eb6062ec46cf57.png",i="https://b.yzcdn.cn/public_files/6354789a19fb165557c16c7dc1d0c3f7.png",a={GO_HOME:{type:"GO_HOME",text:"进店逛逛"},INVITE:{type:"INVITE",text:"去邀请好友"},JOIN:{type:"JOIN",text:"去邀请好友"},START_NEW:{type:"START_NEW",text:"发起新助力"},START_NEW_PLAIN:{type:"START_NEW",isPlain:!0,text:"发起新助力"},USE_COUPON:{type:"USE_COUPON",text:"立即使用"}},o=t=>{var{mainCouponValue:e=0,helperCouponValue:n=0}=t;return{BEFORE_HELP:{topImg:"https://b.yzcdn.cn/public_files/6f3c2f46bbab8e5db62ea0a6e5d5aa01.png",mainText:["帮我助力","送你 "+n+" 元优惠券"],isShowCoupon:!1,button:{type:"help",text:"立即助力"}},AFTER_HELP:{topImg:"https://b.yzcdn.cn/public_files/3d5a887ea6bcfe47ded613bb7ac78128.png",mainText:[],isShowCoupon:!0,button:{type:"startNew",text:"发起我的助力，领"+e+"元券"},subButton:a.GO_HOME},AFTER_HELP_AND_ACT_LIMIT:{topImg:"https://b.yzcdn.cn/public_files/3d5a887ea6bcfe47ded613bb7ac78128.png",mainText:[],isShowCoupon:!0,button:{type:"goHome",text:"进店逛逛"},buttonWrapStyle:{marginTop:"64px"}},HAS_HELPED:{topImg:"https://b.yzcdn.cn/public_files/ee068654d0b0b3295e6a03f02bad3b52.png",mainText:[],isShowCoupon:!0,button:{type:"startNew",text:"发起我的助力，领"+e+"元券"},subButton:a.GO_HOME},HAS_HELPED_AND_ACT_LIMIT:{topImg:"https://b.yzcdn.cn/public_files/ee068654d0b0b3295e6a03f02bad3b52.png",mainText:[],isShowCoupon:!0,button:{type:"goHome",text:"进店逛逛"},buttonWrapStyle:{marginTop:"64px"}},HELP_FULL:{topImg:"https://b.yzcdn.cn/public_files/6f3c2f46bbab8e5db62ea0a6e5d5aa01.png",mainText:["来晚了，好友助力已满"],isShowCoupon:!1,button:{type:"startNew",text:"发起我的助力，领"+e+"元券"},subButton:a.GO_HOME},HELP_FULL_AND_ACT_LIMIT:{topImg:"https://b.yzcdn.cn/public_files/6f3c2f46bbab8e5db62ea0a6e5d5aa01.png",mainText:["来晚了，好友助力已满"],isShowCoupon:!1,button:{type:"goHome",text:"进店逛逛"},buttonWrapStyle:{marginTop:"64px"}},HELP_EXPIRED:{topImg:"https://b.yzcdn.cn/public_files/6f3c2f46bbab8e5db62ea0a6e5d5aa01.png",mainText:["来晚了，活动已结束"],isShowCoupon:!1,button:{type:"startNew",text:"发起我的助力，领"+e+"元券"},subButton:a.GO_HOME},HELP_EXPIRED_AND_ACT_LIMIT:{topImg:"https://b.yzcdn.cn/public_files/6f3c2f46bbab8e5db62ea0a6e5d5aa01.png",mainText:["来晚了，活动已结束"],isShowCoupon:!1,button:{type:"goHome",text:"进店逛逛"},buttonWrapStyle:{marginTop:"64px"}},HELP_LIMIT:{topImg:"https://b.yzcdn.cn/public_files/6f3c2f46bbab8e5db62ea0a6e5d5aa01.png",mainText:["助力次数已达上限"],isShowCoupon:!1,button:{type:"startNew",text:"发起我的助力，领"+e+"元券"},subButton:a.GO_HOME},HELP_LIMIT_AND_ACT_LIMIT:{topImg:"https://b.yzcdn.cn/public_files/6f3c2f46bbab8e5db62ea0a6e5d5aa01.png",mainText:["助力次数已达上限"],isShowCoupon:!1,button:{type:"goHome",text:"进店逛逛"},buttonWrapStyle:{marginTop:"64px"}}}},c={HELPED:1,FULL:2,END:3,HELP_LIMIT:4},s=864e5,u=3,d=function(t){var{needNum:e=0,helpedNum:n=0,startGroupStatus:r=0}=void 0===t?{}:t;return{BEFORE_START:{tipText:"邀请 "+e+" 位好友领券，即可获得",couponButton:null,helpGetTip:"好友可获得",isShowAvatar:!1,isShowStartCountDown:!0,isShowHelpEndCountDown:!1,button:a.GO_HOME},BEFORE_JOIN:{tipText:"邀请 "+e+" 位好友领券，即可获得",couponInvalid:!1,couponButton:null,helpGetTip:"好友可获得",isShowAvatar:!0,isShowStartCountDown:!1,isShowHelpEndCountDown:!1,button:a.JOIN},AFTER_JOIN:{tipText:"邀请 "+e+" 位好友领券，即可获得",couponInvalid:!1,couponShowBottomRightIcon:!1,couponButton:null,helpGetTip:n?"已有 "+n+" 位好友获得":"好友可获得",isShowAvatar:!0,isShowStartCountDown:!1,isShowHelpEndCountDown:!0,button:a.INVITE},HELP_END_AND_ACT_NOT_END:{tipText:"恭喜你获得",couponInvalid:!1,couponShowBottomRightIcon:!0,couponButton:a.USE_COUPON,helpGetTip:"已有 "+n+" 位好友获得",isShowAvatar:!0,isShowStartCountDown:!1,isShowHelpEndCountDown:!1,button:r===u?null:a.START_NEW_PLAIN},HELP_END_AND_ACT_END:{tipText:"恭喜你获得",couponInvalid:!1,couponShowBottomRightIcon:!0,couponButton:a.USE_COUPON,helpGetTip:"已有 "+n+" 位好友获得",isShowAvatar:!0,isShowStartCountDown:!1,isShowHelpEndCountDown:!1,button:null},HELP_END_AND_ACT_END_AND_COUPON_INVALID:{tipText:"恭喜你获得",couponInvalid:!0,couponExt:{status:3},couponButton:a.GO_HOME,helpGetTip:"已有 "+n+" 位好友获得",isShowAvatar:!0,isShowStartCountDown:!1,isShowHelpEndCountDown:!1,button:null},HELP_FAIL_BEFORE_ACT_END:{tipText:"邀请 "+e+" 位好友领券，即可获得",couponInvalid:!1,couponButton:null,helpGetTip:"",isShowAvatar:!0,failTip:"助力失败，有效期内助力人数不足",isShowStartCountDown:!1,isShowHelpEndCountDown:!1,button:r===u?a.GO_HOME:a.START_NEW},HELP_FAIL_AFTER_ACT_END:{tipText:"邀请 "+e+" 位好友领券，即可获得",couponInvalid:!1,couponButton:null,helpGetTip:"",isShowAvatar:!0,failTip:"助力失败，活动期间助力人数不足",isShowStartCountDown:!1,isShowHelpEndCountDown:!1,button:a.GO_HOME}}},p={NORMAL:1,USED:2,UNAVAILABLE:3},l={HELPER:0,CREATOR:1}},QKcl:function(t,e,n){n.d(e,"a",function(){return i});var r=getApp(),i=t=>r.request({path:"/wscump/coupon/coupon_use_redirect.json",query:t})},QQZL:function(t,e,n){var r={activityInfo:{},groupInfo:{},voucherAlias:"",groupEndTime:0,isCreator:!1,shopName:"",queryOptions:{},recommendGoods:[],sheetShow:!1,friendShow:!1,helpResult:{},hasResult:!1,shareImage:""},i=n("Fcif"),a=n("QBT5"),o=n("a1Mm"),c=n("jmjq"),s=n.n(c),u=n("NDSq"),d=n("w2Y9"),p=n.n(d),l=getApp(),m={activityStatusType(t){var e,n,r,i,o,c,{activityInfo:s={},groupInfo:u={},voucherAlias:d,isCreator:p,groupEndTime:l}=t,m=null!=(e=null==(n=u.groupVoucherDTO)?void 0:n.alreadyHelpNum)?e:0,h=null!=(r=s.groupCapacity)?r:0,T=!!m&&m===h;return s.startAt>Date.now()?"BEFORE_START":p?s.endAt>Date.now()&&!d?"BEFORE_JOIN":s.endAt>Date.now()&&d&&!T&&l>Date.now()?"AFTER_JOIN":s.endAt>Date.now()&&d&&!T&&l<Date.now()?"HELP_FAIL_BEFORE_ACT_END":s.endAt>Date.now()&&T?"HELP_END_AND_ACT_NOT_END":s.endAt<Date.now()&&T?(null!=(i=null==(o=u.groupVoucherDTO)||null==(c=o.userCouponDTO)?void 0:c.couponStatus)?i:0)===a.d.UNAVAILABLE?"HELP_END_AND_ACT_END_AND_COUPON_INVALID":"HELP_END_AND_ACT_END":s.endAt<Date.now()&&!T?"HELP_FAIL_AFTER_ACT_END":void 0:"BEFORE_JOIN"},isFinishedBeforeJoin(t){var{activityInfo:e={},voucherAlias:n}=t;return e.endAt<Date.now()&&!n},formatRecommendGoods(t){var{recommendGoods:e}=t;return e.map(t=>{var{algs:e,title:n,price:r,alias:i,showCouponTag:a,imageUrl:c,goodsId:u}=t;return{algs:e,title:n,alias:i,imgUrl:Object(o.a)(c||"","!200x0.jpg"),id:u,showCouponTag:a,price:s()(r,!0,!1)}})},helpedNum(t){var e,n,{groupInfo:r}=t;return null!=(e=null==r||null==(n=r.groupVoucherDTO)?void 0:n.alreadyHelpNum)?e:0},activityStatus(t,e){var{activityInfo:n,groupInfo:r}=t,{activityStatusType:i,helpedNum:o}=e,{groupCapacity:c=0}=n,{startGroupStatus:s}=r;return Object(a.g)({startGroupStatus:s,needNum:c,helpedNum:o})[i]},needFriend(t,e){var n,{activityInfo:r}=t,{helpedNum:i}=e;return(null!=(n=null==r?void 0:r.groupCapacity)?n:0)-i},couponInfo(t,e){var n,r,{activityInfo:a,groupInfo:o}=t,{activityStatus:c}=e,{startGroupCoupon:s={},title:d}=a,p=null!=(n=null==o||null==(r=o.groupVoucherDTO)?void 0:r.userCouponDTO)?n:{};return Object(u.a)(Object(i.a)({canUseStartTime:p.startTime||"",canUseEndTime:p.endTime||"",name:d},s,c.couponExt||{}))},helpGroupCouponInfo(t){var{activityInfo:e}=t,{helpGroupCoupon:n={}}=e,r=s()(n.amount,!0,!1);return"满"+ +s()(n.useRule,!0,!1)+"减"+ +r},startDistanceTime(t){var{activityInfo:e}=t,{startAt:n}=e;return Math.max(n-Date.now(),0)},helpDistanceTime(t){var{groupEndTime:e}=t;return Math.max(e-Date.now(),0)},weappSharePath(t){var{activityInfo:e={},voucherAlias:n}=t,r=l.getKdtId(),{alias:i}=e;return p.a.add("/packages/ump/split-coupon-friend/index",{alias:i,voucherAlias:n,kdt_id:r})},totalNum(t){var e,{activityInfo:n={}}=t;return null!=(e=n.groupCapacity)?e:4},avatarStyle(t,e){var{totalNum:n}=e;return n<=4?{type:1,num:n}:5===n?{type:2,num:n}:{type:3,num:4}},helpUsers(t){var e,n,{groupInfo:r}=t;return(null!=(e=null==r||null==(n=r.groupVoucherDTO)?void 0:n.helpUserInfos)?e:[]).map(t=>Object(i.a)({},t,{userPicture:t.userPicture||a.a}))},statusInfo(t,e){var n,r,i,o,{activityInfo:c}=t,{helpResultStatus:u}=e,d=null!=(n=null==c||null==(r=c.startGroupCoupon)?void 0:r.amount)?n:0,p=null!=(i=null==c||null==(o=c.helpGroupCoupon)?void 0:o.amount)?i:0;return Object(a.f)({mainCouponValue:+s()(d,!0,!1),helperCouponValue:+s()(p,!0,!1)})[u]||{}},helpResultStatus(t){var{helpResult:e}=t,{success:n,canStartGroup:r,failStatus:i}=e;return Object.keys(e).length?n&&r?"AFTER_HELP":n&&!r?"AFTER_HELP_AND_ACT_LIMIT":i===a.e.HELPED&&r?"HAS_HELPED":i!==a.e.HELPED||r?i===a.e.FULL&&r?"HELP_FULL":i!==a.e.FULL||r?i===a.e.END&&r?"HELP_EXPIRED":i!==a.e.END||r?i===a.e.HELP_LIMIT&&r?"HELP_LIMIT":i!==a.e.HELP_LIMIT||r?void 0:"HELP_LIMIT_AND_ACT_LIMIT":"HELP_EXPIRED_AND_ACT_LIMIT":"HELP_FULL_AND_ACT_LIMIT":"HAS_HELPED_AND_ACT_LIMIT":"BEFORE_HELP"},coupon(t){var e,{helpResult:n,activityInfo:r}=t,a=null!=(e=null==n?void 0:n.winCoupon)?e:{};return Object(u.a)(Object(i.a)({canUseStartTime:a.startTime||"",canUseEndTime:a.endTime||""},r.helpGroupCoupon,{name:r.title}))},rules(t){var{activityInfo:e}=t,{groupCapacity:n,startGroupLimitTimes:r=0,helpGroupLimitTimes:i=0,groupValidity:a,startGroupCoupon:o={}}=e,c=["发起者发起助力活动，在活动有效期内邀请"+n+"名好友，好友助力成功后，即可领取专属优惠券；"];r?c.push("每个用户同一时间最多可发起一个分享活动，每人允许发起"+r+"次，超出后则不可再次发起；"):c.push("每个用户同一时间最多可发起一个分享活动；"),i&&c.push("每个用户最多可助力"+i+"次，超出后则不可再次助力；");var s=Object(u.b)(o);return[...c,"每个分享活动发起后"+Object(u.e)(a,"dd天hh时mm分")+"内未集齐好友则活动失败，无法获得奖励；","优惠券"+s+"有效，过期后失效，无法使用。"]},shareConfig(t,e){var{shareImage:n}=t,{weappSharePath:r}=e;return{imageUrl:n,title:"点一下帮我助力，你也能领优惠券",path:r}}},h=n("dUha"),T=getApp(),g={FETCH_SHOP_NAME(t){var{commit:e}=t,n=T.getShopInfoSync();e("SET_SHOP_NAME",n.shopName||n.shop_name)},FETCH_ACTIVITY_INFO(t){var{commit:e,state:n}=t,{alias:r,voucherAlias:o}=n.queryOptions||{},c=o?{voucherAlias:o}:{};Object(h.e)(Object(i.a)({alias:r},c)).then(t=>{var n,r,i,c,u,{activityInfo:d={},groupInfo:p,userType:l}=t;e("SET_ACTIVITY_INFO",d||{}),e("SET_GROUP_INFO",p||{}),e("SET_IS_CREATOR",l===a.h.CREATOR),e("SET_FERIEND_SHOW",l!==a.h.CREATOR);var m=null!=(n=null==p||null==(r=p.groupVoucherDTO)?void 0:r.voucherAlias)?n:"",g=null!=(i=null==p||null==(c=p.groupVoucherDTO)?void 0:c.endTime)?i:0;e("SET_VOUCHER_ALIAS",m||o),e("SET_GROUP_END_TIME",g),e("SET_HAS_RESULT",!0);var _=d.recommendGoodsType||0,v=d.recommendGoodsIds||[],f=(null==d||null==(u=d.startGroupCoupon)?void 0:u.couponId)||0,E=(null==d?void 0:d.helpGroupCoupon)||{};Object(h.d)({couponValue:+s()(E.amount,!0,!1)}).then(t=>{var n;e("shareImage",null!=(n=null==t?void 0:t.img)?n:a.c)}).catch(()=>{}),1===_&&0===v.length||Object(h.f)({type:_,goodsIds:v,couponIds:[f],offlineId:T.getOfflineId()||0}).then(function(t){var n;void 0===t&&(t=[]);var r=t.splice(0,8),i=r.map(t=>t.id);i.length&&Object(h.a)({goodsIdList:i,activityId:null==d||null==(n=d.startGroupCoupon)?void 0:n.couponId}).then(t=>{var n=r.map(e=>(t.includes(e.id)&&(e.showCouponTag=!0),e));e("SET_RECOMMEND_GOODS",n)}).catch(()=>{})})}).catch(t=>{var{msg:e}=t;wx.showToast({duration:3e3,title:e||"获取详情数据失败",icon:"none"})})}},_={SET_QUERY_OPTIONS(t,e){t.queryOptions=e},SET_GROUP_END_TIME(t,e){t.groupEndTime=e},SET_VOUCHER_ALIAS(t,e){t.voucherAlias=e},SET_SHOP_NAME(t,e){t.shopName=e},SET_ACTIVITY_INFO(t,e){t.activityInfo=e},SET_GROUP_INFO(t,e){t.groupInfo=e},SET_IS_CREATOR(t,e){t.isCreator=e},SET_RECOMMEND_GOODS(t,e){t.recommendGoods=e},SET_SHEET_SHOW(t,e){t.sheetShow=e},SET_FERIEND_SHOW(t,e){t.friendShow=e},SET_HELP_RESULT(t,e){t.helpResult=e},SET_HAS_RESULT(t,e){t.hasResult=e},SET_SHARE_IMAGE(t,e){t.shareImage=e}};e.a={namespaced:!0,state:r,getters:m,actions:g,mutations:_}},QrL0:function(t,e,n){var r={totalMoney:0,otherHordeId:0,joinStatus:0,currentUserMoney:0,showPop:!1,showShare:!1,nickName:"你的好友",shopName:"",countDown:"00:00:00",queryOptions:{},activity:{},customConfig:{},backgroundStyle:{},rules:[],goodsList:[],users:[],activityUser:[],currentJoinedList:[]},i=n("UT5u"),a={activityCardInfo(t,e){var{remainNum:n}=e;return Object(i.a)(t.activity,n)},remainNum(t){var{joinPersonNum:e}=t.activity;return e-t.users.length},avatarList(t,e){var{hordeType:n}=t.activity,{remainNum:r,activityCardInfo:{isFail:i}}=e,a=[];if(t.users.forEach(t=>{a.push({avatar:t.avatar||"https://b.yzcdn.cn/public_files/2018/04/25/4d6c6efc8173fb2758323e33ac2d6f67.png",isFail:i})}),r>0&&2!==n)for(var o=i?"https://b.yzcdn.cn/public_files/60dd74517db353390175e516238f2a2a.png":"https://img01.yzcdn.cn/public_files/2018/11/13/67444bebc957bd7e7470995b92c3b03a.png",c=!i,s=0;s<r;s++)a.push({avatar:o,isShare:c});return a},shopConcat(t){var{areaCode:e,shopConcat:n=""}=t.activity;return""+(e?e+"-":"")+n},joinPopInfo(t){var{joinStatus:e,activity:n,totalMoney:r}=t,i=e;return["",{headerTitle:"你已成功开启1个瓜分团",showNumTitle:!0,title:"人即可瓜分优惠礼包",money:n.totalMoney,btnType:"SHARE",btnText:"邀请微信好友一起瓜分"},{preTitle:"你已加入",headerTitle:"的瓜分团",showNumTitle:!0,title:"人即可瓜分优惠礼包",money:n.totalMoney,btnType:"SHARE",btnText:"邀请微信好友一起瓜分"},{headerTitle:"你已达到活动参与次数上限",title:"累计获得优惠券",money:r,btnType:"LIMIT",btnText:"立即使用优惠券"},{headerTitle:"你已加入一个瓜分团\n瓜分成功后可加入新团",title:"",money:0,showFail:!0,btnType:"JOINED",btnText:"前往我的瓜分团"},{headerTitle:"好友已集齐，立即瓜分吧",title:"瓜分优惠礼包",money:n.totalMoney,btnType:"FETCH",btnText:"立即领取"}][i]||""}},o=n("Fcif"),c=n("taYb"),s=n("2wjL"),u=n("T6re"),d=getApp(),p={INIT_ACTIVITY_INFO(t,e){var{commit:n,dispatch:r,state:i}=t,{activityId:a,alias:o}=i.queryOptions,s=e||i.activity.hordeId||i.queryOptions.hordeId,p={activityId:a,alias:o,isNew:!0};if(s&&(p.hordeId=s),!a){d.logger.appError({name:"carve_coupon_error",message:"缺少必要参数 activityId",detail:__wxConfig?__wxConfig.appLaunchInfo:{}});return r("TO_HOME_PAGE","参与瓜分失败，你可以到店铺逛逛别的哦")}Object(u.c)(p).then(t=>{wx.stopPullDownRefresh();var e=c.a.toCamelCase(t);n("INIT_DATA",e);var{isOpened:i,isJoined:a,joinNum:o,joinPersonNum:s,hordeType:u}=e;i||!a||0!==s-o&&2!==u||n("SET_POP_VISIBLE",5),i&&a&&r("OPEN_PACKAGE")}).catch(t=>{wx.stopPullDownRefresh();var e=t.msg||"获取信息失败";r("TO_HOME_PAGE",e)})},FETCH_PACKAGE(t,e){var{commit:n,dispatch:r,state:i}=t,{activityId:a,alias:d}=i.queryOptions,{hordeId:p,joinPersonNum:l}=i.activity,m=e?{}:{hordeId:p};Object(u.b)(Object(o.a)({activityId:a,alias:d},m)).then(t=>{var i=c.a.toCamelCase(t),a=i.hordeId;if(a&&!t.ids)return n("SET_POP_VISIBLE",4),void n("SET_OTHER_HORDDE_ID",a);if((i.totalMoney||0===i.totalMoney)&&!a)return n("SET_TOTAL_MONEY",i.totalMoney),void n("SET_POP_VISIBLE",3);i.joinNum<l&&n("SET_POP_VISIBLE",e?1:2);n("SET_JOIN_RESULT",i),r("INIT_ACTIVITY_INFO",a)}).catch(t=>{if([160540265,160540263,160540261].indexOf(t.code)>-1){var e=s.a.add("/packages/ump/carve-coupon/index",i.queryOptions);wx.redirectTo({url:e})}else wx.showToast({title:t.msg||"领取失败",icon:"none"})})},OPEN_PACKAGE(t){var{commit:e,state:n}=t,{activityId:r}=n.queryOptions,{hordeId:i}=n.activity;Object(u.e)({activityId:r,hordeId:i}).then(t=>{e("SET_OPEN_RESULT",c.a.toCamelCase(t))}).catch(()=>{wx.showToast({title:"开包失败",icon:"none"})})},GET_USER_LIST(t){var{commit:e,state:n}=t,{activityId:r}=n.queryOptions;Object(u.d)({activityId:r,includeMock:1,pageNum:1,pageSize:10}).then(t=>{e("SET_USER_LIST",t.items)})},TO_HOME_PAGE(t,e){setTimeout(()=>{wx.showToast({title:e,icon:"none"}),d.isSwitchTab("/packages/home/dashboard/index").then(t=>t?wx.reLaunch({url:"/packages/home/dashboard/index"}):wx.redirectTo({url:"/packages/home/dashboard/index"}))},1e3)}},l=n("a1Mm"),m=n("xyw3"),h=n("1Uvd"),T=Object(h.a)(8),g=(t,e)=>"carve."+t+"~recommend_fixed~"+(e+1)+"~"+T,_={SET_QUERY_OPTIONS(t,e){t.queryOptions=e},INIT_DATA(t,e){var{goods:n,totalMoney:r,users:a,customConfig:c}=e,s=Object(o.a)({},e,{totalMoney:r/100,goods:null,users:null,customConfig:null}),u=n.map((t,e)=>{var{title:n,price:r,alias:i,showCouponTag:a,picture:o}=t;return{title:n,alias:i,imgUrl:Object(l.a)(o[0].url||"","!200x0.jpg"),showCouponTag:a,bannerId:g(s.activityId,e),price:Object(m.a)(r,!0,!1).toYuan()}}),{themeType:d,themeImage:p}=c,h="background-image: url("+(2===d?p:"https://img01.yzcdn.cn/public_files/d1b2beffd9ec29bfef55500ec47b6968.png")+")";t.nickName=Object(i.c)(a,s),t.rules=Object(i.d)(s,t.shopName),t.users=Object(i.b)(e),t.goodsList=u,t.activity=s,t.customConfig=c||{},t.backgroundStyle=h},SET_USER_LIST(t,e){t.activityUser=e.map(t=>Object(o.a)({},t,{divideMoney:t.divideMoney/100,avatar:t.avatar||"https://b.yzcdn.cn/public_files/2018/04/25/4d6c6efc8173fb2758323e33ac2d6f67.png"}))},SET_JOIN_RESULT(t,e){t.activity=Object(o.a)({},t.activity,e,{isJoined:!0})},SET_OTHER_HORDDE_ID(t,e){t.otherHordeId=e},SET_POP_VISIBLE(t,e){t.joinStatus=e||0,t.showPop=!t.showPop},SET_OPEN_RESULT(t,e){var n={},{totalMoney:r,curUserId:i,joinPersonNum:a,grantType:c,joinNum:s}=t.activity,u=0,d=0;e.userHordeInfos.forEach(t=>{d+=t.money,t.yzUid===i&&(u=t.money/100),n[t.yzUid]=t.money});var p=(100*r-d)/(a-s),l=0,m=0,h=t.users.map((t,e)=>{var r=t.isMock?p:n[t.userId];return r>m&&(m=r,l=e),Object(o.a)({},t,{money:(r/100).toFixed(2)})});2===c&&(h[l].hasMaxMoney=!0),t.currentUserMoney=u,t.activity.isOpened=!0,t.currentJoinedList=h},SET_SHARE_VISIBLE(t,e){t.showShare=e},SET_SHOP_NAME(t,e){t.shopName=e},SET_NICK_NAME(t,e){t.nickName=e},SET_TOTAL_MONEY(t,e){t.totalMoney=e/100}};e.a={namespaced:!0,state:r,getters:a,actions:p,mutations:_}},RQUM:function(t,e,n){n.d(e,"f",function(){return a}),n.d(e,"e",function(){return o}),n.d(e,"c",function(){return u}),n.d(e,"h",function(){return l}),n.d(e,"a",function(){return c}),n.d(e,"d",function(){return s}),n.d(e,"b",function(){return d}),n.d(e,"g",function(){return p});var r=n("Fcif"),i=n("xyw3"),a=(t,e,n)=>{var r=0,a=0;if(t){var o=n?0:-1,c=e.filter(t=>t.stockNum>o).sort((t,e)=>t.collocationPrice-e.collocationPrice),s=c.length,u=c[0].collocationPrice,d=c[s-1].collocationPrice;r=d,a=u!==d?Object(i.a)(u).toYuan()+"-"+Object(i.a)(d).toYuan():Object(i.a)(u).toYuan()}else r=e[0].collocationPrice,a=Object(i.a)(e[0].collocationPrice).toYuan();return{price:r,priceInYuan:a}},o=(t,e,n,r)=>{var a=r?0:-1,o=n.filter(t=>t.stockNum>a).sort((t,e)=>t.price-e.price),c=o.length;if(!t)return{price:e,originPrice:Object(i.a)(e).toYuan()};var s=o[0].price,u=o[c-1].price;return{price:u,originPrice:s!==u?Object(i.a)(s).toYuan()+"-"+Object(i.a)(u).toYuan():Object(i.a)(s).toYuan()}},c=function(t,e,n){void 0===n&&(n=0);var r=n,a=0,o=0;return e?(r=0,a=0,t.forEach(t=>{o+=t.price*t.num,r+=t.collocationPrice*t.num,a+=(t.price-t.collocationPrice)*t.num})):(t.forEach(t=>{o+=t.price*t.num}),a=o-n),{showSave:a>0,originPrice:Object(i.a)(o).toYuan(),totalPrice:Object(i.a)(r).toYuan(),savePrice:Object(i.a)(a).toYuan()}},s=t=>t.map(t=>t.goodsId),u=function(t,e,n,r){void 0===r&&(r=1);var i="";return e&&(i="已选择商品数量："+r),n&&(i="请添加商品留言"),t&&(i="请选择商品规格"),i},d=(t,e)=>{var n=0,r=0,a=0;return t.forEach(t=>{t.id===e&&(a=t.collocationPrice,r=Object(i.a)(t.collocationPrice).toYuan(),n=Object(i.a)(t.price).toYuan())}),{originPrice:n,activityPrice:r,collocationPrice:a}},p=(t,e)=>{var{isMatchPackage:n}=e,{hasMultiSkus:a,skus:o=[]}=t;if(a&&1===o.length){var c=(t=>{var e={};try{e=JSON.parse(t)}catch(t){e={}}return e})(o[0].sku);if(t.desc=c.map(t=>t.v).join("，"),t.currentSkuId=o[0].id,t.price=o[0].price,t.originPrice=Object(i.a)(o[0].price).toYuan(),n){var s=d(t.skus,t.currentSkuId);t=Object(r.a)({},t,s)}return t}},l=(t,e,n)=>{var r=t.length,i=t.some(t=>!t.skuId),a=t.some(t=>n.indexOf(""+t.activityId+t.goodsId)>-1);return r<1?"至少选择一个套餐":e&&r<2?"至少选择一个搭配商品":i?"还有商品没选规格哦":a?"还有商品没填留言哦":""}},T6re:function(t,e,n){n.d(e,"c",function(){return i}),n.d(e,"d",function(){return a}),n.d(e,"b",function(){return o}),n.d(e,"e",function(){return c}),n.d(e,"a",function(){return s});var r=getApp(),i=t=>r.request({query:t,path:"/wscump/coupon/carve_coupon_activity_info.json"}),a=t=>r.request({query:t,options:{useCdn:!0},path:"/wscump/split-coupon/success-join-records.json"}),o=t=>r.request({data:t,method:"POST",path:"/wscump/coupon/carve_coupon.json"}),c=t=>r.request({query:t,path:"/wscump/coupon/carve_coupon_result.json"}),s=t=>r.request({path:"/wscump/coupon/coupon_use_redirect.json",query:t})},TXmq:function(t,e,n){n.d(e,"c",function(){return o}),n.d(e,"l",function(){return c}),n.d(e,"j",function(){return s}),n.d(e,"k",function(){return u}),n.d(e,"e",function(){return d}),n.d(e,"m",function(){return p}),n.d(e,"d",function(){return l}),n.d(e,"a",function(){return m}),n.d(e,"g",function(){return h}),n.d(e,"f",function(){return T}),n.d(e,"b",function(){return g}),n.d(e,"i",function(){return _}),n.d(e,"n",function(){return v}),n.d(e,"h",function(){return f});var r=n("Fcif"),i=n("Fm61"),a=getApp(),o=t=>a.request({path:"/wscump/lottery-code/activity.json",data:t}),c=t=>a.request({path:"/wscump/lottery-code/join.json",data:t}),s=t=>a.request({path:"/wscump/lottery-code/slider-list.json",data:t}),u=t=>a.request({path:"/wscump/lottery-code/user-tickets.json",data:t}),d=t=>a.request({path:"/wscump/lottery-code/goods-list.json",data:t}),p=t=>a.request({path:"/wscump/plusbuy/cart-search.json",type:"GET",data:t}),l=t=>a.request({path:"/wscshop/sku/skudata.json",data:Object(r.a)({},t,{v:2})}).then(t=>Object(i.c)(t)),m=t=>a.request({path:"/wscshop/trade/cart/goods.json",type:"POST",errorMsg:"添加购物车失败，请重试",data:t}),h=t=>a.request({path:"/wscump/lottery-code/recommend-goods.json",data:t}),T=t=>a.request({path:"/wscump/lottery-code/ranking-list.json",data:t}),g=t=>a.request({method:"POST",path:"/wscump/lottery-code/poster.json",data:t}),_=t=>a.request({path:"/wscump/lottery-code/result-list.json",data:t}),v=t=>a.request({path:"/wscump/lottery-code/set-reminder-state.json",method:"POST",data:t}),f=t=>a.request({path:"/wscump/lottery-code/reminder-state.json",data:t})},UT5u:function(t,e,n){n.d(e,"d",function(){return c}),n.d(e,"e",function(){return s}),n.d(e,"a",function(){return u}),n.d(e,"c",function(){return d}),n.d(e,"b",function(){return p});var r=n("Fcif"),i=n("v6dD"),a=n("GFa9"),o=n("T6re"),c=t=>{var{joinPersonNum:e,grantType:n,totalMoney:r,ticket:a={},hordeValidTime:o,endAt:c,startAt:s}=t,{validEndTime:u,validStartTime:d}=a,p=Object(i.b)(s,"YYYY.MM.DD HH:mm:ss")+"-"+Object(i.b)(c,"YYYY.MM.DD HH:mm:ss"),{dateType:l,canUseDate:m,limit:h,allGoodsCanUse:T,payMsg:g}=a.rules||{},_=(t=>{if(!t)return"";var e=t/60/1e3,n=Math.floor(e/1440),r=Math.floor((e-60*n*24)/60);return n+"日"+r+"时"+Math.floor(e-60*n*24-60*r)+"分"})(o),v=1===l?"领取后在"+Object(i.b)(d,"YYYY.MM.DD HH:mm:ss")+"-"+Object(i.b)(u,"YYYY.MM.DD HH:mm:ss")+"内有效":"瓜分成功后"+m.slice(3);return["1. 用户可邀请好友瓜分优惠礼包，满"+e+"人则"+{1:"平均",2:"随机"}[n]+"瓜分总金额为"+r+"元的优惠礼包；","2. 每个用户同一时间最多瓜分一个优惠礼包，"+("无限"===h?"每人不限瓜分次数":"每人允许瓜分"+h+"次，超出后则不可再次参与瓜分")+"；","3. 活动时间为"+p+"，在活动时间内，每个优惠礼包发起后"+_+"内未集齐好友则瓜分失败，无法获得奖励；","4. 优惠礼包"+v+"，过期后失效，无法使用；","5.优惠礼包"+(T?"全部商品可用":"部分商品可用")+"，"+g+"。"]},s=(t,e)=>{var{ticket:n={}}=t,{alias:i}=n;Object(o.a)(Object(r.a)({},e,{alias:i,groupType:"card"})).then(t=>{var{isSwitchTab:e=!0,weappUrl:n="/packages/home/dashboard/index"}=t||{};e?a.a.switchTab({url:n}):a.a.navigate({url:n})}).catch(t=>{var{msg:e}=t;wx.showToast({title:e,icon:"none"})})},u=(t,e)=>{var n=!1,r=!1,i=!1,a=!1,o="",c="",s="",u="",d=[],{endAt:p,hordeRemainNum:l,remainTime:m,isInvalid:h,shopConcat:T,isJoined:g,hordeId:_,isOpened:v,hordeType:f}=t;if(_||(o="点击 [领取] 瓜分优惠礼包",n=!0,s="",u="fetch-card",d=[{key:0,text:"领取",type:"FETCH_NEW",btnClass:"btn__red"}]),_&&!v&&(a=!0,r=!0,u="",s="top",d=g?[{key:1,text:"邀请微信好友一起瓜分",type:"SHARE",btnClass:"btn__red btn__wechat"}]:[{key:2,text:"立即瓜分",type:"FETCH_OLD",btnClass:"btn__red btn__top"},{key:3,text:"瓜分新礼包",type:"FETCH_NEW",btnClass:"btn__yellow btn__bottom"}]),g&&(0===e||2===f)&&v){var{payMsg:E,allGoodsCanUse:S}=t.ticket.rules;u="success-card",o="恭喜你，成功获得优惠券",a=!1,n=!0,r=!1,c=""+(S?"全部商品":"部分商品")+("无使用门槛"===E?"满任意金额可用":E),d=[{key:4,text:"立即使用",type:"USE",btnClass:"btn__red btn__top"},{key:5,text:"瓜分新礼包",type:"FETCH_NEW",btnClass:"btn__yellow btn__bottom"}]}return m<=0&&e>0&&2!==f&&(o="很遗憾，瓜分时间已过期",s="bottom",u="fail-card",a=!1,n=!1,r=!1,i=!0,d=[{key:6,text:"瓜分新礼包",type:"FETCH_NEW",btnClass:"btn__yellow"}]),0!==e||g||(o="很遗憾，礼包已满员",s="bottom",u="fail-card",a=!1,n=!1,r=!1,i=!0,d=[{key:7,text:"瓜分新礼包",type:"FETCH_NEW",btnClass:"btn__yellow"}]),Date.now()-p>=0&&(o="哎呀，来晚啦，活动已结束",s="",u="fail-card",a=!1,n=!1,r=!1,i=!0,d=[]),l<=0&&!g&&!_&&(o="哎呀，来晚啦，礼包派发完啦",s="",a=!1,n=!1,r=!1,i=!0,u="fail-card",d=[]),h&&!_&&(a=!1,n=!1,r=!1,i=!0,o="活动已提前停止",s="",u="fail-card",c="如有问题，请拨打电话联系客服\n"+T,d=[]),{title:o,avatarSlot:s,showNumTitle:a,showMoney:n,showTime:r,isFail:i,desc:c,btns:d,cardClass:u}},d=(t,e)=>{var n="你的好友",{curUserId:r}=e;return t.forEach(t=>{t.userId===r&&(n=t.nickName)}),n},p=t=>{var{users:e,hordeType:n}=t;if(2!==n)return e;for(var r=[...e],i=t.joinPersonNum-(t.joinNum||0),a=0;a<i;a++)r.push({nickName:"匿名用户",isMock:!0,avatar:"https://b.yzcdn.cn/public_files/2018/04/25/4d6c6efc8173fb2758323e33ac2d6f67.png"});return r}},W7m4:function(t,e,n){n.d(e,"g",function(){return i}),n.d(e,"b",function(){return a}),n.d(e,"f",function(){return o}),n.d(e,"e",function(){return c}),n.d(e,"n",function(){return s}),n.d(e,"a",function(){return u}),n.d(e,"c",function(){return d}),n.d(e,"o",function(){return p}),n.d(e,"j",function(){return l}),n.d(e,"l",function(){return m}),n.d(e,"k",function(){return h}),n.d(e,"h",function(){return T}),n.d(e,"p",function(){return g}),n.d(e,"i",function(){return _}),n.d(e,"d",function(){return S}),n.d(e,"m",function(){return y});var r="packages",i="神秘好友",a=r+"/ump/bargain-purchase/home/index",o="https://img01.yzcdn.cn/wsc-minapp/bargain-detail/home/2018-08-06/profile.png",c="「发现一个好货，邀请好友砍价拿走」",s="「朋友一生一起走，帮砍一刀有没有」",u={creatorOngoing:1,creatorCutMinPrice:2,creatorNeedButNoMinBuy:3,creatorHasPurchased:4,creatorCutExpired:5,creatorActivityFinished:6,creatorSoldOut:7,creatorReserve:15,creatorNeedLogin:16,sponsorCanCut:8,sponsorHasMinPrice:9,sponsorActivityNoChance:10,sponsorStoreNoChance:11,sponsorCutFinished:12,sponsorActivityFinished:13,sponsorSoldOut:14,sponsorNeedLogin:17},d=[1,2,3,4,5,6,7,15],p=[1,2,3,8,9,10,11],l=[1,2,3,4,5,6,7,15],m=[2,5,6,7],h=[1,3],T={4:"已砍价购买",5:"砍价已过期",6:"活动已结束",7:"商品已售罄",12:"砍价已结束",13:"活动已结束",14:"商品已砍光"},g={1:{getTip:t=>{var{currentPrice:e}=t;return"恭喜你!已砍至"+e+"元啦!"},getBtnGroup:()=>[{content:"现价购买",event:"onPurchase",class:"prime yellow-background"},{content:"邀请好友帮砍",event:"onInviteFriend",class:"prime gradient-red-background"}]},2:{getTip:t=>{var{currentPrice:e}=t;return"恭喜你!已砍至"+e+"元啦!"},getBtnGroup:t=>{var{currentPrice:e}=t;return[{content:e+"元购买",event:"onPurchase",class:"prime gradient-red-background"}]}},3:{getTip:t=>{var{totalNum:e,cutedNum:n,minPrice:r}=t;return"还差<span class='strong'> "+(e-n)+" </span>人即可<span class='strong'> "+ +r+" </span>元拿走"},getBtnGroup:t=>{var{currentPrice:e}=t;return[{content:["现价购买","¥"+e],event:"onPurchase",class:"prime yellow-background price"},{content:["邀请好友帮砍"],event:"onInviteFriend",class:"prime gradient-red-background"}]}},8:{getTip:t=>{var{currentPrice:e,originPrice:n}=t;return"已砍"+(Number(n)-Number(e)).toFixed(2)+"元"},getBtnGroup:()=>[{content:"我也要砍价拿",event:"onCreateNewBargain",class:"minor yellow-background"},{content:"帮好友砍一刀",class:"prime gradient-red-background",isAuthorizeRequired:!0}]},9:{getTip:()=>"已砍至最低价",getBtnGroup:()=>[{content:"我也要砍价拿",event:"onCreateNewBargain",class:"prime yellow-background"},{content:"已砍至最低价",class:"minor gray-background"}]},10:{getTip:()=>"已砍过此商品",getBtnGroup:()=>[{content:"我也要砍价拿",event:"onCreateNewBargain",class:"prime yellow-background "},{content:"已砍过此商品",class:"minor gray-background"}]},11:{getTip:()=>"砍价机会已用光",getBtnGroup:()=>[{content:"我也要砍价拿",event:"onCreateNewBargain",class:"prime yellow-background"},{content:"砍价机会已用光",class:"minor gray-background"}]}},_={4:{getBtnGroup:t=>{var{orderNo:e}=t;return[{content:"查看订单",navigateTo:"/"+r+"/trade/order/result/index?orderNo="+e},{content:"进入店铺",navigateTo:"/"+r+"/home/dashboard/index",openType:"switchTab"}]}},5:{getBtnGroup:t=>{var{alias:e,activityId:n}=t;return[{content:"重新发起砍价",navigateTo:"/pages/goods/detail/index?alias="+e+"&type=helpcut&activityId="+n}]}},6:{getBtnGroup:()=>[{content:"进入店铺",openType:"switchTab",navigateTo:"/"+r+"/home/dashboard/index"}]},7:{getBtnGroup:()=>[{content:"进入店铺",openType:"switchTab",navigateTo:"/"+r+"/home/dashboard/index"}]},12:{getBtnGroup:t=>{var{alias:e,activityId:n}=t;return[{content:"我也要砍价拿",navigateTo:"/pages/goods/detail/index?alias="+e+"&type=helpcut&activityId="+n}]}},13:{getBtnGroup:()=>[{content:"查看店铺商品",navigateTo:"/"+r+"/home/dashboard/index",openType:"switchTab"}]},14:{getBtnGroup:()=>[{content:"查看店铺商品",openType:"switchTab",navigateTo:"/"+r+"/home/dashboard/index"}]}},v={getTip:t=>{var{cutedPrice:e,leastPrice:n}=t;return{status:"",tip:[{type:"normal",content:"已砍"},{type:"price",content:e},{type:"normal",content:"元，仅差"},{type:"priceBig",content:n},{type:"normal",content:"元"}]}},getBtn:t=>{var{leastCutNum:e,minPrice:n}=t;return{content:"再邀请"+e+"人帮砍，可"+ +n+"元拿",event:"invite"}},needProcess:!0,needCutDown:!0,cutDownText:"后过期",needCurrentBuy:t=>t,needPopup:t=>t},f={getTip:t=>{var{leastPrice:e}=t;return{status:"",tip:[{type:"normal",content:"砍价结束，仅差",class:"title-normal"},{type:"price",content:e,class:"title-price price-"+e.length},{type:"normal",content:"元砍成",class:"title-normal"}]}},getBtn:()=>({content:"重新发起砍价",event:"restart"}),needStartBtn:()=>!1,needProcess:!0,needPopup:()=>!0},E={getTip:t=>{var{originalPrice:e}=t;return{status:"恭喜你！",tip:[{type:"normal",content:"已砍成价值",class:"title-normal"},{type:"priceBig",content:e,class:"title-price price-"+e.length},{type:"normal",content:"元的商品",class:"title-normal"}]}},getBtn:t=>{var{minPrice:e}=t;return{content:"点击"+ +e+"元拿",event:"buy"}},needPopup:()=>!0},S={1:v,2:E,3:v,4:{getTip:t=>{var{originalPrice:e}=t;return{status:"恭喜你！",tip:[{type:"normal",content:"已砍成价值"},{type:"priceBig",content:e},{type:"normal",content:"元的商品"}]}},getBtn:t=>{var{canRestartBargain:e}=t;return{content:e?"重新发起砍价":"你已领取该商品，不能重复砍价",event:e?"restart":"",disable:!e}}},5:f,6:{getTip:()=>({status:"活动已结束，很遗憾未砍成"}),showRecommend:!0,needPopup:()=>!0},7:{getTip:()=>({status:"库存不足，活动已结束"}),showRecommend:!0,needPopup:()=>!0},15:{getTip:t=>{var{originalPrice:e,minPrice:n}=t;return{status:"",needWrap:!0,tip:[{type:"normal",content:"价值"},{type:"priceBig",content:e},{type:"normal",content:"元商品"},{type:"normal",content:n},{type:"normal",content:"元拿"}]}},needCutDown:!0,cutDownText:"后开始",getBtn:t=>{var{finishBook:e}=t;return{content:e?"已预约":"立即预约",event:"reserve"}}}},y={1:{type:"frameless",showRedPacket:!0},2:{type:"frame",needGoodsImg:!0,content:E.getTip,btn:E.getBtn},3:{type:"frameless",showRedPacket:!0},5:{type:"frame",needGoodsImg:!0,content:f.getTip,btn:f.getBtn,extraBtn:()=>({need:!0,content:"进店逛逛",event:"shop"}),needProcess:!0,showRecommendBottom:()=>!0},6:{type:"frame",content:()=>({status:"活动已结束，很遗憾未砍成"}),viceBtn:()=>({content:"进店逛逛",event:"shop"}),showRecommendTop:!0},7:{type:"frame",content:()=>({status:"库存不足，活动已结束"}),viceBtn:()=>({content:"进店逛逛",event:"shop"}),showRecommendTop:!0}}},WAgn:function(t,e,n){var r=n("Fcif"),i=n("a1Mm"),a=n("ayF/"),o=(t,e,n,i)=>Object(r.a)({awardName:t,awardWords:e,imageUrl:n||a.f[0],jumpUrl:i||{}},a.C);e.a={genRandom:(t,e)=>Math.floor(Math.random()*t+e),filterAwardInfo:t=>t.map(t=>{var{awardType:e=0,imageUrl:n="",awardName:r=""}=t;return t.imageUrl=n||a.f[e],t.imageUrl.replace("http:","https:"),t.imageUrl=Object(i.a)(t.imageUrl,"!120x120.jpg"),t.awardName=r||a.h[e],t}),setAnimationList:(t,e,n,i,c)=>{t.sort((t,e)=>t.awardSort-e.awardSort);var s=o(e,n,i,c),u=[],{length:d}=t;return t.map(t=>u.push(Object(r.a)({},t,{show:!0}))),u.length=a.B-1,d<a.v&&u.fill(Object(r.a)({},s,{show:!0}),d,a.B-1),u.push({show:!1}),{animationList:u,unWinningAward:s}},setUnWinningAward:o,reorderAnimationList:t=>t.map((t,e,n)=>{var i=a.m[e];return Object(r.a)({index:i},n[i])}),colorToRgba:function(t,e){void 0===e&&(e=1);var n=t.toLowerCase();if(n&&/^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/.test(n)){if(4===n.length){for(var r="#",i=1;i<4;i+=1)r+=n.slice(i,i+1).concat(n.slice(i,i+1));n=r}for(var a=[],o=1;o<7;o+=2)a.push(parseInt("0x"+n.slice(o,o+2)));return"rgba("+a.join(",")+","+e+")"}return n}}},WDeX:function(t,e,n){n.d(e,"a",function(){return o}),n.d(e,"b",function(){return c});var r=n("1Ch5"),i=n("fZnw"),a=n("QoyE"),o=function(t){return void 0===t&&(t={count:1,sizeType:["compressed"],sourceType:["album"]}),a.b.chooseImage(t).then(t=>{var{tempFilePaths:[e]}=t;return e},t=>Promise.reject({type:"wx:chooseImage",code:-99999,msg:t.errMsg}))},c=Object(i.c)(r.a)},amjV:function(t,e,n){var r=getApp();e.a=new class{constructor(){this._activeInfo={},this._kdtId=r.getKdtId(),this._query={},this._mobile=""}get activeInfo(){return this._activeInfo}set activeInfo(t){this._activeInfo=t}get kdtId(){return this._kdtId}set kdtId(t){this._kdtId=t}get query(){return this._query}set query(t){this._query=t}get mobile(){return this._mobile}set mobile(t){this._mobile=t}init(t){var e=t.kdtId||t.kdt_id;this.query=t,this.kdtId=e||r.getKdtId(),r.updateKdtId(this.kdtId,!0,{mark:"922"}),this.mobile=r.getMobile(),r.logger.log({et:"view",ei:"wine-tasting",en:"品鉴会",params:t})}}},"ayF/":function(t,e,n){n.d(e,"d",function(){return r}),n.d(e,"g",function(){return i}),n.d(e,"B",function(){return a}),n.d(e,"v",function(){return o}),n.d(e,"m",function(){return c}),n.d(e,"u",function(){return s}),n.d(e,"t",function(){return u}),n.d(e,"k",function(){return d}),n.d(e,"c",function(){return p}),n.d(e,"q",function(){return l}),n.d(e,"C",function(){return m}),n.d(e,"b",function(){return h}),n.d(e,"D",function(){return T}),n.d(e,"n",function(){return g}),n.d(e,"f",function(){return _}),n.d(e,"h",function(){return v}),n.d(e,"r",function(){return f}),n.d(e,"s",function(){return E}),n.d(e,"e",function(){return S}),n.d(e,"j",function(){return y}),n.d(e,"a",function(){return O}),n.d(e,"o",function(){return I}),n.d(e,"p",function(){return b}),n.d(e,"z",function(){return w}),n.d(e,"w",function(){return P}),n.d(e,"y",function(){return N}),n.d(e,"i",function(){return A}),n.d(e,"A",function(){return C}),n.d(e,"x",function(){return D}),n.d(e,"l",function(){return R});var r="#FFA15E",i="#F34900",a=9,o=8,c={0:0,1:1,2:2,3:7,4:8,5:3,6:6,7:5,8:4},s={UNSTART:1,ACTIVE:2,END:3,INLOTTERY:4,TOMORROW:5,JOINED:6,SHARE:7},u={2:!0,4:!0},d={NORMAL:150,FAST:50},p={RANGE:2,MIN:3},l=6,m={id:0},h={LUCKY:"https://img01.yzcdn.cn/upload_files/2021/11/15/Fkl0shMv5jyjZOB-D0gEPgbKGnbE.png",UNLUCKY:"https://img01.yzcdn.cn/wsc/ump/lottery/unlucky-new-bg.png"},T={1:"/packages/user/coupon/list/index?type=promocard&title=我的优惠券",2:"/packages/user/coupon/list/index?type=promocode&title=我的优惠码",3:"/packages/ump/presents/index",4:"/packages/user/integral/index",31:"/packages/user/coupon/list/index?type=promocard&title=我的优惠券"},g="/packages/ump/new-lottery/list/index",_={0:"https://img01.yzcdn.cn/upload_files/2021/11/15/Fv4PiBcpNqAtsOm_1IyNr1Ss2PGn.png",1:"https://img01.yzcdn.cn/upload_files/2021/11/15/FlksqPY_sDB50FqfTqWdLnqcJ8rb.png",2:"https://img01.yzcdn.cn/upload_files/2021/11/15/FlksqPY_sDB50FqfTqWdLnqcJ8rb.png",3:"https://img01.yzcdn.cn/upload_files/2021/11/15/Fp5eG1gHRsFz_953Zcvfey9VP1xm.png",4:"https://img01.yzcdn.cn/upload_files/2021/11/15/FlAug0d3HXVrkSEy6LAJkI768Ht7.png",31:"https://img01.yzcdn.cn/upload_files/2021/11/15/FlksqPY_sDB50FqfTqWdLnqcJ8rb.png"},v={0:"谢谢参与",1:"优惠券",2:"优惠码",3:"赠品",4:"积分",31:"优惠券礼包"},f="https://img01.yzcdn.cn/public_files/2019/11/06/4e8635e3c0ec1dedef67a6341c0d2318.png",E="幸运大抽奖",S="https://img01.yzcdn.cn/upload_files/2021/11/10/Fq2pApTgpP4EsBJ-hZ4RvFAgXFBM.png",y={FREE_LEVEL:1,PAID_LEVEL:2,FREE_CARD:3,PAID_CARD:4},O={COUPON:1,CODE:2,PRESENT:3,POINTS:4,COUPON_PACKAGE:31},I={[O.COUPON]:"立即使用",[O.CODE]:"立即使用",[O.PRESENT]:"0元领取",[O.POINTS]:"立即查看",[O.COUPON_PACKAGE]:"立即领取"},b={[O.COUPON]:"立即查看",[O.CODE]:"立即查看",[O.PRESENT]:"0元领取",[O.POINTS]:"立即查看",[O.COUPON_PACKAGE]:"立即查看"},w={ORDER:"1",SHARE:"2",POINTS:"3"},P={[w.ORDER]:"去下单",[w.SHARE]:"去分享",[w.POINTS]:"前往"},N={[w.ORDER]:"https://img01.yzcdn.cn/upload_files/2021/11/15/FuR839zglLPIt3VcBun6kH9tK8vN.png",[w.SHARE]:"https://img01.yzcdn.cn/upload_files/2021/11/15/FiLVPGy3tvaRmCjAd5aXgJM5iJJK.png",[w.POINTS]:"https://img01.yzcdn.cn/upload_files/2021/11/15/FujGiSdFA8evdUYet_GHpvC15Me-.png"},A={OTHER_TASKS:"0",END:"1",LACK_OF_POINTS:"2"},C={[w.ORDER]:{name:"下单任务曝光",ei:"view_shoptask"},[w.SHARE]:{name:"分享任务曝光",ei:"view_sharetask"},[w.POINTS]:{name:"获取积分曝光",ei:"view_pointstask"}},D={[w.ORDER]:{name:"下单任务点击",ei:"click_shoptask"},[w.SHARE]:{name:"分享任务点击",ei:"click_sharetask"},[w.POINTS]:{name:"获取积分点击",ei:"click_pointstask"}},R={COMMON_DRAW:1,COMMUNITY_DRAW:2}},clnt:function(t,e,n){n.d(e,"c",function(){return i}),n.d(e,"b",function(){return a}),n.d(e,"g",function(){return o}),n.d(e,"d",function(){return c}),n.d(e,"a",function(){return s}),n.d(e,"f",function(){return u}),n.d(e,"h",function(){return d}),n.d(e,"e",function(){return l});var r=getApp();function i(t,e,n,r,i,a){a.save(),a.beginPath(),a.moveTo(t+i,e),a.lineTo(t+n-i,e),a.quadraticCurveTo(t+n,e,t+n,e+i),a.lineTo(t+n,e+r-i),a.quadraticCurveTo(t+n,e+r,t+n-i,e+r),a.lineTo(t+i,e+r),a.quadraticCurveTo(t,e+r,t,e+r-i),a.lineTo(t,e+i),a.quadraticCurveTo(t,e,t+i,e),a.closePath(),a.restore()}function a(t,e,n,r,i){i.save(),i.beginPath(),i.arc(e,n,r,0,2*Math.PI,!1),i.closePath(),i.clip(),i.drawImage(t,e-r,n-r,2*r,2*r),i.beginPath(),i.arc(e-r,n-r,r,0,2*Math.PI,!0),i.closePath(),i.restore()}function o(t){return r.downloadFile({url:t}).then(t=>t.tempFilePath)}function c(t){return new Promise((e,n)=>{r.carmen({api:"youzan.shop.weapp/1.0.0/qrcode",query:{path:t},success:t=>{var n=t.attachment_url||"";"string"==typeof n&&(n=n.replace(/^http:/,"https:")),e(n)},fail:t=>{n(t)}})})}function s(t,e){return new Promise((n,r)=>{wx.canvasToTempFilePath({canvasId:t,success:t=>{n(t.tempFilePath)},fail:r,complete:()=>{wx.hideLoading()}},e)})}function u(t){return new Promise((e,n)=>{wx.getImageInfo({src:t,success(t){e({width:t.width,height:t.height})},fail(t){n(t)}})})}function d(t){return new Promise((e,n)=>{wx.saveImageToPhotosAlbum({filePath:t,success:e,fail:n})})}function p(t){return t&&t.replace(/[\u4e00-\u9fcc]/g,"aa").length}function l(t,e){if(p(t)<=e)return t;for(var n=Math.floor(e/2);n<t.length;n++)if(p(t.substr(0,n))>=e)return t.substr(0,n)+"..."}},dUha:function(t,e,n){n.d(e,"g",function(){return i}),n.d(e,"b",function(){return a}),n.d(e,"f",function(){return o}),n.d(e,"a",function(){return c}),n.d(e,"h",function(){return s}),n.d(e,"e",function(){return u}),n.d(e,"c",function(){return d}),n.d(e,"d",function(){return p});var r=getApp(),i=t=>r.request({method:"POST",data:t,path:"/wscump/split-coupon-friend/help-group.json"}),a=t=>r.request({path:"/wscump/coupon/coupon_use_redirect.json",query:t}),o=t=>r.request({method:"POST",data:t,path:"/wscump/split-coupon-friend/get-recommend-goods.json"}),c=t=>r.request({method:"POST",data:t,path:"/wscump/split-coupon-friend/check-recommend-goods-can-use-coupon.json"}),s=t=>r.request({method:"POST",data:t,path:"/wscump/split-coupon-friend/start-group.json"}),u=t=>r.request({method:"GET",query:t,path:"/wscump/split-coupon-friend/getDetailByAlias.json"}),d=t=>r.request({method:"POST",data:t,path:"/wscump/split-coupon-friend/poster.json"}),p=t=>r.request({method:"POST",data:t,path:"/wscump/split-coupon-friend/weapp-share-img.json"})},"i+tm":function(t,e,n){n.d(e,"c",function(){return c}),n.d(e,"e",function(){return s}),n.d(e,"d",function(){return u}),n.d(e,"a",function(){return d}),n.d(e,"b",function(){return p});var r=n("Fcif"),i=n("8B9M"),a=Object(i.a)();function o(t){try{a.logger&&a.logger.log(Object(r.a)({},t))}catch(t){}}function c(t){o({et:"click",ei:"click_invite",en:"点击邀请好友",pt:t})}function s(t){o({et:"click",ei:"share",en:"分享",params:{share_cmpt:"native"===t?"native_custom":t}})}function u(t){o({et:"click",ei:"click_join",en:"点击抽奖",pt:t})}function d(t){o({et:"click",ei:"click_add",en:"点击加购",pt:t})}function p(t,e,n){o({et:"click",ei:"bulk_buy",en:"批量购买",pt:t,params:{activity_code:e,goods_id_list:n}})}},jg4I:function(t,e,n){n.d(e,"a",function(){return i});var r=getApp();function i(t){var{scene:e="",successCallBack:n=null,failCallBack:i=null}=t;wx.showLoading(),r.request({path:"/wscump/common/get-template.json",query:{scene:e}}).then(t=>{wx.hideLoading(),t&&t.templateIdList?wx.requestSubscribeMessage({tmplIds:t.templateIdList,success:()=>{n&&n()},fail:t=>{i&&i(t)}}):n&&n()}).catch(t=>{wx.hideLoading(),t&&wx.showToast({title:t,icon:"none"})})}},otsx:function(t,e,n){n.d(e,"f",function(){return r}),n.d(e,"d",function(){return i}),n.d(e,"b",function(){return a}),n.d(e,"l",function(){return o}),n.d(e,"i",function(){return c}),n.d(e,"j",function(){return s}),n.d(e,"m",function(){return u}),n.d(e,"o",function(){return d}),n.d(e,"k",function(){return p}),n.d(e,"e",function(){return l}),n.d(e,"g",function(){return h}),n.d(e,"a",function(){return _}),n.d(e,"h",function(){return v}),n.d(e,"c",function(){return f}),n.d(e,"n",function(){return E});var r="/packages/home/dashboard/index",i="https://img01.yzcdn.cn/public_files/2018/09/07/af3aa756277cb619b9eb6062ec46cf57.png",a=204,o={NOT_WIN:0,COUPON:1,GOODS:9,MONEY:10},c={[o.COUPON]:"https://b.yzcdn.cn/public_files/650c1112f9daea9468a94a3c1157e18b.jpg",[o.MONEY]:"https://b.yzcdn.cn/public_files/e9aaa615104095dc1f6a8c5de1a2f814.jpg"},s={1:"一",2:"二"},u={NOT_START:1,ING:2,DRAWING:3,DRAWED:4},d={FOLLOW:1,FEATURE:2,GOODS:3},p={SENDING:0,NOT_USE:1,USED:2,FAIL:3,OUT_DATE:4},l={1:"请在7天内下单",4:"开奖超过7天 奖品已失效"},m={1:[{text:"领取奖品",type:"FETCH",subText:"请在7天内下单"}],2:[{text:"查看订单",type:"ORDER"}]},h={0:"预计30分钟内到账，可在“个人中心”查看",1:"恭喜中奖，奖品预计在30分钟内到账",2:"恭喜中奖，奖品预计在30分钟内到账",3:"进店逛逛"},T={0:{preText:"正在",nextText:"发放",type:"DISABLE"},2:{preText:"立即",nextText:"使用",type:"COUPON"},3:{preText:"联系",nextText:"商家",type:"CONCAT"}},g={0:()=>[{text:"进店逛逛",type:"HOMEPAGE"}],1:t=>t===p.USED?[{text:"立即使用",type:"COUPON"}]:[{text:"进店逛逛",type:"HOMEPAGE"}],9:t=>m[t]?m[t]:[{text:"进店逛逛",type:"HOMEPAGE"}],10:()=>[{text:"立即查看",type:"MONEY"}]},_={1:()=>[{text:"抽奖未开始",type:"DISABLE"},{text:"进店逛逛",type:"HOMEPAGE"}],2:t=>t?[{text:"赠送好友幸运码",type:"SHARE",authList:["nicknameAndAvatar"]}]:[{text:"立即抽奖",type:"DRAW",authList:["mobile","nicknameAndAvatar"]}],3:()=>[{text:"进店逛逛",type:"HOMEPAGE"}],4:function(t,e,n){return void 0===e&&(e=o.NOT_WIN),g[e](n)}},v={1:t=>T[t],9:t=>t===p.USED?{preText:"查看",nextText:"订单",type:"ORDER"}:t===p.OUT_DATE?{preText:"活动",nextText:"结束",type:"DISABLE"}:{preText:"领取",nextText:"奖品",type:"FETCH"},10:()=>({preText:"立即",nextText:"查看",type:"MONEY"})},f={1:()=>({text:"参与抽奖获得"}),2:()=>({text:"成为公众号粉丝获得"}),3:()=>({text:"购买指定商品获得",img:"https://b.yzcdn.cn/public_files/5666dc10fcd215b58ec77215a9b2b36c.png"}),4:()=>({text:"浏览指定页面获得",img:"https://b.yzcdn.cn/public_files/f366de63b065fbe44ca95b35b19d4923.png"}),5:t=>({text:t+"助力获得"})},E={1:{name:"showFollow",title:"成为公众号粉丝",preDesc:"回馈公众号粉丝额外领取",nextDesc:"个幸运码",btnText:"去完成",icon:"https://b.yzcdn.cn/public_files/057324f8d179bb1dc480ae0c53a86cf7.png"},2:{name:"showFeature",title:"浏览指定页面30秒",preDesc:"奖励",nextDesc:"个幸运码",btnText:"去看看",icon:"https://b.yzcdn.cn/public_files/f366de63b065fbe44ca95b35b19d4923.png"},3:{name:"showBuy",title:"购买指定商品",preDesc:"奖励",nextDesc:"个幸运码",btnText:"去购买",icon:"https://b.yzcdn.cn/public_files/5666dc10fcd215b58ec77215a9b2b36c.png"}}},psOK:function(t,e,n){n.d(e,"b",function(){return a});var r=getApp(),i=function(t,e,n){return new Promise((i,a)=>{r.request({method:t,path:e,data:n,success(t){i(t)},fail(t){a(t)}}).catch(t=>{a(t)})})},a=t=>r.request({method:"get",path:"/wscump/coupon/coupon_use_redirect.json",data:t});e.a={checkStatus:t=>i("get","/wscump/lottery/check-status.json",t),joinLottery:t=>i("get","/wscump/lottery/join-lottery.json",t),getUserPoints:t=>i("get","/wscump/lottery/get-user-points.json",t),shareActivity:t=>i("get","/wscump/lottery/share-activity.json",t),getActivityByAlias:t=>i("get","/wscump/lottery/get-activity-info.json",t),getActivityWinners:t=>i("get","/wscump/lottery/get-activity-winners.json",t),checkOpenGuide:()=>i("get","/wscump/lottery/check-open-guide.json",{}),getRecommend:t=>i("post","/wscump/helpcut/recommend-response.json",t),listJoinLogs:t=>i("get","/wscump/lottery/list-join-logs.json",t),getShareSetting:t=>i("get","/wscump/lottery/get-share-setting.json",t),getCouponRedirectPath:a}},rwCI:function(t,e,n){n.d(e,"a",function(){return o}),n.d(e,"c",function(){return c}),n.d(e,"b",function(){return a});var r=getApp();function i(t,e){return new Promise((n,i)=>{r.request({path:t,data:e,success:t=>{n(t)},fail:t=>{i(t)}}).catch(t=>{i(t)})})}function a(t){return i("wscump/discount-packages/activitybygoods.json",{goodsId:t})}function o(t){return i("wscump/discount-packages/activity.json",{activityAlias:t})}function c(t){return i("wscump/discount-packages/skus.json",t)}},ztwW:function(t,e,n){var r=n("W7m4"),i={isNewHelpCut:!1,hasLogin:!0,needFollow:!1,hasAuthorized:!1,isCreator:!0,lastId:null,userCutPrice:"",allHelpcutListNumber:0,allHelpcutList:[],userCutDetail:{},skuInfo:{},userInfo:{},shopInfo:{},goodsDetail:{},queryOptions:{},initiatorInfo:{},bargainDetail:{},couponResult:{},couponGoodsList:[],followExtraData:{},recommendGoods:[],recommendGoodsThree:[],bargainUser:[],bargainRecords:[],sponsorFetched:!1,fetchRecordIng:!0,fetchRecordFail:!1,showSkuModal:!1,showActionSheet:!1,showCouponPop:!1,showCutSuccess:!1,showFollowPopup:!1,finishBook:!1,defaultAvatar:r.f,currentStock:0},a=n("Fcif"),o=n("v6dD"),c={minPriceYuan(t){var{minPrice:e=""}=t.bargainDetail||{};return e.split(".")[0]},minPriceFen(t){var{minPrice:e=""}=t.bargainDetail||{};return e.split(".")[1]},expireTime(t,e){var{bargainExpireTime:n="",activityStartTime:r=""}=t.bargainDetail||{};return t.isNewHelpCut&&15===e.activityStatus?r:n},isActionSuccess:(t,e)=>!(e.activityStatus<0)&&r.o.indexOf(e.activityStatus)>-1,stampCopywriting:(t,e)=>r.h[e.activityStatus]||"",sloganCopywriting:(t,e)=>r.c.indexOf(e.activityStatus)>-1?r.e:r.n,bargainProgress(t){var{originPrice:e}=t.goodsDetail||{},{minPrice:n="",currentPrice:r=""}=t.bargainDetail||{};return(Number(e)-Number(r))/(Number(e)-Number(n))},newBargainInfo(t){var{bargainRecords:e={},defaultAvatar:n}=t,r=e.newCutPrice,{newRecords:i=[]}=e,a=i.slice(0,3),o=[],c=[];a.forEach((t,e)=>{a[e].nickName=t.nickName||"神秘用户",a[e].avatar=t.avatar||n,o.push(a[e].nickName),c.push(a[e].avatar)});var s=o.join("、");return c=c.slice(0,3),i.length>2&&(s=s.slice(0,9)+"…等"+i.length+"名好友"),i.length>3&&c.push("https://b.yzcdn.cn/public_files/bbffbe97f0aea2460466dd7177481bf7.png"),i.length>2&&c.reverse(),{hasNewCut:r,newCutNum:i.length,newShowList:a,newShowNickname:s,newShowAvatarList:c}},actionTip(t,e){var{originPrice:n}=t.goodsDetail||{},{currentPrice:i,totalNum:a,cutedNum:o,minPrice:c}=t.bargainDetail||{};return e.activityStatus<0?"":e.isActionSuccess?(r.p[e.activityStatus]||{}).getTip({totalNum:a,cutedNum:o,minPrice:c,originPrice:n,currentPrice:i}):""},actionBtnGroup(t,e){var{alias:n}=t.goodsDetail||{},{orderNo:i,activityId:a,currentPrice:o}=t.bargainDetail||{};return e.activityStatus<0?[]:e.isActionSuccess?(r.p[e.activityStatus]||{}).getBtnGroup({currentPrice:o}):(r.i[e.activityStatus]||{}).getBtnGroup({orderNo:i,alias:n,activityId:a})},activityStatus(t){var{activityStartTime:e,activityEndTime:n,bargainExpireTime:i,isCreator:a,activityStock:o,canJoinCut:c,minPrice:s,currentPrice:u,isPurchased:d,needMinPriceBuy:p,isWholeStoreLimit:l,bargainDetailSeted:m,needFollow:h}=t.bargainDetail||{},{hasLogin:T,isCreator:g}=t;if(!m)return-1;var _=new Date().getTime();return!T||h?g?r.a.creatorNeedLogin:r.a.sponsorNeedLogin:a?d?r.a.creatorHasPurchased:o<=0?r.a.creatorSoldOut:e>_?r.a.creatorReserve:i<=_?n<=_?r.a.creatorActivityFinished:r.a.creatorCutExpired:u===s?r.a.creatorCutMinPrice:p?r.a.creatorNeedButNoMinBuy:r.a.creatorOngoing:o<=0?r.a.sponsorSoldOut:d||i<=_?n<=_?r.a.sponsorActivityFinished:r.a.sponsorCutFinished:c?r.a.sponsorCanCut:u===s?r.a.sponsorHasMinPrice:l?r.a.sponsorActivityNoChance:r.a.sponsorStoreNoChance},rules(t){var{shopInfo:e={},bargainDetail:n={}}=t;return["1.活动期间消费者邀请好友帮忙砍价，邀请"+n.totalNum+"名好友砍到底价￥"+n.minPrice+"后，即可按￥"+n.minPrice+"购买商品；","2.好友帮忙砍到最低价¥"+n.minPrice+"后，消费者须在"+Object(o.b)(n.activityEndTime,"YYYY-MM-DD HH:mm:ss")+"前购买砍价商品，逾期商品将恢复原价；","3.同一商品，同一用户仅可享受"+(n.startNum||"一")+"次优惠价格;","4.同一商品，同一用户仅能帮好友砍价"+(n.joinNum||"一")+"次；","5.砍价商品数量有限。商品售罄后，商品将无法购买，即使你已经发起砍价；","6.若系统判断用户为恶意刷单，"+e.name+"针对已下单的商品有权不予发货；对于刷单金额较大或行为较为恶劣者，"+e.name+"有权追究用户的法律责任。"]},isShowAction:(t,e)=>!(e.activityStatus<0)&&r.j.indexOf(e.activityStatus)>-1,newBargainRecords(t){var{records:e=[]}=t.bargainRecords;return e.forEach(e=>{e.extra=t.goodsDetail.yzUid===e.yzUid?"使用狂砍一刀道具":Object(o.b)(e.createdAt,"YYYY-MM-DD HH:mm:ss")}),Object(a.a)({},t.bargainRecords,{records:e})},newActionTip(t,e){var{cutedPrice:n,leastPrice:i,cutedNum:a,minPrice:o,currentCanBuy:c,originalPrice:s}=t.bargainDetail||{};return e.activityStatus<0?"":e.isShowAction?(r.d[e.activityStatus]||{}).getTip({cutedPrice:n,cutedNum:a,minPrice:o,leastPrice:i,currentCanBuy:c,originalPrice:s}):{}},newActionBtn(t,e){var{currentCanBuy:n,minPrice:i,currentPrice:a,leastCutNum:o,helpCutLimit:c}=t.bargainDetail||{};if(e.activityStatus<0)return{};var s=r.d[e.activityStatus]||{};return e.isShowAction?s.getBtn?s.getBtn({currentCanBuy:n,minPrice:i,currentPrice:a,leastCutNum:o,finishBook:t.finishBook,canRestartBargain:!c}):null:{}},newActionExtra(t,e){var{currentCanBuy:n,hasNewCut:i}=t.bargainDetail||{},{hasNewCut:a}=t.bargainRecords||{},o=i||a;if(e.activityStatus<0)return[];if(e.isShowAction){var c=r.d[e.activityStatus]||{};return{needProcess:c.needProcess||!1,needCutDown:c.needCutDown||!1,cutDownText:c.cutDownText||"",showRecommend:c.showRecommend||!1,needPopup:c.needPopup&&c.needPopup(o),needStartBtn:c.needStartBtn&&c.needStartBtn(n),needCurrentBuy:c.needCurrentBuy&&c.needCurrentBuy(n)}}return{}},isShowPopup:(t,e)=>!(e.activityStatus<0)&&r.l.indexOf(e.activityStatus)>-1,isShowHelpcutPopup:(t,e)=>!(e.activityStatus<0)&&r.k.indexOf(e.activityStatus)>-1,popupOptions(t,e){var{hasLogin:n,needFollow:i,isCreator:a,hasAuthorized:o}=t;if(!n||i||!o){var{minPrice:c,originalPrice:s}=t.bargainDetail||{};return{type:"initPopup",hasTitle:!a,title:"求求你帮我砍一刀",showInitTitle:!0,initTitle:a?"":"这个商品我想"+ +c+"元拿",originalPrice:+s,minPrice:+c,showInitGoods:!0,showInitBtn:!0,initBtnText:a?"点击"+c+"元拿":"帮他砍一刀"}}if(e.activityStatus<0)return{};var u=r.m[e.activityStatus]||{};if(e.isShowHelpcutPopup)return{type:u.type,showRedPacket:u.showRedPacket};if(e.isShowPopup){var{cutedPrice:d,leastPrice:p,minPrice:l,currentCanBuy:m,currentPrice:h,originalPrice:T}=t.bargainDetail||{},g=u.content&&u.content({currentCanBuy:m,cutedPrice:d,leastPrice:p,originalPrice:T}),_=u.btn&&u.btn({currentCanBuy:m,currentPrice:h,minPrice:l}),v=u.extraBtn&&u.extraBtn({currentCanBuy:m}),f=u.viceBtn&&u.viceBtn(),E=u.showRecommendBottom&&u.showRecommendBottom({currentCanBuy:m});return{type:u.type,needGoodsImg:u.needGoodsImg,status:g&&g.status||"",tip:g&&g.tip||null,btn:_||null,extraBtn:v||null,viceBtn:f||null,needProcess:u.needProcess,showRecommendBottom:E||!1,showRecommendTop:u.showRecommendTop||!1}}return{}},helpPopupOptions(t){var{isCreator:e,allHelpcutListNumber:n,allHelpcutList:r,showCouponPop:i,couponResult:a,userCutPrice:o,userCutDetail:c,hasAuthorized:s}=t,u="{}"===JSON.stringify(c);if(e||!s||u)return{};var d=i,p=n||d,l=p?"frameless":"frame",m=o&&Number(o).toFixed(2),h=m?"谢谢你帮我砍了"+m+"元！":c.msg||"来晚了，助力活动已结束",T="更多好物低价抢！",g="选我";if(1===n){var _=r[0],v=Number(_.minPrice/100||0).toFixed(2);T="限时商品"+v+"元拿！",g="立即"+v+"元拿"}var f={type:l,showRecommend:!0,showHelpcutRecommend:!d,hasTitle:p,hasCoupon:d,title:h,cutTitle:T,allHelpcutList:r,couponResult:a,cutBtn:g};return p||(f.viceBtn={content:"进店逛逛",event:"shop"}),f}},s=n("Yt9W"),u=n("Hhx2"),d=n("KQ2A"),p=n("EvvC"),l=n("3BQV"),m=n("1F1z"),h=n("RY8z"),T=n("2wjL"),g=getApp(),_={FETCH_SHOP_NAME(t){var{commit:e}=t,n=g.getShopInfoSync();e("SET_SHOP_NAME",n.shopName||n.shop_name)},FETCH_BARGAIN_USER_LIST(t){var{commit:e,state:n}=t,{minPrice:r,currentPrice:i,needMinPriceBuy:a}=n.bargainDetail;e("SET_BARGAIN_USER_LIST",Object(l.a)(i,r,a))},FETCH_RECOMMEND_GOODS(t,e){var{commit:n,state:r}=t,{isCustomGoods:i,goodsIds:o=[]}=e||{},c={isCustomGoods:i,goodsIds:o},{id:s}=r.goodsDetail||{};Object(p.h)(Object(a.a)({},i?c:{},{scene:"wsc~helpcut~rec",extraParam:{goodsIds:[s]}})).then(function(t){void 0===t&&(t=[]),n("SET_RECOMMEND_GOODS",t),(t||[]).forEach((t,e)=>{Object(l.d)({et:"view",ei:"view",en:"商品曝光",params:{component:"recommend",page_type:"helpcut",alg:t.algs,banenr_id:Object(l.b)("recommend",e+1),goods_id:t.id,item_type:"goods",item_id:t.id}})})}).catch(()=>{wx.showToast({title:"获取推荐商品失败",icon:"none"})})},FETCH_BARGAIN_RECORDS(t){var{commit:e,state:n}=t;e("SET_LAST_RECORD");var{sponsorId:r}=n.queryOptions||{};if(r&&"undefined"!==r){var{isNewHelpCut:i,lastId:a}=n;(i?p.b:p.a)(i?{sponsorId:r,recordId:a}:{sponsorId:r}).then(t=>{e("SET_BARGAIN_RECORDS",t)}).catch(()=>{e("SET_RECORDS_FAIL"),wx.showToast({title:"获取砍价记录失败",icon:"none"})})}},FETCH_INIT_DETAIL(t){var{commit:e,state:n}=t,{umpActivityId:r}=n.queryOptions||{};Object(p.j)({activityId:r}).then(function(t){void 0===t&&(t={});var{activity:r={}}=t;e("SET_GOODS_DETAIL",t),e("SET_CREATOR",t),e("SET_NEED_FOLLOW",t.needFollow),e("SET_QUERY_OPTIONS",Object(a.a)({},n.queryOptions,{sponsorId:t.id,alias:t.goodsAlias})),e("SET_BARGAIN_DETAIL",t),e("SET_EXTRA_DATA",r.id)})},FETCH_CURRENT_STOCK(t){var{commit:e,state:n}=t,{umpActivityId:r}=n.queryOptions||{};return Object(p.j)({activityId:r}).then(t=>{e("SET_CURRENT_STOCK",t)}).catch(t=>{throw t})},FETCH_BARGAIN_DETAIL(t){var{commit:e,state:n,dispatch:r}=t,{sponsorId:i,umpActivityId:o}=n.queryOptions||{},{isNewHelpCut:c,lastId:s,hasAuthorized:u}=n;e("SET_LAST_RECORD"),(c?p.j:p.i)(c?{sponsorId:i,activityId:o,recordId:s}:{sponsorId:i}).then(function(t){void 0===t&&(t={});var{kdtPhoneNumber:i,initiatorInfo:o={},activity:s={}}=t;g.trigger("umpActivity:loaded",s.umpActivityId,{act_type:"21",act_id:s.umpActivityId}),e("SET_GOODS_DETAIL",t),c?(e("SET_HAS_LOGIN",t.hasLogin),e("SET_NEED_FOLLOW",t.needFollow),e("SET_CREATOR",t),e("SET_QUERY_OPTIONS",Object(a.a)({},n.queryOptions,{sponsorId:t.id,alias:t.goodsAlias})),n.isCreator||t.needFollow||!u||(r("GET_HELPCUT_LIST"),r("HANDLE_HELP_CUT")),t.bargainRecords&&e("SET_BARGAIN_RECORDS",t.bargainRecords),t.hadRemind&&e("SET_FINISH_BOOK")):(e("SET_SHOP_PHONE",i),e("SET_INITIATOR_INFO",o)),e("SET_BARGAIN_DETAIL",t),e("SET_EXTRA_DATA",s.id),e("SET_SPONSOR_SUCCESS"),r("FETCH_RECOMMEND_GOODS",s),r("FETCH_BARGAIN_USER_LIST")}).catch(t=>{var{msg:e}=t;wx.showToast({duration:3e3,title:e||"获取砍价详情数据失败",icon:"none"})})},HANDLE_PURCHASE(t){var{state:e,commit:n}=t,{alias:r}=e.goodsDetail||{};m.a.getSkuData(r).then(l.c).then(function(t){void 0===t&&(t={}),t=Object(u.a)(t),n("SET_SKU_INFO",t)}).catch(t=>{g.logger.appError({name:"set-sku-error",message:"获取商品详情失败",detail:t}),wx.showToast({title:"获取商品详情失败",icon:"none"})})},HANDLE_BUY(t,e){var n,r,{state:i}=t,{sponsorId:o}=i.queryOptions||{},{id:c}=i.goodsDetail||{},{umpActivityId:s,currentPrice:u,currentCanBuy:l}=i.bargainDetail||{},m={},h=1;e?(m=e.detail.messages,h=e.detail.selectedSkuComb.id):h=null==i||null==(n=i.skuInfo)||null==(r=n.goodsDetail)?void 0:r.skuId;Object(p.k)({sponsorId:o}).then(function(t){if(void 0===t&&(t={}),t.sponsorId){var e={activityType:21,activityId:s,activityAlias:String(o)};Object(d.d)(Object(a.a)({},(!i.isNewHelpCut||l)&&e,{num:1,price:Math.floor(100*parseFloat(u)),messages:m,skuId:h,goodsId:c}))}else wx.showToast({title:"发放优惠权益失败，请重试",icon:"none"})}).catch(t=>{wx.showToast({title:t.msg||"发放优惠权益失败，请重试",icon:"none"})})},HANDLE_HELP_CUT(t,e){var{state:r,dispatch:i}=t,a=g.getKdtId(),{sponsorId:o}=r.queryOptions||{},c=g.getToken("userId")||"",u=g.getBuyerId()||"",d=JSON.stringify({kdtId:a,fansId:c,buyerId:u,sponsorId:o});c||u||Object(s.f)("帮砍获取 fansId、buyerId 失败",g.getToken()),n.e("packages/async-main/chunk").then(n.bind(null,"ORXP")).then(t=>{var{default:n}=t;n({bizType:2,bizData:d,onSuccess:t=>{i("HELPCUT_VERIFY",{token:t,sponsorId:o,userInfo:e})}})})},HELPCUT_VERIFY(t,e){var{state:n,commit:i}=t,{token:o,sponsorId:c,userInfo:s={}}=e||{},{currentPrice:u}=n.bargainDetail||{};Object(p.l)({sponsorId:c,token:o}).then(t=>{var{couponResult:e,cutPrice:o,rcmdItems:c=[]}=t,d=(Number(u)-Number(o)).toFixed(2);if(i("SET_USER_CUT_PRICE",o),n.isNewHelpCut)return i("SET_USER_CUT_DETAIL",t),i("SET_SHOW_COUPON_POP",!!e),i("SET_COUPON_RESULT",e),void i("SET_COUPON_GOODS",c.slice(0,3));n.bargainRecords.push({avatar:s.avatarUrl||r.f,nickName:s.nickName||r.g,cutPrice:o}),i("SET_BARGAIN_RECORDS",Object(a.a)({},n.bargainRecords)),i("UPDATE_BARGAIN_DETAIL",Object(a.a)({},n.bargainDetail,{canJoinCut:!1,currentPrice:d,isWholeStoreLimit:!1})),e?(i("SET_SHOW_COUPON_POP",!0),i("SET_COUPON_RESULT",e)):i("SET_SHOW_CUT_SUCESS",!0)}).catch(function(t){void 0===t&&(t={}),n.isNewHelpCut?i("SET_USER_CUT_DETAIL",t):160540353!==t.code?wx.showToast({title:t.msg||"助力砍价失败, 请刷新或重试"}):i("SET_SHOW_FOLLOW_POP",!0)})},GET_HELPCUT_LIST(t){var{state:e,commit:n}=t,{umpActivityId:r}=e.queryOptions||{};Object(p.g)({pageSize:3,activityId:r}).then(t=>{n("SET_HELPCUT_LIST_NUMBER",t.list.length),n("SET_HELPCUT_LIST",t.list)})},RESTART_BARGAIN(t,e){var{state:n}=t,{queryOptions:r={}}=n,i=e?{sponsorId:e}:{},o=T.a.add("/packages/ump/helpcut/index",Object(a.a)({kdtId:r.kdtId||r.kdt_id,umpAlias:r.umpAlias,umpActivityId:r.umpActivityId,shopAutoEnter:1},i));h.a.navigate({url:o})},ENTER_SHOP(){h.a.switchTab({url:"/packages/home/dashboard/index"})},ENTER_GOODS_DETAIL(t,e){var{state:n}=t,{alias:r,umpActivityId:i,umpAlias:a}=e,{queryOptions:o={}}=n,c=a||o.umpAlias;i?h.a.navigate({url:"/pages/goods/detail/index?type=helpCut&alias="+r+"&activityId="+i+"&umpAlias="+c+"&umpType=helpCut&shopAutoEnter=1"}):h.a.navigate({url:"/pages/goods/detail/index?alias="+r})},USE_COUPON(t,e){var{state:n}=t,{couponId:r,groupType:i}=e;Object(p.f)({couponId:r,groupType:i}).then(t=>{var e=t.weappUrl;t.isSwitchTab?h.a.switchTab({url:e}):h.a.navigate({url:e})})}},v=n("a1Mm"),f={SET_QUERY_OPTIONS(t,e){t.queryOptions=e},SET_LAST_RECORD(t){t.lastId=wx.getStorageSync("last_helpcut_id")},SET_GREY(t,e){t.isNewHelpCut=e},SET_AUTHORIZED(t,e){t.hasAuthorized=e},SET_FINISH_BOOK(t){t.finishBook=!0},SET_HAS_LOGIN(t,e){t.hasLogin=e},SET_NEED_FOLLOW(t,e){t.needFollow=e},SET_CREATOR(t,e){var{isCreator:n,hasLogin:r}=e,{is_share:i}=t.queryOptions;t.isCreator=n||!r&&i},SET_SHOP_PHONE(t,e){t.shopInfo={name:t.shopInfo.name,phoneNumber:e}},SET_SHOP_NAME(t,e){t.shopInfo.name=e},SET_INITIATOR_INFO(t,e){t.initiatorInfo={avatar:e.avatar,nickName:e.nickName}},SET_USER_INFO(t,e){t.userInfo=e},SET_BARGAIN_RECORDS(t,e){t.bargainRecords=e,t.fetchRecordIng=!1,null!=e&&e.lastId&&wx.setStorageSync("last_helpcut_id",e.lastId)},SET_BARGAIN_USER_LIST(t,e){t.bargainUser=e},SET_RECORDS_FAIL(t){t.fetchRecordFail=!0},SET_RECOMMEND_GOODS(t,e){t.recommendGoods=e,t.recommendGoodsThree=e.slice(0,3)},SET_SPONSOR_SUCCESS(t){t.sponsorFetched=!0},UPDATE_BARGAIN_DETAIL(t,e){t.bargainDetail=e},SET_USER_CUT_DETAIL(t,e){t.userCutDetail=e},SET_USER_CUT_PRICE(t,e){t.userCutPrice=e},SET_SHOW_FOLLOW_POP(t,e){t.showFollowPopup=e},SET_COUPON_RESULT(t,e){t.couponResult=e},SET_SHOW_COUPON_POP(t,e){t.showCouponPop=e},SET_COUPON_GOODS(t,e){t.couponGoodsList=e},SET_SHOW_CUT_SUCESS(t,e){t.showCutSuccess=e},SET_SHOW_ACTION_SHEET(t,e){t.showActionSheet=e},SET_SKU_CLOSE(t){t.showSkuModal=!1},SET_HELPCUT_LIST_NUMBER(t,e){t.allHelpcutListNumber=e},SET_HELPCUT_LIST(t,e){t.allHelpcutList=e},SET_EXTRA_DATA(t,e){var{isNewHelpCut:n,isCreator:r}=t,{sponsorId:i}=t.queryOptions,a=t.queryOptions||{};!r&&(a.sponsorId=i.toString()),t.followExtraData={bizCode:1,bizSubCode:n&&r?0:1,activityKey:e,feature:a,targetUrl:T.a.add("packages/ump/helpcut/index",a)}},SET_GOODS_DETAIL(t,e){var{goodsAlias:n,goodsId:r,goodsName:i,originalPrice:a,thumbUrl:o,yzUid:c,activity:s={}}=e||{};t.goodsDetail={alias:n,id:r,originPrice:(a/100).toFixed(2),cover:Object(v.a)(o,"!200x0.jpg"),title:i,originCover:Object(v.a)(o,"!800x0.jpg"),yzUid:c},t.currentStock=s.currentStock},SET_CURRENT_STOCK(t,e){var{activity:n={}}=e||{};t.currentStock=n.currentStock},SET_SKU_INFO(t,e){var{minPrice:n,currentPrice:r}=t.bargainDetail||{},{id:i,alias:a,title:o,cover:c}=t.goodsDetail||{},{skuForSkuComponent:s,sku:u}=e;t.showSkuModal=!0,t.skuInfo={extraData:{currentPrice:r,lowestPrice:n,hideSkuStepper:!0,useCustomHeaderPrice:!0},sku:s,goodsDetail:{id:i,alias:a,title:o,picture:c,skuId:u.id}}},SET_BARGAIN_DETAIL(t,e){var{defaultAvatar:n}=t,{isFirstCut:r}=t.queryOptions;delete t.queryOptions.isFirstCut;var{alias:i,status:a,orderNo:o,minPrice:c,goodsId:s,isCreator:u,avatar:d,canJoinCut:p,isJoinCut:l,currentCanBuy:m,currentPrice:h,goodsStock:T,activity:g={},totalNum:_,cutedNum:v,cutedPrice:f,leastPrice:E,originalPrice:S,firstCut:y=0,leastCutNum:O,expiredAt:I=new Date().getTime(),needFollow:b,isFirstCut:w,hasNewCut:P,helpCutLimit:N}=e,{id:A,joinNum:C=0,startNum:D=0,currentStock:R,umpActivityId:L,isMinPriceBuy:x,endAt:j=new Date().getTime(),startAt:k}=g;t.bargainDetail={goodsId:s,orderNo:o,joinNum:C,startNum:D,totalNum:_,cutedNum:v,cutedPrice:(f/100).toFixed(2),leastPrice:(E/100).toFixed(2),originalPrice:(S/100).toFixed(2),firstCut:(y/100).toFixed(2),leastCutNum:O,isCreator:u,avatar:d||n,canJoinCut:p,currentCanBuy:m,umpAlias:i,umpActivityId:L,activityId:A,needMinPriceBuy:x,isPurchased:1===a,isWholeStoreLimit:l,activityEndTime:j,activityStartTime:k,bargainExpireTime:I,minPrice:(c/100).toFixed(2),currentPrice:(h/100).toFixed(2),activityStock:Math.min(R,T),bargainDetailSeted:!0,needFollow:b,showFirstCut:(w||r)&&y,hasNewCut:P,helpCutLimit:N}}};e.a={namespaced:!0,state:i,getters:c,actions:_,mutations:f}}}; 
 			}); 
		__wxRoute = 'packages/ump/@vant/weapp/dist/action-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/action-sheet/index.js';	define("packages/ump/@vant/weapp/dist/action-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("42i3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"42i3":function(e,t,o){o.r(t);var s=o("py6f"),i=o("TzfB");Object(s.a)({classes:["list-class"],mixins:[i.a],props:{show:Boolean,title:String,cancelText:String,description:String,round:{type:Boolean,value:!0},zIndex:{type:Number,value:100},actions:{type:Array,value:[]},overlay:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},closeOnClickAction:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0}},methods:{onSelect(e){var{index:t}=e.currentTarget.dataset,{actions:o,closeOnClickAction:s,canIUseGetUserProfile:i}=this.data,l=o[t];l&&(this.$emit("select",l),s&&this.onClose(),"getUserInfo"===l.openType&&i&&wx.getUserProfile({desc:l.getUserProfileDesc||"  ",complete:e=>{this.$emit("getuserinfo",e)}}))},onCancel(){this.$emit("cancel")},onClose(){this.$emit("close")},onClickOverlay(){this.$emit("click-overlay"),this.onClose()}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/action-sheet/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/button/index.js';	define("packages/ump/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/card/index.js';	define("packages/ump/@vant/weapp/dist/card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MMi7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{MMi7:function(t,e,i){i.r(e);var r=i("GYYO"),s=i("py6f");Object(s.a)({classes:["num-class","desc-class","thumb-class","title-class","price-class","origin-price-class"],mixins:[r.a],props:{tag:String,num:String,desc:String,thumb:String,title:String,price:{type:String,observer:"updatePrice"},centered:Boolean,lazyLoad:Boolean,thumbLink:String,originPrice:String,thumbMode:{type:String,value:"aspectFit"},currency:{type:String,value:"¥"}},methods:{updatePrice(){var{price:t}=this.data,e=t.toString().split(".");this.setData({integerStr:e[0],decimalStr:e[1]?"."+e[1]:""})},onClickThumb(){this.jumpLink("thumbLink")}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/card/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/cell-group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/cell-group/index.js';	define("packages/ump/@vant/weapp/dist/cell-group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vvoZ",Object.assign({},require("~/v.js").modules,{vvoZ:function(e,r,o){o.r(r);var t=o("py6f");Object(t.a)({props:{title:String,border:{type:Boolean,value:!0},inset:Boolean}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/cell-group/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/cell/index.js';	define("packages/ump/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/count-down/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/count-down/index.js';	define("packages/ump/@vant/weapp/dist/count-down/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hLom",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hLom:function(t,i,e){e.r(i);var s=e("py6f"),a=e("tkH8");function r(t){return setTimeout(t,30)}Object(s.a)({props:{useSlot:Boolean,millisecond:Boolean,time:{type:Number,observer:"reset"},format:{type:String,value:"HH:mm:ss"},autoStart:{type:Boolean,value:!0}},data:{timeData:Object(a.c)(0),formattedTime:"0"},destroyed(){clearTimeout(this.tid),this.tid=null},methods:{start(){this.counting||(this.counting=!0,this.endTime=Date.now()+this.remain,this.tick())},pause(){this.counting=!1,clearTimeout(this.tid)},reset(){this.pause(),this.remain=this.data.time,this.setRemain(this.remain),this.data.autoStart&&this.start()},tick(){this.data.millisecond?this.microTick():this.macroTick()},microTick(){this.tid=r(()=>{this.setRemain(this.getRemain()),0!==this.remain&&this.microTick()})},macroTick(){this.tid=r(()=>{var t=this.getRemain();Object(a.a)(t,this.remain)&&0!==t||this.setRemain(t),0!==this.remain&&this.macroTick()})},getRemain(){return Math.max(this.endTime-Date.now(),0)},setRemain(t){this.remain=t;var i=Object(a.c)(t);this.data.useSlot&&this.$emit("change",i),this.setData({formattedTime:Object(a.b)(this.data.format,i)}),0===t&&(this.pause(),this.$emit("finish"))}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/count-down/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/field/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/field/index.js';	define("packages/ump/@vant/weapp/dist/field/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KF13",Object.assign({},require("~/v.js").modules,{KF13:function(e,a,t){t.r(a);var i=t("6MKc"),l=t("py6f"),s={value:{type:String,observer(e){e!==this.value&&(this.setData({innerValue:e}),this.value=e)}},placeholder:String,placeholderStyle:String,placeholderClass:String,disabled:Boolean,maxlength:{type:Number,value:-1},cursorSpacing:{type:Number,value:50},autoFocus:Boolean,focus:Boolean,cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean},r={type:{type:String,value:"text"},password:Boolean,confirmType:String,confirmHold:Boolean,alwaysEmbed:Boolean},o={autoHeight:Boolean,fixed:Boolean,showConfirmBar:{type:Boolean,value:!0},disableDefaultPadding:{type:Boolean,value:!0}};Object(l.a)({field:!0,classes:["input-class","right-icon-class","label-class"],props:Object.assign(Object.assign(Object.assign(Object.assign({},s),r),o),{size:String,icon:String,label:String,error:Boolean,center:Boolean,isLink:Boolean,leftIcon:String,rightIcon:String,autosize:null,required:Boolean,iconClass:String,clickable:Boolean,inputAlign:String,customStyle:String,errorMessage:String,arrowDirection:String,showWordLimit:Boolean,errorMessageAlign:String,readonly:{type:Boolean,observer:"setShowClear"},clearable:{type:Boolean,observer:"setShowClear"},clearTrigger:{type:String,value:"focus"},border:{type:Boolean,value:!0},titleWidth:{type:String,value:"6.2em"},clearIcon:{type:String,value:"clear"},extraEventParams:{type:Boolean,value:!1}}),data:{focused:!1,innerValue:"",showClear:!1},created(){this.value=this.data.value,this.setData({innerValue:this.value})},methods:{formatValue(e){var{maxlength:a}=this.data;return-1!==a&&e.length>a?e.slice(0,a):e},onInput(e){var{value:a=""}=e.detail||{},t=this.formatValue(a);return this.value=t,this.setShowClear(),this.emitChange(Object.assign(Object.assign({},e.detail),{value:t}))},onFocus(e){this.focused=!0,this.setShowClear(),this.$emit("focus",e.detail)},onBlur(e){this.focused=!1,this.setShowClear(),this.$emit("blur",e.detail)},onClickIcon(){this.$emit("click-icon")},onClickInput(e){this.$emit("click-input",e.detail)},onClear(){this.setData({innerValue:""}),this.value="",this.setShowClear(),Object(i.k)(()=>{this.emitChange({value:""}),this.$emit("clear","")})},onConfirm(e){var{value:a=""}=e.detail||{};this.value=a,this.setShowClear(),this.$emit("confirm",a)},setValue(e){this.value=e,this.setShowClear(),""===e&&this.setData({innerValue:""}),this.emitChange({value:e})},onLineChange(e){this.$emit("linechange",e.detail)},onKeyboardHeightChange(e){this.$emit("keyboardheightchange",e.detail)},emitChange(e){var a,{extraEventParams:t}=this.data;this.setData({value:e.value});var i=t?Object.assign(Object.assign({},e),{callback:e=>{a=e}}):e.value;return this.$emit("input",i),this.$emit("change",i),a},setShowClear(){var{clearable:e,readonly:a,clearTrigger:t}=this.data,{focused:i,value:l}=this,s=!1;e&&!a&&(s=!!l&&("always"===t||"focus"===t&&i));this.setData({showClear:s})},noop(){}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/field/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/image/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/image/index.js';	define("packages/ump/@vant/weapp/dist/image/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CjiW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{CjiW:function(e,o,a){a.r(o);var r=a("py6f"),l=a("TzfB");Object(r.a)({mixins:[l.a],classes:["custom-class","loading-class","error-class","image-class"],props:{src:{type:String,observer(){this.setData({error:!1,loading:!0})}},round:Boolean,width:null,height:null,radius:null,lazyLoad:Boolean,useErrorSlot:Boolean,useLoadingSlot:Boolean,showMenuByLongpress:Boolean,fit:{type:String,value:"fill"},webp:{type:Boolean,value:!1},showError:{type:Boolean,value:!0},showLoading:{type:Boolean,value:!0}},data:{error:!1,loading:!0,viewStyle:""},methods:{onLoad(e){this.setData({loading:!1}),this.$emit("load",e.detail)},onError(e){this.setData({loading:!1,error:!0}),this.$emit("error",e.detail)},onClick(e){this.$emit("click",e.detail)}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/image/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/info/index.js';	define("packages/ump/@vant/weapp/dist/info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0OkH",Object.assign({},require("~/v.js").modules,{"0OkH":function(r,e,t){t.r(e);var o=t("py6f");Object(o.a)({props:{dot:Boolean,info:null,customStyle:String}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/info/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/nav-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/nav-bar/index.js';	define("packages/ump/@vant/weapp/dist/nav-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pUP/",Object.assign({},require("~/v.js").modules,{"pUP/":function(e,t,i){i.r(t);var a=i("py6f"),s=i("6MKc");Object(a.a)({classes:["title-class"],props:{title:String,fixed:{type:Boolean,observer:"setHeight"},placeholder:{type:Boolean,observer:"setHeight"},leftText:String,rightText:String,customStyle:String,leftArrow:Boolean,border:{type:Boolean,value:!0},zIndex:{type:Number,value:1},safeAreaInsetTop:{type:Boolean,value:!0}},data:{height:46},created(){var{statusBarHeight:e}=Object(s.g)();this.setData({statusBarHeight:e,height:46+e})},mounted(){this.setHeight()},methods:{onClickLeft(){this.$emit("click-left")},onClickRight(){this.$emit("click-right")},setHeight(){this.data.fixed&&this.data.placeholder&&wx.nextTick(()=>{Object(s.f)(this,".van-nav-bar").then(e=>{e&&"height"in e&&this.setData({height:e.height})})})}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/nav-bar/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/share-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/share-sheet/index.js';	define("packages/ump/@vant/weapp/dist/share-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WT0k",Object.assign({},require("~/v.js").modules,{WT0k:function(e,t,l){l.r(t);var o=l("py6f");Object(o.a)({props:{show:Boolean,overlayStyle:String,zIndex:{type:Number,value:100},title:String,cancelText:{type:String,value:"取消"},description:String,options:{type:Array,value:[]},overlay:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},duration:{type:null,value:300}},methods:{onClickOverlay(){this.$emit("click-overlay")},onCancel(){this.onClose(),this.$emit("cancel")},onSelect(e){this.$emit("select",e.detail)},onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/share-sheet/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/share-sheet/options';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/share-sheet/options.js';	define("packages/ump/@vant/weapp/dist/share-sheet/options.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kvKh",Object.assign({},require("~/v.js").modules,{kvKh:function(e,r,t){t.r(r);var s=t("py6f");Object(s.a)({props:{options:Array,showBorder:Boolean},methods:{onSelect(e){var{index:r}=e.currentTarget.dataset,t=this.data.options[r];this.$emit("select",Object.assign(Object.assign({},t),{index:r}))}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/share-sheet/options.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/stepper/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/stepper/index.js';	define("packages/ump/@vant/weapp/dist/stepper/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JICr",Object.assign({},require("~/v.js").modules,{JICr:function(e,t,a){a.r(t);var s=a("py6f"),i=a("6S0u");Object(s.a)({field:!0,classes:["input-class","plus-class","minus-class"],props:{value:{type:null},integer:{type:Boolean,observer:"check"},disabled:Boolean,inputWidth:String,buttonSize:String,asyncChange:Boolean,disableInput:Boolean,decimalLength:{type:Number,value:null,observer:"check"},min:{type:null,value:1,observer:"check"},max:{type:null,value:Number.MAX_SAFE_INTEGER,observer:"check"},step:{type:null,value:1},showPlus:{type:Boolean,value:!0},showMinus:{type:Boolean,value:!0},disablePlus:Boolean,disableMinus:Boolean,longPress:{type:Boolean,value:!0},theme:String,alwaysEmbed:Boolean},data:{currentValue:""},watch:{value(){this.observeValue()}},created(){this.setData({currentValue:this.format(this.data.value)})},methods:{observeValue(){var{value:e}=this.data;this.setData({currentValue:this.format(e)})},check(){var e,t,a=this.format(this.data.currentValue);e=a,t=this.data.currentValue,String(e)!==String(t)&&this.setData({currentValue:a})},isDisabled(e){var{disabled:t,disablePlus:a,disableMinus:s,currentValue:i,max:r,min:n}=this.data;return"plus"===e?t||a||+i>=+r:t||s||+i<=+n},onFocus(e){this.$emit("focus",e.detail)},onBlur(e){var t=this.format(e.detail.value);this.setData({currentValue:t}),this.emitChange(t),this.$emit("blur",Object.assign(Object.assign({},e.detail),{value:t}))},filter(e){return e=String(e).replace(/[^0-9.-]/g,""),this.data.integer&&-1!==e.indexOf(".")&&(e=e.split(".")[0]),e},format(e){return e=""===(e=this.filter(e))?0:+e,e=Math.max(Math.min(this.data.max,e),this.data.min),Object(i.b)(this.data.decimalLength)&&(e=e.toFixed(this.data.decimalLength)),e},onInput(e){var{value:t=""}=e.detail||{};if(""!==t){var a=this.filter(t);if(Object(i.b)(this.data.decimalLength)&&-1!==a.indexOf(".")){var s=a.split(".");a=s[0]+"."+s[1].slice(0,this.data.decimalLength)}this.emitChange(a)}},emitChange(e){this.data.asyncChange||this.setData({currentValue:e}),this.$emit("change",e)},onChange(){var{type:e}=this;if(this.isDisabled(e))this.$emit("overlimit",e);else{var t,a,s,i="minus"===e?-this.data.step:+this.data.step,r=this.format((t=+this.data.currentValue,a=i,s=Math.pow(10,10),Math.round((t+a)*s)/s));this.emitChange(r),this.$emit(e)}},longPressStep(){this.longPressTimer=setTimeout(()=>{this.onChange(),this.longPressStep()},200)},onTap(e){var{type:t}=e.currentTarget.dataset;this.type=t,this.onChange()},onTouchStart(e){if(this.data.longPress){clearTimeout(this.longPressTimer);var{type:t}=e.currentTarget.dataset;this.type=t,this.isLongPress=!1,this.longPressTimer=setTimeout(()=>{this.isLongPress=!0,this.onChange(),this.longPressStep()},600)}},onTouchEnd(){this.data.longPress&&clearTimeout(this.longPressTimer)}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/stepper/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/sticky/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/sticky/index.js';	define("packages/ump/@vant/weapp/dist/sticky/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AlC/",Object.assign({},require("~/v.js").modules,{"AlC/":function(e,t,r){r.r(t);var i=r("6MKc"),o=r("py6f"),a=r("6S0u");function s(e){var{vanPageScroller:t=[]}=Object(i.e)();t.forEach(t=>{"function"==typeof t&&t(e)})}var l;Object(o.a)({props:{zIndex:{type:Number,value:99},offsetTop:{type:Number,value:0,observer:"onScroll"},disabled:{type:Boolean,observer:"onScroll"},container:{type:null,observer:"onScroll"},scrollTop:{type:null,observer(e){this.onScroll({scrollTop:e})}}},mixins:[(l=function(e){null==this.data.scrollTop&&this.onScroll(e)},Behavior({attached(){var e=Object(i.e)();if(Object(i.i)(e)){var t=l.bind(this),{vanPageScroller:r=[]}=e;Object(a.c)(e.onPageScroll)&&e.onPageScroll!==s&&r.push(e.onPageScroll.bind(e)),r.push(t),e.vanPageScroller=r,e.onPageScroll=s,this._scroller=t}},detached(){var e=Object(i.e)();if(Object(i.i)(e)&&Object(i.i)(e.vanPageScroller)){var{vanPageScroller:t}=e,r=t.findIndex(e=>e===this._scroller);r>-1&&e.vanPageScroller.splice(r,1),this._scroller=void 0}}}))],data:{height:0,fixed:!1,transform:0},mounted(){this.onScroll()},methods:{onScroll(e){var{scrollTop:t}=void 0===e?{}:e,{container:r,offsetTop:o,disabled:s}=this.data;s?this.setDataAfterDiff({fixed:!1,transform:0}):(this.scrollTop=t||this.scrollTop,"function"!=typeof r?Object(i.f)(this,".van-sticky").then(e=>{Object(a.b)(e)&&(e.width||e.height)&&(o>=e.top?(this.setDataAfterDiff({fixed:!0,height:e.height}),this.transform=0):this.setDataAfterDiff({fixed:!1}))}):Promise.all([Object(i.f)(this,".van-sticky"),this.getContainerRect()]).then(e=>{var[t,r]=e;o+t.height>r.height+r.top?this.setDataAfterDiff({fixed:!1,transform:r.height-t.height}):o>=t.top?this.setDataAfterDiff({fixed:!0,height:t.height,transform:0}):this.setDataAfterDiff({fixed:!1,transform:0})}).catch(()=>{}))},setDataAfterDiff(e){wx.nextTick(()=>{var t=Object.keys(e).reduce((t,r)=>(e[r]!==this.data[r]&&(t[r]=e[r]),t),{});Object.keys(t).length>0&&this.setData(t),this.$emit("scroll",{scrollTop:this.scrollTop,isFixed:e.fixed||this.data.fixed})})},getContainerRect(){var e=this.data.container();return e?new Promise(t=>e.boundingClientRect(t).exec()):Promise.reject(new Error("not found container"))}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/sticky/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/switch/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/switch/index.js';	define("packages/ump/@vant/weapp/dist/switch/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6PbK",Object.assign({},require("~/v.js").modules,{"6PbK":function(e,a,i){i.r(a);var t=i("py6f");Object(t.a)({field:!0,classes:["node-class"],props:{checked:null,loading:Boolean,disabled:Boolean,activeColor:String,inactiveColor:String,size:{type:String,value:"30"},activeValue:{type:null,value:!0},inactiveValue:{type:null,value:!1}},methods:{onClick(){var{activeValue:e,inactiveValue:a,disabled:i,loading:t}=this.data;if(!i&&!t){var l=this.data.checked===e?a:e;this.$emit("input",l),this.$emit("change",l)}}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/switch/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/tab/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/tab/index.js';	define("packages/ump/@vant/weapp/dist/tab/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ecUl",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ecUl:function(e,t,a){a.r(t);var r=a("NeL/"),i=a("py6f");Object(i.a)({relation:Object(r.b)("tabs"),props:{dot:{type:Boolean,observer:"update"},info:{type:null,observer:"update"},title:{type:String,observer:"update"},disabled:{type:Boolean,observer:"update"},titleStyle:{type:String,observer:"update"},name:{type:null,value:""}},data:{active:!1},methods:{getComputedName(){return""!==this.data.name?this.data.name:this.index},updateRender(e,t){var{data:a}=t;this.inited=this.inited||e,this.setData({active:e,shouldRender:this.inited||!a.lazyRender,shouldShow:e||a.animated})},update(){this.parent&&this.parent.updateTabs()}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/tab/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/tabs/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/tabs/index.js';	define("packages/ump/@vant/weapp/dist/tabs/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XHQJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XHQJ:function(e,t,i){i.r(t);var a=i("py6f"),s=i("GQWR"),r=i("6MKc"),n=i("6S0u"),l=i("NeL/");Object(a.a)({mixins:[s.a],classes:["nav-class","tab-class","tab-active-class","line-class","wrap-class"],relation:Object(l.a)("tab",function(){this.updateTabs()}),props:{sticky:Boolean,border:Boolean,swipeable:Boolean,titleActiveColor:String,titleInactiveColor:String,color:String,animated:{type:Boolean,observer(){this.children.forEach((e,t)=>e.updateRender(t===this.data.currentIndex,this))}},lineWidth:{type:null,value:40,observer:"resize"},lineHeight:{type:null,value:-1},active:{type:null,value:0,observer(e){e!==this.getCurrentName()&&this.setCurrentIndexByName(e)}},type:{type:String,value:"line"},ellipsis:{type:Boolean,value:!0},duration:{type:Number,value:.3},zIndex:{type:Number,value:1},swipeThreshold:{type:Number,value:5,observer(e){this.setData({scrollable:this.children.length>e||!this.data.ellipsis})}},offsetTop:{type:Number,value:0},lazyRender:{type:Boolean,value:!0},useBeforeChange:{type:Boolean,value:!1}},data:{tabs:[],scrollLeft:0,scrollable:!1,currentIndex:0,container:null,skipTransition:!0,scrollWithAnimation:!1,lineOffsetLeft:0,inited:!1},mounted(){Object(r.n)(()=>{this.swiping=!0,this.setData({container:()=>this.createSelectorQuery().select(".van-tabs")}),this.resize(),this.scrollIntoView()})},methods:{updateTabs(){var{children:e=[],data:t}=this;this.setData({tabs:e.map(e=>e.data),scrollable:this.children.length>t.swipeThreshold||!t.ellipsis}),this.setCurrentIndexByName(t.active||this.getCurrentName())},trigger(e,t){var{currentIndex:i}=this.data,a=this.getChildData(i,t);Object(n.b)(a)&&this.$emit(e,a)},onTap(e){var{index:t}=e.currentTarget.dataset,i=this.children[t];i.data.disabled?this.trigger("disabled",i):this.onBeforeChange(t).then(()=>{this.setCurrentIndex(t),Object(r.k)(()=>{this.trigger("click")})})},setCurrentIndexByName(e){var{children:t=[]}=this,i=t.filter(t=>t.getComputedName()===e);i.length&&this.setCurrentIndex(i[0].index)},setCurrentIndex(e){var{data:t,children:i=[]}=this;if(!(!Object(n.b)(e)||e>=i.length||e<0))if(Object(r.h)(this,()=>{i.forEach((t,i)=>{var a=i===e;a===t.data.active&&t.inited||t.updateRender(a,this)})}),e!==t.currentIndex){var a=null!==t.currentIndex;this.setData({currentIndex:e}),Object(r.n)(()=>{this.resize(),this.scrollIntoView()}),Object(r.k)(()=>{this.trigger("input"),a&&this.trigger("change")})}else t.inited||this.resize()},getCurrentName(){var e=this.children[this.data.currentIndex];if(e)return e.getComputedName()},resize(){if("line"===this.data.type){var{currentIndex:e,ellipsis:t,skipTransition:i}=this.data;Promise.all([Object(r.d)(this,".van-tab"),Object(r.f)(this,".van-tabs__line")]).then(a=>{var[s=[],r]=a,n=s[e];if(null!=n){var l=s.slice(0,e).reduce((e,t)=>e+t.width,0);l+=(n.width-r.width)/2+(t?0:8),this.setData({lineOffsetLeft:l,inited:!0}),this.swiping=!0,i&&setTimeout(()=>{this.setData({skipTransition:!1})},this.data.duration)}})}},scrollIntoView(){var{currentIndex:e,scrollable:t,scrollWithAnimation:i}=this.data;t&&Promise.all([Object(r.d)(this,".van-tab"),Object(r.f)(this,".van-tabs__nav")]).then(t=>{var[a,s]=t,n=a[e],l=a.slice(0,e).reduce((e,t)=>e+t.width,0);this.setData({scrollLeft:l-(s.width-n.width)/2}),i||Object(r.k)(()=>{this.setData({scrollWithAnimation:!0})})})},onTouchScroll(e){this.$emit("scroll",e.detail)},onTouchStart(e){this.data.swipeable&&(this.swiping=!0,this.touchStart(e))},onTouchMove(e){this.data.swipeable&&this.swiping&&this.touchMove(e)},onTouchEnd(){if(this.data.swipeable&&this.swiping){var{direction:e,deltaX:t,offsetX:i}=this;if("horizontal"===e&&i>=50){var a=this.getAvaiableTab(t);-1!==a&&this.onBeforeChange(a).then(()=>this.setCurrentIndex(a))}this.swiping=!1}},getAvaiableTab(e){for(var{tabs:t,currentIndex:i}=this.data,a=e>0?-1:1,s=a;i+s<t.length&&i+s>=0;s+=a){var r=i+s;if(r>=0&&r<t.length&&t[r]&&!t[r].disabled)return r}return-1},onBeforeChange(e){var{useBeforeChange:t}=this.data;return t?new Promise((t,i)=>{this.$emit("before-change",Object.assign(Object.assign({},this.getChildData(e)),{callback:e=>e?t():i()}))}):Promise.resolve()},getChildData(e,t){var i=t||this.children[e];if(Object(n.b)(i))return{index:i.index,name:i.getComputedName(),title:i.data.title}}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/tabs/index.js");
 		__wxRoute = 'packages/ump/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/@vant/weapp/dist/tag/index.js';	define("packages/ump/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/ump/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/activity-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/activity-card/index.js';	define("packages/ump/carve-coupon/components/activity-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RbGa",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{RbGa:function(e,t,a){a.r(t);var i=a("Fcif"),c=a("u8kV"),n=a("svh/"),r=a("UT5u"),o=a("B9LC"),s=getApp();Object(c.b)({options:{multipleSlots:!0},data:{failIcon:"https://img01.yzcdn.cn/public_files/2018/04/03/023c9dda27509f01cb20d3af89a41f25.png",countDown:""},mapData:Object(i.a)({},Object(n.h)(["activity","currentUserMoney","queryOptions"]),Object(n.f)(["avatarList","remainNum","activityCardInfo"])),computed:Object(i.a)({},Object(n.h)(["activity"]),Object(n.f)(["activityCardInfo"])),watch:{activity(e){var{remainTime:t,hordeId:a,isOpened:i}=e;a&&!i&&t>0&&this.initCountDown(t)}},methods:Object(i.a)({},Object(n.e)(["FETCH_PACKAGE"]),Object(n.g)(["SET_SHARE_VISIBLE","SET_NICK_NAME"]),{handleBtnClick(e){var{type:t}=e.target.dataset.item,a={FETCH_NEW:"fetchNewPackage",FETCH_OLD:"joinOldPackage",USE:"useCoupon"}[t];a&&this[a](),this.logger(e.target.dataset.item)},logger(e){var{type:t="",text:a=""}=e,{activityId:c}=this.data.activity;s.logger&&s.logger.log(Object(i.a)({et:"click",en:"点击"+a+"按钮",params:{act_id:c,act_type:"1006"}},{FETCH_NEW:{ei:"click_carveup",en:"参与点击"},FETCH_OLD:{ei:"click_help",en:"立即瓜分点击"},SHARE:{ei:"click_invite",en:"邀请好友点击"}}[t]))},updateUser(e){var{userInfo:t={}}=e;this.SET_NICK_NAME(t.nickName)},fetchNewPackage(){this.FETCH_PACKAGE(1)},joinOldPackage(){this.FETCH_PACKAGE(0)},useCoupon(){var{activity:e={},queryOptions:t={}}=this.data;Object(r.e)(e,t)},initCountDown(e){new o.a(e,{onChange:(e,t)=>{var{day:a,hour:i,minute:c,second:n}=t,r=+a?a+"天 ":"",o=+i>10?Number(i):"0"+Number(i);this.setYZData({countDown:""+r+o+":"+c+":"+n})},onEnd:()=>{setTimeout(()=>{wx.startPullDownRefresh()},1e3)}})}})})}})); 
 			}); 	require("packages/ump/carve-coupon/components/activity-card/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/activity-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/activity-pop/index.js';	define("packages/ump/carve-coupon/components/activity-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GPTc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{GPTc:function(e,t,o){o.r(t);var c=o("Fcif"),i=o("u8kV"),a=o("svh/"),s=o("UT5u"),n=o("GFa9");Object(i.b)({options:{multipleSlots:!0},mapData:Object(c.a)({},Object(a.h)(["activity","otherHordeId","kdtId","showPop","ownerNickName","queryOptions"]),Object(a.f)(["joinPopInfo","remainNum"])),data:{show:!1,successPopIcon:"https://b.yzcdn.cn/public_files/fcb296d410297415735e09e7f8bcf01c.png",failPopIcon:"https://b.yzcdn.cn/public_files/de09db40195e509b7a4e63c7f0876e07.png"},methods:Object(c.a)({},Object(a.e)(["OPEN_PACKAGE"]),Object(a.g)(["SET_POP_VISIBLE","SET_SHARE_VISIBLE"]),{handleClick(){var{btnType:e}=this.data.joinPopInfo,t={LIMIT:"useCoupon",JOINED:"toSelfCoupon",FETCH:"OPEN_PACKAGE"}[e];t&&this[t](!0),this.SET_POP_VISIBLE()},useCoupon(){var{activity:e={},queryOptions:t={}}=this.data;Object(s.e)(e,t)},toSelfCoupon(){var{activityId:e}=this.data.activity,t="/packages/ump/carve-coupon/index?activityId="+e+"&hordeId="+this.data.otherHordeId;n.a.navigate({url:t})}})})}})); 
 			}); 	require("packages/ump/carve-coupon/components/activity-pop/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/avatar-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/avatar-list/index.js';	define("packages/ump/carve-coupon/components/avatar-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wW7c",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{wW7c:function(r,e,a){a.r(e);var t=a("Fcif"),c=a("u8kV"),i=a("svh/");Object(c.b)({mapData:Object(t.a)({},Object(i.f)(["avatarList","activityCardInfo"]))})}})); 
 			}); 	require("packages/ump/carve-coupon/components/avatar-list/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/goods-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/goods-item/index.js';	define("packages/ump/carve-coupon/components/goods-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vbx1",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{vbx1:function(e,r,t){t.r(r);var s=t("Fcif"),a=t("u8kV"),u=t("svh/");Object(a.b)({mapData:Object(s.a)({},Object(u.f)(["avatarList"])),properties:{goods:{type:Object,value:{}},goodsIndex:{type:Number,value:0}}})}})); 
 			}); 	require("packages/ump/carve-coupon/components/goods-item/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/goods-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/goods-list/index.js';	define("packages/ump/carve-coupon/components/goods-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HLc5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HLc5:function(e,r,s){s.r(r);var c=s("Fcif"),t=s("u8kV"),i=s("svh/");Object(t.b)({mapData:Object(c.a)({},Object(i.h)(["goodsList"]))})}})); 
 			}); 	require("packages/ump/carve-coupon/components/goods-list/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/header/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/header/index.js';	define("packages/ump/carve-coupon/components/header/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xvUS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{xvUS:function(e,s,t){t.r(s);var r=t("Fcif"),i=t("u8kV"),a=t("svh/");Object(i.b)({mapData:Object(r.a)({},Object(a.h)(["rules"]),Object(a.f)(["shopConcat"])),data:{rulesVisible:!1},methods:{toggleRules(){this.setYZData({rulesVisible:!this.data.rulesVisible})}}})}})); 
 			}); 	require("packages/ump/carve-coupon/components/header/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/join-carousel/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/join-carousel/index.js';	define("packages/ump/carve-coupon/components/join-carousel/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("L+88",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"L+88":function(e,t,i){i.r(t);var s=i("Fcif"),a=i("u8kV"),r=i("svh/");Object(a.b)({data:{tradeRecords:[],topBarHeight:0},computed:Object(s.a)({},Object(r.h)(["activityUser"])),watch:{activityUser(e){this.startAnimation(e)}},methods:{async startAnimation(e){void 0===e&&(e=[]);var{length:t}=e;if(t){var i=(t,s,a)=>{var r=t===s-1?0:t+1,o=e.map(e=>(e.showEnter=!1,e.showLeave=!1,e));this.setData({__isAnimation:!0,tradeRecords:o},()=>{this.move(o,t,a,()=>{i(r,s)})})};i(0,t,!0)}},async move(e,t,i,s){var a=i?1e3:2e3;await this.timeoutPromise(this.moveIn.bind(this,{tradeRecords:e,index:t}),a),await this.timeoutPromise(this.moveOut.bind(this,{tradeRecords:e,index:t}),2e3),await this.timeoutPromise(s,300)},timeoutPromise:(e,t)=>new Promise(i=>{setTimeout(()=>{e(),i()},t)}),moveIn(e){var{tradeRecords:t,index:i}=e,s=t[i];s.showEnter=!0,s.showLeave=!1,this.setData({__isAnimation:!0,["tradeRecords["+i+"]"]:s})},moveOut(e){var{tradeRecords:t,index:i}=e,s=t[i];s.showEnter=!1,s.showLeave=!0,this.setData({__isAnimation:!0,["tradeRecords["+i+"]"]:s})}}})}})); 
 			}); 	require("packages/ump/carve-coupon/components/join-carousel/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/components/user-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/components/user-list/index.js';	define("packages/ump/carve-coupon/components/user-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9JDq",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"9JDq":function(e,r,t){t.r(r);var i=t("Fcif"),c=t("u8kV"),s=t("svh/");Object(c.b)({mapData:Object(i.a)({},Object(s.h)(["activity","currentJoinedList"]))})}})); 
 			}); 	require("packages/ump/carve-coupon/components/user-list/index.js");
 		__wxRoute = 'packages/ump/collect-gift/home/components/uploader/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/collect-gift/home/components/uploader/index.js';	define("packages/ump/collect-gift/home/components/uploader/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rjHH",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"1Ch5":function(e,t,a){var s=a("qeyP");t.a=s.a},QoyE:function(e,t,a){a.d(t,"b",function(){return r}),a.d(t,"a",function(){return i});var s=a("fZnw"),o=getApp(),r=["showModal","showToast","openSetting","getSystemInfo","getSetting","getImageInfo","downloadFile","chooseImage","saveImageToPhotosAlbum","canvasToTempFilePath"].reduce((e,t)=>(e[t]=Object(s.c)(wx[t]),e),{}),i=Object(s.c)(o.carmen)},qeyP:function(e,t,a){var s=a("jA1y"),o=a("+fxQ");function r(){}t.a=function(e){var t=e.file,a=e.success||r,i=e.fail||r,l=e.progress||r;!function(e){var t=e.success||r,a=e.fail||r;Object(s.c)({path:"/wscshop/token/upload-image.json",success:e=>{t(e.token)},fail:e=>{a(e)}})}({success(e){Object(o.b)("uploadUp").then(s=>{var o=wx.uploadFile({url:s,filePath:t,name:"file",formData:{token:e,"x:skip_save":1},success:e=>{try{e=JSON.parse(e.data)}catch(e){i({type:"yz:uploadFile",code:-99999,msg:"JSON解析错误"})}0==+e.code?a(e.data):i({type:"yz:uploadFile",code:e.code,msg:e.msg})},fail:e=>{i({type:"wx:uploadFile",code:-99999,msg:e.errMsg})}});l!==r&&o.onProgressUpdate(l)})},fail(e){i(e)}})}},rjHH:function(e,t,a){a.r(t);var s=a("rqVN"),o=a("AqvM"),r=a("hHpg"),i=a("WDeX");Object(s.b)({options:{multipleSlots:!0},properties:{size:{type:String,observer(e){this.setYZData({iconSize:.65*Number(e)})}},chooseImageOptions:{type:Object,value:{count:1,sizeType:["compressed"],sourceType:["album"]}}},externalClasses:["container-class","icon-class","uploaded-image-class"],data:{iconSize:null,upLoadController:{status:{isUploading:!1,isUploaded:!1},uploadedImgUrl:null}},methods:{eventHandler(e){var{currentTarget:{dataset:{event:t}}}=e;switch(t){case"chooseImage":var a=e=>{this.data.upLoadController.status.isUploading=e,this.setYZData({"upLoadController.status.isUploading":e})};if(!0===(()=>this.data.upLoadController.status.isUploading)())return;a(!0);var s=null;return void Object(i.a)(this.data.chooseImageOptions).then(e=>(s=e,r.a.loading("上传图片中"),Object(i.b)({file:e}))).then(...Object(o.a)(()=>{a(!1),r.a.clear()})).then(e=>{this.setYZData({"upLoadController.status.isUploaded":!0,"upLoadController.uploadedImgUrl":s}),this.triggerEvent("uploadFileSuccess",e)},e=>{this.triggerEvent("uploadFileFailure",e)});}}}})}})); 
 			}); 	require("packages/ump/collect-gift/home/components/uploader/index.js");
 		__wxRoute = 'packages/ump/common/components/icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/common/components/icon/index.js';	define("packages/ump/common/components/icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wJ3l",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{wJ3l:function(e,r,s){s.r(r);var t=s("u8kV");Object(t.c)({externalClasses:["custom-class"],properties:{name:{type:String,value:""}}})}})); 
 			}); 	require("packages/ump/common/components/icon/index.js");
 		__wxRoute = 'packages/ump/common/components/subscribe-message/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/common/components/subscribe-message/index.js';	define("packages/ump/common/components/subscribe-message/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Vxcu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Vxcu:function(e,s,t){t.r(s);var i=t("u8kV"),r=t("8B9M"),a=Object(r.a)();Object(i.c)({externalClasses:["btn-class"],properties:{isAuthorize:Boolean,subscribeScene:{type:String,observer(e){e&&this.getTemplateIds()}},scene:String},methods:{handleBtnClick(){this.data.subscribeScene?this.tmplIds?this.handleSubscribeMessage():this.getTemplateIds().then(()=>{this.handleSubscribeMessage()}).catch(()=>{this.triggerEvent("next",!0)}):this.triggerEvent("next",!0)},getTemplateIds(){var e=this,{subscribeScene:s}=this.data;return a.request({path:"/wscump/common/get-template.json",data:{scene:s}}).then(function(s){void 0===s&&(s={}),e.tmplIds=s.templateIdList||[]})},handleSubscribeMessage(){var e=this;wx.requestSubscribeMessage&&this.tmplIds&&this.tmplIds.length?wx.requestSubscribeMessage({tmplIds:this.tmplIds,success(){e.subscribeCallback()},fail(e){},complete(){e.triggerEvent("next",!0)}}):this.triggerEvent("next",!0)},subscribeCallback(){var{subscribeScene:e}=this.data;a.request({path:"/wscump/common/subscription-callback.json",data:{scene:e,templateIdList:this.tmplIds}})}}})}})); 
 			}); 	require("packages/ump/common/components/subscribe-message/index.js");
 		__wxRoute = 'packages/ump/common/components/theme-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/common/components/theme-view/index.js';	define("packages/ump/common/components/theme-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}})); 
 			}); 	require("packages/ump/common/components/theme-view/index.js");
 		__wxRoute = 'packages/ump/common/products-featured/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/common/products-featured/index.js';	define("packages/ump/common/products-featured/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("888H",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"888H":function(r,e,s){s.r(e);var i=s("rqVN");Object(i.b)({properties:{goodsList:Array}})}})); 
 			}); 	require("packages/ump/common/products-featured/index.js");
 		__wxRoute = 'packages/ump/common/rewards-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/common/rewards-list/index.js';	define("packages/ump/common/rewards-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WHmz",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{WHmz:function(e,a,t){t.r(a);var s=t("rqVN"),c=t("GFa9"),r=t("QKcl"),i={point:"https://img01.yzcdn.cn/public_files/2019/05/09/3ebe0cd168f36949ec6812dbf1572c3f.png",coupon:"https://img01.yzcdn.cn/public_files/2019/05/09/e3ba414159a966e9c28daebad02911c8.png",present:"https://img01.yzcdn.cn/public_files/2019/05/09/bbab3cab78bb467b4a11fec6f643aa6a.png"},n={point:"查看",coupon:"去使用",present:"去领取"},o={point:"/packages/user/integral/index",present:"/packages/ump/presents/index"};Object(s.b)({properties:{rewardData:{type:Array,value:[]},isMultiOnlineShop:{type:Boolean,value:!1}},data:{rewardList:[]},externalClasses:["custom-class"],attached(){var{rewardData:e}=this.data,a=e.map(e=>{var{type:a,descKey:t,descValue:s,customClass:c,couponId:r}=e;return{icon:i[a],desc:t+":"+s,actionDesc:n[a],customClass:c,type:a,couponId:r}});this.setYZData({rewardList:a})},methods:{handleRewardActionClick(e){var{currentTarget:a}=e,{actionType:t,couponId:s}=a.dataset,{isMultiOnlineShop:i}=this.data,n="";if("coupon"===t){if(i)return void c.a.navigate({url:"/packages/user/coupon/list/index"});Object(r.a)({couponId:s,groupType:"card"}).then(e=>{var{isSwitchTab:a=!0,url:t="/packages/home/dashboard/index"}=e||{};a?c.a.switchTab({url:t}):c.a.navigate({url:t})}).catch(e=>{var{msg:a}=e;wx.showToast({title:a,icon:"none"})})}else n=o[t];c.a.navigate({url:n})}}})}})); 
 			}); 	require("packages/ump/common/rewards-list/index.js");
 		__wxRoute = 'packages/ump/components/account/simple-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/account/simple-popup/index.js';	define("packages/ump/components/account/simple-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("Q2xU",{Q2xU:function(t,e){Component({properties:{show:{type:Boolean,default:!1},customPopupStyle:{type:String,default:""},customOverlayStyle:{type:String,default:""},customContainerStyle:{type:String,default:""}},data:{containerClass:"popup-visible-false",contentClass:"content-visible-false"},observers:{show(t){if(t)return this.setData({containerClass:"popup-visible-true"}),setTimeout(()=>{this.setData({contentClass:"content-visible-true"})},20);this.setData({contentClass:"content-visible-false"})}},methods:{handleClose(){this.triggerEvent("close")},handleOverlayTransionEnd(){this.properties.show||this.setData({containerClass:"popup-visible-false"})}}})}}); 
 			}); 	require("packages/ump/components/account/simple-popup/index.js");
 		__wxRoute = 'packages/ump/components/animate-number/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/animate-number/index.js';	define("packages/ump/components/animate-number/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bnpL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{bnpL:function(t,e,a){a.r(e);var r=a("rqVN");Object(r.b)({properties:{value:{type:Number,observer(t){this.run(t)}},max:{type:Number,value:100,observer(){this.setRange()}},min:{type:Number,value:0,observer(){this.setRange()}},config:{type:Object,value:{},observer(){this.renderStyle()}}},data:{columns:[],keys:[],_options:JSON.parse(JSON.stringify({during:1.5,height:40,cellWidth:24,ease:"cubic-bezier(0.5, 1, 0.89, 1)",color:"#FF5837",columnStyle:""})),maxData:0,minData:0,length:0},created(){this.setRange(),this.renderStyle()},methods:{setRange(){var{max:t,min:e}=this.properties;t*=100,e*=100,e=Math.max(parseInt(e,10),0),t=Math.max(parseInt(t,10),e);var a=this.initColumn(t);this.setData({columns:a,maxData:t,minData:e}),this.properties.value&&this.run(this.properties.value)},initColumn(t){for(var e=String(t).padStart(3,"0").length,a=[],r=["0","0","1","2","3","4","5","6","7","8","9"],s=r.map(t=>t+"."),i=0;i<e;i++){var n=2===i?s:r;i?a.unshift(n):a.unshift(n.slice(1))}return a},run(t){var{maxData:e,minData:a}=this.data,r=parseInt(100*t,10),s=(r=Math.min(e,Math.max(a,r))).toString().split(""),i=this.data.columns.length,n=[];for(this.setYZData({length:s.length});s.length;){var h=s.pop();n.length?n.unshift(parseInt(h,10)+1):n.unshift(parseInt(h,10))}for(;n.length<i;)n.unshift(0);this.setYZData({keys:n})},renderStyle(){var{config:t={},_options:e}=this.data,a={};Object.keys(e).forEach(r=>{a[r]=t[r]||e[r]}),this.setYZData({_options:a})}}})}})); 
 			}); 	require("packages/ump/components/animate-number/index.js");
 		__wxRoute = 'packages/ump/components/empty/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/empty/index.js';	define("packages/ump/components/empty/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2hnD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"2hnD":function(r,e,i){i.r(e);var t=i("rqVN");Object(t.b)({properties:{text:String,image:String}})}})); 
 			}); 	require("packages/ump/components/empty/index.js");
 		__wxRoute = 'packages/ump/components/follow-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/follow-popup/index.js';	define("packages/ump/components/follow-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UJZ5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UJZ5:function(e,t,a){a.r(t);var o=a("Fcif"),s=a("GFa9"),i=a("rqVN"),r=a("2wjL"),n=a("8B9M"),l=Object(n.a)(),c=a("dWkE"),h=Object(n.a)(),p=1,d=2,g=3,u=4,w=9,m=0,v=1;Object(i.b)({properties:{show:{type:Boolean,value:!1,observer:"handleShowPopup"},title:{type:String,value:""},subTitle:{type:String,value:"还能了解最新优惠信息"},btnText:{type:String,value:""},extraData:{type:Object,value:{}},zIndex:{type:Number,value:100}},data:{showPop:!1,messagePath:"",messageImg:"https://img01.yzcdn.cn/weapp/wsc/UJ60enB.png",newRiseFollower:!1,webViewUrl:""},methods:{onContactBack:s.a.contactBack,handleShowPopup(e){if(e){var t,{extraData:a}=this.data;(t=Object(o.a)({},a,{feature:JSON.stringify(a.feature)}),l.request({path:"/wscump/common/get-fans-article.json",data:t})).then(e=>{null!=e&&e.value?(h.logger&&h.logger.log({et:"display",ei:"enterpage",en:"浏览页面",params:{component:"zhangfen",biz_type:this.getBizType()}}),this.setYZData({newRiseFollower:!0,webViewUrl:e.value,showPop:!0})):this.handleCustomServiceMessage()}).catch(()=>{this.handleCustomServiceMessage()})}else this.setYZData({showPop:!1})},togglePopup(){this.handleReport(1),this.triggerEvent("close")},getBizType(){var{bizCode:e,bizSubCode:t}=this.data.extraData;return e===g?"benefit":e===p&&t===m?"bargain":e===p&&t===v?"helpcut":e===d?"wheel":e===u?"lottery":e===w?"luckyDrawGroup":void 0},onClick(){this.handleReport(2),this.data.newRiseFollower&&(h.logger&&h.logger.log({et:"click",ei:"click",en:"成为粉丝按钮点击",params:{component:"zhangfen",biz_type:this.getBizType(this.data.extraData)}}),Object(c.a)(this.data.webViewUrl))},handleReport(e){var t,{extraData:a}=this.data;t=Object(o.a)({},a,{followWay:e}),l.request({path:"/wscump/common/follow-report.json",method:"POST",data:t})},handleCustomServiceMessage(){var e,{extraData:t}=this.data;this.qrcode?this.getMessagePath():(e=Object(o.a)({},t,{feature:JSON.stringify(t.feature)}),l.request({path:"/wscump/common/qr-code.json",data:e})).then(e=>{this.qrcode=e.value,this.getMessagePath()}).catch(()=>{this.qrcode="",wx.showToast({title:"公众号二维码获取失败，请重试",icon:"none"})})},getMessagePath(){var e=r.a.add("https://h5.youzan.com/wscump/weapp-follow",{kdtId:h.getKdtId(),qrCodeUrl:encodeURIComponent(this.qrcode||"")}),t={yz_live_code_link:encodeURIComponent(e),yz_live_code_image:encodeURIComponent("https://img01.yzcdn.cn/weapp/wsc/1fxuP9X.png"),yz_live_code_desc:"关注公众号",yz_live_code_title:"关注公众号"},a=r.a.add("/pages/home/dashboard/index",t);this.setYZData({messagePath:a,showPop:!0,newRiseFollower:!1})}}})}})); 
 			}); 	require("packages/ump/components/follow-popup/index.js");
 		__wxRoute = 'packages/ump/components/goods-recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/goods-recommend/index.js';	define("packages/ump/components/goods-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("I9eG",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{I9eG:function(e,a,t){t.r(a);var r=t("rqVN"),s=t("RY8z");Object(r.b)({properties:{marginTop:{type:Boolean,value:!1},needBtn:{type:Boolean,value:!1},dataType:{type:String,value:"goods"},title:{type:String,value:"更多超值好物"},list:{type:Array,value:[],observer(e){this.getData(e)}}},data:{showList:[]},methods:{getData(e){void 0===e&&(e=[]);var a=e.slice(0,3);this.setYZData({showList:a})},goodsClick(e){var{index:a=0}=e.currentTarget.dataset,t=this.data.list[a],{alias:r}=t;s.a.navigate({url:"/pages/goods/detail/index?alias="+r+"&shopAutoEnter=1"})},enterShop(){s.a.switchTab({url:"/packages/home/dashboard/index"})}}})}})); 
 			}); 	require("packages/ump/components/goods-recommend/index.js");
 		__wxRoute = 'packages/ump/components/message/subscribe-message/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/message/subscribe-message/index.js';	define("packages/ump/components/message/subscribe-message/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("D0WS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{D0WS:function(e,r,u){u.r(r);var s=u("u8kV");Object(s.c)({properties:{show:{type:Boolean},zIndex:{type:Number,value:5},imgTop:{type:String,value:"18%"}}})}})); 
 			}); 	require("packages/ump/components/message/subscribe-message/index.js");
 		__wxRoute = 'packages/ump/components/subscribe-fail-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/subscribe-fail-popup/index.js';	define("packages/ump/components/subscribe-fail-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("H6K7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{H6K7:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{show:{type:Boolean,value:!1},openImageSrc:{type:String,value:"https://img01.yzcdn.cn/public_files/2019/12/23/7b987495fc6bbd066262153577881592.png"}},methods:{onClose(){this.triggerEvent("close")}}})}})); 
 			}); 	require("packages/ump/components/subscribe-fail-popup/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/actions/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/actions/button/index.js';	define("packages/ump/components/ump/coupon/actions/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vvO2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,t){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},vvO2:function(e,o,t){t.r(o);var r=t("u8kV"),l=Behavior({properties:{btnType:{type:String,value:"normal",observer(){this.init&&this.init()}},btnText:{type:String,value:""},icon:{type:String,optionalTypes:[Boolean],value:"arrow"}}}),b=t("6SZ0"),a=t("z0hh"),i=[l,b.a,a.a];Object(r.c)({behaviors:i,options:{multipleSlots:!0},data:{btnBoxCls:"",hasIcon:!0},methods:{handleClickBtn(e){var{disabled:o,unavailable:t}=this.data;o||t||this.triggerEvent("click-btn",e)},disabledObserver(){this.init()},init(){var{btnType:e,disabled:o,unavailable:t,icon:r}=this.data,l={"coupon-button__box":!0,"coupon-button__flat":"flat"===e,"coupon-button__disabled":o,"coupon-button__unavailable":t};this.setYZData({hasIcon:!1!==r,btnBoxCls:Object.keys(l).filter(e=>l[e]).join(" ")})}}})},z0hh:function(e,o,t){var r={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=r[e]||{},{mainColor:t,borderColor:l,bgColor:b}=o,a="",i="",n="",s="";t&&l&&b&&(a="color: "+t+";",i="background-color: "+t+";",n="border: 1px solid "+l+";",s="background-color: "+b+";"),this.setYZData({themeConfig:o,themeMainStyle:a,themeBorderStyle:n,themeBgStyle:s,themeMainBgStyle:i}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/actions/button/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/actions/checkbox/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/actions/checkbox/index.js';	define("packages/ump/components/ump/coupon/actions/checkbox/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wcJ/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},"wcJ/":function(e,o,r){r.r(o);var l=r("u8kV"),t=Behavior({properties:{value:{type:Boolean,value:!1}}}),b=r("6SZ0"),a=r("z0hh"),s=[t,b.a,a.a];Object(l.c)({behaviors:s,externalClasses:["custom-class"],options:{multipleSlots:!0},data:{themeConfig:{}},methods:{handleChange(e){this.triggerEvent("change",e)}}})},z0hh:function(e,o,r){var l={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=l[e]||{},{mainColor:r,borderColor:t,bgColor:b}=o,a="",s="",c="",i="";r&&t&&b&&(a="color: "+r+";",s="background-color: "+r+";",c="border: 1px solid "+t+";",i="background-color: "+b+";"),this.setYZData({themeConfig:o,themeMainStyle:a,themeBorderStyle:c,themeBgStyle:i,themeMainBgStyle:s}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/actions/checkbox/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/actions/stamp/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/actions/stamp/index.js';	define("packages/ump/components/ump/coupon/actions/stamp/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3Hlo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3Hlo":function(e,t,o){o.r(t);var r=o("u8kV"),l=[Behavior({properties:{visible:{type:Boolean,value:!1,observer(){this.init&&this.init()}},position:{type:String,value:"bottomRight",observer(){this.init&&this.init()}},url:{type:String,observer(e){this.setDefaultUrl&&this.setDefaultUrl(e)}},width:{type:String,value:"44px"},height:{type:String,value:"44px"}}}),o("z0hh").a];Object(r.c)({behaviors:l,data:{defaultUrl:"https://img01.yzcdn.cn/public_files/8f1af7ae720f0aa1634d4fd6f93f7cd6.png",cls:"",style:""},methods:{init(){var{position:e,width:t,height:o}=this.data,r=["coupon-stamp","coupon-stamp__pos-"+e];this.setYZData({cls:r.join(" "),style:"width: "+t+"; height: "+o})},themeClassChange(){var{url:e}=this.data;this.setDefaultUrl(e)},setDefaultUrl(e){var{defaultUrl:t,themeConfig:o}=this.data;this.setYZData({defaultUrl:e||o.stamp||t})}}})},z0hh:function(e,t,o){var r={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};t.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var t=r[e]||{},{mainColor:o,borderColor:l,bgColor:i}=t,a="",s="",b="",c="";o&&l&&i&&(a="color: "+o+";",s="background-color: "+o+";",b="border: 1px solid "+l+";",c="background-color: "+i+";"),this.setYZData({themeConfig:t,themeMainStyle:a,themeBorderStyle:b,themeBgStyle:c,themeMainBgStyle:s}),this.themeClassChange&&this.themeClassChange(t)}}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/actions/stamp/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/actions/status/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/actions/status/index.js';	define("packages/ump/components/ump/coupon/actions/status/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qx8O",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{qx8O:function(t,e,s){s.r(e);var r=s("u8kV"),o=[Behavior({properties:{status:{type:Number},color:{type:String},statusText:{type:String}}})],a={1:{text:"有效的",color:"#969799"},2:{text:"已使用",color:"#969799"},3:{text:"已过期",color:"#969799"},4:{text:"无效的",color:"#969799"},5:{text:"已锁定",color:"#969799"},6:{text:"已转赠",color:"#969799"}};Object(r.c)({behaviors:o,externalClasses:["custom-class"],options:{multipleSlots:!0},ready(){this.computedData()},data:{style:"",statusData:{}},methods:{computedData(){var{color:t,status:e,statusText:s}=this.data,r=a[e]||{};1===e&&(r={}),s&&(r={text:s});var o=t||r.color;this.setYZData({statusData:r,style:"color: "+o+";"})}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/actions/status/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/content/content-body/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/content/content-body/index.js';	define("packages/ump/components/ump/coupon/content/content-body/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oBkl",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,a,s){a.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Lv7G:function(e,a,s){a.a=Behavior({properties:{content:{type:String,value:"extra"},extra:{type:String,value:""}}})},oBkl:function(e,a,s){s.r(a);var r=s("u8kV"),i=s("Lv7G"),t=s("6SZ0"),l=[i.a,t.a];Object(r.c)({behaviors:l,data:{disabledClass:"",unavailableClass:""},methods:{disabledObserver(){var{disabled:e,unavailable:a}=this.data;this.setYZData({disabledClass:e?"coupon-contentbody__disabled":"",unavailableClass:a?"coupon-contentbody__unavailable":""})}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/content/content-body/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/content/content-box/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/content/content-box/index.js';	define("packages/ump/components/ump/coupon/content/content-box/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nDx+",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,a,t){a.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Lv7G:function(e,a,t){a.a=Behavior({properties:{content:{type:String,value:"extra"},extra:{type:String,value:""}}})},S0En:function(e,a,t){a.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},"nDx+":function(e,a,t){t.r(a);var i=t("u8kV"),s=t("Lv7G"),r=t("S0En"),l=t("6SZ0"),o=[s.a,r.a,l.a];Object(i.c)({behaviors:o,options:{multipleSlots:!0},properties:{},data:{disabledClass:"",unavailableClass:""},methods:{disabledObserver(){var{disabled:e,unavailable:a}=this.data;this.setYZData({disabledClass:e?"coupon-contentbox__disabled":"",unavailableClass:a?"coupon-contentbox__unavailable":""})}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/content/content-box/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/coupon-box/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/coupon-box/index.js';	define("packages/ump/components/ump/coupon/coupon-box/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Dmh1",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(o,e,l){e.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Dmh1:function(o,e,l){l.r(e);var s=l("u8kV"),r=l("6SZ0"),a=l("z0hh"),t=[r.a,a.a];Object(s.c)({behaviors:t,externalClasses:["custom-class","custom-action-class"],options:{multipleSlots:!0},properties:{displayType:{type:String,value:"card",observer:"computedClass"},noBoxshadow:{type:Boolean,observer:"computedClass"},collapse:{type:Number,default:0,observer(){this.computedClass(),this.computedCollapseCls()}}},data:{boxCls:"",collapseCls:"",showCollapse:!1},methods:{disabledObserver(){this.computedClass()},computedClass(){var{displayType:o,noBoxshadow:e,collapse:l,disabled:s,unavailable:r}=this.data,a="flat"===o,t={"coupon-box__box":!0,"coupon-box__flat":a,"coupon-box__card":!a,"coupon-box__disabled":s,"coupon-box__unavailable":r,"coupon-box__no-boxshadow":e,"coupon-box__show-collapse":l>1};this.setYZData({boxCls:Object.keys(t).filter(o=>t[o]).join(" ")})},computedCollapseCls(){var{collapse:o}=this.data,e=o>1,l={"coupon-box__collapse":!0,["coupon-box__collapse-"+Math.min(o||0,3)]:e};this.setYZData({showCollapse:e,collapseCls:Object.keys(l).filter(o=>l[o]).join(" ")})}}})},z0hh:function(o,e,l){var s={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};e.a=Behavior({properties:{themeClass:{type:String,value:"",observer(o){var e=s[o]||{},{mainColor:l,borderColor:r,bgColor:a}=e,t="",b="",c="",p="";l&&r&&a&&(t="color: "+l+";",b="background-color: "+l+";",c="border: 1px solid "+r+";",p="background-color: "+a+";"),this.setYZData({themeConfig:e,themeMainStyle:t,themeBorderStyle:c,themeBgStyle:p,themeMainBgStyle:b}),this.themeClassChange&&this.themeClassChange(e)}}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/coupon-box/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/description/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/description/index.js';	define("packages/ump/components/ump/coupon/description/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cAuh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,t,i){t.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},S0En:function(e,t,i){t.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},cAuh:function(e,t,i){i.r(t);var a=i("Fcif"),s=i("u8kV"),r=i("S0En"),n=i("6SZ0"),o=i("03az"),d=[r.a,n.a];Object(s.c)({behaviors:d,externalClasses:["custom-class"],options:{multipleSlots:!0},data:{computedDescription:[],time:0,timeDate:{},showTimeData:!1,valueStyle:"",disabledClass:"",unavailableClass:""},ready(){this.initData(),setTimeout(()=>{this.computedFontSize().then(e=>{this.setYZData({valueStyle:"font-size: "+e+";"})})})},methods:{async computedFontSize(){var{isAuthFontSize:e,description:t}=this.data;if(!e||!t)return"12px";var i=(await this.getBoundingClientRectWidth(".coupon-description"))/(await this.getBoundingClientRectWidth(".coupon-description-copy"));if(i>1)return"12px";var a=Math.trunc(12*i);return Math.max(a,10)+"px"},getBoundingClientRectWidth(e){return new Promise(t=>{wx.createSelectorQuery().in(this).select(e).boundingClientRect(function(e){void 0===e&&(e={}),t(e.width||0)}).exec()})},disabledObserver(){var{disabled:e,unavailable:t}=this.data;this.setYZData({disabledClass:e?"coupon-description__disabled":"",unavailableClass:t?"coupon-description__unavailable":""})},handleCountDownChange(e){var{detail:t={}}=e;this.setYZData({showTimeData:!0,timeDate:Object(a.a)({},t)},{immediate:!0})},initData(){this.setYZData({time:this.computedTime(),computedDescription:this.formatDescription()})},formatDescription(){var{description:e,validStartTime:t,validEndTime:i}=this.data;if(e)return e.split("-");if(t&&i&&i-t>1728e5)return[Object(o.b)(Object(o.d)(t),"yyyy.MM.dd")+" "," "+Object(o.b)(Object(o.d)(i),"yyyy.MM.dd")];return""},computedTime(){var{validEndTime:e}=this.data,t=0;if(e){var i=e-+new Date;t=Math.max(0,i)}return t}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/description/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/discount-info/discount-body/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/discount-info/discount-body/index.js';	define("packages/ump/components/ump/coupon/discount-info/discount-body/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("w/VS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,t,o){t.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},rHha:function(e,t,o){t.a=Behavior({properties:{value:{type:Number,optionalTypes:[String]},prefix:{type:String,value:""},unit:{type:String,value:"元"},autoWidth:{type:Boolean,value:!0},maxWidth:{type:Number,value:112},autoFormatValue:{type:Boolean,value:!1}}})},"w/VS":function(e,t,o){o.r(t);var a=o("u8kV"),r=o("rHha"),i=o("6SZ0"),l=o("z0hh"),n=[r.a,i.a,l.a];Object(a.c)({behaviors:n,options:{multipleSlots:!0},data:{valueStyle:"",disabledClass:"",unavailableClass:"",money:{}},ready(){this.setYZData({money:this.computedMoney()},{immediate:!0}),setTimeout(()=>{this.computedFontSize().then(e=>{this.setYZData({valueStyle:"font-size: "+e+";"})})})},methods:{computedMoney(){var{autoFormatValue:e,value:t,unit:o}=this.data;return e?function(e){return void 0===e&&(e=0),e/100>=1e4?{value:(e=Math.floor(e/100))/1e4,unit:"万元"}:{value:e/100,unit:"元"}}(t):{value:t,unit:o}},disabledObserver(){var{disabled:e,unavailable:t}=this.data;this.setYZData({disabledClass:e?"coupon-discountbody__disabled":"",unavailableClass:t?"coupon-discountbody__unavailable":""})},async computedFontSize(){var{maxWidth:e}=this.data;e-=24;var t=await this.getBoundingClientRectWidth(".coupon-discountbody"),o=(await this.getBoundingClientRectWidth(".coupon-discountbody__prefix"))+(await this.getBoundingClientRectWidth(".coupon-discountbody__unit")),a=(e-o)/(t-o);if(a>1)return"29px";var r=Math.trunc(29*a);return Math.max(r,12)+"px"},getBoundingClientRectWidth(e){return new Promise(t=>{wx.createSelectorQuery().in(this).select(e).boundingClientRect(function(e){void 0===e&&(e={}),t(e.width||0)}).exec()})}}})},z0hh:function(e,t,o){var a={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};t.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var t=a[e]||{},{mainColor:o,borderColor:r,bgColor:i}=t,l="",n="",s="",d="";o&&r&&i&&(l="color: "+o+";",n="background-color: "+o+";",s="border: 1px solid "+r+";",d="background-color: "+i+";"),this.setYZData({themeConfig:t,themeMainStyle:l,themeBorderStyle:s,themeBgStyle:d,themeMainBgStyle:n}),this.themeClassChange&&this.themeClassChange(t)}}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/discount-info/discount-body/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/discount-info/discount-box/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/discount-info/discount-box/index.js';	define("packages/ump/components/ump/coupon/discount-info/discount-box/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AQUn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},AQUn:function(e,o,r){r.r(o);var t=r("u8kV"),l=r("rHha"),a=r("S0En"),i=r("6SZ0"),b=r("z0hh"),n=[l.a,a.a,i.a,b.a];Object(t.c)({behaviors:n,options:{multipleSlots:!0},properties:{},data:{},methods:{}})},S0En:function(e,o,r){o.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},rHha:function(e,o,r){o.a=Behavior({properties:{value:{type:Number,optionalTypes:[String]},prefix:{type:String,value:""},unit:{type:String,value:"元"},autoWidth:{type:Boolean,value:!0},maxWidth:{type:Number,value:112},autoFormatValue:{type:Boolean,value:!1}}})},z0hh:function(e,o,r){var t={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=t[e]||{},{mainColor:r,borderColor:l,bgColor:a}=o,i="",b="",n="",s="";r&&l&&a&&(i="color: "+r+";",b="background-color: "+r+";",n="border: 1px solid "+l+";",s="background-color: "+a+";"),this.setYZData({themeConfig:o,themeMainStyle:i,themeBorderStyle:n,themeBgStyle:s,themeMainBgStyle:b}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/discount-info/discount-box/index.js");
 		__wxRoute = 'packages/ump/components/ump/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/coupon/index.js';	define("packages/ump/components/ump/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QgfV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},QgfV:function(e,o,r){r.r(o);var t=r("u8kV"),l=r("6SZ0"),a=r("z0hh"),b=[l.a,a.a];Object(t.c)({behaviors:b,externalClasses:["custom-coupon-box-class","custom-coupon-box-action-class"],properties:{coupon:{type:Object,value:{}},autoFormatValue:Boolean,displayType:String,collapse:Number,topLeftIcon:String,bottomRightIcon:{type:String,optionalTypes:[Boolean],observer(e){this.setYZData({showCheckIn:!!e,getBRUrl:"string"==typeof e?e:void 0})}},hideBtnWrap:Boolean,discountPrefix:String,couponNameSuffix:String,isCheckbox:{type:Boolean,value:!1},checkboxValue:{type:Boolean,value:!1},btnType:String,btnText:String,btnIcon:{type:String,optionalTypes:[Boolean],value:"arrow"}},options:{multipleSlots:!0},data:{showCheckIn:!1,getBRUrl:""},methods:{handleBtnClick(e){this.triggerEvent("click-btn",e)},handleCheckboxChange(e){this.triggerEvent("checkbox-change",e)}}})},z0hh:function(e,o,r){var t={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=t[e]||{},{mainColor:r,borderColor:l,bgColor:a}=o,b="",n="",c="",s="";r&&l&&a&&(b="color: "+r+";",n="background-color: "+r+";",c="border: 1px solid "+l+";",s="background-color: "+a+";"),this.setYZData({themeConfig:o,themeMainStyle:b,themeBorderStyle:c,themeBgStyle:s,themeMainBgStyle:n}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/ump/components/ump/coupon/index.js");
 		__wxRoute = 'packages/ump/components/ump/guide-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/components/ump/guide-button/index.js';	define("packages/ump/components/ump/guide-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("BszL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{BszL:function(e,t,i){i.r(t);var a=i("Fcif"),r=i("hHpg"),d=i("rqVN"),o=i("9Bnu"),u=i("8B9M"),l=1,s=2,g=3,p=4,n="coupon",c="goods",y="casino",v={[n]:[160700605,160700606,161201051,160700517],[c]:[],[y]:[1605406008,1605406013]},T={[l]:"开通会员",[s]:"开通会员",[g]:"获得权益卡",[p]:"获得权益卡"},h={[n]:"领券",[c]:"购买",[y]:"抽奖"},m={[l]:"注册会员",[s]:"开通会员",[g]:"免费领卡",[p]:"立即开卡"},b={[l]:"注册会员",[s]:"开通会员",[g]:"立即开卡"},f={[l]:"免费会员",[s]:"付费会员",[g]:"权益卡",[p]:"权益卡"},k=i("w2Y9"),w=i.n(k),S=i("tuFO"),j=i.n(S),G=i("GFa9"),O=e=>{var{targetType:t,guideTargetAlias:i,guideType:a,kdtId:r,redirectUrl:d}=e,o="";if(t===l){var u=j()(w.a.add("/wscuser/levelcenter/fill",{kdt_id:r,alias:i,fromScene:"complete",guideType:a,redirectUrl:d}),"h5",r);o="/pages/common/webview-page/index?src="+encodeURIComponent(u)}else t===s?o=w.a.add("/packages/shop/levelcenter/plus/index",{kdt_id:r,alias:i,guideType:a,redirectUrl:d}):t!==g&&t!==p||(o=w.a.add("/packages/card/detail/index",{alias:i,kdt_id:r,shopAutoEnter:1,guideType:a,redirectUrl:d}));G.a.navigate({url:o})},A=Object(u.a)(),I=Object(u.a)();Object(d.b)({options:{multipleSlots:!0},properties:{guideType:{type:String,value:""},requestParam:{type:Object,value:{}},beforGuide:{type:Function,value:()=>{}},kdtId:{type:String||Number,value:""},redirectUrl:{type:String,value:""},authorizeScene:{type:String,value:""},authTypeList:{type:Array,value:[]},hasPopupSlot:{type:Boolean,value:!1},customStyle:{type:String,value:""},containerStyle:{type:String,value:""}},data:{guideInfo:{targetType:l,guideTargetAlias:""},showPop:!1,popupTitle:"",confirmButtonText:"",mobile:!1},methods:{buttonClick(){var e,{beforGuide:t,requestParam:i,guideType:d}=this.properties;null==(e=t())||e.catch(async e=>{if(v[d].includes(e.code)){var{mobile:t}=await Object(o.a)();(u=Object(a.a)({guideType:d},i),A.request({data:u,method:"GET",path:"/wscump/guide-member/get-guide-info.json"})).then(e=>{var{needGuide:i,guideType:a,guideTargetAlias:o}=e;i?(I.logger&&I.logger.log({et:"view",ei:"view_"+d,en:h[d]+"引导曝光",params:{targetType:f[a]}}),this.setYZData({showPop:!0,guideInfo:{targetType:a,guideTargetAlias:o},popupTitle:T[a]+"即可"+h[d],confirmButtonText:d===n?b[a]:m[a],mobile:t})):Object(r.a)("当前身份不满足条件"),this.triggerEvent("afterGetGuide",e)}).catch(e=>{r.a.fail((null==e?void 0:e.msg)||"引导信息获取失败"),this.triggerEvent("catchGuide",e)})}var u})},onCancel(){this.setYZData({showPop:!1})},onConfirm(){var e,{guideInfo:t,mobile:i}=this.data,{beforGuide:a,guideType:r,redirectUrl:d,kdtId:o}=this.properties,{targetType:u,guideTargetAlias:l}=t,s={guideType:r,targetType:u,kdtId:o,redirectUrl:d,guideTargetAlias:l};(I.logger&&I.logger.log({et:"click",ei:"click_"+r,en:h[r]+"引导点击",params:{targetType:f[u]}}),i)?O(s):(this.setYZData({showPop:!1}),null==(e=a())||e.catch(e=>{v[r].includes(e.code)&&O(s)}))}}})}})); 
 			}); 	require("packages/ump/components/ump/guide-button/index.js");
 		__wxRoute = 'packages/ump/discount-packages/components/goods-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/discount-packages/components/goods-item/index.js';	define("packages/ump/discount-packages/components/goods-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("09K3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"09K3":function(e,a,s){s.r(a);var t=s("rqVN"),d=s("RY8z");Object(t.b)({properties:{goods:Object,isMatchPackage:Boolean,packageIndex:Number,goodsIndex:Number,themeClass:{type:String,value:"default"}},data:{showSkuBtn:!1},methods:{handleSkuBtnTap(){var{packageIndex:e,goodsIndex:a,goods:s}=this.data;s.totalStock&&this.triggerEvent("show-sku",{packageIndex:e,goodsIndex:a})},onClickThumb(){var{goods:e}=this.data;d.a.navigate({url:"/pages/goods/detail/index?alias="+e.idAlias+"&banner_id="+e.bannerId})}}})}})); 
 			}); 	require("packages/ump/discount-packages/components/goods-item/index.js");
 		__wxRoute = 'packages/ump/discount-packages/components/sku-header-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/discount-packages/components/sku-header-price/index.js';	define("packages/ump/discount-packages/components/sku-header-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qOYY",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{qOYY:function(e,r,t){t.r(r);var s=t("rqVN");Object(s.b)({properties:{extraData:{type:Object,value:{}}}})}})); 
 			}); 	require("packages/ump/discount-packages/components/sku-header-price/index.js");
 		__wxRoute = 'packages/ump/discount-packages/components/submit-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/discount-packages/components/submit-bar/index.js';	define("packages/ump/discount-packages/components/submit-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cGS+",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"cGS+":function(e,a,t){t.r(a);var r=t("Fcif"),s=t("rqVN"),i=t("xyw3"),c=t("RQUM");Object(s.b)({properties:{packagePrice:{type:Number,observer(e){this.setYZData({totalPrice:Object(i.a)(e).toYuan()})}},isMatchPackage:{type:Boolean,value:!1},isStart:{type:Boolean,value:!1},themeClass:{type:String,value:"default"},payGoodsList:{type:Array,observer(e){var{packagePrice:a,isMatchPackage:t}=this.data,s=Object(c.a)(e,t,a);this.setYZData(Object(r.a)({},s))}}},externalClasses:["submit-bar-class"],data:{totalPrice:0,savePrice:0,showSave:!0,originPrice:0},methods:{addCart(){this.triggerEvent("add-cart")},goPay(){this.data.isStart&&this.triggerEvent("go-pay")}}})}})); 
 			}); 	require("packages/ump/discount-packages/components/submit-bar/index.js");
 		__wxRoute = 'packages/ump/gift/components/gift-header/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/components/gift-header/index.js';	define("packages/ump/gift/components/gift-header/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cXXR",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{cXXR:function(r,e,s){s.r(e);var c=s("rqVN");Object(c.b)({properties:{fromShare:Boolean}})}})); 
 			}); 	require("packages/ump/gift/components/gift-header/index.js");
 		__wxRoute = 'packages/ump/gift/components/goods-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/components/goods-item/index.js';	define("packages/ump/gift/components/goods-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cCnT",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{cCnT:function(e,r,a){a.r(r);var t=a("rqVN"),i=a("RY8z");Object(t.b)({properties:{goodsItem:Object,noHairLine:Boolean},methods:{handleStepperChange(e){var{detail:r}=e;this.triggerEvent("change",r)},handleGoodsImgClick(e){var{currentTarget:r}=e,a=r.dataset.alias;i.a.navigate({url:"/pages/goods/detail/index?alias="+a+"&type=gift"})}}})}})); 
 			}); 	require("packages/ump/gift/components/goods-item/index.js");
 		__wxRoute = 'packages/ump/gift/components/order-cell-group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/components/order-cell-group/index.js';	define("packages/ump/gift/components/order-cell-group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("lxum",{lxum:function(e,t){var a="../order-cell/index";Component({relations:{[a]:{type:"child",linked(){this._updateIsLastElement(a)},linkChanged(){this._updateIsLastElement(a)},unlinked(){this._updateIsLastElement(a)}}},data:{elementUpdateTimeout:0},methods:{_updateIsLastElement(e){if(!(this.data.elementUpdateTimeout>0)){var t=setTimeout(()=>{this.setData({elementUpdateTimeout:0});var t=this.getRelationNodes(e),{titleWidth:a}=this.properties;t.length>0&&t.forEach((e,t)=>{a&&e.setTitleWidth(a),e.updateIsLastElement(0===t)})});this.setData({elementUpdateTimeout:t})}}}})}}); 
 			}); 	require("packages/ump/gift/components/order-cell-group/index.js");
 		__wxRoute = 'packages/ump/gift/components/order-cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/components/order-cell/index.js';	define("packages/ump/gift/components/order-cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dqVO",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{dqVO:function(t,e,s){s.r(e);var i=s("rqVN");Object(i.b)({relations:{"../order-cell-group/index":{type:"parent"}},properties:{mode:String,items:{type:Array,observer(){this.computeDisplayedItems()}},giftAlias:String,status:String,action:String,actionType:String},data:{isFirstCell:!0,showAllItems:!1,displayedItems:[]},attached(){this.computeDisplayedItems()},methods:{checkMoreItems(){var t=!this.data.showAllItems;this.setYZData({showAllItems:t}),t&&this.computeDisplayedItems(t)},computeDisplayedItems(t){this.data.items.length>0&&(t||this.data.showAllItems?this.setYZData({displayedItems:this.data.items}):this.setYZData({displayedItems:[this.data.items[0]]}))},doCellAction(){this.triggerEvent("cellaction",{actionType:this.data.actionType||"",alias:this.data.giftAlias||""})},doCellClick(){this.triggerEvent("celltap",{actionType:this.data.actionType||"",alias:this.data.giftAlias||""})},updateIsLastElement(t){this.setYZData({isFirstCell:t})}}})}})); 
 			}); 	require("packages/ump/gift/components/order-cell/index.js");
 		__wxRoute = 'packages/ump/gift/share/components/action-btn/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/share/components/action-btn/index.js';	define("packages/ump/gift/share/components/action-btn/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rlrW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{rlrW:function(e,t,r){r.r(t);var a=r("rqVN");Object(a.b)({properties:{presenterView:Boolean,finallyTaken:{type:Boolean,observer:"handleGiftTaken"},isPresenter:Boolean,useUp:Boolean,outDated:Boolean,gameType:Number,giftOrderNo:String,lotteryEnd:{type:Boolean,default:!1}},data:{isButtonGroup:!1},externalClasses:["btn-class"],attached(){this.observeDataChange()},methods:{handleWholeBtnTap(){var{presenterView:e,gameType:t,lotteryEnd:r}=this.data;e?2===t&&r?this.triggerEvent("jump"):this.triggerEvent("share"):this.triggerEvent("jump")},handleRepresentTap(){this.triggerEvent("represent")},handleAddressTap(){this.triggerEvent("address")},onGetUserInfo(e){var{detail:t}=e;this.triggerEvent("getuser",t)},handleGiftTaken(){this.observeDataChange()},observeDataChange(){var e=!1,{finallyTaken:t,useUp:r,outDated:a,presenterView:s,giftOrderNo:n}=this.data;s||!t&&(r||a)||t||(e=!0,n||(e=!1)),this.setYZData({isButtonGroup:e})}}})}})); 
 			}); 	require("packages/ump/gift/share/components/action-btn/index.js");
 		__wxRoute = 'packages/ump/gift/share/components/address-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/share/components/address-bar/index.js';	define("packages/ump/gift/share/components/address-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("W4zc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{W4zc:function(r,e,s){s.r(e);var c=s("rqVN");Object(c.b)({properties:{currentAddress:Object,logistics:Object}})}})); 
 			}); 	require("packages/ump/gift/share/components/address-bar/index.js");
 		__wxRoute = 'packages/ump/gift/share/components/gift-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/share/components/gift-goods/index.js';	define("packages/ump/gift/share/components/gift-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WyWD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{WyWD:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{goodsInfo:Object},methods:{handleGoodsClick(){this.triggerEvent("jump")}}})}})); 
 			}); 	require("packages/ump/gift/share/components/gift-goods/index.js");
 		__wxRoute = 'packages/ump/gift/share/components/lottery-status/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/share/components/lottery-status/index.js';	define("packages/ump/gift/share/components/lottery-status/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4Nbm",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"4Nbm":function(r,e,s){s.r(e);var t=s("rqVN");Object(t.b)({properties:{lotteryInfo:Object}})}})); 
 			}); 	require("packages/ump/gift/share/components/lottery-status/index.js");
 		__wxRoute = 'packages/ump/gift/share/components/message-input/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/share/components/message-input/index.js';	define("packages/ump/gift/share/components/message-input/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5OP/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"01ar":function(e,t,a){var s=a("aOlM");t.a=s.a},"5OP/":function(e,t,a){a.r(t);var s=a("rqVN"),i=a("01ar"),n=getApp(),d=null;Object(s.b)({properties:{presenterView:Boolean,message:String,giftId:String},data:{isEditing:!1,newMemo:""},attached(){d=Object(i.a)(e=>{this.setYZData({newMemo:e})},500),this.setYZData({newMemo:this.data.message})},methods:{handleInputUpdate(e){var{detail:t}=e;d(t.value)},handleMessageEdit(){if(this.data.presenterView){var e=!this.data.isEditing;this.setYZData({isEditing:e})}},handleMessageFinish(){if(this.data.newMemo!==this.data.message)return this.data.newMemo?void this.updateMemo().then(()=>{this.setYZData({message:this.data.newMemo}),this.handleMessageEdit()}):(this.setYZData({message:this.data.message,newMemo:this.data.message}),wx.showToast({title:"留言不能为空",icon:"none"}));this.handleMessageEdit()},updateMemo(){return new Promise(e=>{n.request({path:"wscump/gift/changegiftmemo.json",data:{giftAlias:this.data.giftId,memo:this.data.newMemo},success(t){e(t)}}).catch(e=>{wx.showToast({title:e.msg||"更新留言失败，请尝试重新编辑",icon:"none"}),this.setYZData({message:this.data.message})})})}}})}})); 
 			}); 	require("packages/ump/gift/share/components/message-input/index.js");
 		__wxRoute = 'packages/ump/gift/share/components/user-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/share/components/user-list/index.js';	define("packages/ump/gift/share/components/user-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aohi",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{aohi:function(e,r,s){s.r(r);var i=s("rqVN");Object(i.b)({properties:{gameType:Number,receiverList:Array,lotteryInfo:Object,givenNum:Number,giftNum:Number},externalClasses:["user-class"]})}})); 
 			}); 	require("packages/ump/gift/share/components/user-list/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/activity-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/activity-card/index.js';	define("packages/ump/helpcut/components/activity-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6ujW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6ujW":function(e,i,r){r.r(i);var s=r("Fcif"),t=r("u8kV"),a=r("svh/");Object(t.b)({mapData:Object(s.a)({},Object(a.h)(["goodsDetail","bargainDetail"]),Object(a.f)(["minPriceYuan","minPriceFen","sloganCopywriting","stampCopywriting","isActionSuccess"]))})}})); 
 			}); 	require("packages/ump/helpcut/components/activity-card/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/activity-coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/activity-coupon/index.js';	define("packages/ump/helpcut/components/activity-coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bfPq",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{bfPq:function(e,o,r){r.r(o);var s=r("Fcif"),t=r("u8kV"),u=r("svh/");Object(t.b)({mapData:Object(s.a)({},Object(u.h)(["showCouponPop","couponResult","userCutPrice"])),methods:Object(s.a)({},Object(u.g)(["SET_SHOW_COUPON_POP"]),{closeCouponPop(){this.SET_SHOW_COUPON_POP(!1)},useCoupon(){wx.navigateTo({url:"/packages/user/coupon/list/index?type=promocard&title=我的优惠券"})}})})}})); 
 			}); 	require("packages/ump/helpcut/components/activity-coupon/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/activity-header/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/activity-header/index.js';	define("packages/ump/helpcut/components/activity-header/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oOTX",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{oOTX:function(e,s,t){t.r(s);var i=t("Fcif"),r=t("u8kV"),a=t("svh/");Object(r.b)({mapData:Object(i.a)({},Object(a.h)(["goodsDetail"])),data:{rulesVisible:!1},methods:{toggleRules(){this.setYZData({rulesVisible:!this.data.rulesVisible})}}})}})); 
 			}); 	require("packages/ump/helpcut/components/activity-header/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/activity-records/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/activity-records/index.js';	define("packages/ump/helpcut/components/activity-records/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UKiy",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UKiy:function(e,s,a){a.r(s);var t=a("Fcif"),r=a("u8kV"),i=a("svh/");Object(r.b)({data:{isCollapse:!0},mapData:Object(t.a)({},Object(i.h)(["bargainRecords","fetchRecordFail","fetchRecordIng"])),methods:{toggleCollapse(){this.setYZData({isCollapse:!this.data.isCollapse})}}})}})); 
 			}); 	require("packages/ump/helpcut/components/activity-records/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/activity-status/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/activity-status/index.js';	define("packages/ump/helpcut/components/activity-status/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JHFX",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{JHFX:function(e,t,a){a.r(t);var i=a("Fcif"),n=a("u8kV"),s=a("Om1d"),o=a("RY8z"),r=a("2wjL"),c=a("svh/"),u=getApp();Object(n.b)({mapData:Object(i.a)({},Object(c.h)(["bargainDetail","goodsDetail"]),Object(c.f)(["isActionSuccess","bargainProgress","actionBtnGroup","actionTip","expireTime","activityStatus"])),watch:{"data.expireTime":function(e){e&&this.setCountDown(e)}},ready(){this.data.expireTime&&this.setCountDown(this.data.expireTime)},methods:Object(i.a)({},Object(c.g)(["SET_SHOW_ACTION_SHEET"]),Object(c.e)(["HANDLE_PURCHASE","HANDLE_HELP_CUT"]),{onHelpCut(e){var{detail:t={}}=e,{data:{userInfo:a={}}={}}=t;u.logger&&u.logger.log({et:"click",ei:"click_help",en:"帮好友点一刀"}),this.HANDLE_HELP_CUT(a)},handleSuccessEvent(e){var{target:{dataset:{event:t}}}=e,{alias:a}=this.data.goodsDetail||{},{umpAlias:i,activityId:n}=this.data.bargainDetail||{};switch(t){case"onInviteFriend":return u.logger&&u.logger.log({et:"click",ei:"click_join",en:"邀请好友帮砍"}),void this.SET_SHOW_ACTION_SHEET(!0);case"onPurchase":return void this.HANDLE_PURCHASE();case"onCreateNewBargain":return void wx.redirectTo({url:r.a.add("/pages/goods/detail/index?alias="+a,{umpAlias:i,activityId:n,type:"helpcut",umpType:"helpCut",alias:a})});}},handleFailEvent(e){var{target:{dataset:{navigateto:t,opentype:a}}}=e;return"switchTab"===a?o.a.switchTab({url:t}):o.a.navigate({url:t})},setCountDown(e){var t=this,a=new s.a(e-Date.now().valueOf(),{onChange:function(e,a){void 0===a&&(a={}),t.setYZData({remainTime:{hour:e.hour+24*e.day,minute:a.minute,second:e.second+"."+e.hundredMilliseconds}})},timeout:100});this.countdownInstance=a}}),detached(){this.countdownInstance&&this.countdownInstance.stop()}})},Om1d:function(e,t,a){var i=a("B9LC");t.a=i.a}})); 
 			}); 	require("packages/ump/helpcut/components/activity-status/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/bargain-rule/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/bargain-rule/index.js';	define("packages/ump/helpcut/components/bargain-rule/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("N43V",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{N43V:function(e,s,r){r.r(s);var t=r("Fcif"),i=r("u8kV"),u=r("svh/");Object(i.b)({mapData:Object(t.a)({},Object(u.f)(["rules"])),data:{rulesVisible:!1},methods:{openRules(){this.setYZData({rulesVisible:!0})},closeRules(){this.setYZData({rulesVisible:!1})}}})}})); 
 			}); 	require("packages/ump/helpcut/components/bargain-rule/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/bargain-user/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/bargain-user/index.js';	define("packages/ump/helpcut/components/bargain-user/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ah+a",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"ah+a":function(e,t,s){s.r(t);var a=s("Fcif"),i=s("u8kV"),r=s("svh/");Object(i.b)({data:{helpcutRecords:[],topBarHeight:0},mapData:Object(a.a)({},Object(r.h)(["bargainUser"])),ready(){this.startAnimation(this.data.bargainUser)},methods:{async startAnimation(e){void 0===e&&(e=[]);var t=e.length;if(t){var s=(t,a,i)=>{var r=t===a-1?0:t+1,o=e.map(e=>(e.showEnter=!1,e.showLeave=!1,e));this.setYZData({helpcutRecords:o}),this.move(o,t,i,()=>{s(r,a)})};s(0,t,!0)}},async move(e,t,s,a){var i=s?1e3:2e3;await this.timeoutPromise(this.moveIn.bind(this,{helpcutRecords:e,index:t}),i),await this.timeoutPromise(this.moveOut.bind(this,{helpcutRecords:e,index:t}),2e3),await this.timeoutPromise(a,300)},timeoutPromise:(e,t)=>new Promise(s=>{setTimeout(()=>{e(),s()},t)}),moveIn(e){var{helpcutRecords:t,index:s}=e,a=t[s];a.showEnter=!0,a.showLeave=!1,this.setYZData({["helpcutRecords["+s+"]"]:a})},moveOut(e){var{helpcutRecords:t,index:s}=e,a=t[s];a.showEnter=!1,a.showLeave=!0,this.setYZData({["helpcutRecords["+s+"]"]:a})}}})}})); 
 			}); 	require("packages/ump/helpcut/components/bargain-user/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/fixed-sku-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/fixed-sku-price/index.js';	define("packages/ump/helpcut/components/fixed-sku-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eWZ9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{eWZ9:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{extraData:Object}})}})); 
 			}); 	require("packages/ump/helpcut/components/fixed-sku-price/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/helpcut-firstcut/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/helpcut-firstcut/index.js';	define("packages/ump/helpcut/components/helpcut-firstcut/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IjFQ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{IjFQ:function(t,e,i){i.r(e);var a=i("Fcif"),r=i("u8kV"),s=i("svh/");Object(r.b)({mapData:Object(a.a)({},Object(s.h)(["bargainDetail"])),data:{show:!0,firstCut:0,options:{during:1.5,height:60,cellWidth:38,ease:"cubic-bezier(0, 1, 0, 1)",color:"#ffeea4",columnStyle:"font-size: 60px;background-image: linear-gradient(to bottom,#fff, #FEFF7C);-webkit-background-clip: text;-webkit-text-fill-color: transparen"}},created(){setTimeout(()=>{var t;this.setYZData({firstCut:(null==(t=this.data.bargainDetail)?void 0:t.firstCut)||!1})},800),setTimeout(()=>{this.setYZData({show:!1})},3e3)}})}})); 
 			}); 	require("packages/ump/helpcut/components/helpcut-firstcut/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/helpcut-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/helpcut-goods/index.js';	define("packages/ump/helpcut/components/helpcut-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dAtS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{dAtS:function(t,e,i){i.r(e);var s=i("Fcif"),a=i("u8kV"),o=i("svh/");Object(a.b)({mapData:Object(s.a)({},Object(o.h)(["goodsDetail","queryOptions"])),data:{show:!1},methods:Object(s.a)({},Object(o.e)(["ENTER_GOODS_DETAIL"]),{gotoGoodsDetail(){this.ENTER_GOODS_DETAIL(Object(s.a)({},this.data.goodsDetail,{umpActivityId:this.data.queryOptions.umpActivityId}))}})})}})); 
 			}); 	require("packages/ump/helpcut/components/helpcut-goods/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/helpcut-invite-post/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/helpcut-invite-post/index.js';	define("packages/ump/helpcut/components/helpcut-invite-post/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pu+S",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"53ek":function(e,t,a){var s=(e,t,a)=>{return(i=e,Object.keys(i).map(e=>[e,i[e]])).map(e=>{var[t,i]=e;return[t,"object"==typeof i?s(i,[],a):i(a)]}).concat(t.map(e=>[e,a[e]])).reduce((e,t)=>{var[a,s]=t;return e[a]=s,e},{});var i};t.a=s},"5tio":function(e,t,a){a.d(t,"a",function(){return o});var s=a("8B9M"),i=Object(s.a)(),o=e=>{var t=(i.logger.getGlobal()||{}).user||{},a={is_share:1,share_cmpt:e};return t.uuid&&(a.from_uuid=t.uuid||""),a}},TMo0:function(e,t,a){t.a=e=>new Promise((t,a)=>{wx.getSetting({success:s=>{s.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:a})},fail:a})})},"pu+S":function(e,t,a){a.r(t);var s=a("Fcif"),i=a("u8kV"),o=a("svh/"),r=a("TMo0"),n=a("EvvC"),c=a("5tio"),h=a("3BQV"),u=Object(c.a)("poster"),p=getApp();Object(i.b)({mapData:Object(s.a)({},Object(o.h)(["showActionSheet","bargainDetail","initiatorInfo","queryOptions","goodsDetail","isNewHelpCut","shopInfo"])),data:{showPoster:!1,posterUrl:"",actions:[{name:"微信好友",icon:"wechat",type:"native",openType:"share"},{name:"分享海报",icon:"https://img01.yzcdn.cn/upload_files/2021/10/21/FqByUQkq0hmPFrrQcliaTwE7N9Mn.png",type:"poster"}]},watch:{"data.showActionSheet":function(e){e&&Object(h.d)({et:"view",ei:"sharecard",en:"分享组件曝光",params:{page_type:"helpcut",component:"sharecard"}})}},methods:Object(s.a)({},Object(o.g)(["SET_SHOW_ACTION_SHEET"]),{onSelect(e){var{type:t}=e.detail;"native"!==t?("poster"===t&&Object(h.d)({et:"click",ei:"share_poster",en:"分享",params:{share_cmpt:"poster",page_type:"helpcut"}}),this.getPoster()):Object(h.d)({et:"click",ei:"share_miniprogram",en:"微信好友点击",params:{page_type:"helpcut"}})},onCancel(){this.SET_SHOW_ACTION_SHEET(!1)},onClose(){this.setYZData({showPoster:!1})},getPoster(){var e,t=Object(s.a)({},this.data.queryOptions,u),{name:a}=(null==(e=this.data)?void 0:e.shopInfo)||{},{cover:i,title:o,alias:r}=this.data.goodsDetail,{minPrice:c,originalPrice:h}=this.data.bargainDetail,l={alias:r,page:"packages/ump/helpcut/index",query:t,shopName:a,goods:{originalPrice:h,minPrice:c,title:o,cover:i}};wx.showLoading({title:"正在生成"}),Object(n.e)(l).then(e=>{return e.img?(t=e.img,p.downloadFile({url:t}).then(e=>e.tempFilePath)):Promise.reject();var t}).then(e=>{wx.hideLoading(),this.setYZData({posterUrl:e,showPoster:!0}),this.onCancel()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"生成海报失败",icon:"none"})})},savePoster(){var{posterUrl:e}=this.data;e&&(wx.showLoading({title:"保存中"}),Object(r.a)("scope.writePhotosAlbum").then(()=>{this.saveShareImage(e).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.onClose()}).catch(e=>{wx.hideLoading(),wx.showToast({title:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{wx.hideLoading(),wx.showModal({content:"需要同意将分享图片保存到相册，点击确定后跳转至设置页操作",success:e=>{e.cancel||wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.savePoster()}})}})}))},saveShareImage:e=>new Promise((t,a)=>{wx.saveImageToPhotosAlbum({filePath:e,success:t,fail:a})})})})}})); 
 			}); 	require("packages/ump/helpcut/components/helpcut-invite-post/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/helpcut-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/helpcut-popup/index.js';	define("packages/ump/helpcut/components/helpcut-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("epA2",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"53ek":function(e,t,a){var s=(e,t,a)=>{return(i=e,Object.keys(i).map(e=>[e,i[e]])).map(e=>{var[t,i]=e;return[t,"object"==typeof i?s(i,[],a):i(a)]}).concat(t.map(e=>[e,a[e]])).reduce((e,t)=>{var[a,s]=t;return e[a]=s,e},{});var i};t.a=s},epA2:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("u8kV"),o=a("svh/"),p=a("RY8z"),c=a("2wjL"),r=a("3BQV");Object(i.b)({mapData:Object(s.a)({},Object(o.h)(["needFollow","goodsDetail","bargainDetail","bargainRecords","allHelpcutListNumber","allHelpcutList","recommendGoodsThree","couponGoodsList","queryOptions","hasAuthorized"]),Object(o.f)(["popupOptions","bargainProgress","newBargainInfo","helpPopupOptions"])),data:{show:!1,framelessShow:!1,showRedDetail:!1,showRedPacket:!0,clickOverlayClose:!1,bargainProgressWidth:0},watch:{"data.popupOptions":function(e){var{type:t,hasTitle:a}=e||{};this.setYZData({show:"frame"===t,framelessShow:"frameless"===t}),"initPopup"===t&&Object(r.d)({et:"view",ei:a?"view_helpcut":"view_cut",en:a?"助力按钮曝光":"发起砍价按钮曝光"})},"data.helpPopupOptions":function(e){var{type:t,hasCoupon:a,showRecommend:s,allHelpcutList:i}=e||{};this.setYZData({show:"frame"===t,framelessShow:"frameless"===t}),a&&Object(r.d)({et:"view",ei:"view_coupon",en:"优惠券曝光"}),s&&Object(r.d)({et:"view",ei:"view_recommend_goods",en:"砍价推荐商品曝光",params:{goodsList:i}})}},ready(){setTimeout(()=>{var{hasNewCut:e}=this.data.bargainRecords;e&&Object(r.d)({et:"view",ei:"view_red_packet_popup",en:"助力红包弹窗曝光",params:{component:"helpcut_redpacket_popup"}});var t="frameless"===this.data.popupOptions.type||"frameless"===this.data.helpPopupOptions.type,a="frame"===this.data.popupOptions.type||"frame"===this.data.helpPopupOptions.type;this.setYZData({show:a,framelessShow:t,showRedPacket:e})},800)},methods:Object(s.a)({},Object(o.g)(["SET_SHOW_ACTION_SHEET","SET_SHOW_FOLLOW_POP"]),Object(o.e)(["HANDLE_PURCHASE","ENTER_SHOP","ENTER_GOODS_DETAIL","USE_COUPON","FETCH_INIT_DETAIL","RESTART_BARGAIN"]),{onClose(){this.setYZData({show:!1})},onFramelessClose(){this.setYZData({framelessShow:!1})},clickFramelessOverlay(){this.data.clickOverlayClose&&this.onFramelessClose()},handleShowShare(){Object(r.d)({et:"click",ei:"click_cut_share",en:"分享按钮点击",params:{component:"helpcut_redpacket_popup"}}),this.onFramelessClose(),this.SET_SHOW_ACTION_SHEET(!0)},openRedPacket(){Object(r.d)({et:"click",ei:"click_open",en:"”开“按钮点击",params:{component:"helpcut_redpacket_popup"}}),this.setYZData({showRedPacket:!1});var{bargainRecords:e={}}=this.data;setTimeout(()=>{this.setYZData({showRedDetail:!0,clickOverlayClose:!0})},550),setTimeout(()=>{this.setYZData({bargainProgressWidth:e.cutRate})},650)},buy(){this.HANDLE_PURCHASE()},restart(){this.RESTART_BARGAIN()},shop(){this.ENTER_SHOP()},newBargin(e){var{index:t=0}=e.currentTarget.dataset,a=this.data.allHelpcutList[t];Object(r.d)({et:"click",ei:"click_recommend_goods_cut",en:"点击推荐商品砍价按钮",params:{goods:a}}),a.supportCutWhenStart?p.a.navigate({url:"/packages/ump/helpcut/index?kdtId="+a.kdtId+"&umpAlias="+a.alias+"&umpActivityId="+a.id+"&shopAutoEnter=1"}):this.ENTER_GOODS_DETAIL(Object(s.a)({},a,{umpActivityId:a.id}))},useCoupon(){Object(r.d)({et:"click",ei:"click_coupon",en:"点立即使用优惠券按钮"});var{couponResult:e}=this.data.helpPopupOptions;this.USE_COUPON(e)},toInit(){var{needFollow:e,queryOptions:t,popupOptions:a}=this.data;if(Object(r.d)({et:"click",ei:a.hasTitle?"click_helpcut":"click_cut",en:a.hasTitle?"点击助力按钮":"点击发起砍价按钮"}),this.FETCH_INIT_DETAIL(),e)return this.SET_SHOW_FOLLOW_POP(!0);p.a.navigate({url:c.a.add("/packages/ump/helpcut/index",t||{})})}})})}})); 
 			}); 	require("packages/ump/helpcut/components/helpcut-popup/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/helpcut-records/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/helpcut-records/index.js';	define("packages/ump/helpcut/components/helpcut-records/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Escd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Escd:function(e,s,a){a.r(s);var t=a("Fcif"),r=a("u8kV"),i=a("svh/");Object(r.b)({data:{isCollapse:!0},mapData:Object(t.a)({},Object(i.h)(["goodsDetail","defaultAvatar"]),Object(i.f)(["newBargainRecords"])),methods:{toggleCollapse(){this.setYZData({isCollapse:!this.data.isCollapse})}}})}})); 
 			}); 	require("packages/ump/helpcut/components/helpcut-records/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/helpcut-status/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/helpcut-status/index.js';	define("packages/ump/helpcut/components/helpcut-status/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8ok1",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"53ek":function(e,t,i){var a=(e,t,i)=>{return(n=e,Object.keys(n).map(e=>[e,n[e]])).map(e=>{var[t,n]=e;return[t,"object"==typeof n?a(n,[],i):n(i)]}).concat(t.map(e=>[e,i[e]])).reduce((e,t)=>{var[i,a]=t;return e[i]=a,e},{});var n};t.a=a},"8ok1":function(e,t,i){i.r(t);var a=i("Fcif"),n=i("u8kV"),s=i("svh/"),c=i("Om1d"),r=i("jg4I"),o=i("W7m4"),u=i("EvvC"),d=i("3BQV");Object(n.b)({data:()=>({bargainProgressWidth:0}),mapData:Object(a.a)({},Object(s.h)(["bargainDetail","goodsDetail","finishBook","recommendGoodsThree","queryOptions","currentStock"]),Object(s.f)(["isShowAction","bargainProgress","newActionTip","newActionBtn","newActionExtra","expireTime","activityStatus"])),watch:{"data.expireTime":function(e){e&&this.setCountDown(e)}},ready(){var{expireTime:e,newActionBtn:t={}}=this.data;e&&e-Date.now().valueOf()>0&&this.data.expireTime-Date.now().valueOf()>0&&this.setCountDown(this.data.expireTime),setTimeout(()=>{this.setYZData({bargainProgressWidth:this.data.bargainProgress})},1e3);var{event:i}=t;if(i){var a={};switch(i){case"restart":a={et:"view",ei:"view_cut",en:"发起砍价按钮曝光"};break;case"reserve":a={et:"view",ei:"view_order",en:"立即预约按钮曝光"};break;case"invite":a={et:"view",ei:"view_join",en:"邀请好友按钮曝光"};break;case"buy":a={et:"view",ei:"view_purchase",en:"购买下单按钮曝光"};}Object(d.d)(a)}},methods:Object(a.a)({},Object(s.g)(["SET_SHOW_ACTION_SHEET","SET_FINISH_BOOK"]),Object(s.e)(["HANDLE_PURCHASE","HANDLE_HELP_CUT","RESTART_BARGAIN","FETCH_CURRENT_STOCK"]),{setCountDown(e){var t=new c.a(e-Date.now().valueOf(),{onChange:e=>{var t,{day:i,hour:a,minute:n,second:s,hundredMilliseconds:c}=e,r={};r=(null==(t=this.data)?void 0:t.activityStatus)===o.a.creatorReserve?{before:(i?i+"天":"")+a+":"+n+":",second:s,after:this.data.newActionExtra.cutDownText}:{before:"帮砍"+(a+24*i)+":"+n+":",second:s+"."+c,after:this.data.newActionExtra.cutDownText,hasMilliseconds:!0},this.setYZData({remainTime:r})},onEnd:()=>{var{sponsorId:e}=this.data.queryOptions||{};this.RESTART_BARGAIN(e)},timeout:100});this.countdownInstance=t},handleBtnFn(){var e,t,i,a={reserve:()=>{Object(d.d)({et:"click",ei:"click_order",en:"点击立即预约按钮"}),this.bookHelpcut()},invite:()=>{Object(d.d)({et:"click",ei:"click_join",en:"点击邀请好友按钮"}),this.SET_SHOW_ACTION_SHEET(!0)},buy:()=>{Object(d.d)({et:"click",ei:"click_purchase",en:"点击购买下单按钮"}),this.HANDLE_PURCHASE()},restart:()=>{Object(d.d)({et:"click",ei:"click_cut",en:"点击发起砍价按钮"}),this.RESTART_BARGAIN()}};null==(i=a[null==(e=this.data)||null==(t=e.newActionBtn)?void 0:t.event])||i.call(a)},handleClickBtn(){this.FETCH_CURRENT_STOCK().then(()=>{var{currentStock:e}=this.data;if(0===e)return wx.showToast({title:"亲，活动太火爆，库存已耗完，请联系商家补库存",icon:"none"});this.handleBtnFn()}).catch(()=>{this.handleBtnFn()})},handleRestartBargain(){this.RESTART_BARGAIN()},handleCurrentBuy(){this.HANDLE_PURCHASE()},bookHelpcut(){var e=this;Object(r.a)({scene:"umpHelpCutRemind",successCallBack:()=>{var t,i,a={activityId:null==(t=this.data)||null==(i=t.bargainDetail)?void 0:i.activityId,bizId:6,subBizId:0,isOpen:1};Object(u.m)(a).then(function(t){var{value:i=!1}=void 0===t?{}:t;i?(wx.showToast({title:"订阅消息授权成功",icon:"none"}),e.SET_FINISH_BOOK()):wx.showToast({title:"订阅消息授权失败，请重试",icon:"none"})}).catch(()=>{wx.showToast({title:"订阅消息授权失败，请重试",icon:"none"})})},failCallBack:()=>{wx.showToast({title:"订阅消息授权失败，请重试",icon:"none"})}})}}),detached(){this.countdownInstance&&this.countdownInstance.stop()}})},Om1d:function(e,t,i){var a=i("B9LC");t.a=a.a}})); 
 			}); 	require("packages/ump/helpcut/components/helpcut-status/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/helpcut-success/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/helpcut-success/index.js';	define("packages/ump/helpcut/components/helpcut-success/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pcai",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{pcai:function(a,e,t){t.r(e);var i=t("Fcif"),s=t("u8kV"),r=t("svh/");Object(s.b)({mapData:Object(i.a)({},Object(r.h)(["showCutSuccess","bargainDetail","goodsDetail","userCutPrice"])),methods:Object(i.a)({},Object(r.g)(["SET_SHOW_CUT_SUCESS"]),{onCreateNewBargain(){var{alias:a}=this.data.goodsDetail||{},{activityId:e}=this.data.bargainDetail||{};wx.redirectTo({url:"/pages/goods/detail/index?alias="+a+"&type=helpcut&activityId="+e})},closeCutPop(){this.SET_SHOW_CUT_SUCESS()}})})}})); 
 			}); 	require("packages/ump/helpcut/components/helpcut-success/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/initiator-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/initiator-info/index.js';	define("packages/ump/helpcut/components/initiator-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3wZx",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3wZx":function(r,e,t){t.r(e);var a=t("Fcif"),i=t("u8kV"),s=t("svh/");Object(i.b)({mapData:Object(a.a)({},Object(s.h)(["initiatorInfo","defaultAvatar"]))})}})); 
 			}); 	require("packages/ump/helpcut/components/initiator-info/index.js");
 		__wxRoute = 'packages/ump/helpcut/components/invite-post/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/components/invite-post/index.js';	define("packages/ump/helpcut/components/invite-post/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jcBD",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"53ek":function(e,t,a){var s=(e,t,a)=>{return(i=e,Object.keys(i).map(e=>[e,i[e]])).map(e=>{var[t,i]=e;return[t,"object"==typeof i?s(i,[],a):i(a)]}).concat(t.map(e=>[e,a[e]])).reduce((e,t)=>{var[a,s]=t;return e[a]=s,e},{});var i};t.a=s},"5tio":function(e,t,a){a.d(t,"a",function(){return o});var s=a("8B9M"),i=Object(s.a)(),o=e=>{var t=(i.logger.getGlobal()||{}).user||{},a={is_share:1,share_cmpt:e};return t.uuid&&(a.from_uuid=t.uuid||""),a}},TMo0:function(e,t,a){t.a=e=>new Promise((t,a)=>{wx.getSetting({success:s=>{s.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:a})},fail:a})})},WmJz:function(e,t,a){a.d(t,"a",function(){return d}),a.d(t,"b",function(){return u});a("Fcif");var s=a("Sd3C"),i=a("Yt9W"),o=(a("2wjL"),a("8B9M")),n=a("5tio"),r=Object(n.a)("poster");function c(e,t,a){var s=Object(o.a)(),i=s.logger;s.carmen({api:"youzan.shop.weapp.codeimage/1.0.0/convert",method:"POST",data:{mimeType:"image/png",base64Str:"base64,"+e},success:e=>{var a=e.attachment_url||"";"string"==typeof a&&(a=a.replace(/^http:/,"https:")),t(a)},fail:t=>{i.requestError({alert:"warn",message:"小程序码转换失败",response:"err: "+JSON.stringify(t),request:{options:{base64Str:e}}}),a("小程序码地址获取失败")}})}function d(e,t,a){void 0===t&&(t={});var n=Object(o.a)(),r=i.b.getDCPS(),c=n.getOfflineId(),{chainStoreInfo:d={}}=n.getShopInfoSync(),{isMultiOnlineShop:u}=d,g=u?n.getHQKdtId():n.getKdtId(),h={kdtId:a=a||n.getAppKdtId&&n.getAppKdtId()||g,page:e,guestKdtId:n.getKdtId()};return Object.assign(h,t),t.nostoreid||Object.assign(h,{dcPs:r,offlineId:c}),t={scene:encodeURIComponent(JSON.stringify(h)),page:"pages/common/blank-page/index",kdtId:a,sid:n.getSessionId(),isWeapp:1,hyaLine:t.hyaLine?1:0},Object(s.a)({origin:"h5",query:t,pathname:"/v3/weapp/ultra-code.png"}).then(e=>p(e))}function u(e,t,a){void 0===t&&(t={});var s=Object(o.a)(),n=s.logger,{isYouzanApp:d}=s.globalData,u=i.b.getDCPS(),p=s.getOfflineId(),{chainStoreInfo:g={}}=s.getShopInfoSync(),{isMultiOnlineShop:h}=g,l=h?s.getHQKdtId():s.getKdtId(),m={kdtId:a=a||s.getAppKdtId&&s.getAppKdtId()||(d?40419900:l),page:e,guestKdtId:t.dsKdtId||s.getKdtId()};return Object.assign(m,t,r),t.nostoreid||Object.assign(m,{dcPs:u,offlineId:p}),new Promise((e,i)=>{s.request({data:{kdtId:a,page:"pages/common/blank-page/index",query:JSON.stringify(m)},method:"POST",path:"/v3/weapp/ultra-code.json"}).then(a=>{if(!a.image_base64)return n.requestError({alert:"warn",message:"获取小程序码失败",response:"res: "+JSON.stringify(a),request:{options:t}}),i("获取小程序码失败");c(a.image_base64||"",e,i)}).catch(e=>{n.requestError({alert:"warn",message:"获取小程序码失败",response:"err: "+JSON.stringify(e),request:{options:t}}),i("获取小程序码失败")})})}function p(e){var t=Object(o.a)();return new Promise((a,s)=>{t.downloadFile({url:e,success(e){var{tempFilePath:t,header:i}=e;if(i&&!/image/.test(i["content-type"]||i["Content-Type"]||i.contentType))return s("获取图片失败");a(t)},fail:s})})}},jcBD:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("u8kV"),o=a("svh/"),n=a("WmJz"),r=a("TMo0"),c=a("EvvC"),d=a("W7m4"),u=a("lRMv");Object(i.b)({mapData:Object(s.a)({},Object(o.h)(["showActionSheet","bargainDetail","initiatorInfo","queryOptions","goodsDetail","isNewHelpCut"])),data:{showPoster:!1,posterUrl:"",actions:[{name:"邀请好友帮砍",type:"native",openType:"share"},{name:"生成邀请海报",type:"poster"}]},methods:Object(s.a)({},Object(o.g)(["SET_SHOW_ACTION_SHEET"]),{onSelect(e){var{type:t}=e.detail;"native"!==t&&this.generateQrCode()},onCancel(){this.SET_SHOW_ACTION_SHEET(!1)},onClose(){this.setYZData({showPoster:!1})},generateQrCode(){if(this.data.posterUrl)return this.setYZData({showPoster:!0}),void this.onCancel();var{sponsorId:e}=this.data.queryOptions||{},{umpActivityId:t,minPrice:a,umpAlias:i}=this.data.bargainDetail||{},{avatar:o,nickName:r}=this.data.initiatorInfo||{};wx.showLoading({title:"海报生成中..."}),Object(n.b)(d.b,Object(s.a)({},u.i,{sponsorId:e,umpAlias:i,umpActivityId:t})).then(e=>{var t={qrcode:e,avatar:o,nickName:r,minPrice:a,goodsDetail:this.data.goodsDetail};Object(c.d)(t).then(e=>{wx.hideLoading(),this.setYZData({posterUrl:e.img,showPoster:!0}),this.onCancel()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"生成海报失败",icon:"none"})})}).catch(()=>{wx.hideLoading(),wx.showToast({title:"生成海报失败",icon:"none"})})},savePoster(){var{posterUrl:e}=this.data;e&&(wx.showLoading({title:"保存中"}),Object(r.a)("scope.writePhotosAlbum").then(()=>{this.saveShareImage(e).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.onClose()}).catch(e=>{wx.hideLoading(),wx.showToast({title:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{wx.hideLoading(),wx.showModal({content:"需要同意将分享图片保存到相册，点击确定后跳转至设置页操作",success:e=>{e.cancel||wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.savePoster()}})}})}))},saveShareImage(e){var t=getApp();return new Promise((a,s)=>{t.downloadFile({url:e,success(e){200===e.statusCode&&wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:a,fail:s})},fail:s})})}})})}})); 
 			}); 	require("packages/ump/helpcut/components/invite-post/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/draw-notice/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/draw-notice/index.js';	define("packages/ump/lottery-code/components/draw-notice/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5IQz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5IQz":function(e,t,s){s.r(t);var n=s("Fcif"),a=s("u8kV"),o=s("svh/"),i=s("bsB/");Object(a.b)({mapData:Object(n.a)({},Object(o.h)(["reminderIsOpen"]),Object(o.f)(["remainTime"])),data:{hasSubscribeAbility:!1,days:0,hours:"00",minutes:"00",seconds:"00"},attached(){this.getSubMsgAvailable()},methods:Object(n.a)({},Object(o.e)(["SET_REMINDER_STATE","GET_ACTIVITY"]),{onFinish(){this.GET_ACTIVITY(!0)},getSubMsgAvailable(){Object(i.b)().then(e=>{this.setYZData({hasSubscribeAbility:e})}).catch(()=>{wx.showToast({title:"授权能力获取失败",icon:"none"})})},fillZero:e=>e>9?e:"0"+e,onChange(e){var{detail:t={}}=e,{days:s,hours:n,minutes:a,seconds:o}=JSON.parse(JSON.stringify(t||{})),i=this.fillZero(n),c=this.fillZero(a),r=this.fillZero(o);setTimeout(()=>{this.setYZData({days:s,hours:i,minutes:c,seconds:r})},0)},onInput(e){var{detail:t}=e;t?Object(i.c)({scene:"draw",needAlwaysToast:!1,successCallBack:()=>{this.SET_REMINDER_STATE(+t)},failCallBack:()=>{wx.showToast({title:"订阅消息授权失败，请重试",icon:"none"})}}):this.SET_REMINDER_STATE(+t)}})})},"bsB/":function(e,t,s){s.d(t,"c",function(){return r}),s.d(t,"a",function(){return l}),s.d(t,"b",function(){return u});var n=s("hHpg"),a=s("KDJo"),o=s("eCH0"),i=getApp(),c=function(e){return i.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function r(e){var{scene:t="",pageId:s=null,needAlwaysToast:r=!1,successCallBack:l=null,rejectCallBack:u=null,failCallBack:p=null,showCallBack:b=null,closeCallBack:m=null,logParam:h={}}=e,d=Object.keys(h).length>0;r&&wx.showLoading(),Promise.all([i.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),i.getShopInfo()]).then(e=>{var[{value:n},{shopMetaInfo:i={}}]=e;return Object(a.c)(i)&&n&&null!==s?Promise.all([c(t),Object(o.c)(s)]).then(e=>{var[{templateIdList:t=[]},{templateList:s=[]}]=e;return[...t.map(e=>({templateId:e})),...s]}):c(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(o.d)({templates:e,onSuccess:s=>{var a,o=!1;for(var c in s)if("errMsg"!==c&&"reject"===s[c]){o=!0;break}o&&u&&u();var r,{acceptTemplateIdList:b=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var s in e)"errMsg"!==s&&"accept"===e[s]&&t.push(s)}catch(e){}return{acceptTemplateIdList:t}}(s);if(b&&b.length)return d&&(null==(r=i.logger)||r.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:h})),function(e){var{scene:t="",templateIdList:s=[]}=e;return i.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(s)}})}({scene:t,templateIdList:b}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?l&&l(b):Object(n.a)("授权失败")}).catch(()=>{Object(n.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:s,itemSettings:n}=t.subscriptionsSetting,a=e.every(e=>"reject"===(null==n?void 0:n[e.templateId]));!s||a?null==p||p():null==m||m()}).catch(()=>{null==m||m()}),d&&(null==(a=i.logger)||a.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:h}))},onFail:()=>{p&&p()},onShowTips:()=>{var e;r&&Object(n.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),d&&(null==(e=i.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:h})),b&&b()},onCloseTips:()=>{m&&m()}}):m&&m()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function l(e){var{scene:t=""}=e;return new Promise(e=>{i.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{i.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},eCH0:function(e,t,s){s.d(t,"a",function(){return n}),s.d(t,"c",function(){return o}),s.d(t,"b",function(){return i}),s.d(t,"d",function(){return c}),s.d(t,"e",function(){return b});var n={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},a=s("jA1y");function o(e){return Object(a.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function i(e){return Object(a.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function c(e){var t,s,n;void 0===e&&(e={});var o=null==(t=e.templates)||null==(s=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:s.filter(e=>null==e?void 0:e.templateId),i=o.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(i)||!i.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var c=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),r=getApp();null==(n=r.logger)||n.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:i,success:t=>{var s,n,c=i.some(e=>"accept"===t[e]);if(c){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var b,m=o.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(m.length)s=m,Object(a.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:s}}),null==(b=r.logger)||b.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(n=r.logger)||n.log({et:"click",ei:c?"accept_msg_subscribe":"reject_msg_subscribe",en:c?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var s,n="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?n="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(s=i,Object(a.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:s}})),e.noToast||wx.showToast({title:n,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{c&&clearTimeout(c),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var r=s("KDJo"),l=s("2xJD"),u=s("YehF"),p=getApp();function b(e){var t,{pageId:s,scene:n,subscribePage:o,subscribeType:i,authorizationType:b,windowType:m,options:h,supportRetail:d=!0,noToast:g=!0}=e,{next:w}=h||{},v=p.globalData.hasSubscribedByApp||0;v&&v>=3?w():Object(a.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(r.e)(e)&&!Object(l.c)(e),f=d&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||f){if(s||(t&&(s=3),f&&(s=5)),s&&n)return Object(a.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(a.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:s,scene:n,windowType:m,authorizationType:b}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,n)=>{var{onSuccess:r,onFail:l,onComplete:u,onShowTips:d,onCloseTips:w}=h;c({pageId:s,templates:e,noToast:g,onSuccess:e=>{var s,n;(r&&r(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(a.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:b}),null==(s=p.logger)||s.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:o,subscribe_type:i}}),t()):null==(n=p.logger)||n.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:o,subscribe_type:i}})},onFail:e=>{l&&l(),n(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;d&&d(),t=v+1,p.globalData.hasSubscribedByApp=t,(e=>{Object(a.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:m}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:o,subscribe_type:i}})},onCloseTips:()=>{w&&w()}})});w()});w()});w()}else w()})}}})); 
 			}); 	require("packages/ump/lottery-code/components/draw-notice/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/goods-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/goods-card/index.js';	define("packages/ump/lottery-code/components/goods-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("X7x+",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"X7x+":function(t,e,r){r.r(e);var a=r("Fcif"),s=r("u8kV"),i=r("svh/"),c=r("MAT0"),u=r("otsx");Object(s.b)({data:{activedId:0},mapData:Object(a.a)({},Object(i.h)({userDrawResultDTO:t=>t.activity.userDrawResultDTO||{},showTip:t=>{var{status:e,joinStatus:r}=t.activity;return e===u.m.ING&&1===r},showLotteryIcon:t=>t.activity.status===u.m.DRAWED}),Object(i.f)(["actionBtns","prizeList"])),methods:{onSlider(t){var{current:e}=t.detail;this.setYZData({activedId:e})},clickPrize(t){var{prizeType:e,alias:r}=t.currentTarget.dataset.prize;e===u.l.GOODS&&Object(c.b)(r)}}})}})); 
 			}); 	require("packages/ump/lottery-code/components/goods-card/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/goods-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/goods-item/index.js';	define("packages/ump/lottery-code/components/goods-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xkA+",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"xkA+":function(e,s,t){t.r(s);var a=t("Fcif"),i=t("u8kV"),o=t("svh/"),r=t("RY8z");Object(i.b)({properties:{goods:{type:Object,value:{}}},methods:Object(a.a)({},Object(o.e)(["GET_GOODS_SKU"]),{onClickThumb(){r.a.navigate({url:"/pages/goods/detail/index?alias="+this.data.goods.alias})},onAddGoods(){var{goods:e}=this.data;this.GET_GOODS_SKU({goods:Object(a.a)({},e,{picture:e.imageUrl}),buyText:"加入购物车",type:"ADD_CART"})}})})}})); 
 			}); 	require("packages/ump/lottery-code/components/goods-item/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/main-btns/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/main-btns/index.js';	define("packages/ump/lottery-code/components/main-btns/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JTsT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{JTsT:function(e,t,a){a.r(t);var r=a("Fcif"),o=a("u8kV"),i=a("svh/"),s=a("MAT0"),O=a("i+tm"),c=a("9CuX");Object(o.b)({mapData:Object(r.a)({},Object(i.f)(["actionBtns","prizeInfo"]),Object(i.h)({userDrawResultDTO:e=>e.activity.userDrawResultDTO||{}})),methods:Object(r.a)({},Object(i.e)(["JOIN","GET_GOODS_SKU"]),Object(i.g)(["TOGGLE_SHEET_SHOW","SET_USER_INFO"]),{toHomepage(){Object(s.c)()},toggleInvite(){Object(O.c)(c.a.CodeLottery),this.TOGGLE_SHEET_SHOW()},draw(){Object(O.d)(c.a.CodeLottery),this.JOIN({eventType:1})},toMoney(){Object(s.d)()},fetchGoods(){var{actualId:e,alias:t,img:a,title:r}=this.data.prizeInfo,o={id:e,alias:t,price:"0.00",picture:a,title:r};this.GET_GOODS_SKU({goods:o,buyText:"立即购买",type:"PAY"})},toCoupon(){Object(s.a)()},toOrder(){var{orderNo:e}=this.data.userDrawResultDTO;Object(s.e)(e)},handleBtnClick(e){var{type:t}=e.target.dataset,a={SHARE:"toggleInvite",HOMEPAGE:"toHomepage",DRAW:"draw",MONEY:"toMoney",ORDER:"toOrder",COUPON:"toCoupon",FETCH:"fetchGoods"}[t];this.onGetUserInfo(e.detail),a&&this[a]()},onGetUserInfo(e){void 0===e&&(e={});var{avatar:t,nickname:a}=e;this.SET_USER_INFO({avatar:t,nickName:a})}})})}})); 
 			}); 	require("packages/ump/lottery-code/components/main-btns/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/my-code/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/my-code/index.js';	define("packages/ump/lottery-code/components/my-code/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0peL",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"0peL":function(t,e,a){a.r(e);var i=a("Fcif"),s=a("u8kV"),o=a("svh/"),c=a("DXqK"),r=a("otsx");Object(s.b)({mapData:Object(i.a)({},Object(o.f)(["myCodeDesc","isWin"]),Object(o.h)({isOpenRank:t=>t.activity.isOpenRank,status:t=>t.activity.status,avatar:t=>t.activity.avatar,nickName:t=>t.activity.nickName,ticketNums:t=>t.activity.ticketNums,topNum:t=>t.activity.topNum,userDrawResultDTO:t=>t.activity.userDrawResultDTO||{}})),data:{showBack:!1,showLuckCode:!1,showBoard:!0,icon:"",rankPageNo:1,rankPageSize:10,leaderBoard:[],codePageNo:1,codePageSize:10,codeList:[]},ready(){this.data.isOpenRank&&this.getRankingList(),this.getCodeList()},methods:Object(i.a)({},Object(o.g)(["TOGGLE_POP_VISIBLE"]),Object(o.e)(["GET_USER_TICKETS","GET_RANKING_LIST"]),{toggleLuckyCode(){this.data.isWin?this.TOGGLE_POP_VISIBLE({name:"showPrizePop",value:!0}):this.setYZData({showBoard:!0,showLuckCode:!this.data.showLuckCode})},toggleContent(){this.setYZData({showBoard:!this.data.showBoard})},getRankingList(){if(!this.rankFinished){var{rankPageNo:t,rankPageSize:e}=this.data;this.GET_RANKING_LIST({pageNo:t,pageSize:e}).then(e=>{if(e){var{items:a,paginator:s}=e,o=(a||[]).map(t=>Object(i.a)({},t,{avatar:t.avatar||r.d})),c=this.data.leaderBoard.concat(o);this.rankFinished=c.length>=s.totalCount,this.setYZData({rankPageNo:t+1,leaderBoard:c})}else this.rankFinished=!0}).catch(t=>{this.rankFinished=!0,wx.showToast({title:t.msg||"获取排行榜失败",icon:"none"})})}},getCodeList(){if(!this.codeFinished){var{codePageNo:t,codePageSize:e}=this.data;this.GET_USER_TICKETS({pageNo:t,pageSize:e}).then(a=>{if(a){var s=(a||[]).map(t=>{var{getTime:e,avatar:a,source:s,helpUserNickName:o,helpUserAvatar:h}=t,d=Object(c.d)(e,"YYYY-MM-DD HH:mm:ss"),n=r.c[s]&&r.c[s](o)||{},g=n.img||h||a||r.d,u=n.text||"";return Object(i.a)({},t,{timeStr:d,imgSrc:g,title:u})}),o=this.data.codeList.concat(s);this.codeFinished=a.length<e,this.setYZData({codePageNo:t+1,codeList:o})}else this.codeFinished=!0}).catch(t=>{this.codeFinished=!0,wx.showToast({title:t.msg||"获取码列表失败",icon:"none"})})}}})})}})); 
 			}); 	require("packages/ump/lottery-code/components/my-code/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/pop-container/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/pop-container/index.js';	define("packages/ump/lottery-code/components/pop-container/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IkqO",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{IkqO:function(e,t,s){s.r(t);var l=s("u8kV");Object(l.b)({externalClasses:["custom-class"],options:{multipleSlots:!0},properties:{show:{type:Boolean,value:!1},useHeaderSlot:{type:Boolean,value:!1},title:{type:String,value:"任务"},btnText:{type:String,value:"我知道了"},showBtn:{type:Boolean,value:!0}},methods:{onClose(){this.triggerEvent("close")},handleClick(){this.onClose(),this.triggerEvent("click")}}})}})); 
 			}); 	require("packages/ump/lottery-code/components/pop-container/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/rules-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/rules-content/index.js';	define("packages/ump/lottery-code/components/rules-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mzDP",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{mzDP:function(e,s,i){i.r(s);var t=i("Fcif"),r=i("u8kV"),a=i("svh/");Object(r.b)({mapData:Object(t.a)({},Object(a.h)({showSlide:e=>e.sliderList.length,isOpenRank:e=>e.activity.isOpenRank}),Object(a.f)(["rules"])),data:{rulesVisible:!1},methods:{toggleRules(){this.setYZData({rulesVisible:!this.data.rulesVisible})}}})}})); 
 			}); 	require("packages/ump/lottery-code/components/rules-content/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/task-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/task-item/index.js';	define("packages/ump/lottery-code/components/task-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2hVT",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"2hVT":function(e,t,r){r.r(t);var i=r("u8kV");Object(i.b)({properties:{icon:String,title:String,preDesc:String,nextDesc:String,btnText:String,num:Number,disabled:{type:Boolean,value:!1},bottomLine:{type:Boolean,value:!0}},methods:{handleClick(){this.data.disabled||this.triggerEvent("click")}}})}})); 
 			}); 	require("packages/ump/lottery-code/components/task-item/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/tips-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/tips-content/index.js';	define("packages/ump/lottery-code/components/tips-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UlQR",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UlQR:function(t,s,i){i.r(s);var e=i("Fcif"),a=i("u8kV"),r=i("svh/");Object(a.b)({data:{carouseList:[],topBarHeight:0},mapData:Object(e.a)({},Object(r.h)(["sliderList"])),ready(){var{sliderList:t}=this.data;this.startAnimation(t)},methods:{async startAnimation(t){void 0===t&&(t=[]);var{length:s}=t;if(s<2)this.setYZData({carouseList:t});else{var i=(s,e,a)=>{var r=s===e-1?0:s+1,o=t.map(t=>(t.showEnter=!1,t.showLeave=!1,t));this.setData({__isAnimation:!0,carouseList:o},()=>{this.move(o,s,a,()=>{i(r,e)})})};i(0,s,!0)}},async move(t,s,i,e){var a=i?1e3:2e3;await this.timeoutPromise(this.moveIn.bind(this,{carouseList:t,index:s}),a),await this.timeoutPromise(this.moveOut.bind(this,{carouseList:t,index:s}),2e3),await this.timeoutPromise(e,300)},timeoutPromise:(t,s)=>new Promise(i=>{setTimeout(()=>{t(),i()},s)}),moveIn(t){var{carouseList:s,index:i}=t,e=s[i];e.showEnter=!0,e.showLeave=!1,this.setData({__isAnimation:!0,["carouseList["+i+"]"]:e})},moveOut(t){var{carouseList:s,index:i}=t,e=s[i];e.showEnter=!1,e.showLeave=!0,this.setData({__isAnimation:!0,["carouseList["+i+"]"]:e})}}})}})); 
 			}); 	require("packages/ump/lottery-code/components/tips-content/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/title-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/title-bar/index.js';	define("packages/ump/lottery-code/components/title-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ueEu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ueEu:function(e,r,u){u.r(r);var t=u("u8kV");Object(t.b)({properties:{title:{type:String}}})}})); 
 			}); 	require("packages/ump/lottery-code/components/title-bar/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/to-buy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/to-buy/index.js';	define("packages/ump/lottery-code/components/to-buy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hzsA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hzsA:function(s,e,t){t.r(e);var a=t("Fcif"),r=t("u8kV"),c=t("svh/"),o=t("RY8z");Object(r.b)({mapData:Object(a.a)({},Object(c.h)(["showBuy","taskGoodsList","currentTask"])),methods:Object(a.a)({},Object(c.g)(["TOGGLE_SHEET_SHOW","TOGGLE_TASK_POPUP"]),{toCart(){o.a.switchTab({url:"/packages/goods/cart/index"})},onClose(){this.TOGGLE_TASK_POPUP({name:"showBuy",value:!1})}})})}})); 
 			}); 	require("packages/ump/lottery-code/components/to-buy/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/to-feature/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/to-feature/index.js';	define("packages/ump/lottery-code/components/to-feature/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IklL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{IklL:function(e,a,t){t.r(a);var c=t("Fcif"),s=t("u8kV"),i=t("svh/"),r=t("RY8z");Object(s.b)({mapData:Object(c.a)({},Object(i.h)(["showFeature","activity"]),Object(i.f)(["featureList"])),data:{toViewIcon:"https://b.yzcdn.cn/public_files/36c75b748ca1d5fec872da501dbfaf82.png",completeIcon:"https://b.yzcdn.cn/public_files/1dc0e30c62212ad1b221272749e41dce.png"},methods:Object(c.a)({},Object(i.g)(["TOGGLE_TASK_POPUP"]),{toFeature(e){var{alias:a}=e.target.dataset;r.a.redirect({url:"/packages/home/feature/index?alias="+a+"&codeAlias="+this.data.activity.alias})},onClose(){this.TOGGLE_TASK_POPUP({name:"showFeature",value:!1})}})})}})); 
 			}); 	require("packages/ump/lottery-code/components/to-feature/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/to-follow/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/to-follow/index.js';	define("packages/ump/lottery-code/components/to-follow/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XD0T",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XD0T:function(e,t,o){o.r(t);var s=o("Fcif"),r=o("u8kV"),a=o("svh/");Object(r.b)({mapData:Object(s.a)({},Object(a.h)(["showFollow"]),Object(a.f)(["extraData"])),computed:{showFollow:{get(){return this.$store.state.showFollow},set(e){this.TOGGLE_TASK_POPUP({name:"showFollow",value:e})}}},methods:Object(s.a)({},Object(a.g)(["TOGGLE_SHEET_SHOW","TOGGLE_TASK_POPUP"]),{onClose(){this.TOGGLE_TASK_POPUP({name:"showFollow",value:!1})}})})}})); 
 			}); 	require("packages/ump/lottery-code/components/to-follow/index.js");
 		__wxRoute = 'packages/ump/lottery-code/components/user-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/components/user-item/index.js';	define("packages/ump/lottery-code/components/user-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("m+OS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"m+OS":function(e,r,s){s.r(r);var t=s("u8kV");Object(t.b)({externalClasses:["custom-class","title-class"],options:{multipleSlots:!0},properties:{imgUrl:String,title:String,desc:String,value:String,label:String}})}})); 
 			}); 	require("packages/ump/lottery-code/components/user-item/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/code-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/code-pop/index.js';	define("packages/ump/lottery-code/containers/code-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TKD8",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{TKD8:function(e,t,s){s.r(t);var r=s("Fcif"),o=s("u8kV"),c=s("svh/"),i=s("i+tm"),O=s("9CuX");Object(o.b)({mapData:Object(r.a)({},Object(c.h)(["currentTickets","showCodePop","activity"])),methods:Object(r.a)({},Object(c.g)(["TOGGLE_SHEET_SHOW","TOGGLE_POP_VISIBLE"]),{onClose(){this.TOGGLE_POP_VISIBLE({name:"showCodePop",value:!1})},onShare(){Object(i.c)(O.a.CodeLottery),this.onClose(),this.TOGGLE_SHEET_SHOW()}})})}})); 
 			}); 	require("packages/ump/lottery-code/containers/code-pop/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/code-sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/code-sku/index.js';	define("packages/ump/lottery-code/containers/code-sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EbnC",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EbnC:function(t,e,a){a.r(e);var s=a("Fcif"),i=a("u8kV"),o=a("svh/"),c=a("KQ2A"),r=a("otsx"),d=a("i+tm"),n=a("9CuX"),u=getApp();Object(i.b)({mapData:Object(s.a)({},Object(o.h)(["skuInfo","activity","showSku"])),methods:Object(s.a)({},Object(o.g)(["TOGGLE_POP_VISIBLE"]),Object(o.e)(["ADD_CART"]),{getSkuData:t=>({goodsData:{goodsId:t.goodsId,num:t.num,skuId:t.skuId,price:t.price,qr:"",tpps:""},commonData:{kdtId:u.getKdtId(),postage:0,activityAlias:"",activityId:0,activityType:"0",useWxpay:0,orderFrom:"",storeId:u.getOfflineId()||0},messages:t.messages,cartMessages:t.cartMessages}),onBuyClick(t){var{type:e}=this.data.skuInfo,{alias:a,id:i,shopId:o,drawActivityId:I}=this.data.activity,{goodsData:g,commonData:m,messages:O,cartMessages:v}=this.getSkuData(t.detail);if("ADD_CART"===e){var y={promotionMark:JSON.stringify({appType:r.b,source:"TASK",activityAlias:a,activityId:i})},h=Object(s.a)({},g,m,{messages:O,cartMessages:v,storeId:u.getOfflineId()||0,cartBizMarkDTO:y});return Object(d.a)(n.a.CodeLottery),void Object(c.a)(h,{},"application/json").then(()=>{wx.showToast({title:"成功加入购物车",icon:"none",duration:2e3}),this.onSkuClose()}).catch(t=>{wx.showToast({title:t.msg||"加入购物车失败",icon:"none",duration:2e3})})}Object(c.d)(Object(s.a)({},g,m,{messages:O,kdtId:o,activityAlias:""+I,activityType:r.b,activityId:i})).then(()=>{this.onSkuClose()})},onSkuClose(){this.TOGGLE_POP_VISIBLE({name:"showSku",value:!1});var{type:t}=this.data.skuInfo;"ADD_CART"===t&&this.TOGGLE_POP_VISIBLE({name:"showBuy",value:!0})}})})}})); 
 			}); 	require("packages/ump/lottery-code/containers/code-sku/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/description-wrap/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/description-wrap/index.js';	define("packages/ump/lottery-code/containers/description-wrap/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zXzt",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{zXzt:function(e,r,t){t.r(r);var c=t("Fcif"),i=t("u8kV"),s=t("svh/");Object(i.b)({mapData:Object(c.a)({},Object(s.h)({prizeDesc:e=>e.activity.prizeDesc}))})}})); 
 			}); 	require("packages/ump/lottery-code/containers/description-wrap/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/end-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/end-card/index.js';	define("packages/ump/lottery-code/containers/end-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EmfO",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EmfO:function(e,r,s){s.r(r);var u=s("u8kV"),c=s("MAT0");Object(u.b)({methods:{toHomepage:c.c}})}})); 
 			}); 	require("packages/ump/lottery-code/containers/end-card/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/goods-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/goods-list/index.js';	define("packages/ump/lottery-code/containers/goods-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FQVT",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{FQVT:function(e,r,s){s.r(r);var c=s("Fcif"),t=s("u8kV"),u=s("svh/");Object(t.b)({mapData:Object(c.a)({},Object(u.h)(["recommendGoods"]))})}})); 
 			}); 	require("packages/ump/lottery-code/containers/goods-list/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/handsel-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/handsel-pop/index.js';	define("packages/ump/lottery-code/containers/handsel-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SLNe",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{SLNe:function(e,s,r){r.r(s);var a=r("Fcif"),t=r("u8kV"),c=r("svh/");Object(t.b)({mapData:Object(a.a)({},Object(c.h)({showHandselPop:e=>e.showHandselPop,voucherAlias:e=>e.voucherAlias})),methods:Object(a.a)({},Object(c.e)(["JOIN"]),{fetchCode(){this.JOIN({eventType:2,shareVoucherAlias:this.data.voucherAlias})}})})}})); 
 			}); 	require("packages/ump/lottery-code/containers/handsel-pop/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/header-wrap/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/header-wrap/index.js';	define("packages/ump/lottery-code/containers/header-wrap/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("G4qf",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{G4qf:function(t,s,e){e.r(s);var a=e("Fcif"),i=e("u8kV"),r=e("svh/");Object(i.b)({mapData:Object(a.a)({},Object(r.h)({status:t=>t.activity.status,showSlider:t=>t.sliderList.length,topNum:t=>t.activity.topNum,isOpenRank:t=>t.activity.isOpenRank})),data:{statusBarHeight:wx.getSystemInfoSync().statusBarHeight}})}})); 
 			}); 	require("packages/ump/lottery-code/containers/header-wrap/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/navigation-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/navigation-bar/index.js';	define("packages/ump/lottery-code/containers/navigation-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("s4r7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{s4r7:function(a,e,t){t.r(e);var r=t("Fcif"),o=t("u8kV"),s=t("svh/");Object(o.b)({data:{showHomeIcon:!0},mapData:Object(r.a)({},Object(s.h)({name:a=>a.activity.name,navigationInfo:a=>a.navigationInfo})),attached(){var a=getCurrentPages().length<=1;this.setYZData({showHomeIcon:a})},methods:{toBack(){wx.navigateBack()},toHome(){wx.reLaunch({url:"/packages/home/dashboard/index"})}}})}})); 
 			}); 	require("packages/ump/lottery-code/containers/navigation-bar/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/prize-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/prize-pop/index.js';	define("packages/ump/lottery-code/containers/prize-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+MDv",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+MDv":function(e,t,o){o.r(t);var a=o("Fcif"),s=o("u8kV"),i=o("svh/"),r=o("MAT0"),c=o("otsx"),O={HOME:"toHome",FETCH:"fetchGoods",COUPON:"toCoupon",MONEY:"toMoney",CONCAT:"makePhone"};Object(s.b)({mapData:Object(a.a)({},Object(i.h)({showPrizePop:e=>e.showPrizePop,status:e=>e.activity.status,userDrawResultDTO:e=>e.activity.userDrawResultDTO||{}}),Object(i.f)(["prizePop","prizeList","isWin","prizeInfo","concat"])),data:{statusMap:Object.freeze(c.m)},methods:Object(a.a)({},Object(i.g)(["TOGGLE_POP_VISIBLE"]),Object(i.e)(["GET_GOODS_SKU"]),{onClose(){this.TOGGLE_POP_VISIBLE({name:"showPrizePop",value:!1})},toHome(){Object(r.c)()},toCoupon(){Object(r.a)()},toMoney(){Object(r.d)()},toOrder(){var{orderNo:e}=this.data.userDrawResultDTO||{};Object(r.e)(e)},fetchGoods(){var{alias:e,actualId:t,img:o,title:a}=this.data.prizeInfo||{},s={id:t,alias:e,price:"0.00",picture:o,title:a};this.GET_GOODS_SKU({goods:s,buyText:"立即购买",type:"PAY"})},makePhone(){var{concat:e}=this.data;e&&wx.makePhoneCall({phoneNumber:e})},handleClick(){var{type:e}=this.data.prizePop.btnInfo,t=O[e];this.onClose(),t&&this[t]()},handleDesc(){var{isFail:e}=this.data.prizePop;e&&this.toHome()}})})}})); 
 			}); 	require("packages/ump/lottery-code/containers/prize-pop/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/share-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/share-pop/index.js';	define("packages/ump/lottery-code/containers/share-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1FLH",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"1FLH":function(e,t,s){s.r(t);var a=s("Fcif"),i=s("u8kV"),o=s("svh/"),r=s("TMo0"),c=s("DXqK"),n=s("TXmq"),h=s("5tio"),u=s("i+tm"),d=Object(h.a)("poster");Object(i.b)({mapData:Object(a.a)({},Object(o.h)(["showSheet","activity","pageQuery","userInfo"]),Object(o.f)(["prizeList"])),data:{showPoster:!1,posterUrl:"",actions:[{name:"邀请好友参与活动",type:"native",openType:"share",shareType:"native_custom"},{name:"生成邀请海报",type:"poster",shareType:"poster"}]},methods:Object(a.a)({},Object(o.g)(["TOGGLE_SHEET_SHOW"]),{generateQrCode(){if(this.data.posterUrl)return this.setYZData({showPoster:!0}),void this.onCancel();wx.showLoading({title:"海报生成中..."});var{shareVoucherAlias:e,endAt:t}=this.data.activity,s=Object(a.a)({},this.data.pageQuery,d,{voucherAlias:e}),{avatar:i,nickName:o}=this.data.userInfo,r={lotteryTime:Object(c.d)(t,"MM月DD日 HH:mm"),nickName:o,avatar:i,prizeInfo:this.data.prizeList,page:"packages/ump/lottery-code/index",query:s};Object(n.b)(r).then(e=>{wx.hideLoading(),this.setYZData({posterUrl:e.img,showPoster:!0}),this.onCancel()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"生成海报失败",icon:"none"})})},onSelect(e){var{type:t,shareType:s}=e.detail;Object(u.e)(s),"native"!==t&&this.generateQrCode()},onCancel(){this.TOGGLE_SHEET_SHOW()},onClose(){this.setYZData({showPoster:!1})},savePoster(){var{posterUrl:e}=this.data;e&&(wx.showLoading({title:"保存中"}),Object(r.a)("scope.writePhotosAlbum").then(()=>{this.saveShareImage(e).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.onClose()}).catch(e=>{wx.hideLoading(),wx.showToast({title:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{wx.hideLoading(),wx.showModal({content:"需要同意将分享图片保存到相册，点击确定后跳转至设置页操作",success:e=>{e.cancel||wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.savePoster()}})}})}))},saveShareImage:e=>new Promise((t,s)=>{wx.downloadFile({url:e,success(e){200===e.statusCode&&wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:t,fail:s})},fail:s})})})})},"5tio":function(e,t,s){s.d(t,"a",function(){return o});var a=s("8B9M"),i=Object(a.a)(),o=e=>{var t=(i.logger.getGlobal()||{}).user||{},s={is_share:1,share_cmpt:e};return t.uuid&&(s.from_uuid=t.uuid||""),s}},TMo0:function(e,t,s){t.a=e=>new Promise((t,s)=>{wx.getSetting({success:a=>{a.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:s})},fail:s})})}})); 
 			}); 	require("packages/ump/lottery-code/containers/share-pop/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/task-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/task-list/index.js';	define("packages/ump/lottery-code/containers/task-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FqhR",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FqhR:function(t,e,s){s.r(e);var O=s("Fcif"),a=s("u8kV"),i=s("svh/"),r=s("otsx");Object(a.b)({mapData:Object(O.a)({},Object(i.h)(["taskGoodsList"]),Object(i.f)(["taskList"])),methods:Object(O.a)({},Object(i.e)(["GET_GOODS_LIST","GET_CART_GOODS_NUM"]),Object(i.g)(["TOGGLE_POP_VISIBLE","SET_CURRENT_TASK"]),{handleClick(t){var{item:e}=t.target.dataset,{name:s,type:O,goodsIdList:a}=e;if(this.SET_CURRENT_TASK(e),O===r.o.GOODS&&!this.data.taskGoodsList.length){var i=JSON.stringify(a||[]);this.GET_GOODS_LIST({ids:i,type:"SET_TASK_GOODS"})}this.TOGGLE_POP_VISIBLE({name:s,value:!0})}})})}})); 
 			}); 	require("packages/ump/lottery-code/containers/task-list/index.js");
 		__wxRoute = 'packages/ump/lottery-code/containers/winner-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/containers/winner-list/index.js';	define("packages/ump/lottery-code/containers/winner-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GMNh",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{GMNh:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("u8kV"),n=a("svh/"),r=a("otsx");Object(s.b)({mapData:Object(i.a)({},Object(n.h)({status:t=>t.activity.status,isOpenRank:t=>t.activity.isOpenRank})),data:{rankPageNo:1,rankPageSize:10,rankingResult:[],lotteryPageNo:1,lotteryPageSize:10,lotteryResult:[]},ready(){this.data.isOpenRank&&this.getRankingResult(),this.getLotteryResult()},methods:Object(i.a)({},Object(n.e)(["GET_RESULT_LIST"]),{getRankingResult(){if(!this.rankFinished){var{rankPageNo:t,rankPageSize:e}=this.data;this.GET_RESULT_LIST({pageNo:t,pageSize:e,winType:1}).then(e=>{if(e){var{items:a,paginator:s}=e,n=(a||[]).map(t=>Object(i.a)({},t,{avatar:t.avatar||r.d})),o=this.data.rankingResult.concat(n);this.rankFinished=o.length>=s.totalCount,this.setYZData({rankPageNo:t+1,rankingResult:o})}else this.rankFinished=!0}).catch(t=>{this.rankFinished=!0,wx.showToast({title:t.msg||"获取排行榜中奖结果失败",icon:"none"})})}},getLotteryResult(){if(!this.lotteryFinished){var{lotteryPageNo:t,lotteryPageSize:e}=this.data;this.GET_RESULT_LIST({pageNo:t,pageSize:e,winType:2}).then(e=>{if(e){var{items:a,paginator:s}=e,n=(a||[]).map(t=>Object(i.a)({},t,{avatar:t.avatar||r.d})),o=this.data.lotteryResult.concat(n);this.lotteryFinished=o.length>=s.totalCount,this.setYZData({lotteryPageNo:t+1,lotteryResult:o})}else this.lotteryFinished=!0}).catch(t=>{this.lotteryFinished=!0,wx.showToast({title:t.msg||"获取抽奖中奖结果失败",icon:"none"})})}}})})}})); 
 			}); 	require("packages/ump/lottery-code/containers/winner-list/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/detail/index.js';	define("packages/ump/new-lottery/casino/components/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gyAu",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{gyAu:function(e,t,r){r.r(t);var a=r("rqVN"),s=r("ayF/"),i=r("v6dD");Object(a.b)({properties:{endDate:{type:Number,observer:"updateEndDate"},startDate:{type:Number,observer:"updateStartDate"},showDetail:{type:Boolean,value:!1},shopName:String,description:String,joinThresholdDesc:String,themeColor:{type:String,value:s.g}},data:{end:"",start:""},methods:{updateStartDate(e){var t=Object(i.b)(e,"YYYY-MM-DD HH:mm:ss");this.setYZData({start:t})},updateEndDate(e){var t=Object(i.b)(e,"YYYY-MM-DD HH:mm:ss");this.setYZData({end:t})},hideDetail(){this.triggerEvent("close")}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/detail/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/fail-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/fail-popup/index.js';	define("packages/ump/new-lottery/casino/components/fail-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kJw4",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{kJw4:function(e,t,s){s.r(t);var a=s("ayF/"),r=s("rqVN"),i={[a.i.END]:"活动已结束",[a.i.LACK_OF_POINTS]:"积分不足无法抽奖",[a.i.OTHER_TASKS]:"已经没有抽奖机会了"},o={[a.i.LACK_OF_POINTS]:"快去积分中心获取积分",[a.i.OTHER_TASKS]:"完成以下任务获取抽奖机会"},l=getApp();Object(r.b)({properties:{tasks:{type:Array,value:[],observer:"updateTasks"},openType:{type:String,value:"",observer:"updateText"},show:{type:Boolean,value:!1,observer:"handleLog"},recommendGoodsList:{type:Array,value:[]},orderJumpUrl:{type:Object,value:{}}},data:{title:"",desc:"",filteredTask:[]},methods:{close(){this.triggerEvent("close")},updateText(e){this.setYZData({title:i[e],desc:o[e],openType:e}),this.updateTasks(this.data.tasks)},updateTasks(e){var t=e.filter(e=>e.taskType===a.z.POINTS),s=e.filter(e=>e.taskType!==a.z.POINTS);this.setYZData({filteredTask:this.data.openType===a.i.LACK_OF_POINTS?t:s})},handleLog(){this.data.filteredTask.forEach(e=>{var t,s;l.logger.log({et:"view",ei:null==(t=a.A[e.taskType])?void 0:t.ei,en:null==(s=a.A[e.taskType])?void 0:s.name})})}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/fail-popup/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/list-container/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/list-container/index.js';	define("packages/ump/new-lottery/casino/components/list-container/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oTO6",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{oTO6:function(e,t,r){r.r(t);var a=r("rqVN"),o=r("WAgn"),s=r("ayF/");Object(a.b)({properties:{title:{type:String,value:"中奖名单"},themeColor:{type:String,value:s.g,observer:"setBackgroundWithAlpha"}},attached(){this.setBackgroundWithAlpha(this.data.themeColor)},methods:{setBackgroundWithAlpha(e){this.setYZData({backgroundWithAlpha:o.a.colorToRgba(e,.1)})}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/list-container/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/result/index.js';	define("packages/ump/new-lottery/casino/components/result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("90fj",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"90fj":function(e,a,t){t.r(a);var i=t("GFa9"),r=t("hHpg"),o=t("rqVN"),n=t("hIZB"),s=t("ayF/"),l=t("psOK"),p=t("zMoS"),d=getApp();Object(o.b)({properties:{showResult:{type:Boolean,value:!1},isWinning:{type:Boolean,value:!1},award:{type:Object,value:{},observer:"awardChange"},alias:String},data:{hasLink:!1,isImLink:!1,im:{sourceParam:"",businessId:""},title:"",desc:""},attached(){this.setYZData({backgroundPng:s.b,defaultImage:s.f}),this.data.isWinning||d.logger.log({et:"view",ei:"view_pop",en:"未中奖弹窗曝光"})},methods:{onContactBack:i.a.contactBack,awardChange(e){if(void 0===e&&(e={}),e){var a=!!Object(p.a)(e,"jumpUrl.link_url",""),t="chat"===Object(p.a)(e,"jumpUrl.link_type","");t&&d.getDefaultImData().then(e=>{this.setYZData({im:e})}),this.setYZData({hasLink:a,isImLink:t,buttonText:this.computedButtonText(e),title:e.awardType===s.a.PRESENT?e.awardName:e.prizeName,desc:e.awardType===s.a.PRESENT?"":e.prizeDesc})}},computedButtonText(e){var a=(null==e?void 0:e.awardType)||"";return d.globalData.isRetailApp?s.p[a]:s.o[a]},hidePopup(){this.triggerEvent("close")},handleClickMyGift(){d.logger.log({et:"click",ei:"verb_index_prize",en:"点击我的奖品"});var e=s.n+"?alias="+this.data.alias;wx.navigateTo({url:e})},handleUse(){d.logger.log({et:"click",ei:"verb_windows_use",en:"中奖后点击使用"});var{award:e}=this.data,{awardType:a}=e;if(d.globalData.isRetailApp&&[s.a.CODE,s.a.COUPON,s.a.COUPON_PACKAGE,s.a.POINTS].includes(a))return this.hidePopup(),void this.handleClickMyGift();var t=s.D[a];return a===s.a.COUPON||a===s.a.CODE?(this.hidePopup(),this.couponRedirectPath(e).then(e=>{e.isSwitchTab?i.a.switchTab({url:e.weappUrl}):i.a.navigate({url:e.weappUrl})})):t?(this.hidePopup(),void setTimeout(()=>{wx.navigateTo({url:t})},300)):Object(r.a)({message:"小程序暂不支持跳转到赠品页面",context:this})},couponRedirectPath(e){if(!e.fetchId){var a={weappUrl:e.awardType===s.a.COUPON?"/packages/user/coupon/list/index?type=promocard&title=我的优惠券":"/packages/user/coupon/list/index?type=promocode&title=我的优惠码"};return Promise.resolve(a)}return Object(l.b)({couponId:e.fetchId,groupType:e.awardType===s.a.COUPON?"card":"code"})},wander(){d.logger.log({et:"click",ei:"verb_windows_look",en:"未中奖点击去看看"});var{jumpUrl:e}=this.data.award,{link_type:a,extra_data:t={}}=e;if("weapplink"===a&&"2"===t.link_type){var{other_weapp_appid:i="",other_weapp_link:o=""}=t;return wx.navigateToMiniProgram({appId:i,path:o,fail(e){Object(r.a)(e.errMsg||"打开其他小程序失败")}})}Object(n.a)(a,e)},shareAfterWinning(){d.logger.log({et:"click",ei:"verb_windows_share",en:"中奖后点击分享"})},handleRoulette(){d.logger.log({et:"click",ei:"click_again",en:"再抽一次按钮点击"}),this.hidePopup(),this.triggerEvent("roulette")}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/result/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/roulette/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/roulette/index.js';	define("packages/ump/new-lottery/casino/components/roulette/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("F1AQ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{F1AQ:function(t,e,a){a.r(e);var i=a("a1Mm"),s=a("hHpg"),n=a("NERQ"),r=a("2wjL"),o=a("rqVN"),c=a("psOK"),l=a("WAgn"),u=a("ayF/"),h=getApp();Object(o.b)({properties:{alias:String,followExtraData:Object,costPoints:Number,animationList:Array,unWinningAward:Object,activityStatus:Number,startDate:Number,pointsName:String,tasks:Array,appTemplateType:{type:Number,observer(t){this.setYZData({authTypeList:t===u.l.COMMUNITY_DRAW?["mobile"]:[],authorizeScene:t===u.l.COMMUNITY_DRAW?"":"join_lottery"})}}},data:{btnCode:0,timer:null,curIndex:-1,joinTimes:0,joinAward:[],shareTimes:0,winningAward:[],isWinning:!1,showLogin:!1,showResult:!1,canJoinTomorrow:!1,showFollowPopup:!1,kdtId:0,redirectUrl:"",isOpenGuideLottery:!1,beforGuide:()=>{},showFailPopup:!1,authTypeList:[],authorizeScene:"join_lottery"},attached(){var t=h.getKdtId();c.a.checkOpenGuide().then(t=>{var{value:e}=t;this.setYZData({isOpenGuideLottery:e})}),this.unReactiveData={circleNum:0,targetPosition:0,currentCircle:0,interval:u.k.NORMAL},this.setYZData({statusEnum:u.u,showPointList:u.t,kdtId:t,beforGuide:()=>this.handleClickBtn()})},methods:{getStatus(){var t=h.getKdtId(),{alias:e}=this.properties;return c.a.checkStatus({alias:e,kdtId:t}).then(t=>{var e=t.joinTimeSurplus||0,a=t.shareTimeSurplus||0,i=t.canJoinTomorrow||!1,s=this.formatTasks(t.tasks||[]);this.setYZData({joinTimes:e,shareTimes:a,canJoinTomorrow:i}),this.triggerEvent("update-tasks",{tasks:s}),this.resetBtnStatus()}).catch(t=>{1605406003===t.code?this.setYZData({btnCode:u.u.UNSTART}):1605406002===t.code?this.setYZData({btnCode:u.u.END}):Object(s.a)({message:t.msg||"获取按钮状态失败",context:this})})},formatTasks:t=>(t.forEach(t=>{t.buttonText=t.finished?"已完成":u.w[t.taskType],t.imgUrl=u.y[t.taskType]}),t),resetLotteryInfo(){this.unReactiveData.currentCircle=0,this.unReactiveData.interval=u.k.NORMAL,this.setYZData({curIndex:-1,joinAward:[],isWinning:!1,winningAward:[]})},handleClickBtn(){if(h.logger.log({et:"click",ei:"verb_index_verb",en:"点击抽奖按钮"}),!this.unReactiveData.inLottery)return this.resetLotteryInfo(),this.joinLottery()},joinLottery(){var t=h.getKdtId(),{btnCode:e}=this.data,{alias:a,isOpenGuideLottery:i}=this.data;if(e!==u.u.UNSTART){if(e!==u.u.END){if(!(this.data.joinTimes<=0)){this.unReactiveData.inLottery=!0;var n=r.a.add("/packages/ump/new-lottery/casino/index",{alias:a,shopAutoEnter:1,kdt_id:t});return this.setYZData({redirectUrl:n}),c.a.joinLottery({alias:a,kdtId:t}).then(t=>{this.processLottery(t)}).catch(t=>{switch(t.code){case 1605406005:case 1605406006:Object(s.a)({message:"暂无抽奖机会，无法抽奖",context:this});break;case 1605406012:this.handlePointLack();break;case 1605406007:this.toggleFollowPopup();break;case 1605406008:case 1605406013:if(i)return this.resetBtnStatus(),Promise.reject(t);this.handleLevel();break;case 1605406009:case 1605406010:case 1605406011:this.handleLevel();break;case 1605406014:this.triggerEvent("open-wecom-qr-code-popup");break;default:Object(s.a)({message:(null==t?void 0:t.msg)||(null==t?void 0:t.message)||"抽奖失败",context:this});}this.resetBtnStatus()})}0===this.data.tasks.length?Object(s.a)("已无抽奖机会"):this.triggerEvent("open-fail-popup",{openType:u.i.OTHER_TASKS})}else this.triggerEvent("open-fail-popup",{openType:u.i.END});}else Object(s.a)("活动未开始")},handlePointLack(){var t,e,a=null==(t=this.data)||null==(e=t.tasks)?void 0:e.filter(t=>t.taskType===u.z.POINTS);this.triggerEvent("open-fail-popup",{showFailPopup:!0,openType:u.i.LACK_OF_POINTS,failPopupTasks:a})},toggleFollowPopup(){this.setYZData({showFollowPopup:!this.data.showFollowPopup})},handleLevel(){n.a.confirm({title:"",showCancelButton:!0,message:"抱歉，当前不符合抽奖条件，请先查看活动规则",confirmButtonText:"立即查看",cancelButtonText:"知道了",context:this}).then(()=>{this.triggerEvent("show-detail")})},processLottery(t){var{isWinning:e,awardList:a,joinAwardList:s}=t;a.forEach(t=>{t.imageUrl&&(t.imageUrl=Object(i.a)(t.imageUrl,"!120x120.jpg"))}),this.setYZData({isWinning:e,winningAward:a,joinAward:s});var n=this.calcPosition();this.unReactiveData.targetPosition=n,this.startScroll()},calcPosition(){var{isWinning:t,winningAward:e,animationList:a,unWinningAward:i}=this.data,s=t?e[0]:i,n=[];a.forEach((t,e)=>{t.id===s.id&&n.push(e)});var r=l.a.genRandom(n.length,0),o=n[r];return u.m[o]},startScroll(){var{interval:t}=this.unReactiveData,e=l.a.genRandom(u.c.RANGE,u.c.MIN);this.unReactiveData.circleNum=e,setTimeout(()=>{this.doAnimation()},t)},doAnimation(){var{curIndex:t}=this.data,{circleNum:e,targetPosition:a,currentCircle:i}=this.unReactiveData;if(t===a&&i===e){var{timer:s}=this.data;clearTimeout(s),this.triggerEvent("joined"),this.showLotteryResult(),setTimeout(()=>{this.getStatus()},100)}else{var n=(t+1)%u.v;this.unReactiveData.currentCircle=0===n&&-1!==t?i+1:i;var r=this.calcInterval(i,e,t,a),o=setTimeout(()=>{this.doAnimation()},r);this.setYZData({timer:o,curIndex:n})}},resetBtnStatus(){this.unReactiveData.inLottery=!1},calcInterval(t,e,a,i){var{interval:s}=this.unReactiveData,n=t*u.v+a,r=e*u.v+i;return s=n>u.q&&n+u.q<r?u.k.FAST:u.k.NORMAL,this.unReactiveData.interval=s,s},showLotteryResult(){var{isWinning:t,winningAward:e,unWinningAward:a}=this.data,i=t?e[0]:a;this.setYZData({resultAward:i,showResult:!0,curIndex:-1})},hideLotteryResult(){this.setYZData({showResult:!1})},handleShareSuccess(){h.logger.log({et:"click",ei:"vera_index_share",en:"点击分享按钮"});var{alias:t}=this.data;c.a.shareActivity({alias:t}).then(t=>{t?Object(s.a)({message:"分享成功",context:this}):Object(s.a)({message:"分享无效",context:this}),this.getStatus()}).catch(()=>{this.getStatus()})},afterGetGuide(t){var{detail:{needGuide:e,guideType:a}}=t;if(e){var i=this.getGuideDesc(a),s=this.getGuideBtnText(a);this.setYZData({guideDesc:i,guideBtnText:s})}else this.handleLevel()},getGuideDesc(t){switch(t){case u.j.FREE_LEVEL:return"注册会员";case u.j.PAID_LEVEL:return"成为会员";case u.j.FREE_CARD:return"领取权益卡";case u.j.PAID_CARD:return"购买权益卡";default:return"";}},getGuideBtnText(t){switch(t){case u.j.FREE_LEVEL:return"立即注册";case u.j.PAID_LEVEL:return"成为会员";case u.j.FREE_CARD:return"立即领卡";case u.j.PAID_CARD:return"立即购卡";default:return"";}}}})},NERQ:function(t,e,a){var i=[],s={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},n=Object.assign({},s);var r=t=>(t=Object.assign(Object.assign({},n),t),new Promise((e,a)=>{var s,n=(("function"==typeof t.context?t.context():t.context)||(s=getCurrentPages())[s.length-1]).selectComponent(t.selector);delete t.context,delete t.selector,n&&(n.setData(Object.assign({callback:(t,i)=>{"confirm"===t?e(i):a(i)}},t)),wx.nextTick(()=>{n.setData({show:!0})}),i.push(n))}));r.alert=t=>r(t),r.confirm=t=>r(Object.assign({showCancelButton:!0},t)),r.close=()=>{i.forEach(t=>{t.close()}),i=[]},r.stopLoading=()=>{i.forEach(t=>{t.stopLoading()})},r.currentOptions=n,r.defaultOptions=s,r.setDefaultOptions=t=>{n=Object.assign(Object.assign({},n),t),r.currentOptions=n},r.resetDefaultOptions=()=>{n=Object.assign({},s),r.currentOptions=n},r.resetDefaultOptions(),e.a=r}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/roulette/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/start-date/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/start-date/index.js';	define("packages/ump/new-lottery/casino/components/start-date/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6mQA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6mQA":function(e,t,s){s.r(t);var r=s("rqVN");Object(r.b)({properties:{startDate:{type:Number,observer:"checkShowStartTime"}},data:{countDownTime:0,showStartTime:!1},methods:{timeChange(e){var{detail:t}=e;t.hours<10&&(t.hours="0"+t.hours),t.minutes<10&&(t.minutes="0"+t.minutes),t.seconds<10&&(t.seconds="0"+t.seconds),this.setYZData({timeData:t},{immediate:!0})},checkShowStartTime(e){var t=e-+new Date;this.setYZData({showStartTime:t>0,countDownTime:t})}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/start-date/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/task-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/task-item/index.js';	define("packages/ump/new-lottery/casino/components/task-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ow1d",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Ow1d:function(e,a,r){r.r(a);var t=r("ayF/"),i=r("hHpg"),l=r("hIZB"),p=r("rqVN"),o=r("RY8z"),s=getApp();Object(p.b)({properties:{themeColor:{type:String,value:""},tasks:{type:Array,value:[]},orderJumpUrl:{type:Object,value:{}}},data:{showTaskPop:!1,openType:""},attached(){var e;null==(e=this.data.tasks)||e.forEach(e=>{var a,r;s.logger.log({et:"view",ei:null==(a=t.A[e.taskType])?void 0:a.ei,en:null==(r=t.A[e.taskType])?void 0:r.name})})},methods:{handleBtnClick(e){var a,r,{taskType:p}=e.currentTarget.dataset;if(s.logger.log({et:"click",ei:null==(a=t.x[p])?void 0:a.ei,en:null==(r=t.x[p])?void 0:r.name}),p===t.z.POINTS){var n=t.D[4];wx.navigateTo({url:n})}else if(p===t.z.ORDER){var{link_type:d,extra_data:u={}}=this.data.orderJumpUrl;if(d||u.link_type||o.a.switchTab({url:"/packages/home/dashboard/index"}),"weapplink"===d&&"2"===u.link_type){var{other_weapp_appid:v="",other_weapp_link:c=""}=u;return wx.navigateToMiniProgram({appId:v,path:c,fail(e){Object(i.a)(e.errMsg||"打开其他小程序失败")}})}Object(l.a)(d,this.data.orderJumpUrl)}}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/task-item/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.js';	define("packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yFzc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{yFzc:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{show:{type:Boolean,value:!1},wecomCustomerQrCode:{type:String,value:""}},methods:{close(){this.triggerEvent("close")}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/wecom-qr-code-popup/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/components/winner/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/components/winner/index.js';	define("packages/ump/new-lottery/casino/components/winner/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dbLM",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{dbLM:function(e,s,t){t.r(s);var r=t("rqVN"),a=t("ayF/");Object(r.b)({properties:{title:{type:String,value:"中奖名单"},winners:Array,themeColor:{type:String,value:a.g}},attached(){this.setYZData({isCollapse:!0})},data:()=>({isCollapse:!0}),methods:{toggleCollapseWinner(){this.setYZData({isCollapse:!this.data.isCollapse})}}})}})); 
 			}); 	require("packages/ump/new-lottery/casino/components/winner/index.js");
 		__wxRoute = 'packages/ump/share-benefit/components/share-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/share-benefit/components/share-card/index.js';	define("packages/ump/share-benefit/components/share-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("U+IA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"U+IA":function(t,e,i){i.r(e);var a=i("Fcif"),r=i("rqVN"),s=i("q29p"),n=i.n(s),o=i("jmjq"),d=i.n(o),h=i("9Bnu"),c=i("2wjL"),l=i("jA1y"),g=getApp();Object(r.b)({data:{imgShowTop:"https://img01.yzcdn.cn//upload_files/2020/08/31/FrftAZP3DsU3m3-mMEWMCnY0ELMi.png!middle.webp",startAt:0,endAt:0,shareNum:0,shopInfo:{},reward:{},validTime:"",preferentialType:0,PreferentialType:{DENOMINATIONS:1,DISCOUNT:2,CONVERSION:3},RewardType:{COUPON:1,POINTS:2},couponTitle:"无门槛使用",denominations:0,discount:"",hasLogin:!1,activityAlias:"",shareTag:"",rewardTimes:0,rewardList:[]},properties:{activityInfo:{type:Object,observer(t){t&&this.getShareActivity(t)}},activityQuery:{type:Object,observer(t){t&&(this.setMyRewardUrl(t),this.getShareTag({activityAlias:t.umpAlias}),this.getMyReward({activityId:t.activityId}))}}},attached(){g.getShopInfo().then(t=>{this.setYZData({shopInfo:t})}),this.checkLogin()},methods:{getShareActivity(t){this.setYZData({startAt:n()(t.startAt,"YYYY-MM-DD HH:mm:ss"),endAt:n()(t.endAt,"YYYY-MM-DD HH:mm:ss"),shareNum:t.shareNum,reward:t.reward});var{couponGroupInfo:e}=t.reward;if(e){var{validTimeCopywriting:i="",preferentialType:a=0}=e;this.setYZData({validTime:i,preferentialType:a,denominations:this.getDenominations(e),discount:this.getDiscount(e),couponTitle:this.getCouponTitle(e)})}},formatCent:t=>d()(t,!0,!1).replace(/\.?0+$/,""),getCouponTitle(t){return t.condition>0?"满"+this.formatCent(t.condition)+"元使用":"无门槛使用"},getDenominations(t){if(t.denominations>0){var e=this.formatCent(t.denominations);return t.valueRandomTo>0?e+"-"+this.formatCent(t.valueRandomTo):e}return 0},getDiscount:t=>t.discount>0?""+t.discount/10:"",onLoginClick(){this.getShareTag({activityAlias:this.data.activityQuery.umpAlias}),this.setData({hasLogin:!0})},checkLogin(){Object(h.a)().then(t=>{var e=!!t.mobile;e&&this.onLoginClick(),this.setData({hasLogin:e})})},onShareCallback(){g.logger.log({et:"click",ei:"wx_video_share_click",en:"视频号分享有礼分享好友",pt:"wxvideoGoodsDetail",params:{activity_id:this.data.activityQuery.activityId,kdt_id:this.data.activityQuery.kdtId}})},getShareTag(t){return Object(l.c)({path:"/wscdeco/ump/activity/get-share-tag.json",data:t,method:"POST"}).then(e=>{var{alias:i}=e;this.triggerEvent("set-share-tag",{shareTag:i}),this.setYZData({activityAlias:t.activityAlias,shareTag:i})})},setMyRewardUrl(t){var e=JSON.parse(JSON.stringify(t));(null==e?void 0:e.wxVideo)&&delete e.wxVideo,e.goMyReward=1,this.myRewardUrl=c.a.add("/packages/ump/share-benefit/index",Object(a.a)({},e))},toMyReward(){wx.navigateTo({url:this.myRewardUrl})},getMyReward(t){return Object(l.c)({path:"/wscindustry/share-encourage/findShareDetailPage.json",data:t}).then(t=>{this.setYZData({rewardTimes:t.rewardTimes,rewardList:t.content})})},achieveNum(t){var e;return(null==(e=t.sharedUserList)?void 0:e.length)>=t.shareNum},isSended:t=>1===t.senderStatus}})}})); 
 			}); 	require("packages/ump/share-benefit/components/share-card/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/components/activity-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/components/activity-info/index.js';	define("packages/ump/split-coupon-friend/components/activity-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EkWg",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EkWg:function(t,e,a){a.r(e);var i=a("Fcif"),o=a("u8kV"),s=a("svh/"),n=a("A2ad"),c=a("dUha"),r=getApp();Object(o.b)({mapData:Object(i.a)({},Object(s.h)(["activityInfo","groupEndTime","groupInfo","voucherAlias","hasResult"]),Object(s.f)(["activityStatusType","isFinishedBeforeJoin","shareCopyText","helpedNum","activityStatus","couponInfo","helpGroupCouponInfo","startDistanceTim","helpDistanceTime"])),methods:Object(i.a)({},Object(s.g)(["SET_GROUP_END_TIME","SET_VOUCHER_ALIAS","SET_SHEET_SHOW"]),{goHome(){wx.reLaunch({url:"/packages/home/dashboard/index"})},handleClickBtn(t){var e=t.currentTarget.dataset.button,{type:a}=e;switch(a){case"GO_HOME":this.goHome();break;case"INVITE":this.invite();break;case"USE_COUPON":this.useCoupon();}},useCoupon(){var t,e,a,i=null!=(t=null==(e=this.data.groupInfo.groupVoucherDTO)||null==(a=e.userCouponDTO)?void 0:a.fetchId)?t:0;Object(n.a)(i)},startNew(){wx.navigateTo({url:"/packages/ump/split-coupon-friend/index?alias="+this.data.activityInfo.alias})},join(){var t=this;return Object(c.h)({alias:this.data.activityInfo.alias}).then(async function(e){void 0===e&&(e={}),t.data.voucherAlias&&t.data.voucherAlias!==e.voucherAlias?t.startNew():(t.SET_GROUP_END_TIME(e.groupEndTime),t.SET_VOUCHER_ALIAS(e.voucherAlias),t.invite())}).catch(function(e){void 0===e&&(e={}),100003029!==e.code?1000030404!==e.code?wx.showToast({title:e.msg||"发起失败",icon:"none"}):t.startNew():wx.showToast({title:"已经超过\n发起次数限制",icon:"none"})})},handleClickAvatar(){var t,e,a=null!=(t=null==(e=this.data.activityStatus.button)?void 0:e.type)?t:"";"INVITE"===a&&this.invite(),"JOIN"===a&&this.join()},invite(){r.yzlogInstance&&r.yzlogInstance.log({et:"click",ei:"click_sharecoupon",en:"点击邀请好友"}),this.SET_SHEET_SHOW(!0)}})})}})); 
 			}); 	require("packages/ump/split-coupon-friend/components/activity-info/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/components/friend-avatar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/components/friend-avatar/index.js';	define("packages/ump/split-coupon-friend/components/friend-avatar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("y2GE",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{y2GE:function(e,t,r){r.r(t);var a=r("Fcif"),s=r("u8kV"),i=r("svh/");Object(s.b)({properties:{disabled:Boolean},data:{},mapData:Object(a.a)({},Object(i.h)(["groupInfo","activityInfo"]),Object(i.f)(["totalNum","avatarStyle","helpUsers"])),methods:{handleClickAvatar(e){var{index:t}=e.currentTarget.dataset;this.data.helpUsers[t]&&this.data.helpUsers[t].userPicture||this.triggerEvent("clickAvatar")}}})}})); 
 			}); 	require("packages/ump/split-coupon-friend/components/friend-avatar/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/components/friend-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/components/friend-popup/index.js';	define("packages/ump/split-coupon-friend/components/friend-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NdVT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{NdVT:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("u8kV"),o=a("svh/"),c=a("A2ad"),l=a("dUha"),n=getApp();Object(i.b)({properties:{disabled:Boolean},data:{show:!0},mapData:Object(s.a)({},Object(o.h)(["activityInfo","voucherAlias","friendShow","helpResult"]),Object(o.f)(["statusInfo","helpResultStatus","coupon"])),methods:Object(s.a)({},Object(o.g)(["SET_HELP_RESULT","SET_FERIEND_SHOW"]),{handleClickCoupon(){var e,t,a,s=null!=(e=null==(t=this.data.helpResult)||null==(a=t.winCoupon)?void 0:a.fetchId)?e:0;Object(c.a)(s)},handleHelp(){n.yzlogInstance&&n.yzlogInstance.log({et:"click",ei:"click_help",en:"点击助力"}),Object(l.g)({voucherAlias:this.data.voucherAlias,alias:this.data.activityInfo.alias}).then(e=>{this.SET_HELP_RESULT(e)}).catch(e=>{wx.showToast({icon:"none",title:e||"助力失败，稍后重试"})})},goHome(){wx.reLaunch({url:"/packages/home/dashboard/index"})},closePop(){this.SET_FERIEND_SHOW(!1)},hendleBtnClick(e){var t=e.currentTarget.dataset.button,{type:a}=t;switch(a){case"goHome":this.goHome();break;case"startNew":this.startNew();}},handleSubButtonClick(e){var t=e.currentTarget.dataset.button,{type:a}=t;switch(a){case"GO_HOME":this.goHome();}},startNew(){wx.navigateTo({url:"/packages/ump/split-coupon-friend/index?alias="+this.data.activityInfo.alias})}})})}})); 
 			}); 	require("packages/ump/split-coupon-friend/components/friend-popup/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/components/recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/components/recommend/index.js';	define("packages/ump/split-coupon-friend/components/recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("W8ga",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{W8ga:function(e,a,r){r.r(a);var s=r("Fcif"),t=r("u8kV"),i=r("svh/"),o=r("NDSq"),d=r("2wjL");Object(t.b)({mapData:Object(s.a)({},Object(i.f)(["formatRecommendGoods"])),methods:{gotoGoodsDetail(e){var{item:a,index:r}=e.currentTarget.dataset,{alias:s,algs:t}=a,i=Object(o.c)(r),c=d.a.add("/packages/goods/detail/index",{alias:s,banner_id:i,alg:t});wx.navigateTo({url:c})}}})}})); 
 			}); 	require("packages/ump/split-coupon-friend/components/recommend/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/components/rule/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/components/rule/index.js';	define("packages/ump/split-coupon-friend/components/rule/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Fsap",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Fsap:function(e,s,t){t.r(s);var a=t("Fcif"),i=t("u8kV"),r=t("svh/");Object(i.b)({mapData:Object(a.a)({},Object(r.h)(["activityInfo","shopName"]),Object(r.f)(["rules"])),data:{rulesVisible:!1},methods:{toggleRules(){this.setYZData({rulesVisible:!this.data.rulesVisible})}}})}})); 
 			}); 	require("packages/ump/split-coupon-friend/components/rule/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/components/share-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/components/share-pop/index.js';	define("packages/ump/split-coupon-friend/components/share-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/hIX",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/hIX":function(e,t,s){s.r(t);var a=s("Fcif"),o=s("u8kV"),i=s("svh/"),h=s("TMo0"),r=s("i+tm"),n=s("dUha"),c=s("jmjq"),u=s.n(c);Object(o.b)({data:{showPoster:!1,posterUrl:"",actions:[{name:"微信",type:"native",openType:"share",shareType:"native_custom",icon:"wechat",url:""},{name:"分享海报",type:"poster",shareType:"poster",icon:"poster"}]},mapData:Object(a.a)({},Object(i.h)(["sheetShow","shopName","activityInfo"]),Object(i.f)(["weappSharePath"])),methods:Object(a.a)({},Object(i.g)(["SET_SHEET_SHOW"]),{generateQrCode(){var e;if(this.data.posterUrl)return this.setYZData({showPoster:!0}),void this.onCancel();wx.showLoading({title:"海报生成中..."}),Object(n.c)({shopName:this.data.shopName,page:this.data.weappSharePath,coupon:{value:+u()(null==(e=this.data.activityInfo.startGroupCoupon)?void 0:e.amount,!0,!1),unit:"元"}}).then(e=>{var{img:t}=e;wx.hideLoading(),this.setYZData({showPoster:!0,posterUrl:t})}).catch(e=>{wx.hideLoading(),wx.showToast({title:e,icon:"none"})})},onSelect(e){var{type:t,shareType:s}=e.detail;Object(r.e)(s),"poster"===t&&(this.SET_SHEET_SHOW(!1),this.generateQrCode())},onCancel(){this.SET_SHEET_SHOW(!1)},onClose(){this.setYZData({showPoster:!1})},savePoster(){var{posterUrl:e}=this.data;e&&(wx.showLoading({title:"保存中"}),Object(h.a)("scope.writePhotosAlbum").then(()=>{this.saveShareImage(e).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.onClose()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{wx.hideLoading(),wx.showModal({content:"需要同意将分享图片保存到相册，点击确定后跳转至设置页操作",success:e=>{e.cancel||wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.savePoster()}})}})}))},saveShareImage:e=>new Promise((t,s)=>{wx.downloadFile({url:e,success(e){200===e.statusCode&&wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:t,fail:s})},fail:s})})})})},TMo0:function(e,t,s){t.a=e=>new Promise((t,s)=>{wx.getSetting({success:a=>{a.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:s})},fail:s})})}})); 
 			}); 	require("packages/ump/split-coupon-friend/components/share-pop/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/components/start-time/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/components/start-time/index.js';	define("packages/ump/split-coupon-friend/components/start-time/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+Q+I",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+Q+I":function(e,s,r){r.r(s);var t=r("Fcif"),i=r("u8kV"),u=r("QBT5"),a=r("NDSq"),n=r("svh/");Object(i.b)({properties:{time:{type:Number,value:0},friend:{type:Boolean}},mapData:Object(t.a)({},Object(n.f)(["needFriend"])),data:{timeData:{},ONE_DAY:u.b},methods:{onChange(e){var s=e.detail;s&&(s.hours=s.hours<10?"0"+s.hours:s.hours,s.minutes=s.minutes<10?"0"+s.minutes:s.minutes,s.seconds=s.seconds<10?"0"+s.seconds:s.seconds),this.setYZData({timeData:s})},onCountDownFinish(){var e=Object(a.d)();wx.redirectTo({url:"/"+e})}}})}})); 
 			}); 	require("packages/ump/split-coupon-friend/components/start-time/index.js");
 		__wxRoute = 'packages/ump/wine-tasting/components/abnormal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/wine-tasting/components/abnormal/index.js';	define("packages/ump/wine-tasting/components/abnormal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("Pesu",{Pesu:function(e,r){Component({data:{},properties:{tips:{type:String,value:"活动已被删除"}}})}}); 
 			}); 	require("packages/ump/wine-tasting/components/abnormal/index.js");
 		__wxRoute = 'packages/ump/wine-tasting/components/applied-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/wine-tasting/components/applied-popup/index.js';	define("packages/ump/wine-tasting/components/applied-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PG2G",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{PG2G:function(e,t,s){s.r(t);var a=s("MLLI"),n=s("bsB/"),i=s("N2ab"),o=s("DXKY"),c=s("amjV"),r=s("4gzz");Component({data:{statusBarHeight:0,navHeight:0,showSubscribeMask:!1},properties:{show:{type:Boolean,value:!1,observer(e){e&&this.setData({info:c.a.activeInfo})}}},attached(){this.init()},methods:{init(){Object(a.a)().then(e=>{var{statusBarHeight:t,system:s}=e,a=32;a+=~s.indexOf("iOS")?12:16,this.setData({statusBarHeight:t,navHeight:a})}),o.a.off("wine-tasting:applySuccess",this.subscribe.bind(this)),o.a.on("wine-tasting:applySuccess",this.subscribe.bind(this))},onClose(){this.triggerEvent("close")},toggleSubscribeMask(e){this.setData({showSubscribeMask:e})},doSubscribe(){},subscribe(){var{id:e}=c.a.activeInfo;Promise.all([Object(i.b)(),new Promise(t=>{var s={scene:"tasting_remind_scene",needAlwaysToast:!1,logParam:{name:"品鉴会消息订阅成功",activityId:e},successCallBack:e=>{t(e)},showCallBack:()=>{this.toggleSubscribeMask(!0)},closeCallBack:()=>{this.toggleSubscribeMask(!1)}};Object(n.c)(s)})]).then(t=>{var[s=[],a=[]]=t;null!=a&&a.length&&s.forEach(t=>{a.includes(t.templateId)&&Object(i.e)({activityId:e,bizId:r.a,subBizId:"tastingActivityStartRemind"===t.templateName?r.c.start:r.c.singIn,isOpen:1})})})}}})},"bsB/":function(e,t,s){s.d(t,"c",function(){return r}),s.d(t,"a",function(){return l}),s.d(t,"b",function(){return u});var a=s("hHpg"),n=s("KDJo"),i=s("eCH0"),o=getApp(),c=function(e){return o.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function r(e){var{scene:t="",pageId:s=null,needAlwaysToast:r=!1,successCallBack:l=null,rejectCallBack:u=null,failCallBack:p=null,showCallBack:b=null,closeCallBack:m=null,logParam:h={}}=e,d=Object.keys(h).length>0;r&&wx.showLoading(),Promise.all([o.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),o.getShopInfo()]).then(e=>{var[{value:a},{shopMetaInfo:o={}}]=e;return Object(n.c)(o)&&a&&null!==s?Promise.all([c(t),Object(i.c)(s)]).then(e=>{var[{templateIdList:t=[]},{templateList:s=[]}]=e;return[...t.map(e=>({templateId:e})),...s]}):c(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(i.d)({templates:e,onSuccess:s=>{var n,i=!1;for(var c in s)if("errMsg"!==c&&"reject"===s[c]){i=!0;break}i&&u&&u();var r,{acceptTemplateIdList:b=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var s in e)"errMsg"!==s&&"accept"===e[s]&&t.push(s)}catch(e){}return{acceptTemplateIdList:t}}(s);if(b&&b.length)return d&&(null==(r=o.logger)||r.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:h})),function(e){var{scene:t="",templateIdList:s=[]}=e;return o.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(s)}})}({scene:t,templateIdList:b}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?l&&l(b):Object(a.a)("授权失败")}).catch(()=>{Object(a.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:s,itemSettings:a}=t.subscriptionsSetting,n=e.every(e=>"reject"===(null==a?void 0:a[e.templateId]));!s||n?null==p||p():null==m||m()}).catch(()=>{null==m||m()}),d&&(null==(n=o.logger)||n.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:h}))},onFail:()=>{p&&p()},onShowTips:()=>{var e;r&&Object(a.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),d&&(null==(e=o.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:h})),b&&b()},onCloseTips:()=>{m&&m()}}):m&&m()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function l(e){var{scene:t=""}=e;return new Promise(e=>{o.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{o.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},eCH0:function(e,t,s){s.d(t,"a",function(){return a}),s.d(t,"c",function(){return i}),s.d(t,"b",function(){return o}),s.d(t,"d",function(){return c}),s.d(t,"e",function(){return b});var a={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},n=s("jA1y");function i(e){return Object(n.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function o(e){return Object(n.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function c(e){var t,s,a;void 0===e&&(e={});var i=null==(t=e.templates)||null==(s=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:s.filter(e=>null==e?void 0:e.templateId),o=i.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(o)||!o.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var c=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),r=getApp();null==(a=r.logger)||a.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:o,success:t=>{var s,a,c=o.some(e=>"accept"===t[e]);if(c){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var b,m=i.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(m.length)s=m,Object(n.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:s}}),null==(b=r.logger)||b.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(a=r.logger)||a.log({et:"click",ei:c?"accept_msg_subscribe":"reject_msg_subscribe",en:c?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var s,a="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?a="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(s=o,Object(n.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:s}})),e.noToast||wx.showToast({title:a,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{c&&clearTimeout(c),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var r=s("KDJo"),l=s("2xJD"),u=s("YehF"),p=getApp();function b(e){var t,{pageId:s,scene:a,subscribePage:i,subscribeType:o,authorizationType:b,windowType:m,options:h,supportRetail:d=!0,noToast:g=!0}=e,{next:v}=h||{},w=p.globalData.hasSubscribedByApp||0;w&&w>=3?v():Object(n.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(r.e)(e)&&!Object(l.c)(e),f=d&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||f){if(s||(t&&(s=3),f&&(s=5)),s&&a)return Object(n.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(n.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:s,scene:a,windowType:m,authorizationType:b}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,a)=>{var{onSuccess:r,onFail:l,onComplete:u,onShowTips:d,onCloseTips:v}=h;c({pageId:s,templates:e,noToast:g,onSuccess:e=>{var s,a;(r&&r(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(n.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:b}),null==(s=p.logger)||s.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:i,subscribe_type:o}}),t()):null==(a=p.logger)||a.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:i,subscribe_type:o}})},onFail:e=>{l&&l(),a(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;d&&d(),t=w+1,p.globalData.hasSubscribedByApp=t,(e=>{Object(n.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:m}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:i,subscribe_type:o}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}}})); 
 			}); 	require("packages/ump/wine-tasting/components/applied-popup/index.js");
 		__wxRoute = 'packages/ump/wine-tasting/components/desc-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/wine-tasting/components/desc-card/index.js';	define("packages/ump/wine-tasting/components/desc-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("KOs2",{KOs2:function(e,t){Component({properties:{info:{type:Object,value:{}}},methods:{handleLocation(){var{activityAddress:e={},addressStr:t}=this.data.info;e.lat&&e.lng&&wx.openLocation({latitude:+e.lat,longitude:+e.lng,name:t,address:t,scale:18})}}})}}); 
 			}); 	require("packages/ump/wine-tasting/components/desc-card/index.js");
 		__wxRoute = 'packages/ump/wine-tasting/components/submit-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/wine-tasting/components/submit-popup/index.js';	define("packages/ump/wine-tasting/components/submit-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kmRt",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{kmRt:function(t,e,o){o.r(e);var a=o("Fcif"),i=o("4gzz"),n=o("N2ab"),s=o("O3h0"),r=o("amjV");Component({data:{info:{mobile:"",name:"",company:"",position:""},error:{name:"",mobile:"",company:"",position:""},themeColor:"#C8A65F",popupBottom:0,contentTop:300,focus:"",loading:!1},properties:{show:{type:Boolean,value:!1,observer(t){t?setTimeout(()=>{var t=this.createSelectorQuery(),{statusBarHeight:e}=wx.getSystemInfoSync();t.select("#activity-apply-content-id").boundingClientRect(),t.exec(t=>{if(t&&t.length){var{top:o=0}=t[0]||{};this.setData({contentTop:o-(e+46)})}})},500):(this.setData({popupBottom:0}),wx.hideKeyboard())}},activityInfo:{type:Object,value:{},observer(t){this.setData({info:Object(a.a)({},this.data.info,{mobile:null==t?void 0:t.mobile})})}}},attached(){Object(s.a)().then(t=>{this.setData({themeColor:t})}),wx.offKeyboardHeightChange(),wx.onKeyboardHeightChange(t=>{t.height>this.data.contentTop?setTimeout(()=>{this.setData({popupBottom:this.data.contentTop})},80):setTimeout(()=>{this.setData({popupBottom:t.height})},80)})},methods:{validator(){var{info:t,activityInfo:{applySettingObj:e}}=this.data,o=!1,a={name:"",mobile:"",company:"",position:""};return t.name||(a.name="请输入姓名"),t.mobile?i.b.phone.test(t.mobile)||(a.mobile="手机号格式有误"):a.mobile="请输入手机号",t.company||"true"!==(null==e?void 0:e.company)||(a.company="请输入公司名称"),t.position||"true"!==(null==e?void 0:e.position)||(a.position="请输入职位名称"),Object.keys(a).forEach(t=>{a[t]&&(o=!0)}),this.setData({error:a}),o},onSubmit(){if(!this.validator()){var t;this.setData({loading:!0});var{alias:e,kdtId:o,promotionAlias:i}=this.data.activityInfo,l=+(null==(t=r.a.query)?void 0:t.promoter_id);Object(n.d)(Object(a.a)({alias:e,shopId:+o,promoterId:l,spreadVoucherAlias:i},this.data.info)).then(()=>{this.triggerEvent("afterSubmit",!0)}).catch(t=>{Object(s.b)(t.msg,"none"),this.triggerEvent("afterSubmit",!1)}).finally(()=>{this.setData({loading:!1})})}},onClose(){this.triggerEvent("close")},onChange(t){var e,o=t.currentTarget.dataset.name;this.setData({info:Object(a.a)({},this.data.info,{[o]:null==(e=t.detail)?void 0:e.replace(/[\r\n]/g,"")})})},inputClick(t){var e=t.currentTarget.dataset.name;this.setData({focus:e})}}})}})); 
 			}); 	require("packages/ump/wine-tasting/components/submit-popup/index.js");
 		__wxRoute = 'packages/ump/fission/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/fission/index.js';	define("packages/ump/fission/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uum+",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"uum+":function(s,i,e){e.r(i);var r=e("2wjL"),t=e("qJXH");Object(t.b)({data:{src:""},onLoad(s){void 0===s&&(s={}),this.orderNo=s.order_no,this.fissionId=s.fissionId,s.sharer?this.setYZData({src:r.a.add("https://h5.youzan.com/wscump/fission/share",{orderNo:s.order_no,fissionId:s.fissionId})}):this.setYZData({src:r.a.add("https://h5.youzan.com/wscump/fission/detail",{orderNo:s.order_no,fissionId:s.fissionId})})},onShareAppMessage(){var s=this.shareLinkImgUrl||"https://img01.yzcdn.cn/public_files/a1f754e856b5d7ffdad8cc96dd98b9c0.jpg";return this.redirectLink.length>0&&setTimeout(()=>{this.setYZData({src:this.redirectLink})},1e3),{imageUrl:s,title:""+(this.customShareDesc||"送你一个优惠券大礼包"),path:"/packages/ump/fission/index?order_no="+this.orderNo+"&fissionId="+this.fissionId}},onPostMessage(s){var i=(s.detail||{}).data||[];i.length&&i.forEach(s=>{var{type:i,config:e={}}=s;if("Fission.share"===i){var{nickName:r,customShareDesc:t,shareLinkImgUrl:a,redirectLink:o}=e;this.nickName=r,this.customShareDesc=t,this.shareLinkImgUrl=a,this.redirectLink=o}})}})}})); 
 			}); 	require("packages/ump/fission/index.js");
 		__wxRoute = 'packages/ump/carve-coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/carve-coupon/index.js';	define("packages/ump/carve-coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1yKP",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"1yKP":function(t,e,a){a.r(e);var i=a("Fcif"),s=a("qJXH"),r=a("2wjL"),c=a("a1Mm"),o=a("Yt9W"),n=a("svh/"),u=a("QrL0"),h=a("5tio"),I=Object(h.a)("native_custom"),_=getApp();Object(s.a)(Object(i.a)({store:()=>(u.a.name="split-coupon"+new Date/1e3,u.a),mapData:Object(i.a)({},Object(n.h)(["backgroundStyle","showShare","nickName","activity","customConfig","queryOptions"]),Object(n.f)(["activityCardInfo"])),onLoad(t){void 0===t&&(t={}),this.$log={act_type:"10006",act_id:t.activityId},this.initData(t)}},Object(n.e)(["GET_USER_LIST","INIT_ACTIVITY_INFO"]),Object(n.g)(["SET_SHARE_VISIBLE","SET_QUERY_OPTIONS","SET_SHOP_NAME"]),{initData(t){_.getShopInfo().then(t=>{var e=t.shop_name;wx.setNavigationBarTitle({title:e}),this.SET_SHOP_NAME(e)}),this.SET_QUERY_OPTIONS(t),this.fetchActivityInfo()},fetchActivityInfo(){this.INIT_ACTIVITY_INFO(),this.GET_USER_LIST()},onShareAppMessage(){var{queryOptions:t,customConfig:e,activity:a}=this.data,{shareCardType:s,shareCardImage:n,isCustomShareCardDesc:u,shareCardDesc:h}=e,{totalMoney:_,hordeId:d}=a,p=d?{hordeId:d}:{},O=2===s?n:"https://img01.yzcdn.cn/public_files/11837ba17ab7cb986b50377c50f4be81.png",T=(this.data.nickName||"你的好友")+"邀你瓜分"+_+"元礼包，快来！",b=Object(c.a)(O,"!730x0.jpg"),S=u?h:T;return o.b.processShareData({title:S,path:r.a.add("packages/ump/carve-coupon/index",Object(i.a)({},t,p,I)),imageUrl:b,success:()=>{wx.showToast({title:"邀请发送成功",icon:"success"})}})},onPullDownRefresh(){this.INIT_ACTIVITY_INFO()}}))},"5tio":function(t,e,a){a.d(e,"a",function(){return r});var i=a("8B9M"),s=Object(i.a)(),r=t=>{var e=(s.logger.getGlobal()||{}).user||{},a={is_share:1,share_cmpt:t};return e.uuid&&(a.from_uuid=e.uuid||""),a}}})); 
 			}); 	require("packages/ump/carve-coupon/index.js");
 		__wxRoute = 'packages/ump/integral-store/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/integral-store/index.js';	define("packages/ump/integral-store/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("dNmK",{dNmK:function(r,e){Page({onLoad(r){getApp().onPageNotFound({path:this.route,query:r})}})}}); 
 			}); 	require("packages/ump/integral-store/index.js");
 		__wxRoute = 'packages/ump/integral-store/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/integral-store/coupon/index.js';	define("packages/ump/integral-store/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("wW59",{wW59:function(r,e){Page({onLoad(r){getApp().onPageNotFound({path:this.route,query:r})}})}}); 
 			}); 	require("packages/ump/integral-store/coupon/index.js");
 		__wxRoute = 'packages/ump/pintuan/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/pintuan/detail/index.js';	define("packages/ump/pintuan/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("TVq8",{TVq8:function(r,e){Page({onLoad(r){getApp().onPageNotFound({path:this.route,query:r})}})}}); 
 			}); 	require("packages/ump/pintuan/detail/index.js");
 		__wxRoute = 'packages/ump/pintuan/playing-instruction/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/pintuan/playing-instruction/index.js';	define("packages/ump/pintuan/playing-instruction/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WB7Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{WB7Z:function(a,r,t){t.r(r);var e=t("qJXH"),s=t("2wjL");Object(e.b)({data:{path:"/wscump/groupon/guide"},onLoad(a){var r=s.a.add(this.data.path,a);this.setYZData({path:r})}})}})); 
 			}); 	require("packages/ump/pintuan/playing-instruction/index.js");
 		__wxRoute = 'packages/ump/bargain-purchase/home/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/bargain-purchase/home/index.js';	define("packages/ump/bargain-purchase/home/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("by+7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"by+7":function(e,r,a){a.r(r);var s=a("qJXH"),u=a("hHpg"),i=a("2wjL"),d=a("GFa9"),n=getApp();Object(s.b)({onLoad(e){var{sponsorId:r}=e;if(!r||"undefined"===r)return Object(u.a)("错误的参数"),void n.logger.appError({message:"错误的参数："+r});var a=i.a.add("/packages/ump/helpcut/index",e);d.a.navigate({url:a})}})}})); 
 			}); 	require("packages/ump/bargain-purchase/home/index.js");
 		__wxRoute = 'packages/ump/helpcut/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/helpcut/index.js';	define("packages/ump/helpcut/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("b1Nt",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"53ek":function(t,e,a){var i=(t,e,a)=>{return(s=t,Object.keys(s).map(t=>[t,s[t]])).map(t=>{var[e,s]=t;return[e,"object"==typeof s?i(s,[],a):s(a)]}).concat(e.map(t=>[t,a[t]])).reduce((t,e)=>{var[a,i]=e;return t[a]=i,t},{});var s};e.a=i},"5tio":function(t,e,a){a.d(e,"a",function(){return r});var i=a("8B9M"),s=Object(i.a)(),r=t=>{var e=(s.logger.getGlobal()||{}).user||{},a={is_share:1,share_cmpt:t};return e.uuid&&(a.from_uuid=e.uuid||""),a}},PidN:function(t,e,a){a.d(e,"a",function(){return o});var i=a("Fcif"),s=a("lRMv"),r=getApp();function o(t,e,a,o,u){if(void 0===t&&(t={}),void 0===u&&(u={}),!a||!e||!o)return r.logger.appError({name:n||"umpEnterShop_without_necessary_params",message:c||"调用进店方法缺少必要参数",detail:{umpType:a,umpAlias:e,redirectUrl:o,appVersion:r.getVersion(),launchOption:wx.getLaunchOptionsSync()}}),Promise.reject();var{logName:n,logMsg:c}=u;return Object(s.g)(Object(i.a)({},t,{umpAlias:e,umpType:a,redirectUrl:o}))}},b1Nt:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("qJXH"),r=a("svh/"),o=a("2wjL"),u=a("ztwW"),n=a("W7m4"),c=a("5tio"),l=a("PidN"),p=a("lRMv"),h=a("EvvC"),d=a("4+M5"),_=getApp();Object(s.a)(Object(i.a)({store:()=>(u.a.name="bargain-purchase"+new Date/1e3,u.a),mapData:Object(i.a)({},Object(r.h)(["sponsorFetched","queryOptions","recommendGoods","skuInfo","showSkuModal","goodsDetail","bargainDetail","showFollowPopup","followExtraData","isNewHelpCut","hasLogin","needFollow","isCreator","hasAuthorized"]),Object(r.f)(["newActionExtra","activityStatus"]))},Object(r.e)(["HANDLE_BUY","FETCH_SHOP_NAME","FETCH_BARGAIN_DETAIL","FETCH_BARGAIN_RECORDS"]),Object(r.g)(["SET_QUERY_OPTIONS","SET_SKU_CLOSE","SET_SHOW_FOLLOW_POP","SET_GREY","SET_LAST_RECORD","SET_AUTHORIZED"]),{onPullDownRefresh(){var{queryOptions:t}=this.data;this.load(t),wx.stopPullDownRefresh()},onLoad(t){void 0===t&&(t={}),this.load(t)},load(t){void 0===t&&(t={});var{umpAlias:e=""}=t,a=o.a.add("/"+this.__route__,t);Object(l.a)(t,e,"helpCut",a,{name:"helpCut_without_ump_alias",message:"砍价缺少必要参数"}).then(()=>{this.getGrey(t)}).catch(()=>{this.getGrey(t)})},getGrey(t){var{umpActivityId:e}=t;Object(h.c)(e).then(async e=>{this.SET_GREY(e.value),await this.initAuthorizeStatus(e.value),this.init(t)}).catch(()=>{this.SET_GREY(!1),this.init(t)})},init(t){this.SET_QUERY_OPTIONS(t),this.SET_LAST_RECORD(),this.FETCH_SHOP_NAME(),this.FETCH_BARGAIN_DETAIL(),this.FETCH_BARGAIN_RECORDS(),_.logger&&_.logger.log({et:"display",ei:"enterpage",en:"浏览页面",pt:"helpCut",params:{status:this.data.activityStatus,spm:"helpCut"}})},async initAuthorizeStatus(){var t=await d.a.getUserPrivacy();this.SET_AUTHORIZED((null==t?void 0:t.nicknameAndAvatar)&&(null==t?void 0:t.mobile))},handleBuy(t){this.HANDLE_BUY(t)},handleSkuClose(){this.SET_SKU_CLOSE()},togglePopupShow(){this.SET_SHOW_FOLLOW_POP(!1)},onShareAppMessage(){var{sponsorId:t}=this.data.queryOptions||{},{umpActivityId:e,activityId:a,minPrice:s,umpAlias:r}=this.data.bargainDetail||{},{title:u,originCover:l}=this.data.goodsDetail||{},h=o.a.add(this.data.isNewHelpCut?"packages/ump/helpcut/index":n.b,Object(i.a)({},p.i,{sponsorId:t,umpAlias:r,umpActivityId:this.data.isNewHelpCut?a:e},Object(c.a)("native_custom")));return{title:"我想要 "+s+" 元拿走 "+(u.length>=10?u.slice(0,10)+"...":u)+" ,帮我砍一下吧！",path:h,imageUrl:l}}}))}})); 
 			}); 	require("packages/ump/helpcut/index.js");
 		__wxRoute = 'packages/ump/collect-gift/home/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/collect-gift/home/index.js';	define("packages/ump/collect-gift/home/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KPNz",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{KPNz:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("qJXH"),o=a("AqvM"),c=a("GFa9"),n=a("hHpg"),l=a("xyw3"),r=a("FkHu"),u=a("a1Mm"),p=a("2wjL"),d=a("bsB/"),h=a("lRMv"),b=a("CKzp"),m=a("5C+H"),g=getApp(),v={cash:"元",discount:"折"};Object(i.b)({data:{pageController:{status:{isInitializing:!0}},weappAccountDetail:{nickName:"    "},guideImages:{step1:[m.a.asserts.guideImages.step1],step2Top:[m.a.asserts.guideImages.step2_top],step2Bom:[m.a.asserts.guideImages.step2_bom]},collectGiftDetail:{isOpen:!0,couponDetail:null,points:null},collectGiftRewardText:"",collectGiftJoinDetail:{status:{isUnSubmittedAudit:!0,isWaitForAudit:!1,isAuditSuccess:!1,isAuditFault:!1},points:null,couponDetail:null},upLoaderController:{upLoadedImgUrl:null},backImage:"",isRandomCoupon:!1,rewardData:[],isMultiOnlineShop:!1,templateIds:[],hasSubscribeAbility:!1,isAuthPush:!1,showSubscirbeFail:!1},onLoad(e){n.a.loading("页面加载中");var t=p.a.add("/"+this.route,e);Object(h.g)(Object(s.a)({},e,{umpAlias:"",umpType:"collectgift",redirectUrl:t})).then(()=>{this.initData()})},initData(){Object(b.a)().then(e=>{var{nickname:t}=e;return this.setYZData({"weappAccountDetail.nickName":t})},()=>this.setYZData({"weappAccountDetail.nickName":"当前"})),this.setIsMultiOnlineShop();var e=this.getCdnImageUrl(m.a.asserts.guideImages.bg);this.setYZData({backImage:e}),Promise.all([Object(b.b)(),Object(b.c)(),this.fetchSubscribeStatus()]).then(e=>{var[t,a,s]=e,{couponDetail:i,points:o,presentDetail:c}=t||{},{hasSubscribeAbility:n=!1,isAuthPush:u=!1}=s||{},p=i&&i.valueRandomTo,d=[];if(i){var{value:h,type:b}=i,m=+Object(l.a)(p).toYuan()||+h;d.push(""+m+v[b]+"优惠券")}o&&d.push(o+"积分"),c&&d.push("礼品："+c.title);var w=d.join("，");if(this.setYZData({collectGiftDetail:t,collectGiftRewardText:w,isRandomCoupon:!!p}),null===a.auditStatus)this.setYZData({"collectGiftJoinDetail.status.isUnSubmittedAudit":!0});else{var{auditStatus:f,points:j,couponDetail:S}=a;this.parseRewardData(a),2===f&&Object(r.a)({message:"你的截图未通过审核，请按照截图范例正确上传",duration:999999}),this.setYZData({collectGiftJoinDetail:{status:{isWaitForAudit:0===f,isAuditSuccess:1===f,isAuditFault:2===f,isUnSubmittedAudit:!1},points:j,couponDetail:S,presentDetail:c},hasSubscribeAbility:n,isAuthPush:u})}this.setYZData({"pageController.status.isInitializing":!1}),g.trigger("umpActivity:loaded",t.activityId,{act_type:"10009",act_id:t.activityId})}).then(...Object(o.a)(()=>n.a.clear())).catch(()=>Object(n.a)("获取活动信息失败"))},submitHandler(){if(g.logger.log({et:"click",ei:"click_submit_audit",en:"点击提交审核"}),null===this.data.upLoaderController.upLoadedImgUrl)return wx.createSelectorQuery().select("#main").boundingClientRect(e=>{var{bottom:t}=e;return wx.pageScrollTo({scrollTop:t,duration:300})}).exec(),void setTimeout(()=>Object(n.a)("请先上传截图"),300);n.a.loading("提交审核中"),Object(b.d)(this.data.upLoaderController.upLoadedImgUrl).then(...Object(o.a)(()=>n.a.clear())).then(e=>{var{value:t}=e;return!0===t?(this.setYZData({"collectGiftJoinDetail.status":{isUnSubmittedAudit:!1,isWaitForAudit:!0,isAuditSuccess:!1,isAuditFault:!1}}),Object(n.a)("提交审核成功,请耐心等待")):Object(n.a)("提交审核失败")},e=>{var{msg:t}=e;return Object(n.a)(t)})},uploadFileSuccessHandler(e){var{detail:{attachmentPath:t}}=e;Object(n.a)("上传图片成功,你可以提交审核啦"),this.setYZData({"upLoaderController.upLoadedImgUrl":t})},uploadFileFailureHandler(e){var{detail:{msg:t}}=e;"chooseImage:fail cancel"!==t&&Object(n.a)("上传图片失败")},onShareAppMessage:()=>({title:"收藏店铺赢好礼！小程序用户专享奖励等你来拿",imageUrl:m.a.asserts.collectGiftShareCover,path:m.a.url.activityHomePage}),getCdnImageUrl:e=>Object(u.a)(e,"!750x750.jpg"),navigateToHomePage:()=>c.a.switchTab({url:"/packages/home/dashboard/index"}),parseRewardData(e){var{points:t,couponDetail:a,presentDetail:s}=e,i=[];if(t&&i.push({type:"point",descKey:"积分",descValue:e.points,actionDesc:"查看",customClass:"action-btn-highlight"}),a){var{couponId:o}=e,{type:c,value:n}=a;i.push({type:"coupon",descKey:"优惠券",descValue:""+n+v[c],actionDesc:"去使用",customClass:"",couponId:o})}s&&i.push({type:"present",descKey:"礼品",descValue:s.title,actionDesc:"去领取",customClass:""}),this.setYZData({rewardData:i})},setIsMultiOnlineShop(){g.globalData.isRetailApp?g.getShopInfo().then(e=>{var{chainStoreInfo:t}=e,a=t&&t.isMultiOnlineShop;this.setYZData({isMultiOnlineShop:a})}):this.setYZData({isMultiOnlineShop:!1})},goToHomePage(){c.a.switchTab({url:"/packages/home/dashboard/index"})},fetchSubscribeStatus:()=>new Promise(e=>{Object(d.b)().then(t=>{t?Object(d.a)({scene:"SCYL"}).then(a=>{e({hasSubscribeAbility:t,isAuthPush:a})}).catch(()=>Object(n.a)("授权状态获取失败")):e({hasSubscribeAbility:t})}).catch(()=>Object(n.a)("授权能力获取失败"))}),onSubscribeMessage(){var e=this;this.data.isAuthPush||Object(d.c)({scene:"SCYL",successCallBack:()=>{e.setYZData({isAuthPush:!0})},failCallBack:()=>{e.setYZData({showSubscirbeFail:!0})}})},closeSubscribeFailPopup(){this.setYZData({showSubscirbeFail:!1})}})},"bsB/":function(e,t,a){a.d(t,"c",function(){return l}),a.d(t,"a",function(){return r}),a.d(t,"b",function(){return u});var s=a("hHpg"),i=a("KDJo"),o=a("eCH0"),c=getApp(),n=function(e){return c.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function l(e){var{scene:t="",pageId:a=null,needAlwaysToast:l=!1,successCallBack:r=null,rejectCallBack:u=null,failCallBack:p=null,showCallBack:d=null,closeCallBack:h=null,logParam:b={}}=e,m=Object.keys(b).length>0;l&&wx.showLoading(),Promise.all([c.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),c.getShopInfo()]).then(e=>{var[{value:s},{shopMetaInfo:c={}}]=e;return Object(i.c)(c)&&s&&null!==a?Promise.all([n(t),Object(o.c)(a)]).then(e=>{var[{templateIdList:t=[]},{templateList:a=[]}]=e;return[...t.map(e=>({templateId:e})),...a]}):n(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(o.d)({templates:e,onSuccess:a=>{var i,o=!1;for(var n in a)if("errMsg"!==n&&"reject"===a[n]){o=!0;break}o&&u&&u();var l,{acceptTemplateIdList:d=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var a in e)"errMsg"!==a&&"accept"===e[a]&&t.push(a)}catch(e){}return{acceptTemplateIdList:t}}(a);if(d&&d.length)return m&&(null==(l=c.logger)||l.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:b})),function(e){var{scene:t="",templateIdList:a=[]}=e;return c.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(a)}})}({scene:t,templateIdList:d}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?r&&r(d):Object(s.a)("授权失败")}).catch(()=>{Object(s.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:a,itemSettings:s}=t.subscriptionsSetting,i=e.every(e=>"reject"===(null==s?void 0:s[e.templateId]));!a||i?null==p||p():null==h||h()}).catch(()=>{null==h||h()}),m&&(null==(i=c.logger)||i.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:b}))},onFail:()=>{p&&p()},onShowTips:()=>{var e;l&&Object(s.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),m&&(null==(e=c.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:b})),d&&d()},onCloseTips:()=>{h&&h()}}):h&&h()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function r(e){var{scene:t=""}=e;return new Promise(e=>{c.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{c.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},eCH0:function(e,t,a){a.d(t,"a",function(){return s}),a.d(t,"c",function(){return o}),a.d(t,"b",function(){return c}),a.d(t,"d",function(){return n}),a.d(t,"e",function(){return d});var s={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},i=a("jA1y");function o(e){return Object(i.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function c(e){return Object(i.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function n(e){var t,a,s;void 0===e&&(e={});var o=null==(t=e.templates)||null==(a=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:a.filter(e=>null==e?void 0:e.templateId),c=o.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(c)||!c.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var n=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),l=getApp();null==(s=l.logger)||s.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:r,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:c,success:t=>{var a,s,n=c.some(e=>"accept"===t[e]);if(n){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var d,h=o.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(h.length)a=h,Object(i.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:a}}),null==(d=l.logger)||d.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}r&&(null==(s=l.logger)||s.log({et:"click",ei:n?"accept_msg_subscribe":"reject_msg_subscribe",en:n?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:r,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var a,s="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?s="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(a=c,Object(i.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:a}})),e.noToast||wx.showToast({title:s,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{n&&clearTimeout(n),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var l=a("KDJo"),r=a("2xJD"),u=a("YehF"),p=getApp();function d(e){var t,{pageId:a,scene:s,subscribePage:o,subscribeType:c,authorizationType:d,windowType:h,options:b,supportRetail:m=!0,noToast:g=!0}=e,{next:v}=b||{},w=p.globalData.hasSubscribedByApp||0;w&&w>=3?v():Object(i.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(l.e)(e)&&!Object(r.c)(e),f=m&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||f){if(a||(t&&(a=3),f&&(a=5)),a&&s)return Object(i.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(i.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:a,scene:s,windowType:h,authorizationType:d}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,s)=>{var{onSuccess:l,onFail:r,onComplete:u,onShowTips:m,onCloseTips:v}=b;n({pageId:a,templates:e,noToast:g,onSuccess:e=>{var a,s;(l&&l(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(i.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:d}),null==(a=p.logger)||a.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:o,subscribe_type:c}}),t()):null==(s=p.logger)||s.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:o,subscribe_type:c}})},onFail:e=>{r&&r(),s(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;m&&m(),t=w+1,p.globalData.hasSubscribedByApp=t,(e=>{Object(i.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:h}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:o,subscribe_type:c}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}}})); 
 			}); 	require("packages/ump/collect-gift/home/index.js");
 		__wxRoute = 'packages/ump/gift/cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/cart/index.js';	define("packages/ump/gift/cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("smKi",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{smKi:function(t,e,a){a.r(e);var i=a("qJXH"),s=a("xyw3"),o=a("RY8z"),r=a("taYb"),n=getApp(),l="packages";Object(i.b)({data:{messages:"",totoalPrice:0,allGiftNum:0,goodsList:[],invalidGoodsList:[],couponList:[],isFetching:!0,showAllCartGoods:!1,anonymous:!1,longScreen:!1,gameType:1,lotteryTime:0,lotteryTimeStr:"",timePickerRange:[],defaultPickerValue:[]},onLoad(){wx.getStorage({key:"gift-cart-anonymous",success:t=>{this.setYZData({anonymous:t.data})}}),wx.getStorage({key:"gift-play-type",success:t=>{this.setYZData({gameType:t.data})}}),this.initGiftCart(),this.initPicker(),wx.getSystemInfo({success:t=>{t.screenHeight>667&&this.setYZData({longScreen:!0})}})},onShow(){this.initGiftCart()},onShareAppMessage:()=>({title:"微信送礼，传达心意",path:l+"/ump/gift/cart/index"}),initGiftCart(){n.getShopConfigData().then(t=>{if(0==+t.gift_plug_status)return wx.showModal({content:"送礼活动已结束",showCancel:!1,confirmText:"返回"},()=>wx.navigateBack());wx.showLoading({title:"加载中"}),this.fetchGiftCartData().then(t=>{var{goodsList:e,giftActivityInfo:a,invalidGoodsList:i}=t;if(!a.enabled)return wx.showModal({content:"送礼活动已结束",showCancel:!1,confirmText:"返回"},()=>wx.navigateBack());wx.hideLoading(),this.setYZData({goodsList:e,invalidGoodsList:i,giftActivityInfo:a,isFetching:!1}),this.updateTotalPrice()}).catch(t=>{wx.showToast({title:t.msg||"加载购物车数据失败，请刷新重试",icon:"none"})})}).catch(()=>{wx.showToast({title:"获取店铺送礼插件配置失败，请重试",icon:"none"})})},initPicker(){var t=Date.now()+12e5,e=this._parseDateStr(t),a=this._parseDateStr(Date.now()+864e5),i=[[e[0],a[0]],this._hoursRange(0),this._minutesRange(0)],s=this._parseDateToPicker(t),o=e.join(" ");wx.getStorage({key:"gift-play-time",success:e=>{this.checkLotteryTimeValid(e.data)&&(s=this._parseDateToPicker(e.data),o=this._parseDateStr(e.data).join(" "),t=e.data,this.setYZData({defaultPickerValue:s,lotteryTimeStr:o,lotteryTime:t}))},fail:t=>{}}),this.setYZData({timePickerRange:i,defaultPickerValue:s,lotteryTime:t,lotteryTimeStr:o})},handlePickGoodsClick(){wx.redirectTo({url:"/"+l+"/ump/gift/goods-list/index?alias="+this.data.giftActivityInfo.alias})},handleUsingTipsClick(){o.a.navigate({url:"/"+l+"/ump/gift/using-tips/instructions/index"})},handleUsingRulesClick(){o.a.navigate({url:"/"+l+"/ump/gift/using-tips/rules/index"})},fetchGiftCartData(){return new Promise((t,e)=>{n.request({path:"wscump/gift/giftcart.json",success:e=>{var{cartGoodsList:a={},giftActivityInfo:i}=r.a.toCamelCase(e),s=this._mapCartGoods(a.items||[]),o=this._mapCartGoods(a.unavailableItems||[],!0);t({goodsList:s,invalidGoodsList:o,giftActivityInfo:i})},fail:t=>{e(t)}}).catch(t=>{e(t)})})},updateGiftCartData:t=>new Promise((e,a)=>{var{goodsId:i,skuId:s,num:o}=t;n.request({path:"wscump/gift/updategiftcart.json",data:{goodsId:i,skuId:s,num:o},success:t=>{e(t)},fail:t=>{a(t)}}).catch(t=>{a(t)})}),handleGoodsChange(t){var{detail:e,currentTarget:a}=t,i=a.dataset.index,s=this.data.goodsList[i];s.num!==e&&(s.num=e,0===e?this.deleteCartGoods([s]).then(t=>{if(t){var e=this.data.goodsList;e.splice(i,1),this.setYZData({goodsList:e}),this.updateTotalPrice()}else wx.showToast({title:"删除商品失败，请重试",icon:"none"})}):this.updateGiftCartData(s).then(()=>{this.setYZData({["goodsList["+i+"].num"]:e}),this.updateTotalPrice()}))},deleteCartGoods:t=>new Promise((e,a)=>{n.request({path:"wscump/gift/deletecartgoods.json",data:{goodsList:JSON.stringify(t)},success:t=>{e(t)},fail:t=>{a(t)}}).catch(t=>{a(t)})}),goPay(){var{gameType:t,lotteryTime:e,anonymous:a}=this.data;if(2===t&&!this.checkLotteryTimeValid(e)){var i=e-Date.now()>6e5?"选择时间需要在24小时内":"选择时间需要在当前10分钟后";return wx.showModal({content:i+", 请调整开奖时间",showCancel:!1,confirmText:"确定"})}var s=this.data.goodsList.map(t=>{var e="";try{e=JSON.parse(t.extraAttribute||"{}").bizData||""}catch(t){}return{activityAlias:"",activityId:0,activityType:0,message:"",num:t.num,price:t.payPrice,skuId:t.skuId,goodsId:t.goodsId,kdtId:n.getKdtId(),bizTracePointExt:e}});if(s.length){var r=n.db.set({type:"goods",goods_list:s,giftInfo:{giftOrder:!0,alias:this.data.giftActivityInfo.alias,senderMessage:this.data.message||this.data.giftActivityInfo.defaultPrompt,anonymous:a,activityType:1===t?"FIFA":"TIME_LOTTERY",lotteryTime:e}});wx.setStorage({key:"gift-cart-anonymous",data:!1}),o.a.navigate({url:"/"+l+"/order/index?orderFrom=cart&dbid="+r})}},_mapCartGoods(t,e){return void 0===e&&(e=!1),t.length?t.map(t=>{var{title:a,alias:i,goodsId:o,limitNum:r,payPrice:n,stockNum:l,skuId:d,num:c,sku:g,ext:h}=t;return{maxNum:r?Math.min(r,l):l,imgUrl:t.thumbUrl,payPrice:n,price:Object(s.a)(n).toYuan(),skuStr:this._getSkuStr(g),alias:i,goodsId:o,skuId:d,limitNum:r,stockNum:l,title:a,num:c,extraAttribute:h,invalid:e,errorMsg:t.errorMsg||""}}):[]},_getSkuStr:t=>(JSON.parse(t)||[]).map(t=>t.v).join("，"),updateTotalPrice(){var t=this.data.goodsList.reduce((t,e)=>({totalPrice:t.totalPrice+e.payPrice*e.num,allGiftNum:t.allGiftNum+e.num}),{totalPrice:0,allGiftNum:0}),e=Object(s.a)(t.totalPrice).toYuan();this.setYZData({totalPrice:t.totalPrice,allGiftNum:t.allGiftNum,totalPriceStr:e})},handleshowAllCartGoods(){var t=!this.data.showAllCartGoods;this.setYZData({showAllCartGoods:t})},handleCheckboxClick(){var{anonymous:t}=this.data;this.setYZData({anonymous:!t}),wx.setStorage({key:"gift-cart-anonymous",data:!t})},handleTextareaInput(t){var{detail:e}=t;this.setYZData({message:e.value})},handleTextareaFocus(){var t=wx.createSelectorQuery();t.select(".gift-cart__message-textarea").boundingClientRect(),t.selectViewport().scrollOffset(),t.exec(t=>{var e=t[0].top+t[1].scrollTop;wx.pageScrollTo({scrollTop:e,duration:0})})},clearInvalidGoods(){this.deleteCartGoods(this.data.invalidGoodsList).then(t=>{t?this.setYZData({invalidGoodsList:[]}):wx.showToast({title:"删除失效商品失败，请重试",icon:"none"})}).catch(t=>{wx.showToast({title:t.msg||"删除失效商品失败，请重试",icon:"none"})})},handleGiftListClick(){o.a.navigate({url:"/"+l+"/ump/gift/gift-list/index"})},handlePickerTimeChange(t){var{detail:e}=t,a=e.value,i=this._parsePickerToDate(a);if(this.checkLotteryTimeValid(i.date))this.setYZData({lotteryTime:i.date,lotteryTimeStr:i.dateStr}),wx.setStorage({key:"gift-play-time",data:i.date});else{var s=i.date>Date.now()+6e5?"开奖时间应当在24小时内":"开奖时间需在当前时间10分钟后";wx.showModal({title:"请选择正确开奖时间",content:s,showCancel:!1})}},checkLotteryTimeValid:t=>t>Date.now()+6e5&&t<new Date(Date.now()+864e5).getTime(),changeGameType(){var{gameType:t}=this.data,e=1===t?2:1;this.setYZData({gameType:e}),wx.setStorage({key:"gift-play-type",data:e})},_parseDateStr(t){var e=new Date(t),a=e.getMonth()+1,i=e.getDate(),s=["日","一","二","三","四","五","六"][e.getDay()],o=e.getHours(),r=e.getMinutes();return[a+"月"+i+"日 周"+s,this._leftPad(o)+":"+this._leftPad(r)]},_parseDateToPicker(t){var e=new Date(t);return[e.toDateString()===new Date(Date.now()).toDateString()?0:1,e.getHours(),e.getMinutes()]},_parsePickerToDate(t){var e=0===t[0],a=new Date(Date.now()),i=new Date(Date.now()+864e5),s=e?a.getFullYear():i.getFullYear(),o=e?a.getMonth():i.getMonth(),r=e?a.getDate():i.getDate(),n=t[1],l=t[2],d=s+"-"+this._leftPad(o+1)+"-"+this._leftPad(r)+" "+this._leftPad(n)+":"+this._leftPad(l),c=new Date(d.replace(/-/g,"/")).getTime();return{date:c,dateStr:this._parseDateStr(c).join(" ")}},_leftPad:t=>t<10?"0"+t:""+t,_hoursRange(t){for(var e=[],a=t;a<=23;a++){var i=this._leftPad(a)+"时";e.push(i)}return e},_minutesRange(t){for(var e=[],a=t;a<=59;a++){var i=this._leftPad(a)+"分";e.push(i)}return e}})}})); 
 			}); 	require("packages/ump/gift/cart/index.js");
 		__wxRoute = 'packages/ump/gift/goods-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/goods-list/index.js';	define("packages/ump/gift/goods-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yOsR",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{yOsR:function(a,t,e){e.r(t);var s=e("qJXH"),i=e("xyw3"),o=e("RY8z"),n=e("a1Mm"),r=getApp();Object(s.b)({data:{bannerImg:"",alias:"",goodsList:[],isFetching:!0,pageNo:1,pageSize:8,nomore:!1},onLoad(a){r.getShopConfigData().then(t=>{if(0==+t.gift_plug_status)return wx.showModal({content:"送礼活动已结束",showCancel:!1,confirmText:"返回"},()=>wx.navigateBack());var e=a.alias;this.setYZData({alias:e}),r.getShopInfo().then(a=>{wx.setNavigationBarTitle({title:a.shop_name})}),wx.showLoading({title:"加载中"}),Promise.all([this.fetchGoodsList(),this.fetchPageBanner()]).then(a=>{var[t,s]=a;this.setYZData({alias:e,goodsList:t,bannerImg:s,isFetching:!1}),wx.hideLoading()}).catch(a=>{wx.showToast({title:a.msg||"获取商品信息失败，请刷新重试",icon:"none"})})}).catch(()=>{wx.showToast({title:"获取店铺送礼插件配置失败，请重试",icon:"none"})})},fetchGoodsList(){var{pageNo:a,pageSize:t,alias:e}=this.data;return new Promise((s,i)=>{r.request({path:"wscump/gift/giftgoodslist.json",data:{alias:e,pageNo:a,pageSize:t},success:a=>{this.setYZData({pageNo:this.data.pageNo+1}),s(this.mapGoodsListData(a))},fail:a=>{i(a)}}).catch(a=>{i(a)})})},fetchPageBanner(){return new Promise((a,t)=>{r.request({path:"wscump/gift/giftgoodsbanner.json",data:{alias:this.data.alias},success:t=>{var e=Object(n.a)(t.value,"!750x310.jpg");a(e)},fail:a=>{t(a)}}).catch(a=>{t(a)})})},handleGoodsClick(a){var{currentTarget:t}=a,{dataset:e={}}=t;if(!e.available)return wx.showToast({title:"该送礼商品已失效",icon:"none"});o.a.navigate({url:"/pages/goods/detail/index?alias="+e.alias+"&type=gift"})},mapGoodsListData:a=>a.map(a=>{var{title:t,image_url:e,price:s,alias:o,stock:r,available:g}=a;return{imgUrl:Object(n.a)(e,"!250x250.jpg"),price:Object(i.a)(s).toYuan(),title:t,alias:o,stock:r,available:g}}),onReachBottom(){var{nomore:a,goodsList:t}=this.data;a||this.fetchGoodsList().then(a=>{if(!a.length)return this.setYZData({nomore:!0});var e=t.concat(a);this.setYZData({goodsList:e})})}})}})); 
 			}); 	require("packages/ump/gift/goods-list/index.js");
 		__wxRoute = 'packages/ump/gift/using-tips/instructions/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/using-tips/instructions/index.js';	define("packages/ump/gift/using-tips/instructions/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9m2p",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"9m2p":function(r,e,s){s.r(e);var u=s("qJXH");Object(u.b)({})}})); 
 			}); 	require("packages/ump/gift/using-tips/instructions/index.js");
 		__wxRoute = 'packages/ump/gift/using-tips/rules/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/using-tips/rules/index.js';	define("packages/ump/gift/using-tips/rules/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZKnk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ZKnk:function(r,e,s){s.r(e);var u=s("qJXH");Object(u.b)({})}})); 
 			}); 	require("packages/ump/gift/using-tips/rules/index.js");
 		__wxRoute = 'packages/ump/gift/share/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/share/index.js';	define("packages/ump/gift/share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5JMb",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5JMb":function(e,t,s){s.r(t);var a=s("Fcif"),i=s("qJXH"),n=s("hHpg"),r=s("VQj9"),o=s("RY8z"),c=s("a1Mm"),d=s("B9LC"),l=s("taYb"),h=s("v6dD"),g=s("NERQ"),u=s("x5Yp"),f=s("ETTj"),m=s("clnt"),p=getApp();Object(i.b)({data:{giftId:"",showActionSheet:!1,actions:[{index:0,name:"发送给朋友",openType:"share"},{index:1,name:"生成海报"}],presenterView:!1,presenterInfo:{},userInfo:{},address:null,goodsInfo:{},message:"",validEndTimeStr:"",receiverList:[],useUp:!1,finallyTaken:!1,isFetching:!0,giftNum:0,givenNum:0,giftOrderNo:"",currentAddress:{},logistics:{},gameType:2,lotteryInfo:{},showFillAddressTips:!1},canvasImgList:["https://img01.yzcdn.cn/public_files/2018/07/05/ab7d0d1e5074c1a9a39e63c0645e3155.png","https://img01.yzcdn.cn/public_files/2018/07/05/545937f9ea2a1d29dc39dd272f27da9a.png","https://img01.yzcdn.cn/public_files/2018/07/05/d6c01ba4f8960183c4ff4567176ab70a.png"],lotteryStatus:["ENGAGE","GET","FAIL","OPENING"],onLoad(e){var{giftId:t=0,presenterView:s=0}=l.a.toCamelCase(e);s?wx.showShareMenu({withShareTicket:!0}):wx.hideShareMenu(),this.setUserInfo(),this.initGiftPackageDetail(t,s),this.setAddressSelectListener()},onUnload(){this.off(null,null,this)},setAddressSelectListener(){this.on("address-select",e=>{var{userName:t,tel:s,fullAddress:a,province:i,city:n,county:r,addressDetail:o}=e,c={tel:s,name:t,province:i,city:n,district:r,street:o};g.a.confirm({context:this,title:"确认收件信息",message:t+","+s+","+a,showCancelButton:!0,confirmButtonText:"确认地址",cancelButtonText:"返回修改"}).then(()=>{var t=this.mapAddressToReceiverInfo(e);this.checkAddressValidation(t).then(e=>{var{value:s}=e;s?this.setAddressState(t,c):this.handleInvalidAddressSelect()})}).catch(()=>{g.a.close(),this.goAddressSelectPage()})},this)},handleInvalidAddressSelect(){g.a.alert({title:"",message:"当前收货地址不支持配送，请修改收货地址",showCancelButton:!0,confirmButtonText:"修改地址",cancelButtonText:"取消"}).then(()=>{this.goAddressSelectPage()}).catch(()=>{g.a.close()})},mapAddressToReceiverInfo(e){var{county:t,addressDetail:s,tel:i,userName:n}=e;return{receiverAddress:Object(a.a)({},e,{district:t,detail:s}),receiverPhone:i,receiverName:n}},initGiftPackageDetail(e,t){wx.showLoading({title:"加载中"}),this.fetchGiftPackageInfo(e).then(s=>{wx.hideLoading(),this.setYZData(Object(a.a)({},s,{newMemo:s.message,presenterView:t,giftId:e,isFetching:!1})),2===s.gameType&&this.initLotteryCountdown(s.lotteryInfo.lotteryTime),this.showFillAddressTips();try{this.canvasCache=this.loadAllCanvasImage()}catch(e){}}).catch(e=>{Object(n.a)(e.msg||"获取礼物详情失败")})},initLotteryCountdown(e){var t=e-Date.now();t>0&&new d.a(t,{onChange:(e,t)=>{var{day:s,hour:a,minute:i,second:n}=t;a=(a=24*+s+Number(a))>10?a:"0"+a,this.setYZData({"lotteryInfo.countdown":{hour:a,minute:i,second:n}})}})},onShareAppMessage(){var{gameType:e,giftId:t}=this.data;return{title:this.data.userInfo.nickName+"送你一份礼物，"+(1===e?"拆开看看":"快来抢吧"),path:"/packages/ump/gift/open-gift/index?gift_id="+t,imageUrl:"https://img01.yzcdn.cn/public_files/2018/07/05/b335d22db3b0c6fd0b5fc04f7fd65d04.png"}},closeActionSheet(){this.setYZData({showActionSheet:!1})},handleShareClick(){this.setYZData({showActionSheet:!0})},handleActionClick(e){var{detail:t}=e;"生成海报"===t.name?(wx.showLoading({title:"海报生成中"}),this.drawPoster().then(this.saveShareCard)):this.closeActionSheet()},onGetUserInfo(e){var{detail:t}=e;Object(u.a)(t.userInfo)||this.setYZData({userInfo:t.userInfo})},setUserInfo(){var e=p.globalData.userInfo;this.setYZData({userInfo:e&&e.userInfo?e.userInfo:{avatarUrl:"https://img01.yzcdn.cn/public_files/2017/10/23/1321da81aa84d0539b0d5af73fbbf53b.png",nickName:""}})},_getValidEndStr:e=>-1===e?"":h.b(e,"YYYY-MM-DD HH:mm"),handlePickGiftClick(){o.a.navigate({url:"/packages/ump/gift/goods-list/index?alias="+this.data.activityAlias})},handleEditAddressClick(){var{validEndTime:e}=this.data;-1!=e&&Date.now()>e?g.a.alert({title:"",message:"已超出兑换日期，请联系商家"}):this.goAddressSelectPage()},goAddressSelectPage(){var e=p.db.set({switchable:!0});o.a.navigate({url:"/packages/order/address-list/index?dbid="+e})},_fetchGeoByAddress:e=>new Promise(t=>{Object(f.a)(e).then(e=>{t(e)}).catch(()=>{t({})})}),checkAddressValidation(e){return new Promise((t,s)=>{this._fetchGeoByAddress(e.receiverAddress).then(a=>{var i=Object.assign({},e);i.receiverAddress=Object.assign(i.receiverAddress,a),p.request({path:"wscump/gift/checkdelivery.json",data:{receiver:JSON.stringify(i),giftOrderNo:this.data.giftOrderNo},success:e=>{t(e)},fail:e=>{s(e)}}).catch(e=>{s(e)})})})},setAddressState(e,t){this.ensureAddress(JSON.stringify(e)).then(()=>{Object(n.a)("收礼地址设置成功"),this.setYZData({finallyTaken:!0,currentAddress:t}),this.trigger("ensure:gift:address")}).catch(e=>{Object(n.a)(e.msg||"\b确认地址失败，请重试")})},fetchWeappCode(){return new Promise((e,t)=>{var s="packages/ump/gift/open-gift/index?gift_id="+this.data.giftId;m.d(s).then(s=>{var a=s;m.g(a).then(t=>{e(t)}).catch(e=>{t(e)})}).catch(e=>{t(e)})})},drawPoster(){var e=1===this.data.gameType?0:20;return new Promise(t=>{var s=wx.createCanvasContext("giftsharecard");m.c(4,4,339,487,12,s),s.setFillStyle("#e0493f"),s.fill(),m.c(63,99+e,220,312,5,s),s.setStrokeStyle("#c6322c"),s.stroke(),m.c(73,109+e,200,290,5,s),s.setFillStyle("#fff"),s.fill(),Promise.all([this.canvasCache,m.g(this.data.userInfo.avatarUrl),this.fetchWeappCode()]).then(a=>{var[i,n,r]=a,[o,d,l,h]=i;s.drawImage(o,283,435,68,64),s.drawImage(d,163,92.5+e,21,15),s.drawImage(l,0,0,101,98),s.drawImage(r,133,308+e,80,80),m.b(n,173,348+e,20,s),m.f(this.data.goodsInfo.originImg).then(a=>{var{top:i,left:n,width:r,height:o}=Object(c.b)(a,160,160);s.drawImage(h,94+n,121+i+e,r,o),s.font="16px Arial",s.textAlign="center",s.setFillStyle("#fff");var d=this.data.userInfo.nickName;d=m.e(d,16),1===this.data.gameType?s.fillText(d+"送你一份礼物",169.5,80):(s.fillText(d+"发起一次抽奖",169.5,60),s.font="14px Arial",s.textAlign="center",s.setFillStyle("#fff"),s.fillText(this.parseLotteryTime(this.data.lotteryInfo.lotteryTime),170,92)),s.font="14px Arial",s.textAlign="left",s.fillText("长按小程序码领取",122,433+e),s.font="14px Arial",s.setFillStyle("#333"),s.textAlign="center";var l=m.e(this.data.goodsInfo.goodsTitle,20);s.fillText(l,169.5,301+e),s.draw(!1,()=>{t()})})}).catch(()=>{Object(n.a)("卡片绘制失败，请重试"),wx.hideLoading()})})},saveShareCard(){m.a("giftsharecard",this).then(e=>{Object(r.a)("scope.writePhotosAlbum").then(()=>{m.h(e).then(()=>{wx.hideLoading(),Object(n.a)("已成功保存至相册"),this.closeActionSheet()}).catch(e=>{"saveImageToPhotosAlbum:fail cancel"!==e.errMsg&&Object(n.a)("保存至相册失败，请重试")})}).catch(()=>{wx.hideLoading(),wx.showModal({content:"需要同意将分享图片保存到相册，点击确定后跳转至设置页操作",success:e=>{e.cancel||wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.saveShareCard()}})}})})}).catch(e=>{})},loadAllCanvasImage(){if(this.data.presenterView){var e=[];return this.canvasImgList.push(this.data.goodsInfo.goodsImg),this.canvasImgList.forEach(t=>{e.push(m.g(t))}),Promise.all(e)}},fetchGiftPackageInfo(e){return new Promise((t,s)=>{p.request({path:"wscump/gift/giftdetail.json",data:{giftId:e},success:e=>{(e=l.a.toCamelCase(e)).validEndTimeStr=this._getValidEndStr(e.validEndTime),e.goodsInfo.originImg=e.goodsInfo.goodsImg,e.goodsInfo.goodsImg=Object(c.a)(e.goodsInfo.goodsImg,"!300x300.jpg"),2===e.gameType&&(e.lotteryInfo.userStatus=this.lotteryStatus[e.lotteryInfo.userStatus],e.lotteryInfo.countdown={}),t(e)},fail:e=>{s(e)}}).catch(e=>{s(e)})})},handleRepresent(){var{validEndTime:e}=this.data;-1!=e&&Date.now()>e?g.a.alert({title:"",message:"已超出兑换日期，不可转赠"}):g.a.confirm({title:"转赠",message:"确认将礼物转赠给朋友？",showCancelButton:!0,confirmButtonText:"确定",cancelButtonText:"取消"}).then(()=>{this.rePresentGift(this.data.giftOrderNo).then(e=>{e.alias?(o.a.redirect({url:"/packages/ump/gift/share/index?presenter_view=1&gift_id="+e.alias}),this.setYZData({finallyTaken:!0})):Object(n.a)("转赠失败，请重试")}).catch(e=>{Object(n.a)(e.msg||"转赠失败，请重试")})})},rePresentGift:e=>new Promise((t,s)=>{p.request({path:"wscump/gift/represent.json",data:{memo:"",giftOrderNo:e},success:e=>{t(e)},fail:e=>{s(e)}}).catch(e=>{s(e)})}),ensureAddress(e){return new Promise((t,s)=>{p.request({path:"wscump/gift/chooseaddress.json",data:{receiver:e,giftOrderNo:this.data.giftOrderNo},success:e=>{t(e)},fail:e=>{s(e)}}).catch(e=>{s(e)})})},showFillAddressTips(){var{gameType:e,lotteryInfo:t,engage:s,outDated:a,currentAddress:i,validEndTimeStr:n,presenterView:r}=this.data,o=2===e&&"GET"!==t.userStatus,c=s&&!a,d=!i.tel,l=!r&&n&&c&&d&&!o;this.setYZData({showFillAddressTips:l})},parseLotteryTime(e){var t=e=>e<10?"0"+e:e,s=new Date(e);return t(s.getMonth()+1)+"月"+t(s.getDate())+"日 "+t(s.getHours())+":"+t(s.getMinutes())+"开奖"}})},CUfo:function(e,t,s){s.d(t,"g",function(){return l}),s.d(t,"d",function(){return u}),s.d(t,"a",function(){return g}),s.d(t,"b",function(){return h}),s.d(t,"f",function(){return o}),s.d(t,"c",function(){return c}),s.d(t,"e",function(){return d});var a=s("MqXn");function i(){var e=getCurrentPages()||[];return e.length?e[e.length-1].route:""}var n={"packages/order":new a.a({key:"XBXBZ-FU6EF-S6ZJZ-JI7ZL-OXMP5-T2F73"}),__default:new a.a({key:"DE4BZ-X6DCP-WUNDV-L4DDA-6NWA7-3CBSO"})};function r(){var e=getCurrentPages()||[],t=(e[e.length-1]||{}).route||"",s=Object.keys(n).find(e=>t.indexOf(e)>-1);return n[s]||n.__default}function o(e){return new Promise((t,s)=>{e.success=t,e.fail=e=>{s(e),getApp().logger.requestError({message:"search-address-error",detail:e})};var a,n,o=r();a=o.key,(n=getApp())&&n.logger.log({et:"custom",ei:"get_suggestion",en:"关键词输入提示",params:{route:i(),key:a},si:n.getKdtId()}),o.getSuggestion(e)})}function c(e){return new Promise((t,s)=>{e.success=t,e.fail=s,r().geocoder(e)})}function d(e){return new Promise((t,s)=>{e.success=t,e.fail=s;var a,n,o=r();a=o.key,(n=getApp())&&n.logger.log({et:"custom",ei:"reverse_geocoder",en:"逆地址解析",params:{route:i(),key:a},si:n.getKdtId()}),o.reverseGeocoder(e)})}function l(e,t,s){wx.getLocation({type:"gcj02",success:t=>{var{latitude:s,longitude:a}=t,{lng:i,lat:n}=h(a,s);e({lng:i,lat:n},{latitude:s,longitude:a})},fail:s?s(e,t):t})}function h(e,t){var s=3e3*Math.PI/180,a=e,i=t,n=Math.sqrt(a*a+i*i)+2e-5*Math.sin(i*s),r=Math.atan2(i,a)+3e-6*Math.cos(a*s);return{lng:e=n*Math.cos(r)+.0065,lat:t=n*Math.sin(r)+.006}}function g(e,t){var s=3e3*Math.PI/180,a=e-.0065,i=t-.006,n=Math.sqrt(a*a+i*i)-2e-5*Math.sin(i*s),r=Math.atan2(i,a)-3e-6*Math.cos(a*s);return{lng:e=n*Math.cos(r),lat:t=n*Math.sin(r)}}function u(e){return e?e=(e=+e||0)>1e4?"> 10km":e>1e3?(e/1e3).toFixed(2)+"km":e<100?"< 100m":e.toFixed(2)+"m":0}},MqXn:function(e,t,s){var a=s("hY7o");t.a=a.a},NERQ:function(e,t,s){var a=[],i={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},n=Object.assign({},i);var r=e=>(e=Object.assign(Object.assign({},n),e),new Promise((t,s)=>{var i,n=(("function"==typeof e.context?e.context():e.context)||(i=getCurrentPages())[i.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,n&&(n.setData(Object.assign({callback:(e,a)=>{"confirm"===e?t(a):s(a)}},e)),wx.nextTick(()=>{n.setData({show:!0})}),a.push(n))}));r.alert=e=>r(e),r.confirm=e=>r(Object.assign({showCancelButton:!0},e)),r.close=()=>{a.forEach(e=>{e.close()}),a=[]},r.stopLoading=()=>{a.forEach(e=>{e.stopLoading()})},r.currentOptions=n,r.defaultOptions=i,r.setDefaultOptions=e=>{n=Object.assign(Object.assign({},n),e),r.currentOptions=n},r.resetDefaultOptions=()=>{n=Object.assign({},i),r.currentOptions=n},r.resetDefaultOptions(),t.a=r},VQj9:function(e,t,s){t.a=e=>new Promise((t,s)=>{wx.getSetting({success:a=>{a.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:s})},fail:s})})},cQKx:function(e,t,s){var a=s("CUfo");s.d(t,"f",function(){return a.g}),s.d(t,"c",function(){return a.d}),s.d(t,"a",function(){return a.b}),s.d(t,"e",function(){return a.f}),s.d(t,"b",function(){return a.c}),s.d(t,"d",function(){return a.e})}})); 
 			}); 	require("packages/ump/gift/share/index.js");
 		__wxRoute = 'packages/ump/gift/open-gift/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/open-gift/index.js';	define("packages/ump/gift/open-gift/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3Wh9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3Wh9":function(e,t,i){i.r(t);var n=i("qJXH"),a=i("RY8z"),r=i("taYb"),o=i("B9LC"),s=i("hHpg"),c=i("CgAV"),d=getApp(),h="packages";Object(n.b)({data:{giftId:"",isPresenter:!0,isFetching:!0,presenterInfo:{},presenterHaveTaken:!1,gameType:1,gameEndTime:0,countdown:"",lotteryEnd:!1,hasBindPhone:!1},onLoad(e){if(!e.gift_id)return wx.showModal({content:"缺少必要参数",showCancel:!1,confirmText:"返回"},()=>wx.navigateBack());var t=e.gift_id;wx.showLoading({title:"加载中"}),this.fetchGiftBoxInfo(t).then(e=>{wx.hideLoading();var{isPresenter:i,alreadyTaken:n,presenterInfo:r,gameType:o,gameEndTime:s}=e;if(this.checkJumpCondition(e))return a.a.redirect({url:"/"+h+"/ump/gift/share/index?gift_id="+t});var c=!1;i&&n&&(c=!0),this.setYZData({giftId:t,presenterInfo:r,isPresenter:i,presenterHaveTaken:c,gameType:o,gameEndTime:s||0,isFetching:!1}),2===o&&this.initCountdown(s-Date.now())}).catch(()=>{wx.hideLoading(),wx.showModal({content:"礼盒信息获取失败,返回礼物记录",showCancel:!1,confirmText:"确定",success(){a.a.redirect({url:"/"+h+"/ump/gift/gift-list/index"})}})})},onReady(){var e=d.getMobile();this.setYZData({hasBindPhone:!!e})},handleViewDetail(){a.a.navigate({url:"/"+h+"/ump/gift/share/index?presenter_view=1&gift_id="+this.data.giftId})},initCountdown(e){var{giftId:t,isPresenter:i}=this.data;e>0?new o.a(e,{onChange:(e,t)=>{this.setYZData({countdown:t})},onEnd(){i||(wx.showToast({title:"开奖时间已到，跳转详情页面",icon:"none"}),a.a.redirect({url:"/"+h+"/ump/gift/share/index?giftid="+t}))}}):this.setYZData({lotteryEnd:!0})},handleViewMyPresent(){this.data.isPresenter&&!this.data.presenterHaveTaken?this.handleViewDetail():a.a.redirect({url:"/"+h+"/ump/gift/share/index?gift_id="+this.data.giftId})},handleTakeGiftClick(){var{giftId:e}=this.data;(2===this.data.gameType?this.engageLottery(e):this.takeGift(e)).then(this.commonGiftSuccessHandler).catch(this.commonGiftFailHandler)},commonGiftSuccessHandler(e){e.orderNo&&(wx.showToast({title:"领取成功",icon:"none"}),a.a.redirect({url:"/"+h+"/ump/gift/share/index?gift_id="+this.data.giftId}))},commonGiftFailHandler(e){101504001===e.code||101504010===e.code||101504024===e.code?this.onTakeGiftError(e.code):wx.showToast({title:e.msg||"领取礼物失败，请重试",icon:"none"})},onTakeGiftError(e){wx.showToast({title:{101504001:"来晚啦，礼物已被抢光",101504010:"来晚啦，礼物已经过期了",101504024:"来晚啦，礼盒已经开奖了"}[e],icon:"none"}),a.a.redirect({url:"/"+h+"/ump/gift/share/index?gift_id="+this.data.giftId})},fetchGiftBoxInfo(e){return this.fetch("wscump/gift/giftbox.json",{giftId:e})},takeGift(e){return this.fetch("wscump/gift/takegift.json",{giftId:e})},engageLottery(e){return this.fetch("wscump/gift/engagelottery.json",{giftId:e})},fetch:(e,t)=>new Promise((i,n)=>{d.request({path:e,data:t,success(e){e=r.a.toCamelCase(e),i(e)},fail(e){n(e)}}).catch(e=>{n(e)})}),checkJumpCondition(e){var{isPresenter:t,effectiveTime:i,gameType:n,lotteryEnd:a,alreadyTaken:r,useUp:o}=e;if(t)return!1;var s=Date.now()>i&&i>-1;return!!(r||o||2===n&&a||s)||void 0},loginBywxAuthorize(e){var t={event:e,redirectUrl:!1,success:()=>{this.handleTakeGiftClick()},fail(e){Object(s.a)(e||"手机号绑定失败，无法进行签到")}};return Object(c.a)(t)}})},CgAV:function(e,t,i){var n=i("WRHT");t.a=n.a},WRHT:function(e,t,i){i.d(t,"b",function(){return a});var n=i("z24M");var a=()=>{var e=getApp().getSystemInfoSync();return!Object(n.a)("transactionWeappFlag")&&(!e.environment||"wxwork"!==e.environment||"ios"!==e.platform)};t.a=function(e){void 0===e&&(e={});var t=getCurrentPages();e=Object.assign({selector:"#account-wx-login",context:t.length?t[t.length-1]:null},e);var{context:i}=e;if(!i||!i.selectComponent)throw new Error("context is required");var n=i.selectComponent(e.selector);if(!n)throw new Error("Can not find the selector "+e.selector);e.selectComponent=n,n.wxLogin&&n.wxLogin(e)}}})); 
 			}); 	require("packages/ump/gift/open-gift/index.js");
 		__wxRoute = 'packages/ump/gift/gift-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/gift/gift-list/index.js';	define("packages/ump/gift/gift-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+9JZ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"+9JZ":function(t,e,s){s.r(e);var a=s("qJXH"),i=s("v6dD"),r=s("taYb"),o=s("RY8z"),d=s("a1Mm"),n=getApp();Object(a.b)({data:{scroll:!1,tabList:[{id:"donate",title:"我送出的"},{id:"receive",title:"我领取的"},{id:"lottery",title:"我参与的"}],selectedId:"donate",orderList:[]},tabPage:{donate:{list:[],page:1,pageSize:20,finished:!1},receive:{list:[],page:1,pageSize:20,finished:!1},lottery:{list:[],page:1,pageSize:20,finished:!1}},onLoad(){this.loadOrderList(this.data.selectedId),this.on("ensure:gift:address",()=>{this.clearOrderList(),this.loadOrderList()})},onPullDownRefresh(){this.clearOrderList(),this.loadOrderList(),wx.stopPullDownRefresh()},loadOrderList(t){var e=null,s="string"==typeof t&&t||this.data.selectedId,a=this.tabPage[s]||{};if(!a.finished){var i={page_no:a.page,page_size:a.pageSize};switch(s){case"donate":e="wscump/gift/donor_gift_byuserid.json";break;case"receive":e="wscump/gift/receive_gift_byuserid.json";break;default:e="wscump/gift/gift_record_byuserid.json";}wx.showLoading(),n.request({path:e,data:i}).then(t=>{wx.hideLoading(),"donate"===s?this.formatDonateOrderData(r.a.toCamelCase(t),s):"receive"===s?this.formatReceiveOrderData(r.a.toCamelCase(t),s):"lottery"===s&&this.formatRecordData(r.a.toCamelCase(t),s)}).catch(t=>{wx.hideLoading();[101500003,101504014,101504019,101504017].indexOf(t.code)>-1?this.pushOrderList([],s):wx.showToast({title:t.msg||"请求出错了",icon:"none",duration:2e3})})}},clearOrderList(){var t=this.tabPage,e=t[this.data.selectedId]||{};e.list=[],e.page=1,e.finished=!1,this.tabPage=t,this.setYZData({orderList:[]})},formatDonateOrderData(t,e){var s=Array.isArray(t)&&t||[];s.forEach(t=>{var e=t.mainInfo||{};t.mode="donate",t.alias=e.alias;var s=1===e.activityType,a=e.lotteryTime<Date.now();s?a?(t.statusDesc="已开奖",t.actionDesc="",t.actionType=""):(t.statusDesc="待开奖",t.actionDesc="继续赠送",t.actionType="donate"):e.isReceive?(t.statusDesc="已领完",t.actionDesc="",t.actionType=""):(t.statusDesc="已领取"+e.givenNum+"/"+e.num+"份",t.actionDesc="继续赠送",t.actionType="donate"),t.itemList&&t.itemList.length>0&&(t.itemList=t.itemList.map(t=>{if(t.goodsInfo&&"string"==typeof t.goodsInfo)try{t.goodsInfo=JSON.parse(t.goodsInfo)}catch(e){t.goodsInfo={}}return{title:t.goodsName||"",thumb:Object(d.a)(t.goodsInfo.img_url,"!200x200.jpg"),price:Number((t.unitPrice||0)/100).toFixed(2),num:t.num||1,status:"领取截止日期: "+this.formatTime(e.effectiveTime),isLottery:e.isLottery}}))}),this.pushOrderList(s,e)},formatReceiveOrderData(t,e){var s=Array.isArray(t)&&t||[];s.forEach(t=>{switch(t.mode="receive",t.state){case 10:t.statusDesc="未填写地址",t.actionDesc="填写地址",t.actionType="address";break;case 50:t.statusDesc="待发货";break;case 60:t.statusDesc="已发货";break;case 99:t.statusDesc="已转赠";}t.itemList&&t.itemList.length>0&&(t.itemList=t.itemList.map(e=>{if(e.goodsInfo&&"string"==typeof e.goodsInfo)try{e.goodsInfo=JSON.parse(e.goodsInfo)}catch(t){e.goodsInfo={}}return{title:e.goodsName||"",thumb:Object(d.a)(e.goodsInfo.img_url,"!200x200.jpg"),status:"领取截止日期: "+this.formatTime(t.effectiveTime)}}))}),this.pushOrderList(s,e)},formatRecordData(t,e){var s=Array.isArray(t)&&t||[];s.forEach(t=>{switch(t.mode="lottery",t.lotteryStatus){case 0:t.statusDesc="待开奖";break;case 1:t.statusDesc="已中奖";break;case 2:t.statusDesc="未中奖";break;default:t.statusDesc="开奖中";}t.itemList&&t.itemList.length>0&&(t.itemList=t.itemList.map(e=>{if(e.goodsInfo&&"string"==typeof e.goodsInfo)try{e.goodsInfo=JSON.parse(e.goodsInfo)}catch(t){e.goodsInfo={}}return{title:e.goodsName||"",thumb:Object(d.a)(e.goodsInfo.img_url,"!200x200.jpg"),price:Number((e.unitPrice||0)/100).toFixed(2),num:e.num||1,status:"开奖时间: "+Object(i.b)(t.lotteryTime,"YYYY-MM-DD HH:mm")}}))}),this.pushOrderList(s,e)},pushOrderList(t,e){var s=this.tabPage,a=s[e]||{};t&&t.length>0?(a.list=a.list.concat(t),a.finished=!1,a.page++,this.setYZData({orderList:a.list})):(0===a.list.length&&this.setYZData({orderList:[]}),a.finished=!0),this.tabPage=s},formatTime:t=>t>0&&t<5e12?Object(i.b)(t,"YYYY-MM-DD HH:mm"):"永久有效",parseSkuStr:t=>t=(t=t&&"string"==typeof t?JSON.parse(t):[]).filter(t=>t.v).map(t=>t.v).join(", "),handleTabsClick(t){var{detail:e}=t,s=this.data.tabList[e.index].id;this.setYZData({selectedId:s});var a=this.tabPage[s]||{};a.list.length>0||a.finished?this.setYZData({orderList:a.list}):this.loadOrderList(s)},onOrderClick(t){var{detail:e}=t;o.a.navigate({url:"/packages/ump/gift/open-gift/index?gift_id="+e.alias})},doAction(t){var{detail:e}=t,s=null;"address"===e.actionType?s="/packages/ump/gift/share/index?gift_id="+e.alias:"donate"===e.actionType&&(s="/packages/ump/gift/share/index?gift_id="+e.alias+"&presenter_view=1"),s&&o.a.navigate({url:s})}})}})); 
 			}); 	require("packages/ump/gift/gift-list/index.js");
 		__wxRoute = 'packages/ump/bundle-purchase/goods-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/bundle-purchase/goods-list/index.js';	define("packages/ump/bundle-purchase/goods-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Jead",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Jead:function(e,a,t){t.r(a);var r=t("Fcif"),s=t("qJXH"),i=t("2wjL"),l=t("lRMv"),c=t("WOkX"),h=t("CKyg"),g=getApp();Object(s.b)({data:{pageUrl:"",sl:""},onLoad(e){var a=e.activityAlias||e.alias,{sl:t}=e,s=i.a.add("/"+this.__route__,e);this.path=s,Object(l.g)(Object(r.a)({},e,{ump_alias:a,ump_type:"bale",redirectUrl:s})).then(()=>{this.setYZData({pageUrl:Object(c.a)({url:i.a.add("/wscump/bale/recommend",{alias:a}),sl:t})})})},onShow(){g.trigger("component:sku:cart",{type:"add"})},onMessage(e){var a=(e.detail||{}).data||[];this.sl=Object(h.a)(a),a.length&&a.forEach(e=>{var{type:a,config:t={}}=e;if("BALE.share"===a){var{imageUrl:r="",title:s=""}=t;this.shareConfig={title:s,imageUrl:r}}})},onShareAppMessage(){var{title:e,imageUrl:a}=this.shareConfig,{path:t}=this;return this.sl&&(t=Object(c.a)({url:t,sl:this.sl})),{title:e,imageUrl:a,path:t}}})}})); 
 			}); 	require("packages/ump/bundle-purchase/goods-list/index.js");
 		__wxRoute = 'packages/ump/discount-packages/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/discount-packages/index.js';	define("packages/ump/discount-packages/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jZNT",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{gc3r:function(t,e,a){a.d(e,"b",function(){return u}),a.d(e,"a",function(){return h});var i=a("Fcif"),s=a("jA1y"),c=a("vgcL"),o=a("2wjL"),d=a("u8kV"),r=a("rDSc"),g=a("8B9M"),n=function(t,e){t||!1!==e.isNeedShareMore&&this.setYZData({salesman:e})},u=t=>{var e=Object(r.a)(Object(i.a)({},t,{path:t.url}),"url");return Object(s.c)(e)},h=function(t){var{scene:e,sst:a,gst:s,getSalesmanData:r=n,query:h}=t,l=Object(g.a)()||{},k=l.getToken()||{},{route:p="",options:v={}}=Object(d.d)(),y=h||v,b=o.a.add(p,y),S={gst:s=s||Object(c.e)(e),sst:a,sourceUrl:b},{yzUserId:m}=k;Object(c.f)({url:b,logParams:l.logger.getLogParams&&l.logger.getLogParams(),userId:m,request:u}),Object(c.a)(Object(i.a)({},S)),Object(c.b)({},r.bind(this))}},jZNT:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("qJXH"),c=a("xyw3"),o=a("a1Mm"),d=a("taYb"),r=a("1Uvd"),g=a("2wjL"),n=a("zMoS"),u=a("hHpg"),h=a("lRMv"),l=a("Hhx2"),k=a("KQ2A"),p=a("RY8z"),v=a("i+tm"),y=a("9CuX"),b=a("RQUM"),S=a("rwCI"),m=a("gc3r"),P=getApp(),I=Object(r.a)(8);Object(s.b)({goodsSkus:{},currentGoods:{},needMessageList:[],data:{packagePrice:0,goodsId:"",activityAlias:"",loading:!0,showSku:!1,isStart:!1,activityEnd:!1,mainGoods:null,skuData:{goods:{},sku:{}},skuExtraData:{hideSkuStepper:!0,useCustomHeaderPrice:!0,isMatchPackage:!1,activityPrice:0,originPrice:0},icon:{normal:"https://img01.yzcdn.cn/public_files/2019/04/01/d47a25ce53226982068cb7da815ca420.png",active:"https://img01.yzcdn.cn/public_files/2019/04/01/bcd4aeddc000d5ae980eb1b0cd70eee2.png"},themeClass:P.themeClass,checkedList:[],packages:[],payGoodsList:[],salesman:{}},onLoad(t){var{activityAlias:e=""}=t;if(m.a.call(this,{sst:12}),e){var a=g.a.add("/"+this.route,t);Object(h.g)(Object(i.a)({},t,{umpAlias:e,umpType:"packagebuy",redirectUrl:a})).then(()=>{this.getActivityInfo(t)})}else this.getActivityInfo(t)},getActivityInfo(t){var{goodsId:e="",activityAlias:a=""}=t;this.setYZData({goodsId:e,activityAlias:a}),this.$log={act_type:"7"},wx.showLoading(),this.fetchActivity().then(t=>{t=d.a.toCamelCase(t),wx.hideLoading();var{isStart:e,packages:a,mainGoods:i,isMatchPackage:s,packagePrice:c,checkedList:o,payGoodsList:r,pageTitle:g}=this.initData(t);g&&wx.setNavigationBarTitle({title:g}),this.setYZData({packages:a,checkedList:o,mainGoods:i,packagePrice:c,isMatchPackage:s,payGoodsList:r,loading:!1,isStart:e,"skuExtraData.hideSkuStepper":!s,"skuExtraData.isMatchPackage":s})}).catch(()=>{wx.hideLoading(),this.jumpEmptyPage()})},jumpEmptyPage(){var t="/wscump/common/activity-not-find?kdt_id="+P.getKdtId();p.a.redirect({url:"/pages/common/webview-page/index?src="+encodeURIComponent(t)+"&title=优惠套餐"})},onShareAppMessage(){var{goodsId:t,activityAlias:e,packages:a}=this.data,i=g.a.add("/packages/ump/discount-packages/index",{goodsId:t,activityAlias:e});return{title:"推荐你看下，超低价格拿走套餐里的全部商品哟！",imageUrl:a[0].goodsList[0].thumbUrl,path:i}},generatePayGoodsList(t,e,a){void 0===a&&(a=[]);var i=e.map(e=>({goodsId:e.id,num:e.num,kdtId:e.kdtId,skuId:e.currentSkuId,price:e.price,collocationPrice:e.collocationPrice,activityAlias:t.idAlias,activityId:t.id,activityType:7}));return a.concat(i)},initData(t){var e=null,a=[],i=[],s=t[0],{goodsList:d,activity:r}=s,g=1===t.length&&1===s.activity.type,u=this.isStart(r),h=t.length>1?"":Object(n.a)(r,"title","优惠套餐"),l=P.getBuyerId()||"",k=P.getKdtId();return t.forEach((t,e)=>{var a,i,s;(null==(a=t.alg)?void 0:a.length)>0&&(null==(i=P.logger)||i.log({et:"view",ei:"packageBuy_component_view",en:"组件曝光",pt:"packagebuy",params:{act_id:null==t||null==(s=t.activity)?void 0:s.id,act_type:7,alg:t.alg,buyer_id:l,kdt_id:k}}));var d=t.activity.price,r=t.goodsList.length;g&&(t.goodsList=t.goodsList.sort((t,e)=>Number(e.major)-Number(t.major))),t.checked=0===e,t.savePrice=Object(c.a)(t.decrease).toYuan(),t.goodsList.forEach((e,a)=>{var i=Object(b.f)(e.hasMultiSkus,e.skus,e.totalStock),s=Object(b.e)(e.hasMultiSkus,e.price,e.skus,e.totalStock),n=""+t.activity.id+e.id,u={checked:!1,collocationPrice:i.price,bannerId:"packagebuy."+t.activity.id+"~list~"+a+"~"+I,activityPrice:i.priceInYuan||Object(c.a)(d/r).toYuan(),thumbUrl:Object(o.a)(e.thumbUrl,"!large.webp"),originPrice:s.originPrice,price:s.price,currentSkuId:e.hasMultiSkus?null:e.skus[0].id,num:e.collocationNum||1,desc:Object(b.c)(e.hasMultiSkus,g,e.messageGoods,e.num)};Object.assign(e,u),e.requiredMessage&&this.needMessageList.push(n),e=Object(b.g)(e,{isMatchPackage:g})})}),g?(e=d[0],s.goodsList=d.slice(1),s.decrease=e.price-e.collocationPrice,r.price=e.collocationPrice,i.push(String(e.id)),a=this.generatePayGoodsList(r,[e])):(i.push(r.idAlias),a=this.generatePayGoodsList(r,d)),P.trigger("umpActivity:loaded",r.id,{act_type:"7",act_id:r.id}),{isStart:u,packages:t,mainGoods:e,pageTitle:h,checkedList:i,payGoodsList:a,isMatchPackage:g,packagePrice:r.price}},isStart(t){var e=1e3*t.startAt||0;return new Date(Date.now()).getTime()>e},handleSelectPackage(t){var{activity:e,goodsList:a}=t,i=this.isStart(e),{packages:s}=this.data,c=this.generatePayGoodsList(e,a);s.forEach(t=>{t.checked=t.activity.id===e.id}),this.setYZData({isStart:i,payGoodsList:c,packagePrice:e.price,checkedList:[e.idAlias],currentPackage:t,packages:s})},togglePackage(t){var{currentPackage:e}=t.currentTarget.dataset;this.handleSelectPackage(e)},handleSelectGoods(t,e){if(t.totalStock){if(!e)this.selectComponent(".checkboxes-"+t.id).toggle();var{checkedList:a,packages:i,payGoodsList:s}=this.data,{activity:c={}}=i[0],o=String(t.id);if(a.indexOf(o)>-1){if(!s.some(e=>e.goodsId===t.id)){var d=this.generatePayGoodsList(c,[t],s);this.setYZData({payGoodsList:d})}this.setYZData({["packages[0].goodsList["+this.goodsIndex+"].checked"]:!0})}else this.setYZData({payGoodsList:s.filter(e=>e.goodsId!==t.id),["packages[0].goodsList["+this.goodsIndex+"].checked"]:!1})}},toogleShowSku(t,e){this.packageIndex=0,this.isToggleGoodsSku=!0,this.generateSkuData(t,e).then(e=>{this.setYZData({skuData:e,showSku:!0,"skuExtraData.originPrice":t.originPrice,"skuExtraData.activityPrice":t.activityPrice})})},toggleGoods(t){var{goods:e,activity:a,index:i}=t.currentTarget.dataset;this.data.isMatchPackage&&(this.goodsIndex=i,this.currentGoods=e,!e.hasMultiSkus||e.currentSkuId?this.handleSelectGoods(e):this.toogleShowSku(e,a.id))},fetchActivity(){var{goodsId:t,activityAlias:e}=this.data;return t?Object(S.b)(t):Object(S.a)(e)},handleShowSku(t){var{detail:e}=t,{packageIndex:a,goodsIndex:i}=e,{packages:s,mainGoods:c,isMatchPackage:o}=this.data,d=i>-1?s[a].goodsList[i]:c,r=i>-1?s[a].activity:s[0].activity;this.packageIndex=a,this.goodsIndex=i,this.currentGoods=d,this.isToggleGoodsSku=!1,this.generateSkuData(d,r.id).then(t=>{var e=Object(b.f)(d.hasMultiSkus,d.skus,o),a=Object(b.e)(d.hasMultiSkus,d.price,d.skus);this.setYZData({skuData:t,showSku:!0,"skuExtraData.originPrice":a.originPrice,"skuExtraData.activityPrice":e.priceInYuan})})},handleCloseSku(){this.setYZData({showSku:!1})},generateSkuData(t,e){var{id:a,alias:i,title:s,thumbUrl:c,hasMultiSkus:o}=t,d=""+e+a;if(this.goodsSkus[d])return Promise.resolve(this.goodsSkus[d]);var r={activityId:e,goodsId:a},g={id:a,alias:i,title:s,picture:c};return Object(S.c)(r).then(t=>((t=Object(l.a)(t)).list&&Array.isArray(t.list)&&t.list.forEach(t=>{t.price=t.priceInFen}),t.noneSku=!o,this.goodsSkus[d]={goods:g,sku:t},Promise.resolve({goods:g,sku:t}))).catch(t=>{wx.showToast({title:t.msg||"sku信息获取失败，请重试",icon:"none"})})},onSkuSelected(t){var{selectedSkuComb:e}=t.detail;if(e&&e.id){var{skus:a}=this.currentGoods,i=Object(b.b)(a,e.id);this.setYZData({"skuExtraData.activityPrice":i.activityPrice,"skuExtraData.originPrice":i.originPrice})}},getNewPayGoodsList(t,e,a,s){var{payGoodsList:c,isMatchPackage:o}=this.data,d=c.some(e=>e.goodsId===t.id),r=c.slice(0);return!d&&o&&(r=this.generatePayGoodsList(e,[t],r)),r=r.map(c=>(c.goodsId===a&&c.activityId===e.id&&(c.collocationPrice=t.collocationPrice,c.skuId=t.currentSkuId,c.price=t.price,c.num=t.num,Object.assign(c,Object(i.a)({},s))),c))},setPackagePrice(t){t.forEach(t=>{var e=0;t.goodsList.forEach(t=>{e+=t.price*t.num});var a=e-t.activity.price;t.savePrice=Object(c.a)(a).toYuan()})},handlePickSkuFinish(t){var{detail:e}=t,{selectedSkuComb:a,selectedNum:i,goodsId:s,selectedSkuValues:o,messages:d={}}=e,{packages:r,mainGoods:g,isMatchPackage:n}=this.data,u=r[this.packageIndex],h=u.activity,l=this.goodsIndex>-1?u.goodsList[this.goodsIndex]:g;if(a&&a.id&&(l.currentSkuId=a.id,l.price=a.price,l.originPrice=Object(c.a)(a.price).toYuan(),n)){var k=Object(b.b)(l.skus,a.id);Object.assign(l,k)}if(n&&i&&(l.num=i,l.desc=Object(b.c)(l.hasMultiSkus,n,l.messageGoods,i)),o&&o.length&&(l.desc=o.join("，")),l.messageGoods&&Object.keys(d).length){var p=""+u.activity.id+l.id;!l.hasMultiSkus&&(l.desc="已添加商品留言");var v=null;this.needMessageList.forEach((t,e)=>{t===p&&(v=e)}),this.needMessageList.splice(v,1)}var y=this.getNewPayGoodsList(l,h,s,d);this.goodsIndex>-1?(this.setPackagePrice(r),this.setYZData({showSku:!1,packages:r,payGoodsList:y},()=>{var{checkedList:t}=this.data;n&&-1===t.indexOf(String(l.id))&&this.handleSelectGoods(l)})):this.setYZData({showSku:!1,payGoodsList:y,mainGoods:l})},noop(t){var{goods:e,index:a,activity:i}=t.currentTarget.dataset;this.packageIndex=0,this.goodsIndex=a,this.currentGoods=e,e.hasMultiSkus&&!e.currentSkuId&&this.toogleShowSku(e,i.id),this.handleSelectGoods(e,1)},packageNoop(t){var{currentPackage:e}=t.currentTarget.dataset;this.handleSelectPackage(e)},onCheckedListChange(t){if(!(this.data.packages.length>1)){var e=t.detail;this.setYZData({checkedList:e})}},goPay(){var t=this.data.payGoodsList,e=Object(b.h)(t,this.data.isMatchPackage,this.needMessageList);if(e)return Object(u.a)(e);var a=P.getKdtId(),{activityAlias:i,activityId:s}=t[0],c={kdtId:a,activityAlias:i,activityId:s,activityType:7},o=Object(b.d)(t);Object(v.b)(y.a.PackageBuy,y.b.PackageBuy,o),Object(k.c)({goodsList:t,extraData:c})},handleGoHomePage(){p.a.switchTab({url:"/packages/home/dashboard/index"})}})}})); 
 			}); 	require("packages/ump/discount-packages/index.js");
 		__wxRoute = 'packages/ump/sign-in/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/sign-in/index.js';	define("packages/ump/sign-in/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("LeSx",{LeSx:function(e,r){Page({onLoad(e){getApp().onPageNotFound({path:this.route,query:e})}})}}); 
 			}); 	require("packages/ump/sign-in/index.js");
 		__wxRoute = 'packages/ump/membercard-groupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/membercard-groupon/index.js';	define("packages/ump/membercard-groupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9hH9",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"9hH9":function(e,a,r){r.r(a);var s=r("qJXH"),t=r("2wjL"),i=r("Kleg");Object(s.b)({data:{url:""},onLoad(e){var a=e.cardAlias,r=t.a.add("/"+this.__route__,e),s=e.ump_alias,u=e.activity_type||e.activityType||4;Object(i.a)({umpAlias:s,cardAlias:a,activityType:u,query:e},r).then(e=>{e&&this.setYZData({url:"https://h5.youzan.com/wscuser/membercard/groupon?cardAlias="+a+"&qr=customercard_"+a+"&ump_alias="+s+"&ump_type=groupOn"})})},onMessage(e){var a=e.detail.data.filter(e=>"ZNB.share"===e.type);this.shareConfig=a.pop().config},onShareAppMessage(){return this.shareConfig||{}}})}})); 
 			}); 	require("packages/ump/membercard-groupon/index.js");
 		__wxRoute = 'packages/ump/coupon-pack/fetch/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/coupon-pack/fetch/index.js';	define("packages/ump/coupon-pack/fetch/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gswi",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{gswi:function(t,a,e){e.r(a);var s=e("Fcif"),c=e("2wjL"),i=e("qJXH"),r=getApp();Object(i.b)({data:{src:"",alias:""},onLoad(t){var{alias:a,kdt_id:e,kdtId:i}=t;this.query=t,this.currentKdtId=e||i||r.getKdtId(),this.getCouponPackInfo({kdtId:this.currentKdtId,alias:a}),this.setYZData({alias:a,src:c.a.add("https://h5.youzan.com/wscump/coupon-pack/fetch",Object(s.a)({},t,{kdtId:this.currentKdtId}))})},getCouponPackInfo(t){r.request({path:"/wscump/coupon-pack/getByAlias.json",method:"GET",query:t}).then(t=>{t.isShare||wx.hideShareMenu()})},onShareAppMessage(){return{title:"优惠券礼包",path:"/packages/ump/coupon-pack/fetch/index?alias="+this.data.alias,imageUrl:"https://img01.yzcdn.cn/wscump/coupon-pack/fetch/top_image_2.png"}}})}})); 
 			}); 	require("packages/ump/coupon-pack/fetch/index.js");
 		__wxRoute = 'packages/ump/split-coupon-friend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/split-coupon-friend/index.js';	define("packages/ump/split-coupon-friend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("d4bn",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{PidN:function(e,t,i){i.d(t,"a",function(){return n});var r=i("Fcif"),s=i("lRMv"),a=getApp();function n(e,t,i,n,o){if(void 0===e&&(e={}),void 0===o&&(o={}),!i||!t||!n)return a.logger.appError({name:u||"umpEnterShop_without_necessary_params",message:p||"调用进店方法缺少必要参数",detail:{umpType:i,umpAlias:t,redirectUrl:n,appVersion:a.getVersion(),launchOption:wx.getLaunchOptionsSync()}}),Promise.reject();var{logName:u,logMsg:p}=o;return Object(s.g)(Object(r.a)({},e,{umpAlias:t,umpType:i,redirectUrl:n}))}},d4bn:function(e,t,i){i.r(t);var r=i("Fcif"),s=i("qJXH"),a=i("svh/"),n=i("PidN"),o=i("2wjL"),u=i("QQZL");Object(s.a)(Object(r.a)({store:()=>(u.a.name="split-coupon-friend"+new Date/1e3,u.a),mapData:Object(r.a)({},Object(a.h)(["queryOptions","hasResult"]),Object(a.f)(["shareCopyText","shareConfig"]))},Object(a.e)(["FETCH_SHOP_NAME","FETCH_ACTIVITY_INFO"]),Object(a.g)(["SET_QUERY_OPTIONS"]),{onPullDownRefresh(){var{queryOptions:e}=this.data;this.init(e),wx.stopPullDownRefresh()},onLoad(e){void 0===e&&(e={});var{alias:t}=e,i=o.a.add("/"+this.__route__,e);Object(n.a)(e,t,"splitCouponFriend",i,{name:"splitCouponFriend_without_ump_alias",message:"活动页缺少必要参数"}).then(()=>{this.init(e)}).catch(()=>{this.init(e)})},init(e){this.SET_QUERY_OPTIONS(e),this.FETCH_SHOP_NAME(),this.FETCH_ACTIVITY_INFO()},handleShare(e){"poster"===e.type&&(this.showSharePop=!1,this.showPoster=!0)},onShareAppMessage(){return this.data.shareConfig}}))}})); 
 			}); 	require("packages/ump/split-coupon-friend/index.js");
 		__wxRoute = 'packages/ump/plusbuy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/plusbuy/index.js';	define("packages/ump/plusbuy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("shet",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{shet:function(e,t,a){a.r(t);var r=a("Fcif"),s=a("qJXH"),i=a("2wjL"),l=a("lRMv"),h=a("WOkX"),u=a("CKyg"),d=getApp();Object(s.b)({data:{pageUrl:"",sl:""},onLoad(e){void 0===e&&(e={});var t=e.alias,a=i.a.add("/"+this.__route__,e);this.path=a,Object(l.g)(Object(r.a)({},e,{umpAlias:t,umpType:"plusBuy",redirectUrl:a})).then(()=>{var t=i.a.add("/wscump/plusbuy/detail",Object(r.a)({},e,{kdt_id:d.getKdtId(),queryCombo:!0}));this.setYZData({pageUrl:t})})},onMessage(e){var t=(e.detail||{}).data||[];this.sl=Object(u.a)(t),t.length&&t.forEach(e=>{var{type:t,config:a={}}=e;if("PLUS_BUY.share"===t){var{imageUrl:r="",title:s=""}=a;this.shareConfig={title:s,imageUrl:r}}})},onShareAppMessage(){var{title:e,imageUrl:t}=this.shareConfig,{path:a}=this;return this.sl&&(a=Object(h.a)({url:this.path,sl:this.sl})),{title:e,imageUrl:t,path:a}}})}})); 
 			}); 	require("packages/ump/plusbuy/index.js");
 		__wxRoute = 'packages/ump/new-lottery/casino/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/casino/index.js';	define("packages/ump/new-lottery/casino/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FUUA",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FUUA:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("hHpg"),o=a("qJXH"),r=a("2wjL"),n=a("lRMv"),c=a("psOK"),h=a("WAgn"),l=a("v6dD"),d=a("gc3r"),g=a("ayF/"),p=a("1F7m"),u=getApp();Object(o.b)({data:{alias:"",shopLogo:"",shopName:"",inited:!1,showLogo:!1,showDetail:!1,recordUrl:"",bgImageUrl:"",winnerList:[],pointsName:"积分",followExtraData:{},shareImage:"",shareTitle:"",salesman:{},appTemplateType:g.l.COMMON_DRAW,wecomCustomerQrCode:"",showWecomQrCodePopup:!1},onLoad(e){var{alias:t}=e;d.a.call(this,{sst:14,gst:p.a.TINY_PAGE});var a=r.a.add("/"+this.route,e);this.setYZData({alias:t,followExtraData:{bizCode:2,bizSubCode:0,activityKey:t,feature:e,targetUrl:a,targetImg:"https://img01.yzcdn.cn/wscump/lottery/lucky-draw-preview2.png"}}),Object(n.g)(Object(s.a)({},e,{umpAlias:t,umpType:"wheel",redirectUrl:a})).then(()=>{this.initBaseInfo(),this.initData()})},initBaseInfo(){var{alias:e}=this.data;u.getShopInfo().then(t=>{var a=t.shop_name,s=t.logo,i=g.n+"?alias="+e;this.setYZData({shopName:a,shopLogo:s,recordUrl:i})}),u.getPointsName().then(e=>{var{pointsName:t="积分"}=e;this.setYZData({pointsName:t})}).catch(()=>{this.setYZData({pointsName:"积分"})})},initData(){var{alias:e}=this.data,t=u.getKdtId();this.roulette=this.selectComponent("#roulette"),this.getUserPoints(),this.getWinners(e),wx.showLoading({title:"加载中"}),c.a.getActivityByAlias({alias:e,kdtId:t}).then(e=>(this.checkShowRecommendGoods(e.activityStatus),this.processInfo(e),this.getShareSetting(e.id),this.roulette.getStatus())).then(()=>{wx.hideLoading(),this.setYZData({inited:!0})}).catch(e=>{wx.hideLoading(),Object(i.a)(e.msg||"获取活动信息失败")})},getShareSetting(e){c.a.getShareSetting({activityId:e}).then(e=>{this.setYZData({shareImage:e.bannerImageUrl,shareTitle:e.shareTitle})})},getUserPoints(){var e=u.getKdtId();c.a.getUserPoints({kdt_id:e}).then(e=>{this.setYZData({credit:e.currentPoints||0})}).catch(e=>{if(u.checkSpecialShopDZ())return this.setYZData({credit:"-"}),void i.a.fail(e.msg||e.message||"获取用户积分失败");i.a.fail("获取用户积分失败")})},getWinners(e){c.a.getActivityWinners({alias:e}).then(e=>{null==e||e.forEach(e=>{e.createAt=Object(l.b)(e.createAt,"YYYY-MM-DD HH:mm:ss")}),this.setYZData({winnerList:e})}).catch(e=>{i.a.fail(e||"获取信息失败")})},checkShowRecommendGoods(e){e===g.u.END&&c.a.getRecommend({scene:"wsc~wheel~rec"}).then(e=>{this.setYZData({recommendGoods:e,openType:g.i.END,showFailPopup:!0})}).catch(e=>{Object(i.a)(e.msg||"获取推荐商品失败")})},processInfo(e){var{view:t,endDate:a,turntables:s,startDate:i,costPoints:o,activityStatus:r,unWinningName:n,unWinningWords:c,unWinningJumpUrl:l,unWinningImageUrl:d,orderJumpUrl:p,appTemplateType:u,wecomCustomerQrCode:m}=e,{bgImageUrl:w,description:D,joinThresholdDesc:b,isShowLogoImage:v,isShowWinnerList:f,bgColor:j=g.d}=t,{animationList:S,unWinningAward:U}=h.a.setAnimationList(s,n,c,d,l),Y=h.a.reorderAnimationList(S);Y=h.a.filterAwardInfo(Y),this.setYZData({view:t,endDate:a,startDate:i,costPoints:o,description:D,joinThresholdDesc:b,activityStatus:r,unWinningAward:U,animationList:Y,showLogo:v,showWinnerList:f,bgImageUrl:w||g.e,themeColor:g.g,bgColor:j,orderJumpUrl:p,appTemplateType:u,wecomCustomerQrCode:m})},onShareAppMessage(){this.roulette.handleShareSuccess();var e="/packages/ump/new-lottery/casino/index?alias="+this.data.alias;return{title:this.data.shareTitle||g.s,path:e,imageUrl:this.data.shareImage||g.r}},closeDetail(){this.setYZData({showDetail:!1})},openDetail(){u.logger.log({et:"click",ei:"verb_index_rule",en:"点击活动规则"}),this.setYZData({showDetail:!0})},handleClickMyGift(){u.logger.log({et:"click",ei:"verb_index_prize",en:"点击我的奖品"}),wx.navigateTo({url:this.data.recordUrl})},handleClickShopName(){u.logger.log({et:"click",ei:"verb_index_shop",en:"点击店铺名称"}),wx.reLaunch({url:"/packages/home/dashboard/index"})},handleJoined(){this.getUserPoints()},openFailPopup(e){var{detail:t}=e;this.setYZData(Object(s.a)({},t,{showFailPopup:!0}))},closeFailPopup(){this.setYZData({showFailPopup:!1})},openWecomQrCodePopup(){this.setYZData({showWecomQrCodePopup:!0})},closeWecomQrCodePopup(){this.setYZData({showWecomQrCodePopup:!1})},updateTasks(e){var{detail:t}=e;this.setYZData({failPopupTasks:t.tasks})}})},gc3r:function(e,t,a){a.d(t,"b",function(){return d}),a.d(t,"a",function(){return g});var s=a("Fcif"),i=a("jA1y"),o=a("vgcL"),r=a("2wjL"),n=a("u8kV"),c=a("rDSc"),h=a("8B9M"),l=function(e,t){e||!1!==t.isNeedShareMore&&this.setYZData({salesman:t})},d=e=>{var t=Object(c.a)(Object(s.a)({},e,{path:e.url}),"url");return Object(i.c)(t)},g=function(e){var{scene:t,sst:a,gst:i,getSalesmanData:c=l,query:g}=e,p=Object(h.a)()||{},u=p.getToken()||{},{route:m="",options:w={}}=Object(n.d)(),D=g||w,b=r.a.add(m,D),v={gst:i=i||Object(o.e)(t),sst:a,sourceUrl:b},{yzUserId:f}=u;Object(o.f)({url:b,logParams:p.logger.getLogParams&&p.logger.getLogParams(),userId:f,request:d}),Object(o.a)(Object(s.a)({},v)),Object(o.b)({},c.bind(this))}}})); 
 			}); 	require("packages/ump/new-lottery/casino/index.js");
 		__wxRoute = 'packages/ump/new-lottery/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/new-lottery/list/index.js';	define("packages/ump/new-lottery/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pze/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"pze/":function(r,e,s){s.r(e);var a=s("qJXH");Object(a.b)({data:{src:""},onLoad(r){var{alias:e}=r;this.setYZData({src:"https://h5.youzan.com/wscump/lottery/record?alias="+e})}})}})); 
 			}); 	require("packages/ump/new-lottery/list/index.js");
 		__wxRoute = 'packages/ump/presents/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/presents/index.js';	define("packages/ump/presents/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("xrUR",{xrUR:function(r,e){Page({})}}); 
 			}); 	require("packages/ump/presents/index.js");
 		__wxRoute = 'packages/ump/handsel-expand/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/handsel-expand/index.js';	define("packages/ump/handsel-expand/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fTcG",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{PidN:function(e,a,t){t.d(a,"a",function(){return o});var r=t("Fcif"),s=t("lRMv"),i=getApp();function o(e,a,t,o,n){if(void 0===e&&(e={}),void 0===n&&(n={}),!t||!a||!o)return i.logger.appError({name:p||"umpEnterShop_without_necessary_params",message:u||"调用进店方法缺少必要参数",detail:{umpType:t,umpAlias:a,redirectUrl:o,appVersion:i.getVersion(),launchOption:wx.getLaunchOptionsSync()}}),Promise.reject();var{logName:p,logMsg:u}=n;return Object(s.g)(Object(r.a)({},e,{umpAlias:a,umpType:t,redirectUrl:o}))}},fTcG:function(e,a,t){t.r(a);var r=t("qJXH"),s=t("2wjL"),i=t("taYb"),o=t("PidN");Object(r.b)({data:{pageUrl:"/wscump/handsel-expand"},onLoad(e){var{umpAlias:a=""}=e,t=s.a.add("/"+this.__route__,e);Object(o.a)(e,a,"helpDepositExpansion",t,{name:"helpDepositExpansion_without_ump_alias",message:"定金膨胀缺少必要参数"}).then(()=>{this.setPageUrl(e)}).catch(()=>{this.setPageUrl(e)})},setPageUrl(e){var a=i.a.toCamelCase(e),{pageUrl:t}=this.data,{orderNo:r,voucherId:o,activityId:n,shopAutoEnter:p=0,umpAlias:u=""}=a;t=r?s.a.add(t,{umpAlias:u,order_no:r,shopAutoEnter:p}):s.a.add(t,{umpAlias:u,voucherId:o,activityId:n,shopAutoEnter:p}),this.setYZData({pageUrl:t})},onMessage(e){var a=e.detail.data.filter(e=>"ZNB.share"===e.type);this.shareConfig=a.pop().config},onShareAppMessage(){return this.shareConfig}})}})); 
 			}); 	require("packages/ump/handsel-expand/index.js");
 		__wxRoute = 'packages/ump/meet-reduce-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/meet-reduce-goods/index.js';	define("packages/ump/meet-reduce-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0ft9",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"0ft9":function(e,a,t){t.r(a);var s=t("Fcif"),r=t("qJXH"),i=t("2wjL"),l=t("8B9M"),c=t("lRMv"),d=t("WOkX"),u=t("CKyg"),m=Object(l.a)();Object(r.b)({data:{src:"",alias:"",title:"限时促销，精挑细选，就等你来",imageUrl:"",sl:""},onLoad(e){var{alias:a="",sl:t}=e;this.alias=a;var r=i.a.add("/"+this.__route__,e);Object(c.g)(Object(s.a)({},e,{umpAlias:a,umpType:"meetReduce",redirectUrl:r})).then(()=>{this.setYZData({src:Object(d.a)({url:i.a.add("https://h5.youzan.com/wscump/meetreduce/recommend",{kdt_id:m.getKdtId(),alias:a,queryCombo:!0}),sl:t})})})},onShareAppMessage(){var{alias:e,title:a,imageUrl:t,sl:s}=this,r="/packages/ump/meet-reduce-goods/index?alias="+e;return this.sl&&(r=Object(d.a)({url:r,sl:s})),{path:r,title:a,imageUrl:t}},onPostMessage(e){var a=(e.detail||{}).data||[];this.sl=Object(u.a)(a),a.length&&a.forEach(e=>{var{type:a,config:t={}}=e;if("MEET_REDUCE.share"===a){var{alias:s="",imageUrl:r="",title:i=""}=t;this.alias=s,this.imageUrl=r,this.title=i}})}})}})); 
 			}); 	require("packages/ump/meet-reduce-goods/index.js");
 		__wxRoute = 'packages/ump/second-half-discount/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/second-half-discount/index.js';	define("packages/ump/second-half-discount/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lOHy",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lOHy:function(a,e,s){s.r(e);var t=s("Fcif"),i=s("qJXH"),r=s("2wjL"),l=s("8B9M"),c=s("lRMv"),d=s("WOkX"),o=s("CKyg"),u=Object(l.a)();Object(i.b)({data:{src:"",alias:"",title:"",imageUrl:"",sl:""},onLoad(a){var{alias:e="",sl:s}=a;this.alias=e;var i=r.a.add("/"+this.__route__,a);Object(c.g)(Object(t.a)({},a,{umpAlias:e,umpType:"secondHalfDiscount",redirectUrl:i})).then(()=>{this.setYZData({src:Object(d.a)({url:r.a.add("https://h5.youzan.com/wscump/second-half-discount/recommend",{kdt_id:u.getKdtId(),store_id:u.getOfflineId()||0,alias:e,queryCombo:!0}),sl:s})})})},onShareAppMessage(){var{alias:a,title:e,imageUrl:s,sl:t}=this,i="/packages/ump/second-half-discount/index?alias="+a;return t&&(i=Object(d.a)({url:i,sl:t})),{path:i,title:e,imageUrl:s}},onPostMessage(a){var e=(a.detail||{}).data||[];this.sl=Object(o.a)(e),e.length&&e.forEach(a=>{var{type:e,config:s={}}=a;if("SECOND_HALF_DISCOUNT.share"===e){var{alias:t="",imageUrl:i="",title:r=""}=s;this.alias=t,this.imageUrl=i,this.title=r}})}})}})); 
 			}); 	require("packages/ump/second-half-discount/index.js");
 		__wxRoute = 'packages/ump/periodbuy-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/periodbuy-list/index.js';	define("packages/ump/periodbuy-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("30vJ",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"30vJ":function(e,t,a){a.r(t);var s=a("qJXH"),o=a("PBVU"),i=a("hHpg");Object(s.b)({data:{page:1,loading:!1,needLoadMore:!0,componentData:{buy_btn_type:0,goods:[],hide_goods_end:0,image_fill_style:1,show_all:!1,ratio:"1,1",show_buy_btn:1,show_desc:0,show_title:1,size:1,type:"period_buy",is_async:!0,goods_source:1},list:[]},onLoad(){this.getGoodsList()},onReachBottom(){var{needLoadMore:e,loading:t}=this.data;(e||t)&&this.getGoodsList()},getGoodsList(){var{loading:e,page:t,list:a,needLoadMore:s}=this.data;!e&&s&&(wx.showToast({title:"加载中",icon:"loading"}),this.setYZData({loading:!0}),Object(o.a)({p:t}).then(e=>{Array.isArray(e)&&e.length>0?this.setYZData({list:[...a,...e],page:t+1}):this.setYZData({needLoadMore:!1})}).catch(()=>{Object(i.a)("没有找到商品哦～")}).then(()=>{wx.hideToast(),this.setYZData({loading:!1})}))},onShareAppMessage:()=>({path:"/packages/ump/periodbuy-list/index",title:"周期购商品列表"})})}})); 
 			}); 	require("packages/ump/periodbuy-list/index.js");
 		__wxRoute = 'packages/ump/lottery-code/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/lottery-code/index.js';	define("packages/ump/lottery-code/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0Gul",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"0Gul":function(e,t,a){a.r(t);var s=a("Fcif"),i=a("Yt9W"),n=a("svh/"),r=a("qJXH"),o=a("7rEJ"),c=a("otsx"),I=a("lOyf"),h=getApp(),_=Object(I.a)();Object(r.a)(Object(s.a)({store:()=>(o.a.name="lottery-code"+new Date/1e3,o.a),mapData:Object(s.a)({},Object(n.f)(["taskList","showEnd"]),Object(n.h)({shareLink:e=>e.shareLink,nickName:e=>e.userInfo.nickName,status:e=>e.activity.status,prizeDesc:e=>e.activity.prizeDesc,showRecommend:e=>e.recommendGoods.length,navigationInfo:e=>e.navigationInfo}))},Object(n.g)(["INIT_PAGE_QUERY","SET_SHOP_NAME","INIT_NAVIGATION"]),Object(n.e)(["GET_ACTIVITY","GET_SLIDER_LIST"]),{data:{statusMap:Object.freeze(c.m),isIphoneX:_},onLoad(e){this.$log={act_type:"10006",act_id:e.alias},this.INIT_PAGE_QUERY(e),this.getNaviationInfo(),Promise.all([this.GET_ACTIVITY(),this.GET_SLIDER_LIST()]),h.getShopInfo().then(e=>{var t=e.shop_name;this.SET_SHOP_NAME(t)})},onShareAppMessage(){var{shareLink:e,nickName:t="你的好友"}=this.data,a=t+"送你一张抽奖码，免费抽大奖。";return i.b.processShareData({title:a,imageUrl:"https://img01.yzcdn.cn/upload_files/2020/04/16/FnL4-A1zLZ7tnUpK3MW6sN0cXGHF.jpg",path:e})},getNaviationInfo(){var{statusBarHeight:e,system:t}=wx.getSystemInfoSync(),a=t.indexOf("iOS")>-1?44:48;this.INIT_NAVIGATION({statusBarHeight:e,navHeight:a})}}))}})); 
 			}); 	require("packages/ump/lottery-code/index.js");
 		__wxRoute = 'packages/ump/in-sourcing-fission/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/in-sourcing-fission/index.js';	define("packages/ump/in-sourcing-fission/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RnBF",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RnBF:function(i,s,t){t.r(s);var a=t("2wjL"),e=t("qJXH"),c=t("jA1y"),r=getApp();Object(e.b)({data:{src:""},onLoad(i){void 0===i&&(i={});var{activityId:s,umpAlias:t,inviterVoucherAlias:e,kdt_id:n,kdtId:h,sl:d}=i;this.activityId=s,this.umpAlias=t,this.inviterVoucherAlias=e,this.kdtId=h||n||r.getKdtId();var u={activityId:s,umpAlias:t,kdtId:this.kdtId};e&&(u.inviterVoucherAlias=e),d&&(u.sl=d),this.setYZData({src:a.a.add("https://h5.youzan.com/wscump/in-sourcing-fission",u)}),wx.hideShareMenu(),Object(c.c)({path:"/wscump/salesman/getAccount.json",query:{type:"NORMAL"},config:{cache:!0,expire:10}}).then(i=>{this.sl=i.sls,wx.showShareMenu()}),r.request({path:"/wscump/in-sourcing-fission/get-activity.json",data:{activityId:s,activityAlias:t,kdtId:this.kdtId,page:1,pageSize:1}}).then(i=>{this.shareLinkImgUrl=i.activityBackgroundUrl,this.canOverlaySales=i.canOverlaySales}).catch(i=>{})},onWebviewLoad(){r.request({path:"/wscump/in-sourcing-fission/visit.json",data:{activityAlias:this.umpAlias}}).then(i=>{this.voucherAlias=i.voucherAlias}).catch(i=>{})},onShareAppMessage(){var i=this.shareLinkImgUrl||"https://b.yzcdn.cn/upload_files/2020/06/01/c06c6a6b63a3782d53920ea601415c2e.png",{shop_name:s=""}=r.getShopInfoSync()||{},{activityId:t,umpAlias:e,voucherAlias:c,kdtId:n}=this,h={activityId:t,umpAlias:e,kdtId:n};return c&&(h.inviterVoucherAlias=c),this.sl&&this.canOverlaySales&&(h.sl=this.sl),{imageUrl:i,title:"送你"+s+"内购福利！享受超低内购价！",path:a.a.add("/packages/ump/in-sourcing-fission/index",h)}}})}})); 
 			}); 	require("packages/ump/in-sourcing-fission/index.js");
 		__wxRoute = 'packages/ump/share-benefit/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/share-benefit/index.js';	define("packages/ump/share-benefit/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("onjx",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{onjx:function(t,e,a){a.r(e);var i=a("Fcif"),r=a("qJXH"),s=a("2wjL"),h=a("lRMv"),n=a("jA1y"),d=a("w2Y9"),l=a.n(d),o=getApp(),c=o.getKdtId(),g="https://img01.yzcdn.cn/upload_files/2022/08/31/FkLwds8LqK0gMI2UMkyCEVBzWLkb.png!small.webp";Object(r.b)({data:{activityDetailUrl:"",isWxVideo:!1,activityInfo:{},activityQuery:{}},async onLoad(t){try{if(null!=t&&t.wxVideo&&null!=t&&t.activityId){var e=await this.getShareActivity({activityId:null==t?void 0:t.activityId});if(3!=+(null==e?void 0:e.stage)&&2==+(null==e?void 0:e.shareEncourageType)){var a=decodeURIComponent(t.wxVideo),r=l.a.get("alias",a)||"",n=(null==t?void 0:t.featureDetailId)||0;try{if(!n){var d=await this.getFeatureDetail({kdt_id:c,alias:r});n=(null==d?void 0:d.id)||0}if(n){var u=await this.getFeatureSetting({kdtId:c,pageType:"micropage",pageId:n}),{shareTitle:v="",iconUrl:p=""}=u;this.shareConfig={title:v||"分享有礼",imageUrl:p?p+"!small.webp":g,path:a}}else this.shareConfig={title:"分享有礼",imageUrl:g,path:a}}catch(t){this.shareConfig={title:"分享有礼",imageUrl:g,path:a}}return void this.setYZData({isWxVideo:!0,activityInfo:e,activityQuery:t})}}}catch(t){}var y=s.a.add("/"+this.__route__,t);Object(h.g)(Object(i.a)({},t,{redirectUrl:y})).then(()=>{var e="/wscindustry/share-encourage/activity-detail";null!=t&&t.goMyReward&&(e="/wscindustry/share-encourage/my-reward"),this.setYZData({activityDetailUrl:s.a.add(e,Object(i.a)({},t,{kdtId:o.getKdtId()}))})})},onShareAppMessage(){var t;if(null!=this&&null!=(t=this.shareConfig)&&t.path)return{path:this.shareConfig.path,title:this.shareConfig.title,imageUrl:this.shareConfig.imageUrl};var{route:e,options:a}=this;a.wxVideo&&delete a.wxVideo;return{title:"我正在参与分享有礼，分享即得奖励，快来看看吧！",path:s.a.add(e,Object(i.a)({},a,{shopAutoEnter:1}))}},setShareTag(t){var{detail:{shareTag:e}}=t;e&&(this.shareConfig.path=this.shareConfig.path+"&shareTag="+e)},getShareActivity:t=>Object(n.c)({path:"/wscindustry/share-encourage/getActivity.json",data:t}).then(t=>t),getFeatureDetail:t=>Object(n.c)({path:"/wscdeco/feature-detail.json",data:t}).then(t=>t),getFeatureSetting:t=>Object(n.c)({path:"/wscshop/showcase/share/setting.json",data:t}).then(t=>t)})}})); 
 			}); 	require("packages/ump/share-benefit/index.js");
 		__wxRoute = 'packages/ump/blind-box/auth/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/blind-box/auth/index.js';	define("packages/ump/blind-box/auth/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g5o7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{g5o7:function(e,t,a){a.r(t);var s=a("Fcif"),r=a("2wjL"),i=a("qJXH"),d=a("42EB"),o=a("lRMv"),c=getApp();Object(i.b)({data:{viewSrc:""},onLoad(e){var{umpType:t="",umpAlias:a="",src:i,title:d}=e;if(d&&wx.setNavigationBarTitle({title:decodeURIComponent(d)}),this.__webviewMsg={},a&&t){var n=r.a.add("/"+this.route,e);Object(o.g)(Object(s.a)({},e,{umpAlias:a,umpType:t,redirectUrl:n})).then(()=>{var e=r.a.add(decodeURIComponent(i),{kdt_id:c.getKdtId()});this.setData({viewSrc:e})})}else i&&this.setData({viewSrc:decodeURIComponent(i)})},handlePostMessage(e){d.a.call(this,e.detail.data||[])},onShareAppMessage(){var{src:e}=this.options||{},t=e?r.a.add("/"+this.route,{src:e}):"/packages/home/dashboard/index";return this.__webviewMsg["ZNB.share"]||{path:t}}})}})); 
 			}); 	require("packages/ump/blind-box/auth/index.js");
 		__wxRoute = 'packages/ump/apps/cards/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/apps/cards/index.js';	define("packages/ump/apps/cards/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1jaa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1jaa":function(a,t,e){e.r(t);var s=e("Fcif"),r=e("qJXH"),i=e("2wjL"),l=e("8B9M"),c=e("lRMv"),d=Object(l.a)();Object(r.b)({data:{src:"",alias:"",title:"",imageUrl:""},onLoad(a){var{alias:t=""}=a,e=i.a.add("/"+this.__route__,a);Object(c.g)(Object(s.a)({},a,{umpAlias:t,umpType:"cards",redirectUrl:e})).then(()=>{this.setYZData({src:i.a.add("https://h5.youzan.com/wscump/apps/cards",{kdtId:d.getKdtId(),alias:t})}),this.alias=t})},onShareAppMessage(){var{alias:a,imageUrl:t,title:e}=this;return{path:"/packages/ump/apps/cards/index?alias="+a,title:e,imageUrl:t}},onPostMessage(a){var t=(a.detail||{}).data||[];t.length&&t.forEach(a=>{var{config:t={}}=a,{title:e=""}=t;this.title=e})}})}})); 
 			}); 	require("packages/ump/apps/cards/index.js");
 		__wxRoute = 'packages/ump/apps/crazy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/apps/crazy/index.js';	define("packages/ump/apps/crazy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WxLD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{WxLD:function(a,e,t){t.r(e);var r=t("Fcif"),s=t("qJXH"),i=t("2wjL"),l=t("8B9M"),p=t("lRMv"),c=Object(l.a)();Object(s.b)({data:{src:"",alias:"",title:"",imageUrl:"",weappUrl:""},onLoad(a){var{alias:e=""}=a,t=i.a.add("/"+this.__route__,a);Object(p.g)(Object(r.a)({},a,{umpAlias:e,umpType:"crazyguess",redirectUrl:t})).then(()=>{this.setYZData({src:i.a.add("https://h5.youzan.com/wscump/apps/crazy/game",{kdtId:c.getKdtId(),alias:e})}),this.alias=e})},onShareAppMessage(){var{alias:a,imageUrl:e,title:t,weappUrl:r}=this;return{path:r||"/packages/ump/apps/crazy/index?alias="+a,title:t,imageUrl:e}},onPostMessage(a){var e=(a.detail||{}).data||[];e.length&&e.forEach(a=>{var{config:e={},type:t}=a;if("CRAZY.help"===t||"CRAZY.share"===t){var{title:r="",imgUrl:s="",weappUrl:i}=e;this.title=r,this.imageUrl=s,this.weappUrl=i}})}})}})); 
 			}); 	require("packages/ump/apps/crazy/index.js");
 		__wxRoute = 'packages/ump/apps/crazy/help/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/apps/crazy/help/index.js';	define("packages/ump/apps/crazy/help/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SNRT",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{SNRT:function(a,t,e){e.r(t);var s=e("qJXH"),i=e("2wjL");Object(s.b)({data:{src:"",alias:"",title:"",imageUrl:""},onLoad(a){var{alias:t="",kdtId:e,questionId:s}=a;this.setYZData({src:i.a.add("https://h5.youzan.com/wscump/apps/crazy/help",{kdtId:e,alias:t,questionId:s})}),this.alias=t,this.kdtId=e,this.questionId=s},onShareAppMessage(){var{alias:a,imageUrl:t,title:e,kdtId:s,questionId:i}=this;return{path:"/packages/ump/apps/crazy/help/index?alias="+a+"&kdtId="+s+"&questionId="+i,title:e,imageUrl:t}},onPostMessage(a){var t=(a.detail||{}).data||[];t.length&&t.forEach(a=>{var{config:t={},type:e}=a;if("CRAZY.help"===e||"CRAZY.share"===e){var{title:s="",imgUrl:i=""}=t;this.title=s,this.imageUrl=i}})}})}})); 
 			}); 	require("packages/ump/apps/crazy/help/index.js");
 		__wxRoute = 'packages/ump/apps/shake/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/apps/shake/index.js';	define("packages/ump/apps/shake/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YimH",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{YimH:function(a,e,t){t.r(e);var s=t("Fcif"),i=t("qJXH"),r=t("2wjL"),l=t("8B9M"),c=t("lRMv"),d=Object(l.a)();Object(i.b)({data:{src:"",alias:"",title:"",imageUrl:""},onLoad(a){var{alias:e=""}=a,t=r.a.add("/"+this.__route__,a);Object(c.g)(Object(s.a)({},a,{umpAlias:e,umpType:"shake",redirectUrl:t})).then(()=>{this.setYZData({src:r.a.add("https://h5.youzan.com/wscump/apps/shake",{kdtId:d.getKdtId(),alias:e})}),this.alias=e})},onShareAppMessage(){var{alias:a,imageUrl:e,title:t}=this;return{path:"/packages/ump/apps/shake/index?alias="+a,title:t,imageUrl:e}},onPostMessage(a){var e=(a.detail||{}).data||[];e.length&&e.forEach(a=>{var{config:e={}}=a,{title:t=""}=e;this.title=t})}})}})); 
 			}); 	require("packages/ump/apps/shake/index.js");
 		__wxRoute = 'packages/ump/apps/zodiac/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/apps/zodiac/index.js';	define("packages/ump/apps/zodiac/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("11X0",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"11X0":function(a,t,e){e.r(t);var i=e("Fcif"),s=e("qJXH"),r=e("2wjL"),l=e("8B9M"),c=e("lRMv"),d=Object(l.a)();Object(s.b)({data:{src:"",alias:"",title:"",imageUrl:""},onLoad(a){var{alias:t=""}=a,e=r.a.add("/"+this.__route__,a);Object(c.g)(Object(i.a)({},a,{umpAlias:t,umpType:"zodiac",redirectUrl:e})).then(()=>{this.setYZData({src:r.a.add("https://h5.youzan.com/wscump/apps/zodiac",{kdtId:d.getKdtId(),alias:t})}),this.alias=t})},onShareAppMessage(){var{alias:a,imageUrl:t,title:e}=this;return{path:"/packages/ump/apps/zodiac/index?alias="+a,title:e,imageUrl:t}},onPostMessage(a){var t=(a.detail||{}).data||[];t.length&&t.forEach(a=>{var{config:t={}}=a,{title:e=""}=t;this.title=e})}})}})); 
 			}); 	require("packages/ump/apps/zodiac/index.js");
 		__wxRoute = 'packages/ump/welike/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/welike/index.js';	define("packages/ump/welike/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3afE",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3afE":function(e,t,a){a.r(t);var i=a("Fcif"),r=a("2wjL"),s=a("8B9M"),o=a("qJXH"),n=a("lRMv"),d=Object(s.a)();Object(o.b)({data:{src:""},onLoad(e){wx.showLoading({title:"加载中..."});var t=r.a.add("/"+this.route,e);this.$_pageLink=t,Object(n.g)(Object(i.a)({},e,{redirectUrl:t})).then(()=>{var e=r.a.add("https://h5.youzan.com/wscump/welike",{kdtId:d.getKdtId()});this.setYZData({src:e}),this.init(),wx.hideLoading()}).catch(e=>{wx.hideLoading(),wx.showModal({title:"访问异常",content:""+(e||"请稍后重试")})})},init(){var e;null==(e=d.logger)||e.setContext({from_welike:1},1)},onMessage(e){var t,a=(e.detail.data||[]).filter(e=>"WELIKE.share"===e.type);this.$_shareConfig=null==(t=a.pop())?void 0:t.config},onShareAppMessage(){var{title:e,path:t,imageUrl:a}=this.$_shareConfig||{};return{path:t||this.$_pageLink,title:e,imageUrl:a}}})}})); 
 			}); 	require("packages/ump/welike/index.js");
 		__wxRoute = 'packages/ump/wine-tasting/activity/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/wine-tasting/activity/index.js';	define("packages/ump/wine-tasting/activity/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("97D6",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"97D6":function(t,a,e){e.r(a);var i=e("Fcif"),o=e("2wjL"),s=e("O3h0"),r=e("qJXH"),h=e("N2ab"),n=e("DXKY"),p=e("amjV");Object(r.a)({data:{info:{},showNavBar:!1,navBarHeight:0,pageOverflow:"auto",contentRadius:!0,contentTop:0,applyPopup:{show:!1,info:{}},appliedPopupShow:!1,error:{show:!1,tips:""},hiddenPage:!0,themeColor:"#C8A65F",bgImgPosition:"fixed",promoterId:""},onLoad(t){var a=o.a.add("/"+this.route,t);this.$_pageLink=a,this.$_options=t,this.init(t),Promise.all([this.getActiveDetail(),Object(s.a)()]).then(t=>{var[,a]=t;this.setYZData({hiddenPage:!1,themeColor:a}),setTimeout(()=>{this.getNavBarHeight()},200)})},init(t){p.a.init(t),p.a.mobile&&this.setYZData({mobile:p.a.mobile}),this.setYZData({promoterId:t.promoter_id})},getNavBarHeight(){var{statusBarHeight:t}=wx.getSystemInfoSync();this.setYZData({navBarHeight:46+t});var a=wx.createSelectorQuery();a.select("#activity-content").boundingClientRect(),a.exec(t=>{if(t&&t.length){var{top:a=0}=t[0]||{};this.setYZData({contentTop:a})}})},appliedPopupClose(){this.setYZData({pageOverflow:"auto",appliedPopupShow:!1})},goHome(){wx.reLaunch({url:"/pages/home/dashboard/index"})},setErrorData(t,a){void 0===a&&(a=!0),this.setYZData({hiddenPage:!1,error:{show:a,tips:t}})},getActiveDetail(){var{alias:t,promoter_id:a}=this.$_options;if(t)return Object(h.a)({alias:t,promoterId:a}).then(t=>(t.fullscreen=1,p.a.activeInfo=t,this.setYZData({info:t}))).catch(t=>{this.setErrorData(t.message||t.msg)});this.setErrorData("链接解析失败")},showSubmitPopup(t){var{currentTarget:a,detail:e}=t,o=a.dataset.flag,{applyPopup:s}=this.data;s.show=o,o?(s.info=Object(i.a)({},this.data.info),s.info.mobile=p.a.mobile||e.mobile,this.setYZData({applyPopup:s,pageOverflow:"hidden"}),p.a.mobile||(p.a.mobile=e.mobile,this.setYZData({mobile:e.mobile}))):this.setYZData({applyPopup:s,pageOverflow:"auto"})},afterSubmit(t){this.getActiveDetail(),this.setYZData({pageOverflow:"auto",applyPopup:{show:!1}}),t.detail&&(this.setYZData({pageOverflow:"hidden",appliedPopupShow:!0}),n.a.trigger("wine-tasting:applySuccess"))},onShareAppMessage(){var{title:t,coverPicUrlStr:a}=this.data.info||{};return{path:this.$_pageLink,title:t,imageUrl:a}},onShareTimeline(){var{title:t,coverPicUrlStr:a}=this.data.info||{};return{query:this.$_options,title:t,imageUrl:a}},onPageScroll(t){t.scrollTop>=this.data.contentTop-this.data.navBarHeight?(!this.data.showNavBar&&this.setYZData({showNavBar:!0}),this.data.contentRadius&&this.setYZData({contentRadius:!1})):(!this.data.contentRadius&&this.setYZData({contentRadius:!0}),this.data.showNavBar&&this.setYZData({showNavBar:!1})),t.scrollTop<=-2?"fixed"===this.data.bgImgPosition&&this.setYZData({bgImgPosition:"absolute"}):"absolute"===this.data.bgImgPosition&&this.setYZData({bgImgPosition:"fixed"})}})}})); 
 			}); 	require("packages/ump/wine-tasting/activity/index.js");
 		__wxRoute = 'packages/ump/wine-tasting/sign-in/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ump/wine-tasting/sign-in/index.js';	define("packages/ump/wine-tasting/sign-in/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lezJ",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lezJ:function(t,i,s){s.r(i);var a=s("qJXH"),n=s("N2ab"),e=s("amjV");Object(a.a)({data:{info:{},signIn:{status:!1,show:!1,tips:""}},onLoad(t){this.$_options=t,this.init(t)},init(t){e.a.init(t),this.handleSignIn(t)},setSignInData(t,i){void 0===i&&(i=!0),this.setYZData({signIn:{show:!0,status:i,tips:t}})},handleSignIn(t){var{alias:i}=t;Object(n.c)({alias:i}).then(()=>{this.setSignInData("尽情享受本次活动")}).catch(t=>{if(1000030702===t.code)return this.setSignInData("尽情享受本次活动");this.setSignInData(t.msg,!1)})}})}})); 
 			}); 	require("packages/ump/wine-tasting/sign-in/index.js");
 	