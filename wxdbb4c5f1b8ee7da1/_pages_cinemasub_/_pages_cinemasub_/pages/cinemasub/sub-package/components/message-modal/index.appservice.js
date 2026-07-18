$gwx28_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_17 || [];
function gz$gwx28_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
Z([[7],[3,'showAssist']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_17=true;
var x=['./pages/cinemasub/sub-package/components/message-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_17_1()
var cRQ=_v()
_(r,cRQ)
if(_oz(z,0,e,s,gg)){cRQ.wxVkey=1
var hSQ=_v()
_(cRQ,hSQ)
if(_oz(z,1,e,s,gg)){hSQ.wxVkey=1
}
hSQ.wxXCkey=1
}
cRQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/sub-package/components/message-modal/index.wxml'] = [$gwx28_XC_17, './pages/cinemasub/sub-package/components/message-modal/index.wxml'];else __wxAppCode__['pages/cinemasub/sub-package/components/message-modal/index.wxml'] = $gwx28_XC_17( './pages/cinemasub/sub-package/components/message-modal/index.wxml' );
	;__wxRoute = "pages/cinemasub/sub-package/components/message-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/sub-package/components/message-modal/index.js";define("pages/cinemasub/sub-package/components/message-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({val_cid:"c_mini_cinema_schedule",properties:{cinemaId:{type:Number,value:0}},data:{showModal:!1,showAssist:!1,assistText:"辅助操作",mainText:"我知道了",title:"温馨提示",content:"观众须测量体温，并扫影院场所码或数字哨兵，查验72小时内核酸检测阴性证明后方可入场，不得以24小时内核酸采样证明入场，不得以现场抗原检测代替有效核酸阴性证明。未戴口罩和体温≥37.3°C以上者不得进入。",mainUrl:"",assistUrl:""},lifetimes:{attached:function(){var t=this;wx.getNetworkType({success:function(e){"none"!=e.networkType?t.fetchMessageData():(t.toast("网络异常，请检查网络"),t.onHide())},fail:function(){t.toast("网络异常，请检查网络"),t.onHide()}})}},methods:{fetchMessageData:function(){var e=this,a=this.properties.cinemaId;return t.request().get("/avitrade/gateway/tag/popus/cinemapoint.json").host("api").query({channelId:t.channelId,ci:t.$location.city?t.$location.city.id:1,cinemaId:a,uuid:t.$uuid||null}).header({"content-type":"application/json","x-ta":1}).token().ta().end().then((function(t){var a=t.body.data;if(t.body.success&&a)if(a.content){var s=a.title,i=a.content,n=a.buttonList;if(n&&1===n.length)e.setData({title:s,content:i,mainText:n&&n[0].content,mainUrl:n&&n[0].url,showAssist:!1,showModal:!0});else if(n&&Array.isArray(n)){var o=n.filter((function(t){return"2"===String(t&&t.type)})),c=n.filter((function(t){return"1"===String(t&&t.type)}));e.setData({title:s,content:i,mainText:c&&c[0].content,mainUrl:c&&c[0].url,assistText:o&&o[0].content,assistUrl:o&&o[0].url,showAssist:!0,showModal:!0})}else e.setData({showModal:!1})}else e.setData({showModal:!1})})).catch((function(t){e.reportError(t)}))},handleClose:function(){this.setData({showModal:!1})},handleAssist:function(){var e=this.data,a=e.assistText,s=e.assistUrl;try{this.stats("b_movie_ni4j80s9_mc",{custom:{click_type:"subsidiary",click_keyword:a}})}catch(e){}this.setData({showModal:!1}),s&&t.goto(s)},handleMain:function(){var e=this.data,a=e.mainText,s=e.mainUrl;try{this.stats("b_movie_ni4j80s9_mc",{custom:{click_type:"main",click_keyword:a}})}catch(e){}this.setData({showModal:!1}),s&&t.goto(s)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/sub-package/components/message-modal/index.js'});require("pages/cinemasub/sub-package/components/message-modal/index.js");