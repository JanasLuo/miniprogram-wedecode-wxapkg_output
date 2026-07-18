$gwx_XC_94=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_94 || [];
function gz$gwx_XC_94_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_94_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_94_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_94_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onFail'])
Z([3,'onSuccess'])
Z([[7],[3,'palette']])
Z([3,'750'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_94_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_94_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_94=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_94=true;
var x=['./pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_94_1()
var b7Y=_mz(z,'painter',['bind:imgErr',0,'bind:imgOK',1,'palette',1,'widthPixels',2],[],e,s,gg)
_(r,b7Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_94";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_94();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.wxml'] = [$gwx_XC_94, './pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.wxml'];else __wxAppCode__['pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.wxml'] = $gwx_XC_94( './pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.wxml' );
	;__wxRoute = "pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.js";define("pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=(e=require("./palette.js"))&&e.__esModule?e:{default:e},s=require("@/utils/common"),o=require("@/request/generic-server");Component({properties:{coachDetails:Object},data:{palette:{},tempFilePath:""},methods:{generate:function(){var e=this;return t(a().mark((function t(){var n,i,c,h,l;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e.data.tempFilePath){a.next=13;break}return wx.showLoading({title:"加载中"}),n=wx.getStorageSync("userInfo"),i=e.data.coachDetails,c="",h="",a.next=9,(0,o.reqAppletPosterQRCode)({page:"pages/activity/groupPurchasing/coach/coach",isHyaline:!0,sceneJson:JSON.stringify({id:i.coachId,shareId:n.shareId})});case 9:0===(l=a.sent).code&&(h=(0,s.ossImageUrl)(l.data)),c=i.personalImages.length>0?(0,s.ossImageUrl)(i.personalImages[0]):(0,s.ossImageUrl)("/applet/default-img.png"),e.setData({palette:(0,r.default)({sharerAvatar:(0,s.ossImageUrl)(n.headImg),sharerName:n.userName,coachCover:c,teachTitle:i.teachTitle,coachName:i.coachName,qrcode:h})});case 13:e.showShareSheet();case 14:case"end":return a.stop()}}),t)})))()},showShareSheet:function(){wx.showShareImageMenu({path:this.data.tempFilePath,success:function(){},fail:function(){}})},onSuccess:function(e){wx.hideLoading(),this.setData({tempFilePath:e.detail.path}),this.showShareSheet()},onFail:function(){wx.hideLoading(),wx.showToast({title:"海报生成失败",icon:"none"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.js'});require("pages/activity/groupPurchasing/coach/components/CoachPoster/CoachPoster.js");