$gwx19_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_1 || [];
function gz$gwx19_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-container fillform'])
Z([[2,'>'],[[6],[[7],[3,'audioName']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_1=true;
var x=['./modules/tts/pages/fillform/fillform.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_1_1()
var oH=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/fillform/fillform.wxml'] = [$gwx19_XC_1, './modules/tts/pages/fillform/fillform.wxml'];else __wxAppCode__['modules/tts/pages/fillform/fillform.wxml'] = $gwx19_XC_1( './modules/tts/pages/fillform/fillform.wxml' );
	;__wxRoute = "modules/tts/pages/fillform/fillform";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/fillform/fillform.js";define("modules/tts/pages/fillform/fillform.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(t){return t&&t.__esModule?t:{default:t}}var o={boy:1,man:3,girl:0,woman:2};Page({data:{focus:!0,audioName:"",taskId:"",btnText:"上传定制语音包",type:null,toneValue:""},onShow:function(){var t=getCurrentPages(),e=t[t.length-1].options,a=e.type,n=e.name,i=e.taskId,u=e.toneValue;this.enterByType(a,n,i,o[u])},enterByType:function(t,e,a,n){switch(t){case"add":this.setNavbar("完善信息"),this.setData({type:t,btnText:"上传定制语音包",taskId:a,toneValue:n}),wx.showToast({title:"语音已录制完毕",icon:"none"});break;case"edit":this.setNavbar("修改信息"),this.setData({type:t,taskId:a,audioName:e,btnText:"保存修改"});break;default:throw new Error("type不能为空!from = fucntion enterByType(type){...}")}},setNavbar:function(t){wx.setNavigationBarTitle({title:t})},changInputValue:function(t){var e=t.detail.value;this.setData({audioName:this.filterEmoji(e.trim())})},clearInputValue:function(){this.setData({audioName:""})},validateAudioName:function(){return 0!==this.data.audioName.length||(wx.showToast({title:"请输入语音包名称",icon:"none",image:"",duration:1500,mask:!1}),!1)},uploadAudioPackage:function(){var t=this;this.validateAudioName()&&this.checkName().then((function(e){e||("edit"===t.data.type?t.editName():"add"===t.data.type?t.uploadAudio():wx.showToast({title:"系统异常",icon:"none"}))}))},editName:function(){wx.showLoading({title:"修改中..."}),a.default.editName(this.data.taskId,this.data.audioName).then((function(t){if(wx.hideLoading(),0!==t.errCode)wx.showToast({title:"修改失败,请稍后重试",icon:"none"});else{var e=t.resData,a=e.stats,n=e.errMsg;a&&a.updated?(wx.showToast({title:"修改成功",mask:!1}),setTimeout((function(){wx.navigateBack({delta:1})}),1e3)):wx.showToast({title:n,icon:"none"})}})).catch((function(){wx.hideLoading(),wx.showToast({title:"系统错误，请重试!",icon:"none"})}))},uploadAudio:function(){wx.showLoading({title:"上传中..."}),a.default.addAudio(this.data.taskId,this.data.audioName,this.data.toneValue).then((function(t){wx.hideLoading();var e=t.resData.stats,a=t.resData;if(wx.getStorageSync("ttsRecording")&&wx.removeStorageSync("ttsRecording"),e&&e.updated)wx.showToast({title:"上传成功",mask:!1}),setTimeout((function(){wx.reLaunch({url:"/modules/tts/pages/ttslist/ttslist"})}),1e3);else if(a&&a.errMsg&&"collection.add:ok"===a.errMsg)wx.showToast({title:"上传成功",mask:!1}),setTimeout((function(){wx.reLaunch({url:"/modules/tts/pages/ttslist/ttslist"})}),1e3);else{var n=t.resData.payload.response.msg;wx.showToast({title:n,icon:"none"})}}))},checkName:function(){var n=this;return e(t.default.mark((function e(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.checkNickname(n.data.audioName).then((function(t){if(0===t.errCode)return"1"===t.resData&&(wx.showToast({title:"名称已使用，换一个吧",icon:"none"}),!0);wx.showToast({title:"请稍后重试！",icon:"none"})})).catch((function(){wx.hideLoading(),wx.showToast({title:"系统错误，请重试!",icon:"none"})}));case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),e)})))()},filterEmoji:function(t){return t.replace(/[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\\A9|\\AE]\u3030|\uA9|\uAE|\u3030/gi,"")},tmsAutoReport:!0,tmsReportEvents:[{name:"changInputValue",type:"bind:input"},{name:"clearInputValue",type:"bind:tap"},{name:"uploadAudioPackage",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/fillform/fillform.js'});require("modules/tts/pages/fillform/fillform.js");