$gwx87_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_6 || [];
function gz$gwx87_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'false'])
Z([3,'_k _l _dg _cg _j _X'])
Z([3,'_b _tl _c _dd _X'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_6=true;
var x=['./fup-cashback/com-divide-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_6_1()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oBB=_mz(z,'scroll-view',['scrollY',-1,'class',3,'showScrollbar',1],[],e,s,gg)
_(cAB,oBB)
_(o0,cAB)
}
o0.wxXCkey=1
o0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-layer/index.wxml'] = [$gwx87_XC_6, './fup-cashback/com-divide-layer/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-layer/index.wxml'] = $gwx87_XC_6( './fup-cashback/com-divide-layer/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-layer/index.js";define("fup-cashback/com-divide-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../js-owl/index"),e=require("../js-request/index"),n=require("../js-utils/index"),o=require("../js-lx/index"),a=["errMsg"],r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1});Component({properties:{channel:{type:String},from:{type:String},utmSource:{type:String},cid:{type:String},origin:{type:Object}},data:{visible:!1,subscribe:!0,animation:null,bgAnimation:null,info:{awardAmount:"0.00",awardRuleContent:"",signinText:"",signinStatus:""}},attached:function(){r.loadFontFace({family:"MEITUANDIGITALTYPE-MEDIUM",source:"https://s3plus.meituan.net/v1/mss_e2691345b7624dda8ad025074373a9b3/fup-share/fonts/MeituanDigitalType-Medium.ttf"}),this.loadData()},pageLifetimes:{show:function(){this.data.visible&&this.reportMv()}},methods:{loadData:function(){var t=this;(0,n.miniLogin)((function(){(0,e.getDivideupOverlayer)({versionType:"new"}).then((function(e){"success"===e.status&&e.data?(t.setData({info:e.data,visible:!0},(function(){t.reportMv()})),setTimeout((function(){var i=r.createAnimation({duration:300,timingFunction:"ease-in-out"});i.bottom("0rpx").step();var e=r.createAnimation({duration:300,timingFunction:"ease-in-out"});e.opacity(1).step(),t.setData({animation:i.export(),bgAnimation:e.export()})})),t.triggerEvent("open")):i.monitor.reportAjaxError(e,"瓜分浮层信息获取异常")})).catch((function(t){i.monitor.reportAjaxError(t,"瓜分浮层信息获取异常")}))}))},reportMv:function(){var t=this.data,i=t.from,e=void 0===i?"-999":i,n=t.utmSource,a=void 0===n?"-999":n,r=t.cid,s=t.info;o.lx.mv("b_fup_wepltrxx_mv",{biz_id:"-999",from:e,utm_source:a},{cid:r}),o.lx.mv("b_fup_kxyg9pnu_mv",{biz_id:"-999",from:e,utm_source:a,button_name:s.signinText},{cid:r})},reportMc:function(){var t=this.data,i=t.from,e=void 0===i?"-999":i,n=t.utmSource,a=void 0===n?"-999":n,r=t.cid,s=t.info;o.lx.mc("b_fup_kxyg9pnu_mc",{biz_id:"-999",from:e,utm_source:a,button_name:s.signinText},{cid:r},!0)},onClose:function(){this.closeLayer()},closeLayer:function(){var t=this,i=this.data.origin,e=r.createAnimation({duration:300,timingFunction:"ease-in-out"}),n=r.createAnimation({duration:300,timingFunction:"ease-in-out"});if(n.opacity(0).step(),i){var o=r.getSystemInfoSync().screenWidth/375;e.scale(.1).left(i.x+i.w/2-375*o/2).top(i.y+i.h/3-545*o/2).step()}else e.bottom("-1090rpx").step();this.setData({animation:e.export(),bgAnimation:n.export()}),setTimeout((function(){t.setData({visible:!1}),t.triggerEvent("close")}),300)},onClickSubscribe:function(){this.setData({subscribe:!this.data.subscribe})},onClickDetail:function(){var o=this,s=this.data,u=s.subscribe,c=s.info,p=s.channel;this.reportMc();var m=function(){r.navigateTo({url:"/fup-cashback/pages/index-v3/index?from=".concat(p,"&anchor=divide_bonus&divideStatus=").concat(c.signinStatus,"&divideJoin=").concat(c.autoJoin?1:0)}),o.closeLayer()};u?r.requestSubscribeMessage({tmplIds:["t_ikrmua6odN7xwt5NnBUiw3QKil7aC0M_BDW-uV6Tk","2AjSbb6H5j2u68UbDH19TTwoZyrM3gy3CN8PEYWPqlE"],success:function(o){console.log(o);var r=o.errMsg,s=t(o,a);r.indexOf("ok")>-1&&(0,e.updateMiniTemplate)({nb_app:(0,n.getAppName)(),templates:JSON.stringify(s)},s).then((function(){})).catch((function(t){i.monitor.reportAjaxError(t,"订阅消息接口异常")})),m()},fail:function(){m()}}):m()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-layer/index.js'});require("fup-cashback/com-divide-layer/index.js");