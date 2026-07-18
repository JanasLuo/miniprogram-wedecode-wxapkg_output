/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx22=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx22:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
function gz$gwx22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_1)return __WXML_GLOBAL__.ops_cached.$gwx22_1
__WXML_GLOBAL__.ops_cached.$gwx22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([[6],[[7],[3,'classes']],[3,'root']])
Z([[7],[3,'closeOnClickOverlay']])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'clickOverlay',[[8],'en',[1,'onClickOverlay']]]])
Z([[7],[3,'duration']])
Z([[7],[3,'overlay']])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[6],[[7],[3,'classes']],[3,'header']])
Z([3,'title'])
Z([[7],[3,'title']])
Z([3,'description'])
Z([[7],[3,'description']])
Z(z[0])
Z([[7],[3,'isMulti']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'options']])
Z(z[20])
Z(z[0])
Z(z[1])
Z([[8],'select',[[8],'en',[1,'onSelect']]])
Z([[7],[3,'item']])
Z([[7],[3,'optionsAlign']])
Z([3,'options-class'])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z(z[0])
Z(z[1])
Z(z[26])
Z(z[22])
Z(z[28])
Z(z[29])
Z([[7],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_1);return __WXML_GLOBAL__.ops_cached.$gwx22_1
}
function gz$gwx22_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_2)return __WXML_GLOBAL__.ops_cached.$gwx22_2
__WXML_GLOBAL__.ops_cached.$gwx22_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'option'])
Z([[7],[3,'options']])
Z(z[0])
Z([3,'_p'])
Z([[6],[[7],[3,'classes']],[3,'option']])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelect']],[[8],'args',[[4],[[5],[[5],[[7],[3,'option']]],[[7],[3,'index']]]]]]])
Z([3,'button'])
Z([3,'0'])
Z([[6],[[7],[3,'option']],[3,'name']])
Z([[6],[[7],[3,'option']],[3,'description']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_2);return __WXML_GLOBAL__.ops_cached.$gwx22_2
}
function gz$gwx22_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_3)return __WXML_GLOBAL__.ops_cached.$gwx22_3
__WXML_GLOBAL__.ops_cached.$gwx22_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'bgColor']])
Z([[7],[3,'isSimpleStyle']])
Z(z[1])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c VhOxcH'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-0']]])
Z(z[0])
Z([3,'true'])
Z([3,'b18-0'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-1']]])
Z(z[0])
Z(z[8])
Z([3,'b18-1'])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-11']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-11'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-2']]])
Z(z[0])
Z(z[8])
Z([3,'b18-2'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-4']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-4'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-7']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-7'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-23']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-23'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-24']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-24'])
Z(z[14])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-9']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-9'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-16']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-16'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-10']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-10'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-15']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-15'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-5']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-5'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-8']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-8'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-22']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-22'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-20']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-20'])
Z(z[14])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-19']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-19'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-25']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-25'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-27']]]])
Z(z[0])
Z(z[8])
Z([3,'b18-27'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b18-26']]]])
Z(z[0])
Z([1,true])
Z(z[8])
Z([3,'b18-26'])
Z(z[0])
Z([3,'van-toast'])
Z(z[87])
Z(z[0])
Z([3,'van-dialog'])
Z(z[87])
Z(z[2])
Z(z[0])
Z([3,'#ffffff'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_3);return __WXML_GLOBAL__.ops_cached.$gwx22_3
}
function gz$gwx22_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_4)return __WXML_GLOBAL__.ops_cached.$gwx22_4
__WXML_GLOBAL__.ops_cached.$gwx22_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'prior-use-pop'])
Z([[8],'clickOverlay',[[8],'en',[1,'onClose']]])
Z([[7],[3,'visible']])
Z(z[0])
Z(z[1])
Z([3,'get'])
Z([[8],'tap',[[8],'en',[1,'getClick']]])
Z([1,true])
Z(z[9])
Z(z[0])
Z([3,'priorUseDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_4);return __WXML_GLOBAL__.ops_cached.$gwx22_4
}
function gz$gwx22_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_5)return __WXML_GLOBAL__.ops_cached.$gwx22_5
__WXML_GLOBAL__.ops_cached.$gwx22_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-25']])
Z(z[0])
Z([3,'b18-4'])
Z(z[0])
Z(z[3])
Z(z[0])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx22_5);return __WXML_GLOBAL__.ops_cached.$gwx22_5
}
function gz$gwx22_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_6)return __WXML_GLOBAL__.ops_cached.$gwx22_6
__WXML_GLOBAL__.ops_cached.$gwx22_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showVal']])
Z([3,'cell__wrap'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-11']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'showSalesman',[[8],'en',[1,'showSalesman']]])
Z([[7],[3,'gotoUrl']])
Z([3,'b18-17'])
Z([3,'line-style'])
Z([[7],[3,'showCash']])
Z(z[3])
Z(z[4])
Z([1,false])
Z([3,'cell__item'])
Z([[8],'tap',[[9],[[8],'en',[1,'gotoUrl']],[[8],'args',[[4],[[5],[[5],[1,false]],[1,'cash']]]]]])
Z([[2,'!'],[[6],[[7],[3,'cash']],[3,'needActivated']]])
Z([3,'cell__item-left'])
Z([3,'cell__item-right'])
Z([3,'cell__icon-out'])
Z([3,'title'])
Z([3,'cell__text'])
Z([[2,'>'],[[6],[[7],[3,'cash']],[3,'money']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'cash']],[3,'money']],[1,0]],[[2,'>'],[[6],[[7],[3,'cash']],[3,'valueCard']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'cash']],[3,'valueCard']],[1,0]])
Z([[6],[[7],[3,'cash']],[3,'needActivated']])
Z([[7],[3,'showPointCard']])
Z(z[3])
Z(z[4])
Z(z[12])
Z([3,'cell__item cell__item-point'])
Z([[8],'tap',[[9],[[8],'en',[1,'gotoUrl']],[[8],'args',[[4],[[5],[[5],[1,false]],[1,'pointCard']]]]]])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[6],[[7],[3,'pointCard']],[3,'price']])
Z([[7],[3,'showCredit']])
Z(z[3])
Z(z[4])
Z(z[12])
Z(z[13])
Z([[8],'tap',[[9],[[8],'en',[1,'gotoUrl']],[[8],'args',[[4],[[5],[[5],[1,false]],[1,'creditInfo']]]]]])
Z([1,true])
Z(z[16])
Z(z[17])
Z([[7],[3,'showMemberCard']])
Z(z[3])
Z(z[4])
Z(z[12])
Z(z[13])
Z([[8],'tap',[[9],[[8],'en',[1,'gotoUrl']],[[8],'args',[[4],[[5],[[5],[1,false]],[1,'memberCard']]]]]])
Z([[2,'!'],[[6],[[7],[3,'memberCard']],[3,'needActivated']]])
Z([[2,'-'],[[7],[3,'cell__item']],[[7],[3,'left']]])
Z([[2,'-'],[[7],[3,'cell__item']],[[7],[3,'right']]])
Z(z[18])
Z(z[19])
Z([[6],[[7],[3,'memberCard']],[3,'needActivated']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_6);return __WXML_GLOBAL__.ops_cached.$gwx22_6
}
function gz$gwx22_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_7)return __WXML_GLOBAL__.ops_cached.$gwx22_7
__WXML_GLOBAL__.ops_cached.$gwx22_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'display: flex;padding: 12px;height: 144px;justify-content: space-between;background-image: url(\x27//img01.yzcdn.cn/public_files/89f7502b133d8b590b1be5866f7479c1.jpg\x27);background-repeat: no-repeat;background-size: 100% 100%;'])
Z([[7],[3,'isDefaultImage']])
Z(z[0])
Z([3,'ump-concat-button'])
Z([[6],[[7],[3,'paidPromotion']],[3,'detailUrl']])
Z([[7],[3,'navigateTo']])
Z(z[0])
Z([3,'ump-concat-box'])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx22_7);return __WXML_GLOBAL__.ops_cached.$gwx22_7
}
function gz$gwx22_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_8)return __WXML_GLOBAL__.ops_cached.$gwx22_8
__WXML_GLOBAL__.ops_cached.$gwx22_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_8);return __WXML_GLOBAL__.ops_cached.$gwx22_8
}
function gz$gwx22_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_9)return __WXML_GLOBAL__.ops_cached.$gwx22_9
__WXML_GLOBAL__.ops_cached.$gwx22_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'isWxReceipt']])
Z([3,'award-base-card'])
Z([[7],[3,'themeBackground5Style']])
Z([[6],[[7],[3,'info']],[3,'icon']])
Z(z[0])
Z([3,'_p'])
Z([3,'button'])
Z([[8],'tap',[[8],'en',[1,'selfClick']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_9);return __WXML_GLOBAL__.ops_cached.$gwx22_9
}
function gz$gwx22_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_10)return __WXML_GLOBAL__.ops_cached.$gwx22_10
__WXML_GLOBAL__.ops_cached.$gwx22_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[6],[[7],[3,'rootClass']],[3,'root']])
Z([[8],'tap',[[8],'en',[1,'click']]])
Z([[7],[3,'rootStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_10);return __WXML_GLOBAL__.ops_cached.$gwx22_10
}
function gz$gwx22_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_11)return __WXML_GLOBAL__.ops_cached.$gwx22_11
__WXML_GLOBAL__.ops_cached.$gwx22_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'isWxReceipt']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_11);return __WXML_GLOBAL__.ops_cached.$gwx22_11
}
function gz$gwx22_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_12)return __WXML_GLOBAL__.ops_cached.$gwx22_12
__WXML_GLOBAL__.ops_cached.$gwx22_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMemberGuide']])
Z([[2,'>'],[[6],[[7],[3,'benefitList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'benefit'])
Z([[7],[3,'benefitList']])
Z(z[2])
Z([3,'_p'])
Z([[2,'?:'],[[7],[3,'benefitOver3']],[1,'member-guide-benefit'],[1,'member-guide-benefit-less']])
Z([[8],'tap',[[8],'en',[1,'gotoMemberPage']]])
Z([[6],[[7],[3,'benefit']],[3,'icon']])
Z([[6],[[7],[3,'benefit']],[3,'benefitCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_12);return __WXML_GLOBAL__.ops_cached.$gwx22_12
}
function gz$gwx22_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_13)return __WXML_GLOBAL__.ops_cached.$gwx22_13
__WXML_GLOBAL__.ops_cached.$gwx22_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'clickHandle',[[8],'en',[1,'clickHandle']]])
Z([[7],[3,'formatInfo']])
Z([[7],[3,'isWxReceipt']])
Z([[7],[3,'themeColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_13);return __WXML_GLOBAL__.ops_cached.$gwx22_13
}
function gz$gwx22_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_14)return __WXML_GLOBAL__.ops_cached.$gwx22_14
__WXML_GLOBAL__.ops_cached.$gwx22_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'prior-use-base-container'])
Z([[2,'?:'],[[7],[3,'isWxReceipt']],[1,'width: 100%;'],[1,'']])
Z([[6],[[7],[3,'formatInfo']],[3,'icon']])
Z([3,'_tic'])
Z([3,'priorUseUmpDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_14);return __WXML_GLOBAL__.ops_cached.$gwx22_14
}
function gz$gwx22_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_15)return __WXML_GLOBAL__.ops_cached.$gwx22_15
__WXML_GLOBAL__.ops_cached.$gwx22_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'clickHandle',[[8],'en',[1,'clickHandle']]])
Z([[7],[3,'formatInfo']])
Z([[7],[3,'isWxReceipt']])
Z([[7],[3,'themeColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_15);return __WXML_GLOBAL__.ops_cached.$gwx22_15
}
function gz$gwx22_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_16)return __WXML_GLOBAL__.ops_cached.$gwx22_16
__WXML_GLOBAL__.ops_cached.$gwx22_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'themeBackground5Style']])
Z([[7],[3,'isWxReceipt']])
Z([3,'coupon'])
Z([3,'goods'])
Z([[2,'?:'],[[7],[3,'isWxReceipt']],[1,'padding-left: 0;'],[1,'']])
Z([[7],[3,'showCouponInfo']])
Z(z[0])
Z([3,'var(--ump-price, #323233)'])
Z([1,30])
Z([[7],[3,'curCouponText']])
Z([1,100])
Z([1,12])
Z([[7],[3,'showGoodsInfo']])
Z([3,'_p'])
Z([[8],'tap',[[9],[[8],'en',[1,'clickGoods']],[[8],'args',[[4],[[5],[[7],[3,'goodsInfo']]]]]]])
Z([3,'display: flex'])
Z([3,'content'])
Z([[12],[[7],[3,'isNotUndefined']],[[5],[[6],[[7],[3,'goodsInfo']],[3,'curPrice']]]])
Z(z[0])
Z([3,'券后价'])
Z([[2,'+'],[[6],[[7],[3,'goodsInfo']],[3,'curPrice']],[1,'']])
Z(z[0])
Z([[2,'+'],[[6],[[7],[3,'goodsInfo']],[3,'price']],[1,'']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'curGoods']])
Z(z[24])
Z(z[14])
Z([3,'goods-item'])
Z([[8],'tap',[[9],[[8],'en',[1,'clickGoods']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'preferential'])
Z([[2,'!'],[[7],[3,'showCouponInfo']]])
Z(z[0])
Z(z[8])
Z(z[9])
Z(z[10])
Z([1,90])
Z(z[12])
Z(z[33])
Z(z[0])
Z(z[14])
Z([3,'button'])
Z([[8],'tap',[[8],'en',[1,'clickBtn']]])
Z([[7],[3,'loading']])
Z([1,true])
Z([3,'small'])
Z([[7],[3,'showDownTime']])
Z(z[0])
Z(z[14])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([[7],[3,'downTime']])
Z(z[46])
Z([[7],[3,'isReceived']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_16);return __WXML_GLOBAL__.ops_cached.$gwx22_16
}
function gz$gwx22_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_17)return __WXML_GLOBAL__.ops_cached.$gwx22_17
__WXML_GLOBAL__.ops_cached.$gwx22_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'themeBackground5Style']])
Z([[7],[3,'isWxReceipt']])
Z([3,'coupon'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'curCoupons']])
Z(z[4])
Z(z[0])
Z([3,'var(--ump-price, #323233)'])
Z([1,30])
Z([[7],[3,'item']])
Z([1,12])
Z(z[0])
Z([3,'_p'])
Z([3,'button'])
Z([3,'margin-top: 12px;'])
Z([[8],'tap',[[8],'en',[1,'clickBtn']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_17);return __WXML_GLOBAL__.ops_cached.$gwx22_17
}
function gz$gwx22_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_18)return __WXML_GLOBAL__.ops_cached.$gwx22_18
__WXML_GLOBAL__.ops_cached.$gwx22_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isCoupon']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z([[9],[[8],'logAttach',[[8],'en',[1,'couponLogAttach']]],[[8],'pureLog',[[8],'en',[1,'pureLog']]]])
Z([[7],[3,'info']])
Z([[7],[3,'isWxReceipt']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'navigateTo']])
Z([[7],[3,'orderNo']])
Z([[7],[3,'themeColor']])
Z(z[1])
Z(z[2])
Z([[8],'logAttach',[[8],'en',[1,'couponLogAttach']]])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx22_18);return __WXML_GLOBAL__.ops_cached.$gwx22_18
}
function gz$gwx22_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_19)return __WXML_GLOBAL__.ops_cached.$gwx22_19
__WXML_GLOBAL__.ops_cached.$gwx22_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'display: flex;padding: 12px;height: 144px;justify-content: space-between;background-image: url(\x27https://img01.yzcdn.cn/upload_files/2023/09/13/FiyphvZYtNE_n0xSxgjg2aRjddRG.png\x27);background-repeat: no-repeat;background-size: 100% 100%;'])
Z([[7],[3,'isWxReceipt']])
Z([[2,'!'],[[7],[3,'isWxReceipt']]])
Z(z[3])
Z(z[0])
Z([3,'_p'])
Z([3,'ump-concat-button'])
Z([[8],'afterContact',[[8],'en',[1,'afterContact']]])
Z([[6],[[7],[3,'info']],[3,'detailUrl']])
Z([[7],[3,'navigateTo']])
Z(z[2])
Z(z[0])
Z(z[6])
Z([3,'button'])
Z([[7],[3,'themeColor']])
Z([[8],'tap',[[8],'en',[1,'clickBtn']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_19);return __WXML_GLOBAL__.ops_cached.$gwx22_19
}
function gz$gwx22_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_20)return __WXML_GLOBAL__.ops_cached.$gwx22_20
__WXML_GLOBAL__.ops_cached.$gwx22_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'padding: 0;position: relative;justify-content: space-between;background-image: url(\x27https://img01.yzcdn.cn/upload_files/2023/09/13/FqPfGI4Cc-QljaCTOd2q5ncLMp5k.png\x27);background-repeat: no-repeat;background-size: 100% 100%;height: 120px;'])
Z([[8],'tap',[[8],'en',[1,'clickHandle']]])
Z([[7],[3,'isWxReceipt']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_20);return __WXML_GLOBAL__.ops_cached.$gwx22_20
}
function gz$gwx22_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_21)return __WXML_GLOBAL__.ops_cached.$gwx22_21
__WXML_GLOBAL__.ops_cached.$gwx22_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'themeBackground5Style']])
Z([[7],[3,'isWxReceipt']])
Z([3,'content'])
Z(z[0])
Z([[7],[3,'themeColorStyle']])
Z([3,'价值'])
Z([[7],[3,'curGoodsPrice']])
Z(z[0])
Z([3,'_p'])
Z([3,'var(--ump-main-bg, #323233)'])
Z([3,'button'])
Z([[8],'tap',[[8],'en',[1,'clickBtn']]])
Z([1,true])
Z([3,'small'])
Z([3,'color: var(--ump-main-text, #fff)'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_21);return __WXML_GLOBAL__.ops_cached.$gwx22_21
}
function gz$gwx22_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_22)return __WXML_GLOBAL__.ops_cached.$gwx22_22
__WXML_GLOBAL__.ops_cached.$gwx22_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'curInfo']])
Z([3,'_tic'])
Z([[7],[3,'isWxReceipt']])
Z([3,'container'])
Z([[6],[[7],[3,'curInfo']],[3,'desc']])
Z(z[1])
Z([3,'_p'])
Z([3,'var(--ump-main-bg, #323233)'])
Z([3,'button'])
Z([[8],'tap',[[8],'en',[1,'clickBtn']]])
Z([1,true])
Z([3,'small'])
Z([3,'color: var(--ump-main-text, #fff)'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_22);return __WXML_GLOBAL__.ops_cached.$gwx22_22
}
function gz$gwx22_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_23)return __WXML_GLOBAL__.ops_cached.$gwx22_23
__WXML_GLOBAL__.ops_cached.$gwx22_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'currentType']],[[6],[[7],[3,'PROMOTION_TYPES']],[3,'Present']]])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z([[9],[[8],'pureLog',[[8],'en',[1,'pureLog']]],[[8],'clickHandle',[[8],'en',[1,'clickImage']]]])
Z([[7],[3,'promotionInfo']])
Z([[7],[3,'isWxReceipt']])
Z([[7],[3,'themeColor']])
Z([[2,'==='],[[7],[3,'currentType']],[[6],[[7],[3,'PROMOTION_TYPES']],[3,'ActivitiesQrCode']]])
Z(z[1])
Z(z[2])
Z([[7],[3,'cloudConfig']])
Z([[8],'pureLog',[[8],'en',[1,'pureLog']]])
Z(z[5])
Z(z[6])
Z([[7],[3,'navigateTo']])
Z([[7],[3,'returnUrl']])
Z(z[7])
Z([[2,'==='],[[7],[3,'currentType']],[[6],[[7],[3,'PROMOTION_TYPES']],[3,'Wheel']]])
Z(z[1])
Z(z[2])
Z([[8],'clickHandle',[[8],'en',[1,'clickImage']]])
Z([[6],[[7],[3,'promotionInfo']],[3,'detailUrl']])
Z(z[6])
Z(z[15])
Z([[6],[[7],[3,'promotionInfo']],[3,'prizes']])
Z([[2,'==='],[[7],[3,'currentType']],[[7],[3,'DEFAULT_SHOW']]])
Z(z[1])
Z(z[2])
Z(z[2])
Z(z[11])
Z([[9],[[8],'pureLog',[[8],'en',[1,'pureLog']]],[[8],'clickBtn',[[8],'en',[1,'clickImage']]]])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[7],[3,'isCustomActivityQrcode']])
Z(z[1])
Z(z[2])
Z([3,'ump-concat-button'])
Z([[8],'afterContact',[[8],'en',[1,'afterContact']]])
Z(z[22])
Z(z[15])
Z([[2,'==='],[[7],[3,'currentType']],[[7],[3,'ImageShow']]])
Z(z[1])
Z(z[2])
Z([3,'padding: 0'])
Z([[8],'tap',[[8],'en',[1,'clickImage']]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx22_23);return __WXML_GLOBAL__.ops_cached.$gwx22_23
}
function gz$gwx22_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_24)return __WXML_GLOBAL__.ops_cached.$gwx22_24
__WXML_GLOBAL__.ops_cached.$gwx22_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[6],[[7],[3,'messageConcat']],[3,'businessId']])
Z([[7],[3,'customClass']])
Z([[8],'contact',[[8],'en',[1,'onContactBack']]])
Z([3,'contact'])
Z([[6],[[7],[3,'messageConcat']],[3,'msgImg']])
Z([[6],[[7],[3,'messageConcat']],[3,'messagePath']])
Z([[6],[[7],[3,'messageConcat']],[3,'messageTitle']])
Z([[6],[[7],[3,'messageConcat']],[3,'sessionFrom']])
Z([[6],[[7],[3,'messageConcat']],[3,'showMessageCard']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_24);return __WXML_GLOBAL__.ops_cached.$gwx22_24
}
function gz$gwx22_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_25)return __WXML_GLOBAL__.ops_cached.$gwx22_25
__WXML_GLOBAL__.ops_cached.$gwx22_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'font-calculate'])
Z([[7],[3,'containerStyle']])
Z([[7],[3,'calculating']])
Z([[6],[[7],[3,'item']],[3,'preDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_25);return __WXML_GLOBAL__.ops_cached.$gwx22_25
}
function gz$gwx22_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_26)return __WXML_GLOBAL__.ops_cached.$gwx22_26
__WXML_GLOBAL__.ops_cached.$gwx22_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'mask-background__desc'])
Z([[8],'tap',[[8],'en',[1,'jumpOut']]])
Z([3,'_tic'])
Z([3,'arrow-down'])
Z([3,'margin-left: 4px'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_26);return __WXML_GLOBAL__.ops_cached.$gwx22_26
}
function gz$gwx22_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_27)return __WXML_GLOBAL__.ops_cached.$gwx22_27
__WXML_GLOBAL__.ops_cached.$gwx22_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'price']],[1,'']])
Z([[7],[3,'decimal']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_27);return __WXML_GLOBAL__.ops_cached.$gwx22_27
}
function gz$gwx22_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_28)return __WXML_GLOBAL__.ops_cached.$gwx22_28
__WXML_GLOBAL__.ops_cached.$gwx22_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAwardV2Block']])
Z([3,'new-award'])
Z([[2,'+'],[[2,'?:'],[[7],[3,'isWxReceipt']],[1,'margin: 0;padding: 16px 0;'],[1,'']],[[7],[3,'themeVars']]])
Z([3,'award-block'])
Z(z[3])
Z([[7],[3,'awardStyle']])
Z([[2,'&&'],[[7],[3,'isWxReceipt']],[[7],[3,'haveFission']]])
Z([3,'cur'])
Z([[7],[3,'curCoupon']])
Z([3,'id'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'logAttach',[[8],'en',[1,'logAttach']]])
Z([[7],[3,'cur']])
Z([[7],[3,'isWxReceipt']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'navigateTo']])
Z([[7],[3,'orderNo']])
Z([[7],[3,'themeGeneralColor']])
Z([[6],[[7],[3,'award']],[3,'cashBack']])
Z(z[10])
Z(z[11])
Z([[7],[3,'cloudConfig']])
Z(z[12])
Z(z[19])
Z(z[14])
Z(z[16])
Z(z[18])
Z([3,'paidPromotionInfo'])
Z([[7],[3,'paidPromotionInfoList']])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[22])
Z(z[12])
Z(z[14])
Z(z[16])
Z(z[17])
Z([[7],[3,'paidPromotionInfo']])
Z([[7],[3,'returnUrl']])
Z(z[18])
Z([[7],[3,'themeTag']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-2']])
Z(z[10])
Z(z[11])
Z([[8],'showSalesman',[[8],'en',[1,'showSalesman']]])
Z(z[16])
Z([3,'b18-17'])
Z([3,'block-style'])
Z([[7],[3,'showMemberGuide']])
Z([[7],[3,'afterPayGuide']])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[16])
Z([[2,'&&'],[[7],[3,'curMember']],[[2,'!'],[[7],[3,'hideBenefitcard']]]])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[7],[3,'curMember']])
Z(z[14])
Z(z[16])
Z([[7],[3,'curPriorUse']])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[6],[[7],[3,'award']],[3,'prior']])
Z(z[14])
Z(z[15])
Z(z[16])
Z([[6],[[7],[3,'award']],[3,'credit']])
Z(z[10])
Z(z[11])
Z([[7],[3,'usePointsExpireScene']])
Z(z[22])
Z(z[12])
Z(z[71])
Z(z[14])
Z(z[16])
Z(z[18])
Z([[7],[3,'showMask']])
Z(z[10])
Z(z[11])
Z([[7],[3,'maskStyle']])
Z([[8],'jump',[[8],'en',[1,'expandAll']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_28);return __WXML_GLOBAL__.ops_cached.$gwx22_28
}
function gz$gwx22_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_29)return __WXML_GLOBAL__.ops_cached.$gwx22_29
__WXML_GLOBAL__.ops_cached.$gwx22_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'_p'])
Z([3,'paid-promotion-block'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[7],[3,'isActivityQrCode']])
Z([3,'_tic'])
Z([[7],[3,'navigateTo']])
Z([[7],[3,'paidPromotion']])
Z(z[5])
Z([[7],[3,'isWxReceipt']])
Z(z[6])
Z([[7],[3,'orderNo']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx22_29);return __WXML_GLOBAL__.ops_cached.$gwx22_29
}
function gz$gwx22_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_30)return __WXML_GLOBAL__.ops_cached.$gwx22_30
__WXML_GLOBAL__.ops_cached.$gwx22_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_30);return __WXML_GLOBAL__.ops_cached.$gwx22_30
}
function gz$gwx22_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_31)return __WXML_GLOBAL__.ops_cached.$gwx22_31
__WXML_GLOBAL__.ops_cached.$gwx22_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_31);return __WXML_GLOBAL__.ops_cached.$gwx22_31
}
function gz$gwx22_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_32)return __WXML_GLOBAL__.ops_cached.$gwx22_32
__WXML_GLOBAL__.ops_cached.$gwx22_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content-box'])
Z([3,'_tic'])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'info']],[3,'unitDesc']],[1,'']],[1,'money'],[1,'']])
Z([1,30])
Z([1,100])
Z([1,16])
Z([3,'time-container'])
Z([[7],[3,'isReceived']])
Z(z[1])
Z([3,'_p'])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([[7],[3,'downTime']])
Z([1,true])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx22_32);return __WXML_GLOBAL__.ops_cached.$gwx22_32
}
function gz$gwx22_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_33)return __WXML_GLOBAL__.ops_cached.$gwx22_33
__WXML_GLOBAL__.ops_cached.$gwx22_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'font-calculate'])
Z([3,'wrapper'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_33);return __WXML_GLOBAL__.ops_cached.$gwx22_33
}
function gz$gwx22_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_34)return __WXML_GLOBAL__.ops_cached.$gwx22_34
__WXML_GLOBAL__.ops_cached.$gwx22_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'decimal']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_34);return __WXML_GLOBAL__.ops_cached.$gwx22_34
}
function gz$gwx22_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_35)return __WXML_GLOBAL__.ops_cached.$gwx22_35
__WXML_GLOBAL__.ops_cached.$gwx22_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'3000'])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'goods-swiper'])
Z([3,'van-swiper-ref'])
Z([[8],'change',[[8],'en',[1,'onSwipeChange']]])
Z([3,'#F05F10'])
Z([3,'recommend-swipe'])
Z([[2,'>'],[[6],[[7],[3,'swpieList']],[3,'length']],[1,1]])
Z([3,'sindex'])
Z([3,'sitem'])
Z([[7],[3,'swpieList']])
Z(z[9])
Z(z[1])
Z(z[7])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'sitem']])
Z([3,'alias'])
Z(z[2])
Z([a,[1,'goods-item'],[3,' '],[[7],[3,'itemClass']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'logo']],[1,''],[1,'empty-item']]])
Z([[8],'tap',[[9],[[8],'en',[1,'goodsClick']],[[8],'args',[[4],[[5],[[5],[[7],[3,'item']]],[[7],[3,'index']]]]]]])
Z([[6],[[7],[3,'item']],[3,'logo']])
Z(z[1])
Z([[2,'<'],[[6],[[7],[3,'goodsList']],[3,'length']],[1,2]])
Z([[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'price']]])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_35);return __WXML_GLOBAL__.ops_cached.$gwx22_35
}
function gz$gwx22_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_36)return __WXML_GLOBAL__.ops_cached.$gwx22_36
__WXML_GLOBAL__.ops_cached.$gwx22_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'auto-coupon-award-base-popup'])
Z([[8],'clickOverlay',[[8],'en',[1,'handleClose']]])
Z([[7],[3,'visible']])
Z([3,'auto-send-coupon-popup'])
Z([3,'content'])
Z(z[0])
Z([[6],[[7],[3,'recommendCoupon']],[3,'couponInfo']])
Z([[7],[3,'isReceived']])
Z([[7],[3,'themeColors']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-9']])
Z(z[0])
Z([[6],[[7],[3,'recommendCoupon']],[3,'recommendItems']])
Z([[7],[3,'loggerSpm']])
Z([[7],[3,'rmId']])
Z(z[11])
Z(z[10])
Z(z[0])
Z(z[1])
Z([3,'button use-btn'])
Z([[8],'tap',[[8],'en',[1,'clickNowUse']]])
Z(z[2])
Z([3,'small'])
Z(z[0])
Z([[2,'!'],[[7],[3,'isReceived']]])
Z(z[12])
Z([[4],[[5],[[5],[1,'mobile']],[1,'nicknameAndAvatar']]])
Z(z[0])
Z(z[1])
Z([3,'cap-coupon__userauth'])
Z([[8],'next',[[8],'en',[1,'handleLogin']]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z([3,'separate'])
Z(z[0])
Z([3,'button'])
Z([[7],[3,'loading']])
Z(z[2])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx22_36);return __WXML_GLOBAL__.ops_cached.$gwx22_36
}
function gz$gwx22_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_37)return __WXML_GLOBAL__.ops_cached.$gwx22_37
__WXML_GLOBAL__.ops_cached.$gwx22_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_37);return __WXML_GLOBAL__.ops_cached.$gwx22_37
}
function gz$gwx22_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_38)return __WXML_GLOBAL__.ops_cached.$gwx22_38
__WXML_GLOBAL__.ops_cached.$gwx22_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'fission-coupon-award-base-popup'])
Z([[8],'clickOverlay',[[8],'en',[1,'handleClose']]])
Z([[7],[3,'visible']])
Z([3,'taken-info'])
Z([[6],[[7],[3,'activityInfo']],[3,'valueDesc']])
Z(z[0])
Z([[6],[[7],[3,'activityInfo']],[3,'preDesc']])
Z([[6],[[7],[3,'activityInfo']],[3,'quantity']])
Z([[6],[[7],[3,'activityInfo']],[3,'unitDesc']])
Z(z[0])
Z([3,'tip-tag'])
Z([3,'#fde2c4'])
Z(z[2])
Z([3,'#ff4444'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_38);return __WXML_GLOBAL__.ops_cached.$gwx22_38
}
function gz$gwx22_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_39)return __WXML_GLOBAL__.ops_cached.$gwx22_39
__WXML_GLOBAL__.ops_cached.$gwx22_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_39);return __WXML_GLOBAL__.ops_cached.$gwx22_39
}
function gz$gwx22_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_40)return __WXML_GLOBAL__.ops_cached.$gwx22_40
__WXML_GLOBAL__.ops_cached.$gwx22_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'#969799'])
Z([3,'retail-groupon-shared-van-button'])
Z([[8],'tap',[[8],'en',[1,'onGroupbuyContinue']]])
Z([1,true])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx22_40);return __WXML_GLOBAL__.ops_cached.$gwx22_40
}
function gz$gwx22_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_41)return __WXML_GLOBAL__.ops_cached.$gwx22_41
__WXML_GLOBAL__.ops_cached.$gwx22_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'#969799'])
Z([3,'retail-groupon-shared-van-button'])
Z([[8],'tap',[[8],'en',[1,'onOpen']]])
Z([1,true])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx22_41);return __WXML_GLOBAL__.ops_cached.$gwx22_41
}
function gz$gwx22_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_42)return __WXML_GLOBAL__.ops_cached.$gwx22_42
__WXML_GLOBAL__.ops_cached.$gwx22_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'groupbuy-share-dialog'])
Z([3,'border-radius: 20px 20px 0 0; text-align: center;'])
Z([[8],'clickOverlay',[[8],'en',[1,'close']]])
Z([3,'bottom'])
Z([[7],[3,'visible']])
Z(z[0])
Z([[7],[3,'hasError']])
Z(z[0])
Z(z[1])
Z([3,'groupbuy-share-dialog__btn'])
Z([[8],'tap',[[8],'en',[1,'queryShare']]])
Z(z[0])
Z([[7],[3,'loading']])
Z(z[0])
Z([3,'groupbuy-share-dialog__loading-icon'])
Z(z[0])
Z(z[12])
Z(z[0])
Z([[7],[3,'savedMoney']])
Z(z[0])
Z(z[1])
Z(z[2])
Z([3,'retail-groupbuy-share-popup'])
Z([3,'z-index: 2036;'])
Z([[8],'clickOverlay',[[8],'en',[1,'closeSharedPop']]])
Z([3,'z-index: 2035;'])
Z([[7],[3,'showShared']])
Z(z[1])
Z([3,'share-guide-container'])
Z([[8],'tap',[[8],'en',[1,'closeSharedPop']]])
Z([3,'share-guide-inner'])
Z(z[0])
Z([3,'guide-tip'])
Z(z[0])
Z([3,'sub-tip'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_42);return __WXML_GLOBAL__.ops_cached.$gwx22_42
}
function gz$gwx22_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_43)return __WXML_GLOBAL__.ops_cached.$gwx22_43
__WXML_GLOBAL__.ops_cached.$gwx22_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'border-radius: 20px 20px 0 0; text-align: center;'])
Z([[8],'clickOverlay',[[8],'en',[1,'close']]])
Z([3,'bottom'])
Z([[7],[3,'visible']])
Z([1,9999])
Z([[7],[3,'showTotalItems']])
Z(z[0])
Z(z[1])
Z(z[2])
Z([3,'retail-solitaire-share-popup'])
Z([3,'z-index: 2036;'])
Z([[8],'clickOverlay',[[8],'en',[1,'closeSharedPop']]])
Z([3,'z-index: 2035;'])
Z([[7],[3,'showShared']])
Z(z[1])
Z([3,'share-guide-container'])
Z([[8],'tap',[[8],'en',[1,'closeSharedPop']]])
Z([3,'share-guide-inner'])
Z(z[0])
Z([3,'guide-tip'])
Z(z[0])
Z([3,'sub-tip'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_43);return __WXML_GLOBAL__.ops_cached.$gwx22_43
}
function gz$gwx22_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_44)return __WXML_GLOBAL__.ops_cached.$gwx22_44
__WXML_GLOBAL__.ops_cached.$gwx22_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'#969799'])
Z([1,'border: none; height: 34px; background: transparent !important;'])
Z([[8],'tap',[[8],'en',[1,'onOpen']]])
Z([1,true])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx22_44);return __WXML_GLOBAL__.ops_cached.$gwx22_44
}
function gz$gwx22_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_45)return __WXML_GLOBAL__.ops_cached.$gwx22_45
__WXML_GLOBAL__.ops_cached.$gwx22_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'adImage']])
Z([[7],[3,'showAdPop']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'ad-popup'])
Z([1,true])
Z([3,'background: transparent'])
Z([[8],'clickOverlay',[[8],'en',[1,'closeAdPop']]])
Z([3,'170'])
Z([[2,'&&'],[[6],[[7],[3,'adResource']],[3,'hot_areas']],[[6],[[6],[[7],[3,'adResource']],[3,'hot_areas']],[3,'length']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'getHotAreaData']],[3,'hot_areas']])
Z(z[10])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'link_type']],[1,'chat']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-19']])
Z(z[2])
Z([3,'onContactBack'])
Z([[6],[[7],[3,'im']],[3,'businessId']])
Z([3,'hotarea-ad-button'])
Z([3,'contact'])
Z([[6],[[7],[3,'im']],[3,'sourceParam']])
Z([[2,'!'],[[7],[3,'isImLink']]])
Z(z[2])
Z(z[15])
Z(z[2])
Z(z[17])
Z(z[18])
Z([3,'ad-button'])
Z(z[20])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx22_45);return __WXML_GLOBAL__.ops_cached.$gwx22_45
}
function gz$gwx22_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_46)return __WXML_GLOBAL__.ops_cached.$gwx22_46
__WXML_GLOBAL__.ops_cached.$gwx22_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'blocks'])
Z([[8],'tap',[[8],'en',[1,'click']]])
Z([3,'index'])
Z([3,'normalText'])
Z([[7],[3,'normalTextList']])
Z(z[4])
Z([[6],[[7],[3,'boldTextList']],[[7],[3,'index']]])
Z([3,'_tic'])
Z([3,'blocks__show'])
Z([[6],[[7],[3,'themeColors']],[1,'ump-main-bg']])
Z([3,'result-button'])
Z([1,true])
Z([3,'small'])
Z([[7],[3,'btnTextStyle']])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_46);return __WXML_GLOBAL__.ops_cached.$gwx22_46
}
function gz$gwx22_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_47)return __WXML_GLOBAL__.ops_cached.$gwx22_47
__WXML_GLOBAL__.ops_cached.$gwx22_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'line__item'])
Z(z[2])
Z([[8],'tap',[[8],'en',[1,'click']]])
Z([1,true])
Z([3,'line__title'])
Z([3,'line__item-left'])
Z([3,'title'])
Z([3,'line__icon-wrap t-text'])
Z(z[0])
Z([3,'line__icon-bg theme-background'])
Z([[7],[3,'themeBackgroundStyle']])
Z(z[0])
Z([3,'line__icon-bg theme-color'])
Z([[7],[3,'themeColorStyle']])
Z([3,'index'])
Z([3,'normalText'])
Z([[7],[3,'normalTextList']])
Z(z[18])
Z([[6],[[7],[3,'boldTextList']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_47);return __WXML_GLOBAL__.ops_cached.$gwx22_47
}
function gz$gwx22_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_48)return __WXML_GLOBAL__.ops_cached.$gwx22_48
__WXML_GLOBAL__.ops_cached.$gwx22_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'content']])
Z([[2,'==='],[[7],[3,'type']],[1,'line-style']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'boldTextList']])
Z([[8],'tap',[[8],'en',[1,'goPage']]])
Z([[7],[3,'normalTextList']])
Z([[2,'||'],[[6],[[7],[3,'themeColors']],[3,'general']],[1,'']])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_48);return __WXML_GLOBAL__.ops_cached.$gwx22_48
}
function gz$gwx22_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_49)return __WXML_GLOBAL__.ops_cached.$gwx22_49
__WXML_GLOBAL__.ops_cached.$gwx22_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([3,'transparent-background'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'border']]],[1,'border: none'],[1,'']])
Z([[8],'tap',[[8],'en',[1,'onOpen']]])
Z([1,true])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx22_49);return __WXML_GLOBAL__.ops_cached.$gwx22_49
}
function gz$gwx22_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_50)return __WXML_GLOBAL__.ops_cached.$gwx22_50
__WXML_GLOBAL__.ops_cached.$gwx22_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([1,true])
Z([3,'groupbuy-selffetch-dialog'])
Z([3,'border-radius: 20px 20px 0 0; text-align: center;'])
Z([[9],[[8],'close',[[8],'en',[1,'close']]],[[8],'clickOverlay',[[8],'en',[1,'close']]]])
Z([3,'bottom'])
Z([[7],[3,'visible']])
Z(z[0])
Z([[7],[3,'hasError']])
Z([3,'groupbuy-selffetch-dialog__buttons'])
Z(z[0])
Z(z[1])
Z([3,'groupbuy-selffetch-dialog__save-btn'])
Z([[8],'tap',[[8],'en',[1,'queryOrder']]])
Z(z[0])
Z(z[1])
Z([3,'groupbuy-selffetch-dialog__cancel-btn'])
Z([[8],'tap',[[8],'en',[1,'close']]])
Z(z[0])
Z([[7],[3,'loading']])
Z(z[11])
Z(z[0])
Z(z[14])
Z(z[0])
Z(z[1])
Z(z[18])
Z(z[19])
Z(z[0])
Z(z[11])
Z(z[0])
Z(z[1])
Z(z[14])
Z([[8],'tap',[[8],'en',[1,'saveToLocal']]])
Z([3,'margin-bottom: 5px'])
Z(z[0])
Z(z[1])
Z(z[18])
Z(z[19])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-16']])
Z(z[0])
Z(z[1])
Z([[8],'onClose',[[8],'en',[1,'onLongClickSaveImageClose']]])
Z([[7],[3,'rmId']])
Z([[7],[3,'imageUrl']])
Z([[7],[3,'showSaveImage']])
Z([1,300])
})(__WXML_GLOBAL__.ops_cached.$gwx22_50);return __WXML_GLOBAL__.ops_cached.$gwx22_50
}
function gz$gwx22_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_51)return __WXML_GLOBAL__.ops_cached.$gwx22_51
__WXML_GLOBAL__.ops_cached.$gwx22_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'save-image'])
Z([[7],[3,'visible']])
Z(z[0])
Z([3,'save-image__tips'])
Z(z[0])
Z([3,'_p'])
Z([3,'save-image__close'])
Z([[8],'tap',[[8],'en',[1,'handleClose']]])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_51);return __WXML_GLOBAL__.ops_cached.$gwx22_51
}
function gz$gwx22_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_52)return __WXML_GLOBAL__.ops_cached.$gwx22_52
__WXML_GLOBAL__.ops_cached.$gwx22_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'activate-dialog'])
Z([1,false])
Z([3,'background-color: transparent;'])
Z([[7],[3,'visible']])
Z(z[2])
Z([3,'round-button'])
Z([1,true])
Z(z[0])
Z([3,'_p'])
Z(z[7])
Z([3,'linear-gradient(90deg, #E2BB7C 0%, #E8C388 100%)'])
Z([3,'activate-dialog-footer__btn'])
Z([[8],'tap',[[8],'en',[1,'activate']]])
Z([3,'opacity: 0.94;font-weight: 500;font-size: 16px; color: #724804;'])
Z([3,'info'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_52);return __WXML_GLOBAL__.ops_cached.$gwx22_52
}
function gz$gwx22_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_53)return __WXML_GLOBAL__.ops_cached.$gwx22_53
__WXML_GLOBAL__.ops_cached.$gwx22_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[[2,'?:'],[[2,'||'],[[7],[3,'showAwardV2Block']],[[2,'!'],[[7],[3,'hasPaid']]]],[1,'bg-transparent'],[1,'']],[3,' '],[1,'action-block'],[3,' '],[1,'action-block--normal']])
Z([[7],[3,'themeCSS']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'btnList']])
Z(z[3])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'block']],[1,'action-block__btn-primary'],[1,'action-block__btn-default']])
Z([3,'_tic'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'BTNS_MAP']],[3,'PICK_UP_CODE']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'btnBizType']],[1,'GROUPBUY']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-4']])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'block']])
Z([3,'b18-16'])
Z(z[8])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'BTNS_MAP']],[3,'GROUPBUY']]])
Z(z[10])
Z(z[8])
Z([3,'b18-10'])
Z(z[8])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'BTNS_MAP']],[3,'SHARE']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'btnBizType']],[1,'GROUPBUY']]])
Z(z[10])
Z(z[8])
Z(z[18])
Z(z[8])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'BTNS_MAP']],[3,'SHARE']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'btnBizType']],[1,'SOLITAIRE_BUY']]])
Z(z[10])
Z(z[8])
Z([3,'b18-15'])
Z(z[8])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'BTNS_MAP']],[3,'TAKE_GOODS_CODE']]])
Z(z[10])
Z(z[8])
Z([[7],[3,'rmId']])
Z(z[8])
Z([[2,'&&'],[[7],[3,'isRetailApp']],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'BTNS_MAP']],[3,'PICK_UP_CODE']]]])
Z(z[10])
Z(z[8])
Z(z[33])
Z(z[8])
Z([3,'_p'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'block']],[1,'var(--icon, #323233)'],[1,'#969799']])
Z([[2,'+'],[1,'action-block__btn '],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'block']],[1,'block']],[1,'']]])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'item']],[3,'block']]],[1,'border: none;'],[1,'']])
Z([[8],'tap',[[9],[[8],'en',[1,'onBtnClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([1,true])
Z(z[10])
Z(z[8])
Z([3,'b18-14'])
Z(z[10])
Z(z[8])
Z(z[33])
Z(z[10])
Z(z[8])
Z(z[33])
})(__WXML_GLOBAL__.ops_cached.$gwx22_53);return __WXML_GLOBAL__.ops_cached.$gwx22_53
}
function gz$gwx22_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_54)return __WXML_GLOBAL__.ops_cached.$gwx22_54
__WXML_GLOBAL__.ops_cached.$gwx22_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTips']])
Z([3,'_tic'])
Z([1,true])
Z(z[0])
Z([3,'1'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_54);return __WXML_GLOBAL__.ops_cached.$gwx22_54
}
function gz$gwx22_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_55)return __WXML_GLOBAL__.ops_cached.$gwx22_55
__WXML_GLOBAL__.ops_cached.$gwx22_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sf-content'])
Z([[7],[3,'themeCSS']])
Z([3,'_tic'])
Z([[6],[[7],[3,'selfFetch']],[3,'hasError']])
Z(z[2])
Z([[6],[[7],[3,'selfFetch']],[3,'loading']])
Z(z[2])
Z([3,'sf-content__loading-icon'])
Z([3,'spinner'])
Z([[2,'!'],[[6],[[7],[3,'selfFetch']],[3,'loading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_55);return __WXML_GLOBAL__.ops_cached.$gwx22_55
}
function gz$gwx22_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_56)return __WXML_GLOBAL__.ops_cached.$gwx22_56
__WXML_GLOBAL__.ops_cached.$gwx22_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[7],[3,'customPopupStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z([[7],[3,'visible']])
Z(z[0])
Z([[6],[[7],[3,'selfFetch']],[3,'hasError']])
Z([3,'general'])
Z(z[0])
Z(z[1])
Z([3,'sf-dialog__btn-primary'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z(z[0])
Z(z[0])
Z([[6],[[7],[3,'selfFetch']],[3,'loading']])
Z(z[0])
Z([3,'sf-dialog__loading-icon'])
Z(z[0])
Z([3,'sf-dialog__buttons'])
Z(z[16])
Z(z[0])
Z(z[1])
Z([3,'sf-dialog__btn-disable'])
Z(z[13])
Z(z[0])
Z(z[1])
Z(z[12])
Z([[8],'tap',[[8],'en',[1,'saveToLocal']]])
Z([[2,'!'],[[6],[[7],[3,'selfFetch']],[3,'loading']]])
Z(z[0])
Z(z[1])
Z([3,'sf-dialog__btn-cancel'])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx22_56);return __WXML_GLOBAL__.ops_cached.$gwx22_56
}
function gz$gwx22_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_57)return __WXML_GLOBAL__.ops_cached.$gwx22_57
__WXML_GLOBAL__.ops_cached.$gwx22_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[7],[3,'customPopupStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z([[7],[3,'visible']])
Z([3,'subscription-dialog__content'])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'subscriptionModel']],[1,0]],[[6],[[6],[[7],[3,'subscriptionModel']],[1,0]],[3,'length']]])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'subscriptionModel']],[1,1]],[[6],[[6],[[7],[3,'subscriptionModel']],[1,1]],[3,'length']]])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'subscriptionModel']],[1,2]],[[6],[[6],[[7],[3,'subscriptionModel']],[1,2]],[3,'length']]])
Z(z[0])
Z(z[1])
Z(z[2])
Z([3,'subscription-dialog__btn'])
Z([[7],[3,'btnCustomStyle']])
Z([[8],'tap',[[8],'en',[1,'onManualClose']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_57);return __WXML_GLOBAL__.ops_cached.$gwx22_57
}
function gz$gwx22_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_58)return __WXML_GLOBAL__.ops_cached.$gwx22_58
__WXML_GLOBAL__.ops_cached.$gwx22_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_58);return __WXML_GLOBAL__.ops_cached.$gwx22_58
}
function gz$gwx22_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_59)return __WXML_GLOBAL__.ops_cached.$gwx22_59
__WXML_GLOBAL__.ops_cached.$gwx22_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'tg-dialog'])
Z([[8],'clickOverlay',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z([[7],[3,'visible']])
Z([[7],[3,'hasError']])
Z([[6],[[7],[3,'takeGoodsData']],[3,'loading']])
Z(z[0])
Z([3,'tg-dialog__loading-icon'])
Z(z[0])
Z(z[0])
Z(z[1])
Z(z[2])
Z([3,'var(--main-bg, #07c160)'])
Z([3,'tg-dialog__btn-wrap-item'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_59);return __WXML_GLOBAL__.ops_cached.$gwx22_59
}
function gz$gwx22_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_60)return __WXML_GLOBAL__.ops_cached.$gwx22_60
__WXML_GLOBAL__.ops_cached.$gwx22_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[7],[3,'customPopupStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z([[7],[3,'visible']])
Z([3,'vc-dialog__buttons'])
Z(z[0])
Z(z[1])
Z([3,'vc-dialog__btn-primary'])
Z([[7],[3,'themeCSS']])
Z([[8],'tap',[[8],'en',[1,'saveToLocal']]])
Z(z[0])
Z(z[1])
Z([3,'vc-dialog__btn-cancel'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_60);return __WXML_GLOBAL__.ops_cached.$gwx22_60
}
function gz$gwx22_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_61)return __WXML_GLOBAL__.ops_cached.$gwx22_61
__WXML_GLOBAL__.ops_cached.$gwx22_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showExtHolder']])
Z([3,'_tic'])
Z([[7],[3,'widgetCpsRecommendGoodsInit']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-23']])
Z(z[1])
Z([3,'b18-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_61);return __WXML_GLOBAL__.ops_cached.$gwx22_61
}
function gz$gwx22_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_62)return __WXML_GLOBAL__.ops_cached.$gwx22_62
__WXML_GLOBAL__.ops_cached.$gwx22_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showExtHolder']])
Z([3,'ext-holder'])
Z([[7],[3,'showOfficialAccount']])
Z([3,'_tic'])
Z([[7],[3,'widgetPaidSubscriptionMsgInit']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-7']])
Z(z[3])
Z([3,'b18-4'])
Z(z[3])
Z([[2,'!'],[[7],[3,'isWholesaleOrder']]])
Z(z[5])
Z(z[3])
Z([[7],[3,'rmId']])
Z(z[3])
Z([[2,'&&'],[[2,'||'],[[7],[3,'hasPaid']],[[7],[3,'isWxReceipt']]],[[6],[[7],[3,'inSourcingFission']],[3,'isDisplay']]])
Z(z[5])
Z([[6],[[7],[3,'inSourcingFission']],[3,'activityUrl']])
Z(z[3])
Z([3,'b18-13'])
Z([[7],[3,'weappImg']])
Z([[7],[3,'webImg']])
Z(z[3])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[7],[3,'hasPaid']],[[7],[3,'isWxReceipt']]],[[2,'!'],[[7],[3,'canUseTradeUmpV1']]]],[[2,'>'],[[6],[[7],[3,'fissionCoupon']],[3,'quantity']],[1,0]]])
Z(z[5])
Z(z[3])
Z(z[18])
Z(z[3])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[7],[3,'hasPaid']],[[7],[3,'isWxReceipt']]],[[2,'!'],[[7],[3,'canUseTradeUmpV1']]]],[[7],[3,'paidPromotion']]],[[6],[[7],[3,'paidPromotion']],[3,'detailUrl']]])
Z(z[5])
Z(z[3])
Z([3,'b18-2'])
Z([[7],[3,'showMask']])
Z(z[3])
Z([3,'_p'])
Z([[7],[3,'maskStyle']])
Z([[8],'jump',[[8],'en',[1,'expandAll']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_62);return __WXML_GLOBAL__.ops_cached.$gwx22_62
}
function gz$gwx22_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_63)return __WXML_GLOBAL__.ops_cached.$gwx22_63
__WXML_GLOBAL__.ops_cached.$gwx22_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'originData']])
Z([3,'cooperateKdtId'])
Z([3,'_p'])
Z([[8],'tap',[[9],[[8],'en',[1,'handleClick']],[[8],'args',[[4],[[5],[[5],[[7],[3,'item']]],[[7],[3,'index']]]]]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'adType']],[[6],[[7],[3,'adType']],[3,'seckill']]])
Z([3,'_tic'])
Z([3,'button'])
Z([1,true])
Z([3,'mini'])
Z([3,'danger'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'adType']],[[6],[[7],[3,'adType']],[3,'coupon']]])
Z([3,'fc-ump_choose-item choose-item-coupon'])
Z([3,'quota'])
Z([[6],[[7],[3,'item']],[3,'couponValueFontSize']])
Z([[6],[[7],[3,'item']],[3,'isShowMax']])
Z([[6],[[7],[3,'item']],[3,'isShowUnit']])
Z([[6],[[7],[3,'item']],[3,'isShowDiscount']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx22_63);return __WXML_GLOBAL__.ops_cached.$gwx22_63
}
function gz$gwx22_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_64)return __WXML_GLOBAL__.ops_cached.$gwx22_64
__WXML_GLOBAL__.ops_cached.$gwx22_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'fc-ump_coupon'])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z([[7],[3,'couponStyle']])
Z([3,'fc-ump_coupon-quota'])
Z([3,'quota'])
Z([[6],[[7],[3,'originData']],[3,'couponValueFontSize']])
Z([[6],[[7],[3,'originData']],[3,'isShowMax']])
Z([[6],[[7],[3,'originData']],[3,'isShowUnit']])
Z([[6],[[7],[3,'originData']],[3,'isShowDiscount']])
Z([3,'_tic'])
Z([3,'button'])
Z([1,true])
Z([3,'mini'])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_64);return __WXML_GLOBAL__.ops_cached.$gwx22_64
}
function gz$gwx22_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_65)return __WXML_GLOBAL__.ops_cached.$gwx22_65
__WXML_GLOBAL__.ops_cached.$gwx22_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fc-ump_lottery'])
Z([[7],[3,'lotteryImg']])
Z([3,'_tic'])
Z([1,true])
Z([3,'fc-ump_lottery-popup'])
Z([[7],[3,'visible']])
Z([[7],[3,'secKillAdContent']])
Z([[7],[3,'couponAdContent']])
Z([3,'_p'])
Z([3,'coupon'])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z([3,'quota'])
Z([[12],[[7],[3,'getCouponFontSize']],[[5],[[7],[3,'couponAdContent']]]])
Z([[6],[[7],[3,'couponAdContent']],[3,'isShowMax']])
Z([[6],[[7],[3,'couponAdContent']],[3,'isShowUnit']])
Z([[6],[[7],[3,'couponAdContent']],[3,'isShowDiscount']])
Z(z[2])
Z(z[8])
Z([3,'button'])
Z(z[10])
Z(z[3])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_65);return __WXML_GLOBAL__.ops_cached.$gwx22_65
}
function gz$gwx22_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_66)return __WXML_GLOBAL__.ops_cached.$gwx22_66
__WXML_GLOBAL__.ops_cached.$gwx22_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'fc-ump_seckill'])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z([3,'_tic'])
Z(z[0])
Z([3,'countDown'])
Z([[8],'change',[[8],'en',[1,'handleTimeChange']]])
Z([3,'mm:ss:SSS'])
Z([1,true])
Z([[7],[3,'baseTimestamp']])
Z(z[8])
Z(z[3])
Z([3,'button'])
Z(z[8])
Z([3,'mini'])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_66);return __WXML_GLOBAL__.ops_cached.$gwx22_66
}
function gz$gwx22_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_67)return __WXML_GLOBAL__.ops_cached.$gwx22_67
__WXML_GLOBAL__.ops_cached.$gwx22_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'mask-bg__desc'])
Z([[8],'tap',[[8],'en',[1,'jumpOut']]])
Z([3,'_tic'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_67);return __WXML_GLOBAL__.ops_cached.$gwx22_67
}
function gz$gwx22_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_68)return __WXML_GLOBAL__.ops_cached.$gwx22_68
__WXML_GLOBAL__.ops_cached.$gwx22_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'fc-ump'])
Z([[7],[3,'isShowCoupon']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'onLogger',[[8],'en',[1,'logger']]])
Z([[7],[3,'originData']])
Z([[7],[3,'isShowSeckill']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[7],[3,'isShowChoose']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[7],[3,'isShowLottery']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx22_68);return __WXML_GLOBAL__.ops_cached.$gwx22_68
}
function gz$gwx22_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_69)return __WXML_GLOBAL__.ops_cached.$gwx22_69
__WXML_GLOBAL__.ops_cached.$gwx22_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-0']])
Z([3,'_tic'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_69);return __WXML_GLOBAL__.ops_cached.$gwx22_69
}
function gz$gwx22_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_70)return __WXML_GLOBAL__.ops_cached.$gwx22_70
__WXML_GLOBAL__.ops_cached.$gwx22_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showExtHolder']])
Z([3,'_tic'])
Z([[7],[3,'widgetRecommendGoodsInit']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b18-24']])
Z(z[1])
Z([3,'b18-12'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_70);return __WXML_GLOBAL__.ops_cached.$gwx22_70
}
function gz$gwx22_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_71)return __WXML_GLOBAL__.ops_cached.$gwx22_71
__WXML_GLOBAL__.ops_cached.$gwx22_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[8],'tap',[[8],'en',[1,'clickHandler']]])
Z([[7],[3,'loading']])
Z(z[2])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_71);return __WXML_GLOBAL__.ops_cached.$gwx22_71
}
function gz$gwx22_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_72)return __WXML_GLOBAL__.ops_cached.$gwx22_72
__WXML_GLOBAL__.ops_cached.$gwx22_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_72);return __WXML_GLOBAL__.ops_cached.$gwx22_72
}
function gz$gwx22_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_73)return __WXML_GLOBAL__.ops_cached.$gwx22_73
__WXML_GLOBAL__.ops_cached.$gwx22_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasPaid']])
Z([a,[1,'msg'],[3,' '],[[2,'?:'],[[7],[3,'useTransparentBg']],[1,'trade-ump-v1'],[1,'']]])
Z([[6],[[7],[3,'displayPrompt']],[3,'payPromptSubTitle']])
Z([[7],[3,'showPriorUse']])
Z([3,'_tic'])
Z([3,'icon'])
Z([[7],[3,'payTip']])
Z([[7],[3,'showOversale']])
Z(z[4])
Z([[7],[3,'showError']])
Z(z[4])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'refresh']]])
Z([[7],[3,'isRefreshing']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_73);return __WXML_GLOBAL__.ops_cached.$gwx22_73
}
function gz$gwx22_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_74)return __WXML_GLOBAL__.ops_cached.$gwx22_74
__WXML_GLOBAL__.ops_cached.$gwx22_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'trade-share'])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z(z[2])
Z([[9],[[9],[[8],'close',[[8],'en',[1,'close']]],[[8],'cancel',[[8],'en',[1,'close']]]],[[8],'select',[[8],'en',[1,'handleSelect']]]])
Z([[7],[3,'shareItems']])
Z([1,true])
Z([[7],[3,'visible']])
Z([3,'立即分享给好友'])
Z(z[1])
Z([3,'trade-share-popup'])
Z([[7],[3,'showPoster']])
Z([3,'trade-share__poster__container'])
Z([[2,'!'],[[7],[3,'posterSrc']]])
Z([[7],[3,'posterSrc']])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx22_74);return __WXML_GLOBAL__.ops_cached.$gwx22_74
}
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/paid/@y-open/vt/dist/share-sheet/index.wxml','./packages/paid/@y-open/vt/dist/share-sheet/options.wxml','./packages/paid/pay-result/success/index.wxml','./packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.wxml','./packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.wxml','./packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.wxml','./packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml','./packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.wxml','./packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.wxml','./packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.wxml','./packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.wxml','./packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.wxml','./packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.wxml','./packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.wxml','./packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.wxml','./packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.wxml','./packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.wxml','./packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.wxml','./packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.wxml','./packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.wxml','./packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.wxml','./packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.wxml','./packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.wxml','./packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.wxml','./packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.wxml','./packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.wxml','./packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.wxml','./packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.wxml','./packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.wxml','./packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.wxml','./packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.wxml','./packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.wxml','./packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.wxml','./packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_1()
var oB=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'bind:close',1,'class',2,'closeOnClickOverlay',3,'data-t',4,'duration',5,'overlay',6,'position',7,'round',8,'safeAreaInsetBottom',9,'show',10,'zIndex',11],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',13,e,s,gg)
var oH=_n('slot')
_rz(z,oH,'name',14,e,s,gg)
_(fE,oH)
var cF=_v()
_(fE,cF)
if(_oz(z,15,e,s,gg)){cF.wxVkey=1
}
var cI=_n('slot')
_rz(z,cI,'name',16,e,s,gg)
_(fE,cI)
var hG=_v()
_(fE,hG)
if(_oz(z,17,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
var oJ=_v()
_(xC,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'b',['bind:_init',24,'bind:select',1,'data-t',2,'options',3,'optionsAlign',4,'optionsClass',5,'showBorder',6],[],tM,aL,gg)
_(eN,oP)
return eN
}
oJ.wxXCkey=4
_2z(z,22,lK,e,s,gg,oJ,'item','index','index')
}
else{xC.wxVkey=2
var xQ=_mz(z,'b',['bind:_init',31,'bind:select',1,'data-t',2,'options',3,'optionsAlign',4,'optionsClass',5],[],e,s,gg)
_(xC,xQ)
}
var oD=_v()
_(oB,oD)
if(_oz(z,37,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx22_2()
var fS=_v()
_(r,fS)
var cT=function(oV,hU,cW,gg){
var lY=_mz(z,'view',['bind:tap',4,'class',1,'data-t',2,'role',3,'tabindex',4],[],oV,hU,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,9,oV,hU,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,10,oV,hU,gg)){t1.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
_(cW,lY)
return cW
}
fS.wxXCkey=2
_2z(z,2,cT,e,s,gg,fS,'option','index','index')
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx22_3()
var b3=_mz(z,'w',['bind:_init',0,'copyrightBgColor',1,'forbidCopyright',1,'pageBgColor',2],[],e,s,gg)
var x5=_n('view')
_rz(z,x5,'style',4,e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',5,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,6,e,s,gg)){f7.wxVkey=1
var aDB=_mz(z,'a',['bind:_init',7,'nr',1,'rmId',2],[],e,s,gg)
_(f7,aDB)
}
var c8=_v()
_(o6,c8)
if(_oz(z,10,e,s,gg)){c8.wxVkey=1
var tEB=_mz(z,'b',['bind:_init',11,'nr',1,'rmId',2],[],e,s,gg)
_(c8,tEB)
}
var eFB=_n('view')
_rz(z,eFB,'class',14,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,15,e,s,gg)){bGB.wxVkey=1
var xIB=_mz(z,'c',['bind:_init',16,'nr',1,'rmId',2],[],e,s,gg)
_(bGB,xIB)
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,19,e,s,gg)){oHB.wxVkey=1
var oJB=_mz(z,'d',['bind:_init',20,'nr',1,'rmId',2],[],e,s,gg)
_(oHB,oJB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
oHB.wxXCkey=1
oHB.wxXCkey=3
_(o6,eFB)
var h9=_v()
_(o6,h9)
if(_oz(z,23,e,s,gg)){h9.wxVkey=1
var fKB=_mz(z,'e',['bind:_init',24,'nr',1,'rmId',2],[],e,s,gg)
_(h9,fKB)
}
var o0=_v()
_(o6,o0)
if(_oz(z,27,e,s,gg)){o0.wxVkey=1
var cLB=_mz(z,'f',['bind:_init',28,'nr',1,'rmId',2],[],e,s,gg)
_(o0,cLB)
}
var cAB=_v()
_(o6,cAB)
if(_oz(z,31,e,s,gg)){cAB.wxVkey=1
var hMB=_mz(z,'g',['bind:_init',32,'nr',1,'rmId',2],[],e,s,gg)
_(cAB,hMB)
}
var oBB=_v()
_(o6,oBB)
if(_oz(z,35,e,s,gg)){oBB.wxVkey=1
var oNB=_mz(z,'h',['bind:_init',36,'nr',1,'rmId',2],[],e,s,gg)
_(oBB,oNB)
}
var cOB=_n('view')
_rz(z,cOB,'class',39,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,40,e,s,gg)){oPB.wxVkey=1
var xWB=_mz(z,'i',['bind:_init',41,'nr',1,'rmId',2],[],e,s,gg)
_(oPB,xWB)
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,44,e,s,gg)){lQB.wxVkey=1
var oXB=_mz(z,'j',['bind:_init',45,'nr',1,'rmId',2],[],e,s,gg)
_(lQB,oXB)
}
var aRB=_v()
_(cOB,aRB)
if(_oz(z,48,e,s,gg)){aRB.wxVkey=1
var fYB=_mz(z,'k',['bind:_init',49,'nr',1,'rmId',2],[],e,s,gg)
_(aRB,fYB)
}
var tSB=_v()
_(cOB,tSB)
if(_oz(z,52,e,s,gg)){tSB.wxVkey=1
var cZB=_mz(z,'l',['bind:_init',53,'nr',1,'rmId',2],[],e,s,gg)
_(tSB,cZB)
}
var eTB=_v()
_(cOB,eTB)
if(_oz(z,56,e,s,gg)){eTB.wxVkey=1
var h1B=_mz(z,'m',['bind:_init',57,'nr',1,'rmId',2],[],e,s,gg)
_(eTB,h1B)
}
var bUB=_v()
_(cOB,bUB)
if(_oz(z,60,e,s,gg)){bUB.wxVkey=1
var o2B=_mz(z,'n',['bind:_init',61,'nr',1,'rmId',2],[],e,s,gg)
_(bUB,o2B)
}
var oVB=_v()
_(cOB,oVB)
if(_oz(z,64,e,s,gg)){oVB.wxVkey=1
var c3B=_mz(z,'o',['bind:_init',65,'nr',1,'rmId',2],[],e,s,gg)
_(oVB,c3B)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
lQB.wxXCkey=1
lQB.wxXCkey=3
aRB.wxXCkey=1
aRB.wxXCkey=3
tSB.wxXCkey=1
tSB.wxXCkey=3
eTB.wxXCkey=1
eTB.wxXCkey=3
bUB.wxXCkey=1
bUB.wxXCkey=3
oVB.wxXCkey=1
oVB.wxXCkey=3
_(o6,cOB)
var lCB=_v()
_(o6,lCB)
if(_oz(z,68,e,s,gg)){lCB.wxVkey=1
var o4B=_mz(z,'p',['bind:_init',69,'nr',1,'rmId',2],[],e,s,gg)
_(lCB,o4B)
}
var l5B=_n('view')
_rz(z,l5B,'class',72,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,73,e,s,gg)){a6B.wxVkey=1
var o0B=_mz(z,'q',['bind:_init',74,'nr',1,'rmId',2],[],e,s,gg)
_(a6B,o0B)
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,77,e,s,gg)){t7B.wxVkey=1
var xAC=_mz(z,'r',['bind:_init',78,'nr',1,'rmId',2],[],e,s,gg)
_(t7B,xAC)
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,81,e,s,gg)){e8B.wxVkey=1
var oBC=_mz(z,'s',['bind:_init',82,'nr',1,'rmId',2],[],e,s,gg)
_(e8B,oBC)
}
var b9B=_v()
_(l5B,b9B)
if(_oz(z,85,e,s,gg)){b9B.wxVkey=1
var fCC=_mz(z,'t',['bind:_init',86,'noAutoAuth',1,'nr',2,'rmId',3],[],e,s,gg)
_(b9B,fCC)
}
a6B.wxXCkey=1
a6B.wxXCkey=3
t7B.wxXCkey=1
t7B.wxXCkey=3
e8B.wxXCkey=1
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
_(o6,l5B)
f7.wxXCkey=1
f7.wxXCkey=3
c8.wxXCkey=1
c8.wxXCkey=3
h9.wxXCkey=1
h9.wxXCkey=3
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
oBB.wxXCkey=3
lCB.wxXCkey=1
lCB.wxXCkey=3
_(x5,o6)
var cDC=_mz(z,'u',['bind:_init',90,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(x5,cDC)
var hEC=_mz(z,'v',['bind:_init',93,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(x5,hEC)
_(b3,x5)
var o4=_v()
_(b3,o4)
if(_oz(z,96,e,s,gg)){o4.wxVkey=1
var oFC=_mz(z,'x',['bind:_init',97,'pageBgColor',1],[],e,s,gg)
_(o4,oFC)
}
o4.wxXCkey=1
o4.wxXCkey=3
_(r,b3)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx22_4()
var oHC=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'class',1,'data-t',2,'show',3],[],e,s,gg)
var lIC=_mz(z,'van-button',['bind:_init',5,'bind:tap',1,'class',2,'data-t',3,'loading',4,'round',5],[],e,s,gg)
_(oHC,lIC)
var aJC=_mz(z,'b',['bind:_init',11,'data-ref',1],[],e,s,gg)
_(oHC,aJC)
_(r,oHC)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx22_5()
var eLC=_v()
_(r,eLC)
if(_oz(z,1,e,s,gg)){eLC.wxVkey=1
var bMC=_mz(z,'a',['bind:_init',2,'rmId',1],[],e,s,gg)
_(eLC,bMC)
var oNC=_mz(z,'b',['bind:_init',4,'rmId',1],[],e,s,gg)
_(eLC,oNC)
var xOC=_mz(z,'c',['bind:_init',6,'rmId',1],[],e,s,gg)
_(eLC,xOC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx22_6()
var fQC=_v()
_(r,fQC)
if(_oz(z,0,e,s,gg)){fQC.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'class',1,e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,2,e,s,gg)){hSC.wxVkey=1
var aXC=_mz(z,'a',['bind:_init',3,'bind:show-salesman',1,'data-t',2,'navigateTo',3,'rmId',4,'type',5],[],e,s,gg)
_(hSC,aXC)
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,9,e,s,gg)){oTC.wxVkey=1
var tYC=_mz(z,'b',['bind:_init',10,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'titleClass',6,'valueClass',7],[],e,s,gg)
var eZC=_mz(z,'view',['class',18,'slot',1],[],e,s,gg)
var o2C=_n('view')
_rz(z,o2C,'class',20,e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,21,e,s,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,22,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(o2C,f5C)
if(_oz(z,23,e,s,gg)){f5C.wxVkey=1
}
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
_(eZC,o2C)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,24,e,s,gg)){b1C.wxVkey=1
}
b1C.wxXCkey=1
_(tYC,eZC)
_(oTC,tYC)
}
var cUC=_v()
_(cRC,cUC)
if(_oz(z,25,e,s,gg)){cUC.wxVkey=1
var c6C=_mz(z,'b',['bind:_init',26,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'titleClass',5,'valueClass',6],[],e,s,gg)
var h7C=_mz(z,'view',['class',33,'slot',1],[],e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,35,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(c6C,h7C)
_(cUC,c6C)
}
var oVC=_v()
_(cRC,oVC)
if(_oz(z,36,e,s,gg)){oVC.wxVkey=1
var c9C=_mz(z,'b',['bind:_init',37,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'titleClass',6,'valueClass',7],[],e,s,gg)
_(oVC,c9C)
}
var lWC=_v()
_(cRC,lWC)
if(_oz(z,45,e,s,gg)){lWC.wxVkey=1
var o0C=_mz(z,'b',['bind:_init',46,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'titleClass',6,'valueClass',7],[],e,s,gg)
var lAD=_mz(z,'view',['class',54,'slot',1],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,56,e,s,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
_(o0C,lAD)
_(lWC,o0C)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
oVC.wxXCkey=1
oVC.wxXCkey=3
lWC.wxXCkey=1
lWC.wxXCkey=3
_(fQC,cRC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx22_7()
var eDD=_mz(z,'award-container',['bind:_init',0,'customStyle',1],[],e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,2,e,s,gg)){bED.wxVkey=1
var oFD=_mz(z,'a',['bind:_init',3,'customClass',1,'h5Link',2,'navigateTo',3],[],e,s,gg)
_(bED,oFD)
}
else{bED.wxVkey=2
var xGD=_mz(z,'a',['bind:_init',7,'customClass',1,'h5Link',2,'navigateTo',3],[],e,s,gg)
_(bED,xGD)
}
bED.wxXCkey=1
bED.wxXCkey=3
bED.wxXCkey=3
_(r,eDD)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx22_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx22_9()
var cJD=_mz(z,'b',['bind:_init',0,'isWxReceipt',1],[],e,s,gg)
var hKD=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,4,e,s,gg)){oLD.wxVkey=1
}
var cMD=_mz(z,'a',['bind:_init',5,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'size',5],[],e,s,gg)
_(hKD,cMD)
oLD.wxXCkey=1
_(cJD,hKD)
_(r,cJD)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx22_10()
var lOD=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var aPD=_n('slot')
_(lOD,aPD)
_(r,lOD)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx22_11()
var eRD=_mz(z,'a',['bind:_init',0,'isWxReceipt',1],[],e,s,gg)
_(r,eRD)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx22_12()
var oTD=_v()
_(r,oTD)
if(_oz(z,0,e,s,gg)){oTD.wxVkey=1
var xUD=_v()
_(oTD,xUD)
if(_oz(z,1,e,s,gg)){xUD.wxVkey=1
var oVD=_v()
_(xUD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_mz(z,'view',['bind:tap',6,'class',1,'data-t',2],[],hYD,cXD,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,9,hYD,cXD,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,10,hYD,cXD,gg)){a4D.wxVkey=1
}
l3D.wxXCkey=1
a4D.wxXCkey=1
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,4,fWD,e,s,gg,oVD,'benefit','index','index')
}
xUD.wxXCkey=1
}
oTD.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx22_13()
var e6D=_mz(z,'a',['bind:_init',0,'bind:click-handle',1,'data-t',1,'info',2,'isWxReceipt',3,'themeColor',4],[],e,s,gg)
_(r,e6D)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx22_14()
var o8D=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,2,e,s,gg)){x9D.wxVkey=1
}
var o0D=_mz(z,'a',['bind:_init',3,'data-ref',1],[],e,s,gg)
_(o8D,o0D)
x9D.wxXCkey=1
_(r,o8D)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx22_15()
var cBE=_mz(z,'a',['bind:_init',0,'bind:click-handle',1,'data-t',1,'info',2,'isWxReceipt',3,'themeColor',4],[],e,s,gg)
_(r,cBE)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx22_16()
var oDE=_mz(z,'a',['bind:_init',0,'customStyle',1,'isWxReceipt',1],[],e,s,gg)
var cEE=_n('view')
_rz(z,cEE,'class',3,e,s,gg)
var oFE=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,6,e,s,gg)){lGE.wxVkey=1
var aHE=_mz(z,'d',['bind:_init',7,'color',1,'curFontSize',2,'item',3,'maxWidth',4,'minFontSize',5],[],e,s,gg)
_(lGE,aHE)
}
else if(_oz(z,13,e,s,gg)){lGE.wxVkey=2
var tIE=_mz(z,'view',['bind:tap',14,'data-t',1,'style',2],[],e,s,gg)
var eJE=_n('view')
_rz(z,eJE,'class',17,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,18,e,s,gg)){bKE.wxVkey=1
var oLE=_mz(z,'e',['bind:_init',19,'prefix',1,'price',2],[],e,s,gg)
_(bKE,oLE)
}
else{bKE.wxVkey=2
var xME=_mz(z,'e',['bind:_init',22,'price',1],[],e,s,gg)
_(bKE,xME)
}
bKE.wxXCkey=1
bKE.wxXCkey=3
bKE.wxXCkey=3
_(tIE,eJE)
_(lGE,tIE)
}
else{lGE.wxVkey=3
var oNE=_v()
_(lGE,oNE)
var fOE=function(hQE,cPE,oRE,gg){
var oTE=_mz(z,'view',['bind:tap',28,'class',1,'data-t',2],[],hQE,cPE,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,31,hQE,cPE,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
_(oRE,oTE)
return oRE
}
oNE.wxXCkey=2
_2z(z,26,fOE,e,s,gg,oNE,'item','index','index')
}
lGE.wxXCkey=1
lGE.wxXCkey=3
lGE.wxXCkey=3
_(cEE,oFE)
var aVE=_n('view')
_rz(z,aVE,'class',32,e,s,gg)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,33,e,s,gg)){tWE.wxVkey=1
var x1E=_mz(z,'d',['bind:_init',34,'color',1,'curFontSize',2,'item',3,'maxWidth',4,'minFontSize',5],[],e,s,gg)
_(tWE,x1E)
}
var eXE=_v()
_(aVE,eXE)
if(_oz(z,40,e,s,gg)){eXE.wxVkey=1
}
var o2E=_mz(z,'b',['bind:_init',41,'bind:tap',1,'customClass',2,'data-t',3,'loading',4,'round',5,'size',6],[],e,s,gg)
_(aVE,o2E)
var bYE=_v()
_(aVE,bYE)
if(_oz(z,48,e,s,gg)){bYE.wxVkey=1
var f3E=_mz(z,'c',['bind:_init',49,'bind:change',1,'data-t',2,'time',3,'useSlot',4],[],e,s,gg)
_(bYE,f3E)
}
var oZE=_v()
_(aVE,oZE)
if(_oz(z,54,e,s,gg)){oZE.wxVkey=1
}
tWE.wxXCkey=1
tWE.wxXCkey=3
eXE.wxXCkey=1
bYE.wxXCkey=1
bYE.wxXCkey=3
oZE.wxXCkey=1
_(cEE,aVE)
_(oDE,cEE)
_(r,oDE)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx22_17()
var h5E=_mz(z,'a',['bind:_init',0,'customStyle',1,'isWxReceipt',1],[],e,s,gg)
var o6E=_n('view')
_rz(z,o6E,'class',3,e,s,gg)
var c7E=_v()
_(o6E,c7E)
var o8E=function(a0E,l9E,tAF,gg){
var bCF=_mz(z,'c',['bind:_init',8,'color',1,'curFontSize',2,'item',3,'minFontSize',4],[],a0E,l9E,gg)
_(tAF,bCF)
return tAF
}
c7E.wxXCkey=4
_2z(z,6,o8E,e,s,gg,c7E,'item','index','index')
var oDF=_mz(z,'b',['bind:_init',13,'bind:tap',1,'customClass',2,'customStyle',3,'data-t',4,'round',5,'size',6],[],e,s,gg)
_(o6E,oDF)
_(h5E,o6E)
_(r,h5E)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx22_18()
var oFF=_v()
_(r,oFF)
if(_oz(z,0,e,s,gg)){oFF.wxVkey=1
var fGF=_mz(z,'b',['bind:_init',1,'bind:log-attach',1,'bind:pure-log',2,'data-t',3,'info',4,'isWxReceipt',5,'kdtId',6,'navigateTo',7,'orderNo',8,'themeColor',9],[],e,s,gg)
_(oFF,fGF)
}
else{oFF.wxVkey=2
var cHF=_mz(z,'a',['bind:_init',11,'bind:log-attach',1,'data-t',2,'info',3,'isWxReceipt',4,'navigateTo',5,'orderNo',6,'themeColor',7],[],e,s,gg)
_(oFF,cHF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
oFF.wxXCkey=3
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx22_19()
var oJF=_mz(z,'a',['bind:_init',0,'customStyle',1,'isWxReceipt',1],[],e,s,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,3,e,s,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(oJF,oLF)
if(_oz(z,4,e,s,gg)){oLF.wxVkey=1
var aNF=_mz(z,'b',['bind:_init',5,'bind:after-contact',1,'customClass',2,'data-t',3,'h5Link',4,'navigateTo',5],[],e,s,gg)
_(oLF,aNF)
}
var lMF=_v()
_(oJF,lMF)
if(_oz(z,11,e,s,gg)){lMF.wxVkey=1
var tOF=_mz(z,'c',['bind:_init',12,'bind:tap',1,'class',2,'color',3,'data-t',4,'round',5,'size',6],[],e,s,gg)
_(lMF,tOF)
}
cKF.wxXCkey=1
oLF.wxXCkey=1
oLF.wxXCkey=3
lMF.wxXCkey=1
lMF.wxXCkey=3
_(r,oJF)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx22_20()
var bQF=_mz(z,'a',['bind:_init',0,'bind:tap',1,'customStyle',1,'data-t',2,'isWxReceipt',3],[],e,s,gg)
_(r,bQF)
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx22_21()
var xSF=_mz(z,'a',['bind:_init',0,'customStyle',1,'isWxReceipt',1],[],e,s,gg)
var oTF=_n('view')
_rz(z,oTF,'class',3,e,s,gg)
var fUF=_mz(z,'c',['bind:_init',4,'customStyle',1,'prefix',2,'price',3],[],e,s,gg)
_(oTF,fUF)
var cVF=_mz(z,'b',['bind:_init',8,'bind:tap',1,'color',2,'customClass',3,'data-t',4,'round',5,'size',6,'textStyle',7],[],e,s,gg)
_(oTF,cVF)
_(xSF,oTF)
_(r,xSF)
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx22_22()
var oXF=_v()
_(r,oXF)
if(_oz(z,0,e,s,gg)){oXF.wxVkey=1
var cYF=_mz(z,'a',['bind:_init',1,'isWxReceipt',1],[],e,s,gg)
var oZF=_n('view')
_rz(z,oZF,'class',3,e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,4,e,s,gg)){l1F.wxVkey=1
}
var a2F=_mz(z,'b',['bind:_init',5,'bind:tap',1,'color',2,'customClass',3,'data-t',4,'round',5,'size',6,'textStyle',7],[],e,s,gg)
_(oZF,a2F)
l1F.wxXCkey=1
_(cYF,oZF)
_(oXF,cYF)
}
oXF.wxXCkey=1
oXF.wxXCkey=3
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx22_23()
var e4F=_v()
_(r,e4F)
if(_oz(z,0,e,s,gg)){e4F.wxVkey=1
var b5F=_mz(z,'b',['bind:_init',1,'bind:click-handle',1,'bind:pure-log',2,'data-t',3,'info',4,'isWxReceipt',5,'themeColor',6],[],e,s,gg)
_(e4F,b5F)
}
else if(_oz(z,8,e,s,gg)){e4F.wxVkey=2
var o6F=_mz(z,'c',['bind:_init',9,'bind:pure-log',1,'cloudConfig',2,'data-t',3,'info',4,'isWxReceipt',5,'navigateTo',6,'returnUrl',7,'themeColor',8],[],e,s,gg)
_(e4F,o6F)
}
else if(_oz(z,18,e,s,gg)){e4F.wxVkey=3
var x7F=_mz(z,'d',['bind:_init',19,'bind:click-handle',1,'data-t',2,'detailUrl',3,'isWxReceipt',4,'navigateTo',5,'prizes',6],[],e,s,gg)
_(e4F,x7F)
}
else if(_oz(z,26,e,s,gg)){e4F.wxVkey=4
var o8F=_mz(z,'f',['bind:_init',27,'bind:click-btn',1,'bind:pure-log',2,'cloudConfig',3,'data-t',4,'info',5,'isWxReceipt',6,'themeColor',7],[],e,s,gg)
_(e4F,o8F)
}
else if(_oz(z,35,e,s,gg)){e4F.wxVkey=5
var f9F=_mz(z,'a',['bind:_init',36,'bind:after-contact',1,'customClass',2,'data-t',3,'h5Link',4,'navigateTo',5],[],e,s,gg)
_(e4F,f9F)
}
else if(_oz(z,42,e,s,gg)){e4F.wxVkey=6
var c0F=_mz(z,'e',['bind:_init',43,'bind:tap',1,'customStyle',2,'data-t',3,'isWxReceipt',4],[],e,s,gg)
_(e4F,c0F)
}
e4F.wxXCkey=1
e4F.wxXCkey=3
e4F.wxXCkey=3
e4F.wxXCkey=3
e4F.wxXCkey=3
e4F.wxXCkey=3
e4F.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx22_24()
var oBG=_mz(z,'a',['bind:_init',0,'bind:contact',1,'businessId',1,'customClass',2,'data-t',3,'openType',4,'sendMessageImg',5,'sendMessagePath',6,'sendMessageTitle',7,'sessionFrom',8,'showMessageCard',9],[],e,s,gg)
var cCG=_n('slot')
_(oBG,cCG)
_(r,oBG)
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx22_25()
var lEG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,2,e,s,gg)){aFG.wxVkey=1
}
var tGG=_v()
_(lEG,tGG)
if(_oz(z,3,e,s,gg)){tGG.wxVkey=1
}
aFG.wxXCkey=1
tGG.wxXCkey=1
_(r,lEG)
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx22_26()
var bIG=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var oJG=_mz(z,'a',['bind:_init',3,'name',1,'style',2],[],e,s,gg)
_(bIG,oJG)
_(r,bIG)
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx22_27()
var oLG=_v()
_(r,oLG)
if(_oz(z,0,e,s,gg)){oLG.wxVkey=1
}
else{oLG.wxVkey=2
var fMG=_v()
_(oLG,fMG)
if(_oz(z,1,e,s,gg)){fMG.wxVkey=1
}
fMG.wxXCkey=1
}
oLG.wxXCkey=1
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx22_28()
var hOG=_v()
_(r,hOG)
if(_oz(z,0,e,s,gg)){hOG.wxVkey=1
var oPG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oRG=_mz(z,'view',['class',3,'data-ref',1,'style',2],[],e,s,gg)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,6,e,s,gg)){lSG.wxVkey=1
}
var oZG=_v()
_(oRG,oZG)
var f1G=function(h3G,c2G,o4G,gg){
var o6G=_mz(z,'g',['bind:_init',10,'bind:log-attach',1,'data-t',2,'info',3,'isWxReceipt',4,'kdtId',5,'navigateTo',6,'orderNo',7,'themeColor',8],[],h3G,c2G,gg)
_(o4G,o6G)
return o4G
}
oZG.wxXCkey=4
_2z(z,8,f1G,e,s,gg,oZG,'cur','index','id')
var aTG=_v()
_(oRG,aTG)
if(_oz(z,19,e,s,gg)){aTG.wxVkey=1
var l7G=_mz(z,'b',['bind:_init',20,'bind:log-attach',1,'cloudConfig',2,'data-t',3,'info',4,'isWxReceipt',5,'navigateTo',6,'themeColor',7],[],e,s,gg)
_(aTG,l7G)
}
var a8G=_v()
_(oRG,a8G)
var t9G=function(bAH,e0G,oBH,gg){
var oDH=_mz(z,'i',['bind:_init',31,'bind:log-attach',1,'cloudConfig',2,'data-t',3,'isWxReceipt',4,'navigateTo',5,'orderNo',6,'promotionInfo',7,'returnUrl',8,'themeColor',9,'themeTag',10],[],bAH,e0G,gg)
_(oBH,oDH)
return oBH
}
a8G.wxXCkey=4
_2z(z,29,t9G,e,s,gg,a8G,'paidPromotionInfo','index','id')
var tUG=_v()
_(oRG,tUG)
if(_oz(z,42,e,s,gg)){tUG.wxVkey=1
var fEH=_mz(z,'a',['bind:_init',43,'bind:show-salesman',1,'data-t',2,'navigateTo',3,'rmId',4,'type',5],[],e,s,gg)
_(tUG,fEH)
}
var eVG=_v()
_(oRG,eVG)
if(_oz(z,49,e,s,gg)){eVG.wxVkey=1
var cFH=_mz(z,'e',['afterPayGuide',50,'bind:_init',1,'bind:log-attach',2,'data-t',3,'kdtId',4,'navigateTo',5],[],e,s,gg)
_(eVG,cFH)
}
var bWG=_v()
_(oRG,bWG)
if(_oz(z,56,e,s,gg)){bWG.wxVkey=1
var hGH=_mz(z,'d',['bind:_init',57,'bind:log-attach',1,'data-t',2,'info',3,'isWxReceipt',4,'navigateTo',5],[],e,s,gg)
_(bWG,hGH)
}
var oXG=_v()
_(oRG,oXG)
if(_oz(z,63,e,s,gg)){oXG.wxVkey=1
var oHH=_mz(z,'f',['bind:_init',64,'bind:log-attach',1,'data-t',2,'info',3,'isWxReceipt',4,'kdtId',5,'navigateTo',6],[],e,s,gg)
_(oXG,oHH)
}
var xYG=_v()
_(oRG,xYG)
if(_oz(z,71,e,s,gg)){xYG.wxVkey=1
var cIH=_mz(z,'c',['bind:_init',72,'bind:log-attach',1,'canUsePointsScene',2,'cloudConfig',3,'data-t',4,'info',5,'isWxReceipt',6,'navigateTo',7,'themeColor',8],[],e,s,gg)
_(xYG,cIH)
}
lSG.wxXCkey=1
aTG.wxXCkey=1
aTG.wxXCkey=3
tUG.wxXCkey=1
tUG.wxXCkey=3
eVG.wxXCkey=1
eVG.wxXCkey=3
bWG.wxXCkey=1
bWG.wxXCkey=3
oXG.wxXCkey=1
oXG.wxXCkey=3
xYG.wxXCkey=1
xYG.wxXCkey=3
_(oPG,oRG)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,81,e,s,gg)){cQG.wxVkey=1
var oJH=_mz(z,'h',['bind:_init',82,'bind:jump',1,'customStyle',2,'data-t',3],[],e,s,gg)
_(cQG,oJH)
}
cQG.wxXCkey=1
cQG.wxXCkey=3
_(hOG,oPG)
}
hOG.wxXCkey=1
hOG.wxXCkey=3
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx22_29()
var aLH=_v()
_(r,aLH)
if(_oz(z,0,e,s,gg)){aLH.wxVkey=1
var tMH=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,4,e,s,gg)){eNH.wxVkey=1
var bOH=_mz(z,'b',['bind:_init',5,'navigateTo',1,'paidPromotion',2],[],e,s,gg)
_(eNH,bOH)
}
else{eNH.wxVkey=2
var oPH=_mz(z,'a',['bind:_init',8,'isWxReceipt',1,'navigateTo',2,'orderNo',3,'paidPromotion',4],[],e,s,gg)
_(eNH,oPH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
eNH.wxXCkey=3
_(aLH,tMH)
}
aLH.wxXCkey=1
aLH.wxXCkey=3
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx22_30()
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx22_31()
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx22_32()
var cTH=_n('view')
_rz(z,cTH,'class',0,e,s,gg)
var oVH=_mz(z,'a',['bind:_init',1,'class',1,'curFontSize',2,'maxWidth',3,'minFontSize',4],[],e,s,gg)
_(cTH,oVH)
var cWH=_n('view')
_rz(z,cWH,'class',6,e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,7,e,s,gg)){oXH.wxVkey=1
var lYH=_mz(z,'b',['bind:_init',8,'bind:change',1,'data-t',2,'time',3,'useSlot',4],[],e,s,gg)
_(oXH,lYH)
}
else{oXH.wxVkey=2
}
oXH.wxXCkey=1
oXH.wxXCkey=3
_(cTH,cWH)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,13,e,s,gg)){hUH.wxVkey=1
}
hUH.wxXCkey=1
_(r,cTH)
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx22_33()
var t1H=_mz(z,'div',['bind:_init',0,'class',1,'data-ref',1],[],e,s,gg)
var e2H=_n('slot')
_(t1H,e2H)
_(r,t1H)
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx22_34()
var o4H=_v()
_(r,o4H)
if(_oz(z,0,e,s,gg)){o4H.wxVkey=1
}
o4H.wxXCkey=1
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx22_35()
var o6H=_mz(z,'b',['autoplay',0,'bind:_init',1,'bind:change',1,'class',2,'data-ref',3,'data-t',4,'indicatorColor',5,'pid',6,'showIndicators',7],[],e,s,gg)
var f7H=_v()
_(o6H,f7H)
var c8H=function(o0H,h9H,cAI,gg){
var lCI=_mz(z,'c',['bind:_init',13,'pid',1],[],o0H,h9H,gg)
var aDI=_v()
_(lCI,aDI)
var tEI=function(bGI,eFI,oHI,gg){
var oJI=_mz(z,'view',['bind:tap',19,'class',1,'data-t',2],[],bGI,eFI,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,22,bGI,eFI,gg)){fKI.wxVkey=1
var cLI=_mz(z,'a',['bind:_init',23,'isBigText',1,'price',2,'themeColors',3],[],bGI,eFI,gg)
_(fKI,cLI)
}
fKI.wxXCkey=1
fKI.wxXCkey=3
_(oHI,oJI)
return oHI
}
aDI.wxXCkey=4
_2z(z,17,tEI,o0H,h9H,gg,aDI,'item','index','alias')
_(cAI,lCI)
return cAI
}
f7H.wxXCkey=4
_2z(z,11,c8H,e,s,gg,f7H,'sitem','sindex','sindex')
_(r,o6H)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx22_36()
var oNI=_mz(z,'c',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customClass',2,'data-t',3,'show',4],[],e,s,gg)
var cOI=_n('view')
_rz(z,cOI,'class',6,e,s,gg)
var aRI=_n('view')
_rz(z,aRI,'class',7,e,s,gg)
var eTI=_mz(z,'e',['bind:_init',8,'info',1,'isReceived',2,'themeColors',3],[],e,s,gg)
_(aRI,eTI)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,12,e,s,gg)){tSI.wxVkey=1
var bUI=_mz(z,'a',['bind:_init',13,'goods',1,'loggerSpm',2,'rmId',3,'themeColors',4],[],e,s,gg)
_(tSI,bUI)
}
tSI.wxXCkey=1
tSI.wxXCkey=3
_(cOI,aRI)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,18,e,s,gg)){oPI.wxVkey=1
var oVI=_mz(z,'d',['bind:_init',19,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'size',5],[],e,s,gg)
_(oPI,oVI)
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,26,e,s,gg)){lQI.wxVkey=1
var xWI=_v()
_(lQI,xWI)
if(_oz(z,27,e,s,gg)){xWI.wxVkey=1
var oXI=_mz(z,'b',['authTypeList',28,'bind:_init',1,'bind:next',2,'class',3,'data-t',4,'kdtId',5,'rmId',6,'type',7],[],e,s,gg)
var fYI=_mz(z,'d',['bind:_init',36,'customClass',1,'loading',2,'round',3,'size',4],[],e,s,gg)
_(oXI,fYI)
_(xWI,oXI)
}
xWI.wxXCkey=1
xWI.wxXCkey=3
}
oPI.wxXCkey=1
oPI.wxXCkey=3
lQI.wxXCkey=1
lQI.wxXCkey=3
_(oNI,cOI)
_(r,oNI)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx22_37()
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx22_38()
var o2I=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customClass',2,'data-t',3,'show',4],[],e,s,gg)
var c3I=_n('view')
_rz(z,c3I,'class',6,e,s,gg)
var o4I=_mz(z,'c',['amount',7,'bind:_init',1,'prefix',2,'quantity',3,'unit',4],[],e,s,gg)
_(c3I,o4I)
var l5I=_mz(z,'b',['bind:_init',12,'class',1,'color',2,'round',3,'textColor',4],[],e,s,gg)
_(c3I,l5I)
_(o2I,c3I)
_(r,o2I)
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx22_39()
var t7I=_mz(z,'a',['bind:_init',0,'noAutoAuth',1,'zIndex',1],[],e,s,gg)
_(r,t7I)
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx22_40()
var b9I=_mz(z,'a',['bind:_init',0,'bind:tap',1,'color',1,'customClass',2,'data-t',3,'plain',4,'round',5],[],e,s,gg)
_(r,b9I)
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx22_41()
var xAJ=_mz(z,'a',['bind:_init',0,'bind:tap',1,'color',1,'customClass',2,'data-t',3,'plain',4,'round',5],[],e,s,gg)
_(r,xAJ)
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx22_42()
var fCJ=_n('view')
var cDJ=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customClass',2,'customStyle',3,'data-t',4,'position',5,'show',6],[],e,s,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,9,e,s,gg)){hEJ.wxVkey=1
var oFJ=_mz(z,'c',['bind:_init',10,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(hEJ,oFJ)
}
else if(_oz(z,15,e,s,gg)){hEJ.wxVkey=2
var cGJ=_mz(z,'b',['bind:_init',16,'class',1],[],e,s,gg)
_(hEJ,cGJ)
var oHJ=_mz(z,'c',['bind:_init',18,'customClass',1],[],e,s,gg)
_(hEJ,oHJ)
}
else{hEJ.wxVkey=3
var lIJ=_v()
_(hEJ,lIJ)
if(_oz(z,21,e,s,gg)){lIJ.wxVkey=1
}
lIJ.wxXCkey=1
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
hEJ.wxXCkey=3
_(fCJ,cDJ)
var aJJ=_mz(z,'a',['bind:_init',22,'bind:click-overlay',1,'closeOnClickOverlay',2,'customClass',3,'customStyle',4,'data-t',5,'overlayStyle',6,'show',7],[],e,s,gg)
var tKJ=_mz(z,'view',['bind:tap',30,'class',1,'data-t',2],[],e,s,gg)
var eLJ=_n('view')
_rz(z,eLJ,'class',33,e,s,gg)
var bMJ=_mz(z,'p',['bind:_init',34,'class',1],[],e,s,gg)
_(eLJ,bMJ)
var oNJ=_mz(z,'p',['bind:_init',36,'class',1],[],e,s,gg)
_(eLJ,oNJ)
_(tKJ,eLJ)
_(aJJ,tKJ)
_(fCJ,aJJ)
_(r,fCJ)
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx22_43()
var oPJ=_n('view')
var fQJ=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customStyle',2,'data-t',3,'position',4,'show',5,'zIndex',6],[],e,s,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,8,e,s,gg)){cRJ.wxVkey=1
}
cRJ.wxXCkey=1
_(oPJ,fQJ)
var hSJ=_mz(z,'a',['bind:_init',9,'bind:click-overlay',1,'closeOnClickOverlay',2,'customClass',3,'customStyle',4,'data-t',5,'overlayStyle',6,'show',7],[],e,s,gg)
var oTJ=_mz(z,'view',['bind:tap',17,'class',1,'data-t',2],[],e,s,gg)
var cUJ=_n('view')
_rz(z,cUJ,'class',20,e,s,gg)
var oVJ=_mz(z,'p',['bind:_init',21,'class',1],[],e,s,gg)
_(cUJ,oVJ)
var lWJ=_mz(z,'p',['bind:_init',23,'class',1],[],e,s,gg)
_(cUJ,lWJ)
_(oTJ,cUJ)
_(hSJ,oTJ)
_(oPJ,hSJ)
_(r,oPJ)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx22_44()
var tYJ=_mz(z,'a',['bind:_init',0,'bind:tap',1,'color',1,'customStyle',2,'data-t',3,'plain',4,'round',5],[],e,s,gg)
_(r,tYJ)
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx22_45()
var b1J=_v()
_(r,b1J)
if(_oz(z,0,e,s,gg)){b1J.wxVkey=1
var o2J=_v()
_(b1J,o2J)
if(_oz(z,1,e,s,gg)){o2J.wxVkey=1
var x3J=_mz(z,'b',['bind:_init',2,'bind:click-overlay',1,'class',2,'closeOnClickOverlay',3,'customStyle',4,'data-t',5,'zIndex',6],[],e,s,gg)
var o4J=_v()
_(x3J,o4J)
if(_oz(z,9,e,s,gg)){o4J.wxVkey=1
var f5J=_v()
_(o4J,f5J)
var c6J=function(o8J,h7J,c9J,gg){
var lAK=_n('view')
var aBK=_v()
_(lAK,aBK)
if(_oz(z,14,o8J,h7J,gg)){aBK.wxVkey=1
}
else{aBK.wxVkey=2
var tCK=_v()
_(aBK,tCK)
if(_oz(z,15,o8J,h7J,gg)){tCK.wxVkey=1
var eDK=_mz(z,'a',['bind:_init',16,'bind:contact',1,'businessId',2,'contactClass',3,'openType',4,'sessionFrom',5],[],o8J,h7J,gg)
_(tCK,eDK)
}
tCK.wxXCkey=1
tCK.wxXCkey=3
}
aBK.wxXCkey=1
aBK.wxXCkey=3
_(c9J,lAK)
return c9J
}
f5J.wxXCkey=4
_2z(z,12,c6J,e,s,gg,f5J,'item','index','index')
}
else{o4J.wxVkey=2
var bEK=_n('view')
var oFK=_v()
_(bEK,oFK)
if(_oz(z,22,e,s,gg)){oFK.wxVkey=1
}
else{oFK.wxVkey=2
var xGK=_v()
_(oFK,xGK)
if(_oz(z,24,e,s,gg)){xGK.wxVkey=1
var oHK=_mz(z,'a',['bind:_init',25,'bind:contact',1,'businessId',2,'contactClass',3,'openType',4,'sessionFrom',5],[],e,s,gg)
_(xGK,oHK)
}
xGK.wxXCkey=1
xGK.wxXCkey=3
}
oFK.wxXCkey=1
oFK.wxXCkey=3
_(o4J,bEK)
}
o4J.wxXCkey=1
o4J.wxXCkey=3
o4J.wxXCkey=3
_(o2J,x3J)
}
o2J.wxXCkey=1
o2J.wxXCkey=3
}
b1J.wxXCkey=1
b1J.wxXCkey=3
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx22_46()
var cJK=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var hKK=_v()
_(cJK,hKK)
var oLK=function(oNK,cMK,lOK,gg){
var tQK=_v()
_(lOK,tQK)
if(_oz(z,7,oNK,cMK,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
return lOK
}
hKK.wxXCkey=2
_2z(z,5,oLK,e,s,gg,hKK,'normalText','index','normalText')
var eRK=_mz(z,'a',['bind:_init',8,'class',1,'color',2,'customClass',3,'round',4,'size',5,'textStyle',6,'type',7],[],e,s,gg)
_(cJK,eRK)
_(r,cJK)
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx22_47()
var oTK=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'class',2,'clickable',3,'data-t',4,'isLink',5,'titleClass',6],[],e,s,gg)
var xUK=_mz(z,'view',['class',8,'slot',1],[],e,s,gg)
var oVK=_n('view')
_rz(z,oVK,'class',10,e,s,gg)
var fWK=_mz(z,'i',['bind:_init',11,'class',1,'style',2],[],e,s,gg)
_(oVK,fWK)
var cXK=_mz(z,'i',['bind:_init',14,'class',1,'style',2],[],e,s,gg)
_(oVK,cXK)
_(xUK,oVK)
var hYK=_v()
_(xUK,hYK)
var oZK=function(o2K,c1K,l3K,gg){
var t5K=_v()
_(l3K,t5K)
if(_oz(z,21,o2K,c1K,gg)){t5K.wxVkey=1
}
t5K.wxXCkey=1
return l3K
}
hYK.wxXCkey=2
_2z(z,19,oZK,e,s,gg,hYK,'normalText','index','normalText')
_(oTK,xUK)
_(r,oTK)
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx22_48()
var b7K=_v()
_(r,b7K)
if(_oz(z,0,e,s,gg)){b7K.wxVkey=1
var o8K=_n('view')
var x9K=_v()
_(o8K,x9K)
if(_oz(z,1,e,s,gg)){x9K.wxVkey=1
var o0K=_mz(z,'a',['bind:_init',2,'bind:tap',1,'boldTextList',2,'data-t',3,'normalTextList',4,'themeColor',5],[],e,s,gg)
_(x9K,o0K)
}
else{x9K.wxVkey=2
var fAL=_mz(z,'b',['bind:_init',8,'bind:tap',1,'boldTextList',2,'data-t',3,'normalTextList',4,'themeColors',5],[],e,s,gg)
_(x9K,fAL)
}
x9K.wxXCkey=1
x9K.wxXCkey=3
x9K.wxXCkey=3
_(b7K,o8K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx22_49()
var hCL=_mz(z,'a',['bind:_init',0,'bind:tap',1,'color',1,'customClass',2,'customStyle',3,'data-t',4,'plain',5,'round',6],[],e,s,gg)
_(r,hCL)
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx22_50()
var cEL=_n('view')
var lGL=_mz(z,'b',['bind:_init',0,'bind:click-overlay',1,'bind:close',1,'closeOnClickOverlay',2,'customClass',3,'customStyle',4,'data-t',5,'position',6,'show',7],[],e,s,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,10,e,s,gg)){aHL.wxVkey=1
var tIL=_n('view')
_rz(z,tIL,'class',11,e,s,gg)
var eJL=_mz(z,'c',['bind:_init',12,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(tIL,eJL)
var bKL=_mz(z,'c',['bind:_init',16,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(tIL,bKL)
_(aHL,tIL)
}
else if(_oz(z,21,e,s,gg)){aHL.wxVkey=2
var oLL=_n('view')
_rz(z,oLL,'class',22,e,s,gg)
var xML=_mz(z,'c',['bind:_init',23,'customClass',1],[],e,s,gg)
_(oLL,xML)
var oNL=_mz(z,'c',['bind:_init',25,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(oLL,oNL)
_(aHL,oLL)
}
else{aHL.wxVkey=3
var fOL=_n('view')
_rz(z,fOL,'class',30,e,s,gg)
var cPL=_mz(z,'c',['bind:_init',31,'bind:tap',1,'customClass',2,'data-t',3,'style',4],[],e,s,gg)
_(fOL,cPL)
var hQL=_mz(z,'c',['bind:_init',36,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(fOL,hQL)
_(aHL,fOL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
aHL.wxXCkey=3
aHL.wxXCkey=3
_(cEL,lGL)
var oFL=_v()
_(cEL,oFL)
if(_oz(z,40,e,s,gg)){oFL.wxVkey=1
var oRL=_mz(z,'a',['bind:_init',41,'bind:onClose',1,'data-t',2,'rmId',3,'src',4,'visible',5,'width',6],[],e,s,gg)
_(oFL,oRL)
}
oFL.wxXCkey=1
oFL.wxXCkey=3
_(r,cEL)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx22_51()
var oTL=_mz(z,'a',['bind:_init',0,'customClass',1,'show',1],[],e,s,gg)
var lUL=_mz(z,'p',['bind:_init',3,'class',1],[],e,s,gg)
_(oTL,lUL)
var aVL=_mz(z,'b',['bind:_init',5,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(oTL,aVL)
_(r,oTL)
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx22_52()
var eXL=_mz(z,'b',['bind:_init',0,'class',1,'closeOnPopstate',1,'customStyle',2,'show',3,'showConfirmButton',4,'theme',5,'useSlot',6],[],e,s,gg)
var bYL=_mz(z,'a',['bind:_init',8,'bind:tap',1,'block',2,'color',3,'customClass',4,'data-t',5,'textStyle',6,'type',7],[],e,s,gg)
_(eXL,bYL)
_(r,eXL)
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx22_53()
var x1L=_v()
_(r,x1L)
if(_oz(z,0,e,s,gg)){x1L.wxVkey=1
var o2L=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o6L=_v()
_(o2L,o6L)
var c7L=function(l9L,o8L,a0L,gg){
var eBM=_n('view')
_rz(z,eBM,'class',7,l9L,o8L,gg)
var bCM=_v()
_(eBM,bCM)
if(_oz(z,9,l9L,o8L,gg)){bCM.wxVkey=1
var oDM=_v()
_(bCM,oDM)
if(_oz(z,10,l9L,o8L,gg)){oDM.wxVkey=1
var xEM=_mz(z,'e',['bind:_init',11,'border',1,'rmId',2],[],l9L,o8L,gg)
_(oDM,xEM)
}
oDM.wxXCkey=1
oDM.wxXCkey=3
}
else if(_oz(z,15,l9L,o8L,gg)){bCM.wxVkey=2
var oFM=_v()
_(bCM,oFM)
if(_oz(z,16,l9L,o8L,gg)){oFM.wxVkey=1
var fGM=_mz(z,'g',['bind:_init',17,'rmId',1],[],l9L,o8L,gg)
_(oFM,fGM)
}
oFM.wxXCkey=1
oFM.wxXCkey=3
}
else if(_oz(z,20,l9L,o8L,gg)){bCM.wxVkey=3
var cHM=_v()
_(bCM,cHM)
if(_oz(z,21,l9L,o8L,gg)){cHM.wxVkey=1
var hIM=_mz(z,'f',['bind:_init',22,'rmId',1],[],l9L,o8L,gg)
_(cHM,hIM)
}
cHM.wxXCkey=1
cHM.wxXCkey=3
}
else if(_oz(z,25,l9L,o8L,gg)){bCM.wxVkey=4
var oJM=_v()
_(bCM,oJM)
if(_oz(z,26,l9L,o8L,gg)){oJM.wxVkey=1
var cKM=_mz(z,'h',['bind:_init',27,'rmId',1],[],l9L,o8L,gg)
_(oJM,cKM)
}
oJM.wxXCkey=1
oJM.wxXCkey=3
}
else if(_oz(z,30,l9L,o8L,gg)){bCM.wxVkey=5
var oLM=_v()
_(bCM,oLM)
if(_oz(z,31,l9L,o8L,gg)){oLM.wxVkey=1
var lMM=_mz(z,'c',['bind:_init',32,'rmId',1],[],l9L,o8L,gg)
_(oLM,lMM)
}
oLM.wxXCkey=1
oLM.wxXCkey=3
}
else if(_oz(z,35,l9L,o8L,gg)){bCM.wxVkey=6
var aNM=_v()
_(bCM,aNM)
if(_oz(z,36,l9L,o8L,gg)){aNM.wxVkey=1
var tOM=_mz(z,'d',['bind:_init',37,'rmId',1],[],l9L,o8L,gg)
_(aNM,tOM)
}
aNM.wxXCkey=1
aNM.wxXCkey=3
}
else{bCM.wxVkey=7
var ePM=_mz(z,'j',['bind:_init',39,'bind:tap',1,'color',2,'customClass',3,'customStyle',4,'data-t',5,'plain',6],[],l9L,o8L,gg)
_(bCM,ePM)
}
bCM.wxXCkey=1
bCM.wxXCkey=3
bCM.wxXCkey=3
bCM.wxXCkey=3
bCM.wxXCkey=3
bCM.wxXCkey=3
bCM.wxXCkey=3
bCM.wxXCkey=3
_(a0L,eBM)
return a0L
}
o6L.wxXCkey=4
_2z(z,5,c7L,e,s,gg,o6L,'item','index','index')
var f3L=_v()
_(o2L,f3L)
if(_oz(z,46,e,s,gg)){f3L.wxVkey=1
var bQM=_mz(z,'i',['bind:_init',47,'rmId',1],[],e,s,gg)
_(f3L,bQM)
}
var c4L=_v()
_(o2L,c4L)
if(_oz(z,49,e,s,gg)){c4L.wxVkey=1
var oRM=_mz(z,'a',['bind:_init',50,'rmId',1],[],e,s,gg)
_(c4L,oRM)
}
var h5L=_v()
_(o2L,h5L)
if(_oz(z,52,e,s,gg)){h5L.wxVkey=1
var xSM=_mz(z,'b',['bind:_init',53,'rmId',1],[],e,s,gg)
_(h5L,xSM)
}
f3L.wxXCkey=1
f3L.wxXCkey=3
c4L.wxXCkey=1
c4L.wxXCkey=3
h5L.wxXCkey=1
h5L.wxXCkey=3
_(x1L,o2L)
}
x1L.wxXCkey=1
x1L.wxXCkey=3
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx22_54()
var fUM=_v()
_(r,fUM)
if(_oz(z,0,e,s,gg)){fUM.wxVkey=1
var cVM=_mz(z,'a',['bind:_init',1,'mask',1,'show',2,'zIndex',3],[],e,s,gg)
_(fUM,cVM)
}
fUM.wxXCkey=1
fUM.wxXCkey=3
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx22_55()
var oXM=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cYM=_v()
_(oXM,cYM)
if(_oz(z,3,e,s,gg)){cYM.wxVkey=1
}
else{cYM.wxVkey=2
var oZM=_v()
_(cYM,oZM)
if(_oz(z,5,e,s,gg)){oZM.wxVkey=1
var a2M=_mz(z,'a',['bind:_init',6,'class',1,'type',2],[],e,s,gg)
_(oZM,a2M)
}
else{oZM.wxVkey=2
}
var l1M=_v()
_(cYM,l1M)
if(_oz(z,9,e,s,gg)){l1M.wxVkey=1
}
oZM.wxXCkey=1
oZM.wxXCkey=3
l1M.wxXCkey=1
}
cYM.wxXCkey=1
cYM.wxXCkey=3
_(r,oXM)
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx22_56()
var e4M=_mz(z,'b',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customStyle',2,'data-t',3,'position',4,'show',5],[],e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,8,e,s,gg)){b5M.wxVkey=1
var o6M=_mz(z,'a',['bg',9,'bind:_init',1,'bind:tap',2,'customClass',3,'data-t',4],[],e,s,gg)
_(b5M,o6M)
}
else{b5M.wxVkey=2
var x7M=_v()
_(b5M,x7M)
if(_oz(z,16,e,s,gg)){x7M.wxVkey=1
var o8M=_mz(z,'c',['bind:_init',17,'class',1],[],e,s,gg)
_(x7M,o8M)
}
else{x7M.wxVkey=2
}
var f9M=_n('view')
_rz(z,f9M,'class',20,e,s,gg)
var c0M=_v()
_(f9M,c0M)
if(_oz(z,21,e,s,gg)){c0M.wxVkey=1
var oBN=_mz(z,'a',['bind:_init',22,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(c0M,oBN)
}
else{c0M.wxVkey=2
var cCN=_mz(z,'a',['bind:_init',26,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(c0M,cCN)
}
var hAN=_v()
_(f9M,hAN)
if(_oz(z,30,e,s,gg)){hAN.wxVkey=1
var oDN=_mz(z,'a',['bind:_init',31,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(hAN,oDN)
}
c0M.wxXCkey=1
c0M.wxXCkey=3
c0M.wxXCkey=3
hAN.wxXCkey=1
hAN.wxXCkey=3
_(b5M,f9M)
x7M.wxXCkey=1
x7M.wxXCkey=3
}
b5M.wxXCkey=1
b5M.wxXCkey=3
b5M.wxXCkey=3
_(r,e4M)
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx22_57()
var aFN=_mz(z,'b',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customStyle',2,'data-t',3,'position',4,'show',5],[],e,s,gg)
var tGN=_n('view')
_rz(z,tGN,'class',7,e,s,gg)
var eHN=_v()
_(tGN,eHN)
if(_oz(z,9,e,s,gg)){eHN.wxVkey=1
}
var bIN=_v()
_(tGN,bIN)
if(_oz(z,11,e,s,gg)){bIN.wxVkey=1
}
var oJN=_v()
_(tGN,oJN)
if(_oz(z,13,e,s,gg)){oJN.wxVkey=1
}
eHN.wxXCkey=1
bIN.wxXCkey=1
oJN.wxXCkey=1
_(aFN,tGN)
var xKN=_mz(z,'a',['bind:_init',14,'bind:tap',1,'block',2,'customClass',3,'customStyle',4,'data-t',5],[],e,s,gg)
_(aFN,xKN)
_(r,aFN)
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx22_58()
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx22_59()
var cNN=_mz(z,'b',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customClass',2,'data-t',3,'position',4,'show',5],[],e,s,gg)
var hON=_v()
_(cNN,hON)
if(_oz(z,7,e,s,gg)){hON.wxVkey=1
}
else if(_oz(z,8,e,s,gg)){hON.wxVkey=2
var oPN=_mz(z,'c',['bind:_init',9,'class',1],[],e,s,gg)
_(hON,oPN)
}
else{hON.wxVkey=3
}
var cQN=_mz(z,'a',['bind:_init',12,'bind:tap',1,'block',2,'color',3,'customClass',4,'data-t',5,'type',6],[],e,s,gg)
_(cNN,cQN)
hON.wxXCkey=1
hON.wxXCkey=3
_(r,cNN)
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx22_60()
var lSN=_mz(z,'b',['bind:_init',0,'bind:click-overlay',1,'closeOnClickOverlay',1,'customStyle',2,'data-t',3,'position',4,'show',5],[],e,s,gg)
var aTN=_n('view')
_rz(z,aTN,'class',7,e,s,gg)
var tUN=_mz(z,'a',['bind:_init',8,'bind:tap',1,'customClass',2,'customStyle',3,'data-t',4],[],e,s,gg)
_(aTN,tUN)
var eVN=_mz(z,'a',['bind:_init',13,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(aTN,eVN)
_(lSN,aTN)
_(r,lSN)
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx22_61()
var oXN=_v()
_(r,oXN)
if(_oz(z,0,e,s,gg)){oXN.wxVkey=1
var xYN=_v()
_(oXN,xYN)
if(_oz(z,2,e,s,gg)){xYN.wxVkey=1
var oZN=_v()
_(xYN,oZN)
if(_oz(z,3,e,s,gg)){oZN.wxVkey=1
var f1N=_mz(z,'a',['bind:_init',4,'rmId',1],[],e,s,gg)
_(oZN,f1N)
}
oZN.wxXCkey=1
oZN.wxXCkey=3
}
xYN.wxXCkey=1
xYN.wxXCkey=3
}
oXN.wxXCkey=1
oXN.wxXCkey=3
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx22_62()
var h3N=_n('view')
var o4N=_v()
_(h3N,o4N)
if(_oz(z,0,e,s,gg)){o4N.wxVkey=1
var o6N=_n('view')
_rz(z,o6N,'class',1,e,s,gg)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,2,e,s,gg)){l7N.wxVkey=1
}
var a8N=_v()
_(o6N,a8N)
if(_oz(z,4,e,s,gg)){a8N.wxVkey=1
var xCO=_v()
_(a8N,xCO)
if(_oz(z,5,e,s,gg)){xCO.wxVkey=1
var oDO=_mz(z,'d',['bind:_init',6,'rmId',1],[],e,s,gg)
_(xCO,oDO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
}
var t9N=_v()
_(o6N,t9N)
if(_oz(z,9,e,s,gg)){t9N.wxVkey=1
var fEO=_v()
_(t9N,fEO)
if(_oz(z,10,e,s,gg)){fEO.wxVkey=1
var cFO=_mz(z,'a',['bind:_init',11,'rmId',1],[],e,s,gg)
_(fEO,cFO)
}
fEO.wxXCkey=1
fEO.wxXCkey=3
}
var e0N=_v()
_(o6N,e0N)
if(_oz(z,14,e,s,gg)){e0N.wxVkey=1
var hGO=_v()
_(e0N,hGO)
if(_oz(z,15,e,s,gg)){hGO.wxVkey=1
var oHO=_mz(z,'e',['activityUrl',16,'bind:_init',1,'rmId',2,'weappImg',3,'webImg',4],[],e,s,gg)
_(hGO,oHO)
}
hGO.wxXCkey=1
hGO.wxXCkey=3
}
var bAO=_v()
_(o6N,bAO)
if(_oz(z,22,e,s,gg)){bAO.wxVkey=1
var cIO=_v()
_(bAO,cIO)
if(_oz(z,23,e,s,gg)){cIO.wxVkey=1
var oJO=_mz(z,'b',['bind:_init',24,'rmId',1],[],e,s,gg)
_(cIO,oJO)
}
cIO.wxXCkey=1
cIO.wxXCkey=3
}
var oBO=_v()
_(o6N,oBO)
if(_oz(z,27,e,s,gg)){oBO.wxVkey=1
var lKO=_v()
_(oBO,lKO)
if(_oz(z,28,e,s,gg)){lKO.wxVkey=1
var aLO=_mz(z,'c',['bind:_init',29,'rmId',1],[],e,s,gg)
_(lKO,aLO)
}
lKO.wxXCkey=1
lKO.wxXCkey=3
}
l7N.wxXCkey=1
a8N.wxXCkey=1
a8N.wxXCkey=3
t9N.wxXCkey=1
t9N.wxXCkey=3
e0N.wxXCkey=1
e0N.wxXCkey=3
bAO.wxXCkey=1
bAO.wxXCkey=3
oBO.wxXCkey=1
oBO.wxXCkey=3
_(o4N,o6N)
}
var c5N=_v()
_(h3N,c5N)
if(_oz(z,31,e,s,gg)){c5N.wxVkey=1
var tMO=_mz(z,'f',['bind:_init',32,'bind:jump',1,'customStyle',2,'data-t',3],[],e,s,gg)
_(c5N,tMO)
}
o4N.wxXCkey=1
o4N.wxXCkey=3
c5N.wxXCkey=1
c5N.wxXCkey=3
_(r,h3N)
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx22_63()
var bOO=_v()
_(r,bOO)
var oPO=function(oRO,xQO,fSO,gg){
var hUO=_mz(z,'view',['bind:tap',4,'data-t',1],[],oRO,xQO,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,6,oRO,xQO,gg)){oVO.wxVkey=1
var oXO=_mz(z,'a',['bind:_init',7,'customClass',1,'round',2,'size',3,'type',4],[],oRO,xQO,gg)
_(oVO,oXO)
}
var cWO=_v()
_(hUO,cWO)
if(_oz(z,12,oRO,xQO,gg)){cWO.wxVkey=1
var lYO=_n('view')
_rz(z,lYO,'class',13,oRO,xQO,gg)
var aZO=_mz(z,'view',['class',14,'style',1],[],oRO,xQO,gg)
var t1O=_v()
_(aZO,t1O)
if(_oz(z,16,oRO,xQO,gg)){t1O.wxVkey=1
}
var e2O=_v()
_(aZO,e2O)
if(_oz(z,17,oRO,xQO,gg)){e2O.wxVkey=1
}
var b3O=_v()
_(aZO,b3O)
if(_oz(z,18,oRO,xQO,gg)){b3O.wxVkey=1
}
t1O.wxXCkey=1
e2O.wxXCkey=1
b3O.wxXCkey=1
_(lYO,aZO)
var o4O=_mz(z,'a',['bind:_init',19,'customClass',1,'round',2,'size',3,'type',4],[],oRO,xQO,gg)
_(lYO,o4O)
_(cWO,lYO)
}
oVO.wxXCkey=1
oVO.wxXCkey=3
cWO.wxXCkey=1
cWO.wxXCkey=3
_(fSO,hUO)
return fSO
}
bOO.wxXCkey=4
_2z(z,2,oPO,e,s,gg,bOO,'item','index','cooperateKdtId')
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx22_64()
var o6O=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var f7O=_n('view')
_rz(z,f7O,'class',4,e,s,gg)
var c8O=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var h9O=_v()
_(c8O,h9O)
if(_oz(z,7,e,s,gg)){h9O.wxVkey=1
}
var o0O=_v()
_(c8O,o0O)
if(_oz(z,8,e,s,gg)){o0O.wxVkey=1
}
var cAP=_v()
_(c8O,cAP)
if(_oz(z,9,e,s,gg)){cAP.wxVkey=1
}
h9O.wxXCkey=1
o0O.wxXCkey=1
cAP.wxXCkey=1
_(f7O,c8O)
var oBP=_mz(z,'a',['bind:_init',10,'customClass',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(f7O,oBP)
_(o6O,f7O)
_(r,o6O)
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx22_65()
var aDP=_n('view')
_rz(z,aDP,'class',0,e,s,gg)
var tEP=_v()
_(aDP,tEP)
if(_oz(z,1,e,s,gg)){tEP.wxVkey=1
}
var eFP=_mz(z,'b',['bind:_init',2,'closeOnClickOverlay',1,'customClass',2,'show',3],[],e,s,gg)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,6,e,s,gg)){bGP.wxVkey=1
}
else if(_oz(z,7,e,s,gg)){bGP.wxVkey=2
var oHP=_mz(z,'view',['bind:tap',8,'class',1,'data-t',2],[],e,s,gg)
var xIP=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,13,e,s,gg)){oJP.wxVkey=1
}
var fKP=_v()
_(xIP,fKP)
if(_oz(z,14,e,s,gg)){fKP.wxVkey=1
}
var cLP=_v()
_(xIP,cLP)
if(_oz(z,15,e,s,gg)){cLP.wxVkey=1
}
oJP.wxXCkey=1
fKP.wxXCkey=1
cLP.wxXCkey=1
_(oHP,xIP)
_(bGP,oHP)
}
var hMP=_mz(z,'a',['bind:_init',16,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'size',5],[],e,s,gg)
_(eFP,hMP)
bGP.wxXCkey=1
_(aDP,eFP)
tEP.wxXCkey=1
_(r,aDP)
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
var m65=function(e,s,r,gg){
var z=gz$gwx22_66()
var cOP=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var oPP=_mz(z,'b',['bind:_init',3,'bind:change',1,'data-ref',2,'data-t',3,'format',4,'millisecond',5,'time',6,'useSlot',7],[],e,s,gg)
_(cOP,oPP)
var lQP=_mz(z,'a',['bind:_init',11,'customClass',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(cOP,lQP)
_(r,cOP)
return r
}
e_[x[65]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx22_67()
var tSP=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var eTP=_mz(z,'a',['bind:_init',3,'name',1],[],e,s,gg)
_(tSP,eTP)
_(r,tSP)
return r
}
e_[x[66]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx22_68()
var oVP=_v()
_(r,oVP)
if(_oz(z,0,e,s,gg)){oVP.wxVkey=1
var xWP=_n('view')
_rz(z,xWP,'class',1,e,s,gg)
var oXP=_v()
_(xWP,oXP)
if(_oz(z,2,e,s,gg)){oXP.wxVkey=1
var o2P=_mz(z,'b',['bind:_init',3,'bind:onLogger',1,'data-t',2,'originData',3],[],e,s,gg)
_(oXP,o2P)
}
var fYP=_v()
_(xWP,fYP)
if(_oz(z,7,e,s,gg)){fYP.wxVkey=1
var c3P=_mz(z,'a',['bind:_init',8,'bind:onLogger',1,'data-t',2,'originData',3],[],e,s,gg)
_(fYP,c3P)
}
var cZP=_v()
_(xWP,cZP)
if(_oz(z,12,e,s,gg)){cZP.wxVkey=1
var o4P=_mz(z,'c',['bind:_init',13,'bind:onLogger',1,'data-t',2,'originData',3],[],e,s,gg)
_(cZP,o4P)
}
var h1P=_v()
_(xWP,h1P)
if(_oz(z,17,e,s,gg)){h1P.wxVkey=1
var l5P=_mz(z,'d',['bind:_init',18,'bind:onLogger',1,'data-t',2,'originData',3],[],e,s,gg)
_(h1P,l5P)
}
oXP.wxXCkey=1
oXP.wxXCkey=3
fYP.wxXCkey=1
fYP.wxXCkey=3
cZP.wxXCkey=1
cZP.wxXCkey=3
h1P.wxXCkey=1
h1P.wxXCkey=3
_(oVP,xWP)
}
oVP.wxXCkey=1
oVP.wxXCkey=3
return r
}
e_[x[67]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m68=function(e,s,r,gg){
var z=gz$gwx22_69()
var t7P=_v()
_(r,t7P)
if(_oz(z,0,e,s,gg)){t7P.wxVkey=1
var e8P=_n('a')
_rz(z,e8P,'bind:_init',1,e,s,gg)
_(t7P,e8P)
}
t7P.wxXCkey=1
t7P.wxXCkey=3
return r
}
e_[x[68]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx22_70()
var o0P=_v()
_(r,o0P)
if(_oz(z,0,e,s,gg)){o0P.wxVkey=1
var xAQ=_v()
_(o0P,xAQ)
if(_oz(z,2,e,s,gg)){xAQ.wxVkey=1
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,3,e,s,gg)){oBQ.wxVkey=1
var fCQ=_mz(z,'a',['bind:_init',4,'rmId',1],[],e,s,gg)
_(oBQ,fCQ)
}
oBQ.wxXCkey=1
oBQ.wxXCkey=3
}
xAQ.wxXCkey=1
xAQ.wxXCkey=3
}
o0P.wxXCkey=1
o0P.wxXCkey=3
return r
}
e_[x[69]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx22_71()
var hEQ=_mz(z,'a',['bind:_init',0,'bind:tap',1,'block',1,'data-t',2,'loading',3,'plain',4,'type',5],[],e,s,gg)
_(r,hEQ)
return r
}
e_[x[70]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx22_72()
return r
}
e_[x[71]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
var m72=function(e,s,r,gg){
var z=gz$gwx22_73()
var oHQ=_n('view')
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,0,e,s,gg)){lIQ.wxVkey=1
var aJQ=_n('view')
_rz(z,aJQ,'class',1,e,s,gg)
var tKQ=_v()
_(aJQ,tKQ)
if(_oz(z,2,e,s,gg)){tKQ.wxVkey=1
}
var eLQ=_v()
_(aJQ,eLQ)
if(_oz(z,3,e,s,gg)){eLQ.wxVkey=1
var oNQ=_mz(z,'i',['bind:_init',4,'class',1],[],e,s,gg)
_(eLQ,oNQ)
}
var bMQ=_v()
_(aJQ,bMQ)
if(_oz(z,6,e,s,gg)){bMQ.wxVkey=1
}
tKQ.wxXCkey=1
eLQ.wxXCkey=1
eLQ.wxXCkey=3
bMQ.wxXCkey=1
_(lIQ,aJQ)
}
else if(_oz(z,7,e,s,gg)){lIQ.wxVkey=2
var xOQ=_n('b')
_rz(z,xOQ,'bind:_init',8,e,s,gg)
_(lIQ,xOQ)
}
else if(_oz(z,9,e,s,gg)){lIQ.wxVkey=3
var oPQ=_mz(z,'a',['bind:_init',10,'bind:tap',1,'data-t',2,'loading',3],[],e,s,gg)
_(lIQ,oPQ)
}
lIQ.wxXCkey=1
lIQ.wxXCkey=3
lIQ.wxXCkey=3
lIQ.wxXCkey=3
_(r,oHQ)
return r
}
e_[x[72]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx22_74()
var cRQ=_n('view')
_rz(z,cRQ,'class',0,e,s,gg)
var hSQ=_mz(z,'b',['bind:_init',1,'bind:cancel',1,'bind:close',2,'bind:select',3,'data-t',4,'options',5,'safeAreaInsetBottom',6,'show',7,'title',8],[],e,s,gg)
_(cRQ,hSQ)
var oTQ=_mz(z,'a',['bind:_init',10,'customClass',1,'show',2],[],e,s,gg)
var oVQ=_n('view')
_rz(z,oVQ,'class',13,e,s,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,14,e,s,gg)){lWQ.wxVkey=1
}
var aXQ=_v()
_(oVQ,aXQ)
if(_oz(z,15,e,s,gg)){aXQ.wxVkey=1
}
lWQ.wxXCkey=1
aXQ.wxXCkey=1
_(oTQ,oVQ)
var cUQ=_v()
_(oTQ,cUQ)
if(_oz(z,16,e,s,gg)){cUQ.wxVkey=1
}
cUQ.wxXCkey=1
_(cRQ,oTQ)
_(r,cRQ)
return r
}
e_[x[73]]={f:m73,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/paid/@y-open/vt/dist/share-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./options","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/@y-open/vt/dist/share-sheet/index.wxml'] = [$gwx22, './packages/paid/@y-open/vt/dist/share-sheet/index.wxml'];else __wxAppCode__['packages/paid/@y-open/vt/dist/share-sheet/index.wxml'] = $gwx22( './packages/paid/@y-open/vt/dist/share-sheet/index.wxml' );
		__wxAppCode__['packages/paid/@y-open/vt/dist/share-sheet/options.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/@y-open/vt/dist/share-sheet/options.wxml'] = [$gwx22, './packages/paid/@y-open/vt/dist/share-sheet/options.wxml'];else __wxAppCode__['packages/paid/@y-open/vt/dist/share-sheet/options.wxml'] = $gwx22( './packages/paid/@y-open/vt/dist/share-sheet/options.wxml' );
		__wxAppCode__['packages/paid/pay-result/success/index.json'] = {"navigationBarTitleText":"付款详情","usingComponents":{"a":"./../../rt/wsc-tee-trade-paid-page-setup-local/rt/Main","b":"./../../rt/wsc-tee-trade-paid-state-local/rt/PaidState","c":"./../../rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main","d":"./../../rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main","e":"./../../rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction","f":"./../../rt/wsc-tee-trade-paid-ext-holder-local/rt/Main","g":"./../../rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main","h":"./../../rt/wsc-tee-trade-paid-recommend-block-local/rt/Main","i":"./../../rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog","j":"./../../rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog","k":"./../../rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog","l":"./../../rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog","m":"./../../rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog","n":"./../../rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog","o":"/packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget","p":"/packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main","q":"./../../rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog","r":"./../../rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main","s":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","t":"./../../rt/ppt-protocol-local/widgets/rt/InjectProtocol","u":"/packages/async-tee/@y-open/vt/dist/toast/index","v":"/packages/async-tee/@y-open/vt/dist/dialog/index","w":"/pages/common/page-container/index","x":"/packages/async-main/pages/common/page-container/components/copyright/index","_":"../../../../components/_/index"},"componentPlaceholder":{"o":"_","p":"_","u":"_","v":"_","x":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/pay-result/success/index.wxml'] = [$gwx22, './packages/paid/pay-result/success/index.wxml'];else __wxAppCode__['packages/paid/pay-result/success/index.wxml'] = $gwx22( './packages/paid/pay-result/success/index.wxml' );
		__wxAppCode__['packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/dialog/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.wxml'] = [$gwx22, './packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.wxml'];else __wxAppCode__['packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.wxml'] = $gwx22( './packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../../wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog","b":"./../../wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog","c":"./../../wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../../wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo","b":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.json'] = {"component":true,"usingComponents":{"a":"./widgets/ConcatButton","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"./Container","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.json'] = {"component":true,"usingComponents":{"a":"./Container","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.json'] = {"component":true,"usingComponents":{"a":"./BaseCard","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/dialog/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.json'] = {"component":true,"usingComponents":{"a":"./BaseCard","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.json'] = {"component":true,"usingComponents":{"a":"./../Container","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/count-down/index","d":"./../../widgets/FontCalculate","e":"./../../widgets/Price","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.json'] = {"component":true,"usingComponents":{"a":"./../Container","b":"/@y-open/vt/dist/button/index.weapp","c":"./../../widgets/FontCalculate","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.json'] = {"component":true,"usingComponents":{"a":"./CouponPack","b":"./Coupon","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.json'] = {"component":true,"usingComponents":{"a":"./../Container","b":"./../../widgets/ConcatButton","c":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.json'] = {"component":true,"usingComponents":{"a":"./../Container","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.json'] = {"component":true,"usingComponents":{"a":"./../Container","b":"/@y-open/vt/dist/button/index.weapp","c":"./../../widgets/Price","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.json'] = {"component":true,"usingComponents":{"a":"./../Container","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.json'] = {"component":true,"usingComponents":{"a":"./../../widgets/ConcatButton","b":"./Present","c":"./ActivityCode","d":"./LuckyGame","e":"./../Container","f":"./Simple","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../../wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo","b":"./../components/award-items/StoreValue","c":"./../components/award-items/Point","d":"./../components/award-items/Member","e":"./../components/award-items/MemberGuide","f":"./../components/award-items/PriorUse","g":"./../components/award-items/coupon-block/index","h":"./../components/widgets/MaskBlock","i":"./../components/award-items/paid-promotion/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.json'] = {"component":true,"usingComponents":{"a":"./../components/ActivityUmp","b":"./../components/ActivityQrCode","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.json'] = {"component":true,"usingComponents":{"a":"./FontCalculate","b":"/@y-open/vt/dist/count-down/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.json'] = {"component":true,"usingComponents":{"a":"./../Price","b":"/packages/async-tee/@y-open/vt/dist/swipe/index","c":"/packages/async-tee/@y-open/vt/dist/swipe-item/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.json'] = {"component":true,"usingComponents":{"a":"./CanUseGoods","b":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","c":"/@y-open/vt/dist/popup/index","d":"/@y-open/vt/dist/button/index.weapp","e":"./../Coupon","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.wxml' );
		__wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/tag/index","c":"./../FissionPreferential","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.wxml'] = [$gwx22, './packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.wxml'];else __wxAppCode__['packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.wxml'] = $gwx22( './packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.wxml' );
		__wxAppCode__['packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = [$gwx22, './packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'];else __wxAppCode__['packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml'] = $gwx22( './packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.wxml' );
		__wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.wxml'] = [$gwx22, './packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.wxml'];else __wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.wxml'] = $gwx22( './packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.wxml' );
		__wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.wxml'] = [$gwx22, './packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.wxml'];else __wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.wxml'] = $gwx22( './packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.wxml' );
		__wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.wxml'] = [$gwx22, './packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.wxml'];else __wxAppCode__['packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.wxml'] = $gwx22( './packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.wxml' );
		__wxAppCode__['packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.wxml'] = [$gwx22, './packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.wxml'];else __wxAppCode__['packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.wxml'] = $gwx22( './packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.wxml' );
		__wxAppCode__['packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.wxml'] = [$gwx22, './packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.wxml'];else __wxAppCode__['packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.wxml'] = $gwx22( './packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.json'] = {"component":true,"usingComponents":{"a":"/packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton","b":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.json'] = {"component":true,"usingComponents":{"a":"./../components/line/index","b":"./../components/block/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.json'] = {"component":true,"usingComponents":{"a":"./LongClickSaveImage","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/packages/async-tee/@y-open/vt/dist/dialog/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.json'] = {"component":true,"usingComponents":{"a":"./ActivateBenefitcardDialog","b":"./TakeGoodsDialog","c":"./TakeGoodsContent","d":"./SelfFetchContent","e":"./../../../wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton","f":"./../../../retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton","g":"./../../../retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton","h":"./../../../retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton","i":"./../../../assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog","j":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/overlay/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../widgets/rt/FlowChangeUmp","b":"./../../ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp","c":"./../../ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner","d":"./../../wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg","e":"./../../ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp","f":"./../widgets/components/MaskBlock","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/count-down/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.json'] = {"component":true,"usingComponents":{"a":"./../components/FlowChangeUmpSeckill","b":"./../components/FlowChangeUmpCoupon","c":"./../components/FlowChangeUmpChoose","d":"./../components/FlowChangeUmpLottery","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/components/UserAuthorizePopup","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.json'] = {"component":true,"usingComponents":{"a":"./../components/Error","b":"./../components/OversaleMsg","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.wxml' );
		__wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"../../../@y-open/vt/dist/share-sheet/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.wxml'] = [$gwx22, './packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.wxml'];else __wxAppCode__['packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.wxml'] = $gwx22( './packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.wxml' );
	
	define("packages/paid/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[9],exports.modules={"+Pcn":function(e,t,a){a.d(t,"a",function(){return i});a("T9qh");var r={key:"Haibao",name:"分享海报",icon:"poster"},o={key:"WechatMiniApp",name:"微信",icon:"wechat",openType:"share"};function i(e){var{isNewHotelGood:t}=void 0===e?{}:e;return t?[o]:[r,o]}},"1yfI":function(e,t,a){a.d(t,"a",function(){return o});var r=a("w2Y9"),o=(a.n(r).a.get("fissionId"),{Reward:0,Random:1,Discount:2,Goods:3}),i=2,n=3;o.Reward,o.Discount,o.Goods},"5iKS":function(e,t,a){a.d(t,"a",function(){return o}),a.d(t,"b",function(){return i});a("US/N"),a("AGZf"),a("T9qh");var r=a("mztD"),o=(a("b4An"),{title:"订阅物流",type:"youzanmars",content:[[],[Object(r.a)("pay-result/images/09acc6205b98bb2681d5d71b5f5793e26b515a.png")],["下载有赞精选 App，查看订单物流状态"]]});function i(e){var t,{mpData:a={},kdtId:o}=e;return t={title:"订阅物流",type:"miniProgram",content:[["添加店铺小程序到我的小程序，查看订单物流"],[Object(r.a)("upload_files/2020/08/04/FnELPhb4UriBAY1CQ9M6eavAYo25.gif")],[]]},Promise.resolve(t)}},"72lf":function(e,t,a){a.d(t,"a",function(){return o}),a.d(t,"b",function(){return i});var r=a("ljV+");function o(e){void 0===e&&(e={});var{activityShareMessageDTOS:t=[]}=e,a=t[0]||{},o=a.isDisplay||!1,i=a.desc||"",n=a.imgUrl||"",s=r.args.getAll(a.activityUrl);return{isDisplay:o,desc:i,imgUrl:n,activityId:s.activityId,umpAlias:s.umpAlias,inviterVoucherAlias:s.inviterVoucherAlias}}function i(e){void 0===e&&(e={});var{activityId:t,umpAlias:a,inviterVoucherAlias:o,desc:i,imgUrl:n}=e;return{path:r.args.add("/packages/ump/in-sourcing-fission/index",{activityId:t,umpAlias:a,inviterVoucherAlias:o}),imageUrl:n,title:i}}},"9Epd":function(e,t,a){a.d(t,"a",function(){return o}),a.d(t,"b",function(){return s});var r=a("p00h");function o(e,t){var a=e[0],o=["CARD_VOUCHER","GIVE_AWAY","SUBSCRIPTION","PICK_UP_CODE",r.a.TAKE_GOODS_CODE,r.a.PURCHASE_TAKE],i=-1!==o.indexOf(t),n=a&&a.type===t,s=1===e.length,c=o.some(t=>e.indexOf(t)>-1);return i||n||s||"DETAIL"===t&&!c?r.b.primary:r.b.default}var i=401,n=402;function s(e){return+e===i||+e===n}},"9Fos":function(e,t,a){a.d(t,"a",function(){return o}),a.d(t,"b",function(){return i});var r=a("US/N");function o(e){return Object(r.default)({method:"GET",path:"/wsctrade/order/payresult/ticket-detail.json",data:e})}function i(e){return Object(r.default)({method:"POST",path:"/wsctrade/poster/card-voucher.json",data:e})}},EfyL:function(e,t,a){a.d(t,"c",function(){return r}),a.d(t,"a",function(){return o}),a.d(t,"b",function(){return i});var r={RECEIVED:1,UN_RECEIVED:0},o={FETCH_SUCCESS:1,HAS_FETCHED:2,NONE:3,ACT_ENDED:4,LIMIT_EXCEEDED:5,ACT_INVALID:6,LINK_INVALID:7,COUPON_INVALID:8},i={[o.NONE]:"优惠券已抢光",[o.ACT_ENDED]:"活动已结束",[o.LIMIT_EXCEEDED]:"已超过最多领取次数",[o.ACT_INVALID]:"活动已失效",[o.LINK_INVALID]:"链接已失效",[o.COUPON_INVALID]:"优惠券已失效"}},Ekqs:function(e,t,a){a.d(t,"a",function(){return s});var r=a("Fcif"),o=a("YAk7"),i={[o.f.Tradeincard]:{mark:"click_marketing_paidpro_coupon",name:"支付有礼送券/码点击"},[o.f.Promocode]:{mark:"click_marketing_paidpro_coupon",name:"支付有礼送券/码点击"},[o.f.Couponpackage]:{mark:"click_marketing_paidpro_coupon",name:"支付有礼送券/码点击"},[o.f.Present]:{mark:"click_marketing_paidpro_present",name:"支付有礼送赠品点击"},[o.f.Wheel]:{mark:"click_marketing_paidpro_games",name:"支付有礼玩游戏点击",params:{game_type:"幸运大抽奖"}},[o.f.Guaguale]:{mark:"click_marketing_paidpro_games",name:"支付有礼玩游戏点击",params:{game_type:"刮刮乐"}},[o.f.Crazyguess]:{mark:"click_marketing_paidpro_games",name:"支付有礼玩游戏点击",params:{game_type:"疯狂猜"}},[o.f.Zodiac]:{mark:"click_marketing_paidpro_games",name:"支付有礼玩游戏点击",params:{game_type:"生肖翻翻看"}},[o.f.Survey]:{mark:"click_marketing_paidpro_vote",name:"支付有礼投票调查点击"},[o.f.Seller]:{mark:"click_marketing_paidpro_salesman",name:"支付有礼成为销售员点击"},[o.f.Seniorseller]:{mark:"click_marketing_paidpro_salesman",name:"支付有礼成为销售员点击"},[o.f.Feature]:{mark:"click_marketing_paidpro_deco",name:"支付有礼浏览微页面点击"},[o.f.ActivitiesQrCode]:{mark:"click_marketing_paidpro_liveqrcode",name:"支付有礼自定义图片点击活码"}},n={[o.f.Present]:{mark:"view_marketing_paidpro_present",name:"支付有礼送赠品曝光"},[o.f.Wheel]:{mark:"view_marketing_paidpro_games",name:"支付有礼玩游戏曝光",params:{game_type:"幸运大抽奖"}},[o.f.Zodiac]:{mark:"view_marketing_paidpro_games",name:"支付有礼玩游戏曝光",params:{game_type:"生肖翻翻看"}},[o.f.Guaguale]:{mark:"view_marketing_paidpro_games",name:"支付有礼玩游戏曝光",params:{game_type:"刮刮乐"}},[o.f.Crazyguess]:{mark:"view_marketing_paidpro_games",name:"支付有礼玩游戏曝光",params:{game_type:"疯狂猜"}},[o.f.Survey]:{mark:"view_marketing_paidpro_vote",name:"支付有礼投票调查曝光"},[o.f.Seller]:{mark:"view_marketing_paidpro_salesman",name:"支付有礼成为销售员曝光"},[o.f.Seniorseller]:{mark:"view_marketing_paidpro_salesman",name:"支付有礼成为销售员曝光"},[o.f.Feature]:{mark:"view_marketing_paidpro_deco",name:"支付有礼浏览微页面曝光"},[o.f.ActivitiesQrCode]:{mark:"view_marketing_paidpro_liveqrcode",name:"支付有礼推广活码曝光"}},s=e=>{var t,{type:a,isCustom:o,track:s="click",logFn:c}=e,u="click"===s?i[a]:n[a];u&&c({et:s,ei:u.mark,en:u.name,params:Object(r.a)({is_custom:o?1:0},null!=(t=u.params)?t:{})})}},Ewla:function(e,t,a){a.d(t,"a",function(){return o});var r=a("US/N");function o(e){return Object(r.default)({path:"/wsctrade/order/payresult/getSelfFetchTakeGoodsMessage.json",data:e})}},"H+Tb":function(e,t,a){var r=a("9ZMt");t.a=e=>new Promise((t,a)=>{r.default.$native.getSetting({success:o=>{o.authSetting[e]?t():r.default.$native.authorize({scope:e,success:t,fail:a})},fail:a})})},H0mK:function(e,t,a){a.d(t,"a",function(){return p});var r=a("US/N"),o="wx7138c43cf7b11573",i={errorType:"fail",err_msg:"授权失败，请稍后重试"},n=e=>"weapp"===e?o:"",s="AUTHORIZED",c="UNAUTHORIZED",u=e=>new Promise((t,a)=>{try{WeixinJSBridge.invoke("openBusinessView",{businessType:"wxpayScoreEnable",queryString:"apply_permissions_token="+e},e=>{if(0===parseInt(e.err_code))t();else{var{err_msg:r="",err_code:o}=e,i=r.includes("cancel")?"cancel":"wx_fail";a({errorType:i,err_msg:r,code:o})}})}catch(e){a(i)}}),d=e=>new Promise((t,a)=>{Object(r.default)({url:"/wscassets/api/prior-use/queryAuthState",method:"GET",data:{biz:"trade_order",wxPayScoreAppId:n()}}).then(t=>{var o;if(t!==s)return t===c?(o="pay_success_h5_dialog",Object(r.default)({url:"/wscassets/api/prior-use/preAuth",method:"GET",data:{biz:"trade_order",wxPayScoreAppId:n(),sources:o}})).then(t=>e(t)):void 0;a({errorType:"fail",err_msg:"请勿重复授权"})}).then(()=>{t()}).catch(e=>{"wx_fail"!==(null==e?void 0:e.errorType)?a(e):a(i)})}),p=e=>{var{env:t}=e;switch(t){case"weapp":return(()=>{var e="release";try{e=__wxConfig.envVersion}catch(e){}try{wx.navigateToMiniProgram({appId:o,envVersion:e,path:"/pages/prior-use/index?sources=pay_success_dialog",success:()=>{var e=()=>{wx.offAppShow(e)};wx.onAppShow(e)},fail:e=>{}})}catch(e){}})(),new Promise(e=>{e()});case"wechat":return d(u);default:return new Promise((e,t)=>{t({errorType:"fail",err_msg:"暂不支持该环境"})});}}},JXNC:function(e,t,a){a.d(t,"a",function(){return o});var r=a("US/N");function o(e){return Object(r.default)({path:"/wscassets/api/prior-use/priorUseVisited",data:{sources:e}})}},KozD:function(e,t,a){a.d(t,"a",function(){return s}),a.d(t,"b",function(){return c}),a.d(t,"f",function(){return u}),a.d(t,"c",function(){return f}),a.d(t,"d",function(){return b}),a.d(t,"e",function(){return S});var r=a("Fcif"),o=a("US/N"),i=a("jmjq"),n=a.n(i),s={coupon:"coupon",seckill:"seckill",lottery:"lottery",choose:"choose"},c={reward:"reward",discount:"discount",random:"random",goods:"goods"},u={default:"lottery_result",coupon:"lottery_result_coupon",seckill:"lottery_result_seckill"},d=e=>e&&e.length>0?e[0]:{};function p(e){return e!==c.discount&&e!==c.goods}function l(e){return e===c.discount}function h(e,t,a){return void 0===e&&(e=0),void 0===t&&(t=!0),void 0===a&&(a=!1),e&&"string"==typeof e?e:n()(e,t,a)}function g(e,t){return void 0===e&&(e="0.00"),"number"==typeof e&&(e=h(e)),e.includes(".")||(e+=".00"),e.split(".")[t]}function m(e){var t;void 0===e&&(e="");var a=JSON.parse(e);return a&&a.length>0?null==(t=a[0])?void 0:t.url:""}function f(){return Object(o.default)({path:"/wsctrade/order/payresult/shopad.json"}).catch(()=>{})}function b(e){switch(e){case 1:case 2:return 25;case 3:return 20;case 4:return 15;default:return 12;}}function y(e){e=h(e);var[t,a="0"]=e.split("."),r=Number(a);return r>0?r%10==0?t+"."+parseInt(a/10,10):t+"."+a:t}function v(e){var{value:t=0,maxValue:a=0,couponType:r}=e;return r===c.discount?y(10*t):r===c.goods?"商品兑换券":r===c.random?y(a):y(t)}function w(e){var{couponType:t}=e,a=v(e),{length:r}=a;a.includes(".")&&(r-=1);var o=function(e){switch(e){case 1:case 2:return 30;case 3:return 24;case 4:return 19;default:return 12;}}(r);return t===c.goods&&(o=14),"font-size: "+o+"px"}function S(e){var{adType:t,resourceResponse:a}=e||{},{couponAdContentList:o=[],secKillAdContentList:i=[]}=e||{};if(o=function(e){return e.map(e=>{return e.availableGoods&&(e.availableGoods=e.availableGoods.map(e=>Object(r.a)({},e,{bigPrice:g(e.price,0),centPrice:g(e.price,1),price:h(e.price)}))),Object(r.a)({},e,{isShowMax:(a=e.couponType,a===c.random),isShowUnit:p(e.couponType),isShowDiscount:l(e.couponType),couponQuota:v(e),couponValueFontSize:w(e),preferentialCopyWriting:(t=e.preferentialCopyWriting,void 0===t&&(t=""),t.split("，")[0]+"使用")});var t,a})}(o),i=function(e){return e.map(e=>Object(r.a)({},e,{bigPrice:g(e.secKillPrice,0),centPrice:g(e.secKillPrice,1),picture:m(e.picture)}))}(i),1===t&&o.length>0)return{type:s.coupon,data:d(o)};if(1===t&&i.length>0)return{type:s.seckill,data:d(i)};if(20===t&&a)return{type:s.lottery,data:{couponAdContentList:o,secKillAdContentList:i,resourceResponse:a}};if(30===t&&(o.length>0||i.length>0)){var n=o.map(e=>Object(r.a)({},e,{adType:s.coupon})),u=i.map(e=>Object(r.a)({},e,{adType:s.seckill}));return{type:s.choose,data:n.concat(u)}}return""}},MBPi:function(e,t,a){function r(e){return!!e&&"{}"!==JSON.stringify(e)}a.d(t,"a",function(){return r})},OEMs:function(e,t,a){a.d(t,"b",function(){return o}),a.d(t,"a",function(){return i});var r=a("US/N");function o(e){return Object(r.default)({method:"POST",path:"/wsctrade/poster/self-fetch.json",data:e})}function i(e){return Object(r.default)({method:"GET",path:"/wsctrade/order/payresult/selfFetchMessage.json",data:e})}},P5Ef:function(e,t,a){var r=a("Fcif"),o=a("esrA"),i="@ext-tee-wsc-ump/paid-award-v2-block",n="@wsc-tee-trade/paid-trade-share-dialog",s="@wsc-tee-statcenter/cps-recommend-goods",c="@ext-tee-wsc-ump/paid-success-fission-coupon-dialog",u="@ext-tee-wsc-ump/paid-success-auto-send-coupon-dialog",d="@retail-tee-group/groupbuy-share-dialog",p="@wsc-tee-statcenter/recommend-goods",l="@ext-tee-wsc-ump/paid-coupon-block",h="@assets-tee-extensions/prior-use-dialog",g="@retail-tee-solitaire/solitaire-dialog",m="@wsc-tee-trade/order-paid-groupbuy-self-fetch-dialog",f="@wsc-tee-salesman/salesman-pay-result-block",b="@ext-tee-wsc-ump/paid-subsidy-dialog",y="@ext-tee-wsc-im/im-message-contact",v="@ext-tee-wsc-im/subscription-message",w="@wsc-tee-trade/paid-cps-goods-recommend-block",S="@wsc-tee-trade/paid-recommend-block",_="@ext-tee-wsc-trade/paid-block-container",k=Object(o.a)({a:{p:[{routes:["/packages/paid/pay-result/success/index"],containers:[{contentType:"container",contents:[{contentType:"module",contents:["b18-0"]},{blockName:"msg-block",contentType:"module",contents:["b18-1"]},{blockName:"award-block",contentType:"module",contents:["b18-11","b18-2"]},{blockName:"action-block",contentType:"module",contents:["b18-4"]},{blockName:"activity-block",contentType:"module",contents:["b18-7"]},{blockName:"cps-goods-recommend",contentType:"module",contents:["b18-23"]},{blockName:"recommend-block",contentType:"module",contents:["b18-24"]},{blockName:"coupon-block",contentType:"module",contents:["b18-13"]},{contentType:"module",contents:["b18-9","b18-16","b18-10","b18-15","b18-18","b18-5","b18-8","b18-22"]},{contentType:"module",contents:["b18-20"]},{contentType:"module",contents:["b18-19","b18-25","b18-27","b18-26"]}]}],modules:["b18-3","b18-6","b18-12","b18-14","b18-17","b18-21"]}]},m:[["b18-0","@wsc-tee-trade/paid-page-setup",{d:{groupbuyShareData:"b18-10",showSolitaire:"b18-15",solitaireShareData:"b18-15"},p:{getInSourcingCouponShare:[["b18-7"]],getFissionShare:[["b18-8"],["b18-13"]]}},{stage:"pre",asyncInit:!0}],["b18-1","@wsc-tee-trade/paid-state",null,{stage:"pre"}],["b18-2",i,{e:{showActivateBenefitcardDialog:[["b18-4"]]},w:{FissionCouponUmp:null}},{stage:"pre",asyncInit:!0}],["b18-3","@ext-tee-wsc-decorate/theme-color",null,{stage:"pre"}],["b18-4","@wsc-tee-trade/paid-action",{e:{gotoOrderDetail:[["b18-4"]],showSubscriptionDialog:[["b18-4"]],showSelfFetchDialog:[["b18-4"]],showVoucherCardDialog:[["b18-4"]],SubscribeNotice:[["b18-7"]]},w:{WishMsgPopup:null,SelfFetchDialog:null,VoucherCardDialog:null,SubscriptionDialog:null}}],["b18-5",n,{e:{showTradeShareDialog:[["b18-4"],["b18-5"]]}}],["b18-6",s,null,{stage:"post"}],["b18-7","@wsc-tee-trade/paid-ext-holder",null,{stage:"post"}],["b18-8",c,null],["b18-9",u,{w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b18-10",d,null],["b18-11","@ext-tee-wsc-ump/paid-award-block",null],["b18-12",p,{d:{offlineId:null}},{stage:"post"}],["b18-13",l,null,{stage:"post"}],["b18-14",h,{e:{showPriorUseDialog:[["b18-4"]]}}],["b18-15",g,null],["b18-16",m,null],["b18-17",f,null,{stage:"pre"}],["b18-18",b,null],["b18-19","@wsc-tee-decorate/shop-ad",{c:{MessageContact:["b18-21","MessageContactButton"]}}],["b18-20","@wsc-tee-decorate/jump-link",null],["b18-21",y,{w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}}],["b18-22",v,null],["b18-23",w,{d:{showExtHolder:"b18-7"},w:{CpsRecommendGoods:["b18-6","Main"]}}],["b18-24",S,{d:{showExtHolder:"b18-7"},w:{RecommendGoods:["b18-12","Main"]}}],["b18-25",_,{w:{contents:[["b18-4","SelfFetchDialog"],["b18-4","VoucherCardDialog"],["b18-4","SubscriptionDialog"]]}}],["b18-26","@passport-tee/protocol",null,{properties:{noAutoAuth:!0}}],["b18-27","@ext-tee-wsc-decorate/page-style",null]],e:[["@wsc-tee-trade/paid-page-setup",{d:"kdtId;2;buyerId;0;title;2;hasPaid;2;pageSize;2;requestExtraParams;2;bizName;2;cpsConfigKey;0;orderNo;0;isRefreshing;0;fetching;0;payResult;2;payWayStr;0;showChangePriceDialog;0;waitBuyDialog;2;phasePaymentStage;0;orderItems;0;changeSubscribe;0;miniprogram;0;mpAccount;0;platformInfo;0;goodsType;0;yunPayResult;0;orderDetailUrl;0;orderType;0;virtualTicketDetailUrl;0;groupbuyShareData;4;showSolitaire;4;solitaireShareData;4",e:"checkPay",el:"checkPay",pi:"getInSourcingCouponShare;getFissionShare",cc:"UserAuthorizePopup",li:"beforePageCreate;onShareAppMessage;pageDestroyed"},{asyncInit:!0}],["@wsc-tee-trade/paid-state",{d:"kdtId;4;orderNo;4;payResult;4;hasPaid;4;isRefreshing;4;showAwardV2Block;4",e:"checkPay"}],[i,{d:"canUseTradeUmpV1;2;newAwardInfo;2;showAwardV2Block;2;kdtId;4;orderNo;4;hasPaid;4;payResult;4;themeColors;4;isWxReceipt;4;realHeight;4;returnUrl;4;themeVars;4;themeTag;4",el:"showActivateBenefitcardDialog",w:"PaidPromotionBanner",wc:"SalesmanPayResultInfo;FissionCouponUmp",pi:"navigateTo;logger;ready;beforeGoToUrl",li:"pageDestroyed"},{asyncInit:!0}],["@ext-tee-wsc-decorate/theme-color",{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}],["@wsc-tee-trade/paid-action",{d:"kdtId;4;payResult;4;orderNo;4;hasPaid;4;orderItems;4;canUseTradeUmpV1;4;showAwardV2Block;4;newAwardInfo;4;themeCSS;4;themeColors;4;changeSubscribe;4;phasePaymentStage;4;yunDesignConfig;4;themeRadius;4",e:"closeAutoOpenPopup;openGroupbuyShareDialog;openSolitaireDialog;showSelfFetchDialog;hideSelfFetchDialog;showVoucherCardDialog;hideVoucherCardDialog;showSubscriptionDialog;hideSubscriptionDialog;showTradeShareDialog;showShopAdDialog;gotoOrderDetail;openFissionPopup;openAutoSendCouponPopup;showPriorUseDialog;openSubsidyPopup;showActivateBenefitcardDialog;showTakeGoodsDialog;gotoIndentorCenter;gotoIndentorShipment",el:"gotoOrderDetail;showSubscriptionDialog;hideSubscriptionDialog;showSelfFetchDialog;hideSelfFetchDialog;showVoucherCardDialog;hideVoucherCardDialog;closeAutoOpenPopup;showActivateBenefitcardDialog;showTakeGoodsDialog;buyAgain;disableAutoPopup;hidePickUpCodeBtn;handleOpenShare;SubscribeNotice;gotoIndentorCenter;gotoIndentorShipment",w:"SubscriptionDialog;WishMsgPopup;SelfFetchDialog;VoucherCardDialog;PaidSubscriptionMsg;ActivateBenefitcardDialog;TakeGoodsDialog;TakeGoodsContent;SelfFetchContent",wc:"SelfFetchDialog;VoucherCardDialog;SubscriptionDialog;GroupbuySelfFetchButton;GroupbuyShareButton;GroupbuyContinueButton;SolitaireShareButton;PriorUseDialog;WishMsgPopup;PaidSubsidyDialog;PaidSubscriptionMsg;ActivateBenefitcardDialog;TakeGoodsDialog;TakeGoodsContent;SelfFetchContent",pi:"requestSubscribeMessagePush",cc:"MsgSubscribe"}],[n,{d:"payResult;6;themeCSS;4;themeColors;4;orderNo;4;orderItems;4",e:"showTradeShareDialog;hideTradeShareDialog",el:"showTradeShareDialog;hideTradeShareDialog",w:"TradeShareDialog"}],[s,{d:"cpsConfigKey;4;kdtId;4;buyerId;4",w:"Main"}],["@wsc-tee-trade/paid-ext-holder",{d:"showExtHolder;0;hasPaid;4;payResult;4;canUseTradeUmpV1;4;isWxReceipt;4;realHeight;4;kdtId;4;returnUrl;4",e:"SubscribeNotice",w:"FlowChangeUmp",wc:"FlowChangeUmp;FissionCouponUmp;PaidPromotionBanner;GuideCouponBlock;BigdataCoupon;PaidSubscriptionMsg;InSourcingCouponUmp",p:"getInSourcingCouponShare;updateComponent",pi:"navigateTo;logger;ready"}],[c,{d:"newAwardInfo;4;orderNo;4;kdtId;4",e:"closeAutoOpenPopup",el:"openFissionPopup",w:"PaidSuccessFissionCouponDialog",p:"getFissionShare"}],[u,{d:"kdtId;4;newAwardInfo;4;themeColors;4;orderNo;4",e:"closeAutoOpenPopup",el:"openAutoSendCouponPopup",w:"PaidSuccessAutoSendCouponDialog;CanUseGoods",wc:"UserAuthorize;CanUseGoods",lc:"getUserInfo"}],[d,{d:"groupbuyShareData;0;orderNo;4;buyerId;4;kdtId;4",e:"openGroupbuyShareDialog;setBuyAgainPath;closeAutoOpenPopup",el:"openGroupbuyShareDialog;setBuyAgainPath;handleGroupBuyingBuyAgain",w:"GroupbuyShareButton;GroupbuyContinueButton"}],["@ext-tee-wsc-ump/paid-award-block",{d:"kdtId;4;hasPaid;4;orderNo;4;payResult;4;themeColors;4;canUseTradeUmpV1;4;isWxReceipt;4",wc:"SalesmanPayResultInfo",pi:"navigateTo;logger;beforeGoToUrl"}],[p,{d:"title;6;bizName;6;pageSize;6;kdtId;6;requestExtraParams;6;themeColors;4;themeCSS;4;offlineId;4;buyerId;4;layoutConfig;4;extraParams;4;isControlRecommendShow;4;enableShow;4;miniprogram;4",e:"loadSuccess",w:"Main;RecommendGoodsTitle",wc:"RecommendGoodsTitle"}],[l,{d:"orderNo;4;kdtId;4;payResult;4;isWxReceipt;4",w:"FissionCouponUmp;GuideCouponBlock;BigdataCoupon;InSourcingCouponUmp",p:"getFissionShare",pi:"navigateTo;logger"}],[h,{d:"payResult;4;themeCSS;4;themeColors;4;orderNo;4",e:"showPriorUseDialog;closeAutoOpenPopup",el:"showPriorUseDialog",w:"PriorUseDialog"}],[g,{d:"solitaireShareData;0;showSolitaire;0;orderNo;4",e:"openSolitaireDialog;closeAutoOpenPopup",el:"openSolitaireDialog",w:"SolitaireShareButton"}],[m,{d:"orderNo;4;themeColors;4",e:"openGroupbuySelfFetchDialog",el:"openGroupbuySelfFetchDialog",w:"GroupbuySelfFetchButton;LongClickSaveImage",wc:"LongClickSaveImage"}],[f,{d:"orderNo;4;kdtId;4;themeColors;4;isWxReceipt;4",w:"SalesmanPayResultInfo",pi:"navigateTo"}],[b,{d:"payResult;4",e:"closeAutoOpenPopup",el:"openSubsidyPopup",w:"PaidSubsidyDialog"}],["@wsc-tee-decorate/shop-ad",{e:"hideShopAdDialog;closeAutoOpenPopup",el:"showShopAdDialog;hideShopAdDialog",w:"ShopAdDialog",pi:"jumpToLink",cc:"MessageContact"}],["@wsc-tee-decorate/jump-link",{l:"jumpToLink",p:"jumpToLink"}],[y,{d:"contact;4",w:"MessageContact",wc:"UserAuthorize",lc:"getUserInfo",c:"MessageContactButton"}],[v,{p:"queryWechatSubscribeResult;requestSubscribeMessagePush;getTemplateByScene",c:"SubscribeGuide"}],[w,{d:"showExtHolder;4",wc:"CpsRecommendGoods"}],[S,{d:"showExtHolder;4",wc:"RecommendGoods"}],[_,{wc:"contents"}],["@passport-tee/protocol",{d:"cloudDesignConfig;4",w:"ProtocolPopup;ProtocolContent;CloudProtocolContent",wc:"ProtocolContent;CloudProtocolContent",p:"invokeProtocolCloud",pi:"invokeAuthCloud"}],["@ext-tee-wsc-decorate/page-style",{d:"pageStyleCSS;2;pageStyleConfig;2;themeIcon;4;themeCSS;4;appStyleConfig;4"}]]}),x=a("9ZMt"),I=a("AGZf"),P=a("NbSj"),C=a("GRMa"),T=a("ljV+"),O=a("YeA1"),D=a("Mp2s"),A=a("Z5Nd"),E=a.n(A),j=a("zMoS"),U=a("JQZX"),N=a("US/N"),R=a("mztD"),G="NORMAL",M="NEWHOPE",L="WAIT",F="PAY_ERROR",B="OVERSALE_ERROR",V="AUCTION",q={menu:"native_wechat",button:"native_custom"},K=["tradeincard","promocode","couponpackage","seller","seniorseller","feature","present"];function W(e){void 0===e&&(e={});var{orderNo:t,phasePaymentStage:a}=e,r={requestNo:t};return a&&(r.phase=a),r}function z(e){var t=getApp();return()=>{t.logger.log({et:"click",ei:"share_result",en:"分享结果",params:{share_result:e},si:t.getKdtId()})}}var H=[2,0,1];function Y(e){var{waitBuyGoodsIds:t}=e;return Object(N.default)({path:"/wsctrade/cart/goodsList.json"}).then(e=>{var a,r,o=(a=t,r=Object(j.a)(e,"0.items"),void 0===a&&(a=[]),void 0===r&&(r=[]),r.filter(e=>{var{kdtId:t,goodsId:r,skuId:o,activityId:i}=e,n=[t,r,o,i].join("-");return-1!==a.indexOf(n)}));if(!o||!o.length)return Promise.reject();var i=Object(j.a)(function(e){var t={NORMAL_EXPRESS:{title:"快递发货",expressType:0,list:[]},LOCAL_DELIVERY:{title:"同城配送",expressType:2,list:[]},SELF_TAKE:{title:"到店自提",expressType:1,list:[]}},a=[],r=e.length,o=!0,i=0;return Object(U.a)(e,e=>{var{logisticsTypeList:a}=e;Array.isArray(a)&&0===a.length&&(i++,Object(U.a)(t,t=>{t.list.push(e)})),Object(U.a)(a,a=>{var r=t[a];r&&r.list.push(e)})}),Object(U.a)(t,e=>{var t=e.list.length,n=0;(t>i||t===r)&&(Object(U.a)(e.list,e=>{n+=e.payPrice*e.num}),e.totalPrice=n,a.push(e)),t===r&&(o=!1)}),{needSeparate:o,data:a}}(o),"data")||[];i.sort((e,t)=>{var a=H.indexOf(+Object(j.a)(e,"expressType")),r=H.indexOf(+Object(j.a)(t,"expressType"));return a>r?1:a<r?-1:0});var n=i[0],s=Object(j.a)(n,"list"),c=Object(j.a)(n,"expressType");return s&&s.length?(Object(U.a)(s,e=>{e.imgUrl=Object(R.a)(e.attachmentUrl,"!112x112.jpg")}),{goodsList:s,expressType:c}):Promise.reject()})}var J=getApp();var Z=a("T9qh"),Q={};Q=getApp();var X=()=>{x.default.$native.hideLoading()};class ${constructor(e){var t=this;this.ctx=e.ctx,this.initEvents(),this.initWatchs(),this.ctx.env.getQueryAsync().then(function(e){void 0===e&&(e={}),t.initQuery(e),t.initWeappData(e),t.initCommon()})}beforePageCreate(){this.initLogger()}initLogger(){var e;null==(e=this.ctx.logger)||e.setPageInitConfig({eventParams:{page_biz_version:"ranta_weapp"}})}initQuery(e){var t;void 0===e&&(e={});var{order_no:a,orderNo:r,request_no:o,dbid:i,phase:n}=e;if(this.query={},(a||r||o)&&(t=a||r||o),n&&(this.query.phase=n?Number(n):null),this.query.kdtId=Q.getKdtId(),i){var s=Q.db.get(i,!1)||{};t=s.order_no,this.query.queryDbid=i,s.phasePaymentStage&&(this.query.phase=s.phasePaymentStage),this.changeSubscribe=s.changeSubscribe}this.query.orderNo=t,this.ctx.data.kdtId=this.query.kdtId,this.ctx.data.orderNo=this.query.orderNo,this.ctx.data.hasPaid=!1,this.ctx.data.phasePaymentStage=this.query.phase}initCommon(){var e,t;null!=(e=this.ctx.data)&&null!=(t=e.payResult)&&t.isWholesaleOrder||(this.ctx.data.requestExtraParams="coupon",this.ctx.data.bizName="pay_success",this.ctx.data.cpsConfigKey="cps_goods_recommend_pay_success"),Q.getShopInfo().then(e=>{null!=e&&e.shop_name&&wx.setNavigationBarTitle({title:null==e?void 0:e.shop_name})}),this.ctx.data.buyerId=Q.getBuyerId(),this.ctx.data.miniprogram=Z.a;this.ctx.data.mpAccount={},this.ctx.data.platformInfo={}}setPayResultV2(e){this.ctx.data.fetching=!1;var t=e.pageTemplate===L,a=e.pageTemplate===F,r=e.pageTemplate===B,o="ALL_PAID"===e.payState&&!a&&!r;this.ctx.data.hasPaid=o,t&&setTimeout(()=>this.ctx.event.emit("checkPay",!0),0),e.showError=a,e.showOversale=r,e.showWait=t,function(e){e.isScanBuyOrder="online_scan_buy"===e.orderMark}(e);var i=e.orderItems||[];delete e.orderItems,this.ctx.data.orderItems=i;var n=i[0]||{},{goodsType:s}=n;this.ctx.data.goodsType=s,this.ctx.data.yunPayResult={payWayPrompt:e.payWayStr,realPayAmount:e.realPayAmount},this.ctx.data.orderType=e.orderType,this.ctx.data.payResult=e,this.ctx.data.payWayStr=null==e?void 0:e.payWayStr,o&&e.dialog&&(this.ctx.data.showChangePriceDialog=!0)}initWeappData(e){this.ctx.data.fetching=!0,this.ctx.data.changeSubscribe=this.changeSubscribe,this.groupbuyShareData={},this.showSolitaire=!1,this.solitaireShareData={},x.default.$native.showLoading({title:"加载中"}),this.fetchPayResult(),Object(C.b)(),Q.logger&&Q.logger.log({et:"display",ei:"enterpage",en:"浏览页面",pt:"paySuccess",params:{}})}onShareAppMessage(e){var t,{dataset:a}=e.target||{},{detail:o=""}=a||{},i=null,n=!0;if("fission"===o)i=(null==(t=this.ctx.process.invoke("getFissionShare"))?void 0:t[0])||{};else if("inSourcingCoupon"===o)i=this.ctx.process.invoke("getInSourcingCouponShare");else if(this.showSolitaire)n=!1,i=Object(r.a)({},this.solitaireShareData,{title:this.solitaireShareData.activityName,imageUrl:this.solitaireShareData.shareImg});else if(this.ctx.data.payResult.isGroupBuy)i=this.groupbuyShareData;else{var s;n=!1,i=function(e){var t,a,{shareMessage:o={},orderItems:i=[],query:n}=e,{title:s,desc:c,imgUrl:u}=o,d=0,p="",l="";return i.length>1?(d=14,p="等，必须推荐给你"):(d=15,p="，必须推荐给你"),l=(null==(t=i[0])?void 0:t.title.length)>d?i[0].title.substr(0,d)+"...等"||!1:(null==(a=i[0])?void 0:a.title)||"一些东西",Object(r.a)({},o,{title:"我买了"+l+p||!1,imageUrl:u,path:"/pages/common/blank-page/index?weappSharePath="+encodeURIComponent("/packages/order/share-page/index?order_no="+n.orderNo+"&kdt_id="+n.kdtId+"&is_share=1")})}({shareMessage:null==(s=this.ctx.data.payResult)?void 0:s.shareMessage,orderItems:this.ctx.data.orderItems,query:this.query})}var c=i.loggerParams||{};this.ctx.logger.log({et:"click",ei:"share",en:"转发",params:Object(r.a)({share_cmpt:"native_custom"},c),si:Q.getKdtId()});var u=e.from,d=q[u],p=i.path||"/packages/home/dashboard/index",l=T.args.getAll(p),h=Object(r.a)({},l,{is_share:1,share_cmpt:d,shopAutoEnter:1});h.kdt_id=Q.getKdtId()||"";var g=Q.logger.getGlobal()||{},m=g.context||{},f=g.user||{};m.dc_ps&&(h.dc_ps=m.dc_ps||""),f.uuid&&(h.from_uuid=f.uuid||""),Q.getShopInfoSync().isMultiStore&&(h.offlineId=Q.getOfflineId());var b=p=T.args.add(p,h);return n&&(b="/pages/common/blank-page/index?weappSharePath="+encodeURIComponent(p)),Object(r.a)({},i,{path:b,success:z("success"),fail:z("fail")})}fetchPayResult(e){var t=this;return void 0===e&&(e=!1),I.a.loading({duration:1e4}),function(e){return Object(N.default)({path:"/wsctrade/order/payresult.json",data:Object(r.a)({},e,{source:"weapp"}),config:{skipShopInfo:!0,skipKdtId:!0}})}(W(this.ctx.data)).then(e=>{I.a.clear(),this.payResultSuccessHandler(e),this.ctx.inited()}).catch(function(e){var{msg:a}=void 0===e?{}:e;return I.a.clear(),t.ctx.inited(),P.a.confirm({title:a||"未知异常",showCancelButton:!1,message:t.ctx.data.orderNo}).then(e=>{P.a.close()}).catch(()=>{P.a.close()})})}payResultSuccessHandler(e){var t;void 0===e&&(e={});var{activityType:a,buttonGroup:r,needRedirect:o,redirectDTO:i,shareMessage:n,shopPayResult:s}=e;if(function(e){return 401==+e}(a)){var c,u=(null==r||null==(c=r.DETAIL)?void 0:c.url)||"";return x.default.$native.redirectTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(u)})}if(null!=s&&null!=(t=s.paymentMemberCard)&&t.cardAlias&&o&&i.webPageRedirectUrl)return x.default.navigate({url:"/pages/common/webview-page/index?src="+encodeURIComponent(i.webPageRedirectUrl),type:"redirectTo"});var d=function(e,t,a){var r="";if(e.indexOf("success")<0&&(t===G||t===M)){r=T.args.add("/packages/paid/pay-result/success/index",a)}else if(e.indexOf("auction")<0&&t===V){r=T.args.add("/packages/paid/pay-result/auction/index",a)}return r}(this.ctx.env.route,e.pageTemplate,this.query);if(d)return x.default.$native.redirectTo({url:d});n&&x.default.$native.showShareMenu(),delete e.shopCoupons,e.shopCoupons=Object(D.a)(e,"shopPayResult.shopCoupons",[]),delete e.shopPayResult,e.pageTemplate!==L&&X(),this.setPayResultV2(e)}fetchWaitBuyList(){var e=Q.storage.get("waitBuyGoodsIds");e&&Y({waitBuyGoodsIds:e}).then(e=>{var{goodsList:t,expressType:a}=e;t&&t.length&&(this.ctx.data.waitBuyDialog={show:!0,goodsList:t,expressType:a})}).catch(()=>{})}setPayResult(e){void 0===e&&(e={}),e.simpleStyle=function(e){var{shopCoupons:t,isShowRecommendGoods:a}=e,r=e.paidPromotion&&K.indexOf(e.paidPromotion.promotionType)>-1,o=t&&t.quantity>0,i=!1,n=e.wxSubscribeScenesList&&e.wxSubscribeScenesList.length>0&&x.default.$native.canIUse("requestSubscribeMessage");return r||o||a||n||(i=!0),J.trigger("ranta-paid-page",i),i}(e)&&!this.ctx.data.canUseTradeUmpV1}checkPay(e){var t=W(this.ctx.data);this.ctx.data.isRefreshing=!0;var a=this.fetchPayResult.bind(this),r=[...new Array(4).fill(1e3),...new Array(4).fill(2e3)],o=0;(function i(){if(e&&o>=r.length)return X(),void(this.ctx.data.isRefreshing=!1);var n;(n=t,Object(N.default)({path:"/wsctrade/order/payresult/checkPay.json",data:n})).then(t=>{null!=t&&t.allOrderPaid?(a(),this.ctx.data.isRefreshing=!1):e?setTimeout(i.bind(this),r[o++]):(X(),this.ctx.data.isRefreshing=!1)}).catch(()=>{e?setTimeout(i.bind(this),r[o++]):(X(),this.ctx.data.isRefreshing=!1)})}).bind(this)()}initWatchs(){this.solitaireShareDataUnWatch=this.ctx.watch("solitaireShareData",e=>{this.solitaireShareData=e}),this.showSolitaireUnWatch=this.ctx.watch("showSolitaire",e=>{this.showSolitaire=e}),this.groupbuyShareDataUnWatch=this.ctx.watch("groupbuyShareData",e=>{this.groupbuyShareData=e})}initEvents(){Object(O.d)(this,{checkPay:e=>{this.checkPay(e)}})}pageDestroyed(){var e,t,a;this.query.queryDbid&&Q.db.delete(this.query.queryDbid),null==(e=this.solitaireShareDataUnWatch)||e.call(this),null==(t=this.showSolitaireUnWatch)||t.call(this),null==(a=this.groupbuyShareDataUnWatch)||a.call(this)}}$.widgets={Main:E.a};var ee=a("j6nr"),te=a.n(ee);class ae{constructor(e){this.ctx=e.ctx}}ae.widgets={PaidState:te.a};var re=a("lFLV"),oe=a.n(re),ie=a("+Fbk"),ne=a.n(ie),se=a("eaQp");class ce{constructor(e){this.ctx=e.ctx,this.kdtIdUnwatch=this.ctx.watch("kdtId",e=>{this.kdtId=e,this.checkTradeUmpV1Promise=Object(se.b)({kdtId:e}).catch(()=>!1),this.init()}),this.orderNoUnwatch=this.ctx.watch("orderNo",e=>{this.orderNo=e,this.init()}),this.hasPaidUnwatch=this.ctx.watch("hasPaid",e=>{this.hasPaid=e,this.init()}),this.isWxReceiptUnwatch=this.ctx.watch("isWxReceipt",e=>{this.isWxReceipt=e,this.init()})}init(){!this.fetchedUmp&&this.orderNo&&(this.isWxReceipt||this.hasPaid)&&this.checkTradeUmpV1Promise&&(this.getAwardInfo(),this.fetchedUmp=!0)}getAwardInfo(){return this.checkTradeUmpV1Promise.then(e=>{this.ctx.data.canUseTradeUmpV1=e,e?Object(se.c)({orderNo:this.orderNo,kdtId:this.kdtId,allowNoRecommendItem:!0}).then(e=>{this.ctx.data.newAwardInfo=e,this.ctx.inited()}).catch(e=>{var{msg:t}=e;return this.ctx.data.newAwardInfo={},this.ctx.inited(),P.a.confirm({title:t||"营销权益请求失败",showCancelButton:!1,message:this.orderNo}).then(()=>{P.a.close()}).catch(()=>{P.a.close()})}):(this.ctx.data.newAwardInfo={},this.ctx.inited())})}pageDestroyed(){var e,t;null==(e=this.orderNoUnwatch)||e.call(this),null==(t=this.kdtIdUnwatch)||t.call(this)}}ce.widgets={Main:ne.a,PaidPromotionBanner:oe.a};var ue=a("MLLI"),de=a("50K0"),pe=a("F6OL"),le=a("3tyi"),he={general:"#f44","main-bg":"#f44","main-text":"#fff","vice-bg":"#f85","vice-text":"#fff","start-bg":"#ff6060","end-bg":"#f44"};function ge(e){return"object"!=typeof e||null==e?"":Object.keys(e).map(t=>"--"+t+": "+e[t]).join(";").concat(";")}var me={themeCSS:ge(he),themeColors:he,shopStyleSettings:{}};var fe={};class be{constructor(e){var{ctx:t}=e;this.ctx=t,this.isSupportCssVar=function(){var{platform:e}=Object(ue.b)();if("ios"!==e)return!0;var{system:t}=x.default.$native.getSystemInfoSync();return Object(pe.compareVersions)(t.split(" ")[1],"9.3")>-1}(),this.unwatch=null;var{kdtId:a}=t.data;null!=a&&0!=+a&&this.isSupportCssVar?this.prefetchThemeCSS(a):this.setCtxData(me),this.unwatch=t.watch("kdtId",e=>{!this.isSupportCssVar||"number"!=typeof e&&"string"!=typeof e||0==+e||this.update(e)}),this.ctx.process.define("updateAppStyle",()=>{})}prefetchThemeCSS(e){return de.a.getMiniappPrefetchData("shopStyle").then(t=>{if(!t)return this.fetchThemeCSS(e);this.handleThemeCSS(t)}).catch(()=>this.fetchThemeCSS(e))}pageDestroyed(){this.unwatch()}update(e){if(function(e){return("number"==typeof e||"string"==typeof e)&&null!=fe[e]}(e))return this.setCtxData(fe[e]);this.isUpdating||(this.isUpdating=!0,this.fetchThemeCSS(e).then(t=>{this.isUpdating=!1,fe[e]=t,this.setCtxData(t)}).catch(()=>{this.setCtxData(me),this.isUpdating=!1}))}fetchThemeCSS(e){return function(e){var t=null==e?{}:{kdt_id:e};return Object(N.default)({path:"/wscshop/shop/shop_wide_style.json",query:t})}(e).then(e=>this.handleThemeCSS(e))}handleThemeCSS(e){return e?{themeCSS:e.global_theme_vars||e.globalThemeVars||ge(e.colors),themeColors:e.colors,themeType:e.type,themeIcon:e.icon,themeTag:e.tag,themeRadius:e.radius,themeButton:e.button,shopStyleSettings:Object(le.a)(e,["colors","radius","tag","icon","button"])}:{}}setCtxData(e){Object.keys(e).forEach(t=>{this.ctx.data[t]=e[t]})}}be.lambdas={hexToRgb:function(e){var t=0,a=0,r=0,o=e=>parseInt(e,16);if(3===(e=e.slice(1)).length||6===e.length)return 3===e.length?(t=17*o(e[0]),a=17*o(e[1]),r=17*o(e[2])):(t=o(e[1])+16*o(e[0]),a=o(e[3])+16*o(e[2]),r=o(e[5])+16*o(e[4])),[t,a,r]}};var ye=a("1zPG"),ve=a.n(ye),we=a("+nkf"),Se=a.n(we),_e=a("h1Aa"),ke=a.n(_e),xe=a("co1a"),Ie=a.n(xe),Pe=a("so+4"),Ce=a.n(Pe),Te=a("6Wda"),Oe=a.n(Te),De=a("b8uv"),Ae=a.n(De),Ee=a("tGD6"),je=a.n(Ee),Ue=a("esew"),Ne=a.n(Ue),Re=a("TCh+"),Ge=a.n(Re),Me=a("2bgu"),Le=a("p00h"),Fe=a("9Epd");class Be{constructor(e){this.ctx=e.ctx,this.ctx.data.disableAutoPopup=!1,this.initEvent()}initEvent(){Object(O.d)(this,{gotoOrderDetail:()=>this.goOrderDetail(),gotoIndentorCenter:()=>this.gotoIndentorCenter(),gotoIndentorShipment:()=>this.gotoIndentorShipment(),disableAutoPopup:()=>this.disableAutoPopup()})}goOrderDetail(){var{payResult:e={}}=this.ctx.data,{buttonGroup:t={}}=e,a=t.DETAIL.url,{orderNo:r}=this.ctx.data,{isVOrder:o,orderItems:i,isGroupBuy:n,activityType:s}=e,c=i&&i[0]||{},{goodsType:u,goodsId:d}=c,p="/packages/trade/order/result/index?orderNo="+r;+u===Le.c.MEMBER_CARD?p="/packages/card/detail/index?goods_id="+d+"&orderNo="+r+"&guideDialogType=success":o?p="/packages/trade/order/list/index":206==+u?p="/packages/trade/order/unicashier-result/index?order_no="+r:n?p="/packages/groupbuying/buyer-trade/detail/index?orderNo="+r+"&isPay=true":Object(Fe.b)(s)&&(p="/pages/common/webview-page/index?src="+encodeURIComponent(a||"")),x.default.$native.redirectTo({url:p})}disableAutoPopup(){this.ctx.data.disableAutoPopup=!0,this.ctx.event.emit("hideSubscriptionDialog"),this.ctx.event.emit("hideSelfFetchDialog"),this.ctx.event.emit("hideVoucherCardDialog")}gotoIndentorCenter(){var{payResult:e={}}=this.ctx.data,{buttonGroup:t={}}=e,{url:a}=t.PURCHASE_CENTER;Object(Me.b)({url:a})}gotoIndentorShipment(){var{payResult:e={}}=this.ctx.data,{buttonGroup:t={}}=e,{url:a}=t.PURCHASE_TAKE;Object(Me.b)({url:a})}}Be.widgets={PaidAction:ve.a,WishMsgPopup:Se.a,SelfFetchDialog:Ie.a,VoucherCardDialog:Ce.a,SubscriptionDialog:ke.a,PaidSubscriptionMsg:Oe.a,ActivateBenefitcardDialog:Ae.a,TakeGoodsDialog:je.a,TakeGoodsContent:Ne.a,SelfFetchContent:Ge.a};var Ve=a("7IL2"),qe=a.n(Ve);class Ke{constructor(e){this.ctx=e.ctx}}Ke.widgets={TradeShareDialog:qe.a};var We=a("7ayS"),ze=a("V6MD"),He=a.n(ze),Ye=a("FHwR"),Je=a.n(Ye);class Ze{constructor(e){this.isFxZppOrder=!1,this.isWxReceipt=!1,this.canUseTradeUmpV1=!1,this.ctx=e.ctx,this.initWatch(),this.ctx.process.define("updateComponent",(e,t)=>{this.ctx.event.emit(e,t)})}initWatch(){Object(O.b)(this,{isWxReceipt:e=>{this.isWxReceipt=e,this.setShowExtHolder()},canUseTradeUmpV1:e=>{this.canUseTradeUmpV1=e,this.setShowExtHolder()},payResult:e=>{this.isFxZppOrder=Object(D.a)(e,"isFxZppOrder",!1),this.setShowExtHolder()}})}setShowExtHolder(){this.ctx.data.showExtHolder=!(this.isFxZppOrder||this.isWxReceipt&&this.canUseTradeUmpV1)}}Ze.widgets={Main:He.a,FlowChangeUmp:Je.a};var Qe=a("odZP"),Xe=a.n(Qe);class $e{constructor(e){this.ctx=e.ctx}}$e.widgets={PaidSuccessFissionCouponDialog:Xe.a};var et=a("BrjA"),tt=a.n(et),at=a("l9Wl"),rt=a.n(at);class ot{constructor(e){this.ctx=e.ctx}}ot.widgets={PaidSuccessAutoSendCouponDialog:tt.a,CanUseGoods:rt.a};var it=a("VxJ8"),nt=a.n(it),st=a("1Qx0"),ct=a.n(st),ut=a("KQab"),dt=a.n(ut);class pt{constructor(e){this.ctx=e.ctx}}pt.widgets={GroupbuyShareDialog:nt.a,GroupbuyShareButton:ct.a,GroupbuyContinueButton:dt.a};var lt=a("nEQ+"),ht=a.n(lt);class gt{constructor(e){this.ctx=e.ctx}}gt.widgets={Main:ht.a};var mt=a("hDMN"),ft=a("LFj3"),bt=a.n(ft),yt=a("gXK8"),vt=a.n(yt),wt=a("/RUn"),St=a.n(wt),_t=a("nV4e"),kt=a.n(_t);class xt{constructor(e){this.ctx=e.ctx}}xt.widgets={FissionCouponUmp:vt.a,GuideCouponBlock:St.a,BigdataCoupon:kt.a,InSourcingCouponUmp:bt.a};var It=a("Y5MW"),Pt=a.n(It);class Ct{constructor(e){this.ctx=e.ctx}}Ct.widgets={PriorUseDialog:Pt.a};var Tt=a("XZHF"),Ot=a.n(Tt),Dt=a("hh6c"),At=a.n(Dt);class Et{constructor(e){this.ctx=e.ctx}}Et.widgets={SolitaireDialog:Ot.a,SolitaireShareButton:At.a};var jt=a("Ofgh"),Ut=a.n(jt),Nt=a("pGRy"),Rt=a.n(Nt),Gt=a("pMxb"),Mt=a.n(Gt);class Lt{constructor(e){this.ctx=e.ctx}}Lt.widgets={GroupbuySelfFetchDialog:Ut.a,GroupbuySelfFetchButton:Rt.a,LongClickSaveImage:Mt.a};var Ft=a("L1+4"),Bt=a.n(Ft);class Vt{constructor(e){this.ctx=e.ctx}}Vt.widgets={SalesmanPayResultInfo:Bt.a};var qt=a("otiX"),Kt=a.n(qt);class Wt{constructor(e){this.ctx=e.ctx}}Wt.widgets={PaidSubsidyDialog:Kt.a};var zt=a("Ujw3"),Ht=a.n(zt);class Yt{constructor(e){this.ctx=e.ctx}}Yt.widgets={Main:Ht.a};var Jt=a("/pw/"),Zt=a("2Pst"),Qt=a("bIWf"),Xt=a("Pivv"),$t=a.n(Xt);class ea{}ea.widgets={Main:$t.a};var ta=a("Bg1o"),aa=a.n(ta);class ra{}ra.widgets={Main:aa.a};var oa=a("WEzT"),ia=a.n(oa);class na{constructor(e){this.ctx=e.ctx}}na.widgets={Main:ia.a};var sa=a("QxN7");var ca=a("L27Z"),ua=a.n(ca),da=a("lvIO"),pa=a.n(da),la=a("D1xx"),ha=a.n(la),ga=a("pcXO"),ma=a.n(ga);class fa extends class extends class{constructor(e){this.ctx=e.ctx}resolveProtocol(){return this.__protocolPs||(this.__protocolPs=a.e("packages/async-main/chunk").then(a.t.bind(null,"HsSF",7)).catch(e=>{throw this.__protocolPs=void 0,sa.platform.authLogger.logSkynet("Resolve protocol failed",{errMsg:Object(sa.getErrorMsg)(e),err:e}),e})),this.__protocolPs}invokeProtocol(){return this.resolveProtocol().then(e=>new e.InvokeProtocol({source:"@ext/protocol_"+Date.now()}))}}{}{constructor(e){super(e),this.initCloudData()}initCloudData(){}}fa.widgets={ProtocolPopup:pa.a,ProtocolContent:ha.a,CloudProtocolContent:ma.a,InjectProtocol:ua.a};var ba=a("rLrQ"),ya={config:k,builtinBundle:{"@wsc-tee-trade/paid-page-setup":$,"@wsc-tee-trade/paid-state":ae,"@ext-tee-wsc-ump/paid-award-v2-block":ce,"@ext-tee-wsc-decorate/theme-color":be,"@wsc-tee-trade/paid-action":Be,"@wsc-tee-trade/paid-trade-share-dialog":Ke,"@wsc-tee-statcenter/cps-recommend-goods":We.a,"@wsc-tee-trade/paid-ext-holder":Ze,"@ext-tee-wsc-ump/paid-success-fission-coupon-dialog":$e,"@ext-tee-wsc-ump/paid-success-auto-send-coupon-dialog":ot,"@retail-tee-group/groupbuy-share-dialog":pt,"@ext-tee-wsc-ump/paid-award-block":gt,"@wsc-tee-statcenter/recommend-goods":mt.a,"@ext-tee-wsc-ump/paid-coupon-block":xt,"@assets-tee-extensions/prior-use-dialog":Ct,"@retail-tee-solitaire/solitaire-dialog":Et,"@wsc-tee-trade/order-paid-groupbuy-self-fetch-dialog":Lt,"@wsc-tee-salesman/salesman-pay-result-block":Vt,"@ext-tee-wsc-ump/paid-subsidy-dialog":Wt,"@wsc-tee-decorate/shop-ad":Yt,"@wsc-tee-decorate/jump-link":Jt.a,"@ext-tee-wsc-im/im-message-contact":Zt.a,"@ext-tee-wsc-im/subscription-message":Qt.a,"@wsc-tee-trade/paid-cps-goods-recommend-block":ea,"@wsc-tee-trade/paid-recommend-block":ra,"@ext-tee-wsc-trade/paid-block-container":na,"@passport-tee/protocol":fa,"@ext-tee-wsc-decorate/page-style":ba.a}},va=x.default.getGlobal("ranta-app-runtime"),wa=va.getPageOptions({rantaOptions:Object(r.a)({page:"/packages/paid/pay-result/success/index"},ya),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:va,tee:x.default,usedLifecycles:["beforePageCreate","onShareAppMessage","pageDestroyed"]});x.default.page({mixins:[wa,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}},{data:()=>({isSimpleStyle:!1,bgColor:"#f9f9f9"}),beforeMount(){getApp().on("ranta-paid-page",e=>{e&&(this.isSimpleStyle=!0,this.bgColor="#fff")})}}]})},R5NK:function(e,t,a){},T9qh:function(e,t,a){var r,o,i=a("mK0O");function n(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function s(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?n(Object(a),!0).forEach(function(t){Object(i.a)(e,t,a[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):n(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}r={isWeixin:!0},o={isWeapp:!0},t.a=s(s(s({},r),o),{},{})},TWa4:function(e,t,a){a.d(t,"a",function(){return o});var r=a("US/N"),o=e=>Object(r.default)({path:"/wscump/common/get-template.json",data:e,method:"GET"})},Ux6k:function(e,t,a){a.d(t,"b",function(){return o}),a.d(t,"a",function(){return i});var r=a("US/N"),o=e=>{var t=Date.now();return Object(r.default)({path:"/wscshop/shopad/current-ad.json",data:{popPosition:e,noCacheFlag:t}})},i=e=>{var t=Date.now();return Object(r.default)({path:"/wscshop/shopad/close.json",data:{adId:e,noCacheFlag:t}})}},XGSL:function(e,t,a){a.d(t,"a",function(){return se});var r=a("hHpg"),o=a("KDJo"),i=a("Fcif"),n=a("DXKY"),s=a("WLNV"),c=(a("taYb"),a("2wjL")),u=a("YeA1"),{dmc:d}=Object(u.a)(),p={cashier:"https://cashier.youzan.com",uic:"https://uic.youzan.com",carmen:"https://open.youzan.com",h5:"https://h5.youzan.com",h5m:"https://h5.m.youzan.com",trade:"https://trade.youzan.com",qiniu:"https://img01.yzcdn.cn",money:"https://money.youzan.com",guang:"https://g.youzan.com",baymax:"https://open.youzan.com/bifrost"},l={origin:"carmen",pathname:"",query:{}};var h=async function(e){var t,a=((e=Object(s.a)({},l,e)).pathname||"").startsWith("/");return(t=e.origin,d.domain.readDomain(t).then(e=>"https://"+e.domain)).then(t=>t||p[e.origin]).catch(()=>p[e.origin]).then(t=>{var r=t+(a?"":"/")+e.pathname;return c.a.add(r,e.query)})},g={},m=1;var f={set(e){var t="db_"+m++;return g[t]=e,t},delete(e){delete g[e]},get(e,t){void 0===t&&(t=!0);var a=g[e];return t&&delete g[e],a}},b=a("2ktG"),y=()=>{},v={},w={globalData:{shopInfo:{isMultiStore:!1}},db:f,carmen:function(e){if(!(e=Z(e=Object(s.a)({},q,e))).api)throw new Error("Carmen 接口必须提供 api");return e.path=("/api/oauthentry/"+e.api).replace("//","/"),Q(e)},request:J,logger:{requestError:y,onError:y,getGlobal:y,appError:y},isSwitchTab:()=>Promise.resolve(!1),updateYouzanUserInfo(){},getOfflineId(){var{shopInfo:e={}}=v;return e.offlineId||0},getKdtId:()=>v.kdtId||0,getFansType:()=>"",getSessionId(){var{token:e={}}=v;return e.sessionId||""},getShopConfigData:()=>new Promise(e=>{e({show_buy_btn:!0,hide_shopping_cart:!1})}),getShopInfo:()=>Promise.resolve({}),getImData:()=>new Promise(e=>{e({})}),getUserInfo(){},getPointsName:()=>Promise.resolve({pointsName:"积分"}),getPoints:()=>J({path:"wscump/integral/user_points.json"})};w.storage=Object(b.a)();var S=function(){return getApp?getApp():w},_=a("x5Yp"),k={};function x(e){try{return Object(_.a)(k)&&wx.getExtConfigSync&&(k=wx.getExtConfigSync()),e?k[e]:k}catch(e){return{}}}var I=a("aOlM"),P=a("3tyi"),C=(a("PZW/"),a("zMoS"),new(a("svh/").d)({state:{config:{grantType:"yz_union",weappType:"",version:x("userVersion")},pluginData:{},token:{},shop:{kdtId:0,im:null,nav:{},vip:null,base:null,store:null,config:null,copyright:{isCustomized:!1,logo:"https://img01.yzcdn.cn/weapp/wsc/jda6QN.png"},theme:{themeClass:"th0",isFantasy:!1,themeFetched:!1,type:0},isMultiStore:!1,autoEntryStore:0,soldOutRecommend:!1,openHideStore:0,multiStoreSwitch:!1,hideTopBar:0,hasBase:!1,logo:"",shop_name:"",shop_type:0,kdt_id:0,service:{},security:{},wechat_sync_shopping_list:0,isServiceDue:!1,virtualGoodsCannotWePay:!1,offlineId:0,chainStoreInfo:{},shop_business_isopen:!0,suspend_message:""},sceneData:{},userInfo:{poi:null}},mutations:{UPDATE_TOKEN(e,t){e.token=t;var a=Object(P.a)(t,["avatar","gender","kdtId","mobile","openId","userId","yzUserId","nickName","fansType","viewTrack2","platformFansId","isDefaultAvatar"]);a.nickname=a.nickName,delete a.nickName,e.userInfo=a},UPDATE_CONFIG(e,t){Object.assign(e.config,t),e.config.appId&&function(e){void 0===e&&(e={});W=Object(i.a)({},W,e),Object(B.setRequestDep)(W)}({appId:e.config.appId,version:e.config.version})},UPDATE_PLUGIN_DATA(e,t){var{pluginData:a}=e;a.pluginHostAppId=t.appId,a.pluginHostOpenId=t.openId},UPDATE_USER_INFO(e,t){e.userInfo=Object(i.a)({},e.userInfo,t,{isDefaultAvatar:!1})},UPDATE_SCENE_DATA(e,t){e.sceneData=Object(i.a)({},e.sceneData,t)},UPDATE_SHOP_DATA(e,t){void 0===t&&(t={}),e.shop=Object(i.a)({},e.shop,t)}}})),{state:T}=(a("Y28S"),C);function O(e){return!(""===(t=e)||null==t||"null"===t||"undefined"===t)&&/[^\s]+~[^\s]+/.test(e);var t}function D(e,t){return void 0===t&&(t={}),c.a.add(e,t).replace(/^http(s)?:\/\/[^/]*\//,"storage://").replace(/access_token=([^&]*)/,"").replace(/app_id=([^&]*)/,"")}function A(e){var t=getApp();if(t&&t.logger){var a=t.logger.getLogParams(),{user:r,context:o}=a,i=null==o?void 0:o.from_params;O(i)&&(e.from_params=i),r.uuid&&(e.uuid=r.uuid,e.ftime=r.ftime)}}var E={inited:!1,cacheKeySet:new Set,cacheKeyMap:Object.create(null),cacheStorage:{}},j=Object(I.a)(()=>{wx.setStorage({key:"request-cache",data:{cacheKeyMap:E.cacheKeyMap,cacheStorage:E.cacheStorage}})},1e3),U=()=>{if(!E.inited){E.inited=!0;var e=Object.create(null);try{e=wx.getStorageSync("request-cache")||{}}catch(e){}var{cacheKeyMap:t={},cacheStorage:a={}}=e,r=+new Date/1e3;Object.keys(t).forEach(e=>{var o=t[e].expireTime-r;o>0&&R(e,a[e],o)})}};function N(e){E.cacheKeySet.delete(e),delete E.cacheKeyMap[e],delete E.cacheStorage[e]}function R(e,t,a){void 0===a&&(a=86400);var r=+new Date/1e3;E.cacheKeySet.add(e),E.cacheKeyMap[e]={key:e,createTime:r,expireTime:r+a},E.cacheStorage[e]=t}function G(e){return"object"==typeof e?JSON.parse(JSON.stringify(e)):e}var M=a("Oq22"),L=a("Qzzd"),F={init:()=>F,mark:M.a,setEnv:L.c,setExtra:L.d,addTrack:()=>{},capture:L.b,captureEvent:()=>{},captureXhr:()=>{},addProcessor:()=>0,removeProcessor:()=>{},addFilter:()=>0,removeFilter:()=>{},addCaptor:()=>0,removeCaptor:()=>{},setPageGroup:()=>{},setOptions:L.e,markRendered:()=>{}},B=a("US/N"),V={config:{},method:"GET",header:{}},q={origin:"carmen",header:{"content-type":"application/x-www-form-urlencoded"}},K={origin:"h5",header:{"content-type":"application/json"}},W={appId:"",version:"",kdtId:"",offlineId:"",accessToken:"",sessionId:"",hasShop:!1,hasToken:!1},z=[],H=[],Y=[];function J(e){return Q(e=Object(s.a)({},K,e))}function Z(e){void 0===e&&(e={});var t=t=>Object(i.a)({},e,{query:Object(i.a)({},e.query,{retail_source:t})}),a=(S()||{}).globalData||{},r=x("userVersion");switch(a.scene){case 1:return t("MINAPP-SCAN-"+(r=r||"3.8.0"));case 2:return t("MINAPP-FREE-"+(r=r||"3.12.0"));case 3:return t("MINAPP-SHELF-"+(r=r||"1.0.0"));default:return e;}}function Q(e){return e=Object(s.a)({},V,e),new Promise((t,a)=>{var{success:r,fail:o,complete:n}=e;e.success=e=>{try{r?r(e)&&t(e):t(e),n&&n(e)}catch(e){}},e.fail=e=>{o?o(e)&&a(e):a(e),n&&n(e)},$(e.config,()=>async function(e){void 0===e&&(e={});var t=await te(e),{success:a}=e,r=X(t);e.config||(e.config={});if(e.config.cache){var o=function(e,t){var{url:a,data:r}=e;void 0===t&&(t=null),U();var o=D(a,r);if(E.cacheKeySet.has(o)){var i=+new Date/1e3,n=E.cacheStorage[o];if(n){if("number"==typeof t&&i<E.cacheKeyMap[o].createTime+t)return G(n);if("number"!=typeof t&&i<E.cacheKeyMap[o].expireTime)return G(n)}N(o)}return null}(t,e.config.expire);if(t.method&&"GET"!==t.method)return r(!1,!0);if(e.config.forceRefreshCache||!o)return r(!0,!0);if(o&&(o.fromCache=!0),e.config.needRefresh&&o)return a(Object(i.a)({},o,{cacheData:{refresh:!0,refreshPromise:r(!0,!1)}}));a(o)}else r(!1,!0)}(e))})}function X(e){return(t,a)=>new Promise((t,a)=>{var r=S(),o=r&&r.globalData&&r.globalData.enableHttp2;wx.request(Object(i.a)({},e,{success:e=>t(e),fail:e=>a(e),enableHttp2:o,complete:t=>{try{F.captureXhr({statusCode:t.statusCode||0,method:e.method,url:e.url,params:e.data})}catch(e){var a=S();a.logger&&a.logger.appError({name:"hummer_sdk_error",message:e.message,detail:{}})}}}))}).catch(function(e,t,a){return t=>{var r=t.res||t.message||t||{},o=("carmen"===e.origin?r.error_response:r)||{};if(n.a.trigger("request:api:fail",{requestOptions:e,response:o}),a){var i=o.errMsg||o.msg||o.message||"接口调用失败，请稍后重试";e.fail({code:o.code||-9999,msg:i,res:o})}return Promise.reject("请求失败")}}(e,0,a)).then(function(e,t,a){return r=>{var o=function(e,t){var a=t;if("string"===e.dataType&&"string"==typeof t)try{a=JSON.parse(t)}catch(e){var r=t.toString().replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,"");try{a=JSON.parse(r)}catch(e){}}return a}(e,r.data),s={code:r.code||-9999,msg:r.errMsg||r.msg||"服务器请求失败，请稍后重试",res:o};if(200!==r.statusCode)return n.a.trigger("request:server:fail",{requestOptions:e,response:r}),a&&e.fail(s),Promise.reject(s);r=o;var c="carmen"===e.origin,u="baymax"===e.origin;if(function(e){void 0===e&&(e={});var t=0===e.code,a=!0===e.success;return void 0!==e.response&&!e.error_response||t||a}(r)){var d=c?r.response:r.data;"object"!=typeof d&&(d={value:d}),t&&function(e,t){var{url:a,data:r,expire:o=86400}=e;U();var i=D(a,r);if(E.cacheKeySet.size>25){var n=[...E.cacheKeySet].map(e=>E.cacheKeyMap[e]);n.sort((e,t)=>e.expireTime-t.expireTime);for(var s=E.cacheKeySet.size-25,c=+new Date/1e3,u=0;u<n.length;u+=1){var d=n[u];if(N(d.key),u>s&&d.expireTime>c)break}}R(i,G(t),o),j()}(Object(i.a)({},e,{expire:e._options.config.expire}),d);try{a&&e.success(d)}catch(t){n.a.trigger("request:business:fail",{requestOptions:e,response:r,error:t})}return d}return c&&(r=r.error_response),u&&(r.gw_err_resp?((r=r.gw_err_resp).code=r.err_code,r.msg=r.err_msg):r.msg=r.message),-1===r.code||(40010===r.code||40009===r.code)&&c||4205===r.code?new Promise((r,o)=>{function i(){a&&e.fail(s),o()}function c(){n.a.off("auth:token:fail",i),te(e._options).then(o=>{var i=X(e=o);r(i(t,a))})}if(n.a.once("auth:token:fail",i),W.hasToken&&e.requestTime<W.tokenTime)return $(e._options.config,c);W.hasToken&&(n.a.trigger("auth:login"),W.hasKdtId=!1,W.hasToken=!1,W.hasShop=!1),$(e._options.config,c)}).catch(e=>{}):(n.a.trigger("request:code:fail",{requestOptions:e,response:r}),s.code=r.code,s.msg=r.msg,a&&e.fail(s),Promise.reject(s))}}(e,t,a))}function $(e,t){var a=()=>{if(!e.skipKdtId&&!W.hasKdtId)return ee(H,t,e);t()},r=()=>{if(!e.skipShopInfo&&!W.hasShop)return ee(Y,a,e);a()},o=()=>{if(!e.skipToken&&!W.hasToken)return ee(z,r,e);r()};"low"===e.priority?setTimeout(()=>o(),800):o()}function ee(e,t,a){void 0===a&&(a={}),"high"===a.priority?e.unshift(t):e.push(t)}function te(e){var{method:t,query:r={},path:o,success:n,fail:s,dataType:c="string"}=e,{data:u={},origin:d,header:p={}}=e,{noQuery:l,noStoreId:g,skipToken:m,useCdn:f}=e.config;if(!d)throw new Error("所有请求必须指定 origin:",o);g||(r.store_id=W.offlineId||""),l||(r.app_id=W.appId,r.kdt_id=r.kdt_id||r.kdtId||W.kdtId||"",r.access_token=W.accessToken||"");var b={is_weapp:1,sid:W.sessionId,version:W.version,client:"weapp",bizEnv:"wsc"};m&&(b.skip_sid=1),A(b);try{var y=getApp();y&&y.globalData&&y.globalData.enableCdn&&f&&(p=Object(i.a)({},p),delete b.sid,delete b.uuid,delete r.access_token,"h5"===d&&(d="h5m"))}catch(e){}try{if(/^\/(wscaccount|passport)/.test(o)&&!p["page-path"]){var v,w=getCurrentPages(),_=null==(v=w[w.length-1])?void 0:v.route;p["page-path"]=_}}catch(e){}return p["Extra-Data"]=JSON.stringify(b),h({origin:d,pathname:o,query:r}).then(async r=>{var o=S()||{},{key:i,apis:l=[]}=o.getCryptoInfo()||{},[h]=r.split("?");if(l.indexOf(h)>-1&&i){var{encryptedData:g,encryptedRSAKey:m}=await async function(e,t){var r=await a.e("packages/async-main/chunk").then(a.t.bind(null,"sbP3",7)),{key:o,iv:i}=r.utils.generateKeyAndIv(),n=r.aes.encrypt({data:JSON.stringify(e),key:o,iv:i}),s=r.rsa.encrypt({data:o+":"+i,publicKey:t});return{encryptedData:n,encryptedRSAKey:s}}(u,i);p["x-auth-token"]=m,u={encryptedData:g}}return{origin:d,_options:e,requestTime:Date.now(),url:r,data:u,header:p,method:(t||"GET").toUpperCase(),success:n,fail:s,dataType:c}})}function ae(e){return J({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function re(e){var t,a,r;void 0===e&&(e={});var o=null==(t=e.templates)||null==(a=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:a.filter(e=>null==e?void 0:e.templateId),i=o.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(i)||!i.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var n=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),s=getApp();null==(r=s.logger)||r.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:c,subscribeSource:u,deliveryWay:d}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:i,success:t=>{var a,r=i.some(e=>"accept"===t[e]);if(r){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var n,p=o.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(p.length)J({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:p}}),null==(n=s.logger)||n.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}c&&(null==(a=s.logger)||a.log({et:"click",ei:r?"accept_msg_subscribe":"reject_msg_subscribe",en:r?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:c,subscribe_source:u,delivery_way:d}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var a="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?a="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&J({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:i}}),e.noToast||wx.showToast({title:a,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{n&&clearTimeout(n),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}B.beforeHooks.add(e=>{var t=JSON.parse(e.header["Extra-Data"]||"{}");return A(t),e.header["Extra-Data"]=JSON.stringify(t),!0});a("2xJD"),a("YehF"),getApp();var oe=getApp(),ie=function(e){return oe.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function ne(e){var{scene:t="",pageId:a=null,needAlwaysToast:i=!1,successCallBack:n=null,rejectCallBack:s=null,failCallBack:c=null,showCallBack:u=null,closeCallBack:d=null,logParam:p={}}=e,l=Object.keys(p).length>0;i&&wx.showLoading(),Promise.all([oe.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),oe.getShopInfo()]).then(e=>{var[{value:r},{shopMetaInfo:i={}}]=e;return Object(o.c)(i)&&r&&null!==a?Promise.all([ie(t),ae(a)]).then(e=>{var[{templateIdList:t=[]},{templateList:a=[]}]=e;return[...t.map(e=>({templateId:e})),...a]}):ie(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?re({templates:e,onSuccess:a=>{var o,i=!1;for(var u in a)if("errMsg"!==u&&"reject"===a[u]){i=!0;break}i&&s&&s();var h,{acceptTemplateIdList:g=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var a in e)"errMsg"!==a&&"accept"===e[a]&&t.push(a)}catch(e){}return{acceptTemplateIdList:t}}(a);if(g&&g.length)return l&&(null==(h=oe.logger)||h.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:p})),function(e){var{scene:t="",templateIdList:a=[]}=e;return oe.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(a)}})}({scene:t,templateIdList:g}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?n&&n(g):Object(r.a)("授权失败")}).catch(()=>{Object(r.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:a,itemSettings:r}=t.subscriptionsSetting,o=e.every(e=>"reject"===(null==r?void 0:r[e.templateId]));!a||o?null==c||c():null==d||d()}).catch(()=>{null==d||d()}),l&&(null==(o=oe.logger)||o.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:p}))},onFail:()=>{c&&c()},onShowTips:()=>{var e;i&&Object(r.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),l&&(null==(e=oe.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:p})),u&&u()},onCloseTips:()=>{d&&d()}}):d&&d()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}getApp();async function se(e){var{onClose:t=()=>{}}=e;return ne({scene:"maCrmMiniProPoint",needAlwaysToast:!0,closeCallBack:()=>{wx.setStorage({key:"points-expire-subscribe",data:new Date().toLocaleDateString()}),t()}})}},YAk7:function(e,t,a){a.d(t,"i",function(){return s}),a.d(t,"g",function(){return c}),a.d(t,"e",function(){return u}),a.d(t,"f",function(){return d}),a.d(t,"k",function(){return g}),a.d(t,"j",function(){return m}),a.d(t,"b",function(){return f}),a.d(t,"c",function(){return b}),a.d(t,"h",function(){return y}),a.d(t,"a",function(){return v}),a.d(t,"d",function(){return w});var r=a("Fcif"),o=a("AGZf"),i=a("YeA1"),n=a("2wjL"),s={tradeincard:"tradeincard",promocode:"promocode",couponpackage:"couponpackage",seller:"seller",seniorseller:"seniorseller",wheel:"wheel",feature:"feature",present:"present",activitiesQrCode:"activitiesQrCode"},c={tradeincard(e){var{orderNo:t,activityId:a,type:r="promocard",detailUrl:o}=e,{dmc:n}=Object(i.a)(),s="/packages/user/coupon/detail/index?orderNo="+t+"&type="+r+"&from=payresult";a&&(s=s+"&activityId="+a),n.navigate(s)},promocode(e){c.tradeincard(Object(r.a)({},e,{type:"promocode"}))},couponpackage(e){c.tradeincard(Object(r.a)({},e,{type:"couponpackage"}))},seller(e){var{detailUrl:t}=e,{dmc:a}=Object(i.a)();a.navigate("Tutorial",n.a.getAll(t||""))},wheel(e){var{dmc:t}=Object(i.a)();t.navigate(e.detailUrl).catch(()=>{Object(o.a)("打开失败")})},seniorseller(e){c.seller(e)},feature(e){var{detailUrl:t}=e,a=t.match(/feature\/([^?/]+)/),{dmc:r}=Object(i.a)();r.navigate("Feature",{alias:a[1]})},present(e){var{detailUrl:t,present:a}=e,{dmc:r}=Object(i.a)(),o="/packages/goods/present/index?alias="+t.match(/goods\/([^?/]+)/)[1]+"&type=present&activityId="+a;r.navigate(o)},guaguale(e){c.wheel(e)},crazyguess(e){c.wheel(e)},zodiac(e){c.wheel(e)},survey(e){c.wheel(e)}},u={msgImg:"https://img01.yzcdn.cn/upload_files/2021/05/07/Fl_JhHoGUlPwN1jMcRux-W5KVhAs.png",h5Logo:"https://img01.yzcdn.cn/weapp/wsc/1fxuP9X.png",baseSharePath:"/pages/home/dashboard/index"},d={Tradeincard:"tradeincard",Couponpackage:"couponpackage",Promocode:"promocode",Present:"present",Guaguale:"guaguale",Crazyguess:"crazyguess",Wheel:"wheel",Zodiac:"zodiac",Survey:"survey",Feature:"feature",Seller:"seller",Seniorseller:"seniorseller",ActivitiesQrCode:"activitiesQrCode"},p={[d.Guaguale]:"upload_files/2023/09/13/Fiy3PmvhNRPJBjG7RHnJVo-sDtgI.png",[d.Crazyguess]:"upload_files/2023/09/13/Fvg8HA3_EwfAvY89MiPCZtlNMolT.png",[d.Zodiac]:"upload_files/2023/09/13/FrqSVMf-pjG43ItIXKV5JR-LRGXC.png",[d.Survey]:"public_files/a3658561fc74be479944d2738723f136.png",[d.Feature]:"public_files/02f1542513680804e866af586239488c.png",[d.Seller]:"public_files/e483107500d617e430949f2f55b31603.png"},l=1,h=2,g=e=>e===l,m=e=>{var{imgType:t,type:a,imageUrl:r}=e;return t===h?r:r=p[a]||r},f={FETCH_SUCCESS:1,HAS_FETCHED:2,NONE:3,ACT_ENDED:4,LIMIT_EXCEEDED:5,ACT_INVALID:6,LINK_INVALID:7,COUPON_INVALID:8},b={[f.NONE]:"优惠券已抢光",[f.ACT_ENDED]:"活动已结束",[f.LIMIT_EXCEEDED]:"已超过最多领取次数",[f.ACT_INVALID]:"活动已失效",[f.LINK_INVALID]:"链接已失效",[f.COUPON_INVALID]:"优惠券已失效"},y={RECEIVED:1,UN_RECEIVED:0},v={Person:1,Group:2},w={Money:1,Store:2}},eUvf:function(e,t,a){a.d(t,"c",function(){return i}),a.d(t,"b",function(){return n}),a.d(t,"a",function(){return s});var r=a("1Uvd"),o=2,i=e=>e===o;var n=function(e,t){return void 0===t&&(t=0),e+"~rcmd_coupon_pop~"+(t+1)+"~"+Object(r.a)(8)},s=function(e,t){void 0===t&&(t=1);for(var a=[],r=e.length,o=Math.ceil(r/t),i=0;i<o;i++)a[i]=e.slice(t*i,t*(i+1));return a}},eaQp:function(e,t,a){a.d(t,"d",function(){return n}),a.d(t,"b",function(){return s}),a.d(t,"c",function(){return c}),a.d(t,"e",function(){return u}),a.d(t,"a",function(){return d});var r=a("Fcif"),o=a("US/N"),i=getApp(),n=e=>Object(o.default)({method:"post",url:"/wscump/trade/take-coupon.json",data:e});function s(e){return Object(o.default)({path:"/wscump/trade/use-trade-ump-v1.json",data:e})}function c(e){var t;return t={source:"weapp",mpVersion:i.getVersion()},Object(o.default)({path:"/wscump/trade/pay-result-ump-info.json",data:Object(r.a)({},e,t)})}var u=e=>Object(o.default)({method:"post",path:"/wscump/trade/take-promotion-coupon.json",data:e}),d=e=>Object(o.default)({method:"get",path:"/wscump/coupon/coupon_use_redirect.json",data:e})},enZZ:function(e,t,a){a.d(t,"a",function(){return n});var r=a("Fcif"),o=a("YAk7"),i=function(e){var t;void 0===e&&(e={});var a=Object(r.a)({},e),{paidImageUrl:i,promotionType:n,imageType:s}=null!=(t=e)?t:{};return i&&(a.imgUrl=Object(o.j)({imageUrl:i,imgType:s,type:n})),-1===Object.keys(o.i).map(e=>o.i[e]).indexOf(n)&&(a=null),a},n=(e,t,a)=>{var r,n,s,c;if(e.credit&&(e.credit.url="/packages/pointstore/point-center/index"),!1===(null==e||null==(r=e.creditPay)?void 0:r.show)&&delete e.creditPay,null!=(n=e.cashBack)&&n[0]){if((null==(s=e.cashBack)||null==(c=s[0])?void 0:c.cashbackType)===o.d.Store)e.cashBack[0].url="/packages/pre-card/home/index?entry=27";else{var u="V"===(t||"").substr(0,1);e.cashBack[0].url=u?"/packages/user/cashback/list/index":"/packages/user/cashback/detail/index?order_no="+t}}else e.cashBack&&delete e.cashBack;return e.paidPromotionInfo&&(e.paidPromotionInfo=i(e.paidPromotionInfo)),e.paidPromotionInfoList&&(e.paidPromotionInfoList=e.paidPromotionInfoList.map(e=>i(e)).filter(e=>e)),e}},"j/Mq":function(e,t,a){a.d(t,"a",function(){return p});var r=a("US/N"),o="wx7138c43cf7b11573",i={errorType:"fail",err_msg:"授权失败，请稍后重试"},n=e=>"weapp"===e?o:"",s="AUTHORIZED",c="UNAUTHORIZED",u=e=>new Promise((t,a)=>{try{WeixinJSBridge.invoke("openBusinessView",{businessType:"wxpayScoreEnable",queryString:"apply_permissions_token="+e},e=>{if(0===parseInt(e.err_code))t();else{var{err_msg:r="",err_code:o}=e,i=r.includes("cancel")?"cancel":"wx_fail";a({errorType:i,err_msg:r,code:o})}})}catch(e){a(i)}}),d=e=>new Promise((t,a)=>{Object(r.default)({url:"/wscassets/api/prior-use/queryAuthState",method:"GET",data:{biz:"trade_order",wxPayScoreAppId:n()}}).then(t=>{var o;if(t!==s)return t===c?(o="pay_success_h5_ump",Object(r.default)({url:"/wscassets/api/prior-use/preAuth",method:"GET",data:{biz:"trade_order",wxPayScoreAppId:n(),sources:o}})).then(t=>e(t)):void 0;a({errorType:"fail",err_msg:"请勿重复授权"})}).then(()=>{t()}).catch(e=>{"wx_fail"!==(null==e?void 0:e.errorType)?a(e):a(i)})}),p=e=>{var{env:t}=e;switch(t){case"weapp":(()=>{var e="release";try{e=__wxConfig.envVersion}catch(e){}try{wx.navigateToMiniProgram({appId:o,envVersion:e,path:"/pages/prior-use/index?sources=pay_success_ump",success:()=>{var e=()=>{wx.offAppShow(e)};wx.onAppShow(e)},fail:e=>{}})}catch(e){}})();break;case"wechat":return d(u);default:return new Promise((e,t)=>{t({errorType:"fail",err_msg:"暂不支持该环境"})});}}},jvKq:function(e,t,a){a.d(t,"c",function(){return o}),a.d(t,"b",function(){return i}),a.d(t,"a",function(){return n});var r=a("US/N"),o=e=>Object(r.default)({data:e,method:"POST",path:"/wscump/trade/take-coupon.json"}),i=e=>Object(r.default)({method:"GET",origin:"uic",path:"/passport/api/authorize-dialog/scenes-auth-list.json",data:e}),n=e=>Object(r.default)({method:"GET",path:"/wscump/coupon/coupon_use_redirect.json",data:e})},nlLt:function(e,t,a){a.d(t,"a",function(){return i});var r=a("Fcif"),o=a("ljV+");function i(e,t){var a,i,n,s=null!=(a=null==e?void 0:e.customShareDesc)?a:"",c=null!=(i=null==e?void 0:e.id)?i:"",u=null!=(n=null==e?void 0:e.shareLinkImgUrl)?n:"https://img01.yzcdn.cn/public_files/b3cb4eb52977529b77ed46870429e33a.jpg",d=o.args.add("/packages/ump/fission/index",Object(r.a)({shareback:1,order_no:t},{}));return c&&(d=o.args.add(d,{fissionId:c})),{title:s,imageUrl:u,path:d,loggerParams:{activity_names:["fission"]}}}},p00h:function(e,t,a){a.d(t,"c",function(){return r}),a.d(t,"f",function(){return o}),a.d(t,"e",function(){return i}),a.d(t,"a",function(){return n}),a.d(t,"g",function(){return s}),a.d(t,"d",function(){return c}),a.d(t,"b",function(){return u});var r={VIRTUAL:60,E_CARD:61,MEMBER_CARD:20,KNOWLEDGE:31,FENXIAO:10},o={pop_ad:"pop_ad",logistics_subscribe:"subscription",fission_coupons:"fission_coupons",auto_issue_coupon:"auto_issue_coupon",prior_use:"priorUse",card_grant:"card_grant"},i=[o.pop_ad,o.logistics_subscribe,o.fission_coupons,o.auto_issue_coupon,o.prior_use,o.card_grant],n={SUBSCRIPTION:"SUBSCRIPTION",PICK_UP_CODE:"PICK_UP_CODE",CARD_VOUCHER:"CARD_VOUCHER",GIVE_AWAY:"GIVE_AWAY",DETAIL:"DETAIL",GROUPBUY:"GROUPBUY",SHARE:"SHARE",BUY_AGAIN:"BUY_AGAIN",DIRECT_BUY_AGAIN:"DIRECT_BUY_AGAIN",TAKE_GOODS_CODE:"TAKE_GOODS_CODE",PURCHASE_TAKE:"PURCHASE_TAKE",PURCHASE_CENTER:"PURCHASE_CENTER"},s=[n.SUBSCRIPTION,n.TAKE_GOODS_CODE,n.PICK_UP_CODE,n.CARD_VOUCHER,n.PURCHASE_TAKE,n.DETAIL,n.GROUPBUY,n.SHARE,n.PURCHASE_CENTER],c={[n.DETAIL]:{defaultText:"查看订单",needJump:!0,type:n.DETAIL},[n.GROUPBUY]:{defaultText:"继续团购",needJump:!0,type:n.GROUPBUY},[n.SHARE]:{defaultText:"分享一下",needJump:!0,type:n.SHARE},[n.PICK_UP_CODE]:{defaultText:"查看提货码",needJump:!0,type:n.PICK_UP_CODE}},u={primary:"action-block__btn-primary",default:"action-block__btn-default"}},x52n:function(e,t,a){a.d(t,"b",function(){return o}),a.d(t,"a",function(){return i}),a.d(t,"c",function(){return n});var r=a("US/N"),o=function(e){var{keys:t,popPosition:a}=e;return Object(r.default)({path:"/wscshop/shopad/pop-config-with-keys.json",data:{popPosition:a,queryJson:JSON.stringify({keys:t})}})},i=()=>Object(r.default)({path:"/wscuser/scrm/api/isCrmShop.json",method:"GET"}),n=e=>Object(r.default)({path:"/wsctrade/order/getOrderInfoByTrade.json",method:"GET",data:{order_no:e}})},zzhz:function(e,t,a){a.d(t,"a",function(){return p}),a.d(t,"d",function(){return f}),a.d(t,"c",function(){return b}),a.d(t,"b",function(){return y});var r=a("Fcif"),o=a("3tyi"),i=a("bdYe"),n=a.n(i),s=a("Mp2s"),c=e=>!!e,u=function(e){void 0===e&&(e={});var t=function(e,t){void 0===e&&(e={}),void 0===t&&(t="");var a=Object(s.a)(e,"benefitPluginInfo.showName","");switch(t){case"discount":return Object(s.a)(e,"discount",10)/10+"折";case"points":return"送"+Object(s.a)(e,"points",0)+"积分";case"pointsFeedBack":return n()(Object(s.a)(e,"rate",0),10)+"倍积分";default:return a;}}(e,e.key);return Object(r.a)({},e,{appName:t||e.appName,icon:Object(s.a)(e,"benefitPluginInfo.icon","")||e.icon})},d=(e,t)=>Object.keys(Object(o.a)(e,t)).map(t=>{if(e[t]){var a=Object(r.a)({},e[t]);return"coupon"===t&&(a.totalCount=(e=>{var{couponList:t}=e;return t.reduce((e,t)=>e+t.number,0)})(a)),a.key=t,a}}).filter(c),p=function(e,t){void 0===e&&(e={});var{diyTemplateList:a=[],experienceCard:o}=e,i=[],n=d(e,["coupon","present","discount","points","pointsFeedBack","memberPrice","postage"]),s=d(e,["paidContent"]),c=d(e,["growth"]),p=[];return o&&p.push(Object(r.a)({},o,{key:"experienceCard"})),(i=i.concat(n).concat(t).concat(p).concat(s).concat(a).concat(c)).map(u)},l={31:"天",32:"周",33:"月"},h=31,g=32,m=33,f=function(e){if(void 0===e&&(e={}),!e)return[];var t=[],{birthdayInfoList:a,festivalInfoList:r,memberdayInfoList:o,memberVoucherInfoList:i}=e;if(a&&a.length){var n=a[0]||{},{benefit:s,planExecuteTime:c}=n,{termType:u}=n.effectiveTime||{},d={benefitDetail:{benefit:s,planExecuteTime:c},name:"birthday",pluginName:"生日特权",icon:"//img01.yzcdn.cn/memberlevel/v2/birthday@2x.png"};d.remark=l[u]?"会员生日当"+l[u]+"享生日特权":"会员生日享生日特权",t.push(d)}if(o&&o.length){var p=o[0]||{},{termType:f}=p.effectiveTime||{},b={name:"memberday",pluginName:"专属会员日",icon:"//img01.yzcdn.cn/memberlevel/v2/memberday@2x.png"};b.remark=f===h?"每日专享优惠":f===g?"每周专享优惠":f===m?"每月专享优惠":"",t.push(b)}return r&&r.length&&t.push({name:"festival",pluginName:"节日特权",remark:"节日专属优惠",icon:"//img01.yzcdn.cn/memberlevel/v2/festival@2x.png"}),i&&i.length&&t.push({name:"membervoucher",pluginName:"会员专享券",icon:"//img01.yzcdn.cn/memberlevel/v2/membervoucher@2x.png",remark:"会员定期可领的优惠券"}),t.forEach(e=>{e.desc=e.remark,e.appName=e.pluginName}),t};function b(e){return!!e&&"{}"!==JSON.stringify(e)}function y(e){var t={};try{var a;t=JSON.parse((null==e||null==(a=e.extension)?void 0:a.AFTER_PAY_GUIDE)||"{}")}catch(e){}return t}}}; 
 			}); 
		__wxRoute = 'packages/paid/@y-open/vt/dist/share-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/@y-open/vt/dist/share-sheet/index.js';	define("packages/paid/@y-open/vt/dist/share-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("OPny",Object.assign({},require("~/v.js").modules,{OPny:function(e,t,s){s.r(t);var l=s("kc0U"),i=s("McrV"),a=Object(l.a)("t-share-sheet"),o={name:"t-share-sheet",options:{multipleSlots:!0},mixins:[Object(i.a)({externalClasses:["title-class","options-class"]})],props:{show:Boolean,overlayStyle:Object,overlayClass:String,zIndex:{type:Number,default:100},title:String,cancelText:{type:String,default:"取消"},description:String,options:{type:Array,default:()=>[]},overlay:{type:Boolean,default:!0},safeAreaInsetBottom:{type:Boolean,default:!0},closeOnClickOverlay:{type:Boolean,default:!0},duration:{type:null,default:300},optionsAlign:{type:String,default:""}},computed:{classes(){return{root:a(),header:a("header"),title:a("title")+" "+this.titleClass,description:a("description"),cancel:a("cancel")}},isMulti(){return Array.isArray(this.options)&&Array.isArray(this.options[0])}},methods:{onClickOverlay(){this.$emit("click-overlay")},onCancel(){this.onClose(),this.$emit("cancel")},onSelect(e){this.$emit("select",e)},onClose(){this.$emit("close")}},ud:!0},r=s("9ZMt");t.default=r.default.component(o)}})); 
 			}); 	require("packages/paid/@y-open/vt/dist/share-sheet/index.js");
 		__wxRoute = 'packages/paid/@y-open/vt/dist/share-sheet/options';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/@y-open/vt/dist/share-sheet/options.js';	define("packages/paid/@y-open/vt/dist/share-sheet/options.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UvGm",Object.assign({},require("~/v.js").modules,{UvGm:function(t,e,o){o.r(e);var n=o("Fcif"),s=o("kc0U"),i=o("McrV"),r=Object(s.a)("t-share-sheet"),c=["qq","link","weibo","wechat","poster","qrcode","weapp-qrcode","wechat-moments"],a={name:"t-share-sheet",mixins:[Object(i.a)({externalClasses:["options-class"]})],props:{options:Array,showBorder:Boolean,optionsAlign:String},computed:{classes(){return{options:r("options",{border:this.showBorder})+" "+this.optionsClass,option:r("option"),icon:r("icon"),name:r("name"),button:r("button"),optionDescription:r("option-description")}},optionsStyle(){return this.optionsAlign?"justify-content: "+this.optionsAlign:""},icons(){return(this.options||[]).map(t=>this.getIconURL(t.icon))}},methods:{onSelect(t,e){this.$emit("select",Object(n.a)({},t,{index:e}))},getIconURL:t=>-1!==c.indexOf(t)?"https://img01.yzcdn.cn/vant/share-sheet-"+t+".png":t},ud:!0},p=o("9ZMt");e.default=p.default.component(a)}})); 
 			}); 	require("packages/paid/@y-open/vt/dist/share-sheet/options.js");
 		__wxRoute = 'packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.js';	define("packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nrli",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{nrli:function(e,t,i){i.r(t);var a=i("9ZMt"),l=i("ONqW"),o=i("NbSj"),s=i("JXNC"),r=i("H0mK"),n=i("YeA1"),c={data:()=>({visible:!1}),watch:{visible(e){if(e){var t="weapp"===a.default.getEnv()?"weapp":"wechat";Object(s.a)(t),Object(l.a)().log({et:"view",ei:"show_fuchuang_xianyonghoufu_"+t,en:"“先用后付”浮窗曝光"})}}},created(){Object(n.d)(this,{showPriorUseDialog:()=>{this.visible=!0}})},methods:{onClose(){this.visible=!1,this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!0})},getClick(){var e=a.default.getEnv(),t={env:"weapp"===e?"weapp":"wechat"};Object(l.a)().log({et:"click",ei:"open_fuchuang_xianyonghoufu_"+e,en:"“先用后付”店家开通"}),Object(r.a)(t).then(()=>{}).catch(e=>{"cancel"!==(null==e?void 0:e.errorType)&&"fail"===(null==e?void 0:e.errorType)&&o.a.alert({title:"领取失败",context:this,ref:this.$refs.priorUseDialog}).then(()=>{this.visible=!1,this.onClose()})})}},ud:!0};t.default=a.default.component(c)}})); 
 			}); 	require("packages/paid/rt/assets-tee-extensions-prior-use-dialog-local/rt/PriorUseDialog.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.js';	define("packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KTye",Object.assign({},require("~/v.js").modules,{KTye:function(e,r,t){t.r(r);var u=t("9ZMt");r.default=u.default.component({ud:!0})}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-trade-paid-block-container-local/rt/Main.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ctel",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"95W+":function(e,t,s){s.d(t,"a",function(){return o}),s.d(t,"b",function(){return r});var a=s("bsB/"),i=s("WNIS"),n=s("FDI5"),o=()=>new Promise(e=>{Object(n.a)().then(t=>{var{available:s}=t;s&&Object(a.b)().then(t=>{t&&wx.getStorage({key:i.g}).then(t=>{t.data!==new Date().toLocaleDateString()&&e(!0)}).catch(()=>{e(!0)})})})});async function r(e){var{onClose:t=()=>{}}=e;return Object(a.c)({scene:i.f,needAlwaysToast:!0,closeCallBack:()=>{wx.setStorage({key:i.g,data:new Date().toLocaleDateString()}),t()}})}},Ctel:function(e,t,s){s.r(t);var a=s("9ZMt"),i=s("YeA1"),n=s("uzJ0"),o=s.n(n),r=s("MBPi"),c=s("95W+"),l=1,u={data:()=>({orderNo:"",kdtId:0,hasPaid:!1,canUseTradeUmpV1:!0,payResult:{},usePointsExpireScene:!1,hasTapPointsNav:!1,awardInfo:{},cash:{},creditInfo:{},memberCard:{},pointCard:{},themeGeneralColor:"",isWxReceipt:!1}),computed:{showVal(){var e,t=Object(r.a)(this.cash)||Object(r.a)(this.creditInfo)||Object(r.a)(this.memberCard)||Object(r.a)(this.pointCard);return!(null==(e=this.payResult)?void 0:e.isFxZppOrder)&&!this.canUseTradeUmpV1&&t&&(this.hasPaid||this.isWxReceipt)},showCash(){return Object.keys(this.cash).length>0},showCredit(){return Object.keys(this.creditInfo).length>0},showMemberCard(){return Object.keys(this.memberCard).length>0},showPointCard(){return Object.keys(this.pointCard).length>0},formatMemberName(){return this.showMemberCard?" "+this.memberCard.name:""},formatCreditInfoName(){return this.showCredit?" "+(this.creditInfo.name||"积分"):""},themeColorStyle(){return"color: "+this.themeGeneralColor},themeBackgroundColorStyle(){return"background: "+this.themeGeneralColor}},created(){var e=this;Object(i.b)(this,["orderNo","hasPaid","canUseTradeUmpV1","kdtId","isWxReceipt"]),this.payResultUnWatch=this.ctx.watch("payResult",function(t){void 0===t&&(t={}),e.payResult=t,e.awardInfo=t.award||{},Object(r.a)(e.awardInfo)&&e.computeDetaildAward(e.awardInfo)}),this.unwatchThemeColors=this.ctx.watch("themeColors",e=>{this.themeGeneralColor=e.general}),Object(c.a)().then(e=>{this.usePointsExpireScene=e})},destroyed(){this.payResultUnWatch&&this.payResultUnWatch(),this.unwatchThemeColors&&this.unwatchThemeColors()},methods:{computeDetaildAward(e){var{orderNo:t}=this,{cashInfo:s,credit:a,hasMemberCard:i,memberCards:n=[]}=e;if(Object(r.a)(s)){var c={};s.cash&&"number"==typeof s.cash&&(c.money=o()(s.cash),c.url="/packages/user/cashback/detail/index?order_no="+t),s.valueCard&&"number"==typeof s.valueCard&&(c.valueCard=o()(s.valueCard)),c.needActivated=s.needActivated,this.cash=c}if(Object(r.a)(a)){var u={};u.num=a.credit,u.name=a.creditName,u.url="/packages/pointstore/point-center/index",this.creditInfo=u}if(Object(r.a)(i)){var h={};h.name=n.map(e=>e.name).join("、")||"权益卡",h.url="/packages/card/all/index",h.needActivated=n[0]&&n[0].needActivated,this.memberCard=h}var{collectPointsDTO:d={}}=this.payResult;if(Object.keys(d).length>0){var{presentType:p,couponDetail:m={},goodsDetail:b={},costPoints:g,activityId:v,pointNum:w}=d,f=p===l?null==b?void 0:b.goodsName:""+(null==m?void 0:m.preferentialCopywriting)+(null==m?void 0:m.title),C={presentType:p,costPoints:g,pointNum:w,price:p===l?o()(null==b?void 0:b.price):"",rights:f,url:"packages/point/home/index?activity_id="+v};this.pointCard=C}},gotoUrl(e,t){switch(t){case"cash":this.log({et:"click",ei:"click_detail_fanchuzhi",en:"返储值金/返现查看详情点击"});break;case"creditInfo":this.log({et:"click",ei:"click_fanjifen_xiangqing",en:"返积分“查看详情”点击"});break;case"memberCard":this.log({et:"click",ei:"click_detail_quanyika",en:"返权益卡查看详情点击"});break;case"pointCard":this.log({et:"click",ei:"click_point",en:"集点卡查看详情点击",si:this.kdtId});}var s=e||this[t]&&this[t].url;if(s){var a=this.ctx.process.invoke("beforeGoToUrl",{type:t}),i=()=>{this.navigate(s)};if(!a.length)return"creditInfo"===t&&!this.hasTapPointsNav&&this.usePointsExpireScene?(this.hasTapPointsNav=!0,Object(c.b)({onClose(){i()}})):void i();a[0].then(()=>{i()}).catch(e=>{})}},navigate(e){this.isWxReceipt?this.ctx.process.invoke("navigateTo",e):a.default.navigate({url:e})},doActivate(e){"cash"===e?this.log({et:"click",ei:"click_fanchuzhi_jihuo",en:"返储值金“立即激活”点击"}):"memberCard"===e?this.log({et:"click",ei:"click_quanyika_jihuo",en:"返权益卡“立即激活”点击"}):"pointCard"===e&&this.log({et:"click",ei:"click_point_view",en:"返集点“立即查看”点击"})},showSalesman(){this.showVal=!this.canUseTradeUmpV1&&(this.hasPaid||this.isWxReceipt)},log(e){var t,{et:s,ei:a,en:i}=e;this.isWxReceipt?this.ctx.process.invoke("logger",s,a,i,{si:this.kdtId,kdt_id:this.kdtId}):null==(t=this.ctx.logger)||t.log({et:"click",ei:"click_detail_fanchuzhi",en:"返储值金/返现查看详情点击",si:this.kdtId})}},ud:!0};t.default=a.default.component(u)},FDI5:function(e,t,s){s.d(t,"a",function(){return i});var a=getApp(),i=()=>a.request({path:"/wscuser/scrm/api/isCrmShop.json"})},"bsB/":function(e,t,s){s.d(t,"c",function(){return c}),s.d(t,"a",function(){return l}),s.d(t,"b",function(){return u});var a=s("hHpg"),i=s("KDJo"),n=s("eCH0"),o=getApp(),r=function(e){return o.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function c(e){var{scene:t="",pageId:s=null,needAlwaysToast:c=!1,successCallBack:l=null,rejectCallBack:u=null,failCallBack:h=null,showCallBack:d=null,closeCallBack:p=null,logParam:m={}}=e,b=Object.keys(m).length>0;c&&wx.showLoading(),Promise.all([o.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),o.getShopInfo()]).then(e=>{var[{value:a},{shopMetaInfo:o={}}]=e;return Object(i.c)(o)&&a&&null!==s?Promise.all([r(t),Object(n.c)(s)]).then(e=>{var[{templateIdList:t=[]},{templateList:s=[]}]=e;return[...t.map(e=>({templateId:e})),...s]}):r(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(n.d)({templates:e,onSuccess:s=>{var i,n=!1;for(var r in s)if("errMsg"!==r&&"reject"===s[r]){n=!0;break}n&&u&&u();var c,{acceptTemplateIdList:d=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var s in e)"errMsg"!==s&&"accept"===e[s]&&t.push(s)}catch(e){}return{acceptTemplateIdList:t}}(s);if(d&&d.length)return b&&(null==(c=o.logger)||c.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:m})),function(e){var{scene:t="",templateIdList:s=[]}=e;return o.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(s)}})}({scene:t,templateIdList:d}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?l&&l(d):Object(a.a)("授权失败")}).catch(()=>{Object(a.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:s,itemSettings:a}=t.subscriptionsSetting,i=e.every(e=>"reject"===(null==a?void 0:a[e.templateId]));!s||i?null==h||h():null==p||p()}).catch(()=>{null==p||p()}),b&&(null==(i=o.logger)||i.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:m}))},onFail:()=>{h&&h()},onShowTips:()=>{var e;c&&Object(a.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),b&&(null==(e=o.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:m})),d&&d()},onCloseTips:()=>{p&&p()}}):p&&p()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function l(e){var{scene:t=""}=e;return new Promise(e=>{o.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{o.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},eCH0:function(e,t,s){s.d(t,"a",function(){return a}),s.d(t,"c",function(){return n}),s.d(t,"b",function(){return o}),s.d(t,"d",function(){return r}),s.d(t,"e",function(){return d});var a={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},i=s("jA1y");function n(e){return Object(i.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function o(e){return Object(i.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function r(e){var t,s,a;void 0===e&&(e={});var n=null==(t=e.templates)||null==(s=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:s.filter(e=>null==e?void 0:e.templateId),o=n.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(o)||!o.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var r=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),c=getApp();null==(a=c.logger)||a.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:h}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:o,success:t=>{var s,a,r=o.some(e=>"accept"===t[e]);if(r){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var d,p=n.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(p.length)s=p,Object(i.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:s}}),null==(d=c.logger)||d.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(a=c.logger)||a.log({et:"click",ei:r?"accept_msg_subscribe":"reject_msg_subscribe",en:r?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:h}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var s,a="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?a="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(s=o,Object(i.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:s}})),e.noToast||wx.showToast({title:a,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{r&&clearTimeout(r),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var c=s("KDJo"),l=s("2xJD"),u=s("YehF"),h=getApp();function d(e){var t,{pageId:s,scene:a,subscribePage:n,subscribeType:o,authorizationType:d,windowType:p,options:m,supportRetail:b=!0,noToast:g=!0}=e,{next:v}=m||{},w=h.globalData.hasSubscribedByApp||0;w&&w>=3?v():Object(i.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(c.e)(e)&&!Object(l.c)(e),f=b&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||f){if(s||(t&&(s=3),f&&(s=5)),s&&a)return Object(i.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(i.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:s,scene:a,windowType:p,authorizationType:d}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,a)=>{var{onSuccess:c,onFail:l,onComplete:u,onShowTips:b,onCloseTips:v}=m;r({pageId:s,templates:e,noToast:g,onSuccess:e=>{var s,a;(c&&c(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(i.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:d}),null==(s=h.logger)||s.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:n,subscribe_type:o}}),t()):null==(a=h.logger)||a.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:n,subscribe_type:o}})},onFail:e=>{l&&l(),a(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;b&&b(),t=w+1,h.globalData.hasSubscribedByApp=t,(e=>{Object(i.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:p}),null==(e=h.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:n,subscribe_type:o}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-block-local/rt/Main.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("o9iq",Object.assign({},require("~/v.js").modules,{o9iq:function(e,i,t){t.r(i);var r=t("KEq0"),o=t.n(r),a={props:{paidPromotion:{type:Object,defalut:{}},navigateTo:Function},computed:{qrCodeTipImage(){var e=1===this.paidPromotion.activityQrCodeType?"upload_files/2022/11/08/Frl1eI2EBA52caHM8RZuAljlvaWb.png":"upload_files/2022/11/08/FkzV40589u5fmr_6IWOB_6MN9qvS.png";return o()(e,"middle")},isDefaultImage(){return 1==+this.paidPromotion.activitiesQrImageType}},ud:!0},u=t("9ZMt");i.default=u.default.component(a)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityQrCode.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WoUA",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{WoUA:function(e,t,o){o.r(t);var i=o("Fcif"),r=o("w2Y9"),a=o.n(r),s=o("taYb"),d=o("YAk7"),l={props:{orderNo:String,paidPromotion:{type:Object,defalut:{}},navigateTo:Function,isWxReceipt:{type:Boolean,default:()=>!1}},methods:{activityClickHandler(){var{orderNo:e}=this,{detailUrl:t,promotionType:o}=this.paidPromotion,r=d.g[o];this.isWxReceipt?this.navigateTo(t):r&&r(Object(i.a)({orderNo:e,detailUrl:t},s.a.toCamelCase(a.a.getAll(t))))}},ud:!0},n=o("9ZMt");t.default=n.default.component(l)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/ActivityUmp.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qx3S",Object.assign({},require("~/v.js").modules,{qx3S:function(e,r,t){t.r(r);var o={name:"AwardBaseCard",props:{info:{type:Object,default:()=>({})},themeColor:String,isWxReceipt:{type:Boolean,default:()=>!1}},computed:{themeBackground5Style:()=>"background: var(--ump-coupon-bg, #f2f2ff);",themeBackgroundStyle(){return"background: "+this.themeColor+";"},themeBorderStyle(){return"border-color: "+this.themeColor+";"}},methods:{selfClick(){this.$emit("click-handle")}},ud:!0},u=t("9ZMt");r.default=u.default.component(o)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/BaseCard.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zbV2",Object.assign({},require("~/v.js").modules,{zbV2:function(t,e,r){r.r(e);var i={name:"AwardContainer",props:{customStyle:{type:String,default:""},isWxReceipt:{type:Boolean,default:()=>!1}},computed:{rootClass:()=>({root:"award-container"}),rootStyle(){return(this.isWxReceipt?"width: 100%;padding: 0;":"")+this.customStyle}},methods:{click(){this.$emit("click")}},ud:!0},o=r("9ZMt");e.default=o.default.component(i)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Container.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6OlA",Object.assign({},require("~/v.js").modules,{"6OlA":function(e,a,t){t.r(a);var i=t("Fcif"),n=t("5Xe+"),r=t.n(n),o=t("AGZf"),c=t("w2Y9"),s=t.n(c),d={name:"AwardMember",props:{info:{type:Object,default:()=>({memberCards:[{icon:"https://img01.yzcdn.cn/upload_files/2021/06/29/FnY-2M1LsWgQ2LTTTE1aMvEFb9Zn.png",showName:"生日特权"}],needActivated:!1,url:"",buttonText:"立即入会"})},isWxReceipt:{type:Boolean,default:()=>!1},navigateTo:Function},computed:{curInfo(){var e;return Object(i.a)({},this.info,{text:this.info.needActivated?"领取权益卡，享以下超值权益":"你已获得以下超值权益",buttonText:this.info.needActivated?"立即激活":"立即查看",memberCards:this.formatMemberCardsInfo(null==(e=this.info)?void 0:e.cardBenefitBagDTO)})}},mounted(){var{needActivated:e}=this.curInfo;this.$emit("log-attach",{et:"view",ei:"show_quanyika",en:"返权益卡曝光"}),e&&this.$emit("log-attach",{et:"view",ei:"show_quanyika_jihuo",en:"返权益卡“立即激活”曝光"})},methods:{handelClick(){var{url:e,needActivated:a}=this.info;if(this.$emit("log-attach",{et:"click",ei:a?"click_quanyika_jihuo":"click_detail_quanyika",en:a?"返权益卡“立即激活”点击":"返权益卡查看详情点击"}),e){var t=s.a.get("card_alias",e);t?this.navigateTo("/packages/card/detail/index?alias="+t,"memberCard"):Object(o.a)("card_alias参数解析失败")}},formatMemberCardsInfo(e){void 0===e&&(e={});var a=[],t=e=>{var t;null!=e&&null!=(t=e.benefitPluginInfo)&&t.showName&&a.push(r()(e.benefitPluginInfo,["showName","icon"]))};return Object.keys(e).forEach(a=>{var i=e[a];Array.isArray(i)?i.forEach(t):t(i)}),a.length>4?[...a.slice(0,3),{showName:"更多权益",icon:"//b.yzcdn.cn/public_files/a1fb1079aa056c48631a190bc5247dd9.png"}]:a}},ud:!0},l=t("9ZMt");a.default=l.default.component(d)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Member.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+vxo",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"+vxo":function(e,t,i){i.r(t);var r=i("zzhz"),a=i("YeA1"),n=getApp(),s={props:{afterPayGuide:Object,navigateTo:Function,kdtId:String},data:()=>({shopName:n.getShopInfoSync().base.shop_name||""}),computed:{benefitList(){return this.formatData(this.afterPayGuide)},showMemberGuide(){var e,t=null==(e=this.afterPayGuide)?void 0:e.needGuide;try{t&&this.logger("view")}catch(e){}return t},benefitOver3(){return this.benefitList.length>3}},methods:{formatData(e){if(0===Object.keys(e||{}).length)return[];var{levelBenefit:t,birthdayInfoList:i,festivalInfoList:a,memberdayInfoList:n,memberVoucherInfoList:s}=e,o=Object(r.d)({birthdayInfoList:i,festivalInfoList:a,memberdayInfoList:n,memberVoucherInfoList:s}),c=Object(r.a)(t,o);return c.length>4?c.slice(0,3).concat({appName:"全部权益",benefitCount:c.length}):c},gotoMemberPage(){this.logger("click");var{dmc:e}=Object(a.a)();e.navigate("MemberCenter",{kdt_id:this.kdtId})},logger(e){var t="view"===e?{et:"view",ei:"paysuccess_mj",en:"支付成功页入会组件曝光"}:{et:"click",ei:"paysuccess_mj_click",en:"支付成功页入会组件点击"};this.$emit("log-attach",t)}},ud:!0},o=i("9ZMt");t.default=o.default.component(s)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/MemberGuide.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("I4N3",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{I4N3:function(e,t,i){i.r(t);var n=i("XGSL"),a={name:"AwardPoint",props:{info:{type:Object,default:()=>({credit:100,creditName:"积分",num:0})},themeColor:String,canUsePointsScene:Boolean,navigateTo:Function,isWxReceipt:{type:Boolean,default:()=>!1},cloudConfig:{type:Object,default:()=>({})}},data:()=>({hasTapPointsNav:!1}),computed:{formatInfo(){var{credit:e,creditName:t,desc:i}=this.info,{pointIcon:n}=this.cloudConfig;return{icon:n||"https://img01.yzcdn.cn/upload_files/2021/12/27/Fg4BGK9G5FmKG9NRflo9rtnEJnpZ.png",text:""+e+(null!=t?t:"积分"),desc:i,buttonText:"立即查看"}}},created(){this.$emit("log-attach",{et:"view",ei:"show_fanjifen",en:"返积分曝光"})},methods:{clickHandle(){this.$emit("log-attach",{et:"click",ei:"click_fanjifen_xiangqing",en:"返积分“查看详情”点击"});var{url:e}=this.info,t=()=>{this.navigateTo(e,"creditInfo")};if(!this.hasTapPointsNav&&this.canUsePointsScene)return this.hasTapPointsNav=!0,Object(n.a)({onClose(){t()}});t()}},ud:!0},o=i("9ZMt");t.default=o.default.component(a)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/Point.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("65wY",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"65wY":function(e,t,i){i.r(t);var a=i("9ZMt"),o=i("NbSj"),n=i("b4An"),c=i("j/Mq"),s={name:"PriorUseNewUmp",props:{info:{type:Object,default:()=>({})},themeColor:String,isWxReceipt:{type:Boolean,default:()=>!1},navigateTo:Function,kdtId:String},computed:{formatInfo:()=>({icon:"https://b.yzcdn.cn/public_files/882f03f55476af5ab5b3f2cc75394ec5.png",text:"0元下单专属资格",desc:"先用后付，确认收货后付款",buttonText:"立即领取"})},mounted(){var e="weapp"===a.default.getEnv()?"weapp":"wechat";this.isWxReceipt?this.$emit("log-attach",{et:"view",ei:"show_xianyonghoufu_xiaopiao",en:"先用后付营销"}):this.$emit("log-attach",{et:"view",ei:"show_ump_xianyonghoufu_"+e,en:"“先用后付”营销曝光"})},created(){},methods:{onClick(){var e=a.default.getEnv(),t={env:"weapp"===e?"weapp":"wechat"};this.isWxReceipt?(this.$emit("log-attach",{et:"click",ei:"open_xianyonghoufu_xiaopiao",en:"先用后付开通"}),this.navigateTo(Object(n.a)("/wscassets/prior-use/index","h5",this.kdtId))):(this.$emit("log-attach",{et:"click",ei:"open_xianyonghoufu_"+e,en:"“先用后付”店家开通"}),Object(c.a)(t).catch(e=>{"fail"===(null==e?void 0:e.errorType)&&o.a.alert({title:"领取失败",context:e.msg,ref:this.$refs.priorUseUmpDialog})}))}},ud:!0};t.default=a.default.component(s)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/PriorUse.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9nds",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"9nds":function(e,t,a){a.r(t);var c=a("jmjq"),i=a.n(c),r=a("YAk7"),s=2,n={name:"AwardStoreValue",props:{info:{type:Array,default:()=>[]},themeColor:String,navigateTo:Function,isWxReceipt:{type:Boolean,default:()=>!1},cloudConfig:{type:Object,default:()=>({})}},computed:{curInfo(){var e,t;return null!=(e=null==(t=this.info)?void 0:t[0])?e:{}},formatInfo(){var{isUserCardActivated:e,customerDesc:t,cashbackType:a}=this.curInfo,c=a===r.d.Money,{creditIcon:i}=this.cloudConfig;return{icon:i||"https://img01.yzcdn.cn/upload_files/2021/12/27/Fo8KPY_kwgxWTQtJvU2kVx-qv-K2.png",text:this.formatTitle(),desc:t,buttonText:e||c?"立即查看":"立即激活"}}},mounted(){var{type:e,cashbackType:t,isUserCardActivated:a}=this.curInfo,c=t===r.d.Money;this.$emit("log-attach",{et:"view",ei:"view_cashback",en:"返现曝光",params:{cashback_plugin:e===s?"团购返现":"订单返现",cashback_type:t===r.d.Money?"现金":"储值金",is_active:a||c?1:0}})},methods:{formatTitle(){var{cash:e,cashbackType:t}=this.curInfo,a=t===r.d.Money?"现金":"储值金";return i()(e,!0,!1)+"元"+a},clickHandle(){var{isUserCardActivated:e,url:t,cashbackType:a,type:c}=this.curInfo;this.$emit("log-attach",{et:"click",ei:e?"click_cashback":"click_activate",en:e?"返现立即查看点击":"返现立即激活点击",params:{cashback_plugin:c===s?"团购返现":"订单返现",cashback_type:a===r.d.Money?"现金":"储值金"}}),this.navigateTo(t,"cash")}},ud:!0},o=a("9ZMt");t.default=o.default.component(n)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/StoreValue.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ilzk",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Ilzk:function(e,i,o){o.r(i);var t=o("Fcif"),n=o("AGZf"),s=o("YAk7"),r=o("eaQp"),a=o("jmjq"),c=o.n(a),d=o("QNtA"),u=o.n(d),l=o("YeA1"),h={name:"CouponCard",props:{info:{type:Object,default:()=>({})},themeColor:String,orderNo:String,kdtId:String,navigateTo:Function,isWxReceipt:{type:Boolean,default:()=>!1}},data:()=>({isReceived:!1,downTime:0,curCouponValue:"",timeData:{},couponTakenId:0,loading:!1,memorizedGoodsAlias:[]}),computed:{themeBackground5Style:()=>"background: var(--ump-coupon-bg, #f2f2ff);",curCouponText(){return""===this.curCouponValue?this.curCoupon:Object(t.a)({},this.curCoupon,{preDesc:"",valuesDesc:this.curCouponValue+"",unitDesc:"元"})},couponInfo(){return this.info.coupon},showCouponInfo(){var e;return!(null!=(e=this.info.goods)&&e.length)&&this.couponInfo},goodsInfo(){var e,i,o=null!=(e=null==(i=this.info.goods)?void 0:i[0])?e:{},n=+c()(o.price,!0,!1),s=this.isNotUndefined(o.preferentialPrice)?+c()(o.preferentialPrice,!0,!1):o.curPrice;return Object(t.a)({},o,{price:n,curPrice:s})},showGoodsInfo(){var e;return 1===(null==(e=this.info.goods)?void 0:e.length)},curGoods(){var{goods:e=[]}=this.info,i=e.slice(0,3).map(e=>{var i=Object(t.a)({},e,{price:+c()(e.price,!0,!1)});return this.isNotUndefined(i.preferentialPrice)&&(i.curPrice=+c()(e.preferentialPrice,!0,!1)),i});if(i.forEach(e=>{null!=e&&e.alias&&!this.memorizedGoodsAlias.includes(e.alias)&&(this.memorizedGoodsAlias.push(e.alias),this.$emit("pure-log",{et:"view",ei:this.info.isRecommend?"view_rcmd_coupon_goods_recommend":"view_goods_recommend",en:this.info.isRecommend?"推荐商品曝光":"支付有礼送券/码推荐商品曝光",params:{goods_alias:e.alias}}))}),i.length<3){var o=new Array(3-i.length).fill({});return[...i,...o]}return i},curCoupon(){var e;return null!=(e=this.info.coupon)?e:{}},showDownTime(){return this.isReceived&&this.downTime<1728e5&&0!==this.downTime},downTimeStr(){var{days:e,hours:i,minutes:o,seconds:t}=this.timeData;if(e>1)return"";var n=[e+"天",this.timeFormat(i)+":"+this.timeFormat(o)+":"+this.timeFormat(t)];return 0===e&&n.shift(),"仅剩"+n.join("")}},watch:{info:{immediate:!0,handler(e){var i;this.isReceived=e.coupon.receiveStatus===s.h.RECEIVED,this.couponTakenId=e.coupon.couponId,this.downTime=(null!=(i=e.coupon.expireAt)?i:Date.now())-Date.now()}}},methods:{isNotUndefined:e=>void 0!==e,clickGoods(e){if(e.alias){this.$emit("pure-log",{et:"click",ei:this.info.isRecommend?"click_rcmd_coupon_goods_recommend":"click_goods_recommend",en:this.info.isRecommend?"推荐商品点击":"支付有礼送券/码推荐商品点击",params:{goods_alias:e.alias}});var{dmc:i}=Object(l.a)();i.navigate("GoodsDetail",{alias:e.alias})}},clickBtn(){if(this.$emit("log-attach",this.isReceived),this.isReceived)Object(r.a)({couponId:this.couponTakenId,groupType:2===this.info.coupon.activityTypeGroup?"code":"card",kdtId:this.kdtId}).then(e=>{var{weappUrl:i,isSwitchTab:o,h5Url:t}=e,{dmc:n}=Object(l.a)();n[o?"reLaunch":"navigate"](i)}).catch(()=>Object(n.a)("跳转异常，请稍后重试"));else{this.loading=!0;var e=this.info.isRecommend?r.d:r.e,i=this.info.isRecommend?{activityId:this.info.coupon.id}:{activityId:this.info.activityId};e(Object(t.a)({},i,{orderNo:this.orderNo,kdtId:this.kdtId})).then(e=>{var i,o,t=s.c[e.status];if(t)throw new Error(t);e.status===s.b.HAS_FETCHED&&Object(n.a)("你已经领取过了"),this.couponTakenId=e.voucherIdentity.couponId,this.isReceived=!0,(null==(i=this.curCoupon)||null==(o=i.preDesc)?void 0:o.length)>0&&(this.curCouponValue=+c()(e.value,!0,!1)),this.downTime=u()(e.validEndTime).getTime()-Date.now()}).catch(e=>{Object(n.a)(e.msg||e.message||"领取失败")}).finally(()=>{this.loading=!1})}},timeFormat:e=>e<10?"0"+e:e,onChange(e){this.timeData=e}},ud:!0},m=o("9ZMt");i.default=m.default.component(h)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/Coupon.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MoCX",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{MoCX:function(e,o,r){r.r(o);var t=r("Fcif"),a=r("w2Y9"),c=r.n(a),i=r("YAk7"),l=r("taYb"),n={name:"CouponPackCard",props:{info:Object,orderNo:String,themeColor:String,isWxReceipt:{type:Boolean,default:()=>!1},navigateTo:Function},computed:{themeBackground5Style:()=>"background: var(--ump-coupon-bg, #323233);",themeColorStyle:()=>"color: var(--ump-icon, #323233);",themeBorder30Style:()=>"border-color: var(--ump-border, #c9c9ff);",themeBorder20Style:()=>"border-color: var(--ump-border, #c9c9ff);",curCoupons(){var e;return null==(e=this.info.coupons)?void 0:e.slice(0,2)}},methods:{clickBtn(){var{detailUrl:e,activityId:o}=this.info,r=i.g.couponpackage;this.$emit("log-attach",!0),r(Object(t.a)({orderNo:this.orderNo,detailUrl:e},l.a.toCamelCase(c.a.getAll(e))))}},ud:!0},u=r("9ZMt");o.default=u.default.component(n)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/CouponPack.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Jig4",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{Jig4:function(i,t,e){e.r(t);var o=e("YAk7"),r={name:"award-coupon",props:{info:{type:Object,default:()=>({})},orderNo:String,themeColor:String,kdtId:String,navigateTo:Function,isWxReceipt:{type:Boolean,default:()=>!1}},computed:{isCoupon(){return this.info.type===o.f.Tradeincard}},created(){var i;this.info.isRecommend?this.$emit("log-attach",{et:"view",ei:"view_rcmd_coupon_banner",en:"自动推券banner曝光",params:{order_no:this.orderNo}}):this.$emit("log-attach",{et:"view",ei:"view_marketing_paidpro_coupon",en:"支付有礼送券/码曝光",params:{is_custom:0,activity_id:this.isCoupon?null==(i=this.info.coupon)?void 0:i.couponId:null,activity_type:"paidUmpAward"}})},methods:{pureLog(i){this.$emit("log-attach",i)},couponLogAttach(i){var t;this.info.isRecommend?this.$emit("log-attach",{et:"click",ei:i?"click_receive":"click_use",en:i?"立即领取按钮点击":"立即使用按钮点击",params:{order_no:this.orderNo}}):this.$emit("log-attach",{et:"click",ei:"click_marketing_paidpro_coupon",en:"支付有礼送券/码点击",pt:"receipt",params:{is_custom:0,click_type:i?"立即领取":"立即使用",activity_id:this.isCoupon?null==(t=this.info.coupon)?void 0:t.couponId:null,activity_type:"paidUmpAward"}})}},ud:!0},a=e("9ZMt");t.default=a.default.component(r)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/coupon-block/index.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bCj7",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{bCj7:function(e,t,i){i.r(t);var r=i("YAk7"),o=i("Ekqs"),n={name:"AwardActivityCode",props:{info:{type:Object,default:()=>({})},navigateTo:Function,isWxReceipt:{type:Boolean,default:()=>!1},themeColor:String,returnUrl:String,cloudConfig:{type:Object,default:()=>({})}},computed:{isPerson(){return this.info.activityQrCodeType===r.a.Person}},methods:{afterContact(){this.$emit("pure-log",{et:"click",ei:"click_marketing_paidpro_service",en:"无法识别按钮的点击"})},longTouch(){this.$emit("pure-log",{et:"click",ei:"long_press_paidpro_activity_code",en:"支付有礼长按活码"})},clickBtn(){Object(o.a)({type:r.f.ActivitiesQrCode,isCustom:!1,logFn:e=>this.$emit("pure-log",e)}),this.navigateTo(this.returnUrl)}},ud:!0},c=i("9ZMt");t.default=c.default.component(n)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/ActivityCode.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1Rt3",Object.assign({},require("~/v.js").modules,{"1Rt3":function(e,t,a){a.r(t);var i=[{},{imgUrl:"https://img01.yzcdn.cn/public_files/dea8b8ae6ae011c23f9fa24a0636ad78.png",name:""},{imgUrl:"https://img01.yzcdn.cn/public_files/97743697e42efdc3f96468502af27d60.png",name:""}],r={name:"AwardLuckyGame",props:{prizes:{type:Array,default:()=>[]},detailUrl:String,isWxReceipt:{type:Boolean,default:()=>!1}},computed:{reward(){var e=[...this.prizes].sort((e,t)=>e.probability-t.probability).slice(0,3);return i.map((t,a)=>e[a]?e[a]:t)}},methods:{clickHandle(){this.$emit("click-handle")}},ud:!0},l=a("9ZMt");t.default=l.default.component(r)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/LuckyGame.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+gyU",Object.assign({},require("~/v.js").modules,{"+gyU":function(e,r,t){t.r(r);var i=t("Fcif"),n=t("5Xe+"),o=t.n(n),c=t("jmjq"),l=t.n(c),u={name:"AwardPresent",props:{info:{type:Object,default:()=>({})},themeColor:String,isWxReceipt:{type:Boolean,default:()=>!1}},computed:{themeBackground5Style:()=>"background: var(--ump-coupon-bg, #f2f2ff);display: flex;padding: 12px;",themeColorStyle:()=>"color: var(--ump-price, #323233);",curInfo(){var e,r;return Object(i.a)({},o()(this.info,["detailUrl","imgUrl"]),null!=(e=null==(r=this.info)?void 0:r.presents)?e:{})},curGoodsPrice(){return l()(this.curInfo.originPrice,!0,!1)}},methods:{clickBtn(){this.$emit("click-handle")}},ud:!0},a=t("9ZMt");r.default=a.default.component(u)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Present.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("W8M3",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{W8M3:function(e,t,c){c.r(t);var n=c("YAk7"),i={[n.f.Survey]:{img:"https://b.yzcdn.cn/public_files/80fa7fcede0ea92f7363f0b1735c25c6.png",text:"填写问卷，让我们可以提供更好的服务",btnText:"立即查看",cloudIcon:"questionnaireIcon"},[n.f.Feature]:{img:"https://b.yzcdn.cn/public_files/0708826399af0b984f500735b4c01a0e.png",text:"查看更多店铺优惠",desc:"赶紧去看看吧~~~",btnText:"立即查看",cloudIcon:"preferentialIcon"},[n.f.Seller]:{img:"https://b.yzcdn.cn/public_files/585699ec541cc9484bd329961686437b.png",text:"恭喜你可成为销售员，分享赚佣金",btnText:"立即申请",cloudIcon:"distributorIcon"}},o={name:"AwardSimpleShow",props:{info:{type:Object,default:()=>({})},themeColor:String,isWxReceipt:{type:Boolean,default:()=>!1},cloudConfig:{type:Object,default:()=>({})}},computed:{curInfo(){var e,t=this.info.promotionType===n.f.Seniorseller?n.f.Seller:this.info.promotionType,c=i[t];return c.img=(null==(e=this.cloudConfig)?void 0:e[c.cloudIcon])||c.img,c}},methods:{clickBtn(){this.$emit("click-btn")}},ud:!0},r=c("9ZMt");t.default=r.default.component(o)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/Simple.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oItL",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{oItL:function(e,t,o){o.r(t);var i=o("Fcif"),r=o("AGZf"),a=o("taYb"),n=o("2wjL"),c=o("YAk7"),s=o("Ekqs"),p=[c.f.Tradeincard,c.f.Couponpackage,c.f.Promocode,c.f.Present,c.f.Wheel,c.f.ActivitiesQrCode],u=[c.f.Survey,c.f.Feature,c.f.Seller,c.f.Seniorseller],m={name:"AwardPaidPromotion",props:{promotionInfo:{type:Object,default:()=>({})},themeColor:String,orderNo:String,navigateTo:Function,isWxReceipt:{type:Boolean,default:()=>!1},returnUrl:{type:String,default:()=>""},cloudConfig:{type:Object,default:()=>({})}},data:()=>({PROMOTION_TYPES:c.f,ImageShow:"imageShow",DEFAULT_SHOW:"default-show"}),computed:{customPic(){var e;return null==(e=this.promotionInfo)?void 0:e.imgUrl},isCustomActivityQrcode(){var{promotionType:e}=this.promotionInfo||{};return e===c.f.ActivitiesQrCode&&"imageShow"===this.currentType},currentType(){var{promotionType:e,imageType:t}=this.promotionInfo;return e===p.activitiesQrCode?c.f.ActivityCode:p.includes(e)&&Object(c.k)(t)?e:Object(c.k)(t)&&u.includes(e)?"default-show":"imageShow"}},mounted(){var{promotionType:e,imageType:t}=this.promotionInfo;[c.f.Tradeincard,c.f.Couponpackage,c.f.Promocode].includes(e)||Object(s.a)({type:e,isCustom:!Object(c.k)(t),track:"view",logFn:this.pureLog})},methods:{pureLog(e){this.$emit("log-attach",e)},afterContact(){var{promotionType:e,imageType:t}=this.promotionInfo;Object(s.a)({type:e,isCustom:!Object(c.k)(t),track:"click",logFn:this.pureLog})},clickImage(){var{promotionType:e,detailUrl:t,imageType:o}=this.promotionInfo;if(Object(s.a)({type:e,isCustom:!Object(c.k)(o),track:"click",logFn:this.pureLog}),this.isWxReceipt||this.isCustomActivityQrcode)this.navigateTo(t);else{var p=c.g[e];p?p(Object(i.a)({orderNo:this.orderNo,detailUrl:t},a.a.toCamelCase(n.a.getAll(t)))):Object(r.a)(e+"跳转异常，请稍后重试")}}},ud:!0},l=o("9ZMt");t.default=l.default.component(m)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/award-items/paid-promotion/index.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+4Ek",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"+4Ek":function(e,s,a){a.r(s);var t=a("2wjL"),o=a("n6zP"),i=a("YAk7"),{msgImg:n,h5Logo:r,baseSharePath:m}=i.e,c={mixins:[Object(o.a)(["custom-class"])],props:{h5Link:String,navigateTo:Function},data:()=>({messageTitle:" ",showMessageCard:!0,messagePath:"",msgImg:n}),computed:{messageConcat(){var e={yz_live_code_link:encodeURIComponent(this.h5Link)||"",yz_live_code_image:encodeURIComponent(r),yz_live_code_title:"点击加好友",yz_live_code_desc:"点击识别二维码加客服微信专属福利享不停"};return{messageTitle:" ",showMessageCard:!0,messagePath:t.a.add(m,e),msgImg:n,sessionFrom:"",businessId:""}}},methods:{onContactBack(e){this.$emit("after-contact"),e&&e.path&&this.navigateTo(t.a.add(e.path,e.query))}},ud:!0},d=a("9ZMt");s.default=d.default.component(c)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/ConcatButton.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0stb",Object.assign({},require("~/v.js").modules,{"0stb":function(t,e,i){i.r(e);var n={name:"FontCalculate",props:{maxWidth:{type:Number,default:80},item:{type:Object,default:()=>({})},curFontSize:{type:Number,default:30},minFontSize:{type:Number,default:16},color:String},data(){return{valueFontSize:this.curFontSize,calculating:!0,fontWidth:0}},computed:{fontStyle(){return"font-size: "+this.valueFontSize+"px;opacity:"+(this.calculating?0:1)+";"+(this.fontWidth?"maxWidth:"+this.fontWidth+"px;":"")},containerStyle(){return"max-width: "+this.maxWidth+"px;color: "+this.color+";"}},mounted(){setTimeout(()=>this.weappCalculate().then(()=>{this.calculating=!1}),0)},methods:{async weappCalculate(){for(;;){var t=await this.getBoundingClientRectWidth(".font-calculate"),e=await this.getBoundingClientRectWidth(".value"),{width:i,height:n}=t;if(i<=this.maxWidth&&n<2*this.valueFontSize&&e.width<this.maxWidth)return;if(this.valueFontSize<=this.minFontSize)return;this.valueFontSize-=2}},getBoundingClientRectWidth(t){return new Promise(e=>{this.createSelectorQuery().select(t).boundingClientRect().exec(t=>{var i=t[0]||{};e(i)})})}}},a=i("9ZMt");e.default=a.default.component(n)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/FontCalculate.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vQFa",Object.assign({},require("~/v.js").modules,{vQFa:function(t,e,r){r.r(e);var u={props:{customStyle:{type:String,default:""}},methods:{jumpOut(){this.$emit("jump")}},ud:!0},s=r("9ZMt");e.default=s.default.component(u)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/MaskBlock.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("my82",Object.assign({},require("~/v.js").modules,{my82:function(e,r,t){t.r(r);var i={name:"GoodsPrice",props:{price:{type:String,default:""},prefix:{type:String,default:""},customStyle:{type:String,default:""}},computed:{integer(){var e,r;return null!=(e=null==(r=this.price.split("."))?void 0:r[0])?e:""},decimal(){var e,r;return null!=(e=null==(r=this.price.split("."))?void 0:r[1])?e:""}},ud:!0},u=t("9ZMt");r.default=u.default.component(i)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/components/widgets/Price.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LQoY",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"95W+":function(e,t,a){a.d(t,"a",function(){return n}),a.d(t,"b",function(){return r});var i=a("bsB/"),o=a("WNIS"),s=a("FDI5"),n=()=>new Promise(e=>{Object(s.a)().then(t=>{var{available:a}=t;a&&Object(i.b)().then(t=>{t&&wx.getStorage({key:o.g}).then(t=>{t.data!==new Date().toLocaleDateString()&&e(!0)}).catch(()=>{e(!0)})})})});async function r(e){var{onClose:t=()=>{}}=e;return Object(i.c)({scene:o.f,needAlwaysToast:!0,closeCallBack:()=>{wx.setStorage({key:o.g,data:new Date().toLocaleDateString()}),t()}})}},FDI5:function(e,t,a){a.d(t,"a",function(){return o});var i=getApp(),o=()=>i.request({path:"/wscuser/scrm/api/isCrmShop.json"})},LQoY:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("+I+c"),s=a("YeA1"),n=a("jQ93"),r=a("9ZMt"),c=a("zzhz"),l=a("95W+"),u=a("enZZ"),h=a("YAk7"),d=["fissionCoupon","recommendCoupon"],p=null,m={props:{cloudConfig:{type:Object,default:()=>({})}},data(){return{kdtId:0,orderNo:"",payResult:{},canUseTradeUmpV1:!1,newAwardInfo:{},award:{},showAwardV2Block:!1,showMemberGuide:!1,afterPayGuide:{},themeGeneralColor:"",showMask:!1,usePointsExpireScene:!1,blockHeight:0,isExpand:!1,hideBenefitcard:!1,isWxReceipt:!1,realHeight:0,haveFission:!1,themeVars:"",navigateTo:this.navigateTo}},computed:{paidPromotionInfoList(){var{paidPromotionInfoList:e,paidPromotionInfo:t}=this.newAwardInfo;return e||(t?[t]:[])},maskStyle(){return"left: 0;right:0;top: "+(this.blockHeight-36)+"px"},awardStyle(){return"width:100%;height: "+(0===this.blockHeight?"initial":this.blockHeight+"px")},curCoupon(){var e,t,a=[],{recommendCoupon:i}=this.newAwardInfo;return this.isWxReceipt&&i?[{type:h.f.Tradeincard,goods:(null==i||null==(e=i.recommendItemDTOList)||null==(t=e.recommendItemDTOList)?void 0:t.map(e=>{var t;return{alias:e.alias,imageUrl:e.logo,price:e.price,title:e.title,algId:null!=(t=i.recommendItemDTOList.algId)?t:""}}))||[],coupon:i,isRecommend:!0}]:(this.paidPromotionInfoList.forEach(e=>{var{imageType:t,promotionType:i,coupon:o,couponGiftBag:s,detailUrl:n,activityId:r}=null!=e?e:{};if(Object(h.k)(t))switch(i){case h.f.Couponpackage:a.push({type:h.f.Couponpackage,coupons:s.coupons,total:s.couponCount,alias:s.alias,detailUrl:n,activityId:r});break;case h.f.Promocode:case h.f.Tradeincard:var c;a.push({type:h.f.Tradeincard,goods:null!=(c=null==o?void 0:o.goodsList)?c:[],coupon:o,activityId:r});}}),a)},curMember(){var e,t;return null!=(e=null==(t=this.award.memberCardList)?void 0:t[0])?e:null},curPriorUse(){var e,t;return null==(e=this.award)||null==(t=e.creditPay)?void 0:t.show},awardTitle(){if(1===this.paidPromotionInfoList.length&&!(Object(c.c)(this.award.cashBack)||Object(c.c)(this.curCoupon)||Object(c.c)(this.award.memberCardList)||Object(c.c)(this.award.credit))){var e,{promotionType:t,activityQrCodeType:a}=null!=(e=this.paidPromotionInfoList[0])?e:{};if(t===h.f.ActivitiesQrCode)return"加微信"+(a===h.a.Group?"群":"")+"，获取更多优惠信息";if(t===h.f.Feature)return"浏览更多内容"}return"恭喜你获得"}},created(){var e=this;Object(s.b)(this,["kdtId","orderNo","canUseTradeUmpV1","isWxReceipt","realHeight","returnUrl","themeVars","themeTag"]),this.payResultUnWatch=this.ctx.watch("payResult",function(t){void 0===t&&(t={}),e.payResult=t,e.afterPayGuide=Object(c.b)(e.payResult),e.computeShowAwardV2({afterPayGuide:e.afterPayGuide})}),this.newAwardInfoUnWatch=this.ctx.watch("newAwardInfo",function(t){void 0===t&&(t={}),e.newAwardInfo=t||{},Object(c.c)(e.newAwardInfo)&&e.computeShowAwardV2({newAwardInfo:e.newAwardInfo})}),this.unwatchThemeColors=this.ctx.watch("themeColors",e=>{this.themeGeneralColor=e.general}),this.ctx.event.listen("showActivateBenefitcardDialog",()=>{this.hideBenefitcard=!0}),Object(l.a)().then(e=>{this.usePointsExpireScene=e})},destroyed(){this.payResultUnWatch&&this.payResultUnWatch(),this.unwatchThemeColors&&this.unwatchThemeColors(),this.ctx.event.remove("showActivateBenefitcardDialog")},mounted(){this.$nextTick(()=>{this.getPaidActionHeight()})},methods:{computeShowAwardV2(e){var t,{afterPayGuide:a,newAwardInfo:i}=e,s=i||{};a&&(this.showMemberGuide=!(null==(t=this.afterPayGuide)||!t.needGuide));if(i){var r=Object(n.a)(i);s=Object(u.a)(r,this.orderNo,this.kdtId),this.award=s}if(i||Object.keys(this.newAwardInfo).length){var l,{fissionCoupon:h={}}=s,p=Object(o.a)(s,d),m=Object.keys(h).length>0,g=this.canUseTradeUmpV1&&(Object(c.c)(p)||this.showMemberGuide||m&&this.isWxReceipt),b=!(null!=(l=this.payResult)&&l.isFxZppOrder)&&(g||this.showAwardV2Block);this.ctx.data.showAwardV2Block=b,this.showAwardV2Block=b,this.haveFission=m,this.getPaidActionHeight()}},getPaidActionHeight(){clearTimeout(p),p=setTimeout(async()=>{this.isExpand||((await this.getBoundingClientRectHeight(".award-block")).height>400&&(this.showMask=!0,this.blockHeight=400),this.showMask&&this.logAttach({et:"view",ei:"show_morePreferential",en:"查看更多优惠曝光"}))},50)},expandAll(){this.ctx.process.invoke("logger","click","click_morePreferential","点击查看更多优惠"),this.isWxReceipt?this.navigateTo(this.returnUrl):(this.blockHeight=0,this.showMask=!1,this.isExpand=!0)},logAttach(e){var t,{ei:a,et:o,en:s,params:n={}}=e;this.isWxReceipt?this.ctx.process.invoke("logger",o,a,s,Object(i.a)({si:this.kdtId,kdt_id:this.kdtId},n)):null==(t=this.ctx.logger)||t.log({et:o,ei:a,en:s,si:this.kdtId,params:n})},getBoundingClientRectHeight(e){return new Promise(t=>{this.createSelectorQuery().select(e).boundingClientRect().exec(e=>{var a=e[0]||{};t(a)})})},showSalesman(){this.showAwardV2Block=this.canUseTradeUmpV1,this.getPaidActionHeight()},navigate(e){this.isWxReceipt?this.ctx.process.invoke("navigateTo",e):r.default.navigate({url:e})},navigateTo(e,t){var a=this.ctx.process.invoke("beforeGoToUrl",{type:t});a.length?a[0].then(()=>{this.navigate(e)}).catch(e=>{}):this.navigate(e)}}};t.default=r.default.component(m)},"bsB/":function(e,t,a){a.d(t,"c",function(){return c}),a.d(t,"a",function(){return l}),a.d(t,"b",function(){return u});var i=a("hHpg"),o=a("KDJo"),s=a("eCH0"),n=getApp(),r=function(e){return n.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function c(e){var{scene:t="",pageId:a=null,needAlwaysToast:c=!1,successCallBack:l=null,rejectCallBack:u=null,failCallBack:h=null,showCallBack:d=null,closeCallBack:p=null,logParam:m={}}=e,g=Object.keys(m).length>0;c&&wx.showLoading(),Promise.all([n.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),n.getShopInfo()]).then(e=>{var[{value:i},{shopMetaInfo:n={}}]=e;return Object(o.c)(n)&&i&&null!==a?Promise.all([r(t),Object(s.c)(a)]).then(e=>{var[{templateIdList:t=[]},{templateList:a=[]}]=e;return[...t.map(e=>({templateId:e})),...a]}):r(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(s.d)({templates:e,onSuccess:a=>{var o,s=!1;for(var r in a)if("errMsg"!==r&&"reject"===a[r]){s=!0;break}s&&u&&u();var c,{acceptTemplateIdList:d=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var a in e)"errMsg"!==a&&"accept"===e[a]&&t.push(a)}catch(e){}return{acceptTemplateIdList:t}}(a);if(d&&d.length)return g&&(null==(c=n.logger)||c.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:m})),function(e){var{scene:t="",templateIdList:a=[]}=e;return n.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(a)}})}({scene:t,templateIdList:d}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?l&&l(d):Object(i.a)("授权失败")}).catch(()=>{Object(i.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:a,itemSettings:i}=t.subscriptionsSetting,o=e.every(e=>"reject"===(null==i?void 0:i[e.templateId]));!a||o?null==h||h():null==p||p()}).catch(()=>{null==p||p()}),g&&(null==(o=n.logger)||o.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:m}))},onFail:()=>{h&&h()},onShowTips:()=>{var e;c&&Object(i.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),g&&(null==(e=n.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:m})),d&&d()},onCloseTips:()=>{p&&p()}}):p&&p()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function l(e){var{scene:t=""}=e;return new Promise(e=>{n.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{n.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},eCH0:function(e,t,a){a.d(t,"a",function(){return i}),a.d(t,"c",function(){return s}),a.d(t,"b",function(){return n}),a.d(t,"d",function(){return r}),a.d(t,"e",function(){return d});var i={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},o=a("jA1y");function s(e){return Object(o.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function n(e){return Object(o.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function r(e){var t,a,i;void 0===e&&(e={});var s=null==(t=e.templates)||null==(a=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:a.filter(e=>null==e?void 0:e.templateId),n=s.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(n)||!n.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var r=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),c=getApp();null==(i=c.logger)||i.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:h}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:n,success:t=>{var a,i,r=n.some(e=>"accept"===t[e]);if(r){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var d,p=s.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(p.length)a=p,Object(o.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:a}}),null==(d=c.logger)||d.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(i=c.logger)||i.log({et:"click",ei:r?"accept_msg_subscribe":"reject_msg_subscribe",en:r?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:h}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var a,i="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?i="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(a=n,Object(o.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:a}})),e.noToast||wx.showToast({title:i,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{r&&clearTimeout(r),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var c=a("KDJo"),l=a("2xJD"),u=a("YehF"),h=getApp();function d(e){var t,{pageId:a,scene:i,subscribePage:s,subscribeType:n,authorizationType:d,windowType:p,options:m,supportRetail:g=!0,noToast:b=!0}=e,{next:w}=m||{},f=h.globalData.hasSubscribedByApp||0;f&&f>=3?w():Object(o.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(c.e)(e)&&!Object(l.c)(e),v=g&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||v){if(a||(t&&(a=3),v&&(a=5)),a&&i)return Object(o.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(o.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:a,scene:i,windowType:p,authorizationType:d}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,i)=>{var{onSuccess:c,onFail:l,onComplete:u,onShowTips:g,onCloseTips:w}=m;r({pageId:a,templates:e,noToast:b,onSuccess:e=>{var a,i;(c&&c(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(o.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:d}),null==(a=h.logger)||a.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:s,subscribe_type:n}}),t()):null==(i=h.logger)||i.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:s,subscribe_type:n}})},onFail:e=>{l&&l(),i(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;g&&g(),t=f+1,h.globalData.hasSubscribedByApp=t,(e=>{Object(o.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:p}),null==(e=h.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:s,subscribe_type:n}})},onCloseTips:()=>{w&&w()}})});w()});w()});w()}else w()})}},jQ93:function(e,t,a){var i=a("rmWm"),o=a.n(i).a,s=a("YIkY"),n=a.n(s).a;function r(e){return!0==(null!=(t=e)&&"object"==typeof t&&!1===Array.isArray(t))&&"[object Object]"===Object.prototype.toString.call(e);var t}var c=function(e){var t,a;return!1!==r(e)&&"function"==typeof(t=e.constructor)&&!1!==r(a=t.prototype)&&!1!==a.hasOwnProperty("isPrototypeOf")};t.a=function(e){var t,a=n(e);if("object"!==a&&"array"!==a)return o(e);for(var i=[],s=[{value:e,key:void 0,ctx:null}],r=function(){var e=s.shift(),{value:a,key:r,ctx:l}=e;i.forEach(e=>{if(e===a)throw new Error("Deep copy circular structure")});var{value:u,needCycle:h}=function(e){switch(n(e)){case"object":return c(e)?{value:new e.constructor,needCycle:!0}:{value:e,needCycle:!1};case"array":return{value:new e.constructor,needCycle:!0};default:return{value:o(e),needCycle:!1};}}(a);l?l[r]=u:t=u,h&&i.push(a),h&&Object.keys(a).forEach(e=>{s.push({value:a[e],key:e,ctx:u})})};s.length>0;)r();return t}}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/Main.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("sxD6",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{sxD6:function(i,t,e){e.r(t);var o=e("YeA1"),s=e("9ZMt"),r=e("YAk7"),d=Object.keys(r.g),c={data:()=>({orderNo:"",payResult:{},kdtId:0,isWxReceipt:!1}),computed:{paidPromotion(){return this.payResult.paidPromotion||{}},show(){var{promotionType:i}=this.paidPromotion;return-1!==d.indexOf(i)||this.isActivityQrCode},isActivityQrCode(){var{promotionType:i}=this.paidPromotion;return i===r.i.activitiesQrCode}},created(){Object(o.b)(this,["kdtId","orderNo","payResult","isWxReceipt"])},methods:{onClick(){var i;this.isWxReceipt?this.ctx.process.invoke("logger","click","click_zhifuyouli","支付有礼点击",{si:this.kdtId,kdt_id:this.kdtId}):null==(i=this.ctx.logger)||i.log({et:"click",ei:"click_zhifuyouli",en:"支付有礼点击",si:this.kdtId})},navigateTo(i){this.isWxReceipt?this.ctx.process.invoke("navigateTo",i):s.default.navigate({url:i})}},ud:!0};t.default=s.default.component(c)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-award-v2-block-local/rt/PaidPromotionBanner.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6E2c",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"6E2c":function(i,s,e){e.r(s);var t=e("9ZMt"),o=e("b4An"),n=e("YeA1"),d=e("Mp2s"),r=e("nlLt"),c={data:()=>({fissionCoupon:{},kdtId:0,isWxReceipt:!1}),mounted(){this.isWxReceipt?this.ctx.process.invoke("logger","view","show_liebianquan","裂变券曝光",{si:this.kdtId,kdt_id:this.kdtId}):this.ctx.logger.log({et:"view",ei:"show_liebianquan",en:"裂变券曝光",si:this.kdtId})},created(){Object(n.b)(this,["orderNo","kdtId","isWxReceipt"]),this.payResultUnWatch=this.ctx.watch("payResult",i=>{var s;this.isWxReceipt?this.fissionCoupon=Object(d.a)(i,"shopPayResult.shopCoupons[0].orderCoupons[0]",{}):this.fissionCoupon=Object(d.a)(i,"shopCoupons[0].orderCoupons[0]",{}),this.fissionCouponReceiveOrderNo=null!=(s=null==i?void 0:i.fissionCouponReceiveOrderNo)?s:""}),this.ctx.process.define("getFissionShare",()=>Object(r.a)(this.fissionCoupon,this.fissionCouponReceiveOrderNo))},destroyed(){var i;null==(i=this.payResultUnWatch)||i.call(this)},methods:{clickFissionCoupon(){setTimeout(()=>{var i,s,e="/packages/ump/fission/index?order_no="+((null==(i=this.fissionCoupon)?void 0:i.orderNo)||this.orderNo);t.default.navigate({url:e});var n=Object(d.a)(window,"_global.url",{}),r=Object(o.a)(n.wap+"/ump/fission/list?isshare=1&kdt_id="+this.kdtId+"&order_no="+((null==(s=this.fissionCoupon)?void 0:s.orderNo)||this.orderNo),"",this.kdtId);this.isWxReceipt?this.ctx.process.invoke("navigateTo",r):t.default.navigate({url:r})},1e3),this.isWxReceipt?this.ctx.process.invoke("logger","click","click_liebianquan","裂变券点击",{si:this.kdtId,kdt_id:this.kdtId}):this.ctx.logger.log({et:"click",ei:"click_liebianquan",en:"裂变券点击",si:this.kdtId})}},ud:!0};s.default=t.default.component(c)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/FissionCouponUmp.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2Usi",Object.assign({},require("~/v.js").modules,{"2Usi":function(e,t,i){i.r(t);var r=i("9ZMt"),p=i("YeA1"),c={props:{weappImg:{type:String},webImg:{type:String},activityUrl:{type:String,default:""}},data:()=>({isWxReceipt:!1}),computed:{img:()=>(void 0).weappImg},created(){Object(p.b)(this,["isWxReceipt"])},methods:{clickInSourcingCoupon(){}},ud:!0};t.default=r.default.component(c)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-coupon-block-local/rt/InSourcingCouponUmp.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mojY",Object.assign({},require("~/v.js").modules,{mojY:function(e,t,o){o.r(t);var r=o("q29p"),i=o.n(r),n={name:"Coupon",props:{isReceived:{type:Boolean,default:!1},themeColors:Object,info:{type:Object,default:()=>({startAt:"0",endAt:"0",valuesDesc:"",unitDesc:"",thresholdCopywriting:"",receiveStatus:0,expireDate:0,validStartTime:0})}},data:()=>({timeData:{},downTime:0}),computed:{downTimeStr(){var e,t,o,r,{days:n,hours:a,minutes:m,seconds:s}=this.timeData;if(n>1)return i()((null==(e=this.info)?void 0:e.validStartTime)||(null==(t=this.info)?void 0:t.startAt),"YYYY.MM.DD")+"-"+i()((null==(o=this.info)?void 0:o.expireDate)||(null==(r=this.info)?void 0:r.endAt),"YYYY.MM.DD");var u=[n+"天",this.timeFormat(a)+":"+this.timeFormat(m)+":"+this.timeFormat(s)];return 0===n&&u.shift(),"距到期仅剩"+u.join("")},themeBackground5Style(){return"background: "+(this.themeColors["ump-coupon-bg"]||"#F2F2FF")+";"},themeBackground10Style(){return"background: "+(this.themeColors["ump-coupon-bg"]||"#F2F2FF")+";"},themeBorder10Style(){return"border-color: "+(this.themeColors["ump-border"]||"#C9C9FF")+";"},themeBorder50Style(){return"border-color: "+(this.themeColors["ump-border"]||"#C9C9FF")+";"},themeColorStyle(){return"color: "+(this.themeColors["ump-icon"]||"#323233")+";"},themeColor50Style(){return"color: "+(this.themeColors["ump-icon"]||"#323233")+";"}},watch:{info:{immediate:!0,handler(e){var t;this.downTime=(null!=(t=e.expireDate)?t:Date.now())-Date.now()}}},methods:{timeFormat:e=>e<10?"0"+e:e,onChange(e){this.timeData=e}},ud:!0},a=o("9ZMt");t.default=a.default.component(n)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Coupon.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hwhI",Object.assign({},require("~/v.js").modules,{hwhI:function(t,e,i){i.r(e);var r={name:"font-calculate",props:{maxWidth:{type:Number,default:80},minFontSize:{type:Number,default:14},curFontSize:{type:Number,default:24}},mounted(){this.calculate()},methods:{calculate(){var{wrapper:t}=this.$refs||{};if(t){t.style.fontSize=this.curFontSize+"px";for(var e=t.offsetWidth,i=this.curFontSize;e>this.maxWidth;){if(i<=this.minFontSize)return;i--,t.style.fontSize=i+"px",e=t.offsetWidth}}}},ud:!0},u=i("9ZMt");e.default=u.default.component(r)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/FontCalculate.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RtBL",Object.assign({},require("~/v.js").modules,{RtBL:function(e,r,t){t.r(r);var i=t("jmjq"),l=t.n(i),u={name:"fission-price",props:{price:{type:String||Number,default:""},isBigText:Boolean,themeColors:{type:Object,default:()=>({})}},computed:{integer(){var e,r;return null!=(e=null==(r=(+l()(this.price,!0,!1)+"").split("."))?void 0:r[0])?e:""},decimal(){var e,r;return null!=(e=null==(r=(+l()(this.price,!0,!1)+"").split("."))?void 0:r[1])?e:""},themeColorStyle(){return"color: "+this.themeColors["ump-price"]}},ud:!0},o=t("9ZMt");r.default=o.default.component(u)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/Price.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CsqJ",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{CsqJ:function(e,o,s){s.r(o);var t=s("jmjq"),i=s.n(t),d=s("eUvf"),r=s("YeA1"),a={name:"can-use-goods",props:{type:{type:Number,default:0},goods:{type:Array,default:()=>[]},loggerSpm:{type:String,default:""},themeColors:{type:Object,default:()=>({})}},data:()=>({loading:!1,memorizedGoodsIds:new Set}),computed:{itemClass(){var e=this.goodsList.length;return e>2?"goods-item-multi":["goods-item-single","goods-item-double"][e-1]||""},goodsList(){var e=this.goods;return this.appendGoodsListBlock(e)},swpieList(){var e=Object(d.a)(this.goodsList,3);return setTimeout(()=>{var e;null==(e=this.$refs["van-swiper-ref"])||e.resize()},2e3),e}},created(){},methods:{priceHelper:e=>+i()(e,!0,!1)+"",onSwipeChange(e){var o=this.swpieList[e];for(var s of o){var t,i=s.id;if(i&&!this.memorizedGoodsIds.has(i))this.memorizedGoodsIds.add(i),this.ctx.logger.log({et:"view",ei:"view_goods_recommend",en:"推荐商品曝光",pt:"paySuccess",params:{component:"rcmd_coupon_pop",goods_id:i,alg:null!=(t=null==s?void 0:s.algId)?t:"",item_type:"goods",item_id:i||"",recommend_name:"优惠券商品推荐",banner_id:Object(d.b)(this.loggerSpm,e)}})}},goodsClick(e,o){if(e.alias){var s=Object(d.b)(this.loggerSpm,o),t=(null==e?void 0:e.algId)||"";this.ctx.logger.log({et:"click",ei:"click_goods_recommend",en:"推荐商品点击",pt:"paySuccess",params:{component:"rcmd_coupon_pop",goods_id:e.id,alg:t,item_type:"goods",item_id:e.id||"",recommend_name:"优惠券商品推荐",banner_id:s}});var{alias:i}=e;Object(r.a)().dmc.navigate("GoodsDetail",{alias:i})}},appendGoodsListBlock(e){var o=e.length;if(o<3||o%3==0)return e;for(var s=3-o%3,t=0;t<s;t++)e.push({});return e}},ud:!0},n=s("9ZMt");o.default=n.default.component(a)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/CanUseGoods.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pvyC",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{pvyC:function(e,o,t){t.r(o);var n=t("Fcif"),i=t("AGZf"),c=t("YeA1"),r=t("9ZMt"),u=t("QNtA"),a=t.n(u),s=t("jmjq"),l=t.n(s),d=t("eUvf"),p=t("jvKq"),h=t("EfyL"),m={name:"auto-send-coupon-popup",data(){var e,o;return{isReceived:!1,visible:!1,newAwardInfo:{},loading:!1,couponTakenId:0,curCouponValue:"",kdtId:0,downTime:0,validStartTime:0,themeColors:{},orderNo:"",loggerSpm:null==this||null==(e=this.ctx)||null==(o=e.logger)?void 0:o.getPageSpm()}},computed:{recommendCoupon(){var e,o,t,{recommendItemDTOList:i=[],startAt:c,activityTypeGroup:r,endAt:u,valuesDesc:a,unitDesc:s,preDesc:l,thresholdCopywriting:d,validTimeCopywriting:p,id:h,receiveStatus:m,expireDate:v,alg:g,couponId:C}=null!=(e=null==(o=this.newAwardInfo)?void 0:o.recommendCoupon)?e:{};return{couponInfo:Object(n.a)({startAt:c,endAt:u,preDesc:l,valuesDesc:a,unitDesc:s,thresholdCopywriting:d,validTimeCopywriting:p,activityTypeGroup:r,id:h,receiveStatus:m,expireDate:this.downTime||v,validStartTime:this.validStartTime,alg:g,couponId:C},this.curCouponText),recommendItems:(null!=(t=null==i?void 0:i.recommendItemDTOList)?t:[]).map(e=>(e.algId=i.algId,e))}},curAuthScene(){var e,o;return Object(d.c)(null==(e=this.recommendCoupon)||null==(o=e.couponInfo)?void 0:o.activityTypeGroup)?"get_coupon":"get_discount_code"},curCouponText(){return""===this.curCouponValue?{}:{preDesc:"",unitDesc:"",valuesDesc:this.curCouponValue}},couponBg(){return"background: linear-gradient(to bottom, "+this.themeColors["ump-start-bg"]+", "+this.themeColors["ump-end-bg"]+")"}},watch:{newAwardInfo:{immediate:!0,handler(e){var{recommendCoupon:o}=e;o&&(this.isReceived=o.receiveStatus===h.c.RECEIVED,this.couponTakenId=o.couponId)}}},mounted(){},created(){Object(c.b)(this,["kdtId"]),this.ctx.event.listen("openAutoSendCouponPopup",this.handleShow),this.unwatchNewAwardInfo=this.ctx.watch("newAwardInfo",e=>{this.newAwardInfo=e}),this.unwatchThemeColors=this.ctx.watch("themeColors",e=>{this.themeColors=e}),this.orderNoUnWatch=this.ctx.watch("orderNo",e=>{this.orderNo=e})},destroyed(){this.ctx.event.remove("openAutoSendCouponPopup"),this.unwatchNewAwardInfo&&this.unwatchNewAwardInfo(),this.unwatchThemeColors&&this.unwatchThemeColors(),this.orderNoUnWatch&&this.orderNoUnWatch()},methods:{autoSendCoupon(){i.a.loading(),Object(p.b)().then(e=>{var o,t;e.every(e=>e.scene!==this.curAuthScene)?this.takenCoupon():null==(o=(t=this.ctx.lambdas).getUserInfo)||o.call(t).then(e=>{e.mobile&&e.nickname&&this.takenCoupon()})}).catch(()=>null).finally(()=>{i.a.clear(),this.visible=!0})},handleShow(){var e,o,t,n;this.isReceived?this.visible=!0:this.autoSendCoupon(),this.ctx.logger.log({et:"view",ei:"view_rcmd_coupon_pop",en:"自动推券弹窗曝光",params:{component:"rcmd_coupon_pop",orderNo:this.orderNo,item_type:"coupon",item_id:(null==(e=this.recommendCoupon)||null==(o=e.couponInfo)?void 0:o.couponId)||"",recommend_name:"优惠券推荐",banner_id:Object(d.b)(this.loggerSpm),alg:(null==(t=this.recommendCoupon)||null==(n=t.couponInfo)?void 0:n.alg)||""}})},handleClose(){this.visible=!1,this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!0}),this.ctx.logger.log({et:"click",ei:"click_close_pop",en:"关闭弹窗按钮点击",params:{component:"rcmd_coupon_pop",orderNo:this.orderNo}})},clickNowUse(){var e,o,t,n,c,u;Object(p.a)({couponId:this.couponTakenId,groupType:2===(null==(e=this.recommendCoupon)||null==(o=e.couponInfo)?void 0:o.activityTypeGroup)?"code":"card"}).then(e=>{var{h5Url:o,weappUrl:t,isSwitchTab:n}=e,i="web"===r.default.getEnv()?o:t;if(n)return this.ctx.dmc.switchTab(i);this.ctx.dmc.navigate(i)}).catch(()=>Object(i.a)("跳转异常，请稍后重试")),this.ctx.logger.log({et:"click",ei:"click_use",en:"立即使用按钮点击",params:{component:"rcmd_coupon_pop",orderNo:this.orderNo,item_type:"coupon",item_id:(null==(t=this.recommendCoupon)||null==(n=t.couponInfo)?void 0:n.couponId)||"",recommend_name:"优惠券推荐",banner_id:Object(d.b)(this.loggerSpm),alg:(null==(c=this.recommendCoupon)||null==(u=c.couponInfo)?void 0:u.alg)||""}})},handleLogin(){this.takenCoupon()},takenCoupon(){var e,o,t,n;this.loading=!0,Object(p.c)({activityId:this.recommendCoupon.couponInfo.id}).then(e=>{var o,t,n=h.b[e.status];if(n)throw new Error(n);e.status===h.a.HAS_FETCHED&&Object(i.a)("你已经领取过了"),this.isReceived=!0,this.couponTakenId=e.voucherIdentity.couponId,(null==(o=this.recommendCoupon.couponInfo)||null==(t=o.preDesc)?void 0:t.length)>0&&(this.curCouponValue=+l()(e.value,!0,!1)),this.downTime=a()(e.validEndTime).getTime(),this.validStartTime=a()(e.validStartTime).getTime()}).catch(e=>{Object(i.a)(e.msg||e.message||"领取失败")}).finally(()=>{this.loading=!1}),this.ctx.logger.log({et:"click",ei:"click_receive",en:"立即领取按钮点击",params:{component:"rcmd_coupon_pop",orderNo:this.orderNo,item_type:"coupon",item_id:(null==(e=this.recommendCoupon)||null==(o=e.couponInfo)?void 0:o.couponId)||"",recommend_name:"优惠券推荐",banner_id:Object(d.b)(this.loggerSpm),alg:(null==(t=this.recommendCoupon)||null==(n=t.couponInfo)?void 0:n.alg)||""}})}}};o.default=r.default.component(m)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-success-auto-send-coupon-dialog-local/rt/PaidSuccessAutoSendCouponDialog.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("omf8",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,{omf8:function(t,e,u){u.r(e);var r=u("1yfI"),n={name:"fission-perferential",props:{prefix:{type:String,default:""},amount:{type:String,default:""},unit:{type:String,default:""},quantity:{type:Number,default:0}},data:()=>({CouponType:r.a}),computed:{curAmount(){return isNaN(+this.amount)?this.amount:+this.amount},isShowOnlyText(){return"string"==typeof this.curAmount}},ud:!0},i=u("9ZMt");e.default=i.default.component(n)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/FissionPreferential.js");
 		__wxRoute = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.js';	define("packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gr5f",Object.assign({},require("~/v.js").modules,{gr5f:function(e,o,i){i.r(o);var t=i("zMoS"),r=i("9ZMt"),s={name:"fission-coupon-popup",data:()=>({visible:!1,orderNo:"",newAwardInfo:{}}),computed:{activityInfo(){var e,o,{valueDesc:i=0,unitDesc:t="",quantity:r=0,preDesc:s="",orderNo:n=""}=null!=(e=null==(o=this.newAwardInfo)?void 0:o.fissionCoupon)?e:{};return{valueDesc:i,unitDesc:t,preDesc:s,quantity:r,orderNo:n}}},created(){this.ctx.event.listen("openFissionPopup",this.handleShow),this.unwatchNewAwardInfo=this.ctx.watch("newAwardInfo",e=>{this.newAwardInfo=e}),this.orderNoUnWatch=this.ctx.watch("orderNo",e=>{this.orderNo=e}),this.ctx.process.define("getFissionShare",()=>{var{orderNo:e,newAwardInfo:o}=this.ctx.data,{orderNo:i,shareLinkImgUrl:t,customShareDesc:r,fissionId:s}=(null==o?void 0:o.fissionCoupon)||{};return{imageUrl:t||"https://img01.yzcdn.cn/public_files/a1f754e856b5d7ffdad8cc96dd98b9c0.jpg",title:""+(r||"送你一个优惠券大礼包"),path:"/packages/ump/fission/index?order_no="+(i||e)+"&fissionId="+s}})},destroyed(){this.ctx.event.remove("openFissionPopup"),this.unwatchNewAwardInfo&&this.unwatchNewAwardInfo(),this.orderNoUnWatch&&this.orderNoUnWatch()},methods:{selfShareClick(e){var o=Object(t.a)(e,"target.dataset.detail","");this.$emit("share",o),setTimeout(()=>{var e,o;o="/packages/ump/fission/index?order_no="+((null==(e=this.activityInfo)?void 0:e.orderNo)||this.orderNo),r.default.navigate({url:o})},1e3),this.ctx.logger.log({et:"click",ei:"click_divide_coupon_pop",en:"裂变优惠券弹窗点击",params:{component:"divide_coupon_pop",orderNo:this.orderNo}})},handleShow(){this.visible=!0,this.ctx.logger.log({et:"view",ei:"view_divide_coupon_pop",en:"裂变优惠券弹窗曝光",params:{component:"divide_coupon_pop",orderNo:this.orderNo}})},handleClose(){this.visible=!1,this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!0})}},ud:!0};o.default=r.default.component(s)}})); 
 			}); 	require("packages/paid/rt/ext-tee-wsc-ump-paid-success-fission-coupon-dialog-local/rt/PaidSuccessFissionCouponDialog.js");
 		__wxRoute = 'packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js';	define("packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7ERU",Object.assign({},require("~/v.js").modules,{"7ERU":function(e,t,r){r.r(t);var u={props:{noAutoAuth:{type:Boolean,default:!1},zIndex:{type:Number,default:10001}},ud:!0},o=r("9ZMt");t.default=o.default.component(u)}})); 
 			}); 	require("packages/paid/rt/ppt-protocol-local/widgets/rt/InjectProtocol.js");
 		__wxRoute = 'packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.js';	define("packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gIfw",Object.assign({},require("~/v.js").modules,{gIfw:function(t,u,e){e.r(u);var n=e("9ZMt"),a={props:{},data:()=>({groupbuyBuyAgainPath:""}),created(){this.ctx.event.listen("setBuyAgainPath",t=>{this.groupbuyBuyAgainPath=t}),this.ctx.event.listen("handleGroupBuyingBuyAgain",()=>{this.onGroupbuyContinue()})},methods:{onGroupbuyContinue(){n.default.navigate({url:this.groupbuyBuyAgainPath})}},ud:!0};u.default=n.default.component(a)}})); 
 			}); 	require("packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyContinueButton.js");
 		__wxRoute = 'packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.js';	define("packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("D0Wh",Object.assign({},require("~/v.js").modules,{D0Wh:function(e,r,t){t.r(r);var o={props:{},data:()=>({}),methods:{onOpen(){this.ctx.event.emit("openGroupbuyShareDialog")}},ud:!0},u=t("9ZMt");r.default=u.default.component(o)}})); 
 			}); 	require("packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareButton.js");
 		__wxRoute = 'packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.js';	define("packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Rg+h",Object.assign({},require("~/v.js").modules,{"Rg+h":function(e,t,a){a.r(t);var r=a("Fcif"),s=a("zMoS"),i=a("KEq0"),o=a.n(i),u=a("US/N"),h=1,l=2,d=3,c=4,m={1:"人",2:"元",3:"笔订单",4:"件商品"};function n(e,t){return void 0===t&&(t=!0),e=parseFloat(e,10),t&&(e/=100),e=e.toFixed(2)}var g={data:()=>({items:[],activity:{lowestCustomerNum:0,lowestOrderNum:0,lowestOrderPay:0,lowestSalesNum:0,customerNum:0,orderNum:0,orderPay:0,salesNum:0},savedMoney:0,showGoalNum:0,visible:!1,orderNo:"",headerName:"",goodsNum:0,unit:"",formatNum:0,formatSavedMoney:0,customerNickname:"",customerAvatar:"",hasError:!1,loading:!1,countdown:0,isWeb:!1,showShared:!1,shareData:{title:"",path:"",imageUrl:"https://img01.yzcdn.cn/upload_files/2020/09/29/FouW4WjRy9UVm1p-m6VG_d3kCWtW.png"}}),created(){this.ctx.event.listen("openGroupbuyShareDialog",()=>{this.open(),this.queryShare()}),this.unWatchOrderNo=this.ctx.watch("orderNo",e=>{this.orderNo=e})},destroyed(){this.ctx.event.remove("openGroupbuyShareDialog"),this.unWatchOrderNo&&this.unWatchOrderNo()},methods:{toggleDialog(e){e&&!this.items.length&&(this.queryShare(),this.ctx.logger.log({et:"click",ei:"groupbuy_share",en:"分享一下",pt:"paySuccess",params:{share_uid:this.ctx.data.buyerId}}))},queryShare(){this.loading||this.items.length||(this.loading=!0,this.hasError=!1,Object(u.default)({path:"/wscindustry/groupbuying/poster/getOrderShare.json",data:{orderNo:this.orderNo},method:"GET"}).then(e=>{var{joinActivityShareBO:t,headerName:a,customerNickname:i,customerMobile:o,customerAvatar:u,items:h,headerBuyerId:l,activityId:d}=e,{customerNum:c,orderNum:m,orderPay:g,salesNum:p,lowestCustomerNum:N,lowestOrderNum:y,lowestOrderPay:v,lowestSalesNum:S}=t,b=Object(r.a)({},t,{customerNum:this.getDefaultVal(c,N),orderNum:this.getDefaultVal(m,y),orderPay:this.getDefaultVal(g,v),salesNum:this.getDefaultVal(p,S)}),w=Object(s.a)(t,"activityAlias"),O=h.map(e=>({title:e.title,num:e.num,markPrice:e.markPrice,price:e.price,salesPrice:n(e.price,!0),imgUrl:Object(s.a)(e,"picture[0].url")}));this.headerName=a,this.customerAvatar=!u||/\/upload_files\/avatar.png/.test(u)?"https://img01.yzcdn.cn/upload_files/2020/10/21/FrY8c3csodafnBSzhvk9TozB7NIA.png":u,this.customerNickname=i||o,this.countdown=Math.max(Object(s.a)(t,"activityEndTime")-new Date().getTime(),0),this.items=O,this.loading=!1,this.calSalesGoal(b,h,a,l,d,w),this.getSharePic(O),this.ctx.event.emit("setBuyAgainPath","/packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+l+"&alias="+w+"&activityId="+d)}).catch(e=>{this.hasError=!0,this.loading=!1}))},getDefaultVal:(e,t)=>void 0===e?t:e,calSalesGoal(e,t,a,s,i,o){var u=this.calType(e),h=this.calGoalNum(e,u),l=this.calFormatNum(u,h),d=this.calGoodsNum(t),c=this.calSavedMoney(t),g=n(c,!1),p=this.ctx.data.buyerId,N=Object(r.a)({},this.shareData,{title:"我在团长【"+a+"】处团购了"+d+"件商品，"+(c?"省了"+g+"元，":"")+"快来参团吧",path:"/packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+s+"&alias="+o+"&activityId="+i+"&shareUid="+p});this.type=u,this.goalNum=h,this.showGoalNum=u&&h,this.unit=m[u],this.formatNum=l,this.goodsNum=d,this.savedMoney=c,this.formatSavedMoney=g,this.shareData=N},calType(e){var{lowestCustomerNum:t,lowestOrderNum:a,lowestOrderPay:r,lowestSalesNum:s}=e;return[t,r,a,s].findIndex(e=>e)+1},calGoalNum(e,t){var{lowestCustomerNum:a,lowestOrderNum:r,lowestOrderPay:s,lowestSalesNum:i,customerNum:o,orderNum:u,orderPay:m,salesNum:n}=e;switch(t){case h:return Math.max(a-o,0);case l:return Math.max(s-m,0);case d:return Math.max(r-u,0);case c:return Math.max(i-n,0);default:return 0;}},calFormatNum:(e,t)=>e===l?n(t,!0):t,calGoodsNum:e=>e.reduce((e,t)=>{var{num:a}=t;return e+a},0),calSavedMoney:e=>e.reduce((e,t)=>{var{num:a,price:r,markPrice:s}=t;return(s?+s-r/100:0)*a+e},0),open(){this.visible=!0,this.toggleDialog(!0)},close(){this.visible=!1,this.toggleDialog(!1),this.ctx.event.emit("closeAutoOpenPopup")},updateShareData(e){this.shareData=e,this.ctx.data.groupbuyShareData=e},getSharePic(e){var t=e;e.length>3&&(t=e.slice(0,3)),Object(u.default)({method:"POST",path:"/wscindustry/groupbuying/poster/shareCard.json",data:{items:t.map(e=>({price:"￥"+e.salesPrice,imgUrl:o()(e.imgUrl,"!180x0.jpg")})),title:"立即参团",goodsNum:t.length}}).then(e=>{var t=Object(r.a)({},this.shareData,{imageUrl:e});this.updateShareData(t)}).catch(()=>{})},openSharedPop(){this.showShared=!0,this.close()},closeSharedPop(){this.showShared=!1}},ud:!0},p=a("9ZMt");t.default=p.default.component(g)}})); 
 			}); 	require("packages/paid/rt/retail-tee-group-groupbuy-share-dialog-local/rt/GroupbuyShareDialog.js");
 		__wxRoute = 'packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.js';	define("packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Z8LA",Object.assign({},require("~/v.js").modules,{Z8LA:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("US/N");var r=t=>new Promise((e,a)=>{var i=5,r=()=>{setTimeout(()=>{var h;(h={key:t},Object(s.default)({path:"/wscump/communitybuy/poster/getByKey.json",data:h,type:"GET",withCredentials:!0})).then(t=>{if(t.img)e(t);else{if(!(i>0&&"pending"===t.type))throw new Error("海报生成失败，请重试");i--,r()}}).catch(t=>{a(t)})},1e3)};r()}),h={data:()=>({visible:!1,orderNo:"",solitaireData:{},showBuyItems:[],showData:{shareImg:"https://img01.yzcdn.cn/upload_files/2020/04/26/Flhx0PkQwvyd4HQGINelGVdl3Qo3.png",activityName:"",activityAlias:"",sls:""},showShared:!1,isWeb:!1}),computed:{showTotalItems(){var t;return(null==(t=this.solitaireData.buyItems)?void 0:t.length)>3}},created(){this.ctx.data.solitaireShareData={},this.ctx.event.listen("openSolitaireDialog",()=>{this.open(),this.getOrderShare()}),this.unWatchOrderNo=this.ctx.watch("orderNo",t=>{this.orderNo=t})},destroyed(){this.unWatchOrderNo&&this.unWatchOrderNo()},methods:{getOrderShare(){Object(s.default)({method:"GET",path:"/wscindustry/solitaire/getOrderShare.json",query:{orderNo:this.orderNo}}).then(t=>{if(t){this.solitaireData=t,this.showBuyItems=t.buyItems.slice(0,3);var e=Object(i.a)({},this.ctx.data.solitaireShareData,{activityName:t.activityName,activityAlias:t.activityAlias,shareImg:"https://img01.yzcdn.cn/upload_files/2020/04/26/Flhx0PkQwvyd4HQGINelGVdl3Qo3.png"});this.updateShareData(e),this.getUserSl()}}).catch(t=>{}),this.ctx.logger&&this.ctx.logger.log({et:"view",ei:"solitaire_dialog_show",en:"接龙成功卡片曝光"})},getUserSl(){Object(s.default)({method:"GET",path:"/wscindustry/solitaire/getAccountSl.json"}).then(t=>{if(t){var e={};e=null==t.sls?Object(i.a)({},this.ctx.data.solitaireShareData,{sls:""}):Object(i.a)({},this.ctx.data.solitaireShareData,{sls:t.sls}),this.updateShareData(e),this.getSharePic()}}).catch(()=>{})},open(){this.visible=!0,this.ctx.data.showSolitaire=!0},close(){this.visible=!1,this.ctx.data.showSolitaire=!1,this.ctx.event.emit("closeAutoOpenPopup")},updateShareData(t){this.ctx.data.solitaireShareData=Object(i.a)({},t,{path:"/pages/common/webview-page/index?src="+encodeURIComponent("https://h5.youzan.com/wscindustry/solitaire/buy?alias="+t.activityAlias)})},getSharePic(){var t=this.showBuyItems;this.showBuyItems.length>2&&(t=this.showBuyItems.slice(0,1)),Object(s.default)({method:"POST",path:"/wscindustry/solitaire/poster/getSolitaireWeappShareImg.json",data:{userAvatar:this.solitaireData.buyerAvatar,userName:this.solitaireData.buyerName,activityNum:this.solitaireData.sortNo,userBuyNums:this.solitaireData.buyItems.length,showBuyItems:t},contentType:"application/json"}).then(t=>{if(t.redisKey)return r(t.redisKey);return Promise.reject("海报生成失败，请重试")}).then(t=>{var e={};void 0!==t.img&&(e=Object(i.a)({},this.ctx.data.solitaireShareData,{shareImg:t.img})),this.updateShareData(e)}).catch(()=>{})},handleShare(){this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"solitaire_dialog_show_click",en:"接龙成功卡片点击分享"})},openSharedPop(){this.showShared=!0,this.close()},closeSharedPop(){this.showShared=!1}},ud:!0},o=a("9ZMt");e.default=o.default.component(h)}})); 
 			}); 	require("packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireDialog.js");
 		__wxRoute = 'packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.js';	define("packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("o016",Object.assign({},require("~/v.js").modules,{o016:function(e,t,r){r.r(t);var o={props:{},data:()=>({}),methods:{onOpen(){this.ctx.event.emit("openSolitaireDialog")}},ud:!0},i=r("9ZMt");t.default=i.default.component(o)}})); 
 			}); 	require("packages/paid/rt/retail-tee-solitaire-solitaire-dialog-local/rt/SolitaireShareButton.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.js';	define("packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EuFv",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{EuFv:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("9ZMt"),s=a("a1Mm"),r=a("taYb"),h=a("Ux6k"),d=a("MLLI"),l=o.default.getApp(),n={data:()=>({showAdPop:!1,adImage:"",adLinkType:"",adId:0,showAdPop:!1,imageStyle:{},closeIconStyle:{},adResource:{},isImLink:!1,im:{sourceParam:"",businessId:""}}),computed:{getHotAreaData(){var{screenWidth:e=300}=Object(d.b)(),t=Math.floor(e/750*600),a=this.adResource,i=t/a.image_width;a.hot_areas=a.hot_areas||[];for(var o=a.hot_areas,s=0;s<o.length;s++)o[s].top=Math.floor(Number(o[s].start_y)*i)+40,o[s].left=Math.floor(Number(o[s].start_x)*i),o[s].width=Math.floor((Number(o[s].end_x)-Number(o[s].start_x))*i),o[s].height=Math.floor((Number(o[s].end_y)-Number(o[s].start_y))*i);return a}},created(){this.ctx.event.listen("showShopAdDialog",e=>{e&&this.getCurrentUserShopAd(e)}),this.ctx.event.listen("hideShopAdDialog",()=>{this.showAdPop=!1})},destroyed(){this.ctx.event.remove("showShopAdDialog"),this.ctx.event.remove("hideShopAdDialog")},methods:{onContactBack(e){e&&e.path&&this.ctx.dmc.navigate(args.add(e.path,e.query))},batchSetData(e){Object.entries(e).forEach(e=>{var[t,a]=e;this[t]=a})},getCurrentUserShopAd(e){Object(h.b)(e).then(e=>{var t,a=e&&e.id;if(!a)return this.ctx.event.emit("hideShopAdDialog"),this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!1}),this.showAdPop=!1;var i=JSON.parse(e.resource),r="width: "+o.default.style.useTvw(800)+"; height: "+o.default.style.useTvw(i.image_height/i.image_width*800),h="chat"===i.weapp_link_type;this.batchSetData({adImage:Object(s.a)(i.image_url),adLinkType:i.weapp_link_type||i.link_type,adId:a,showAdPop:!0,imageStyle:r,adResource:i,isImLink:h});var d=null==i||null==(t=i.hot_areas)?void 0:t.some(e=>"chat"===e.link_type);(h||d)&&l.getDefaultImData().then(e=>{this.batchSetData({im:e})}),this.ctx.logger&&this.ctx.logger.log({et:"view",ei:"Ad_view",en:"图片广告曝光次数",si:l.getKdtId(),params:{ad_id:this.data.adId}})}).catch(e=>{this.ctx.event.emit("hideShopAdDialog"),this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!1}),this.showAdPop=!1})},closeAdPop(){var{adId:e}=this.data;this.batchSetData({showAdPop:!1}),this.ctx.event.emit("hideShopAdDialog"),this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!0}),Object(h.a)(e).then(e=>{if(!e)throw new Error("关闭广告弹窗失败")}).catch(e=>{throw new Error("关闭广告弹窗失败, "+e)})},handleClickAdPop(e){var{adLinkType:t,adResource:a}=this.data;this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:l.getKdtId(),params:{ad_id:this.data.adId}}),null!=e&&e.link_type&&(t=e.link_type,a=e);var{extra_data:o}=a;if(this.closeAdPop(),"weapplink"===t&&"2"===o.link_type){var{other_weapp_appid:s="",other_weapp_link:h="",use_short_link:d=0,short_link:n=""}=o;return 1==+d?void wx.navigateToMiniProgram({shortLink:n}):wx.navigateToMiniProgram({appId:s,path:h,fail(e){Toast(e.errMsg||"打开其他小程序失败")}})}var p=Object(i.a)({},Object(i.a)({},r.a.toCamelCase(a),{extraData:r.a.toCamelCase(o)}),{type:t});"weapplink"===p.type&&"link"===p.linkType&&(p.linkType=p.type),this.ctx.process.invoke("jumpToLink",p)}},ud:!0};t.default=o.default.component(n)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-dc-shop-ad-local/rt/ShopAdDialog.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.js';	define("packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FRIt",Object.assign({},require("~/v.js").modules,{FRIt:function(t,e,r){r.r(e);var l=r("KEq0"),s=r.n(l),o={props:{normalTextList:{default:()=>[],type:Array},boldTextList:{default:()=>[],type:Array},themeColors:{type:Object,default:()=>({})}},data:()=>({imgSrc:s()("https://img01.yzcdn.cn/upload_files/2021/11/15/Fj-GsTjU8DZHMogRzHyJWK7wlAbd.png","small")}),computed:{btnTextStyle(){return"color: "+(this.themeColors["ump-main-text"]||"#fff")}},methods:{click(){this.$emit("click")}},ud:!0},a=r("9ZMt");e.default=a.default.component(o)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/block/index.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.js';	define("packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KHEC",Object.assign({},require("~/v.js").modules,{KHEC:function(e,t,r){r.r(t);var o={props:{normalTextList:{default:()=>[],type:Array},boldTextList:{default:()=>[],type:Array},themeColor:String},computed:{themeBackgroundStyle(){return"background-color: "+(this.themeColor||"#ee0d27")},themeColorStyle(){return"color: "+(this.themeColor||"#ee0d27")}},methods:{click(){this.$emit("click")}},ud:!0},l=r("9ZMt");t.default=l.default.component(o)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/components/line/index.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.js';	define("packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0yeo",Object.assign({},require("~/v.js").modules,{"0yeo":function(t,e,a){a.r(e);var s=a("US/N"),o=a("YeA1"),i={props:{type:{default:"line-style",type:String},navigateTo:Function},data:()=>({orderNo:"",content:"",kdtId:"",normalTextList:[],boldTextList:[],themeColors:{},isWxReceipt:!1}),created(){var t;t=["orderNo","kdtId","themeColors"],Object(o.c)(this,t,{callback:t=>{var{orderNo:e}=t;this.getData(e)}})},methods:{getData(t){Object(s.default)({path:"/wscsalesman/tutorial/auto-join/afterPayAutoJoin.json",method:"POST",headers:{"content-type":"application/json"},data:{orderNo:t,kdtId:this.kdtId}}).then(t=>{var{content:e,autoSettle:a,allowSellerBuy:s,commissionRate:o}=t;e&&(a&&o?s?(this.normalTextList=["恭喜获得自购省","，分享赚"],this.boldTextList=[o,o+"权益"]):(this.normalTextList=["恭喜获得分享给好友下单赚"],this.boldTextList=[o+"权益"]):(this.normalTextList=["恭喜获得分享给好友下单赚"],this.boldTextList=["佣金权益"]),this.content=e,this.$emit("show-salesman"))})},goPage(){var t;t="/packages/salesman/salesman-center/index?kdtId="+this.kdtId,this.navigateTo(t,"salesman")}},ud:!0},n=a("9ZMt");e.default=n.default.component(i)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-salesman-salesman-pay-result-block-local/rt/SalesmanPayResultInfo.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.js';	define("packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZrQi",Object.assign({},require("~/v.js").modules,{ZrQi:function(e,t,r){r.r(t);var o={props:{border:{type:Boolean,default:!0}},data:()=>({themeColors:{}}),created(){this.ctx.watch("themeColors",e=>this.themeColors=e)},methods:{onOpen(){this.ctx.event.emit("openGroupbuySelfFetchDialog")}},ud:!0},s=r("9ZMt");t.default=s.default.component(o)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchButton.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.js';	define("packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("e5kN",Object.assign({},require("~/v.js").modules,{e5kN:function(e,t,r){r.r(t);var s=r("zMoS"),a=r("882d"),o=r("AGZf"),i=r("US/N"),h=r("9ZMt"),d={data:()=>({imageUrl:"",qrCode:"",headerName:"",payNo:"",verifyCode:"",qrNum:"",headerFetchAddress:"",items:[],loading:!1,hasError:!1,orderNo:"",visible:!1,showSaveImage:!1}),created(){this.ctx.event.listen("openGroupbuySelfFetchDialog",()=>{this.open()}),this.unWatchOrderNo=this.ctx.watch("orderNo",e=>{this.orderNo=e})},destroyed(){this.ctx.event.remove("openGroupbuySelfFetchDialog"),this.unWatchOrderNo&&this.unWatchOrderNo()},methods:{open(){this.visible=!0,this.toggleDialog(!0)},toggleDialog(e){e&&!this.items.length&&this.queryOrder(),e&&this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"groupbuy_pickupcode",en:"查看提货码",pt:"paySuccess"})},queryOrder(){var{loading:e,items:t,orderNo:r}=this;e||t.length||(this.loading=!0,this.hasError=!1,Object(i.default)({method:"GET",path:"/wscindustry/groupbuying/poster/getSelfFetchCode.json",data:{orderNo:r}}).then(e=>{var{qrCode:t,verifyCode:r,headerName:s,payNo:a,headerFetchAddress:o,items:i}=e;this.qrCode=t,this.verifyCode=r,this.headerName=s,this.payNo=a,this.qrNum=r?r.replace(/(\d{4})(\d{4})(\d*)/g,"$1 $2 $3"):"",this.headerFetchAddress=o,this.items=i||[],this.loading=!1}).catch(()=>{this.hasError=!0,this.loading=!1}))},close(){this.visible=!1,this.toggleDialog(!1)},onLongClickSaveImageClose(){this.showSaveImage=!1},saveToLocal(){o.a.loading({message:"正在生成海报"}),this.getPoster(!0),this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"groupbuy_saveto_photoalbum",en:"提货码卡片保存至相册",pt:"paySuccess"})},downloadPoster(e){var t=()=>{Object(o.a)("生成海报失败")};h.default.$native.downloadFile({url:e,success:e=>{var{statusCode:r,tempFilePath:s}=e;200===r?Object(a.e)(s).then(()=>{this.close(),Object(o.a)("保存成功")}).catch(()=>{Object(o.a)("保存失败")}):t()},fail:t}),this.showSaveImage=!0},getPoster(e){var{headerFetchAddress:t,headerName:r,payNo:a,qrCode:h,qrNum:d}=this,c=()=>{Object(o.a)("生成海报失败")},l=this.items.map(e=>{var t=[];try{t=JSON.parse(e.sku)}catch(e){}return{title:e.title,num:e.num,sku:t.map(e=>e.k+"："+e.v).join("；")||"默认规格",imgUrl:Object(s.a)(e,"picture[0].url")}});this.imageUrl?(o.a.clear(),this.downloadPoster(this.imageUrl)):Object(i.default)({path:"/wscindustry/groupbuying/poster/selfFetch.json",method:"POST",data:{headerFetchAddress:t,headerName:r,payNo:a,items:l.slice(0,3),itemsLength:l.length,goodsNum:l.reduce((e,t)=>{var{num:r}=t;return e+r},0),qrCode:h,qrNum:d},dataType:"json"}).then(e=>{o.a.clear(),e?(this.imageUrl=e,this.downloadPoster(e)):c()}).catch(t=>{e?setTimeout(()=>{this.getPoster(!1)},1e3):(o.a.clear(),c())})}},ud:!0};t.default=h.default.component(d)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/GroupbuySelfFetchDialog.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.js';	define("packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8XyD",Object.assign({},require("~/v.js").modules,{"8XyD":function(e,t,i){i.r(t);var r={name:"long-click-save-image",props:{visible:Boolean,src:String,text:String,width:Number},computed:{imageStyle(){return"width: "+this.width+"px;"}},methods:{handleClose(){this.$emit("onClose")}},ud:!0},s=i("9ZMt");t.default=s.default.component(r)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-order-paid-groupbuy-self-fetch-dialog-local/rt/LongClickSaveImage.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0ri0",Object.assign({},require("~/v.js").modules,{"0ri0":function(e,t,i){i.r(t);var a=i("KEq0"),d=i.n(a),n=i("9ZMt"),r=i("YeA1"),s=d()("upload_files/2021/11/15/Fp2OuQMKpWewaa6upVwdmO-Bswcq.png","middle"),c=d()("upload_files/2021/12/07/Fp1oGBTjo7fPZ4d6TD2quT_mvLFJ.png","middle"),l=d()("upload_files/2021/11/15/FoRtIwFZwemPJqchrDKL-1sX40N8.png","middle"),o=d()("public_files/a1fb1079aa056c48631a190bc5247dd9.png","middle"),f={name:"activate-benefitcard-dialog",data:()=>({visible:!1,bgUrl:s,EMPTYICON:c,CLOSEICON:l,newAwardInfo:{},kdtId:0}),computed:{benefitcard(){var e;return null!=(e=this.newAwardInfo.formatedMemberCard)?e:{}},benefitList(){var{benefitList:e=[]}=this.benefitcard;return e.length>4?e.slice(0,3).concat({showName:"更多"+e.length+"项权益",benefitCount:e.length,icon:o}):e},name(){var e;return"恭喜你，获得"+(null!=(e=this.benefitcard.cardName)?e:"")},desc(){return this.benefitcard.needActivated?this.benefitList.length?"尚未激活，激活可享以下权益":"尚未激活，激活即享专属权益":this.benefitList.length?"可享受以下权益":"可享受专属权益"},btnText(){return this.benefitcard.needActivated?"立即激活":"立即查看"},gotoUrl(){var{kdtId:e}=this;return this.benefitcard.needActivated?"/packages/benefit-card/active/index?alias="+this.benefitcard.cardAlias+"&kdt_id="+e:"/packages/benefit-card/detail/index?alias="+this.benefitcard.cardAlias+"&kdt_id="+e}},created(){Object(r.b)(this,["kdtId","newAwardInfo"]),this.ctx.event.listen("showActivateBenefitcardDialog",()=>{this.visible=!0,this.ctx.logger.log({et:"view",ei:"view_rulecard_post",en:"规则卡发卡曝光-弹窗",pt:"paySuccess",params:{act:this.benefitcard.needActivated?"1":"0"}})})},destroyed(){this.ctx.event.remove("showActivateBenefitcardDialog")},methods:{close(){this.visible=!1,this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!0})},activate(){this.ctx.logger.log({et:"click",ei:"click_rulecard_post",en:"规则卡发卡点击-弹窗",pt:"paySuccess",params:{act:this.benefitcard.needActivated?"1":"0"}}),n.default.navigate({url:this.gotoUrl})}},ud:!0};t.default=n.default.component(f)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/ActivateBenefitcardDialog.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ygBl",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{jQ93:function(e,t,o){var i=o("rmWm"),a=o.n(i).a,r=o("YIkY"),s=o.n(r).a;function n(e){return!0==(null!=(t=e)&&"object"==typeof t&&!1===Array.isArray(t))&&"[object Object]"===Object.prototype.toString.call(e);var t}var p=function(e){var t,o;return!1!==n(e)&&"function"==typeof(t=e.constructor)&&!1!==n(o=t.prototype)&&!1!==o.hasOwnProperty("isPrototypeOf")};t.a=function(e){var t,o=s(e);if("object"!==o&&"array"!==o)return a(e);for(var i=[],r=[{value:e,key:void 0,ctx:null}],n=function(){var e=r.shift(),{value:o,key:n,ctx:u}=e;i.forEach(e=>{if(e===o)throw new Error("Deep copy circular structure")});var{value:h,needCycle:l}=function(e){switch(s(e)){case"object":return p(e)?{value:new e.constructor,needCycle:!0}:{value:e,needCycle:!1};case"array":return{value:new e.constructor,needCycle:!0};default:return{value:a(e),needCycle:!1};}}(o);u?u[n]=h:t=h,l&&i.push(o),l&&Object.keys(o).forEach(e=>{r.push({value:o[e],key:e,ctx:h})})};r.length>0;)n();return t}},ygBl:function(e,t,o){o.r(t);var i=o("Fcif"),a=o("9ZMt"),r=o("Sipi"),s=o("YeA1"),n=(o("2bgu"),o("jQ93")),p=o("x52n"),u=o("9Epd"),h=o("p00h"),l=(o("T9qh"),{DEFAULT:"NORMAL",GROUPBUY:"GROUPBUY",SOLITAIRE_BUY:"SOLITAIRE_BUY"}),c={autoPopupVirtualTicketDialog:!0,autoPopupSelfFetchDialog:!0},d={data(){this.payResultLoaded=!1,this.newAwardInfoLoaded=!1,this.waitLength=0,this.hasWxSubscribePopped=!1;var e;return e=getApp().globalData.isRetailApp,{kdtId:0,payResult:{},orderNo:"",themeColors:{},BTNS_MAP:h.a,show:!1,popupOrder:[],currentPopupIndex:-1,canUseTradeUmpV1:!0,showAwardV2Block:!0,newAwardInfo:{},hasPaid:!1,showWishMsg:!1,mpData:{},themeCSS:"",hidePickUpCodeBtn:!1,isRetailApp:e}},computed:{btnList(){var{isGroupBuy:e,isScanBuyOrder:t,orderTags:o={}}=this.payResult,a=this.getSourceBtnMap();return this.filterBtns().filter(e=>!!a[e]).map((r,s,n)=>{var p=Object(u.a)(n,r),c=e?l.GROUPBUY:o.SOLITAIRE_BUY?l.SOLITAIRE_BUY:l.DEFAULT,d=a[r],g=h.a.PICK_UP_CODE===d.type&&t?"查看核销码":d.defaultText;return Object(i.a)({},d,{defaultText:g,block:p===h.b.primary,btnBizType:c,className:p})})}},watch:{currentPopupIndex(e){var{popupOrder:t,payResult:o={}}=this,i=[...t];this.currentPopType=i[e];var a=this.handlePopupOrder();a[this.currentPopType]&&a[this.currentPopType]()}},created(){var e,t=this;this.currentShopAdIndex=0,Object(s.b)(this,["kdtId","hasPaid","orderNo","showAwardV2Block","themeCSS","themeColors"]),Object(s.b)(this,{payResult:e=>{var t;this.payResult=e,this.mpData=null!=(t=e.mpData)?t:{},this.show=!e.showError,this.orderNo&&!this.payResultLoaded&&(this.payResultLoaded=!0,this.waitLength+=1,this.tryStartPop())},newAwardInfo:e=>{this.newAwardInfo=e,this.newAwardInfoLoaded||(this.newAwardInfoLoaded=!0,this.waitLength+=1,this.tryStartPop())},canUseTradeUmpV1:e=>{this.canUseTradeUmpV1=e,this.canUseTradeUmpV1?this.waitLength+=1:this.waitLength+=2,this.tryStartPop()},changeSubscribe:e=>{var t;this.hasWxSubscribePopped=null!=(t=!!e)&&t}}),Object(s.d)(this,{hidePickUpCodeBtn:function(e){void 0===e&&(e=!1),t.hidePickUpCodeBtn=e},handleOpenShare:()=>this.handleOpenShare(),closeAutoOpenPopup:function(e){var{isRealClose:o=!1}=void 0===e?{}:e;o&&t.isPageShopAdNeedsMaxNumbers&&t.pageMaxNumbers&&-1!==h.e.indexOf(t.currentPopType)&&t.currentShopAdIndex++,t.pageMaxNumbers&&t.currentShopAdIndex===t.pageMaxNumbers||t.handleNextPopup()}}),null==(e=this.ctx.hummer.mark)||null==e.log||e.log({tag:"pay-result",scene:["route"]})},methods:{handleOpenShare(){var e;null!=(e=this.payResult.orderTags)&&e.SOLITAIRE_BUY?this.ctx.event.emit("openSolitaireDialog"):this.payResult.isGroupBuy?this.ctx.event.emit("openGroupbuyShareDialog"):this.ctx.event.emit("showTradeShareDialog")},getSourceBtnMap(){var{buttonGroup:e={},isGroupBuy:t}=this.payResult,o=Object(n.a)(e);return t&&(o=h.d),this.hasPaid||delete o.SUBSCRIPTION,o},filterBtns(){var e=h.g.slice(),t=a.default.getAppOptions();return t&&[1177,1175,1195].includes(t.scene)&&(e=e.filter(e=>e!==h.a.SHARE)),this.hidePickUpCodeBtn&&(e=e.filter(e=>"PICK_UP_CODE"!==e)),e},onBtnClick(e){var{type:t,btnBizType:o=l.DEFAULT,url:i}=e;t===h.a.BUY_AGAIN||t===h.a.DIRECT_BUY_AGAIN||(t===h.a.DETAIL?(this.ctx.logger.log({et:"click",ei:"click_button_chakandingdan",en:"“查看订单”按钮点击",si:this.kdtId}),this.ctx.event.emit("gotoOrderDetail")):t===h.a.SUBSCRIPTION?(this.ctx.logger.log({et:"click",ei:"click_button_wuliu",en:"“订阅物流”按钮点击",si:this.kdtId}),this.ctx.event.emit("showSubscriptionDialog")):t===h.a.PICK_UP_CODE?o===l.DEFAULT&&this.ctx.event.emit("showSelfFetchDialog"):t===h.a.CARD_VOUCHER?this.ctx.event.emit("showVoucherCardDialog"):t===h.a.SHARE?o===l.DEFAULT&&this.ctx.event.emit("showTradeShareDialog"):t===h.a.TAKE_GOODS_CODE?this.ctx.event.emit("showTakeGoodsDialog"):t===h.a.GIVE_AWAY||(t===h.a.PURCHASE_TAKE?this.ctx.event.emit("gotoIndentorShipment"):t===h.a.PURCHASE_CENTER&&this.ctx.event.emit("gotoIndentorCenter")))},formateBtnStyle:e=>"display: "+(e.block?"block":"inline-block"),tryStartPop(){this.hasPaid&&this.waitLength>=3&&(this.getPagePopNumbers().then(this.getPopupOrder.bind(this)),this.reportWuliuLogger())},getPopupOrder(){var e=this,t=["takeGoods","selfFetch","voucherCard","solitaire","groupbuyShare",h.f.prior_use],o=[h.f.logistics_subscribe,h.f.pop_ad,h.f.fission_coupons,h.f.auto_issue_coupon,h.f.card_grant];Object(p.b)({keys:o,popPosition:5}).then(function(o){if(void 0===o&&(o=[]),0===o.length)return Promise.reject();var i=[];o.filter(e=>1===e.status).sort((e,t)=>e.sort-t.sort).forEach((e,t)=>{i[t]=h.f[e.popType]}),e.popupOrder=t.concat(i),e.handleNextPopup()}).catch(()=>{this.popupOrder=[].concat(t,o),this.handleNextPopup()})},handleNextPopup(){this.currentPopupIndex++},handlePopupOrder(){var e,t=Object(r.b)("pay_success_express_dialog_click_"+this.kdtId),o=null==(e=this.btnList[0])?void 0:e.type,i=(this.mpData.mpId||this.mpData.followWeChatMp,(e,t)=>{var o=e;"string"==typeof e&&(o=()=>{this.ctx.event.emit(""+e,t)}),setTimeout(o,200)}),a=(e,t)=>{var o,a;this.designConfig=this.ctx.data.yunDesignConfig||c,("showSelfFetchDialog"!==e||null!=(o=this.designConfig)&&o.autoPopupSelfFetchDialog)&&("showVoucherCardDialog"!==e||null!=(a=this.designConfig)&&a.autoPopupVirtualTicketDialog)&&i(e,t)};return{solitaire:()=>{var e;null!=(e=this.payResult.orderTags)&&e.SOLITAIRE_BUY?i("openSolitaireDialog"):this.handleNextPopup()},groupbuyShare:()=>{this.payResult.isGroupBuy?i("openGroupbuyShareDialog"):this.handleNextPopup()},selfFetch:()=>{this.isRetailApp||this.payResult.isGroupBuy||"PICK_UP_CODE"!==o?this.handleNextPopup():a("showSelfFetchDialog")},voucherCard:()=>{"CARD_VOUCHER"===o?a("showVoucherCardDialog"):this.handleNextPopup()},[h.f.logistics_subscribe]:()=>{"SUBSCRIPTION"!==o||t||this.hasWxSubscribePopped?this.handleNextPopup():a("showSubscriptionDialog",!0)},[h.f.fission_coupons]:()=>{var e,t,o=Object.keys(null!=(e=null==(t=this.newAwardInfo)?void 0:t.fissionCoupon)?e:{}).length>0;this.canUseTradeUmpV1&&o?i("openFissionPopup"):this.handleNextPopup()},[h.f.auto_issue_coupon]:()=>{var e,t,o=Object.keys(null!=(e=null==(t=this.newAwardInfo)?void 0:t.recommendCoupon)?e:{}).length>0;this.canUseTradeUmpV1&&o&&!this.payResult.isGroupBuy?i("openAutoSendCouponPopup"):this.handleNextPopup()},[h.f.pop_ad]:()=>{i("showShopAdDialog",5)},subsidy:()=>{},wishMsg:()=>{},[h.f.prior_use]:()=>{var e,t;this.canUseTradeUmpV1&&null!=(e=this.newAwardInfo)&&null!=(t=e.creditPay)&&t.alert?i("showPriorUseDialog"):this.handleNextPopup()},[h.f.card_grant]:()=>{var e,t;Object.keys(null!=(e=null==(t=this.newAwardInfo)?void 0:t.formatedMemberCard)?e:{}).length?i("showActivateBenefitcardDialog"):this.handleNextPopup()},takeGoods:()=>{this.isRetailApp||this.payResult.isGroupBuy||o!==h.a.TAKE_GOODS_CODE?this.handleNextPopup():i("showTakeGoodsDialog")}}},reportWuliuLogger(){this.btnList.some(e=>e.type===h.a.SUBSCRIPTION)&&this.ctx.logger.log({et:"view",ei:"show_button_wuliu",en:"“订阅物流”按钮曝光",si:this.kdtId})},getPagePopNumbers(){var e=this;return new Promise(t=>{getApp().getShopConfigData().then(function(o){void 0===o&&(o={});var{shop_ad_numbers_for_pages:i="{}"}=o;try{e.pageMaxNumbers=(JSON.parse(i)||{}).paidSuccess}catch(e){}e.isPageShopAdNeedsMaxNumbers=!0,t()}).catch(t)})}}};t.default=a.default.component(d)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidAction.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rOGE",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{rOGE:function(e,s,t){t.r(s);var r=t("9ZMt"),i=t("AGZf"),a=t("YehF"),c=(t("T9qh"),t("TWa4")),o=t("YeA1"),l=t("x52n"),n=getApp(),h={0:"deliveryDetail",1:"order_pay_success_by_self_fetch",2:"order_pay_success_by_local_delivery"},u=2,p={props:{plainBtn:{type:Boolean,default:!0},text:{type:String,default:"立即订阅"},bgColor:{type:String,default:"#fff"}},data:()=>({showTips:!1,themeGeneralColor:"",hasSubscribe:!1,templateIds:{},mpData:{},scene:"afterPaySuccess",themeCSS:"",themeColors:{},showSubscribeMsg:!0}),computed:{btnStyle(){var e,s;return this.plainBtn?"color: "+this.themeColors.icon:"background: "+this.themeColors["main-bg"]+"; color: "+this.themeColors["main-text"]+"; border-radius: "+((null==(e=this.ctx.data)||null==(s=e.themeRadius)?void 0:s.button)||"15px")},showWxSubscribe(){var e,s;(e=this.templateIds.length>0&&r.default.$native.canIUse("requestSubscribeMessage"))&&(null==(s=this.ctx.logger)||s.log({et:"view",ei:"subscription_order_view",en:"订阅消息曝光",params:{component:"subscribe_order"}}));return e}},created(){Object(o.b)(this,["themeCSS"]),Object(o.b)(this,{themeColors:e=>{var s=e.general;this.themeColors=e,this.themeGeneralColor=s},payResult:e=>{var s;this.mpData=null!=(s=e.mpData)?s:{};var{shopMetaInfo:t={}}=n.getShopInfoSync()||{},r=Object(a.e)(t);if(this.isRetailShop=r,r){var{expressType:i}=e;h[i]&&(this.scene=h[i])}Promise.all([Object(l.a)(),Object(l.c)(e.orderNo)]).then(e=>{var s,[{status:t},[r]]=e;t===u&&["retail_free_buy","retail_scan_buy"].includes(null==(s=r.source_info)?void 0:s.order_mark)?this.fetchTemplateIds([this.scene,"crm_order_evaluation_msg"]):this.fetchTemplateIds([this.scene])}).catch(()=>{this.fetchTemplateIds([this.scene])})}}),Object(o.d)(this,{SubscribeNotice:e=>{this.showSubscribeMsg=e}})},methods:{clickSubscription(){var e,{isRetailShop:s,scene:t}=this,{templateIds:r=[]}=this;this.hasSubscribe||(this.ctx.process.invokePipe("requestSubscribeMessagePush",{templates:r,onFail:e=>{var s="订阅微信通知失败";e.errMsg&&e.errMsg.indexOf("switched off")>-1&&(s="请在小程序设置中允许订阅消息"),n.logger.requestError({name:"wxSubscribeError",message:s,alert:"info",detail:e})},onSuccess:e=>{var r;if(JSON.stringify(e).indexOf("accept")>-1)this.hasSubscribe=!0,null==(r=this.ctx.logger)||r.log({et:"click",ei:"allow_click",en:"点击允许",params:{component:"subscribe_order"}});else if(JSON.stringify(e).indexOf("reject")>-1){var a;Object(i.a)("请在小程序设置中允许订阅消息"),n.logger.requestError({name:"wxSubscribeError",message:"请在小程序设置中允许订阅消息",alert:"info",detail:e}),null==(a=this.ctx.logger)||a.log({et:"click",ei:"cancle_click",en:"点击取消",params:{component:"subscribe_order"}})}if(s){var c,o=JSON.stringify(e).indexOf("accept")>-1;null==(c=this.ctx.logger)||c.log({et:"click",ei:o?"accept_msg_subscribe":"reject_msg_subscribe",en:o?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:"支付完成页",delivery_way:t}})}},onShowTips:()=>{this.showTips=!0},onCloseTips:()=>{this.showTips=!1}}),null==(e=this.ctx.logger)||e.log({et:"click",ei:"click_wx_subscription",en:"点击订阅消息",si:n.getKdtId()}))},closeTips(){this.showTips=!1},fetchTemplateIds(e){var s=this,t=[];e.forEach(e=>{t.push(Object(c.a)({scene:e}))}),Promise.all(t).then(e=>{e.forEach(function(e){void 0===e&&(e={}),s.templateIds?s.templateIds=[].concat(s.templateIds,e.templateIdList||[]):s.templateIds=e.templateIdList||[]})})}},ud:!0};s.default=r.default.component(p)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/PaidSubscriptionMsg.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("21Ot",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"21Ot":function(e,t,s){s.r(t);var r=s("Fcif"),a=s("AGZf"),c=s("882d"),i=s("mztD"),l=s("OEMs"),h=s("YeA1"),o=getApp(),d={data:()=>({selfFetch:{loading:!0},orderNo:"",themeCSS:"",themeColors:"",retryTimes:0,isScanBuyOrder:!1,showSaveImage:!1,imageUrl:"",selfFetchCodeName:""}),computed:{customPopupStyle(){return"border-radius: 20px 20px 0 0; text-align: center;"+this.themeCss}},created(){Object(h.b)(this,["themeCSS","themeColors","orderNo"]),Object(h.b)(this,["payResult"],{callback:()=>{var e,{payResult:t}=this.ctx.data,{isScanBuyOrder:s=!1,selfFetch:a={}}=t||{};this.isScanBuyOrder=s,this.selfFetchCodeName=s?"核销码":"提货码",this.selfFetch=Object(r.a)({},a,{selfFetchNo:this.filterSelfFetchNo(null!=(e=a.selfFetchNo)?e:""),loading:!a.selfFetchQRCode})}}),this.showContent()},methods:{saveToLocal(){a.a.loading({message:"生成海报中"}),this.getPoster(!0)},getPoster(e){var t=()=>{Object(a.a)({message:"生成海报失败",icon:"none"})},{province:s,city:r,county:i,addressDetail:h,userTime:d,selfFetchQRCode:n,selfFetchNo:u}=this.selfFetch,{orderItems:m=[]}=this.ctx.data,f=m.map(e=>{var t;return{title:e.title,num:e.num,sku:(null==(t=e.skuItems)?void 0:t.map(e=>e.k+"："+e.v).join("；"))||"默认规格",imgUrl:e.imgUrl}});Object(l.b)({type:this.isScanBuyOrder?"self-fetch-scan-buy":"",fetchAddress:s+r+i+h,fetchTime:d,items:f.slice(0,3),itemsLength:f.length,qrcode:n,number:u.replace(/(\d{4})(\d{4})(\d*)/g,"$1 $2 $3")}).then(e=>{a.a.clear(),e?o.downloadFile({url:e,success:e=>{var{statusCode:s,tempFilePath:r}=e;200===s?Object(c.e)(r).then(()=>{a.a.success("保存成功")}).catch(()=>{Object(a.a)("保存失败")}):t()},fail:t}):t()}).catch(()=>{e?setTimeout(()=>{this.getPoster(!1)},1e3):(a.a.clear(),t())})},showContent(){this.selfFetchMessage()},requestErrorHandler(){return this.retryTimes+=1,this.retryTimes<3?new Promise((e,t)=>{setTimeout(()=>{this.selfFetchMessage().then(e).catch(t)},1e3)}):(this.selfFetch={hasError:!0},Promise.reject())},selfFetchMessage(){return Object(l.a)({requestNo:this.orderNo,phase:this.ctx.data.phasePaymentStage}).then(e=>{if(e&&null!=e&&e.selfFetchQRCode){var t=Object(i.a)("public_files/2019/08/06/3f099aa967abd3821d610344d7ba3729.jpg"),s=this.ctx.data.orderItems.map(e=>({title:e.title,num:e.num,sku:e.skuItems.map(e=>e.k+"："+e.v).join("；")||"默认规格",imgUrl:e.imgUrl||t}));return this.selfFetch=Object(r.a)({},e,{selfFetchNo:this.filterSelfFetchNo(e.selfFetchNo),items:s,loading:!1})}return this.requestErrorHandler()}).catch(this.requestErrorHandler)},filterSelfFetchNo:e=>e.replace(/(\d{4})(\d{4})(\d*)/g,"$1 $2 $3")},ud:!0},n=s("9ZMt");t.default=n.default.component(d)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchContent.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uRn7",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{uRn7:function(e,t,s){s.r(t);var i=s("Fcif"),r=s("AGZf"),a=s("882d"),l=s("mztD"),c=s("OEMs"),h=s("YeA1"),o=getApp(),d={data:()=>({selfFetch:{loading:!0},orderNo:"",visible:!1,themeCSS:"",themeColors:"",retryTimes:0,isScanBuyOrder:!1,showSaveImage:!1,imageUrl:"",selfFetchCodeName:""}),computed:{customPopupStyle(){return"border-radius: var(--theme-radius-dialog, 20px) var(--theme-radius-dialog, 20px) 0 0; text-align: center;"+this.themeCss}},created(){Object(h.b)(this,["themeCSS","themeColors","orderNo"]),Object(h.b)(this,["payResult"],{callback:()=>{var e,{payResult:t}=this.ctx.data,{isScanBuyOrder:s=!1,selfFetch:r={}}=t||{};this.isScanBuyOrder=s,this.selfFetchCodeName=s?"核销码":"提货码",this.selfFetch=Object(i.a)({},r,{selfFetchNo:this.filterSelfFetchNo(null!=(e=r.selfFetchNo)?e:""),loading:!r.selfFetchQRCode})}}),Object(h.d)(this,{showSelfFetchDialog:()=>this.onShowDialog(),hideSelfFetchDialog:()=>{this.visible=!1}})},methods:{onClose(){this.ctx.event.emit("hideSelfFetchDialog"),this.ctx.event.emit("closeAutoOpenPopup")},saveToLocal(){r.a.loading({message:"生成海报中"}),this.getPoster(!0)},getPoster(e){var t=()=>{Object(r.a)({message:"生成海报失败",icon:"none"})},{province:s,city:i,county:l,addressDetail:h,userTime:d,selfFetchQRCode:n,selfFetchNo:u}=this.selfFetch,{orderItems:m=[]}=this.ctx.data,f=m.map(e=>{var t;return{title:e.title,num:e.num,sku:(null==(t=e.skuItems)?void 0:t.map(e=>e.k+"："+e.v).join("；"))||"默认规格",imgUrl:e.imgUrl}});Object(c.b)({type:this.isScanBuyOrder?"self-fetch-scan-buy":"",fetchAddress:s+i+l+h,fetchTime:d,items:f.slice(0,3),itemsLength:f.length,qrcode:n,number:u.replace(/(\d{4})(\d{4})(\d*)/g,"$1 $2 $3")}).then(e=>{r.a.clear(),e?o.downloadFile({url:e,success:e=>{var{statusCode:s,tempFilePath:i}=e;200===s?Object(a.e)(i).then(()=>{r.a.success("保存成功")}).catch(()=>{Object(r.a)("保存失败")}):t()},fail:t}):t()}).catch(()=>{e?setTimeout(()=>{this.getPoster(!1)},1e3):(r.a.clear(),t())})},onShowDialog(){this.selfFetch&&this.selfFetch.selfFetchQRCode?this.visible=!0:(this.visible=!0,r.a.loading({duration:1e4}),this.selfFetchMessage().then(()=>{r.a.clear()}).catch(()=>{r.a.clear(),Object(r.a)("获取"+this.selfFetchCodeName+"失败，请重试")}))},requestErrorHandler(){return this.retryTimes+=1,this.retryTimes<3?new Promise((e,t)=>{setTimeout(()=>{this.selfFetchMessage().then(e).catch(t)},1500)}):Promise.reject()},selfFetchMessage(){return Object(c.a)({requestNo:this.orderNo,phase:this.ctx.data.phasePaymentStage}).then(e=>{if(e&&null!=e&&e.selfFetchQRCode){var t=Object(l.a)("public_files/2019/08/06/3f099aa967abd3821d610344d7ba3729.jpg"),s=this.ctx.data.orderItems.map(e=>({title:e.title,num:e.num,sku:e.skuItems.map(e=>e.k+"："+e.v).join("；")||"默认规格",imgUrl:e.imgUrl||t}));return this.selfFetch=Object(i.a)({},e,{selfFetchNo:this.filterSelfFetchNo(e.selfFetchNo),items:s,loading:!1}),this.selfFetch}return this.requestErrorHandler()}).catch(this.requestErrorHandler)},filterSelfFetchNo:e=>e.replace(/(\d{4})(\d{4})(\d*)/g,"$1 $2 $3")},ud:!0},n=s("9ZMt");t.default=n.default.component(d)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SelfFetchDialog.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4bhc",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"4bhc":function(t,i,s){s.r(i);var e=s("GFyo"),o=s("YeA1"),n=s("5iKS"),r={data:()=>({kdtId:0,visible:!1,themeCSS:"",themeColors:"",mpData:{},isAutoOpen:!1,subscriptionInfo:{},subscriptionModel:[],noMoreTips:!1,isSubscriptionShow:!1,btnCustomStyle:"color: var(--main-text, #fff); background: var(--main-bg, #323233); border: 1px solid var(--main-bg, #323233)"}),computed:{customPopupStyle(){return"border-radius: var(--theme-radius-dialog, 20px) var(--theme-radius-dialog, 20px); 0 0; text-align: center;"+this.themeCss}},watch:{visible(t){t&&this.ctx.logger.log({et:"view",ei:"show_fuchuang_dingyuewuliu",en:"“订阅物流”浮窗曝光",si:this.kdtId})}},created(){var t=this;Object(o.b)(this,["kdtId","themeCSS","themeColors"]),this.payResultUnWatch=this.ctx.watch("payResult",t=>{this.mpData=t.mpData||{}}),Object(o.d)(this,{showSubscriptionDialog:function(i){void 0===i&&(i=!1),t.isAutoOpen=i,Object.keys(t.subscriptionInfo).length?(t.subscriptionModel=t.handleImSubscriptionPop(t.subscriptionInfo),t.visible=!0):Object(n.b)({mpData:t.mpData,kdtId:t.kdtId}).then(i=>{i&&(t.subscriptionInfo=i,t.subscriptionModel=t.handleImSubscriptionPop(i),t.visible=!0)})},hideSubscriptionDialog:()=>{this.visible=!1,this.ctx.event.emit("closeAutoOpenPopup",{isRealClose:!0})}})},destroyed(){var t;null==(t=this.payResultUnWatch)||t.call(this)},methods:{psmshow(t){this.isSubscriptionShow=t||!1,this.visible&&(this.subscriptionModel=this.handleImSubscriptionPop(this.subscriptionInfo))},handleImSubscriptionPop(t){var i=t.content||[];return this.isSubscriptionShow&&"focusMpAccount"===t.type?[["你也可以长按识别下方二维码关注店铺公众号，查看订单物流"],i[1],[]]:i},onImgError(){var t;"focusMpAccount"===(null==(t=this.subscriptionInfo)?void 0:t.type)&&(this.subscriptionInfo.content=n.a.content,this.subscriptionModel=n.a.content)},onClose(){this.ctx.event.emit("hideSubscriptionDialog")},onManualClose(){Object(e.g)("pay_success_express_dialog_click_"+this.kdtId,1),this.ctx.event.emit("hideSubscriptionDialog")}},ud:!0},c=s("9ZMt");i.default=c.default.component(r)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/SubscriptionDialog.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Fnze",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{Fnze:function(e,t,r){r.r(t);var s=r("Fcif"),o=r("YeA1"),a=r("Ewla"),i={data:()=>({visible:!1,themeCSS:"",takeGoodsData:{loading:!0},retryTimes:0,orderNo:"",hasError:!1}),computed:{takeGoodsCodeStr(){return this.hasError?"出错了":this.takeGoodsData.loading?"加载中":this.takeGoodsData.takeGoodsCode}},created(){Object(o.b)(this,["themeCSS","orderNo"]),this.showContent()},methods:{showContent(){this.hasError&&(this.retryTimes=0,this.hasError=!1,this.takeGoodsData.loading=!0),this.getTakeGoodsMessage()},requestErrorHandler(){this.retryTimes+=1,this.retryTimes<3?setTimeout(()=>{this.getTakeGoodsMessage()},1e3):this.hasError=!0},getTakeGoodsMessage(){Object(a.a)({requestNo:this.orderNo}).then(e=>{null!=e&&e.takeGoodsCode?this.takeGoodsData=Object(s.a)({},e,{loading:!1}):this.requestErrorHandler()}).catch(()=>this.requestErrorHandler())}},ud:!0},d=r("9ZMt");t.default=d.default.component(i)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsContent.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TRLl",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{TRLl:function(e,t,s){s.r(t);var o=s("Fcif"),r=s("YeA1"),i=s("Ewla"),a={data:()=>({visible:!1,themeCSS:"",takeGoodsData:{loading:!0},retryTimes:0,orderNo:"",hasError:!1}),created(){Object(r.b)(this,["themeCSS","orderNo"]),this.ctx.event.listen("showTakeGoodsDialog",()=>{this.onShowDialog()})},destroyed(){this.ctx.event.remove("showTakeGoodsDialog")},methods:{onClose(){this.visible=!1,this.ctx.event.emit("closeAutoOpenPopup")},onShowDialog(){this.visible=!0,this.hasError&&(this.retryTimes=0,this.hasError=!1,this.takeGoodsData.loading=!0),this.getTakeGoodsMessage()},requestErrorHandler(){this.retryTimes+=1,this.retryTimes<3?setTimeout(()=>{this.getTakeGoodsMessage()},1e3):this.hasError=!0},getTakeGoodsMessage(){Object(i.a)({requestNo:this.orderNo}).then(e=>{null!=e&&e.takeGoodsCode?this.takeGoodsData=Object(o.a)({},e,{loading:!1}):this.requestErrorHandler()}).catch(()=>this.requestErrorHandler())}},ud:!0},h=s("9ZMt");t.default=h.default.component(a)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/TakeGoodsDialog.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.js';	define("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("VALP",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{VALP:function(e,t,a){a.r(t);var i=a("Fcif"),r=a("AGZf"),o=a("882d"),c=a("mztD"),s=a("9Fos"),h=a("YeA1"),d=getApp(),u={data:()=>({visible:!1,voucherCard:{},orderNo:"",themeCSS:"",showSaveImage:!1,imageUrl:""}),computed:{customPopupStyle(){return"border-radius: var(--theme-radius-dialog, 20px) var(--theme-radius-dialog, 20px) 0 0; text-align: center;"+this.themeCss}},created(){Object(h.b)(this,["orderNo","themeCSS"]),Object(h.d)(this,{showVoucherCardDialog:()=>this.showVoucherDetail(),hideVoucherCardDialog:()=>{this.visible=!1}})},methods:{onClose(){this.ctx.event.emit("hideVoucherCardDialog"),this.ctx.event.emit("closeAutoOpenPopup")},showVoucherDetail(){this.voucherCard&&this.voucherCard.qrcode?this.visible=!0:(r.a.loading({duration:1e4}),this.tryFetchVoucherDetail().then(()=>{this.visible=!0,r.a.clear()}).catch(()=>{r.a.clear(),Object(r.a)("卡券生成中，请重新点击查看券码")}))},tryFetchVoucherDetail(e){return void 0===e&&(e=0),new Promise((t,a)=>{e<3?this.fetchVoucherDetail().then(t).catch(()=>{setTimeout(()=>{this.tryFetchVoucherDetail(++e).then(t).catch(a)},1500)}):a("")})},fetchVoucherDetail(){return new Promise((e,t)=>{Object(s.a)({orderNo:this.orderNo,source:"weapp"}).then(a=>{if(a&&a.qrCode){var i=Object(c.a)("public_files/2019/08/06/3f099aa967abd3821d610344d7ba3729.jpg"),r=this.ctx.data.orderItems.map(e=>({title:e.title,num:e.num,sku:e.skuItems.map(e=>e.k+"："+e.v).join("；")||"默认规格",imgUrl:e.imgUrl||i,validity:a.validity.indexOf(" - ")>-1?"有效期至"+a.validity.split(" - ")[1]:a.validity}));this.voucherCard={items:r,cardnums:a.tickets instanceof Array?a.tickets.map(e=>e.ticketCode):[],barcode:a.barCode,qrcode:a.qrCode,code:a.code},e()}else t("")}).catch(function(e){var{msg:a}=void 0===e?{}:e;t(a)})})},saveToLocal(){r.a.loading("生成海报中"),this.getPoster(!0)},getPoster(e){var t=()=>{Object(r.a)("生成海报失败")};Object(s.b)(Object(i.a)({},this.voucherCard)).then(e=>{r.a.clear(),e?d.downloadFile({url:e,success:e=>{var{statusCode:a,tempFilePath:i}=e;200===a?Object(o.e)(i).then(()=>{r.a.success("保存成功")}).catch(()=>{Object(r.a)("保存失败")}):t()},fail:t}):t()}).catch(()=>{e?setTimeout(()=>{this.getPoster(!1)},1e3):(r.a.clear(),t())})}},ud:!0},l=a("9ZMt");t.default=l.default.component(u)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-action-local/widgets/rt/VoucherCardDialog.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.js';	define("packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FRB7",Object.assign({},require("~/v.js").modules,{FRB7:function(e,t,s){s.r(t);var d=s("YeA1"),o={data:()=>({showExtHolder:!1,widgetCpsRecommendGoodsInit:!1}),created(){Object(d.b)(this,["showExtHolder"]),this.widgetCpsRecommendGoodsInit=!!this.ctx.widgets.CpsRecommendGoods},ud:!0},r=s("9ZMt");t.default=r.default.component(o)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-cps-goods-recommend-block-local/rt/Main.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.js';	define("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("L+62",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"L+62":function(i,t,e){e.r(t);var s=e("9ZMt"),o=e("YeA1"),a=e("Mp2s"),n=e("72lf"),c=e("mztD"),r=getApp(),h=null,d={data:()=>({showExtHolder:!1,hasPaid:!1,showOfficialAccount:!1,inSourcingFission:{},canUseTradeUmpV1:!1,isWholesaleOrder:!1,weappImg:Object(c.a)("public_files/53007f232f165a057088c0cfe1ccd606.png"),webImg:"",paidPromotion:{},fissionCoupon:{},widgetGuideCouponBlockInit:!1,widgetPaidSubscriptionMsgInit:!1,isWxReceipt:!1,showMask:!1,realHeight:0,maskStyle:"",kdtId:0,returnUrl:""}),created(){var i=this;Object(o.b)(this,["hasPaid","canUseTradeUmpV1","isWxReceipt","kdtId","returnUrl","showExtHolder"]),this.widgetPaidSubscriptionMsgInit=!!this.ctx.widgets.PaidSubscriptionMsg,this.widgetGuideCouponBlockInit=!!this.ctx.widgets.GuideCouponBlock,this.payResultUnWatch=this.ctx.watch("payResult",i=>{this.inSourcingFission=Object(n.a)(i),this.fissionCoupon=Object(a.a)(i,"shopCoupons[0].orderCoupons[0]",{}),this.isWholesaleOrder=Object(a.a)(i,"isWholesaleOrder",!1),i.weappImg&&(this.weappImg=i.weappImg),i.paidPromotion&&(this.paidPromotion=i.paidPromotion)}),this.realHeightUnWatch=this.ctx.watch("realHeight",i=>{this.realHeight=i||0,i&&this.getPaidActionHeight()}),r.getShopConfigData().then(function(t){void 0===t&&(t={});var e=s.default.$native.canIUse("official-account")&&1==+t.show_follow_mp_after_pay;i.showOfficialAccount=e}),this.ctx.process.define("getInSourcingCouponShare",()=>Object(n.b)(this.inSourcingFission))},mounted(){this.$nextTick(()=>{this.getPaidActionHeight()})},destroyed(){var i,t;null==(i=this.payResultUnWatch)||i.call(this),null==(t=this.realHeightUnWatch)||t.call(this)},methods:{getPaidActionHeight(){clearTimeout(h),h=setTimeout(()=>{this.showMask&&this.ctx.process.invoke("logger","view","show_morePreferential","查看更多优惠曝光",{si:this.kdtId,kdt_id:this.kdtId})},50)},expandAll(){this.ctx.process.invoke("logger","click","click_morePreferential","点击查看更多优惠",{si:this.kdtId,kdt_id:this.kdtId}),this.ctx.process.invoke("navigateTo",this.returnUrl)}},ud:!0};t.default=s.default.component(d)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/rt/Main.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.js';	define("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bLVY",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{bLVY:function(e,r,a){a.r(r);var t=a("KozD"),o={name:"flow-change-ump-choose",props:{originData:{type:Array,default:()=>[]}},data:()=>({adType:t.a}),created(){(this.originData||[]).forEach((e,r)=>{this.logger(e,r,"view")})},methods:{logger(e,r,a){this.$emit("onLogger",{data:e,type:t.a.choose,eventType:a,index:r})},handleClick(e,r){this.logger(e,r,"click")}},ud:!0},i=a("9ZMt");r.default=i.default.component(o)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpChoose.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.js';	define("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+2Za",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"+2Za":function(e,t,a){a.r(t);var o=a("KozD"),i={name:"flow-change-ump-coupon",props:{originData:{type:Object,default:()=>({})}},data:()=>({}),computed:{couponStyle(){return"height: "+(this.availableGoods.length>1?140:160)+"px"},availableGoods(){var e;return(null==(e=this.originData)?void 0:e.availableGoods)||[]}},created(){this.logger("view")},mounted(){},methods:{logger(e){this.$emit("onLogger",{data:this.originData,type:o.a.coupon,eventType:e})},handleClick(){this.logger("click")}},ud:!0},r=a("9ZMt");t.default=r.default.component(i)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpCoupon.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.js';	define("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UCCY",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{UCCY:function(e,t,o){o.r(t);var n=o("KozD"),i={name:"flow-change-ump-lottery",props:{originData:{type:Object,default:()=>({})}},data:()=>({visible:!1,couponType:n.b,couponKey:n.f.default}),computed:{resourceResponse(){var e;return(null==(e=this.originData)?void 0:e.resourceResponse)||{}},couponAdContent(){var e,t,o;return(null==(e=this.originData)||null==(t=e.couponAdContentList)?void 0:t.length)>0?null==(o=this.originData)?void 0:o.couponAdContentList[0]:null},secKillAdContent(){var e,t,o;return(null==(e=this.originData)||null==(t=e.secKillAdContentList)?void 0:t.length)>0?null==(o=this.originData)?void 0:o.secKillAdContentList[0]:null},availableGoods(){var e;return(null==(e=this.couponAdContent)?void 0:e.availableGoods)||[]},lotteryImg(){var{scheduleDetails:e=[]}=this.resourceResponse;if(e.length>0){var{scheduleValues:t=[]}=e[0];if(t.length>0){var{picUrl:o}=t[0];return o}}return""}},created(){this.logger("view");var e=n.f.default;this.couponAdContent&&(e=n.f.coupon),this.secKillAdContent&&(e=n.f.seckill),this.couponKey=e},methods:{handleClose(){this.visible=!1},handleOpen(){this.visible=!0,this.logger("click"),this.logger("view",this.couponKey)},handleClick(){this.logger("click",this.couponKey,!0)},logger(e,t,o){void 0===t&&(t=n.a.lottery),void 0===o&&(o=!1);var i=this.couponAdContent||this.secKillAdContent;i&&this.$emit("onLogger",{data:i,type:t,eventType:e,isNavigator:o})},getCouponFontSize(e){var{couponType:t,couponValueFontSize:o,couponQuota:i}=e,l=o;if(t===n.b.random){var{length:r}=i;return i.includes(".")&&(r-=1),"font-size: "+(l=Object(n.d)(r))+"px"}return l}},ud:!0},l=o("9ZMt");t.default=l.default.component(i)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpLottery.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.js';	define("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wnHL",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{wnHL:function(e,t,i){i.r(t);var s=i("KozD"),n={name:"flow-change-ump-seckill",props:{originData:{type:Object,default:()=>({})}},data:()=>({timeData:{minutes:0,seconds:0,milliseconds:0},baseTimestamp:3e5}),computed:{countdownMinute(){return this.handleLeftPad(this.timeData.minutes)},countdownSecond(){return this.handleLeftPad(this.timeData.seconds)},countdownMillisecond(){return parseInt(this.timeData.milliseconds/10,10)}},created(){this.logger("view")},methods:{handleTimeChange(e){this.timeData=e;var{minutes:t,seconds:i,milliseconds:s}=e;0===t&&0===i&&0===s&&this.$refs.countDown.reset()},handleLeftPad(e){var t=+e;return isNaN(t)?e:t>9?t:"0"+t},logger(e){this.$emit("onLogger",{data:this.originData,type:s.a.seckill,eventType:e})},handleClick(){this.logger("click")}},ud:!0},a=i("9ZMt");t.default=a.default.component(n)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/FlowChangeUmpSeckill.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.js';	define("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ymO1",Object.assign({},require("~/v.js").modules,{ymO1:function(t,e,r){r.r(e);var u={props:{customStyle:{type:String,default:""}},methods:{jumpOut(){this.$emit("jump")}},ud:!0},s=r("9ZMt");e.default=s.default.component(u)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/components/MaskBlock.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.js';	define("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7ECu",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"7ECu":function(e,a,o){o.r(a);var i=o("Fcif"),t=o("9ZMt"),n=o("KozD"),r={name:"flow-change-ump",data:()=>({show:!1,shopAd:{},originData:{},isShowCoupon:!1,isShowSeckill:!1,isShowChoose:!1,isShowLottery:!1}),created(){this.init()},mounted(){},methods:{init(){var e=this;Object(n.c)().then(function(a){if(void 0===a&&(a={}),!a.imageUrl){var o,i=Object(n.e)(a);if(e.shopAd=i||{},e.originData=(null==i?void 0:i.data)||{},e.show=!!i,i&&i.type)e.isShowCoupon=i.type===n.a.coupon,e.isShowSeckill=i.type===n.a.seckill,e.isShowChoose=i.type===n.a.choose&&3===(null==(o=i.data)?void 0:o.length),e.isShowLottery=i.type===n.a.lottery}})},handleToNavigator(e){var{adImageConfig:a="{}",psCode:o}=e,{url:i,weappUrl:n,appId:r}=JSON.parse(a);t.default.$native.navigateToMiniProgram({appId:r,path:n+"&dc_ps="+o,envVersion:"trial"})},logger(e){var{data:a,type:o,eventType:t,index:n,isNavigator:r=!0}=e,s={et:"view",ei:"ad_exchange_view",en:"图片曝光"};"click"===t&&(s={et:"click",ei:"ad_exchange_click",en:"广告点击"},r&&this.handleToNavigator(a));var d,{psCode:c,cooperateKdtId:l}=a;c&&l&&(null==(d=this.ctx.logger)||d.log(Object(i.a)({},s,{params:{ps_code:c,type:o,index:n,channel:"weapp",activity_kdt_id:l,component:"ad_exchange_banner"}})))}},ud:!0};a.default=t.default.component(r)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-ext-holder-local/widgets/rt/FlowChangeUmp.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.js';	define("packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AweP",Object.assign({},require("~/v.js").modules,{AweP:function(e,r,t){t.r(r);var u=t("9ZMt");r.default=u.default.component({ud:!0})}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-page-setup-local/rt/Main.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.js';	define("packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xy0h",Object.assign({},require("~/v.js").modules,{xy0h:function(e,t,d){d.r(t);var o=d("YeA1"),s={data:()=>({showExtHolder:!1,widgetRecommendGoodsInit:!1}),created(){Object(o.b)(this,["showExtHolder"]),this.widgetRecommendGoodsInit=!!this.ctx.widgets.RecommendGoods},ud:!0},r=d("9ZMt");t.default=r.default.component(s)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-recommend-block-local/rt/Main.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.js';	define("packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hAQR",Object.assign({},require("~/v.js").modules,{hAQR:function(e,r,t){t.r(r);var i={props:{loading:Boolean},methods:{clickHandler(){this.$emit("click")}},ud:!0},o=t("9ZMt");r.default=o.default.component(i)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-state-local/components/Error.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.js';	define("packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g2AG",Object.assign({},require("~/v.js").modules,{g2AG:function(r,e,t){t.r(e);var u=t("9ZMt");e.default=u.default.component({ud:!0})}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-state-local/components/OversaleMsg.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.js';	define("packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fLOu",Object.assign({},require("~/v.js").modules,{fLOu:function(t,e,a){a.r(e);var r=a("YeA1"),s=a("ljV+"),i=a("xyw3"),h=a("9ZMt"),l={data:()=>({kdtId:0,orderNo:"",hasPaid:!1,showError:!1,showOversale:!1,isRefreshing:!1,useTransparentBg:!0,realPayAmount:0,displayPrompt:{},hasSelfFetchOrder:!1,showPriorUse:!1}),computed:{payTip(){var t,e;return null!=(t=null==(e=this.displayPrompt)?void 0:e.payTip)?t:""}},created(){Object(r.b)(this,["kdtId","orderNo","hasPaid","isRefreshing"]),this.paidStateUnWatch=this.ctx.watch("payResult",t=>{var e=t.displayPrompt||{};"订单支付成功"===e.payPrompt&&(e.payPrompt="支付成功"),this.displayPrompt=e,this.realPayAmount="number"==typeof t.realPayAmount?Object(i.a)(t.realPayAmount).toYuan():"",this.showError=!!t.showError,this.showOversale=!!t.showOversale,this.hasSelfFetchOrder=!!t.hasSelfFetchOrder,49===t.payWay&&(this.showPriorUse=!0)}),this.showAwardV2BlockUnWatch=this.ctx.watch("showAwardV2Block",t=>{this.useTransparentBg=!!t})},destroyed(){var t,e;null==(t=this.paidStateUnWatch)||t.call(this),null==(e=this.showAwardV2BlockUnWatch)||e.call(this)},methods:{openPayDetailWv(){var t,e,a=null==(t=this.displayPrompt)||null==(e=t.payTip)?void 0:e.url;a&&(this.ctx.logger.log({et:"click",ei:"installment_detail",en:"分期详情",si:this.kdtId}),a=s.args.add("/pages/common/webview-page/index",{src:a,title:"分期详情"}),h.default.navigate({url:a}))},refresh(){this.ctx.event.emit("checkPay")}},ud:!0};e.default=h.default.component(l)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-state-local/rt/PaidState.js");
 		__wxRoute = 'packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.js';	define("packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g3Oc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{g3Oc:function(e,t,s){s.r(t);var a=s("Fcif"),r=s("AGZf"),o=s("NbSj"),i=s("qYBx"),c=s("US/N"),d=(s("2bgu"),s("mztD")),h=s("b4An"),l=s("882d"),n=s("2ktG"),g=s("+Pcn"),u=s("H+Tb"),p=s("9ZMt"),b=s("YeA1"),w={};w=getApp();var m={data:()=>({visible:!1,showPoster:!1,posterSrc:"",previewSrc:Object(d.a)("public_files/3e22c11fb1e0e5e4927a017fec1b565b.png"),payResult:{},shareItems:Object(g.a)()}),watch:{},created(){this.orderNoUnwatch=this.ctx.watch("orderNo",e=>{this.orderNo=e}),this.payResultUnwatch=this.ctx.watch("payResult",e=>{this.payResult=e}),this.orderItemsUnwatch=this.ctx.watch("orderItems",e=>{var t=+((e&&e[0]||{}).newHotelGood||"");t&&(this.shareItems=Object(g.a)({isNewHotelGood:t}))}),Object(b.d)(this,{showTradeShareDialog:()=>{this.visible=!0},hideTradeShareDialog:()=>{this.visible=!1}})},destroyed(){var e,t,s;null==(e=this.orderNoUnwatch)||e.call(this),null==(t=this.payResultUnwatch)||t.call(this),null==(s=this.orderItemsUnwatch)||s.call(this)},methods:{close(){this.ctx.event.emit("hideTradeShareDialog")},handleSelect(e){var{key:t}=e;switch(t){case"Haibao":this.ctx.logger.log({ei:"click_window_bill",en:"点击海报"}),this.doGetPoster(!0),this.close();}},closePoster(){this.showPoster=!1},computeH5ShareUrl(){var e=window._global,{buttonGroup:t}=this.payResult,s=e.url.h5+"/wsctrade/order/share?kdt_id="+e.kdtId+"&order_no="+this.orderNo+"&show_share_guide=1";this.shareUrl=t.SHARE?t.SHARE.url:s;var{kdtId:a}=window._global;this.shareUrlNoGuide=Object(h.a)(i.f.args.remove(this.shareUrl,"show_share_guide"),"",a)},doGetPoster(e,t){var s=this;if(void 0===e&&(e=!1),void 0===t&&(t=0),this.showPoster=!0,this.posterSrc)this.showPoster=!0;else{r.a.loading({icon:"loading",message:"正在生成",duration:1e4});var i,{isRetailApp:d}=w.globalData,h=w.getKdtId(),l=d?w.getHQKdtId():w.getKdtId(),g=w.getAppKdtId&&w.getAppKdtId()||l,u=w.getOfflineId();i={retry:t,kdtId:h,pageType:"goods",page:"pages/common/blank-page/index",scene:{page:"/packages/order/share-page/index",guestKdtId:h,kdtId:g,dcPs:Object(n.a)({}).get("logv3:dc_ps")||"",offlineId:u,order_no:this.orderNo}},Object(c.default)({path:"/wsctrade/poster/order-share.json",data:Object(a.a)({},i,{order_no:this.orderNo})}).then(e=>{r.a.clear(),this.posterSrc=e}).catch(function(t){var{msg:a}=void 0===t?{}:t;r.a.clear(),e?setTimeout(()=>{s.doGetPoster(!1,1)},1e3):o.a.alert({title:a||"未知异常",message:s.orderNo})})}},saveToLocal(){var{posterSrc:e}=this;e&&(r.a.loading({message:"保存中"}),Object(u.a)("scope.writePhotosAlbum").then(()=>{this.saveShareImage(e).then(()=>{r.a.clear(),Object(r.a)({message:"保存成功",type:"success",duration:2e3}),this.closePoster()}).catch(e=>{r.a.clear(),Object(r.a)({message:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{r.a.clear(),Object(r.a)({message:"请允许访问相册后重试",icon:"none",duration:1e3}),setTimeout(()=>{p.default.$native.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.saveToLocal()}})},1e3)}))},saveShareImage:e=>new Promise((t,s)=>{w.downloadFile({url:e,success(e){200===e.statusCode?Object(l.e)(e.tempFilePath).then(t).catch(s):s()},fail:s})})},ud:!0};t.default=p.default.component(m)}})); 
 			}); 	require("packages/paid/rt/wsc-tee-trade-paid-trade-share-dialog-local/rt/TradeShareDialog.js");
 		__wxRoute = 'packages/paid/pay-result/success/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/paid/pay-result/success/index.js';	define("packages/paid/pay-result/success/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("beI1",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+Fbk":function(n,i){},"+nkf":function(n,i){},"/RUn":function(n,i){},"1Qx0":function(n,i){},"1zPG":function(n,i){},"6U3b":function(n,i){},"6Wda":function(n,i){},"7IL2":function(n,i){},"8S+i":function(n,i){},Bg1o:function(n,i){},BrjA:function(n,i){},D1xx:function(n,i){},EYwr:function(n,i){},FHwR:function(n,i){},KQab:function(n,i){},"L1+4":function(n,i){},L27Z:function(n,i){},LFj3:function(n,i){},LniI:function(n,i){},Ofgh:function(n,i){},OhE7:function(n,i){},Pivv:function(n,i){},"TCh+":function(n,i){},Ujw3:function(n,i){},V6MD:function(n,i){},VxJ8:function(n,i){},WEzT:function(n,i){},XZHF:function(n,i){},Y5MW:function(n,i){},Z5Nd:function(n,i){},b8uv:function(n,i){},beI1:function(n,i,u){u.r(i);u("P5Ef"),u("R5NK")},co1a:function(n,i){},cxMM:function(n,i){},esew:function(n,i){},gXK8:function(n,i){},h1Aa:function(n,i){},hh6c:function(n,i){},iNgw:function(n,i){},j6nr:function(n,i){},l9Wl:function(n,i){},lFLV:function(n,i){},lvIO:function(n,i){},"nEQ+":function(n,i){},nV4e:function(n,i){},odZP:function(n,i){},otiX:function(n,i){},pGRy:function(n,i){},pMxb:function(n,i){},pcXO:function(n,i){},"so+4":function(n,i){},tGD6:function(n,i){},vXaX:function(n,i){}})); 
 			}); 	require("packages/paid/pay-result/success/index.js");
 	