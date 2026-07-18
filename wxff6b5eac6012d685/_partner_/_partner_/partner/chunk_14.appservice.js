$gwx7_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_6 || [];
function gz$gwx7_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'<'],[[6],[[7],[3,'images']],[3,'length']],[1,9]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_6=true;
var x=['./partner/pages/tennisGuideITAdd/tennisITGuideAdd.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_6_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
}
oND.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['partner/pages/tennisGuideITAdd/tennisITGuideAdd.wxml'] = [$gwx7_XC_6, './partner/pages/tennisGuideITAdd/tennisITGuideAdd.wxml'];else __wxAppCode__['partner/pages/tennisGuideITAdd/tennisITGuideAdd.wxml'] = $gwx7_XC_6( './partner/pages/tennisGuideITAdd/tennisITGuideAdd.wxml' );
	;__wxRoute = "partner/pages/tennisGuideITAdd/tennisITGuideAdd";__wxRouteBegin = true;__wxAppCurrentFile__="partner/pages/tennisGuideITAdd/tennisITGuideAdd.js";define("partner/pages/tennisGuideITAdd/tennisITGuideAdd.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../utils/util"),e=require("../../../utils/fdUtil");Page({data:{localImgList:[],type:2,name:"",images:[],info:"",userId:getApp().globalData.openid,address:"",latitude:39.9369,longitude:116.304,publishFlag:""},saveCaogaoAction:function(){this.data.publishFlag="N",this.upTopServer("N")},pushBtnAction:function(){0!=this.data.images.length?0!=this.data.name.length?0!=this.data.info.length?0!=this.data.address.length?(this.data.publishFlag="Y",this.upTopServer("Y")):e.showSucAction("请选择相关地点"):e.showSucAction("请输入您的攻略正文"):e.showSucAction("请输入攻略标题"):e.showSucAction("请添加攻略图片")},upTopServer:function(t){console.log("upTopServer---\x3e",this.data.userId);var i={type:this.data.type,name:this.data.name,images:this.data.images.join(","),info:this.data.info,userId:this.data.userId,address:this.data.address,latitude:this.data.latitude,longitude:this.data.longitude,publishFlag:this.data.publishFlag};this.data.id&&(i.id=this.data.id),console.log("打印一下参数：",i),a.post(getApp().globalData.url+"tp-base/api/tour-strategy/add",i,(function(a){if(console.log("westson---\x3e提交攻略接口调用",a.data),200==a.data.code){if("Y"==t){e.showSucAction("发布成功");var i=getCurrentPages(),o=i[i.length-2];o.data.dataList=[],o.data.searchName="",o.data.current=1,o.data.hasMoreData=!0,o.getDataList()}else e.showSucAction("保存成功");setTimeout((function(){wx.navigateBack()}),1e3)}else e.showFaileAction("提交失败，请稍后再试")}))},inputTitle:function(t){console.log(t.detail.value),this.data.name=t.detail.value},chooseinmap:function(t){var a=this;wx.chooseLocation({latitude:a.data.latitude2,longitude:a.data.longitude2,success:function(t){var e=t.address,i=parseFloat(t.latitude).toFixed(5),o=parseFloat(t.longitude).toFixed(5);a.setData({address:e,latitude:i,longitude:o})}})},inputReasonInfo:function(t){this.setData({info:t.detail.value})},clearDescImg:function(t){var a=t.currentTarget.dataset.index;this.data.images.splice(a,1);this.setData({images:this.data.images})},uploadImg:function(){var t=this,a=9-this.data.images.length;wx.chooseMedia({count:a,mediaType:["image"],sourceType:["album","camera"],success:function(a){console.log("chooseMedia-------\x3e",a),wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),t.data.localImgList=a.tempFiles,t.uploadFiles()}})},uploadFiles:function(){var a=this;0!=this.data.localImgList.length&&wx.uploadFile({url:getApp().globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tourstrategy",filePath:a.data.localImgList[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){var e=JSON.parse(t.data);if(200===e.code){var i=e.data.link;a.data.images.push(i),a.setData({images:a.data.images}),a.data.localImgList.length>0&&(a.data.localImgList.splice(0,1),a.uploadFiles())}else wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})},fail:function(t){wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})}})},getUserlocation:function(){var t=this;wx.getSetting({success:function(a){null==a.authSetting.userLocation||null==a.authSetting.userLocation||0==a.authSetting.userLocation?wx.authorize({scope:"scope.userLocation",success:function(){wx.getLocation({type:"wgs84",complete:function(a){t.setData({latitude:a.latitude,longitude:a.longitude})}})},fail:function(){}}):wx.getLocation({type:"wgs84",complete:function(a){t.setData({latitude:a.latitude,longitude:a.longitude})}})}})},onLoad:function(t){console.log("getApp().globalData.openid---\x3e",getApp().globalData.openid),this.getUserlocation(),this.setData({statusBarHeight:getApp().globalData.statusBarHeight});var a=this;this.getOpenerEventChannel().on("acceptDataAction",(function(t){console.log("===========>草稿状态进来",t);var e=[];t.info.images&&(e=t.info.images.split(",")),a.setData({id:t.info.id,type:2,userId:t.info.userId,name:t.info.name,images:e,info:t.info.info,address:t.info.address,latitude:t.info.latitude,longitude:t.info.longitude})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'partner/pages/tennisGuideITAdd/tennisITGuideAdd.js'});require("partner/pages/tennisGuideITAdd/tennisITGuideAdd.js");