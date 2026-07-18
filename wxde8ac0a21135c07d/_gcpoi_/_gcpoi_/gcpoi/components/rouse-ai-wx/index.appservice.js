$gwx49_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_47 || [];
function gz$gwx49_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'hasData']],[[2,'=='],[[7],[3,'type']],[1,1]]])
Z([[7],[3,'matrixData']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_47=true;
var x=['./gcpoi/components/rouse-ai-wx/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_47_1()
var tYX=_v()
_(r,tYX)
if(_oz(z,0,e,s,gg)){tYX.wxVkey=1
var eZX=_n('pushmatrixbanner')
_rz(z,eZX,'bannerData',1,e,s,gg)
_(tYX,eZX)
}
tYX.wxXCkey=1
tYX.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/rouse-ai-wx/index.wxml'] = [$gwx49_XC_47, './gcpoi/components/rouse-ai-wx/index.wxml'];else __wxAppCode__['gcpoi/components/rouse-ai-wx/index.wxml'] = $gwx49_XC_47( './gcpoi/components/rouse-ai-wx/index.wxml' );
	;__wxRoute = "gcpoi/components/rouse-ai-wx/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/rouse-ai-wx/index.js";define("gcpoi/components/rouse-ai-wx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),e=(require("../../utils/util.js"),require("../../utils/lx.js")),a=require("./rouseAI/manager.js"),i="wx734c1ad7b3562129"==(null==t?void 0:t.getAccountInfoSync().miniProgram.appId)?"dp":"mt";Component({properties:{poi:{type:Object}},data:{cateObject:{},matrixData:{},hasData:!1,type:0},lifetimes:{attached:function(){var t=this;a.blueInit((function(){t.getCateInfo(),e.moduleView("b_gc_xv89sxil_mv",{category_id:t.data.cateObject})}),(function(t){console.log("cepCallback",t)}),(function(e){e&&e.data&&e.data.propertyMap&&t.setData({matrixData:e.data.propertyMap,hasData:!0,type:e.uiType}),console.log("matrixCallback",e)}))},detached:function(){a.unsubscribeAllCepService(),e.moduleView("b_gc_begk8ytg_mv",{category_id:this.data.cateObject})}},methods:{getCateInfo:function(){if("mt"===i&&this.properties.poi&&this.properties.poi.backGroundCates){var t={};this.properties.poi.backGroundCates.length>0&&(t.first_cate_id=this.properties.poi.backGroundCates[0]),this.properties.poi.backGroundCates.length>1&&(t.second_cate_id=this.properties.poi.backGroundCates[1]),this.properties.poi.backGroundCates.length>2&&(t.third_cate_id=this.properties.poi.backGroundCates[2]),this.setData({cateObject:t})}}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/rouse-ai-wx/index.js'});require("gcpoi/components/rouse-ai-wx/index.js");