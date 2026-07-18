$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModalStatus']])
Z([[7],[3,'animationData']])
Z([3,'mytouchend'])
Z([3,'mytouchmove'])
Z([3,'mytouchstart'])
Z([a,[3,'commodity-attr-box '],[[2,'?:'],[[7],[3,'showModalStatus']],[1,''],[1,'hidden']]])
Z([3,'body'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/bottomModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var hYD=_v()
_(r,hYD)
if(_oz(z,0,e,s,gg)){hYD.wxVkey=1
}
var oZD=_mz(z,'view',['animation',1,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'class',4],[],e,s,gg)
var c1D=_n('slot')
_rz(z,c1D,'name',6,e,s,gg)
_(oZD,c1D)
_(r,oZD)
hYD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/bottomModal/index.wxml'] = [$gwx_XC_0, './components/bottomModal/index.wxml'];else __wxAppCode__['components/bottomModal/index.wxml'] = $gwx_XC_0( './components/bottomModal/index.wxml' );
	;__wxRoute = "components/bottomModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/bottomModal/index.js";define("components/bottomModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{isScrollToTop:{type:Boolean,value:!1},banMaskClose:{type:Boolean,value:!1},isListenerTouch:{type:Boolean,value:!0}},options:{multipleSlots:!0},methods:{mytouchstart:function(t){if(this.data.isListenerTouch){var a=[t.touches[0].pageX,t.touches[0].pageY];this.setData({startPoint:a})}},mytouchend:function(t){var a=this;if(this.data.isListenerTouch){var i=[t.changedTouches[0].pageX,t.changedTouches[0].pageY];this.setData({endPoint:i});var e=this.data.startPoint,o=i[1]-e[1];if(!(o<=50))if(o>50&&this.data.isScrollToTop){this.hideModal();var n=wx.createAnimation({duration:500,timingFunction:"ease",delay:0});this.animation=n,n.translateY(900).step();var s=wx.createAnimation({duration:500,timingFunction:"ease"});s.opacity(0).step(),this.setData({animationData:n.export(),animationBG:s.export()}),setTimeout((function(){a.setData({showModalStatus:!1})}),500),this.setData({noscroll:""})}else{this.showModal();n=wx.createAnimation({duration:500,timingFunction:"ease",delay:0});this.animation=n,n.translateY(0).step(),this.setData({animationData:n.export()})}}},mytouchmove:function(t){var a=[t.touches[0].pageX,t.touches[0].pageY],i=this.data.startPoint,e=a[1]-i[1];if(!(e<0)){var o=wx.createAnimation({duration:0,timingFunction:"ease",delay:0});this.animation=o,e>-100&&this.data.isScrollToTop&&(o.translateY(e).step(),this.setData({animationData:o.export()}))}},showModal:function(){var t=this,a=wx.createAnimation({duration:500,timingFunction:"ease",delay:0});a.translateY(900).step(),this.setData({animationData:a.export(),showModalStatus:!0}),setTimeout((function(){a.translateY(0).step(),t.setData({animationData:a.export()})}),0);var i=wx.createAnimation({duration:500,timingFunction:"ease"});i.opacity(.5).step(),this.setData({animationBG:i.export()}),this.setData({noscroll:"noscroll"})},hideModal:function(){var t=this;this.triggerEvent("onMaskTap");var a=wx.createAnimation({duration:500,timingFunction:"ease",delay:0});a.translateY(500).step();var i=wx.createAnimation({duration:500,timingFunction:"ease"});i.opacity(0).step(),this.setData({animationData:a.export(),animationBG:i.export()}),setTimeout((function(){a.translateY(0).step(),t.setData({animationData:a.export(),showModalStatus:!1})}),200),this.setData({noscroll:""})}}})}();
},{isPage:false,isComponent:true,currentFile:'components/bottomModal/index.js'});require("components/bottomModal/index.js");