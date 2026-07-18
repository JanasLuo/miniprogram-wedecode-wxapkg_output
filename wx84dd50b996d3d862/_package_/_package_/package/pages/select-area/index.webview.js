$gwx5_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_28 || [];
function gz$gwx5_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'search-container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'search-box'])
Z([3,'search-input-box'])
Z([3,'search-icon'])
Z([3,'searchClick'])
Z([3,'search-input'])
Z([3,'请输入地址'])
Z([3,'search-input--placeholder'])
Z([[2,'!'],[[7],[3,'keyWord']]])
Z([3,'search-result'])
Z([[7],[3,'recommendList']])
Z([3,'index'])
Z([3,'selectLocation'])
Z([3,'search-result-option'])
Z([[7],[3,'item']])
Z([3,'recommend'])
Z([3,'option__title'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'addr']],[3,'length']],[1,1]])
Z([3,'option__desc'])
Z([a,[[6],[[7],[3,'item']],[3,'addr']]])
Z([[2,'==='],[[7],[3,'currentRegin']],[1,'jingnei']])
Z(z[13])
Z([[7],[3,'jingNeiList']])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'jingnei'])
Z(z[20])
Z([a,z[21][1]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'address']],[3,'length']],[1,1]])
Z(z[23])
Z([a,[[6],[[7],[3,'item']],[3,'address']]])
Z([[2,'==='],[[7],[3,'currentRegin']],[1,'jingwai']])
Z(z[13])
Z([[7],[3,'jingWaiList']])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'jingwai'])
Z(z[20])
Z([a,z[21][1]])
Z(z[23])
Z([a,z[21][1]])
Z([[7],[3,'selectPopShow']])
Z([3,'popup-box'])
Z([3,'popup-wrap'])
Z([3,'popup__title popup__center'])
Z([3,'选择位置'])
Z([[7],[3,'reginItems']])
Z([3,'key'])
Z([3,'selectRegin'])
Z([3,'popup__option popup__center'])
Z(z[18])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'closePop'])
Z([3,'popup__option popup__option__cancel popup__center'])
Z([3,'取消'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_28=true;
var x=['./package/pages/select-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_28_1()
var oRL=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,oRL)
var cSL=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var lUL=_n('view')
_rz(z,lUL,'class',5,e,s,gg)
var aVL=_n('view')
_rz(z,aVL,'class',6,e,s,gg)
var tWL=_n('view')
_rz(z,tWL,'class',7,e,s,gg)
_(aVL,tWL)
var eXL=_mz(z,'input',['bindinput',8,'class',1,'placeholder',2,'placeholderClass',3],[],e,s,gg)
_(aVL,eXL)
_(lUL,aVL)
_(cSL,lUL)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,12,e,s,gg)){oTL.wxVkey=1
var bYL=_n('view')
_rz(z,bYL,'class',13,e,s,gg)
var oZL=_v()
_(bYL,oZL)
var x1L=function(f3L,o2L,c4L,gg){
var o6L=_mz(z,'view',['bindtap',16,'class',1,'data-item',2,'data-type',3],[],f3L,o2L,gg)
var o8L=_n('view')
_rz(z,o8L,'class',20,f3L,o2L,gg)
var l9L=_oz(z,21,f3L,o2L,gg)
_(o8L,l9L)
_(o6L,o8L)
var c7L=_v()
_(o6L,c7L)
if(_oz(z,22,f3L,o2L,gg)){c7L.wxVkey=1
var a0L=_n('view')
_rz(z,a0L,'class',23,f3L,o2L,gg)
var tAM=_oz(z,24,f3L,o2L,gg)
_(a0L,tAM)
_(c7L,a0L)
}
c7L.wxXCkey=1
_(c4L,o6L)
return c4L
}
oZL.wxXCkey=2
_2z(z,14,x1L,e,s,gg,oZL,'item','index','index')
_(oTL,bYL)
}
else if(_oz(z,25,e,s,gg)){oTL.wxVkey=2
var eBM=_n('view')
_rz(z,eBM,'class',26,e,s,gg)
var bCM=_v()
_(eBM,bCM)
var oDM=function(oFM,xEM,fGM,gg){
var hIM=_mz(z,'view',['bindtap',29,'class',1,'data-item',2,'data-type',3],[],oFM,xEM,gg)
var cKM=_n('view')
_rz(z,cKM,'class',33,oFM,xEM,gg)
var oLM=_oz(z,34,oFM,xEM,gg)
_(cKM,oLM)
_(hIM,cKM)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,35,oFM,xEM,gg)){oJM.wxVkey=1
var lMM=_n('view')
_rz(z,lMM,'class',36,oFM,xEM,gg)
var aNM=_oz(z,37,oFM,xEM,gg)
_(lMM,aNM)
_(oJM,lMM)
}
oJM.wxXCkey=1
_(fGM,hIM)
return fGM
}
bCM.wxXCkey=2
_2z(z,27,oDM,e,s,gg,bCM,'item','index','index')
_(oTL,eBM)
}
else if(_oz(z,38,e,s,gg)){oTL.wxVkey=3
var tOM=_n('view')
_rz(z,tOM,'class',39,e,s,gg)
var ePM=_v()
_(tOM,ePM)
var bQM=function(xSM,oRM,oTM,gg){
var cVM=_mz(z,'view',['bindtap',42,'class',1,'data-item',2,'data-type',3],[],xSM,oRM,gg)
var hWM=_n('view')
_rz(z,hWM,'class',46,xSM,oRM,gg)
var oXM=_oz(z,47,xSM,oRM,gg)
_(hWM,oXM)
_(cVM,hWM)
var cYM=_n('view')
_rz(z,cYM,'class',48,xSM,oRM,gg)
var oZM=_oz(z,49,xSM,oRM,gg)
_(cYM,oZM)
_(cVM,cYM)
_(oTM,cVM)
return oTM
}
ePM.wxXCkey=2
_2z(z,40,bQM,e,s,gg,ePM,'item','index','index')
_(oTL,tOM)
}
oTL.wxXCkey=1
_(r,cSL)
var hQL=_v()
_(r,hQL)
if(_oz(z,50,e,s,gg)){hQL.wxVkey=1
var l1M=_n('view')
_rz(z,l1M,'class',51,e,s,gg)
var a2M=_n('view')
_rz(z,a2M,'class',52,e,s,gg)
var t3M=_n('view')
_rz(z,t3M,'class',53,e,s,gg)
var e4M=_oz(z,54,e,s,gg)
_(t3M,e4M)
_(a2M,t3M)
var b5M=_v()
_(a2M,b5M)
var o6M=function(o8M,x7M,f9M,gg){
var hAN=_mz(z,'view',['bindtap',57,'class',1,'data-item',2],[],o8M,x7M,gg)
var oBN=_oz(z,60,o8M,x7M,gg)
_(hAN,oBN)
_(f9M,hAN)
return f9M
}
b5M.wxXCkey=2
_2z(z,55,o6M,e,s,gg,b5M,'item','index','key')
var cCN=_mz(z,'view',['bindtap',61,'class',1],[],e,s,gg)
var oDN=_oz(z,63,e,s,gg)
_(cCN,oDN)
_(a2M,cCN)
_(l1M,a2M)
_(hQL,l1M)
}
hQL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/select-area/index.wxml'] = [$gwx5_XC_28, './package/pages/select-area/index.wxml'];else __wxAppCode__['package/pages/select-area/index.wxml'] = $gwx5_XC_28( './package/pages/select-area/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['package/pages/select-area/index.wxss'] = setCssToHead(["body{background-color:#fff}\n.",[1],"search-container{box-sizing:border-box;height:100vh;padding-top:",[0,80],";position:relative;width:100vw}\n.",[1],"search-box{background-color:#fff;height:",[0,80],";-webkit-justify-content:space-between;justify-content:space-between;left:0;padding:0 ",[0,40],";position:fixed;top:0}\n.",[1],"search-box,.",[1],"search-input-box{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;width:100%}\n.",[1],"search-input-box{background:#f7f8fc;border-radius:",[0,32],";color:#828ca0;font-size:",[0,24],";height:",[0,64],";padding:0 ",[0,20],"}\n.",[1],"search-icon{background:url(\x22http://www3.autoimg.cn/lightapp/g27/M0B/1F/B2/autohomecar__ChxkmWGH3LyAU-c7AAACxEc1EJk355.png\x22) no-repeat;background-size:100%;height:",[0,24],";margin-right:",[0,10],";width:",[0,24],"}\n.",[1],"search-input{-webkit-flex:1;flex:1;height:100%;width:100%}\n.",[1],"search-input--placeholder{color:#828ca0;font-size:",[0,24],"}\n.",[1],"search-select{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:700;height:",[0,60],";margin-right:",[0,40],"}\n.",[1],"search-arrow{background:url(\x22http://www3.autoimg.cn/lightapp/g22/M02/9B/1E/autohomecar__ChsEd1_Zz7-AH78IAAAAumn1aCc821.png\x22) no-repeat;background-size:100%;height:",[0,16],";margin-left:",[0,6],";width:",[0,16],"}\n.",[1],"search-clear{border:",[0,1]," solid #c5cad4;border-radius:",[0,8],";color:#606266;font-size:",[0,28],";height:",[0,60],";line-height:",[0,60],";text-align:center;width:",[0,98],"}\n.",[1],"search-result{box-sizing:border-box;padding:0 ",[0,40],"}\n.",[1],"search-result-option{border-bottom:",[0,1]," solid rgba(230,235,245,.8);padding:",[0,24]," 0}\n.",[1],"option__title{-webkit-align-items:center;align-items:center;color:#111e36;display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:700;height:",[0,32],";line-height:",[0,32],"}\n.",[1],"option__desc{color:#7e8da6;font-size:",[0,24],";height:",[0,24],";margin-top:",[0,16],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"popup-box{-webkit-align-items:flex-end;align-items:flex-end;background:rgba(0,0,0,.3);display:-webkit-flex;display:flex;height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:100}\n.",[1],"popup-wrap{background-color:#fff;border-radius:",[0,20]," ",[0,20]," 0 0;width:100%}\n.",[1],"popup__center{-webkit-align-items:center;align-items:center;color:#111e36;display:-webkit-flex;display:flex;font-size:",[0,32],";-webkit-justify-content:center;justify-content:center}\n.",[1],"popup__title{font-weight:700;height:",[0,80],"}\n.",[1],"popup__option{height:",[0,100],"}\n.",[1],"popup__option__cancel{border-top:",[0,8]," solid #f8f9fc;margin-bottom:",[0,60],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./package/pages/select-area/index.wxss:1:1)",{path:"./package/pages/select-area/index.wxss"});
}