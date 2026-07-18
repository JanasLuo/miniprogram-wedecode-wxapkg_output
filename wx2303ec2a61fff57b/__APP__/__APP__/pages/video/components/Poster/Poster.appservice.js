$gwx_XC_188=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_188 || [];
function gz$gwx_XC_188_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_188_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_188_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_188_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onImgErr'])
Z([3,'onImgOK'])
Z([3,'painter'])
Z([[7],[3,'palette']])
Z([3,'750'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_188_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_188_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_188=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_188=true;
var x=['./pages/video/components/Poster/Poster.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_188_1()
var a63B=_mz(z,'painter',['bind:imgErr',0,'bind:imgOK',1,'class',1,'palette',2,'widthPixels',3],[],e,s,gg)
_(r,a63B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_188";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_188();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video/components/Poster/Poster.wxml'] = [$gwx_XC_188, './pages/video/components/Poster/Poster.wxml'];else __wxAppCode__['pages/video/components/Poster/Poster.wxml'] = $gwx_XC_188( './pages/video/components/Poster/Poster.wxml' );
	;__wxRoute = "pages/video/components/Poster/Poster";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video/components/Poster/Poster.js";define("pages/video/components/Poster/Poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=(e=require("./palette"))&&e.__esModule?e:{default:e},s=require("@/utils/common"),n=require("@/request/generic-server");Component({properties:{source:Object},data:{palette:{},posterImg:null,state:!1},methods:{open:function(){this.startGeneration()},startGeneration:function(){var e=this;return a(t().mark((function a(){var o,i,u,d,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.state){t.next=3;break}return e.openShareImageMenu(),t.abrupt("return");case 3:return wx.showLoading({title:"加载中"}),o=wx.getStorageSync("userInfo"),i=e.data.source,u="",d="",t.next=10,(0,n.reqAppletPosterQRCode)({page:"pages/video/video",sceneJson:JSON.stringify({id:i.teachingId,shareId:o.shareId})});case 10:0===(c=t.sent).code&&(u=(0,s.ossImageUrl)(c.data)),d=i.image.length>0?(0,s.ossImageUrl)(i.image[0]):(0,s.ossImageUrl)(i.videosUrl+"?x-oss-process=video/snapshot,t_1,f_jpg,m_fast,ar_auto"),e.setData({palette:(0,r.default)({sharerAvatar:(0,s.ossImageUrl)(o.headImg),sharerName:o.userName,videoCover:d,videoTitle:i.title+"  "+(i.description||""),authorAvatar:(0,s.ossImageUrl)(i.headImg),authorName:i.realName,qrcode:u})});case 14:case"end":return t.stop()}}),a)})))()},onImgOK:function(e){wx.hideLoading(),this.setData({posterImg:e.detail.path,state:!0}),this.openShareImageMenu()},onImgErr:function(){wx.hideLoading()},openShareImageMenu:function(){wx.showShareImageMenu({path:this.data.posterImg,success:function(){},fail:function(){}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video/components/Poster/Poster.js'});require("pages/video/components/Poster/Poster.js");