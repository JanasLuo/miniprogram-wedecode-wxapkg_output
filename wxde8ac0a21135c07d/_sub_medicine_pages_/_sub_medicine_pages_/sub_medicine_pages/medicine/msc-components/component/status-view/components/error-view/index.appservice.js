$gwx63_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_89 || [];
function gz$gwx63_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cover-view'])
Z([a,[3,'background: '],[[7],[3,'backGroundColor']],[3,'; '],[[7],[3,'componentStyle']]])
Z([3,'https://p0.meituan.net/travelcube/b0a5ee32b9fc251d28a372ff4c17825857836.png'])
Z([3,'reload'])
Z([3,'h72'])
Z([[2,'?:'],[[6],[[7],[3,'errorConfig']],[3,'actionTitle']],[[6],[[7],[3,'errorConfig']],[3,'actionTitle']],[[7],[3,'btnText']]])
Z([3,'normal'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_89=true;
var x=['./sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_89_1()
var oD9=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lE9=_n('image')
_rz(z,lE9,'src',2,e,s,gg)
_(oD9,lE9)
var aF9=_mz(z,'flash-button',['bind:onPress',3,'size',1,'text',2,'type',3],[],e,s,gg)
_(oD9,aF9)
_(r,oD9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.wxml'] = [$gwx63_XC_89, './sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.wxml'] = $gwx63_XC_89( './sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.js";define("sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0});Component({options:{addGlobalClass:!0,styleIsolation:"apply-shared"},lifetimes:{attached:function(){}},properties:{errorConfig:{type:Object,value:{}},backGroundColor:{type:String,value:"#ffffff"},isShowBack:{type:Boolean,value:!0},componentStyle:{type:String,value:""}},data:{desc:"错误",btnText:"重新加载",code:-1},methods:{reload:function(){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.triggerEvent("reload");case 1:case"end":return e.stop()}}),t)})))()},onBack:function(){r.navigateBack()}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.js'});require("sub_medicine_pages/medicine/msc-components/component/status-view/components/error-view/index.js");