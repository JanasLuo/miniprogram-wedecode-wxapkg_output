$gwx2_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_26 || [];
function gz$gwx2_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'==='],[[7],[3,'styleType']],[1,1]])
Z([[2,'==='],[[7],[3,'styleType']],[1,2]])
Z([[2,'==='],[[7],[3,'styleType']],[1,3]])
Z([[2,'==='],[[7],[3,'styleType']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_26=true;
var x=['./sub-package-seller/pages/publisher/components/price-advice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_26_1()
var hWF=_n('view')
_rz(z,hWF,'class',0,e,s,gg)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,1,e,s,gg)){oXF.wxVkey=1
}
var cYF=_v()
_(hWF,cYF)
if(_oz(z,2,e,s,gg)){cYF.wxVkey=1
}
var oZF=_v()
_(hWF,oZF)
if(_oz(z,3,e,s,gg)){oZF.wxVkey=1
}
var l1F=_v()
_(hWF,l1F)
if(_oz(z,4,e,s,gg)){l1F.wxVkey=1
}
oXF.wxXCkey=1
cYF.wxXCkey=1
oZF.wxXCkey=1
l1F.wxXCkey=1
_(r,hWF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/publisher/components/price-advice/index.wxml'] = [$gwx2_XC_26, './sub-package-seller/pages/publisher/components/price-advice/index.wxml'];else __wxAppCode__['sub-package-seller/pages/publisher/components/price-advice/index.wxml'] = $gwx2_XC_26( './sub-package-seller/pages/publisher/components/price-advice/index.wxml' );
	;__wxRoute = "sub-package-seller/pages/publisher/components/price-advice/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-seller/pages/publisher/components/price-advice/index.js";define("sub-package-seller/pages/publisher/components/price-advice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2358],{y0lu:function(){Component({properties:{styleType:{type:Number,value:0},styleData:{type:Object,value:{}}},data:{style1TitleContent:[],style2Content:{},style3Content:{},style4Content:{}},observers:{styleType:function(t){var e=this;1===t?this.setData({style1TitleContent:this.data.styleData.contentList.map((function(t,e){return 0===e||4===e?{text:t,style:""}:1===e||3===e?{text:t,style:"color: #FFE60F;"}:{text:t,style:"color: #FFE60F; font-size: 36rpx;"}}))}):2===t?this.setData({style2Content:{subContent:this.data.styleData.content,title:this.data.styleData.title,price:this.data.styleData.price}}):3===t?this.setData({style3Content:{contentList:this.data.styleData.richTextList.map((function(t,o){return{text:t.text,style:"font-size:"+2*t.fontSize+"rpx;font-weight:"+t.fontWeight+";color:"+e.convertHexColor(t.textColor).colorHex+";opacity:"+e.convertHexColor(t.textColor).alpha}}))}}):4===t&&this.setData({style4Content:{contentList:this.data.styleData.richTextList.map((function(t,o){return{text:t.text,style:"font-size:"+2*t.fontSize+"rpx;font-weight:"+t.fontWeight+";color:"+e.convertHexColor(t.textColor).colorHex+";opacity:"+e.convertHexColor(t.textColor).alpha}})),subContentList:this.data.styleData.richTextSubList.map((function(t,o){return{text:t.text,style:"font-size:"+2*t.fontSize+"rpx;font-weight:"+t.fontWeight+";color:"+e.convertHexColor(t.textColor).colorHex+";opacity:"+e.convertHexColor(t.textColor).alpha}}))}})}},methods:{convertHexColor:function(t){var e=t.slice(1,3);return{colorHex:"#"+t.slice(3),alpha:(parseInt(e,16)/255).toFixed(2)}}}})}},function(t){t(t.s="y0lu")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-seller/pages/publisher/components/price-advice/index.js'});require("sub-package-seller/pages/publisher/components/price-advice/index.js");