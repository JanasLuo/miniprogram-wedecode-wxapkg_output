/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx53=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx53:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx53 || [];
function gz$gwx53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_1)return __WXML_GLOBAL__.ops_cached.$gwx53_1
__WXML_GLOBAL__.ops_cached.$gwx53_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx53_1);return __WXML_GLOBAL__.ops_cached.$gwx53_1
}
function gz$gwx53_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_2)return __WXML_GLOBAL__.ops_cached.$gwx53_2
__WXML_GLOBAL__.ops_cached.$gwx53_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-stepper'])
Z([[7],[3,'showMinus']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z(z[3])
Z([3,'custom-stepper__input'])
Z([[9],[[9],[[8],'input',[[8],'en',[1,'onInput']]],[[8],'focus',[[8],'en',[1,'onFocus']]]],[[8],'blur',[[8],'en',[1,'onBlur']]]])
Z([[2,'||'],[[7],[3,'disabled']],[[7],[3,'disableInput']]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width: '],[[7],[3,'inputWidth']]],[1,'; height: ']],[[7],[3,'buttonSize']]])
Z([[2,'?:'],[[7],[3,'integer']],[1,'number'],[1,'digit']])
Z([[7],[3,'currentValue']])
Z([[7],[3,'showPlus']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_2);return __WXML_GLOBAL__.ops_cached.$gwx53_2
}
function gz$gwx53_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_3)return __WXML_GLOBAL__.ops_cached.$gwx53_3
__WXML_GLOBAL__.ops_cached.$gwx53_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'fixedBottom']])
Z([1,true])
Z([[7],[3,'isTabPage']])
Z(z[2])
Z([[7],[3,'pageBgColor']])
Z([3,'购物车'])
Z([[2,'!'],[[7],[3,'hideSkeleton']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-5']]])
Z(z[0])
Z([3,'true'])
Z([3,'b3-5'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-12']]])
Z(z[0])
Z(z[12])
Z([3,'b3-12'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-8']]])
Z(z[0])
Z(z[12])
Z([3,'b3-8'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-9']]])
Z(z[0])
Z(z[12])
Z([3,'b3-9'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-10']]])
Z(z[0])
Z(z[12])
Z([3,'b3-10'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-6']]]])
Z(z[0])
Z(z[12])
Z([3,'b3-6'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-1']]]])
Z(z[0])
Z(z[12])
Z([3,'b3-1'])
Z(z[9])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-11']]]])
Z(z[0])
Z(z[12])
Z([3,'b3-11'])
Z([[2,'&&'],[[7],[3,'_post']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-13']]]])
Z(z[0])
Z(z[12])
Z([3,'b3-13'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-0']]])
Z(z[0])
Z(z[12])
Z([3,'b3-0'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-22']]]])
Z(z[0])
Z(z[12])
Z([3,'b3-22'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b3-19']]]])
Z(z[0])
Z(z[12])
Z([3,'b3-19'])
Z(z[0])
Z([3,'van-toast'])
Z(z[2])
Z(z[0])
Z([3,'van-dialog'])
Z(z[2])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx53_3);return __WXML_GLOBAL__.ops_cached.$gwx53_3
}
function gz$gwx53_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_4)return __WXML_GLOBAL__.ops_cached.$gwx53_4
__WXML_GLOBAL__.ops_cached.$gwx53_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cap-couponbox'])
Z([[7],[3,'wrapperStyle']])
Z([3,'couponbox cap-couponbox__card'])
Z([a,[3,'values '],[[2,'?:'],[[6],[[7],[3,'coupon']],[3,'ableUse']],[1,'values-color'],[1,'']]])
Z([[7],[3,'isYuanUnit']])
Z([[2,'!'],[[7],[3,'isYuanUnit']]])
Z([3,'couponbox__block couponbox__action'])
Z([[2,'!'],[[6],[[7],[3,'coupon']],[3,'couponId']]])
Z([[4],[[5],[1,'mobile']]])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[10])
Z([[9],[[8],'next',[[9],[[8],'en',[1,'sendCoupon']],[[8],'args',[[4],[[5],[[7],[3,'coupon']]]]]]],[[8],'fail',[[8],'en',[1,'handleAuthorizeFail']]]])
Z([[7],[3,'kdtId']])
Z([3,'coupon-addon-extra'])
Z([[6],[[7],[3,'coupon']],[3,'ableUse']])
Z([3,'item'])
Z([[6],[[7],[3,'coupon']],[3,'allAbleCartGoods']])
Z([3,'skuId'])
Z(z[10])
Z([3,'cart-item'])
Z([[8],'tap',[[9],[[8],'en',[1,'clickItem']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z(z[9])
Z([[6],[[7],[3,'themeColors']],[3,'general']])
Z([3,'item-check'])
Z([3,'16px'])
Z([[6],[[7],[3,'item']],[3,'selectState']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'satisfy']]],[[6],[[7],[3,'coupon']],[3,'couponId']]],[[6],[[7],[3,'coupon']],[3,'ableUse']]])
Z(z[10])
Z([a,[1,'extra-action'],[3,' '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'coupon']],[3,'allAbleCartGoods']],[3,'length']],[1,4]],[1,'shadow'],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'goToAddOnPage']],[[8],'args',[[4],[[5],[[7],[3,'coupon']]]]]]])
Z(z[9])
Z([3,'arrow'])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx53_4);return __WXML_GLOBAL__.ops_cached.$gwx53_4
}
function gz$gwx53_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_5)return __WXML_GLOBAL__.ops_cached.$gwx53_5
__WXML_GLOBAL__.ops_cached.$gwx53_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'close-icon'])
Z([1,true])
Z([3,'coupon-popup'])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([3,'bottom'])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'coupon'])
Z([[7],[3,'couponList']])
Z([3,'couponId'])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[6],[[7],[3,'coupon']],[3,'couponId']])
Z([3,'false'])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'couponId']]],[1,'立即领取'],[1,'']])
Z([3,'coupon-card'])
Z([[7],[3,'coupon']])
Z([[6],[[7],[3,'coupon']],[3,'activityId']])
Z(z[22])
Z([[9],[[9],[[9],[[8],'sendCoupon',[[9],[[8],'en',[1,'handleSendCoupon']],[[8],'args',[[4],[[5],[[7],[3,'coupon']]]]]]],[[8],'clickItem',[[8],'en',[1,'clickItem']]]],[[8],'goToAddOnPage',[[8],'en',[1,'goToAddOnPage']]]],[[8],'toNavigate',[[8],'en',[1,'toNavigate']]]])
Z([[7],[3,'displayType']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'themeColors']])
Z([[7],[3,'themeStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_5);return __WXML_GLOBAL__.ops_cached.$gwx53_5
}
function gz$gwx53_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_6)return __WXML_GLOBAL__.ops_cached.$gwx53_6
__WXML_GLOBAL__.ops_cached.$gwx53_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[1,'border-bottom: 1px solid #EBEDF0;'],[3,'; '],[[7],[3,'themeStyle']]])
Z([[7],[3,'addOnCopywriting']])
Z([3,'_p'])
Z([3,'coupon-addon'])
Z([[8],'tap',[[8],'en',[1,'onPopupOpen']]])
Z([[6],[[7],[3,'couponAddOnData']],[3,'actionTagStr']])
Z([3,'_tic'])
Z([3,'arrow'])
Z([[2,'||'],[[7],[3,'isDirty']],[[7],[3,'showPopup']]])
Z(z[6])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[7],[3,'coupons']])
Z([[9],[[9],[[9],[[8],'close',[[8],'en',[1,'onPopupClose']]],[[8],'sendCoupon',[[8],'en',[1,'handleSendCoupon']]]],[[8],'clickItem',[[8],'en',[1,'onClickItem']]]],[[8],'toNavigate',[[8],'en',[1,'toNavigate']]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'loggers']])
Z([[7],[3,'showPopup']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_6);return __WXML_GLOBAL__.ops_cached.$gwx53_6
}
function gz$gwx53_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_7)return __WXML_GLOBAL__.ops_cached.$gwx53_7
__WXML_GLOBAL__.ops_cached.$gwx53_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'coupon-wrap'])
Z([[8],'tap',[[9],[[8],'en',[1,'setPopupVisible']],[[8],'args',[[4],[[5],[1,true]]]]]])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'topCouponList']])
Z([3,'id'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-12']])
Z([3,'_tic'])
Z([3,'coupon-tag'])
Z([[7],[3,'index']])
Z([[7],[3,'rmId']])
Z(z[8])
Z([3,'t-icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_7);return __WXML_GLOBAL__.ops_cached.$gwx53_7
}
function gz$gwx53_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_8)return __WXML_GLOBAL__.ops_cached.$gwx53_8
__WXML_GLOBAL__.ops_cached.$gwx53_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCouponBar']])
Z([[7],[3,'themeStyle']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-12']])
Z([3,'_tic'])
Z([[7],[3,'rmId']])
Z(z[2])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx53_8);return __WXML_GLOBAL__.ops_cached.$gwx53_8
}
function gz$gwx53_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_9)return __WXML_GLOBAL__.ops_cached.$gwx53_9
__WXML_GLOBAL__.ops_cached.$gwx53_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'border-radius: var(--theme-radius-dialog,20px) var(--theme-radius-dialog,20px) 0 0; min-height:50%; max-height:80%;'])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'show']])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'avlCouponList']])
Z(z[8])
Z([3,'couponbox cap-couponbox__card'])
Z([3,'values'])
Z([[6],[[7],[3,'coupon']],[3,'isYuanUnit']])
Z([[2,'!'],[[6],[[7],[3,'coupon']],[3,'isYuanUnit']]])
Z([3,'couponbox__block couponbox__action'])
Z([[2,'!'],[[6],[[7],[3,'coupon']],[3,'isAvailable']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-12']])
Z([[4],[[5],[1,'mobile']]])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'next',[[9],[[8],'en',[1,'handleAuthorizeNext']],[[8],'args',[[4],[[5],[[7],[3,'coupon']]]]]]],[[8],'fail',[[8],'en',[1,'handleAuthorizeFail']]]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_9);return __WXML_GLOBAL__.ops_cached.$gwx53_9
}
function gz$gwx53_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_10)return __WXML_GLOBAL__.ops_cached.$gwx53_10
__WXML_GLOBAL__.ops_cached.$gwx53_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_10);return __WXML_GLOBAL__.ops_cached.$gwx53_10
}
function gz$gwx53_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_11)return __WXML_GLOBAL__.ops_cached.$gwx53_11
__WXML_GLOBAL__.ops_cached.$gwx53_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showEmptyCart']])
Z([3,'cart-empty-block'])
Z([[7],[3,'themeStyle']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-6']])
Z([3,'_tic'])
Z([[7],[3,'rmId']])
Z([[2,'!'],[[7],[3,'isAuthProtocol']]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_11);return __WXML_GLOBAL__.ops_cached.$gwx53_11
}
function gz$gwx53_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_12)return __WXML_GLOBAL__.ops_cached.$gwx53_12
__WXML_GLOBAL__.ops_cached.$gwx53_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-tip'])
Z([3,'_tic'])
Z([[7],[3,'isAuthProtocol']])
Z([[7],[3,'showDesc']])
Z(z[1])
Z([3,'_p'])
Z([3,'visit'])
Z([[8],'tap',[[8],'en',[1,'goNative']]])
Z(z[1])
Z(z[5])
Z(z[6])
Z([[8],'tap',[[8],'en',[1,'getCartGoodsList']]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_12);return __WXML_GLOBAL__.ops_cached.$gwx53_12
}
function gz$gwx53_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_13)return __WXML_GLOBAL__.ops_cached.$gwx53_13
__WXML_GLOBAL__.ops_cached.$gwx53_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_13);return __WXML_GLOBAL__.ops_cached.$gwx53_13
}
function gz$gwx53_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_14)return __WXML_GLOBAL__.ops_cached.$gwx53_14
__WXML_GLOBAL__.ops_cached.$gwx53_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'goods-item goods-item_invalid'])
Z([[8],'tap',[[9],[[8],'en',[1,'toGoodsDetail']],[[8],'et',[1,'stop']]]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-9']])
Z([3,'_tic'])
Z([[7],[3,'rmId']])
Z([3,'goods-item--right'])
Z(z[4])
Z([[2,'!'],[[6],[[7],[3,'recommendList']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'goods']],[3,'settlementRule']],[[6],[[7],[3,'GOODS_TAG_MAP']],[[7],[3,'goodsSettlementMark']]]])
Z([[6],[[7],[3,'goods']],[3,'errorMsg']])
Z(z[4])
Z(z[0])
Z([3,'recommend-goods'])
Z([[8],'toGoodsDetail',[[8],'en',[1,'toGoodsRoute']]])
Z([[7],[3,'recommendList']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_14);return __WXML_GLOBAL__.ops_cached.$gwx53_14
}
function gz$gwx53_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_15)return __WXML_GLOBAL__.ops_cached.$gwx53_15
__WXML_GLOBAL__.ops_cached.$gwx53_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleItemDelete']]])
Z([1,64])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-9']])
Z(z[1])
Z(z[2])
Z([[8],'toGoodsDetail',[[8],'en',[1,'toGoodsDetail']]])
Z([[7],[3,'goods']])
Z([[7],[3,'rmId']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_15);return __WXML_GLOBAL__.ops_cached.$gwx53_15
}
function gz$gwx53_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_16)return __WXML_GLOBAL__.ops_cached.$gwx53_16
__WXML_GLOBAL__.ops_cached.$gwx53_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'unavailableItems']])
Z(z[0])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-9']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'cartId']])
Z([[6],[[7],[3,'item']],[3,'goodsId']])
Z([[7],[3,'index']])
Z([[9],[[8],'itemDelete',[[8],'en',[1,'handleItemDelete']]],[[8],'toGoodsDetail',[[8],'en',[1,'toGoodsDetail']]]])
Z([[7],[3,'item']])
Z([[7],[3,'rmId']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_16);return __WXML_GLOBAL__.ops_cached.$gwx53_16
}
function gz$gwx53_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_17)return __WXML_GLOBAL__.ops_cached.$gwx53_17
__WXML_GLOBAL__.ops_cached.$gwx53_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-9']])
Z([3,'_tic'])
Z([[7],[3,'rmId']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_17);return __WXML_GLOBAL__.ops_cached.$gwx53_17
}
function gz$gwx53_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_18)return __WXML_GLOBAL__.ops_cached.$gwx53_18
__WXML_GLOBAL__.ops_cached.$gwx53_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_18);return __WXML_GLOBAL__.ops_cached.$gwx53_18
}
function gz$gwx53_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_19)return __WXML_GLOBAL__.ops_cached.$gwx53_19
__WXML_GLOBAL__.ops_cached.$gwx53_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z([1,false])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onConfirm']]]])
Z([[7],[3,'show']])
Z(z[4])
Z(z[4])
Z([[6],[[7],[3,'displayData']],[3,'title']])
Z([1,true])
Z([3,'keep__container'])
Z([3,'keep__items'])
Z([[2,'==='],[[7],[3,'type']],[1,'FORMAT']])
Z([3,'keep__text'])
Z([[6],[[7],[3,'format']],[3,'prefix']])
Z([[6],[[7],[3,'format']],[3,'value']])
Z([[6],[[7],[3,'format']],[3,'suffix']])
Z([[2,'==='],[[7],[3,'type']],[1,'PLAIN_TEXT']])
Z([[7],[3,'hint']])
Z([[2,'==='],[[7],[3,'type']],[1,'COUPON']])
Z([3,'keep__coupon--block'])
Z(z[19])
Z([[7],[3,'loading']])
Z(z[1])
Z([[2,'==='],[[7],[3,'type']],[1,'TAG_LIST']])
Z(z[19])
Z([[6],[[7],[3,'tags']],[3,'length']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'tags']])
Z(z[28])
Z(z[1])
Z([[7],[3,'themeGeneralAlpha10Color']])
Z([3,'keep__tag'])
Z(z[10])
Z(z[1])
Z(z[2])
Z([3,'keep__button--continue'])
Z([[7],[3,'btnCustomStyle']])
Z([[8],'tap',[[8],'en',[1,'onConfirm']]])
Z(z[10])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_19);return __WXML_GLOBAL__.ops_cached.$gwx53_19
}
function gz$gwx53_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_20)return __WXML_GLOBAL__.ops_cached.$gwx53_20
__WXML_GLOBAL__.ops_cached.$gwx53_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'present-popup'])
Z([1,true])
Z([[7],[3,'wrapperStyle']])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([3,'body'])
Z([3,'bottom'])
Z(z[4])
Z(z[4])
Z([[7],[3,'show']])
Z([3,'goods'])
Z([[7],[3,'goodsList']])
Z([3,'skuId'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-13']])
Z([[7],[3,'activityId']])
Z(z[1])
Z(z[2])
Z(z[2])
Z([3,'border-radius: var(--theme-radius-card,16px); margin-bottom: 8px; overflow: hidden;'])
Z([[9],[[8],'changeItemChecked',[[8],'en',[1,'handleCheckedGoods']]],[[8],'changeSku',[[8],'en',[1,'handleChangeSku']]]])
Z([[7],[3,'goods']])
Z(z[4])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'checkedGoodsMap']],[[6],[[7],[3,'goods']],[3,'skuId']]]]])
Z(z[4])
Z([[2,'==='],[[7],[3,'selectablePresentNum']],[[6],[[7],[3,'goodsList']],[3,'length']]])
Z([3,'b3-14'])
Z([[7],[3,'disabledConfirm']])
Z(z[1])
Z(z[2])
Z([[7],[3,'themeGeneralColor']])
Z([3,'border-radius: var(--theme-radius-button,18px);color: #fff;height: 36px;width: 96px;'])
Z([[8],'tap',[[8],'en',[1,'handleConfirm']]])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx53_20);return __WXML_GLOBAL__.ops_cached.$gwx53_20
}
function gz$gwx53_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_21)return __WXML_GLOBAL__.ops_cached.$gwx53_21
__WXML_GLOBAL__.ops_cached.$gwx53_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shopTitle']])
Z([3,'shop-header'])
Z([3,'_p'])
Z([3,'shop-header__name'])
Z([[8],'tap',[[8],'en',[1,'goHome']]])
Z([3,'_tic'])
Z([3,'shop-header__name__shop-icon'])
Z([3,'#323233'])
Z([3,'shop-o'])
Z([3,'16px'])
Z(z[5])
Z(z[2])
Z([3,'shop-header__name__arrow-icon'])
Z([3,'#969799'])
Z([[8],'tap',[[9],[[8],'en',[1,'goHome']],[[8],'et',[1,'stop']]]])
Z([3,'arrow'])
Z([3,'14px'])
Z([[2,'&&'],[[7],[3,'isChainShop']],[[7],[3,'isSwitchOpen']]])
Z([[7],[3,'isWholesaler']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_21);return __WXML_GLOBAL__.ops_cached.$gwx53_21
}
function gz$gwx53_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_22)return __WXML_GLOBAL__.ops_cached.$gwx53_22
__WXML_GLOBAL__.ops_cached.$gwx53_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'formatPriceArr']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_22);return __WXML_GLOBAL__.ops_cached.$gwx53_22
}
function gz$gwx53_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_23)return __WXML_GLOBAL__.ops_cached.$gwx53_23
__WXML_GLOBAL__.ops_cached.$gwx53_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([3,'dd-popup'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'z-index: 97 !important;'])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_23);return __WXML_GLOBAL__.ops_cached.$gwx53_23
}
function gz$gwx53_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_24)return __WXML_GLOBAL__.ops_cached.$gwx53_24
__WXML_GLOBAL__.ops_cached.$gwx53_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'separate-buy-popup'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z([[6],[[7],[3,'separateBuy']],[3,'show']])
Z(z[0])
Z(z[1])
Z([3,'icon'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'cross'])
Z([3,'index'])
Z([3,'goodItem'])
Z([[7],[3,'formattedData']])
Z(z[11])
Z([3,'cell'])
Z([[6],[[7],[3,'goodItem']],[3,'isHasHaiTao']])
Z([3,'cell-content'])
Z([[2,'>'],[[6],[[6],[[7],[3,'goodItem']],[3,'list']],[3,'length']],[1,3]])
Z(z[0])
Z(z[1])
Z([3,'button-wrap'])
Z([[8],'tap',[[9],[[8],'en',[1,'goPay']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z(z[0])
Z([3,'price'])
Z([[6],[[7],[3,'goodItem']],[3,'totalPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_24);return __WXML_GLOBAL__.ops_cached.$gwx53_24
}
function gz$gwx53_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_25)return __WXML_GLOBAL__.ops_cached.$gwx53_25
__WXML_GLOBAL__.ops_cached.$gwx53_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'showEmptyCart']]],[[7],[3,'dataLoaded']]])
Z([[6],[[7],[3,'rootClass']],[3,'root']])
Z([[2,'+'],[[7],[3,'themeStyle']],[[7],[3,'wrapperStyle']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-10']])
Z([3,'_tic'])
Z([3,'b3-16'])
Z([3,'cart-bottom-wrap'])
Z(z[4])
Z([3,'_p'])
Z([[7],[3,'iconCustomClass']])
Z([[8],'tap',[[8],'en',[1,'handleCheckAllGoods']]])
Z([[7],[3,'iconName']])
Z([3,'20px'])
Z([3,'right-container t-clearfix'])
Z([[2,'!'],[[7],[3,'isEditMode']]])
Z([3,'total-price'])
Z([3,'price-desc'])
Z([[7],[3,'isShowDiscountBar']])
Z(z[4])
Z([a,[3,'price-inner '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'cartBottomData']],[3,'totalPrice']],[1,0]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'cartBottomData']],[3,'totalPrice']])
Z([3,'discount-desc'])
Z(z[17])
Z(z[4])
Z(z[8])
Z([3,'discount-desc__tag'])
Z([3,'#f2f3f5'])
Z([[8],'tap',[[9],[[8],'en',[1,'clickDiscountDetail']],[[8],'args',[[4],[[5],[[2,'!'],[[7],[3,'discountDetailVisible']]]]]]]])
Z([3,'#323233'])
Z(z[4])
Z([[7],[3,'arrowClassName']])
Z(z[4])
Z(z[8])
Z([1,true])
Z([[7],[3,'submitBtnClass']])
Z([[8],'tap',[[8],'en',[1,'handleBtnTap']]])
Z([[2,'!'],[[7],[3,'totalNum']]])
Z([[7],[3,'loading']])
Z([[6],[[7],[3,'separateBuy']],[3,'show']])
Z(z[4])
Z(z[8])
Z(z[8])
Z([[9],[[8],'buy',[[8],'en',[1,'buyWithGoods']]],[[8],'closeSeparateBuyPopup',[[8],'en',[1,'handleCloseSeparateBuyPopup']]]])
Z([[7],[3,'separateBuy']])
Z([[7],[3,'themeCSS']])
Z(z[4])
Z(z[8])
Z([3,'discountDetailPopup'])
Z([[8],'clickDiscountDetail',[[8],'en',[1,'clickDiscountDetail']]])
Z([[6],[[7],[3,'cartBottomData']],[3,'goodsTotalPrice']])
Z([[6],[[7],[3,'cartBottomData']],[3,'promotionDetails']])
Z([[6],[[7],[3,'cartBottomData']],[3,'totalDiscount']])
Z(z[20])
Z([[7],[3,'discountDetailVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_25);return __WXML_GLOBAL__.ops_cached.$gwx53_25
}
function gz$gwx53_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_26)return __WXML_GLOBAL__.ops_cached.$gwx53_26
__WXML_GLOBAL__.ops_cached.$gwx53_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_26);return __WXML_GLOBAL__.ops_cached.$gwx53_26
}
function gz$gwx53_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_27)return __WXML_GLOBAL__.ops_cached.$gwx53_27
__WXML_GLOBAL__.ops_cached.$gwx53_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'themeCss']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'formatGoodsList']])
Z(z[1])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'themeGeneralColor']])
Z([3,'list'])
Z([[6],[[7],[3,'item']],[3,'goodsId']])
Z([[8],'change',[[9],[[8],'en',[1,'onChange']],[[8],'args',[[4],[[5],[[6],[[7],[3,'item']],[3,'goodsId']]]]]]])
Z([3,'exchange-label'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([3,'info'])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z(z[6])
Z([a,[3,'sku-info '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'thinSkus']],[3,'length']],[1,1]],[1,'multi-sku'],[1,'']]])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'handleClickSku']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'thinSkus']],[3,'length']],[1,1]])
Z(z[5])
Z([3,'multi-sku-icon'])
Z([3,'arrow-down'])
Z([3,'10px'])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'originalPrice']])
Z([[6],[[7],[3,'item']],[3,'exchangePrice']])
Z(z[0])
Z(z[5])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_27);return __WXML_GLOBAL__.ops_cached.$gwx53_27
}
function gz$gwx53_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_28)return __WXML_GLOBAL__.ops_cached.$gwx53_28
__WXML_GLOBAL__.ops_cached.$gwx53_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-price'])
Z([[6],[[7],[3,'formatPrice']],[1,1]])
Z([[7],[3,'formatOriginPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_28);return __WXML_GLOBAL__.ops_cached.$gwx53_28
}
function gz$gwx53_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_29)return __WXML_GLOBAL__.ops_cached.$gwx53_29
__WXML_GLOBAL__.ops_cached.$gwx53_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'em'])
Z([[7],[3,'themeCss']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'em__popup'])
Z([[7],[3,'customStyle']])
Z([[8],'closed',[[8],'en',[1,'closeExchangePop']]])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z(z[2])
Z(z[3])
Z([3,'close-btn'])
Z([[8],'tap',[[8],'en',[1,'closeExchangePop']]])
Z([3,'cross'])
Z([[6],[[7],[3,'goodsList']],[3,'length']])
Z([3,'em__body'])
Z([[7],[3,'fetchExchangeListIng']])
Z(z[2])
Z([3,'em__loading'])
Z([3,'spinner'])
Z([[7],[3,'getListError']])
Z(z[2])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[7],[3,'currentSelectedSku']])
Z([[9],[[9],[[9],[[8],'updateGoodsListData',[[8],'en',[1,'updateGoodsListData']]],[[8],'toGoodsDetail',[[8],'en',[1,'toGoodsDetail']]]],[[8],'closeSku',[[8],'en',[1,'closeSku']]]],[[8],'changeSkuShow',[[8],'en',[1,'changeSkuShow']]]])
Z([[7],[3,'goodsList']])
Z([[7],[3,'supportMulti']])
Z(z[1])
Z([[7],[3,'themeGeneralColor']])
Z(z[2])
Z(z[3])
Z([3,'confirm-btn'])
Z([[8],'tap',[[8],'en',[1,'onAddToCart']]])
Z([[7],[3,'btnLoading']])
Z(z[19])
Z(z[2])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_29);return __WXML_GLOBAL__.ops_cached.$gwx53_29
}
function gz$gwx53_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_30)return __WXML_GLOBAL__.ops_cached.$gwx53_30
__WXML_GLOBAL__.ops_cached.$gwx53_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'!'],[[7],[3,'onlyShowExchange']]],[1,'ai'],[1,'']])
Z([[2,'!'],[[7],[3,'onlyShowExchange']]])
Z([3,'ai-container'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'iconColor']])
Z([3,'ai__checkbox'])
Z([[8],'tap',[[9],[[8],'en',[1,'chooseAllActivityGoods']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'iconName']])
Z([3,'20px'])
Z(z[4])
Z([3,'ai__text-wrap'])
Z([[8],'tap',[[8],'en',[1,'clickActivityText']]])
Z([3,'index'])
Z([3,'tag'])
Z([[6],[[7],[3,'activityInfo']],[3,'activityTags']])
Z(z[13])
Z(z[3])
Z([3,'ai__tag'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[19])
Z([[7],[3,'canShowPopup']])
Z(z[3])
Z(z[4])
Z([3,'#969799'])
Z(z[12])
Z([3,'info-o'])
Z([3,'14px'])
Z([[7],[3,'activityBtnTxt']])
Z(z[4])
Z([3,'ai__tips theme-color'])
Z([[8],'tap',[[8],'en',[1,'toActivityUrl']]])
Z(z[3])
Z([3,'ai__icon'])
Z([3,'arrow'])
Z(z[3])
Z(z[21])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-3']])
Z([[7],[3,'activityInfo']])
Z(z[3])
Z(z[4])
Z([[8],'close',[[8],'en',[1,'closeUmpPopup']]])
Z([[7],[3,'rmId']])
Z([[7],[3,'showPopup']])
Z([[7],[3,'themeColors']])
Z([[7],[3,'themeCss']])
Z([[7],[3,'themeGeneralAlpha10Color']])
Z([[7],[3,'themeGeneralColor']])
Z([[7],[3,'themeTag']])
Z(z[3])
Z([[7],[3,'activityId']])
Z(z[37])
Z([[7],[3,'exchangeModalDesc']])
Z(z[50])
Z([1,24])
Z(z[3])
Z(z[4])
Z(z[4])
Z([[9],[[8],'close',[[8],'en',[1,'handleCloseExchangeModal']]],[[8],'addCart',[[8],'en',[1,'handleExchangeSucceed']]]])
Z([[7],[3,'showExchangeModal']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'plusBuyGoods']])
Z(z[42])
Z(z[45])
Z(z[47])
})(__WXML_GLOBAL__.ops_cached.$gwx53_30);return __WXML_GLOBAL__.ops_cached.$gwx53_30
}
function gz$gwx53_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_31)return __WXML_GLOBAL__.ops_cached.$gwx53_31
__WXML_GLOBAL__.ops_cached.$gwx53_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'orderSuccessCounter']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_31);return __WXML_GLOBAL__.ops_cached.$gwx53_31
}
function gz$gwx53_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_32)return __WXML_GLOBAL__.ops_cached.$gwx53_32
__WXML_GLOBAL__.ops_cached.$gwx53_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'ai'])
Z([[7],[3,'customPopupStyle']])
Z([[8],'close',[[8],'en',[1,'handlePopupClose']]])
Z([3,'body'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showPopup']])
Z([[7],[3,'themeCss']])
Z([3,'index'])
Z([3,'tag'])
Z([[6],[[7],[3,'activityInfo']],[3,'activityTags']])
Z(z[10])
Z(z[0])
Z([3,'ai__tag'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx53_32);return __WXML_GLOBAL__.ops_cached.$gwx53_32
}
function gz$gwx53_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_33)return __WXML_GLOBAL__.ops_cached.$gwx53_33
__WXML_GLOBAL__.ops_cached.$gwx53_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'combo-goods'])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'$emit']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[1,'open-combo-popup']]]]]])
Z([3,'_tic'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_33);return __WXML_GLOBAL__.ops_cached.$gwx53_33
}
function gz$gwx53_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_34)return __WXML_GLOBAL__.ops_cached.$gwx53_34
__WXML_GLOBAL__.ops_cached.$gwx53_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([[7],[3,'customPopupStyle']])
Z([[9],[[8],'touchmove',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]],[[8],'clickOverlay',[[8],'en',[1,'closePopup']]]])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showPopup']])
Z([3,'popup-content'])
Z(z[1])
Z([3,'close-icon'])
Z([[8],'tap',[[8],'en',[1,'closePopup']]])
Z(z[0])
Z([3,'cross'])
Z([3,'18'])
Z([3,'group'])
Z([[7],[3,'comboDetail']])
Z([3,'id'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'group']],[3,'subComboList']])
Z(z[18])
Z([3,'right'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'skuDescArr']],[[6],[[7],[3,'item']],[3,'propDescArr']]])
Z([3,'sku'])
Z([3,'i'])
Z([3,'skuItem'])
Z([[6],[[7],[3,'item']],[3,'skuDescArr']])
Z(z[25])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'propDescArr']],[3,'length']],[[2,'!=='],[[7],[3,'i']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'skuDescArr']],[3,'length']],[1,1]]]])
Z(z[25])
Z([3,'propItem'])
Z([[6],[[7],[3,'item']],[3,'propDescArr']])
Z(z[25])
Z([[2,'!=='],[[7],[3,'i']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'propDescArr']],[3,'length']],[1,1]]])
Z(z[0])
Z([3,'cart-goods__price theme-color'])
Z([[6],[[7],[3,'item']],[3,'price']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_34);return __WXML_GLOBAL__.ops_cached.$gwx53_34
}
function gz$gwx53_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_35)return __WXML_GLOBAL__.ops_cached.$gwx53_35
__WXML_GLOBAL__.ops_cached.$gwx53_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'goods-item__inner'])
Z([[8],'tap',[[9],[[8],'en',[1,'handleGoodsImgTap']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'themeStyle']])
Z([3,'goods-item--right'])
Z([[2,'!'],[[7],[3,'editMode']]])
Z([[2,'&&'],[[6],[[7],[3,'goods']],[3,'settlementRule']],[[7],[3,'goodsTitleTag']]])
Z([3,'_tic'])
Z([[2,'!'],[[6],[[7],[3,'goods']],[3,'revive']]])
Z([[6],[[7],[3,'goods']],[3,'sku']])
Z(z[0])
Z([a,[1,'goods-sku-container'],[3,' '],[[2,'?:'],[[2,'!'],[[7],[3,'isCanChangeSku']]],[1,'goods-sku-container-normal'],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'handleChangeGoodsSku']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'isCanChangeSku']])
Z(z[7])
Z([3,'goods-sku-arrow'])
Z([3,'arrow-down'])
Z([3,'goods-into-bottom'])
Z([3,'cart-goods__secured-container'])
Z([[2,'&&'],[[6],[[7],[3,'goods']],[3,'yzGuarantee']],[[2,'==='],[[6],[[7],[3,'goods']],[3,'hideGuarantee']],[1,false]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'goods']],[3,'yzGuarantee']],[[2,'==='],[[6],[[7],[3,'goods']],[3,'hideGuarantee']],[1,false]]],[[6],[[7],[3,'goods']],[3,'isSevenDayUnconditionalReturn']]])
Z([[6],[[7],[3,'goods']],[3,'isSevenDayUnconditionalReturn']])
Z([[2,'&&'],[[6],[[7],[3,'goodsTagList']],[3,'length']],[[2,'!'],[[7],[3,'isEduIosOnlineGoods']]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'goodsTagList']])
Z(z[23])
Z(z[7])
Z([3,'goods-tags__tag'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[29])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isEduIosOnlineGoods']]],[[2,'||'],[[2,'||'],[[7],[3,'stockLimitText']],[[7],[3,'startSaleNumAndLimitDesc']]],[[7],[3,'cutPriceDesc']]]])
Z([3,'cart-goods__message-tips'])
Z([[2,'!'],[[2,'!'],[[7],[3,'stockLimitText']]]])
Z([[7],[3,'startSaleNumAndLimitDesc']])
Z(z[33])
Z([[2,'!'],[[2,'!'],[[7],[3,'cutPriceDesc']]]])
Z([[2,'&&'],[[2,'||'],[[7],[3,'stockLimitText']],[[7],[3,'startSaleNumAndLimitDesc']]],[[7],[3,'isShowCutPriceDescDivider']]])
Z([3,'cart-goods__goods-message'])
Z([[7],[3,'isNotStartSold']])
Z(z[7])
Z(z[0])
Z([[8],'hideCountdown',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'hide-count-down']]]]]])
Z([[6],[[7],[3,'goods']],[3,'startSoldTime']])
Z([[7],[3,'presaleDate']])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'goods']],[3,'tariffPriceText']]]],[[2,'!'],[[7],[3,'isEduIosOnlineGoods']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'goods']],[3,'price']],[1,null]],[[2,'>='],[[6],[[7],[3,'goods']],[3,'price']],[1,0]]],[[2,'!'],[[7],[3,'isEduIosOnlineGoods']]]])
Z([a,[1,'goods-bottom'],z[11][2],[[2,'?:'],[[7],[3,'isCanStepper']],[1,'align-top'],[1,'']]])
Z(z[7])
Z([[2,'?:'],[[7],[3,'showEstimatedPrice']],[[6],[[7],[3,'goods']],[3,'estimatedPrice']],[1,'']])
Z([[6],[[7],[3,'goods']],[3,'originPrice']])
Z([[2,'?:'],[[7],[3,'isCanStepper']],[1,'display: block;margin-left: 0;margin-top: 4px;'],[1,'']])
Z([[6],[[7],[3,'goods']],[3,'price']])
Z([3,'goods-num'])
Z([[7],[3,'isCanStepperFormater']])
Z(z[7])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z([3,'stepper'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'tap',[[9],[[8],'en',[1,'noopFn']],[[8],'et',[1,'stop']]]],[[8],'plus',[[8],'en',[1,'handleStepPlus']]]],[[8],'minus',[[8],'en',[1,'handleStepMinus']]]],[[8],'change',[[8],'en',[1,'handleStepChange']]]],[[8],'overlimit',[[8],'en',[1,'handleStepOverLimit']]]],[[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]]])
Z([[7],[3,'stepperDisableMinus']])
Z([[7],[3,'stepperDisablePlus']])
Z([1,true])
Z([1,false])
Z([[7],[3,'goodsLimitNum']])
Z([3,'1'])
Z(z[68])
Z([[7],[3,'goodsNum']])
Z(z[7])
Z([[2,'&&'],[[7],[3,'comboDetail']],[[6],[[7],[3,'comboDetail']],[3,'length']]])
Z(z[7])
Z(z[0])
Z(z[0])
Z([[7],[3,'comboDetail']])
Z([[9],[[8],'openComboPopup',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'open-combo-popup']]]]]],[[8],'changeSwipeStatus',[[8],'en',[1,'changeSwipeStatus']]]])
Z(z[7])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_35);return __WXML_GLOBAL__.ops_cached.$gwx53_35
}
function gz$gwx53_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_36)return __WXML_GLOBAL__.ops_cached.$gwx53_36
__WXML_GLOBAL__.ops_cached.$gwx53_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'formatPrice']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_36);return __WXML_GLOBAL__.ops_cached.$gwx53_36
}
function gz$gwx53_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_37)return __WXML_GLOBAL__.ops_cached.$gwx53_37
__WXML_GLOBAL__.ops_cached.$gwx53_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_37);return __WXML_GLOBAL__.ops_cached.$gwx53_37
}
function gz$gwx53_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_38)return __WXML_GLOBAL__.ops_cached.$gwx53_38
__WXML_GLOBAL__.ops_cached.$gwx53_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'selectablePresents']],[3,'length']])
Z([3,'present'])
Z([[7],[3,'isCanSelect']])
Z(z[2])
Z([3,'_p'])
Z([3,'present__pick'])
Z([[8],'tap',[[9],[[8],'en',[1,'handlePickPresent']],[[8],'et',[1,'stop']]]])
Z([3,'_tic'])
Z([3,'present__pick-icon'])
Z([3,'arrow'])
Z([3,'goods'])
Z([[7],[3,'presentList']])
Z([3,'skuId'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-8']])
Z([[7],[3,'activityId']])
Z(z[7])
Z(z[4])
Z([[8],'changeSku',[[8],'en',[1,'handleChangeSku']]])
Z([[7],[3,'goods']])
Z([1,false])
Z([3,'b3-14'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_38);return __WXML_GLOBAL__.ops_cached.$gwx53_38
}
function gz$gwx53_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_39)return __WXML_GLOBAL__.ops_cached.$gwx53_39
__WXML_GLOBAL__.ops_cached.$gwx53_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shopGoods']],[3,'goodsGroupList']])
Z([3,'valid-goods'])
Z([[7],[3,'themeStyle']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[4])
Z([[9],[[8],'load',[[8],'en',[1,'getLoadGoodsList']]],[[8],'obReloaded',[[8],'en',[1,'obReload']]]])
Z([[7],[3,'finished']])
Z([3,' '])
Z([1,true])
Z([[7],[3,'loadLoading']])
Z([[7],[3,'listObNeedReLoad']])
Z([3,'goodsGroupIndex'])
Z([3,'goodsGroup'])
Z([[7],[3,'loadGoodsList']])
Z([3,'uniqId'])
Z([3,'goods-group'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-8']])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[[6],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[3,'activityId']]],[1,0]])
Z([[7],[3,'goodsGroupIndex']])
Z([[9],[[9],[[9],[[8],'changeGoodsSku',[[8],'en',[1,'handleChangeGoodsSku']]],[[8],'refreshCartGoodsList',[[8],'en',[1,'refreshCartGoodsList']]]],[[8],'onPresentPopupShow',[[8],'en',[1,'handleChangePresentPopup']]]],[[8],'changePresentSku',[[8],'en',[1,'handleChangePresentSku']]]])
Z([[7],[3,'goodsGroup']])
Z(z[24])
Z([[7],[3,'rmId']])
Z(z[3])
Z([3,'van-dialog'])
Z(z[3])
Z([3,'combo-detail-popup'])
Z(z[17])
Z([[7],[3,'cartActivityInfo']])
Z(z[3])
Z(z[4])
Z([[8],'close',[[8],'en',[1,'handleCloseCartActivityPopup']]])
Z([3,'b3-3'])
Z([[7],[3,'showCartActivityPopup']])
Z(z[17])
Z([[7],[3,'currentActivityInfo']])
Z(z[3])
Z(z[4])
Z([[7],[3,'checkedGoodsList']])
Z([[8],'refreshCartGoodsList',[[8],'en',[1,'refreshCartGoodsList']]])
Z([[7],[3,'currentActivityGoodsList']])
Z([[7],[3,'isEditing']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'logger']])
Z([[7],[3,'offlineId']])
Z(z[9])
Z(z[38])
Z([[7],[3,'themeColors']])
Z([[7],[3,'themeCSS']])
Z([[7],[3,'themeGeneralAlpha10Color']])
Z([[7],[3,'themeGeneralColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_39);return __WXML_GLOBAL__.ops_cached.$gwx53_39
}
function gz$gwx53_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_40)return __WXML_GLOBAL__.ops_cached.$gwx53_40
__WXML_GLOBAL__.ops_cached.$gwx53_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowCustomGoodsListHeader']])
Z([3,'_tic'])
Z([[2,'&&'],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[[2,'!'],[[7],[3,'isShowCustomGoodsListHeader']]]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-8']])
Z([[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']])
Z(z[1])
Z([3,'_p'])
Z(z[6])
Z([[7],[3,'checkedGoodsList']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[[6],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[3,'activityId']]],[1,0]])
Z([[7],[3,'goodsGroupIndex']])
Z([[9],[[8],'changeItemChecked',[[9],[[8],'en',[1,'handleItemChecked']],[[8],'args',[[4],[[5],[[5],[[7],[3,'goodsIndex']]],[[7],[3,'goodsGroupIndex']]]]]]],[[8],'refreshCartGoodsList',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'refresh-cart-goods-list']]]]]]])
Z([[6],[[7],[3,'goodsGroup']],[3,'goodsList']])
Z([[7],[3,'isEditing']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'logger']])
Z([[7],[3,'offlineId']])
Z([3,'b3-3'])
Z([[7],[3,'themeColors']])
Z([[7],[3,'themeCSS']])
Z([[7],[3,'themeGeneralAlpha10Color']])
Z([[7],[3,'themeGeneralColor']])
Z([[7],[3,'isShowCustomGoodsItem']])
Z([3,'goodsIndex'])
Z([3,'goods'])
Z(z[12])
Z([3,'goodsId'])
Z(z[3])
Z(z[1])
Z([[7],[3,'goods']])
Z(z[17])
Z(z[23])
Z(z[3])
Z(z[1])
Z(z[6])
Z(z[6])
Z(z[6])
Z(z[6])
Z(z[6])
Z(z[6])
Z(z[6])
Z(z[6])
Z(z[6])
Z([[6],[[7],[3,'goods']],[3,'cartId']])
Z([[6],[[7],[3,'goods']],[3,'goodsId']])
Z([[7],[3,'goodsIndex']])
Z([3,'goods-group__goods-item'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'itemChecked',[[9],[[8],'en',[1,'handleItemChecked']],[[8],'args',[[4],[[5],[[5],[[7],[3,'goodsIndex']]],[[7],[3,'goodsGroupIndex']]]]]]],[[8],'itemNumChange',[[9],[[8],'en',[1,'handleItemNumChange']],[[8],'args',[[4],[[5],[[5],[[7],[3,'goodsIndex']]],[[7],[3,'goodsGroupIndex']]]]]]]],[[8],'itemNumChangeLogger',[[8],'en',[1,'handleItemNumChangeLogger']]]],[[8],'itemDelete',[[9],[[8],'en',[1,'handleItemDelete']],[[8],'args',[[4],[[5],[[5],[[7],[3,'goodsIndex']]],[[7],[3,'goodsGroupIndex']]]]]]]],[[8],'changeGoodsSku',[[8],'en',[1,'handleChangeGoodsSku']]]],[[8],'openComboPopup',[[9],[[8],'en',[1,'openComboPopup']],[[8],'args',[[4],[[5],[[7],[3,'goods']]]]]]]],[[8],'toGoodsDetail',[[8],'en',[1,'toGoodsDetail']]]],[[8],'hideCountDown',[[8],'en',[1,'hideCountDown']]]],[[8],'goodsImgLoad',[[9],[[8],'en',[1,'onGoodsImgLoad']],[[8],'args',[[4],[[5],[[5],[[7],[3,'goodsGroupIndex']]],[[7],[3,'goodsIndex']]]]]]]])
Z(z[13])
Z(z[29])
Z(z[10])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']]]])
Z([[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isEditing']]],[[7],[3,'isIOS']]],[[2,'==='],[[6],[[7],[3,'goods']],[3,'goodsType']],[1,31]]],[[6],[[7],[3,'goods']],[3,'bizExtension']]],[[6],[[6],[[7],[3,'goods']],[3,'bizExtension']],[3,'cartBizMark']]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'goods']],[3,'bizExtension']],[3,'cartBizMark']],[3,'isOnlineCourse']],[1,'1']]]])
Z([[2,'!'],[[2,'!'],[[2,'?:'],[[7],[3,'isEditing']],[[6],[[7],[3,'editCheckedGoods']],[[2,'+'],[[6],[[7],[3,'goods']],[3,'cartId']],[1,'']]],[[6],[[7],[3,'goods']],[3,'checked']]]]])
Z(z[15])
Z([[7],[3,'rmId']])
Z([[7],[3,'showEstimatedPrice']])
Z(z[18])
Z(z[20])
Z(z[21])
Z([[7],[3,'themeStyle']])
Z([[7],[3,'themeTag']])
Z([[2,'&&'],[[6],[[7],[3,'goodsGroup']],[3,'goodsList']],[[6],[[6],[[7],[3,'goodsGroup']],[3,'goodsList']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfoList']],[[2,'>'],[[6],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfoList']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([3,'groupActivityInfo'])
Z([[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfoList']])
Z(z[64])
Z(z[3])
Z([[6],[[7],[3,'groupActivityInfo']],[3,'activityId']])
Z(z[1])
Z(z[6])
Z(z[6])
Z([[7],[3,'canSelectPresent']])
Z([[9],[[8],'onShow',[[8],'en',[1,'handleChangePresentPopup']]],[[8],'changeSku',[[8],'en',[1,'handleChangePresentSku']]]])
Z([[7],[3,'groupActivityInfo']])
Z([[6],[[7],[3,'presentData']],[[6],[[7],[3,'groupActivityInfo']],[3,'activityId']]])
Z(z[55])
Z(z[21])
Z(z[1])
Z(z[4])
Z(z[3])
Z([[6],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[3,'activityId']])
Z(z[1])
Z(z[6])
Z(z[6])
Z(z[73])
Z(z[74])
Z(z[4])
Z([[6],[[7],[3,'presentData']],[[2,'&&'],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[[6],[[6],[[7],[3,'goodsGroup']],[3,'groupActivityInfo']],[3,'activityId']]]])
Z(z[55])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx53_40);return __WXML_GLOBAL__.ops_cached.$gwx53_40
}
function gz$gwx53_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_41)return __WXML_GLOBAL__.ops_cached.$gwx53_41
__WXML_GLOBAL__.ops_cached.$gwx53_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleItemDelete']]])
Z([[7],[3,'swipeDisabled']])
Z([[2,'?:'],[[7],[3,'isCanDelete']],[1,64],[1,0]])
Z([3,'goods-item-container'])
Z([[7],[3,'isCanChoose']])
Z(z[1])
Z(z[2])
Z([[7],[3,'iconColor']])
Z([[7],[3,'iconStyle']])
Z([[8],'tap',[[9],[[8],'en',[1,'handleCheckboxTap']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'iconName']])
Z([3,'20px'])
Z([[7],[3,'activityType']])
Z(z[1])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'itemNumChange',[[8],'en',[1,'handleItemNumChange']]],[[8],'itemNumChangeLogger',[[8],'en',[1,'handleItemNumChangeLogger']]]],[[8],'changeGoodsSku',[[8],'en',[1,'handleChangeGoodsSku']]]],[[8],'goodsImgClick',[[8],'en',[1,'goGoodsDetail']]]],[[8],'openComboPopup',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'open-combo-popup']]]]]]],[[8],'changeSwipeStatus',[[8],'en',[1,'changeSwipeStatus']]]],[[8],'hideCountDown',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'hide-count-down']]]]]]],[[8],'goodsImgLoad',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'goods-img-load']]]]]]])
Z([[7],[3,'editMode']])
Z([[7],[3,'goods']])
Z([[7],[3,'hideTag']])
Z([[7],[3,'isCanStepper']])
Z([[7],[3,'isInvalid']])
Z([[7],[3,'isSub']])
Z([[7],[3,'logger']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'editMode']]],[[7],[3,'showEstimatedPrice']]])
Z([[6],[[7],[3,'goods']],[3,'startSaleNum']])
Z([[7],[3,'themeColors']])
Z([[7],[3,'themeStyle']])
Z([[7],[3,'themeTag']])
Z([[7],[3,'isCanDelete']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_41);return __WXML_GLOBAL__.ops_cached.$gwx53_41
}
function gz$gwx53_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_42)return __WXML_GLOBAL__.ops_cached.$gwx53_42
__WXML_GLOBAL__.ops_cached.$gwx53_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'present-goods'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'isCanChoose']])
Z([3,'_p'])
Z([3,'present-goods__checkbox'])
Z([[8],'tap',[[9],[[8],'en',[1,'chooseGoods']],[[8],'et',[1,'stop']]]])
Z([3,'_tic'])
Z([[7],[3,'themeGeneralColor']])
Z([[7],[3,'iconStyle']])
Z([[7],[3,'iconName']])
Z([3,'18px'])
Z([[7],[3,'isInvalid']])
Z(z[3])
Z([3,'present-goods__card'])
Z([[8],'tap',[[8],'en',[1,'goToGoodsPage']]])
Z(z[11])
Z([3,'present-goods__img-wrap'])
Z([[2,'!'],[[7],[3,'isPop']]])
Z(z[6])
Z(z[11])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b3-14']])
Z(z[6])
Z([[7],[3,'rmId']])
Z([3,'present-goods__desc-wrap'])
Z([[7],[3,'goodsTitleTag']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isInvalid']]],[[7],[3,'skuStr']]])
Z(z[3])
Z([3,'present-goods__sku-container'])
Z([[8],'tap',[[9],[[8],'en',[1,'changeSku']],[[8],'et',[1,'stop']]]])
Z([[2,'!'],[[7],[3,'isRetailWeappScene']]])
Z(z[6])
Z([3,'arrow-down'])
Z(z[11])
Z(z[20])
Z(z[6])
Z([[7],[3,'isPop']])
Z([[2,'||'],[[6],[[7],[3,'goods']],[3,'originPrice']],[[6],[[7],[3,'goods']],[3,'goodsPrice']]])
Z([1,0])
Z(z[22])
Z([[2,'?:'],[[7],[3,'isPop']],[1,'#323233'],[[7],[3,'themeGeneralColor']]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_42);return __WXML_GLOBAL__.ops_cached.$gwx53_42
}
function gz$gwx53_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_43)return __WXML_GLOBAL__.ops_cached.$gwx53_43
__WXML_GLOBAL__.ops_cached.$gwx53_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-container'])
Z([[6],[[7],[3,'formatPrice']],[1,1]])
Z([[7],[3,'formatOriginPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_43);return __WXML_GLOBAL__.ops_cached.$gwx53_43
}
function gz$gwx53_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_44)return __WXML_GLOBAL__.ops_cached.$gwx53_44
__WXML_GLOBAL__.ops_cached.$gwx53_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_44);return __WXML_GLOBAL__.ops_cached.$gwx53_44
}
function gz$gwx53_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_45)return __WXML_GLOBAL__.ops_cached.$gwx53_45
__WXML_GLOBAL__.ops_cached.$gwx53_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'baseConfig']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[7],[3,'customStyle']])
Z([[9],[[9],[[9],[[8],'selected',[[8],'en',[1,'onSelect']]],[[8],'close',[[8],'en',[1,'onHideSku']]]],[[8],'submit',[[8],'en',[1,'doSubmit']]]],[[8],'custom',[[8],'en',[1,'onCustom']]]])
Z([[7],[3,'event']])
Z([[7],[3,'extraData']])
Z([[7],[3,'goods']])
Z([[7],[3,'initialSku']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'messageConfig']])
Z([[7],[3,'showSku']])
Z([[7],[3,'sku']])
Z([[7],[3,'skuConfig']])
Z([[6],[[7],[3,'goodsAttributesOpt']],[3,'show']])
Z(z[1])
Z(z[2])
Z([[8],'change',[[8],'en',[1,'onPluginsChange']]])
Z([[7],[3,'goodsAttributesOpt']])
Z([3,'sku-group-main'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_45);return __WXML_GLOBAL__.ops_cached.$gwx53_45
}
function gz$gwx53_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_46)return __WXML_GLOBAL__.ops_cached.$gwx53_46
__WXML_GLOBAL__.ops_cached.$gwx53_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[9],[[9],[[9],[[8],'custom',[[8],'en',[1,'onSkuCustom']]],[[8],'selected',[[8],'en',[1,'onSkuSelected']]]],[[8],'submit',[[8],'en',[1,'onSkuSubmit']]]],[[8],'hide',[[8],'en',[1,'onSkuHide']]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'presentSkuData']])
Z([[7],[3,'tradeSkuData']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_46);return __WXML_GLOBAL__.ops_cached.$gwx53_46
}
__WXML_GLOBAL__.ops_set.$gwx53=z;
__WXML_GLOBAL__.ops_init.$gwx53=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/trade-cart/@y-open/vt/dist/swipe-cell/index.wxml','./packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.wxml','./packages/trade-cart/cart/index.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.wxml','./packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.wxml','./packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.wxml','./packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.wxml','./packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.wxml','./packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.wxml','./packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_1()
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
var z=gz$gwx53_2()
var aL=_n('view')
_rz(z,aL,'class',0,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,1,e,s,gg)){tM.wxVkey=1
}
var bO=_mz(z,'a',['bind:_init',2,'bind:blur',1,'bind:focus',2,'bind:input',3,'class',4,'data-t',5,'disabled',6,'style',7,'type',8,'value',9],[],e,s,gg)
_(aL,bO)
var eN=_v()
_(aL,eN)
if(_oz(z,12,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(r,aL)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx53_3()
var xQ=_mz(z,'o',['bind:_init',0,'fixedBottom',1,'forbidCopyright',1,'isTabPage',2,'openCustomNav',3,'pageBgColor',4,'titleText',5],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,7,e,s,gg)){oR.wxVkey=1
}
var fS=_n('view')
_rz(z,fS,'style',8,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',9,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,10,e,s,gg)){hU.wxVkey=1
var e2=_mz(z,'a',['bind:_init',11,'nr',1,'rmId',2],[],e,s,gg)
_(hU,e2)
}
var oV=_v()
_(cT,oV)
if(_oz(z,14,e,s,gg)){oV.wxVkey=1
var b3=_mz(z,'b',['bind:_init',15,'nr',1,'rmId',2],[],e,s,gg)
_(oV,b3)
}
var cW=_v()
_(cT,cW)
if(_oz(z,18,e,s,gg)){cW.wxVkey=1
var o4=_mz(z,'c',['bind:_init',19,'nr',1,'rmId',2],[],e,s,gg)
_(cW,o4)
}
var oX=_v()
_(cT,oX)
if(_oz(z,22,e,s,gg)){oX.wxVkey=1
var x5=_mz(z,'d',['bind:_init',23,'nr',1,'rmId',2],[],e,s,gg)
_(oX,x5)
}
var lY=_v()
_(cT,lY)
if(_oz(z,26,e,s,gg)){lY.wxVkey=1
var o6=_mz(z,'e',['bind:_init',27,'nr',1,'rmId',2],[],e,s,gg)
_(lY,o6)
}
var aZ=_v()
_(cT,aZ)
if(_oz(z,30,e,s,gg)){aZ.wxVkey=1
var f7=_mz(z,'f',['bind:_init',31,'nr',1,'rmId',2],[],e,s,gg)
_(aZ,f7)
}
var t1=_v()
_(cT,t1)
if(_oz(z,34,e,s,gg)){t1.wxVkey=1
var c8=_mz(z,'g',['bind:_init',35,'nr',1,'rmId',2],[],e,s,gg)
_(t1,c8)
}
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
oV.wxXCkey=3
cW.wxXCkey=1
cW.wxXCkey=3
oX.wxXCkey=1
oX.wxXCkey=3
lY.wxXCkey=1
lY.wxXCkey=3
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
_(fS,cT)
var h9=_n('view')
_rz(z,h9,'class',38,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,39,e,s,gg)){o0.wxVkey=1
var tEB=_mz(z,'h',['bind:_init',40,'nr',1,'rmId',2],[],e,s,gg)
_(o0,tEB)
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,43,e,s,gg)){cAB.wxVkey=1
var eFB=_mz(z,'i',['bind:_init',44,'nr',1,'rmId',2],[],e,s,gg)
_(cAB,eFB)
}
var oBB=_v()
_(h9,oBB)
if(_oz(z,47,e,s,gg)){oBB.wxVkey=1
var bGB=_mz(z,'j',['bind:_init',48,'nr',1,'rmId',2],[],e,s,gg)
_(oBB,bGB)
}
var lCB=_v()
_(h9,lCB)
if(_oz(z,51,e,s,gg)){lCB.wxVkey=1
var oHB=_mz(z,'k',['bind:_init',52,'nr',1,'rmId',2],[],e,s,gg)
_(lCB,oHB)
}
var aDB=_v()
_(h9,aDB)
if(_oz(z,55,e,s,gg)){aDB.wxVkey=1
var xIB=_mz(z,'l',['bind:_init',56,'nr',1,'rmId',2],[],e,s,gg)
_(aDB,xIB)
}
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
oBB.wxXCkey=3
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
aDB.wxXCkey=3
_(fS,h9)
var oJB=_mz(z,'m',['bind:_init',59,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(fS,oJB)
var fKB=_mz(z,'n',['bind:_init',62,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(fS,fKB)
_(xQ,fS)
var cLB=_n('p')
_rz(z,cLB,'bind:_init',65,e,s,gg)
_(xQ,cLB)
oR.wxXCkey=1
_(r,xQ)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx53_4()
var oNB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',2,e,s,gg)
var oPB=_n('view')
_rz(z,oPB,'class',3,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,4,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,5,e,s,gg)){aRB.wxVkey=1
}
lQB.wxXCkey=1
aRB.wxXCkey=1
_(cOB,oPB)
var tSB=_n('view')
_rz(z,tSB,'class',6,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,7,e,s,gg)){eTB.wxVkey=1
var bUB=_mz(z,'user-authorize',['authTypeList',8,'bind:_init',1,'bind:fail',2,'bind:next',3,'data-t',4,'kdtId',5],[],e,s,gg)
_(eTB,bUB)
}
else{eTB.wxVkey=2
}
eTB.wxXCkey=1
eTB.wxXCkey=3
_(cOB,tSB)
_(oNB,cOB)
var oVB=_n('view')
_rz(z,oVB,'class',14,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,15,e,s,gg)){xWB.wxVkey=1
var fYB=_v()
_(xWB,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_mz(z,'view',['bind:tap',19,'class',1,'data-t',2],[],o2B,h1B,gg)
var a6B=_mz(z,'b',['bind:_init',22,'checkedColor',1,'customClass',2,'iconSize',3,'value',4],[],o2B,h1B,gg)
_(l5B,a6B)
_(c3B,l5B)
return c3B
}
fYB.wxXCkey=4
_2z(z,17,cZB,e,s,gg,fYB,'item','index','skuId')
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,27,e,s,gg)){oXB.wxVkey=1
var t7B=_mz(z,'view',['bind:tap',28,'class',1,'data-t',2],[],e,s,gg)
var e8B=_mz(z,'a',['bind:_init',31,'name',1,'size',2],[],e,s,gg)
_(t7B,e8B)
_(oXB,t7B)
}
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
_(oNB,oVB)
_(r,oNB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx53_5()
var o0B=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIconClass',1,'closeable',2,'customClass',3,'customStyle',4,'data-t',5,'position',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_mz(z,'b',['bind:_init',13,'bind:clickItem',1,'bind:goToAddOnPage',2,'bind:sendCoupon',3,'bind:to-navigate',4,'bottomRightIcon',5,'btnIcon',6,'btnText',7,'class',8,'coupon',9,'data-activity-id',10,'data-coupon',11,'data-t',12,'displayType',13,'kdtId',14,'themeColors',15,'themeStyle',16],[],cDC,fCC,gg)
_(hEC,cGC)
return hEC
}
xAC.wxXCkey=4
_2z(z,11,oBC,e,s,gg,xAC,'coupon','index','couponId')
_(r,o0B)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx53_6()
var lIC=_n('view')
_rz(z,lIC,'style',0,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,1,e,s,gg)){aJC.wxVkey=1
var eLC=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,5,e,s,gg)){bMC.wxVkey=1
var oNC=_mz(z,'a',['bind:_init',6,'name',1],[],e,s,gg)
_(bMC,oNC)
}
bMC.wxXCkey=1
bMC.wxXCkey=3
_(aJC,eLC)
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,8,e,s,gg)){tKC.wxVkey=1
var xOC=_mz(z,'b',['bind:_init',9,'bind:clickItem',1,'bind:close',2,'bind:sendCoupon',3,'bind:to-navigate',4,'couponList',5,'data-t',6,'kdtId',7,'loggers',8,'showPopup',9,'themeColors',10],[],e,s,gg)
_(tKC,xOC)
}
aJC.wxXCkey=1
aJC.wxXCkey=3
tKC.wxXCkey=1
tKC.wxXCkey=3
_(r,lIC)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx53_7()
var fQC=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var cRC=_v()
_(fQC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_v()
_(oVC,aXC)
if(_oz(z,7,cUC,oTC,gg)){aXC.wxVkey=1
var tYC=_mz(z,'a',['bind:_init',8,'class',1,'cloudIndex',2,'rmId',3],[],cUC,oTC,gg)
_(aXC,tYC)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
return oVC
}
cRC.wxXCkey=4
_2z(z,5,hSC,e,s,gg,cRC,'coupon','index','id')
var eZC=_mz(z,'b',['bind:_init',12,'class',1,'name',2],[],e,s,gg)
_(fQC,eZC)
_(r,fQC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx53_8()
var o2C=_v()
_(r,o2C)
if(_oz(z,0,e,s,gg)){o2C.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'style',1,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,2,e,s,gg)){o4C.wxVkey=1
var c6C=_mz(z,'a',['bind:_init',3,'rmId',1],[],e,s,gg)
_(o4C,c6C)
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,5,e,s,gg)){f5C.wxVkey=1
var h7C=_mz(z,'b',['bind:_init',6,'rmId',1],[],e,s,gg)
_(f5C,h7C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
f5C.wxXCkey=1
f5C.wxXCkey=3
_(o2C,x3C)
}
o2C.wxXCkey=1
o2C.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx53_9()
var c9C=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeable',1,'customStyle',2,'data-t',3,'position',4,'safeAreaInsetBottom',5,'show',6],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_n('view')
_rz(z,oFD,'class',12,tCD,aBD,gg)
var xGD=_n('view')
_rz(z,xGD,'class',13,tCD,aBD,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,14,tCD,aBD,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,15,tCD,aBD,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(oFD,xGD)
var cJD=_n('view')
_rz(z,cJD,'class',16,tCD,aBD,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,17,tCD,aBD,gg)){hKD.wxVkey=1
var oLD=_v()
_(hKD,oLD)
if(_oz(z,18,tCD,aBD,gg)){oLD.wxVkey=1
var cMD=_mz(z,'a',['authTypeList',19,'bind:_init',1,'bind:fail',2,'bind:next',3,'data-t',4,'kdtId',5,'rmId',6],[],tCD,aBD,gg)
_(oLD,cMD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
}
else{hKD.wxVkey=2
}
hKD.wxXCkey=1
hKD.wxXCkey=3
_(oFD,cJD)
_(eDD,oFD)
return eDD
}
o0C.wxXCkey=4
_2z(z,10,lAD,e,s,gg,o0C,'coupon','index','index')
_(r,c9C)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx53_10()
var lOD=_n('slot')
_(r,lOD)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx53_11()
var tQD=_v()
_(r,tQD)
if(_oz(z,0,e,s,gg)){tQD.wxVkey=1
var eRD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,3,e,s,gg)){bSD.wxVkey=1
var xUD=_mz(z,'a',['bind:_init',4,'rmId',1],[],e,s,gg)
_(bSD,xUD)
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,6,e,s,gg)){oTD.wxVkey=1
}
bSD.wxXCkey=1
bSD.wxXCkey=3
oTD.wxXCkey=1
_(tQD,eRD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx53_12()
var fWD=_n('view')
_rz(z,fWD,'class',0,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,2,e,s,gg)){cXD.wxVkey=1
var hYD=_v()
_(cXD,hYD)
if(_oz(z,3,e,s,gg)){hYD.wxVkey=1
}
var oZD=_mz(z,'a',['bind:_init',4,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(cXD,oZD)
hYD.wxXCkey=1
}
else{cXD.wxVkey=2
var c1D=_mz(z,'a',['bind:_init',8,'bind:tap',1,'customClass',2,'data-t',3],[],e,s,gg)
_(cXD,c1D)
}
cXD.wxXCkey=1
cXD.wxXCkey=3
cXD.wxXCkey=3
_(r,fWD)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx53_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx53_14()
var a4D=_mz(z,'view',['catch:tap',0,'class',1,'data-t',1],[],e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,3,e,s,gg)){t5D.wxVkey=1
var e6D=_mz(z,'a',['bind:_init',4,'rmId',1],[],e,s,gg)
_(t5D,e6D)
}
var b7D=_n('view')
_rz(z,b7D,'class',6,e,s,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,8,e,s,gg)){o8D.wxVkey=1
var x9D=_v()
_(o8D,x9D)
if(_oz(z,9,e,s,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,10,e,s,gg)){o0D.wxVkey=1
}
x9D.wxXCkey=1
o0D.wxXCkey=1
}
else{o8D.wxVkey=2
var fAE=_mz(z,'b',['bind:_init',11,'bind:to-goods-detail',1,'class',2,'data-t',3,'recommendList',4],[],e,s,gg)
_(o8D,fAE)
}
o8D.wxXCkey=1
o8D.wxXCkey=3
_(a4D,b7D)
t5D.wxXCkey=1
t5D.wxXCkey=3
_(r,a4D)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx53_15()
var hCE=_mz(z,'b',['asyncClose',0,'bind:_init',1,'bind:close',1,'data-t',2,'rightWidth',3],[],e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,5,e,s,gg)){oDE.wxVkey=1
var cEE=_mz(z,'a',['bind:_init',6,'bind:to-goods-detail',1,'data-t',2,'goods',3,'rmId',4],[],e,s,gg)
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
_(r,hCE)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx53_16()
var lGE=_v()
_(r,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_v()
_(bKE,xME)
if(_oz(z,4,eJE,tIE,gg)){xME.wxVkey=1
var oNE=_mz(z,'a',['bind:_init',5,'bind:item-delete',1,'bind:to-goods-detail',2,'cloudCartId',3,'cloudGoodsId',4,'cloudIndex',5,'data-t',6,'goods',7,'rmId',8],[],eJE,tIE,gg)
_(xME,oNE)
}
xME.wxXCkey=1
xME.wxXCkey=3
return bKE
}
lGE.wxXCkey=4
_2z(z,2,aHE,e,s,gg,lGE,'item','index','index')
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx53_17()
var cPE=_v()
_(r,cPE)
if(_oz(z,0,e,s,gg)){cPE.wxVkey=1
var hQE=_v()
_(cPE,hQE)
if(_oz(z,1,e,s,gg)){hQE.wxVkey=1
var oRE=_mz(z,'a',['bind:_init',2,'rmId',1],[],e,s,gg)
_(hQE,oRE)
}
hQE.wxXCkey=1
hQE.wxXCkey=3
}
cPE.wxXCkey=1
cPE.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx53_18()
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx53_19()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
var aVE=_mz(z,'a',['bind:_init',1,'bind:close',1,'bind:confirm',2,'closeOnClickOverlay',3,'data-t',4,'show',5,'showCancelButton',6,'showConfirmButton',7,'title',8,'useSlot',9],[],e,s,gg)
var tWE=_n('view')
_rz(z,tWE,'class',11,e,s,gg)
var oZE=_n('view')
_rz(z,oZE,'class',12,e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,13,e,s,gg)){x1E.wxVkey=1
var f3E=_n('view')
_rz(z,f3E,'class',14,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,15,e,s,gg)){c4E.wxVkey=1
}
var h5E=_v()
_(f3E,h5E)
if(_oz(z,16,e,s,gg)){h5E.wxVkey=1
}
var o6E=_v()
_(f3E,o6E)
if(_oz(z,17,e,s,gg)){o6E.wxVkey=1
}
c4E.wxXCkey=1
h5E.wxXCkey=1
o6E.wxXCkey=1
_(x1E,f3E)
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,18,e,s,gg)){o2E.wxVkey=1
var c7E=_v()
_(o2E,c7E)
if(_oz(z,19,e,s,gg)){c7E.wxVkey=1
}
c7E.wxXCkey=1
}
x1E.wxXCkey=1
o2E.wxXCkey=1
_(tWE,oZE)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,20,e,s,gg)){eXE.wxVkey=1
var o8E=_n('view')
_rz(z,o8E,'class',21,e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,22,e,s,gg)){l9E.wxVkey=1
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,23,e,s,gg)){a0E.wxVkey=1
var tAF=_n('c')
_rz(z,tAF,'bind:_init',24,e,s,gg)
_(a0E,tAF)
}
l9E.wxXCkey=1
a0E.wxXCkey=1
a0E.wxXCkey=3
_(eXE,o8E)
}
var bYE=_v()
_(tWE,bYE)
if(_oz(z,25,e,s,gg)){bYE.wxVkey=1
var eBF=_n('view')
var bCF=_v()
_(eBF,bCF)
if(_oz(z,26,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,27,e,s,gg)){oDF.wxVkey=1
var xEF=_v()
_(oDF,xEF)
var oFF=function(cHF,fGF,hIF,gg){
var cKF=_mz(z,'d',['bind:_init',32,'color',1,'customClass',2,'round',3],[],cHF,fGF,gg)
_(hIF,cKF)
return hIF
}
xEF.wxXCkey=4
_2z(z,30,oFF,e,s,gg,xEF,'item','index','index')
}
bCF.wxXCkey=1
oDF.wxXCkey=1
oDF.wxXCkey=3
_(bYE,eBF)
}
var oLF=_mz(z,'b',['bind:_init',36,'bind:tap',1,'customClass',2,'customStyle',3,'data-t',4,'round',5,'type',6],[],e,s,gg)
_(tWE,oLF)
eXE.wxXCkey=1
eXE.wxXCkey=3
bYE.wxXCkey=1
bYE.wxXCkey=3
_(aVE,tWE)
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx53_20()
var aNF=_v()
_(r,aNF)
if(_oz(z,0,e,s,gg)){aNF.wxVkey=1
var tOF=_mz(z,'c',['bind:_init',1,'bind:close',1,'class',2,'closeable',3,'customStyle',4,'data-t',5,'getContainer',6,'position',7,'round',8,'safeAreaInsetBottom',9,'show',10],[],e,s,gg)
var ePF=_n('view')
var oRF=_v()
_(ePF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_v()
_(cVF,oXF)
if(_oz(z,15,fUF,oTF,gg)){oXF.wxVkey=1
var cYF=_mz(z,'a',['activityId',16,'bind:_init',1,'bind:change-item-checked',2,'bind:change-sku',3,'customStyle',4,'data-t',5,'goods',6,'isCanChoose',7,'isChoose',8,'isPop',9,'mustChoose',10,'rmId',11],[],fUF,oTF,gg)
_(oXF,cYF)
}
oXF.wxXCkey=1
oXF.wxXCkey=3
return cVF
}
oRF.wxXCkey=4
_2z(z,13,xSF,e,s,gg,oRF,'goods','index','skuId')
var bQF=_v()
_(ePF,bQF)
if(_oz(z,28,e,s,gg)){bQF.wxVkey=1
}
var oZF=_mz(z,'b',['bind:_init',29,'bind:tap',1,'color',2,'customStyle',3,'data-t',4,'disabled',5],[],e,s,gg)
_(ePF,oZF)
bQF.wxXCkey=1
_(tOF,ePF)
_(aNF,tOF)
}
aNF.wxXCkey=1
aNF.wxXCkey=3
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx53_21()
var a2F=_v()
_(r,a2F)
if(_oz(z,0,e,s,gg)){a2F.wxVkey=1
var t3F=_n('view')
_rz(z,t3F,'class',1,e,s,gg)
var b5F=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var x7F=_mz(z,'a',['bind:_init',5,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(b5F,x7F)
var o8F=_mz(z,'a',['bind:_init',10,'catch:tap',1,'class',2,'color',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(b5F,o8F)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,17,e,s,gg)){o6F.wxVkey=1
}
o6F.wxXCkey=1
_(t3F,b5F)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,18,e,s,gg)){e4F.wxVkey=1
}
e4F.wxXCkey=1
_(a2F,t3F)
}
a2F.wxXCkey=1
a2F.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx53_22()
var c0F=_v()
_(r,c0F)
if(_oz(z,0,e,s,gg)){c0F.wxVkey=1
}
c0F.wxXCkey=1
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx53_23()
var oBG=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'overlayStyle',4,'position',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
_(r,oBG)
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx53_24()
var oDG=_mz(z,'b',['bind:_init',0,'bind:close',1,'customClass',1,'data-t',2,'position',3,'show',4],[],e,s,gg)
var lEG=_mz(z,'c',['bind:_init',6,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(oDG,lEG)
var aFG=_v()
_(oDG,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_n('view')
_rz(z,oLG,'class',15,bIG,eHG,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,16,bIG,eHG,gg)){fMG.wxVkey=1
}
var cNG=_n('view')
_rz(z,cNG,'class',17,bIG,eHG,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,18,bIG,eHG,gg)){hOG.wxVkey=1
}
var oPG=_mz(z,'d',['bind:_init',19,'bind:tap',1,'customClass',2,'data-t',3],[],bIG,eHG,gg)
_(cNG,oPG)
hOG.wxXCkey=1
_(oLG,cNG)
var cQG=_mz(z,'a',['bind:_init',23,'customClass',1,'price',2],[],bIG,eHG,gg)
_(oLG,cQG)
fMG.wxXCkey=1
_(oJG,oLG)
return oJG
}
aFG.wxXCkey=4
_2z(z,13,tGG,e,s,gg,aFG,'goodItem','index','index')
_(r,oDG)
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx53_25()
var lSG=_v()
_(r,lSG)
if(_oz(z,0,e,s,gg)){lSG.wxVkey=1
var aTG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,3,e,s,gg)){tUG.wxVkey=1
var eVG=_mz(z,'a',['bind:_init',4,'rmId',1],[],e,s,gg)
_(tUG,eVG)
}
var bWG=_n('view')
_rz(z,bWG,'class',6,e,s,gg)
var xYG=_mz(z,'b',['bind:_init',7,'bind:tap',1,'customClass',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(bWG,xYG)
var oZG=_n('view')
_rz(z,oZG,'class',13,e,s,gg)
var f1G=_v()
_(oZG,f1G)
if(_oz(z,14,e,s,gg)){f1G.wxVkey=1
var c2G=_n('view')
_rz(z,c2G,'class',15,e,s,gg)
var h3G=_n('view')
_rz(z,h3G,'class',16,e,s,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,17,e,s,gg)){o4G.wxVkey=1
}
var c5G=_mz(z,'e',['bind:_init',18,'class',1,'price',2],[],e,s,gg)
_(h3G,c5G)
o4G.wxXCkey=1
_(c2G,h3G)
var o6G=_n('view')
_rz(z,o6G,'class',21,e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,22,e,s,gg)){l7G.wxVkey=1
var a8G=_mz(z,'d',['bind:_init',23,'bind:tap',1,'class',2,'color',3,'data-t',4,'textColor',5],[],e,s,gg)
var t9G=_mz(z,'b',['bind:_init',29,'name',1],[],e,s,gg)
_(a8G,t9G)
_(l7G,a8G)
}
else{l7G.wxVkey=2
}
l7G.wxXCkey=1
l7G.wxXCkey=3
_(c2G,o6G)
_(f1G,c2G)
}
var e0G=_mz(z,'c',['bind:_init',31,'bind:tap',1,'block',2,'customClass',3,'data-t',4,'disabled',5,'loading',6],[],e,s,gg)
_(oZG,e0G)
f1G.wxXCkey=1
f1G.wxXCkey=3
_(bWG,oZG)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,38,e,s,gg)){oXG.wxVkey=1
var bAH=_mz(z,'g',['bind:_init',39,'bind:buy',1,'bind:close-separate-buy-popup',2,'data-t',3,'separateBuy',4,'themeCss',5],[],e,s,gg)
_(oXG,bAH)
}
oXG.wxXCkey=1
oXG.wxXCkey=3
_(aTG,bWG)
var oBH=_mz(z,'f',['bind:_init',45,'bind:click-discount-detail',1,'data-ref',2,'data-t',3,'goodsTotalPrice',4,'promotionDetails',5,'totalDiscount',6,'totalPrice',7,'visible',8],[],e,s,gg)
_(aTG,oBH)
tUG.wxXCkey=1
tUG.wxXCkey=3
_(lSG,aTG)
}
lSG.wxXCkey=1
lSG.wxXCkey=3
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx53_26()
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx53_27()
var fEH=_n('view')
_rz(z,fEH,'style',0,e,s,gg)
var cFH=_v()
_(fEH,cFH)
var hGH=function(cIH,oHH,oJH,gg){
var aLH=_mz(z,'a',['bind:_init',5,'bind:change',1,'checkedColor',2,'customClass',3,'data-goods-id',4,'data-t',5,'labelClass',6,'name',7,'value',8],[],cIH,oHH,gg)
var tMH=_n('view')
_rz(z,tMH,'class',14,cIH,oHH,gg)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,15,cIH,oHH,gg)){eNH.wxVkey=1
var bOH=_mz(z,'view',['catch:tap',16,'class',1,'data-t',2],[],cIH,oHH,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,19,cIH,oHH,gg)){oPH.wxVkey=1
var xQH=_mz(z,'van-icon',['bind:_init',20,'class',1,'name',2,'size',3],[],cIH,oHH,gg)
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
_(eNH,bOH)
}
var oRH=_mz(z,'c',['bind:_init',24,'originPrice',1,'price',2,'themeCss',3],[],cIH,oHH,gg)
_(tMH,oRH)
eNH.wxXCkey=1
eNH.wxXCkey=3
_(aLH,tMH)
_(oJH,aLH)
return oJH
}
cFH.wxXCkey=4
_2z(z,3,hGH,e,s,gg,cFH,'item','index','index')
var fSH=_mz(z,'b',['bind:_init',28,'data-ref',1],[],e,s,gg)
_(fEH,fSH)
_(r,fEH)
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx53_28()
var hUH=_n('view')
_rz(z,hUH,'class',0,e,s,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,1,e,s,gg)){oVH.wxVkey=1
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,2,e,s,gg)){cWH.wxVkey=1
}
oVH.wxXCkey=1
cWH.wxXCkey=1
_(r,hUH)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx53_29()
var lYH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aZH=_mz(z,'b',['bind:_init',2,'bind:closed',1,'customClass',2,'customStyle',3,'data-t',4,'position',5,'show',6],[],e,s,gg)
var e2H=_mz(z,'a',['bind:_init',9,'bind:tap',1,'customClass',2,'data-t',3,'name',4],[],e,s,gg)
_(aZH,e2H)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,14,e,s,gg)){t1H.wxVkey=1
}
var b3H=_n('view')
_rz(z,b3H,'class',15,e,s,gg)
var o4H=_v()
_(b3H,o4H)
if(_oz(z,16,e,s,gg)){o4H.wxVkey=1
var o6H=_mz(z,'e',['bind:_init',17,'class',1,'type',2],[],e,s,gg)
_(o4H,o6H)
}
var x5H=_v()
_(b3H,x5H)
if(_oz(z,20,e,s,gg)){x5H.wxVkey=1
var f7H=_n('f')
_rz(z,f7H,'bind:_init',21,e,s,gg)
_(x5H,f7H)
}
else{x5H.wxVkey=2
var c8H=_mz(z,'g',['bind:_init',22,'bind:change-sku-show',1,'bind:close-sku',2,'bind:to-goods-detail',3,'bind:updateGoodsListData',4,'currentSelectedSku',5,'data-t',6,'goodsList',7,'supportMulti',8,'themeCss',9,'themeGeneralColor',10],[],e,s,gg)
_(x5H,c8H)
}
o4H.wxXCkey=1
o4H.wxXCkey=3
x5H.wxXCkey=1
x5H.wxXCkey=3
x5H.wxXCkey=3
_(aZH,b3H)
var h9H=_mz(z,'c',['bind:_init',33,'bind:tap',1,'customClass',2,'data-t',3,'loading',4,'loadingType',5],[],e,s,gg)
_(aZH,h9H)
t1H.wxXCkey=1
_(lYH,aZH)
var o0H=_mz(z,'d',['bind:_init',39,'data-ref',1],[],e,s,gg)
_(lYH,o0H)
_(r,lYH)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx53_30()
var oBI=_n('view')
_rz(z,oBI,'class',0,e,s,gg)
var lCI=_v()
_(oBI,lCI)
if(_oz(z,1,e,s,gg)){lCI.wxVkey=1
var eFI=_n('view')
_rz(z,eFI,'class',2,e,s,gg)
var oHI=_mz(z,'d',['bind:_init',3,'catch:tap',1,'color',2,'customClass',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(eFI,oHI)
var xII=_mz(z,'view',['bind:tap',10,'class',1,'data-t',2],[],e,s,gg)
var fKI=_v()
_(xII,fKI)
var cLI=function(oNI,hMI,cOI,gg){
var lQI=_mz(z,'c',['bind:_init',17,'customClass',1,'hairline',2,'plain',3],[],oNI,hMI,gg)
_(cOI,lQI)
return cOI
}
fKI.wxXCkey=4
_2z(z,15,cLI,e,s,gg,fKI,'tag','index','index')
var oJI=_v()
_(xII,oJI)
if(_oz(z,21,e,s,gg)){oJI.wxVkey=1
var aRI=_mz(z,'d',['bind:_init',22,'bind:tap',1,'color',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(oJI,aRI)
}
oJI.wxXCkey=1
oJI.wxXCkey=3
_(eFI,xII)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,28,e,s,gg)){bGI.wxVkey=1
var tSI=_mz(z,'view',['bind:tap',29,'class',1,'data-t',2],[],e,s,gg)
var eTI=_mz(z,'d',['bind:_init',32,'customClass',1,'name',2],[],e,s,gg)
_(tSI,eTI)
_(bGI,tSI)
}
bGI.wxXCkey=1
bGI.wxXCkey=3
_(lCI,eFI)
}
var aDI=_v()
_(oBI,aDI)
if(_oz(z,36,e,s,gg)){aDI.wxVkey=1
var bUI=_v()
_(aDI,bUI)
if(_oz(z,37,e,s,gg)){bUI.wxVkey=1
var oVI=_mz(z,'b',['activityInfo',38,'bind:_init',1,'bind:close',2,'data-t',3,'rmId',4,'showPopup',5,'themeColors',6,'themeCss',7,'themeGeneralAlpha10Color',8,'themeGeneralColor',9,'themeTag',10],[],e,s,gg)
_(bUI,oVI)
}
bUI.wxXCkey=1
bUI.wxXCkey=3
}
var tEI=_v()
_(oBI,tEI)
if(_oz(z,50,e,s,gg)){tEI.wxVkey=1
var xWI=_v()
_(tEI,xWI)
if(_oz(z,51,e,s,gg)){xWI.wxVkey=1
var oXI=_mz(z,'a',['activityDesc',52,'activityId',1,'activityType',2,'bind:_init',3,'bind:add-cart',4,'bind:close',5,'data-t',6,'isShow',7,'kdtId',8,'offlineId',9,'plusBuyGoods',10,'rmId',11,'themeCss',12,'themeGeneralColor',13],[],e,s,gg)
_(xWI,oXI)
}
xWI.wxXCkey=1
xWI.wxXCkey=3
}
lCI.wxXCkey=1
lCI.wxXCkey=3
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
tEI.wxXCkey=3
_(r,oBI)
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx53_31()
var cZI=_v()
_(r,cZI)
if(_oz(z,0,e,s,gg)){cZI.wxVkey=1
}
cZI.wxXCkey=1
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx53_32()
var o2I=_mz(z,'a',['bind:_init',0,'bind:close',1,'customClass',1,'customStyle',2,'data-t',3,'getContainer',4,'position',5,'safeAreaInsetBottom',6,'show',7,'style',8],[],e,s,gg)
var c3I=_v()
_(o2I,c3I)
var o4I=function(a6I,l5I,t7I,gg){
var b9I=_mz(z,'b',['bind:_init',14,'customClass',1,'hairline',2,'plain',3],[],a6I,l5I,gg)
_(t7I,b9I)
return t7I
}
c3I.wxXCkey=4
_2z(z,12,o4I,e,s,gg,c3I,'tag','index','index')
_(r,o2I)
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx53_33()
var xAJ=_mz(z,'view',['catch:tap',0,'class',1,'data-t',1],[],e,s,gg)
var oBJ=_mz(z,'a',['bind:_init',3,'name',1],[],e,s,gg)
_(xAJ,oBJ)
_(r,xAJ)
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx53_34()
var cDJ=_mz(z,'b',['bind:_init',0,'bind:click-overlay',1,'catch:touchmove',1,'customStyle',2,'data-t',3,'position',4,'round',5,'show',6],[],e,s,gg)
var hEJ=_n('view')
_rz(z,hEJ,'class',8,e,s,gg)
var oFJ=_mz(z,'view',['bind:tap',9,'class',1,'data-t',2],[],e,s,gg)
var cGJ=_mz(z,'a',['bind:_init',12,'name',1,'size',2],[],e,s,gg)
_(oFJ,cGJ)
_(hEJ,oFJ)
var oHJ=_v()
_(hEJ,oHJ)
var lIJ=function(tKJ,aJJ,eLJ,gg){
var oNJ=_v()
_(eLJ,oNJ)
var xOJ=function(fQJ,oPJ,cRJ,gg){
var oTJ=_n('view')
_rz(z,oTJ,'class',22,fQJ,oPJ,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,23,fQJ,oPJ,gg)){cUJ.wxVkey=1
var oVJ=_n('view')
_rz(z,oVJ,'class',24,fQJ,oPJ,gg)
var lWJ=_v()
_(oVJ,lWJ)
var aXJ=function(eZJ,tYJ,b1J,gg){
var x3J=_v()
_(b1J,x3J)
if(_oz(z,29,eZJ,tYJ,gg)){x3J.wxVkey=1
}
x3J.wxXCkey=1
return b1J
}
lWJ.wxXCkey=2
_2z(z,27,aXJ,fQJ,oPJ,gg,lWJ,'skuItem','i','i')
var o4J=_v()
_(oVJ,o4J)
var f5J=function(h7J,c6J,o8J,gg){
var o0J=_v()
_(o8J,o0J)
if(_oz(z,34,h7J,c6J,gg)){o0J.wxVkey=1
}
o0J.wxXCkey=1
return o8J
}
o4J.wxXCkey=2
_2z(z,32,f5J,fQJ,oPJ,gg,o4J,'propItem','i','i')
_(cUJ,oVJ)
}
var lAK=_mz(z,'c',['bind:_init',35,'class',1,'price',2],[],fQJ,oPJ,gg)
_(oTJ,lAK)
cUJ.wxXCkey=1
_(cRJ,oTJ)
return cRJ
}
oNJ.wxXCkey=4
_2z(z,20,xOJ,tKJ,aJJ,gg,oNJ,'item','index','index')
return eLJ
}
oHJ.wxXCkey=4
_2z(z,16,lIJ,e,s,gg,oHJ,'group','index','id')
_(cDJ,hEJ)
_(r,cDJ)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx53_35()
var tCK=_mz(z,'view',['catch:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var bEK=_n('view')
_rz(z,bEK,'class',4,e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,5,e,s,gg)){oFK.wxVkey=1
var oHK=_v()
_(oFK,oHK)
if(_oz(z,6,e,s,gg)){oHK.wxVkey=1
}
oHK.wxXCkey=1
}
else{oFK.wxVkey=2
}
var xGK=_v()
_(bEK,xGK)
if(_oz(z,8,e,s,gg)){xGK.wxVkey=1
var fIK=_v()
_(xGK,fIK)
if(_oz(z,9,e,s,gg)){fIK.wxVkey=1
var cJK=_mz(z,'view',['catch:tap',10,'class',1,'data-t',2],[],e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,13,e,s,gg)){hKK.wxVkey=1
var oLK=_mz(z,'a',['bind:_init',14,'customClass',1,'name',2],[],e,s,gg)
_(hKK,oLK)
}
hKK.wxXCkey=1
hKK.wxXCkey=3
_(fIK,cJK)
}
var cMK=_n('view')
_rz(z,cMK,'class',17,e,s,gg)
var tQK=_n('view')
_rz(z,tQK,'class',18,e,s,gg)
var eRK=_v()
_(tQK,eRK)
if(_oz(z,19,e,s,gg)){eRK.wxVkey=1
}
var bSK=_v()
_(tQK,bSK)
if(_oz(z,20,e,s,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(tQK,oTK)
if(_oz(z,21,e,s,gg)){oTK.wxVkey=1
}
eRK.wxXCkey=1
bSK.wxXCkey=1
oTK.wxXCkey=1
_(cMK,tQK)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,22,e,s,gg)){oNK.wxVkey=1
var xUK=_v()
_(oNK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_mz(z,'b',['bind:_init',27,'customClass',1,'hairline',2,'plain',3],[],cXK,fWK,gg)
_(hYK,c1K)
return hYK
}
xUK.wxXCkey=4
_2z(z,25,oVK,e,s,gg,xUK,'item','index','index')
}
var lOK=_v()
_(cMK,lOK)
if(_oz(z,31,e,s,gg)){lOK.wxVkey=1
var o2K=_n('view')
_rz(z,o2K,'class',32,e,s,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,33,e,s,gg)){l3K.wxVkey=1
}
var a4K=_v()
_(o2K,a4K)
if(_oz(z,34,e,s,gg)){a4K.wxVkey=1
var e6K=_v()
_(a4K,e6K)
if(_oz(z,35,e,s,gg)){e6K.wxVkey=1
}
e6K.wxXCkey=1
}
var t5K=_v()
_(o2K,t5K)
if(_oz(z,36,e,s,gg)){t5K.wxVkey=1
var b7K=_v()
_(t5K,b7K)
if(_oz(z,37,e,s,gg)){b7K.wxVkey=1
}
b7K.wxXCkey=1
}
l3K.wxXCkey=1
a4K.wxXCkey=1
t5K.wxXCkey=1
_(lOK,o2K)
}
var o8K=_n('view')
_rz(z,o8K,'class',38,e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,39,e,s,gg)){x9K.wxVkey=1
var cBL=_mz(z,'f',['bind:_init',40,'bind:hide-countdown',1,'data-t',2,'startSoldTime',3],[],e,s,gg)
_(x9K,cBL)
}
var o0K=_v()
_(o8K,o0K)
if(_oz(z,44,e,s,gg)){o0K.wxVkey=1
}
var fAL=_v()
_(o8K,fAL)
if(_oz(z,45,e,s,gg)){fAL.wxVkey=1
}
x9K.wxXCkey=1
x9K.wxXCkey=3
o0K.wxXCkey=1
fAL.wxXCkey=1
_(cMK,o8K)
var aPK=_v()
_(cMK,aPK)
if(_oz(z,46,e,s,gg)){aPK.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',47,e,s,gg)
var oDL=_mz(z,'e',['bind:_init',48,'estimatedPrice',1,'originPrice',2,'originStyle',3,'price',4],[],e,s,gg)
_(hCL,oDL)
var cEL=_n('view')
_rz(z,cEL,'class',53,e,s,gg)
var oFL=_v()
_(cEL,oFL)
if(_oz(z,54,e,s,gg)){oFL.wxVkey=1
var lGL=_mz(z,'d',['bind:_init',55,'bind:change',1,'bind:minus',2,'bind:overlimit',3,'bind:plus',4,'catch:tap',5,'customClass',6,'data-t',7,'disableMinus',8,'disablePlus',9,'integer',10,'longPress',11,'max',12,'min',13,'step',14,'value',15],[],e,s,gg)
_(oFL,lGL)
}
else{oFL.wxVkey=2
}
oFL.wxXCkey=1
oFL.wxXCkey=3
_(hCL,cEL)
_(aPK,hCL)
}
oNK.wxXCkey=1
oNK.wxXCkey=3
lOK.wxXCkey=1
aPK.wxXCkey=1
aPK.wxXCkey=3
_(xGK,cMK)
fIK.wxXCkey=1
fIK.wxXCkey=3
}
else{xGK.wxVkey=2
}
oFK.wxXCkey=1
xGK.wxXCkey=1
xGK.wxXCkey=3
_(tCK,bEK)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,72,e,s,gg)){eDK.wxVkey=1
var aHL=_mz(z,'g',['bind:_init',73,'bind:change-swipe-status',1,'bind:open-combo-popup',2,'comboDetail',3,'data-t',4],[],e,s,gg)
_(eDK,aHL)
}
var tIL=_mz(z,'c',['bind:_init',78,'data-ref',1],[],e,s,gg)
_(tCK,tIL)
eDK.wxXCkey=1
eDK.wxXCkey=3
_(r,tCK)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx53_36()
var bKL=_v()
_(r,bKL)
if(_oz(z,0,e,s,gg)){bKL.wxVkey=1
}
bKL.wxXCkey=1
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx53_37()
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx53_38()
var oNL=_v()
_(r,oNL)
if(_oz(z,0,e,s,gg)){oNL.wxVkey=1
var fOL=_n('view')
var cPL=_n('view')
_rz(z,cPL,'class',1,e,s,gg)
var hQL=_v()
_(cPL,hQL)
if(_oz(z,2,e,s,gg)){hQL.wxVkey=1
}
var oRL=_v()
_(cPL,oRL)
if(_oz(z,3,e,s,gg)){oRL.wxVkey=1
var cSL=_mz(z,'view',['catch:tap',4,'class',1,'data-t',2],[],e,s,gg)
var oTL=_mz(z,'b',['bind:_init',7,'class',1,'name',2],[],e,s,gg)
_(cSL,oTL)
_(oRL,cSL)
}
hQL.wxXCkey=1
oRL.wxXCkey=1
oRL.wxXCkey=3
_(fOL,cPL)
var lUL=_v()
_(fOL,lUL)
var aVL=function(eXL,tWL,bYL,gg){
var x1L=_v()
_(bYL,x1L)
if(_oz(z,13,eXL,tWL,gg)){x1L.wxVkey=1
var o2L=_mz(z,'a',['activityId',14,'bind:_init',1,'bind:change-sku',2,'data-t',3,'goods',4,'isCanChoose',5,'rmId',6],[],eXL,tWL,gg)
_(x1L,o2L)
}
x1L.wxXCkey=1
x1L.wxXCkey=3
return bYL
}
lUL.wxXCkey=4
_2z(z,11,aVL,e,s,gg,lUL,'goods','index','skuId')
_(oNL,fOL)
}
oNL.wxXCkey=1
oNL.wxXCkey=3
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx53_39()
var c4L=_v()
_(r,c4L)
if(_oz(z,0,e,s,gg)){c4L.wxVkey=1
var h5L=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o8L=_mz(z,'e',['bind:_init',3,'bind:load',1,'bind:ob-reloaded',2,'data-t',3,'finished',4,'finishedText',5,'immediateCheck',6,'loading',7,'reInitObserver',8],[],e,s,gg)
var l9L=_v()
_(o8L,l9L)
var a0L=function(eBM,tAM,bCM,gg){
var xEM=_n('view')
_rz(z,xEM,'class',16,eBM,tAM,gg)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,17,eBM,tAM,gg)){oFM.wxVkey=1
var fGM=_mz(z,'a',['bind:_init',18,'bind:change-goods-sku',1,'bind:change-present-sku',2,'bind:on-present-popup-show',3,'bind:refresh-cart-goods-list',4,'cloudActivityId',5,'cloudIndex',6,'data-t',7,'goodsGroup',8,'goodsGroupIndex',9,'rmId',10],[],eBM,tAM,gg)
_(oFM,fGM)
}
var cHM=_mz(z,'d',['bind:_init',29,'data-ref',1],[],eBM,tAM,gg)
_(xEM,cHM)
oFM.wxXCkey=1
oFM.wxXCkey=3
_(bCM,xEM)
return bCM
}
l9L.wxXCkey=4
_2z(z,14,a0L,e,s,gg,l9L,'goodsGroup','goodsGroupIndex','uniqId')
_(h5L,o8L)
var hIM=_mz(z,'f',['bind:_init',31,'data-ref',1],[],e,s,gg)
_(h5L,hIM)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,33,e,s,gg)){o6L.wxVkey=1
var oJM=_mz(z,'c',['activityInfo',34,'bind:_init',1,'bind:close',2,'data-t',3,'rmId',4,'showPopup',5],[],e,s,gg)
_(o6L,oJM)
}
var c7L=_v()
_(h5L,c7L)
if(_oz(z,40,e,s,gg)){c7L.wxVkey=1
var cKM=_mz(z,'b',['activityInfo',41,'bind:_init',1,'bind:refresh-cart-goods-list',2,'checkedGoodsList',3,'data-t',4,'goodsList',5,'isEditing',6,'kdtId',7,'logger',8,'offlineId',9,'onlyShowExchange',10,'rmId',11,'themeColors',12,'themeCss',13,'themeGeneralAlpha10Color',14,'themeGeneralColor',15],[],e,s,gg)
_(c7L,cKM)
}
o6L.wxXCkey=1
o6L.wxXCkey=3
c7L.wxXCkey=1
c7L.wxXCkey=3
_(c4L,h5L)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx53_40()
var lMM=_n('view')
var aNM=_v()
_(lMM,aNM)
if(_oz(z,0,e,s,gg)){aNM.wxVkey=1
}
var tOM=_v()
_(lMM,tOM)
if(_oz(z,2,e,s,gg)){tOM.wxVkey=1
var oRM=_v()
_(tOM,oRM)
if(_oz(z,3,e,s,gg)){oRM.wxVkey=1
var xSM=_mz(z,'c',['activityInfo',4,'bind:_init',1,'bind:change-item-checked',2,'bind:refresh-cart-goods-list',3,'checkedGoodsList',4,'cloudActivityId',5,'cloudIndex',6,'data-t',7,'goodsList',8,'isEditing',9,'kdtId',10,'logger',11,'offlineId',12,'rmId',13,'themeColors',14,'themeCss',15,'themeGeneralAlpha10Color',16,'themeGeneralColor',17],[],e,s,gg)
_(oRM,xSM)
}
oRM.wxXCkey=1
oRM.wxXCkey=3
}
var ePM=_v()
_(lMM,ePM)
if(_oz(z,22,e,s,gg)){ePM.wxVkey=1
}
else{ePM.wxVkey=2
var oTM=_v()
_(ePM,oTM)
var fUM=function(hWM,cVM,oXM,gg){
var oZM=_n('view')
var l1M=_v()
_(oZM,l1M)
if(_oz(z,27,hWM,cVM,gg)){l1M.wxVkey=1
var t3M=_mz(z,'d',['bind:_init',28,'goodsItem',1,'rmId',2],[],hWM,cVM,gg)
_(l1M,t3M)
}
var a2M=_v()
_(oZM,a2M)
if(_oz(z,32,hWM,cVM,gg)){a2M.wxVkey=1
var e4M=_mz(z,'b',['bind:_init',33,'bind:change-goods-sku',1,'bind:goods-img-load',2,'bind:hide-count-down',3,'bind:item-checked',4,'bind:item-delete',5,'bind:item-num-change',6,'bind:item-num-change-logger',7,'bind:open-combo-popup',8,'bind:to-goods-detail',9,'cloudCartId',10,'cloudGoodsId',11,'cloudIndex',12,'customClass',13,'data-t',14,'editMode',15,'goods',16,'index',17,'isActivity',18,'isCanChoose',19,'isChoose',20,'logger',21,'rmId',22,'showEstimatedPrice',23,'themeColors',24,'themeGeneralAlpha10Color',25,'themeGeneralColor',26,'themeStyle',27,'themeTag',28,'total',29],[],hWM,cVM,gg)
_(a2M,e4M)
}
l1M.wxXCkey=1
l1M.wxXCkey=3
a2M.wxXCkey=1
a2M.wxXCkey=3
_(oXM,oZM)
return oXM
}
oTM.wxXCkey=4
_2z(z,25,fUM,e,s,gg,oTM,'goods','goodsIndex','goodsId')
}
var bQM=_v()
_(lMM,bQM)
if(_oz(z,63,e,s,gg)){bQM.wxVkey=1
var b5M=_v()
_(bQM,b5M)
var o6M=function(o8M,x7M,f9M,gg){
var hAN=_v()
_(f9M,hAN)
if(_oz(z,68,o8M,x7M,gg)){hAN.wxVkey=1
var oBN=_mz(z,'a',['activityId',69,'bind:_init',1,'bind:change-sku',2,'bind:on-show',3,'canSelectPresent',4,'data-t',5,'groupActivityInfo',6,'presentList',7,'rmId',8,'themeGeneralColor',9],[],o8M,x7M,gg)
_(hAN,oBN)
}
hAN.wxXCkey=1
hAN.wxXCkey=3
return f9M
}
b5M.wxXCkey=4
_2z(z,66,o6M,e,s,gg,b5M,'groupActivityInfo','index','index')
}
else if(_oz(z,80,e,s,gg)){bQM.wxVkey=2
var cCN=_v()
_(bQM,cCN)
if(_oz(z,81,e,s,gg)){cCN.wxVkey=1
var oDN=_mz(z,'a',['activityId',82,'bind:_init',1,'bind:change-sku',2,'bind:on-show',3,'canSelectPresent',4,'data-t',5,'groupActivityInfo',6,'presentList',7,'rmId',8,'themeGeneralColor',9],[],e,s,gg)
_(cCN,oDN)
}
cCN.wxXCkey=1
cCN.wxXCkey=3
}
aNM.wxXCkey=1
tOM.wxXCkey=1
tOM.wxXCkey=3
ePM.wxXCkey=1
ePM.wxXCkey=3
bQM.wxXCkey=1
bQM.wxXCkey=3
bQM.wxXCkey=3
_(r,lMM)
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx53_41()
var aFN=_mz(z,'b',['asyncClose',0,'bind:_init',1,'bind:close',1,'data-t',2,'disabled',3,'rightWidth',4],[],e,s,gg)
var eHN=_n('view')
_rz(z,eHN,'class',6,e,s,gg)
var bIN=_v()
_(eHN,bIN)
if(_oz(z,7,e,s,gg)){bIN.wxVkey=1
var oJN=_mz(z,'a',['bind:_init',8,'catch:tap',1,'color',2,'customStyle',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(bIN,oJN)
}
var xKN=_mz(z,'c',['activityType',15,'bind:_init',1,'bind:change-goods-sku',2,'bind:change-swipe-status',3,'bind:goods-img-click',4,'bind:goods-img-load',5,'bind:hide-count-down',6,'bind:item-num-change',7,'bind:item-num-change-logger',8,'bind:open-combo-popup',9,'data-t',10,'editMode',11,'goods',12,'hideTag',13,'isCanStepper',14,'isInvalid',15,'isSub',16,'logger',17,'showEstimatedPrice',18,'startSaleNum',19,'themeColors',20,'themeStyle',21,'themeTag',22],[],e,s,gg)
_(eHN,xKN)
bIN.wxXCkey=1
bIN.wxXCkey=3
_(aFN,eHN)
var tGN=_v()
_(aFN,tGN)
if(_oz(z,38,e,s,gg)){tGN.wxVkey=1
}
tGN.wxXCkey=1
_(r,aFN)
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx53_42()
var fMN=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,2,e,s,gg)){cNN.wxVkey=1
var hON=_mz(z,'view',['catch:tap',3,'class',1,'data-t',2],[],e,s,gg)
var cQN=_mz(z,'c',['bind:_init',6,'color',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(hON,cQN)
var oPN=_v()
_(hON,oPN)
if(_oz(z,11,e,s,gg)){oPN.wxVkey=1
}
oPN.wxXCkey=1
_(cNN,hON)
}
var oRN=_mz(z,'view',['bind:tap',12,'class',1,'data-t',2],[],e,s,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,15,e,s,gg)){lSN.wxVkey=1
}
var aTN=_n('view')
_rz(z,aTN,'class',16,e,s,gg)
var tUN=_v()
_(aTN,tUN)
if(_oz(z,17,e,s,gg)){tUN.wxVkey=1
}
var eVN=_v()
_(aTN,eVN)
if(_oz(z,19,e,s,gg)){eVN.wxVkey=1
var bWN=_v()
_(eVN,bWN)
if(_oz(z,20,e,s,gg)){bWN.wxVkey=1
var oXN=_mz(z,'b',['bind:_init',21,'rmId',1],[],e,s,gg)
_(bWN,oXN)
}
bWN.wxXCkey=1
bWN.wxXCkey=3
}
tUN.wxXCkey=1
eVN.wxXCkey=1
eVN.wxXCkey=3
_(oRN,aTN)
var xYN=_n('view')
_rz(z,xYN,'class',23,e,s,gg)
var f1N=_n('view')
var c2N=_v()
_(f1N,c2N)
if(_oz(z,24,e,s,gg)){c2N.wxVkey=1
}
var h3N=_v()
_(f1N,h3N)
if(_oz(z,25,e,s,gg)){h3N.wxVkey=1
var o4N=_mz(z,'view',['catch:tap',26,'class',1,'data-t',2],[],e,s,gg)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,29,e,s,gg)){c5N.wxVkey=1
var o6N=_mz(z,'c',['bind:_init',30,'name',1],[],e,s,gg)
_(c5N,o6N)
}
c5N.wxXCkey=1
c5N.wxXCkey=3
_(h3N,o4N)
}
c2N.wxXCkey=1
h3N.wxXCkey=1
h3N.wxXCkey=3
_(xYN,f1N)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,32,e,s,gg)){oZN.wxVkey=1
}
else{oZN.wxVkey=2
var l7N=_v()
_(oZN,l7N)
if(_oz(z,33,e,s,gg)){l7N.wxVkey=1
var a8N=_mz(z,'a',['bind:_init',34,'isPop',1,'originPrice',2,'price',3,'rmId',4,'themeGeneralColor',5],[],e,s,gg)
_(l7N,a8N)
}
l7N.wxXCkey=1
l7N.wxXCkey=3
}
oZN.wxXCkey=1
oZN.wxXCkey=3
_(oRN,xYN)
lSN.wxXCkey=1
_(fMN,oRN)
cNN.wxXCkey=1
cNN.wxXCkey=3
_(r,fMN)
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx53_43()
var e0N=_n('view')
_rz(z,e0N,'class',0,e,s,gg)
var bAO=_v()
_(e0N,bAO)
if(_oz(z,1,e,s,gg)){bAO.wxVkey=1
}
var oBO=_v()
_(e0N,oBO)
if(_oz(z,2,e,s,gg)){oBO.wxVkey=1
}
bAO.wxXCkey=1
oBO.wxXCkey=1
_(r,e0N)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx53_44()
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx53_45()
var fEO=_mz(z,'a',['baseConfig',0,'bind:_init',1,'bind:close',1,'bind:custom',2,'bind:selected',3,'bind:submit',4,'customStyle',5,'data-t',6,'event',7,'extraData',8,'goods',9,'initialSku',10,'kdtId',11,'messageConfig',12,'show',13,'sku',14,'skuConfig',15],[],e,s,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,17,e,s,gg)){cFO.wxVkey=1
var hGO=_mz(z,'b',['bind:_init',18,'bind:change',1,'data-t',2,'opt',3,'slot',4],[],e,s,gg)
_(cFO,hGO)
}
cFO.wxXCkey=1
cFO.wxXCkey=3
_(r,fEO)
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx53_46()
var cIO=_mz(z,'a',['bind:_init',0,'bind:custom',1,'bind:hide',1,'bind:selected',2,'bind:submit',3,'data-t',4,'kdtId',5,'presentSkuData',6,'tradeSkuData',7],[],e,s,gg)
_(r,cIO)
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/trade-cart/@y-open/vt/dist/swipe-cell/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/@y-open/vt/dist/swipe-cell/index.wxml'] = [$gwx53, './packages/trade-cart/@y-open/vt/dist/swipe-cell/index.wxml'];else __wxAppCode__['packages/trade-cart/@y-open/vt/dist/swipe-cell/index.wxml'] = $gwx53( './packages/trade-cart/@y-open/vt/dist/swipe-cell/index.wxml' );
		__wxAppCode__['packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.json'] = {"component":true,"usingComponents":{"a":"/@y-open/tu/src/input/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.wxml'] = [$gwx53, './packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.wxml'];else __wxAppCode__['packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.wxml'] = $gwx53( './packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.wxml' );
		__wxAppCode__['packages/trade-cart/cart/index.json'] = {"navigationBarTitleText":"购物车","enablePullDownRefresh":true,"navigationStyle":"custom","usingComponents":{"a":"./../rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader","b":"./../rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock","c":"./../rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods","d":"./../rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock","e":"./../rt/wsc-tee-trade-cart-submit-local/rt/Submit","f":"./../rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock","g":"./../../goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main","h":"./../rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep","i":"./../rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup","j":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","k":"./../../async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main","l":"./../rt/wsc-tee-trade-trade-buy-misc-local/rt/Main","m":"./../../async-tee/@y-open/vt/dist/toast/index","n":"./../../async-tee/@y-open/vt/dist/dialog/index","o":"/pages/common/page-container/index","p":"/custom-tab-bar-v2/index","q":"./../../async-minor/components/cps-goods-recommend/index","_":"../../../components/_/index"},"componentPlaceholder":{"g":"_","k":"_","m":"_","n":"_","q":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/cart/index.wxml'] = [$gwx53, './packages/trade-cart/cart/index.wxml'];else __wxAppCode__['packages/trade-cart/cart/index.wxml'] = $gwx53( './packages/trade-cart/cart/index.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/packages/async-tee/@y-open/vt/dist/checkbox/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./CartCoupon","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./../components/CouponAddonPopup","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.json'] = {"component":true,"usingComponents":{"a":"./CouponTag","b":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.json'] = {"component":true,"usingComponents":{"a":"./CouponBar","b":"./CouponListPopup","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","b":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.json'] = {"component":true,"usingComponents":{"a":"./EmptyTip","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.json'] = {"component":true,"usingComponents":{"a":"./../widgets/rt/InvalidMask","b":"./../RecommendGoods","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.json'] = {"component":true,"usingComponents":{"a":"./Goods","b":"../../../@y-open/vt/dist/swipe-cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.json'] = {"component":true,"usingComponents":{"a":"./GoodsBlock","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.json'] = {"component":true,"usingComponents":{"a":"./../../rt/InvalidGoods","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/dialog/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","d":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.json'] = {"component":true,"usingComponents":{"a":"./../../wsc-tee-trade-common-widgets-local/rt/PresentGoods","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.json'] = {"component":true,"usingComponents":{"a":"./../../Price","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/icon/index","d":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.json'] = {"component":true,"usingComponents":{"a":"./../../wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar","b":"/@y-open/vt/dist/icon/index","c":"/@y-open/vt/dist/button/index.weapp","d":"/packages/async-tee/@y-open/vt/dist/tag/index","e":"./../Price","f":"./../components/discount-detail-popup/index","g":"./../components/separate-buy-popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/checkbox/index","b":"/packages/async-tee/@y-open/vt/dist/toast/index","c":"./Price","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/button/index.weapp","d":"/packages/async-tee/@y-open/vt/dist/toast/index","e":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","f":"./../exchange-goods/ExchangeError","g":"./../exchange-goods/ExchangeList","_":"../../../../../../components/_/index"},"componentPlaceholder":{"d":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.json'] = {"component":true,"usingComponents":{"a":"./ExchangeModel","b":"./UmpInfoPopup","c":"/packages/async-tee/@y-open/vt/dist/tag/index","d":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/popup/index","c":"./Price","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/packages/async-tee/@y-open/vt/dist/tag/index","c":"/packages/async-tee/@y-open/vt/dist/toast/index","d":"../../../@y/wsc-tee-trade-common/components/Stepper","e":"./Price","f":"./SaleCountDown","g":"./ComboDetail","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.json'] = {"component":true,"usingComponents":{"a":"./../../wsc-tee-trade-common-widgets-local/rt/PresentGoods","b":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.json'] = {"component":true,"usingComponents":{"a":"./../widgets/rt/GoodsGroupItem","b":"./../../wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp","c":"./../../wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup","d":"/packages/async-tee/@y-open/vt/dist/dialog/index","e":"/@y-open/vt/dist/list/index","f":"./../components/ComboDetailPopup","_":"../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.json'] = {"component":true,"usingComponents":{"a":"./../../rt/Present","b":"./GoodsItem","c":"./../../../wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp","d":"./../../../wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"../../../../@y-open/vt/dist/swipe-cell/index","c":"./../../components/Goods","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.json'] = {"component":true,"usingComponents":{"a":"./Price","b":"./../widgets/rt/InvalidMask","c":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.json'] = {"component":true,"usingComponents":{"a":"/@y/gc/components/sku/index","b":"/packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.wxml' );
		__wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../components/trade-sku/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'] = [$gwx53, './packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'];else __wxAppCode__['packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'] = $gwx53( './packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml' );
	
	define("packages/trade-cart/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[25],exports.modules={"0oZp":function(t,e,o){},"2Z9d":function(t,e,o){o.d(e,"a",function(){return r}),o.d(e,"f",function(){return d}),o.d(e,"g",function(){return n}),o.d(e,"h",function(){return c}),o.d(e,"d",function(){return u}),o.d(e,"c",function(){return l}),o.d(e,"e",function(){return h}),o.d(e,"b",function(){return p});var a=o("taYb"),s=o("MLLI"),i=o("zMoS");function r(t){void 0===t&&(t=[]);var e=[];return a.a.toCamelCase(t).forEach(t=>{Object(i.a)(t,"propValueList",[]).forEach(t=>{e.push(t.propValueId)})}),e}function d(t){return void 0===t&&(t=[]),a.a.toCamelCase(t).map(t=>({propId:t.kId,propName:t.k,propValueList:(t.v||[]).map(t=>({propValueId:t.id,propValueName:t.name}))}))}function n(t){var e;return void 0===t&&(t=[]),(null==(e=t)?void 0:e.map(t=>null==t?void 0:t.propValueList).flat().map(t=>null==t?void 0:t.propValueId).filter(Boolean))||[]}function c(t,e){return(t||[]).findIndex(t=>e.cartId&&t.cartId?e.cartId===t.cartId:(t.activityId=t.activityId||0,t.goodsId===e.goodsId&&t.skuId===e.skuId&&t.canyinId===e.canyinId&&t.activityId===e.activityId))}var u=t=>Object.keys(t).filter(t=>/^s\d$/.test(t)).reduce((e,o)=>(+t[o]&&e.push({kS:o,vId:t[o]}),e),[]),l=(t,e)=>{var o=function(t){void 0===t&&(t=[]);var e={};return t.forEach(t=>{e[t.kS]=t.v}),e}(t);return Object.keys(e).filter(t=>/^s\d$/.test(t)).reduce((t,a)=>{var s=o[a],i=e[a];if(+i){var r=s.filter(t=>+t.id==+i)[0];r&&t.push(r)}return t},[])};function h(t){var e,o,{platform:a}=Object(s.b)();return"ios"===a&&31===t.goodsType&&"1"===(null==(e=t.bizExtension)||null==(o=e.cartBizMark)?void 0:o.isOnlineCourse)}function p(t,e){var o;void 0===t&&(t=[]),void 0===e&&(e=[]);var a=0;return(null==(o=t)?void 0:o.map(t=>t.v).flat()).forEach(t=>{e.includes(null==t?void 0:t.id)&&(a+=t.price)}),parseInt(Math.round(a),10)||0}},P09H:function(t,e,o){o.d(e,"a",function(){return d}),o.d(e,"b",function(){return n});var a=o("US/N"),s=o("tmLU"),i=o("Sipi");function r(t){var{kdtId:e,storeId:o}=t;return Object(a.default)({path:"/wsctrade/cart/getCouponAddOnInfo.json",method:"GET",data:{store_id:o},withCredentials:!0}).then(t=>t).catch(t=>{})}function d(t){var e=Object(i.b)("trade-cart-addon-prefetchkey");return e?(Object(i.c)("trade-cart-addon-prefetchkey"),Object(s.b)({prefetchKey:e,normalFetchCb:()=>r(t)})):r(t)}function n(t){return Object(a.default)({path:"/wscump/coupon/cart/send-coupon.json",method:"GET",data:t})}},"T9F/":function(t,e,o){e.a=function(t){var{buyerId:e,Logger:o}=t,a=t=>{o.log({et:"view",ei:"recommended_goods_view",en:"推荐商品曝光",params:{buyer_id:e,goods_id:t,component:"cart_coupons_component"}})},s={};return{destroy(){a=null,s=null},logGatherBarExpo(){o.log({et:"view",ei:"gather_bar_view",en:"凑单条曝光",pt:"cart",params:{buyer_id:e}})},logGatherBarClick(t){o.log({et:"click",ei:"gather_click",en:"凑单按钮点击",pt:"cart",params:{buyer_id:e,ooperation_name:t}})},logCouponGetClick(t){var{couponId:a,activityId:s}=t;o.log({et:"click",ei:"coupon_redemption_click",en:"立即领取点击",params:{buyer_id:e,coupon_id:a,activity_id:s,source:"cart",component:"cart_coupons_component"}})},logGatherPopupExpo(){o.log({et:"view",ei:"cart_coupons_component_view",en:"购物车优惠券凑单面板曝光",params:{buyer_id:e,component:"cart_coupons_component"}})},logCouponGetExpo(t){o.log({et:"view",ei:"coupon_redemption_view",en:"立即领取曝光",params:{buyer_id:e,component:"cart_coupons_component",activity_id:t}})},logGoAddonBtnExpo(t){o.log({et:"view",ei:"gather_view",en:"去凑单按钮曝光",params:{activity_id:t,buyer_id:e,component:"cart_coupons_component"}})},logGoAddonBtnClick(t){o.log({et:"click",ei:"gather_click",en:"去凑单按钮点击",params:{activity_id:t,buyer_id:e,component:"cart_coupons_component"}})},logGoodsExpo:a,batchLogGoodsExpo(t){void 0===t&&(t=[]),null==t.forEach||t.forEach(t=>{var{allAbleCartGoods:e=[]}=t;null==e.forEach||e.forEach(t=>{var{goodsId:e,skuId:o}=t,i=e+"_"+o;s[i]||(s[i]=1,a(e))})}),s={}},logGoodsClick(t){var{goodsId:a,activityId:s,type:i}=t;o.log({et:"click",ei:"recommended_goods_click",en:"推荐商品点击",params:{activity_id:s,buyer_id:e,goods_id:a,component:"cart_coupons_component",type:i}})},logGoodsDecreasedToastExpo(){o.log({et:"view",ei:"toast_view",en:"互斥toast提示曝光",params:{buyer_id:e,component:"cart_coupons_component"}})}}}},"eXT+":function(t,e,o){o.d(e,"a",function(){return s});var a=o("mztD"),s={HAITAO:Object(a.a)("public_files/2019/08/19/fbd4c38994578e951ef1cdfd9104606d.png"),PERIOD_BUY:Object(a.a)("public_files/2019/08/19/aea27fff45f6edb02bfd31c0b7ff3f04.png"),MEMBER_DISCOUNT:Object(a.a)("cdn/FkhVnpHh7ZwFAvBaUwO8B0F2Gf4V-1.png")}},enn8:function(t,e,o){o.d(e,"a",function(){return s});var a=o("W1Ke");function s(t){return[function(t){var e=[];try{e=JSON.parse(t||"[]")||[]}catch(t){}return e.map(t=>t.v).join("，")}(t.sku),Object(a.a)(t.properties)].filter(t=>!!t).join("，")}},gaeN:function(t,e,o){o.d(e,"a",function(){return s}),o.d(e,"b",function(){return i});o("Fcif"),o("9DIb");var a=o("MLLI");o("zMoS"),o("5Xe+"),o("w4n3");function s(t){var e,o,{platform:s}=Object(a.b)();return"ios"===s&&31===t.goodsType&&"1"===(null==(e=t.bizExtension)||null==(o=e.cartBizMark)?void 0:o.isOnlineCourse)}function i(t,e){if(void 0===e&&(e=!1),e)return!0;if(t.startSaleNum&&t.num<t.startSaleNum)return!1;if(s(t))return!1;if(t.revive)return!1;var o=new Date().getTime()/1e3;return!(t.startSoldTime&&t.startSoldTime>o)}},qf5B:function(t,e,o){o.d(e,"b",function(){return a}),o.d(e,"c",function(){return s}),o.d(e,"a",function(){return i});var a={COURSE_MIX_TYPE:"courseMixType",MIX_TYPE:"mixType",LOGISTICS:"logistics"},s={[a.COURSE_MIX_TYPE]:"普通商品与课程暂不支持同时结算，请分开结算",[a.MIX_TYPE]:"以下商品暂不支持同时结算，请分开下单",[a.LOGISTICS]:"不同配送方式的商品暂不支持同时结算，请分开下单"},i={EDIT:"edit",SUBMIT:"submit"}},sAuq:function(t,e,o){o.d(e,"a",function(){return r}),o.d(e,"b",function(){return d});var a=o("Fcif"),s=o("US/N"),i=t=>Object(s.default)(Object(a.a)({},t,{config:{}}));function r(t){return i({path:"/wscump/coupon/cart/get-avl-coupon.json",method:"GET",data:t})}function d(t){return i({path:"/wscump/coupon/cart/send-coupon.json",method:"GET",data:t})}},"t/Ap":function(t,e,o){var a=o("US/N"),s="/wsctrade/cart/deleteGoods.json",i="/wsctrade/cart/deleteBatchList.json",r="/wsctrade/cart/getMultiRecommendGoods.json";function d(t,e,o){void 0===o&&(o="POST");return Object(a.requestV2)({path:t,data:e,method:o,config:{}})}function n(t){var{kdtId:e,goodsId:o,skuId:a,storeId:s,channelId:i,activityId:r,cartId:d=null,activityAlias:n=""}=t,c={cartId:d,kdtId:e,goodsId:o,skuId:a,activityId:r,activityAlias:n};return s>0&&(c.storeId=s),i>0&&(c.channelId=i),c}e.a={deleteCartItem:function(t){return d(s,n(t))},deleteCartBatch:function(t){var e=t.map(t=>n(t));return d(i,{ids:e})},getMultiRecommendGoods:function(t){return d(r,{goodsIds:t})}}},zIH3:function(t,e,o){o.d(e,"b",function(){return c}),o.d(e,"a",function(){return n}),o.d(e,"d",function(){return d}),o.d(e,"c",function(){return r});var a=o("Fcif"),s=o("US/N"),i=t=>Object(s.requestV2)(Object(a.a)({},t,{config:{}})),r=t=>i({data:t,path:"/wsctrade/cart/find-exchange-goods.json"}),d=t=>i({data:t,path:"/wsctrade/fetch-sku.json"}),n=t=>i({path:"/wsctrade/cart/batchAddGoods.json",method:"POST",data:{items:t}}),c=t=>i({path:"/wsctrade/cart/deleteBatchList.json",method:"POST",data:{ids:t}})},zgja:function(t,e,o){var a=o("Fcif"),s=o("esrA"),i="@wsc-tee-statcenter/recommend-goods",r="@wsc-tee-trade/cart-shopping-circle",d="@wsc-tee-trade/trade-buy-pre-fetch",n="@wsc-tee-trade/cart-coupon-addon-bar",c="@ext-tee-wsc-goods/combine-goods-block",u="@wsc-tee-trade/cart-block-container",l=Object(s.a)({a:{p:[{routes:["/packages/trade-cart/cart/index"],containers:[{contentType:"container",contents:[{blockName:"shop-header",contentType:"module",contents:["b3-5"]},{contentType:"module",contents:["b3-12"]},{blockName:"valid-block",contentType:"module",contents:["b3-8"]},{blockName:"invalid-block",contentType:"module",contents:["b3-9"]},{blockName:"submit-block",contentType:"module",contents:["b3-10"]},{blockName:"empty-block",contentType:"module",contents:["b3-6"]},{contentType:"module",contents:["b3-1"]}]},{contentType:"container",contents:[{contentType:"module",contents:["b3-2","b3-11","b3-13","b3-14","b3-0","b3-22","b3-19"]}]}],modules:["b3-3","b3-4","b3-7","b3-15","b3-16","b3-17","b3-18","b3-20","b3-21"]}]},m:[["b3-0","@ext-tee-wsc-decorate/page-style",null,{stage:"pre"}],["b3-1",i,{d:{enableShow:["b3-8","isValidGoodsLoadFinish"],offlineId:null},w:{RecommendGoodsTitle:"b3-1"}},{stage:"post"}],["b3-2","@ext-tee-wsc-decorate/theme-color",null,{stage:"pre"}],["b3-3","@wsc-tee-trade/cart-ump",{d:{showSku:"b3-19"},e:{"exchangeGoodsSku:submit":[["b3-19","sku:submit"]]}},{stage:"pre"}],["b3-4","@wsc-tee-trade/cart-page-setup",null,{stage:"pre",asyncInit:!0}],["b3-5","@wsc-tee-trade/cart-shop-header",null,{stage:"pre"}],["b3-6","@wsc-tee-trade/cart-empty-tip",{w:{EmptyTip:"b3-6"}},{stage:"post"}],["b3-7",r,null,{stage:"post"}],["b3-8","@wsc-tee-trade/cart-valid-goods",{d:{showSku:"b3-19"},e:{presentPopupClose:[["b3-13"]],presentPopupConfirm:[["b3-13"]],"cartGoodsSku:submit":[["b3-19","sku:submit"]],"cartPresentSku:submit":[["b3-19","sku:custom"]],"cartPresentSku:selected":[["b3-19","sku:selected"]]},w:{Present:"b3-8",GoodsGroupUmp:"b3-3",GoodsGroupItem:"b3-8",GoodsItem:"b3-8"}},{stage:"pre"}],["b3-9","@wsc-tee-trade/cart-invalid-goods",{w:{InvalidGoods:"b3-9",InvalidMask:"b3-9",GoodsBlock:"b3-9"}},{stage:"pre"}],["b3-10","@wsc-tee-trade/cart-submit",{w:{UpperBar:["b3-16","CouponAddonBar"]}},{stage:"pre"}],["b3-11","@wsc-tee-trade/cart-order-keep",{e:{open:[["b3-4","ORDER_KEEP:open"]]}},{stage:"post"}],["b3-12","@wsc-tee-trade/cart-coupon-bar",{w:{CouponBar:"b3-12",UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"],CouponTag:"b3-12"}},{stage:"pre"}],["b3-13","@wsc-tee-trade/cart-present-popup",{e:{"sku:selected":[["b3-19"]]}},{stage:"post"}],["b3-14","@wsc-tee-trade/common-widgets",{w:{InvalidMask:"b3-14"}},{stage:"pre"}],["b3-15",d,null,{stage:"pre"}],["b3-16",n,{w:{UserAuthorize:["@passport-tee/user-authorize~DDdJBmWG","Main"]}},{stage:"pre"}],["b3-17",c,null,{stage:"post"}],["b3-18","page-attached-hook",null,{stage:"pre"}],["b3-19","@wsc-tee-trade/trade-buy-misc",{d:{themeColors:["b3-4","themeStyle"]},e:{"sku:show":[["b3-8","cartGoodsSku:show"],["b3-3","exchangeGoodsSku:show"]],"present-sku:show":[["b3-8","cartPresentSku:show"],["b3-13"]],"sku:hide":[["b3-8","cartGoodsSku:hide"],["b3-8","cartPresentSku:hide"],["b3-13","present-sku:hide"],["b3-3","exchangeGoodsSku:hide"],["b3-4","cartGoodsSku:hide"]]}}],["b3-20",u,null],["b3-21",u,null],["b3-22","@wsc-tee-shop/footer",null]],e:[["@ext-tee-wsc-decorate/page-style",{d:"pageStyleCSS;2;pageStyleConfig;2;themeIcon;4;themeCSS;4;appStyleConfig;4"}],[i,{d:"title;6;bizName;6;pageSize;6;kdtId;6;requestExtraParams;6;themeColors;4;themeCSS;4;offlineId;4;buyerId;4;layoutConfig;4;extraParams;4;isControlRecommendShow;4;enableShow;4;miniprogram;4",e:"loadSuccess",w:"Main;RecommendGoodsTitle",wc:"RecommendGoodsTitle"}],["@ext-tee-wsc-decorate/theme-color",{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}],["@wsc-tee-trade/cart-ump",{d:"showSku;4;themeTag;4",e:"exchangeGoodsSku:show;exchangeGoodsSku:hide",el:"exchangeGoodsSku:submit",w:"GoodsGroupUmp;GoodsItemUmp;ExchangeModel;UmpInfoPopup",pi:"navigateFromCart"}],["@wsc-tee-trade/cart-page-setup",{d:"kdtId;2;shopMetaInfo;2;isDrugShop;2;channelId;0;shopCart;2;shopList;2;unavailableItems;2;shopTitle;2;emptyCartPath;0;showEmptyCart;0;hasValidGoods;0;showShoppingCircle;0;title;2;pageSize;2;requestExtraParams;2;bizName;2;bookKey;2;displayData;2;orderData;2;canSelectPresent;2;dataLoaded;0;isAuthProtocol;0;submitData;0;isControlRecommendShow;0;hasResponseValidGoods;0;isTabPage;2;themeStyle;2;isHasSelfFetchGoodsSelected;2;isMultiStore;4;offlineId;4;openHideStore;4;themeColors;4;themeCSS;4;pageStyleConfig;4",e:"ORDER_KEEP:open;cartGoodsListDidUpdate;updatingCart;onPullDownRefresh;stopPullDownRefresh;cartGoodsSku:hide",el:"updateCartGoodsList",lc:"getUserInfo",p:"authProtocol;navigateFromCart;setGroupId;updateCartList;beforeCartClearHook",pi:"emptyCart;clearInvalidGoods;invoke-protocol;deleteCartGoods;batchDeleteCartGoods;selectCartGoods;cancelSelectCartGoods;setCartGoodsNum;reselectGoods;setGroupId;updateCartList;changeGoodsSku;showCartActivityPopup;showExchangeModal",li:"onPullDownRefresh;onPageShow;pageDestroyed"},{asyncInit:!0}],["@wsc-tee-trade/cart-shop-header",{d:"editMode;2;shopTitle;4;shopList;6;showEmptyCart;4;shopMetaInfo;4",pi:"navigateFromCart;updateCartList"}],["@wsc-tee-trade/cart-empty-tip",{d:"emptyCartPath;4;showEmptyCart;4;themeColors;4;themeStyle;4;isAuthProtocol;4;shopMetaInfo;4",w:"EmptyTip",wc:"EmptyTip",lc:"hexToRgb",pi:"authProtocol;navigateFromCart"}],[r,{d:"showShoppingCircle;4;isAuthProtocol;4"}],["@wsc-tee-trade/cart-valid-goods",{d:"checkedGoodsList;2;isCheckedAll;2;presentData;2;presentPopupInfo;2;isValidGoodsLoadFinish;0;editMode;4;shopCart;6;shopList;6;themeCSS;4;themeColors;4;themeStyle;4;themeTag;4;canSelectPresent;4;hasResponseValidGoods;4;showSku;4;offlineId;4",e:"changePresentSku;updateCartGoodsList;cartGoodsSku:show;cartGoodsSku:hide;cartPresentSku:show;cartPresentSku:hide",el:"toggleCheckedAll;deleteCartItems;presentPopupClose;presentPopupConfirm;cartGoodsListDidUpdate;onPullDownRefresh;stopPullDownRefresh;cartGoodsSku:submit;cartPresentSku:submit;cartPresentSku:selected",w:"Present;GoodsGroupItem;GoodsItem",wc:"PresentGoods;Present;GoodsGroupUmp;GoodsItemUmp;UmpInfoPopup;CustomGoodsListHeader;CustomGoodsItem;GoodsGroupItem;GoodsItem",lc:"hexToRgb",p:"updateSelectGoods;emptyCart;deleteCartGoods;batchDeleteCartGoods;selectCartGoods;cancelSelectCartGoods;setCartGoodsNum;reselectGoods;showCartActivityPopup;showExchangeModal;changeGoodsSku",pi:"navigateFromCart;emptyCart;beforeCartClearHook",li:"onPageShow"}],["@wsc-tee-trade/cart-invalid-goods",{d:"unavailableItems;4;hasValidGoods;4;isControlRecommendShow;4;isValidGoodsLoadFinish;4",e:"updateCartGoodsList",w:"InvalidGoods;InvalidMask;Goods;GoodsBlock",wc:"InvalidGoods;InvalidMask;Goods;GoodsBlock",p:"clearInvalidGoods",pi:"navigateFromCart;beforeCartClear;beforeCartClearHook"}],["@wsc-tee-trade/cart-submit",{d:"cartBottomData;0;editMode;4;isDrugShop;4;kdtId;4;isCheckedAll;4;checkedGoodsList;4;presentData;4;themeCSS;4;themeStyle;4;bookKey;6;showEmptyCart;4;submitData;4;isTabPage;4;dataLoaded;4;shopCart;4;isHasSelfFetchGoodsSelected;4;navHeight;4",e:"toggleCheckedAll;deleteCartItems",wc:"UpperBar",lc:"setDb",p:"createAndGoOrder;changeSubmitText",pi:"navigateToTradeBuy;navigateFromCart;createAndGoOrder;changeSubmitText"}],["@wsc-tee-trade/cart-order-keep",{d:"displayData;4;orderData;4;themeColors;4;kdtId;4",el:"open;close",w:"OrderKeep",pi:"navigateToTradeBuy"}],["@wsc-tee-trade/cart-coupon-bar",{d:"couponList;2;kdtId;4;hasValidGoods;4;themeCSS;4;themeColors;4;themeStyle;4;couponList;4",e:"showCouponList;closeCouponList",el:"showCouponList;closeCouponList",w:"CouponBar;CouponListPopup;CouponTag",wc:"CouponBar;CouponListPopup;UserAuthorize;ThemeIcon;CouponTag",lc:"hexToRgb"}],["@wsc-tee-trade/cart-present-popup",{d:"presentGoodsId;0;presentPopupInfo;4;themeColors;4",e:"present-sku:show;present-sku:hide;present-sku:changed;presentPopupClose;presentPopupConfirm",el:"sku:custom;sku:selected",wc:"PresentGoods"}],["@wsc-tee-trade/common-widgets",{d:"themeColors;4",w:"PresentGoods;Price;InvalidMask",wc:"Price;InvalidMask"}],[d,{l:"getTradeBuyPageData;getTradeBuyPreFetchQuery",p:"navigateToTradeBuy"}],[n,{d:"canUseCouponAddOn;0;kdtId;4;offlineId;4;shopCart;4;themeCSS;4;themeColors;4;themeStyle;4",e:"updateCartGoodsList",el:"updatingCart",w:"CouponAddonBar",wc:"UserAuthorize;ThemeIcon",lc:"hexToRgb;getUserInfo",pi:"updateSelectGoods;navigateFromCart"}],[c,{d:"curList;0;selectedSkuValues;0;showPlaceholder;0;goodsCombineInfo;4;skuData;6",el:"sku:selected",w:"Widget;CombineGoodsPlaceholder"}],["page-attached-hook",{li:"beforePageCreate"}],["@wsc-tee-trade/trade-buy-misc",{d:"sku;2;goods;2;skuConfig;2;goodsAttributes;2;messageConfig;2;showSku;2;expressType;4;state;4;kdtId;4;isPreCashierPay;4;buyerId;4;orderGoods;4;orderNo;4;themeColors;4;tradeTag;4",e:"sku:show;sku:selected;sku:custom;sku:submit",el:"sku:show;present-sku:show;sku:hide",w:"HaitaoFooterNotice",p:"logCreateOrder;logFocusMessage;logClickAddress;logClickPayType;logPaySuccess;logEditAddress;logAddAddress;logClickPrivacy;logUserAgreement;blindBoxProcess;setGuestAddress;validateByBlindBox;isOtherBizNeedGetDefaultSelfFetch;otherBizSelfFetchListFilter",li:"onPageShow"}],[u,{wc:"MainContent"}],["@wsc-tee-shop/footer",{d:"kdtId;4;buyerId;4;isShowStoreInfo;4;pageBgColor;4;miniprogram;4;pageStyleConfig;4",e:"fullguide:show",w:"Main"}]]}),h=o("9ZMt"),p=o("rLrQ"),g=o("hDMN"),m=o("US/N"),v=o("MLLI"),b=o("50K0"),f=o("F6OL"),y=o("3tyi"),k={general:"#f44","main-bg":"#f44","main-text":"#fff","vice-bg":"#f85","vice-text":"#fff","start-bg":"#ff6060","end-bg":"#f44"};function I(t){return"object"!=typeof t||null==t?"":Object.keys(t).map(e=>"--"+e+": "+t[e]).join(";").concat(";")}var C={themeCSS:I(k),themeColors:k,shopStyleSettings:{}};var S={};class G{constructor(t){var{ctx:e}=t;this.ctx=e,this.isSupportCssVar=function(){var{platform:t}=Object(v.b)();if("ios"!==t)return!0;var{system:e}=h.default.$native.getSystemInfoSync();return Object(f.compareVersions)(e.split(" ")[1],"9.3")>-1}(),this.unwatch=null;var{kdtId:o}=e.data;null!=o&&0!=+o&&this.isSupportCssVar?this.prefetchThemeCSS(o):this.setCtxData(C),this.unwatch=e.watch("kdtId",t=>{!this.isSupportCssVar||"number"!=typeof t&&"string"!=typeof t||0==+t||this.update(t)}),this.ctx.process.define("updateAppStyle",()=>{})}prefetchThemeCSS(t){return b.a.getMiniappPrefetchData("shopStyle").then(e=>{if(!e)return this.fetchThemeCSS(t);this.handleThemeCSS(e)}).catch(()=>this.fetchThemeCSS(t))}pageDestroyed(){this.unwatch()}update(t){if(function(t){return("number"==typeof t||"string"==typeof t)&&null!=S[t]}(t))return this.setCtxData(S[t]);this.isUpdating||(this.isUpdating=!0,this.fetchThemeCSS(t).then(e=>{this.isUpdating=!1,S[t]=e,this.setCtxData(e)}).catch(()=>{this.setCtxData(C),this.isUpdating=!1}))}fetchThemeCSS(t){return function(t){var e=null==t?{}:{kdt_id:t};return Object(m.default)({path:"/wscshop/shop/shop_wide_style.json",query:e})}(t).then(t=>this.handleThemeCSS(t))}handleThemeCSS(t){return t?{themeCSS:t.global_theme_vars||t.globalThemeVars||I(t.colors),themeColors:t.colors,themeType:t.type,themeIcon:t.icon,themeTag:t.tag,themeRadius:t.radius,themeButton:t.button,shopStyleSettings:Object(y.a)(t,["colors","radius","tag","icon","button"])}:{}}setCtxData(t){Object.keys(t).forEach(e=>{this.ctx.data[e]=t[e]})}}G.lambdas={hexToRgb:function(t){var e=0,o=0,a=0,s=t=>parseInt(t,16);if(3===(t=t.slice(1)).length||6===t.length)return 3===t.length?(e=17*s(t[0]),o=17*s(t[1]),a=17*s(t[2])):(e=s(t[1])+16*s(t[0]),o=s(t[3])+16*s(t[2]),a=s(t[5])+16*s(t[4])),[e,o,a]}};var O=o("KUh3"),L=o.n(O),P=o("XBw/"),w=o.n(P),T=o("Hj1U"),j=o.n(T),x=o("zWWi"),D=o.n(x);class E{constructor(t){this.ctx=t.ctx}}E.widgets={GoodsGroupUmp:w.a,GoodsItemUmp:L.a,ExchangeModel:j.a,UmpInfoPopup:D.a};var _=o("taYb"),A=o("AGZf"),N=o("tmLU"),M=o("usDI"),B=o("/duV"),U=o("PKOW"),R=o("YeA1"),F=o("JQZX"),V=o("9DIb"),z=o.n(V),K=o("R2NP"),H=o("Ue/Y"),W=o.n(H),q=o("+I+c"),Y=o("mztD"),J=o("W1Ke"),X=o("87Y/"),$=o.n(X);function Q(t){var e=[];try{e=JSON.parse(t||"[]")||[]}catch(t){}return e.map(t=>t.v).join("，")}var Z=t=>{var e=[];try{e=JSON.parse(t||"[]")||[]}catch(t){e=[]}return e},tt=["unavailableItems","activities","shopName","kdtId","selectedPreferencePrice","goodsGroupList","isShowEstimatedPrice","isNewHopeShop"];function et(t){var e=t.propertyIds||[];return t.kdtId+"-"+t.goodsId+"-"+t.skuId+"-"+(t.activityId||0)+"-"+e.join("-")}function ot(t){var{tariffRule:e,tariffPrice:o,num:a}=t;return 0===e?"预计 ￥ "+(+o*a/100).toFixed(2):1===e?"商品已含税":""}var at=o("pn6R"),st=o.n(at),it=t=>((null==t?void 0:t.goodsGroupList)||[]).map(t=>(t.goodsList||[]).map(t=>t.alias)).flat(),rt=(t,e)=>{var o,s=(void 0===(o=e)&&(o=[]),o.reduce((t,e)=>Object(a.a)({},t,{[e.alias]:e.yzSecured}),{})),i=st()(t);return i.goodsGroupList.forEach(t=>{t.goodsList.forEach(t=>{t.yzGuarantee=s[t.alias]})}),i},dt=new Map,nt=t=>{var e=t.sort().join(",");return dt.has(e)},ct={useYzGuaranteeCache(t){var e=it(t);return nt(e)?rt(t,(t=>{var e=t.sort().join(",");return dt.get(e)})(e)):t},updateYzGuarantee(t){var e,o=it(t);return o.length?nt(o)?Promise.reject():(e=o,Object(m.default)({method:"post",path:"/wsctrade/goods-guarantee.json",data:{aliases:e},options:{rawResponse:!0}})).then(e=>{var a,s=null==(a=e.data)?void 0:a.securedItems;if(!s)return t;var i=rt(t,s);return((t,e)=>{var o=t.sort().join(",");dt.set(o,e)})(o,s),i}):Promise.reject()}},ut=["packages/shop/multi-store/index/index","packages/shop/multi-store/search/index","pages/common/blank-page/index","packages/ump/carve-coupon/index",/packages\/tangshi\//,/packages\/groupbuying\//,"pages/account/login/index"],lt={161201035:"优惠券活动已失效，无法再领取",161201033:"优惠券库存不足，无法再领取",161201406:"领取规则调整，该券不可再领",161201050:"当前领取人数太多，请稍后再试"};var ht={wechatSyncShoppingList:0},pt=[];pt.push(function(){var t=h.default.getApp(),{state:e}=t.$store,o=getCurrentPages().pop(),{route:a}=o||{};if(!ut.some(t=>t===a||t.test&&t.test(a))&&(void 0===(s=a)&&(s=""),"string"!=typeof s||!~s.indexOf("retail"))){var s,{isMultiStore:i,offlineId:r,openHideStore:d}=e.shop;return!i||r||null!=t&&t.__doingSwitchStore?void 0:(t.__doingSwitchStore=!0,d?h.default.navigate({url:"/packages/shop/multi-store/select-poi/index/index"}):h.default.navigate({url:"/packages/shop/multi-store/index/index"}))}});var gt=null,mt=!1;function vt(){ht.wechatSyncShoppingList=0}function bt(){setTimeout(()=>{pt&&pt.forEach(t=>{t()})},300)}function ft(){mt=!0}function yt(t){void 0===t&&(t={}),gt&&gt(t)}var kt,It,Ct,St=(kt=getApp(),It={"shop:info:change":vt,"app:offlineId:change":bt,"component:sku:cart":ft,"trade:order:create":ft,"order:leave:stop":yt},(Ct=Object.keys(It)).forEach(t=>{kt.on(t,It[t])}),()=>{Ct.forEach(t=>{kt.off(t,It[t])})});vt();class Gt{constructor(t){var e=this;this.dataWatches=[{dataName:"themeColors",func:()=>{this.ctx.data.themeStyle=this.getThemeStyle()}}],this.dataUnWatches=[],this.ctx=t.ctx,this.isUpdatingCartGoodsList=!1,Object(U.f)({type:U.a.REDIRECT,pageType:U.b.CART,fromRantaPage:!0}),getApp().isSwitchTab().then(t=>{this.ctx.data.isTabPage=t}),Object(M.b)(Object(B.getCurrentKdtId)()).then(t=>{this.ctx.data.shopMetaInfo=t}),this.ctx.env.getQueryAsync().then(async function(t){var o;void 0===t&&(t={});var{back:a="",channelId:s=0,repurchaseCouponStatus:i,couponValue:r,couponUnit:d,prefetchKey:n}=_.a.toCamelCase(t);e.ctx.data.emptyCartPath=a,e.ctx.data.showEmptyCart=!1,e.ctx.data.channelId=s||0,e.ctx.data.showShoppingCircle=ht.wechatSyncShoppingList,e.ctx.data.repurchaseCouponStatus=i,e.ctx.data.couponValue=r,e.ctx.data.couponUnit=d,e.ctx.data.hasValidGoods=!0,e.ctx.data.submitData={selectedPreferencePrice:0,isNewHopeShop:!1},e.ctx.data.bizName="cart",e.ctx.data.requestExtraParams="note,coupon",e.ctx.data.bookKey=0,e.ctx.data.displayData={},e.ctx.data.orderData={},e.ctx.data.isControlRecommendShow=!0,e.ctx.data.hasResponseValidGoods=!0,e.ctx.data.themeStyle=e.getThemeStyle();var c,u=(await(null==(o=e.ctx.lambdas)||null==o.getUserInfo?void 0:o.getUserInfo()))||{},{protocol:l}=u.state||{};e.ctx.data.isAuthProtocol=l,e.getCartGoodsList({isPageFirstFetch:!0,prefetchKey:n}),e.queryShopIsDrug(),c=e.getCartGoodsList.bind(e),pt.push(c),function(t){gt=t}(e.setOrderKeepData.bind(e)),e.initEvents(),e.initProcess(),e.initDataWatch(),e.getPresentCanSelect(),e.toastStatus()}),this.initCloudData()}getGoodsItemIdMap(){var{shopList:t,unavailableItems:e}=this.ctx.data,o={};return Object(F.a)(t,t=>{o[t.kdtId]={},Object(F.a)(t.goodsGroupList,e=>{Object(F.a)(e.goodsList,e=>{o[t.kdtId][e.cartId]=e})})}),Object(F.a)(e,t=>{o[t.kdtId][t.cartId]=t}),o}getUniqueGoodsMap(){var{shopList:t,unavailableItems:e}=this.ctx.data,o={};return Object(F.a)(t,t=>{o[t.kdtId]={},Object(F.a)(t.items,t=>{o[t.kdtId][t.goodsId+"_"+t.skuId+"_"+(t.activityId||0)]=t})}),Object(F.a)(e,t=>{o[t.kdtId][t.goodsId+"_"+t.skuId+"_"+(t.activityId||0)]=t}),o}getCurrentGoods(t){t=z()(t);var e=this.getGoodsItemIdMap(),o=this.getUniqueGoodsMap();return t.cartId?e[t.kdtId][t.cartId]:o[t.kdtId][t.goodsId+"_"+t.skuId+"_"+(t.activityId||0)]}getProtocol(){return this.$_protocol||(this.$_protocol=Promise.resolve(this.ctx.process.invoke("invoke-protocol").pop())),this.$_protocol}authProtocol(){return new Promise(t=>{this.getProtocol().then(e=>e.auth().then(()=>{this.ctx.data.isAuthProtocol=!0,this.setCartGoodsData({shopCart:this.tmpShopCart||[],unavailableItems:this.tmpUnavailableItems||[]}),this.tmpShopCart=[],this.tmpUnavailableItems=[],t(!0)})).catch(()=>{this.ctx.data.isAuthProtocol=!1,t(!1)})})}onPullDownRefresh(){this.ctx.event.emit("onPullDownRefresh"),this.getCartGoodsList()}onPageShow(){Object(R.b)(this,{pageStyleConfig:t=>{var{pageBgColor:e="#f7f8fa"}=t||{};getApp().trigger("trade-cart-page-bg-color",e)}}),mt&&(this.getCartGoodsList(),this.ctx.event.emit("onPullDownRefresh")),mt=!1,vt()}pageDestroyed(){St(),this.dataUnWatches.forEach(t=>{t()})}queryShopIsDrug(){return Object(m.default)({path:"/wsctrade/cartQueryShopIsDrug.json",method:"GET"}).then(t=>{var{valid:e=!1}=t;this.ctx.data.isDrugShop=e,e&&Object(K.b)("需求清单")})}setCartGoodsData(t){var{shopCart:e={},unavailableItems:o=[]}=void 0===t?{}:t;Object.assign(this.ctx.data,{shopCart:ct.useYzGuaranteeCache(e),unavailableItems:o}),this.ctx.data.hasValidGoods=(e.goodsGroupList||[]).some(t=>!!t.goodsList.length),this.ctx.data.showEmptyCart=!this.ctx.data.hasValidGoods&&!o.length,this.ctx.data.submitData={selectedPreferencePrice:e.selectedPreferencePrice,isNewHopeShop:e.isNewHopeShop},ct.updateYzGuarantee(e).then(t=>{Object.assign(this.ctx.data,{shopCart:t})}).catch(()=>{}),this.handleDefaultSelfFetchPrefetch(e)}handleDefaultSelfFetchPrefetch(t){var e;if(!this.locationIsAlready&&null!=t&&null!=(e=t.goodsGroupList)&&e.length){var a=t.goodsGroupList.some(t=>t.goodsList.find(t=>t.checked&&(t.logisticsTypeList||[]).includes("SELF_TAKE")));this.ctx.data.isHasSelfFetchGoodsSelected=a,a&&o.e("packages/async-main/chunk").then(o.bind(null,"7y9c")).then(t=>{var{registerLocation:e}=t;this.locationIsAlready=!0,e()})}}getCartGoodsList(t){var{isPageFirstFetch:e=!1,prefetchKey:o}=void 0===t?{}:t;return this.ctx.cloud.invoke("beforeCartRefresh").then(()=>{if(this.isUpdatingCartGoodsList)return Promise.reject();this.ctx.event.emit("updatingCart"),this.isUpdatingCartGoodsList=!0,A.a.loading({message:"加载中..."});var t={store_id:this.ctx.data.offlineId||0,supportReviveGroup:!0};this.ctx.channelId>0&&(t.channelId=this.ctx.channelId),this.ctx.data.groupId&&(t.groupId=this.ctx.data.groupId);var s=()=>{this.isUpdatingCartGoodsList=!1,A.a.clear(),this.ctx.event.emit("stopPullDownRefresh"),h.default.$native.stopPullDownRefresh&&h.default.$native.stopPullDownRefresh(),getApp().trigger("trade-cart-data-loaded")};return t.supportCombo=!0,t.excludedComboSubType=JSON.stringify(["optional_combo"]),t.disableSearchYzGuarantee=!0,Object(N.b)({prefetchKey:o,normalFetchCb:()=>Object(m.default)({data:t,path:"/wsctrade/cartGoodstList.json",method:"GET"})}).then(t=>{s();var o,i,r,d,n=(o=t,i=[],r=_.a.toCamelCase(o),d=[],{shopList:(r||[]).map(t=>{var{unavailableItems:e,activities:o,shopName:s,kdtId:r,selectedPreferencePrice:n=0,goodsGroupList:c=[],isShowEstimatedPrice:u,isNewHopeShop:l=!1}=t,h=Object(q.a)(t,tt),p=c.map(function(t){var e;void 0===t&&(t={});var o=((null==(e=t)?void 0:e.goodsList)||[]).map(t=>{var e,{activityId:o,goodsId:a,comboDetail:s}=t;return-1===d.indexOf(a)&&d.push(a),{comboDetail:s,cartId:t.cartId,kdtId:t.kdtId,channelId:t.channelId,canyinId:t.canyinId,goodsId:a,skuId:t.skuId,storeId:t.storeId,title:t.title,num:t.num,stock:t.stockNum,activityStartTime:t.activityStartTime,activityEndTime:t.activityEndTime,isShowStockNum:t.isShowStockNum,isShowStockShort:t.isShowStockShort,limitNum:t.limitNum||0,cutPrice:t.cutPrice,estimatedPrice:"number"==typeof t.estimatedPrice?t.estimatedPrice:"",price:t.payPrice,payPrice:t.payPrice,originPrice:t.originPrice,sku:(e=t,[Q(e.sku),Object(J.a)(e.properties)].filter(t=>!!t).join("，")),skuData:Z(t.sku),propertyIds:t.propertyIds,checked:!!t.selectState,maxNum:+t.limitNum?Math.min(t.limitNum,t.stockNum):t.stockNum,attachmentUrl:t.attachmentUrl,imgUrl:Object(Y.a)(t.attachmentUrl,"!300x300.jpg"),unique:et(t),extraAttribute:t.extraAttribute||"{}",messages:t.messages||"{}",alias:t.alias,logisticsTypeList:t.logisticsTypeList,goodsType:t.goodsType,activityId:o,weight:t.weight,activityType:t.activityType,activityAlias:t.activityAlias||"",activityTag:t.activityTag||"",activityTypeStr:t.activityTypeStr||"",isInstallment:t.isInstallment||!1,settlementRule:t.settlementRule,tariffPrice:t.tariffPrice,tariffPriceText:ot(t),tariffRule:t.tariffRule,properties:t.properties||[],createdTime:t.createdTime,updatedTime:t.updatedTime,deliverTime:t.deliverTime,startSaleNum:t.startSaleNum||0,revive:t.revive||!1,isSevenDayUnconditionalReturn:t.isSevenDayUnconditionalReturn||!1,yzGuarantee:t.yzGuarantee||!1,hideGuarantee:t.hideGuarantee||!1,startSoldTime:t.startSoldTime||"",disableSelectMsg:t.disableSelectMsg||"",bizExtension:t.bizExtension,birthdayRelation:t.birthdayRelation||{},quotaCycle:t.quotaCycle}});return Object(a.a)({},t,{goodsList:o})});return(e||[]).forEach(t=>{var e=t.attachmentUrl||Object(Y.a)("v2/image/wap/no-pic-v2.png"),o=t.activityId||0;i.push({cartId:t.cartId,kdtId:t.kdtId,channelId:t.channelId,goodsId:t.goodsId,goodsType:t.goodsType,skuId:t.skuId,storeId:t.storeId,productSkuId:t.skuId,title:t.title||"",messages:t.messages||"{}",price:t.payPrice,payPrice:t.payPrice,originPrice:t.originPrice,sku:Q(t.sku),num:t.num,errorMsg:t.errorMsg,imgUrl:Object(Y.a)(e,"!300x300.jpg"),unique:et(t),alias:t.alias,activityId:o,activityType:t.activityType,activityTag:"加价购"===t.activityTag?"换购":t.activityTag||""})}),Object(a.a)({kdtId:r,shopName:s,isNewHopeShop:l,goodsGroupList:p,activities:o,isShowEstimatedPrice:u,selectedPreferencePrice:n},h)}),unAvailableGoodsList:i,allGoodsIds:d}),c=n.shopList[0]||{};this.ctx.data.kdtId=c.kdtId||+Object(B.getCurrentKdtId)(),this.ctx.data.shopTitle=c.shopName||"",this.ctx.data.shopList=n.shopList||[],this.ctx.data.hasResponseValidGoods=(c.goodsGroupList||[]).some(t=>!!t.goodsList.length),this.ctx.data.isAuthProtocol?this.setCartGoodsData({shopCart:c,unavailableItems:n.unAvailableGoodsList||[]}):(this.tmpShopCart=c,this.tmpUnavailableItems=n.unAvailableGoodsList||[],this.setCartGoodsData({shopCart:[],unavailableItems:[]})),this.ctx.data.dataLoaded=!0,getApp().isSwitchTab().then(t=>{this.ctx.data.isTabPage=t}),!0!==this.ctx.data.isAuthProtocol&&this.authProtocol(),this.ctx.cloud.invoke("onGoodsListChange"),e&&this.ctx.inited()}).catch(t=>(s(),e&&this.ctx.inited(),Promise.reject(t)))})}setOrderKeepData(t){var{displayData:e={},orderData:o={}}=t||{},{bookKey:a}=o;a===this.ctx.data.bookKey&&(this.ctx.data.displayData=e,this.ctx.data.orderData=o,this.ctx.event.emit("ORDER_KEEP:open"))}getPresentCanSelect(){return Object(U.e)().then(t=>{var{order:e=!1}=t||{};this.ctx.data.canSelectPresent=e})}initProcess(){this.ctx.process.define("authProtocol",()=>{this.authProtocol().then(t=>{t&&this.getCartGoodsList()})}),this.ctx.process.define("navigateFromCart",t=>{var{link:e,navigateType:o="",znbType:a=""}=t;h.default.navigate({url:e,type:o})}),this.ctx.process.define("setGroupId",t=>{this.ctx.data.groupId=t,this.getCartGoodsList()}),this.ctx.process.define("updateCartList",()=>this.getCartGoodsList()),this.ctx.process.define("beforeCartClearHook",t=>this.ctx.cloud.invoke("beforeCartClear",t))}initEvents(){var t=this;Object(R.d)(this,{updateCartGoodsList:function(e){var{scene:o}=void 0===e?{}:e;t.getCartGoodsList().then(()=>{t.ctx.event.emit("cartGoodsListDidUpdate",{scene:o})})}})}initDataWatch(){this.dataUnWatches=this.dataWatches.map(t=>{var{dataName:e,func:o}=t;return this.ctx.watch(e,o)})}toastStatus(){setTimeout(()=>{var{repurchaseCouponStatus:t}=this.ctx.data;if(void 0!==t){if("0"===t){var{couponValue:e="",couponUnit:o=""}=this.ctx.data;return Object(A.a)("已为你领取"+e+o+"优惠券，下单享优惠")}lt[t]&&Object(A.a)(lt[t])}},5e3)}getThemeStyle(){var{themeColors:t={}}=this.ctx.data,e=Object.keys(t).reduce((e,o)=>Object(a.a)({},e,{["--"+o]:t[o]}),{});return Object.keys(e).reduce((t,o)=>""+t+o+":"+e[o]+";","")}initCloudData(){}}Gt.widgets={Main:W.a};var Ot=o("VFJj"),Lt=o.n(Ot),Pt="edit",wt="submit",Tt={[Pt]:{btnText:"完成",nextMode:wt},[wt]:{btnText:"编辑",nextMode:Pt}},jt=o("VmHG"),xt={isChainShop:!1,isSwitchOpen:!1,isWholesaler:!1,shopTitle:"",editMode:wt,shopMetaInfo:{}},Dt={btnText(){return Tt[this.editMode].btnText}},Et=t=>Object(m.default)(Object(a.a)({},t,{config:{}}));var _t=function(t){return{initData(){Promise.all([Object(m.default)({path:"/wscshopcore/top-bar/get-top-bar-setting.json",method:"GET",withCredentials:!0}),Et({path:"/wsctrade/wholesale/isWholesaler.json"})]).then(t=>{var[e,o]=t;this.isSwitchOpen=e.showSwitchBtn,this.isWholesaler=o||!1,this.isChainShop=[1,2].includes(+this.shopMetaInfo.shopRole)&&2==+this.shopMetaInfo.chainOnlineShopMode})},async switchEditMode(){var e=Tt[this.editMode].nextMode;if(t.data.editMode=e,"edit"===e){var o,s=((null==(o=t.data)?void 0:o.shopList)||[]).map(t=>{var e=(t.goodsGroupList||[]).map(t=>{var e=(t.goodsList||[]).map(t=>Object(a.a)({},t,{checked:!1}));return Object(a.a)({},t,{goodsList:e})});return Object(a.a)({},t,{goodsGroupList:e})});t.data.shopList=s}else await t.process.invokePipe("updateCartList")}}};class At{constructor(t){var e;this.ctx=t.ctx,this.store=(e=this.ctx,Object(jt.a)({state:()=>Object(a.a)({},xt),getters:Object(a.a)({},Dt),actions:Object(a.a)({},_t(e))})),this.ctx.data.editMode=wt,Object(jt.c)(this,["editMode","shopTitle","shopMetaInfo"])}}At.widgets={ShopHeader:Lt.a};var Nt=o("2jxH"),Mt=o.n(Nt),Bt=o("1cLy"),Ut=o.n(Bt);class Rt{constructor(t){this.ctx=t.ctx}}Rt.widgets={EmptyTip:Mt.a,CartEmptyBlock:Ut.a};var Ft=o("dpzq"),Vt=o.n(Ft);class zt{constructor(t){this.ctx=t.ctx}}zt.widgets={ShoppingCircle:Vt.a};var Kt=o("pg6f"),Ht=o.n(Kt),Wt=o("lv/a"),qt=o.n(Wt),Yt=o("1+N7"),Jt=o.n(Yt),Xt=o("q7RU"),$t=o.n(Xt),Qt=["goods"],Zt=t=>Object(m.requestV2)(Object(a.a)({},t,{config:{}}));function te(t){var{kdtId:e,goodsId:o,skuId:a,activityId:s=0,cartId:i=null,activityAlias:r=""}=t,d={kdtId:e,goodsId:o,skuId:a,activityId:s,cartId:i,activityAlias:r};return["storeId","channelId","canyinId"].forEach(e=>{t[e]>0&&(d[e]=t[e])}),d}function ee(t){var{num:e,combo:o}=t;return Zt({path:"/wsctrade/cart/updateCartGoodsNum.json",data:Object(a.a)({},te(t),{num:e,combo:o}),method:"POST"})}function oe(t){var e=Object(a.a)({},te(t),{messages:t.messages,propertyIds:t.propertyIds,extraAttribute:t.extraAttribute});return t.combo&&(e.combo=t.combo),"number"==typeof t.deliverTime&&(e.deliverTime=t.deliverTime),Zt({path:"/wsctrade/cart/reselect-goods.json",data:e,method:"POST"})}function ae(t){var{goodsList:e,type:o}=t,s=(e||[]).map(t=>Object(a.a)({},te(t)));return Zt({path:"add"===o?"/wsctrade/cart/batchSelectGoods.json":"/wsctrade/cart/batchUnselectGoods.json",method:"POST",data:{goodsList:s}})}function se(t){var{goods:e,type:o}=t;return Zt({path:"add"===o?"/wsctrade/cart/selectGoods.json":"/wsctrade/cart/unselectGoods.json",method:"POST",data:te(e)})}function ie(t){var{kdtId:e,type:o}=t;return Zt({path:"add"===o?"/wsctrade/cart/selectAllGoods.json":"/wsctrade/cart/unselectAllGoods.json",method:"POST",data:{kdtId:e}})}function re(t){var{goods:e}=t,o=Object(q.a)(t,Qt),{num:s}=e;return Zt({path:"/wsctrade/cart/deleteGoods.json",data:Object(a.a)({},o,te(e),{num:s}),method:"POST"})}var{platform:de}=Object(v.b)(),ne={shopCart:{},shopGoods:{},editMode:"submit",editCheckedGoods:{},themeCSS:"",themeColors:{},themeTag:{},themeStyle:"",onlineCourseUnselectFlag:!1,isIOS:"ios"===de,loadGoodsList:[],loadLoading:!0,finished:!1,pageNum:1,offlineId:0,listObNeedReLoad:!1},ce=o("gaeN"),ue={state:ne,getters:{kdtId(){return this.shopCart.kdtId},currentEditKdtId(){return"edit"===this.editMode?this.shopGoods.kdtId:0},themeGeneralColor(){return this.themeColors.general},themeGeneralAlpha10Color(){return $()(this.themeGeneralColor,.1)},isEditing(){return!!this.currentEditKdtId},hasGoods(){return(this.shopGoods.goodsGroupList||[]).some(t=>!!t.goodsList.length)},computedGoodsGroupList(){return this.hasGoods?this.shopGoods.goodsGroupList.map((t,e)=>Object(a.a)({},t,{uniqId:e})):[]},provideData(){if(!this.shopGoods)return{checkedGoodsList:[],isCheckedAll:!1};var t=[],e=!0;return this.isEditing?(this.shopGoods.goodsGroupList||[]).forEach(o=>{(o.goodsList||[]).forEach(o=>{this.editCheckedGoods[o.cartId+""]?t.push(o):e=!1})}):(this.shopGoods.goodsGroupList||[]).forEach(o=>{var a=(o.goodsList||[]).filter(t=>!Object(ce.a)(t));a.length&&a.forEach(o=>{o.checked?Object(ce.b)(o)&&t.push(o):e=!1})}),{checkedGoodsList:t,isCheckedAll:!!t.length&&e}},checkedGoodsList(){return this.provideData.checkedGoodsList},showEstimatedPrice(){return this.shopCart.isShowEstimatedPrice}},getActions:function(t){return{handlePullDownRefresh(){this.loadLoading=!0,this.finished=!1,this.pageNum=1,this.loadGoodsList=[]},handleStopLoading(){this.loadLoading=!1},handleToggleCheckedAll(){var{shopCart:e,editMode:o,isCheckedAll:s}=t.data;if("edit"===o)s?this.editCheckedGoods={}:(e.goodsGroupList||[]).forEach(t=>{(t.goodsList||[]).forEach(t=>{this.editCheckedGoods=Object(a.a)({},this.editCheckedGoods,{[t.cartId+""]:1})})});else{if(this.loading)return;this.loading=!0,this.onlineCourseUnselectFlag=!1,this.handleBatchUpdateSelectGoods({rangeType:"shop",type:s?"remove":"add"})}},updateShopGoods(t){this.shopGoods=t},resetEditCheckedGoods(){this.editCheckedGoods={}},handleWatchProvideData(e){var{checkedGoodsList:o,isCheckedAll:a}=e;t.data.checkedGoodsList=o,t.data.isCheckedAll=a},getLoadGoodsList(t){var e;if(void 0===t&&(t=!1),t&&1===this.pageNum)this.solveLoadGoodsList();else if((null==(e=this.computedGoodsGroupList)?void 0:e.length)>0){var o=Math.floor(this.computedGoodsGroupList.length/6)+1,a=this.loadGoodsList.length;this.loadLoading=!0,this.pageNum<=o&&6*this.pageNum>a&&setTimeout(()=>{this.solveLoadGoodsList()},300)}},updateLoadGoodsList(){var t=this.loadGoodsList.length;t>0?this.loadGoodsList=[...this.computedGoodsGroupList.slice(0,t)]:this.getLoadGoodsList(!0)},solveLoadGoodsList(){var e,o=Math.floor(this.computedGoodsGroupList.length/6)+1;this.loadGoodsList=[...this.loadGoodsList.concat(null==(e=this.computedGoodsGroupList)?void 0:e.slice(6*(this.pageNum-1),6*this.pageNum))],this.pageNum++,this.loadLoading=!1,this.pageNum>o&&(this.finished=!0,t.data.isValidGoodsLoadFinish=!0)},handleBatchUpdateSelectGoods(e){var{rangeType:o,type:a}=e,s={kdtId:this.kdtId,type:a};"shop"===o&&ie(s).then(()=>{this.loading=!1,t.event.emit("updateCartGoodsList")}).catch(t=>{this.loading=!1,Object(A.a)(((null==t?void 0:t.msg)||"操作失败")+", 请刷新或者重试")})},refreshCartGoodsList(){t.event.emit("updateCartGoodsList")},updateListObNeedReLoad(t){this.listObNeedReLoad=t}}},registerWatchs:function(t){t.watch("shopCart",e=>{var o=t.updatePresentSkuData(e);t.updateShopGoods(o),t.updatePresentInfo(),t.batchUnSelectEduOnlineGoods()}),t.watch("editMode",()=>{t.resetEditCheckedGoods()}),t.watch("canSelectPresent",()=>{t.getPresentListCookie()}),t.watch("provideData",e=>{t.handleWatchProvideData(e)}),t.watch("presentData",()=>{t.updatePresentInfo()}),t.watch("computedGoodsGroupList",(e,o)=>{((null==o?void 0:o.length)>0||(null==e?void 0:e.length)>0)&&t.updateLoadGoodsList()})}},le={presentData(){var t={};return(this.computedGoodsGroupList||[]).forEach(e=>{var{groupActivityInfoList:o=[],groupActivityInfo:s={}}=e||{},i=[];(null==o?void 0:o.length)>0?i=o:0===(null==o?void 0:o.length)&&s&&(i=[s]),i.forEach(e=>{var{activityId:o,activityType:s,selectablePresents:i=[],selectablePresentNum:r}=e,d=this.pickPresentCookieData[o],{skuIdList:n,selectablePresentNum:c}=d||{},u=i.filter(t=>t.isSelected);function l(t){return Object(a.a)({},t,{activityId:o,activityType:s,presentId:t.id,goodsSkuInfoList:t.goodsSkuInfoList.map(e=>Object(a.a)({},e,{isSelected:t.skuId===e.skuId}))})}if(this.selectablePresentNumMap[o]=r,n&&c===r){var h=i.reduce((t,e)=>{var{skuId:o,goodsSkuInfoList:s=[]}=e;return s.length?s.forEach(o=>{t[o.skuId]=Object(a.a)({},e,{sku:o.sku,skuId:o.skuId})}):t[o]=e,t},{});n.every(t=>h[t])&&(t.IS_SELECT_PRESENT=!0,u=n.map(t=>h[t]))}t[o]=u.map(l),n||i.length!==r||(t[o]=i.map(l))})}),t}},he=o("Sipi"),pe=["goodsList"],ge="pick_present_activity_id_map",me={state:{presentInfo:{goodsList:[],show:!1,activityId:0,pickGoodsList:[],selectablePresentNum:0},pickPresentCookieData:{},selectablePresentNumMap:{},canSelectPresent:!1,currentShowSkuGoods:{}},getters:le,getActions:function(t){return{updatePresentSkuData(t){var e,o=t=>{var e;return null!=t&&null!=(e=t.groupActivityInfo)&&e.selectablePresents?(t.groupActivityInfo.selectablePresents=t.groupActivityInfo.selectablePresents.map(t=>{var e,o,s=null!=(e=null==(o=t.goodsSkuInfoList)?void 0:o.find(t=>t.isSelected))?e:t;return Object(a.a)({},t,{sku:s.sku,skuId:s.skuId})}),t):t};t.goodsGroupList&&(t.goodsGroupList=null==(e=t.goodsGroupList)?void 0:e.map(t=>{var e,a;return(null==(e=t)||null==(a=e.groupActivityInfoList)?void 0:a.length)>0?t.groupActivityInfoList=t.groupActivityInfoList.map(t=>o(t)):t=o(t),t}));return t},updatePresentInfo(){var e=Object.keys(this.presentData).reduce((t,e)=>("IS_SELECT_PRESENT"!==e&&(t=t.concat(this.presentData[e])),t),[]),o=this.presentData.IS_SELECT_PRESENT?1:0;t.data.presentData={IS_SELECT_PRESENT:o,SELECTED_PRESENTS:o?e:[]}},getPresentListCookie(){t.env.getQueryAsync().then(t=>{var e=this.canSelectPresent&&t||{},{selectablePresentNum:o,isUserSelectPresent:s,activityId:i}=e,{presentIds:r="[]"}=e,d={};try{r=JSON.parse(r)}catch(t){r=[]}try{d=Object(he.b)(ge)||{};var{saveTime:n}=d||{};new Date().valueOf()-n>864e5&&(d={},Object(he.d)(ge,{}))}catch(t){d={}}if(i&&r.length&&("1"===s||1===s)){d[i]={skuIdList:r,selectablePresentNum:Number(o)};try{Object(he.d)(ge,Object(a.a)({},d,{saveTime:new Date().valueOf()}))}catch(t){}}this.pickPresentCookieData=d})},handleChangePresentPopup(e){var{goodsList:o}=e,s=Object(q.a)(e,pe),i={};o&&(i.goodsList=o),i=Object(a.a)({},this.presentInfo,i,s),this.presentInfo=i,t.data.presentPopupInfo=i},handlePickPresent(t){var{goodsList:e,activityId:o,selectablePresentNum:s}=t,i=Object(a.a)({},this.pickPresentCookieData,{[o]:{skuIdList:e.map(t=>{var{skuId:e}=t;return e}),selectablePresentNum:s},saveTime:new Date().valueOf()});this.pickPresentCookieData=i,Object(he.d)(ge,i),this.updatePresentInfo()},handleChangePresentSkuCallback(e){var{activityId:o,goodsData:s,skuData:i}=e,r=this.pickPresentCookieData,{skuIdList:d=[],selectablePresentNum:n}=r[o]||{},c={};if(Object.keys(this.pickPresentCookieData).length&&d.length)c=Object(a.a)({},r,{[o]:{skuIdList:d.map(t=>t===s.skuId?i.id:t),selectablePresentNum:n},saveTime:new Date().valueOf()});else{var u=(this.presentData[o]||[]).map(t=>t.skuId===s.skuId?i.id:t.skuId);c=Object(a.a)({},r,{[o]:{skuIdList:u,selectablePresentNum:this.selectablePresentNumMap[o]},saveTime:new Date().valueOf()})}var l=this.presentInfo.goodsList||[];if(l.length){var h=Object(a.a)({},this.presentInfo,{goodsList:l.map(t=>{var e,o,a=null!=(e=null==(o=s.goodsSkuInfoList)?void 0:o.find(t=>t.skuId===i.id))?e:{};return t.id===s.id&&(t.sku=a.sku,t.skuId=a.skuId),t})});t.data.presentPopupInfo=h}Object(he.d)(ge,c),this.pickPresentCookieData=c,this.updatePresentInfo(),t.event.emit("cartPresentSku:hide")},handleChangePresentSku(e){var o,s=Object(a.a)({},e,{goods:Object(a.a)({},e.goods,{presentSkuList:(null==(o=e.goods)?void 0:o.goodsSkuInfoList)||[]})});this.currentShowSkuGoods=Object(a.a)({},s,{goodsData:s.goods}),t.event.emit("cartPresentSku:show",s)},handlePresentSkuSelect(t){var{selectedSkuComb:e}=t;this.currentShowSkuGoods=Object(a.a)({},this.currentShowSkuGoods,{skuData:e})}}}},ve=o("lgMb"),be={state:{},getters:{},getActions:function(){return{batchUnSelectEduOnlineGoods(){if(this.isIOS&&!this.onlineCourseUnselectFlag){var t=[];this.computedGoodsGroupList.forEach(e=>{e.goodsList.forEach(e=>{var o,a;31===e.goodsType&&"1"===(null==(o=e.bizExtension)||null==(a=o.cartBizMark)?void 0:a.isOnlineCourse)&&t.push(e)})});var e={kdtId:this.kdtId,goodsList:t};null!=t&&t.length&&ae(e).then(()=>{this.onlineCourseUnselectFlag=!0,this.refreshCartGoodsList()}).catch(t=>{Object(ve.b)(t,{message:"操作失败，请稍后重试"})})}}}}},fe=o("NbSj"),ye=function(t){return{handleToggleCheckedAll(){var{shopCart:e,editMode:o,isCheckedAll:s}=t.data;if("edit"===o)s?this.editCheckedGoods={}:(e.goodsGroupList||[]).forEach(t=>{(t.goodsList||[]).forEach(t=>{this.editCheckedGoods=Object(a.a)({},this.editCheckedGoods,{[t.cartId+""]:1})})}),this.updateShopList({isChecked:s});else{if(this.loading)return;(s?t.cloud.invoke("beforeGoodsSelect",{isAll:!0}):t.cloud.invoke("beforeGoodsUnselect",{isAll:!0})).then(()=>{this.loading=!0,this.onlineCourseUnselectFlag=!1,this.handleBatchUpdateSelectGoods({rangeType:"shop",type:s?"remove":"add"})})}},handleBatchUpdateSelectGoods(e){var{rangeType:o,type:a}=e,s={kdtId:this.kdtId,type:a};"shop"===o&&ie(s).then(()=>{this.loading=!1,t.event.emit("updateCartGoodsList")}).catch(t=>{this.loading=!1,Object(ve.b)(t,{message:"操作失败，请稍后重试"})})},handleToggleSelectCartGoods(e){var{rangeType:o,goods:a,kdtId:s,isActivity:i,type:r}=e;return"single"===o?("add"===r?t.cloud.invoke("beforeGoodsSelect",{goodsList:[a]}):t.cloud.invoke("beforeGoodsUnselect",{goodsList:[a]})).then(()=>se({kdtId:this.kdtId,goods:a,type:r,isActivity:i}).then(()=>(t.event.emit("updateCartGoodsList",{scene:"selectedChange"}),t.cloud.emit("onGoodsChange",{goodsList:[a]}),!0)).catch(t=>{var e,o;return t.code=t.code||(null==(e=t.data)?void 0:e.code),t.msg=t.msg||(null==(o=t.data)?void 0:o.msg),Object(ve.b)(t,{message:"操作失败，请稍后重试"}),Promise.reject(t)})):"shop"===o?s?ie({kdtId:s,type:r}).then(()=>(t.event.emit("updateCartGoodsList"),!0)).catch(t=>(Object(A.a)(((null==t?void 0:t.msg)||"操作失败")+", 请刷新或者重试"),Promise.reject(t))):(Object(A.a)("kdtId为空"),Promise.resolve()):"all"===o?("add"===r?t.cloud.invoke("beforeGoodsSelect",{isAll:!0}):t.cloud.invoke("beforeGoodsUnselect",{isAll:!0})).then(()=>{var{shopList:e}=t.data,o=e.map(e=>ie({kdtId:e.kdtId,type:r}).then(()=>(t.event.emit("updateCartGoodsList"),!0)).catch(t=>(Object(A.a)(((null==t?void 0:t.msg)||"操作失败")+", 请刷新或者重试"),Promise.reject(t))));return Promise.all(o).then(()=>(t.cloud.emit("onGoodsChange",{isAll:!0}),!0))}):void 0},handleItemChecked(e,o,s){var{detail:i}=s,{rangeType:r,type:d,goods:n,goodsList:c=[],isActivity:u}=i;if("edit"===t.data.editMode)"batch"===r?c.forEach(t=>{this.editCheckedGoods=Object(a.a)({},this.editCheckedGoods,{[t.cartId+""]:"add"===d?1:0})}):this.editCheckedGoods=Object(a.a)({},this.editCheckedGoods,{[n.cartId+""]:"add"===d?1:0}),this.updateShopList({propsGoodsList:"batch"===r?c:[n],isChecked:"add"===d});else if("batch"===r){var l=c.filter(t=>!Object(ce.a)(t));if(!l.length)return void Object(A.a)("购物车里面尚未选中商品，请重新返回活动页/商品页加购");var h={kdtId:this.kdtId,goodsList:l,type:d,isActivity:u};(l[0].checked,t.cloud.invoke("beforeGoodsSelect",{goodsList:l})).then(()=>{ae(h).then(()=>{t.cloud.emit("onGoodsChange",{goodsList:l}),c.forEach((e,a)=>{o>=0&&a>=0&&this.updateGoodsList({type:"UPDATE_GOODS_SELECT_STATE",goodsGroupIndex:o,goodsIndex:a,val:"add"===d?1:0}),t.event.emit("updateCartGoodsList")})}).catch(t=>{Object(ve.b)(t,{message:"操作失败，请稍后重试"})})})}else{var p={kdtId:this.kdtId,goods:n,type:d,isActivity:u};(n.checked?t.cloud.invoke("beforeGoodsUnselect",{goodsList:[n]}):t.cloud.invoke("beforeGoodsSelect",{goodsList:[n]})).then(()=>{t.cloud.emit("onGoodsChange",{goodsList:[n]}),se(p).then(()=>{this.updateGoodsList({type:"UPDATE_GOODS_SELECT_STATE",goodsGroupIndex:o,goodsIndex:e,val:"add"===d?1:0}),t.event.emit("updateCartGoodsList",{scene:"selectedChange"})}).catch(t=>{Object(A.a)(((null==t?void 0:t.msg)||"操作失败")+", 请刷新或者重试")})})}},updateShopList(e){var o,{propsGoodsList:s=[],isChecked:i}=e,r=((null==(o=t.data)?void 0:o.shopList)||[]).map(t=>{var e=(t.goodsGroupList||[]).map(t=>{var e=(t.goodsList||[]).map(t=>{s.length?s.find(e=>e.cartId===t.cartId)&&(t.checked=i):t.checked=i;return t});return Object(a.a)({},t,{goodsList:e})});return Object(a.a)({},t,{goodsGroupList:e})});t.data.shopList=r},updateGoodsList(e){var{type:o,goodsGroupIndex:s,goodsIndex:i,val:r}=e;if("UPDATE_GOODS_NUM"===o){if(s>=0&&i>=0){var{shopCart:d}=t.data;d.goodsGroupList[s].goodsList[i].num=r,t.data.shopCart=Object(a.a)({},d)}}else if("UPDATE_GOODS_SELECT_STATE"===o){if(s>=0&&i>=0){var{shopCart:n}=t.data;n.goodsGroupList[s].goodsList[i].checked=!!r,t.data.shopCart=Object(a.a)({},n)}}else if("UPDATE_GOODS_AFTER_DELETE"===o&&s>=0&&i>=0){var{shopCart:c}=t.data;c.goodsGroupList[s].goodsList.length&&(c.goodsGroupList[s].goodsList.splice(i,1),t.data.shopCart=Object(a.a)({},c))}},handleDeleteGoods(e){var{goods:o,isActivity:a}=e,s="edit"===t.data.editMode;return t.cloud.invoke("beforeGoodsDelete",{goodsList:[o]}).then(()=>re({goods:o,isActivity:a,needConfirm:s}).then(()=>(t.event.emit("updateCartGoodsList"),t.cloud.emit("onGoodsChange",{goodsList:[o]}),!0)).catch(t=>Promise.reject(t)))},handleItemDelete(e,o,a){var{detail:{goods:s,isActivity:i}}=a,r="edit"===t.data.editMode;t.cloud.invoke("beforeGoodsDelete",{goodsList:[s]}).then(()=>{re({goods:s,isActivity:i,needConfirm:r}).then(()=>{this.updateGoodsList({type:"UPDATE_GOODS_AFTER_DELETE",goodsGroupIndex:o,goodsIndex:e});var{sku:a,skuData:i,skuId:r,goodsId:d,title:n}=s,c={no_sku:a?0:1,sku_id:r,sku_name:i,goods_id:d,goods_name:n};t.logger&&t.logger.log({et:"click",ei:"cart_decrease_goods_num",en:"购物车页面-删除商品",params:c}),t.logger&&t.logger.log({et:"click",ei:"remove_from_cart",en:"购物车移除商品",params:c}),t.event.emit("updateCartGoodsList"),t.cloud.emit("onGoodsChange",{goodsList:[s]})}).catch(t=>Object(ve.b)(t,{message:"商品删除失败，请稍后重试"}))})},handleSetCartGoodsNum(e){var{val:o,goods:s}=e;return t.cloud.invoke("beforeGoodsNumChange",{num:o,cartId:s.cartId,goodsId:s.goodsId}).then(()=>{var e=Object(a.a)({},s,{num:o});return s.comboDetail&&(e.combo={comboType:s.comboDetail.comboType,groupList:s.comboDetail.groupList}),ee(e).then(()=>{t.cloud.emit("onGoodsChange",{goodsList:[s]}),t.cloud.emit("onGoodsNumChange",s),t.event.emit("updateCartGoodsList",{scene:"numChange"})}).catch(t=>{Object(ve.b)(t,{message:"操作失败，请稍后重试"})})})},handleItemNumChange(e,o,s){var{detail:i}=s,{num:r,goods:d}=i;t.cloud.invoke("beforeGoodsNumChange",{num:r,cartId:d.cartId,goodsId:d.goodsId}).then(()=>{this.updateGoodsList({type:"UPDATE_GOODS_NUM",cartId:"",goodsGroupIndex:o,goodsIndex:e,val:r});var s=Object(a.a)({},d,{num:r});d.comboDetail&&(s.combo={comboType:d.comboDetail.comboType,groupList:d.comboDetail.groupList}),ee(s).then(()=>{t.cloud.emit("onGoodsChange",{goodsList:[d]}),t.cloud.emit("onGoodsNumChange",d),t.event.emit("updateCartGoodsList",{scene:"numChange"})}).catch(t=>{Object(ve.b)(t,{message:"操作失败，请稍后重试"}),this.updateGoodsList({type:"UPDATE_GOODS_NUM",cartId:"",goodsGroupIndex:o,goodsIndex:e,val:d.num})})})},handleBatchDeleteGoods(e){var{goodsList:o}=e;return t.cloud.invoke("beforeGoodsDelete",{goodsList:[o]}).then(()=>(A.a.loading(),function(t){var e=(t||[]).map(t=>Object(a.a)({},te(t),{num:t.num}));return Zt({path:"/wsctrade/cart/deleteBatchList.json",method:"POST",data:{ids:e}})}(o).then(e=>{if(e)return t.event.emit("updateCartGoodsList"),t.cloud.emit("onGoodsChange",{goodsList:o}),A.a.clear(),fe.a.close(),Promise.resolve(!0);Object(A.a)("请刷新或者重试")}).catch(t=>(Object(ve.b)(t,{message:"删除商品失败，请稍后重试"}),Promise.reject(t)))))},handleUpdateGoodsSku:e=>oe(e).then(()=>(t.event.emit("updateCartGoodsList"),t.event.emit("cartGoodsSku:hide"),t.cloud.emit("onGoodsChange",{goodsList:[e]}),Promise.resolve(!0))).catch(t=>(Object(ve.b)(t,{message:"操作失败，请稍后重试"}),Promise.reject(t))),async handleChangeGoodsSkuCallback(e){if(this.currentSkuData){var{skuData:o={},pluginsResult:s={}}=e||{},{currentShowSkuGoods:i,currentSkuData:r}=this,{messages:d,selectedSkuComb:n,selectedNum:c}=o,{id:u}=n,{goodsAttributes:l={}}=s,h=Object.keys(d).map(t=>d[t]),p=h.length?JSON.stringify(h):"",g=Object.values(l).reduce((t,e)=>t.concat(e),[]),m={};try{m=JSON.parse(i.messages)}catch(t){m={}}var v=Object.keys(m).map(t=>m[t]),b=v.length?JSON.stringify(v):"";if(u!==i.skuId||p!==b||c!==i.num||g.join(",")!==(i.propertyIds||[]).join(",")){var{itemDataModel:f={}}=r,{comboMark:y={},comboDetailModel:k={}}=f,I=null;if(y.isCombo){var{comboGroupModels:C=[]}=k,S=C.filter(t=>t.skuId===u);if(null!=S&&S.length){var{comboSubItemModels:G=[],goodsComboGroupId:O}=S[0],L=[];G.forEach(t=>{var{skuRelatedModels:e=[],propModels:o=[]}=t,a=o.reduce((t,e)=>{var{textModels:o=[]}=e;return o.forEach(e=>{t.push(e.id)}),t},[]);e.forEach(t=>{var{combineNum:e,itemId:o,price:s,skuId:i}=t;L.push({goodsId:o,num:e,price:s,propertyIds:a,skuId:i})})}),I={comboType:y.comboType,groupList:[{id:O,subComboList:L}]}}}return oe(Object(a.a)({},this.currentShowSkuGoods,{skuId:u,propertyIds:g,messages:p,combo:I})).then(()=>{t.event.emit("updateCartGoodsList"),t.event.emit("cartGoodsSku:hide"),t.cloud.emit("onGoodsSkuChange",i),t.cloud.emit("onGoodsChange",{goodsList:[i]})}).catch(t=>{var e;Object(A.a)(((null==t?void 0:t.msg)||(null==t||null==(e=t.data)?void 0:e.msg)||"操作失败")+", 请刷新或者重试")})}t.event.emit("cartGoodsSku:hide")}},handleChangeGoodsSku(e){var o=this;this.currentSkuData=null,this.currentShowSkuGoods=e;var s,i={alias:(null==e?void 0:e.alias)||""};e.storeId&&(i.offlineId=e.storeId),(s=i,Zt({data:s,path:"/wsctrade/fetch-sku.json"})).then(function(s){var i,r,d;void 0===s&&(s={}),s=_.a.toCamelCase(s),o.currentSkuData=s;var n=s.itemSalePropList||[],c=(null==(i=s.itemActivitySpuModels)?void 0:i.length)>0?s.itemActivitySpuModels[0]:{},u={sku:Object(a.a)({},s,c,{priceTags:c.priceTitle?[{text:c.priceTitle}]:[]}),goodsAttributes:n,goods:{id:e.goodsId,title:e.title,picture:e.imgUrl,alias:e.alias,propertyIds:e.propertyIds},skuConfig:{buyText:"确定",skuSence:"buy"},messageConfig:{initialMessages:JSON.parse(e.messages||"{}")},baseConfig:{isShowSkuStepper:!1}},l=null!=(r=null==(d=s.list)?void 0:d.find(t=>t.id===e.skuId))?r:{};t.event.emit("cartGoodsSku:show",{data:u,param:{initialSku:Object(a.a)({},l,{selectedNum:e.num}),skuScene:"buy"}})}).catch(t=>{Object(ve.b)(t,{message:"商品信息获取失败，请稍后重试"})})},handleHideSkuShow(){this.currentSkuData=null,this.currentShowSkuGoods=null}}},ke=[ue,me,be].reduce((t,e)=>{return void 0===(o=t)&&(o={}),void 0===(s=e)&&(s={}),{state:Object(a.a)({},o.state,s.state),getters:Object(a.a)({},o.getters,s.getters),actions:Object(a.a)({},o.actions,s.actions)};var o,s},{});function Ie(t){var e=Object(jt.a)({state:()=>Object(a.a)({},ke.state),getters:Object(a.a)({},ke.getters),actions:Object(a.a)({},ke.actions,ue.getActions(t),me.getActions(t),be.getActions(),ye(t))});return(t=>{ue.registerWatchs(t)})(e),e}class Ce{constructor(t){this.ctx=t.ctx,this.store=Ie(this.ctx),this.ctx.data.isValidGoodsLoadFinish=!1,this.ctx.process.define("updateSelectGoods",se),this.initCtxData(),this.initCloudData()}onPageShow(){this.store.updateListObNeedReLoad(!0)}initCtxData(){Object(jt.c)(this,["offlineId","shopCart","editMode","themeCSS","themeColors","themeStyle","themeTag","canSelectPresent","hasResponseValidGoods"])}initCloudData(){}}Ce.widgets={ValidGoods:Ht.a,Present:qt.a,GoodsGroupItem:Jt.a,GoodsItem:$t.a};var Se=o("Dfji"),Ge=o.n(Se),Oe=o("2ndC"),Le=o.n(Oe),Pe=o("Dp64"),we=o.n(Pe),Te=o("IVNB"),je=o.n(Te),xe=o("11l0"),De=o.n(xe);class Ee{constructor(t){this.ctx=t.ctx,this.initCloudData()}initCloudData(){}}Ee.widgets={Goods:Le.a,GoodsBlock:we.a,InvalidGoods:Ge.a,InvalidMask:De.a,InvalidGoodsBlock:je.a};var _e=o("36wS"),Ae=o.n(_e),Ne=o("qf5B"),Me=o("Pz1p"),Be={dataLoaded:!1,editMode:Ne.a.SUBMIT,isCheckedAll:!1,loading:!1,submitData:{},showEmptyCart:!1,checkedGoodsList:[],separateBuy:{show:!1,type:"",data:[]},themeCSS:"",themeStyle:"",presentData:{IS_SELECT_PRESENT:0,SELECTED_PRESENTS:[]},isDrugShop:!1,safeBottom:Object(Me.a)(),isTabPage:!1,shopCart:{},isHasSelfFetchGoodsSelected:!1},Ue=o("Mp2s");function Re(t,e){if(d=typeof(r=t),null!=r&&("object"===d||"function"===d))for(var o=Object.keys(t),a=-1,s=o.length;++a<s;){var i=o[a];if(e(t[i],i,t))break}var r,d;return t}function Fe(t,e){for(var o=-1,a=t.length;++o<a&&!1!==e(t[o],o,t););return t}var Ve={popupBottom(){return this.isTabPage?49:0},iconName(){return this.isCheckedAll?"checked":"circle"},wrapperStyle(){return"bottom: "+this.popupBottom+"px; "+this.themeCSS},rootClass(){return{root:"custom-class cart-bottom "+(this.safeBottom?"cart-bottom--safe":"")}},iconCustomClass(){return this.isCheckedAll?"icon--checked":"icon--unchecked"},submitBtnClass(){return this.totalNum?"pay-btn":"pay-btn--disabled"},totalNum(){return this.checkedGoodsList.length},btnName(){return this.isEditMode?"删除":"结算"},isReceiveBestCoupon(){var{shopCart:t={}}=this,{promotionDetails:e=[],showPromotionDetail:o=!1}=t,a=e.filter(t=>105===t.appType);return!a.length||a[0].benefitId||!o},cartBottomData(){var t,e,{shopCart:o}=this,a={num:0,totalPrice:0,desc:"不含运费",totalDiscount:0,goodsTotalPrice:0,promotionDetails:[],isShowPromotionDetail:!1},s=o,i=Object(Ue.a)(s,"selectedPreferencePrice",0),r=Object(Ue.a)(s,"selectedDiscountFee",0);return a.promotionDetails=s.promotionDetails||[],a.isShowPromotionDetail=s.showPromotionDetail,a.totalDiscount=a.isShowPromotionDetail&&a.promotionDetails.length?r:i,this.isShowDiscountBar=!!a.promotionDetails.length&&a.isShowPromotionDetail,t=this.checkedGoodsList,e=t=>{a.num+=1;var e=t.ingredientInfoList||[],o=0;e.length>0&&(o=e.reduce((t,e)=>t+e.payPrice,0)),this.isShowDiscountBar?a.goodsTotalPrice+=(t.originPrice+o)*t.num:a.goodsTotalPrice+=(t.payPrice+o)*t.num,0===t.tariffRule&&(a.desc="不含运费和进口税")},(Array.isArray(t)?Fe:Re)(t,e),a.totalPrice=Math.max(a.goodsTotalPrice-a.totalDiscount,0),a},isEditMode(){return this.editMode===Ne.a.EDIT}},ze=o("w2Y9"),Ke=o.n(ze),He=o("w4n3"),We=o.n(He),qe="/wsctrade/order/book.json",Ye="/wsctrade/cart/getVoucher.json",Je="/wsctrade/drug/isInWhiteList.json";function Xe(t,e,o){void 0===o&&(o="POST");return Object(m.default)({path:t,data:e,method:o,config:{}})}var $e={postBookKey:function(t){return e=qe,o=t,void 0===a&&(a="POST"),Object(m.requestV2)({path:e,data:o,method:a,config:{}});var e,o,a},getVoucher:function(t){return Xe(Ye,t,"POST")},getDrugWhiteList:function(){return Xe(Je,{},"GET")}},Qe=o("zMoS");o("xyw3");function Ze(t){void 0===t&&(t=[]);var e=[];return t.forEach(t=>{Object(Qe.a)(t,"propValueList",[]).forEach(t=>{e.push(t.propValueId)})}),e}var to=t=>{if(!t)return{};var e=Object(he.b)("pick_present_activity_id_map")||{},o=Object.keys(e).filter(t=>/\d+/.test(t));return t.SELECTED_PRESENTS=t.SELECTED_PRESENTS.filter(t=>o.includes(String(t.activityId))),t};var eo=o("mM1a"),oo=function(t){return{updatePopupBottom(t){this.popupBottom=t},handleCheckAllGoods(){t.event.emit("toggleCheckedAll")},handleBtnTap(){if(this.totalNum&&!this.loading)if(this.isEditMode)t.event.emit("deleteCartItems");else{var e=this.checkedGoodsList.map(t=>Object(a.a)({},t,We()(t)));Promise.all([t.cloud.invoke("handleCartSubmitBeforeAsync",{list:e}),t.cloud.invoke("beforeOrderCreate")]).then(()=>{this.buyWithGoods({list:this.checkedGoodsList})})}},isDrugGoodsValid(){var t=!0,e={};return this.checkedGoodsList.forEach(o=>{var a,s;"1"===(null==o||null==(a=o.bizExtension)||null==(s=a.cartBizMark)?void 0:s.IS_PRESCRIPTION_DRUG)&&(e[o.goodsId]=(e[o.goodsId]||0)+o.num,e[o.goodsId]>1e4&&(Object(A.a)("为保障用药安全，每种处方药不得超过10000件"),t=!1))}),Object.keys(e).length>1e4&&(Object(A.a)("一笔订单不得超过10000种处方药"),t=!1),t},handleSeparateBuy(t){var{list:e=[],expressType:o}=t;this.buyWithGoods({list:e,expressType:o})},sendBestCoupon(){return new Promise(t=>{try{var e=this.cartBottomData.promotionDetails.filter(t=>105===t.appType);$e.getVoucher({activityId:e[0].activityIds[0],bizName:"shopping_cart",source:"shopping_cart_auto_take"}).then(()=>{t("已为你领取1张优惠券，下单享优惠")}).catch(e=>{t(e.msg||"领券失败")})}catch(e){t("")}})},async buyWithGoods(e){var{list:o=[],expressType:s}=void 0===e?{list:[]}:e;this.loading=!0;var i,r,d,n,c,u,l=function(t){var e={HAITAO:{title:"海淘商品",list:[],totalPrice:0},PERIOD_BUY:{title:"周期购商品",list:[],totalPrice:0},COMMON:{title:"普通商品",list:[],totalPrice:0},COURSE:{title:"课程",list:[],totalPrice:0}},o=[];return Object(F.a)(t,t=>{var o=Object(Qe.a)(t,"settlementRule.settlementMark");e[o]||(o="COMMON"),e[o].totalPrice+=t.payPrice*t.num,e[o].list.push(t)}),Object(F.a)(e,t=>{t.list.length&&o.push(t)}),o.length>1?{needSeparate:!0,hasCourse:o.some(t=>"课程"===t.title),data:o}:{needSeparate:!1}}(o);if(l.hasCourse&&t.logger.log({et:"click",ei:"cart_settlement_click",en:"教育商品购物车结算"}),l.needSeparate)return this.loading=!1,void(this.separateBuy={show:!0,type:l.hasCourse?Ne.b.COURSE_MIX_TYPE:Ne.b.MIX_TYPE,data:l.data});if(r={NORMAL_EXPRESS:{title:"快递发货",expressType:0,list:[]},LOCAL_DELIVERY:{title:"同城配送",expressType:2,list:[]},SELF_TAKE:{title:"到店自提",expressType:1,list:[]}},d=[],n=(i=o).length,c=!0,u=0,Object(F.a)(i,t=>{var{logisticsTypeList:e}=t;Array.isArray(e)&&0===e.length&&(u++,Object(F.a)(r,e=>{e.list.push(t)})),Object(F.a)(e,e=>{var o=r[e];o&&o.list.push(t)})}),Object(F.a)(r,t=>{var e=t.list.length,o=0;(e>u||e===n)&&(Object(F.a)(t.list,t=>{o+=t.payPrice*t.num}),t.totalPrice=o,d.push(t)),e===n&&(c=!1)}),(l={needSeparate:c,data:d}).needSeparate)return this.loading=!1,void(this.separateBuy={show:!0,type:Ne.b.LOGISTICS,data:l.data});if(this.submitData.isNewHopeShop){var h=function(t){return void 0===t&&(t=[]),t.map(t=>{var e="",o="";try{e=JSON.parse(t.extraAttribute).bizData||"",o=JSON.parse(t.messages||null)}catch(t){}var a={activityAlias:"",activityId:0,activityType:0,message:o,num:t.num,price:t.payPrice,skuId:t.skuId,goodsId:t.goodsId,kdtId:t.kdtId,bizTracePointExt:e,propertyIds:Ze(t.properties)};return 24==+t.activityType&&Object.assign(a,{activityId:t.activityId,activityType:24}),a})}(o);h.length?(this.separateBuy.show=!1,this.goOrderNewShop({goodsList:h,expressType:s})):Object(A.a)("请选择商品")}else{var p=function(t,e){void 0===t&&(t=[]),void 0===e&&(e={});var o={canyinChannel:1,canyinIds:[]},s=[],i=[],r=[],d=[{kdtId:Object(Qe.a)(t,"[0].kdtId"),storeId:Object(Qe.a)(t,"[0].storeId",0)}];return t.forEach(t=>{var e,d,n;try{n=JSON.parse(t.extraAttribute||"{}").bizData}catch(t){}var c={kdtId:t.kdtId,goodsId:t.goodsId,skuId:t.skuId,propertyIds:t.propertyIds||[],activityId:t.activityId,activityType:+t.activityType||0},u=Object(Qe.a)(t,"bizExtension.cartBizMark.tpps"),{birthdayRelation:l={}}=t,h=Object(a.a)({},c,{storeId:t.storeId||0,price:t.payPrice||0,num:t.limitNum?Math.min(t.num,t.limitNum):t.num,itemMessage:t.messages||"",extensions:{tpps:u,CART_ID:t.cartId,BIRTHDAY_RELATION_NET_ORDER_MARK:l.birthdayRelationNetOrderMark,RELATION_BLESSING:l.relationBlessing,RELATION_TYPE_ID:l.relationTypeId,RELATION_TYPE_NAME:l.relationTypeName},isSevenDayUnconditionalReturn:t.isSevenDayUnconditionalReturn||!1});if(null!=t&&null!=(e=t.comboDetail)&&null!=(d=e.groupList)&&d.length){var p=[];t.comboDetail.groupList.forEach(t=>{t.subComboList.forEach(t=>{var{goodsId:e,groupId:o,num:a,skuId:s,properties:i=[]}=t,r=i.map(t=>t.valId);p.push({goodsId:e,groupId:o,num:a,skuId:s,propertyIds:r})})}),h.combo={comboType:t.comboDetail.comboType,subComboList:p}}t.deliverTime&&(h.deliverTime=t.deliverTime);var g=Object(Qe.a)(t,"bizExtension.cartBizMark.promotionMark","");g&&(h.promotionMark=g);var m=Object(a.a)({},c,{bizTracePointExt:n,cartCreateTime:t.createdTime,cartUpdateTime:t.updatedTime}),v=Object(a.a)({},c,{activityAlias:t.activityAlias});s.push(h),i.push(m),r.push(v),t.canyinId&&o.canyinIds.push(t.canyinId),(t.ingredientInfoList||[]).forEach(e=>{s.push({kdtId:e.kdtId,goodsId:e.goodsId,skuId:e.skuId,num:t.num,price:e.price,extensions:{tpps:u}}),r.push({kdtId:e.kdtId,goodsId:e.goodsId,skuId:e.skuId})})}),{config:o,items:s,sellers:d,source:{itemSources:i,orderFrom:"cart"},ump:{activities:r},extensions:Object(a.a)({},to(e))}}(o,this.presentData);if(!this.isReceiveBestCoupon){var g=await this.sendBestCoupon();p.config.preToastDesc=g}p.items.length?(this.separateBuy.show=!1,this.goOrder({goToBuyData:p,expressType:s,hasCourse:o.some(t=>31===t.goodsType)})):Object(A.a)("请选择商品")}},goOrderNewShop(e){var{goodsList:o,expressType:a}=e;t.logger.log({et:"click",ei:"cartpage_buy",en:"结算购物车",si:t.data.kdtId});var s={type:"goods",goods_list:o};"number"==typeof a&&(s.expressTypeChoice=a),this.loading=!1;var i=t.lambdas.setDb(s);t.process.invoke("navigateFromCart",{link:Ke.a.add("/packages/order/index",{dbid:i,orderFrom:"cart"})})},handlePrefetchDefaultSelfFetch(e){var a=e.items.map(t=>({goodsId:null==t?void 0:t.goodsId,skuId:null==t?void 0:t.skuId,num:null==t?void 0:t.num})),{kdtId:s}=t.data;o.e("packages/async-main/chunk").then(o.bind(null,"7y9c")).then(t=>{var{fetchDefaultSelffetchPoint:e}=t;e({kdtId:s,items:a})})},async goOrder(e){var o=this,{goToBuyData:a,expressType:s,hasCourse:i}=e;return t.logger.log({et:"click",ei:"cartpage_buy",en:"结算购物车",si:t.data.kdtId}),"number"==typeof s&&(a.delivery={expressTypeChoice:+s}),this.isHasSelfFetchGoodsSelected&&this.handlePrefetchDefaultSelfFetch(a),$e.postBookKey(a).then(async e=>{var{bookKey:o}=e;t.data.bookKey=o,setTimeout(()=>{this.loading=!1},1500);var a="https://cashier.youzan.com/pay/wsctrade_buy?book_key="+o+"&showwxpaytitle=1&kdt_id="+t.data.kdtId;if(!this.isDrugShop||!(await this.isInDrugWhiteList()))return i?(a="https://cashier.youzan.com/pay/wscvis_buy?orderFrom=cart&book_key="+o+"&showwxpaytitle=1&kdt_id="+t.data.kdtId,void t.process.invoke("navigateFromCart",{link:a})):void t.process.invoke("navigateToTradeBuy",{navigateParams:{bookKey:o,orderFrom:"cart"}});t.process.invoke("navigateFromCart",{link:a})}).catch(function(t){void 0===t&&(t={}),o.loading=!1,Object(ve.b)(t,{message:"结算失败，请稍后重试"})})},isInDrugWhiteList:async()=>new Promise((t,e)=>{var{scene:o}=Object(eo.a)(),a=getCurrentPages&&getCurrentPages()||[],s=a[a.length-1]||{route:""},{route:i}=s;1154!==o&&(i.indexOf("trade-buy/order/buy/index")>-1||i.indexOf("goods-v2/detail/index")>-1)?$e.getDrugWhiteList().then(function(e){void 0===e&&(e={data:!1}),e.data?t(!0):t(!1)}).catch(()=>{t(!1)}):t(!1)}),handleCloseSeparateBuyPopup(){this.separateBuy.show=!1}}};class ao{constructor(t){var e;this.ctx=t.ctx,this.store=(e=this.ctx,Object(jt.a)({state:()=>Object(a.a)({},Be),getters:Object(a.a)({},Ve),actions:Object(a.a)({},oo(e))})),this.initMapCtxData(),this.initCloudData()}initMapCtxData(){Object(jt.c)(this,["showEmptyCart","submitData","editMode","checkedGoodsList","isCheckedAll","presentData","themeCSS","themeStyle","isDrugShop","isTabPage","dataLoaded","shopCart","isHasSelfFetchGoodsSelected"])}initCloudData(){}}ao.widgets={Submit:Ae.a};var so=o("/REv"),io=o.n(so);class ro{constructor(t){this.ctx=t.ctx}}ro.widgets={OrderKeep:io.a};var no=o("YHox"),co=o.n(no),uo=o("DLsp"),lo=o.n(uo),ho=o("mBgG"),po=o.n(ho),go=o("XcuM"),mo=o.n(go),vo=o("sAuq"),bo={hasValidGoods:!0,themeCSS:"",themeColors:{},themeStyle:"",couponList:[]},fo={showCouponBar(){return this.hasValidGoods&&this.couponList.length>0},topCouponList(){var t=this.couponList.slice(0,3);if(this.couponList.length>=3){var e=t.reduce((t,e)=>t+e.use_threshold_and_value_copywriting,"");e.replace(/[^\x00-\xff]/g,"__").length>32&&(t=t.slice(0,2))}return t},themeGeneralAlpha10Color(){var{general:t}=this.themeColors;return $()(t,.1)}};class yo{constructor(t){this.ctx=t.ctx,this.store=Object(jt.a)({state:()=>Object(a.a)({},bo),getters:fo,actions:{}}),this.initData(),this.initCloudData()}initData(){var t;this.ctx.data.couponList=[],null==(t=Object(vo.a)({kdtId:this.ctx.data.kdtId,limit:20}))||t.then(t=>{this.ctx.data.couponList=t||[]}),Object(jt.c)(this,["themeCSS","couponList","hasValidGoods","themeColors","themeStyle"])}initCloudData(){}}yo.widgets={CouponBar:co.a,CouponListPopup:lo.a,CouponTag:mo.a,CouponBarBlock:po.a};var ko=o("n4ao"),Io=o.n(ko);class Co{constructor(t){this.ctx=t.ctx}}Co.widgets={PresentPopup:Io.a};var So=o("1lan"),Go=o.n(So),Oo=o("X197"),Lo=o.n(Oo),Po=o("/xs4"),wo=o.n(Po);class To{constructor(t){this.ctx=t.ctx}}To.widgets={PresentGoods:Go.a,Price:Lo.a,InvalidMask:wo.a};var jo=o("YehF"),xo=getApp();function Do(t){var e=Object(a.a)({useVersion2:!0,defaultPointDeductEffect:!0,useNewCoupon:!0,isSupportDefaultSelfFetch:!0,useOrderKeep:!0,isOptimalSolution:!0,isOverlyingCoupon:!0,isNewMemberFlow:!0},t);return xo.getShopInfo().then(t=>{Object(jo.e)(t)&&Object.assign(e,{isSupportSpecialPeriodCost:!0});var{scene:o}=(null==h.default.$native.getEnterOptionsSync?void 0:h.default.$native.getEnterOptionsSync())||(null==h.default.$native.getLaunchOptionsSync?void 0:h.default.$native.getLaunchOptionsSync())||{};return o&&(e.scene=o),Object(m.default)({origin:"cashier",path:"/pay/wsctrade/order/buy/prepare-by-book-key.json",data:e})})}class Eo{constructor(t){this.ctx=t.ctx,this.ctx.process.define("navigateToTradeBuy",this.navigateToTradeBuy.bind(this))}navigateToTradeBuy(t){var{navigateParams:e,requestParams:o={}}=t;Object(U.e)().then(t=>{var{bookKey:s=""}=e,i=Object(a.a)({bookKey:s},o),r=Object(a.a)({},e);Object(N.c)({navigatePath:"trade-buy",navigateCb:e=>{t.order&&(r.prefetchKey=e),Object(U.f)({pageType:U.b.ORDER,query:r})},prefetchCb:()=>Do(i)})})}}Eo.lambdas={getTradeBuyPreFetchQuery:function(){var t=xo.tradeBuyPreFetchQuery?Object(a.a)({},xo.tradeBuyPreFetchQuery):null;return xo.tradeBuyPreFetchQuery=null,t},getTradeBuyPageData:function(t){var{prefetchKey:e,params:o}=t;return Object(N.b)({prefetchKey:e,normalFetchCb:()=>Do(o)})}};var _o=o("nmlL"),Ao=o.n(_o),No={kdtId:0,offlineId:0,couponAddOnData:{},originData:{},canUseCouponAddOn:!1,themeColors:{},themeStyle:"",shopCart:{},coupons:[]},Mo={addOnCopywriting(){var t;return(null==(t=this.couponAddOnData)?void 0:t.addOnCopywriting)||""},couponNotFullyFetched(){var t,e;return null==(t=this.couponAddOnData)||null==(e=t.addOnVoucherDetailDTOList)?void 0:e.some(t=>!t.couponId)}},Bo=o("P09H"),Uo=o("qYBx");var Ro=["allAbleCartGoods"],Fo=function(t){return{initLogger(t){this.loggers=t},async getCouponAddon(e){var o;void 0===e&&(e=0),e&&(e=t.data.kdtId);var a=await Object(Bo.a)({kdtId:e,storeId:t.data.offlineId});if(a){var{couponAddOnData:s={},canUseCouponAddOn:i={}}=a;this.canUseCouponAddOn=i,t.data.canUseCouponAddOn=i,this.couponAddOnData=s,this.originData=a,null!=a&&null!=(o=a.couponAddOnData)&&o.addOnCopywriting||(this.gatherBarExposed=!1),this.handleCouponAddOnDataChange(s)}},handleCouponAddOnDataChange(t){var e,o;!this.gatherBarExposed&&null!=t&&t.addOnCopywriting&&(null==(o=this.loggers)||null==o.logGatherBarExpo||o.logGatherBarExpo(),this.gatherBarExposed=!0);if((null==t||null==(e=t.addOnVoucherDetailDTOList)?void 0:e.length)>0){var s,i=(null==t?void 0:t.addOnVoucherDetailDTOList)||[];if(i=i.map(t=>{var{allAbleCartGoods:e}=t,o=Object(q.a)(t,Ro);return Object(a.a)({allAbleCartGoods:e.map(t=>Object(a.a)({},t,{price:Uo.c.toYuan(t.price)}))},o)}),this.couponOriginOrder&&this.showPopup)i=function(t,e,o){void 0===t&&(t=[]),void 0===e&&(e=[]),void 0===o&&(o=()=>{});var a=[],s=[...t],i=!1;return e.forEach((e,o)=>{var r,d,{activityId:n}=e;null!=(r=t[o])&&r.activityId&&(null==(d=t[o])||d.activityId);var c=s.findIndex(t=>t.activityId===n&&t.ableUse);if(c>-1){var u,l,[h]=s.splice(c,1);(null==(u=h.allAbleCartGoods)?void 0:u.length)<(null==(l=e.allAbleCartGoods)?void 0:l.length)&&(i=!0),a.push(h)}}),s.length&&(a=[...a,...s]),i&&(Object(A.a)("因活动规则配置，部分已选中商品无法使用该优惠券",{duration:1e3}),o()),a}(i,this.couponOriginOrder,null==(s=this.loggers)?void 0:s.logGoodsDecreasedToastExpo);this.couponOriginOrder=i,this.coupons=i}else this.showPopup&&(this.showPopup=!1,Object(A.a)("暂无可用优惠券")),setTimeout(()=>{this.coupons=[]},1e3)},clearCouponOriginOrder(){this.couponOriginOrder=null}}};class Vo{constructor(t){var e,o;this.ctx=t.ctx,this.store=(e=this.ctx,function(t){t.watch("kdtId",e=>{e&&t.getCouponAddon(e)})}(o=Object(jt.a)({state:()=>Object(a.a)({},No),getters:Object(a.a)({},Mo),actions:Object(a.a)({},Fo(e))})),function(t,e){t.event.listen("updatingCart",()=>{e.getCouponAddon()})}(e,o),o),Object(jt.c)(this,["kdtId","offlineId","shopCart","themeColors","themeStyle"])}}Vo.widgets={CouponAddonBar:Ao.a};var zo=o("1tb9"),Ko=getApp();function Ho(t){Ko.trigger("async-page-attached-"+function(){var t=getCurrentPages(),e="";try{e=t[t.length-1].__wxExparserNodeId__}catch(t){}return e}(),t)}var Wo=o("UM5c"),qo=o.n(Wo),Yo=o("ONqW");var Jo;Jo=getApp();class Xo{constructor(t){this.ctx=t.ctx,this.initProcess(this.ctx)}initProcess(t){var{process:e}=t;e.define("logCreateOrder",()=>function(t){var{state:e,globalData:o}=t,{adData:a={}}=o,{orderNos:s}=e.order,{prepay:i,prepaySuccess:r,prepayId:d=""}=e.pay&&e.pay.prepayParams||{};Array.isArray(s)&&s.forEach(t=>{var o={type:"normal",prepay_id:d,order_no:t,orders_combine_id:e.order.orderNo,guarantee_on:e.display.yzGuarantee};a.gdtVid&&(o.click_id=a.gdtVid),Object(Yo.a)().log({et:"click",ei:"orderCreate",en:"下单",params:o}),i&&Object(Yo.a)().log({et:"custom",ei:"prepay",en:"预下单",params:{type:r?"success":"error",prepay_id:d}})})}({state:t.data.state,globalData:Jo.globalData})),e.define("logFocusMessage",()=>{Object(Yo.a)().log({et:"click",ei:"order_message",en:"订单留言"})}),e.define("logClickAddress",()=>function(t){var{expressType:e,kdtId:o}=t;Object(Yo.a)().log({et:"click",ei:"address_change",en:"更换地址",params:{address:e},si:o})}({expressType:t.data.expressType,kdtId:t.data.kdtId})),e.define("logClickPayType",e=>function(t){var{state:e,payType:o={},kdtId:a}=t,{prepayId:s=""}=e.pay&&e.pay.prepayParams||{};Object(Yo.a)().log({et:"click",ei:"pay_item",en:"选择支付方式",params:{type:"normal",prepay_id:s,pay_channel:o.pay_channel,pay_channel_name:o.pay_channel_name},si:a})}({state:t.data.state,kdtId:t.data.kdtId,payType:e})),e.define("logPaySuccess",e=>function(t){var{params:e,kdtId:o}=t;Object(Yo.a)().log({et:"click",ei:"pay_success",en:"支付成功",params:e,si:o}),Object(Yo.a)().log({et:"click",ei:"order_pay_success",en:"支付成功",params:e,si:o})}({params:e,kdtId:t.data.kdtId})),e.define("logEditAddress",e=>function(t){var{address:e,kdtId:o}=t;Object(Yo.a)().log({et:"click",ei:"edit_address",en:"编辑地址",params:e,si:o})}({address:e,kdtId:t.data.kdtId})),e.define("logAddAddress",()=>function(t){var{kdtId:e}=t;Object(Yo.a)().log({et:"click",ei:"click_address",en:"新增地址",si:e})}({kdtId:t.data.kdtId})),e.define("logClickPrivacy",()=>function(t){var{state:e}=t;Object(Yo.a)().log({et:"click",ei:"click_privacy_policyq",en:"点击隐私政策",params:{goods_list:e.order.items.map(t=>Object(y.a)(t,["skuId","goodsId","goodsType","price","payPrice","num","groupIds","itemBizMarkCode"])),order_amount:e.pay.itemPay,logistics_price:e.pay.postage}})}({state:t.data.state})),e.define("logUserAgreement",()=>function(t){var{state:e}=t;Object(Yo.a)().log({et:"click",ei:"click_user_agreement",en:"点击用户协议",params:{goods_list:e.order.items.map(t=>Object(y.a)(t,["skuId","goodsId","goodsType","price","payPrice","num","groupIds","itemBizMarkCode"])),order_amount:e.pay.itemPay,logistics_price:e.pay.postage}})}({state:t.data.state}))}}var $o=o("iKJJ"),Qo=o.n($o);class Zo{constructor(t){this.ctx=t.ctx,new Xo(t)}}Zo.widgets={Main:qo.a,HaitaoFooterNotice:Qo.a};var ta=o("rHzg"),ea=o.n(ta);class oa{constructor(t){this.ctx=t.ctx}}oa.widgets={Main:ea.a};var aa=o("qnge"),sa={config:l,builtinBundle:{"@ext-tee-wsc-decorate/page-style":p.a,"@wsc-tee-statcenter/recommend-goods":g.a,"@ext-tee-wsc-decorate/theme-color":G,"@wsc-tee-trade/cart-ump":E,"@wsc-tee-trade/cart-page-setup":Gt,"@wsc-tee-trade/cart-shop-header":At,"@wsc-tee-trade/cart-empty-tip":Rt,"@wsc-tee-trade/cart-shopping-circle":zt,"@wsc-tee-trade/cart-valid-goods":Ce,"@wsc-tee-trade/cart-invalid-goods":Ee,"@wsc-tee-trade/cart-submit":ao,"@wsc-tee-trade/cart-order-keep":ro,"@wsc-tee-trade/cart-coupon-bar":yo,"@wsc-tee-trade/cart-present-popup":Co,"@wsc-tee-trade/common-widgets":To,"@wsc-tee-trade/trade-buy-pre-fetch":Eo,"@wsc-tee-trade/cart-coupon-addon-bar":Vo,"@ext-tee-wsc-goods/combine-goods-block":zo.a,"page-attached-hook":class{constructor(t){this.ctx=t.ctx,Ho({route:this.ctx.env.route,rantaCtx:this.ctx})}},"@wsc-tee-trade/trade-buy-misc":Zo,"@wsc-tee-trade/cart-block-container":oa,"@wsc-tee-shop/footer":aa.a}},ia=h.default.getGlobal("ranta-app-runtime"),ra=ia.getPageOptions({rantaOptions:Object(a.a)({page:"/packages/trade-cart/cart/index"},sa),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:ia,tee:h.default,usedLifecycles:["beforePageCreate","onPullDownRefresh","onPageShow","pageDestroyed"]});h.default.page({mixins:[ra,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(t){var e="";this._pageStyle.endsWith(";")||(e=";"),this._pageStyle=this._pageStyle+e+t}}},{data:()=>({hideSkeleton:!1,fixedBottom:!0,isTabPage:!0,pageBgColor:"#f2f2f2"}),beforeMount(){getApp().isSwitchTab().then(t=>{this.isTabPage=t})},created(){var t=getApp();t.on("trade-cart-data-loaded",this.handleTradeCartDataLoaded),t.on("trade-cart-page-bg-color",this.setPageBgColor),setTimeout(()=>{this.handleTradeCartDataLoaded()},1800)},destroyed(){var t=getApp();t.off("trade-cart-data-loaded",this.handleTradeCartDataLoaded),t.off("trade-cart-page-bg-color",this.setPageBgColor)},methods:{setPageBgColor(t){t&&(this.pageBgColor=t)},handleTradeCartDataLoaded(){this.hideSkeleton=!0}}}]})}}; 
 			}); 
		__wxRoute = 'packages/trade-cart/@y-open/vt/dist/swipe-cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/@y-open/vt/dist/swipe-cell/index.js';	define("packages/trade-cart/@y-open/vt/dist/swipe-cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fh2K",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{fh2K:function(t,e,i){i.r(e);var s,o=i("McrV"),h=i("AOj2"),a=i("kZMD"),r=[],n={options:{multipleSlots:!0},mixins:[a.a,Object(o.a)({externalClasses:["right-class"]})],props:{disabled:Boolean,leftWidth:{type:Number,default:0},rightWidth:{type:Number,default:0},asyncClose:Boolean,name:{type:[Number,String],default:""}},data:()=>({catchMove:!1,wrapperStyle:""}),watch:{leftWidth(t){this.offset>0&&this.swipeMove(t)},rightWidth(t){this.offset<0&&this.swipeMove(-t)}},created(){this.offset=0,r.push(this)},destroyed(){r=r.filter(t=>t!==this)},methods:{open(t){var{leftWidth:e,rightWidth:i,name:s}=this,o="left"===t?e:-i;this.swipeMove(o),this.$emit("open",{position:t,name:s})},close(){this.swipeMove(0)},swipeMove(t){void 0===t&&(t=0),this.offset=Object(h.j)(t,-this.rightWidth,this.leftWidth);var e="translate3d("+this.offset+"px, 0, 0)",i=this.dragging?"none":"transform .6s cubic-bezier(0.18, 0.89, 0.32, 1)";this.wrapperStyle="\n        -webkit-transform: "+e+";\n        -webkit-transition: "+i+";\n        transform: "+e+";\n        transition: "+i+";\n      "},swipeLeaveTransition(){var{leftWidth:t,rightWidth:e}=this,{offset:i}=this;e>0&&-i>.3*e?this.open("right"):t>0&&i>.3*t?this.open("left"):this.swipeMove(0),this.catchMove=!1},startDrag(t){this.disabled||(s=this,this.startOffset=this.offset,this.touchStart(t))},noop(){},onDrag(t){s&&!s.disabled&&(s.touchMove(t),"horizontal"===s.direction&&(s.dragging=!0,s.catchMove=!0,r.filter(t=>t!==s).forEach(t=>t.close()),s.swipeMove(s.startOffset+s.deltaX)))},endDrag(){this.disabled||(this.dragging=!1,this.swipeLeaveTransition())},onClick(t){var{key:e="outside"}=t.currentTarget.dataset;this.$emit("click",e,{bubbles:!0,composed:!0}),this.offset&&(this.asyncClose?this.$emit("close",{position:e,instance:{open:this.open.bind(this),close:this.close.bind(this)},name:this.name}):this.swipeMove(0))}},ud:!0},d=i("9ZMt");e.default=d.default.component(n)}})); 
 			}); 	require("packages/trade-cart/@y-open/vt/dist/swipe-cell/index.js");
 		__wxRoute = 'packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.js';	define("packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pe2q",Object.assign({},require("~/v.js").modules,{pe2q:function(e,t,i){i.r(t);var s=i("Fcif");function n(e,t){return String(e)===String(t)}function a(e){return null!=e}var r={props:{value:[null,Number],integer:Boolean,disabled:Boolean,inputWidth:null,buttonSize:null,asyncChange:Boolean,disableInput:Boolean,decimalLength:{type:[Number,String],default:null},min:{type:null,default:1},max:{type:null,default:Number.MAX_SAFE_INTEGER},step:{type:null,default:1},showPlus:{type:Boolean,default:!0},showMinus:{type:Boolean,default:!0},disablePlus:Boolean,disableMinus:Boolean,longPress:{type:Boolean,default:!0},theme:String,plusStyle:String,minusStyle:String},data(){return{currentValue:this.value?this.format(this.value):""}},watch:{value(e){n(e,this.currentValue)||(this.currentValue=this.format(e))},max(){this.check()},integer(){this.check()},decimalLength(){this.check()},min(){this.check()}},created(){this.currentValue=this.format(this.value)},methods:{updateInnerValue(e){return new Promise(t=>{this.currentValue=e,setTimeout(t)})},check(){var e=this.format(this.currentValue);n(e,this.currentValue)||(this.currentValue=e)},isDisabled(e){return"plus"===e?this.disabled||this.disablePlus||this.currentValue>=this.max:this.disabled||this.disableMinus||this.currentValue<=this.min},onFocus(e){this.$emit("focus",e)},onBlur(e){var{value:t}=e;this.updateInnerValue(t).then(()=>{t=this.format(t),this.emitChange(t),this.$emit("blur",Object(s.a)({},e,{value:t}))})},filter(e){return e=String(e).replace(/[^0-9.-]/g,""),this.integer&&-1!==e.indexOf(".")&&(e=e.split(".")[0]),e},format(e){return e=""===(e=this.filter(e))?0:+e,e=Math.max(Math.min(this.max,e),this.min),a(this.decimalLength)&&(e=e.toFixed(this.decimalLength)),String(e)},onInput(e){var{value:t=""}=e||{};if(""!==t){var i=this.filter(t);if(a(this.decimalLength)&&-1!==i.indexOf(".")){var s=i.split(".");i=s[0]+"."+s[1].slice(0,this.decimalLength)}this.emitChange(i)}},emitChange(e){this.asyncChange||(this.currentValue=e),this.$emit("change",e)},onChange(){var{type:e}=this;if(this.isDisabled(e))this.$emit("overlimit",e);else{var t,i,s,n="minus"===e?-this.step:+this.step,a=this.format((t=+this.currentValue,i=n,s=Math.pow(10,10),Math.round((t+i)*s)/s));this.emitChange(a),this.$emit(e)}},longPressStep(){this.longPressTimer=setTimeout(()=>{this.onChange(),this.longPressStep()},200)},onTap(e){var{type:t}=e.target.dataset;this.type=t,this.onChange()},onTouchStart(e){if(this.longPress){clearTimeout(this.longPressTimer);var{type:t}=e.target.dataset;this.type=t,this.isLongPress=!1,this.longPressTimer=setTimeout(()=>{this.isLongPress=!0,this.onChange(),this.longPressStep()},600)}},onTouchEnd(){this.longPress&&clearTimeout(this.longPressTimer)}}},h=i("9ZMt");t.default=h.default.component(r)}})); 
 			}); 	require("packages/trade-cart/@y/wsc-tee-trade-common/components/Stepper.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bpIS",Object.assign({},require("~/v.js").modules,{bpIS:function(o,t,e){e.r(t);var i=e("qYBx"),n={props:{coupon:{type:Object,default:()=>({})},kdtId:[Number,String],themeColors:{type:Object,default:()=>({})},themeStyle:Object},computed:{wrapperStyle(){return this.coupon.ableUse?"background: var(--ump-coupon-bg, #f2f2ff);--theme-color: var(--ump-icon, #323233);":"color: #C8C9CC; background: none; border: 1px solid #C8C9CC"},dynamicValFontSize(){var o,t;return(null==(o=this.coupon)||null==(t=o.valueCopywriting)?void 0:t.length)>4?"font-size: 26px":""},isYuanUnit(){return"元"===this.coupon.unitCopywriting},showDecimal(){return this.coupon.valueCopywriting.includes(".")},couponPriceDecimal(){return this.coupon.valueCopywriting.split(".")},addOnCopywritingFormats(){var{addOnCopywriting:o=""}=this.coupon,t=null==o.match?void 0:o.match(/(.*)\[(.*)\](.*)/);return t?[{text:t[1]},{highlight:!0,text:t[2]||"233"},{text:t[3]||"233"}]:[{text:o}]}},methods:{sendCoupon(o){void 0===o&&(o={}),this.$emit("sendCoupon",o)},handleAuthorizeFail(){},clickItem(o){this.$emit("clickItem",{item:o,coupon:this.coupon})},goToAddOnPage(o){this.$emit("goToAddOnPage",o);var{applicableOnlineGoodsRangeType:t}=o;0===t||1===t?this.goToShopIndex():2!==t&&3!==t||this.goToCouponAddOn(o)},goToShopIndex(){this.$emit("to-navigate",{link:"packages/home/dashboard/index"})},goToCouponAddOn(o){var{couponId:t,alias:e}=o,n=i.f.args.add("packages/user/coupon/goods-list/index",{kdtId:this.kdtId,alias:e,id:t});this.$emit("to-navigate",{link:n})}},ud:!0},a=e("9ZMt");t.default=a.default.component(n)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CartCoupon.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SLAj",Object.assign({},require("~/v.js").modules,{SLAj:function(o,t,e){e.r(t);var n={name:"coupon-popup",mixins:[e("VNnE").a],props:{couponList:Array,showPopup:Boolean,themeColors:Object,themeCSS:Object,loggers:Object,kdtId:[Number,String]},data(){return this.firstPopup=!0,{show:this.showPopup,displayType:"flat"}},computed:{themeStyle:()=>({btnStyle:"border-color: var(--ump-main-bg, #323233); background-color: var(--ump-main-bg, #323233); color: var(--ump-main-text, #fff)"}),couponOne(){return this.couponList[0]||{}},customStyle(){var o=0;return o=this.popupBottom,this.safeBottom&&(o=this.noSafeBottom),"bottom: "+o+"px"}},watch:{showPopup:{immediate:!0,handler(o){var t;(this.show=o,o)&&(null==(t=this.loggers)||null==t.logGatherPopupExpo||t.logGatherPopupExpo(),setTimeout(()=>{this.observeCoupons()},0))}},couponList:{immediate:!0,handler(o){o&&o.length&&this.show&&setTimeout(()=>{this.observeCoupons()},0)}}},destroyed(){var o;null==(o=this.observer)||o.disconnect()},methods:{observeCoupons(){this.observer&&this.observer.disconnect(),this.observer=this.createIntersectionObserver({thresholds:[.5],observeAll:!0,cache:!0}).relativeToViewport(),this.observer.observe(".coupon-popup__content >>> .coupon-card ",o=>{if(o.intersectionRatio>=.5){var t,e,{coupon:n}=o.dataset;if(!n.couponId)null==(t=this.loggers)||null==t.logCouponGetExpo||t.logCouponGetExpo(n.activityId);if(!n.satisfy&&n.couponId&&n.ableUse)null==(e=this.loggers)||null==e.logGoAddonBtnExpo||e.logGoAddonBtnExpo(n.activityId)}})},handleClose(){this.$emit("close")},handleSendCoupon(o){this.$emit("sendCoupon",o)},clickItem(o){var{item:t,coupon:e}=o;this.$emit("clickItem",{item:t,coupon:e})},goToAddOnPage(o){var t;null==(t=this.loggers)||null==t.logGoAddonBtnClick||t.logGoAddonBtnClick(o.activityId)},toNavigate(o){this.$emit("to-navigate",o)}}},s=e("9ZMt");t.default=s.default.component(n)},VNnE:function(o,t,e){var n=getApp();t.a={data:function(){return{popupBottom:0,noSafeBottom:0,safeBottom:"iPhone-X"===n.deviceType}},beforeMount:function(){var o=this;n.isSwitchTab().then(function(t){t&&(o.popupBottom=49,o.noSafeBottom=o.safeBottom?83:49)})}}}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/components/CouponAddonPopup.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rROs",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{rROs:function(t,o,e){e.r(o);var i=e("Fcif"),s=e("AGZf"),n=e("P09H"),l=e("T9F/"),r=e("VmHG"),d={data(){return Object(i.a)({loggers:{},isDirty:!1,showPopup:!1},Object(r.d)(this,["kdtId","couponAddOnData","originData","canUseCouponAddOn","themeColors","shopCart","addOnCopywriting","hexToRgb","couponNotFullyFetched","themeStyle","shopCart","coupons"]))},async created(){var t,o=(await(null==(t=this.ctx.lambdas)||null==t.getUserInfo?void 0:t.getUserInfo()))||{},{buyerId:e}=o;this.loggers=Object(l.a)({buyerId:e,Logger:this.ctx.logger}),this.initActions(),this.initLogger(this.loggers)},destroyed(){var t;this.clearCouponOriginOrder(),null==(t=this.loggers)||null==t.destroy||t.destroy()},methods:{initActions(){Object(r.b)(this,["clearCouponOriginOrder","getCouponAddon","initLogger"])},updateSelectGoods(){for(var t,o,e=arguments.length,i=new Array(e),s=0;s<e;s++)i[s]=arguments[s];return null==(t=this.ctx)||null==(o=t.process)?void 0:o.invokePipe("updateSelectGoods",...i)},onClickItem(t){var o,{item:e,coupon:i}=t,{selectState:s}=e;null==(o=this.loggers)||null==o.logGoodsClick||o.logGoodsClick({goodsId:e.goodsId,activityId:i.activityId,type:s?"unselect":"select"}),this.updateSelectGoods({type:s?"remove":"add",goods:e}).then(()=>{this.ctx.event.emit("updateCartGoodsList")})},onPopupClose(){this.showPopup=!1,this.clearCouponOriginOrder(),this.couponNotFullyFetched&&Object(s.a)("你有可用的优惠券还未领取")},onPopupOpen(){var t,o,e,i;this.couponAddOnData.actionTagStr&&(null==(t=this.loggers)||null==t.logGatherBarClick||t.logGatherBarClick(null==(o=this.couponAddOnData)?void 0:o.actionTagStr),null==(e=this.loggers)||null==e.batchLogGoodsExpo||e.batchLogGoodsExpo(null==(i=this.couponAddOnData)?void 0:i.addOnVoucherDetailDTOList),this.showPopup=!0,this.isDirty=!0)},handleSendCoupon(t){Object(n.b)({activityId:t.activityId}).then(o=>{var e,i,n=null==o||null==(e=o.voucherIdentity)?void 0:e.couponId;null==(i=this.loggers)||null==i.logCouponGetClick||i.logCouponGetClick({activityId:t.activityId,couponId:n}),null!=o&&o.activityId?(Object(s.a)("领取成功"),this.getCouponAddon(this.kdtId)):Object(s.a)(o.msg||"领取失败")}).catch(t=>{Object(s.a)(t.msg||"领取失败")})},toNavigate(t){this.ctx.process.invoke("navigateFromCart",t)}}},a=e("9ZMt");o.default=a.default.component(d)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-addon-bar-local/rt/CouponAddonBar.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ErWR",Object.assign({},require("~/v.js").modules,{ErWR:function(t,e,r){r.r(e);var o=r("Fcif"),s=r("VmHG"),i={name:"coupon-bar",data(){return Object(o.a)({},Object(s.d)(this,["topCouponList"]))},methods:{setPopupVisible(t){t&&this.ctx.event.emit("showCouponList")}}},u=r("9ZMt");e.default=u.default.component(i)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBar.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9FZk",Object.assign({},require("~/v.js").modules,{"9FZk":function(e,r,t){t.r(r);var a=t("Fcif"),o=t("VmHG"),u={name:"coupon-bar-block",data(){return Object(a.a)({},Object(o.d)(this,["showCouponBar","themeStyle"]))}},c=t("9ZMt");r.default=c.default.component(u)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponBarBlock.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("emZT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{emZT:function(e,t,o){o.r(t);var i=o("Fcif"),s=o("YeA1"),n=o("AGZf"),a=o("sAuq"),p={name:"coupon-popup",data(){return this.firstPopup=!0,{kdtId:0,show:!1,sendedCoupons:[],couponList:[],themeColors:{},displayType:"flat",panelBgStyle:"",valuesColorStyle:""}},computed:{avlCouponList(){return this.couponList.map(e=>Object(i.a)({},e,{isAvailable:!this.sendedCoupons.every(t=>t!==e.id),isYuanUnit:"元"===e.unit_copywriting,showDecimal:e.value_copywriting.includes(".")&&+e.value_copywriting.split(".")[0],couponPriceDecimal:e.value_copywriting.split(".")}))}},created(){Object(s.b)(this,["kdtId","themeCSS","couponList"]),Object(s.b)(this,{themeColors:e=>{var t=this.ctx.lambdas.hexToRgb(e.general);e["general-alpha10"]="rgba("+t[0]+", "+t[1]+", "+t[2]+", .1)",this.themeColors=e}}),Object(s.d)(this,{showCouponList:()=>{this.showPopup(!0)},closeCouponList:()=>{this.handleClose()}})},methods:{handleClose(){0===this.sendedCoupons.length&&Object(n.a)("你有可用优惠券还未领取"),this.show=!1},showPopup(e){this.show=e,e&&this.firstPopup&&(this.firstPopup=!1,this.couponList.forEach(e=>{this.ctx.logger&&this.ctx.logger.log({et:"view",ei:"view",en:"领券列表的券曝光",params:{item_type:"coupon",item_id:e.id,component:"takeCoupon",kdt_id:this.kdtId}})}))},handleSendCoupon(e){var t;null==(t=this.ctx.logger)||t.log({et:"click",ei:"take_coupon_click_take",en:"领券列表的券点击领取",params:{item_type:"coupon",item_id:e.id,component:"takeCoupon",kdt_id:this.kdtId}}),Object(a.b)({activityId:e.id}).then(t=>{null!=t&&t.activityId?(Object(n.a)("领取成功"),this.sendedCoupons=[...this.sendedCoupons,e.id]):Object(n.a)(t.msg||"领取失败")}).catch(e=>{Object(n.a)(e.msg||"领取失败")})},handleAuthorizeNext(e){this.handleSendCoupon(e)},handleAuthorizeFail(){}}},d=o("9ZMt");t.default=d.default.component(p)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponListPopup.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3+qa",Object.assign({},require("~/v.js").modules,{"3+qa":function(e,r,a){a.r(r);var t=a("9ZMt");r.default=t.default.component({name:"coupon-tag",ud:!0})}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-coupon-bar-local/rt/CouponTag.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eafM",Object.assign({},require("~/v.js").modules,{eafM:function(t,e,o){o.r(e);var r=o("YeA1"),s={data:()=>({showEmptyCart:!1,isAuthProtocol:!1,themeStyle:""}),created(){Object(r.b)(this,["isAuthProtocol","showEmptyCart","themeStyle"])},methods:{toAuth(){this.ctx.process.invoke("authProtocol")}},ud:!0},a=o("9ZMt");e.default=a.default.component(s)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/CartEmptyBlock.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JWK9",Object.assign({},require("~/v.js").modules,{JWK9:function(t,e,o){o.r(e);var s=o("YeA1"),a={data:()=>({emptyCartPath:"",isEduShop:!1,isAuthProtocol:!1,shopMetaInfo:{}}),computed:{goBuyText(){return this.isEduShop?"去选购":"前往选购"},showDesc(){return!this.isEduShop}},created(){Object(s.b)(this,["isAuthProtocol","emptyCartPath"]),Object(s.b)(this,{shopMetaInfo:t=>{this.isEduShop=1===t.shopTopic&&0===t.shopType}})},methods:{getCartGoodsList(){this.ctx.process.invoke("authProtocol")},goNative(){var t=this.emptyCartPath?("/"+this.emptyCartPath).replace("//","/"):"/pages/home/dashboard/index",e="/pages/home/dashboard/index"===t?"switchTab":"reLaunch";this.ctx.process.invoke("navigateFromCart",{link:t,navigateType:e,znbType:"reLaunch"})}},ud:!0},r=o("9ZMt");e.default=r.default.component(a)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-empty-tip-local/rt/EmptyTip.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cXaH",Object.assign({},require("~/v.js").modules,{cXaH:function(e,a,o){o.r(a);var d=o("2wjL"),r=o("ONqW"),i={name:"recommend-goods",props:{recommendList:{type:Array,default:()=>[]}},created(){this.log()},methods:{goToGoodsPage(e){var{alias:a,algs:o,bannerId:r}=e,i=d.a.add("/pages/goods/detail/index",{alias:a,banner_id:r,alg:o});this.$emit("to-goods-detail",{link:i})},log(){this.recommendList.forEach(function(e){var a=Object(r.a)();null==a||a.log({et:"view",ei:"view",en:"商品曝光",params:{alg:e.algs,banner_id:e.bannerId,item_id:e.id,item_type:"goods",component:"expired_goods_recommend",recommend_name:"失效商品推荐"}})})}},ud:!0},n=o("9ZMt");a.default=n.default.component(i)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/RecommendGoods.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9Rxp",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"9Rxp":function(e,t,o){o.r(t);var r=o("eXT+"),s={props:{goods:{type:Object,required:!0},themeGeneralAlpha10Color:String,themeGeneralColor:String},data:()=>({GOODS_TAG_MAP:r.a,priceStyle:"",recommendList:[]}),computed:{goodsSettlementMark(){var e,t;return(null==(e=this.goods)||null==(t=e.settlementRule)?void 0:t.settlementMark)||""}},watch:{goods:{handler(e){if(e.recommendListObj){var t=e.recommendListObj.recommendList||[];this.recommendList=t.slice(0,3)}},immediate:!0}},methods:{toGoodsRoute(e){this.$emit("to-goods-detail",e)},toGoodsDetail(){var{alias:e}=this.goods,t="/pages/goods/detail/index?alias="+e;this.toGoodsRoute({link:t})}},ud:!0},i=o("9ZMt");t.default=i.default.component(s)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/Goods.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1N7K",Object.assign({},require("~/v.js").modules,{"1N7K":function(e,t,s){s.r(t);var o={props:{goods:Object,themeGeneralColor:String},externalClasses:["custom-class"],methods:{handleItemDelete(e){var{instance:t,position:s}=e;if("cell"===s||"left"===s||"outside"===s)return t.close();this.$emit("item-delete",{cartId:this.goods.cartId}),t.close()},toGoodsDetail(e){this.$emit("to-goods-detail",e)}},ud:!0},r=s("9ZMt");t.default=r.default.component(o)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/GoodsBlock.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4SR8",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"4SR8":function(e,t,a){a.r(t);var s=a("Fcif"),o=a("lgMb"),i=a("mztD"),r=a("OK7I"),d=a.n(r),n=a("YeA1"),c=a("t/Ap"),l=a("eXT+"),m={data:()=>({unavailableItems:[],GOODS_TAG_MAP:l.a,hasValidGoods:!0}),externalClasses:["custom-class"],created(){Object(n.b)(this,["hasValidGoods"]),this.unavailableItemsUnWatch=this.ctx.watch("unavailableItems",e=>{this.unavailableItems=e,this.getRecommendList()}),this.ctx.process.define("clearInvalidGoods",()=>{this.clearGoods()})},destroyed(){this.unavailableItemsUnWatch&&this.unavailableItemsUnWatch()},methods:{clearGoods(){return this.ctx.process.invokePipe("beforeCartClearHook",{clearGoodsType:["invalidGoods"]}).then(()=>c.a.deleteCartBatch(this.unavailableItems)).then(()=>{this.ctx.event.emit("updateCartGoodsList")}).catch(e=>(Object(o.b)(e,{message:"商品删除失败，请稍后重试"}),Promise.reject(e)))},handleItemDelete(e){var{cartId:t}=e,{goods:a}=this._findGoodsInList(t),s=a;return c.a.deleteCartItem(s).then(()=>{this.ctx.event.emit("updateCartGoodsList")}).catch(e=>{Object(o.b)(e,{message:"商品删除失败，请稍后重试"})})},_findGoodsInList(e){var t,a=-1;return this.unavailableItems.forEach((s,o)=>{s.cartId===e&&(a=o,t=s)}),{goodsGroupIndex:-1,goodsIndex:a,goods:t}},getRecommendList(){var e=this,t=[];this.unavailableItems.forEach(e=>{t.push(e.goodsId)}),t.length&&c.a.getMultiRecommendGoods(t).then(function(t){void 0===t&&(t=[]);var a=JSON.parse(JSON.stringify(e.unavailableItems));e.unavailableItems=a.map(e=>{var a,o=t.find(t=>e.goodsId===t.goodsId)||{};return Object(s.a)({},e,{recommendListObj:Object(s.a)({},o,{recommendList:(null==(a=o.recommendList)?void 0:a.map((e,t)=>Object(s.a)({},e,{imageUrl:Object(i.a)(e.imageUrl,"!200x200.jpg"),price:(e.price/100).toFixed(2),bannerId:"cart~expired_goods_recommend~"+t+"~"+d()(8)})))||[]})})})}).catch()},toGoodsDetail(e){this.ctx.process.invoke("navigateFromCart",e)}},ud:!0},h=a("9ZMt");t.default=h.default.component(m)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/rt/InvalidGoods.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lMoo",Object.assign({},require("~/v.js").modules,{lMoo:function(o,s,a){a.r(s);var i=a("YeA1"),e={data:()=>({show:!1,unavailableItems:[],hasValidGoods:!0,isControlRecommendShow:!0,isValidGoodsLoadFinish:null}),externalClasses:["custom-class"],computed:{rootClass(){return{root:"custom-class invalid-block "+(this.hasValidGoods?"":"no-valid-goods")}},isShow(){var{isValidGoodsLoadFinish:o,isControlRecommendShow:s,show:a}=this;return s?o&&a:a}},created(){Object(i.b)(this,["hasValidGoods","isValidGoodsLoadFinish","isControlRecommendShow"]),Object(i.b)(this,{unavailableItems:o=>{this.show=o.length>0}})},ud:!0},t=a("9ZMt");s.default=t.default.component(e)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidGoodsBlock.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Y957",Object.assign({},require("~/v.js").modules,{Y957:function(r,e,t){t.r(e);var u={data:()=>({}),ud:!0},a=t("9ZMt");e.default=a.default.component(u)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-invalid-goods-local/widgets/rt/InvalidMask.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mCci",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{mCci:function(t,e,o){o.r(e);var i=o("YeA1"),a=o("PKOW"),r=o("87Y/"),s=o.n(r),n=o("9ZMt"),h={coupon:"优惠券",points:"积分",stock:"库存紧张",praise:"好评数",evaluationTag:"评价标签",sales:"销量",activity:"活动",discount:"优惠金额"},c={data:()=>({displayData:{},orderData:{},show:!1,couponValueStyle:"",loading:!1,hint:"",type:"",coupon:{},tags:[],format:{},themeMainColor:"",themeGeneralAlpha10Color:"",initialShow:!1,btnCustomStyle:"color: var(--main-text, #fff); background: var(--main-bg, #323233); border: 1px solid var(--main-bg, #323233)"}),computed:{hasCoupon(){return!!Object.keys(this.coupon)},mainColorStyle(){return"color: "+this.themeMainColor+"!important;"}},watch:{show(t){t&&!this.initialShow&&(this.initialShow=!0)}},created(){this.maxWidth=80,this.maxFontSize=34,this.minFontSize=16,this.trackType="",Object(i.d)(this,{open:()=>{this.show=!0,this.logDialogShow()},close:()=>{this.show=!1}}),this.displayDataUnWatch=this.ctx.watch("displayData",t=>{var{content:e={}}=t||{},{type:o="",hint:i="",coupon:a={},tags:r=[],format:s={},trackType:n}=e;this.trackType=n,this.type=o,this.hint=i,this.coupon=a,this.tags=r,this.format=s,this.displayData=t,"COUPON"===o&&(this.loading=!0,setTimeout(()=>{this.computeFontSize()},500))}),this.orderDataUnWatch=this.ctx.watch("orderData",t=>{this.orderData=t}),this.unwatchThemeColors=this.ctx.watch("themeColors",t=>{var e=t.general;this.themeMainColor=e,this.themeGeneralAlpha10Color=s()(e,.1)})},destroyed(){this.orderDataUnWatch&&this.orderDataUnWatch(),this.displayDataUnWatch&&this.displayDataUnWatch(),this.unwatchThemeColors&&this.unwatchThemeColors()},methods:{logDialogShow(){var t=this.displayData||{},{content:e={}}=t,{trackType:o}=e;this.ctx.logger&&this.ctx.logger.log({et:"view",ei:"continuepay_show",en:"下单挽留弹窗展示",pt:"trade",params:{ordernumber:t.orderNo||"",money:t.price||"",type:h[o]}})},async computeFontSize(){var{coupon:t}=this.displayData,{valueDesc:e,unitDesc:o}=t||{},i=await this.getBoundingClientRectWidth(".keep__coupon--price"),a=await this.getBoundingClientRectWidth(".keep__coupon--unit"),r=(this.maxWidth-a)/i,s=0;if(r<1){var n=Math.trunc(r*this.maxFontSize);s=Math.max(n,this.minFontSize)}else{var h=null==o||""===o;e&&e.length>3&&h&&(s=20)}s&&(this.couponValueStyle="font-size: "+s+"px!important;"),this.loading=!1},getBoundingClientRectWidth(t){return new Promise(e=>{this.createSelectorQuery().select(t).boundingClientRect().exec(t=>{var o=t[0]?t[0]:{};e(o.width||0)})})},onClose(){var t=this.displayData||{};this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"continuepay_clickcancel",en:"下单挽留弹窗点击取消支付",pt:"trade",params:{ordernumber:t.orderNo||"",money:t.price||"",type:h[this.trackType]}}),this.show=!1},onConfirm(){var t=this.displayData||{};this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"continuepay_clickcontinue",en:"下单挽留弹窗点击继续支付",pt:"trade",params:{ordernumber:t.orderNo||"",money:t.price||"",type:h[this.trackType]}}),this.show=!1;var e,{bookKey:o,addressId:i,orderFrom:r,orderNo:s,bookKey:n}=this.orderData||{};s?(e={addressId:i,orderFrom:r,orderNo:s,prevBookKey:n},Object(a.f)({pageType:a.b.PAY,query:e})):(e={addressId:i,orderFrom:r,bookKey:o},this.ctx.process.invoke("navigateToTradeBuy",{navigateParams:e}))}},ud:!0};e.default=n.default.component(c)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-order-keep-local/rt/OrderKeep.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JqUD",Object.assign({},require("~/v.js").modules,{JqUD:function(t,e,s){s.r(e);var i=s("Fcif"),o=s("VNnE"),d=s("YeA1"),h={mixins:[o.a],data:()=>({checkedGoodsList:[],show:!1,goodsList:[],activityId:0,pickGoodsList:[],selectablePresentNum:0,themeGeneralColor:"",initialShow:!1}),computed:{checkedGoodsMap(){return this.checkedGoodsList.reduce((t,e)=>(t[e.skuId]=e,t),{})},disabledConfirm(){return this.checkedGoodsList.length>this.selectablePresentNum},indexMap(){return this.goodsList.reduce((t,e,s)=>{var{skuId:i}=e;return t[i]=s,t},{})},wrapperStyle(){return"bottom: "+this.popupBottom+"px; "+(this.safeBottom?"padding-bottom: 34px;":"")}},watch:{pickGoodsList(){this.getCheckedGoodsList()},goodsList(t){this.checkedGoodsList=this.checkedGoodsList.map(e=>(t.forEach(t=>{t.id===e.id&&(e=t)}),e))},show:{handler(t){t?(!this.initialShow&&(this.initialShow=!0),this.displayTimer&&clearTimeout(this.displayTimer)):this.displayTimer=setTimeout(()=>{this.initialShow=!1},600)},immediate:!0}},mounted(){this.subCtxDataAndEvent()},methods:{subCtxDataAndEvent(){Object(d.b)(this,{presentPopupInfo:t=>{var{show:e,goodsList:s,activityId:i,pickGoodsList:o,selectablePresentNum:d}=t||{};this.show=e,this.goodsList=s,this.activityId=i,this.pickGoodsList=o,this.selectablePresentNum=d},themeColors:t=>{var e=t.general;this.themeGeneralColor=e}}),Object(d.d)(this,{"sku:selected":t=>{this.selectedSku=t},"sku:custom":()=>{this.handleSkuChange(this.selectedSku),this.ctx.event.emit("present-sku:changed",{skuData:this.selectedSku,activityId:this.activityId})}})},handleClose(){this.ctx.event.emit("presentPopupClose",{show:!1})},getCheckedGoodsList(){this.checkedGoodsList=[...(this.pickGoodsList||[])].filter(t=>!t.reason)},handleSkuChange(t){var e=t.selectedSkuComb,s=this.ctx.data.presentGoodsId;this.checkedGoodsList=this.checkedGoodsList.map(t=>(t.id===s&&(t.sku=e.sku,t.skuId=e.id),t)),this.ctx.event.emit("present-sku:hide")},handleCheckedGoods(t){var{goods:e,type:s}=t,{checkedGoodsList:i}=this;if("add"===s)i.push(e),i=i.sort((t,e)=>this.indexMap[t.skuId]-this.indexMap[e.skuId]);else{var o=-1;for(var d of i)if(o++,d.skuId===e.skuId){i.splice(o,1);break}}this.checkedGoodsList=[...i]},handleChangeSku(t){var e,s;this.ctx.data.presentGoodsId=t.goods.id;var o=Object(i.a)({},t,{goods:Object(i.a)({},t.goods,{presentSkuList:(null==(e=t.goods)?void 0:e.goodsSkuInfoList)||(null==(s=t.goods)?void 0:s.presentSkuList)||[]})});this.ctx.event.emit("present-sku:show",o)},handleConfirm(){this.disabledConfirm||(this.ctx.event.emit("presentPopupConfirm",{goodsList:this.checkedGoodsList,activityId:this.activityId,selectablePresentNum:this.selectablePresentNum}),this.handleClose())}},ud:!0},a=s("9ZMt");e.default=a.default.component(h)},VNnE:function(t,e,s){var i=getApp();e.a={data:function(){return{popupBottom:0,noSafeBottom:0,safeBottom:"iPhone-X"===i.deviceType}},beforeMount:function(){var t=this;i.isSwitchTab().then(function(e){e&&(t.popupBottom=49,t.noSafeBottom=t.safeBottom?83:49)})}}}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-present-popup-local/rt/PresentPopup.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("E7IH",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{E7IH:function(e,t,a){a.r(t);var r=a("Fcif"),s=a("VmHG"),i=a("b4An"),o={data(){return Object(r.a)({homePath:""},Object(s.d)(this,["shopTitle","editMode","btnText","isWholesaler","isSwitchOpen","isChainShop"]))},mounted(){Object(s.b)(this,["initData","switchEditMode"]),this.initData()},methods:{switchShop(){this.ctx.process.invoke("navigateFromCart",{link:"/packages/shop-select/chain-store/shopselect/index?dbKey=location&redirectUrl=%2Fpackages%2Ftrade%2Fcart%2Findex"})},goHome(){this.ctx.process.invoke("navigateFromCart",{link:"/packages/home/dashboard/index",navigateType:"reLaunch",znbType:""})},goPurchaseOrder(){var e=Object(i.a)("/wsctrade/wholesale/purchaseOrder","h5");e="/pages/common/webview-page/index?src="+encodeURIComponent(Object(i.a)("/wsctrade/wholesale/purchaseOrder","h5")),this.ctx.process.invoke("navigateFromCart",{link:e})}}},c=a("9ZMt");t.default=c.default.component(o)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-shop-header-local/rt/ShopHeader.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6TiB",Object.assign({},require("~/v.js").modules,{"6TiB":function(r,t,e){e.r(t);var i=e("xyw3"),s={props:{price:{type:[String,Number],required:!0,default:0},themeVars:{type:String}},data(){return{rootClass:{root:"custom-class"},formatPriceArr:this.getFormatPriceArr()}},externalClasses:["custom-class"],watch:{price(){this.formatPriceArr=this.getFormatPriceArr()}},methods:{getFormatPriceArr(){var r=this.price.toString();-1===r.indexOf(",")&&(r=Object(i.a)(r).toYuan());var t=r.split("."),e=+t[1].split("").reverse().join("");return t[1]=e.toString().split("").reverse().join(""),+t[1]||t.splice(1,1),t}}},a=e("9ZMt");t.default=a.default.component(s)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/Price.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xF5K",Object.assign({},require("~/v.js").modules,{xF5K:function(t,e,i){i.r(e);var o=i("Fcif"),r={name:"discount-detail",props:{totalPrice:{type:Number,default:0},totalDiscount:{type:Number,default:0},promotionDetails:{type:Array,default:()=>[]},goodsTotalPrice:{type:Number,default:0},visible:Boolean},computed:{goodsTotalPriceFormat(){return this.toFixedPrice(this.goodsTotalPrice)},totalDiscountFormat(){return this.toFixedPrice(this.totalDiscount)},promotionDetailsFormat(){return this.promotionDetails.map(t=>Object(o.a)({},t,{preferentialValue:this.toFixedPrice(t.preferentialValue)}))},totalPriceFormat(){return this.toFixedPrice(this.totalPrice)}},methods:{onClose(){this.$emit("click-discount-detail",!1)},toFixedPrice:t=>(t/100).toFixed(2)},ud:!0},a=i("9ZMt");e.default=a.default.component(r)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/discount-detail-popup/index.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Nx8r",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{Nx8r:function(t,e,s){s.r(e);var o=s("KrsW"),a=s("JQZX"),i=s("VNnE"),r=s("qf5B"),u={mixins:[i.a],props:{separateBuy:Object,themeCss:String},data:()=>({TIP_MAP:r.c}),computed:{customPopupStyle(){var t=0;return t=this.popupBottom,this.safeBottom&&(t=this.noSafeBottom),"bottom: "+t+"px; "+this.themeCss},showBeauty(){var{type:t}=this.separateBuy;return-1!==[r.b.COURSE_MIX_TYPE,r.b.MIX_TYPE,r.b.LOGISTICS].indexOf(t)},formattedData(){var{data:t}=this.separateBuy;return t.map(t=>{var{title:e,totalPrice:s,list:o}=t,a=o.some(t=>"HAITAO"===((t.settlementRule||{}).settlementMark||"")),i=o.length>3?o.slice(0,3):o;return{title:e,totalPrice:s,list:o,isHasHaiTao:a,goodItemsFilter:i}})}},methods:{onClose(){this.$emit("close-separate-buy-popup")},goPay(t){var{type:e,data:s}=this.separateBuy,{list:o}=s[t];[r.b.MIX_TYPE,r.b.COURSE_MIX_TYPE].includes(e)?this.$emit("buy",{list:o},{bubbles:!0,composed:!0}):this.logisticsBuy(t)},logisticsBuy(t){var{data:e}=this.separateBuy,{expressType:s,list:i}=e[t],r=i.map(t=>t.cartId),u=[];Object(a.a)(e,(e,s)=>{t!==s&&Object(a.a)(e.list,t=>{var{cartId:e}=t;-1===u.indexOf(e)&&-1===r.indexOf(e)&&u.push(e)})}),u.length&&o.b.storage.set("waitBuyGoodsIds",u,{expire:.02}),this.$emit("buy",{list:i,expressType:s},{bubbles:!0,composed:!0})}},ud:!0},p=s("9ZMt");e.default=p.default.component(u)},VNnE:function(t,e,s){var o=getApp();e.a={data:function(){return{popupBottom:0,noSafeBottom:0,safeBottom:"iPhone-X"===o.deviceType}},beforeMount:function(){var t=this;o.isSwitchTab().then(function(e){e&&(t.popupBottom=49,t.noSafeBottom=t.safeBottom?83:49)})}}}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/components/separate-buy-popup/index.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("10pi",Object.assign({},require("~/v.js").modules,{"10pi":function(t,e,i){i.r(e);var s=i("Fcif"),o=i("VmHG"),a={props:{cloudConfig:{type:Object,default:()=>({submitBtnText:""})}},data(){return Object(s.a)({isShowDiscountBar:!0,discountDetailVisible:!1,isReceiveBestCoupon:!0,customButtonText:""},Object(o.d)(this,["isEditMode","loading","showEmptyCart","separateBuy","themeCSS","themeStyle","isDrugShop","iconName","rootClass","iconCustomClass","submitBtnClass","totalNum","btnName","cartBottomData","dataLoaded","isTabPage"]))},computed:{wrapperStyle(){var{navHeight:t}=this.ctx.data;return"bottom: "+(t>0?t:this.isTabPage?49:0)+"px; "+this.themeCSS},arrowClassName(){return this.discountDetailVisible?"arrow-down":"arrow-up"},discountValue(){var t;return(((null==(t=this.cartBottomData)?void 0:t.totalDiscount)||0)/100).toFixed(2)},buttonText(){return this.cloudConfig.submitBtnText?this.cloudConfig.submitBtnText:this.isEditMode?"删除":!0===this.isDrugShop?"立即预约":this.isReceiveBestCoupon?this.customButtonText||"去结算":"领券结算"}},externalClasses:["custom-class"],watch:{isReceiveBestCoupon(t){t&&this.ctx.logger&&this.ctx.logger.log({et:"view",ei:"get_coupons_button_view",en:"领券结算按钮曝光次数",params:{}})},cartBottomData(t){this.ctx.data.cartBottomData=t}},created(){this.initActions(),this.initProcess(),Object(o.d)(this,["isReceiveBestCoupon"])},methods:{clickDiscountDetail(t){this.discountDetailVisible=t,t&&this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"promotion_detail_button_click",en:"优惠明细按钮点击次数",params:{}})},initProcess(){this.ctx.process.define("createAndGoOrder",()=>{this.handleBtnTap()}),this.ctx.process.define("changeSubmitText",t=>{this.customButtonText=t})},initActions(){Object(o.b)(this,["handleCheckAllGoods","handleBtnTap","buyWithGoods","handleCloseSeparateBuyPopup","updatePopupBottom"])}}},c=i("9ZMt");e.default=c.default.component(a)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-submit-local/rt/Submit.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EFqe",Object.assign({},require("~/v.js").modules,{EFqe:function(e,r,t){t.r(r);var u=t("9ZMt");r.default=u.default.component({name:"exchange-error",ud:!0})}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeError.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5aHU",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"5aHU":function(e,t,s){s.r(t);var i=s("Fcif"),a=s("mztD"),o=s("lgMb"),r=s("taYb"),u=s("zMoS"),l=s("xyw3"),d=s("zIH3"),n=s("2Z9d"),c={name:"exchange-list",props:{supportMulti:{type:Boolean},goodsList:{type:Array,default:()=>[]},currentSelectedSku:Object,themeCss:String,themeGeneralColor:String},data:()=>({themeClass:"",priceStyle:[],isShowSkuPopup:!1,skuData:{},initialSku:{},goodsProperties:[],skuDataGoods:{},exchangePrice:0,skuMessageConfig:{},skuExtraData:{useCustomHeaderPrice:!0}}),computed:{formatGoodsList(){return this.goodsList.map(e=>Object(i.a)({},e,{picture:Object(a.a)(e.picture,"!300x300.jpg"),desc:e.skuStr,checked:!!e.selected}))}},watch:{currentSelectedSku(e){if(e){var t,s;if("object"==typeof(null==(t=e.pluginsResult)?void 0:t.goodsAttributes)&&e.skuData)e.skuData.propertyIds=null==(s=Object.values(e.pluginsResult.goodsAttributes))?void 0:s.flat();this.onConfirmSku(e.skuData||{})}else this.skuData=null,this.skuDataGoods=null,this.initialSku=null}},methods:{onConfirmSku(e){var{skuData:t,skuDataGoods:s}=this;if(t&&s){var i,a,o,r=Object(n.c)(t.tree,e.selectedSkuComb),d=Object(n.d)(e.selectedSkuComb),c=r.map(e=>e.name).join(";"),p=[];if((null==(i=t.itemSalePropList)?void 0:i.length)>0)for(var h of t.itemSalePropList)if(h&&Array.isArray(h.v)&&0!==h.v.length)for(var g of h.v)g&&(e.propertyIds||[]).includes(g.id)&&g.name&&p.push(g.name);var k=Object(u.a)(e.selectedSkuComb,"properties",[]),m=r[0]&&r[0].imgUrl||s.picture,{messages:S,selectedSkuComb:b,propertyIds:v}=e,{id:f,price:j,noneSku:O}=b,D=Object.keys(S).map(e=>S[e]),y=O?Object(l.a)(j).toCent():j,P=0;(null==v?void 0:v.length)>0&&(P=Object(n.b)(null==t?void 0:t.itemSalePropList,v));var C=null==s||null==(a=s.thinSkus)||null==(o=a.find(t=>{var s;return t.id===(null==(s=e.selectedSkuComb)?void 0:s.id)}))?void 0:o.originalPrice;this.updateGoodsListData(s,{skuStr:c+((null==p?void 0:p.length)>0?"，"+p.join("，"):""),properties:Object(n.f)(k),propertyIds:null==e?void 0:e.propertyIds,messages:D.length?JSON.stringify(D):"",skuId:f,skuData:d,exchangePrice:parseInt(Math.round(y+P),10),originalPrice:C?parseInt(Math.round(C+P),10):C,selected:!0,picture:m}),this.$emit("close-sku"),this.skuDataGoods=null,this.skuData=null,this.initialSku=null}},fetchGoodsSku(e){var t=e.thinSkus.map(e=>e.id);Object(d.d)({alias:e.alias}).then(s=>{var a,o;s=r.a.toCamelCase(s);var d=Object(u.a)(s,"itemSalePropList",[]),c=!s.noneSku||!(!s.messages||!s.messages.length)||!!d.length;s.list=s.list.filter(e=>t.indexOf(e.id)>-1);var p=e.thinSkus.find(e=>e.id===s.collectionId)||{};s.price=p.exchangePrice?Object(l.a)(p.exchangePrice).toYuan():s.price,s.list.forEach(t=>{var s=e.thinSkus.find(e=>e.id===t.id)||{};t.price=s.exchangePrice||t.price}),c||this.updateGoodsListData(e,{selected:!0}),this.skuDataGoods=e,this.skuData=s,this.goodsProperties=d;var h=s.itemSalePropList||[],g=Object(n.g)(e.properties),k={sku:Object(i.a)({},s,{limit:{quota:1}}),goodsAttributes:h,goods:Object(i.a)({},e,{propertyIds:g,id:e.id||e.goodsId}),skuConfig:{buyText:"确定",skuSence:"buy"}},m=null!=(a=null==(o=s.list)?void 0:o.find(t=>t.id===e.skuId))?a:{};this.$emit("change-sku-show",{data:k,param:{initialSku:Object(i.a)({},m,{propertyIds:g,properties:e.properties,selectedNum:1}),skuScene:"buy"}})}).catch(e=>{Object(o.b)(e,{message:"商品信息获取失败，请稍后重试"})})},onChange(e,t){var{detail:s}=t,i=this.goodsList.find(t=>t.goodsId===e);s?(this.supportMulti||this.goodsList.forEach(e=>{this.updateGoodsListData(e,{selected:!1})}),i&&this.fetchGoodsSku(i)):i&&this.updateGoodsListData(i,{skuStr:"",exchangePrice:i.reserveExchangePrice,originalPrice:i.reserveOriginalPrice,selected:!1})},updateGoodsListData(e,t){void 0===t&&(t={}),this.$emit("updateGoodsListData",Object(i.a)({},e,t))},handleClickSku(e){e.thinSkus.length<=1||this.fetchGoodsSku(e)},goDetail(e){void 0===e&&(e="");var t="/pages/goods/detail/index?alias="+e;this.$emit("to-goods-detail",{link:t})}},ud:!0},p=s("9ZMt");t.default=p.default.component(c)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/ExchangeList.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3L7a",Object.assign({},require("~/v.js").modules,{"3L7a":function(r,e,i){i.r(e);var t=i("xyw3"),n={props:{price:{type:[String,Number],required:!0,default:0},originPrice:{type:[String,Number],default:0},originStyle:{type:String,default:""},themeCss:String},computed:{formatOriginPrice(){var r=this.originPrice;if(r){if(!(r>this.price))return"";var e=Object(t.a)(r).toYuan().split("."),i=+e[1].split("").reverse().join("");return e[1]=i.toString().split("").reverse().join(""),+e[1]||e.splice(1,1),e.join(".")}},formatPrice(){var r=this.price.toString();-1===r.indexOf(",")&&(r=Object(t.a)(r).toYuan());var e=r.split("."),i=+e[1].split("").reverse().join("");return e[1]=i.toString().split("").reverse().join(""),+e[1]||e.splice(1,1),e}},ud:!0},s=i("9ZMt");e.default=s.default.component(n)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/exchange-goods/Price.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nEbv",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{VNnE:function(t,e,s){var o=getApp();e.a={data:function(){return{popupBottom:0,noSafeBottom:0,safeBottom:"iPhone-X"===o.deviceType}},beforeMount:function(){var t=this;o.isSwitchTab().then(function(e){e&&(t.popupBottom=49,t.noSafeBottom=t.safeBottom?83:49)})}}},nEbv:function(t,e,s){s.r(e);var o=s("Fcif"),i=s("AGZf"),r=s("lgMb"),a=s("2Z9d"),d=s("zIH3"),n=s("taYb"),h=s("VNnE"),c=s("YeA1"),u={name:"exchange-model",mixins:[h.a],props:{activityId:Number,activityType:Number,isShow:Boolean,kdtId:Number,activityDesc:String,plusBuyGoods:Array,themeCss:String,themeGeneralColor:String,offlineId:Number},data(){return{show:this.isShow,supportMulti:!1,goodsList:[],TotalNum:0,btnLoading:!1,fetchExchangeListIng:!1,currentSelectedSku:{},showSku:!1,plusBuyGoodsCase:[]}},computed:{getListError(){return!this.fetchExchangeListIng&&!this.goodsList.length},totalNum(){return this.goodsList.filter(t=>!!t.selected).length},customStyle(){var t=0;return t=this.popupBottom,this.safeBottom&&(t=this.noSafeBottom),"background: #f6f7f9;bottom: "+t+"px"}},watch:{isShow:{immediate:!0,handler(t){this.show=t,t?this.getExchangeGoods():setTimeout(()=>{this.supportMulti=!1,this.fetchExchangeListIng=!1,this.selectedGoods=[],this.goodsList=[]},300)}},showSku(t){t||(this.currentSelectedSku=null)},plusBuyGoods(t){this.plusBuyGoodsCase=n.a.toCamelCase(t)}},async created(){Object(c.d)(this,{"exchangeGoodsSku:submit":this.onConfirmSku}),Object(c.b)(this,["showSku"])},methods:{onConfirmSku(t){this.currentSelectedSku=t},closeSku(){this.ctx.event.emit("exchangeGoodsSku:hide")},getExchangeGoods(){var t=this,{kdtId:e,activityId:s,offlineId:i}=this;this.fetchExchangeListIng=!0,Object(d.c)({kdtId:e,activityId:s,offlineId:i}).then(function(e){var s;void 0===e&&(e=[]),e.length&&(t.goodsList=null==(s=e.slice(0))?void 0:s.map(function(t){return void 0===t&&(t={}),Object(o.a)({},t,{reserveExchangePrice:t.exchangePrice,reserveOriginalPrice:t.originalPrice})}),t.supportMulti=!!e[0]&&e[0].supportMulti,t.searchCartGoods(),t.fetchExchangeListIng=!1)}).catch(t=>{this.goodsList=[],this.fetchExchangeListIng=!1})},searchCartGoods(){this.plusBuyGoodsCase.forEach(t=>{var{goodsId:e,sku:s,skuData:i,skuId:r,payPrice:a,originPrice:d,attachmentUrl:n,messages:h="",properties:c=[]}=t,u=this.goodsList.findIndex(t=>t.goodsId===e);u>-1&&this.goodsList.splice(u,1,Object(o.a)({},this.goodsList[u],{selected:!0,skuStr:s,properties:c,skuData:i,skuId:r,messages:h,exchangePrice:a,originalPrice:d,picture:n}))})},async onAddToCart(){if(!this.btnLoading)if(this.getListError)this.closeExchangePop();else{this.btnLoading=!0;var t=!0,e=this.goodsList.filter(t=>!!t.selected),s=this.getShouldDeleteGoods(e),o=this.getShouldAddGoods(e);if(s.length||o.length||(t=!1,this.btnLoading=!1),!s.length)return await this.addCart(o,t),void(this.btnLoading=!1);var i=this.parseDeleteGoods(s);Object(d.b)(i).then(async e=>{if(!e)throw new Error;await this.addCart(o,t),this.btnLoading=!1}).catch(t=>{this.btnLoading=!1,Object(r.b)(t,{message:"删除商品失败，请稍后重试"})})}},addCart(t,e){if(void 0===e&&(e=!0),!t.length)return this.$emit("close"),e&&this.$emit("add-cart"),Promise.resolve();var s=this.parseAddGoods(t);return Object(d.a)(s).then(()=>{Object(i.a)("已成功添加到购物车"),this.$emit("close"),this.$emit("add-cart")}).catch(t=>{Object(r.b)(t,{message:"添加购物车失败，请稍后重试"})})},parseDeleteGoods(t){var{kdtId:e,activityId:s}=this;return t.map(t=>({skuId:t.skuId,goodsId:t.goodsId,kdtId:e,activityId:s}))},parseAddGoods(t){var{kdtId:e,activityId:s,activityType:o}=this;return t.map(t=>{var i=Object(a.a)(t.properties);return{skuId:t.skuId||t.thinSkus[0].id,goodsId:t.goodsId,payPrice:100*+t.exchangePrice,messages:t.messages||"",kdtId:e,activityId:s,propertyIds:(null==i?void 0:i.length)>0?i:t.propertyIds,activityType:o.toString(),num:1}})},getShouldAddGoods(t){var e=[];return t.forEach(t=>{var s=this.plusBuyGoodsCase.find(e=>e.goodsId===t.goodsId);s&&this.compareGoodsIsSame(t,s)||e.push(t)}),e},getShouldDeleteGoods(t){var e=[];return this.plusBuyGoodsCase.forEach(s=>{var o=t.find(t=>t.goodsId===s.goodsId);o&&this.compareGoodsIsSame(s,o)||e.push(s)}),e},updateGoodsListData(t){this.goodsList=this.goodsList.map(e=>e.goodsId===t.goodsId?t:e)},compareGoodsIsSame(t,e){var s=!0;return["goodsId","skuId"].forEach(o=>{s=s&&t[o]===e[o]}),t.properties=t.properties||[],e.properties=e.properties||[],s=s&&JSON.stringify(t.properties)===JSON.stringify(e.properties),t.propertyIds=t.propertyIds||[],e.propertyIds=e.propertyIds||[],s=(s=s&&JSON.stringify(t.propertyIds)===JSON.stringify(e.propertyIds))&&this.parseMessageToArrString(t.messages)===this.parseMessageToArrString(e.messages)},parseMessageToArrString(t){var e=[];try{e=JSON.parse(t)}catch(t){e=[]}return"[object Object]"===Object.prototype.toString.call(e)&&(e=Object.keys(e).map(t=>e[t])),JSON.stringify(e)},closeExchangePop(){this.$emit("close")},toGoodsDetail(t){this.ctx.process.invoke("navigateFromCart",t)},changeSkuShow(t){this.ctx.event.emit("exchangeGoodsSku:show",t)}}},g=s("9ZMt");e.default=g.default.component(u)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/ExchangeModel.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rfkv",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{rfkv:function(t,i,e){e.r(i);var o=e("Fcif"),s=e("2Z9d"),a=e("xyw3"),c=e("taYb"),n=e("AGZf"),l=e("+66q"),r=e("b4An"),h=e("YeA1"),d={[l.k.MEET_REDUCE]:"/packages/ump/meet-reduce-goods/index",[l.k.MEET_SEND]:"/packages/ump/meet-reduce-goods/index",[l.k.PACKAGE_BUY]:"/packages/ump/bundle-purchase/goods-list/index",[l.k.SECOND_HALF_DISCOUNT]:"/packages/ump/second-half-discount/index"},y=101,u=261,v=24,p=115,g=10101,m={[104]:l.k.PACKAGE_BUY,[y]:l.k.MEET_REDUCE,[u]:l.k.MEET_SEND,[v]:l.k.PLUS_BUY,[p]:l.k.SECOND_HALF_DISCOUNT,[g]:"multiCourseApply"};function A(t){var i=(()=>{var t=this.goodsList;return!(!this.isEditing&&!(t=this.goodsList.filter(t=>!Object(s.e)(t))).length)&&t.every(t=>-1!==Object(s.h)(this.checkedGoodsList,t))})(),e={isAllActivityGoodsChoose:()=>i,canShowPopup(){return this.activityInfo.activityDuration},activityTypeAlias(){return m[this.activityInfo.activityType]},activityId(){return this.activityInfo.activityId},iconName:()=>i?"checked":"circle",iconColor(){return i?this.themeGeneralColor:"#969799"}},a=Object.keys(e);t&&Array.isArray(t)&&t.length&&(a=t);var c=a.reduce((t,i)=>(t[i]=e[i].call(this),t),{});return Object(o.a)({isAllActivityGoodsChoose:i},c)}function k(t){return t.filter(t=>!!t.activityId).map(t=>((t=c.a.toCamelCase(t)).skuData=function(t){var i=[];try{i=JSON.parse(t||"[]")||[]}catch(t){i=[]}return i}(t.sku),t))}var f={name:"goods-group-ump",props:{kdtId:{type:Number,required:!0},offlineId:Number,isEditing:{type:Boolean,default:!1},activityInfo:{type:Object,default:()=>({})},goodsList:{type:Array,default:()=>[]},checkedGoodsList:{type:Array,default:()=>[]},themeGeneralColor:String,themeGeneralAlpha10Color:String,themeCss:String,themeColors:{type:Object,default:()=>({})},logger:{type:Object,default:()=>({})},onlyShowExchange:{type:Boolean,default:!1}},data(){var t=A.call(this),i=this.getUmpDataByGoodsList(t.activityTypeAlias);return Object(o.a)({showPopup:!1,showExchangeModal:!1,plusBuyGoods:[],activityBtnTxt:"",exchangeModalDesc:"",themeTag:{}},t,i)},watch:{goodsList(){var t=A.call(this,["isAllActivityGoodsChoose","iconName","iconColor","activityTypeAlias"]),i=this.getUmpDataByGoodsList(t.activityTypeAlias),e=Object(o.a)({},i,t);Object.keys(e).forEach(t=>{this[t]=e[t]}),this.onlyShowExchange&&this.toActivityUrl()},isEditing(){this.changeComputedData(["isAllActivityGoodsChoose","iconName","iconColor"])},checkedGoodsList(){this.changeComputedData(["isAllActivityGoodsChoose","iconName","iconColor"])},activityInfo(){this.changeComputedData(["canShowPopup","activityTypeAlias","activityId"])},themeGeneralColor(){this.changeComputedData(["isAllActivityGoodsChoose","iconName","iconColor"])}},mounted(){this.plusBuyGoods=k(this.goodsList)},created(){Object(h.b)(this,["themeTag"])},methods:{changeComputedData(t){var i=A.call(this,t);Object.keys(i).forEach(t=>{this[t]=i[t]})},getUmpDataByGoodsList(t){var i;return null==(i=this.logger)||i.log({et:"view",ei:"cart_activity_view",en:"购物车优惠活动曝光",params:{activity_type:t,activity_id:this.activityId,kdt_id:this.kdtId}}),[l.k.MEET_REDUCE,l.k.MEET_SEND,l.k.PACKAGE_BUY,l.k.SECOND_HALF_DISCOUNT].includes(t)?this.setCommonActivityInfo():[l.k.PLUS_BUY].includes(t)?this.setPlusBuyActivityInfo():["multiCourseApply"].includes(t)?this.setMultiCourseApplyActivityInfo():void 0},setCommonActivityInfo(){return this.activityInfo.meet?{activityBtnTxt:"再逛逛"}:!this.activityInfo.meet&&this.activityInfo.activityUrl?{activityBtnTxt:"去凑单"}:void 0},setPlusBuyActivityInfo(){this.plusBuyGoods=k(this.goodsList);var t="",i="",{conditionPrice:e}=this.activityInfo;return this.activityInfo.meet?this.plusBuyGoods.length?(i="已购满"+this.moneyToYuan(e)+"元，",t="重新换购"):(i="已购满"+this.moneyToYuan(e)+"元，",t="去换购"):t="去凑单",{activityBtnTxt:t,exchangeModalDesc:i}},setMultiCourseApplyActivityInfo:()=>({activityBtnTxt:"去选报"}),handleCloseExchangeModal(){this.showExchangeModal=!1},handleExchangeSucceed(){this.$emit("refresh-cart-goods-list")},moneyToYuan:t=>Object(a.a)(t).toYuan(),clickActivityText(){this.canShowPopup&&(this.showPopup=!0)},toActivityUrl(){var t,i,{activityInfo:{activityAlias:e,activityId:o,activityType:s},activityTypeAlias:a}=this;if(null==(t=this.logger)||t.log({et:"click",ei:"cart_activity_click",en:"购物车页活动点击",params:{activity_type:this.activityTypeAlias,activity_id:this.activityId,kdt_id:this.kdtId}}),["plusBuy"].includes(a)){if("去凑单"!==this.activityBtnTxt)this.showExchangeModal=!0;else{var c=this.kdtId;c="/packages/ump/plusbuy/index?activityId="+o,this.ctx.process.invoke("navigateFromCart",{link:c})}}else{if(["multiCourseApply"].includes(a)){var n=Object(r.a)("/wscvis/ump/liangfan/"+e+"?kdt_id="+this.kdtId,"h5");return n="/pages/common/webview-page/index?src="+encodeURIComponent(Object(r.a)("/wscvis/ump/liangfan/"+e+"?kdt_id="+this.kdtId,"h5")),void this.ctx.process.invoke("navigateFromCart",{link:n,navigateType:"navigateTo"})}var l=null==(i=this.activityInfo)||i.activityUrl;l=d[a]+"?alias="+e,this.ctx.process.invoke("navigateFromCart",{link:l})}},chooseAllActivityGoods(){var t=this.isAllActivityGoodsChoose?"remove":"add",i=this.goodsList;this.isEditing||(i=this.goodsList.filter(t=>!Object(s.e)(t))).length?this.$emit("change-item-checked",{rangeType:"batch",type:t,goodsList:i,isActivity:!0}):Object(n.a)("购物车里面尚未选中商品，请重新返回活动页/商品页加购")},closeUmpPopup(){this.showPopup=!1}}},C=e("9ZMt");i.default=C.default.component(f)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsGroupUmp.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vaBs",Object.assign({},require("~/v.js").modules,{vaBs:function(t,e,i){i.r(e);var o=i("Fcif"),s=i("B9LC"),a="hour",n="min",d="sec",c={name:"goods-item-ump",props:{goodsItem:{type:Object,default:()=>({})}},data:()=>({countdownData:[{type:a,value:"",text:"时",width:"0"},{type:n,value:"",text:"分",width:"0"},{type:d,value:"",text:"秒",width:"0"}],orderSuccessCounter:[],timelimitedDiscountLogged:!1}),computed:{showGoodsActivity(){return"timelimitedDiscount"===this.goodsItem.activityTypeStr&&this.orderSuccessCounter.length}},watch:{showGoodsActivity(t){var e,i,o;t&&!this.timelimitedDiscountLogged&&(this.timelimitedDiscountLogged=!0,null==(e=this.ctx.logger)||e.log({et:"view",ei:"time_view",en:"活动时间提示曝光",params:{component:"marketing_campaign_time",activity_id:null==(i=this.goodsItem)?void 0:i.activityId,goods_id:null==(o=this.goodsItem)?void 0:o.goodsId}}))}},mounted(){var t=Date.now(),e=this.goodsItem.activityStartTime||0,i=this.goodsItem.activityEndTime||0,c=Math.floor((i-t)/86400/1e3);e>t||0!==c||(this.countDown=new s.a(i>t?i-t:0,{onChange:(t,e)=>{var{hour:i,minute:s,second:c}=e;this.countdownData=this.countdownData.map(t=>{var e="";switch(t.type){case a:e=i;break;case n:e=s;break;case d:e=c;}return Object(o.a)({},t,{width:8*e.length+"px",value:e})}),this.orderSuccessCounter="00"!==i?this.countdownData.slice(0,2):"00"!==s?this.countdownData.slice(1,2):"00"!==c?this.countdownData.slice(2):[]}}))},destroyed(){var t;(null==(t=this.countDown)?void 0:t.shop)&&this.countDown.stop()},ud:!0},u=i("9ZMt");e.default=u.default.component(c)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/GoodsItemUmp.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ac7r",Object.assign({},require("~/v.js").modules,{VNnE:function(t,e,o){var a=getApp();e.a={data:function(){return{popupBottom:0,noSafeBottom:0,safeBottom:"iPhone-X"===a.deviceType}},beforeMount:function(){var t=this;a.isSwitchTab().then(function(e){e&&(t.popupBottom=49,t.noSafeBottom=t.safeBottom?83:49)})}}},ac7r:function(t,e,o){o.r(e);var a=o("VNnE"),n={101:"参与的满减满赠活动仅含虚拟商品时不送实物赠品。",261:"1）参与的实付满赠活动仅含虚拟商品时不送实物赠品；2）实付金额门槛计算不含运费，商品优惠扣减积分抵现之后即为实付金额。商城订单使用储值余额支付时仍可享受实付满赠。"},i={mixins:[a.a],props:{activityInfo:{type:Object},showPopup:{type:Boolean,default:!1},themeGeneralColor:String,themeGeneralAlpha10Color:String,themeCss:String,themeColors:{type:Object,default:()=>({})},themeTag:{type:Object,default:()=>({})}},data:()=>({show:!1}),computed:{customPopupStyle(){var t=0;return t=this.popupBottom,this.safeBottom&&(t=this.noSafeBottom),"bottom: "+t+"px"},showExplain(){var t;return n[null==(t=this.activityInfo)?void 0:t.activityType]||""}},methods:{handlePopupClose(){this.$emit("close")}},ud:!0},r=o("9ZMt");e.default=r.default.component(i)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-ump-local/widgets/rt/UmpInfoPopup.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qoo6",Object.assign({},require("~/v.js").modules,{qoo6:function(r,e,o){o.r(e);var t={props:{comboDetail:{type:[Array],required:!0}},ud:!0},u=o("9ZMt");e.default=u.default.component(t)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetail.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0kIQ",Object.assign({},require("~/v.js").modules,{"0kIQ":function(o,t,e){e.r(t);var s={mixins:[e("VNnE").a],data:()=>({comboDetail:[],showPopup:!1,scrollTop:0}),computed:{customPopupStyle(){var o=0;return o=this.popupBottom,this.safeBottom&&(o=this.noSafeBottom),"bottom: "+o+"px"}},methods:{openPopup(o){var t;null!=o&&null!=(t=o.groupList)&&t.length&&(this.comboDetail=o.groupList,this.showPopup=!0,setTimeout(()=>{this.scrollTop=0===this.scrollTop?.01:0},100))},closePopup(){this.showPopup=!1}},ud:!0},p=e("9ZMt");t.default=p.default.component(s)},VNnE:function(o,t,e){var s=getApp();t.a={data:function(){return{popupBottom:0,noSafeBottom:0,safeBottom:"iPhone-X"===s.deviceType}},beforeMount:function(){var o=this;s.isSwitchTab().then(function(t){t&&(o.popupBottom=49,o.noSafeBottom=o.safeBottom?83:49)})}}}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/ComboDetailPopup.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("q9du",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{q9du:function(t,e,s){s.r(e);var i=s("Fcif"),o=s("AGZf"),a=s("xyw3"),r=s("gaeN"),n=s("lgMb"),u={SECURED:"https://b.yzcdn.cn/security/fangxin-green.svg"},l={HAITAO:"https://img01.yzcdn.cn/public_files/2019/08/19/fbd4c38994578e951ef1cdfd9104606d.png",PERIOD_BUY:"https://img01.yzcdn.cn/public_files/2019/08/19/aea27fff45f6edb02bfd31c0b7ff3f04.png",MEMBER_DISCOUNT:"https://b.yzcdn.cn/cdn/FkhVnpHh7ZwFAvBaUwO8B0F2Gf4V-1.png",IS_DRUG_GOOD:"https://b.yzcdn.cn/path/to/cdn/dir/isDrugTag_3x.png"};function d(t){t&&"string"==typeof t&&(t=[t]);var{activityTag:e}=this.goods,s=e&&"会员折扣"===e,i=this.goods.limitNum>0?this.goods.limitNum:this.goods.stock,o={goodsSettlementMark(){var t,e;return(null==(t=this.goods)||null==(e=t.settlementRule)?void 0:e.settlementMark)||""},comboDetail(){var t,e,s,i=[];return null!=(t=this.goods)&&null!=(e=t.comboDetail)&&null!=(s=e.groupList)&&s.length&&this.goods.comboDetail.groupList.forEach(t=>{var{subComboList:e}=t;e.forEach(t=>{var{num:e,thumbUrl:s}=t;i.push({src:s,num:e})})}),i},goodsTitleTag(){var t,e,s,i;return"1"===(null==(t=this.goods)||null==(e=t.bizExtension)||null==(s=e.cartBizMark)?void 0:s.IS_PRESCRIPTION_DRUG)?l.IS_DRUG_GOOD:l[null==(i=this.goods.settlementRule)?void 0:i.settlementMark]},isMemberDiscount:()=>s,goodsTagList(){var t,{activityTag:e,isInstallment:i,bizExtension:o={}}=this.goods,a=[];return"0"===(null==o||null==(t=o.cartBizMark)?void 0:t.PRE_SALE_TYPE)&&a.push("预售"),s&&a.push("会员价"),e&&"会员折扣"!==e&&a.push(e),a},stockLimitText(){return this.goods.isShowStockShort?"库存紧张":this.goods.isShowStockNum?"仅剩"+this.goods.stock+"件":""},goodsMaxNum:()=>i,goodsLimitNum(){var t,e,s;return"1"===(null==(t=this.goods)||null==(e=t.bizExtension)||null==(s=e.cartBizMark)?void 0:s.IS_PRESCRIPTION_DRUG)?Math.min(1e4,i):i},goodsNum(){var t;return(null==(t=this.goods)?void 0:t.num)||1},stepperDisablePlus(){var{maxNum:t,num:e}=this.goods;return!!t&&e>=t},stepperDisableMinus(){return!!this.startSaleNum&&this.goods.num<=this.startSaleNum&&!this.goods.limitNum},startSaleNumAndLimitDesc(){var{startSaleNum:t}=this,{limitNum:e=0}=this.goods,s="";return t>1&&e?s=t+"件起售，限购"+e+"件":t>1&&(s=t+"件起售"),s},cutPriceDesc(){var{cutPrice:t}=this.goods;return+t?"比加入时便宜"+Object(a.a)(t).toYuan()+"元":""},isCanChangeSku(){var t=!!this.startSaleNum&&this.goods.num<this.startSaleNum;return!(24==+this.goods.activityType||t||this.isSub||this.goods.canyinId)},isCanStepperFormater(){var t=24==+this.goods.activityType;return this.isCanStepper&&!t},isNotStartSold(){var t=new Date().getTime()/1e3,{startSoldTime:e}=this.goods,s=!1;return e&&e>t&&(s=!0),s},isEduIosOnlineGoods(){return Object(r.a)(this.goods)},presaleDate(){var t,e,s;return(null==this||null==(t=this.goods)||null==(e=t.bizExtension)||null==(s=e.cartBizMark)?void 0:s.PRE_SALE_DATE)||""},presaleDateStyle(){return"color: "+this.themeColors.notice}};return(t&&t.length?t:Object.keys(o)).reduce((t,e)=>(t[e]=o[e].call(this),t),{})}var h={props:{goods:Object,editMode:Boolean,hideTag:Boolean,isCanStepper:{type:Boolean,default:!0},isSub:{type:Boolean,value:!1},startSaleNum:{type:Number,value:0},themeColors:{type:Object,default:()=>({})},themeTag:{type:Object,default:()=>({})},showEstimatedPrice:{type:Boolean,default:!1},themeStyle:{type:String,default:""}},data(){var t=d.call(this);return Object(i.a)({GOODS_TAG_MAP:l,GOODS_IMG_TAG_MAP:u,priceStyle:"",isShowCutPriceDescDivider:!0},t,{})},watch:{goods(){this.updateComputedData()},themeColors(){this.updateComputedData(["presaleDateStyle"])}},mounted(){this.viewLog(),this.computedPriceStyle(),this.computedMessageDivider()},methods:{updateComputedData(t){var e=d.call(this,t);Object.keys(e).forEach(t=>{this[t]=e[t]})},changeSwipeStatus(t){this.$emit("change-swipe-status",t)},handleStepPlus(){this.handleStepPlusorMinusLogger(!0)},handleStepMinus(){this.handleStepPlusorMinusLogger(!1)},handleStepPlusorMinusLogger(t){var{sku:e,skuData:s,skuId:i,goodsId:o,title:a}=this.goods,r={et:"click",ei:"cart_"+(t?"increase":"decrease")+"_goods_num",en:"购物车页面-"+(t?"增加":"减少")+"商品数量",params:{no_sku:e?0:1,sku_id:i,sku_name:s,goods_id:o,goods_name:a}};this.$emit("item-num-change-logger",r)},handleStepChange(t){var e={cartId:this.goods.cartId,num:+t};this.$emit("item-num-change",e)},handleGoodsImgTap(){if(!this.editMode){var{alias:t}=this.goods;t?this.$emit("goods-img-click",{alias:t}):Object(n.b)({goods:this.goods},{message:"商品数据异常，请刷新重试",log:!0})}},handleStepOverLimit(t){var e,s,i,a=31===this.goods.goodsType;if(this.stepperDisableMinus)Object(o.a)("该商品"+this.startSaleNum+"件起售哦");else if("minus"===t)Object(o.a)(a?"最少购买1门课":"最少购买1件哦");else{if("1"===(null==(e=this.goods)||null==(s=e.bizExtension)||null==(i=s.cartBizMark)?void 0:i.IS_PRESCRIPTION_DRUG)&&this.goods.num>=1e4&&"plus"===t)return Object(o.a)("为保障用药安全，不能添加更多");!this.goods.limitNum||this.goods.limitNum>this.goods.stockNum?Object(o.a)(a?"超出该课程可购买数量":"该商品不能购买更多哦"):4===this.goods.quotaCycle?Object(o.a)("该商品每单限购"+this.goods.limitNum+"件"):Object(o.a)("商品限购"+this.goods.limitNum+"件")}},handleChangeGoodsSku(){(this.isCanChangeSku||this.goods.revive)&&this.$emit("change-goods-sku")},computedPriceStyle(){this.priceStyle="",this.createSelectorQuery().select(".goods-item--right").boundingClientRect(t=>{if(t){var{height:e}=t;e<96&&(this.priceStyle="padding-top: "+(96-e)+"px")}}).exec()},computedMessageDivider(){this.createSelectorQuery().select(".cart-goods__message-tips").boundingClientRect(t=>{if(t){var{height:e}=t;e>24&&(this.isShowCutPriceDescDivider=!1)}}).exec()},viewLog(){var t;1==+this.goods.activityType&&(null==(t=this.logger)||t.log({et:"view",ei:"cart_limited_discount_view",en:" 购物车限时折扣曝光",params:{item_type:"limitdiscount",activity_type:"limitdiscount",kdt_id:this.goods.kdtId}}))},noopFn(){}}},c=s("9ZMt");e.default=c.default.component(h)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Goods.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/nIS",Object.assign({},require("~/v.js").modules,{"/nIS":function(i,r,t){t.r(r);var e=t("xyw3"),n=i=>{var r=i.split("."),t=+r[1].split("").reverse().join("");return r[1]=t.toString().split("").reverse().join(""),+r[1]||r.splice(1,1),r};function a(i,r){var t=r;if(t){var a="";return t>i?(a=Object(e.a)(t).toYuan(),n(a).join(".")):""}}function c(i){var r=i.toString();return-1===r.indexOf(",")&&(r=Object(e.a)(r).toYuan()),n(r)}function s(i){var r=i;if("number"==typeof r){var t=Object(e.a)(r).toYuan();return n(t).join(".")}}var o={props:{price:{type:[String,Number],required:!0,default:0},originPrice:{type:[String,Number],default:0},originStyle:{type:String,default:""},estimatedPrice:{type:[Number,String]}},data(){return{formatOriginPrice:a(this.price,this.originPrice),formatPrice:c(this.price),formatEstimatedPrice:s(this.estimatedPrice)}},watch:{price(){this.formatOriginPrice=a(this.price,this.originPrice),this.formatPrice=c(this.price)},originPrice(){this.formatOriginPrice=a(this.price,this.originPrice)},estimatedPrice(){this.formatEstimatedPrice=s(this.estimatedPrice)}}},u=t("9ZMt");r.default=u.default.component(o)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/Price.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jUNf",Object.assign({},require("~/v.js").modules,{jUNf:function(e,t,s){s.r(t);var a=s("Fcif"),n=s("B9LC"),o="day",r="hour",i="min",d=[{type:o,value:"",text:"天",width:"0"},{type:r,value:"",text:"时",width:"0"},{type:i,value:"",text:"分",width:"0"},{type:"sec",value:"",text:"秒",width:"0"}],u={name:"sale-countdown",props:{startSoldTime:Number},data:()=>({descArray:[]}),mounted(){this.saleCountDown()},destroyed(){this.stopCountDown()},methods:{stopCountDown(){this.sendedCountDown&&this.sendedCountDown.stop()},saleCountDown(){var e=new Date().getTime()/1e3,t=this.startSoldTime,s=t>e?t-e:0;this.sendedCountDown=new n.a(1e3*s,{onChange:(e,t)=>{var{day:s,hour:n,minute:u,second:c}=t,h=d.map(e=>{var t="";switch(e.type){case o:t=s;break;case r:t=n;break;case i:t=u;break;default:t=c;}return Object(a.a)({},e,{value:t})}),l=[];if(s>0)l=h.slice(0);else if(0!==n&&"0"!==n||0!==u&&"0"!==u||0!==c&&"0"!==c){for(var w=[n,u,c],m=0;m<3;m++)if(0!==w[m]&&"0"!==w[m]){l=h.slice(m+1);break}}else this.$emit("hide-countdown");this.descArray=l}})}},ud:!0},c=s("9ZMt");t.default=c.default.component(u)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/components/SaleCountDown.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QChK",Object.assign({},require("~/v.js").modules,{QChK:function(e,t,s){s.r(t);var i=s("Fcif"),r={props:{presentList:{type:Array,default:()=>[]},groupActivityInfo:{type:Object,default:()=>({})},canSelectPresent:{type:Boolean,default:!1},activityId:Number},computed:{selectablePresentNum(){return this.groupActivityInfo&&this.groupActivityInfo.selectablePresentNum||0},selectablePresents(){return this.groupActivityInfo&&this.groupActivityInfo.selectablePresents||[]},isCanSelect(){return this.canSelectPresent&&this.selectablePresentNum<this.selectablePresents.length}},methods:{handlePickPresent(){var e,{activityId:t,selectablePresents:s,selectablePresentNum:r}=this.groupActivityInfo||{},n=null!=(e=null==s?void 0:s.map(e=>(this.presentList.some(t=>t.id===e.id&&(e=Object(i.a)({},e,{sku:t.sku,skuId:t.skuId}),!0)),e)))?e:[];this.$emit("on-show",{show:!0,pickGoodsList:this.presentList,activityId:t,goodsList:n,selectablePresentNum:r})},handleChangeSku(e){this.$emit("change-sku",e)}},ud:!0},n=s("9ZMt");t.default=n.default.component(r)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/Present.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TtjP",Object.assign({},require("~/v.js").modules,{TtjP:function(e,t,o){o.r(t);var s=o("Fcif"),r=o("NbSj"),i=o("VmHG"),d=o("YeA1"),a={data(){var e,t,o,r,{logger:d}=this.ctx;return Object(s.a)({logger:d,showCartActivityPopup:!1,cartActivityInfo:{},currentActivityGoodsList:[],currentActivityInfo:{},isShowCustomGoodsListHeader:null==(e=this.ctx)||null==(t=e.widgets)?void 0:t.CustomGoodsListHeader,isShowCustomGoodsItem:null==(o=this.ctx)||null==(r=o.widgets)?void 0:r.CustomGoodsItem},Object(i.d)(this,["shopGoods","kdtId","offlineId","editCheckedGoods","checkedGoodsList","themeCSS","themeColors","themeGeneralColor","themeGeneralAlpha10Color","presentInfo","canSelectPresent","isIOS","loadGoodsList","loadLoading","finished","isEditing","presentData","showEstimatedPrice","themeStyle","currentShowSkuGoods","listObNeedReLoad"]))},mounted(){this.initActions(),this.handleStopLoading(),this.subCtxDataAndEvent(),this.initProcess(),this.initPageStyle()},created(){Object(d.b)(this,{hasResponseValidGoods:e=>{e||(this.ctx.data.isValidGoodsLoadFinish=!0)},showSku:e=>{e||this.handleHideSkuShow()}})},methods:{obReload(){this.$nextTick(()=>{this.updateListObNeedReLoad(!1)})},initPageStyle(){var e=[["--stepper-input-margin-right","var(--theme-page-stepper-input-margin-right)"],["--stepper-input-margin-left","var(--theme-page-stepper-input-margin-left)"],["--stepper-border-width","var(--theme-page-stepper-border-width)"],["--stepper-border-style","var(--theme-page-stepper-border-style)"],["--stepper-border-color","var(--theme-page-stepper-border-color)"],["--stepper-background-color","var(--theme-page-stepper-background-color)"],["--stepper-background-color-disabled","var(--theme-page-stepper-background-color-disabled)"],["--stepper-border-top-left-radius","var(--theme-page-stepper-border-top-left-radius)"],["--stepper-border-bottom-left-radius","var(--theme-page-stepper-border-bottom-left-radius)"],["--stepper-border-top-right-radius","var(--theme-page-stepper-border-top-right-radius)"],["--stepper-border-bottom-right-radius","var(--theme-page-stepper-border-bottom-right-radius)"]].map(e=>e[0]+":"+e[1]+";").join("");this.$root.setPageStyle&&this.$root.setPageStyle(e)},initProcess(){this.ctx.process.define("emptyCart",()=>this.ctx.process.invokePipe("beforeCartClearHook",{clearGoodsType:["validGoods"]}).then(()=>{var{shopList:e=[]}=this.ctx.data,t=[];return e.forEach(e=>{var{goodsGroupList:o=[]}=e;o.forEach(e=>{var{goodsList:o=[]}=e;t=t.concat(o)})}),this.handleBatchDeleteGoods({goodsList:t})})),this.ctx.process.define("deleteCartGoods",e=>{var{goods:t,isActivity:o}=e;return this.handleDeleteGoods({goods:t,isActivity:o})}),this.ctx.process.define("batchDeleteCartGoods",e=>{var{goodsList:t}=e;return this.handleBatchDeleteGoods({goodsList:t})}),this.ctx.process.define("selectCartGoods",e=>{var{rangeType:t,goods:o,kdtId:s,isActivity:r}=e;return this.handleToggleSelectCartGoods({rangeType:t,goods:o,kdtId:s,isActivity:r,type:"add"})}),this.ctx.process.define("cancelSelectCartGoods",e=>{var{rangeType:t,goods:o,kdtId:s,isActivity:r}=e;return this.handleToggleSelectCartGoods({rangeType:t,goods:o,kdtId:s,isActivity:r,type:"remove"})}),this.ctx.process.define("setCartGoodsNum",e=>{var{val:t,goods:o,isActivity:s}=e;return this.handleSetCartGoodsNum({val:t,goods:o,isActivity:s})}),this.ctx.process.define("reselectGoods",e=>this.handleUpdateGoodsSku(e)),this.ctx.process.define("showCartActivityPopup",e=>{this.showCartActivityPopup=!0,this.cartActivityInfo=e||{}}),this.ctx.process.define("showExchangeModal",e=>{var{activityInfo:t,goodsList:o}=e;this.currentActivityInfo=t,this.currentActivityGoodsList=o}),this.ctx.process.define("changeGoodsSku",e=>{this.handleChangeGoodsSku(e)})},handleCloseCartActivityPopup(){this.showCartActivityPopup=!1},subCtxDataAndEvent(){Object(d.d)(this,{"cartGoodsSku:submit":this.handleChangeGoodsSkuCallback,"cartPresentSku:submit":()=>{this.currentShowSkuGoods.goodsData&&this.handleChangePresentSkuCallback(this.currentShowSkuGoods)},"cartPresentSku:selected":this.handlePresentSkuSelect,toggleCheckedAll:this.handleToggleCheckedAll,deleteCartItems:()=>{var e=this.ctx.data.checkedGoodsList;return r.a.confirm({message:"确定删除所选店铺的"+e.length+"个商品？"}).then(()=>{this.handleBatchDeleteGoods({goodsList:e})}).catch(()=>{r.a.close()})},presentPopupClose:this.handleChangePresentPopup,presentPopupConfirm:this.handlePickPresent,onPullDownRefresh:this.handlePullDownRefresh,stopPullDownRefresh:this.handleStopLoading})},initActions(){Object(i.b)(this,["updatePresentInfo","handleChangePresentPopup","handlePickPresent","getLoadGoodsList","handlePullDownRefresh","handleToggleCheckedAll","handleChangePresentSkuCallback","handleItemChecked","updateGoodsList","handleItemDelete","handleItemNumChange","handleBatchDeleteGoods","handleChangeGoodsSkuCallback","handleStopLoading","refreshCartGoodsList","handleChangeGoodsSku","handleChangePresentSku","handlePresentSkuSelect","handleHideSkuShow","handleDeleteGoods","handleToggleSelectCartGoods","handleSetCartGoodsNum","handleUpdateGoodsSku","updateListObNeedReLoad"])}}},h=o("9ZMt");t.default=h.default.component(a)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/rt/ValidGoods.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oOXO",Object.assign({},require("~/v.js").modules,{oOXO:function(e,t,o){o.r(t);var s=o("Fcif"),i=o("VmHG"),n={name:"goods-group",props:{goodsGroup:{type:Object,default:()=>({})},goodsGroupIndex:Number},data(){var e,t,o,n,{logger:d}=this.ctx;return Object(s.a)({logger:d,isShowCustomGoodsListHeader:null==(e=this.ctx)||null==(t=e.widgets)?void 0:t.CustomGoodsListHeader,isShowCustomGoodsItem:null==(o=this.ctx)||null==(n=o.widgets)?void 0:n.CustomGoodsItem},Object(i.d)(this,["kdtId","offlineId","editCheckedGoods","checkedGoodsList","themeCSS","themeColors","themeTag","themeGeneralColor","themeGeneralAlpha10Color","canSelectPresent","isIOS","loadGoodsList","isEditing","presentData","showEstimatedPrice","themeStyle"]))},mounted(){this.initActions()},methods:{handleItemNumChangeLogger(e){this.ctx.logger&&this.ctx.logger.log(e)},onGoodsImgLoad(e,t){var o;0===e&&0===t&&(null==(o=this.ctx.hummer.mark)||null==o.log||o.log({tag:"trade-cart",scene:["route"]}))},openComboPopup(e){var{comboDetail:t}=e;this.$refs["combo-detail-popup"].openPopup(t)},toGoodsDetail(e){this.ctx.process.invoke("navigateFromCart",{link:e})},hideCountDown(){this.ctx.event.emit("updateCartGoodsList")},handleChangePresentPopup(e){this.$emit("on-present-popup-show",e)},handleChangePresentSku(e){this.$emit("change-present-sku",e)},handleChangeGoodsSku(e){this.$emit("change-goods-sku",e)},initActions(){Object(i.b)(this,["handleItemChecked","handleItemDelete","handleItemNumChange"])}}},d=o("9ZMt");t.default=d.default.component(n)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsGroupItem.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.js';	define("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("D5Xh",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{D5Xh:function(e,t,o){o.r(t);var i=o("Fcif"),s=o("AGZf"),a=o("NbSj"),l=o("gaeN");function d(e){var t=Object(l.b)(this.goods,this.editMode),o={checkboxEnabled:()=>t,iconStyle:()=>t?"":"background-color: #f7f8fa; border-radius: 18px; color: #c8c9cc;",iconName(){return this.isChoose&&t?"checked":"circle"},iconColor(){return this.isChoose&&t?this.themeGeneralColor:"#969799"},isNotStartSold(){var e=new Date().getTime()/1e3,t=!1;return this.goods.startSoldTime&&this.goods.startSoldTime>e&&(t=!0),t}};return(e&&e.length?e:Object.keys(o)).reduce((e,t)=>(e[t]=o[t].call(this),e),{})}var h={externalClasses:["custom-class"],props:{goods:{type:Object},editMode:{type:Boolean},activityType:String,isChoose:{type:Boolean},isCanChoose:{type:Boolean,default:!0},isCanDelete:{type:Boolean,default:!0},isCanStepper:{type:Boolean,default:!0},isActivity:{type:Boolean,default:!1},isSub:{type:Boolean,default:!1},isInvalid:{type:Boolean,default:!1},hideTag:{type:Boolean,default:!1},index:{type:Number,default:0},total:{type:Number,default:0},hasPresent:{type:Boolean,default:!1},themeGeneralColor:String,themeGeneralAlpha10Color:String,themeColors:{type:Object,default:()=>({})},themeTag:{type:Object,default:()=>({})},showEstimatedPrice:{type:Boolean,default:!1},logger:{type:Object,default:()=>({})},themeStyle:{type:String,default:""}},data(){var e=d.call(this);return Object(i.a)({swipeDisabled:!1},e)},computed:{deleteBtnClassName(){var e=["delete-btn"];return 0!==this.index||this.isInvalid||this.isActivity||e.push("border-top-right"),this.index!==this.total-1||this.hasPresent||e.push("border-bottom-right"),e.join(" ")}},watch:{goods(){this.updateComputedData(["checkboxEnabled","iconStyle","iconName","iconColor","isNotStartSold"])},editMode(){this.updateComputedData(["checkboxEnabled","iconStyle","iconName","iconColor"])},isChoose(){this.updateComputedData(["iconName","iconColor"])},themeGeneralColor(){this.updateComputedData(["iconColor"])}},methods:{updateComputedData(e){var t=d.call(this,e);Object.keys(t).forEach(e=>{this[e]=t[e]})},changeSwipeStatus(e){this.swipeDisabled=e},handleCheckboxTap(e){if(void 0===e&&(e=!0),!this.isCanChoose||e&&!this.checkboxEnabled)return this.goods.startSaleNum&&this.goods.num<this.goods.startSaleNum?Object(s.a)("该商品"+this.goods.startSaleNum+"件起售哦"):this.isNotStartSold?Object(s.a)(this.goods.disableSelectMsg):void 0;this.$emit("item-checked",{rangeType:"single",type:this.isChoose?"remove":"add",goods:this.goods,isActivity:this.isActivity})},handleItemNumChange(e){this.$emit("item-num-change",Object(i.a)({},e,{goods:this.goods,isActivity:this.isActivity}))},handleItemNumChangeLogger(e){this.$emit("item-num-change-logger",e)},handleChangeGoodsSku(){this.$emit("change-goods-sku",this.goods)},handleItemDelete(e){var{instance:t,position:o}=e;if("cell"===o)return t.close();var i={goods:this.goods,isActivity:this.isActivity};if(this.editMode){var s=31===this.goods.goodsType;a.a.confirm({message:"确定要删除这个"+(s?"课程":"")+"么?"}).then(()=>{this.$emit("item-delete",i),t.close()}).catch(()=>{t.close()})}else this.$emit("item-delete",i),t.close()},goGoodsDetail(e){var{alias:t}=e,o="/pages/goods/detail/index?alias="+t;this.$emit("to-goods-detail",o)}}},r=o("9ZMt");t.default=r.default.component(h)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-cart-valid-goods-local/widgets/rt/GoodsItem.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.js';	define("packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3C6y",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"3C6y":function(e,t,o){o.r(t);var s=o("9ZMt"),a=o("mztD"),i=o("enn8"),n={HAITAO:Object(a.a)("public_files/3a774609c08dc284f27ba5a64be85fa6.png"),PERIOD_BUY:Object(a.a)("public_files/61954b0fdd8319a9c5722f16ca2e31de.png"),MEMBER_DISCOUNT:Object(a.a)("cdn/FkhVnpHh7ZwFAvBaUwO8B0F2Gf4V-1.png"),IS_DRUG_GOOD:Object(a.a)("path/to/cdn/dir/isDrugTag_3x.png")},r={props:{goods:Object,activityId:Number,isCanChoose:{type:Boolean,default:!0},isChoose:{type:Boolean,default:!1},customStyle:{type:String,default:""},mustChoose:{type:Boolean,default:!1},isPop:{type:Boolean,default:!1}},data:()=>({GOODS_TAG_MAP:n,themeGeneralColor:"",isRetailWeappScene:!1}),computed:{goodsTitleTag(){var e,t,o,{settlementRule:s}=this.goods,{settlementMark:a}=s||{};return"1"===(null==(e=this.goods)||null==(t=e.bizExtension)||null==(o=t.cartBizMark)?void 0:o.IS_PRESCRIPTION_DRUG)?n.IS_DRUG_GOOD:n[a]||""},isInvalid(){return!1===this.goods.isAvailable},checkboxDisable(){return this.isInvalid},iconStyle(){return this.checkboxDisable?"background-color: #ebedf0; border-radius: 18px; color: #c8c9cc;":""},iconName(){return this.mustChoose||this.isChoose&&!this.checkboxDisable?"checked":"circle"},imgUrl(){var{attachmentUrl:e,imgUrl:t}=this.goods;return Object(a.a)(e||t,"!300x300.jpg")},skuStr(){return Object(i.a)(this.goods)}},mounted(){var e;7===(null==(e=getApp().getShopInfoSync())?void 0:e.shop_type)&&(this.isRetailWeappScene=!0),this.subCtxDataAndEvent()},destroyed(){this.unsubCtxDataAndEvent&&this.unsubCtxDataAndEvent()},methods:{subCtxDataAndEvent(){var e=this.ctx.watch("themeColors",e=>{var t=e.general;this.themeGeneralColor=t});this.unsubCtxDataAndEvent=()=>{[e].forEach(e=>e())}},goToGoodsPage(){var{alias:e}=this.goods;e&&s.default.navigate({url:"/pages/goods/detail/index?alias="+e})},chooseGoods(){if(!(this.checkboxDisable||this.isChoose&&this.mustChoose)){var e=this.isChoose?"remove":"add",t={rangeType:"single",goods:this.goods,type:e};this.$emit("change-item-checked",t)}},changeSku(){this.isRetailWeappScene||this.$emit("change-sku",{activityId:this.activityId,goods:this.goods})}},ud:!0};t.default=s.default.component(r)},W1Ke:function(e,t,o){function s(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=[];return e.forEach(function(e){((null==e?void 0:e.propValueList)||[]).forEach(function(e){t.push(e.propValueName)})}),t.join("，")}o.d(t,"a",function(){return s})}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/PresentGoods.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.js';	define("packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UZDd",Object.assign({},require("~/v.js").modules,{UZDd:function(e,r,t){t.r(r);var i=t("xyw3"),n={props:{price:{type:[String,Number],required:!0,default:0},originPrice:{type:[String,Number],default:0},originStyle:{type:String,default:""},themeGeneralColor:{type:String,default:""},isPop:{type:Boolean,default:!1}},computed:{formatOriginPrice(){var e=this.originPrice;if(e){if(!(e>this.price))return"";var r=Object(i.a)(e).toYuan().split("."),t=+r[1].split("").reverse().join("");return r[1]=t.toString().split("").reverse().join(""),+r[1]||r.splice(1,1),r.join(".")}},formatPrice(){var e=this.price.toString();-1===e.indexOf(",")&&(e=Object(i.a)(e).toYuan());var r=e.split("."),t=+r[1].split("").reverse().join("");return r[1]=t.toString().split("").reverse().join(""),+r[1]||r.splice(1,1),r}},ud:!0},o=t("9ZMt");r.default=o.default.component(n)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/rt/Price.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.js';	define("packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("b+U5",Object.assign({},require("~/v.js").modules,{"b+U5":function(r,e,t){t.r(e);var u={data:()=>({}),ud:!0},a=t("9ZMt");e.default=a.default.component(u)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-common-widgets-local/widgets/rt/InvalidMask.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.js';	define("packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qBJy",Object.assign({},require("~/v.js").modules,{"Hpq+":function(t,s,e){var i=e("Fcif"),o=e("xers"),u=e.n(o);s.a=class{constructor(){this.plugins={},this.priority=0}get sortedPlugins(){return Object.values(this.plugins).sort((t,s)=>t.priority-s.priority)}reset(){this.plugins={}}update(t){var{name:s,pluginsResult:e={}}=t,o=this.plugins[s],a=JSON.stringify(e)===JSON.stringify((null==o?void 0:o.pluginsResult)||{}),n=!u()(t.pluginsResult||{})&&!a,d=!u()((null==o?void 0:o.view)||{})||!u()((null==t?void 0:t.view)||{});return this.plugins[s]=t,Object(i.a)({},this.getData(),{pluginsResultUpdate:n,viewUpdate:d})}getData(){return this.sortedPlugins.reduce((t,s)=>{var{view:e={},pluginsResult:o={},invalidMessage:u={}}=s;return{view:Object(i.a)({},t.view,e),pluginsResult:Object(i.a)({},t.pluginsResult,o),invalidMessage:Object(i.a)({},t.invalidMessage,u)}},{view:{},pluginsResult:{},invalidMessage:{}})}}},VNnE:function(t,s,e){var i=getApp();s.a={data:function(){return{popupBottom:0,noSafeBottom:0,safeBottom:"iPhone-X"===i.deviceType}},beforeMount:function(){var t=this;i.isSwitchTab().then(function(s){s&&(t.popupBottom=49,t.noSafeBottom=t.safeBottom?83:49)})}}},qBJy:function(t,s,e){e.r(s);var i=e("+I+c"),o=e("Fcif"),u=e("WKDq"),a=e("US/N"),n=e("lgMb"),d=e("taYb"),r=e("Hpq+"),l=e("VNnE"),h=["initialSku"],c=new r.a,g={mixins:[l.a],props:{kdtId:Number,tradeSkuData:Object,presentSkuData:Object},data:()=>({showSku:!1,extraData:{},event:{},sku:{},goods:{},initialSku:{},skuConfig:{},messageConfig:{},baseConfig:{},goodsAttributesOpt:{show:!1}}),logicData:()=>({goodsAttributes:[],selectedSkuComb:null}),computed:{customStyle(){var t=0;return t=this.popupBottom,this.safeBottom&&(t=this.noSafeBottom),"bottom: "+t+"px"}},watch:{tradeSkuData(t){t?this.setInfo(t):this.showSku=!1},presentSkuData(t){t?this.getPresentData(t):this.showSku=!1}},methods:{onPluginsChange(t){this.extraData=c.update(t)},onHideSku(){this.showSku=!1,this.$emit("hide")},doSubmit(t){this.$emit("submit",t)},onCustom(t){this.$emit("custom",t)},onSelect(t){this.selectedSkuComb=null==t?void 0:t.selectedSkuComb,this.setGoodsAttributesOpt(),this.$emit("selected",t)},getPresentData(t){var{goods:s={}}=t,{alias:e="",presentSkuList:i=[],skuId:r}=s,l=Object(u.a)()||0;Object(a.requestV2)({origin:"cashier",method:"GET",path:"/wsctrade/fetch-sku.json",data:{alias:e,offlineId:l}}).then(t=>d.a.toCamelCase(t)).then(t=>{var e,u;i.length&&(t.list=t.list.map(t=>(i.some(s=>s.skuId===t.id&&(t.stockNum=s.stockNum,!0))||(t.stockNum=0),t.price=0,t)),t.stockNum=i.reduce((t,s)=>t+s.stockNum,0));var a=i.find(t=>t.skuId===r)||{},n=null!=(e=null==(u=t.list)?void 0:u.find(t=>t.id===a.skuId))?e:{};t.messages=[],t.limit={quota:1},this.setInfo({data:{sku:t,goods:Object(o.a)({},s,{picture:s.attachmentUrl||s.imgUrl}),price:0,skuConfig:{customBtnText:"完成",skuScene:"custom"}},param:{initialSku:Object(o.a)({},n,{selectedNum:1}),skuScene:"custom",submitAction:"custom"}})}).catch(t=>{Object(n.b)(t,{message:"商品信息获取失败，请稍后重试"})})},setInfo(t){var{data:{sku:s,goodsAttributes:e,goods:u,skuConfig:a,messageConfig:n,baseConfig:d={}},param:r}=t,l=!1;this.goods&&t.data.goods&&(l=this.goods.id!==t.data.goods.id),l&&(this.selectedSkuComb=null,this.extraData={});var c=Object(o.a)({},r,{skuOptions:{resetSku:l}}),{initialSku:g}=c,p=Object(i.a)(c,h);this.initialSku=g,this.event=p,this.messageConfig=n,this.baseConfig=d,this.sku=s,this.goodsAttributes=e,this.goods=u,this.skuConfig=a,this.setGoodsAttributesOpt(),this.showSku=!0},setGoodsAttributesOpt(){var t,s,e,i,u,a,n,d,r,l=null!=(t=this.sku)&&t.noneSku&&"string"==typeof(null==(s=this.selectedSkuComb)?void 0:s.price)?Math.round(parseFloat(100*(null==(e=this.selectedSkuComb)?void 0:e.price)))||0:(null==(i=this.selectedSkuComb)?void 0:i.price)||0;if(this.goodsAttributesOpt={show:!(null==(u=this.goodsAttributes)||!u.length),kdtId:this.kdtId,goodsId:this.goods.id,goodsAttributes:this.goodsAttributes,skuId:(null==(a=this.selectedSkuComb)?void 0:a.skuId)||this.sku.skuId||(null==(n=this.selectedSkuComb)?void 0:n.id),price:l,activityName:null==(d=this.event)?void 0:d.activityName,activityInfo:null==(r=this.sku)?void 0:r.activityInfo,selected:{}},this.goodsAttributesOpt.show){var h,c={};((null==(h=this.goods)?void 0:h.propertyIds)||[]).forEach(t=>{var s=this.goodsAttributes.find(s=>((null==s?void 0:s.v)||[]).find(s=>s.id===t));if(s){var{kId:e}=s;c[e]?c[e].push(t):c[e]=[t]}}),this.goodsAttributesOpt=Object(o.a)({},this.goodsAttributesOpt,{selected:c})}}},ud:!0},p=e("9ZMt");s.default=p.default.component(g)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/components/trade-sku/index.js");
 		__wxRoute = 'packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.js';	define("packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LX81",Object.assign({},require("~/v.js").modules,{LX81:function(t,e,s){s.r(e);var u=s("YeA1"),a={data:()=>({kdtId:0,themeColors:{},tradeSkuData:null,presentSkuData:null}),created(){Object(u.b)(this,["kdtId","themeColors"]),Object(u.d)(this,{"sku:show":t=>this.skuShow(t),"present-sku:show":t=>{this.presentSkuData=t},"sku:hide":()=>this.onSkuHide()})},methods:{onSkuCustom(t){this.ctx.event.emit("sku:custom",t)},onSkuSelected(t){this.ctx.event.emit("sku:selected",t)},onSkuSubmit(t){this.ctx.event.emit("sku:submit",t)},onSkuHide(){this.ctx.data.showSku=!1,this.tradeSkuData=null,this.presentSkuData=null},skuShow(t){this.ctx.data.showSku=!0,this.tradeSkuData=t}},ud:!0},i=s("9ZMt");e.default=i.default.component(a)}})); 
 			}); 	require("packages/trade-cart/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.js");
 		__wxRoute = 'packages/trade-cart/cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/trade-cart/cart/index.js';	define("packages/trade-cart/cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/hhz",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/REv":function(n,t){},"/hhz":function(n,t,u){u.r(t);u("zgja"),u("0oZp")},"/xs4":function(n,t){},"1+N7":function(n,t){},"11l0":function(n,t){},"1cLy":function(n,t){},"1lan":function(n,t){},"1tb9":function(n,t,u){u.d(t,"a",function(){return r});var o=u("EW2j"),c=u.n(o),i=u("Go4Y"),f=u.n(i);class r{constructor(n){this.ctx=n.ctx}}r.widgets={Widget:c(),CombineGoodsPlaceholder:f()}},"2jxH":function(n,t){},"2ndC":function(n,t){},"36wS":function(n,t){},"6U3b":function(n,t){},"8S+i":function(n,t){},DLsp:function(n,t){},Dfji:function(n,t){},Dp64:function(n,t){},EW2j:function(n,t){},GZxp:function(n,t){},Go4Y:function(n,t){},Hj1U:function(n,t){},IVNB:function(n,t){},KUh3:function(n,t){},UM5c:function(n,t){},"Ue/Y":function(n,t){},VFJj:function(n,t){},W1Ke:function(n,t,u){function o(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=[];return n.forEach(function(n){((null==n?void 0:n.propValueList)||[]).forEach(function(n){t.push(n.propValueName)})}),t.join("，")}u.d(t,"a",function(){return o})},X197:function(n,t){},"XBw/":function(n,t){},XcuM:function(n,t){},YHox:function(n,t){},cxMM:function(n,t){},dpzq:function(n,t){},iKJJ:function(n,t){},"lv/a":function(n,t){},mBgG:function(n,t){},n4ao:function(n,t){},nmlL:function(n,t){},pg6f:function(n,t){},q7RU:function(n,t){},rHzg:function(n,t){},usDI:function(n,t,u){u.d(t,"a",function(){return f}),u.d(t,"b",function(){return r});u("+I+c"),u("Fcif"),u("9ZMt");var o=u("U0uK"),c=u("US/N");u("w2Y9");var i=Object(o.a)().kdtId,f=function(){return i},r=function(n){return Object(c.default)({path:"/wscshop/shop/shop-meta-info.json",method:"GET",query:{kdt_id:n}})}},zWWi:function(n,t){}})); 
 			}); 	require("packages/trade-cart/cart/index.js");
 	