$gwx9_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_3 || [];
function gz$gwx9_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'golbalClassName']],[3,' grayscaleEle']])
Z([[6],[[7],[3,'coupons']],[3,'length']])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'preferentialMargin']],[3,'min']],[1,0]],[[2,'>'],[[6],[[7],[3,'preferentialMargin']],[3,'max']],[1,0]]],[[2,'!=='],[[6],[[7],[3,'preferentialMargin']],[3,'newsPrice']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_3=true;
var x=['./car-package/components/app-inquiry-car-popup/inquiry-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_3_1()
var lCB=_n('view')
_rz(z,lCB,'class',0,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,1,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,2,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(r,lCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/components/app-inquiry-car-popup/inquiry-result/index.wxml'] = [$gwx9_XC_3, './car-package/components/app-inquiry-car-popup/inquiry-result/index.wxml'];else __wxAppCode__['car-package/components/app-inquiry-car-popup/inquiry-result/index.wxml'] = $gwx9_XC_3( './car-package/components/app-inquiry-car-popup/inquiry-result/index.wxml' );
	;__wxRoute = "car-package/components/app-inquiry-car-popup/inquiry-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/components/app-inquiry-car-popup/inquiry-result/index.js";define("car-package/components/app-inquiry-car-popup/inquiry-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../requests/request.js")),a=(s(require("../../../../config.js")),s(require("../../../../utils/util.js"))),n=s(require("../../../../service/user.js")),i=s(require("../../../../service/location.js"));function s(e){return e&&e.__esModule?e:{default:e}}var o,c="";Component({options:{addGlobalClass:!0},properties:{closeOnClickOverlay:{type:Boolean,value:!1},safeArea:{type:Boolean,value:!0},zIndex:{type:Number,value:2e3},scrollPage:{type:Boolean,value:!1},specid:{type:Number},phone:{type:String},keyExt1:{type:Object,value:{}},userName:{type:String,value:""},coupons:{type:Array,value:[]},preferentialMargin:{type:Object,value:{}},golbalClassName:{type:String,value:""}},data:{renderShow:!1,contentShow:!1,tabbarHeight:0,linkid:"",seriesid:0},methods:{showClick:function(e){var t=this;if(this.onLoadFunction(e),c&&clearTimeout(c),c=setTimeout((function(){clearTimeout(c),t.setData({renderShow:!0},(function(){var e=setTimeout((function(){t.setData({contentShow:!0}),clearTimeout(e)}),100)}))}),300),this.data.scrollPage){var r=getCurrentPages();r[r.length-1].setData({pageDisableScrollY:!0})}},hideClick:function(e){var t=this;if(e&&e.currentTarget.dataset){var r=e.currentTarget.dataset.name;if(this.data.closeOnClickOverlay&&r&&"pallet"===r)return void console.log("页面禁止点击蒙层关闭")}if(this.setData({contentShow:!1},(function(){var e=setTimeout((function(){t.setData({renderShow:!1}),clearTimeout(e)}),200)})),this.data.scrollPage){var a=getCurrentPages();a[a.length-1].setData({pageDisableScrollY:!1})}},onLoadFunction:(o=t(e().mark((function t(r){var a,n,s,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("询价结果弹窗展示",r),a=r.cityid,n=r.cityname,s=wx.getSystemInfoSync(),o=s.screenHeight-s.windowHeight,!a){e.next=8;break}c={cityid:a,cityname:n},e.next=11;break;case 8:return e.next=10,i.default.getArea();case 10:c=e.sent;case 11:this.setData({tabbarHeight:o,cityid:c.cityid,cityname:c.cityname,specid:r.specid,seriesid:r.seriesid});case 12:case"end":return e.stop()}}),t,this)}))),function(e){return o.apply(this,arguments)}),submitClick:function(){var r=this;return t(e().mark((function t(){var i,s,o,c,u,l,p,d,h,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=getApp().inquiryKeyExt4(),s=getApp().inquiryKeyExt7(),o=r.data,c=o.cityid,u=o.userName,l=o.recommandList,p=o.phone,d=[],l.filter((function(e){return e.checked})).length){e.next=8;break}return wx.showToast({title:"请选择对比的车型",icon:"none",mask:!1}),e.abrupt("return");case 8:l.forEach((function(e){e.checked&&d.push({seriesid:e.SeriesId,dealerid:e.DealerId,specid:e.SpecId})})),console.log("jingxiaoshang",d),h={seriesid:0,specid:0,cityid:c,linkid:"xs_wxapp_9999999999_WXQCZJJSBDDDDCGYLB_0000_kQWMIkKP",keyext:s,keyExt4:i,userName:u,phoneNum:a.default.encode64(p),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:n.default.getUser()?n.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,dealerId:"",dealspecs:JSON.stringify(d)},console.log(h,"-------sub---params"),(y=getApp().inquiryPhoneEncrypted(p))&&(h.mobilePhoneEncrypted=y),r.submitFunc(h);case 15:case"end":return e.stop()}}),t)})))()},submitFunc:function(a){var n=this;return t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.selinquiryBySpecId({data:a});case 3:if(0!==(i=e.sent).returncode){e.next=8;break}return n.hideClick(),wx.showToast({title:"询价成功，请等待来电报价",icon:"none",mask:!1}),e.abrupt("return");case 8:throw i;case 11:e.prev=11,e.t0=e.catch(0),console.error("线索上报",e.t0);case 14:case"end":return e.stop()}}),t,null,[[0,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'car-package/components/app-inquiry-car-popup/inquiry-result/index.js'});require("car-package/components/app-inquiry-car-popup/inquiry-result/index.js");