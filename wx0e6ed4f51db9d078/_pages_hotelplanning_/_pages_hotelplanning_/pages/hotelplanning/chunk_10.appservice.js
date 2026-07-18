$gwx21_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_2 || [];
function gz$gwx21_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCustomNav']])
Z([1,true])
Z([3,'#fff'])
Z([3,'backTo'])
Z([3,'#000'])
Z([3,'mp-navigation'])
Z([3,'吐槽建议'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_2=true;
var x=['./pages/hotelplanning/feedback/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_2_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'mp-navigation-bar',['back',1,'background',1,'bindback',2,'color',3,'id',4,'title',5],[],e,s,gg)
_(hCE,oDE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/feedback/index.wxml'] = [$gwx21_XC_2, './pages/hotelplanning/feedback/index.wxml'];else __wxAppCode__['pages/hotelplanning/feedback/index.wxml'] = $gwx21_XC_2( './pages/hotelplanning/feedback/index.wxml' );
	;__wxRoute = "pages/hotelplanning/feedback/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/feedback/index.js";define("pages/hotelplanning/feedback/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../cwx/cwx.js"),r=e(require("../common/apis/restapi")),n=e(require("../common/commonfunc")),u=e(require("../common/trace/smztrace"));(0,o.CPage)({pageId:"10650106078",data:{showCustomNav:n.default.showCustomNav(),hotelId:"",feedBackValue:"",roomId:"",lockSubmitBtn:!1},onLoad:function(e){this.setData({hotelId:~~e.hotelId})},handleFeedbackInput:function(e){var t;wx.j("8VZ");var a=(null==e||null===(t=e.detail)||void 0===t?void 0:t.value)||"";a=a.trim();var o=this.data,r=o.feedBackValue,n=o.hotelId;!r&&a&&u.default.feedbackSubmitShow(this,{page:"10650106078",masterhotelid:n}),this.setData({feedBackValue:a})},handleRoomIdInput:function(e){var t;wx.j("zMN"),this.setData({roomId:(null==e||null===(t=e.detail)||void 0===t?void 0:t.value)||""})},handleSubmit:function(){var e=this;return a(t().mark((function a(){var n,i,c,l,d,s,m,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("h0y"),i=(n=e).data,c=i.feedBackValue,l=i.roomId,d=i.hotelId,c){t.next=6;break}return o.cwx.showToast({title:"请输入吐槽和建议",icon:"none",duration:2e3}),t.abrupt("return");case 6:return u.default.feedbackSubmitClick(e,{page:"10650106078",masterhotelid:d,context:c}),n.lockSubmit(!0),t.next=10,r.default.createHotelSuggestion({masterHotelId:d,roomId:l,remark:c});case 10:s=t.sent,m=s&&0===s.retCode,h=s&&s.hitValue||(m?"提交成功":"提交失败"),o.cwx.showToast({title:h,icon:"none",duration:2e3}),m?setTimeout((function(){wx.j("TmO"),n.lockSubmit(!1),n.backTo()}),2e3):n.lockSubmit(!1);case 15:case"end":return t.stop()}}),a)})))()},backTo:function(){wx.j("33A"),o.cwx.navigateBack()},lockSubmit:function(e){wx.j("1J7"),this.setData({lockSubmitBtn:e})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/feedback/index.js'});require("pages/hotelplanning/feedback/index.js");