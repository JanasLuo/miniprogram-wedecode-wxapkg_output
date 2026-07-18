$gwx_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_15 || [];
function gz$gwx_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'i-index-item i-class'])
Z([[2,'&&'],[[2,'!='],[[7],[3,'name']],[1,'定位']],[[2,'!='],[[7],[3,'name']],[1,'热门']]])
Z([3,'i-index-item-header'])
Z([a,[[7],[3,'name']]])
Z([[2,'=='],[[7],[3,'name']],[1,'热门']])
Z(z[2])
Z([3,'热门城市'])
Z([[2,'=='],[[7],[3,'name']],[1,'定位']])
Z([3,'i-index-item-local'])
Z([3,'local-img'])
Z([3,'http://qiniu.wangqiuban.cn/FlEb2TGL1Regp_V6TQEE-alCfaO8'])
Z(z[4])
Z([3,'i-index-item-content-hot'])
Z(z[1])
Z([3,'i-index-item-content'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_15=true;
var x=['./dist/index-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_15_1()
var o6F=_n('view')
_rz(z,o6F,'class',0,e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,1,e,s,gg)){x7F.wxVkey=1
var oBG=_n('view')
_rz(z,oBG,'class',2,e,s,gg)
var cCG=_oz(z,3,e,s,gg)
_(oBG,cCG)
_(x7F,oBG)
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,4,e,s,gg)){o8F.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',5,e,s,gg)
var lEG=_oz(z,6,e,s,gg)
_(oDG,lEG)
_(o8F,oDG)
}
var f9F=_v()
_(o6F,f9F)
if(_oz(z,7,e,s,gg)){f9F.wxVkey=1
var aFG=_n('view')
_rz(z,aFG,'class',8,e,s,gg)
var tGG=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(aFG,tGG)
var eHG=_n('slot')
_(aFG,eHG)
_(f9F,aFG)
}
var c0F=_v()
_(o6F,c0F)
if(_oz(z,11,e,s,gg)){c0F.wxVkey=1
var bIG=_n('view')
_rz(z,bIG,'class',12,e,s,gg)
var oJG=_n('slot')
_(bIG,oJG)
_(c0F,bIG)
}
var hAG=_v()
_(o6F,hAG)
if(_oz(z,13,e,s,gg)){hAG.wxVkey=1
var xKG=_n('view')
_rz(z,xKG,'class',14,e,s,gg)
var oLG=_n('slot')
_(xKG,oLG)
_(hAG,xKG)
}
x7F.wxXCkey=1
o8F.wxXCkey=1
f9F.wxXCkey=1
c0F.wxXCkey=1
hAG.wxXCkey=1
_(r,o6F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_15";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/index-item/index.wxml'] = [$gwx_XC_15, './dist/index-item/index.wxml'];else __wxAppCode__['dist/index-item/index.wxml'] = $gwx_XC_15( './dist/index-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dist/index-item/index.wxss'] = setCssToHead([".",[1],"i-index-item-header{background:#eee;box-sizing:border-box;font-size:14px;height:30px;line-height:30px;padding-left:10px;width:100%}\n.",[1],"i-index-item-local{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,28],";-webkit-justify-content:flex-start;justify-content:flex-start;padding-left:",[0,20],"}\n.",[1],"i-index-item-content{font-size:",[0,28],";margin-right:",[0,10],"}\n.",[1],"i-index-item-content-hot{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:flex-start;justify-content:flex-start;padding:",[0,20],"}\n.",[1],"local-img{height:18px;margin-right:",[0,8],";width:18px}\n",],undefined,{path:"./dist/index-item/index.wxss"});
}