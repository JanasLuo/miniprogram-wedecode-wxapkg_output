$gwx59_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_9 || [];
function gz$gwx59_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scroll-view'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_9=true;
var x=['./sub_drug/sub-drug-inner/channel-page/components/chip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_9_1()
var aFG=_mz(z,'scroll-view',['class',0,'scrollX',1],[],e,s,gg)
_(r,aFG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/chip/index.wxml'] = [$gwx59_XC_9, './sub_drug/sub-drug-inner/channel-page/components/chip/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/chip/index.wxml'] = $gwx59_XC_9( './sub_drug/sub-drug-inner/channel-page/components/chip/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/channel-page/components/chip/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/channel-page/components/chip/index.js";define("sub_drug/sub-drug-inner/channel-page/components/chip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../shangou/adapter/index.js"),r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),n=i.wxAPI.navigateTo;Component({properties:{chipList:{type:Array,value:[]}},data:{itemWidth:0,align:"center",wrapWidth:0,isInit:!0,showChipList:[]},observers:{chipList:function(e){var t=0,i="center";3===e.length?(t=223,i="center"):4===e.length?(t=163,i="left"):e.length>4&&(t=156,i="left"),this.setData({align:i,itemWidth:t,wrapWidth:e.length*(t+16)})}},ready:function(){var e=this;r.createIntersectionObserver&&(this.intersectionBannerObserver=r.createIntersectionObserver(this,{observeAll:!0}),this.intersectionBannerObserver.relativeToViewport().observe(".chip-item",(function(t){var i=e.data.showChipList,r=t.dataset.index;t.intersectionRatio>0?(i.push(r),e._showChipItem(r)):i=i.filter((function(e){return e!==r})),e.setData({showChipList:i})})))},pageLifetimes:{show:function(){var e=this,t=this.data,i=t.isInit,r=t.showChipList;i||r.forEach((function(t){e._showChipItem(t)}))},hide:function(){var e=this.data.chipList.map((function(e){return t(t({},e),{},{showView:!1})}));this.setData({chipList:e,isInit:!1})}},methods:{_showChipItem:function(i){var r=this.data.chipList;i<0||i>=r.length||r[i].showView||(this.setData(e({},"chipList[".concat(i,"].showView"),!0)),this.triggerEvent("onChipView",t(t({},r[i]),{},{index:i})))},onTapChip:function(e){var i=e.currentTarget.dataset.index,r=this.data.chipList;if(r[i]&&r[i].h5_url){var s=r[i].h5_url;0===s.indexOf("http")?n({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(s)),notNeedAdapter:!1}):n({url:s})}this.triggerEvent("onChipClick",t(t({},r[i]),{},{index:i}))}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/channel-page/components/chip/index.js'});require("sub_drug/sub-drug-inner/channel-page/components/chip/index.js");