$gwx14_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_43 || [];
function gz$gwx14_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasIdent']])
Z([[6],[[7],[3,'indentInfo']],[3,'facialImageUrl']])
Z([[7],[3,'faceConfirmVis']])
Z([[7],[3,'facialImageVis']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_43=true;
var x=['./pages/showsubs/ecard/face-confirm.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_43_1()
var cNN=e_[x[0]].j
var hON=_v()
_(r,hON)
if(_oz(z,0,e,s,gg)){hON.wxVkey=1
var oRN=_v()
_(hON,oRN)
if(_oz(z,1,e,s,gg)){oRN.wxVkey=1
}
oRN.wxXCkey=1
}
var oPN=_v()
_(r,oPN)
if(_oz(z,2,e,s,gg)){oPN.wxVkey=1
}
var cQN=_v()
_(r,cQN)
if(_oz(z,3,e,s,gg)){cQN.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
hON.wxXCkey=1
oPN.wxXCkey=1
cQN.wxXCkey=1
cNN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/ecard/face-confirm.wxml'] = [$gwx14_XC_43, './pages/showsubs/ecard/face-confirm.wxml'];else __wxAppCode__['pages/showsubs/ecard/face-confirm.wxml'] = $gwx14_XC_43( './pages/showsubs/ecard/face-confirm.wxml' );
	;__wxRoute = "pages/showsubs/ecard/face-confirm";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/ecard/face-confirm.js";define("pages/showsubs/ecard/face-confirm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../mp_ecard_sdk/main"),t=getApp(),o={live:"/myshow/ajax/tx/realName/faceCheck/getEidToken",order:"/myshow/ajax/tx/realName/faceVerify/getEidToken",pass:"/myshow/ajax/tx/realName/faceCheck/getEidToken/employee"},a={live:"/myshow/ajax/tx/realName/faceCheck/getEidResult",pass:"/myshow/ajax/tx/realName/faceCheck/getEidResult/employee"};t.MoviePage({data:{checkType:null,id:"",hasIdent:!1,indentInfo:{},faceConfirmVis:!1,name:"",idNumber:"",showId:"",submitCheck:!1,edToken:"",faceImg:"https://p0.pipi.cn/rock/prod/common/image/141ca03553e487bec30b7bd650d7d5e2.png?imageMogr2/thumbnail/2500x2500%3E",groupId:null,facialImageVis:!1},onLoad:function(e){wx.setScreenBrightness({value:1});var t=e.id,o=e.name,a=e.idNumber,n=e.type,i=e.groupId;o=decodeURIComponent(o);var s=this.maskIdNumber(a,3,13);this.setData({showId:s,name:o,id:t,idNumber:a,checkType:n,groupId:i}),this.getEdToken()},onShow:function(e){},onUnload:function(e){wx.offAppShow(this.callback)},getInfo:function(){var e=this;wx.showToast({icon:"loading",title:"加载中..."});var o=this.data,a=o.name,n=o.idNumber;t.request().get("/myshow/ajax/tx/realName/faceCheck/getEidResultByUser").host("showApi").query({token:t.$user.token,sellChannel:7,idCardNum:n,name:a}).end().then((function(e){return e.body})).then((function(t){var o=t.data,a=t.code,n=t.msg;200===a&&o?(wx.hideToast(),o.qrCode=encodeURIComponent(o.qrCode),e.setData({indentInfo:o,hasIdent:!0})):wx.showToast({icon:"none",title:n})})).catch((function(e){}))},changeConfirmVis:function(){var e=this.data.faceConfirmVis;this.setData({faceConfirmVis:!e})},changeFacialImageVis:function(){var e=this.data.facialImageVis;this.setData({facialImageVis:!e})},logout:function(){var e=this.data.id;t.request().post("/myshow/ajax/tx/realName/deleteFaceCheckResult").host("showApi").query({token:t.$user.token,sellChannel:7,id:e}).end().then((function(e){return e.body})).then((function(e){var o=e.data,a=e.code;e.msg,200===a&&o&&(wx.showToast({icon:"none",title:"注销成功"}),setTimeout((function(){t.goto(-1)}),1e3))})).catch((function(e){}))},getEdToken:function(){var e=this,a=o[this.data.checkType];t.request().get(a).host("showApi").query({sellChannel:7,idCardNum:this.data.idNumber,name:this.data.name,employeeCardGroupId:this.data.groupId}).end().then((function(e){return e.body})).then((function(o){var a=o.data,n=o.code,i=o.msg;if(200===n&&a){if(a){var s=a.eidToken;t.set("edToken",s),e.setData({edToken:a.eidToken}),e.faceConfirm(a.eidToken)}}else wx.showToast({title:i,icon:"none"}),setTimeout((function(){t.goto(-1)}),1e3)})).catch((function(e){}))},callback:function(e){var o=this;if(wx.showToast({icon:"loading",title:"加载中..."}),1038===e.scene&&e.referrerInfo&&e.referrerInfo.extraData&&e.referrerInfo.extraData.verifyDone){var n=this.data.checkType;if("live"!==n&&"pass"!==n||t.request().get(a[n]).host("showApi").query({sellChannel:7,eidToken:o.data.edToken}).end().then((function(e){return e.body})).then((function(e){var a=e.code,i=e.data,s=e.msg;if(200===a&&0==i.liveStatus){if("live"===n&&(i.qrCode=encodeURIComponent(i.qrCode),wx.hideToast(),o.setData({indentInfo:i,hasIdent:!0})),"pass"===n){var r="/pages/showsubs/general-info/pass-guide?groupId="+o.data.groupId+"&idNumber="+o.data.idNumber+"&name="+o.data.name;wx.redirectTo({url:r})}}else wx.showToast({title:s||"验证失败",icon:"none"}),setTimeout((function(){t.goto(-1)}),1e3)})).catch((function(e){wx.showToast({title:"验证失败",icon:"none"}),setTimeout((function(){t.goto(-1)}),1e3)})),"order"===n){var i="/pages/showsubs/user/search-order?eidToken="+o.data.edToken;wx.redirectTo({url:i})}}else this.data.indentInfo.qrCode||t.goto(-1)},faceConfirm:function(t){wx.offAppShow(this.callback),wx.onAppShow(this.callback),(0,e.startEid)({data:{token:t},verifyDoneCallback:function(e){var t=e.token,o=e.verifyDone;console.log("收到核身完成的res:",e),console.log("核身的token是:",t),console.log("是否完成核身:",o)}})},saveImg:function(){wx.downloadFile({url:"https://iwx.maoyan.com/qr?qType=H&text="+this.data.indentInfo.qrCode,success:function(e){200===e.statusCode?wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:function(){wx.showToast({title:"已保存到本地相册",icon:"success",duration:2e3})},fail:function(e){console.error("保存失败",e),wx.showToast({title:"保存失败",icon:"none",duration:2e3})}}):(console.error("下载失败",e),wx.showToast({title:"下载失败",icon:"none",duration:2e3}))},fail:function(e){console.error("下载失败",e),wx.showToast({title:"下载失败",icon:"none",duration:2e3})}})},noteCheck:function(){var e=this.data.submitCheck;this.setData({submitCheck:!e})},maskIdNumber:function(e,t,o){var a=t+o,n="*".repeat(o);return e.substring(0,t)+n+e.substring(a)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/ecard/face-confirm.js'});require("pages/showsubs/ecard/face-confirm.js");