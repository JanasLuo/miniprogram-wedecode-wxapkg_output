$gwx63_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_120 || [];
function gz$gwx63_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tagInfo']])
Z([[2,'==='],[[6],[[7],[3,'tagInfo']],[3,'type']],[1,1]])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'tagInfo']],[3,'url']])
Z([a,[3,'width: '],[[6],[[7],[3,'tagInfo']],[3,'width']],[3,'px;height: '],[[6],[[7],[3,'tagInfo']],[3,'height']],[3,'px;']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_120=true;
var x=['./sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_120_1()
var cNFB=_v()
_(r,cNFB)
if(_oz(z,0,e,s,gg)){cNFB.wxVkey=1
var hOFB=_v()
_(cNFB,hOFB)
if(_oz(z,1,e,s,gg)){hOFB.wxVkey=1
var oPFB=_mz(z,'image',['mode',2,'src',1,'style',2],[],e,s,gg)
_(hOFB,oPFB)
}
hOFB.wxXCkey=1
hOFB.wxXCkey=3
}
cNFB.wxXCkey=1
cNFB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.wxml'] = [$gwx63_XC_120, './sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.wxml'] = $gwx63_XC_120( './sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.js";define("sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../base/owl/index.js"));Component({options:{multipleSlots:!0},properties:{tagData:{type:Object,value:null},tagKey:{type:String,value:""}},data:{styleTag:"",styleText:[],tagType:"",tagInfo:null},methods:{onClickTag:function(t){this.triggerEvent("onClickTag",t)}},attached:function(){if(this.properties.tagData&&this.properties.tagKey)try{var e=this.properties.tagData[this.properties.tagKey][0].sub_tags[0];e&&t.default.reportWarn({type:"疑似闪购",content:"kano-tag"}),this.setData({tagInfo:e,tagType:e.type})}catch(t){}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.js'});require("sub_medicine_pages/medicine/msc-components/wmp/kano-tag/kano-tag.js");