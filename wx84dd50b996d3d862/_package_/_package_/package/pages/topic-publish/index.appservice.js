$gwx5_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_32 || [];
function gz$gwx5_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'transparent'])
Z(z[0])
Z([3,'发布新鲜事'])
Z([3,'chooseTopic'])
Z([3,'topic__select__box'])
Z([[2,'!'],[[7],[3,'selectedTopic']]])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_32=true;
var x=['./package/pages/topic-publish/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_32_1()
var fMG=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,fMG)
var cNG=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,6,e,s,gg)){hOG.wxVkey=1
}
hOG.wxXCkey=1
_(r,cNG)
var oPG=_mz(z,'app-user-login',['bind:success',7,'id',1],[],e,s,gg)
_(r,oPG)
var cQG=_n('app-privacy-setting')
_rz(z,cQG,'id',9,e,s,gg)
_(r,cQG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-publish/index.wxml'] = [$gwx5_XC_32, './package/pages/topic-publish/index.wxml'];else __wxAppCode__['package/pages/topic-publish/index.wxml'] = $gwx5_XC_32( './package/pages/topic-publish/index.wxml' );
	;__wxRoute = "package/pages/topic-publish/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic-publish/index.js";define("package/pages/topic-publish/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../../requests/request")),a=r(require("../../../service/user"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{content:"",contentQuantity:0,cityInfo:{name:"添加地点",lon:"",lat:""},revealImages:[],selectedTopic:null},onLoad:function(e){},onReady:function(){},onShow:function(){var e=this.data.selectLocation;e&&e.name&&this.setData({cityInfo:e})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},inputContent:function(e){var t=e.detail,n=t.cursor,a=t.value;this.data.content=a,this.setData({contentQuantity:n})},uploadImages:function(n){var a=this;return t(e().mark((function t(){var r,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.showLoading({title:"上传中…"}),r=a.data.revealImages,i=r.map((function(e){return n&&n.imgUrl?e:a.uploadImg(e.tempUrl)})),Promise.all(i).then((function(e){a.setData({revealImages:e.filter((function(e){return e}))},(function(){wx.hideLoading({fail:function(e){}})})),a.data.revealImages=e.filter((function(e){return e}))}));case 4:case"end":return e.stop()}}),t)})))()},uploadImg:function(a){return t(e().mark((function t(){var r,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.uploadImage({data:{img:a}});case 3:if(0!==(r=e.sent).returncode||!r.result.length){e.next=10;break}return i=r.result[0],o={tempUrl:a,imgUrl:i.url,imgWidth:i.width,imgHeight:i.height},e.abrupt("return",o);case 10:throw r;case 11:e.next=18;break;case 13:return e.prev=13,e.t0=e.catch(0),console.log(e.t0),wx.showToast({title:e.t0.message,duration:1e3,icon:"none"}),e.abrupt("return",!1);case 18:case"end":return e.stop()}}),t,null,[[0,13]])})))()},chooseImg:function(e){var t=e.currentTarget.dataset.url,n=this.data.revealImages;wx.previewImage({current:t,urls:n.map((function(e){return e.tempUrl}))})},clickDelImg:function(e){var t=e.currentTarget.dataset.index,n=this.data.revealImages;n.splice(t,1),this.setData({revealImages:n})},chooseTopic:function(e){a.default.getUser()?wx.navigateTo({url:"/package/pages/select-topic/index"}):a.default.appLogin({statArgv:{source:0}})},chooseCity:function(e){a.default.getUser()?wx.navigateTo({url:"/package/pages/select-area/index"}):a.default.appLogin({statArgv:{source:0}})},clickPublish:function(r){var i=this;return t(e().mark((function t(){var r,o,s,u,c,l,g,d,f,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=a.default.getUser()){e.next=4;break}return a.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 4:if(o=i.data,s=o.content,u=o.revealImages,c=o.cityInfo,l=o.selectedTopic,e.prev=5,!((g=u.map((function(e){return{imgUrl:e.imgUrl,imgWidth:e.imgWidth,imgHeight:e.imgHeight}}))).length<1)){e.next=10;break}return wx.showToast({title:"请选择新鲜事图片",icon:"none"}),e.abrupt("return");case 10:return d={text:s,imgs:g},d=JSON.stringify(d),f={uc_ticket:r.session,_appid:"minipro",lon:c.lon,lat:c.lat,device:"",seriesId:"",topicId:l?l.id:"",type:"1",content:d},console.log(f),e.next=16,n.default.publishNewThing({data:f});case 16:if(p=e.sent,console.log(p),0==p.returncode){e.next=20;break}throw p;case 20:wx.showToast({title:"发布成功",duration:1e3}),setTimeout((function(){wx.navigateBack({delta:1})}),1e3),e.next=28;break;case 24:e.prev=24,e.t0=e.catch(5),wx.showToast({title:e.t0.message,icon:"none",duration:2e3}),console.log(e.t0);case 28:case"end":return e.stop()}}),t,null,[[5,24]])})))()},clickTopicDel:function(e){this.setData({selectedTopic:null})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic-publish/index.js'});require("package/pages/topic-publish/index.js");