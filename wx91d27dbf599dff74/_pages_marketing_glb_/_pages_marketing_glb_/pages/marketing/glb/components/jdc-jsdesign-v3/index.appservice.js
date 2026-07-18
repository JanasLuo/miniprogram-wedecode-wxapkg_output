$gwx69_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_37 || [];
function gz$gwx69_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isError']]])
Z([[7],[3,'dsl']])
Z([[7],[3,'externalData']])
Z([[7],[3,'floorId']])
Z([[7],[3,'geo']])
Z([[7],[3,'mode']])
Z([[7],[3,'styleConfig']])
Z([[7],[3,'unique']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_37=true;
var x=['./pages/marketing/glb/components/jdc-jsdesign-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_37_1()
var tOM=_v()
_(r,tOM)
if(_oz(z,0,e,s,gg)){tOM.wxVkey=1
var ePM=_mz(z,'FloorRender',['dsl',1,'externalData',1,'floorId',2,'geo',3,'mode',4,'styleConfig',5,'unique',6],[],e,s,gg)
_(tOM,ePM)
}
tOM.wxXCkey=1
tOM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-jsdesign-v3/index.wxml'] = [$gwx69_XC_37, './pages/marketing/glb/components/jdc-jsdesign-v3/index.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-jsdesign-v3/index.wxml'] = $gwx69_XC_37( './pages/marketing/glb/components/jdc-jsdesign-v3/index.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-jsdesign-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-jsdesign-v3/index.js";define("pages/marketing/glb/components/jdc-jsdesign-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../component.js"),e=require("./core/index"),o=require("./utils/common"),a=require("./service/index"),r=require("./utils/customize"),i=function(t){return t&&t.__esModule?t:{default:t}}(r);new t.Component({properties:{styleConfig:{type:Object,value:{}},externalData:{type:Object,value:null},floorId:{type:String,value:""},geo:{type:Object,value:{}}},data:{unique:null,loading:!0,dsl:null,mode:e.ModeEnum.PRODWX,isError:!1},ready:function(){(0,r.catchReport)(5,3,"");var t={unique:(0,e.getUuid)(12,12)};this.initData(t)},methods:{initData:function(t){var e=this,n=e.data.styleConfig;try{console.log("hi即时设计1",e.data.floorId,(new Date).getTime());var l=n.link;(0,a.getDslData)(l).then(function(a){if(a&&a.simpleJsonSchema)return console.log("hi即时设计2",e.data.floorId,(new Date).getTime()),(0,r.catchReport)(1,0,"即时设计-dsl获取成功: "+(0,o.convertToString)({floorId:e.data.floorId})),t.dsl=a,t.loading=!1,void e.setData(t);throw Error("获取dsl信息失败")}).catch(function(t){e.setData({isError:!0});var a="即时设计-dsl获取失败: "+(0,o.convertToString)({floorId:e.data.floorId,mess:t&&t.message});(0,r.doDragReport)(65,e.data.floorId,a),(0,r.catchReport)(1,1,a),i.default.notification(e.data.floorId,"initState",{status:1,message:a})})}catch(t){e.setData({isError:!0});var s="即时设计-获取dsl代码执行异常: "+(0,o.convertToString)({floorId:e.data.floorId,mess:t&&t.message});console.log("上报拉",65,s),(0,r.doDragReport)(65,e.data.floorId,s),(0,r.catchReport)(1,2,s),i.default.notification(e.data.floorId,"initState",{status:1,message:s})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-jsdesign-v3/index.js'});require("pages/marketing/glb/components/jdc-jsdesign-v3/index.js");