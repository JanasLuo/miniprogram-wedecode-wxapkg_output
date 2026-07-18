$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab'])
Z([[7],[3,'a']])
Z([3,'e'])
Z([[6],[[7],[3,'tab']],[3,'i']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'flex']],[1,'items-center']],[1,'justify-center']],[1,'data-v-7fa16aac']],[1,'tab text-AlwaysDarkDescription']],[[6],[[7],[3,'tab']],[3,'f']]],[[6],[[7],[3,'tab']],[3,'g']]]])
Z([[2,'+'],[1,'margin-left:'],[[6],[[7],[3,'tab']],[3,'h']]])
Z([[6],[[7],[3,'tab']],[3,'a']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./components/profile/ProfileTabs.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var oLE=_v()
_(r,oLE)
var xME=function(fOE,oNE,cPE,gg){
var oRE=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],fOE,oNE,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,6,fOE,oNE,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(cPE,oRE)
return cPE
}
oLE.wxXCkey=2
_2z(z,1,xME,e,s,gg,oLE,'tab','index','e')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/profile/ProfileTabs.wxml'] = [$gwx_XC_19, './components/profile/ProfileTabs.wxml'];else __wxAppCode__['components/profile/ProfileTabs.wxml'] = $gwx_XC_19( './components/profile/ProfileTabs.wxml' );
	;__wxRoute = "components/profile/ProfileTabs";__wxRouteBegin = true;__wxAppCurrentFile__="components/profile/ProfileTabs.js";define("components/profile/ProfileTabs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../B26897A0C2DFB9CFD40EFFA786590F17.js"),e=require("../../9A098844C2DFB9CFFC6FE043310A0F17.js"),n=t.defineComponent({__name:"ProfileTabs",props:{tabs:{},activeTab:{}},emits:["switch-tab"],setup:function(n,a){var c=a.emit,r=n,i=c,o=t.getCurrentInstance(),u=[],f=t.ref({});t.watch((function(){return r.tabs}),(function(e){t.nextTick$1((function(){s()}))}),{immediate:!0}),t.watch((function(){return r.activeTab}),(function(t){var e=(r.tabs||[]).findIndex((function(e){return e.key===t}));l(e)}));var s=function(){return new Promise((function(e,n){try{var a=t.wx$1.createSelectorQuery().in(o);r.tabs.forEach((function(t,e){a.select(".tab-label-".concat(e)).boundingClientRect()})),a.exec((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],n=t.map((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1?arguments[1]:void 0;return{left:t&&t.left,width:t&&t.width,index:e}}));u.value=n,l(),e(n)}))}catch(t){n(t)}}))},l=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,e=u.value[t],n=u.value[0],a=e.width-28;f.value={width:"28px",transform:"translateX(".concat(e.left-n.left+a/2,"px)")}};return function(n,a){return{a:t.f(n.tabs,(function(a,c,o){return t.e({a:a.lock},a.lock?{b:t.unref(e.Image).profileTabLock}:{},{c:t.t(a.name),d:t.n("tab-label-".concat(c)),e:c,f:t.n("tab-".concat(c)),g:t.n(n.activeTab===a.key?"active T2Bold":"B1"),h:0===c?0:"32px",i:t.o((function(t){return function(t){var e=r.tabs[t]||{};i("switch-tab",e.key)}(c)}),c)})})),b:t.s(t.unref(f))}}}}),a=t._export_sfc(n,[["__scopeId","data-v-7fa16aac"]]);wx.createComponent(a);
},{isPage:false,isComponent:true,currentFile:'components/profile/ProfileTabs.js'});require("components/profile/ProfileTabs.js");