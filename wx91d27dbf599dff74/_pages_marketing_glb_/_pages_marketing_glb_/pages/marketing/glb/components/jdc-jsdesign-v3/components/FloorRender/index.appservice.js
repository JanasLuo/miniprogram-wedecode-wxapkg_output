$gwx69_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_36 || [];
function gz$gwx69_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'fail']]],[[7],[3,'simpleJsonSchema']]],[[7],[3,'mode']]])
Z([3,'rerender'])
Z([[7],[3,'floorId']])
Z([[7],[3,'hasExposureList']])
Z([[7],[3,'mode']])
Z([[7],[3,'simpleJsonSchema']])
Z([[7],[3,'unique']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_36=true;
var x=['./pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_36_1()
var oLM=_v()
_(r,oLM)
if(_oz(z,0,e,s,gg)){oLM.wxVkey=1
var lMM=_mz(z,'DrawElement',['bindrerender',1,'floorId',1,'hasExposureList',2,'mode',3,'simpleJsonSchema',4,'unique',5],[],e,s,gg)
_(oLM,lMM)
}
oLM.wxXCkey=1
oLM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.wxml'] = [$gwx69_XC_36, './pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.wxml'] = $gwx69_XC_36( './pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.js";define("pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=require("../../core/index"),a=t(require("../../behavior.js")),o=require("../../utils/deal"),i=require("../../utils/common"),s=require("../../utils/floorCache"),n=require("../../utils/request"),r=require("../../utils/customize"),l=t(r);Component({behaviors:[a.default],properties:{styleConfig:{type:Object,observer:function(t){t&&!this.stopSkeleton&&this.loadSkeleton()}},dsl:{type:Object,observer:function(t){t&&this.initData()}},externalData:null,mode:String,floorId:String,unique:String,geo:{type:Object,observer:function(t){this.data.loading||(0,s.setCacheDataProps)(this.data.unique,"geo",t)}}},data:{gradientClass:"",simpleJsonSchema:null,loading:!0,fail:!1,hasExposureList:[]},lifetimes:{detached:function(){(0,s.clearCacheFlexibleInfo)(this.data.unique)}},methods:{loadSkeleton:function(){var t=(this.data.styleConfig||{}).skeleton,e=(0,o.checkSkeleton)(t);this.setData({simpleJsonSchema:e})},initData:function(t){var a=this,o=a.data,d=o.dsl,u=o.unique,c=o.externalData,h=o.styleConfig,f=o.geo;console.log("hi即时设计3",a.data.floorId,(new Date).getTime()),(0,s.setCacheFlexibleInfo)(u,d,h,{data:{geo:f},keyValues:[]});try{c&&!t?((0,n.updateDSWithExternalData)(u,c,{dataConst:(0,s.getCacheDataConst)(u),dataProps:(0,s.getCacheDataProps)(u),urlParams:getCurrentPages().pop().pageParams,dataSource:(0,s.getCacheDataSource)(u)}),a.buildUpData(d,!t)):(0,n.commonRequestData)(e.ModeEnum.PRODWX,u,(0,s.getCacheDataSource)(u).list.filter(function(t){return t[e.DataRequestEnum.isUse]&&t[e.DataRequestEnum.apiCategory]!==e.ApiCategoryEnum.async})).then(function(){a.buildUpData(d,!t)}).catch(function(t){var e="即时设计-初始化请求失败: "+(0,i.convertToString)({floorId:a.data.floorId,mess:t&&t.message});l.default.notification(a.data.floorId,"initState",{status:1,message:e}),a.setData({fail:!0}),(0,r.doDragReport)(66,a.data.floorId,e),(0,r.catchReport)(2,1,e)})}catch(t){var g="即时设计-初始化请求代码执行失败: "+(0,i.convertToString)({floorId:a.data.floorId,mess:t&&t.message});a.setData({fail:!0}),(0,r.doDragReport)(66,a.data.floorId,g),(0,r.catchReport)(2,3,g),l.default.notification(a.data.floorId,"initState",{status:1,message:g})}},buildUpData:function(t,e){var a=this.data,s=a.unique,n=a.mode,d={},u=[];d.simpleJsonSchema=(0,o.dealSimple)(s,n,u,t);var c="";d.simpleJsonSchema.length?(c="即时设计-初始化成功: "+(0,i.convertToString)({floorId:this.data.floorId}),e&&l.default.notification(this.data.floorId,"initState",{status:0,message:""}),(0,r.catchReport)(2,0,c)):(c="即时设计-初始化掉楼: "+(0,i.convertToString)({floorId:this.data.floorId}),e&&l.default.notification(this.data.floorId,"initState",{status:1,message:c}),(0,r.doDragReport)(66,this.data.floorId,c),(0,r.catchReport)(2,2,c)),d.gradientClass="gradient_class",d.hasExposureList=u,d.loading=!1,this.stopSkeleton=!0,console.log("initData:",this.state,d),this.setData(d),console.log("hi即时设计4",this.data.floorId,(new Date).getTime())},rerender:function(t){t.detail?this.initData(!0):this.buildUpData(this.data.dsl)}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.js'});require("pages/marketing/glb/components/jdc-jsdesign-v3/components/FloorRender/index.js");