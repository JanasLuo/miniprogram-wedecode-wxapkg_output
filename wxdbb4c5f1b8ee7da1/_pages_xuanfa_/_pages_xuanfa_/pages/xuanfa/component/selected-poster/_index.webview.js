$gwx42_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_36 || [];
function gz$gwx42_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'poster-list-container'])
Z([3,'info-container'])
Z([3,'title-wrapper'])
Z([3,'closeSelect'])
Z([3,'btn-cancel'])
Z([3,'取消'])
Z([3,'title'])
Z([3,'更换海报'])
Z([3,'confirmSelected'])
Z([3,'btn-ok'])
Z([3,'确定'])
Z([3,'poster-list'])
Z([3,'poster-scroll'])
Z([[7],[3,'scrollLeft']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'posters']])
Z(z[16])
Z([3,'selectedItem'])
Z([a,[3,'poster-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedPoster']],[3,'index']],[[7],[3,'index']]],[1,'selected'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'first'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'poster'])
Z([[6],[[7],[3,'item']],[3,'posterSmall']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_36=true;
var x=['./pages/xuanfa/component/selected-poster/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_36_1()
var bMAC=_v()
_(r,bMAC)
if(_oz(z,0,e,s,gg)){bMAC.wxVkey=1
var oNAC=_mz(z,'view',['catch:touchmove',1,'class',1],[],e,s,gg)
var xOAC=_n('view')
_rz(z,xOAC,'class',3,e,s,gg)
var oPAC=_n('view')
_rz(z,oPAC,'class',4,e,s,gg)
var fQAC=_mz(z,'view',['catch:tap',5,'class',1],[],e,s,gg)
var cRAC=_oz(z,7,e,s,gg)
_(fQAC,cRAC)
_(oPAC,fQAC)
var hSAC=_n('view')
_rz(z,hSAC,'class',8,e,s,gg)
var oTAC=_oz(z,9,e,s,gg)
_(hSAC,oTAC)
_(oPAC,hSAC)
var cUAC=_mz(z,'view',['catch:tap',10,'class',1],[],e,s,gg)
var oVAC=_oz(z,12,e,s,gg)
_(cUAC,oVAC)
_(oPAC,cUAC)
_(xOAC,oPAC)
var lWAC=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'class',13,'id',1,'scrollLeft',2],[],e,s,gg)
var aXAC=_v()
_(lWAC,aXAC)
var tYAC=function(b1AC,eZAC,o2AC,gg){
var o4AC=_mz(z,'view',['catch:tap',20,'class',1,'data-index',2,'data-item',3],[],b1AC,eZAC,gg)
var f5AC=_mz(z,'image',['lazyLoad',-1,'class',24,'src',1],[],b1AC,eZAC,gg)
_(o4AC,f5AC)
_(o2AC,o4AC)
return o2AC
}
aXAC.wxXCkey=2
_2z(z,18,tYAC,e,s,gg,aXAC,'item','index','index')
_(xOAC,lWAC)
_(oNAC,xOAC)
_(bMAC,oNAC)
}
bMAC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/selected-poster/_index.wxml'] = [$gwx42_XC_36, './pages/xuanfa/component/selected-poster/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/selected-poster/_index.wxml'] = $gwx42_XC_36( './pages/xuanfa/component/selected-poster/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/xuanfa/component/selected-poster/_index.wxss'] = setCssToHead([".",[1],"poster-list-container .",[1],"background{box-sizing:border-box;height:100%;left:0;position:fixed;top:0;width:100%;z-index:98}\n.",[1],"poster-list-container .",[1],"info-container{background:#fff;border-radius:",[0,30]," ",[0,30]," 0 0;bottom:0;box-shadow:0 -6px 16px 0 rgba(0,0,0,.05);box-sizing:border-box;left:0;position:fixed;width:100%;z-index:99}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"title-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,104],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"title-wrapper .",[1],"btn-cancel{color:#222;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;letter-spacing:0;line-height:",[0,28],";padding:",[0,30],"}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"title-wrapper .",[1],"title{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;line-height:",[0,44],"}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"title-wrapper .",[1],"btn-ok{color:#eb0029;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;letter-spacing:0;line-height:",[0,28],";padding:",[0,30],"}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"poster-list{margin-bottom:env(safe-area-inset-bottom);white-space:nowrap}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"poster-list .",[1],"poster-item{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-flex-direction:column;flex-direction:column;padding-bottom:",[0,30],";width:",[0,120],"}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"poster-list .",[1],"poster-item .",[1],"poster{border:",[0,1]," solid hsla(0,0%,100%,.1);border-radius:",[0,10],";box-shadow:0 ",[0,12]," ",[0,30]," 0 rgba(0,0,0,.26);box-sizing:border-box;height:",[0,127],";margin-top:",[0,56],";width:",[0,90],"}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"poster-list .",[1],"first{margin-left:",[0,15],"}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"poster-list .",[1],"selected{width:",[0,160],"}\n.",[1],"poster-list-container .",[1],"info-container .",[1],"poster-list .",[1],"selected .",[1],"poster{height:",[0,183],";margin-top:0;width:",[0,130],"}\n",],undefined,{path:"./pages/xuanfa/component/selected-poster/_index.wxss"});
}