$gwx70_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_4 || [];
function gz$gwx70_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'my_page'])
Z([a,[3,'padding-top:'],[[7],[3,'navHeight']],[3,'px; height:calc(100%-'],[[7],[3,'navHeight']],[3,'px)']])
Z([3,'switchTab'])
Z([[7],[3,'rd']])
Z([[7],[3,'slotNames']])
Z([3,'padding:0 71rpx;'])
Z([[7],[3,'tabs']])
Z([[7],[3,'myDataList']])
Z([3,'index'])
Z([3,'data-list'])
Z([[6],[[7],[3,'slotNames']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'length']])
Z([3,'scroll-list'])
Z([3,'true'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[7],[3,'item']])
Z(z[5])
Z([[7],[3,'index']])
Z([[7],[3,'wxAvatarUrl']])
Z([[7],[3,'activeType']])
Z(z[17])
Z(z[5])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'loading']],[[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'updating']]])
Z([3,'super_loading full_page'])
Z([[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'error']])
Z([3,'refreshPage'])
Z([3,'重试'])
Z([[6],[[7],[3,'errCode']],[[7],[3,'index']]])
Z([3,'网络有点慢哦，请点击重试'])
Z([1,true])
Z([3,'goHome'])
Z([3,'去逛逛'])
Z([3,'这里什么也没有哦'])
Z(z[31])
Z([[7],[3,'userInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_4=true;
var x=['./pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_4_1()
var fAE=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,fAE)
var cBE=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var hCE=_mz(z,'tabs',['bind:switchTab',4,'rd',1,'slotNames',2,'tabStyle',3,'titleList',4],[],e,s,gg)
var oDE=_v()
_(hCE,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_mz(z,'view',['class',11,'slot',1],[],lGE,oFE,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,13,lGE,oFE,gg)){bKE.wxVkey=1
var oLE=_mz(z,'scroll-view',['class',14,'scrollY',1],[],lGE,oFE,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,16,lGE,oFE,gg)){xME.wxVkey=1
var oNE=_mz(z,'group-detail',['groupList',17,'rd',1,'type',2,'wxAvatarUrl',3],[],lGE,oFE,gg)
_(xME,oNE)
}
else{xME.wxVkey=2
var fOE=_mz(z,'prize-detail',['activeType',21,'prizeList',1,'rd',2],[],lGE,oFE,gg)
_(xME,fOE)
}
xME.wxXCkey=1
xME.wxXCkey=3
xME.wxXCkey=3
_(bKE,oLE)
}
else{bKE.wxVkey=2
var cPE=_v()
_(bKE,cPE)
if(_oz(z,24,lGE,oFE,gg)){cPE.wxVkey=1
var hQE=_n('view')
_rz(z,hQE,'class',25,lGE,oFE,gg)
_(cPE,hQE)
}
else if(_oz(z,26,lGE,oFE,gg)){cPE.wxVkey=2
var oRE=_mz(z,'error',['bind:confirm',27,'confirmText',1,'errCode',2,'errText',3,'isFull',4],[],lGE,oFE,gg)
_(cPE,oRE)
}
else{cPE.wxVkey=3
var cSE=_mz(z,'error',['bind:confirm',32,'confirmText',1,'errText',2,'isFull',3],[],lGE,oFE,gg)
_(cPE,cSE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
cPE.wxXCkey=3
}
bKE.wxXCkey=1
bKE.wxXCkey=3
bKE.wxXCkey=3
_(aHE,eJE)
return aHE
}
oDE.wxXCkey=4
_2z(z,9,cEE,e,s,gg,oDE,'item','index','index')
_(cBE,hCE)
_(r,cBE)
var oTE=_n('user-info')
_rz(z,oTE,'userInfoData',36,e,s,gg)
_(r,oTE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'] = [$gwx70_XC_4, './pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'] = $gwx70_XC_4( './pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/index/index.wxss'] = setCssToHead([".",[1],"my_page,body{height:100%}\n.",[1],"my_page{box-sizing:border-box}\n.",[1],"super_loading{overflow:hidden;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"super_loading.",[1],"full_page{position:fixed;top:0;right:0;bottom:0;left:0;z-index:301}\n.",[1],"super_loading:after{content:\x22\x22;height:",[0,100],";width:",[0,100],";background-image:url(https://img12.360buyimg.com/img/jfs/t1/141088/8/9601/24284/5f73185aEe8a42163/7341d3c06c6fb211.gif);background-size:100% 100%;border-radius:100%}\n.",[1],"data-list{padding-top:",[0,80],";box-sizing:border-box;overflow:hidden}\n.",[1],"data-list,.",[1],"data-list .",[1],"scroll-list{position:relative;height:100%}\n.",[1],"empty{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"empty_pic{width:",[0,308],";height:",[0,308],";margin-top:",[0,266],";margin-bottom:",[0,28],";background-image:url(https://img12.360buyimg.com/img/s924x924_jfs/t1/119466/37/17686/162062/5f719530E38b6c043/59b0e93706f7e7a5.png);background-size:100% 100%}\n.",[1],"empty_text{font-family:PingFangSC-Regular;font-size:",[0,30],";line-height:",[0,30],";letter-spacing:0;text-align:center;color:#bfbfbf}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/glb_secondpage/fission_record/pages/index/index.wxss:1:10)",{path:"./pages/marketing/glb_secondpage/fission_record/pages/index/index.wxss"});
}