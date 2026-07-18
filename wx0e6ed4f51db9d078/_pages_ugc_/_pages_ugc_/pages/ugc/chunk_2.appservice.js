$gwx46_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_2 || [];
function gz$gwx46_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share_img_wrap'])
Z([[2,'>'],[[7],[3,'swiper_current']],[1,0]])
Z([[2,'<'],[[7],[3,'swiper_current']],[[2,'-'],[[6],[[7],[3,'shareImages']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_2=true;
var x=['./pages/ugc/lvpai/shareImage/shareImage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_2_1()
var x5=_n('view')
_rz(z,x5,'class',0,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,1,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ugc/lvpai/shareImage/shareImage.wxml'] = [$gwx46_XC_2, './pages/ugc/lvpai/shareImage/shareImage.wxml'];else __wxAppCode__['pages/ugc/lvpai/shareImage/shareImage.wxml'] = $gwx46_XC_2( './pages/ugc/lvpai/shareImage/shareImage.wxml' );
	;__wxRoute = "pages/ugc/lvpai/shareImage/shareImage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ugc/lvpai/shareImage/shareImage.js";define("pages/ugc/lvpai/shareImage/shareImage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../cwx/cwx.js"),s=e(require("../../common/common.js")),i=require("../service/lvpaiRequest.js");t.cwx.config.init();getApp();(0,t.CPage)({checkPerformance:!0,pageId:"10650066183",data:{shareImages:[],buttons:[{icon:"https://pages.c-ctrip.com/livestream/userpage/weixin_icon.png",type:"WeixinFriend",name:"微信好友"},{icon:"https://pages.c-ctrip.com/livestream/userpage/download_icon.png",type:"save",name:"保存到本地"}],swiper_current:0},businessId:"",clientAuth:"",imageType:"tripshoot_multi",sourceType:"",options:{},doShare:function(e){if(wx.j("t0j"),"save"==e.currentTarget.dataset.type){this.doTrack("c_gs_tripshoot_detail_poster_share_save");var t=this.data.shareImages[this.data.swiper_current];if(!t)return void wx.showToast({title:"下载图片失败",icon:"none",mask:!0});wx.downloadFile({url:t.imageUrl,success:function(e){wx.j("YAb"),wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,fail:function(e){wx.j("86k"),"saveImageToPhotosAlbum:fail auth deny"===e.errMsg||"saveImageToPhotosAlbum:fail:auth denied"===e.errMsg?wx.showToast({title:"需要授权后才可以保存到本地，请重试。",icon:"none",mask:!0}):wx.showToast({title:"保存失败，请重试",icon:"none",mask:!0})},success:function(){wx.j("mer"),wx.showToast({title:"保存成功",icon:"none",mask:!0})}})},fail:function(e){wx.j("TxX"),wx.showToast({title:"下载图片失败",icon:"none",mask:!0})}})}},doTrack:function(e){wx.j("4wU"),this.ubtTrace(e,{articleId:this.businessId,shareType:"talentShareImage"===this.imageType?2:1}),console.log(e,JSON.stringify({articleId:this.businessId,shareType:"talentShareImage"===this.imageType?2:1}))},changeSwiper:function(e){wx.j("eDh");var t=e.currentTarget.dataset.val;t>0?this.doTrack("c_gs_tripshoot_detail_poster_rightswitch"):this.doTrack("c_gs_tripshoot_detail_poster_leftswitch"),this.setData({swiper_current:this.data.swiper_current+t})},shareClick:function(){wx.j("xQs"),this.doTrack("c_gs_tripshoot_detail_poster_share_weixin")},handleSwiperChange:function(e){wx.j("7QZ");var t=this.data.swiper_current,s=e.detail.current;s-t>0?this.ubtTrace("c_gs_tripshoot_detail_poster_rightswitch"):this.ubtTrace("c_gs_tripshoot_detail_poster_leftswitch"),this.setData({swiper_current:s})},requestGetShareImage:function(){wx.j("JsT");var e=this,t={businessId:this.businessId,imageType:this.imageType,sourceType:this.sourceType,clientAuth:this.clientAuth};(0,i.requestGetShareImage)(t,(function(t){if(wx.j("h18"),wx.hideLoading(),s.default.checkResponseAck(t)){var i=t.data;i.shareImages&&i.shareImages.length>0?e.setData({shareImages:t.data.shareImages,pageType:"normal"}):e.setData({shareImages:t.data.shareImages,pageType:"empty"})}}))},onLoad:function(e){this.options=e,this.businessId=e.businessId||"",this.sourceType=e.sourceType||"",this.clientAuth=e.clientAuth||"",this.imageType=e.imageType||"",wx.showLoading(),this.requestGetShareImage()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){debugger;var e=this.data.shareImages[this.data.swiper_current],t="talentShareImage"===this.imageType?'/cwx/component/cwebview/cwebview?data={"url":"https%3A%2F%2Fm.uat.qa.nt.ctripcorp.com%2Fwebapp%2Fyou%2Ftripshoot%2Fpaipai%2FredRankPage%2FredRankPage%3Fseo%3D0%26isHideHeader%3Dtrue%26isHideNavBar%3DYES%26navBarStyle%3Dwhite%26rankType%3D2%26isShare%3Dyes","needLogin":true}':"/pages/you/lvpai/detail/detail?shareFlag=1&articleId="+this.businessId;return{title:this.options.title&&"undefined"!==this.options.title?decodeURIComponent(this.options.title):"分享画报",path:t,imageUrl:this.options.shareImg&&"undefined"!==this.options.shareImg?decodeURIComponent(this.options.shareImg):e.imageUrl}}});
},{isPage:true,isComponent:true,currentFile:'pages/ugc/lvpai/shareImage/shareImage.js'});require("pages/ugc/lvpai/shareImage/shareImage.js");