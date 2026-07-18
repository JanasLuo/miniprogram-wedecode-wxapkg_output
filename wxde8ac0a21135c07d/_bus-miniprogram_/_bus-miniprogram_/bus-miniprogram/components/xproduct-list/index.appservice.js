$gwx72_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_13 || [];
function gz$gwx72_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getDiscount'])
Z([[7],[3,'xproductModalData']])
Z([3,'index'])
Z([3,'xproduct'])
Z([[7],[3,'ejectList']])
Z(z[2])
Z([3,'showXproductListDesc'])
Z([3,'xproduct-item-wenhao-image'])
Z([[7],[3,'xproduct']])
Z([3,'https://p0.meituan.net/travelcube/d6479b616f9b6d263fdb262334d1a3f11446.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_13=true;
var x=['./bus-miniprogram/components/xproduct-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_13_1()
var bCF=_mz(z,'half-modal',['bind:rightbtnhandler',0,'modalData',1],[],e,s,gg)
var oDF=_v()
_(bCF,oDF)
var xEF=function(fGF,oFF,cHF,gg){
var oJF=_mz(z,'image',['catchtap',6,'class',1,'data-xproduct',2,'src',3],[],fGF,oFF,gg)
_(cHF,oJF)
return cHF
}
oDF.wxXCkey=4
_2z(z,4,xEF,e,s,gg,oDF,'xproduct','index','index')
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/xproduct-list/index.wxml'] = [$gwx72_XC_13, './bus-miniprogram/components/xproduct-list/index.wxml'];else __wxAppCode__['bus-miniprogram/components/xproduct-list/index.wxml'] = $gwx72_XC_13( './bus-miniprogram/components/xproduct-list/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/xproduct-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/xproduct-list/index.js";define("bus-miniprogram/components/xproduct-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{xproductModalData:{type:Object,value:{}},xproductList:{type:Array,value:[],observer:function(){this.getEjectList()}},ejectCategoryId:{type:Number,value:0}},data:{ejectList:[]},methods:{showXproductListDesc:function(t){this.triggerEvent("showXproductListDesc",t.currentTarget.dataset)},getDiscount:function(){this.triggerEvent("getDiscount")},getEjectList:function(){var t=this;this.data.ejectCategoryId?this.setData({ejectList:this.data.xproductList.filter((function(e){return e.categoryId===t.data.ejectCategoryId})).slice(0,1)}):this.setData({ejectList:this.data.xproductList})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/xproduct-list/index.js'});require("bus-miniprogram/components/xproduct-list/index.js");