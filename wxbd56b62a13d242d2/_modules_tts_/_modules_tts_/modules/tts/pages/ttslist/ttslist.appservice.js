$gwx19_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_6 || [];
function gz$gwx19_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchTouchMove'])
Z([3,'modal'])
Z([3,'删除语音包'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_6=true;
var x=['./modules/tts/pages/ttslist/ttslist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_6_1()
var oHB=_mz(z,'modal',['catchtouchmove',0,'id',1,'title',1],[],e,s,gg)
_(r,oHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/ttslist/ttslist.wxml'] = [$gwx19_XC_6, './modules/tts/pages/ttslist/ttslist.wxml'];else __wxAppCode__['modules/tts/pages/ttslist/ttslist.wxml'] = $gwx19_XC_6( './modules/tts/pages/ttslist/ttslist.wxml' );
	;__wxRoute = "modules/tts/pages/ttslist/ttslist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/ttslist/ttslist.js";define("modules/tts/pages/ttslist/ttslist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var a=i(require("../../logic/Controller"));function i(t){return t&&t.__esModule?t:{default:t}}var s="/modules/tts/pages/fillform/fillform",o="/modules/tts/pages/selecttone/selecttone";Page({data:{voiceLists:[],isShow:!1,maskShow:!0,id:"",isplay:!1,audioSrc:"",timbre:"",name:"",editId:"",btnLock:!0,timer:null,wecarId:""},onLoad:function(t){var e=this;this.setData({wecarId:t.wecarId}),this.modal=this.selectComponent("#modal"),this.audioCtx=wx.createInnerAudioContext(),this.audioCtx.obeyMuteSwitch=!1,this.audioCtx.onPlay((function(){e.data.isplay||e.audioCtx.stop()})),this.audioCtx.onEnded((function(){e.setData({isplay:!1})}))},onShow:function(){this.setData({btnLock:!0}),this.getLists()},getLists:function(){var t=this;wx.showLoading(),a.default.getLists().then((function(e){if(wx.hideLoading(),0!==e.errCode)wx.showToast({title:"加载失败",icon:"none"});else{if(0===e.resData.data.length)return void t.setData({voiceLists:[],isShow:!0});var a=[],i=[];e.resData.data.forEach((function(t){t.audioInfo.forEach((function(t){i.includes(t.taskid)||(a.push(t),i.push(t.taskid))}))})),0!==a.filter((function(t){return"-1"!==t.progress&&100!==t.progress})).length?t.startPolling():t.clearTimer(),t.setData({voiceLists:a}),0===a.length&&t.setData({isShow:!0})}})).catch((function(){wx.hideLoading(),wx.showToast({title:"请求失败",icon:"none"})}))},startPolling:function(){var t=this;this.data.timer=setInterval((function(){t.getAudioProgress()}),3e4)},clearTimer:function(){clearInterval(this.data.timer),this.setData({timer:null})},getAudioProgress:function(){var t=this;a.default.getLists().then((function(e){if(0===e.errCode){var a=[],i=[];e.resData.data.forEach((function(t){t.audioInfo.forEach((function(t){i.includes(t.taskid)||(a.push(t),i.push(t.taskid))}))})),0===a.filter((function(t){return"-1"!==t.progress&&100!==t.progress})).length&&t.clearTimer(),t.setData({voiceLists:a}),0===a.length&&t.setData({isShow:!0})}else t.clearTimer()})).catch((function(){t.clearTimer()}))},onReady:function(){},audioPlay:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.src;this.setData({id:a}),this.data.isplay||this.audioCtx.pause(),this.playAudio(i)},audioPause:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.src;this.setData({id:a,isplay:!1}),i===this.data.audioSrc?(this.audioCtx.pause(),this.setData({audioSrc:i})):(this.data.isplay||this.audioCtx.stop(),this.playAudio(i))},playAudio:function(t){this.audioCtx.src=t,this.audioCtx.play(),this.setData({audioSrc:t,isplay:!0})},clickEdit:function(t){var e=t.currentTarget.dataset,a=e.timbre,i=e.name,s=e.id;this.setData({maskShow:!1,timbre:a,name:i,editId:s})},handleEditMask:function(){this.setData({maskShow:!0})},clickDel:function(t){var e=this,a=t.currentTarget.dataset;this.modal=this.selectComponent("#modal"),this.modal.show({title:"",content:"",cancelText:"删除",cancelColor:"#333333",confirmText:"取消",confirmColor:"#4a89ff",success:function(t){t.confirm||e.deletetAudio(a.del_id),e.setData({maskShow:!0})}})},clickEditCustomName:function(t){if(this.data.btnLock){var e=this,a=t.currentTarget.dataset;wx.navigateTo({url:"".concat(s,"?type=edit&taskId=").concat(a.edit_id,"&name=").concat(a.edit_name)}),setTimeout((function(){e.setData({maskShow:!0})}),1500),this.setData({btnLock:!1})}},customVoicePackage:function(){this.data.voiceLists.length>=10?wx.showToast({title:"录制的语音包过多，\n请删除之前不用的语音包",icon:"none"}):this.data.btnLock&&(this.setData({btnLock:!1}),wx.navigateTo({url:"".concat(o,"?wecarId=").concat(this.data.wecarId)}))},catchTouchMove:function(){return!0},onUnload:function(){this.clearTimer(),this.audioCtx.stop(),this.audioCtx.offPlay(),this.audioCtx.offEnded(),this.setData({isplay:!1})},onHide:function(){this.clearTimer(),this.audioCtx.stop(),this.setData({isplay:!1})},deletetAudio:function(i){var s=this;return e(t.default.mark((function e(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,wx.showLoading({title:"删除中..."});case 2:return t.next=4,a.default.deleteAudio(i).then((function(t){if(wx.hideLoading(),0!==t.errCode)wx.showToast({title:"删除失败",icon:"none"});else{var e=t.resData.res.stats;e&&e.removed||e&&e.updated?(wx.showToast({title:"删除成功",mask:!1}),s.getLists()):wx.showToast({title:"删除失败",icon:"none"})}})).catch((function(){wx.hideLoading(),wx.showToast({title:"系统异常",icon:"none"})}));case 4:case"end":return t.stop()}}),e)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"audioPlay",type:"bind:tap"},{name:"audioPause",type:"bind:tap"},{name:"clickEdit",type:"bind:tap"},{name:"customVoicePackage",type:"bind:tap"},{name:"handleEditMask",type:"catch:tap"},{name:"clickDel",type:"bind:tap"},{name:"clickEditCustomName",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/ttslist/ttslist.js'});require("modules/tts/pages/ttslist/ttslist.js");