$gwx86_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_14 || [];
function gz$gwx86_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]])
Z([3,'business-card'])
Z([[2,'&&'],[[7],[3,'tipsInfo']],[[6],[[7],[3,'tipsInfo']],[3,'title']]])
Z([[6],[[7],[3,'BusinessType']],[3,'TRAIN']])
Z([[7],[3,'tipsInfo']])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([1,true])
Z([[7],[3,'showChineseCalendar']])
Z([[7],[3,'startDate']])
Z([3,'search-option'])
Z([3,'selectTrainType'])
Z([3,'search-train-type'])
Z([3,'train-type-checkbox'])
Z([[2,'?:'],[[7],[3,'isHighSpeedRail']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z([3,'train-type-title'])
Z([3,'高铁动车'])
Z([3,'selectStudent'])
Z(z[16])
Z(z[17])
Z([[2,'?:'],[[7],[3,'isStudent']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z(z[19])
Z([3,'学生票'])
Z([3,'search'])
Z([3,'search-btn'])
Z([a,[[2,'?:'],[[7],[3,'isStudent']],[1,'学生票搜索'],[1,'搜索']]])
Z([3,'clearHistory'])
Z([3,'selectHistory'])
Z(z[3])
Z([[7],[3,'searchHistory']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_14=true;
var x=['./traffic-home/pages/index/components/tab-train/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_14_1()
var lMM=_v()
_(r,lMM)
if(_oz(z,0,e,s,gg)){lMM.wxVkey=1
var aNM=_n('view')
_rz(z,aNM,'class',1,e,s,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,2,e,s,gg)){tOM.wxVkey=1
var ePM=_mz(z,'business-tip',['business',3,'tips',1],[],e,s,gg)
_(tOM,ePM)
}
var bQM=_mz(z,'search-city',['bind:pickCityFrom',5,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(aNM,bQM)
var oRM=_mz(z,'search-calendar',['bind:pickDate',10,'bottomLine',1,'showLunar',2,'startDate',3],[],e,s,gg)
_(aNM,oRM)
var xSM=_n('view')
_rz(z,xSM,'class',14,e,s,gg)
var oTM=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var fUM=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(oTM,fUM)
var cVM=_n('text')
_rz(z,cVM,'class',19,e,s,gg)
var hWM=_oz(z,20,e,s,gg)
_(cVM,hWM)
_(oTM,cVM)
_(xSM,oTM)
var oXM=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var cYM=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(oXM,cYM)
var oZM=_n('text')
_rz(z,oZM,'class',25,e,s,gg)
var l1M=_oz(z,26,e,s,gg)
_(oZM,l1M)
_(oXM,oZM)
_(xSM,oXM)
_(aNM,xSM)
var a2M=_mz(z,'view',['bind:tap',27,'class',1],[],e,s,gg)
var t3M=_oz(z,29,e,s,gg)
_(a2M,t3M)
_(aNM,a2M)
var e4M=_mz(z,'search-history',['bind:clearHistory',30,'bind:selectHistory',1,'business',2,'searchHistory',3],[],e,s,gg)
_(aNM,e4M)
tOM.wxXCkey=1
tOM.wxXCkey=3
_(lMM,aNM)
}
lMM.wxXCkey=1
lMM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = [$gwx86_XC_14, './traffic-home/pages/index/components/tab-train/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = $gwx86_XC_14( './traffic-home/pages/index/components/tab-train/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxss'] = setCssToHead([".",[1],"business-card{background-color:#fff;border-radius:0 0 ",[0,26]," ",[0,26],";display:flex;flex-direction:column;margin-left:",[0,18],";margin-right:",[0,18],"}\n.",[1],"search-btn{background:#ffd100;border-radius:",[0,45],";color:rgba(0,0,0,.84);font-family:PingFang SC;font-size:",[0,30],";font-weight:700;height:",[0,90],";line-height:",[0,90],";margin:",[0,36]," ",[0,36]," ",[0,30],";text-align:center}\n.",[1],"search-option{display:flex;justify-content:space-between;margin-left:",[0,36],";margin-right:",[0,36],";margin-top:",[0,36],"}\n.",[1],"search-option .",[1],"search-train-type{align-items:center;display:flex;height:",[0,33],"}\n.",[1],"search-train-type .",[1],"train-type-checkbox{height:",[0,30],";margin-bottom:",[0,1],";margin-right:",[0,13],";width:",[0,30],"}\n.",[1],"search-train-type .",[1],"train-type-title{color:rgba(0,0,0,.72);font-family:PingFang SC;font-size:",[0,24],";font-weight:400;line-height:",[0,33],"}\n",],undefined,{path:"./traffic-home/pages/index/components/tab-train/index.wxss"});
}