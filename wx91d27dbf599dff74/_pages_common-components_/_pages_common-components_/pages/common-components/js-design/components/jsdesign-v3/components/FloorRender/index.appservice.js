$gwx30_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_4 || [];
function gz$gwx30_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'fail']]],[[7],[3,'simpleJsonSchema']]],[[7],[3,'mode']]])
Z([3,'rerender'])
Z([[7],[3,'floorId']])
Z([[7],[3,'hasExposureList']])
Z([[7],[3,'mode']])
Z([[7],[3,'simpleJsonSchema']])
Z([[7],[3,'unique']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_4=true;
var x=['./pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_4_1()
var aRB=_v()
_(r,aRB)
if(_oz(z,0,e,s,gg)){aRB.wxVkey=1
var tSB=_mz(z,'DrawElement',['bindrerender',1,'floorId',1,'hasExposureList',2,'mode',3,'simpleJsonSchema',4,'unique',5],[],e,s,gg)
_(aRB,tSB)
}
aRB.wxXCkey=1
aRB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.wxml'] = [$gwx30_XC_4, './pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.wxml'];else __wxAppCode__['pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.wxml'] = $gwx30_XC_4( './pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.wxml' );
	;__wxRoute = "pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.js";define("pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../core/index"),e=require("../../utils/deal"),a=require("../../utils/common"),o=require("../../utils/floorCache"),s=require("../../utils/request"),i=require("../../utils/customize"),r=function(t){return t&&t.__esModule?t:{default:t}}(i),n=require("../../../../../../../common/fe_report/drasdk");Component({properties:{styleConfig:{type:Object,observer:function(t){t&&!this.stopSkeleton&&this.loadSkeleton()}},dsl:{type:Object,observer:function(t){t&&this.initData()}},externalData:null,mode:String,floorId:String,unique:String,geo:{type:Object,observer:function(t){this.data.loading||(0,o.setCacheDataProps)(this.data.unique,"geo",t)}}},data:{gradientClass:"",simpleJsonSchema:null,loading:!0,fail:!1,hasExposureList:[]},lifetimes:{detached:function(){(0,o.clearCacheFlexibleInfo)(this.data.unique)}},methods:{loadSkeleton:function(){var t=(this.data.styleConfig||{}).skeleton,a=(0,e.checkSkeleton)(t);this.setData({simpleJsonSchema:a})},initData:function(e){var l=this,u=l.data,d=u.dsl,c=u.unique,g=u.externalData,f=u.styleConfig,h=u.geo;(0,o.setCacheFlexibleInfo)(c,d,f,{data:{geo:h},keyValues:[]});try{g&&!e?((0,s.updateDSWithExternalData)(c,g,{dataConst:(0,o.getCacheDataConst)(c),dataProps:(0,o.getCacheDataProps)(c),urlParams:getCurrentPages().pop().pageParams||getCurrentPages().pop().options||{},dataSource:(0,o.getCacheDataSource)(c)}),l.buildUpData(d,!e)):(0,s.commonRequestData)(t.ModeEnum.PRODWX,c,(0,o.getCacheDataSource)(c).list.filter(function(e){return e[t.DataRequestEnum.isUse]&&e[t.DataRequestEnum.apiCategory]!==t.ApiCategoryEnum.async})).then(function(){l.buildUpData(d,!e)}).catch(function(t){var e="即时设计-初始化请求失败: "+(0,a.convertToString)({floorId:l.data.floorId,mess:t&&t.message});r.default.notification(l.data.floorId,"initState",{status:1,message:e}),l.setData({fail:!0}),l.triggerEvent("getError"),console.log("上报拉",4,e),(0,n.draCustomErrorReport)({opId:4,message:e}),(0,i.catchReport)(2,1,e)})}catch(t){var m="即时设计-初始化请求代码执行失败: "+(0,a.convertToString)({floorId:l.data.floorId,mess:t&&t.message});l.setData({fail:!0}),l.triggerEvent("getError"),console.log("上报拉",4,m),(0,n.draCustomErrorReport)({opId:4,message:m}),(0,i.catchReport)(2,3,m),r.default.notification(l.data.floorId,"initState",{status:1,message:m})}},buildUpData:function(t,o){var s=this.data,l=s.unique,u=s.mode,d={},c=[];d.simpleJsonSchema=(0,e.dealSimple)(l,u,c,t);var g="";d.simpleJsonSchema.length?(g="即时设计-初始化成功: "+(0,a.convertToString)({floorId:this.data.floorId}),o&&r.default.notification(this.data.floorId,"initState",{status:0,message:""})):(g="即时设计-初始化掉楼: "+(0,a.convertToString)({floorId:this.data.floorId}),o&&r.default.notification(this.data.floorId,"initState",{status:1,message:g}),this.triggerEvent("getError"),console.log("上报拉",4,g),(0,n.draCustomErrorReport)({opId:4,message:g}),(0,i.catchReport)(2,2,g)),d.gradientClass="gradient_class",d.hasExposureList=c,d.loading=!1,this.stopSkeleton=!0,console.log("initData:",this.state,d),this.setData(d)},rerender:function(t){t.detail?this.initData(!0):this.buildUpData(this.data.dsl)}}});
},{isPage:false,isComponent:true,currentFile:'pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.js'});require("pages/common-components/js-design/components/jsdesign-v3/components/FloorRender/index.js");