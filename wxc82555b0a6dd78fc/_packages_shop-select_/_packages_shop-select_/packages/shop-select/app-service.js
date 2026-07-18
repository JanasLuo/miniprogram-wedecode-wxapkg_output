/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx19=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx19:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx19 || [];
function gz$gwx19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_1)return __WXML_GLOBAL__.ops_cached.$gwx19_1
__WXML_GLOBAL__.ops_cached.$gwx19_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx19_1);return __WXML_GLOBAL__.ops_cached.$gwx19_1
}
function gz$gwx19_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_2)return __WXML_GLOBAL__.ops_cached.$gwx19_2
__WXML_GLOBAL__.ops_cached.$gwx19_2=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx19_2);return __WXML_GLOBAL__.ops_cached.$gwx19_2
}
function gz$gwx19_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_3)return __WXML_GLOBAL__.ops_cached.$gwx19_3
__WXML_GLOBAL__.ops_cached.$gwx19_3=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx19_3);return __WXML_GLOBAL__.ops_cached.$gwx19_3
}
function gz$gwx19_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_4)return __WXML_GLOBAL__.ops_cached.$gwx19_4
__WXML_GLOBAL__.ops_cached.$gwx19_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'radio']],[[4],[[5],[[7],[3,'direction']]]]]],[3,' custom-class']])
Z([[2,'==='],[[7],[3,'labelPosition']],[1,'left']])
Z([3,'onClickLabel'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'radio__label']],[[4],[[5],[[5],[[7],[3,'labelPosition']]],[[8],'disabled',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'parentDisabled']]]]]]]],[3,' label-class']])
Z([3,'onChange'])
Z([3,'van-radio__icon-wrap'])
Z([a,[3,'font-size: '],[[12],[[6],[[7],[3,'utils']],[3,'addUnit']],[[5],[[7],[3,'iconSize']]]]])
Z([[7],[3,'useIconSlot']])
Z([3,'icon'])
Z([1,true])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'radio__icon']],[[4],[[5],[[5],[[7],[3,'shape']]],[[9],[[8],'disabled',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'parentDisabled']]]],[[8],'checked',[[2,'==='],[[7],[3,'value']],[[7],[3,'name']]]]]]]]])
Z([3,'icon-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'iconCustomStyle']],[[5],[[8],'iconSize',[[7],[3,'iconSize']]]]])
Z([3,'success'])
Z([[12],[[6],[[7],[3,'computed']],[3,'iconStyle']],[[5],[[9],[[9],[[9],[[9],[[9],[[8],'iconSize',[[7],[3,'iconSize']]],[[8],'checkedColor',[[7],[3,'checkedColor']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'parentDisabled',[[7],[3,'parentDisabled']]]],[[8],'value',[[7],[3,'value']]]],[[8],'name',[[7],[3,'name']]]]]])
Z([[2,'==='],[[7],[3,'labelPosition']],[1,'right']])
Z(z[2])
Z([a,[3,'label-class '],z[3][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx19_4);return __WXML_GLOBAL__.ops_cached.$gwx19_4
}
function gz$gwx19_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_5)return __WXML_GLOBAL__.ops_cached.$gwx19_5
__WXML_GLOBAL__.ops_cached.$gwx19_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_5);return __WXML_GLOBAL__.ops_cached.$gwx19_5
}
function gz$gwx19_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_6)return __WXML_GLOBAL__.ops_cached.$gwx19_6
__WXML_GLOBAL__.ops_cached.$gwx19_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_6);return __WXML_GLOBAL__.ops_cached.$gwx19_6
}
function gz$gwx19_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_7)return __WXML_GLOBAL__.ops_cached.$gwx19_7
__WXML_GLOBAL__.ops_cached.$gwx19_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isFocus']],[[7],[3,'focusTitle']],[[7],[3,'normalTitle']]])
Z([3,'page-container'])
Z([1,false])
Z([1,true])
Z([3,'handleCancel'])
Z([3,'handleInput'])
Z([3,'searchFocus'])
Z([3,'color: black'])
Z([3,'background: #f9f9f9; border-radius: 16px;'])
Z([[7],[3,'placeholder']])
Z([3,'width: 340px; height: 32px;'])
Z([[7],[3,'useCancel']])
Z([[7],[3,'isFocus']])
Z([3,'handleChooseItem'])
Z(z[3])
Z([[7],[3,'searchList']])
Z([3,'coupon'])
Z(z[3])
Z([[7],[3,'isShowOnline']])
Z(z[13])
Z([3,'handleGoShopList'])
Z([[7],[3,'blankContent']])
Z([[7],[3,'hiddenShopList']])
Z([[7],[3,'hiddenListTitle']])
Z(z[3])
Z([[7],[3,'onlineShowAll']])
Z([[7],[3,'onlineList']])
Z([[7],[3,'onlineTitle']])
Z([[7],[3,'isShowOffline']])
Z(z[13])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[3])
Z([[7],[3,'offlineShowAll']])
Z([[7],[3,'offlineList']])
Z([[7],[3,'offlineTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_7);return __WXML_GLOBAL__.ops_cached.$gwx19_7
}
function gz$gwx19_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_8)return __WXML_GLOBAL__.ops_cached.$gwx19_8
__WXML_GLOBAL__.ops_cached.$gwx19_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'location-wrapper '],[[2,'?:'],[[2,'==='],[[7],[3,'retailMode']],[1,1]],[1,'is-delivery'],[1,'']]])
Z([[2,'||'],[[2,'==='],[[7],[3,'retailMode']],[1,1]],[[7],[3,'onlyShowSearch']]])
Z([1,false])
Z(z[2])
Z([3,'handleCancel'])
Z([3,'handleInput'])
Z([3,'handleSearchFocus'])
Z([3,'color: black'])
Z([3,'width: 100%;'])
Z([3,'background: #F2F2F2; border-radius: 16px;height: 32px;'])
Z([[7],[3,'keyword']])
Z([[7],[3,'placeholder']])
Z([[2,'?:'],[[7],[3,'isFocus']],[1,''],[1,'position:absolute;top:8px;left:80px;']])
Z([[2,'?:'],[[7],[3,'isFocus']],[1,''],[1,'center-placeholder']])
Z([[7],[3,'useCancel']])
Z([1,true])
Z([[2,'!'],[[7],[3,'isFocus']]])
Z([3,'goToEditAddress'])
Z([3,'information'])
Z([3,'icon-location'])
Z([3,'location'])
Z([3,'icon-arrow'])
Z([3,'arrow'])
Z([a,[3,'search-container '],[[2,'?:'],[[7],[3,'isFocus']],[1,'w100'],[1,'icon']]])
Z(z[16])
Z(z[15])
Z(z[2])
Z(z[2])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[7],[3,'isFocus']])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[14])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx19_8);return __WXML_GLOBAL__.ops_cached.$gwx19_8
}
function gz$gwx19_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_9)return __WXML_GLOBAL__.ops_cached.$gwx19_9
__WXML_GLOBAL__.ops_cached.$gwx19_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_9);return __WXML_GLOBAL__.ops_cached.$gwx19_9
}
function gz$gwx19_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_10)return __WXML_GLOBAL__.ops_cached.$gwx19_10
__WXML_GLOBAL__.ops_cached.$gwx19_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigator'])
Z([[2,'?:'],[[7],[3,'isFocus']],[[7],[3,'focusTitle']],[[7],[3,'normalTitle']]])
Z([3,'page-container'])
Z([[7],[3,'isLocalRetailCustom']])
Z([[7],[3,'LBSOpen']])
Z([3,'handlerChangeAddress'])
Z([3,'handleChooseItem'])
Z([3,'onHiddenMap'])
Z([[7],[3,'blankContent']])
Z([[7],[3,'hiddenShopList']])
Z([[7],[3,'hiddenListTitle']])
Z([[7],[3,'isOffline']])
Z([[7],[3,'isFocus']])
Z([[7],[3,'isMapHidden']])
Z([[7],[3,'lastVisitedKdtId']])
Z([[7],[3,'lat']])
Z([[7],[3,'lon']])
Z([[7],[3,'retailMode']])
Z([[7],[3,'noMore']])
Z([[7],[3,'shopLists']])
Z([[7],[3,'themeBgColor']])
Z([[7],[3,'themeColor']])
Z([[7],[3,'title']])
Z([[7],[3,'useCancel']])
Z([1,true])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[18])
Z(z[19])
Z(z[22])
Z([[7],[3,'showProtocolMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_10);return __WXML_GLOBAL__.ops_cached.$gwx19_10
}
function gz$gwx19_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_11)return __WXML_GLOBAL__.ops_cached.$gwx19_11
__WXML_GLOBAL__.ops_cached.$gwx19_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[7],[3,'hidden']])
Z([[2,'!'],[[7],[3,'hiddenTitle']]])
Z([[7],[3,'isShowAll']])
Z([3,'goAllStore'])
Z([3,'all'])
Z([3,'title-arrow'])
Z([3,'#969799'])
Z([3,'arrow'])
Z([[2,'&&'],[[7],[3,'shopLists']],[[2,'>'],[[6],[[7],[3,'shopLists']],[3,'length']],[1,0]]])
Z([[7],[3,'shopLists']])
Z([3,'name'])
Z([3,'handleChooseShop'])
Z([3,'shop-list-item'])
Z([[7],[3,'item']])
Z([3,'item-content'])
Z([[6],[[7],[3,'item']],[3,'isCurrent']])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([[2,'&&'],[[2,'!'],[[2,'||'],[[7],[3,'isOffline']],[[6],[[7],[3,'item']],[3,'offlineShopOpen']]]],[[2,'!'],[[7],[3,'disableLink']]]])
Z([3,'icon-arrow'])
Z(z[7])
Z(z[8])
Z([[7],[3,'noMore']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx19_11);return __WXML_GLOBAL__.ops_cached.$gwx19_11
}
function gz$gwx19_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_12)return __WXML_GLOBAL__.ops_cached.$gwx19_12
__WXML_GLOBAL__.ops_cached.$gwx19_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigator'])
Z([[2,'?:'],[[7],[3,'isFocus']],[[7],[3,'focusTitle']],[[7],[3,'normalTitle']]])
Z([3,'page-container'])
Z([1,false])
Z(z[3])
Z([3,'handleCancel'])
Z([3,'handleInput'])
Z([3,'handleSearchFocus'])
Z([3,'color: black'])
Z([3,'background: #f9f9f9; border-radius: 16px;height: 32px;'])
Z([[7],[3,'keyword']])
Z([3,'请输入店铺名称'])
Z([3,'width: 340px;'])
Z([[7],[3,'useCancel']])
Z([[7],[3,'currentShopList']])
Z([3,'kdtId'])
Z([3,'onContact'])
Z([3,'onJumpMap'])
Z([3,'onSelectShop'])
Z([[7],[3,'currentKdtId']])
Z(z[3])
Z([1,true])
Z([[7],[3,'item']])
Z([[7],[3,'themeColor']])
Z([3,'list-container list-container--search'])
Z([[2,'!'],[[7],[3,'isFocus']]])
Z([[7],[3,'searchShopList']])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[3])
Z(z[21])
Z(z[22])
Z(z[23])
Z([[2,'==='],[[6],[[7],[3,'searchShopList']],[3,'length']],[1,0]])
Z([[7],[3,'isSearchEnd']])
Z([[7],[3,'isLoading']])
Z([3,'spinner'])
Z([3,'onClosePhonePopup'])
Z([[7],[3,'customerServiceAreaCode']])
Z([[7],[3,'customerServicePhoneNumber']])
Z([[7],[3,'showPhonePopup']])
Z([3,'onConfirmShop'])
Z(z[23])
Z([3,'height: 44px;'])
Z(z[21])
Z([3,'large'])
Z([3,'primary'])
Z([3,'onClose'])
Z(z[21])
Z([3,'height: 448px;background: #F5F9FA;'])
Z([3,'bottom'])
Z(z[21])
Z([[7],[3,'showShopSelectInfo']])
Z([3,'goods-container'])
Z([[7],[3,'goodsList']])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'cent']])
Z([3,'btn-wrap'])
Z(z[50])
Z([3,'height: 40px;width: 165px;'])
Z(z[21])
Z(z[21])
Z(z[48])
Z([3,'confirmNext'])
Z(z[23])
Z(z[62])
Z(z[21])
Z(z[48])
Z(z[49])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx19_12);return __WXML_GLOBAL__.ops_cached.$gwx19_12
}
function gz$gwx19_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_13)return __WXML_GLOBAL__.ops_cached.$gwx19_13
__WXML_GLOBAL__.ops_cached.$gwx19_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'actions']])
Z([3,'onClose'])
Z(z[1])
Z([3,'onSelect'])
Z([3,'取消'])
Z([[2,'+'],[[2,'+'],[1,'联系电话：'],[[2,'?:'],[[7],[3,'customerServiceAreaCode']],[[2,'+'],[[7],[3,'customerServiceAreaCode']],[1,'-']],[1,'']]],[[7],[3,'customerServicePhoneNumber']]])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_13);return __WXML_GLOBAL__.ops_cached.$gwx19_13
}
function gz$gwx19_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_14)return __WXML_GLOBAL__.ops_cached.$gwx19_14
__WXML_GLOBAL__.ops_cached.$gwx19_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSelectShop'])
Z([a,[3,'shop-list-item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'shop']],[3,'kdtId']],[[7],[3,'currentKdtId']]],[[2,'!'],[[7],[3,'isFocus']]]],[1,'selected'],[1,'']]])
Z([a,[3,'--theme-color: '],[[7],[3,'themeColor']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'shop']],[3,'kdtId']],[[7],[3,'currentKdtId']]],[[2,'!'],[[7],[3,'isFocus']]]])
Z([3,'selected-icon'])
Z([3,'#fff'])
Z([3,'success'])
Z([a,[3,'item-content '],[[2,'?:'],[[6],[[7],[3,'shop']],[3,'disableClick']],[1,'disabled'],[1,'']]])
Z([3,'content-left'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'chainBizType']],[1,'retail_shelf']],[[6],[[7],[3,'shop']],[3,'isOpen']]],[[6],[[7],[3,'shop']],[3,'showWaitingTime']]],[[6],[[7],[3,'shop']],[3,'waitingTime']]])
Z([[6],[[7],[3,'shop']],[3,'summary']])
Z([[6],[[7],[3,'shop']],[3,'isOpen']])
Z([3,'tag-wrapper'])
Z([[6],[[7],[3,'shop']],[3,'isCurrent']])
Z(z[2][2])
Z([3,'tag-item'])
Z([3,'#ffffff'])
Z([[2,'&&'],[[7],[3,'showDeliveryTag']],[[6],[[7],[3,'shop']],[3,'isSupportSelfFetch']]])
Z([[2,'+'],[[7],[3,'themeColor']],[1,'1A']])
Z(z[15])
Z([[2,'||'],[[7],[3,'themeColor']],[1,'#07C160']])
Z(z[6])
Z([[2,'&&'],[[7],[3,'showDeliveryTag']],[[2,'!'],[[6],[[7],[3,'shop']],[3,'isSupportDelivery']]]])
Z(z[2][2])
Z(z[15])
Z(z[16])
Z([[2,'&&'],[[7],[3,'showDeliveryTag']],[[6],[[7],[3,'shop']],[3,'localDelivery']]])
Z(z[18])
Z(z[15])
Z(z[20])
Z(z[6])
Z([[6],[[7],[3,'shop']],[3,'reason']])
Z([[2,'?:'],[[6],[[7],[3,'shop']],[3,'hideToOrder']],[1,'content-right hide-to-order'],[1,'content-right normal-content-right']])
Z([[2,'!'],[[6],[[7],[3,'shop']],[3,'hideToOrder']]])
Z(z[11])
Z([3,'arrow'])
Z([[6],[[7],[3,'shop']],[3,'distance']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_14);return __WXML_GLOBAL__.ops_cached.$gwx19_14
}
function gz$gwx19_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_15)return __WXML_GLOBAL__.ops_cached.$gwx19_15
__WXML_GLOBAL__.ops_cached.$gwx19_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphone-x'],[1,'']]])
Z([[7],[3,'hidden']])
Z([a,[3,'--theme-color: '],[[7],[3,'themeColor']]])
Z([[2,'==='],[[7],[3,'mode']],[1,0]])
Z([[7],[3,'isMapOpen']])
Z([[2,'!'],[[7],[3,'isMapHidden']]])
Z([3,'onHiddenMap'])
Z([3,'map__btn'])
Z([3,'arrow-up'])
Z([[2,'&&'],[[7],[3,'localRetailShopList']],[[2,'>'],[[6],[[7],[3,'localRetailShopList']],[3,'length']],[1,0]]])
Z([[7],[3,'localRetailShopList']])
Z([3,'name'])
Z([3,'onContact'])
Z([3,'onJumpMap'])
Z([3,'onSelectShop'])
Z([[7],[3,'chainBizType']])
Z([[7],[3,'currentKdtId']])
Z([[7],[3,'isFocus']])
Z(z[4])
Z([[7],[3,'item']])
Z([[7],[3,'showDeliveryTag']])
Z([[7],[3,'themeBgColor']])
Z(z[2][2])
Z([1,true])
Z([[2,'==='],[[7],[3,'mode']],[1,2]])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[7],[3,'address']])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[16])
Z(z[17])
Z(z[4])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[2][2])
Z(z[23])
Z([[2,'==='],[[7],[3,'mode']],[1,1]])
Z(z[33])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z([3,'onSelectShopForAddress'])
Z(z[16])
Z(z[17])
Z(z[4])
Z(z[19])
Z(z[20])
Z(z[2][2])
Z(z[23])
Z([3,'onCloseTwiceConfirmDialog'])
Z([3,'onTriggerSelect'])
Z(z[2][2])
Z([[7],[3,'showTwiceConfirmDialog']])
Z(z[23])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx19_15);return __WXML_GLOBAL__.ops_cached.$gwx19_15
}
function gz$gwx19_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_16)return __WXML_GLOBAL__.ops_cached.$gwx19_16
__WXML_GLOBAL__.ops_cached.$gwx19_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([a,[3,'--theme-color: '],[[7],[3,'themeColor']]])
Z([[6],[[7],[3,'userAddressList']],[3,'length']])
Z(z[2])
Z([[7],[3,'userAddressList']])
Z([3,'id'])
Z([3,'onSelect'])
Z([a,[3,'address '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectedId']]],[1,'address--active'],[1,'']]])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectedId']]])
Z([3,'selected-icon'])
Z([3,'#fff'])
Z([3,'success'])
Z([3,'address__title'])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z([3,'address__title--icon'])
Z(z[1][2])
Z([1,true])
Z([3,'margin-left: 5px'])
Z([[6],[[7],[3,'item']],[3,'label']])
Z(z[16])
Z([[7],[3,'themeBgColor']])
Z(z[18])
Z(z[19])
Z(z[1][2])
Z(z[18])
Z([3,'onAdd'])
Z([3,'add-address'])
Z([3,'location-o'])
Z([3,'#969799'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_16);return __WXML_GLOBAL__.ops_cached.$gwx19_16
}
function gz$gwx19_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_17)return __WXML_GLOBAL__.ops_cached.$gwx19_17
__WXML_GLOBAL__.ops_cached.$gwx19_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_17);return __WXML_GLOBAL__.ops_cached.$gwx19_17
}
function gz$gwx19_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_18)return __WXML_GLOBAL__.ops_cached.$gwx19_18
__WXML_GLOBAL__.ops_cached.$gwx19_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLoading']])
Z([[7],[3,'design']])
Z([3,'type'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'shop-select-block']])
Z([[7],[3,'showAll']])
Z([3,'handleInputChange'])
Z([3,'handleFocus'])
Z([3,'handleSelect'])
Z([[7],[3,'isRedirectDisable']])
Z([[7],[3,'lat']])
Z([[7],[3,'lon']])
Z([[7],[3,'offlineList']])
Z([[7],[3,'offlineTotal']])
Z([[7],[3,'onlineList']])
Z([[7],[3,'onlineTotal']])
Z([[7],[3,'redirectUrl']])
Z([[7],[3,'searchShopList']])
Z([[7],[3,'umpAlias']])
Z([[7],[3,'umpType']])
Z([[2,'||'],[[7],[3,'alias']],[1,'']])
Z([3,'reSetLocation'])
Z([[7],[3,'locationCopy']])
Z([[7],[3,'currentLocation']])
Z([[7],[3,'dbKey']])
Z([[7],[3,'goodsId']])
Z([[2,'||'],[[7],[3,'redirectUrl']],[1,'']])
Z([1,true])
Z([[7],[3,'isRetailLBSSettingOpen']])
Z(z[5])
Z([3,'handleChangeAddress'])
Z([3,'onHiddenMap'])
Z(z[7])
Z([[7],[3,'bizType']])
Z([[7],[3,'focusTitle']])
Z([[7],[3,'isOffline']])
Z([[7],[3,'isMapHidden']])
Z([[7],[3,'lastVisitedKdtId']])
Z(z[9])
Z(z[10])
Z([[7],[3,'noMore']])
Z([[7],[3,'normalTitle']])
Z([[7],[3,'placeholder']])
Z(z[15])
Z([[7],[3,'retailMode']])
Z([[2,'?:'],[[7],[3,'isFocus']],[[7],[3,'searchShopList']],[[7],[3,'shopLists']]])
Z([[7],[3,'title']])
Z(z[19])
Z([3,'handleCancel'])
Z([3,'handleInput'])
Z([3,'handleSearchFocus'])
Z(z[20])
Z([3,'toggleMapShow'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[7],[3,'isFocus']])
Z(z[35])
Z([[7],[3,'keyword']])
Z([[7],[3,'isLocalRetailCustom']])
Z(z[41])
Z(z[25])
Z(z[43])
Z([[7],[3,'useCancel']])
Z([[6],[[7],[3,'item']],[3,'custom']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z(z[26])
})(__WXML_GLOBAL__.ops_cached.$gwx19_18);return __WXML_GLOBAL__.ops_cached.$gwx19_18
}
function gz$gwx19_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_19)return __WXML_GLOBAL__.ops_cached.$gwx19_19
__WXML_GLOBAL__.ops_cached.$gwx19_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'zan-search zan-cell '],[[2,'?:'],[[2,'&&'],[[7],[3,'onlySearch']],[[2,'!'],[[7],[3,'alignLeft']]]],[1,'center-placeholder'],[1,'']],[3,' '],[[7],[3,'searchClass']]])
Z([[7],[3,'searchStyle']])
Z([a,[3,'zan-cell__bd zan-search__form '],[[2,'?:'],[[7],[3,'useCancel']],[1,'zan-search__form--cancel'],[1,'']],[3,' input-class']])
Z([a,[3,'max-width: auto; '],[[7],[3,'inputStyle']]])
Z([3,'search__icon'])
Z([[7],[3,'textColor']])
Z([3,'search'])
Z([[7],[3,'searchIconStyle']])
Z([[2,'>'],[[6],[[7],[3,'range']],[3,'length']],[1,0]])
Z([[7],[3,'keyword']])
Z([[7],[3,'useCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_19);return __WXML_GLOBAL__.ops_cached.$gwx19_19
}
function gz$gwx19_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_20)return __WXML_GLOBAL__.ops_cached.$gwx19_20
__WXML_GLOBAL__.ops_cached.$gwx19_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address-panel-body'])
Z([[2,'&&'],[[7],[3,'addresses']],[[6],[[7],[3,'addresses']],[3,'length']]])
Z([3,'address'])
Z([[7],[3,'addresses']])
Z([3,'id'])
Z([3,'handleEditAddress'])
Z([3,'handleSelectAddress'])
Z([[7],[3,'address']])
Z([1,true])
Z([[7],[3,'isSelectedId']])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx19_20);return __WXML_GLOBAL__.ops_cached.$gwx19_20
}
function gz$gwx19_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_21)return __WXML_GLOBAL__.ops_cached.$gwx19_21
__WXML_GLOBAL__.ops_cached.$gwx19_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([3,'radius-popup'])
Z([1,true])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([3,'address-container'])
Z(z[0])
Z([3,'close-btn'])
Z([3,'#cfcfd2'])
Z([3,'cross'])
Z([3,'20px'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_21);return __WXML_GLOBAL__.ops_cached.$gwx19_21
}
function gz$gwx19_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_22)return __WXML_GLOBAL__.ops_cached.$gwx19_22
__WXML_GLOBAL__.ops_cached.$gwx19_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSelect'])
Z([3,'address-item'])
Z([1,false])
Z([3,'address-item__cell'])
Z([3,'address-item__value'])
Z([[7],[3,'switchable']])
Z([[7],[3,'inactive']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'value']])
Z([a,[3,'address-item__name '],[[2,'?:'],[[7],[3,'inactive']],[1,'address-item__inactive'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z([3,'address-item__tag-root'])
Z([3,'address-item__tag'])
Z([1,true])
Z([3,'danger'])
Z([[6],[[7],[3,'item']],[3,'label']])
Z(z[11])
Z([3,'rgba(238, 10, 36, .1)'])
Z(z[12])
Z(z[13])
Z([3,'#ee0a24'])
Z(z[13])
Z([a,z[9][1],z[9][2]])
Z(z[10])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[11])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[20])
Z([3,'onEdit'])
Z([3,'noop'])
Z([3,'address-item__edit'])
Z([3,'edit'])
Z([3,'right-icon'])
Z([[12],[[6],[[7],[3,'computed']],[3,'showPoiPrompt']],[[5],[[5],[[7],[3,'forcePoiSelect']]],[[7],[3,'item']]]])
Z(z[33])
Z([a,[3,'address-item__tip '],[[2,'?:'],[[7],[3,'switchable']],[1,'address-item__tip--switchable'],[1,'']]])
Z([3,'address-item__tip__icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_22);return __WXML_GLOBAL__.ops_cached.$gwx19_22
}
function gz$gwx19_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_23)return __WXML_GLOBAL__.ops_cached.$gwx19_23
__WXML_GLOBAL__.ops_cached.$gwx19_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address-container'])
Z([[2,'!'],[[7],[3,'isSelectedAddressId']]])
Z([1,true])
Z([3,'user-address__info'])
Z([[6],[[7],[3,'currentAddress']],[3,'isDefault']])
Z([3,'user-address__tag-root'])
Z([3,'user-address__tag'])
Z(z[2])
Z([3,'danger'])
Z([[6],[[7],[3,'currentAddress']],[3,'label']])
Z(z[5])
Z([3,'rgba(238, 10, 36, .1)'])
Z(z[6])
Z(z[2])
Z([3,'#ee0a24'])
Z([3,'closeAddressPop'])
Z([[7],[3,'showAddress']])
Z([[7],[3,'addresses']])
Z([3,'handleNewAddress'])
Z([3,'handleEditAddress'])
Z([3,'handleSelectAddress'])
Z([[7],[3,'isSelectedAddressId']])
Z([a,[3,'--theme-main-color: '],[[7],[3,'themeMainColor']]])
Z(z[22][2])
})(__WXML_GLOBAL__.ops_cached.$gwx19_23);return __WXML_GLOBAL__.ops_cached.$gwx19_23
}
__WXML_GLOBAL__.ops_set.$gwx19=z;
__WXML_GLOBAL__.ops_init.$gwx19=true;
var nv_require=function(){var nnm={"p_./packages/shop-select/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/shop-select/@vant/weapp/dist/cell/index.wxs":np_1,"p_./packages/shop-select/@vant/weapp/dist/radio/index.wxs":np_2,"p_./packages/shop-select/@vant/weapp/dist/tag/index.wxs":np_3,"p_./packages/shop-select/components/showcase/select-address/components/item/index.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml']={};
f_['./packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml']['utils']();

f_['./packages/shop-select/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/shop-select/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/shop-select/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/shop-select/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/shop-select/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/shop-select/@vant/weapp/dist/button/index.wxs");
f_['./packages/shop-select/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/shop-select/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/shop-select/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/shop-select/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/shop-select/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/shop-select/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/shop-select/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/shop-select/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/shop-select/@vant/weapp/dist/cell/index.wxs");
f_['./packages/shop-select/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/shop-select/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/shop-select/@vant/weapp/dist/cell/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/shop-select/@vant/weapp/dist/radio/index.wxml']={};
f_['./packages/shop-select/@vant/weapp/dist/radio/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/shop-select/@vant/weapp/dist/radio/index.wxml']['utils']();
f_['./packages/shop-select/@vant/weapp/dist/radio/index.wxml']['computed'] =f_['./packages/shop-select/@vant/weapp/dist/radio/index.wxs'] || nv_require("p_./packages/shop-select/@vant/weapp/dist/radio/index.wxs");
f_['./packages/shop-select/@vant/weapp/dist/radio/index.wxml']['computed']();

f_['./packages/shop-select/@vant/weapp/dist/radio/index.wxs'] = nv_require("p_./packages/shop-select/@vant/weapp/dist/radio/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_iconStyle(nv_data){var nv_styles = ({'nv_font-size':nv_addUnit(nv_data.nv_iconSize),});if (nv_data.nv_checkedColor && !(nv_data.nv_disabled || nv_data.nv_parentDisabled) && nv_data.nv_value === nv_data.nv_name){nv_styles[("nv_"+'border-color')] = nv_data.nv_checkedColor;nv_styles[("nv_"+'background-color')] = nv_data.nv_checkedColor};return(nv_style(nv_styles))};function nv_iconCustomStyle(nv_data){return(nv_style(({'nv_line-height':nv_addUnit(nv_data.nv_iconSize),'nv_font-size':'.8em',nv_display:'block',})))};nv_module.nv_exports = ({nv_iconStyle:nv_iconStyle,nv_iconCustomStyle:nv_iconCustomStyle,});return nv_module.nv_exports;}

f_['./packages/shop-select/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/shop-select/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/shop-select/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/shop-select/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/shop-select/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/shop-select/@vant/weapp/dist/tag/index.wxs");
f_['./packages/shop-select/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/shop-select/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/shop-select/@vant/weapp/dist/tag/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/shop-select/components/showcase/select-address/components/item/index.wxml']={};
f_['./packages/shop-select/components/showcase/select-address/components/item/index.wxml']['computed'] =f_['./packages/shop-select/components/showcase/select-address/components/item/index.wxs'] || nv_require("p_./packages/shop-select/components/showcase/select-address/components/item/index.wxs");
f_['./packages/shop-select/components/showcase/select-address/components/item/index.wxml']['computed']();

f_['./packages/shop-select/components/showcase/select-address/components/item/index.wxs'] = nv_require("p_./packages/shop-select/components/showcase/select-address/components/item/index.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_showPoiPrompt(nv_forcePoiSelect,nv_item){return(nv_forcePoiSelect && nv_item.nv_type !== 2 && !nv_item.nv_downgrade)};nv_module.nv_exports = ({nv_showPoiPrompt:nv_showPoiPrompt,});return nv_module.nv_exports;}

var x=['./packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml','./packages/shop-select/@vant/weapp/dist/button/index.wxml','./packages/shop-select/@vant/weapp/dist/cell/index.wxml','./packages/shop-select/@vant/weapp/dist/radio/index.wxml','./packages/shop-select/@vant/weapp/dist/tag/index.wxml','./packages/shop-select/chain-store/components/global-loading/index.wxml','./packages/shop-select/chain-store/components/has-offline-list/index.wxml','./packages/shop-select/chain-store/components/location/index.wxml','./packages/shop-select/chain-store/components/navigator-bar/index.wxml','./packages/shop-select/chain-store/components/search-shop-list/index.wxml','./packages/shop-select/chain-store/components/shop-list/index.wxml','./packages/shop-select/chain-store/retail-order-shop-select/index.wxml','./packages/shop-select/chain-store/retail/phone-popup/index.wxml','./packages/shop-select/chain-store/retail/shop-item/index.wxml','./packages/shop-select/chain-store/retail/shop-list/index.wxml','./packages/shop-select/chain-store/retail/user-address-list/index.wxml','./packages/shop-select/chain-store/shopselect/custom-tpl.wxml','./packages/shop-select/chain-store/shopselect/index.wxml','./custom-tpl.wxml','./packages/shop-select/components/showcase/captain-components/search/index.wxml','./packages/shop-select/components/showcase/select-address/components/address-panel/index.wxml','./packages/shop-select/components/showcase/select-address/components/address-popup/index.wxml','./packages/shop-select/components/showcase/select-address/components/item/index.wxml','./packages/shop-select/components/showcase/select-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_1()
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
var z=gz$gwx19_2()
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
var z=gz$gwx19_3()
var e2=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,5,e,s,gg)){b3.wxVkey=1
var x5=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(b3,x5)
}
else{b3.wxVkey=2
var o6=_n('slot')
_rz(z,o6,'name',10,e,s,gg)
_(b3,o6)
}
var f7=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,13,e,s,gg)){c8.wxVkey=1
}
else{c8.wxVkey=2
var o0=_n('slot')
_rz(z,o0,'name',15,e,s,gg)
_(c8,o0)
}
var h9=_v()
_(f7,h9)
if(_oz(z,16,e,s,gg)){h9.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',17,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,18,e,s,gg)){oBB.wxVkey=1
var lCB=_n('slot')
_rz(z,lCB,'name',19,e,s,gg)
_(oBB,lCB)
}
else if(_oz(z,20,e,s,gg)){oBB.wxVkey=2
}
oBB.wxXCkey=1
_(h9,cAB)
}
c8.wxXCkey=1
h9.wxXCkey=1
_(e2,f7)
var aDB=_n('view')
_rz(z,aDB,'class',21,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,22,e,s,gg)){tEB.wxVkey=1
}
else{tEB.wxVkey=2
var eFB=_n('slot')
_(tEB,eFB)
}
tEB.wxXCkey=1
_(e2,aDB)
var o4=_v()
_(e2,o4)
if(_oz(z,24,e,s,gg)){o4.wxVkey=1
var bGB=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(o4,bGB)
}
else{o4.wxVkey=2
var oHB=_n('slot')
_rz(z,oHB,'name',29,e,s,gg)
_(o4,oHB)
}
var xIB=_n('slot')
_rz(z,xIB,'name',30,e,s,gg)
_(e2,xIB)
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
_(r,e2)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx19_4()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,1,e,s,gg)){cLB.wxVkey=1
var oNB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cOB=_n('slot')
_(oNB,cOB)
_(cLB,oNB)
}
var oPB=_mz(z,'view',['bindtap',4,'class',1,'style',2],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,7,e,s,gg)){lQB.wxVkey=1
var aRB=_n('slot')
_rz(z,aRB,'name',8,e,s,gg)
_(lQB,aRB)
}
else{lQB.wxVkey=2
var tSB=_mz(z,'a',['class',10,'customClass',1,'customStyle',2,'name',3,'style',4],[],e,s,gg)
_(lQB,tSB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
_(fKB,oPB)
var hMB=_v()
_(fKB,hMB)
if(_oz(z,15,e,s,gg)){hMB.wxVkey=1
var eTB=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var bUB=_n('slot')
_(eTB,bUB)
_(hMB,eTB)
}
cLB.wxXCkey=1
hMB.wxXCkey=1
_(r,fKB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx19_5()
var xWB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fYB=_n('slot')
_(xWB,fYB)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,2,e,s,gg)){oXB.wxVkey=1
var cZB=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(oXB,cZB)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
_(r,xWB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx19_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx19_7()
var c3B=_n('c')
_rz(z,c3B,'title',0,e,s,gg)
var o4B=_n('view')
_rz(z,o4B,'class',1,e,s,gg)
var a6B=_mz(z,'a',['adjustPosition',2,'alignLeft',1,'bind:cancel',2,'bind:change',3,'bind:focus',4,'cancelStyle',5,'inputStyle',6,'placeholder',7,'searchStyle',8,'useCancel',9],[],e,s,gg)
_(o4B,a6B)
var t7B=_n('slot')
_(o4B,t7B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,12,e,s,gg)){l5B.wxVkey=1
var e8B=_mz(z,'b',['bind:choose',13,'hiddenTitle',1,'shopLists',2,'umpType',3],[],e,s,gg)
_(l5B,e8B)
}
else{l5B.wxVkey=2
var b9B=_n('view')
var o0B=_v()
_(b9B,o0B)
if(_oz(z,18,e,s,gg)){o0B.wxVkey=1
var oBC=_mz(z,'b',['bind:choose',19,'bind:go-list',1,'blankContent',2,'hidden',3,'hiddenTitle',4,'isOnline',5,'isShowAll',6,'shopLists',7,'title',8],[],e,s,gg)
_(o0B,oBC)
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,28,e,s,gg)){xAC.wxVkey=1
var fCC=_mz(z,'b',['bind:choose',29,'bind:go-list',1,'blankContent',2,'hidden',3,'hiddenTitle',4,'isOffline',5,'isShowAll',6,'shopLists',7,'title',8],[],e,s,gg)
_(xAC,fCC)
}
o0B.wxXCkey=1
o0B.wxXCkey=3
xAC.wxXCkey=1
xAC.wxXCkey=3
_(l5B,b9B)
}
l5B.wxXCkey=1
l5B.wxXCkey=3
l5B.wxXCkey=3
_(c3B,o4B)
_(r,c3B)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx19_8()
var hEC=_n('view')
_rz(z,hEC,'class',0,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,1,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'a',['adjustPosition',2,'alignLeft',1,'bind:cancel',2,'bind:change',3,'bind:focus',4,'cancelStyle',5,'innerInputStyle',6,'inputStyle',7,'keyword',8,'placeholder',9,'searchIconStyle',10,'searchClass',11,'useCancel',12],[],e,s,gg)
_(oFC,cGC)
}
else{oFC.wxVkey=2
var oHC=_v()
_(oFC,oHC)
if(_oz(z,16,e,s,gg)){oHC.wxVkey=1
var aJC=_mz(z,'view',['bind:tap',17,'class',1],[],e,s,gg)
var tKC=_mz(z,'b',['class',19,'name',1],[],e,s,gg)
_(aJC,tKC)
var eLC=_mz(z,'b',['class',21,'name',1],[],e,s,gg)
_(aJC,eLC)
_(oHC,aJC)
}
var bMC=_n('view')
_rz(z,bMC,'class',23,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,24,e,s,gg)){oNC.wxVkey=1
}
else{oNC.wxVkey=2
var xOC=_mz(z,'a',['adjustPosition',26,'alignLeft',1,'bind:cancel',2,'bind:change',3,'bind:focus',4,'cancelStyle',5,'focus',6,'inputStyle',7,'keyword',8,'placeholder',9,'useCancel',10],[],e,s,gg)
_(oNC,xOC)
}
oNC.wxXCkey=1
oNC.wxXCkey=3
_(oFC,bMC)
var lIC=_v()
_(oFC,lIC)
if(_oz(z,37,e,s,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
oHC.wxXCkey=3
lIC.wxXCkey=1
}
oFC.wxXCkey=1
oFC.wxXCkey=3
oFC.wxXCkey=3
_(r,hEC)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx19_9()
var fQC=_n('slot')
_(r,fQC)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx19_10()
var hSC=_mz(z,'b',['class',0,'title',1],[],e,s,gg)
var oTC=_n('view')
_rz(z,oTC,'class',2,e,s,gg)
var lWC=_n('slot')
_(oTC,lWC)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,3,e,s,gg)){cUC.wxVkey=1
var aXC=_mz(z,'c',['LBSOpen',4,'bind:changeAddress',1,'bind:choose',2,'bind:onHiddenMap',3,'blankContent',4,'hidden',5,'hiddenTitle',6,'isOffline',7,'isFocus',8,'isMapHidden',9,'lastVisitedKdtId',10,'lat',11,'lon',12,'mode',13,'noMore',14,'shopLists',15,'themeBgColor',16,'themeColor',17,'title',18,'useCancel',19],[],e,s,gg)
_(cUC,aXC)
}
else{cUC.wxVkey=2
var tYC=_mz(z,'a',['bind:choose',25,'blankContent',1,'hidden',2,'hiddenTitle',3,'isOffline',4,'noMore',5,'shopLists',6,'title',7],[],e,s,gg)
_(cUC,tYC)
}
var oVC=_v()
_(oTC,oVC)
if(_oz(z,33,e,s,gg)){oVC.wxVkey=1
}
cUC.wxXCkey=1
cUC.wxXCkey=3
cUC.wxXCkey=3
oVC.wxXCkey=1
_(hSC,oTC)
_(r,hSC)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx19_11()
var b1C=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,2,e,s,gg)){o2C.wxVkey=1
var o4C=_v()
_(o2C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
var f5C=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var c6C=_mz(z,'a',['class',6,'color',1,'name',2],[],e,s,gg)
_(f5C,c6C)
_(o4C,f5C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,9,e,s,gg)){x3C.wxVkey=1
var h7C=_n('view')
var c9C=_v()
_(h7C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_mz(z,'view',['bindtap',12,'class',1,'data-shop',2],[],aBD,lAD,gg)
var xGD=_n('view')
_rz(z,xGD,'class',15,aBD,lAD,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,16,aBD,lAD,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,17,aBD,lAD,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(bED,xGD)
var oFD=_v()
_(bED,oFD)
if(_oz(z,18,aBD,lAD,gg)){oFD.wxVkey=1
var cJD=_mz(z,'a',['class',19,'color',1,'name',2],[],aBD,lAD,gg)
_(oFD,cJD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
_(tCD,bED)
return tCD
}
c9C.wxXCkey=4
_2z(z,10,o0C,e,s,gg,c9C,'item','index','name')
var o8C=_v()
_(h7C,o8C)
if(_oz(z,22,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(x3C,h7C)
}
else{x3C.wxVkey=2
}
o2C.wxXCkey=1
o2C.wxXCkey=3
x3C.wxXCkey=1
x3C.wxXCkey=3
_(r,b1C)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx19_12()
var oLD=_mz(z,'b',['class',0,'title',1],[],e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',2,e,s,gg)
var lOD=_mz(z,'a',['adjustPosition',3,'alignLeft',1,'bind:cancel',2,'bind:change',3,'bind:focus',4,'cancelStyle',5,'inputStyle',6,'keyword',7,'placeholder',8,'searchStyle',9,'useCancel',10],[],e,s,gg)
_(cMD,lOD)
var aPD=_v()
_(cMD,aPD)
var tQD=function(bSD,eRD,oTD,gg){
var oVD=_mz(z,'c',['bind:contact',16,'bind:jumpMap',1,'bind:selectShop',2,'currentKdtId',3,'isFocus',4,'isMapOpen',5,'shop',6,'themeColor',7],[],bSD,eRD,gg)
_(oTD,oVD)
return oTD
}
aPD.wxXCkey=4
_2z(z,14,tQD,e,s,gg,aPD,'item','index','kdtId')
var fWD=_mz(z,'view',['class',24,'hidden',1],[],e,s,gg)
var hYD=_v()
_(fWD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_mz(z,'c',['bind:contact',28,'bind:jumpMap',1,'bind:selectShop',2,'currentKdtId',3,'isFocus',4,'isMapOpen',5,'shop',6,'themeColor',7],[],o2D,c1D,gg)
_(l3D,t5D)
return l3D
}
hYD.wxXCkey=4
_2z(z,26,oZD,e,s,gg,hYD,'item','index','kdtId')
var cXD=_v()
_(fWD,cXD)
if(_oz(z,36,e,s,gg)){cXD.wxVkey=1
var e6D=_v()
_(cXD,e6D)
if(_oz(z,37,e,s,gg)){e6D.wxVkey=1
}
e6D.wxXCkey=1
}
cXD.wxXCkey=1
_(cMD,fWD)
var oND=_v()
_(cMD,oND)
if(_oz(z,38,e,s,gg)){oND.wxVkey=1
var b7D=_n('e')
_rz(z,b7D,'type',39,e,s,gg)
_(oND,b7D)
}
var o8D=_mz(z,'d',['bind:onClosePopup',40,'customerServiceAreaCode',1,'customerServicePhoneNumber',2,'show',3],[],e,s,gg)
_(cMD,o8D)
var x9D=_mz(z,'f',['bind:click',44,'color',1,'customStyle',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(cMD,x9D)
oND.wxXCkey=1
oND.wxXCkey=3
_(oLD,cMD)
_(r,oLD)
var o0D=_mz(z,'g',['bind:close',50,'closeable',1,'customStyle',2,'position',3,'round',4,'show',5],[],e,s,gg)
var fAE=_n('view')
_rz(z,fAE,'class',56,e,s,gg)
var cBE=_v()
_(fAE,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_v()
_(oFE,aHE)
if(_oz(z,59,cEE,oDE,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
return oFE
}
cBE.wxXCkey=2
_2z(z,57,hCE,e,s,gg,cBE,'item','index','kdtId')
var tIE=_n('view')
_rz(z,tIE,'class',60,e,s,gg)
var eJE=_mz(z,'f',['bind:click',61,'customStyle',1,'plain',2,'round',3,'size',4],[],e,s,gg)
_(tIE,eJE)
var bKE=_mz(z,'f',['bind:click',66,'color',1,'customStyle',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(tIE,bKE)
_(fAE,tIE)
_(o0D,fAE)
_(r,o0D)
var oLE=_n('h')
_rz(z,oLE,'noAutoAuth',72,e,s,gg)
_(r,oLE)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx19_13()
var oNE=_mz(z,'a',['actions',0,'bind:cancel',1,'bind:close',1,'bind:select',2,'cancelText',3,'description',4,'show',5],[],e,s,gg)
_(r,oNE)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx19_14()
var cPE=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,3,e,s,gg)){hQE.wxVkey=1
var oRE=_mz(z,'a',['class',4,'color',1,'name',2],[],e,s,gg)
_(hQE,oRE)
}
var cSE=_n('view')
_rz(z,cSE,'class',7,e,s,gg)
var oTE=_n('view')
_rz(z,oTE,'class',8,e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,9,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,10,e,s,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(oTE,tWE)
if(_oz(z,11,e,s,gg)){tWE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',12,e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,13,e,s,gg)){oZE.wxVkey=1
var f3E=_mz(z,'b',['color',14,'customClass',1,'textColor',2],[],e,s,gg)
_(oZE,f3E)
}
var x1E=_v()
_(bYE,x1E)
if(_oz(z,17,e,s,gg)){x1E.wxVkey=1
var c4E=_mz(z,'b',['color',18,'customClass',1,'textColor',2,'type',3],[],e,s,gg)
_(x1E,c4E)
}
var o2E=_v()
_(bYE,o2E)
if(_oz(z,22,e,s,gg)){o2E.wxVkey=1
var h5E=_mz(z,'b',['color',23,'customClass',1,'textColor',2],[],e,s,gg)
_(o2E,h5E)
}
else if(_oz(z,26,e,s,gg)){o2E.wxVkey=2
var o6E=_mz(z,'b',['color',27,'customClass',1,'textColor',2,'type',3],[],e,s,gg)
_(o2E,o6E)
}
oZE.wxXCkey=1
oZE.wxXCkey=3
x1E.wxXCkey=1
x1E.wxXCkey=3
o2E.wxXCkey=1
o2E.wxXCkey=3
o2E.wxXCkey=3
_(tWE,bYE)
}
var eXE=_v()
_(oTE,eXE)
if(_oz(z,31,e,s,gg)){eXE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
tWE.wxXCkey=1
tWE.wxXCkey=3
eXE.wxXCkey=1
_(cSE,oTE)
var c7E=_n('view')
_rz(z,c7E,'class',32,e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,33,e,s,gg)){o8E.wxVkey=1
var a0E=_v()
_(o8E,a0E)
if(_oz(z,34,e,s,gg)){a0E.wxVkey=1
var tAF=_n('a')
_rz(z,tAF,'name',35,e,s,gg)
_(a0E,tAF)
}
a0E.wxXCkey=1
a0E.wxXCkey=3
}
var l9E=_v()
_(c7E,l9E)
if(_oz(z,36,e,s,gg)){l9E.wxVkey=1
}
o8E.wxXCkey=1
o8E.wxXCkey=3
l9E.wxXCkey=1
_(cSE,c7E)
_(cPE,cSE)
hQE.wxXCkey=1
hQE.wxXCkey=3
_(r,cPE)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx19_15()
var bCF=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,3,e,s,gg)){oDF.wxVkey=1
var xEF=_v()
_(oDF,xEF)
if(_oz(z,4,e,s,gg)){xEF.wxVkey=1
var fGF=_v()
_(xEF,fGF)
if(_oz(z,5,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var hIF=_n('a')
_rz(z,hIF,'name',8,e,s,gg)
_(cHF,hIF)
_(fGF,cHF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,9,e,s,gg)){oFF.wxVkey=1
var oJF=_v()
_(oFF,oJF)
var cKF=function(lMF,oLF,aNF,gg){
var ePF=_mz(z,'c',['bind:contact',12,'bind:jumpMap',1,'bind:selectShop',2,'chainBizType',3,'currentKdtId',4,'isFocus',5,'isMapOpen',6,'shop',7,'showDeliveryTag',8,'themeBgColor',9,'themeColor',10],[],lMF,oLF,gg)
_(aNF,ePF)
return aNF
}
oJF.wxXCkey=4
_2z(z,10,cKF,e,s,gg,oJF,'item','index','name')
}
else{oFF.wxVkey=2
}
xEF.wxXCkey=1
xEF.wxXCkey=3
oFF.wxXCkey=1
oFF.wxXCkey=3
}
else if(_oz(z,24,e,s,gg)){oDF.wxVkey=2
var bQF=_v()
_(oDF,bQF)
if(_oz(z,25,e,s,gg)){bQF.wxVkey=1
var xSF=_v()
_(bQF,xSF)
if(_oz(z,26,e,s,gg)){xSF.wxVkey=1
var oTF=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var fUF=_n('a')
_rz(z,fUF,'name',29,e,s,gg)
_(oTF,fUF)
_(xSF,oTF)
}
xSF.wxXCkey=1
xSF.wxXCkey=3
}
var oRF=_v()
_(oDF,oRF)
if(_oz(z,30,e,s,gg)){oRF.wxVkey=1
var cVF=_v()
_(oRF,cVF)
var hWF=function(cYF,oXF,oZF,gg){
var a2F=_mz(z,'c',['address',33,'bind:contact',1,'bind:jumpMap',2,'bind:selectShop',3,'currentKdtId',4,'isFocus',5,'isMapOpen',6,'shop',7,'showDeliveryTag',8,'themeBgColor',9,'themeColor',10],[],cYF,oXF,gg)
_(oZF,a2F)
return oZF
}
cVF.wxXCkey=4
_2z(z,31,hWF,e,s,gg,cVF,'item','index','name')
}
else{oRF.wxVkey=2
}
bQF.wxXCkey=1
bQF.wxXCkey=3
oRF.wxXCkey=1
oRF.wxXCkey=3
}
else if(_oz(z,45,e,s,gg)){oDF.wxVkey=3
var t3F=_v()
_(oDF,t3F)
if(_oz(z,46,e,s,gg)){t3F.wxVkey=1
}
var e4F=_v()
_(oDF,e4F)
if(_oz(z,47,e,s,gg)){e4F.wxVkey=1
var b5F=_v()
_(e4F,b5F)
var o6F=function(o8F,x7F,f9F,gg){
var hAG=_mz(z,'c',['bind:contact',50,'bind:jumpMap',1,'bind:selectShop',2,'currentKdtId',3,'isFocus',4,'isMapOpen',5,'shop',6,'showDeliveryTag',7,'themeColor',8],[],o8F,x7F,gg)
_(f9F,hAG)
return f9F
}
b5F.wxXCkey=4
_2z(z,48,o6F,e,s,gg,b5F,'item','index','name')
}
else{e4F.wxVkey=2
}
t3F.wxXCkey=1
e4F.wxXCkey=1
e4F.wxXCkey=3
}
oDF.wxXCkey=1
oDF.wxXCkey=3
oDF.wxXCkey=3
oDF.wxXCkey=3
_(r,bCF)
var oBG=_mz(z,'b',['bind:close',60,'bind:confirm',1,'confirmButtonColor',2,'show',3,'showCancelButton',4,'useSlot',5],[],e,s,gg)
_(r,oBG)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx19_16()
var oDG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,2,e,s,gg)){lEG.wxVkey=1
}
var aFG=_v()
_(oDG,aFG)
if(_oz(z,3,e,s,gg)){aFG.wxVkey=1
var tGG=_v()
_(aFG,tGG)
var eHG=function(oJG,bIG,xKG,gg){
var fMG=_mz(z,'view',['bind:tap',6,'class',1,'data-address',2,'data-index',3],[],oJG,bIG,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,10,oJG,bIG,gg)){cNG.wxVkey=1
var hOG=_mz(z,'b',['class',11,'color',1,'name',2],[],oJG,bIG,gg)
_(cNG,hOG)
}
var oPG=_n('view')
_rz(z,oPG,'class',14,oJG,bIG,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,15,oJG,bIG,gg)){cQG.wxVkey=1
var lSG=_mz(z,'a',['class',16,'color',1,'round',2,'style',3],[],oJG,bIG,gg)
_(cQG,lSG)
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,20,oJG,bIG,gg)){oRG.wxVkey=1
var aTG=_mz(z,'a',['class',21,'color',1,'round',2,'style',3,'textColor',4],[],oJG,bIG,gg)
_(oRG,aTG)
}
cQG.wxXCkey=1
cQG.wxXCkey=3
oRG.wxXCkey=1
oRG.wxXCkey=3
_(fMG,oPG)
cNG.wxXCkey=1
cNG.wxXCkey=3
_(xKG,fMG)
return xKG
}
tGG.wxXCkey=4
_2z(z,4,eHG,e,s,gg,tGG,'item','index','id')
}
else{aFG.wxVkey=2
var tUG=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var eVG=_n('b')
_rz(z,eVG,'name',29,e,s,gg)
_(tUG,eVG)
var bWG=_mz(z,'b',['color',30,'name',1],[],e,s,gg)
_(tUG,bWG)
_(aFG,tUG)
}
lEG.wxXCkey=1
aFG.wxXCkey=1
aFG.wxXCkey=3
aFG.wxXCkey=3
_(r,oDG)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx19_17()
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx19_18()
var oZG=e_[x[17]].i
_ai(oZG,x[18],e_,x[17],1,1)
var f1G=_v()
_(r,f1G)
if(_oz(z,0,e,s,gg)){f1G.wxVkey=1
var c2G=_n('global-loading')
_(f1G,c2G)
}
var h3G=_v()
_(r,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_v()
_(l7G,t9G)
if(_oz(z,3,o6G,c5G,gg)){t9G.wxVkey=1
var e0G=_v()
_(t9G,e0G)
if(_oz(z,4,o6G,c5G,gg)){e0G.wxVkey=1
var bAH=_mz(z,'has-offline-list',['bind:change',5,'bind:focus',1,'bind:select',2,'isRedirectDisable',3,'lat',4,'lon',5,'offlineList',6,'offlineTotal',7,'onlineList',8,'onlineTotal',9,'redirectUrl',10,'searchList',11,'umpAlias',12,'umpType',13],[],o6G,c5G,gg)
var oBH=_mz(z,'location',['alias',19,'bind:reSetLocation',1,'copy',2,'currentLocation',3,'dbKey',4,'goodsId',5,'redirectUrl',6],[],o6G,c5G,gg)
_(bAH,oBH)
_(e0G,bAH)
}
else{e0G.wxVkey=2
var xCH=_mz(z,'search-shop-list',['LBSOpen',27,'bind:change',1,'bind:changeAddress',2,'bind:onHiddenMap',3,'bind:select',4,'bizType',5,'focusTitle',6,'isOffline',7,'isMapHidden',8,'lastVisitedKdtId',9,'lat',10,'lon',11,'noMore',12,'normalTitle',13,'placeholder',14,'redirectUrl',15,'retailMode',16,'shopLists',17,'title',18],[],o6G,c5G,gg)
var oDH=_mz(z,'location',['alias',46,'bind:handleCancel',1,'bind:handleInput',2,'bind:handleSearchFocus',3,'bind:reSetLocation',4,'bind:toggleMapShow',5,'copy',6,'currentLocation',7,'dbKey',8,'goodsId',9,'isFocus',10,'isMapHidden',11,'keyword',12,'onlyShowSearch',13,'placeholder',14,'redirectUrl',15,'retailMode',16,'useCancel',17],[],o6G,c5G,gg)
_(xCH,oDH)
_(e0G,xCH)
}
e0G.wxXCkey=1
e0G.wxXCkey=3
e0G.wxXCkey=3
}
else if(_oz(z,64,o6G,c5G,gg)){t9G.wxVkey=2
var fEH=_v()
_(t9G,fEH)
var cFH=_oz(z,65,o6G,c5G,gg)
var hGH=_gd(x[17],cFH,e_,d_)
if(hGH){
var oHH={}
var cur_globalf=gg.f
fEH.wxXCkey=3
hGH(oHH,oHH,fEH,gg)
gg.f=cur_globalf
}
else _w(cFH,x[17],1,2120)
}
t9G.wxXCkey=1
t9G.wxXCkey=3
return l7G
}
h3G.wxXCkey=4
_2z(z,1,o4G,e,s,gg,h3G,'item','index','type')
var cIH=_n('inject-protocol')
_rz(z,cIH,'noAutoAuth',66,e,s,gg)
_(r,cIH)
f1G.wxXCkey=1
f1G.wxXCkey=3
oZG.pop()
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[x[18]],ic:[]}
d_[x[19]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx19_19()
var lKH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tMH=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oPH=_mz(z,'a',['class',4,'color',1,'name',2,'style',3],[],e,s,gg)
_(tMH,oPH)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,8,e,s,gg)){eNH.wxVkey=1
}
var bOH=_v()
_(tMH,bOH)
if(_oz(z,9,e,s,gg)){bOH.wxVkey=1
}
eNH.wxXCkey=1
bOH.wxXCkey=1
_(lKH,tMH)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,10,e,s,gg)){aLH.wxVkey=1
}
aLH.wxXCkey=1
_(r,lKH)
return r
}
e_[x[19]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx19_20()
var oRH=_n('view')
_rz(z,oRH,'class',0,e,s,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,1,e,s,gg)){fSH.wxVkey=1
var cTH=_v()
_(fSH,cTH)
var hUH=function(cWH,oVH,oXH,gg){
var aZH=_mz(z,'a',['bind:edit',5,'bind:select',1,'item',2,'switchable',3,'value',4],[],cWH,oVH,gg)
_(oXH,aZH)
return oXH
}
cTH.wxXCkey=4
_2z(z,3,hUH,e,s,gg,cTH,'address','index','id')
}
else{fSH.wxVkey=2
}
fSH.wxXCkey=1
fSH.wxXCkey=3
_(r,oRH)
return r
}
e_[x[20]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx19_21()
var e2H=_mz(z,'a',['bind:close',0,'customClass',1,'overlay',1,'position',2,'show',3],[],e,s,gg)
var b3H=_n('view')
_rz(z,b3H,'class',5,e,s,gg)
var o4H=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var x5H=_mz(z,'b',['color',8,'name',1,'size',2],[],e,s,gg)
_(o4H,x5H)
_(b3H,o4H)
var o6H=_n('slot')
_(b3H,o6H)
_(e2H,b3H)
_(r,e2H)
return r
}
e_[x[21]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx19_22()
var c8H=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o0H=_mz(z,'a',['border',2,'customClass',1,'valueClass',2],[],e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,5,e,s,gg)){cAI.wxVkey=1
var oBI=_mz(z,'b',['disabled',6,'name',1,'value',2],[],e,s,gg)
var lCI=_n('view')
_rz(z,lCI,'class',9,e,s,gg)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,10,e,s,gg)){aDI.wxVkey=1
var eFI=_mz(z,'c',['class',11,'customClass',1,'round',2,'type',3],[],e,s,gg)
_(aDI,eFI)
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,15,e,s,gg)){tEI.wxVkey=1
var bGI=_mz(z,'c',['class',16,'color',1,'customClass',2,'round',3,'textColor',4],[],e,s,gg)
_(tEI,bGI)
}
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
tEI.wxXCkey=3
_(oBI,lCI)
_(cAI,oBI)
}
else{cAI.wxVkey=2
var oHI=_n('view')
_rz(z,oHI,'class',22,e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,23,e,s,gg)){xII.wxVkey=1
var fKI=_mz(z,'c',['customClass',24,'round',1,'type',2],[],e,s,gg)
_(xII,fKI)
}
var oJI=_v()
_(oHI,oJI)
if(_oz(z,27,e,s,gg)){oJI.wxVkey=1
var cLI=_mz(z,'c',['class',28,'color',1,'customClass',2,'round',3,'textColor',4],[],e,s,gg)
_(oJI,cLI)
}
xII.wxXCkey=1
xII.wxXCkey=3
oJI.wxXCkey=1
oJI.wxXCkey=3
_(cAI,oHI)
}
var hMI=_mz(z,'d',['bind:click',33,'catchtap',1,'customClass',2,'name',3,'slot',4],[],e,s,gg)
_(o0H,hMI)
cAI.wxXCkey=1
cAI.wxXCkey=3
cAI.wxXCkey=3
_(c8H,o0H)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,38,e,s,gg)){h9H.wxVkey=1
var oNI=_mz(z,'view',['catchtap',39,'class',1],[],e,s,gg)
var cOI=_mz(z,'d',['class',41,'name',1],[],e,s,gg)
_(oNI,cOI)
_(h9H,oNI)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
_(r,c8H)
return r
}
e_[x[22]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx19_23()
var lQI=_n('view')
_rz(z,lQI,'class',0,e,s,gg)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,1,e,s,gg)){aRI.wxVkey=1
}
else{aRI.wxVkey=2
var tSI=_n('view')
_rz(z,tSI,'class',3,e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,4,e,s,gg)){eTI.wxVkey=1
var oVI=_mz(z,'c',['class',5,'customClass',1,'round',2,'type',3],[],e,s,gg)
_(eTI,oVI)
}
var bUI=_v()
_(tSI,bUI)
if(_oz(z,9,e,s,gg)){bUI.wxVkey=1
var xWI=_mz(z,'c',['class',10,'color',1,'customClass',2,'round',3,'textColor',4],[],e,s,gg)
_(bUI,xWI)
}
eTI.wxXCkey=1
eTI.wxXCkey=3
bUI.wxXCkey=1
bUI.wxXCkey=3
_(aRI,tSI)
}
aRI.wxXCkey=1
aRI.wxXCkey=3
_(r,lQI)
var oXI=_mz(z,'a',['bind:closePopup',15,'show',1],[],e,s,gg)
var fYI=_mz(z,'b',['addresses',17,'bind:clickNewAddress',1,'bind:handleEditAddress',2,'bind:handleSelectAddress',3,'isSelectedId',4,'style',5,'themeMainColor',6],[],e,s,gg)
_(oXI,fYI)
_(r,oXI)
return r
}
e_[x[23]]={f:m22,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/shop-select/@vant/weapp/dist/action-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml'] = [$gwx19, './packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml'];else __wxAppCode__['packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml'] = $gwx19( './packages/shop-select/@vant/weapp/dist/action-sheet/index.wxml' );
		__wxAppCode__['packages/shop-select/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/@vant/weapp/dist/button/index.wxml'] = [$gwx19, './packages/shop-select/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/shop-select/@vant/weapp/dist/button/index.wxml'] = $gwx19( './packages/shop-select/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/shop-select/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/@vant/weapp/dist/cell/index.wxml'] = [$gwx19, './packages/shop-select/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/shop-select/@vant/weapp/dist/cell/index.wxml'] = $gwx19( './packages/shop-select/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/shop-select/@vant/weapp/dist/radio/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/@vant/weapp/dist/radio/index.wxml'] = [$gwx19, './packages/shop-select/@vant/weapp/dist/radio/index.wxml'];else __wxAppCode__['packages/shop-select/@vant/weapp/dist/radio/index.wxml'] = $gwx19( './packages/shop-select/@vant/weapp/dist/radio/index.wxml' );
		__wxAppCode__['packages/shop-select/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/@vant/weapp/dist/tag/index.wxml'] = [$gwx19, './packages/shop-select/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/shop-select/@vant/weapp/dist/tag/index.wxml'] = $gwx19( './packages/shop-select/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/components/global-loading/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"},"enablePullDownRefresh":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/components/global-loading/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/components/global-loading/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/components/global-loading/index.wxml'] = $gwx19( './packages/shop-select/chain-store/components/global-loading/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/components/has-offline-list/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/showcase/captain-components/search/index","b":"../shop-list/index","c":"../navigator-bar/index","_":"../../../../../components/_/index"},"enablePullDownRefresh":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/components/has-offline-list/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/components/has-offline-list/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/components/has-offline-list/index.wxml'] = $gwx19( './packages/shop-select/chain-store/components/has-offline-list/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/components/location/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/showcase/captain-components/search/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/components/location/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/components/location/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/components/location/index.wxml'] = $gwx19( './packages/shop-select/chain-store/components/location/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/components/navigator-bar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/components/navigator-bar/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/components/navigator-bar/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/components/navigator-bar/index.wxml'] = $gwx19( './packages/shop-select/chain-store/components/navigator-bar/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/components/search-shop-list/index.json'] = {"component":true,"usingComponents":{"a":"../shop-list/index","b":"../navigator-bar/index","c":"../../retail/shop-list/index","_":"../../../../../components/_/index"},"enablePullDownRefresh":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/components/search-shop-list/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/components/search-shop-list/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/components/search-shop-list/index.wxml'] = $gwx19( './packages/shop-select/chain-store/components/search-shop-list/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/components/shop-list/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/components/shop-list/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/components/shop-list/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/components/shop-list/index.wxml'] = $gwx19( './packages/shop-select/chain-store/components/shop-list/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/retail-order-shop-select/index.json'] = {"navigationBarTitleText":"选择店铺","usingComponents":{"a":"../../components/showcase/captain-components/search/index","b":"../components/navigator-bar/index","c":"../retail/shop-item/index","d":"../retail/phone-popup/index","e":"../../../async-main/@vant/weapp/dist/loading/index","f":"../../@vant/weapp/dist/button/index","g":"/@vant/weapp/dist/popup/index","h":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"e":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/retail-order-shop-select/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/retail-order-shop-select/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/retail-order-shop-select/index.wxml'] = $gwx19( './packages/shop-select/chain-store/retail-order-shop-select/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/retail/phone-popup/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/action-sheet/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/retail/phone-popup/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/retail/phone-popup/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/retail/phone-popup/index.wxml'] = $gwx19( './packages/shop-select/chain-store/retail/phone-popup/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/retail/shop-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../@vant/weapp/dist/tag/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/retail/shop-item/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/retail/shop-item/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/retail/shop-item/index.wxml'] = $gwx19( './packages/shop-select/chain-store/retail/shop-item/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/retail/shop-list/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/dialog/index","c":"../shop-item/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/retail/shop-list/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/retail/shop-list/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/retail/shop-list/index.wxml'] = $gwx19( './packages/shop-select/chain-store/retail/shop-list/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/retail/user-address-list/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/tag/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/retail/user-address-list/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/retail/user-address-list/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/retail/user-address-list/index.wxml'] = $gwx19( './packages/shop-select/chain-store/retail/user-address-list/index.wxml' );
		__wxAppCode__['packages/shop-select/chain-store/shopselect/index.json'] = {"navigationBarTitleText":"","usingComponents":{"search-shop-list":"../components/search-shop-list/index","has-offline-list":"../components/has-offline-list/index","location":"../components/location/index","global-loading":"../components/global-loading/index","inject-protocol":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"inject-protocol":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/chain-store/shopselect/index.wxml'] = [$gwx19, './packages/shop-select/chain-store/shopselect/index.wxml'];else __wxAppCode__['packages/shop-select/chain-store/shopselect/index.wxml'] = $gwx19( './packages/shop-select/chain-store/shopselect/index.wxml' );
		__wxAppCode__['packages/shop-select/components/showcase/captain-components/search/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/components/showcase/captain-components/search/index.wxml'] = [$gwx19, './packages/shop-select/components/showcase/captain-components/search/index.wxml'];else __wxAppCode__['packages/shop-select/components/showcase/captain-components/search/index.wxml'] = $gwx19( './packages/shop-select/components/showcase/captain-components/search/index.wxml' );
		__wxAppCode__['packages/shop-select/components/showcase/select-address/components/address-panel/index.json'] = {"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"},"component":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/components/showcase/select-address/components/address-panel/index.wxml'] = [$gwx19, './packages/shop-select/components/showcase/select-address/components/address-panel/index.wxml'];else __wxAppCode__['packages/shop-select/components/showcase/select-address/components/address-panel/index.wxml'] = $gwx19( './packages/shop-select/components/showcase/select-address/components/address-panel/index.wxml' );
		__wxAppCode__['packages/shop-select/components/showcase/select-address/components/address-popup/index.json'] = {"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/components/showcase/select-address/components/address-popup/index.wxml'] = [$gwx19, './packages/shop-select/components/showcase/select-address/components/address-popup/index.wxml'];else __wxAppCode__['packages/shop-select/components/showcase/select-address/components/address-popup/index.wxml'] = $gwx19( './packages/shop-select/components/showcase/select-address/components/address-popup/index.wxml' );
		__wxAppCode__['packages/shop-select/components/showcase/select-address/components/item/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../@vant/weapp/dist/cell/index","b":"../../../../../@vant/weapp/dist/radio/index","c":"../../../../../@vant/weapp/dist/tag/index","d":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/components/showcase/select-address/components/item/index.wxml'] = [$gwx19, './packages/shop-select/components/showcase/select-address/components/item/index.wxml'];else __wxAppCode__['packages/shop-select/components/showcase/select-address/components/item/index.wxml'] = $gwx19( './packages/shop-select/components/showcase/select-address/components/item/index.wxml' );
		__wxAppCode__['packages/shop-select/components/showcase/select-address/index.json'] = {"component":true,"usingComponents":{"a":"./components/address-popup/index","b":"./components/address-panel/index","c":"../../../@vant/weapp/dist/tag/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/shop-select/components/showcase/select-address/index.wxml'] = [$gwx19, './packages/shop-select/components/showcase/select-address/index.wxml'];else __wxAppCode__['packages/shop-select/components/showcase/select-address/index.wxml'] = $gwx19( './packages/shop-select/components/showcase/select-address/index.wxml' );
	
	define("packages/shop-select/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[37],exports.modules={NPaS:function(e,t,r){r.d(t,"a",function(){return d});var n=r("R7N9"),o=r("q9Yl"),i=r("hNFP"),a=r("2wjL"),s=r("lRMv"),c=getApp();function d(e,t){void 0===e&&(e={}),void 0===t&&(t={});var{desc:r,kdtId:d,extArgs:u}=e,{goodsId:p,chainBizType:l}=t,{redirectUrl:h,lon:g,lat:m}=t;u&&(h=a.a.add(h,u),wx.setStorageSync(i.d,u));var f=c.getKdtId();if(!g||!m)try{var v=wx.getStorageSync("_customer_latitude_cache");if(v){var S=v;"string"==typeof v&&(S=JSON.parse(v));var{lng:y,lat:b}=S;g=y,m=b}}catch(e){}Object(n.g)({kdtId:d,lat:m,lng:g}),Object(s.g)({redirectUrl:h,chainBizType:l,logTag:"shop_select"},d).then(()=>{c.getShopInfo().then(()=>{p?Object(n.d)({kdtId:d,goodsId:p}).then(e=>{var{alias:t}=e;h+=(-1!==h.indexOf("?")?"&":"?")+"alias="+t,Object(o.g)(f,d,h)}).catch(e=>{}):Object(o.g)(f,d,h)})}),c.storage.set("select-shop-info",{poi:r})}},PZpi:function(e,t,r){r.d(t,"b",function(){return o}),r.d(t,"a",function(){return i}),r.d(t,"c",function(){return a});r("Fcif");var n=getApp(),o=()=>n.request({path:"/wscshop/api/showcase-retail/getAddressList.json",method:"GET"}),i=function(e){return void 0===e&&(e=[]),n.request({path:"/retail/h5/miniprogram/shop/getShopConfigs",method:"POST",data:{keys:e}})},a=e=>n.request({path:"/retail/h5/trade/queryTradeConfig",method:"get",data:{key:e}})},"Q9Q+":function(e,t,r){var n=r("Fcif"),o=r("zZvV"),i=r("8B9M"),a=r("DXKY"),s=r("cQKx"),c=r("R7N9"),d=r("q9Yl");function u(){a.a.trigger("shop-select:redirect")}function p(e,t){void 0===t&&(t=!0);var r=Object(i.a)(),n=r.getKdtId();return r.getShopInfo().then(()=>Promise.resolve(r.updateKdtId(e,!1,{mark:"911"})).then(e=>{e&&(r.globalData.prevMultiShopKdtID=n),t&&u()}))}function l(){return new Promise((e,t)=>{Object(s.f)(t=>e(t),t)}).then(e=>{var{lng:t,lat:r}=e;return Object(s.d)({location:{latitude:r,longitude:t},poi_options:"policy=2",coord_type:3})}).then(e=>{var{result:t={}}=e,{lat:r,lng:n}=t.location||{},{city:o,district:i,nation:a,province:s,street:c,street_number:d}=t.address_component||{};return{lat:r,lng:n,city:o,district:i,country:a,province:s,street:c,streetNumber:d,township:(t.address_reference.town||{}).title,formattedAddress:(t.formatted_addresses||{}).recommend}})}var h=r("2wjL");function g(e){var t=e.isv_ext;if(!t){var r=decodeURIComponent(e.redirectUrl||"");t=h.a.getAll(r).isv_ext}return t}Object(n.a)({},o.a,{onLoad(e){var t=this.getYunSdk();this.__yunPage=t.page,Object.assign(this.__yunPage.data,function(e){return{isvExt:g(e)}}(e)),t.setPageProcess("selectSubShop",p),t.setPageProcess("redirect",u),t.setPageProcess("getStoreList",t=>function(e,t){void 0===e&&(e={}),e.lng&&(e.lon=e.lng);var r=Object(d.a)(Object(n.a)({},Object(d.d)({},t)));return Object(c.e)(Object(n.a)({},r,e,{page:e.page||1,isFilterClose:1}))}(t,e)),t.setPageProcess("getLocation",l)}})},R7N9:function(e,t,r){r.d(t,"e",function(){return d}),r.d(t,"b",function(){return u}),r.d(t,"d",function(){return p}),r.d(t,"a",function(){return l}),r.d(t,"f",function(){return h}),r.d(t,"c",function(){return g}),r.d(t,"g",function(){return m});var n=r("fZnw"),o=r("z24M"),i=r("q9Yl"),a=(r("hNFP"),getApp()),s=Object(n.a)(a.carmen);function c(e,t){var{lon:r,lat:n,keyword:s,umpAlias:c,umpType:d,page:u,pageSize:p=20,kdt_id:l,mode:h,from:g,isNewEnterShop:m,appendShopMetaInfo:f,isFilterClose:v,countryName:S,provinceName:y,cityName:b,countyName:O,ignoreStoreLimit:I,enterShopOptionsJsonString:L,bizListJson:k,deliveryMethod:N,shopOperationStatusList:j,sceneId:w,chainBizType:_}=e,z={mode:h,page:u,pageSize:p,hqKdtId:Object(o.a)("kdtId")||a.getHQKdtId(),kdt_id:l,storeName:s,from:g,isNewEnterShop:m,isFilterClose:v,countryName:S,provinceName:y,cityName:b,countyName:O,ignoreStoreLimit:I,enterShopOptionsJsonString:L,bizListJson:k,deliveryMethod:N,shopOperationStatusList:j,sceneId:w,chainBizType:_};return n&&r&&(z.lon=r,z.lat=n),c&&d&&(z.umpAlias=c,z.umpType=d),f&&(z.appendShopMetaInfo=1),a.request({path:t,data:Object(i.c)(z)})}function d(e){void 0===e&&(e={});return c(e,"wscump/multistore/store/list.json")}function u(e){void 0===e&&(e={});return c(e,"/wscump/multistore/store/shop-list.json")}function p(e){var{goodsId:t,kdtId:r}=e,n={goods_id:t,parent_kdt_id:a.getHQKdtId(),sub_kdt_id:r};return s({method:"GET",api:"youzan.retail.ump.common.subgoods/1.0.0/get",data:n})}function l(e){return a.request({origin:"cashier",path:"/pay/wsctrade/order/buy/cross-store-re-cache-order-creation.json",method:"POST",data:e})}function h(e){return a.request({path:"/wsctrade/order/get-switchable-shopList.json",method:"POST",data:e})}function g(){return a.request({path:"/retail/h5/miniprogram/getEnterShopPolicy.json",data:{rootKdtId:a.getHQKdtId()}}).catch(()=>({lbsEnable:!1}))}function m(e){return a.request({data:e,path:"/wscump/customer/reportGeoInfo.json"})}},Tyis:function(e,t){e.exports={design:[{type:"shop-select-block"}]}},X8gx:function(e,t,r){r.d(t,"a",function(){return i}),r.d(t,"b",function(){return s});var n=r("Fcif"),o=getApp(),i=e=>{var{kdtIdList:t,lon:r,lat:n}=e;return o.request({path:"/retail/h5/miniprogram/order/getBatchShopWaitingTime",method:"POST",data:{kdtIdList:t,lon:r,lat:n}})},a=0,s=e=>o.request({path:"/retail/h5/miniprogram/queryWareHouse.json",data:e}).then(e=>(a=0,e)).catch(()=>0===a?(a+=1,s(Object(n.a)({},e,{emitLBS:0}))):{})},hNFP:function(e,t,r){r.d(t,"e",function(){return n}),r.d(t,"c",function(){return o}),r.d(t,"b",function(){return i}),r.d(t,"a",function(){return a}),r.d(t,"d",function(){return s});var n={LocalRetail:4},o={Normal:"1",LocalRetail:"2"},i={Local:1,SelfFetch:2},a={KEYWORD:"keyword",LOCATION:"location"},s="ExtraArgsFromShopSelectToOriginalPage"},q9Yl:function(e,t,r){r.d(t,"g",function(){return p}),r.d(t,"e",function(){return l}),r.d(t,"f",function(){return m}),r.d(t,"d",function(){return f}),r.d(t,"c",function(){return v}),r.d(t,"a",function(){return S}),r.d(t,"b",function(){return y});var n=r("Fcif"),o=r("2wjL"),i=r("rDSc"),a=r("f9/1"),s=r("hNFP"),c=r("u8kV"),d=r("lRMv"),u=getApp();function p(e,t,r){if(Object(a.setIsReLaunch)(!1),r=o.a.add(r,{subKdtId:t}),r=o.a.remove(r,"shopAutoEnter"),e!==t){var n=function(e){var t=e||"/packages/home/dashboard/index";if(function(e){return /pages\/common\/blank-page/.test(e)}(t)){var r=o.a.getAll(t),{weappSharePath:n}=r;if(n){n=decodeURIComponent(n);var a=o.a.getAll(n),s=Object(i.a)(a,"kdt_id"),[c]=n.split("?");c=o.a.add(c,s),t="/pages/common/blank-page/index?weappSharePath="+encodeURIComponent(c)}}return t}(r);wx.reLaunch({url:n})}else wx.reLaunch({url:r||"/packages/home/dashboard/index"})}function l(e){return e.items.map(t=>{var{storeName:r,storeKdtId:n,distance:o,storeAddress:i,lat:a,lon:s,shopMetaInfo:c}=t,{offlineShopOpen:d,onlineShopOpen:u}=c||{};return{name:r,kdtId:+n,isCurrent:n===e.lastVisitedKdtId,distance:o&&o/1e3,desc:i,lat:a,lon:s,offlineShopOpen:d,onlineShopOpen:u,rawItem:t}})}function h(e,t,r){[e[t],e[r]]=[e[r],e[t]]}class g{constructor(e){if(void 0===e&&(e=[]),!Array.isArray(e))throw new Error("array required!");this.heap=[],e.forEach(this.push.bind(this))}get length(){return this.heap.length}_check(e,t){var r=+!!e.isOpen;if(r^+!!t.isOpen)return r;var n=+!!e.isSupportDelivery;return n^+!!t.isSupportDelivery?n:e.distance<t.distance}push(e){var{heap:t}=this;t.push(e);for(var r=t.length-1;r;){var n=~~((r-1)/2);if(!this._check(t[r],t[n]))break;h(t,r,n),r=n}}pop(){var{heap:e}=this;if(0!==e.length){h(e,0,e.length-1);for(var t=e.pop(),r=0,n=2*r+1;n<e.length;){var o=2*r+2;if(o<e.length&&this._check(e[o],e[n])&&(n=o),this._check(e[r],e[n]))break;h(e,r,n),n=2*(r=n)+1}return t}}}function m(e,t){for(var{deliveryMethod:r=100,lastVisitedKdtId:o}=t||{},i=e.map(e=>{var{rawItem:t,kdtId:i}=e,{onlineBusinessHours:a={},supportDelivery:c=!0,localDelivery:d=!1,customerServiceAreaCode:u="",customerServicePhoneNumber:p="",address:{lat:l,lng:h},selfFetch:g}=t;if(l&&h){var{lng:m,lat:f}=function(e,t){var r=3e3*Math.PI/180,n=e-.0065,o=t-.006,i=Math.sqrt(n*n+o*o)-2e-5*Math.sin(o*r),a=Math.atan2(o,n)-3e-6*Math.cos(n*r);return{lng:e=i*Math.cos(a),lat:t=i*Math.sin(a)}}(h,l);e.rawItem.address.gcjLat=f,e.rawItem.address.gcjLng=m}var{summary:v="",currentBusinessStatus:S={}}=a,{isOpen:y=!0}=S,b=+r===s.b.SelfFetch||c;return Object(n.a)({},e,{isSupportSelfFetch:g,isSupportDelivery:b,localDelivery:d,summary:v,isOpen:y,disableClick:!y,isCurrent:i===o,customerServiceAreaCode:u,customerServicePhoneNumber:p})}),a=new g(i),c=[];a.length;)c.push(a.pop());return c}function f(e,t){void 0===e&&(e={});var{dbKey:r="",alias:o="",umpAlias:i="",umpType:a="",redirectUrl:c,goodId:p="",dbid:l,from:h="",kdt_id:g=+u.getKdtId(),ignoreStoreLimit:m="",enterShopOptionsJsonString:f="",isRedirectDisable:v="",isHideLocation:S,bizIndex:b,bizListJson:O=""}=t,I=u.db.get(l),L=Object(n.a)({},e,{dbKey:r,goodsId:p,from:h,kdt_id:g,umpAlias:i,umpType:a,ignoreStoreLimit:m,enterShopOptionsJsonString:f,isRedirectDisable:v,isHideLocation:S,bizIndex:b,bizListJson:O});if("location"===r&&I&&Object.assign(L,{lon:I.lng,lat:I.lat,currentLocation:I.name||I.poi||I.currentLocation}),"alias"===r&&(L.alias=o),"coupon"===a)L.umpAlias=o||i;else if(+e.sceneId==+s.c.LocalRetail&&e.chainBizType===d.a.RETAIL_SHELF&&e.isRetailLBSSettingOpen){var{deliveryMethod:k=100}=y()||{};L.deliveryMethod=k,L.bizListJson=function(e){var t=[];try{e&&(t=JSON.parse(decodeURIComponent(e))||[])}catch(e){}return t.push({bizType:s.e.LocalRetail,bizAlias:{filterStoreNotSupportDelivery:!1}}),encodeURIComponent(JSON.stringify(t))}(L.bizListJson),L.ignoreStoreLimit="0"}return L.redirectUrl=c?decodeURIComponent(c):"",L}function v(e){return Object.keys(e).reduce((t,r)=>(e[r]&&(t[r]=e[r]),t),{})}function S(e){var{dbKey:t,keyword:r,lat:n,lon:o,alias:i,umpAlias:a,umpType:c,pageSize:d,kdt_id:u,from:p,isNewEnterShop:l,isFilterClose:h,countryName:g,provinceName:m,cityName:f,countyName:S,ignoreStoreLimit:y,enterShopOptionsJsonString:b,bizIndex:O,bizListJson:I,deliveryMethod:L,shopOperationStatusList:k,ignoreRetailScene:N,sceneId:j,chainBizType:w}=e,_={from:p,pageSize:d,kdt_id:u,isNewEnterShop:l,isFilterClose:h,countryName:g,provinceName:m,cityName:f,countyName:S,deliveryMethod:L,ignoreStoreLimit:y,enterShopOptionsJsonString:b,bizIndex:O,bizListJson:I,shopOperationStatusList:k,sceneId:j,chainBizType:w};switch(t){case"keyword":_.keyword=r,j===s.c.LocalRetail&&(_.lon=o,_.lat=n);break;case"location":_.lon=o,_.lat=n;break;default:_.keyword="";}return i&&(_.umpAlias=i,_.umpType="coupon"),a&&c&&(_.umpAlias=a,_.umpType=c),N&&(delete _.bizListJson,delete _.deliveryMethod),v(_)}function y(){var{options:e={}}=Object(c.d)(this),{extOptJson:t}=e;try{return JSON.parse(decodeURIComponent(t))||{}}catch(e){return{}}}}}; 
 			}); 
		__wxRoute = 'packages/shop-select/@vant/weapp/dist/action-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/@vant/weapp/dist/action-sheet/index.js';	define("packages/shop-select/@vant/weapp/dist/action-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("42i3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"42i3":function(e,t,o){o.r(t);var s=o("py6f"),i=o("TzfB");Object(s.a)({classes:["list-class"],mixins:[i.a],props:{show:Boolean,title:String,cancelText:String,description:String,round:{type:Boolean,value:!0},zIndex:{type:Number,value:100},actions:{type:Array,value:[]},overlay:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},closeOnClickAction:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0}},methods:{onSelect(e){var{index:t}=e.currentTarget.dataset,{actions:o,closeOnClickAction:s,canIUseGetUserProfile:i}=this.data,l=o[t];l&&(this.$emit("select",l),s&&this.onClose(),"getUserInfo"===l.openType&&i&&wx.getUserProfile({desc:l.getUserProfileDesc||"  ",complete:e=>{this.$emit("getuserinfo",e)}}))},onCancel(){this.$emit("cancel")},onClose(){this.$emit("close")},onClickOverlay(){this.$emit("click-overlay"),this.onClose()}}})}})); 
 			}); 	require("packages/shop-select/@vant/weapp/dist/action-sheet/index.js");
 		__wxRoute = 'packages/shop-select/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/@vant/weapp/dist/button/index.js';	define("packages/shop-select/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/shop-select/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/shop-select/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/@vant/weapp/dist/cell/index.js';	define("packages/shop-select/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/shop-select/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/shop-select/@vant/weapp/dist/radio/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/@vant/weapp/dist/radio/index.js';	define("packages/shop-select/@vant/weapp/dist/radio/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0bi1",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"0bi1":function(e,a,t){t.r(a);var i=t("ECkf"),l=t("py6f"),s=t("NeL/");Object(l.a)({field:!0,relation:Object(s.b)("radio-group",function(){this.updateFromParent()}),classes:["icon-class","label-class"],props:{name:null,value:null,disabled:Boolean,useIconSlot:Boolean,checkedColor:String,labelPosition:{type:String,value:"right"},labelDisabled:Boolean,shape:{type:String,value:"round"},iconSize:{type:null,value:20}},data:{direction:"",parentDisabled:!1},methods:{updateFromParent(){if(this.parent){var{value:e,disabled:a,direction:t}=this.parent.data;this.setData({value:e,direction:t,parentDisabled:a})}},emitChange(e){var a=this.parent||this;a.$emit("input",e),a.$emit("change",e),Object(i.d)()&&a.setData({value:e})},onChange(){this.data.disabled||this.data.parentDisabled||this.emitChange(this.data.name)},onClickLabel(){var{disabled:e,parentDisabled:a,labelDisabled:t,name:i}=this.data;e||a||t||this.emitChange(i)}}})}})); 
 			}); 	require("packages/shop-select/@vant/weapp/dist/radio/index.js");
 		__wxRoute = 'packages/shop-select/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/@vant/weapp/dist/tag/index.js';	define("packages/shop-select/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/shop-select/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/components/global-loading/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/components/global-loading/index.js';	define("packages/shop-select/chain-store/components/global-loading/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("7JNE",{"7JNE":function(o,a){var t=getApp();Component({data:{logo:""},async attached(){var{logo:o}=t.getShopInfoSync();if(o)this.setData({logo:o});else{var{logo:a}=await t.getShopInfo();this.setData({logo:a})}}})}}); 
 			}); 	require("packages/shop-select/chain-store/components/global-loading/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/components/has-offline-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/components/has-offline-list/index.js';	define("packages/shop-select/chain-store/components/has-offline-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nqrZ",Object.assign({},require("~/v.js").modules,{nqrZ:function(e,i,t){t.r(i);var s=t("2wjL");Component({properties:{useCancel:Boolean,lon:Number,lat:Number,umpAlias:String,umpType:String,isRedirectDisable:String,onlineList:{type:Array,default:[]},offlineList:{type:Array,default:[]},searchList:{type:Array,default:[]},onlineTotal:{type:Number,observer(e){this.setData({onlineTitle:"共"+e+"家网店",onlineShowAll:e>3,isShowOnline:e>0})}},offlineTotal:{type:Number,observer(e){this.setData({offlineTitle:"共"+e+"家门店",offlineShowAll:e>3,isShowOffline:e>0})}},hiddenListTitle:{type:Boolean,value:!1},hiddenShopList:{type:Boolean,value:!1},blankContent:String},data:{isFocus:!1},ready(){var{onlineTotal:e,offlineTotal:i}=this.data;this.setData({onlineTitle:"共"+e+"家网店",offlineTitle:"共"+i+"家门店",offlineShowAll:i>3,onlineShowAll:e>3})},methods:{searchFocus(){this.setData({useCancel:!0,hiddenListTitle:!0,isFocus:!0});var{isFocus:e}=this.data;this.triggerEvent("focus",{isFocus:e})},handleChooseItem(e){var{detail:i}=e,{shop:t}=i;this.triggerEvent("select",{detailValue:t})},handleInput(e){var{detail:i}=e,{value:t}=i;this.setData({hiddenListTitle:!0,hiddenShopList:!1}),t?this.triggerEvent("change",{detailValue:t}):this.setData({hiddenShopList:!0,searchList:[],hiddenListTitle:!0})},handleCancel(){this.setData({useCancel:!1,hiddenShopList:!1,hiddenListTitle:!1,isFocus:!1});var{isFocus:e}=this.data;this.triggerEvent("focus",{isFocus:e})},handleGoShopList(e){var{detail:{isOffline:i}}=e,{lon:t,lat:a,umpAlias:l,umpType:n="coupon",isRedirectDisable:o}=this.data||{},r=s.a.add("/packages/shop/chain-store/storeall/index",{lon:t,lat:a,umpAlias:l,umpType:n,isOffline:i?1:0,isRedirectDisable:o});wx.redirectTo({url:r})}}})}})); 
 			}); 	require("packages/shop-select/chain-store/components/has-offline-list/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/components/location/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/components/location/index.js';	define("packages/shop-select/chain-store/components/location/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("9/0Y",{"9/0Y":function(e,t){Component({properties:{currentLocation:String,dbKey:String,redirectUrl:{type:String,value:"",observer(e){this.setData({encodeRedirectUrl:e?encodeURIComponent(e):""})}},alias:String,goodsId:String,copy:{type:String,value:"重新定位",observer(e){this.setData({disabled:!!e&&"重新定位"!==e})}},isMapHidden:Boolean,keyword:String,placeholder:String,useCancel:Boolean,isFocus:Boolean,retailMode:Number,onlyShowSearch:Boolean},methods:{reSetLocation(){this.data.disabled||this.triggerEvent("reSetLocation")},toggleMapShow(e){this.triggerEvent("toggleMapShow",e.target)},handleSearchFocus(){this.triggerEvent("handleSearchFocus",!0)},handleInput(e){this.triggerEvent("handleInput",e.detail)},handleCancel(){this.triggerEvent("handleCancel",!1)},goToEditAddress(){var{dbKey:e,encodeRedirectUrl:t,alias:r,goodsId:a}=this.data;wx.navigateTo({url:"/packages/shop/chain-store/editaddress/index?dbKey="+e+"&redirectUrl="+t+"&alias="+r+"&goodsId="+a})}}})}}); 
 			}); 	require("packages/shop-select/chain-store/components/location/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/components/navigator-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/components/navigator-bar/index.js';	define("packages/shop-select/chain-store/components/navigator-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("TdLt",{TdLt:function(a,o){Component({properties:{title:{type:String,value:"",observer:"changeTitle"},loading:{type:Boolean,value:!1,observer:"changeLoading"},frontColor:{type:String,observer:"changeBarColor",value:"#ffffff"},backgroundColor:{type:String,observer:"changeBarColor"},animation:{type:Object,observer:"changeBarColor"}},methods:{changeTitle(a){wx.setNavigationBarTitle({title:a})},changeLoading(a){a?wx.showNavigationBarLoading():wx.hideNavigationBarLoading()},changeBarColor(){if(!this.animating){this.animating=!0;var a=this.data.frontColor,o="white"===a?"#ffffff":"black"===a?"#000000":a;wx.setNavigationBarColor({frontColor:o,backgroundColor:this.data.backgroundColor,animation:this.data.animation,success:()=>{setTimeout(()=>{this.animating=!1},this.data.animation.duration)}})}}}})}}); 
 			}); 	require("packages/shop-select/chain-store/components/navigator-bar/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/components/search-shop-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/components/search-shop-list/index.js';	define("packages/shop-select/chain-store/components/search-shop-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9oN8",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"9oN8":function(e,t,o){o.r(t);var a=o("6i0Q"),r=o("hNFP"),i=o("9ZMt"),l=o("lRMv"),s=o("YeA1");Component({properties:{lon:Number,lat:Number,shopLists:Array,title:String,hiddenListTitle:{type:Boolean,value:!1},hiddenShopList:{type:Boolean,value:!1},redirectUrl:{type:String},normalTitle:String,focusTitle:String,blankContent:String,noMore:Boolean,isOffline:Boolean,bizType:{type:Number|String,observer(e){this.setData({isLocalRetailCustom:+e==+r.e.LocalRetail})}},lastVisitedKdtId:Number,LBSOpen:Boolean,isMapHidden:Boolean,retailMode:Number},data:{isFocus:!1,themeColor:"#ee0a24",themeBgColor:""},async ready(){var[e,t]=await Promise.all([a.a.getThemeColor("general"),a.a.getThemeColor("vice-bg")]);this.setData({themeColor:e,themeBgColor:t})},attached(){Object(l.j)("needCheckProtocolAuth").then(e=>{e&&!0===i.default.getGlobal("PROTOCOL_DENIED")&&this.setData({showProtocolMask:!0})})},methods:{onHiddenMap(){this.triggerEvent("onHiddenMap")},handleChooseItem(e){var{detail:t}=e,{shop:o}=t;this.triggerEvent("select",{detailValue:o})},handlerChangeAddress(e){var{detail:t}=e;this.triggerEvent("changeAddress",t)},backHome(){var{dmc:e}=Object(s.a)();e.switchTab("Home").catch(()=>{e.navigate("Home")})}}})}})); 
 			}); 	require("packages/shop-select/chain-store/components/search-shop-list/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/components/shop-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/components/shop-list/index.js';	define("packages/shop-select/chain-store/components/shop-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5E3f",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5E3f":function(e,i,n){n.r(i);var o=n("rqVN"),t=n("u8kV");Object(o.b)({properties:{hidden:{type:Boolean,value:!1},hiddenTitle:{type:Boolean,value:!1},isOnline:Boolean,isOffline:Boolean,isShowAll:Boolean,disableLink:Boolean,title:String,blankContent:String,umpType:String,shopLists:Array,noMore:{type:Boolean,value:!1}},ready(){var{options:e={}}=Object(t.d)(this);this.setYZData({disableLink:!!e.isRedirectDisable})},methods:{goAllStore(){var{isOnline:e,isOffline:i}=this.data;this.triggerEvent("go-list",{isOnline:e,isOffline:i})},handleChooseShop(e){var{currentTarget:i}=e,{disableLink:n,isOffline:o,umpType:t}=this.data,{dataset:s={}}=i,{shop:r={}}=s,{offlineShopOpen:a,onlineShopOpen:l}=r,h=o||a&&!l;"coupon"===t&&h?wx.showToast({title:"请前往该门店使用",icon:"none",duration:3e3}):h||n||this.triggerEvent("choose",{shop:r})}}})}})); 
 			}); 	require("packages/shop-select/chain-store/components/shop-list/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/retail/phone-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/retail/phone-popup/index.js';	define("packages/shop-select/chain-store/retail/phone-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("bT+p",{"bT+p":function(e,r){Component({properties:{show:{type:Boolean,value:!1},customerServicePhoneNumber:String,customerServiceAreaCode:String},data:{actions:[{name:"呼叫"}]},methods:{onSelect(){var{customerServicePhoneNumber:e,customerServiceAreaCode:r}=this.properties;e&&wx.makePhoneCall({phoneNumber:r+e})},onClose(){this.triggerEvent("onClosePopup")}}})}}); 
 			}); 	require("packages/shop-select/chain-store/retail/phone-popup/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/retail/shop-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/retail/shop-item/index.js';	define("packages/shop-select/chain-store/retail/shop-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("E6G+",{"E6G+":function(e,t){Component({properties:{shop:Object,isFocus:{type:Boolean,value:!1},currentKdtId:Number,isMapOpen:Boolean,themeColor:String,showDeliveryTag:Boolean,chainBizType:String},data:{},methods:{onSelectShop(){this.triggerEvent("selectShop",this.properties.shop)},onJumpMap(){this.triggerEvent("jumpMap",this.properties.shop)},onContact(){this.triggerEvent("contact",this.properties.shop)}}})}}); 
 			}); 	require("packages/shop-select/chain-store/retail/shop-item/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/retail/shop-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/retail/shop-list/index.js';	define("packages/shop-select/chain-store/retail/shop-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XbBL",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{XbBL:function(e,t,i){i.r(t);var a=i("Fcif"),s=i("+I+c"),r=i("rqVN"),o=i("q9Yl"),d=i("8B9M"),n=i("lOyf"),l=i("X8gx"),h=i("lRMv"),c=i("SVbq"),p=["kdtId"],m=["warehouseId","startFee","isSupportLocalDelivery"],u=Object(d.a)();Object(r.b)({properties:{lon:Number,lat:Number,hidden:{type:Boolean,value:!1},title:String,blankContent:String,themeColor:String,themeBgColor:String,shopLists:{type:Array,value:[],observer(e){void 0===e&&(e=[]),this.getShopList(e)}},noMore:{type:Boolean,value:!1},isFocus:{type:Boolean,value:!1},mode:Number,lastVisitedKdtId:Number,useCancel:{type:Boolean,value:!1},LBSOpen:Boolean,isMapHidden:Boolean},data:{mapLat:"",mapLon:"",mapMarkers:[],currentKdtId:"",isMapOpen:!1,showTwiceConfirmDialog:!1,twiceConfirmType:"",twiceConfirmText:"",warehouseName:"",localRetailShopList:[],isIphoneX:Object(n.a)(),chainBizType:h.a.COMMON,showDeliveryTag:!1},created(){this.getConfig()},async ready(){var{address:e=null,chainBizType:t=h.a.COMMON}=Object(o.b)();this._address=e;var i={currentKdtId:+u.getKdtId(),chainBizType:t,showDeliveryTag:t===h.a.RETAIL_SHELF};e&&(i.address=e),this.setYZData(i),this.setMap()},methods:{onHiddenMap(){this.triggerEvent("onHiddenMap")},setMap(){this.setData({isMapOpen:!0},()=>{this.createSelectorQuery().in(this).select("#map").fields({context:!0}).exec(e=>{var t;this.mapContext=null==(t=e[0])?void 0:t.context})})},getConfig(){Object(c.p)().then(e=>{var{chainBizType:t}=Object(o.b)(),{visitSecondConfirm:i}=e;this.isNeedTwiceConfirm=t===h.a.RETAIL_SHELF&&1==+i})},async getShopList(e){var t,{localRetailShopList:i=[],shopWaitingTimeMap:a}=this.data,{lastVisitedKdtId:s}=this.properties;e.length===i.length&&e.every((e,t)=>e.kdtId===i[t].kdtId)||this.setYZData({localRetailShopList:this.setShopWaitingTime(Object(o.f)(e,{deliveryMethod:null==(t=Object(o.b)())?void 0:t.deliveryMethod,lastVisitedKdtId:s}),a)},()=>{this.initMap(),setTimeout(()=>{this.getBatchShopWaitingTime(e)},50)})},getBatchShopWaitingTime(e){var{lat:t,lon:i}=this.properties;isNaN(t)||isNaN(i)||Object(l.a)({kdtIdList:e.map(e=>e.kdtId),lon:i,lat:t}).then(e=>{var t=e.reduce((e,t)=>{var{kdtId:i}=t,a=Object(s.a)(t,p);return e[i]=a,e},{}),{localRetailShopList:i}=this.data;this.setYZData({localRetailShopList:this.setShopWaitingTime(i,t),shopWaitingTimeMap:t})})},setShopWaitingTime:(e,t)=>t?e.map(e=>{var{needDisplay:i=!1,goodsNum:s,maxGoodsNum:r,orderNum:o}=t[e.kdtId]||{};return i?Object(a.a)({},e,{showWaitingTime:i,waitingTime:{percent:(s/r*100).toFixed(2),goodsNum:s,orderNum:o}}):e}):e,async initMap(){if(!this.hasMapInit){this.hasMapInit=!0;var e=+u.getKdtId(),{shopLists:t}=this.properties;if(e&&(null==t?void 0:t.length)>0){var{lat:i,lon:a,markers:s}=t.reduce((t,i)=>{var{rawItem:a}=i,{address:{gcjLat:s,gcjLng:r}={},kdtId:o,shopName:d}=a;return o===e&&(t.lat=s,t.lon=r),t.markers.push({id:+o,latitude:+s,longitude:+r,title:d,width:50,height:50,customCallout:{anchorY:5,anchorX:-2,display:o===e?"ALWAYS":"BYCLICK"},zIndex:10,iconPath:"https://b.yzcdn.cn/public_files/2021/08/02/point3.png"}),t},{lat:"",lon:"",markers:[]});this.setYZData({mapLat:i,mapLon:a,mapMarkers:s})}}},onClickMarker(e){var{detail:{markerId:t}}=e,{rawItem:{address:{gcjLat:i,gcjLng:a}={}}={}}=this.properties.shopLists.find(e=>e.kdtId===t);this.mapContext.moveToLocation({longitude:+a,latitude:+i}).catch(()=>{});var{mapMarkers:s=[]}=this.data;this.setData({mapMarkers:s.map(e=>(e.id===t&&(e.zIndex=10,e.customCallout.display="ALWAYS"),e))})},onClickMapCallout(e){var{detail:{markerId:t}}=e,i=this.properties.shopLists.find(e=>e.kdtId===t);this.isNeedTwiceConfirm&&(this.setData({currentKdtId:i.kdtId}),this.onTwiceConfirm(i))},async onTwiceConfirm(e,t){if(void 0===t&&(t="selfFetch"),this._shop=e,"delivery"===t){if(this.properties.LBSOpen){var{isSupportDelivery:i,warehouseName:a}=this._address;if(!i||!a)return void this.onTriggerSelect();this.setYZData({showTwiceConfirmDialog:!0,twiceConfirmType:"DELIVERY",twiceConfirmText:"此收货地址将匹配外送门店",warehouseName:a})}else this.setYZData({showTwiceConfirmDialog:!0,twiceConfirmType:"DELIVERY",twiceConfirmText:"此收货地址将匹配外送门店",warehouseName:e.name||e.shopName});}else{var{distance:s}=e;this.setYZData({showTwiceConfirmDialog:!0,twiceConfirmType:"SELF_TAKE",twiceConfirmText:(s>1?"你所在位置距离当前门店"+s+"km，":"")+"确认在该门店下单？"})}},async onSelectShop(e){var{detail:t}=e,{disableClick:i}=t;if(!i)if(this._shop=t,await this.addWarehouseForAddress(),this.isNeedTwiceConfirm){var a={currentKdtId:t.kdtId};if(this.mapContext){var{kdtId:s,rawItem:{address:{gcjLat:r,gcjLng:o}={}}={}}=t;this.mapContext.moveToLocation({longitude:+o,latitude:+r}).catch(()=>{});var{mapMarkers:d=[]}=this.data;a.mapMarkers=d.map(e=>(e.customCallout.display=e.id===s?"ALWAYS":"BYCLICK",e))}this.setData(a),null===this._address?this.onTwiceConfirm(t):this.onTwiceConfirm(t,"delivery")}else this.onTriggerSelect()},onSelectAddress(e){var{detail:t}=e;this._address=t;var{lat:i,lon:a}=t;this.triggerEvent("changeAddress",{lon:a,lat:i})},async onSelectShopForAddress(e){var{detail:t}=e,{disableClick:i}=t;i||(this._shop=t,await this.addWarehouseForAddress(),this.isNeedTwiceConfirm?this.onTwiceConfirm(this._shop,"delivery"):this.onTriggerSelect())},async addWarehouseForAddress(){if(this._address){var e,{lat:t,lon:i,tel:r,userName:o,addressDetail:d}=this._address,n=(await Object(l.b)({kdtId:this._shop.kdtId,lat:t,lon:i,phone:r,name:o,addressStr:d,emitLBS:this.properties.LBSOpen?1:0}))||{},{warehouseId:h,startFee:c,isSupportLocalDelivery:p}=n,u=Object(s.a)(n,m);e=h?Object(a.a)({},u,{available:!0,isSupportDelivery:p,warehouseId:h,startPrice:p?c:0}):{available:!1,isSupportDelivery:!1,reason:"warehouse error",startPrice:0},this._address=Object(a.a)({},this._address,e)}},onTriggerSelect(){var e=this._shop,t=this._address;if(t&&"userLocation"!==t.type){var{isOnlineOpen:i}=e,s=Object(a.a)({},t,{isOpen:i}),r=u.db.set(s);e.extArgs={dbid:r,mode:1}}this.triggerEvent("choose",{shop:e})},onCloseTwiceConfirmDialog(){u.logger&&u.logger.log({et:"click",ei:"click_cancel",en:"点击取消",pt:"chainstoreselect"}),this.setYZData({showTwiceConfirmDialog:!1})}}})}})); 
 			}); 	require("packages/shop-select/chain-store/retail/shop-list/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/retail/user-address-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/retail/user-address-list/index.js';	define("packages/shop-select/chain-store/retail/user-address-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zzJT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{zzJT:function(e,s,t){t.r(s);var r=t("PKOW"),i=t("PZpi"),d=getApp();Component({properties:{themeColor:{type:String,default:"#ee0a24"},themeBgColor:String},data:{userAddressList:[],selectedId:null,houseNumberRequired:!1},pageLifetimes:{show(){this.getUserAddressList()}},attached(){this.getUserAddressList(),Object(i.a)(["house_number_required"]).then(e=>{var{house_number_required:s}=e,t={};+s&&(t.houseNumberRequired=!0),this.setData(t)}),Object(i.c)("local_delivery_position").then(e=>{this._forcePoiSelect="1"===e.config})},methods:{getUserAddressList(){var e=this;if(!this._requestProcessing)return this._requestProcessing=!0,Object(i.b)().then(function(s){void 0===s&&(s=[]),e.setData({userAddressList:s}),e._requestProcessing=!1})},onSelect(e){var{currentTarget:{dataset:{address:s}}}=e;this.data.selectedId!==s.id&&(this.setData({selectedId:s.id}),this.triggerEvent("selectAddress",s))},onAdd(){var{houseNumberRequired:e,userAddressList:s}=this.data,t=d.db.set({list:s,id:null,forcePoiSelect:this._forcePoiSelect,delta:1});Object(r.f)({url:"/packages/order-native/address-edit/index?dbid="+t+"&isShowRetailDeliveryAddress=true&houseNumberRequired="+e,pageType:r.b.ADDRESS_EDIT})}}})}})); 
 			}); 	require("packages/shop-select/chain-store/retail/user-address-list/index.js");
 		__wxRoute = 'packages/shop-select/components/showcase/captain-components/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/components/showcase/captain-components/search/index.js';	define("packages/shop-select/components/showcase/captain-components/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("TsDn",{TsDn:function(e,t){Component({externalClasses:["search-class","input-class","cancel-class"],properties:{show:{type:Array,value:["icon","cancel"]},cancelText:{type:String,value:"取消"},keyword:{type:String,value:""},pickerWidth:{type:Number,value:55},searchClass:String,placeholder:{type:String,value:"请输入查询关键字",observer(e){var t=0,a=/^[A-Za-z1-9]$/;e.split("").forEach(e=>{t+=a.test(e)?10.5:15}),this.setData({placeholderText:e,inputWidth:t+"px"})}},range:{type:Array,value:[]},rangeIndex:{type:Number,value:0},useCancel:{type:Boolean},onlySearch:{type:Boolean,value:!1},alignLeft:{type:Boolean,value:!1},searchStyle:String,cancelStyle:String,inputStyle:{type:String,value:"height:36px;"},innerInputStyle:String,focus:{type:Boolean,value:!1},disabled:{type:Boolean,value:!1},textColor:{type:String,value:"#969799"},adjustPosition:{type:Boolean,value:!0},searchIconStyle:String,showScan:Boolean},data:{inputWidth:"auto",placeholderText:""},attached(){this.data.useCancel||this.data.range.length||this.setData({onlySearch:!0}),setTimeout(()=>{this.setData({placeholderText:this.data.placeholder})},0)},methods:{pickerChange(e){var{value:t}=e.detail;this.triggerEvent("pickerchange",{value:t,text:this.data.range[t]})},search(e){this.triggerEvent("search",{value:e.detail.value})},inputChange(e){this._inputvalue=e.detail.value,this.triggerEvent("change",{value:e.detail.value})},cancelSearch(){this.triggerEvent("cancel"),this.setData({keyword:""})},focus(){this.data.onlySearch&&this.setData({onlySearch:!1}),this.triggerEvent("focus")},blur(){this.data.useCancel||this.data.range.length||this._inputvalue||this.setData({onlySearch:!0}),this.triggerEvent("blur")},clearInput(){this.setData({focus:!0}),this.triggerEvent("change",{value:""})}}})}}); 
 			}); 	require("packages/shop-select/components/showcase/captain-components/search/index.js");
 		__wxRoute = 'packages/shop-select/components/showcase/select-address/components/address-panel/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/components/showcase/select-address/components/address-panel/index.js';	define("packages/shop-select/components/showcase/select-address/components/address-panel/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("we3w",{we3w:function(e,d){Component({properties:{addresses:{type:Array,value:[]},isSelectedId:Number,themeMainColor:String},methods:{clickNewAddress(){this.triggerEvent("clickNewAddress")},handleEditAddress(e){var{detail:d}=e;this.triggerEvent("handleEditAddress",d)},handleSelectAddress(e){var{detail:d}=e;this.data.isSelectedId!=d.id&&this.triggerEvent("handleSelectAddress",d)}}})}}); 
 			}); 	require("packages/shop-select/components/showcase/select-address/components/address-panel/index.js");
 		__wxRoute = 'packages/shop-select/components/showcase/select-address/components/address-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/components/showcase/select-address/components/address-popup/index.js';	define("packages/shop-select/components/showcase/select-address/components/address-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("Ll4e",{Ll4e:function(e,o){Component({properties:{show:{type:Boolean,value:!1},title:{type:String,value:"选择收货地址"}},methods:{closePopup(){this.triggerEvent("closePopup")}}})}}); 
 			}); 	require("packages/shop-select/components/showcase/select-address/components/address-popup/index.js");
 		__wxRoute = 'packages/shop-select/components/showcase/select-address/components/item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/components/showcase/select-address/components/item/index.js';	define("packages/shop-select/components/showcase/select-address/components/item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fxdR",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{fxdR:function(e,t,i){i.r(t);var r=i("rqVN");Object(r.a)({properties:{show:Boolean,item:Object,value:null,switchable:Boolean,inactive:Boolean},methods:{onEdit(){this.triggerEvent("edit",this.data.item)},onSelect(){this.triggerEvent("select",this.data.item)},noop(){}}})}})); 
 			}); 	require("packages/shop-select/components/showcase/select-address/components/item/index.js");
 		__wxRoute = 'packages/shop-select/components/showcase/select-address/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/components/showcase/select-address/index.js';	define("packages/shop-select/components/showcase/select-address/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AYKf",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{AYKf:function(e,s,d){d.r(s);var t=getApp(),r=d("h4Sw"),a=d("hHpg"),i=d("BKUC"),h=d("DXKY"),l=getApp();Component({properties:{addressId:{type:String,observer(e){e&&this.initUserAddress().then(s=>{var d=s.find(s=>+s.id==+e);d&&(d.firstLoad=!0,this.handleSelectAddress({detail:d}))})}},themeColor:String},data:{addresses:[],showAddress:!1,themeMainColor:"#f44",isSelectedAddressId:"",currentAddress:{}},attached(){this.initUserAddress(),l.on(r.a.eventKey.addressDelete,e=>{e===this.data.isSelectedAddressId&&this.setData({isSelectedAddressId:""}),this.setData({addresses:(this.data.addresses||[]).filter(s=>s.id!==e)})}),l.on(r.a.eventKey.addressSave,e=>{var{addresses:s=[]}=this.data,d=s.findIndex(s=>s.id===e.id);e.name=e.userName,e.address=Object(i.a)(e),-1===d?s.push(e):s.splice(d,1,e),e.isDefault&&s.forEach(s=>{s.isDefault=e.id===s.id?1:0}),this.setData({addresses:s}),e.id===this.data.currentAddress.id&&this.setData({currentAddress:e})}),h.a.on("shop-select:locate",this.clearCurrentAddress,this)},detached(){h.a.off("shop-select:locate",this.clearCurrentAddress,this)},methods:{initUserAddress(){return t.request({path:"/wscshop/api/showcase-retail/getAddressList.json",method:"GET"}).then(e=>(this.setData({addresses:e}),e)).catch(e=>{a.a.fail(e.msg||"获取用户地址信息失败")})},closeAddressPop(){this.setData({showAddress:!1})},showAddressPop(){this.setData({showAddress:!0})},clearCurrentAddress(){this.setData({isSelectedAddressId:"",currentAddress:{}})},handleSelectAddress(e){var{detail:s}=e;this.setData({isSelectedAddressId:s.id,showAddress:!1,currentAddress:s}),this.triggerEvent("select-address",s)},handleNewAddress(){var e=l.db.set({list:this.data.addresses,forcePoiSelect:!0,delta:1});wx.navigateTo({url:"/packages/order/address-edit/index?dbid="+e})},handleEditAddress(e){var{detail:s}=e,d=l.db.set({id:s.id,list:this.data.addresses,forcePoiSelect:!0,delta:1});wx.navigateTo({url:"/packages/order/address-edit/index?dbid="+d})}}})}})); 
 			}); 	require("packages/shop-select/components/showcase/select-address/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/shopselect/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/shopselect/index.js';	define("packages/shop-select/chain-store/shopselect/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pWo0",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"01ar":function(t,e,a){var i=a("aOlM");e.a=i.a},"7p8J":function(t,e,a){var i=a("RY8z"),s=a("hHpg"),n=a("cQKx");function o(t,e,a){wx.getSetting({success(i){var{authSetting:s}=i;if(s["scope."+t])return e();a()},fail:a})}e.a={tryLocationAgain:function(t,e){var a=getApp();o("userLocation",()=>e,()=>{wx.showModal({content:"打开\""+a.getShopInfoSync().base.shop_name+"\"的地理位置权限，为你推荐最近的门店，是否去打开",success:a=>{a.cancel||wx.openSetting({success:a=>{var{authSetting:i}=a;i["scope.userLocation"]&&Object(n.f)(t,e)}})}})})},checkScope:o,fetchShops:function(t){var e=getApp();1===t.page&&(this.data.list=[]),this.setYZData({loading:!0}),e.request({path:"/wscump/multistore/recommendOfflineListNew.json",query:t}).then(e=>{var a=e.items||[];a=a.map(t=>(t.distance=Object(n.c)(t.distance),t)),this.setYZData({list:this.data.list.concat(a),loading:!1,nodata:0===this.data.list.length&&0===a.length&&!this.data.isUsedLocation,nomore:a.length<t.perpage})}).catch(t=>{this.setYZData({loading:!1}),Object(s.a)(t.msg||"获取店铺列表失败")})},saveStoreAndJumpBack:function(t,e){void 0===e&&(e=1);var a=getApp(),s=getCurrentPages();if(wx.showLoading({title:"加载数据中..."}),s.length-1-e<0)return a.setOfflineId(t.id),i.a.switchTab({url:"/packages/home/dashboard/index"});var n=s[s.length-1-e],o=this.redirectto||"/"+n.route,r=/packages\/shop\/multi-store/.test(o),c=/(packages\/(old-)?home\/(dashboard|feature|tab))|packages\/showcase-template/.test(o);return this.redirectto?(a.setOfflineId(t.id),wx.hideLoading(),i.a.switchTab({url:this.redirectto})):r||1===s.length?(a.setOfflineId(t.id),wx.hideLoading(),i.a.switchTab({url:"/packages/home/dashboard/index"})):void(c?(s[s.length-1].__uniqueKey__=n.__uniqueKey__,a.setOfflineId(t.id,t=>{wx.hideLoading(),t&&0!==e&&wx.navigateBack({delta:e})},{delta:e,wxExparserNodeId:n.__wxExparserNodeId__})):(a.setOfflineId(t.id),wx.hideLoading(),0!==e&&wx.navigateBack({delta:e})))},saveLocation:function(t){getApp().request({path:"/wscump/multistore/setBuyerLocation.json",query:t}).catch(()=>null)}}},CUfo:function(t,e,a){a.d(e,"g",function(){return l}),a.d(e,"d",function(){return g}),a.d(e,"a",function(){return u}),a.d(e,"b",function(){return d}),a.d(e,"f",function(){return r}),a.d(e,"c",function(){return c}),a.d(e,"e",function(){return h});var i=a("MqXn");function s(){var t=getCurrentPages()||[];return t.length?t[t.length-1].route:""}var n={"packages/order":new i.a({key:"XBXBZ-FU6EF-S6ZJZ-JI7ZL-OXMP5-T2F73"}),__default:new i.a({key:"DE4BZ-X6DCP-WUNDV-L4DDA-6NWA7-3CBSO"})};function o(){var t=getCurrentPages()||[],e=(t[t.length-1]||{}).route||"",a=Object.keys(n).find(t=>e.indexOf(t)>-1);return n[a]||n.__default}function r(t){return new Promise((e,a)=>{t.success=e,t.fail=t=>{a(t),getApp().logger.requestError({message:"search-address-error",detail:t})};var i,n,r=o();i=r.key,(n=getApp())&&n.logger.log({et:"custom",ei:"get_suggestion",en:"关键词输入提示",params:{route:s(),key:i},si:n.getKdtId()}),r.getSuggestion(t)})}function c(t){return new Promise((e,a)=>{t.success=e,t.fail=a,o().geocoder(t)})}function h(t){return new Promise((e,a)=>{t.success=e,t.fail=a;var i,n,r=o();i=r.key,(n=getApp())&&n.logger.log({et:"custom",ei:"reverse_geocoder",en:"逆地址解析",params:{route:s(),key:i},si:n.getKdtId()}),r.reverseGeocoder(t)})}function l(t,e,a){wx.getLocation({type:"gcj02",success:e=>{var{latitude:a,longitude:i}=e,{lng:s,lat:n}=d(i,a);t({lng:s,lat:n},{latitude:a,longitude:i})},fail:a?a(t,e):e})}function d(t,e){var a=3e3*Math.PI/180,i=t,s=e,n=Math.sqrt(i*i+s*s)+2e-5*Math.sin(s*a),o=Math.atan2(s,i)+3e-6*Math.cos(i*a);return{lng:t=n*Math.cos(o)+.0065,lat:e=n*Math.sin(o)+.006}}function u(t,e){var a=3e3*Math.PI/180,i=t-.0065,s=e-.006,n=Math.sqrt(i*i+s*s)-2e-5*Math.sin(s*a),o=Math.atan2(s,i)-3e-6*Math.cos(i*a);return{lng:t=n*Math.cos(o),lat:e=n*Math.sin(o)}}function g(t){return t?t=(t=+t||0)>1e4?"> 10km":t>1e3?(t/1e3).toFixed(2)+"km":t<100?"< 100m":t.toFixed(2)+"m":0}},MqXn:function(t,e,a){var i=a("hY7o");e.a=i.a},cQKx:function(t,e,a){var i=a("CUfo");a.d(e,"f",function(){return i.g}),a.d(e,"c",function(){return i.d}),a.d(e,"a",function(){return i.b}),a.d(e,"e",function(){return i.f}),a.d(e,"b",function(){return i.c}),a.d(e,"d",function(){return i.e})},pWo0:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("01ar"),n=a("qJXH"),o=a("cQKx"),r=a("7p8J"),c=a("DXKY"),h=a("9ZMt"),l=a("R7N9"),d=a("q9Yl"),u=a("hNFP"),g=a("lRMv"),p=a("NPaS"),f=(a("Q9Q+"),a("Tyis")),{checkScope:L}=r.a,v=getApp(),y={};Object(n.b)(y,{data:{design:f.design,showAll:!1,useCancel:!1,redirectUrl:"",shopLists:[],searchShopList:[],onlineList:[],offlineList:[],onlineTotal:0,offlineTotal:0,isFocus:!1,lastVisitedKdtId:0,focusTitle:"搜索店铺",normalTitle:"",placeholder:"搜索",title:"全部店铺",isRetailLBSSettingOpen:!1,showLoading:!0,isMapHidden:!0,keyword:"",retailMode:0,initShopList:null,hiddenListTitle:!1,chainBizType:g.a.COMMON,isLocalRetailCustom:!1},async onLoad(t){var e=v.storage.get("select-shop-info")||{};this.shopLength=0;var{location:{lat:a="",lng:i=""}={},deliveryMethod:s=0,chainBizType:n=g.a.COMMON}=Object(d.b)()||{};this.setData({chainBizType:n,retailMode:+s,placeholder:1==+s?"请输入店铺名称":"搜索"});var o={currentLocation:e.poi||"",chainBizType:n,lon:i,lat:a};Object.assign(this,{isLastPage:!1,isLastSPage:!1,page:1,searchPage:0}),c.a.on("shop-select:reFetchListWithLocation",this.handleLocationEvent);var{chainStoreInfo:r}=v.getShopInfoSync(),{isEduChainStore:f=!1}=r||{};if(f)o.sceneId=u.c.Normal,this._sceneId=u.c.Normal;else{var{lbsEnable:L}=await Object(l.c)();o.isRetailLBSSettingOpen=L,o.sceneId=u.c.LocalRetail,this._sceneId=u.c.LocalRetail}this.setData(Object(d.d)(o,t)),Object(g.l)().then(t=>Object(g.j)("needCheckProtocolAuth").then(e=>{if(t===g.d.DENY||e&&!0===h.default.getGlobal("PROTOCOL_DENIED"))this.handleLocationErrorEvent({errMsg:"getLocation:fail auth deny"},this.data.currentLocation||"请授权地理位置信息");else{var{lon:a,lat:i}=this.data;a&&i?this.fetchList(u.a.LOCATION):this.reSetLocation()}})).catch(()=>{this.handleLocationErrorEvent({errMsg:"getLocation:fail auth deny"},"请授权地理位置信息")}),f&&(this.setYZData({title:"全部校区",focusTitle:"搜索校区",normalTitle:"选择校区",placeholder:"请输入校区名称"}),wx.setNavigationBarTitle({title:"选择校区"})),c.a.once("shop-select:redirect",()=>{var t=v.getKdtId();Object(p.a)({kdtId:t},this.data)}),v.logger&&v.logger.log({et:"display",ei:"enterpage",en:"浏览页面",pt:"chainstoreselect",params:{is_local_retail_mode:+this._sceneId==+u.c.LocalRetail}})},onReady(){wx.stopPullDownRefresh()},onReachBottom(){var{isFocus:t,showAll:e}=this.data;"coupon"===this.__query__.umpType&&e||t&&this.isLastSPage||!t&&this.isLastPage||(t?this.searchPage+=1:this.page+=1,this.fetchList(t?u.a.KEYWORD:this.data.dbKey))},onUnload(){c.a.off("shop-select:reFetchListWithLocation",this.handleLocationEvent)},makeListRequest(t){var{umpType:e,isFocus:a}=t,i=Object(d.a)(t);return e&&"coupon"===e&&a&&(i.mode="all",i.appendShopMetaInfo=1),this.isCouponOnly&&(i.mode=this.data.isOffline?"offline":""),i.page=a?this.searchPage:this.page,i},fetchAllShopList(t){var{data:e}=this;return e.pageSize=3,Object(l.b)(this.makeListRequest(e)).then(a=>{var{onlineList:i={},offlineList:s={},isShowAll:n=!0,offlineTotal:o}=a;if(!n)return this.isCouponOnly=!0,this.setData({showAll:!1,isOffline:o>0,locationCopy:""}),e.pageSize=20,void this.fetchShopList(t);this.setData({showAll:!0,onlineList:Object(d.e)(i),offlineList:Object(d.e)(s),onlineTotal:i.total,offlineTotal:s.total,locationCopy:""},()=>{setTimeout(()=>{this.setData({showLoading:!1})},100)})}).catch(t=>{throw this.setData({locationCopy:""}),t})},fetchShopList(t){var e=this,{isOffline:a,dbKey:s}=this.data,{data:n}=this;n.isNewEnterShop="1",n.isFilterClose="1",n.shopOperationStatusList=""+g.e.RUNNING;var o=s===u.a.KEYWORD,r=this.makeListRequest(n);return Object(l.e)(r).then(function(a){if(void 0===a&&(a={}),!e.setRetailSceneFlag(r,a,t)){var i=Object(d.e)(a);return e.triggerAsync?e.triggerAsync("beforeEnterChainShop",{list:i}).then(()=>[a,i]):[a,i]}}).then(e=>{if(e){var[s,n]=e,r=!s.items.length;if(s.autoSelect&&s.autoSelectShop)Object(p.a)(s.autoSelectShop,this.data);else{o?this.isLastSPage=r:this.isLastPage=r;var c=this.isCouponOnly?"共"+s.total+"家"+(a?"门店":"网店"):"全部店铺",{lastVisitedKdtId:h=0}=s,l=Object(i.a)({},(()=>{var e=o?"searchShopList":"shopLists";return t?{[e]:n}:{[e]:(this.data[e]||[]).concat(n)}})(),{locationCopy:"",title:c,lastVisitedKdtId:h,bizType:s.routeSuitableBizType||"",isLocalRetailCustom:+this._sceneId==+u.c.Normal});+this._sceneId==+u.c.LocalRetail&&(l.bizType="4",Object.assign(l,{normalTitle:"",focusTitle:"搜索门店"})),this.setData(l,()=>{var t;!this.data.initShopList&&(null==l||null==(t=l.shopLists)?void 0:t.length)>0&&this.setData({initShopList:l.shopLists}),setTimeout(()=>{this.setData({showLoading:!1})},100)})}}}).catch(t=>{throw this.setData({locationCopy:""}),t})},setRetailSceneFlag(t,e,a){if(!this.data.ignoreRetailScene&&+t.sceneId==+u.c.LocalRetail&&1===t.page&&0===(null==e?void 0:e.items.length))return this.setData({ignoreRetailScene:!0},()=>{this.fetchShopList(a)}),!0},fetchList(t,e){void 0===e&&(e=!1);var{lon:a,lat:i,isFocus:s,from:n}=this.data;(t!==u.a.LOCATION||a&&i)&&(this.isCouponOnly||s||"coupon"!==this.__query__.umpType||"new"===n?(this.setData({dbKey:t}),this.fetchShopList(e)):this.fetchAllShopList(e))},handleInputChange:Object(s.a)(function(t){var{detail:{detailValue:e}={}}=t;this.setData({keyword:e}),this.searchPage=1,this.isLastSPage=!1,this.fetchList(u.a.KEYWORD,!0)},800),handleSelect(t){var e=getApp(),{detail:a}=t,{detailValue:i}=a;i.kdtId!==e.getKdtId()&&c.a.trigger("retail:update:kdtid"),Object(g.u)({sceneId:g.c.SHOPLIST,sceneSource:"CUSTOM"}),Object(p.a)(i,this.data),e.logger&&e.logger.log({et:"click",ei:"chain_store_select",en:"选择店铺",pt:"chainstoreselect",params:{is_local_retail_mode:+this._sceneId==+u.c.LocalRetail}})},handleChangeAddress(t){var{detail:{lat:e,lon:a}}=t;this.isLastPage=!1,this.page=1,this.setData({lat:e,lon:a},()=>{this.fetchShopList(!0)})},reSetLocation(){c.a.trigger("shop-select:locate"),this.tryLocation(this.handleLocationEvent,t=>{this.handleLocationErrorEvent(t)},this.tryAgain?this.reSetLocationAgain:null)},tryLocation(t,e,a){var i=!1,s=!1;Object(g.l)().then(t=>{[g.d.AGREE,g.d.DENY].includes(t)&&setTimeout(()=>{i||(s=!0,e({errMsg:"getLocation:timeOut"}),Object(g.f)({text:"[wx] 店铺列表获取定位超时"}))},4e3)}),wx.getLocation({type:"gcj02",success:e=>{var{latitude:a,longitude:n}=e;if(!s){i=!0;var{lng:r,lat:c}=Object(o.a)(n,a);t({lng:r,lat:c},{latitude:a,longitude:n})}},fail:n=>{s||(i=!0,a?a(t,e):e(n))}})},handleLocationEvent(t){var{lat:e,lng:a}=t;Object(g.l)(!0),this.setData({locationCopy:"🌍 定位中"}),Object(o.d)({location:{latitude:e,longitude:a},poi_options:"policy=2",coord_type:3}).then(t=>{var{result:i={}}=t,{nation:s,province:n,city:o,district:r}=i.address_component||{},{recommend:c}=i.formatted_addresses||{};return this.setData({lon:a,lat:e,countryName:s,provinceName:n,cityName:o,countyName:r,currentLocation:c||i.address||""}),this.isLastPage=!1,this.page=1,this.fetchList(u.a.LOCATION,!0)}).catch(t=>{this.handleLocationErrorEvent(t)})},handleLocationErrorEvent(t,e){void 0===e&&(e=""),this.triggerAsync?this.triggerAsync("beforeEnterChainShop",{list:[],err:t}).then(()=>{this.handleLocationError(t,e)}).catch(t=>{}):this.handleLocationError(t,e)},handleLocationError(t,e){void 0===e&&(e=""),/auth deny/.test(null==t?void 0:t.errMsg)&&(this.tryAgain=!0),this.setData({lon:void 0,lat:void 0,currentLocation:e||"获取定位失败"}),this.isLastPage=!1,this.page=1,this.fetchList("",!0)},reSetLocationAgain(t,e){var a=getApp();L("userLocation",()=>e,()=>{wx.showModal({content:"\""+a.getShopInfoSync().base.shop_name+"\"要获取你的地理位置，是否允许？",success:t=>{t.cancel||wx.openSetting({success:t=>{var{authSetting:e}=t;Object(g.l)(!0),e["scope.userLocation"]&&this.reSetLocation()}})}})})},onHiddenMap(){this.setData({isMapHidden:!0})},toggleMapShow(t){var{detail:{dataset:{isMapHidden:e}}}=t;this.setData({isMapHidden:!e})},handleSearchFocus(){this.setData({useCancel:!0,hiddenListTitle:!0,isFocus:!0,placeholder:"请输入店铺名称"})},handleInput:Object(s.a)(function(t){var{detail:e}=t,{value:a}=e;a?(this.setData({hiddenListTitle:!0,hiddenShopList:!1,keyword:a}),this.searchPage=1,this.isLastSPage=!1,this.fetchList(u.a.KEYWORD,!0)):this.setData({hiddenShopList:!0,shopLists:[],hiddenListTitle:!0})},500),handleCancel(){this.setData({useCancel:!1,hiddenShopList:!1,shopLists:this.data.initShopList,hiddenListTitle:!1,isFocus:!1,placeholder:1==+this.data.retailMode?"请输入店铺名称":"搜索",keyword:""})}})},zZvV:function(t,e,a){var i=a("8B9M"),s=a("qako"),n={getYunSdk:()=>Object(i.a)().getYouZanYunSdk(),onAsync(t,e,a){var n=Object(i.a)();a=a||this||{},s.a.onAsync.apply(n,[t,e,a])},offAsync(t,e,a){s.a.offAsync.apply(Object(i.a)(),[t,e,a||this||{}])},triggerAsync(){for(var t=arguments.length,e=new Array(t),a=0;a<t;a++)e[a]=arguments[a];return s.a.triggerAsync.apply(Object(i.a)(),e)}};e.a=n}})); 
 			}); 	require("packages/shop-select/chain-store/shopselect/index.js");
 		__wxRoute = 'packages/shop-select/chain-store/retail-order-shop-select/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/shop-select/chain-store/retail-order-shop-select/index.js';	define("packages/shop-select/chain-store/retail-order-shop-select/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XGPk",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"01ar":function(e,t,s){var a=s("aOlM");t.a=a.a},XGPk:function(e,t,s){s.r(t);var a=s("Fcif"),r=s("qJXH"),o=s("6i0Q"),i=s("R7N9"),d=s("01ar"),n=s("w2Y9"),h=s.n(n),c=s("mQXz"),l=s.n(c),u=s("DXKY"),p=s("SVbq"),g=3003;Object(r.b)({bookKey:"",buyerMsg:{},goodsInfo:{},address:{},orderKdtId:{},currentShopInfo:{},data:{themeColor:"#ee0a24",themeBgColor:"",showShopSelectInfo:!1,focusTitle:"搜索店铺",normalTitle:"选择店铺",isFocus:!1,useCancel:!1,currentKdtId:"",isLoading:!1,page:1,currentShopList:[],isEnd:!1,searchPage:1,keyword:"",searchShopList:[],isSearchEnd:!1,currentGoodsList:[]},async onLoad(e){var[t,s]=await Promise.all([o.a.getThemeColor("general"),o.a.getThemeColor("vice-bg")]);this.setData({themeColor:t,themeBgColor:s}),this.initData(e),this.getShopList()},initData(e){var{dbid:t=""}=e,s=getApp().db.get(t)||{},{bookKey:a,buyerMsg:r,goodsInfo:o,address:i,orderKdtId:d,route:n,query:h}=s;this.bookKey=a,this.buyerMsg=r,this.goodsInfo=o,this.address=i,this.orderKdtId=d,this.prevPageRoute=n,this.prevPageQuery=h},getShopList(){var{isFocus:e,currentShopList:t,keyword:s,searchShopList:r}=this.data;this.setData({isLoading:!0});var{lat:o,lon:d}=this.address,{list:n=[],unavailable:h=[]}=this.goodsInfo,c=[...n,...h];this.goodsInfo.list=c;var l=c.map(e=>{var{goodsId:t,num:s,skuId:a}=e;return{itemId:t,num:s,skuId:a}}),u=Object(a.a)({},e&&s?{shopName:s}:{},{buyerLat:o,buyerLng:d,itemInfoParamList:l,kdtId:this.orderKdtId});Object(i.f)(u).then(s=>{var o=s.map(e=>{var{shopName:t,isOpen:s,address:a,failMsg:r,distance:o,contactPhone:i,lat:d,lng:n,kdtId:h,failCode:c,isAllItemsFail:l,notSupportItemList:u}=e;return{lat:d,lng:n,kdtId:h,name:t,isOpen:s,desc:a,reason:r,distance:o&&o/1e3,customerServicePhoneNumber:i,isMapOpen:!0,isSupportDelivery:!0,notSupportItemList:u,disableClick:c===g||!s||l,hideToOrder:!0}}),i=o.find(e=>!e.disableClick);i&&this.onSelectShop({detail:i});this.setData(Object(a.a)({},e?{isSearchEnd:!0,searchShopList:[...r,...o]}:{isEnd:!0,currentShopList:[...t,...o]},{isLoading:!1}))}).catch(()=>{this.setData(Object(a.a)({},e?{isSearchEnd:!0}:{isEnd:!0},{isLoading:!1}))})},handleSearchFocus(){this.setData({isFocus:!0,useCancel:!0})},handleCancel(){this.setData({isFocus:!1,useCancel:!1,searchShopList:[],searchPage:1,searchEnd:!1,isSearchEnd:!1})},handleInput:Object(d.a)(function(e){var{detail:{value:t}={}}=e;this.setData({searchShopList:[],searchPage:1,searchEnd:!1,isSearchEnd:!1,keyword:t}),this.getShopList()},800),onContact(e){var{detail:{customerServicePhoneNumber:t}}=e;this.setYZData({showPhonePopup:!0,customerServicePhoneNumber:t})},onClosePhonePopup(){this.setYZData({showPhonePopup:!1})},onJumpMap(e){var{detail:t}=e,{name:s,desc:a,lat:r,lng:o}=t;wx.openLocation({latitude:+r,longitude:+o,name:s,scale:13,address:a})},onSelectShop(e){var{detail:t}=e;t.disableClick||(this.setData({currentKdtId:t.kdtId}),this.currentShopInfo=t)},onConfirmShop(){var{notSupportItemList:e}=this.currentShopInfo;e.length?this.setData({showShopSelectInfo:!0,goodsList:e.map(e=>{var{price:t,title:s,itemPicture:a}=e;return{price:Math.floor(t/100),cent:(""+t).slice(-2)>0?(""+t).slice(-2):"",title:s,image:a}})}):this.confirmNext()},async confirmNext(){var{currentKdtId:e}=this.data;Object(i.a)({bookKey:this.bookKey,targetKdtId:e,buyerMsg:this.buyerMsg,changeItems:this.goodsInfo.list.filter(e=>!e.fromTmpAdded&&!e.present),extensions:{EX_LOCAL_DELIVERY_SWITCH:"1"}}).then(async t=>{var{bookKey:s}=t,a=this.getRedirectUrl(e,s);await Object(p.x)({sceneId:9010,sceneSource:"OUTOFDELIVERYSHOP"}),await Object(p.g)({kdtId:e},{redirectUrl:a}),u.a.trigger("select-out-of-delivery-shop",{redirectUrl:a}),wx.navigateBack()})},getRedirectUrl(e,t){var{id:s}=this.address;return"/"+h.a.add(this.prevPageRoute,Object(a.a)({},l()(this.prevPageQuery,"prefetchKey"),{kdt_id:e,bookKey:t,book_key:t,from_source:"retailOrderShopSelect",addressId:s}))},onClose(){this.setData({showShopSelectInfo:!1})}})}})); 
 			}); 	require("packages/shop-select/chain-store/retail-order-shop-select/index.js");
 	