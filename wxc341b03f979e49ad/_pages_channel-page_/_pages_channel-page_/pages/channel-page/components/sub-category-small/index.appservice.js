$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'subCategory']],[[2,'>'],[[6],[[7],[3,'subCategory']],[3,'length']],[1,1]]])
Z([[7],[3,'subCategory']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,12]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./pages/channel-page/components/sub-category-small/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var cRC=_v()
_(r,cRC)
if(_oz(z,0,e,s,gg)){cRC.wxVkey=1
var hSC=_v()
_(cRC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
if(_oz(z,3,oVC,cUC,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
return lWC
}
hSC.wxXCkey=2
_2z(z,1,oTC,e,s,gg,hSC,'item','index','index')
}
cRC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = [$gwx2_XC_1, './pages/channel-page/components/sub-category-small/index.wxml'];else __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = $gwx2_XC_1( './pages/channel-page/components/sub-category-small/index.wxml' );
	;__wxRoute = "pages/channel-page/components/sub-category-small/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/channel-page/components/sub-category-small/index.js";define("pages/channel-page/components/sub-category-small/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../constants.js"),a=require("../../../../api/analytics.js").event;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{bgColor:{type:String,value:"#F9F9FA"},selectedBgColor:{type:String,value:"#38C6171A"},selectedBorderColor:{type:String,value:"#38C617"},textColor:{type:String,value:"#858687"},selectedTextColor:{type:String,value:"#008801"},isSticky:{type:Boolean,value:!1,observer:function(e){e&&this.setData({needScrollIndex:this.data.selectedFilterIndex})}},subNavStyle:Number,stid:{type:String,value:""},categoryType:{type:Number},subCategory:{type:Array,observer:function(e){if(e&&!(e.length<=0)){var t=Math.ceil((e.length>12?12:e.length)/4);t!==this.data.rows&&this.setData({rows:t});var a=e.findIndex((function(e){return e&&e.selected}));a>=0&&a!==this.data.selectedFilterIndex&&this.setData({selectedFilterIndex:a>=0?a:0}),this.onLxMvEvent(e)}}}},data:{selectedFilterIndex:0,rows:2,needScrollIndex:0},methods:{onFilterTap:function(t){var i=t.currentTarget.dataset.index;if(i!==this.data.selectedFilterIndex){var r=this.data.subCategory[i];a({event_type:"click",val_bid:"b_LQk7g",val_lab:e({switchover_type:2},this.getLxParam(r,i))}),this.setData({selectedFilterIndex:i}),this.triggerEvent("onClickSubCategorySmall",{code:r.code})}},onLxMvEvent:function(t){var i=this;t.forEach((function(t,r){a({event_type:"view",val_bid:"b_y8flufhi",val_lab:e({},i.getLxParam(t,r))})}))},getLxParam:function(e,a){if(!e)return{};var i=e.icon_title?1:0,r=2;return this.data.subNavStyle===t.SUB_NAV_STYLE_VALUE.SubNavStyleVegetable&&(i=2,r=3),{stid:this.data.stid,cat_id:this.data.categoryType,index:a,sec_cate_id:e.code,click_status:this.data.isSticky?1:0,template_type:e.template_code,label_type:i,media_type:r,notice_type:e.hint_type}}}});
},{isPage:false,isComponent:true,currentFile:'pages/channel-page/components/sub-category-small/index.js'});require("pages/channel-page/components/sub-category-small/index.js");