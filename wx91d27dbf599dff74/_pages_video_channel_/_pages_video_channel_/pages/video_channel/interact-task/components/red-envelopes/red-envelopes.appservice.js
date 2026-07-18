$gwx11_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_27 || [];
function gz$gwx11_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'true'])
Z([3,'bottom'])
Z([[7],[3,'exchangeCenterShow']])
Z(z[2])
Z([3,'onCloseExchangeCenter'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_27=true;
var x=['./pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_27_1()
var oXH=_mz(z,'popup',['noClose',0,'positionType',1,'show',1],[],e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,3,e,s,gg)){lYH.wxVkey=1
var aZH=_n('exchange-center')
_rz(z,aZH,'bindclose',4,e,s,gg)
_(lYH,aZH)
}
lYH.wxXCkey=1
lYH.wxXCkey=3
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'] = [$gwx11_XC_27, './pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'] = $gwx11_XC_27( './pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/red-envelopes/red-envelopes";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js";define("pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./../../../../../common/utils"),t=require("../../../../../bases/component.js"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("./../../../api/index")),n=require("../../../common/log");new t.JDComponent({properties:{},behaviors:[],data:{exchangeCenterShow:!1,explainVisible:!1,dataInfo:{noData:!1,exchangeDate:"",exchangeStatus:!1,videoCoin:"",hb:"",tips:""}},observers:{},created:function(){this.onClickExplain=(0,e.throttle)(this.onClickExplain,500),this.onClickExchangeOpen=(0,e.throttle)(this.onClickExchangeOpen,1200)},methods:{initComponent:function(){var e=this;o.default.getChannelQueryHb({}).then(function(t){var o=t.data,n=t.message,a=t.subCode,i=t.code;if(0===a&&0===i){var c=o.exchangeDate,s=o.videoCoin,x=o.hb,r=o.tips,g=o.exchangeStatus;e._logExpoTotalBubble(),g?e._logExpoExchangeButton(0):e._logExpoExchangeButton(1),e.setData({dataInfo:{noData:!1,exchangeDate:c,exchangeStatus:g,videoCoin:s,hb:(Number(x)||0).toFixed(2),tips:r}})}else e.setData({dataInfo:{noData:!0}}),e._setErrorShow(n||"啊哦，系统出了点小问题，请稍后再试~")}).catch(function(t){e.setData({dataInfo:{noData:!0}}),e._setErrorShow("网络出了点小问题，请检查配置后再来看看~")})},onClickExplain:function(){this._logClickRedDesc(),this.setData({explainVisible:!this.data.explainVisible})},onClickExchangeOpen:function(){this._logClickRedExchange(0),this.setData({exchangeCenterShow:!0})},onClickExchangeClose:function(){this._logClickRedExchange(1)},_setErrorShow:function(e){this.triggerEvent("callback",{type:"error",data:{message:e}})},_logClickRedDesc:function(){n.ZwReport.click({eid:"W_jdgwxcx_video_RedDesc",pageId:"W_jdgwxcx_VideoMission",eparam:{}})},_logClickRedExchange:function(e){n.ZwReport.click({eid:"W_jdgwxcx_video_RedExchange",pageId:"W_jdgwxcx_VideoMission",eparam:{tytag:e}})},_logExpoTotalBubble:function(){n.ZwReport.exposure({eid:"W_jdgwxcx_video_TotalBubbleExpo",pageId:"W_jdgwxcx_VideoMission",eparam:{}})},_logExpoExchangeButton:function(e){n.ZwReport.exposure({eid:"W_jdgwxcx_video_ExchangeButtonExpo",pageId:"W_jdgwxcx_VideoMission",eparam:{tytag:e}})},onCloseExchangeCenter:function(){this.setData({exchangeCenterShow:!1}),this.initComponent()}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js'});require("pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js");