$gwx29_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_16 || [];
function gz$gwx29_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'group-page'])
Z([3,'group-upload-container'])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'群二维码']],[[8],'target',[1,'groupQRCode']]],[[8],'qrCode',[[6],[[7],[3,'groupInfo']],[3,'groupQRCode']]]],[[8],'required',[[7],[3,'required']]]],[[8],'isGroup',[1,true]]])
Z([3,'upload-item'])
Z([[9],[[9],[[9],[[8],'title',[1,'影迷会长微信二维码']],[[8],'target',[1,'personalQRCode']]],[[8],'qrCode',[[6],[[7],[3,'groupInfo']],[3,'personalQRCode']]]],[[8],'isGroup',[1,false]]])
Z(z[4])
Z([3,'onInput'])
Z([3,'textarea-container'])
Z([3,'备注'])
Z([3,'100'])
Z([3,'comment'])
Z([3,''])
Z([3,'12rpx'])
Z([[6],[[7],[3,'groupInfo']],[3,'comment']])
Z(z[4])
Z([[7],[3,'isGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_16=true;
var x=['./pages/fansClub/pages/user/group.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["upload-item"]=function(e,s,r,gg){
var z=gz$gwx29_XC_16_1()
var b=x[0]+':upload-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/user/group.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,16,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_16_1()
var bCF=e_[x[0]].j
var oDF=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var xEF=_n('view')
_rz(z,xEF,'class',2,e,s,gg)
var oFF=_v()
_(xEF,oFF)
var fGF=_oz(z,4,e,s,gg)
var cHF=_gd(x[0],fGF,e_,d_)
if(cHF){
var hIF=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oFF.wxXCkey=3
cHF(hIF,hIF,oFF,gg)
gg.f=cur_globalf
}
else _w(fGF,x[0],1,418)
var oJF=_v()
_(xEF,oJF)
var cKF=_oz(z,6,e,s,gg)
var oLF=_gd(x[0],cKF,e_,d_)
if(oLF){
var lMF=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oJF.wxXCkey=3
oLF(lMF,lMF,oJF,gg)
gg.f=cur_globalf
}
else _w(cKF,x[0],1,579)
_(oDF,xEF)
var aNF=_mz(z,'fans-textarea',['catchinput',7,'containerClass',1,'label',2,'maxlength',3,'name',4,'placeholder',5,'radius',6,'value',7],[],e,s,gg)
_(oDF,aNF)
_(r,oDF)
_ic(x[1],e_,x[0],e,s,r,gg);
bCF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/group.wxml'] = [$gwx29_XC_16, './pages/fansClub/pages/user/group.wxml'];else __wxAppCode__['pages/fansClub/pages/user/group.wxml'] = $gwx29_XC_16( './pages/fansClub/pages/user/group.wxml' );
	;__wxRoute = "pages/fansClub/pages/user/group";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/user/group.js";define("pages/fansClub/pages/user/group.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t},e=getApp(),r=require("../scripts/utils");e.MoviePage({data:{groupInfo:{comment:"",groupQRCode:"",personalQRCode:""},groupStatus:0,disabled:!1,required:!1},mode:"create",onLoad:function(t){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function o(n,a){try{var i=e[n](a),s=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(s).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function r(){return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e.fanActivityItemId=t.fanActivityItemId,e.groupStatus=t.groupStatus,e.fetchGroupInfo(),r.next=5,require.async("../../../../pages/reviewsub/scripts/_uploadImage").catch((function(t){e.reportError(t)}));case 5:e._uploadImage=r.sent;case 6:case"end":return r.stop()}}),r,e)})))()},onSubmit:function(o){var n=this;this.setData({disabled:!0});var a=Object.assign({},this.data).groupInfo,i=this.mode,s=this.fanActivityItemId,u=o.detail.value.comment,c=void 0===u?"":u,d=void 0;return a.groupQRCode?r.calStrLen(c)>100&&(d="备注已超出100字"):(d="请填写群二维码",this.setData({required:!0})),d?(this.toast(d),void this.setData({disabled:!1})):e.request().post("/api/planetplus/home/group/"+i+".json").header({"content-type":"application/x-www-form-urlencoded",token:e.$user&&e.$user.token}).send(t({fanActivityItemId:s},a)).proxyhost("fansclub").end().then((function(t){var e=t.body,r=e.success,o=e.alertMsg,a=e.code,u=e.errMsg;e.data,r?n.toast(("create"===i?"创建":"修改")+"成功",1e3,(function(){return wx.redirectTo({url:"./group-info?fanActivityItemId="+s})})):(o&&(n.setData({disabled:!1}),n.toast(o)),u&&(n.setData({disabled:!1}),n.reportError({messagge:u,code:a,fanActivityItemId:s,mode:i})))})).catch(this.handleError)},onUpload:function(t){var r=this,o=(t.detail.data,this.data.groupInfo),n=t.currentTarget.dataset;n&&0!==Object.keys(n).length&&e.wx2promiseify(wx.chooseImage,{count:1}).then((function(t){var e=t.tempFilePaths;e&&1===e.length&&r._uploadImage(e[0]).then((function(t){if(!t)throw new Error("影迷会-图片上传失败");o[n.target]=t,r.setData({groupInfo:o}),r.toast("上传成功")})).catch(r.handleError)}))},fetchGroupInfo:function(){var t=this;e.request().get("/api/planetplus/home/group/query.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).query({fanActivityItemId:this.fanActivityItemId}).proxyhost("fansclub").end().then((function(r){var o=r.body,n=o.success,a=o.alertMsg,i=(o.code,o.errMsg,o.data);if(n){var s=void 0===i?{}:i;return s.groupQRCode?(t.mode="update",e.title("编辑群组")):t.mode="create",void t.setData({groupInfo:s,groupStatus:t.groupStatus},(function(){e.emit("changeTextareaInfo",s.comment||"")}))}a&&t.toast(a)})).catch(this.reportError)},onInput:function(t){var e=this.data.groupInfo;e.comment=t.detail,this.setData({groupInfo:e})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/user/group.js'});require("pages/fansClub/pages/user/group.js");