/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx37=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx37:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx37 || [];
function gz$gwx37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_1)return __WXML_GLOBAL__.ops_cached.$gwx37_1
__WXML_GLOBAL__.ops_cached.$gwx37_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx37_1);return __WXML_GLOBAL__.ops_cached.$gwx37_1
}
function gz$gwx37_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_2)return __WXML_GLOBAL__.ops_cached.$gwx37_2
__WXML_GLOBAL__.ops_cached.$gwx37_2=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx37_2);return __WXML_GLOBAL__.ops_cached.$gwx37_2
}
function gz$gwx37_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_3)return __WXML_GLOBAL__.ops_cached.$gwx37_3
__WXML_GLOBAL__.ops_cached.$gwx37_3=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx37_3);return __WXML_GLOBAL__.ops_cached.$gwx37_3
}
function gz$gwx37_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_4)return __WXML_GLOBAL__.ops_cached.$gwx37_4
__WXML_GLOBAL__.ops_cached.$gwx37_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx37_4);return __WXML_GLOBAL__.ops_cached.$gwx37_4
}
function gz$gwx37_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_5)return __WXML_GLOBAL__.ops_cached.$gwx37_5
__WXML_GLOBAL__.ops_cached.$gwx37_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx37_5);return __WXML_GLOBAL__.ops_cached.$gwx37_5
}
function gz$gwx37_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_6)return __WXML_GLOBAL__.ops_cached.$gwx37_6
__WXML_GLOBAL__.ops_cached.$gwx37_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_6);return __WXML_GLOBAL__.ops_cached.$gwx37_6
}
function gz$gwx37_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_7)return __WXML_GLOBAL__.ops_cached.$gwx37_7
__WXML_GLOBAL__.ops_cached.$gwx37_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_7);return __WXML_GLOBAL__.ops_cached.$gwx37_7
}
function gz$gwx37_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_8)return __WXML_GLOBAL__.ops_cached.$gwx37_8
__WXML_GLOBAL__.ops_cached.$gwx37_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx37_8);return __WXML_GLOBAL__.ops_cached.$gwx37_8
}
function gz$gwx37_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_9)return __WXML_GLOBAL__.ops_cached.$gwx37_9
__WXML_GLOBAL__.ops_cached.$gwx37_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'openLoginDialogCaptcha'])
Z([3,'onAccountClose'])
Z([3,'loginSuccess'])
Z([3,'/pages/account/login-dialog/index'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'openLoginDialog'])
Z(z[6])
Z([3,'wx-login-btn'])
Z([3,'primary'])
Z(z[5])
Z([3,'openProtocol'])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[5])
Z([3,'openProtocolYun'])
Z(z[6])
Z(z[8])
Z(z[9])
Z([3,'handleGetCloudUserInfo'])
Z(z[5])
Z(z[9])
Z([3,'handleGetUserInfo'])
Z(z[5])
Z(z[9])
Z([3,'handleToLoginPage'])
Z(z[5])
Z(z[9])
Z([3,'handleToLoginPageByParams'])
Z(z[5])
Z(z[9])
Z([3,'loginBywxAuthorize'])
Z([3,'account-wx-login'])
Z([3,'handleSuccess'])
Z([3,'get_coupon'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'get_discount_code'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'click_sign_in'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'add_shopping_car'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'click_buy_now'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'together_group_purchase'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'points_exchange'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'paidcontent'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'customer_service_consulting'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'free_lottery'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'join_lottery'])
Z(z[5])
Z(z[9])
Z(z[34])
Z([3,'share_ticket'])
Z(z[5])
Z(z[9])
Z([[4],[[5],[1,'mobile']]])
Z(z[34])
Z(z[5])
Z(z[9])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z(z[34])
Z(z[5])
Z(z[5])
Z(z[9])
Z(z[86])
Z(z[34])
Z(z[5])
Z(z[9])
Z([[4],[[5],[[5],[1,'mobile']],[1,'nicknameAndAvatar']]])
Z(z[34])
Z([3,'padding-bottom: 20px'])
Z(z[5])
Z(z[9])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'handleFail'])
Z(z[34])
Z([[4],[[5],[1,'mobile']]])
Z(z[101])
Z(z[34])
Z([[4],[[5],[[5],[1,'mobile']],[1,'nicknameAndAvatar']]])
Z(z[101])
Z(z[34])
Z([3,'showSimplePopup'])
Z(z[5])
Z(z[9])
Z([3,'closeSimplePopup'])
Z([[7],[3,'popupShow']])
Z(z[86])
Z(z[34])
Z(z[5])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx37_9);return __WXML_GLOBAL__.ops_cached.$gwx37_9
}
function gz$gwx37_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_10)return __WXML_GLOBAL__.ops_cached.$gwx37_10
__WXML_GLOBAL__.ops_cached.$gwx37_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b2-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b2-0'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b2-1']]])
Z(z[5])
Z([1,true])
Z(z[6])
Z([3,'b2-1'])
Z(z[5])
Z([3,'van-toast'])
Z(z[10])
Z(z[5])
Z([3,'van-dialog'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx37_10);return __WXML_GLOBAL__.ops_cached.$gwx37_10
}
function gz$gwx37_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_11)return __WXML_GLOBAL__.ops_cached.$gwx37_11
__WXML_GLOBAL__.ops_cached.$gwx37_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'captcha'])
Z([1,true])
Z([3,'container'])
Z([3,'bindMobileInput'])
Z([1,false])
Z(z[1])
Z([3,'11'])
Z([3,'请输入手机号'])
Z([3,'number'])
Z([[6],[[7],[3,'formData']],[3,'mobile']])
Z([3,'section'])
Z([3,'bindCaptchaInput'])
Z(z[4])
Z(z[1])
Z([3,'custom-input-class'])
Z([3,'6'])
Z([3,'请输入6位验证码'])
Z(z[8])
Z([[6],[[7],[3,'formData']],[3,'captcha']])
Z(z[1])
Z([3,'behavior-verify'])
Z([[4],[[5],[1,'protocol']]])
Z([3,'fetchCaptcha'])
Z([3,'handleAgreementChange'])
Z([3,'protocolField'])
Z(z[1])
Z([3,'login'])
Z([3,'button'])
Z([3,'login-btn'])
Z([a,[3,'color:#323233; '],[[6],[[7],[3,'loginBtn']],[3,'btnStyle']]])
Z([[6],[[7],[3,'loginBtn']],[3,'disabled']])
Z([[7],[3,'showWxButton']])
Z([[6],[[7],[3,'formData']],[3,'isProtocolAgreed']])
Z([3,'wxLoginError'])
Z([3,'wxLogin'])
Z(z[1])
Z(z[27])
Z([3,'#155bd4'])
Z([3,'wx-login-btn'])
Z(z[29][2])
Z([[6],[[7],[3,'loginBtn']],[3,'wxDisabled']])
Z([3,'getPhoneNumber'])
Z(z[1])
Z([3,'validateForm'])
Z(z[1])
Z(z[27])
Z(z[37])
Z(z[38])
Z(z[29][2])
Z(z[40])
Z([3,'van-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx37_11);return __WXML_GLOBAL__.ops_cached.$gwx37_11
}
function gz$gwx37_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_12)return __WXML_GLOBAL__.ops_cached.$gwx37_12
__WXML_GLOBAL__.ops_cached.$gwx37_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passport-tee-login'])
Z([3,'passport-tee-login__actions'])
Z([[7],[3,'native']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[6],[[7],[3,'passportConfig']],[3,'theme']])
Z([[7],[3,'btnStyle']])
Z([[8],'getphonenumber',[[8],'en',[1,'handleGetPhone']]])
Z([[6],[[7],[3,'passportConfig']],[3,'isvAppId']])
Z([[7],[3,'loading']])
Z([3,'getPhoneNumber'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b2-0']])
Z([[4],[[5],[1,'protocol']]])
Z(z[3])
Z(z[4])
Z([[8],'next',[[8],'en',[1,'handleShowCaptcha']]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z(z[3])
Z(z[5])
Z([[2,'?:'],[[7],[3,'native']],[1,'#F2F3F5'],[[6],[[7],[3,'passportConfig']],[3,'theme']]])
Z([[2,'+'],[[7],[3,'btnStyle']],[[2,'?:'],[[7],[3,'native']],[1,'color:#323233'],[1,'']]])
Z([[2,'!'],[[7],[3,'checked']]])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[5])
Z([[9],[[9],[[9],[[8],'onClose',[[8],'en',[1,'handleCloseCaptcha']]],[[8],'onSubmit',[[8],'en',[1,'handleSubmit']]]],[[8],'onAgreement',[[8],'en',[1,'handleViewAgreement']]]],[[8],'onToast',[[8],'en',[1,'handleShowToast']]]])
Z(z[10])
Z([[7],[3,'showCaptcha']])
Z(z[6])
Z([3,'999'])
Z(z[3])
Z([3,'passport-tee-login-toast'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx37_12);return __WXML_GLOBAL__.ops_cached.$gwx37_12
}
function gz$gwx37_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_13)return __WXML_GLOBAL__.ops_cached.$gwx37_13
__WXML_GLOBAL__.ops_cached.$gwx37_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_13);return __WXML_GLOBAL__.ops_cached.$gwx37_13
}
function gz$gwx37_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_14)return __WXML_GLOBAL__.ops_cached.$gwx37_14
__WXML_GLOBAL__.ops_cached.$gwx37_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleMessage'])
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_14);return __WXML_GLOBAL__.ops_cached.$gwx37_14
}
function gz$gwx37_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_15)return __WXML_GLOBAL__.ops_cached.$gwx37_15
__WXML_GLOBAL__.ops_cached.$gwx37_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_15);return __WXML_GLOBAL__.ops_cached.$gwx37_15
}
__WXML_GLOBAL__.ops_set.$gwx37=z;
__WXML_GLOBAL__.ops_init.$gwx37=true;
var nv_require=function(){var nnm={"p_./packages/account/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/account/@vant/weapp/dist/cell/index.wxs":np_1,"p_./packages/account/@vant/weapp/dist/field/index.wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/account/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/account/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/account/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/account/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/account/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/account/@vant/weapp/dist/button/index.wxs");
f_['./packages/account/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/account/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/account/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/account/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/account/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/account/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/account/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/account/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/account/@vant/weapp/dist/cell/index.wxs");
f_['./packages/account/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/account/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/account/@vant/weapp/dist/cell/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/account/@vant/weapp/dist/field/index.wxml']={};
f_['./packages/account/@vant/weapp/dist/field/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/account/@vant/weapp/dist/field/index.wxml']['utils']();
f_['./packages/account/@vant/weapp/dist/field/index.wxml']['computed'] =f_['./packages/account/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/account/@vant/weapp/dist/field/index.wxs");
f_['./packages/account/@vant/weapp/dist/field/index.wxml']['computed']();

f_['./packages/account/@vant/weapp/dist/field/index.wxs'] = nv_require("p_./packages/account/@vant/weapp/dist/field/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_inputStyle(nv_autosize){if (nv_autosize && nv_autosize.nv_constructor === 'Object'){return(nv_style(({'nv_min-height':nv_addUnit(nv_autosize.nv_minHeight),'nv_max-height':nv_addUnit(nv_autosize.nv_maxHeight),})))};return('')};nv_module.nv_exports = ({nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

var x=['./packages/account/@vant/weapp/dist/button/index.wxml','./packages/account/@vant/weapp/dist/cell/index.wxml','./packages/account/@vant/weapp/dist/field/index.wxml','./textarea.wxml','./input.wxml','./packages/account/@vant/weapp/dist/field/input.wxml','./packages/account/@vant/weapp/dist/field/textarea.wxml','./packages/account/bind-new/index.wxml','./packages/account/bind-update/index.wxml','./packages/account/components/account/simple-popup/index.wxml','./packages/account/login-dialog/index.wxml','./packages/account/login-page.wxml','./packages/account/login/index.wxml','./packages/account/rt/ppt-account-login-local/rt/Main.wxml','./packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml','./packages/account/settings/index.wxml','./packages/account/to-bind/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_1()
var oB=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,26,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,31,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
else{xC.wxVkey=2
var cF=_v()
_(xC,cF)
if(_oz(z,33,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(cF,hG)
}
var oH=_n('slot')
_(xC,oH)
cF.wxXCkey=1
cF.wxXCkey=3
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx37_2()
var oJ=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
var tM=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(lK,tM)
}
else{lK.wxVkey=2
var eN=_n('slot')
_rz(z,eN,'name',10,e,s,gg)
_(lK,eN)
}
var bO=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,13,e,s,gg)){oP.wxVkey=1
}
else{oP.wxVkey=2
var oR=_n('slot')
_rz(z,oR,'name',15,e,s,gg)
_(oP,oR)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,16,e,s,gg)){xQ.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',17,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
var hU=_n('slot')
_rz(z,hU,'name',19,e,s,gg)
_(cT,hU)
}
else if(_oz(z,20,e,s,gg)){cT.wxVkey=2
}
cT.wxXCkey=1
_(xQ,fS)
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(oJ,bO)
var oV=_n('view')
_rz(z,oV,'class',21,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,22,e,s,gg)){cW.wxVkey=1
}
else{cW.wxVkey=2
var oX=_n('slot')
_(cW,oX)
}
cW.wxXCkey=1
_(oJ,oV)
var aL=_v()
_(oJ,aL)
if(_oz(z,24,e,s,gg)){aL.wxVkey=1
var lY=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(aL,lY)
}
else{aL.wxVkey=2
var aZ=_n('slot')
_rz(z,aZ,'name',29,e,s,gg)
_(aL,aZ)
}
var t1=_n('slot')
_rz(z,t1,'name',30,e,s,gg)
_(oJ,t1)
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
_(r,oJ)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx37_3()
var b3=_mz(z,'van-cell',['arrowDirection',0,'border',1,'center',1,'clickable',2,'customClass',3,'customStyle',4,'icon',5,'isLink',6,'required',7,'size',8,'titleStyle',9,'titleWidth',10],[],e,s,gg)
var f7=_mz(z,'slot',['name',12,'slot',1],[],e,s,gg)
_(b3,f7)
var o4=_v()
_(b3,o4)
if(_oz(z,14,e,s,gg)){o4.wxVkey=1
}
else{o4.wxVkey=2
var c8=_mz(z,'slot',['name',16,'slot',1],[],e,s,gg)
_(o4,c8)
}
var h9=_n('view')
_rz(z,h9,'class',18,e,s,gg)
var oBB=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var lCB=_n('slot')
_rz(z,lCB,'name',21,e,s,gg)
_(oBB,lCB)
_(h9,oBB)
var o0=_v()
_(h9,o0)
if(_oz(z,22,e,s,gg)){o0.wxVkey=1
var aDB=e_[x[2]].j
_ic(x[3],e_,x[2],e,s,o0,gg);
aDB.pop()
}
else{o0.wxVkey=2
var tEB=e_[x[2]].j
_ic(x[4],e_,x[2],e,s,o0,gg);
tEB.pop()
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,24,e,s,gg)){cAB.wxVkey=1
var eFB=_mz(z,'van-icon',['catch:touchstart',25,'class',1,'name',2],[],e,s,gg)
_(cAB,eFB)
}
var bGB=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,30,e,s,gg)){oHB.wxVkey=1
var xIB=_mz(z,'van-icon',['class',31,'customClass',1,'name',2],[],e,s,gg)
_(oHB,xIB)
}
var oJB=_n('slot')
_rz(z,oJB,'name',34,e,s,gg)
_(bGB,oJB)
var fKB=_n('slot')
_rz(z,fKB,'name',35,e,s,gg)
_(bGB,fKB)
oHB.wxXCkey=1
oHB.wxXCkey=3
_(h9,bGB)
var cLB=_n('slot')
_rz(z,cLB,'name',36,e,s,gg)
_(h9,cLB)
o0.wxXCkey=1
cAB.wxXCkey=1
cAB.wxXCkey=3
_(b3,h9)
var x5=_v()
_(b3,x5)
if(_oz(z,37,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(b3,o6)
if(_oz(z,38,e,s,gg)){o6.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
_(r,b3)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx37_4()
return r
}
e_[x[5]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx37_5()
return r
}
e_[x[6]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx37_6()
var oPB=_n('a')
_rz(z,oPB,'src',0,e,s,gg)
_(r,oPB)
return r
}
e_[x[7]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx37_7()
var aRB=_n('a')
_rz(z,aRB,'src',0,e,s,gg)
_(r,aRB)
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx37_8()
var eTB=_n('slot')
_(r,eTB)
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx37_9()
var oVB=_n('view')
_rz(z,oVB,'class',0,e,s,gg)
var xWB=_n('f')
var oXB=_mz(z,'a',['bind:closeAccountLogin',1,'bind:loginSuccess',1,'redirectUrl',2,'show',3],[],e,s,gg)
_(xWB,oXB)
var fYB=_mz(z,'g',['block',5,'catchtap',1,'class',2,'customClass',3,'type',4],[],e,s,gg)
_(xWB,fYB)
var cZB=_mz(z,'g',['block',10,'catchtap',1,'class',2,'customClass',3,'type',4],[],e,s,gg)
_(xWB,cZB)
var h1B=_mz(z,'g',['block',15,'catchtap',1,'class',2,'customClass',3,'type',4],[],e,s,gg)
_(xWB,h1B)
var o2B=_mz(z,'g',['bind:tap',20,'block',1,'type',2],[],e,s,gg)
_(xWB,o2B)
var c3B=_mz(z,'g',['bind:tap',23,'block',1,'type',2],[],e,s,gg)
_(xWB,c3B)
var o4B=_mz(z,'g',['bind:tap',26,'block',1,'type',2],[],e,s,gg)
_(xWB,o4B)
var l5B=_mz(z,'g',['bind:tap',29,'block',1,'type',2],[],e,s,gg)
_(xWB,l5B)
var a6B=_n('d')
_rz(z,a6B,'bind:getMobile',32,e,s,gg)
_(xWB,a6B)
var t7B=_n('b')
_rz(z,t7B,'id',33,e,s,gg)
_(xWB,t7B)
var e8B=_n('c')
_(xWB,e8B)
var b9B=_mz(z,'h',['bind:next',34,'scene',1],[],e,s,gg)
var o0B=_mz(z,'g',['block',36,'type',1],[],e,s,gg)
_(b9B,o0B)
_(xWB,b9B)
var xAC=_mz(z,'h',['bind:next',38,'scene',1],[],e,s,gg)
var oBC=_mz(z,'g',['block',40,'type',1],[],e,s,gg)
_(xAC,oBC)
_(xWB,xAC)
var fCC=_mz(z,'h',['bind:next',42,'scene',1],[],e,s,gg)
var cDC=_mz(z,'g',['block',44,'type',1],[],e,s,gg)
_(fCC,cDC)
_(xWB,fCC)
var hEC=_mz(z,'h',['bind:next',46,'scene',1],[],e,s,gg)
var oFC=_mz(z,'g',['block',48,'type',1],[],e,s,gg)
_(hEC,oFC)
_(xWB,hEC)
var cGC=_mz(z,'h',['bind:next',50,'scene',1],[],e,s,gg)
var oHC=_mz(z,'g',['block',52,'type',1],[],e,s,gg)
_(cGC,oHC)
_(xWB,cGC)
var lIC=_mz(z,'h',['bind:next',54,'scene',1],[],e,s,gg)
var aJC=_mz(z,'g',['block',56,'type',1],[],e,s,gg)
_(lIC,aJC)
_(xWB,lIC)
var tKC=_mz(z,'h',['bind:next',58,'scene',1],[],e,s,gg)
var eLC=_mz(z,'g',['block',60,'type',1],[],e,s,gg)
_(tKC,eLC)
_(xWB,tKC)
var bMC=_mz(z,'h',['bind:next',62,'scene',1],[],e,s,gg)
var oNC=_mz(z,'g',['block',64,'type',1],[],e,s,gg)
_(bMC,oNC)
_(xWB,bMC)
var xOC=_mz(z,'h',['bind:next',66,'scene',1],[],e,s,gg)
var oPC=_mz(z,'g',['block',68,'type',1],[],e,s,gg)
_(xOC,oPC)
_(xWB,xOC)
var fQC=_mz(z,'h',['bind:next',70,'scene',1],[],e,s,gg)
var cRC=_mz(z,'g',['block',72,'type',1],[],e,s,gg)
_(fQC,cRC)
_(xWB,fQC)
var hSC=_mz(z,'h',['bind:next',74,'scene',1],[],e,s,gg)
var oTC=_mz(z,'g',['block',76,'type',1],[],e,s,gg)
_(hSC,oTC)
_(xWB,hSC)
var cUC=_mz(z,'h',['bind:next',78,'scene',1],[],e,s,gg)
var oVC=_mz(z,'g',['block',80,'type',1],[],e,s,gg)
_(cUC,oVC)
_(xWB,cUC)
var lWC=_mz(z,'h',['authTypeList',82,'bind:next',1],[],e,s,gg)
var aXC=_mz(z,'g',['block',84,'type',1],[],e,s,gg)
_(lWC,aXC)
_(xWB,lWC)
var tYC=_mz(z,'h',['authTypeList',86,'bind:next',1,'isOnce',2],[],e,s,gg)
var eZC=_mz(z,'g',['block',89,'type',1],[],e,s,gg)
_(tYC,eZC)
_(xWB,tYC)
var b1C=_mz(z,'h',['authTypeList',91,'bind:next',1],[],e,s,gg)
var o2C=_mz(z,'g',['block',93,'type',1],[],e,s,gg)
_(b1C,o2C)
_(xWB,b1C)
var x3C=_mz(z,'h',['authTypeList',95,'bind:next',1,'popupCustomStyle',2],[],e,s,gg)
var o4C=_mz(z,'g',['block',98,'type',1],[],e,s,gg)
_(x3C,o4C)
_(xWB,x3C)
var f5C=_mz(z,'i',['authTypeList',100,'bind:fail',1,'bind:next',2],[],e,s,gg)
_(xWB,f5C)
var c6C=_mz(z,'i',['authTypeList',103,'bind:fail',1,'bind:next',2],[],e,s,gg)
_(xWB,c6C)
var h7C=_mz(z,'i',['authTypeList',106,'bind:fail',1,'bind:next',2],[],e,s,gg)
_(xWB,h7C)
_(oVB,xWB)
var o8C=_mz(z,'g',['bind:click',109,'block',1,'type',2],[],e,s,gg)
_(oVB,o8C)
var c9C=_mz(z,'e',['bind:close',112,'show',1],[],e,s,gg)
var o0C=_mz(z,'h',['authTypeList',114,'bind:next',1],[],e,s,gg)
var lAD=_mz(z,'g',['block',116,'type',1],[],e,s,gg)
_(o0C,lAD)
_(c9C,o0C)
_(oVB,c9C)
_(r,oVB)
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx37_10()
var tCD=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'style',2,e,s,gg)
var bED=_n('view')
_rz(z,bED,'class',3,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,4,e,s,gg)){oFD.wxVkey=1
var oHD=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(oFD,oHD)
}
var xGD=_v()
_(bED,xGD)
if(_oz(z,8,e,s,gg)){xGD.wxVkey=1
var fID=_mz(z,'b',['bind:_init',9,'noAutoAuth',1,'nr',2,'rmId',3],[],e,s,gg)
_(xGD,fID)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
xGD.wxXCkey=1
xGD.wxXCkey=3
_(eDD,bED)
var cJD=_mz(z,'c',['bind:_init',13,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(eDD,cJD)
var hKD=_mz(z,'d',['bind:_init',16,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(eDD,hKD)
_(tCD,eDD)
_(r,tCD)
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx37_11()
var cMD=_n('view')
_rz(z,cMD,'class',0,e,s,gg)
var oND=_n('d')
_rz(z,oND,'noAutoAuth',1,e,s,gg)
_(cMD,oND)
var lOD=_n('view')
_rz(z,lOD,'class',2,e,s,gg)
var tQD=_mz(z,'e',['bind:input',3,'border',1,'clearable',2,'maxlength',3,'placeholder',4,'type',5,'value',6],[],e,s,gg)
_(lOD,tQD)
var eRD=_n('view')
_rz(z,eRD,'class',10,e,s,gg)
var bSD=_mz(z,'e',['bind:input',11,'border',1,'clearable',2,'inputClass',3,'maxlength',4,'placeholder',5,'type',6,'value',7],[],e,s,gg)
_(eRD,bSD)
var oTD=_mz(z,'a',['autoInit',19,'id',1],[],e,s,gg)
var xUD=_mz(z,'c',['authTypeList',21,'bind:next',1],[],e,s,gg)
_(oTD,xUD)
_(eRD,oTD)
_(lOD,eRD)
var oVD=_mz(z,'b',['bind:agreementChange',23,'id',1],[],e,s,gg)
_(lOD,oVD)
var fWD=_mz(z,'f',['block',25,'catchtap',1,'class',2,'customClass',3,'customStyle',4,'disabled',5],[],e,s,gg)
_(lOD,fWD)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,31,e,s,gg)){aPD.wxVkey=1
var cXD=_v()
_(aPD,cXD)
if(_oz(z,32,e,s,gg)){cXD.wxVkey=1
var hYD=_mz(z,'f',['bind:error',33,'bindgetphonenumber',1,'block',2,'class',3,'color',4,'customClass',5,'customStyle',6,'disabled',7,'openType',8],[],e,s,gg)
_(cXD,hYD)
}
else{cXD.wxVkey=2
var oZD=_mz(z,'f',['bind:tap',43,'block',1,'class',2,'color',3,'customClass',4,'customStyle',5,'disabled',6],[],e,s,gg)
_(cXD,oZD)
}
cXD.wxXCkey=1
cXD.wxXCkey=3
cXD.wxXCkey=3
}
var c1D=_n('g')
_rz(z,c1D,'id',50,e,s,gg)
_(lOD,c1D)
aPD.wxXCkey=1
aPD.wxXCkey=3
_(cMD,lOD)
_(r,cMD)
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx37_12()
var l3D=_n('view')
_rz(z,l3D,'class',0,e,s,gg)
var a4D=_n('view')
_rz(z,a4D,'class',1,e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,2,e,s,gg)){t5D.wxVkey=1
var o8D=_mz(z,'d',['bind:_init',3,'bind:getphonenumber',1,'block',2,'color',3,'customStyle',4,'data-t',5,'isvAppId',6,'loading',7,'openType',8],[],e,s,gg)
_(t5D,o8D)
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,12,e,s,gg)){e6D.wxVkey=1
var x9D=_mz(z,'a',['authTypeList',13,'bind:_init',1,'bind:next',2,'data-t',3,'kdtId',4,'rmId',5],[],e,s,gg)
var o0D=_mz(z,'d',['bind:_init',19,'block',1,'color',2,'customStyle',3],[],e,s,gg)
_(x9D,o0D)
_(e6D,x9D)
}
var b7D=_v()
_(a4D,b7D)
if(_oz(z,23,e,s,gg)){b7D.wxVkey=1
}
t5D.wxXCkey=1
t5D.wxXCkey=3
e6D.wxXCkey=1
e6D.wxXCkey=3
b7D.wxXCkey=1
_(l3D,a4D)
var fAE=_mz(z,'e',['bind:_init',24,'bind:on-agreement',1,'bind:on-close',2,'bind:on-submit',3,'bind:on-toast',4,'closeable',5,'data-t',6,'loading',7,'show',8,'theme',9,'zIndex',10],[],e,s,gg)
_(l3D,fAE)
var cBE=_mz(z,'b',['bind:_init',35,'data-ref',1],[],e,s,gg)
_(l3D,cBE)
var hCE=_n('c')
_rz(z,hCE,'bind:_init',37,e,s,gg)
_(l3D,hCE)
_(r,l3D)
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx37_13()
var cEE=_mz(z,'a',['bind:_init',0,'noAutoAuth',1,'zIndex',1],[],e,s,gg)
_(r,cEE)
return r
}
e_[x[14]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx37_14()
var lGE=_mz(z,'a',['bind:message',0,'src',1],[],e,s,gg)
_(r,lGE)
return r
}
e_[x[15]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx37_15()
var tIE=_n('a')
_rz(z,tIE,'src',0,e,s,gg)
_(r,tIE)
return r
}
e_[x[16]]={f:m14,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/account/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/@vant/weapp/dist/button/index.wxml'] = [$gwx37, './packages/account/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/account/@vant/weapp/dist/button/index.wxml'] = $gwx37( './packages/account/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/account/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/@vant/weapp/dist/cell/index.wxml'] = [$gwx37, './packages/account/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/account/@vant/weapp/dist/cell/index.wxml'] = $gwx37( './packages/account/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/account/@vant/weapp/dist/field/index.json'] = {"component":true,"usingComponents":{"van-cell":"../cell/index","van-icon":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"van-icon":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/@vant/weapp/dist/field/index.wxml'] = [$gwx37, './packages/account/@vant/weapp/dist/field/index.wxml'];else __wxAppCode__['packages/account/@vant/weapp/dist/field/index.wxml'] = $gwx37( './packages/account/@vant/weapp/dist/field/index.wxml' );
		__wxAppCode__['packages/account/bind-new/index.json'] = {"usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/bind-new/index.wxml'] = [$gwx37, './packages/account/bind-new/index.wxml'];else __wxAppCode__['packages/account/bind-new/index.wxml'] = $gwx37( './packages/account/bind-new/index.wxml' );
		__wxAppCode__['packages/account/bind-update/index.json'] = {"usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/bind-update/index.wxml'] = [$gwx37, './packages/account/bind-update/index.wxml'];else __wxAppCode__['packages/account/bind-update/index.wxml'] = $gwx37( './packages/account/bind-update/index.wxml' );
		__wxAppCode__['packages/account/components/account/simple-popup/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/components/account/simple-popup/index.wxml'] = [$gwx37, './packages/account/components/account/simple-popup/index.wxml'];else __wxAppCode__['packages/account/components/account/simple-popup/index.wxml'] = $gwx37( './packages/account/components/account/simple-popup/index.wxml' );
		__wxAppCode__['packages/account/login-dialog/index.json'] = {"usingComponents":{"a":"../../async-main/components/account/login/index","b":"../../async-main/components/account/wx-login/index","c":"../../async-main/components/account/wx-login-demo/index","d":"../../async-main/components/account/wx-login-button/index","e":"../components/account/simple-popup/index","f":"/pages/common/page-container/index","g":"../@vant/weapp/dist/button/index","h":"../../async-main/components/account/user-authorize/index","i":"../../async-main/components/account/ecloud/index","_":"../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","c":"_","d":"_","h":"_","i":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/login-dialog/index.wxml'] = [$gwx37, './packages/account/login-dialog/index.wxml'];else __wxAppCode__['packages/account/login-dialog/index.wxml'] = $gwx37( './packages/account/login-dialog/index.wxml' );
		__wxAppCode__['packages/account/login-page.json'] = {"usingComponents":{"a":"./rt/ppt-account-login-local/rt/Main","b":"./rt/ppt-protocol-local/widgets/rt/InjectProtocol","c":"./../async-tee/@y-open/vt/dist/toast/index","d":"./../async-tee/@y-open/vt/dist/dialog/index","_":"../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/login-page.wxml'] = [$gwx37, './packages/account/login-page.wxml'];else __wxAppCode__['packages/account/login-page.wxml'] = $gwx37( './packages/account/login-page.wxml' );
		__wxAppCode__['packages/account/login/index.json'] = {"usingComponents":{"a":"../../async-main/@y/behavior-verify/src/miniapp/weapp/index","b":"../../async-main/components/account/protocol-field/index","c":"../../async-main/components/account/user-authorize/index","d":"../../async-main/components/account/inject-protocol/index","e":"../@vant/weapp/dist/field/index","f":"../@vant/weapp/dist/button/index","g":"../../async-main/@vant/weapp/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","c":"_","d":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/login/index.wxml'] = [$gwx37, './packages/account/login/index.wxml'];else __wxAppCode__['packages/account/login/index.wxml'] = $gwx37( './packages/account/login/index.wxml' );
		__wxAppCode__['packages/account/rt/ppt-account-login-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","b":"/packages/async-tee/@y-open/vt/dist/toast/index","c":"/packages/async-tee/@y-open/vt/dist/dialog/index","d":"/@y-open/vt/dist/button/index.weapp","e":"/packages/async-tee/@y/pptc/lib/components/captcha/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/rt/ppt-account-login-local/rt/Main.wxml'] = [$gwx37, './packages/account/rt/ppt-account-login-local/rt/Main.wxml'];else __wxAppCode__['packages/account/rt/ppt-account-login-local/rt/Main.wxml'] = $gwx37( './packages/account/rt/ppt-account-login-local/rt/Main.wxml' );
		__wxAppCode__['packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = [$gwx37, './packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'];else __wxAppCode__['packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = $gwx37( './packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml' );
		__wxAppCode__['packages/account/settings/index.json'] = {"usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/settings/index.wxml'] = [$gwx37, './packages/account/settings/index.wxml'];else __wxAppCode__['packages/account/settings/index.wxml'] = $gwx37( './packages/account/settings/index.wxml' );
		__wxAppCode__['packages/account/to-bind/index.json'] = {"usingComponents":{"a":"/components/znb-web-view/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/account/to-bind/index.wxml'] = [$gwx37, './packages/account/to-bind/index.wxml'];else __wxAppCode__['packages/account/to-bind/index.wxml'] = $gwx37( './packages/account/to-bind/index.wxml' );
	
	define("packages/account/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[39],exports.modules={DsbV:function(t,o,e){e.d(o,"a",function(){return n});var a=e("QxN7"),n=function(t){var o=a.platform.config,n=o.accountType,i=o.mobileAuditKey;return o.getPhoneNumber?n&&i?e.e("packages/async-tee/chunk").then(e.bind(null,"JvWB")).then(function(t){return t.default}).then(function(o){return o.getAuthorizeData({kdtId:t}).then(function(t){return!!t.platformInfo.shopAudioState})}):Promise.resolve(!0):Promise.resolve(!1)}},"MR+3":function(t,o,e){var a=e("QxN7"),n=e("NERQ"),i=e("RfiI"),s=e("Fcif"),c=e("EFhr"),r=getApp(),l=function(t){return void 0===t&&(t={}),t=Object(s.a)({config:{skipShopInfo:!0},method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},origin:"uic",data:{}},t),r.request(t)};var h={fetchCode:function(t,o,e,a){return l({origin:"uic",pathname:"/passport/weapp/login-page/sms.json",path:"/passport/weapp/login-page/sms.json",data:Object(s.a)({},t,{countryCode:"+86"}),success:t=>{e(t)},fail:a})},loginBySms:function(t){return r.logger.skynetLog({name:"loginBySms",message:"loginBySms",detail:t}),l({origin:"uic",pathname:"/passport/login.json",path:"/passport/login.json",data:t})},loginByWx:c.a,getProtocols:function(){return e.e("packages/async-main/chunk").then(e.t.bind(null,"HsSF",7)).then(t=>{var{getProtocolData:o}=t;return o().then(t=>(t.protocolData||[]).map(t=>({name:t.agreementTplName,url:t.url})))})}},d=getApp();o.a={getProtocol(){return this.$_protocolPs||(this.$_protocolPs=e.e("packages/async-main/chunk").then(e.t.bind(null,"HsSF",7)).then(t=>{var{InvokeProtocol:o}=t;return new o}).catch(t=>{throw this.$_protocolPs=null,t})),this.$_protocolPs},detachedProtocol(){this.getProtocol().then(t=>t.off())},watchProtocolAgree(){this.getProtocol().then(t=>{t.on("agree",()=>{var t=this.selectComponent("#protocolField");t&&t.handleAgreementChange({detail:!0})}),t.init()})},validateBase(){var{isProtocolAgreed:t}=this.data.formData;return!!t||(wx.showToast({icon:"none",title:"请阅读并勾选协议"}),!1)},confirmLogin(t){void 0===t&&(t={});var o=t.mobile||this.data.formData.mobile,e=t.countryCode||this.data.formData.countryCode,{logined:a}=this.data.redirect,n="/packages/account/to-bind/index?mobile="+o+"&countryCode="+encodeURIComponent(e)+"&redirectUrl="+encodeURIComponent(a);return wx.redirectTo({url:n})},configDialog(t,o){var e;if(void 0===t&&(t=!1),void 0===o&&(o={}),t){if(!o.mobile)return wx.showToast({icon:"none",title:"授权获取手机号码失败，请重启小程序重新授权"});e=o.mobile}else{if(!this.data.formData.mobile)return wx.showToast({icon:"none",title:"请正确填写手机号码"});e=this.data.formData.mobile}var a=[];a.push(e.substring(0,3)),a.push("****"),a.push(e.substring(7));var i="手机号"+a.join("")+"已与其他微信账号绑定";n.a.confirm({message:i,confirmButtonText:"继续登录",cancelButtonText:"换个手机号"}).then(()=>{this.confirmLogin(o)}).catch(()=>{})},login(){var{disabled:t}=this.data.loginBtn,{mobile:o,captcha:e,countryCode:a}=this.data.formData;if(!t){if(!this._checkMobile(o))return wx.showToast({icon:"none",title:"请输入正确的手机号"});if(!this._checkCaptcha(e))return wx.showToast({icon:"none",title:"请正确输入收到的六位验证码"});if(this.validateBase()){var n={countryCode:a,mobile:o,captcha:e};this._beforeLogin(),h.loginBySms(n).then(()=>this.handleLoginSuccess()).catch(t=>{if(this._loginFail(),135200018===t.code||135200019===t.code)return this.configDialog();wx.showToast({icon:"none",title:t.msg||"服务请求出错，请稍后再试"})})}}},validateForm(){return!this.data.loginBtn.wxDisabled&&this.validateBase()},wxLogin(t){a.platform.nativeMobileCallback(t).then(t=>{var{detail:o}=t;if(this.validateForm()){this.beginWxLogin(),this.loginLoading();var e={code:o.code,encryptedData:o.encryptedData,iv:o.iv,appId:d.getAppId(),sessionId:d.getSessionId(),bizDataMap:{from_params:Object(i.a)()}};h.loginByWx(e).then(()=>this.handleLoginSuccess("wxLogin")).catch(t=>{if(this._loginFail(t,"wxLogin"),-9999===t.code){var o=t.res&&t.res.data||{};if((135200018===o.code||135200019===o.code)&&o.mobile)return this.configDialog(!0,{mobile:o.mobile,countryCode:o.countryCode})}var e=t.msg||t.message||t.errMsg||"服务请求出错，请稍后再试";135000049===t.code&&(e="微信授权失败，请重启小程序重新授权"),wx.showToast({icon:"none",title:e})})}}).catch(t=>{var{disagree:o}=t;o||wx.showToast({icon:"none",title:"微信授权失败"}),this.resetWxLogin()})},wxLoginError(){},handleLoginSuccess(t){return void 0===t&&(t=""),d.login().then(()=>d.syncAuthState({source:"native",typeList:["mobile"]}).then(()=>{this._loginSuccess(t),this.loginRedirect()}))},beginWxLogin(){this.setYZData({"loginBtn.wxDisabled":!0})},resetWxLogin(){this.setYZData({"loginBtn.wxDisabled":!1})},fetchCaptcha(){var{captcha:t,formData:o}=this.data;60===t.countdown&&(this._checkMobile(o.mobile)?e.e("packages/async-main/chunk").then(e.bind(null,"ORXP")).then(e=>{var{default:a}=e;a({bizType:7,onSuccess:e=>{var a=t.times;h.fetchCode({mobile:o.mobile,ticket:e},a,()=>{this._countDownForCaptchaCode(),this.setYZData({"captcha.btnStyle":"countdown","captcha.textStyle":"acc-code__btn--disabled","captcha.times":a})},t=>{var o=t.msg||"服务请求失败，请稍后再试";wx.showToast({icon:"none",title:o})})}})}):wx.showToast({icon:"none",title:"请输入正确的手机号"}))},bindMobileInput(t){this.setYZData({"formData.mobile":t.detail,"loginBtn.disabled":!(t.detail&&this.data.formData.captcha)})},bindCaptchaInput(t){this.setYZData({"formData.captcha":t.detail,"loginBtn.disabled":!(t.detail&&this.data.formData.mobile)})},_checkMobile:t=>!(!t||11!==t.length),_checkCaptcha:t=>!(!t||6!==t.length),_countDownForCaptchaCode(){var{countdown:t}=this.data.captcha;0!==t?(t--,this.setYZData({"captcha.countdown":t,"captcha.text":"已发送("+t+"s)"}),this.data.captcha.timer=setTimeout(()=>{this._countDownForCaptchaCode()},1e3)):this.setYZData({"captcha.countdown":60,"captcha.text":"重新发送","captcha.btnStyle":"","captcha.textStyle":"acc-code__btn--enabled"})},_beforeLogin(){this.loginLoading(),this.setYZData({"loginBtn.disabled":!0})},_afterLogin(){},_loginSuccess(t){void 0===t&&(t=null),wx.hideLoading(),wx.showToast({title:"登录成功",icon:"success",mask:!1}),"wxLogin"===t&&this.resetWxLogin()},_loginFail(t,o){void 0===o&&(o=null),wx.hideLoading();var{mobile:e,captcha:a,countryCode:n,wxMobile:i}=this.data.formData,s=!(e&&a),c=n,r=i;if(t){var{res:l}=t;l&&l.data&&l.data.countryCode&&(c=l.data.countryCode,r=l.data.mobile)}this.setYZData({"loginBtn.disabled":s,"formData.countryCode":c,"formData.wxMobile":r}),"wxLogin"===o&&this.resetWxLogin()},handleAgreementChange(t){this.setYZData({"formData.isProtocolAgreed":t.detail})},loginLoading(t){void 0===t&&(t="正在登录..."),wx.showLoading({title:t,mask:!0})}}},Zoiv:function(t,o,e){e.d(o,"a",function(){return i});e("qako"),e("9ZMt");var a=e("rx2o");a.g,a.e,a.d,a.f;function n(){return e.e("packages/async-main/chunk").then(e.t.bind(null,"HsSF",7)).then(t=>{var{InvokeProtocol:o}=t;return new o})}function i(){return{auth:function(t){var{needSkipSigned:o}=void 0===t?{}:t;return n().then(t=>t.auth({bizType:"vip-bespoke",needSkipSigned:o}))},close:()=>n().then(t=>t.close())}}},"eA/s":function(t,o,e){var a=e("Fcif"),n=e("esrA"),i=Object(n.a)({a:{p:[{routes:["/packages/account/login-page"],containers:[{contentType:"module",contents:["b2-0","b2-1"]}],modules:[]}]},m:[["b2-0","@passport-tee/account-login",{w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b2-1","@passport-tee/protocol",null,{properties:{noAutoAuth:!0}}]],e:[["@passport-tee/account-login",{d:"appId;4;kdtId;4",wc:"UserAuthorize"}],["@passport-tee/protocol",{d:"cloudDesignConfig;4",w:"ProtocolPopup;ProtocolContent;CloudProtocolContent",wc:"ProtocolContent;CloudProtocolContent",p:"invokeProtocolCloud",pi:"invokeAuthCloud"}]]}),s=e("9ZMt"),c=e("6ezl"),r=e.n(c);class l{constructor(t){var{ctx:o}=t;this.ctx=o}}l.widgets={Main:r.a};var h=e("QxN7");var d=e("3tIB"),u=e.n(d),g=e("6gbR"),p=e.n(g),m=e("buYW"),f=e.n(m),b=e("PMWY"),v=e.n(b);class w extends class extends class{constructor(t){this.ctx=t.ctx}resolveProtocol(){return this.__protocolPs||(this.__protocolPs=e.e("packages/async-main/chunk").then(e.t.bind(null,"HsSF",7)).catch(t=>{throw this.__protocolPs=void 0,h.platform.authLogger.logSkynet("Resolve protocol failed",{errMsg:Object(h.getErrorMsg)(t),err:t}),t})),this.__protocolPs}invokeProtocol(){return this.resolveProtocol().then(t=>new t.InvokeProtocol({source:"@ext/protocol_"+Date.now()}))}}{}{constructor(t){super(t),this.initCloudData()}initCloudData(){}}w.widgets={ProtocolPopup:p.a,ProtocolContent:f.a,CloudProtocolContent:v.a,InjectProtocol:u.a};var x={config:i,builtinBundle:{"@passport-tee/account-login":l,"@passport-tee/protocol":w}},y=s.default.getGlobal("ranta-app-runtime"),D=y.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/account/login-page"},x),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:y,tee:s.default,usedLifecycles:[]});s.default.page({mixins:[D,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(t){var o="";this._pageStyle.endsWith(";")||(o=";"),this._pageStyle=this._pageStyle+o+t}}}]})},jJo6:function(t,o,e){}}; 
 			}); 
		__wxRoute = 'packages/account/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/@vant/weapp/dist/button/index.js';	define("packages/account/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/account/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/account/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/@vant/weapp/dist/cell/index.js';	define("packages/account/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/account/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/account/@vant/weapp/dist/field/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/@vant/weapp/dist/field/index.js';	define("packages/account/@vant/weapp/dist/field/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KF13",Object.assign({},require("~/v.js").modules,{KF13:function(e,a,t){t.r(a);var i=t("6MKc"),l=t("py6f"),s={value:{type:String,observer(e){e!==this.value&&(this.setData({innerValue:e}),this.value=e)}},placeholder:String,placeholderStyle:String,placeholderClass:String,disabled:Boolean,maxlength:{type:Number,value:-1},cursorSpacing:{type:Number,value:50},autoFocus:Boolean,focus:Boolean,cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean},r={type:{type:String,value:"text"},password:Boolean,confirmType:String,confirmHold:Boolean,alwaysEmbed:Boolean},o={autoHeight:Boolean,fixed:Boolean,showConfirmBar:{type:Boolean,value:!0},disableDefaultPadding:{type:Boolean,value:!0}};Object(l.a)({field:!0,classes:["input-class","right-icon-class","label-class"],props:Object.assign(Object.assign(Object.assign(Object.assign({},s),r),o),{size:String,icon:String,label:String,error:Boolean,center:Boolean,isLink:Boolean,leftIcon:String,rightIcon:String,autosize:null,required:Boolean,iconClass:String,clickable:Boolean,inputAlign:String,customStyle:String,errorMessage:String,arrowDirection:String,showWordLimit:Boolean,errorMessageAlign:String,readonly:{type:Boolean,observer:"setShowClear"},clearable:{type:Boolean,observer:"setShowClear"},clearTrigger:{type:String,value:"focus"},border:{type:Boolean,value:!0},titleWidth:{type:String,value:"6.2em"},clearIcon:{type:String,value:"clear"},extraEventParams:{type:Boolean,value:!1}}),data:{focused:!1,innerValue:"",showClear:!1},created(){this.value=this.data.value,this.setData({innerValue:this.value})},methods:{formatValue(e){var{maxlength:a}=this.data;return-1!==a&&e.length>a?e.slice(0,a):e},onInput(e){var{value:a=""}=e.detail||{},t=this.formatValue(a);return this.value=t,this.setShowClear(),this.emitChange(Object.assign(Object.assign({},e.detail),{value:t}))},onFocus(e){this.focused=!0,this.setShowClear(),this.$emit("focus",e.detail)},onBlur(e){this.focused=!1,this.setShowClear(),this.$emit("blur",e.detail)},onClickIcon(){this.$emit("click-icon")},onClickInput(e){this.$emit("click-input",e.detail)},onClear(){this.setData({innerValue:""}),this.value="",this.setShowClear(),Object(i.k)(()=>{this.emitChange({value:""}),this.$emit("clear","")})},onConfirm(e){var{value:a=""}=e.detail||{};this.value=a,this.setShowClear(),this.$emit("confirm",a)},setValue(e){this.value=e,this.setShowClear(),""===e&&this.setData({innerValue:""}),this.emitChange({value:e})},onLineChange(e){this.$emit("linechange",e.detail)},onKeyboardHeightChange(e){this.$emit("keyboardheightchange",e.detail)},emitChange(e){var a,{extraEventParams:t}=this.data;this.setData({value:e.value});var i=t?Object.assign(Object.assign({},e),{callback:e=>{a=e}}):e.value;return this.$emit("input",i),this.$emit("change",i),a},setShowClear(){var{clearable:e,readonly:a,clearTrigger:t}=this.data,{focused:i,value:l}=this,s=!1;e&&!a&&(s=!!l&&("always"===t||"focus"===t&&i));this.setData({showClear:s})},noop(){}}})}})); 
 			}); 	require("packages/account/@vant/weapp/dist/field/index.js");
 		__wxRoute = 'packages/account/components/account/simple-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/components/account/simple-popup/index.js';	define("packages/account/components/account/simple-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("Q2xU",{Q2xU:function(t,e){Component({properties:{show:{type:Boolean,default:!1},customPopupStyle:{type:String,default:""},customOverlayStyle:{type:String,default:""},customContainerStyle:{type:String,default:""}},data:{containerClass:"popup-visible-false",contentClass:"content-visible-false"},observers:{show(t){if(t)return this.setData({containerClass:"popup-visible-true"}),setTimeout(()=>{this.setData({contentClass:"content-visible-true"})},20);this.setData({contentClass:"content-visible-false"})}},methods:{handleClose(){this.triggerEvent("close")},handleOverlayTransionEnd(){this.properties.show||this.setData({containerClass:"popup-visible-false"})}}})}}); 
 			}); 	require("packages/account/components/account/simple-popup/index.js");
 		__wxRoute = 'packages/account/rt/ppt-account-login-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/rt/ppt-account-login-local/rt/Main.js';	define("packages/account/rt/ppt-account-login-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XBqp",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{StxY:function(e,t,n){n.d(t,"b",function(){return a}),n.d(t,"a",function(){return i});var a=[135200019,135200018],i=135000049},XBqp:function(e,t,n){n.r(t);var a=n("+I+c"),i=n("Fcif"),s=n("Tewj"),o=n("QxN7"),c=n("AGZf"),r=n("w2Y9"),h=n.n(r),u=n("eEab"),d=n("NQ4s"),g=n("DsbV"),l=n("YeA1"),f=["redirectUrl","navigateType","bannerDesc"],p={name:"PassportTeeLogin",data:()=>({loading:!1,showCaptcha:!1,checked:!0,passportConfig:{},native:!1,bannerDesc:"登录后，同步会员权益和订单信息跨渠道无缝体验",appId:"",kdtId:"",tabPathList:[]}),computed:{source(){return this.passportConfig.source},btnStyle:()=>"font-size:16px;font-weight:500;"},created(){Object(l.b)(this,["appId","kdtId"])},mounted(){o.platform.getConfig().then(e=>{this.passportConfig=e}),Object(g.a)(this.kdtId).then(e=>{this.native=e});var{bannerDesc:e}=this.$getPageQuery();e&&(this.bannerDesc=e)},methods:{showToast(e){Object(c.a)(Object(i.a)({ref:this.$refs["passport-tee-login-toast"],zIndex:10001},e))},handleShowToast(e){this.showToast(e)},handleDisabelLogin(){this.showToast({message:"请先勾选协议"})},handleGetPhone(e){this.loading=!0,o.platform.nativeMobileCallback({detail:e}).then(e=>{var{detail:t}=e;return u.a.loginByMpNative({data:Object(i.a)({},t,{signed:this.checked}),appId:this.appId,open:this.openPage})}).then(e=>{this.$emit("on-success",{mobile:e.mobile}),this.loginSuccess(),this.loading=!1}).catch(e=>{e&&e.disagree&&this.showToast({message:"获取手机号失败"}),this.loading=!1})},handleSubmit(e){this.loading=!0,u.a.loginByYouzan(e,this.openPage).then(e=>{this.$emit("on-success",e),this.handleCloseCaptcha(),this.loginSuccess(),this.loading=!1}).catch(()=>{this.loading=!1})},loginSuccess(){n.e("packages/async-tee/chunk").then(n.bind(null,"JvWB")).then(e=>e.default).then(e=>e.forceLogin().then(()=>{this.showToast({message:"登录成功",type:"success"}),setTimeout(()=>{var e=this.$getPageQuery(),{redirectUrl:t,navigateType:n}=e,i=Object(a.a)(e,f);if(n&&"back"!==n&&t){var o="navigateTo"===n?"navigate":n,c=this.ctx.dmc[o];if(c)return c(i?h.a.add(t,i):t);this.ctx.dmc.back()}else if(!n&&t){var r="redirectTo";this.tabPathList.find(e=>-1!==t.indexOf(e))&&(r="switchTab"),this.ctx.dmc[r](i?h.a.add(t,i):t)}else this.ctx.dmc.back();s.default.trigger("passport-tee-auth-success",{})},1e3)}))},handleShowCaptcha(){if(!this.checked)return this.handleDisabelLogin();this.showCaptcha=!0},handleCloseCaptcha(){this.showCaptcha=!1},handleAgreementChange(e){this.checked=e},handleViewAgreement(){this.ctx.dmc.navigate(d.c)},openPage(e){this.ctx.dmc.navigate(e)}},ud:!0},b=n("9ZMt");t.default=b.default.component(p)},eEab:function(e,t,n){n.d(t,"c",function(){return p}),n.d(t,"b",function(){return b});var a=n("bb6g"),i=n("QxN7"),s=n("9ZMt"),o=n("NbSj"),c=n("AGZf"),r=n("MTUV"),h=n("P/w+"),u=n("NQ4s"),d=n("StxY"),g=i.platform.authLogger;function l(e,t,r,h,l){var f=e&&e.response||e,p=Object(a.__assign)(Object(a.__assign)({},f),{data:Object(a.__assign)(Object(a.__assign)({},f.data),l),errMsg:Object(i.getErrorMsg)(f)||"登录失败，请稍后重试"});g.logAll({logName:"授权-手机号登录失败",logData:{err:p,type:t,env:s.default.getEnv()}});return function(){if(p.code===d.a)return n.e("packages/async-tee/chunk").then(n.bind(null,"JvWB")).then(function(e){return e.default}).then(function(e){return e.forceLogin().finally(function(){throw p.errMsg="解密失败，请稍后重试",p})});if(-1!==d.b.indexOf(p.code)){var e=p.data;return i.platform.getConfig("name").then(function(t){var n=e.mobile.replace(/^(\d{3})(\d{4})(.*)$/,"$1****$3");return"function"==typeof h&&h(),o.a.confirm({title:"",message:"手机号"+n+"已与其他"+t+"账号绑定",confirmButtonText:"继续登录",cancelButtonText:"换个账号",zIndex:20009}).then(function(){throw r("https://uic.youzan.com/passport/mobile/dispatch?&mobile="+e.mobile+"&countryCode="+encodeURIComponent(e.countryCode||u.a)),p})})}return Promise.reject(p)}().catch(function(e){throw e&&e.errMsg&&setTimeout(function(){c.a.clear(),Object(c.a)({message:e.errMsg,type:"fail",zIndex:20010,duration:2e3})},200),e})}function f(e){return i.platform.getConfig("source").then(function(t){return Object(h.c)({mobile:e.mobile,captcha:e.code,countryCode:u.a,signed:e.signed||!1,source:t})})}function p(e,t){return(e.code?f(e):Object(h.b)(e)).then(function(){return{mobile:e.mobile}}).catch(function(n){return l(n,"yz",t,null,e)})}function b(e){var t=e.data,n=e.appId,o=e.open,c=e.hideLoading;return i.platform.getConfig("source").then(function(e){return Object(r.a)(Object(a.__assign)(Object(a.__assign)({},t),{platformName:s.default.getEnv(),source:e,signed:!0,appId:n})).catch(function(e){return l(e,"native",o,c,t)})})}t.a={loginByCode:f,loginByPassword:function(e){return i.platform.getConfig("source").then(function(t){return Object(h.b)(Object(a.__assign)({countryCode:u.a,signed:!1,sourceCode:t},e))})},loginByYouzan:p,loginByMpNative:b}}})); 
 			}); 	require("packages/account/rt/ppt-account-login-local/rt/Main.js");
 		__wxRoute = 'packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js';	define("packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("snwG",Object.assign({},require("~/v.js").modules,{snwG:function(e,t,r){r.r(t);var u={props:{noAutoAuth:{type:Boolean,default:!1},zIndex:{type:Number,default:10001}},ud:!0},n=r("9ZMt");t.default=n.default.component(u)}})); 
 			}); 	require("packages/account/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js");
 		__wxRoute = 'packages/account/settings/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/settings/index.js';	define("packages/account/settings/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kvQk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{kvQk:function(e,t,a){a.r(t);var r=a("qJXH"),s=getApp();Object(r.b)({data:{src:""},onLoad(){this.setYZData({src:"https://uic.youzan.com/passport/settings"}),wx.setNavigationBarTitle({title:"账号与安全"})},handleMessage(e){var{data:t=[]}=e.detail;t.filter(e=>"user-authorize:authorize-change"===e.type).map(e=>(delete e.type,e)).length&&s.syncAuthState()}})}})); 
 			}); 	require("packages/account/settings/index.js");
 		__wxRoute = 'packages/account/bind-new/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/bind-new/index.js';	define("packages/account/bind-new/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("OnnU",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{OnnU:function(e,r,t){t.r(r);var s=t("qJXH");Object(s.b)({data:{src:""},onLoad(e){void 0===e&&(e={});var r=[];Object.keys(e).forEach(t=>{r.push(t+"="+encodeURIComponent(e[t]))}),this.setYZData({src:"https://uic.youzan.com/passport/mobile?"+r.join("&")}),wx.setNavigationBarTitle({title:"手机号绑定"})}})}})); 
 			}); 	require("packages/account/bind-new/index.js");
 		__wxRoute = 'packages/account/to-bind/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/to-bind/index.js';	define("packages/account/to-bind/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lUgz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{lUgz:function(e,t,r){r.r(t);var s=r("qJXH");Object(s.b)({data:{src:""},onLoad(e){void 0===e&&(e={});var t=[];Object.keys(e).forEach(r=>{t.push(r+"="+encodeURIComponent(e[r]))}),this.setYZData({src:"https://uic.youzan.com/passport/mobile/dispatch?"+t.join("&")}),wx.setNavigationBarTitle({title:"手机号绑定"})}})}})); 
 			}); 	require("packages/account/to-bind/index.js");
 		__wxRoute = 'packages/account/bind-update/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/bind-update/index.js';	define("packages/account/bind-update/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WaDb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{WaDb:function(t,r,s){s.r(r);var a=s("qJXH");Object(a.b)({data:{src:""},onLoad(){this.setYZData({src:"https://uic.youzan.com/passport/bind/dispatch"}),wx.setNavigationBarTitle({title:"更换手机号"})}})}})); 
 			}); 	require("packages/account/bind-update/index.js");
 		__wxRoute = 'packages/account/login/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/login/index.js';	define("packages/account/login/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GGSO",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EFhr:function(e,t,n){n.d(t,"a",function(){return r});var o=n("Fcif"),a=n("jA1y"),c=n("a/Yq");function r(e,t){return function(e,t){void 0===e&&(e={});var n=Object(c.a)(t);return Object(a.c)(Object(o.a)({config:{skipShopInfo:!0},method:"POST",header:Object(o.a)({"content-type":"application/x-www-form-urlencoded"},n.header),origin:"uic",data:{}},e))}({origin:"uic",pathname:"/passport/login/wx.json",path:"/passport/login/wx.json",data:e},t)}},GGSO:function(e,t,n){n.r(t);var o=n("Fcif"),a=n("WRHT"),c=n("qJXH"),r=n("MR+3"),i=getApp(),s="/pages/home/dashboard/index";Object(c.b)(Object(o.a)({data:{pageText:{tips:"为了你的资产安全请绑定手机号"},formData:{countryCode:"+86",mobile:"",wxMobile:"",captcha:"",captchaTime:null,isProtocolAgreed:!1},captcha:{text:"获取验证码",code:"",times:1,countdown:60,textStyle:"acc-code__btn--enabled",btnStyle:"",timer:null},loginBtn:{text:"登录",disabled:!0,wxDisabled:!1,wxText:"手机号快速登录",btnStyle:"font-size:16px;font-weight:500;"},redirect:{logined:s,navigateType:"redirectTo"},showWxButton:!0},onLoad(e){var{redirectUrl:t}=e;e.encodeRedirectUrl&&(t=decodeURIComponent(e.encodeRedirectUrl)),t&&this.setYZData({"redirect.logined":t}),e.navigateType&&this.setYZData({"redirect.navigateType":e.navigateType}),wx.setNavigationBarTitle({title:"验证码登录"}),i.checkSessionWithWx().catch(()=>{}),this.setYZData({showWxButton:Object(a.b)()}),this.watchProtocolAgree()},detached(){this.detachedProtocol()},loginRedirect(){var{logined:e,navigateType:t}=this.data.redirect,n={},a=e===s&&"navigateBack"!==t?"switchTab":t;return"navigateBack"!==a?n.url=e:n.delta=1,wx[a](Object(o.a)({},n,{success:()=>{},fail:()=>{wx.showToast({icon:"none",title:"登录跳转失败，请关闭小程序重新登录。"})}}))}},r.a))},NERQ:function(e,t,n){var o=[],a={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},c=Object.assign({},a);var r=e=>(e=Object.assign(Object.assign({},c),e),new Promise((t,n)=>{var a,c=(("function"==typeof e.context?e.context():e.context)||(a=getCurrentPages())[a.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,c&&(c.setData(Object.assign({callback:(e,o)=>{"confirm"===e?t(o):n(o)}},e)),wx.nextTick(()=>{c.setData({show:!0})}),o.push(c))}));r.alert=e=>r(e),r.confirm=e=>r(Object.assign({showCancelButton:!0},e)),r.close=()=>{o.forEach(e=>{e.close()}),o=[]},r.stopLoading=()=>{o.forEach(e=>{e.stopLoading()})},r.currentOptions=c,r.defaultOptions=a,r.setDefaultOptions=e=>{c=Object.assign(Object.assign({},c),e),r.currentOptions=c},r.resetDefaultOptions=()=>{c=Object.assign({},a),r.currentOptions=c},r.resetDefaultOptions(),t.a=r},WRHT:function(e,t,n){n.d(t,"b",function(){return a});var o=n("z24M");var a=()=>{var e=getApp().getSystemInfoSync();return!Object(o.a)("transactionWeappFlag")&&(!e.environment||"wxwork"!==e.environment||"ios"!==e.platform)};t.a=function(e){void 0===e&&(e={});var t=getCurrentPages();e=Object.assign({selector:"#account-wx-login",context:t.length?t[t.length-1]:null},e);var{context:n}=e;if(!n||!n.selectComponent)throw new Error("context is required");var o=n.selectComponent(e.selector);if(!o)throw new Error("Can not find the selector "+e.selector);e.selectComponent=o,o.wxLogin&&o.wxLogin(e)}}})); 
 			}); 	require("packages/account/login/index.js");
 		__wxRoute = 'packages/account/login-dialog/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/login-dialog/index.js';	define("packages/account/login-dialog/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("N43w",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"1I83":function(e){e.exports=JSON.parse("{\"design\":[{\"type\":\"config\",\"profile\":{\"protocolEcloudType\":0,\"shopPrivacyCode\":[\"SHOP_USER_PRIVACY\"],\"theme\":\"#07c160\",\"agreeBtn\":\"允许\",\"bottomExtHeight\":0,\"buttonBorderRaduis\":0,\"showCancelButton\":true,\"showYouzanUserPrivacy\":true,\"showYouzanUserUse\":true}}]}")},N43w:function(e,t,o){o.r(t);var n=o("qJXH"),r=o("WRHT"),a=o("9Bnu"),c=o("zZvV"),u=o("Zoiv"),i=getApp();Object(n.b)(c.a,{data:{show:!1,popupShow:!1},onLoad(e){this.YunProtocol=Object(u.a)(),wx.showToast({icon:"none",title:"query:"+JSON.stringify(e)}),wx.setNavigationBarTitle({title:"弹层对话登录"}),this.handleGetCloudUserInfo(),this.onAsync("app:account:authorize:custom-protocol-need-show",e=>new Promise(e=>{setTimeout(()=>{e(!0)},1e3)})),this.onAsync("app:account:authorize:custom-protocol-agree",e=>{wx.showToast({icon:"none",title:"agree:"+e})})},getProtocol:()=>o.e("packages/async-main/chunk").then(o.t.bind(null,"HsSF",7)).then(e=>{var{InvokeProtocol:t}=e;return new t}),openProtocol(){this.getProtocol().then(e=>{e.auth().then(void 0,void 0)})},openProtocolYun(){this.YunProtocol.auth().then(void 0,void 0)},loginSuccess(){},onAccountClose(){this.setYZData({accountLogin:!1,show:!1})},handleSuccess(e){Object(a.a)().then(e=>{})},handleFail(e){},openLoginDialog(){this.setYZData({show:!0})},loginBywxAuthorize(e){var t={event:e};return Object(r.a)(t)},handleGetCloudUserInfo(){var e=this.getYunSdk();e.app.getUserInfo().then((e,t)=>{}),e.app.getUserInfo().then((e,t)=>{}),e.app.getUserInfo().then((e,t)=>{}),e.app.getUserInfo().then((e,t)=>{}),e.app.getUserInfo().then((e,t)=>{})},handleGetUserInfo(){i.getUserInfo(e=>{},e=>{})},handleToLoginPage(){this.getYunSdk().navigate("login",{redirectUrl:"/packages/account/login-dialog/index"},"redirectTo")},handleToLoginPageByParams(){this.getYunSdk().navigate("login",{redirectUrl:"/packages/account/login-dialog/index",encodeRedirectUrl:encodeURIComponent("/packages/account/login-dialog/index?name=gentean&age=10")},"redirectTo")},getYunSdk:()=>getApp().getYouZanYunSdk(),showSimplePopup(){this.setYZData({popupShow:!0})},closeSimplePopup(){this.setYZData({popupShow:!1})}})},WRHT:function(e,t,o){o.d(t,"b",function(){return r});var n=o("z24M");var r=()=>{var e=getApp().getSystemInfoSync();return!Object(n.a)("transactionWeappFlag")&&(!e.environment||"wxwork"!==e.environment||"ios"!==e.platform)};t.a=function(e){void 0===e&&(e={});var t=getCurrentPages();e=Object.assign({selector:"#account-wx-login",context:t.length?t[t.length-1]:null},e);var{context:o}=e;if(!o||!o.selectComponent)throw new Error("context is required");var n=o.selectComponent(e.selector);if(!n)throw new Error("Can not find the selector "+e.selector);e.selectComponent=n,n.wxLogin&&n.wxLogin(e)}},jQ93:function(e,t,o){var n=o("rmWm"),r=o.n(n).a,a=o("YIkY"),c=o.n(a).a;function u(e){return!0==(null!=(t=e)&&"object"==typeof t&&!1===Array.isArray(t))&&"[object Object]"===Object.prototype.toString.call(e);var t}var i=function(e){var t,o;return!1!==u(e)&&"function"==typeof(t=e.constructor)&&!1!==u(o=t.prototype)&&!1!==o.hasOwnProperty("isPrototypeOf")};t.a=function(e){var t,o=c(e);if("object"!==o&&"array"!==o)return r(e);for(var n=[],a=[{value:e,key:void 0,ctx:null}],u=function(){var e=a.shift(),{value:o,key:u,ctx:s}=e;n.forEach(e=>{if(e===o)throw new Error("Deep copy circular structure")});var{value:l,needCycle:p}=function(e){switch(c(e)){case"object":return i(e)?{value:new e.constructor,needCycle:!0}:{value:e,needCycle:!1};case"array":return{value:new e.constructor,needCycle:!0};default:return{value:r(e),needCycle:!1};}}(o);s?s[u]=l:t=l,p&&n.push(o),p&&Object.keys(o).forEach(e=>{a.push({value:o[e],key:e,ctx:l})})};a.length>0;)u();return t}},rx2o:function(e,t,o){o.d(t,"b",function(){return c}),o.d(t,"c",function(){return u}),o.d(t,"h",function(){return i}),o.d(t,"a",function(){return s}),o.d(t,"g",function(){return l}),o.d(t,"e",function(){return p}),o.d(t,"d",function(){return h}),o.d(t,"f",function(){return g}),o.d(t,"l",function(){return f}),o.d(t,"j",function(){return v}),o.d(t,"i",function(){return y}),o.d(t,"m",function(){return m}),o.d(t,"k",function(){return w}),o.d(t,"n",function(){return S});var n=o("jQ93"),r=o("1I83"),a=()=>o.e("packages/async-main/chunk").then(o.t.bind(null,"HsSF",7)),c="PLATFORM_USER_PRIVACY",u="PLATFORM_USER_USE",i="SHOP_USER_PRIVACY",s={NOT_BESPOKE:{code:1001,msg:"该商家没有定制协议"},USER_DISAGREE:{code:1002,msg:"用户拒绝签署协议"}},l="app:account:authorize:custom-ui-protocol-show",p="app:account:authorize:custom-ui-protocol-close",h="app:account:authorize:custom-ui-protocol-agree",g="app:account:authorize:custom-ui-protocol-disagree",d=()=>{try{var{design:e=[]}=r||{};return Object(n.a)(e[0].profile||{})}catch(e){return{}}},f=()=>1===d().protocolEcloudType,v=function(e){var{ignoreCache:t=!1}=void 0===e?{}:e,{protocolEcloudType:o}=d();return 1===o?Promise.resolve((()=>{var{protocolEcloudType:e,shopPrivacyCode:t,showYouzanUserPrivacy:o,showYouzanUserUse:n}=d();if(1===e){var r=Array.isArray(t)?t:[t];return o&&r.push(c),n&&r.push(u),r}return[]})()):a().then(e=>{var{getProtocolData:o}=e;return o(void 0,{ignoreCache:t}).then(e=>{var{protocolCode:t}=e;return t})})},y=()=>new Promise(e=>{v().then(t=>{a().then(o=>{var{getProtocolData:n}=o;n(t).then(t=>{var{protocolData:o}=t;e(o)})})})}),m=()=>y().then(e=>a().then(t=>{var{protocolSign:o}=t;return o(e.map(e=>e.agreementTplId))})),w=e=>{if(f()){var{theme:t,agreeBtn:o,buttonBorderRaduis:n,showCancelButton:r,bottomExtHeight:a}=d();e.isUIComponent=!0,e.theme=t,e.yunBottomExtHeight=a||0,e.btnConfig.agreeBtn=o,e.btnConfig.hideDisagree=!r,e.btnConfig.customStyle=n?"border-radius: "+n+"px !important;":""}return e},S=function(e,t,o){if(void 0===o&&(o=[]),f())return e.triggerAsync(t,...o)}},zZvV:function(e,t,o){var n=o("8B9M"),r=o("qako"),a={getYunSdk:()=>Object(n.a)().getYouZanYunSdk(),onAsync(e,t,o){var a=Object(n.a)();o=o||this||{},r.a.onAsync.apply(a,[e,t,o])},offAsync(e,t,o){r.a.offAsync.apply(Object(n.a)(),[e,t,o||this||{}])},triggerAsync(){for(var e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o];return r.a.triggerAsync.apply(Object(n.a)(),t)}};t.a=a}})); 
 			}); 	require("packages/account/login-dialog/index.js");
 		__wxRoute = 'packages/account/login-page';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/account/login-page.js';	define("packages/account/login-page.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nmjl",Object.assign({},require("./c.js").modules,require("~/v.js").modules,{"3tIB":function(n,u){},"6ezl":function(n,u){},"6gbR":function(n,u){},PMWY:function(n,u){},buYW:function(n,u){},nmjl:function(n,u,e){e.r(u);e("eA/s"),e("jJo6")}})); 
 			}); 	require("packages/account/login-page.js");
 	