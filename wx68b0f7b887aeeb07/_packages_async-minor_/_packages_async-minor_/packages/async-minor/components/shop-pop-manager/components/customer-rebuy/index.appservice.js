$gwx57_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_31 || [];
function gz$gwx57_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z([3,'handleClosePop'])
Z([3,'customer-rebuy__pop'])
Z([3,'background: transparent'])
Z(z[0])
Z([3,'10000'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_31=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_31_1()
var fGF=_v()
_(r,fGF)
if(_oz(z,0,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'a',['bind:close',1,'class',1,'customStyle',2,'show',3,'zIndex',4],[],e,s,gg)
_(fGF,cHF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'] = [$gwx57_XC_31, './packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'] = $gwx57_XC_31( './packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js";define("packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("gZlB",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{gZlB:function(e,t,i){i.r(t),i.d(t,"SOURCE_LOG_MAP",function(){return l});var o=i("Fcif"),n=i("eijD"),a=i("rqVN"),s=i("lGl3"),r=i("eCH0"),l={1:"首页",2:"商详页",3:"社区团购",4:"微页面"};Object(a.b)({properties:{show:{type:Boolean,value:!0},source:{type:Number,value:null}},data:{showSubscribeMask:!1,couponList:[],suffix:""},attached(){this.initCouponData()},methods:{initCouponData(){var e=this;Object(s.b)().then(function(){var t=Object(n.a)(function*(t){e.setYZData({couponList:t.couponTipList.map(e=>{return Object(o.a)({},e,{condition:e.condition/100,amount:(n=e.denominations,a=n/100,a>=1e4?(0|a)/1e4:a),moneySuffix:e.denominations/100>=1e4?"万":"",moneyFontSize:(t=e.denominations/100,i=t>=1e4?String((0|t)/1e4).length:String(t).length,i>=5?22:i>=4?38:i>=3?56:60)});var t,i,n,a})}),e.data.show&&t.couponTipList.length>0&&(Object(s.a)({extraParams:{plan_id:t.planId}}).catch(e=>{}),e._templateIdList=yield e.getTemplateIdList()),t.couponTipList.length||e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})});return function(e){return t.apply(this,arguments)}}()).catch(e=>{})},toggleSubscribeMask(e){this.triggerEvent("toggle-subscribe-mask",e.detail)},getTemplateIdList:()=>Object(n.a)(function*(){var e=[];try{var[{templateIdList:t=[]},{templateList:i=[]}]=yield Promise.all([Object(r.b)("retial_coupon_notice_scene"),Object(r.c)(4)]);e=[...t.map(e=>({templateId:e})),...i]}catch(t){e=[]}return e})(),handleClosePop(){var e=this;return Object(n.a)(function*(){Object(r.d)({templates:0===e._templateIdList.length?yield e.getTemplateIdList():e._templateIdList,next:()=>{e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},onShowTips:()=>{e.toggleSubscribeMask({detail:!0})},onCloseTips:()=>{e.toggleSubscribeMask({detail:!1}),e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},onFail:()=>{e.toggleSubscribeMask({detail:!1}),e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})}})})()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js'});require("packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js");