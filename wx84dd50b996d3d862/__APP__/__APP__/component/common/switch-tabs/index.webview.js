$gwx_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_50 || [];
function gz$gwx_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabs-scroll'])
Z([[7],[3,'scrollCurrent']])
Z([a,[3,'tabs-list tabs-list--'],[[7],[3,'tabName']]])
Z([[7],[3,'items']])
Z([3,'index'])
Z([3,'navClick'])
Z([a,[3,'tabs__item '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[6],[[7],[3,'item']],[3,'key']]],[1,'tabs__item--active'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[3,'common__'],[[6],[[7],[3,'item']],[3,'key']]])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_50=true;
var x=['./component/common/switch-tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_50_1()
var aLGB=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'class',0,'scrollIntoView',1],[],e,s,gg)
var tMGB=_n('view')
_rz(z,tMGB,'class',2,e,s,gg)
var eNGB=_v()
_(tMGB,eNGB)
var bOGB=function(xQGB,oPGB,oRGB,gg){
var cTGB=_mz(z,'view',['bindtap',5,'class',1,'data-obj',2,'id',3],[],xQGB,oPGB,gg)
var hUGB=_oz(z,9,xQGB,oPGB,gg)
_(cTGB,hUGB)
_(oRGB,cTGB)
return oRGB
}
eNGB.wxXCkey=2
_2z(z,3,bOGB,e,s,gg,eNGB,'item','index','index')
_(aLGB,tMGB)
_(r,aLGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/common/switch-tabs/index.wxml'] = [$gwx_XC_50, './component/common/switch-tabs/index.wxml'];else __wxAppCode__['component/common/switch-tabs/index.wxml'] = $gwx_XC_50( './component/common/switch-tabs/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['component/common/switch-tabs/index.wxss'] = setCssToHead([".",[1],"tabs-scroll{height:",[0,96],";width:100%}\n.",[1],"tabs-list{box-sizing:border-box;height:",[0,96],";min-width:100%;padding:",[0,16]," ",[0,40],";white-space:nowrap}\n.",[1],"tabs__item{-webkit-align-items:center;align-items:center;background-color:#f8f9fa;border-radius:",[0,32],";box-sizing:border-box;color:#111e36;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,24],";height:",[0,64],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,16],";padding:0 ",[0,32],";position:relative}\n.",[1],"tabs__item--active{background:rgba(40,115,255,.1);color:#2873ff;font-weight:700;position:relative}\n.",[1],"tabs-list--image,.",[1],"tabs-list--live,.",[1],"tabs-list--news{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"tabs-list--used{display:-webkit-flex;display:flex}\n.",[1],"tabs-list--news .",[1],"tabs__item,.",[1],"tabs-list--used .",[1],"tabs__item{border:1px solid rgba(126,141,166,.2);border-radius:",[0,6],";margin:0;padding:0;width:",[0,118],"}\n.",[1],"tabs-list--news .",[1],"tabs__item--active,.",[1],"tabs-list--used .",[1],"tabs__item--active{border:1px solid rgba(60,120,255,.2);color:#3c78ff}\n.",[1],"tabs-list--used .",[1],"tabs__item{margin-right:",[0,24],";padding:0 ",[0,20],";width:auto}\n.",[1],"tabs-list--image{-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"tabs-list--image .",[1],"tabs__item{border:1px solid rgba(126,141,166,.2);border-radius:",[0,6],";width:",[0,136],"}\n.",[1],"tabs-list--image .",[1],"tabs__item--active{border:1px solid rgba(60,120,255,.2);color:#3c78ff}\n.",[1],"tabs-list--live .",[1],"tabs__item{background-color:initial;font-size:",[0,32],";margin:0;padding:0;width:",[0,118],"}\n.",[1],"tabs-list--live .",[1],"tabs__item--active::after{background-color:#2873ff;border-radius:",[0,3],";bottom:0;content:\x22\x22;display:block;height:",[0,6],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,20],"}\n.",[1],"tabs-list--ranking{padding:0}\n.",[1],"tabs-list--ranking .",[1],"tabs__item{background:hsla(0,0%,100%,.1);border-radius:",[0,4],";color:#fff;font-size:",[0,24],";height:",[0,56],";margin-right:",[0,12],";padding:",[0,0]," ",[0,16],"}\n.",[1],"tabs-list--ranking .",[1],"tabs__item--active{background-image:linear-gradient(129deg,#ffbaa0,#74cbff);color:#111e36;font-weight:500}\n",],undefined,{path:"./component/common/switch-tabs/index.wxss"});
}