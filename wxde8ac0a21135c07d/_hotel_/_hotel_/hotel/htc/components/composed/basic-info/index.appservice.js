$gwx35_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_75 || [];
function gz$gwx35_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'basic-info'])
Z([[7],[3,'formatData']])
Z([3,'name'])
Z([[2,'||'],[[2,'<='],[[6],[[7],[3,'item']],[3,'position']],[1,5]],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'item']],[3,'position']],[1,5]],[[7],[3,'isOpen']]]])
Z([[7],[3,'isShowFold']])
Z([3,'handleClickFold'])
Z([3,'fold-btn'])
Z([3,'36'])
Z([3,'arrow-bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_75=true;
var x=['./hotel/htc/components/composed/basic-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_75_1()
var cV1=_n('view')
_rz(z,cV1,'class',0,e,s,gg)
var oX1=_v()
_(cV1,oX1)
var cY1=function(l11,oZ1,a21,gg){
var e41=_v()
_(a21,e41)
if(_oz(z,3,l11,oZ1,gg)){e41.wxVkey=1
}
e41.wxXCkey=1
return a21
}
oX1.wxXCkey=2
_2z(z,1,cY1,e,s,gg,oX1,'item','index','name')
var hW1=_v()
_(cV1,hW1)
if(_oz(z,4,e,s,gg)){hW1.wxVkey=1
var b51=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var o61=_mz(z,'ht-icon',['size',7,'type',1],[],e,s,gg)
_(b51,o61)
_(hW1,b51)
}
hW1.wxXCkey=1
hW1.wxXCkey=3
_(r,cV1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/htc/components/composed/basic-info/index.wxml'] = [$gwx35_XC_75, './hotel/htc/components/composed/basic-info/index.wxml'];else __wxAppCode__['hotel/htc/components/composed/basic-info/index.wxml'] = $gwx35_XC_75( './hotel/htc/components/composed/basic-info/index.wxml' );
	;__wxRoute = "hotel/htc/components/composed/basic-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/htc/components/composed/basic-info/index.js";define("hotel/htc/components/composed/basic-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{data:{type:Array,value:[],observer:function(t){var a=this._fnFormatData(t),n=a.list,e=a.line;this.setData({formatData:n,line:e,isShowFold:e>5})}}},data:{formatData:[],line:0,isShowFold:!1,isOpen:!1},methods:{_fnFormatData:function(t){var a=0;return{list:t.map((function(t){var n=t.name,e=t.content,i=t.highlights,o="";return(n+e).length>12?(o="one",a+=1):a+=.5,{name:n,nodes:{content:e,highlights:i},className:o,position:Math.ceil(a)}})),line:a}},handleClickFold:function(){var t=this.data.isOpen;this.setData({isOpen:!t})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/htc/components/composed/basic-info/index.js'});require("hotel/htc/components/composed/basic-info/index.js");