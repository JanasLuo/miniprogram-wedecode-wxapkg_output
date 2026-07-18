$gwx63_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_83 || [];
function gz$gwx63_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigation'])
Z([a,[3,'background-color:'],[[7],[3,'backgroundColor']],[3,';height:'],[[7],[3,'navHeight']],[3,'rpx;margin-top:'],[[7],[3,'statusBarHeight']],[3,'px']])
Z([3,'onHandleClickBack'])
Z([3,'left-stack-image'])
Z([3,'https://p0.meituan.net/travelcube/d517772c63004b1952c6e67be3955888294.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_83=true;
var x=['./sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_83_1()
var c47=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h57=_mz(z,'image',['catchtap',2,'class',1,'src',2],[],e,s,gg)
_(c47,h57)
var o67=_n('slot')
_(c47,o67)
_(r,c47)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.wxml'] = [$gwx63_XC_83, './sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.wxml'] = $gwx63_XC_83( './sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/component/navigation-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.js";define("sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("./nav-contants.js"),a=e(require("../../../base/system-info.js")),i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0});Component({properties:{title:{type:String,value:""},titleColor:{type:String,value:""},titleCenter:{type:Boolean,value:!0},backItemHidden:{type:Boolean,value:!1},barShardowHidden:{type:Boolean,value:!1},contentTheme:{type:String,value:"dark"},background:{type:String},backgroundColor:{type:String,value:"#fff"},styles:{type:Object,value:{}},rightItem:{type:Object,value:null},leftItem:{type:Object,value:null},titleStyle:{type:String,value:""},titleSize:{type:String,value:""},titleStyleContainer:{type:String,value:""}},lifetimes:{attached:function(){}},methods:{onHandleClickBack:function(){this.triggerEvent("handleGoBack"),i.navigateBack({fail:function(){}})}},data:{templateType:"",navHeight:t.NavHeight,statusBarHeight:a.default.statusBarHeight}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.js'});require("sub_medicine_pages/medicine/msc-components/component/navigation-bar/index.js");