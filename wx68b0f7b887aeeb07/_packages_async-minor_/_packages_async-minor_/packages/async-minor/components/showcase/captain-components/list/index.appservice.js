$gwx57_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_62 || [];
function gz$gwx57_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c-list'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'disabled']]]])
Z([[7],[3,'loading']])
Z([3,'c-list-loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_62=true;
var x=['./packages/async-minor/components/showcase/captain-components/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_62_1()
var o4O=_n('view')
_rz(z,o4O,'class',0,e,s,gg)
var o6O=_n('slot')
_(o4O,o6O)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,1,e,s,gg)){x5O.wxVkey=1
var f7O=_v()
_(x5O,f7O)
if(_oz(z,2,e,s,gg)){f7O.wxVkey=1
var c8O=_n('a')
_rz(z,c8O,'customClass',3,e,s,gg)
_(f7O,c8O)
}
f7O.wxXCkey=1
f7O.wxXCkey=3
}
x5O.wxXCkey=1
x5O.wxXCkey=3
_(r,o4O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_62";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.wxml'] = [$gwx57_XC_62, './packages/async-minor/components/showcase/captain-components/list/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.wxml'] = $gwx57_XC_62( './packages/async-minor/components/showcase/captain-components/list/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/list/index.js";define("packages/async-minor/components/showcase/captain-components/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("7jdR",{"7jdR":function(e,t){var o=0;Component({properties:{loading:{type:Boolean,value:!1,observer(e){!e&&this.properties.autoCheck&&setTimeout(()=>{this.check()},500)}},finished:{type:Boolean,value:!1},relativeTo:{type:String,value:"viewport"},bottomDistance:{type:Number,value:200},disabled:{type:Boolean,value:!1,observer:"removeObserver"},autoCheck:{type:Boolean,value:!1}},ready(){this.initObserver()},detached(){this.removeObserver()},methods:{initObserver(){var{relativeTo:e,bottomDistance:t,disabled:o}=this.properties;if(!o){var i={bottom:t},r=this.createIntersectionObserver();"viewport"===e?r.relativeToViewport(i):r.relativeTo(e,i),r.observe(".c-hook",e=>{var{intersectionRatio:t}=e,{loading:o,finished:i,disabled:r}=this.properties;!o&&!i&&!r&&t>0&&this.triggerEvent("load")}),this.ob=r}},removeObserver(){this.ob&&(this.ob.disconnect(),this.ob=null)},check(){var{loading:e,finished:t,disabled:i,bottomDistance:r}=this.properties;e||t||i||this.createSelectorQuery().select(".c-hook").boundingClientRect(e=>{e&&e.top>=0&&e.top<=(o||(o=wx.getSystemInfoSync().windowHeight),o+r)&&this.triggerEvent("load")}).exec()}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/list/index.js'});require("packages/async-minor/components/showcase/captain-components/list/index.js");