$gwx14_XC_107=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_107 || [];
function gz$gwx14_XC_107_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_107_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_107_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_107_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transfer-record-wrapper'])
Z([[7],[3,'recordInfoItem']])
Z([[7],[3,'showReGiftButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_107_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_107_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_107=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_107=true;
var x=['./pages/showsubs/order/components/transfer-record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_107_1()
var tSAB=_n('view')
_rz(z,tSAB,'class',0,e,s,gg)
var eTAB=_v()
_(tSAB,eTAB)
if(_oz(z,1,e,s,gg)){eTAB.wxVkey=1
}
var bUAB=_v()
_(tSAB,bUAB)
if(_oz(z,2,e,s,gg)){bUAB.wxVkey=1
}
eTAB.wxXCkey=1
bUAB.wxXCkey=1
_(r,tSAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_107";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_107();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/transfer-record/index.wxml'] = [$gwx14_XC_107, './pages/showsubs/order/components/transfer-record/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/transfer-record/index.wxml'] = $gwx14_XC_107( './pages/showsubs/order/components/transfer-record/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/transfer-record/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/transfer-record/index.js";define("pages/showsubs/order/components/transfer-record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){var t=e%864e5,n=t%36e5,o=n%6e4;return[Math.floor(e/864e5),Math.floor(t/36e5),Math.floor(n/6e4),Math.round(o/1e3)]}Object.defineProperty(exports,"__esModule",{value:!0}),exports.timeFormatArray=e;var t,n=require("../../../../../scripts/show/activity"),o=(t=n)&&t.__esModule?t:{default:t},r=require("../../../../../config/show/showConfig"),a=require("miniprogram-computed");getApp().MovieComponent({behaviors:[a],properties:{recordItemInfo:{type:Object,value:null,observer:function(e){var t=e.expireTime,n=void 0===t?0:t,o=e.sending;this.clearSendTimer(),n&&o&&this.sendCountDown(n)}},showReGiftButton:{type:Boolean,value:!1},orderDetailId:{type:Number,value:0,observer:function(e){this.setData({orderId:e})}},isCard:{type:Boolean,value:!1}},observers:{"recordItemInfo, sendCountDownTime":function(e){this.sendRecordInfo(e)}},data:{recordInfoItem:null,sendCountDownTime:"",sendTimer:null,orderId:null,loadFlag:!0},onUnload:function(){this.clearSendTimer()},onHide:function(){this.clearSendTimer()},methods:{sendRecordInfo:function(e){if(e){var t=e.send,n=e.sending,o={};if(n&&(o.transferIcon="https://obj.pipi.cn/festatic/common/image/bf212be47cf35fd4c4b907d33efd03c6.png"),t&&(o.transferIcon="https://obj.pipi.cn/festatic/common/image/0c700ae7fd3e6109fcace1f9d4170bad.png"),2===e.sendTicketType){var r=e.receiveUserMobile,a=e.receiveTime;t&&(o.mobileText="接收人："+r,o.sendRecordText=a+" 转赠成功"),n&&(this.data.sendCountDownTime?(o.mobileText="接收人："+r,o.sendRecordText=this.data.sendCountDownTime+"后转赠失效"):o.transferIcon=""),this.setData({recordInfoItem:o})}else if(3===e.sendTicketType){var i=e.sendUserMobile,s=e.receiveTime;o.mobileText="转赠人："+i,o.sendRecordText=s+" 接收成功",this.setData({recordInfoItem:o})}else this.setData({recordInfoItem:null})}},gotoGiveManagPage:function(){var e=(0,r.getH5Domain)()+"/app/myshow/#/give-manage?orderId="+this.data.orderId;o.default.jumpPageOrWeb(e)},sendCountDown:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.clearSendTimer(),this.data.sendTimer=setInterval((function(){var o=Date.parse(new Date),r=n-o;if(r<=0)t.data.sendCountDownTime&&t.data.loadFlag&&(t.setData({loadFlag:!1}),t.triggerEvent("refreshOrder")),t.clearSendTimer(),t.setData({sendCountDownTime:""}),t.setData({recordInfoItem:null});else{var a=e(r),i=["天","时","分","秒"],s="";a.forEach((function(e,t){s+=e+" "+i[t]+" "})),t.setData({sendCountDownTime:s})}}),1e3)},clearSendTimer:function(){clearInterval(this.data.sendTimer),this.data.sendTimer&&this.setData({sendTimer:null})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/transfer-record/index.js'});require("pages/showsubs/order/components/transfer-record/index.js");