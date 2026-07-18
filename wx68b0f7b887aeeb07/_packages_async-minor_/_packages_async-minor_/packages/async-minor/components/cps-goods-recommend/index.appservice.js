$gwx57_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_16 || [];
function gz$gwx57_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'navigateToList'])
Z([a,[3,'wrapper wrapper-'],[[7],[3,'wrapperType']]])
Z([3,'desc_icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_16=true;
var x=['./packages/async-minor/components/cps-goods-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_16_1()
var oPC=_v()
_(r,oPC)
if(_oz(z,0,e,s,gg)){oPC.wxVkey=1
var fQC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cRC=_mz(z,'a',['class',3,'name',1],[],e,s,gg)
_(fQC,cRC)
_(oPC,fQC)
}
oPC.wxXCkey=1
oPC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.wxml'] = [$gwx57_XC_16, './packages/async-minor/components/cps-goods-recommend/index.wxml'];else __wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.wxml'] = $gwx57_XC_16( './packages/async-minor/components/cps-goods-recommend/index.wxml' );
	;__wxRoute = "packages/async-minor/components/cps-goods-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/cps-goods-recommend/index.js";define("packages/async-minor/components/cps-goods-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("vhIb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{vhIb:function(e,t,a){a.r(t);var s=a("Fcif"),r=a("rqVN"),i=a("OPDa"),n=a("1Uvd"),o=getApp(),d={pageNum:1,pageSize:2,bizName:"promotion~cps"};Object(r.b)({properties:{kdtId:{type:Number,value:o.getKdtId()},buyerId:{type:Number,value:o.getBuyerId()},cpsConfigKey:{type:String,value:""},wrapperType:{type:String,value:"card"}},data:{goods:[],visible:!1},attached(){var{cpsConfigKey:e}=this.data;o.request({path:"/wscstatcenter/cps/queryCpsConfig.json",method:"GET",data:{params:JSON.stringify({configKeys:[e]})}}).then(t=>{if(t[e]){var{enable:a}=JSON.parse(t[e]);a&&(this.setYZData({visible:!0}),this.getRecommendResultData())}}).catch(e=>{wx.showToast({title:e.msg||"店铺配置获取失败",icon:"none"})})},methods:{getRecommendResultData(){o.request({path:"wscstatcenter/recommend/getRecommendResultData.json",method:"GET",data:{params:Object(s.a)({},d,{kdtId:this.data.kdtId,buyerId:this.data.buyerId})}}).then(e=>{var{list:t=[]}=e;this.setYZData({goods:t}),o.logger&&o.logger.log({et:"view",ei:"component_view",en:"周边好物入口展示",params:{banner_id:this.getBannerId()}})}).catch(e=>{this.setYZData({visible:!1}),wx.showToast({title:e.msg||"推荐列表获取失败",icon:"none"})})},getBannerId:()=>i.a.getPageSpmTypeId()+"~cpsShopRecommend.0~0~"+Object(n.a)(8),navigateToList(){wx.navigateTo({url:"/packages/statcenter/cps-goods-list/index?banner_id="+this.getBannerId()})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/cps-goods-recommend/index.js'});require("packages/async-minor/components/cps-goods-recommend/index.js");