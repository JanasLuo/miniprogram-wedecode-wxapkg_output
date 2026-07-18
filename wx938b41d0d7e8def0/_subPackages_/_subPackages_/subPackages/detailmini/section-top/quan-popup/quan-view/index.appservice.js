$gwx0_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_18 || [];
function gz$gwx0_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'quanList']],[[2,'>'],[[6],[[7],[3,'quanList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'quanList']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_18=true;
var x=['./subPackages/detailmini/section-top/quan-popup/quan-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_18_1()
var o2D=_v()
_(r,o2D)
if(_oz(z,0,e,s,gg)){o2D.wxVkey=1
var l3D=_n('quan-item-view')
_rz(z,l3D,'quanItem',1,e,s,gg)
_(o2D,l3D)
}
o2D.wxXCkey=1
o2D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/detailmini/section-top/quan-popup/quan-view/index.wxml'] = [$gwx0_XC_18, './subPackages/detailmini/section-top/quan-popup/quan-view/index.wxml'];else __wxAppCode__['subPackages/detailmini/section-top/quan-popup/quan-view/index.wxml'] = $gwx0_XC_18( './subPackages/detailmini/section-top/quan-popup/quan-view/index.wxml' );
	;__wxRoute = "subPackages/detailmini/section-top/quan-popup/quan-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/detailmini/section-top/quan-popup/quan-view/index.js";define("subPackages/detailmini/section-top/quan-popup/quan-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=(e(require("../../../../../lib/regenerator.js")),e(require("../../../../../alita_node/@ali/alita-api/lib/api")),e(require("../../../../../lib/toast/index"))),u=e(require("../../../../../lib/track/Tracker")),i=e(require("../../../../../lib/login/login")),o=getApp();Component({properties:{quanList:{type:Array}},data:{},ready:function(){},methods:{onButtonClicked:function(){this.getCoupon()},getCoupon:function(){var e=this;return n(t().mark((function n(){var c,s,l,p,b,d,f,g,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((c=e.data.quanList)&&0!==c.length){t.next=3;break}return t.abrupt("return");case 3:return s=c[0],l=s.couponActSpreadId,"a2o71.project.layer_coupon.dreceive",u.default.sendClickEvent("a2o71.project.layer_coupon.dreceive",{clicktitle:"".concat(l,"_").concat(s.name)}),p={couponActSpreadId:l,calcNextApplicable:!0},t.next=10,o.$fetch({api:"mtop.damai.wireless.mkt.coupon.applyCoupon4User",v:"1.0",data:p,subChannel:"1902"});case 10:if(b=t.sent,d=r(b,2),f=d[0],g=d[1],!f){t.next=39;break}if("FAIL_SYS_SESSION_EXPIRED"!==f.code){t.next=26;break}return t.next=18,i.default.login();case 18:if(h=t.sent,!h.success){t.next=24;break}e.getCoupon(),t.next=26;break;case 24:return a.default.show("请登录后重试"),t.abrupt("return");case 26:if("30110105"!=f.code){t.next=32;break}return e.triggerEvent("OnGetQuan",{enable:!1,text:"已结束"}),e.clickClose(),t.abrupt("return");case 32:if("30110102"!=f.code){t.next=37;break}return e.triggerEvent("OnGetQuan",{enable:!1,text:"已领取"}),a.default.show(f.message),e.clickClose(),t.abrupt("return");case 37:return a.default.show(f.message),t.abrupt("return");case 39:g&&(g.successCoupons&&g.successCoupons.length>0?(a.default.show("领取成功"),e.triggerEvent("OnGetQuan",{text:"已领取",enable:g.nextApplicable}),e.clickClose()):a.default.show("领取失败"));case 40:case"end":return t.stop()}}),n)})))()},clickClose:function(){this.triggerEvent("OnClosed")}}});
},{isPage:false,isComponent:true,currentFile:'subPackages/detailmini/section-top/quan-popup/quan-view/index.js'});require("subPackages/detailmini/section-top/quan-popup/quan-view/index.js");