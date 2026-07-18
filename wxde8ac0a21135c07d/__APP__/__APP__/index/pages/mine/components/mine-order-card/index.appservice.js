$gwx_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_33 || [];
function gz$gwx_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'user-service'])
Z([3,'submitHandler'])
Z([3,'customform form-view'])
Z([[7],[3,'services']])
Z([3,'icon'])
Z([3,'service-item-image'])
Z([3,'48'])
Z([3,'auto-service'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_33=true;
var x=['./index/pages/mine/components/mine-order-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_33_1()
var l3K=_n('view')
_rz(z,l3K,'class',0,e,s,gg)
var a4K=_mz(z,'form',['bindsubmit',1,'class',1],[],e,s,gg)
var t5K=_v()
_(a4K,t5K)
var e6K=function(o8K,b7K,x9K,gg){
var fAL=_mz(z,'component-img',['class',5,'height',1,'id',2,'mode',3,'src',4,'width',5],[],o8K,b7K,gg)
_(x9K,fAL)
return x9K
}
t5K.wxXCkey=4
_2z(z,3,e6K,e,s,gg,t5K,'item','index','icon')
_(l3K,a4K)
var cBL=_n('mine-order-status-card')
_(l3K,cBL)
_(r,l3K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/mine/components/mine-order-card/index.wxml'] = [$gwx_XC_33, './index/pages/mine/components/mine-order-card/index.wxml'];else __wxAppCode__['index/pages/mine/components/mine-order-card/index.wxml'] = $gwx_XC_33( './index/pages/mine/components/mine-order-card/index.wxml' );
	;__wxRoute = "index/pages/mine/components/mine-order-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/mine/components/mine-order-card/index.js";define("index/pages/mine/components/mine-order-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../utils/pt-report.js"),t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a="/pt-skyline/order/order-list?isComment=8&currentmain=",i=getApp(),n=i.lx,c=i.accountSDK;Component({data:{services:[{label:"我的订单",icon:"https://p1.meituan.net/travelcube/46ef58cb08127c81bfef52e38ff4c03a3455.png"},{label:"待付款",icon:"https://p0.meituan.net/travelcube/1f7782597fe3113aa68c3939c4417db03521.png"},{label:"待使用",icon:"https://p0.meituan.net/travelcube/ac99d9d48595c1094f4cd1327bc19e5e3946.png"},{label:"待评价",icon:"https://p1.meituan.net/travelcube/bdc873a9ab4d0131e885cb87444fb42f3356.png"},{label:"退款/售后",icon:"https://p0.meituan.net/travelcube/11609cba94a7f1af69c0ac31708fdcfa4640.png"}]},lifetimes:{ready:function(){(0,e.reduceAction)("mine_order_render",{type:"render",val:1}),this.moduleView()}},pageLifetimes:{show:function(){this.moduleView()}},methods:{moduleView:function(){this.data.services.forEach((function(e){n.moduleView("b_group_h0mxu5pg_mv",{title:e.label},{cid:"c_a3br2oqo"})}))},submitHandler:function(o){var r=(o.detail&&o.detail.target&&o.detail.target.dataset).cate;(0,e.recordAction)("mine_order_click",{type:"navigate",tags:{cate:r}}),n.moduleClick("b_group_h0mxu5pg_mc",{index:r,title:this.data.services[r].label},{cid:"c_a3br2oqo"});var l=c.getAuthInfoSync();l&&l.token?t.navigateTo({url:"".concat(a).concat(r)}):c.login({waitBack:!0}).then((function(e){e&&e.token&&(t.navigateTo({url:"".concat(a).concat(r)}),i&&i.event&&i.event.emit&&i.event.emit("login",e))}))}}});
},{isPage:false,isComponent:true,currentFile:'index/pages/mine/components/mine-order-card/index.js'});require("index/pages/mine/components/mine-order-card/index.js");