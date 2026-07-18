var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		__wxAppCode__['packages/async-feature-ext/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		__wxAppCode__['packages/async-feature-ext/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/components/account/user-authorize/index","c":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/components/account/user-authorize/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/index.json'] = {"component":true,"usingComponents":{"a":"./components/share-activity-sheet-item/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"../../../../@vant/weapp/dist/button/index","e":"../../../../@vant/weapp/dist/action-sheet/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/async-feature-ext/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y/gc/components/sku/index","b":"/packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.json'] = {"component":true,"usingComponents":{"a":"./../statcenter/goods-showcase/Widget","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","c":"./components/goods-showcase-item/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/layout/layout","b":"/@y/dt/src/captain/layout/layout-item","c":"/@y/dt/src/captain/item-card/index","d":"/@y-open/vt/dist/list/index","e":"./components/ump-tags/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"./../goods-recommend/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.json'] = {"component":true,"usingComponents":{"a":"./../components/MessageContactButton","b":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","c":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/overlay/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/components/platform-coupon-pop/index","b":"/packages/async-minor/components/collect-tip/index","c":"/packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index","d":"/packages/async-minor/components/ump/collect-gift/entry-in-homepage/index","e":"/packages/async-minor/components/scene-market-subscribe/index","f":"/packages/async-minor/components/shop-pop-manager/index","g":"/packages/async-minor/components/bi-list-icon/index","h":"/packages/async-main/components/account/inject-protocol/index","i":"/packages/async-minor/components/ump/marketing-page/icon/index","j":"/packages/async-minor/components/showcase/components/lottery-code-icon/index","k":"/ext-tee-wsc-dc/extensions/feature-cloud/widgets/rt/DialogContent","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","d":"_","e":"_","f":"_","g":"_","h":"_","i":"_","j":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y/ppt/lib/user-authorize/popup","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-feature-ext/components/showcase/components/share-feature/index","b":"/packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index","c":"./../../ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton","d":"./../widgets/rt/FloatingNavBg","e":"./../widgets/rt/SubItem","f":"./../../wsc-tee-dc-live-pop-local/rt/Main","g":"/@y-open/vt/dist/popup/index.weapp","h":"./../components/live-item/index","i":"./../components/panel-item/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.json'] = {"component":true,"usingComponents":{"a":"./../../../ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton","b":"./FloatingNavBg","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../../ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./../../../wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/dialog/index/index","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.json'] = {"component":true,"usingComponents":{"a":"./../../../components/icon-option/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.json'] = {"component":true,"usingComponents":{"a":"./CubeTabPoster","b":"./CubeTabPromote","c":"./CloudSalesmanSharePopupCustomTabContent","d":"/@y-open/vt/dist/tabs/index","e":"/@y-open/vt/dist/tab/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"/@y-open/vt/dist/button/index.weapp","d":"/packages/async-tee/@y-open/vt/dist/swipe/index","e":"/packages/async-tee/@y-open/vt/dist/swipe-item/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_","e":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.json'] = {"component":true,"usingComponents":{"a":"./CubeHeader","b":"./CubeTabContainer","c":"./../cube-footer/rt/index","d":"./../main-frame/rt/index","e":"./CloudSalesmanSharePopup","f":"./CloudSalesmanSharePopupHeader","g":"./CloudSalesmanSharePopupTabs","h":"./CloudSalesmanSharePopupFooter","i":"./../../components/earn-icon/index","j":"./../../components/tax-sign-pop/index","k":"./../../components/new-begin-pop/index","l":"./../../components/poster-pop/index","m":"./../../components/assistant-pop/index","n":"./../../components/promote-tip/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx59 || [];
__WXML_GLOBAL__.ops_set.$gwx59=z;
__WXML_GLOBAL__.ops_init.$gwx59=true;
var nv_require=function(){var nnm={"p_./packages/async-feature-ext/@vant/weapp/dist/button/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml']={};
f_['./packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml']['utils']();

f_['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/async-feature-ext/@vant/weapp/dist/button/index.wxs");
f_['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/async-feature-ext/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx59();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("packages/async-feature-ext/c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.ids=[13],exports.modules={"/TR5":function(e,t,n){n.d(t,"a",function(){return u});var i=n("Fcif"),a=n("9ZMt"),r=n("MLLI"),o=n("Q56H"),s=n("2wjL"),c=n("z9IR"),u=e=>{var{kdtId:t,buyerId:n,query:u,route:d,appName:l,appVersion:p}=e,{getExtConfigSync:g,getEnterOptionsSync:f,getLaunchOptionsSync:m}=a.default.$native;if(g){var h=g(),v=(()=>{if(m){var{scene:e}=m()||{};return e||"空"}return"无"})(),b=u&&JSON.stringify(u),y=["差异化应用："+(l||""),"差异化版本："+(p||""),"小程序版本号："+(h.userVersion||""),"场景值："+v,"页面路径",d],w={};if(b&&"{}"!==b&&y.push("页面参数",b),w.useRanta=!0,w.extConfig=h,w.kdtId=t,w.page=d,w.query=u,w.pagePath=s.a.add(d,Object(i.a)({},u)),w.system=Object(r.b)(),w.userId=(n||0).toString(4),f){var{path:O,query:I}=f();w.enterPath=s.a.add(O,Object(i.a)({},I))}c.a.confirm({title:"小程序信息",message:y.join("\n"),confirmButtonText:"复制链接",showCancelButton:!1}).then(()=>{Object(o.b)(JSON.stringify(w)),c.a.close()}).catch(()=>{c.a.close()})}}},"/e9d":function(e,t,n){n.d(t,"a",function(){return c});var i=n("AGZf"),a=n("9ZMt"),r=n("US/N"),o=n("YeA1"),{dmc:s}=Object(o.a)();function c(){a.default.$native.scanCode({onlyFromCamera:!0,scanType:"barCode",success:e=>{var t,{result:n}=e;(t={barcode:n},Object(r.default)({path:"/wsctrade/scancodebuy/goodsquery/list-by-barcode.json",query:t}).catch(e=>{var{msg:t}=e;i.a.fail(t)})).then(function(e){void 0===e&&(e={});var{successList:t=[]}=e,a=t[0];0===t.length?i.a.fail("商品条码未录入，请联系营业员"):t.length>1?s.navigate("Search",{q:n,searchType:2}):s.navigate("GoodsDetail",{alias:a.alias})})}})}},"07Mu":function(e,t,n){n.d(t,"a",function(){return a});var i=n("US/N");function a(e){return Object(i.default)({method:"GET",path:"/wscstatcenter/recommend/float-goods.json",data:e,errorMsg:"获取商品悬浮窗图标信息错误",config:{noQuery:!0},options:{useCdn:!0}})}},"2p7Y":function(e,t,n){n.d(t,"a",function(){return i});var i=function(e){return void 0===e&&(e={}),e.availableCouponActIds&&e.availableCouponActIds.length?e.availableCouponActIds[0]:null}},"52j6":function(e,t,n){n.d(t,"a",function(){return l});var i=n("NHEX"),a=n.n(i),r=n("5Xe+"),o=n.n(r),s=n("9ZMt"),c=n("tS13"),u=n("nTO+"),d=function(){return(d=Object.assign||function(e){for(var t,n=1,i=arguments.length;n<i;n++)for(var a in t=arguments[n])Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e}).apply(this,arguments)},l=function(e){var t=e.logParams,n=e.goodsCombineInfoBizSku,i=e.sku,r=e.submitData,l=e.goods,p=e.multistore,g=e.kdtId,f=r.skuScene,m=r.skuData,h=r.pluginsResult,v=r.activityInfo,b={dcPs:a()(t,"context.dc_ps",""),biz_trace_point_ext:JSON.stringify(d(d(d({},t.context),t.plat),{platform:s.default.getEnv(),uuid:t.user.uuid||"",userId:t.user.li||""}))},y=n.isCombo,w=n.comboGroupModels,O=n.comboType,I=i||{},j=I.activityType,S=I.activityId,k=I.activityAlias,_=I.activitySkuIds,P=void 0===_?[]:_,x=I.noneSku,T=a()(m,"selectedSkuComb.id");return f!==c.c.ADD_CART&&[6,2].includes(j)&&(x||P.includes(T))&&(v=v||{activityType:j,activityId:S,activityAlias:k}),Object(u.a)({skuData:m,pluginsResult:h,goodsExtra:b,activityInfo:v,goods:d(d({},o()(l,["id","supportUnconditionalReturn"])),{postage:0}),shop:{multistore:p,kdtId:g},combineGoodsData:{flag:f,isCombo:y,comboType:O,comboGroupModels:w}})}},"5HCC":function(e,t,n){n.d(t,"a",function(){return r});var i=n("NHEX"),a=n.n(i),r=function(e){var t=e.data,n=e.skuScene,i=e.goods,r=e.itemId;return{skuScene:n,activityName:a()(t,"itemActivitySpuModels[0].type",""),authScene:"add_shopping_car",skuOptions:{resetSku:(null==i?void 0:i.id)!==r},t:Date.now()}}},"7LtC":function(e,t,n){n.d(t,"d",function(){return i}),n.d(t,"c",function(){return a}),n.d(t,"a",function(){return r}),n.d(t,"b",function(){return o}),n.d(t,"e",function(){return s}),n.d(t,"f",function(){return c});var i="/wscstatcenter/recommend-showcase-page",a=[{title:"店铺热榜",iconUrl:"https://b.yzcdn.cn/public_files/49c98c9a4b9ee7070cda50774423b65e.png",backgroundImage:"https://b.yzcdn.cn/public_files/9fdadc51e3c57aa73cb2a4d35c5f687b.png",showCornerMark:!0,pathSuffix:"ranking",bizName:"g~hotGoods"},{title:"为你推荐",iconUrl:"https://b.yzcdn.cn/public_files/991bcb683a19c3cdb26fe11fbc5c3c79.png",showCornerMark:!1,pathSuffix:"recommend",bizName:"g~mayLike"},{title:"历史足迹",iconUrl:"https://b.yzcdn.cn/public_files/4a96aeb556b1b55dd5341b35db8df464.png",showCornerMark:!1,pathSuffix:"footmark",bizName:"g~history"}],r={"g~hotGoods":"GoodsShowcaseRanking","g~mayLike":"GoodsShowcaseRecommend","g~history":"GoodsShowcaseFootmark"},o=[1,8,9,3],s={1:[/^\/packages\/home\/dashboard/,/^\/packages\/tee-home|ext-home\/dashboard/],3:[/^\/packages\/home\/feature/,/^\/packages\/tee-home|ext-home\/feature/,/^\/packages\/home\/tab/,/^\/packages\/ext-home\/tab\/(one|two|three)/],8:[/^\/packages\/goods(:?-v\d+)?\//,/^pages\/goods\/detail/],9:[/^\/packages\/shop\/goods\/all/,/^\/packages\/shop\/goods\/group/,/^\/packages\/shop\/goods\/tag-list\/index/]},c={1:[/\/(v2|wscshop)\/(showcase\/)?(homepage|home)/],3:[/\/(v2|wscshop)\/(showcase\/)?feature(?!\/goods\/all)/],8:[/\/(v2|wscshop)\/(showcase\/)?(goods|seckill)(\/adv)?/,/\/wscgoods\/(detail|seckill)/,/\/pay\/wscgoods_order/],9:[/\/wscshop\/(tag|allgoods)/,/\/v2\/(showcase\/)?(tag|allgoods)/,/\/feature\/goods\/all/,/\/wscshop\/showcase\/tag/]}},"7oI0":function(e,t,n){n.d(t,"a",function(){return i});var i={tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},Avd2:function(e,t,n){n.d(t,"a",function(){return i});var i={button:"https://img01.yzcdn.cn/upload_files/2020/12/17/FizKPDD0KVrK9CBzRofDO1vBQURh.png",arrowUp:"https://img01.yzcdn.cn/upload_files/2020/11/24/FvpawPUa7evlstuYiwsFxDWrPrba.png",arrowDown:"https://img01.yzcdn.cn/images/salesman/common/guide-arrow-down.png",arrowViolentUp:"https://img01.yzcdn.cn/upload_files/2020/11/24/FvpawPUa7evlstuYiwsFxDWrPrba.png",arrowViolentDown:"https://img01.yzcdn.cn/upload_files/2020/11/24/FhWjW9qXlbE0w4HDQ6aHlYdX8nRk.png",arrowViolentLeftDown:"https://img01.yzcdn.cn/upload_files/2020/11/24/Ft-emTUjyW1Zm_f6tEdxnhSiaC36.png"}},B5X6:function(e,t,n){n.d(t,"a",function(){return a});var i=n("US/N"),a=()=>Object(i.default)({path:"/wscwxvideo/float-in-whitelist.json"})},CYhF:function(e,t,n){var i=n("7LtC");n.d(t,"Biz2Dmc",function(){return i.a}),n.d(t,"HAS_GOODS_SHOWCASE_PAGE_TYPES",function(){return i.b}),n.d(t,"SHOWCASE_ITEM_LIST",function(){return i.c}),n.d(t,"URL_PATTERN_MAP_MINI",function(){return i.e}),n.d(t,"URL_PATTERN_MAP_WEB",function(){return i.f});n("Vs3J")},CzId:function(e,t,n){n.d(t,"b",function(){return g}),n.d(t,"a",function(){return f}),n.d(t,"c",function(){return m});var i=n("Fcif"),a=n("+I+c"),r=n("US/N"),o=n("9ZMt"),s=n("AGZf"),c="UNSUPPORTED",u="NO_TEMPLATE",d=20001,l=["level","detail"];function p(e,t,n){var r=n||{},{level:o,detail:s}=r,c=Object(a.a)(r,l);try{var u=t&&(t.msg||t.message||t.errMsg||t);getApp().logger.skynetLog({message:"[消息订阅] "+e+(u?"："+u:""),level:o,extra:{bizName:"消息订阅",logName:e,logMsg:u},detail:Object(i.a)({},t,c,s)})}catch(e){}}function g(e){return Object(r.default)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function f(e){return Object(r.default)({path:"/v3/message/wechat-push/template.json",data:{scene:e}})}function m(e){var t,n,i,a,l;void 0===e&&(e={});var g=null==(t=e.templates)||null==(n=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:n.filter(e=>null==e?void 0:e.templateId),f=g.map(e=>e.templateId).slice(0,3);if(!o.default.$native.canIUse("requestSubscribeMessage")){return p("当前小程序基础库不支持订阅"),null==e.onFail||e.onFail({errCode:c,errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete())}if(!Array.isArray(f)||!f.length){return p("templates列表为空"),null==e.onFail||e.onFail({errCode:u,errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete())}var m=null;null!=(i=getApp().globalData.subscribeConf)&&i.mainSwitch&&(m=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800)),p("开始订阅",{templateIds:f}),null==(a=this.ctx)||null==(l=a.logger)||l.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}}),o.default.$native.requestSubscribeMessage({tmplIds:f,success:t=>{p("订阅成功",{res:t,templateIds:f});var n,i,{subscribePos:a,subscribeSource:o,deliveryWay:c}=e.onSelfLog||{},u=f.some(e=>"accept"===t[e]);if(u){e.noToast||s.a.success("订阅通知成功");var d,l,m=g.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(m.length)n=m,Object(r.default)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:n}}),null==(d=this.ctx)||null==(l=d.logger)||l.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}a&&(null==(i=this.ctx.logger)||i.log({et:"click",ei:(u?"accept":"reject")+"_msg_subscribe",en:(u?"接受":"拒绝")+"授权订阅小程序消息",params:{subscribe_pos:a,subscribe_source:o,delivery_way:c}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{p("订阅失败",t,{templateIds:f});var n,i="订阅微信通知失败";t.errMsg&&t.errMsg.indexOf("switched off")>-1?i="请在小程序设置中允许订阅消息":(null==t?void 0:t.errCode)===d&&(p("删除失效模板",t,{templateIds:f}),n=f,Object(r.default)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:n}})),e.noToast||Object(s.a)(i),null==e.onFail||e.onFail(t)},complete:()=>{m&&clearTimeout(m),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}},Dj8g:function(e,t,n){n.d(t,"b",function(){return r}),n.d(t,"c",function(){return o}),n.d(t,"e",function(){return s}),n.d(t,"a",function(){return c}),n.d(t,"d",function(){return u}),n.d(t,"f",function(){return d});var i=n("9ZMt"),a=n("882d");function r(e){if(!Array.isArray(e))throw new TypeError("Handlers stack must be an array!");for(var t of e)if("function"!=typeof t)throw new TypeError("Handler must be composed of functions!");return function(t){var n=-1;return function i(a){if(a<=n)return Promise.reject(new Error("next() called multiple times"));n=a;var r=e[a];a===e.length&&(r=t);if(!r)return Promise.resolve();try{return Promise.resolve(r(()=>i(a+1)))}catch(e){return Promise.reject(e)}}(0)}}var o=(e,t)=>e?"string"==typeof e?e:e.errMsg||e.message||e.msg||t:t;function s(e){return"ant"===i.default.getEnv()?Object(a.e)(e):new Promise((t,n)=>i.default.$native.downloadFile({url:e,success:e=>Object(a.e)(e.tempFilePath).then(t).catch(e=>{var t=o(e,"保存失败");return n(t.endsWith("auth deny")?"\b保存失败，未开启相册授权":t)}),fail:e=>n(o(e,"图片下载失败"))}))}function c(e){var t=e.map(e=>s(e));return Promise.all(t)}var u=()=>i.default.getEnv(),d=e=>{var{imgUrl:t,entrancePath:n,fallback:a,instance:r}=e;i.default.$native.downloadFile({url:t,success:e=>{i.default.$native.showShareImageMenu({path:e.tempFilePath,needShowEntrance:!0,entrancePath:n,success:()=>{},fail:e=>{r.monitor({msg:"赚字微信图片分享-调用SDK方法失败",err:e}),e&&"showShareImageMenu:fail cancel"===e.errMsg||a()}})},fail:e=>{r.monitor({msg:"赚字微信图片分享-图片下载失败",err:e}),a()}})}},Fzvb:function(e,t,n){n.d(t,"a",function(){return a});var i=function(e,t){for(var n=0;n<e.length;){for(var i=e[n],a=0;a<i.length;){if(i[a].id===t)return[e.length-1-n,a];a++}n++}return[-1,-1]},a=e=>{var{iconList:t,showGoodsDetail:n,instance:a}=e,r=i(t,"share"),o=i(t,"salesman"),s=i(t,"promote"),c=function(e){var{path:t}=e;return"packages/home/dashboard/index"===t}(a)?49:0;c=c;var u=[{content:"恭喜获得分享赚佣金权益，点击这里可以查看所有可推广商品和佣金",component:"downward-guide",imgUrl:"https://img01.yzcdn.cn/upload_files/2020/11/24/Fs70rEBwimWwru83H1y-iQfZbOg1.png",arrowType:o[1]>2?"arrowViolentDown":"arrowViolentLeftDown",bottom:100*o[0]+104+c+"px",imgStyle:{left:80*o[1]+2+"px",bottom:100*o[0]+c+6+"px",height:"90px",width:"90px"}}],d=[{content:"点击这里可以查看所有可推广商品和可提现金额",component:"downward-guide",imgUrl:"https://img01.yzcdn.cn/upload_files/2020/11/24/Fs70rEBwimWwru83H1y-iQfZbOg1.png",arrowType:o[1]>2?"arrowViolentDown":"arrowViolentLeftDown",bottom:100*o[0]+104+c+"px",imgStyle:{left:80*o[1]+2+"px",bottom:100*o[0]+c+6+"px",height:"90px",width:"90px"}}];return o[0]>=0&&d.unshift({content:"分享给好友，可赚取佣金",component:"downward-guide",imgUrl:"https://img01.yzcdn.cn/upload_files/2021/05/26/FpAMSN5m4y26ORqq-JR7MiCg9zN-.png",arrowType:r[1]>2?"arrowViolentDown":"arrowViolentLeftDown",bottom:100*r[0]+104+c+"px",imgStyle:{left:80*r[1]+2+"px",bottom:100*r[0]+c+6+"px",height:"90px",width:"90px"}}),s[0]>=0&&d.push({content:"点击这里可进入销售员专属推广页",component:"downward-guide",imgUrl:"https://img01.yzcdn.cn/upload_files/2020/11/24/FvwfYwf8CaldPoZNfAOWBvA0yGXj.png",arrowType:s[1]>2?"arrowViolentDown":"arrowViolentLeftDown",bottom:100*s[0]+104+c+"px",imgStyle:{left:80*s[1]+2+"px",bottom:100*s[0]+c+6+"px",height:"90px",width:"90px"}}),n?d:u}},G0wj:function(e,t,n){n.d(t,"a",function(){return d});var i=n("eijD"),a=n("9ZMt"),r=n("KDJo"),o=n("2xJD"),s=n("YehF"),c=n("US/N"),u=a.default.getApp(),d=function(){var e=Object(i.a)(function*(e){var t,{ctx:n,pageId:i,scene:a,subscribePage:d,subscribeType:l,authorizationType:p,windowType:g,options:f,supportRetail:m=!0}=e,{next:h}=f||{},v=u.globalData.hasSubscribedByApp||0;if(v&&v>=3)h();else{var b,y=yield Object(c.default)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:b}),w=Object(r.e)(y)&&!Object(o.c)(y),O=m&&(Object(s.f)(y)||Object(s.g)(y)||Object(s.b)(y));if(w||O){if(i||(w&&(i=3),O&&(i=5)),i&&a){var I=!1;try{I=(yield Object(c.default)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}))||!1}catch(e){}if(I){var j;try{j=yield function(e){return void 0===e&&(e={}),Object(c.default)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:i,scene:a,windowType:g,authorizationType:p})}catch(e){j=[]}if(j instanceof Array&&null!=(t=j||[])&&t.length)return new Promise((e,t)=>{var{onSuccess:a,onFail:r,onComplete:o,onShowTips:s,onCloseTips:m}=f;n.process.invoke("requestSubscribeMessagePush",{pageId:i,templates:j,onSuccess:t=>{var n,i;(a&&a(),!0===Object.values(t).some(e=>"accept"===e))?((e=>{Object(c.default)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:p}),null==(n=u.logger)||n.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:d,subscribe_type:l}}),e()):null==(i=u.logger)||i.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:d,subscribe_type:l}})},onFail:e=>{r&&r(),t(e)},onComplete:()=>{o&&o()},onShowTips:()=>{var e,t;s&&s(),t=v+1,u.globalData.hasSubscribedByApp=t,(e=>{Object(c.default)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:g}),null==(e=u.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:d,subscribe_type:l}})},onCloseTips:()=>{m&&m()}})});h()}else h()}else h();}else h()}});return function(t){return e.apply(this,arguments)}}()},LzxJ:function(e,t,n){n.d(t,"a",function(){return c}),n.d(t,"c",function(){return u}),n.d(t,"b",function(){return d}),n.d(t,"e",function(){return l}),n.d(t,"d",function(){return p});var i=n("Fcif"),a=n("jA1y"),r=getApp(),o={},s={},c=e=>Object(a.c)({path:"/wscshop/poster/feature.json",data:Object(i.a)({},e,{isV2:1})}),u=e=>s.activityAlias===e.activityAlias&&s.data?Promise.resolve(s.data):Object(a.c)({path:"/wscdeco/ump/activity/get-share-tag.json",method:"POST",data:e}).then(t=>{if(t)return s={activityAlias:e.activityAlias,data:t},t}),d=e=>o.kdtId===r.getKdtId()&&o.data?Promise.resolve(o.data):Object(a.c)({path:"/wscdeco/ump/activity/get-share-activity.json",data:e}).then(e=>{if(e)return o={kdtId:r.getKdtId(),data:e},e}),l=e=>Object(a.c)({path:"/wscdeco/ump/activity/join-share-activity.json",method:"POST",data:e}),p=e=>Object(a.c)({path:"/wscshop/showcase/share/getUltraCode.json",data:e})},"NY/N":function(e,t,n){n.d(t,"a",function(){return s});var i=n("Fcif"),a=n("JdrY"),r=n("US/N"),o=[a.h.HOME,a.h.GOODS_DETAIL,a.h.GOODS_GROUP,a.h.FEATURE];class s{constructor(){this.iconList=[]}getExtraIconList(e,t){return this.pageType=e,this.iconList.length=0,[this.getGoodsShowcaseIcon(t)]}getGoodsShowcaseIcon(e){return o.indexOf(this.pageType)>-1?Object(r.default)({path:"/wscstatcenter/recommend/float-goods.json",data:{kdtId:e,pageType:this.pageType}}).then(e=>{var{iconData:t}=e||{};return t&&this.setIcon({priority:a.b.GOODS_SHOWCASE,detail:Object(i.a)({},t,{independent:!0,navType:a.j.GOODS_SHOWCASE,customClass:"goods-showcase-icon"})}),t}).catch(e=>e):Promise.resolve()}processNavData(e){var{mainFloatingNav:t,subFloatingNavs:n=[]}=e,i=n.find(e=>e.navType===a.j.WECHAT_VIDEO);if(n=n.filter(e=>e.navType!==a.j.WECHAT_VIDEO),this.iconList.length){this.iconList.sort((e,t)=>t.priority-e.priority);var r=this.iconList.map(e=>e.detail);n.unshift(...r),t=t||{floatingMode:1,foldedIconUrl:"//img01.yzcdn.cn/public_files/2018/08/29/2e21a3be2d6815acc4bc915484733c78.png",unfoldedIconUrl:"//img01.yzcdn.cn/public_files/2018/08/29/6256e71064c9f5ebe30bdd796957ee7a.png"}}return{liveNav:i,mainFloatingNav:t,subFloatingNavs:n}}setIcon(e){if(void 0===e&&(e={}),this.isValid(e)){var{detail:t={}}=e;if(this.iconList.find(e=>e.detail.navType===t.navType))return;this.iconList.push(e)}}isValid(e){if(void 0===e&&(e={}),"[object Object]"!==Object.prototype.toString.call(e))throw new Error("添加的图标必须为一个对象类型");var{priority:t,detail:n}=e;if(void 0===t||void 0===n)throw new Error("添加的图标对象必须有优先级和详细信息");return!0}}},Nl8I:function(e,t,n){n.d(t,"f",function(){return i}),n.d(t,"d",function(){return r}),n.d(t,"e",function(){return s}),n.d(t,"b",function(){return u}),n.d(t,"c",function(){return d}),n.d(t,"a",function(){return l}),n.d(t,"g",function(){return p});var i=(e,t)=>{var n={share_cmpt:"savepictures",offlineId:t},{extra:i,promoteText:a}=e;return i&&i.alg&&(n.alg=i.alg),a&&(n.content="aiwriting"),n},a=(e,t)=>{if(void 0!==e)return e!==t&&t?(+t/100).toFixed(2)+"-"+(+e/100).toFixed(2):""+(+e/100).toFixed(2)},r=e=>{var t=void 0,{goodsPrice:n={},goodsActivityInfo:i,title:r="",alias:o="",id:s="",goodsId:c="",itemId:u="",picture:d="",goodsAlias:l="",pic:p="",profit:g=""}=e,{maxOriginPrice:f,minOriginPrice:m,maxPrice:h,minPrice:v,oldMaxPrice:b,oldMinPrice:y,originMaxPrice:w,originMinPrice:O}=n,I=a(v)||"",j=a(h,v)||"",S=a(b||f||w||h,y||m||O||v)||"",k=f&&f!==h;if(i){var{activityId:_=0,type:P=0,activityType:x=P,activityAlias:T="",activityName:U=""}=i;t={id:_,alias:T||e.activityAlias||"",type:x,name:U}}return{id:s||c||u,imgUrl:p||d,title:r,alias:l||o,profit:g,minActivityPriceText:I,realPriceText:j,originPriceText:S,hasActivityPrice:!!k,activityInfo:t}},o={1:"guide",2:"salesman"},s=e=>o[e],c={goods:"goodsDetail",item_promote:"salesmanPromote"},u=e=>c[e],d=(e,t)=>{var{id:n,goodsId:i,itemId:a,goodsAlias:r,alias:o}=e;return{bizScene:u(t),goodsAlias:r||o,goodsId:n||i||a}},l=e=>[new RegExp("^pages/goods/detail/index"),new RegExp("^packages/shop/salesman/promote/index"),new RegExp("^/wscgoods/detail"),new RegExp("^/wscsalesman/promotion/promote"),new RegExp("^/pay/wscgoods_order")].some(t=>t.test(e)),p=function(e,t){void 0===t&&(t="");var n=((e,t)=>{var{alias:n=""}=t;return""+e.split("/").filter(Boolean).join("")+n})(e.$getPageRoute(),e.$getPageQuery()),i=t.split("/").filter(Boolean).join("");return!t||n===i}},Oeeh:function(e,t,n){n.d(t,"a",function(){return a});var i=n("US/N"),a=function(e){void 0===e&&(e={});var t={success:!0},n=e.couponId;return n?Object(i.default)({path:"/wsctrade/order/detail/getVoucher.json",method:"POST",data:{activityId:n,bizName:"showcase",source:"wap_showcase"}}).then(function(){return t}).catch(function(){return t}):Promise.resolve(t)}},PlO7:function(e,t,n){n.d(t,"b",function(){return p});var i=n("Fcif"),a=n("JdrY"),r=n("US/N"),o=n("/duV"),s=Object(o.c)(),c={},u={9:0},d=null,l=-1;function p(){return Object(r.default)({path:"/wscdeco/weapp/WeappAccount/getWeixinVideoInfo.json"}).then(e=>e||{}).catch(()=>{})}function g(e){return void 0===e&&(e={}),{mainFloatingNav:Object(i.a)({},e.mainFloatingNav),subFloatingNavs:(e.subFloatingNavs||[]).map(e=>Object(i.a)({},e))}}t.a={getNavData(e,t,n){if(void 0===t&&(t=!1),!n)return Promise.resolve({});var i=function(e){return e===a.h.HOME||e===a.h.FEATURE||e===a.h.GOODS_DETAIL}(e);return n!==s&&function(e){s=e,d=null,l=-1,c={},u={9:0}}(n),new Promise(a=>{!d||void 0===c[e]||t||!i&&Date.now()-u[e]>12e4?function(e,t){var n={page_type:e,v:2,kdt_id:t,from:"weapp"};return Object(r.default)({path:"/wscdeco/showcase-api/floating_nav.json",data:n,options:{useCdn:!0}}).then(e=>e||{}).catch(()=>{})}(e,n).then(t=>{i||(u[e]=Date.now()),t&&0===t.value?(c[e]=!1,a({})):(c[e]=!0,a(g(d=t)))}):!1!==c[e]?a(g(d)):a({})})},getCartCount:e=>(void 0===e&&(e=!1),new Promise(t=>{l<0||e?Object(r.default)({path:"/wscshop/trade/cart/count.json"}).then(e=>{var{count:t}=e;return t||0}).catch(()=>{}).then(e=>{l=e,t(e)}):t(l)})),getPoster:e=>Object(r.default)({url:e}).then(e=>{var{imgUrl:t,img:n}=e;return t||n||""}),getWishCount:e=>Object(r.default)({path:"/v2/trade/wish/IsShowWishIcon.json?kdt_id="+e,method:"POST"}).then(e=>{var{wishGoodsTotal:t}=e;return t}),addCartCount(e){void 0===e&&(e=1),l+=e}}},Vs3J:function(e,t){},YVLg:function(e,t,n){n.d(t,"a",function(){return c});var i=n("Fcif"),a=n("Tewj"),r=n("Pz1p");var o=n("JdrY"),s=Object(r.b)()?84:50;class c{constructor(e,t,n,i,a){void 0===t&&(t=30),void 0===n&&(n=10),void 0===i&&(i=!1);var r=c.instanceMap[e];if(r)return r;this.ctx=a,this.id=e,this.base=t,this.gap=n,this.iconMap={},this.needSetWscIconController=i,c.instanceMap[this.id]=this}setBase(e){return this.base=e,this}addBase(e){return this.base+=e,this}setGap(e){return this.gap=e,this}getCurrentPageIds(){var e=getCurrentPages();return e[e.length-1].__wxExparserNodeId__}setIcon(e){if(e.type){if(this.needSetWscIconController)getApp().trigger("set-wsc-feature-floating-nav-"+this.getCurrentPageIds(),{priority:e.priority,height:e.height});return this.iconMap[e.type]&&(e.priority=e.priority||this.iconMap[e.type].priority||0,e.height=0===e.height?0:e.height||this.iconMap[e.type].height),Object.keys(this.iconMap).some(t=>this.iconMap[t].priority===e.priority&&(delete this.iconMap[t],!0)),this.iconMap[e.type]=Object(i.a)({},e),Object.keys(this.iconMap).sort((e,t)=>this.iconMap[t].priority-this.iconMap[e].priority).reduce((t,n,i,r)=>{var{priority:s,height:c,goaway:u}=this.iconMap[n];return(r.length>1&&s<=e.priority||1===r.length)&&(this.iconMap[n].bottom=t,a.default.trigger(""+(o.a.UPDATE_ICON_POSITION+this.ctx.data.random),{type:n,bottom:t,goaway:u})),t+c+(c>0?this.gap:0)},s+this.base),this}}setAlone(e){this.needSetWscIconController&&getApp().trigger("set-wsc-feature-floating-nav-"+this.getCurrentPageIds()+"-setalone",e);return Object.keys(this.iconMap).forEach(t=>{var{canGoaway:n,bottom:i}=this.iconMap[t];n&&(this.iconMap[t].goaway=e,a.default.trigger(o.a.UPDATE_ICON_POSITION,{type:t,goaway:e,bottom:i}))}),this}destroy(){this.iconMap=[],delete c.instanceMap[this.id]}}c.instanceMap={}},asvp:function(e,t,n){n.d(t,"a",function(){return d});var i,a=n("Fcif"),r=n("ONqW"),o=n("q3MX"),s=1,c=Object(o.b)({yai:"shop_guide_c",app:"wsc-tee-salesman",requestUrl:"https://tj1.youzan.com/v3/js/log"}),u=Object(r.a)();c.setEvent(null==(i=u.getLogParams())?void 0:i.event);var d=function(e){void 0===e&&(e={});var t,{params:n={}}=e,{mark:i=""}=n,{salesman_type:r}=n;r===s&&(u.getLogParams().user&&c.setUser(u.getLogParams().user),c.setEvent({si:i.split("-")[0]}),c.log(Object(a.a)({},(null==(t=u.getLogParams())?void 0:t.event)||{},e)));u.log(e)}},bPmV:function(e,t,n){n.d(t,"b",function(){return Q}),n.d(t,"c",function(){return ee}),n.d(t,"g",function(){return te}),n.d(t,"e",function(){return ie}),n.d(t,"f",function(){return re}),n.d(t,"h",function(){return oe}),n.d(t,"a",function(){return c.a}),n.d(t,"d",function(){return $});var i,a,r,o,s,c=n("cqgp"),u=n("w2Y9"),d=n.n(u),l=n("tuFO"),p=n.n(l),g=function(){return(g=Object.assign||function(e){for(var t,n=1,i=arguments.length;n<i;n++)for(var a in t=arguments[n])Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e}).apply(this,arguments)};!function(e){e[e.Guide=1]="Guide",e[e.Salesman=2]="Salesman"}(o||(o={})),function(e){e.Share="share",e.Code="code",e.TuwenPoster="tuwenPoster",e.FeaturePoster="featurePoster",e.GoodsPoster="goodsPoster",e.ZonePoster="zonePoster",e.Link="link",e.WeappLink="weappLink",e.Copy="copy",e.Custom="custom"}(s||(s={}));var f="salesman_advance_personal_space_ability",m="share",h="copy",v="tuwenPoster",b="code",y="salesman",w="material",O="guideMaterial",I="zoom",j="guide",S="featurePoster",k="promote",_="zonePoster",P="weappLink",x=[I,_,w,k],T=[k],U=((i={})[f]=[I],i),C=Object.prototype.hasOwnProperty,E=function(e){return"//b.yzcdn.cn/salesman/cube/"+e},M="weapp",A="qq",D="web",N="goods",F="benefit_card",L="feature",z="feature_page",G="home_page",q="zone",R="salesman_goods",W="salesman_coupon",B={web:[[m,h,v,b],[y,w,I]],weapp:[[m,v,b],[y,w,I]],qq:[[m,b]]},V=((a={default:B})["shop_note"]=B,a[F]=B,a[L]={weapp:[[m,S,b],[y,w,I]]},a[z]={weapp:[[m,S,b,P],[y,w,I]]},a[G]={weapp:[[m,S,b,P],[y,w,I]]},a[W]={weapp:[[m,b],[y,w]]},a[q]={weapp:[[m,b,_],[y,w]]},a[R]={weapp:[[b,y,w,I]]},a[N]={web:[[m,h,b,y]],weapp:[[m,P,b,y]],qq:[[m,b,y,I]],weappRunEnv:[[b,y]]},a),H=((r={})[y]=j,r[w]=O,r),Y=[y,k,I],Z={web:[[m,h,v,b],[j,w]],weapp:[[m,v,b],[j,w]],qq:[[m,b]]},J={default:Z,shop_note:Z,benefit_card:Z,salesman_coupon:{weapp:[[m,b],[j,w]]},zone:{weapp:[[m,b,_],[j,w]]},salesman_goods:{weapp:[[b,j,w]]},goods:{web:[[m,h,b,j,w]],weapp:[[m,P,b,j,w]],qq:[[m,b,j]],weappRunEnv:[[b,j,w]]}},K=function(e){var t=e.runEnv,n=e.shareData,i=void 0===n?{}:n,a=e.kdtId,r=e.hasGuideMaterial,o=i.salesmanName,c=void 0===o?"销售员":o;return{share:{id:"share",title:t===A?"分享给好友":"微信好友",openType:"share",type:s.Share,iconUrl:E(t===A?"share_qq.png":"share.png")},code:{id:"code",title:t===M||t===A?"小程序码":"二维码",type:s.Code,iconUrl:E(t===M||t===A?"wecode.png":"qrcode.png")},weappLink:{id:"weappLink",title:"小程序链接",type:s.WeappLink,iconUrl:E("weappLink.png")},tuwenPoster:{id:"tuwenPoster",title:"分享海报",type:s.TuwenPoster,iconUrl:E("NdzsNJ.png")},featurePoster:{id:"featurePoster",title:"分享海报",type:s.FeaturePoster,iconUrl:E("NdzsNJ.png")},goodsPoster:{id:"goodsPoster",title:"分享海报",type:s.GoodsPoster,iconUrl:E("poster.png")},zonePoster:{id:"zonePoster",title:"空间海报",type:s.ZonePoster,iconUrl:E("poster.png")},promote:{id:"promote",iconUrl:E("promoteicon.png"),title:"专属推广页",type:s.Link,webUrl:"/wscsalesman/promotion/promote",weappUrl:"/packages/salesman/promote/index"},salesman:{id:"salesman",iconUrl:E("salesman_o.png"),title:c+"中心",type:s.Link,weappUrl:"/packages/salesman/salesman-center/index",webUrl:"/wscump/salesman/index"},guide:{id:"guide",iconUrl:E("salesman.png"),title:"导购工作台",type:s.Link,weappUrl:"/pages/common/webview-page/index?src="+encodeURIComponent("https://h5.youzan.com/guide/center/home?kdt_id="+a),webUrl:"/guide/center/home"},material:{id:"material",iconUrl:E("meterial.png"),title:"素材中心",type:s.Link,weappUrl:"/packages/salesman/zone/material/index",webUrl:"/wscump/salesman/zone/material"},guideMaterial:{id:"guideMaterial",iconUrl:E("meterial.png"),title:"素材中心",type:s.Link,weappUrl:r?"/packages/guide/zone/material/index":"/packages/salesman/zone/material/index",webUrl:"/guide/zone/material"},zoom:{id:"zoom",iconUrl:E("zoom.png"),title:"个人空间",type:s.Link,weappUrl:"/packages/salesman/zone/home/index",webUrl:"/wscump/salesman/zone/home"},center:{id:"center",iconUrl:E("zoom.png"),title:"个人中心",type:s.Link,weappUrl:"/packages/usercenter/dashboard/index",webUrl:"/wscuser/membercenter"},copy:{id:"copy",iconUrl:E("copy.png"),title:"复制链接",type:s.Copy}}};function X(e,t,n){void 0===n&&(n={});var i=n.kdtId,a=n.buildEnv,r=n.shareInfo,o=n.runEnv;if("link"===e.type){if(e.webUrl&&(e.webUrl=p()(d.a.add(e.webUrl,{kdtId:i}),"h5",i)),"promote"===e.id){var s=t.goodsActivityInfo,c=void 0===s?{}:s,u={activityAlias:c.activityAlias||"",activityType:c.type||c.activityType||"",activityId:c.activityId||"",umpType:c.type||c.activityType||""};"web"===a&&e.webUrl&&(e.webUrl=d.a.add(e.webUrl,g({alias:t.alias,refUrl:encodeURIComponent(r.url||"")},u))),"weapp"===o&&e.weappUrl&&(e.weappUrl=d.a.add(e.weappUrl,g({alias:t.alias,itemId:t.id},u)))}var l=e[a+"Url"];return!l&&"web"!==o&&e.webUrl&&(l="weapp"!==o?"/pages/web-view/index?url="+encodeURIComponent(e.webUrl):"/pages/common/webview-page/index?src="+encodeURIComponent(e.webUrl)),g(g({},e),{url:l})}return e}var $=function(e){var t,n,i=e.shareData,a=void 0===i?{}:i,r=e.goodsInfo,o=void 0===r?{}:r,s=e.shareInfo,c=void 0===s?{}:s,u=e.scenes,d=e.customOptionListConfig,l=void 0===d?{}:d,p=e.shopAbilities,m=void 0===p?{}:p,h=e.hasGuideMaterial,v=void 0!==h&&h,b=e.runEnv,y=e.kdtId,w=e.buildEnv,O=a.isShoppingGuide,I=K({runEnv:b,shareData:a,kdtId:y,hasGuideMaterial:v}),j=O?J:V;n=C.call(j,u)?j[u]:j.default;var S=[];S=w===D?n[b+"RunEnv"]||n[b]||[]:n[b]||[];var k=l[b]||[],_=k.length?k:S,P=function(e,t,n){return e.map(function(e){if("string"==typeof e)return n(t[e],o,{runEnv:b,kdtId:y,buildEnv:w,shareInfo:c});if(Array.isArray(e))return P(e,t,n);var i=e.id||"",a=t[i]||{};return n(g(g({},a),e),o,{runEnv:b,kdtId:y,buildEnv:w,shareInfo:c})})};return function(e){var t=e.optionList,n=e.shareData,i=e.runEnv,a=e.buildEnv,r=e.kdtId,o=e.shareInfo,s=e.hasGuideMaterial,c=e.formatIconOption,u=e.abilities,d=function(e,t){var n=[];return e.forEach(function(e){Array.isArray(e)?n.push(d(e,t)):t.includes(e.id)||n.push(e)}),n},l=function(e){var t=[];return e.forEach(function(e){if(Array.isArray(e))t.push(l(e));else if(e.id&&C.call(H,e.id)){var u=e&&e.id,d=H[u],p=K({runEnv:i,shareData:n,kdtId:r,hasGuideMaterial:s}),g=c(p[d],{},{runEnv:i,kdtId:r,buildEnv:a,shareInfo:o});t.push(g)}else t.push(e)}),t},p=t,g=n.isShoppingGuide;return g||n.allowMoments||(p=d(p,x)),n.allowGoodsRecommend||(p=d(p,T)),g&&(p=d(p,Y),p=l(p)),u&&Object.keys(u).forEach(function(e){u[e]||(p=d(p,U[e]))}),p}({optionList:P(_,I,X),shareInfo:c,shareData:a,runEnv:b,buildEnv:w,kdtId:y,hasGuideMaterial:v,formatIconOption:X,abilities:(t={},t[f]=null==m?void 0:m[f],t)})};function Q(e){void 0===e&&(e={});var t=e.alias,n=e.itemId,i=e.id,a=e.goodsId,r=e.picture,o=e.pic,s=e.title,c=e.goodsPrice,u=void 0===c?{}:c,d=e.goodsAlias,l=u.maxPrice,p=u.realPrice;return{alias:d||t,goodsId:i||n||a,image:o||r,title:s,price:+l||100*+p}}function ee(e,t,n){if(n)return 0;var i=t.cpsRate,a=e||{},r=a.profit,o=a.goodsPrice;return r?+(+r/100).toFixed(2):i&&o&&o.maxPrice?(Math.floor(i*(null==o?void 0:o.maxPrice))/100).toFixed(2):0}function te(e){var t=e.taxServiceState,n=e.userSigned,i=e.authDeadline,a=e.authDeadlineOver,r=e.shareAuth,o=e.mode,s="";return t&&!n&&1===r&&(s=1===o?"根据《电商法》规定，个人收入需要缴纳个税，请先完成个人信息认证，否则获得的佣金或奖励不结算。":a?"由于商家开启了个税代缴服务，需要认证升级后才可使用，你还未完成信息认证，商家无法给你发放佣金或奖励。":"由于商家开启了个税代缴服务，需要认证升级后才可使用，请在 "+i+" 前完成认证升级，否则商家无法给你发放佣金或奖励。"),s}function ne(e,t){if(void 0!==e)return e!==t&&t?(+t/100).toFixed(2)+"-"+(+e/100).toFixed(2):""+(+e/100).toFixed(2)}function ie(e,t){var n=function(e){var t=e.goodsPrice,n=void 0===t?{}:t,i=n.maxOriginPrice,a=n.minOriginPrice,r=n.maxPrice,o=n.minPrice,s=n.oldMaxPrice,c=n.oldMinPrice,u=n.originMaxPrice,d=n.originMinPrice,l=ne(s||i||u||r,c||a||d||o),p=ne(o),g=ne(r,o),f=ae(e),m="💰【售价】"+g+"元 \n 👉 购买链接：",h="💰【活动价低至】"+p+"元 \n💰【非活动价】"+l+" 元 \n 👉 立刻去抢购：";return f?h:m}(e),i=re(e,t);return i.endsWith("\n")?""+i+n:i+"\n"+n}function ae(e){var t=e.goodsActivityInfo,n=void 0===t?{}:t,i=e.goodsPrice,a=void 0===i?{}:i,r=a.maxOriginPrice,o=a.maxPrice,s=r&&r!==o,c=n.activityName,u=n.type,d=n.activityType,l=void 0===d?u:d,p=["customerDiscount"].indexOf(l||"")>=0;return(c||l||s)&&!p}function re(e,t){var n=null==t?void 0:t.promoteText,i=e.title,a=ae(e);return n||(a?"限时福利！超值优惠价！"+i:"为你发现了一个品质好货 "+i)}function oe(e){void 0===e&&(e={});var t=[],n={copy_0:"文案/链接复制失败",copy_1:"文案/链接已复制",material_0:"素材分享到动态失败",material_1:"素材已分享到动态",image_0:"图片保存到相册失败",image_1:"图片已保存到相册"};return Object.keys(e).forEach(function(i){t.push({type:i,state:e[i],text:n[i+"_"+e[i]]})}),t}},bkjF:function(e,t,n){n.d(t,"a",function(){return i});var i={1:[/^packages\/(ext-)*home\/dashboard/],2:[/^packages\/goods(-v\d+)*\/detail/,/^pages\/goods\/detail/]}},dXlM:function(e,t,n){n.d(t,"b",function(){return c}),n.d(t,"a",function(){return u});var i=n("Fcif"),a=n("OK7I"),r=n.n(a),o=n("w2Y9"),s=n.n(o);r()(8);function c(e){return e.map(e=>{var t={alias:e.alias,type:"card",layout:"vertical",theme:"theme",corner:"circle",align:"left",imgOpt:{src:e.imageUrl,corner:"circle"},priceOpt:{price:e.price,tagGap:2},useTagsSlot:!0};return Object(i.a)({},e,{card:t})})}function u(e){var{list:t=[],curLength:n=0,bannerOpt:a,recommendName:r}=e;return t.map((e,t)=>{var o=function(e){var{loggerSpm:t,componentIndex:n,index:i,pageRandomNumber:a}=e;return t+"~recService."+(n+1)+"~"+i+"~"+a}(Object(i.a)({index:n+t+1},a)),{itemType:c,algs:u}=e,d={item_id:e.id,item_type:c||"goods",banner_id:o,alg:u,g_kdt_id:e.kdtId,recommend_name:r},l=s.a.add(e.url,{banner_id:o,alg:u});return Object(i.a)({},e,{type:c,bannerId:o,isExtra:"goods"!==c,url:l,loggerParams:d,originPrice:e.origin})})}},deif:function(e,t,n){n.d(t,"a",function(){return a});var i=function(){return(i=Object.assign||function(e){for(var t,n=1,i=arguments.length;n<i;n++)for(var a in t=arguments[n])Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e}).apply(this,arguments)},a=function(e){var t=e.data,n=e.offlineId,a=e.isSkuOrder,r=t.alias,o=t.goodsId,s=t.activityTypes,c=t.birthdayScene,u=t.goodsIdForBirthday,d=i(i({alias:r},o?{goodsId:o}:{}),{offlineId:n,v:2,bizScene:"goods_sku_component",isCombo:!0,isSkuOrder:a});return s&&(d.activityTypes=JSON.stringify(s)),c&&(d.birthdayScene=c),u&&(d.goodsIdForBirthday=u),d}},fjvq:function(e,t,n){n.d(t,"a",function(){return a}),n.d(t,"b",function(){return r});var i=n("US/N");function a(){return Object(i.requestUseCdn)({path:"/v3/im/api/setting/contact-mode",method:"GET"})}function r(){return Object(i.default)({path:"/v3/im/api/weixin-kf/weixin-kf-config.json",method:"GET"})}},hOS2:function(e,t,n){n.d(t,"a",function(){return a});var i=n("tS13"),a=function(e){var t=e.data,n=e.shopConfig,a=e.timingSaleHideBuyBtnInSku,r=e.couponId,o=e.skuScene,s=t.itemDataModel,c=t.option,u=void 0===c?{}:c,d=s||{},l=n||{},p=l.hide_shopping_cart,g=l.show_buy_btn,f=u.hideCart||1==+p,m=1!=+g,h=d.startSoldTime,v=t.cartText,b=t.buyBtnText,y=d.isVirtual,w=f?i.c.BUY:i.c.SEL_SKU,O=!0,I=!0,j="";return((y=!!+y)||f)&&(O=!1,b="下一步"),O&&n&&m&&(I=!1,v="加入购物车",w=i.c.ADD_CART),a&&h&&Date.now()<1e3*h&&(I=!1,O=!0,w=i.c.ADD_CART),2===t.buyLimitType&&(j="仅限特定会员购买",w=i.c.DISABLE),r&&(b="领券购买"),o&&(w=o),{buyText:b,addCartText:v,skuScene:w,showBuyBtn:I,showAddCartBtn:O,disableText:j}}},luHS:function(e,t,n){n.d(t,"a",function(){return c}),n.d(t,"b",function(){return u});var i=n("Fcif"),a=n("tuFO"),r=n.n(a),o=n("7LtC");function s(e){var{kdtId:t,oid:n,pathSuffix:i}=e;return r()(o.d+"/"+i+"?kdtId="+t+"&oid="+n,"h5",t)}function c(e){var{showcaseItemList:t,kdtId:n,oid:a}=e;return t.map(e=>Object(i.a)({},e,{moreUrl:s({kdtId:n,oid:a,pathSuffix:e.pathSuffix})}))}function u(e,t){var n=0;return Object.keys(e).some(i=>e[i].some(e=>!!e.test(t)&&(n=Number(i),!0))),n}},mY4v:function(e,t,n){n.d(t,"a",function(){return r});var i=n("NHEX"),a=n.n(i),r=function(e,t){var n=a()(e,"selectedSkuComb.id"),i=[];try{i=JSON.parse(a()(e,"selectedSkuComb.sku"))}catch(e){}t({ei:"add_cart",en:"添加购物车",et:"click",params:{goods_name:a()(e,"itemDataModel.title"),sku_name:i,num:a()(e,"selectedNum"),sku_id:n,goods_id:a()(e,"goodsId")}})}},oWYj:function(e,t,n){n.d(t,"a",function(){return a});var i=n("US/N");function a(e){return Object(i.default)({method:"GET",path:"/wscstatcenter/recommend/getRecommendResultData.json",data:{params:JSON.stringify(e)},errorMsg:"获取推荐商品错误",withCredentials:!0})}},pgby:function(e,t,n){n.d(t,"a",function(){return i});var i=function(e){var t=e.itemDataModel,n=e.alias,i=t||{},a=i.itemId,r=i.pictures;return{id:a,alias:n,title:i.title,goodsId:a,picture:r[0].url}}},qEWN:function(e,t,n){n.d(t,"a",function(){return r});var i=n("US/N"),a=n("9ZMt").default.getEnv(),r=e=>Object(i.requestUseCdn)({path:"/wscshop/common/footer-data.json",method:"GET",query:{kdtId:e,onlyCopyright:"web"===a?0:1}})},sctb:function(e,t,n){n.d(t,"a",function(){return d});var i=n("9ZMt"),a=n("US/N"),r=n("AGZf"),o=n("WQRT"),s=n("YeA1"),c=n("lgMb"),u=n("Tewj");class d{buyHandler(e){return Object(a.requestV2)({method:"POST",path:"/wsctrade/order/goodsBook.json",data:Object(o.b)(e)}).catch(function(e){void 0===e&&(e={}),Object(c.b)(e,{message:"下单失败，请稍后重试"})})}addCartHandler(e){return Object(a.requestV2)({path:"/wscshop/trade/cart/goods.json",method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:Object(o.a)(e)}).then(()=>{u.default.trigger("addCartSuccess","addCartSku",e),Object(r.a)("已成功添加到购物车"),getApp().trigger("component:sku:cart")}).catch(function(e){void 0===e&&(e={}),Object(c.b)(e,{message:"添加失败，请稍后重试"})})}onBuyEnd(e){var t="weapp"===i.default.getEnv()?{bookKey:e.bookKey}:{book_key:e.bookKey,kdt_id:e.kdtId};e.orderFrom&&(t.orderFrom=e.orderFrom);var{dmc:n}=Object(s.a)();n.navigate("ConfirmOrder",t)}}},sqjt:function(e,t,n){n.d(t,"a",function(){return c});var i=n("9DIb"),a=n.n(i),r=n("NHEX"),o=n.n(r),s=function(){return(s=Object.assign||function(e){for(var t,n=1,i=arguments.length;n<i;n++)for(var a in t=arguments[n])Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e}).apply(this,arguments)},c=function(e,t){var n=e.itemActivitySpuModels,i=e.tree,r=e.itemDataModel,c=e.quota,u=void 0===c?0:c,d=e.quotaUsed,l=void 0===d?0:d,p=e.preSaleExtraModel,g=s({},e),f=e.list,m={};n&&n.length&&(Object.assign(g,n[0]),m=function(e,t){var n={};try{var i=e.type,a=e.price,r=e.minPrice,o=e.maxPrice,s=e.list,c=void 0===s?[]:s,u=e.oldPrice,d=e.priceTitle,l=t.quota,p=t.quotaUsed;a!==u&&(n={goods_preference:{show_price:100*a,price_range:{min:r,max:o},type:i,skus:c.reduce(function(e,t){return e[t.id]={price:t.price},e},{}),quota:l,quota_used:p,priceTitle:d}})}catch(e){}return n}(n[0],e)),t&&(g.couponId=t);var h=100*+g.price,v=100*+g.oldPrice,b=[],y=[],w=o()(m,"goods_preference",{}),O=w.type||"";try{var I=o()(w,"is_started"),j=p?"预售":"",S=w.priceTitle||j||"";if(S&&(g.priceTitle=S),"customerDiscount"===O||"timelimitedDiscount"===O&&I){h=+w.show_price;var k=w.skus||{};f=g.list.map(function(e){return s(s({},e),{originPrice:+e.origin||+e.price,price:+(k[e.id]&&k[e.id].price)||+e.price})})}}catch(e){}g.priceTitle&&(b.push({text:g.priceTitle}),y.push({text:g.priceTitle,type:g.type}));var _={quota:u,quotaUsed:l,startSaleNum:o()(r,"startSaleNum",1)};return s(s({},g),{priceTags:y,price:h,oldPrice:v,tags:b,limit:_,list:a()(f),tree:a()(i)})}},uA99:function(e,t,n){n.d(t,"a",function(){return a});var i=n("9ZMt"),a=function(e,t){return void 0===t&&(t=""),"weapp"===i.default.getEnv()?i.default.navigate({url:"/pages/common/webview-page/index?src="+encodeURIComponent(e)+"&title="+t}):i.default.navigate({url:"/pages/web-view/index?url="+encodeURIComponent(e)+"&title="+t})}},v8e2:function(e,t,n){n.d(t,"a",function(){return a});var i=n("US/N"),a=e=>Object(i.default)({path:"/wscshop/weapp/getMpLive.json",data:e})}};
},{isPage:false,isComponent:false,currentFile:'packages/async-feature-ext/c.js'});$gwx59_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_0 || [];
function gz$gwx59_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickOverlay'])
Z([[7],[3,'closeOnClickOverlay']])
Z([3,'van-action-sheet custom-class'])
Z([[7],[3,'overlay']])
Z([3,'bottom'])
Z([[7],[3,'rootPortal']])
Z([[7],[3,'round']])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'title']])
Z([3,'onClose'])
Z([3,'van-action-sheet__close'])
Z([3,'cross'])
Z([[7],[3,'description']])
Z([[2,'&&'],[[7],[3,'actions']],[[6],[[7],[3,'actions']],[3,'length']]])
Z([[7],[3,'actions']])
Z([3,'index'])
Z([[7],[3,'appParameter']])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[1,''],[1,'onSelect']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'action-sheet__item']],[[8],'disabled',[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]]]]],[3,' '],[[2,'||'],[[6],[[7],[3,'item']],[3,'className']],[1,'']]])
Z([[7],[3,'index']])
Z([3,'van-action-sheet__item--hover'])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[6],[[7],[3,'item']],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[6],[[7],[3,'item']],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'color']],[[2,'+'],[1,'color: '],[[6],[[7],[3,'item']],[3,'color']]],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'loading']]])
Z([[6],[[7],[3,'item']],[3,'subname']])
Z([1,true])
Z([3,'van-action-sheet__loading'])
Z([3,'22px'])
Z([[7],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_0=true;
var x=['./packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_0_1()
var oB=_mz(z,'b',['bind:close',0,'closeOnClickOverlay',1,'customClass',1,'overlay',2,'position',3,'rootPortal',4,'round',5,'safeAreaInsetBottom',6,'show',7,'zIndex',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'a',['bind:click',11,'customClass',1,'name',2],[],e,s,gg)
_(xC,hG)
}
var oD=_v()
_(oB,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,15,e,s,gg)){fE.wxVkey=1
var oH=_v()
_(fE,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_mz(z,'button',['appParameter',18,'bindcontact',1,'binderror',2,'bindgetphonenumber',3,'bindgetuserinfo',4,'bindlaunchapp',5,'bindopensetting',6,'bindtap',7,'class',8,'data-index',9,'hoverClass',10,'lang',11,'openType',12,'sendMessageImg',13,'sendMessagePath',14,'sendMessageTitle',15,'sessionFrom',16,'showMessageCard',17,'style',18],[],lK,oJ,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,37,lK,oJ,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
if(_oz(z,38,lK,oJ,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
else{bO.wxVkey=2
var xQ=_mz(z,'c',['customClass',40,'size',1],[],lK,oJ,gg)
_(bO,xQ)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,16,cI,e,s,gg,oH,'item','index','index')
}
var oR=_n('slot')
_(oB,oR)
var cF=_v()
_(oB,cF)
if(_oz(z,42,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml'] = [$gwx59_XC_0, './packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml'];else __wxAppCode__['packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml'] = $gwx59_XC_0( './packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/@vant/weapp/dist/action-sheet/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.js";define("packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("42i3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"42i3":function(e,t,o){o.r(t);var s=o("py6f"),l=o("TzfB");Object(s.a)({classes:["list-class"],mixins:[l.a],props:{show:Boolean,title:String,cancelText:String,description:String,round:{type:Boolean,value:!0},zIndex:{type:Number,value:100},actions:{type:Array,value:[]},overlay:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},closeOnClickAction:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0},rootPortal:{type:Boolean,value:!1}},methods:{onSelect(e){var{index:t}=e.currentTarget.dataset,{actions:o,closeOnClickAction:s,canIUseGetUserProfile:l}=this.data,i=o[t];i&&(this.$emit("select",i),s&&this.onClose(),"getUserInfo"===i.openType&&l&&wx.getUserProfile({desc:i.getUserProfileDesc||"  ",complete:e=>{this.$emit("getuserinfo",e)}}))},onCancel(){this.$emit("cancel")},onClose(){this.$emit("close")},onClickOverlay(){this.$emit("click-overlay"),this.onClose()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.js'});require("packages/async-feature-ext/@vant/weapp/dist/action-sheet/index.js");$gwx59_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_1 || [];
function gz$gwx59_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([[7],[3,'ariaLabel']])
Z([3,'onAgreePrivacyAuthorization'])
Z([3,'onChooseAvatar'])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetRealTimePhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'onClick']])
Z([[7],[3,'businessId']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'button']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'block',[[7],[3,'block']]],[[8],'round',[[7],[3,'round']]]],[[8],'plain',[[7],[3,'plain']]]],[[8],'square',[[7],[3,'square']]]],[[8],'loading',[[7],[3,'loading']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'hairline',[[7],[3,'hairline']]]],[[8],'unclickable',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]]]]]]]],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'van-hairline--surround'],[1,'']]])
Z([[7],[3,'dataset']])
Z([[7],[3,'formType']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'van-button--active hover-class']])
Z([[2,'||'],[[7],[3,'id']],[[7],[3,'buttonId']]])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[7],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[7],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'customStyle',[[7],[3,'customStyle']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'color',[[7],[3,'color']]]],[[8],'plain',[[7],[3,'plain']]]]]])
Z([3,'loading-class'])
Z([[7],[3,'loadingSize']])
Z([[7],[3,'loadingType']])
Z([[7],[3,'loadingText']])
Z([1,true])
Z([[7],[3,'icon']])
Z([3,'van-button__icon'])
Z([[7],[3,'classPrefix']])
Z([3,'line-height: inherit;'])
Z(z[33])
Z([3,'1.2em'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_1=true;
var x=['./packages/async-feature-ext/@vant/weapp/dist/button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_1_1()
var cT=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,26,e,s,gg)){hU.wxVkey=1
var cW=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(hU,cW)
var oV=_v()
_(hU,oV)
if(_oz(z,31,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
else{hU.wxVkey=2
var oX=_v()
_(hU,oX)
if(_oz(z,33,e,s,gg)){oX.wxVkey=1
var lY=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(oX,lY)
}
var aZ=_n('slot')
_(hU,aZ)
oX.wxXCkey=1
oX.wxXCkey=3
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/@vant/weapp/dist/button/index.wxml'] = [$gwx59_XC_1, './packages/async-feature-ext/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/async-feature-ext/@vant/weapp/dist/button/index.wxml'] = $gwx59_XC_1( './packages/async-feature-ext/@vant/weapp/dist/button/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/@vant/weapp/dist/button/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/@vant/weapp/dist/button/index.js";define("packages/async-feature-ext/@vant/weapp/dist/button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/@vant/weapp/dist/button/index.js'});require("packages/async-feature-ext/@vant/weapp/dist/button/index.js");$gwx59_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_2 || [];
function gz$gwx59_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_2=true;
var x=['./packages/async-feature-ext/common/components/theme-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_2_1()
var e2=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o4=_n('slot')
_(e2,o4)
var b3=_v()
_(e2,b3)
if(_oz(z,2,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(r,e2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/common/components/theme-view/index.wxml'] = [$gwx59_XC_2, './packages/async-feature-ext/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/async-feature-ext/common/components/theme-view/index.wxml'] = $gwx59_XC_2( './packages/async-feature-ext/common/components/theme-view/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/common/components/theme-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/common/components/theme-view/index.js";define("packages/async-feature-ext/common/components/theme-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/common/components/theme-view/index.js'});require("packages/async-feature-ext/common/components/theme-view/index.js");$gwx59_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_3 || [];
function gz$gwx59_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDineEntry']])
Z([3,'linkToShelf'])
Z([a,[3,'dine-floating '],[[2,'?:'],[[7],[3,'dineFold']],[1,'dine-floating--fold'],[1,'']]])
Z([3,'dine-floating__text__arrow'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_3=true;
var x=['./packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_3_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var c8=_mz(z,'a',['class',3,'name',1],[],e,s,gg)
_(f7,c8)
_(o6,f7)
}
o6.wxXCkey=1
o6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'] = [$gwx59_XC_3, './packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'];else __wxAppCode__['packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml'] = $gwx59_XC_3( './packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js";define("packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UCw5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UCw5:function(e,t,a){a.r(t);var i=a("rqVN"),r=a("DXKY"),n=a("YeA1"),s=a("hTAu"),o=getApp();Object(i.b)({data:{dineData:null,dineFold:!1,showDineEntry:!1,tableNumber:"",themeMainColor:"#fff"},properties:{themeColors:{type:Object,default:()=>({})}},methods:{initDineNavData(){var{startTime:e,lifeTime:t,data:a}=wx.getStorageSync("retail:dineData")||{},i=new Date().getTime();!e||i-e>t?this.resetDineNavData():(this.handleDineTimer(t-(i-e)),this.setYZData({dineData:a,tableNumber:a.queryData.tableNumber,showDineEntry:!0}),r.a.once("onPageScroll"+Object(s.a)(),()=>{this.setYZData({dineFold:!0})}))},handleDineTimer(e){this.dineTimer&&clearTimeout(this.dineTimer),this.dineTimer=setTimeout(()=>{this.resetDineNavData()},e)},resetDineNavData(){this.setYZData({showDineEntry:!1,dineData:null}),wx.setStorage("retail:dineData",{})},linkToShelf(){var{dmc:e}=Object(n.a)(),{route:t,queryData:a}=this.data.dineData;e.navigate(t,a)}},attached(){o.getShopTheme().then(e=>{this.setYZData({themeMainColor:e.colors["main-bg"]})}),this.initDineNavData(),r.a.on("retail:update:kdtid",()=>{wx.setStorage({key:"retail:dineData",data:"{}"})})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js'});require("packages/async-feature-ext/components/showcase/components/floating-nav/components/dine-entry/index.js");$gwx59_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_4 || [];
function gz$gwx59_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'init']])
Z([3,'onClosePop'])
Z([3,'share-activity-pop'])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'safeBottom']],[1,300],[1,265]],[3,'px;']])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showPop']])
Z([1,900])
Z([[4],[[5],[1,'mobile']]])
Z(z[1])
Z([3,'joinActivity'])
Z([3,'main-bg'])
Z(z[5])
Z([3,'main-text'])
Z([3,'share-activity-pop__btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_4=true;
var x=['./packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_4_1()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'a',['bind:close',1,'customClass',1,'customStyle',2,'position',3,'round',4,'show',5,'zIndex',6],[],e,s,gg)
var oBB=_mz(z,'b',['authTypeList',8,'bind:fail',1,'bind:next',2],[],e,s,gg)
var lCB=_mz(z,'c',['bg',11,'block',1,'color',2,'customClass',3],[],e,s,gg)
_(oBB,lCB)
_(cAB,oBB)
_(o0,cAB)
}
o0.wxXCkey=1
o0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.wxml'] = [$gwx59_XC_4, './packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.wxml'];else __wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.wxml'] = $gwx59_XC_4( './packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.js";define("packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ldZ4",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{kv38:function(t,i,a){var e=a("8B9M"),o=Object(e.a)();i.a=Behavior({data:{popupBottom:0,noSafeBottom:0,authorizePopupCustomStyle:"",safeBottom:"iPhone-X"===o.deviceType},attached(){o.isSwitchTab("",!0).then(t=>{t&&this.setData({popupBottom:49,authorizePopupCustomStyle:"",noSafeBottom:this.data.safeBottom?83:49})})}})},ldZ4:function(t,i,a){a.r(i);var e=a("rqVN"),o=a("9Bnu"),s=a("LzxJ"),h=a("kv38"),r=!1,c=getApp();Object(e.b)({behaviors:[h.a],properties:{shareTag:{type:String,obsever(t){t&&this.initShareActivity()}}},data:{init:!1,showPop:!1,popHeight:"",activityAlias:"",activityId:""},attached(){Object(s.b)().then(t=>{t&&this.setData({activityAlias:t.activityAlias,activityId:t.activityId},this.initShareActivity)})},methods:{initShareActivity(){var{shareTag:t}=this.data;t&&Object(o.a)().then(t=>{t.mobile?this.joinActivity():this.setData({init:!0,showPop:!0})})},joinActivity(){var{shareTag:t,activityAlias:i,activityId:a}=this.data;r||(Object(s.e)({activityAlias:i,shareTag:t}).then(()=>{r=!0,wx.showToast({title:"已帮好友获得奖励，分享即得好礼！",duration:5e3})}).catch(()=>this.onClosePop),c.logger&&a&&c.logger.log({et:"custom",ei:"visit_share_activity_showcase",en:"被分享人访问微页面",params:{activityId:a,shareTag:t}})),this.onClosePop&&this.onClosePop()},onClosePop(){this.setData({showPop:!1})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.js'});require("packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-pop/index.js");$gwx59_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_5 || [];
function gz$gwx59_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasShareActivity']])
Z([3,'share-activity'])
Z([3,'#DE373E'])
Z([3,'https://b.yzcdn.cn/public_files/4be833507d5d019bc3fde956b2588392.png'])
Z([3,'18px'])
Z([3,'share-activity__action'])
Z([[7],[3,'hasLogin']])
Z([1,true])
Z([[4],[[5],[1,'mobile']]])
Z([3,'onLoginClick'])
Z([3,'#969799'])
Z([3,'arrow'])
Z([3,'14px'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_5=true;
var x=['./packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_5_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',1,e,s,gg)
var bGB=_mz(z,'a',['color',2,'name',1,'size',2],[],e,s,gg)
_(eFB,bGB)
var oHB=_n('view')
_rz(z,oHB,'class',5,e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,6,e,s,gg)){xIB.wxVkey=1
}
else{xIB.wxVkey=2
var oJB=_mz(z,'b',['authTypeList',8,'bind:next',1],[],e,s,gg)
_(xIB,oJB)
}
var fKB=_mz(z,'a',['color',10,'name',1,'size',2],[],e,s,gg)
_(oHB,fKB)
xIB.wxXCkey=1
xIB.wxXCkey=3
_(eFB,oHB)
_(tEB,eFB)
}
tEB.wxXCkey=1
tEB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.wxml'] = [$gwx59_XC_5, './packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.wxml'];else __wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.wxml'] = $gwx59_XC_5( './packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.js";define("packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("4WDS",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"4WDS":function(t,a,i){i.r(a);var e=i("rqVN"),s=i("9Bnu"),r=i("RY8z"),h=i("LzxJ"),c=i("2wjL"),g=getApp();Object(e.b)({properties:{featureAlias:{type:String}},data:{activityInfo:{},hasShareActivity:!1,hasLogin:!1},attached(){Object(h.b)().then(t=>{t&&t.activityAlias&&this.setData({activityInfo:t,hasShareActivity:!0},this.getShareTag)})},methods:{onLoginClick(){var{activityAlias:t}=this.data.activityInfo;this.setData({hasLogin:!0}),Object(h.c)({activityAlias:t}).then(t=>{var{alias:a}=t;this.triggerEvent("update-share-tag",{shareTag:a})})},getShareTag(){this.triggerEvent("update-share-status",{hasShareActivity:!!this.data.activityInfo.activityAlias}),Object(s.a)().then(t=>{var a=!!t.mobile;a&&this.onLoginClick(),this.setData({hasLogin:a})})},goDetailPage(){var{activityId:t}=this.data.activityInfo,a=getCurrentPages(),i=a[a.length-1].route,e={activityId:t,kdt_id:g.getKdtId()},s=+/(packages|pages)\/home\/dashboard/.test(i);s?e.isHome=s:e.alias=this.data.featureAlias;var h=c.a.add("/packages/ump/share-benefit/index",e);r.a.navigate({url:h})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.js'});require("packages/async-feature-ext/components/showcase/components/share-feature/components/share-activity-sheet-item/index.js");$gwx59_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_6 || [];
function gz$gwx59_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWhitePop']])
Z([3,'share-image__popup is-white'])
Z([[7],[3,'popStyle']])
Z([[7],[3,'showModal']])
Z([3,'share-image__container is-white'])
Z([[7],[3,'containerStyle']])
Z([3,'closeShareImageModal'])
Z([3,'share-image-white__close-btn'])
Z([3,'close'])
Z([3,'24'])
Z([3,'clickSaveImage'])
Z([3,'#fff'])
Z([3,'share-image-white__btn'])
Z([1,true])
Z([3,'share-image__popup'])
Z(z[3])
Z(z[10])
Z([3,'share-image__btn'])
Z([3,'danger'])
Z([3,'closeActionSheet'])
Z(z[19])
Z([[6],[[7],[3,'sheet']],[3,'closeOnClickOverlay']])
Z([[6],[[7],[3,'sheet']],[3,'overlay']])
Z(z[13])
Z([[6],[[7],[3,'sheet']],[3,'show']])
Z([3,'updateShareStatus'])
Z([3,'updateShareTag'])
Z([[7],[3,'featureAlias']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_6=true;
var x=['./packages/async-feature-ext/components/showcase/components/share-feature/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_6_1()
var hMB=_v()
_(r,hMB)
if(_oz(z,0,e,s,gg)){hMB.wxVkey=1
var oNB=_mz(z,'b',['customClass',1,'customStyle',1,'show',2],[],e,s,gg)
var cOB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oPB=_mz(z,'c',['bind:click',6,'class',1,'name',2,'size',3],[],e,s,gg)
_(cOB,oPB)
var lQB=_mz(z,'d',['bind:click',10,'color',1,'customClass',2],[],e,s,gg)
_(cOB,lQB)
_(oNB,cOB)
_(hMB,oNB)
}
else{hMB.wxVkey=2
var aRB=_mz(z,'b',['customClass',14,'show',1],[],e,s,gg)
var tSB=_mz(z,'d',['bind:click',16,'customClass',1,'type',2],[],e,s,gg)
_(aRB,tSB)
_(hMB,aRB)
}
var eTB=_mz(z,'e',['bind:cancel',19,'bind:close',1,'closeOnClickOverlay',2,'overlay',3,'round',4,'show',5],[],e,s,gg)
var bUB=_mz(z,'a',['bind:update-share-status',25,'bind:update-share-tag',1,'featureAlias',2],[],e,s,gg)
_(eTB,bUB)
_(r,eTB)
hMB.wxXCkey=1
hMB.wxXCkey=3
hMB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/index.wxml'] = [$gwx59_XC_6, './packages/async-feature-ext/components/showcase/components/share-feature/index.wxml'];else __wxAppCode__['packages/async-feature-ext/components/showcase/components/share-feature/index.wxml'] = $gwx59_XC_6( './packages/async-feature-ext/components/showcase/components/share-feature/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/components/showcase/components/share-feature/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/components/showcase/components/share-feature/index.js";define("packages/async-feature-ext/components/showcase/components/share-feature/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UW2L",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{IORD:function(e,t,a){var s=a("9ZMt"),o=a("HbRL"),i=a("MLLI"),h=a("0hwI");t.a=()=>new Promise((e,t)=>{try{!function(){var{SDKVersion:e}=Object(i.b)();return Object(o.a)(e,"3.2.5")>=0&&!!s.default.$native.showShareImageMenu}()?e(!1):h.a.get({url:"/wscshop/showcase/share/useWxImageShare.json",data:a}).then(t=>{e(t)}).catch(()=>{e(!1)})}catch(e){t(e)}var a})},UW2L:function(e,t,a){a.r(t);var s=a("Fcif"),o=a("xRet"),i=a("0lqJ"),h=a("rqVN"),r=a("Yt9W"),n=a("IORD"),c=a("VQj9"),l=a("LzxJ"),d=a("kv38"),g=a("WOkX"),u=a("lRMv"),p=getApp();Object(h.b)({behaviors:[d.a],properties:{showSharePop:{type:Boolean,value:!1,observer(e){this.showSheet(e)}},pageType:{type:String,value:""},salesman:{type:Object,value:{}},featureAlias:{type:String},noBottom:{type:Boolean,default:!1},activity:{type:Object,default:{}}},data:{showModal:!1,src:"",sheet:{show:!1,overlay:!0,cancelText:"取消",closeOnClickOverlay:!0,actions:[{name:"发送给朋友",openType:"share"},{name:"生成海报"}]},shareTag:"",paddingBottom:0,useWxImageShare:!1,kdtId:void 0,pagePath:void 0,popStyle:"",containerStyle:"",posterStyle:"",showWhitePop:!1},attached(){var e=this;this.data.noBottom||p.isSwitchTab().then(e=>{this.setData({paddingBottom:e?49:0})});var{chainStoreInfo:t={}}=p.getShopInfoSync(),{isMultiOnlineShop:a}=t,s=a?p.getHQKdtId():p.getKdtId(),o=p.getAppKdtId&&p.getAppKdtId()||s;this.setData({kdtId:o}),Object(n.a)({kdtId:o}).then(function(t){void 0===t&&(t={}),e.setData({useWxImageShare:t})}),getApp().globalData.eventBusPoster=this.onPosterCallback.bind(this)},detached(){getApp().globalData.eventBusPoster=null},methods:{showSheet(e){this.setData(Object(s.a)({"sheet.show":e},e&&{"sheet.overlay":!0}))},closeActionSheet(){this.setData({"sheet.show":!1}),this.triggerEvent("finished")},onShareCallback(){this.setData({"sheet.overlay":!1}),this.triggerEvent("finished")},onPosterCallback(){wx.showLoading({title:"正在生成"}),this.doGetPoster(!0)},setReservePosterStyle(e){var{width:t,height:a}=e,s=a/(t/560),o=s+144;this.setData({popStyle:"height: "+(o+72)+"rpx",containerStyle:"height: "+o+"rpx",posterStyle:"height: "+s+"rpx"})},doGetPoster(e,t){void 0===e&&(e=!1),void 0===t&&(t=0);var{src:a,pageType:h,featureAlias:n,shareTag:c,kdtId:d,pagePath:v,useWxImageShare:w,activity:S}=this.data;if(a)return wx.hideLoading(),void this.showPoster(a,v);var m,b=p.getKdtId(),P=(m=getCurrentPages())[m.length-1],I="micropage"===h&&n||P.options.alias||"",f=P.route.split("?")[0],y=r.b.getDCPS(),x=p.getOfflineId();if(o.d.test(f)){var O=(getApp().globalData.tabbarOriginList||[])[Object(i.a)()],{pagePath:j}=O||{};f=j||f}var T=Object(s.a)({page:f,guestKdtId:b,kdtId:d,dcPs:y,offlineId:x,alias:I},u.i),{salesman:D={}}=this.data,{seller:k}=D;k&&(T=Object(s.a)({},T,Object(g.c)({sls:k}))),S&&(T=Object(s.a)({},T,S)),c&&(T=Object(s.a)({},T,{shareTag:c}));var B="pages/common/blank-page/index",M=[Object(l.a)({retry:t,kdtId:b,alias:I,pageType:h,page:B,scene:T,activity:S})];w&&M.push(Object(l.d)({page:B,scene:T})),Promise.all(M).then(e=>{var[t,a]=e;wx.hideLoading();var{value:s,theme:o,height:i,width:h}=t,r=null!=a&&a.scene?B+"?scene="+a.scene:void 0;this.setReservePosterStyle({width:h,height:i}),this.setData({src:s,showWhitePop:"white"===o,pagePath:r}),this.showPoster(s,r)}).catch(()=>{e?setTimeout(()=>{this.doGetPoster(!1,1)},1e3):(wx.showToast({title:"生成卡片失败",icon:"none",duration:2e3}),this.closeShareImageModal(),this.closeActionSheet())})},closeShareImageModal(){this.setData({showModal:!1})},clickSaveImage(){var{src:e}=this.data;e&&(wx.showLoading({title:"保存中"}),Object(c.a)("scope.writePhotosAlbum").then(()=>{this.saveShareImage(e).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.closeShareImageModal()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{wx.hideLoading(),wx.showToast({title:"请允许访问相册后重试",icon:"none",duration:1e3}),setTimeout(()=>{wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.clickSaveImage()}})},1e3)}))},saveShareImage:e=>new Promise((t,a)=>{p.downloadFile({url:e,success(e){200===e.statusCode?wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:t,fail:a}):a()},fail:a})}),updateShareTag(e){var{detail:{shareTag:t}}=e;t&&this.setData({shareTag:t})},updateShareStatus(){this.triggerEvent("update-share-status")},showPosterModal(){this.setData({showModal:!0},()=>{this.triggerEvent("finished")})},showPoster(e,t){if(e){var{useWxImageShare:a}=this.data;a?wx.downloadFile({url:e,success:e=>{this.closeActionSheet(),wx.showShareImageMenu({path:e.tempFilePath,needShowEntrance:!0,entrancePath:t})},fail:()=>{this.showPosterModal()}}):this.showPosterModal()}}}})},VQj9:function(e,t,a){t.a=e=>new Promise((t,a)=>{wx.getSetting({success:s=>{s.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:a})},fail:a})})},kv38:function(e,t,a){var s=a("8B9M"),o=Object(s.a)();t.a=Behavior({data:{popupBottom:0,noSafeBottom:0,authorizePopupCustomStyle:"",safeBottom:"iPhone-X"===o.deviceType},attached(){o.isSwitchTab("",!0).then(e=>{e&&this.setData({popupBottom:49,authorizePopupCustomStyle:"",noSafeBottom:this.data.safeBottom?83:49})})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/components/showcase/components/share-feature/index.js'});require("packages/async-feature-ext/components/showcase/components/share-feature/index.js");$gwx59_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_7 || [];
function gz$gwx59_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_7=true;
var x=['./packages/async-feature-ext/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/index.wxml'] = [$gwx59_XC_7, './packages/async-feature-ext/index.wxml'];else __wxAppCode__['packages/async-feature-ext/index.wxml'] = $gwx59_XC_7( './packages/async-feature-ext/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/index.js";define("packages/async-feature-ext/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
Page({})
},{isPage:true,isComponent:true,currentFile:'packages/async-feature-ext/index.js'});require("packages/async-feature-ext/index.js");$gwx59_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_8 || [];
function gz$gwx59_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[7],[3,'customStyle']])
Z([[9],[[9],[[9],[[9],[[8],'close',[[8],'en',[1,'onHideSku']]],[[8],'preview',[[8],'en',[1,'onPreview']]]],[[8],'submit',[[8],'en',[1,'doSubmit']]]],[[8],'selected',[[8],'en',[1,'onSkuSelected']]]],[[8],'opened',[[8],'en',[1,'onSkuOpened']]]])
Z([[7],[3,'showEvent']])
Z([[7],[3,'extraData']])
Z([[7],[3,'goods']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'pointsConfig']])
Z([[7],[3,'showDecoSku']])
Z([[7],[3,'sku']])
Z([[7],[3,'skuConfig']])
Z([[7],[3,'themeTag']])
Z([3,'goods-sku-popup-header'])
Z([3,'sku-header'])
Z([3,'sku-group-main'])
Z([[6],[[7],[3,'goodsAttributesOpt']],[3,'show']])
Z(z[0])
Z(z[1])
Z([[8],'change',[[8],'en',[1,'onPluginsChange']]])
Z([[7],[3,'goodsAttributesOpt']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_8=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_8_1()
var oXB=_mz(z,'a',['bind:_init',0,'bind:close',1,'bind:opened',1,'bind:preview',2,'bind:selected',3,'bind:submit',4,'customStyle',5,'data-t',6,'event',7,'extraData',8,'goods',9,'kdtId',10,'pointsConfig',11,'show',12,'sku',13,'skuConfig',14,'themeTag',15],[],e,s,gg)
var fYB=_mz(z,'slot',['name',17,'slot',1],[],e,s,gg)
_(oXB,fYB)
var cZB=_n('view')
_rz(z,cZB,'slot',19,e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,20,e,s,gg)){h1B.wxVkey=1
var o2B=_mz(z,'b',['bind:_init',21,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(h1B,o2B)
}
h1B.wxXCkey=1
h1B.wxXCkey=3
_(oXB,cZB)
_(r,oXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.wxml'] = [$gwx59_XC_8, './packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.wxml'] = $gwx59_XC_8( './packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.js";define("packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("xyc3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{xyc3:function(t,e,s){s.r(e);var i=s("+I+c"),a=s("Fcif"),o=s("US/N"),r=s("deif"),u=s("2p7Y"),d=s("hOS2"),n=s("sqjt"),h=s("5HCC"),c=s("pgby"),k=s("tS13"),l=s("Oeeh"),m=s("52j6"),g=s("mY4v"),b=s("AGZf"),S=s("NHEX"),p=s.n(S),f=s("sctb"),D=s("YeA1"),y=["itemDataModel","option"],C=["postData"],j=["降价拍","团购返现","多人拼团","周期购","定金膨胀","阶梯拼团","积分兑换"],v=getApp(),O={props:{source:String,isShow:Boolean,searchParams:Object,skuScene:String},data:()=>({showDecoSku:!1,offlineId:0,kdtId:0,containerStyle:"",multistore:{},goods:{},sku:{},skuConfig:{},showEvent:{},pointsConfig:{},themeVars:"",extraData:{},themeTag:{plain:!1},selectedSkuId:0,selectedSkuComb:{},buyBtnFirstClickTime:0,buyBtnClicked:!1,loggerName:""}),computed:{customStyle(){return this.containerStyle+this.themeVars},goodsAttributesOpt(){var t,e,s=this.sku&&this.sku.itemSalePropList;return{show:!(null==s||!s.length),goodsAttributes:s,activityName:null==(t=this.showEvent)?void 0:t.activityName,goodsId:this.goods.id,kdtId:Number(this.kdtId),price:(null==(e=this.selectedSkuComb)?void 0:e.price)||0,skuId:this.selectedSkuId}}},watch:{isShow:{handler(t){t?this.searchParams&&this.searchParams.alias?this.getSkuInfo({alias:this.searchParams.alias}):Object(b.a)("缺少必要参数！"):this.showDecoSku=!1}}},created(){this.bizTrade=new f.a,Object(D.b)(this,["offlineId","containerStyle","multistore","kdtId","pointsConfig","themeVars","themeTag","skuConfig","sku","goods"]),Object(D.d)(this,{"sku:show":t=>this.getSkuInfo(t),"sku:addCart":t=>this.addCart(t),"sku:independentShow":t=>this.onSkuShow(t),"sku:afterAddCart":t=>this.afterAddCart(t),"sku:afterBuy":t=>this.afterBuy(t),"time:clickSkuButton":t=>{this.buyBtnFirstClickTime=t}}),Object(D.e)(this,{beforeFormatSku:t=>{var{res:e,alias:s}=t;return this.judgeToGoodsDetailPage(e,s)}})},methods:{onSkuShow(t){this.showEvent=t,t.skuOptions.resetSku&&(this.extraData={}),this.showDecoSku=!0},onSkuSelected(t){var[e]=this.ctx.process.invoke("sku:selectData",t,this.skuData);this.ctx.cloud.emit("onSkuSelected",e),this.selectedSkuComb=t.selectedSkuComb;var{skuId:s,id:i}=this.selectedSkuComb||{};this.selectedSkuId=i||s||0},onPreview(t){this.ctx.event.emit("sku:preview",t)},onHideSku(){try{this.loggerName&&(this.ctx.hummer.mark.end(this.loggerName),this.loggerName="")}catch(t){}this.showDecoSku=!1,this.ctx.cloud.emit("onClose")},onPluginsChange(t){this.extraData=Object(a.a)({viewUpdate:!0},t)},judgeToGoodsDetailPage(t,e){var s={res:t,jumpToGoodsPage:!1},i=p()(t,"itemDataModel.isVirtual",0),a=p()(t,"itemActivitySpuModels[0].type",""),o=p()(t,"activityInfo",[]);return t.jumpToGoodsPage||3==+i||"depositExpansion"===a||o.length&&j.some(t=>o.indexOf(t)>=0)?(s.jumpToGoodsPage=!0,Object(D.a)().dmc.navigate("GoodsDetail",{alias:e}),Promise.resolve(s)):Promise.resolve(s)},getSkuInfo(t){var{alias:e,timingSaleHideBuyBtnInSku:s}=t;t.containerStyle&&(this.containerStyle=t.containerStyle),this.buyBtnFirstClickTime||"H5_DECORATE_GOODS"!==t.birthdayScene&&"WEAAPP_DECORATE_GOODS"!==t.birthdayScene||(this.buyBtnFirstClickTime=Date.now()),Object(o.default)({path:"/wscshop/sku/skudata.json",data:Object(r.a)({data:t,offlineId:this.offlineId})}).then(t=>this.judgeToGoodsDetailPage(t,e)).then(t=>{var{res:o,jumpToGoodsPage:r}=t;this.skuData=o;var{itemDataModel:k,option:l={}}=o,m=Object(i.a)(o,y);if(r)this.buyBtnFirstClickTime=0;else{if(!m.stockNum)return this.buyBtnFirstClickTime=0,void Object(b.a)("该商品已售罄！");var{itemId:g,comboMark:S={},comboDetailModel:p={}}=k||{};this.ctx.data.goodsCombineInfoBizSku=Object(a.a)({},S,p);var f=Object(u.a)(l),{shopConfig:D}=this.ctx.data;this.skuConfig=Object(d.a)({data:o,timingSaleHideBuyBtnInSku:s,shopConfig:D,couponId:f,skuScene:this.skuScene}),this.sku=Object(n.a)(o,f);var C=Object(h.a)({goods:this.goods,data:o,itemId:g,skuScene:this.skuConfig.skuScene});this.goods=Object(c.a)({itemDataModel:k,alias:e}),this.onSkuShow(C)}}).catch(t=>{Object(b.a)(t.msg||"获取商品信息错误")})},onSkuOpened(){if(this.buyBtnFirstClickTime&&!this.buyBtnClicked)try{this.ctx.hummer.mark.start("non-goods-detail-sku-popup",this.buyBtnFirstClickTime),this.ctx.hummer.mark.end("non-goods-detail-sku-popup"),this.buyBtnClicked=!0}catch(t){}},afterAddCart(t){if(v.getYouZanYunSdk){var e=v.getYouZanYunSdk(),s=getCurrentPages(),i="/"+s[s.length-1].route;e.app.trigger("beforeAddCart",{skuId:t.skuId,title:t.title,id:t.goodsId,selectedNum:t.num,pageUrl:i})}this.afterSubmitData()},afterBuy(t){var{postData:e}=t,s=Object(i.a)(t,C);this.afterSubmitData();var o=p()(e,"common.orderFrom");this.bizTrade.onBuyEnd(Object(a.a)({},s,{kdtId:e.kdtId,orderFrom:o}))},submitData(){if(this.isLoading)return Object(b.a)("数据提交中，请勿重复提交。");this.isLoading=!0,this.inSkuScene!==k.c.ADD_CART?this.ctx.process.invokePipe("sku:beforeBuyAsync",this.postData).then(()=>{Object(l.a)(this.sku).then(()=>{this.bizTrade.buyHandler(this.postData).then(t=>{this.bookKey=t.bookKey,this.ctx.process.invokePipe("sku:afterBuyAsync",t).then(()=>{this.afterBuy(Object(a.a)({},t,{postData:this.postData}))})})})}):this.ctx.process.invokePipe("sku:beforeAddCartAsync",this.postData).then(()=>{this.bizTrade.addCartHandler(this.postData).then(()=>{this.afterAddCart(Object(a.a)({},this.postData,{title:this.skuData.itemDataModel.title}))})})},afterSubmitData(){this.isLoading=!1,this.onHideSku()},addCart(t){this.doSubmit(Object(a.a)({},t,{skuScene:k.c.ADD_CART}))},doSubmit(t){try{this.loggerName="goods-buy-now",t.skuScene===k.c.ADD_CART&&(this.loggerName="goods-add-cart"),this.ctx.hummer.mark.start(this.loggerName)}catch(t){}if("buyButton"!==this.source){var{skuScene:e,skuData:s}=t,{goods:i,sku:a,multistore:o,kdtId:r}=this,{goodsCombineInfoBizSku:u}=this.ctx.data,d=this.ctx.logger.getLogParams();this.inSkuScene=e,this.postData=Object(m.a)({logParams:d,goodsCombineInfoBizSku:u,sku:a,submitData:t,goods:i,multistore:o,kdtId:r}),Object(g.a)(s,this.ctx.logger.log),this.submitData()}else this.ctx.event.emit("submit:act",t)}},ud:!0},I=s("9ZMt");e.default=I.default.component(O)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main.js");$gwx59_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_9 || [];
function gz$gwx59_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showGoodsShowcase']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[2])
Z(z[2])
Z([[7],[3,'buyerId']])
Z([[9],[[9],[[8],'log',[[8],'en',[1,'doLog']]],[[8],'dmcJump',[[8],'en',[1,'dmcJump']]]],[[8],'openFloatGoods',[[8],'en',[1,'openFloatGoods']]]])
Z([[7],[3,'goodsShocase']])
Z([[7],[3,'hasGoodsShowcase']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'loggerObj']])
Z([[7],[3,'offlineId']])
Z([[6],[[7],[3,'routeData']],[3,'route']])
Z([[7],[3,'routeKey']])
Z([[7],[3,'shopMetaInfo']])
Z([[7],[3,'themeVars']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_9=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_9_1()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
var l5B=_mz(z,'a',['bind:_init',1,'bind:dmc-jump',1,'bind:log',2,'bind:open-float-goods',3,'buyerId',4,'data-t',5,'goodsShocase',6,'hasGoodsShowcase',7,'kdtId',8,'loggerObj',9,'offlineId',10,'route',11,'routeKey',12,'shopMetaInfo',13,'themeVars',14],[],e,s,gg)
_(o4B,l5B)
}
o4B.wxXCkey=1
o4B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.wxml'] = [$gwx59_XC_9, './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.wxml'] = $gwx59_XC_9( './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.js";define("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("toc4",Object.assign({},require("~/v.js").modules,{toc4:function(e,o,t){t.r(o);var r=t("YeA1"),s=t("Tewj"),a={props:{showGoodsShowcase:{type:Boolean,default:!0}},data(){return{hasGoodsShowcase:!1,routeData:{},themeVars:"",loggerObj:{logger:this.ctx.logger},kdtId:"",marketing:{},offlineId:0,buyerId:0,shopMetaInfo:{},routeKey:""}},created(){var{route:e,getQuery:o}=this.ctx.env;this.routeData={route:e,query:o()};var t=Math.random();this.routeKey=""+e+t,Object(r.b)(this,["kdtId","themeVars","offlineId","shopMetaInfo","buyerId","hasGoodsShowcase","goodsShocase"]),Object(r.d)(this,{"goods:showcase":e=>{s.default.trigger("popupContainer:goods:showcase"+this.routeKey,e)}})},methods:{doLog(e){this.ctx.logger.log(e)},dmcJump(e){var{type:o,page:t,options:r,extra:s}=e;this.ctx.dmc[o](t,r,s)},openFloatGoods(e){var{open:o}=e;this.ctx.data.openFloatGoods=o}}},d=t("9ZMt");o.default=d.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/rt/GoodsShowcase.js");$gwx59_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_10 || [];
function gz$gwx59_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasGoodsShowcase']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'showcase-popup'])
Z([[7],[3,'customStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'close']]])
Z([3,'bottom'])
Z([1,true])
Z(z[7])
Z([[7],[3,'show']])
Z([[7],[3,'showComp']])
Z(z[1])
Z(z[2])
Z([3,'showcase-popup__close'])
Z([3,'#c8c9cc'])
Z([[8],'tap',[[8],'en',[1,'close']]])
Z([3,'cross'])
Z([3,'22px'])
Z([3,'showcase-popup__scroll--view'])
Z([3,'item'])
Z([[7],[3,'showcaseItemList']])
Z([3,'bizName'])
Z(z[1])
Z(z[2])
Z(z[2])
Z([[7],[3,'buyerId']])
Z([[9],[[8],'loaded',[[8],'en',[1,'handleLoaded']]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]])
Z([[7],[3,'item']])
Z([[7],[3,'kdtId']])
Z([[6],[[7],[3,'loggerData']],[3,'loggerParams']])
Z([[6],[[7],[3,'loggerData']],[3,'loggerSpm']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'isEmpty']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_10=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_10_1()
var t7B=_v()
_(r,t7B)
if(_oz(z,0,e,s,gg)){t7B.wxVkey=1
var e8B=_mz(z,'a',['bind:_init',1,'bind:click-overlay',1,'class',2,'customStyle',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
var o0B=_n('view')
var xAC=_mz(z,'b',['bind:_init',11,'bind:tap',1,'class',2,'color',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(o0B,xAC)
var oBC=_n('view')
_rz(z,oBC,'class',18,e,s,gg)
var cDC=_v()
_(oBC,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_mz(z,'c',['bind:_init',22,'bind:item-click',1,'bind:loaded',2,'buyerId',3,'data-t',4,'item',5,'kdtId',6,'loggerParams',7,'loggerSpm',8,'offlineId',9],[],cGC,oFC,gg)
_(oHC,aJC)
return oHC
}
cDC.wxXCkey=4
_2z(z,20,hEC,e,s,gg,cDC,'item','index','bizName')
var fCC=_v()
_(oBC,fCC)
if(_oz(z,32,e,s,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
_(o0B,oBC)
_(b9B,o0B)
}
b9B.wxXCkey=1
b9B.wxXCkey=3
_(t7B,e8B)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.wxml'] = [$gwx59_XC_10, './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.wxml'] = $gwx59_XC_10( './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.js";define("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("zTyA",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{zTyA:function(e,t,s){s.r(t);var o=s("Fcif"),a=s("9ZMt"),i=s("Tewj"),r=s("07Mu"),h=s("CYhF"),n=s("luHS"),d={name:"goods-showcase",props:{hasGoodsShowcase:Boolean,themeVars:String,kdtId:Number,buyerId:Number,offlineId:Number,shopMetaInfo:Object,route:String,loggerObj:Object,routeKey:String,goodsShocase:String},data(){return{show:!1,showComp:!1,showcaseListMap:{},showcaseItemList:Object(n.a)({showcaseItemList:h.SHOWCASE_ITEM_LIST,kdtId:this.kdtId,oid:this.offlineId})}},computed:{isEmpty(){return Object.keys(this.showcaseListMap).length===this.showcaseItemList.length&&Object.values(this.showcaseListMap).every(e=>Array.isArray(e)&&0===e.length)},customStyle(){return"background-color: #f7f8fa;"+this.themeVars+this.goodsShocase},loggerData(){var{logger:e=()=>({})}=this.loggerObj;return{loggerSpm:e.getPageSpm(),loggerParams:e.getLogParams()}}},watch:{shopMetaInfo(e){e&&this.fetchGoodsShowcaseIcon()},routeKey:{handler(e){var t=this;e&&i.default.on("popupContainer:goods:showcase"+e,function(e){void 0===e&&(e=!0),t.show=e,e&&(t.showComp=!0)})},immediate:!0},showcaseListMap(e){if(Object.keys(e).length===this.showcaseItemList.length){var t=Object.keys(e).reduce((t,s)=>[...t,...e[s].map(e=>e.loggerParams)],[]);this.$emit("log",{et:"view",ei:"view",en:"商品曝光",params:{view_objs:t}})}}},created(){},destroyed(){i.default.off("popupContainer:goods:showcase"+this.routeKey)},methods:{close(){this.show=!1},handleLoaded(e){var{bizName:t,recommendList:s}=e;this.showcaseListMap=Object(o.a)({},this.showcaseListMap,{[t]:s||[]})},handleItemClick(e){var{alias:t,loggerParams:s,imageUrl:o,title:a="",width:i,height:r,menberPrice:h=0}=e,{banner_id:n,alg:d}=s;s.goods_name=a,s.menberPrice=h,this.$emit("log",{et:"click",ei:"open_goods",en:"打开商品详情",params:s}),this.$emit("dmc-jump",{type:"navigate",page:"GoodsDetail",options:{alias:t,banner_id:n,alg:d},extra:{bizParams:{pageType:"GoodsDetail",alias:t,image:{url:o,width:i,height:r},title:a}}})},fetchGoodsShowcaseIcon(){var e=Object(n.b)("web"===a.default.getEnv()?h.URL_PATTERN_MAP_WEB:h.URL_PATTERN_MAP_MINI,this.route);if(!(h.HAS_GOODS_SHOWCASE_PAGE_TYPES.indexOf(e)>-1))return!1;Object(r.a)({kdtId:this.kdtId,pageType:e}).then(e=>{var{iconData:t}=e||{};t&&this.$emit("open-float-goods",{open:!0})})}}};t.default=a.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/Widget.js");$gwx59_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_11 || [];
function gz$gwx59_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ump-tags-container'])
Z([[2,'>'],[[6],[[7],[3,'normalTags']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'normalTags']])
Z(z[2])
Z([3,'_tic'])
Z([3,'ump-tag'])
Z([[6],[[7],[3,'colors']],[3,'tagBgColor']])
Z([1,true])
Z([[6],[[7],[3,'colors']],[3,'tagTextColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_11=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_11_1()
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,1,e,s,gg)){bMC.wxVkey=1
var oNC=_v()
_(bMC,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_mz(z,'a',['bind:_init',6,'class',1,'color',2,'round',3,'textColor',4],[],fQC,oPC,gg)
_(cRC,oTC)
return cRC
}
oNC.wxXCkey=4
_2z(z,4,xOC,e,s,gg,oNC,'item','index','index')
}
else{bMC.wxVkey=2
}
bMC.wxXCkey=1
bMC.wxXCkey=3
_(r,eLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.wxml'] = [$gwx59_XC_11, './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.wxml'] = $gwx59_XC_11( './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.js";define("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("c4vZ",Object.assign({},require("../../../../../../../../c.js").modules,require("~/v.js").modules,{c4vZ:function(e,a,s){s.r(a);var t=s("7oI0"),r={name:"ump-tags",props:{showTags:{type:Array,default:()=>[]},showDefaultTags:{type:Array,default:()=>[]},maxNum:{type:Number,default:0}},data:()=>({colors:t.a}),computed:{normalTags(){return this.showTags.slice(0,this.maxNum)},defaultTags(){return this.showDefaultTags.slice(0,this.maxNum)}},ud:!0},u=s("9ZMt");a.default=u.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/components/ump-tags/index.js");$gwx59_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_12 || [];
function gz$gwx59_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'loadMore']]])
Z([3,'swipe'])
Z([1,false])
Z(z[4])
Z([[7],[3,'loadingMore']])
Z([[7],[3,'layoutConfig']])
Z(z[0])
Z([3,'item'])
Z([[7],[3,'formatRecommendList']])
Z([3,'alias'])
Z(z[7])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'card']])
Z(z[0])
Z(z[1])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'cap-card-text-info'])
Z([[7],[3,'showCornerMark']])
Z([3,'card-custom-tags'])
Z(z[0])
Z([1,1])
Z([[6],[[7],[3,'item']],[3,'showDefaultTags']])
Z([[6],[[7],[3,'item']],[3,'showTags']])
Z([[2,'&&'],[[7],[3,'showMoreBtn']],[[7],[3,'listLoaded']]])
Z(z[7])
Z(z[0])
Z(z[1])
Z([3,'showcase-item-more'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z(z[0])
Z([3,'showcase-item-more-icon'])
Z([[2,'!'],[[7],[3,'listLoaded']]])
Z(z[7])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_12=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_12_1()
var oVC=_mz(z,'d',['bind:_init',0,'bind:load',1,'data-t',1,'direction',2,'finished',3,'immediateCheck',4,'loading',5],[],e,s,gg)
var lWC=_mz(z,'a',['_opt',7,'bind:_init',1],[],e,s,gg)
var eZC=_v()
_(lWC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_mz(z,'b',['_opt',12,'bind:_init',1],[],x3C,o2C,gg)
var h7C=_mz(z,'c',['_opt',14,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],x3C,o2C,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,19,x3C,o2C,gg)){o8C.wxVkey=1
}
var c9C=_n('view')
_rz(z,c9C,'slot',20,x3C,o2C,gg)
var o0C=_mz(z,'e',['bind:_init',21,'maxNum',1,'showDefaultTags',2,'showTags',3],[],x3C,o2C,gg)
_(c9C,o0C)
_(h7C,c9C)
o8C.wxXCkey=1
_(c6C,h7C)
_(o4C,c6C)
return o4C
}
eZC.wxXCkey=4
_2z(z,10,b1C,e,s,gg,eZC,'item','index','alias')
var aXC=_v()
_(lWC,aXC)
if(_oz(z,25,e,s,gg)){aXC.wxVkey=1
var lAD=_mz(z,'b',['_opt',26,'bind:_init',1],[],e,s,gg)
var aBD=_mz(z,'view',['bind:tap',28,'class',1,'data-t',2],[],e,s,gg)
var tCD=_mz(z,'i',['bind:_init',31,'class',1],[],e,s,gg)
_(aBD,tCD)
_(lAD,aBD)
_(aXC,lAD)
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,33,e,s,gg)){tYC.wxVkey=1
var eDD=_mz(z,'b',['_opt',34,'bind:_init',1],[],e,s,gg)
_(tYC,eDD)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
tYC.wxXCkey=3
_(oVC,lWC)
_(r,oVC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'] = [$gwx59_XC_12, './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'] = $gwx59_XC_12( './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.js";define("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/Dpu",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/Dpu":function(e,t,s){s.r(t);var a=s("Fcif"),i=s("9ZMt"),r=s("Vg0o"),o=s("OK7I"),m=s.n(o),d=s("NHEX"),n=s.n(d),u=s("oWYj"),h=s("dXlM"),c={name:"goods-recommend",props:{bizName:String,show:{type:Boolean,default:!1},kdtId:{type:Number,default:0},buyerId:{type:Number,default:0},offlineId:{type:Number,default:0},loggerSpm:{type:String,default:".0"},loggerParams:{type:Object,default:()=>({})},goodsNumber:{type:Number,default:6},maxGoodsNumber:{type:Number,default:20},layoutConfig:{type:Object,default:()=>({})},callbackConfig:{type:Object,default:()=>({})},titleConfig:{type:Object,default:()=>({})},pageRandomNumber:{type:String,default:m()(8)},componentIndex:{type:Number,default:0},customRecommendName:{type:String,default:"个性化推荐"},extraParams:{type:Object,default:()=>({})},showCornerMark:{type:Boolean,default:!1}},data(){return{ajaxing:!1,recommendList:[],curTitleConfig:{},showTitle:!1,loadingMore:!1,page:1,hasMore:!0,recommendName:this.customRecommendName,showMoreBtn:!1,listLoaded:!1}},computed:{finished(){return!this.hasMore||!(this.maxGoodsNumber>0)||this.recommendList.length>=this.maxGoodsNumber},formatRecommendList(){return Object(h.b)(this.recommendList)},uuid(){return n()(this.loggerParams,"user.uuid","")}},mounted(){this.fetchList()},methods:{jumpPage(){this.$emit("jump-page",{bizName:this.bizName})},getFetchExtraParams(){var e=Object(a.a)({storeId:this.offlineId,extraRecs:[],isMini:"web"!==i.default.getEnv()},this.extraParams),{storeId:t,extraRecs:s,isMini:r,goodsId:o}=e;return{storeId:t,extraRecs:s,isMini:r,goodsId:o}},fetchList(e){return Object(u.a)({kdtId:this.kdtId,buyerId:this.buyerId,pageNum:e||1,pageSize:this.goodsNumber,bizName:this.bizName,extraParams:this.getFetchExtraParams(),uuid:this.uuid}).then(t=>{var{list:s=[],hasMore:i}=t;this.hasMore=i;var o=Object(h.a)({list:Object(r.mapKeysToCamelCase)(s),curLength:this.recommendList.length,bannerOpt:{loggerSpm:this.loggerSpm,componentIndex:this.componentIndex,pageRandomNumber:this.pageRandomNumber},recommendName:this.recommendName}),m=[...this.recommendList,...o].slice(0,this.maxGoodsNumber).map((e,t)=>Object(a.a)({},e,{index:t}));setTimeout(()=>{this.listLoaded=!0},200),this.showMoreBtn=i&&m.length>=this.goodsNumber,(e||1===this.page)&&this.$emit("render-success",{hasMore:i,recommendList:m}),this.recommendList=m}).catch(()=>{this.$emit("load-failed")})},loadMore(){var e=this.page+1;this.loadingMore=!0,this.fetchList(e).then(()=>{this.loadingMore=!1,this.page=e})},handleItemClick(e){this.$emit("item-click",e)}}};t.default=i.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.js");$gwx59_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_13 || [];
function gz$gwx59_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showItem']])
Z([3,'showcase-item'])
Z([[7],[3,'showcaseStyle']])
Z([3,'_p'])
Z([3,'showcase-item__more'])
Z([[8],'tap',[[9],[[8],'en',[1,'jumpPage']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'_tic'])
Z([3,'showcase-item__more-icon'])
Z([3,'arrow'])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'bizName']])
Z([[7],[3,'buyerId']])
Z([[7],[3,'recommendName']])
Z([[9],[[9],[[9],[[8],'renderSuccess',[[8],'en',[1,'handleLoadedFn']]],[[8],'loadFailed',[[8],'en',[1,'handleLoadedFn']]]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]],[[8],'jumpPage',[[8],'en',[1,'jumpPage']]]])
Z([[7],[3,'goodsNumber']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'loggerParams']])
Z([[7],[3,'loggerSpm']])
Z([[7],[3,'maxGoodsNumber']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'loaded']])
Z([[6],[[7],[3,'item']],[3,'showCornerMark']])
Z(z[6])
Z([3,'20px'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_13=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_13_1()
var oFD=_v()
_(r,oFD)
if(_oz(z,0,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oHD=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var fID=_mz(z,'a',['bind:_init',6,'class',1,'name',2],[],e,s,gg)
_(oHD,fID)
_(xGD,oHD)
var cJD=_mz(z,'c',['bind:_init',9,'bind:item-click',1,'bind:jump-page',2,'bind:load-failed',3,'bind:render-success',4,'bizName',5,'buyerId',6,'customRecommendName',7,'data-t',8,'goodsNumber',9,'kdtId',10,'layoutConfig',11,'loggerParams',12,'loggerSpm',13,'maxGoodsNumber',14,'offlineId',15,'show',16,'showCornerMark',17],[],e,s,gg)
_(xGD,cJD)
var hKD=_mz(z,'b',['bind:_init',27,'size',1],[],e,s,gg)
_(xGD,hKD)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.wxml'] = [$gwx59_XC_13, './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.wxml'] = $gwx59_XC_13( './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.js";define("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("4skK",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{"4skK":function(e,t,i){i.r(t);var d=i("CYhF"),m=i("YeA1"),o={props:["item","kdtId","buyerId","offlineId","loggerSpm","loggerParams"],data:()=>({showItem:!0,showMoreBtn:!1,loaded:!1,maxGoodsNumber:10,goodsNumber:10,recommendName:"智能商品悬浮窗",layoutConfig:{type:"swipe",itemMargin:12}}),computed:{showcaseStyle(){return this.item.backgroundImage?"background-image: url("+this.item.backgroundImage+"); background-size: cover;":""}},methods:{handleLoadedFn(e){void 0===e&&(e={}),this.loaded=!0;var{recommendList:t=[]}=e;0===t.length&&(this.showItem=!1),this.$emit("loaded",{bizName:this.item.bizName,recommendList:t})},handleItemClick(e){this.$emit("item-click",e)},jumpPage(e){var{bizName:t}=e;Object(m.a)().dmc.navigate(d.Biz2Dmc[t],{kdtId:this.kdtId,oid:this.offlineId})}},ud:!0},a=i("9ZMt");t.default=a.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-showcase-item/index.js");$gwx59_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_14 || [];
function gz$gwx59_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'button-wrapper'])
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'WX_KF']]])
Z([3,'_p'])
Z([a,[[7],[3,'contactClass']],[3,' '],[[2,'?:'],[[7],[3,'opacityFull']],[1,'opacity-full'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'onWXKFTap']]])
Z([[7],[3,'hoverClass']])
Z([[7],[3,'contactStyle']])
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'WX_IM']]])
Z([[7],[3,'appParamter']])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[7],[3,'businessId']])
Z([a,z[3][1],z[3][2],z[3][3]])
Z([[9],[[9],[[9],[[9],[[9],[[8],'contact',[[8],'en',[1,'onContact']]],[[8],'getphonenumber',[[8],'en',[1,'onGetphonenumber']]]],[[8],'error',[[8],'en',[1,'onError']]]],[[8],'opensetting',[[8],'en',[1,'onOpensetting']]]],[[8],'lauchapp',[[8],'en',[1,'onLauchapp']]]],[[8],'tap',[[8],'en',[1,'onWXIMTap']]]])
Z([[2,'||'],[[7],[3,'disabled']],[[2,'!'],[[7],[3,'sessionFrom']]]])
Z([[7],[3,'formType']])
Z(z[5])
Z([[7],[3,'hoverStartTime']])
Z([[7],[3,'hoverStayTime']])
Z([[7],[3,'hoverStopPropagation']])
Z([[7],[3,'lang']])
Z([[7],[3,'loading']])
Z([[7],[3,'openType']])
Z([[7],[3,'plain']])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[7],[3,'size']])
Z(z[6])
Z([[7],[3,'type']])
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'YZ_IM']]])
Z(z[2])
Z([a,z[3][1],z[3][2],z[3][3]])
Z([[8],'tap',[[8],'en',[1,'onYZIMTap']]])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'NO_IM']]])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_14=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_14_1()
var cMD=_n('view')
_rz(z,cMD,'class',0,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,1,e,s,gg)){oND.wxVkey=1
var tQD=_mz(z,'button',['bind:tap',2,'class',1,'data-t',2,'hoverClass',3,'style',4],[],e,s,gg)
var eRD=_n('slot')
_(tQD,eRD)
_(oND,tQD)
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,7,e,s,gg)){lOD.wxVkey=1
var bSD=_mz(z,'button',['appParamter',8,'bind:contact',1,'bind:error',2,'bind:getphonenumber',3,'bind:lauchapp',4,'bind:opensetting',5,'bind:tap',6,'businessId',7,'class',8,'data-t',9,'disabled',10,'formType',11,'hoverClass',12,'hoverStartTime',13,'hoverStayTime',14,'hoverStopPropagation',15,'lang',16,'loading',17,'openType',18,'plain',19,'sendMessageImg',20,'sendMessagePath',21,'sendMessageTitle',22,'sessionFrom',23,'showMessageCard',24,'size',25,'style',26,'type',27],[],e,s,gg)
var oTD=_n('slot')
_(bSD,oTD)
_(lOD,bSD)
}
var aPD=_v()
_(cMD,aPD)
if(_oz(z,36,e,s,gg)){aPD.wxVkey=1
var xUD=_mz(z,'button',['bind:tap',37,'class',1,'data-t',2,'hoverClass',3,'style',4],[],e,s,gg)
var oVD=_n('slot')
_(xUD,oVD)
_(aPD,xUD)
}
else if(_oz(z,42,e,s,gg)){aPD.wxVkey=2
var fWD=_n('slot')
_(aPD,fWD)
}
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
_(r,cMD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.wxml'] = [$gwx59_XC_14, './packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.wxml'] = $gwx59_XC_14( './packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.js";define("packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Epa4",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{Epa4:function(e,t,r){r.r(t);var a=r("eijD"),i=r("Fcif"),o=r("9ZMt"),n=r("KrsW"),s=r("US/N"),l=r("w2Y9"),d=r.n(l),m=r("z9IR"),p=r("fjvq"),g=r("YeA1"),c=r("GFyo"),h=o.default.getApp(),u="YZ_IM",I="WX_IM",f={WEBVIEW:"webview",ORIGINAL:"original"},v={mixins:[n.b.externalClassesMixin(["contact-class"])],props:{opacityFull:{type:Boolean,value:!1},contactStyle:{type:String,value:""},size:String,type:String,plain:Boolean,disabled:Boolean,loading:Boolean,formType:String,openType:String,hoverClass:String,hoverStopPropagation:Boolean,hoverStartTime:Number,hoverStayTime:Number,lang:String,sessionFrom:String,sendMessageTitle:String,sendMessagePath:String,sendMessageImg:String,appParamter:String,showMessageCard:String,businessId:String},data:()=>({mode:"NO_IM",WX_IM:I,YZ_IM:u,NO_IM:"NO_IM",WX_KF:"WX_KF",kfLink:"",corpId:"",initDowngradeTimer:0}),watch:{sessionFrom(e){var t;e||null==(t=h.logger)||t.appError({message:"sessionFrom数据异常"})}},created(){Promise.resolve(this.init()).catch(e=>{var t;null==(t=h.logger)||t.appError({message:"客服会话入口初始化异常",detail:Object(i.a)({error:e.message||e.msg||e.errMsg||""},this.getLogBaseParams())})}),this.initDowngradeTimer=setTimeout(()=>{var e;"NO_IM"===this.mode&&(null==(e=h.logger)||e.appError({message:"多客服触发降级",detail:this.getLogBaseParams()}),this.mode=I)},1e4)},destroyed(){clearTimeout(this.initDowngradeTimer)},methods:{init(){var e=this;return Object(a.a)(function*(){var t,r;try{r=yield Object(c.c)("IM_ENTRY_CONFIG_KEY")}catch(t){return e.fetchEntryConfig()}if(null==(t=r)||!t.data||r.data.expire<Date.now())return e.fetchEntryConfig();var{mode:a,kfLink:i,corpId:o}=r.data.value||{};return i&&o?(e.kfLink=i,e.corpId=o,void(e.mode="WX_KF")):[I,u].includes(a)?void(e.mode=a):e.fetchEntryConfig()})()},fetchEntryConfig(){var e=this;return Object(a.a)(function*(){var t=o.default.$native.canIUse("openCustomerServiceChat"),[r={mmpChannelType:f.ORIGINAL},a=!1]=yield Promise.all([Object(p.a)(),t?Object(p.b)():Promise.resolve(!1)]).catch(t=>{var r;return null==(r=h.logger)||r.appError({message:"客服会话入口配置获取异常",detail:Object(i.a)({error:t.message||t.msg||t.errMsg||""},e.getLogBaseParams())}),[]}),n=r.mmpChannelType===f.WEBVIEW?u:I;if(a&&a.corpId&&a.kfLink)return e.kfLink=a.kfLink,e.corpId=a.corpId,e.mode="WX_KF",void Object(c.g)("IM_ENTRY_CONFIG_KEY",{value:{mode:n,kfLink:a.kfLink,corpId:a.corpId},expire:Date.now()+18e4});Object(c.g)("IM_ENTRY_CONFIG_KEY",{value:{mode:n,kfLink:"",corpId:""},expire:Date.now()+18e4}),e.mode=n})()},onContact(e){var t;e&&this.$emit("contact",{}),null!=e&&null!=(t=e.detail)&&t.path&&Object(g.a)().dmc.navigate(d.a.add(e.detail.path,e.detail.query))},onIMTap(e){var t;e&&this.$emit("click",e.detail),null==(t=h.logger)||null==t.skynetLog||t.skynetLog({message:"点击客服会话按钮",detail:this.getLogBaseParams()})},getLogBaseParams(){return{mode:this.mode,openType:this.openType,formType:this.formType,sessionFrom:this.sessionFrom,extInfo:{url:this.kfLink},corpId:this.corpId}},onGetphonenumber(e){e&&this.$emit("getphonenumber",e.detail)},onError(e){e&&this.$emit("error",e.detail)},onOpensetting(e){e&&this.$emit("opensetting",e.detail)},onLaunchapp(e){e&&this.$emit("launchapp",e.detail)},onWXIMTap(e){this.onIMTap(e)},onYZIMTap(e){this.onIMTap(e),Object(g.a)().dmc.navigate("ImIndex",{sessionFrom:this.sessionFrom})},onWXKFTap(e){this.onIMTap(e),o.default.$native.openCustomerServiceChat({extInfo:{url:this.kfLink},corpId:this.corpId,fail:e=>{var{errCode:t,errMsg:r}=e||{};Object(s.default)({path:"/v3/im/api/weixin-kf/report-visited-mmp-error.json",method:"POST",withCredentials:!0,data:{mmpErrInfo:JSON.stringify({errCode:t,errMsg:r})}}),m.a.alert({message:"网络错误，请重试"})}})}},ud:!0};t.default=o.default.component(v)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/components/MessageContactButton.js");$gwx59_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_15 || [];
function gz$gwx59_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'contact']],[3,'isImOrder']])
Z([3,'message-contact'])
Z([3,'_tic'])
Z([[7],[3,'hasUserInfo']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b1-7']],[[2,'==='],[[7],[3,'rmId']],[1,'b9-11']]],[[2,'==='],[[7],[3,'rmId']],[1,'b18-69']]],[[2,'==='],[[7],[3,'rmId']],[1,'b7-24']]],[[2,'==='],[[7],[3,'rmId']],[1,'b39-8']]],[[2,'==='],[[7],[3,'rmId']],[1,'b0-7']]],[[2,'==='],[[7],[3,'rmId']],[1,'b21-20']]],[[2,'==='],[[7],[3,'rmId']],[1,'b8-4']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-8']]],[[2,'==='],[[7],[3,'rmId']],[1,'b10-14']]],[[2,'==='],[[7],[3,'rmId']],[1,'b35-4']]],[[2,'==='],[[7],[3,'rmId']],[1,'b15-4']]])
Z(z[2])
Z([3,'_p'])
Z([[6],[[7],[3,'messageContact']],[3,'businessId']])
Z([3,'message-contact__btn_wrapper'])
Z([3,'message-contact__btn'])
Z([[8],'contact',[[8],'en',[1,'onContactBack']]])
Z([3,'none'])
Z([3,'contact'])
Z([[6],[[7],[3,'messageContact']],[3,'messageImg']])
Z([[6],[[7],[3,'messageContact']],[3,'messagePath']])
Z([[6],[[7],[3,'messageContact']],[3,'sourceParam']])
Z([[6],[[7],[3,'messageContact']],[3,'messageCard']])
Z(z[2])
Z([3,'message-contact__btn__icon'])
Z([3,'comment-circle-o'])
Z([3,'14px'])
Z(z[2])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b18-69']],[[2,'==='],[[7],[3,'rmId']],[1,'b7-24']]],[[2,'==='],[[7],[3,'rmId']],[1,'b21-20']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-8']]])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z(z[2])
Z(z[6])
Z([3,'message-contact__btn user-authorize-wrapper'])
Z([[8],'next',[[8],'en',[1,'checkUserInfo']]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z(z[2])
Z(z[18])
Z([3,'chat-o'])
Z(z[20])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_15=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_15_1()
var hYD=_v()
_(r,hYD)
if(_oz(z,0,e,s,gg)){hYD.wxVkey=1
var oZD=_n('view')
_rz(z,oZD,'class',1,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,3,e,s,gg)){c1D.wxVkey=1
var o2D=_v()
_(c1D,o2D)
if(_oz(z,4,e,s,gg)){o2D.wxVkey=1
var l3D=_mz(z,'a',['bind:_init',5,'bind:contact',1,'businessId',2,'class',3,'contactClass',4,'data-t',5,'hoverClass',6,'openType',7,'sendMessageImg',8,'sendMessagePath',9,'sessionFrom',10,'showMessageCard',11],[],e,s,gg)
var a4D=_mz(z,'c',['bind:_init',17,'class',1,'name',2,'size',3],[],e,s,gg)
_(l3D,a4D)
_(o2D,l3D)
}
o2D.wxXCkey=1
o2D.wxXCkey=3
}
else{c1D.wxVkey=2
var t5D=_v()
_(c1D,t5D)
if(_oz(z,22,e,s,gg)){t5D.wxVkey=1
var e6D=_mz(z,'b',['authTypeList',23,'bind:_init',1,'bind:next',2,'class',3,'data-t',4,'kdtId',5,'rmId',6],[],e,s,gg)
var b7D=_mz(z,'c',['bind:_init',30,'class',1,'name',2,'size',3],[],e,s,gg)
_(e6D,b7D)
_(t5D,e6D)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
}
c1D.wxXCkey=1
c1D.wxXCkey=3
c1D.wxXCkey=3
_(hYD,oZD)
}
hYD.wxXCkey=1
hYD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.wxml'] = [$gwx59_XC_15, './packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.wxml'] = $gwx59_XC_15( './packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.js";define("packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wRe4",Object.assign({},require("~/v.js").modules,{wRe4:function(t,e,a){a.r(e);var s,n=a("Fcif"),r=a("w2Y9"),c=a.n(r);try{s=getApp()}catch(t){}var o={props:{sourceParam:Object,messagePath:String,messageImg:String,messageCard:Boolean},data:()=>({contact:{},hasUserInfo:!1,shopImConfig:{},contentText:"在线客服"}),computed:{messageContact(){var{shopImConfig:t,sourceParam:e,messagePath:a,messageImg:r,messageCard:c}=this;t.storeId=s.getOfflineId();var o=Object(n.a)({endpoint:t.endpoint},e);return t.storeId&&(o.site_id=t.storeId),Object(n.a)({sourceParam:JSON.stringify(o)},t,{messagePath:a,messageImg:r,messageCard:c})}},created(){this.unwatchContact=this.ctx.watch("contact",t=>{this.contact=t,this.setContentText(t)}),this.getImData(),this.checkUserInfo()},destroyed(){this.unwatchContact&&this.unwatchContact()},methods:{onContactBack(t){t&&t.path&&this.ctx.dmc.navigate(c.a.add(t.path,t.query))},setContentText(t){void 0===t&&(t={});var{imOrderText:e=""}=t,a={};try{a=JSON.parse(e)}catch(t){a={}}this.contentText=1===a.default?a.label:"在线客服"},getImData(){s.getImData().then(t=>{this.shopImConfig=t})},checkUserInfo(){this.ctx.lambdas.getUserInfo().then(t=>{this.hasUserInfo=!!t})}},ud:!0},h=a("9ZMt");e.default=h.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-im-im-message-contact-local/rt/MessageContact.js");$gwx59_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_16 || [];
function gz$gwx59_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'position:absolute; z-index:'],[[7],[3,'zIndex']]])
Z([3,'_tic'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'1'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_16=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_16_1()
var x9D=_n('view')
_rz(z,x9D,'style',0,e,s,gg)
var fAE=_mz(z,'a',['bind:_init',1,'mask',1,'show',2,'zIndex',3],[],e,s,gg)
_(x9D,fAE)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,5,e,s,gg)){o0D.wxVkey=1
}
o0D.wxXCkey=1
_(r,x9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.wxml'] = [$gwx59_XC_16, './packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.wxml'] = $gwx59_XC_16( './packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.js";define("packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("VUlC",Object.assign({},require("~/v.js").modules,{VUlC:function(e,t,r){r.r(t);var o={props:{show:Boolean,zIndex:{type:Number,default:100011},imgTop:{type:String,default:"30%"}},methods:{handleClose(){this.$emit("close")}},ud:!0},s=r("9ZMt");t.default=s.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/components/SubscribeGuide.js");$gwx59_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_17 || [];
function gz$gwx59_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_17=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.wxml'] = [$gwx59_XC_17, './packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.wxml'] = $gwx59_XC_17( './packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.js";define("packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8VnS",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"8VnS":function(e,s,r){r.r(s);var t=r("CzId"),c={created(){this.ctx.process.define("queryWechatSubscribeResult",t.b),this.ctx.process.define("getTemplateByScene",t.a),this.ctx.process.define("requestSubscribeMessagePush",t.c.bind(this))},ud:!0},i=r("9ZMt");s.default=i.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.js'});require("packages/async-feature-ext/rt/ext-tee-wsc-im-subscription-message-local/rt/Widget.js");$gwx59_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_18 || [];
function gz$gwx59_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isWebviewFeature']]])
Z([3,'_tic'])
Z(z[1])
Z([[7],[3,'shareTag']])
Z(z[1])
Z(z[3])
Z(z[1])
Z([1,true])
Z([[2,'+'],[[6],[[7],[3,'giftIconData']],[3,'bottom']],[1,'px;']])
Z([[6],[[7],[3,'giftIconData']],[3,'goaway']])
Z([1,10])
Z(z[1])
Z(z[7])
Z([[2,'+'],[[6],[[7],[3,'marketingIconData']],[3,'bottom']],[1,'px;']])
Z([[6],[[7],[3,'marketingIconData']],[3,'goaway']])
Z([[2,'&&'],[[7],[3,'showSceneMarketSubscribe']],[[7],[3,'canShowSceneMarketSubscribe']]])
Z(z[1])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleCloseSceneMarketSubscribe']]])
Z([3,'homeOrFeature'])
Z([[7],[3,'crmFromScenePlanId']])
Z([[2,'&&'],[[7],[3,'showShopPopManager']],[[2,'!'],[[7],[3,'showSceneMarketSubscribe']]]])
Z(z[1])
Z([[2,'?:'],[[7],[3,'isHomePage']],[1,1],[1,4]])
Z(z[1])
Z(z[1])
Z(z[17])
Z([[8],'onProtocolInitListen',[[8],'en',[1,'onProtocolInitListen']]])
Z([1,false])
Z([1,99999])
Z([[7],[3,'showLotteryCode']])
Z(z[1])
Z([3,'i'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'b1-21']],[[2,'==='],[[7],[3,'rmId']],[1,'b1-16']]]]],[[4],[[5],[[5],[1,'b0-21']],[[2,'==='],[[7],[3,'rmId']],[1,'b0-16']]]]]])
Z([3,'0'])
Z([[6],[[7],[3,'i']],[1,1]])
Z(z[1])
Z([[6],[[7],[3,'i']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_18=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_18_1()
var oDE=_v()
_(r,oDE)
if(_oz(z,0,e,s,gg)){oDE.wxVkey=1
var cEE=_n('view')
var eJE=_n('a')
_rz(z,eJE,'bind:_init',1,e,s,gg)
_(cEE,eJE)
var bKE=_n('b')
_rz(z,bKE,'bind:_init',2,e,s,gg)
_(cEE,bKE)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,3,e,s,gg)){oFE.wxVkey=1
var oLE=_mz(z,'c',['bind:_init',4,'shareTag',1],[],e,s,gg)
_(oFE,oLE)
}
var xME=_mz(z,'d',['bind:_init',6,'customPosition',1,'pBottom',2,'pGoaway',3,'zIndex',4],[],e,s,gg)
_(cEE,xME)
var oNE=_mz(z,'i',['bind:_init',11,'customPosition',1,'pBottom',2,'pGoaway',3],[],e,s,gg)
_(cEE,oNE)
var lGE=_v()
_(cEE,lGE)
if(_oz(z,15,e,s,gg)){lGE.wxVkey=1
var fOE=_mz(z,'e',['bind:_init',16,'bind:close',1,'data-t',2,'fromPage',3,'planId',4],[],e,s,gg)
_(lGE,fOE)
}
var aHE=_v()
_(cEE,aHE)
if(_oz(z,21,e,s,gg)){aHE.wxVkey=1
var cPE=_mz(z,'f',['bind:_init',22,'source',1],[],e,s,gg)
_(aHE,cPE)
}
var hQE=_n('g')
_rz(z,hQE,'bind:_init',24,e,s,gg)
_(cEE,hQE)
var oRE=_mz(z,'h',['bind:_init',25,'bind:onProtocolInitListen',1,'data-t',2,'noAutoAuth',3,'zIndex',4],[],e,s,gg)
_(cEE,oRE)
var tIE=_v()
_(cEE,tIE)
if(_oz(z,30,e,s,gg)){tIE.wxVkey=1
var cSE=_n('j')
_rz(z,cSE,'bind:_init',31,e,s,gg)
_(tIE,cSE)
}
var oTE=_v()
_(cEE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_v()
_(eXE,oZE)
if(_oz(z,35,tWE,aVE,gg)){oZE.wxVkey=1
var x1E=_mz(z,'k',['bind:_init',36,'rmId',1],[],tWE,aVE,gg)
_(oZE,x1E)
}
oZE.wxXCkey=1
oZE.wxXCkey=3
return eXE
}
oTE.wxXCkey=4
_2z(z,33,lUE,e,s,gg,oTE,'i','index','0')
oFE.wxXCkey=1
oFE.wxXCkey=3
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
tIE.wxXCkey=1
tIE.wxXCkey=3
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.wxml'] = [$gwx59_XC_18, './packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.wxml'] = $gwx59_XC_18( './packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.js";define("packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("6UDy",Object.assign({},require("~/v.js").modules,{"6UDy":function(e,t,a){a.r(t);var o=a("Fcif"),n=a("YeA1"),i={data:()=>({shareTag:null,showSceneMarketSubscribe:!1,canShowSceneMarketSubscribe:!1,crmFromScenePlanId:"",showShopPopManager:!1,bottom:0,giftIconData:{bottom:0,goaway:!1},marketingIconData:{bottom:0,goaway:!1},isWebviewFeature:!1,isHomePage:!1,showLotteryCode:!1}),created(){setTimeout(()=>{this.canShowSceneMarketSubscribe=!0},500),Object(n.b)(this,["shareTag","showSceneMarketSubscribe","crmFromScenePlanId","showShopPopManager","isWebviewFeature","isHomePage","showLotteryCode"]),this.ctx.event.listen("floating:nav:update:position",this.onIconDataChange),this.ctx.event.listen("floating:nav:init",this.onFloatingNavInit)},beforeDestroy(){this.ctx.event.remove("floating:nav:update:position",this.onIconDataChange),this.ctx.event.remove("floating:nav:init",this.onFloatingNavInit)},methods:{onFloatingNavInit(){this.ctx.process.invoke("createOrUpdateIndependentIcon",{type:"collect-gift",priority:80,height:48,canGoaway:!0}),this.ctx.process.invoke("createOrUpdateIndependentIcon",{type:"marketing-page-icon",priority:60,height:48,canGoaway:!0})},handleCloseSceneMarketSubscribe(){this.ctx.process.invoke("handleCloseSceneMarketSubscribe")},onProtocolInitListen(){},onIconDataChange(e){"collect-gift"===e.type&&(e.goaway?this.giftIconData=Object(o.a)({},this.giftIconData,{goaway:!0}):this.giftIconData=e),"marketing-page-icon"===e.type&&(e.goaway?this.marketingIconData=Object(o.a)({},this.marketingIconData,{goaway:!0}):this.marketingIconData=e)}},ud:!0},c=a("9ZMt");t.default=c.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-feature-popup-container-local/rt/Main.js");$gwx59_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_19 || [];
function gz$gwx59_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_19=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_19_1()
var f3E=_n('a')
_rz(z,f3E,'bind:_init',0,e,s,gg)
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.wxml'] = [$gwx59_XC_19, './packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.wxml'] = $gwx59_XC_19( './packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.js";define("packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("6xdR",Object.assign({},require("~/v.js").modules,{"6xdR":function(r,e,t){t.r(e);var u=t("9ZMt");e.default=u.default.component({ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main.js");$gwx59_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_20 || [];
function gz$gwx59_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLive']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_20=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_20_1()
var h5E=_v()
_(r,h5E)
if(_oz(z,0,e,s,gg)){h5E.wxVkey=1
}
h5E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'] = [$gwx59_XC_20, './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'] = $gwx59_XC_20( './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js";define("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("P1eA",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{P1eA:function(e,n,i){i.r(n);var a=i("eijD"),t=i("9ZMt"),d=i("ONqW"),s=i("PlO7"),r={name:"channel-live-floating",data:()=>({isLive:!1,finderUserName:"",headUrl:""}),mounted(){var e=this;return Object(a.a)(function*(){yield e.getChannelId(),e.updateLiveStatus()})()},methods:{linkToLive(){Object(d.a)().log({et:"click",ei:"floating_nav_wechat_video_click",en:"视频号直播悬浮窗点击",params:{component:"floating_nav_wechat_video",nickname:this.nickname}}),t.default.$native.openChannelsLive&&t.default.$native.openChannelsLive({feedId:this.feedId,nonceId:this.nonceId,finderUserName:this.finderUserName})},updateLiveStatus(){var{finderUserName:e}=this;e&&t.default.$native.getChannelsLiveInfo&&t.default.$native.getChannelsLiveInfo({finderUserName:e,success:e=>{var{status:n,feedId:i,nonceId:a,nickname:t,headUrl:s}=e;2==n?(this.isLive=!0,this.feedId=i,this.nonceId=a,this.nickname=t,this.headUrl=s,Object(d.a)().log({et:"view",ei:"floating_nav_wechat_video_view",en:"视频号直播悬浮窗曝光",params:{component:"floating_nav_wechat_video",nickname:t}})):this.isLive=!1},fail:function(n){void 0===n&&(n={}),Object(d.a)().log({et:"view",ei:"floating_nav_wechat_video_view_fail",en:"视频号直播悬浮窗曝光失败",params:{component:"floating_nav_wechat_video",errCode:n.err_code,finderUserName:e,noticeInfo:JSON.stringify(n)}})}})},getChannelId(){return Object(s.b)().then(e=>{var{videoChannelId:n=""}=e||{},i=n;this.finderUserName=i})}},ud:!0};n.default=t.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js");$gwx59_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_21 || [];
function gz$gwx59_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_21=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.wxml'] = [$gwx59_XC_21, './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.wxml'] = $gwx59_XC_21( './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.js";define("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("JlV/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"JlV/":function(e,t,r){r.r(t);var i=r("JdrY"),n={props:{item:{extraData:String,iconUrl:String,independent:Boolean,navType:Number,order:Number,status:Number,title:String}},data:()=>({iconTextMap:i.e}),computed:{iconBg(){return"background-image: url("+this.item.iconUrl+")"},itemTitle(){return this.getItemTitle(this.item)}},methods:{getItemTitle(e){try{if(i.j.CUSTOME.includes(e.navType)){var t=JSON.parse(e.extraData),{title:r}=t;return r}}catch(e){return""}}},ud:!0},a=r("9ZMt");t.default=a.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/panel-item/index.js");$gwx59_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_22 || [];
function gz$gwx59_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShowFloatingNav']],[[7],[3,'isShowContian']]])
Z([3,'_tic'])
Z([[2,'!'],[[7],[3,'tableBooking']]])
Z([[2,'&&'],[[7],[3,'hasLivePop']],[[2,'!'],[[7],[3,'isWxvideoLiveShow']]]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-25']])
Z(z[1])
Z([3,'b7-41'])
Z([[7],[3,'showChannellive']])
Z(z[1])
Z([3,'_p'])
Z([[8],'updateWxvideoLiveStatus',[[8],'en',[1,'updateWxvideoLiveStatus']]])
Z([[2,'>'],[[6],[[7],[3,'subFloatingNavs']],[3,'length']],[1,0]])
Z([a,[1,'custom-class'],[3,' '],[1,'theme-floating-nav'],[3,' '],[[2,'?:'],[[7],[3,'active']],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'hidden']],[1,'hidden'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'is-iphone-x'],[1,'']]])
Z(z[1])
Z(z[9])
Z([[8],'close',[[8],'en',[1,'onClosePoster']]])
Z([[7],[3,'showPoster']])
Z(z[1])
Z([[2,'==='],[[6],[[7],[3,'subFloatingNavs']],[3,'length']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'first']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'SHARE']]])
Z(z[9])
Z(z[9])
Z([[6],[[7],[3,'im']],[3,'businessId']])
Z([a,[1,'item'],z[12][2],[1,'main'],z[12][2],[1,'share-item'],z[12][2],[[7],[3,'shareBlockStyle']]])
Z([[6],[[7],[3,'first']],[3,'navType']])
Z([[9],[[8],'contact',[[8],'en',[1,'onContactBack']]],[[8],'tap',[[8],'en',[1,'handleNavTap']]]])
Z([3,'none'])
Z([[2,'?:'],[[7],[3,'forbidShare']],[1,''],[1,'share']])
Z([[6],[[7],[3,'im']],[3,'sourceParam']])
Z([[7],[3,'firstImage']])
Z([[7],[3,'hasShareActivity']])
Z(z[1])
Z([[2,'==='],[[6],[[7],[3,'first']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'CONTACT']]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b1-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b9-6']]],[[2,'==='],[[7],[3,'rmId']],[1,'b7-25']]],[[2,'==='],[[7],[3,'rmId']],[1,'b0-5']]],[[2,'==='],[[7],[3,'rmId']],[1,'b10-9']]])
Z(z[1])
Z(z[9])
Z(z[9])
Z(z[22])
Z([3,'item main'])
Z(z[29])
Z(z[24])
Z(z[25])
Z(z[26])
Z([3,'contact'])
Z(z[28])
Z(z[9])
Z([a,z[23][1],z[12][2],z[23][3],z[12][2],[[2,'?:'],[[6],[[7],[3,'first']],[3,'hasBadge']],[1,'has-badge'],[1,'']],z[12][2],[[2,'||'],[[6],[[7],[3,'first']],[3,'customClass']],[1,'']]])
Z(z[24])
Z([[8],'tap',[[8],'en',[1,'handleNavTap']]])
Z(z[29])
Z([[6],[[7],[3,'first']],[3,'tag']])
Z(z[33])
Z(z[1])
Z([[7],[3,'rmId']])
Z(z[1])
Z([[2,'>'],[[6],[[7],[3,'normalList']],[3,'length']],[1,0]])
Z(z[9])
Z([[8],'tap',[[8],'en',[1,'handleMainNavTap']]])
Z([[2,'&&'],[[7],[3,'hasShareActivity']],[[2,'==='],[[7],[3,'shareActivityIcon']],[1,1]]])
Z(z[33])
Z(z[1])
Z(z[53])
Z([3,'line'])
Z(z[1])
Z([[7],[3,'isLine']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'normalList']])
Z([3,'navType'])
Z(z[1])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'CONTACT']]],[[7],[3,'active']]])
Z(z[33])
Z(z[1])
Z(z[9])
Z([[8],'handleNavTap',[[8],'en',[1,'handleNavTap']]])
Z([[7],[3,'forbidShare']])
Z([[7],[3,'gap']])
Z(z[30])
Z([[7],[3,'im']])
Z([[2,'?:'],[[7],[3,'active']],[[2,'+'],[[7],[3,'index']],[1,1]],[1,0]])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'normalList']],[3,'length']],[1,0]])
Z(z[53])
Z([[7],[3,'shareActivityIcon']])
Z([3,'share-share-corner'])
Z([[7],[3,'typeMap']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'CONTACT']]],[[7],[3,'active']]])
Z(z[33])
Z(z[1])
Z(z[9])
Z(z[9])
Z(z[22])
Z([a,z[23][1],z[12][2],[1,'sub'],z[12][2],[[2,'?:'],[[6],[[7],[3,'item']],[3,'independent']],[1,'independent'],[1,'']],z[12][2],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'normalList']],[3,'length']],[1,0]],[1,'line-only-independent'],[1,'']]])
Z([3,'line-contact-button'])
Z([[6],[[7],[3,'item']],[3,'navType']])
Z([[9],[[8],'tap',[[8],'en',[1,'handleNavTap']]],[[8],'contact',[[8],'en',[1,'onContactBack']]]])
Z(z[26])
Z([1,true])
Z(z[43])
Z(z[28])
Z([a,[3,'background-image:'],[[2,'+'],[[2,'+'],[1,'url('],[[6],[[7],[3,'item']],[3,'iconUrl']]],[1,')']],[3,'; transform:'],[[2,'+'],[[2,'+'],[1,'translateY('],[[2,'*'],[[2,'-'],[[2,'?:'],[[7],[3,'active']],[[2,'+'],[[7],[3,'index']],[1,1]],[1,0]]],[[7],[3,'gap']]]],[1,'px)']]])
Z(z[33])
Z(z[1])
Z(z[53])
Z(z[65])
Z(z[66])
Z([[7],[3,'independentList']])
Z(z[68])
Z(z[1])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'CONTACT']]])
Z(z[33])
Z(z[1])
Z(z[9])
Z(z[74])
Z(z[75])
Z(z[76])
Z(z[30])
Z(z[78])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'active']],[[7],[3,'isLine']]],[[2,'+'],[[2,'+'],[[6],[[7],[3,'normalList']],[3,'length']],[[7],[3,'index']]],[1,1]],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z(z[80])
Z(z[81])
Z(z[53])
Z(z[83])
Z(z[84])
Z(z[85])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'CONTACT']]])
Z(z[33])
Z(z[1])
Z(z[9])
Z(z[9])
Z(z[22])
Z([a,z[23][1],z[12][2],z[92][3],z[12][2],z[92][5],z[12][2],z[92][7]])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[26])
Z(z[97])
Z(z[43])
Z(z[28])
Z([a,z[100][1],z[100][2],z[100][3],[[2,'+'],[[2,'+'],[1,'translateY('],[[2,'*'],[[2,'-'],[[2,'?:'],[[2,'&&'],[[7],[3,'active']],[[7],[3,'isLine']]],[[2,'+'],[[2,'+'],[[6],[[7],[3,'normalList']],[3,'length']],[[7],[3,'index']]],[1,1]],[[2,'+'],[[7],[3,'index']],[1,1]]]],[[7],[3,'gap']]]],[1,'px)']]])
Z(z[33])
Z(z[1])
Z(z[53])
Z(z[1])
Z([[2,'!'],[[7],[3,'isLine']]])
Z(z[66])
Z(z[67])
Z(z[68])
Z([3,'panel-item'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'SHARE']]])
Z(z[9])
Z(z[9])
Z(z[22])
Z([a,z[23][5],z[12][2],z[23][7]])
Z(z[94])
Z(z[95])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[30])
Z(z[1])
Z(z[80])
Z(z[1])
Z(z[125])
Z(z[33])
Z(z[1])
Z(z[9])
Z(z[9])
Z(z[22])
Z([3,'message-contact-button-item'])
Z([3,'panel-item panel-item-message-button'])
Z(z[94])
Z(z[95])
Z(z[26])
Z(z[43])
Z(z[28])
Z(z[1])
Z(z[80])
Z(z[9])
Z(z[94])
Z(z[48])
Z(z[1])
Z(z[80])
Z([[7],[3,'reserveActivity']])
Z(z[1])
Z(z[9])
Z(z[9])
Z([[9],[[8],'finished',[[8],'en',[1,'hideSharePop']]],[[8],'updateShareStatus',[[8],'en',[1,'updateShareStatus']]]])
Z([[7],[3,'alias']])
Z(z[97])
Z([[7],[3,'shareCardPageType']])
Z([[7],[3,'showSharePop']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_22=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_22_1()
var o8E=_v()
_(r,o8E)
if(_oz(z,0,e,s,gg)){o8E.wxVkey=1
var l9E=_n('view')
var a0E=_v()
_(l9E,a0E)
if(_oz(z,2,e,s,gg)){a0E.wxVkey=1
var tAF=_v()
_(a0E,tAF)
if(_oz(z,3,e,s,gg)){tAF.wxVkey=1
var oDF=_v()
_(tAF,oDF)
if(_oz(z,4,e,s,gg)){oDF.wxVkey=1
var xEF=_mz(z,'f',['bind:_init',5,'rmId',1],[],e,s,gg)
_(oDF,xEF)
}
oDF.wxXCkey=1
oDF.wxXCkey=3
}
var eBF=_v()
_(a0E,eBF)
if(_oz(z,7,e,s,gg)){eBF.wxVkey=1
var oFF=_mz(z,'h',['bind:_init',8,'bind:updateWxvideoLiveStatus',1,'data-t',2],[],e,s,gg)
_(eBF,oFF)
}
var bCF=_v()
_(a0E,bCF)
if(_oz(z,11,e,s,gg)){bCF.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',12,e,s,gg)
var hIF=_mz(z,'g',['bind:_init',13,'bind:close',1,'data-t',2,'show',3],[],e,s,gg)
_(fGF,hIF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,18,e,s,gg)){cHF.wxVkey=1
var oJF=_v()
_(cHF,oJF)
if(_oz(z,19,e,s,gg)){oJF.wxVkey=1
var oLF=_mz(z,'button',['bind:contact',20,'bind:tap',1,'businessId',2,'class',3,'data-nav-type',4,'data-t',5,'hoverClass',6,'openType',7,'sessionFrom',8,'style',9],[],e,s,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,30,e,s,gg)){lMF.wxVkey=1
}
lMF.wxXCkey=1
_(oJF,oLF)
}
else if(_oz(z,32,e,s,gg)){oJF.wxVkey=2
var aNF=_v()
_(oJF,aNF)
if(_oz(z,33,e,s,gg)){aNF.wxVkey=1
var tOF=_mz(z,'c',['bind:_init',34,'bind:contact',1,'bind:tap',2,'businessId',3,'contactClass',4,'contactStyle',5,'data-nav-type',6,'data-t',7,'hoverClass',8,'openType',9,'sessionFrom',10],[],e,s,gg)
_(aNF,tOF)
}
aNF.wxXCkey=1
aNF.wxXCkey=3
}
else{oJF.wxVkey=3
var ePF=_mz(z,'view',['bind:tap',45,'class',1,'data-nav-type',2,'data-t',3,'style',4],[],e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,50,e,s,gg)){bQF.wxVkey=1
}
bQF.wxXCkey=1
_(oJF,ePF)
}
var cKF=_v()
_(cHF,cKF)
if(_oz(z,51,e,s,gg)){cKF.wxVkey=1
var oRF=_mz(z,'d',['bind:_init',52,'rmId',1],[],e,s,gg)
_(cKF,oRF)
}
oJF.wxXCkey=1
oJF.wxXCkey=3
cKF.wxXCkey=1
cKF.wxXCkey=3
}
else{cHF.wxVkey=2
var xSF=_v()
_(cHF,xSF)
if(_oz(z,55,e,s,gg)){xSF.wxVkey=1
var fUF=_mz(z,'view',['bind:tap',56,'data-t',1],[],e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,58,e,s,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,59,e,s,gg)){hWF.wxVkey=1
var oXF=_mz(z,'d',['bind:_init',60,'rmId',1],[],e,s,gg)
_(hWF,oXF)
}
cVF.wxXCkey=1
hWF.wxXCkey=1
hWF.wxXCkey=3
_(xSF,fUF)
}
var cYF=_n('view')
_rz(z,cYF,'class',62,e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,64,e,s,gg)){oZF.wxVkey=1
var l1F=_v()
_(oZF,l1F)
var a2F=function(e4F,t3F,b5F,gg){
var x7F=_n('view')
var o8F=_v()
_(x7F,o8F)
if(_oz(z,70,e4F,t3F,gg)){o8F.wxVkey=1
var f9F=_v()
_(o8F,f9F)
if(_oz(z,71,e4F,t3F,gg)){f9F.wxVkey=1
var c0F=_mz(z,'e',['bind:_init',72,'bind:handle-nav-tap',1,'data-t',2,'forbidShare',3,'gap',4,'hasShareActivity',5,'im',6,'index',7,'item',8,'lineOnlyIndependent',9,'rmId',10,'shareActivityIcon',11,'shareCornerClass',12,'typeMap',13],[],e4F,t3F,gg)
_(f9F,c0F)
}
f9F.wxXCkey=1
f9F.wxXCkey=3
}
else if(_oz(z,86,e4F,t3F,gg)){o8F.wxVkey=2
var hAG=_n('view')
var oBG=_v()
_(hAG,oBG)
if(_oz(z,87,e4F,t3F,gg)){oBG.wxVkey=1
var oDG=_mz(z,'c',['bind:_init',88,'bind:contact',1,'bind:tap',2,'businessId',3,'class',4,'contactClass',5,'data-nav-type',6,'data-t',7,'hoverClass',8,'opacityFull',9,'openType',10,'sessionFrom',11,'style',12],[],e4F,t3F,gg)
_(oBG,oDG)
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,101,e4F,t3F,gg)){cCG.wxVkey=1
var lEG=_mz(z,'d',['bind:_init',102,'rmId',1],[],e4F,t3F,gg)
_(cCG,lEG)
}
oBG.wxXCkey=1
oBG.wxXCkey=3
cCG.wxXCkey=1
cCG.wxXCkey=3
_(o8F,hAG)
}
o8F.wxXCkey=1
o8F.wxXCkey=3
o8F.wxXCkey=3
_(b5F,x7F)
return b5F
}
l1F.wxXCkey=4
_2z(z,67,a2F,e,s,gg,l1F,'item','index','navType')
}
var aFG=_v()
_(cYF,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_n('view')
var fMG=_v()
_(oLG,fMG)
if(_oz(z,109,bIG,eHG,gg)){fMG.wxVkey=1
var cNG=_v()
_(fMG,cNG)
if(_oz(z,110,bIG,eHG,gg)){cNG.wxVkey=1
var hOG=_mz(z,'e',['bind:_init',111,'bind:handle-nav-tap',1,'data-t',2,'forbidShare',3,'gap',4,'hasShareActivity',5,'im',6,'index',7,'item',8,'lineOnlyIndependent',9,'rmId',10,'shareActivityIcon',11,'shareCornerClass',12,'typeMap',13],[],bIG,eHG,gg)
_(cNG,hOG)
}
cNG.wxXCkey=1
cNG.wxXCkey=3
}
else if(_oz(z,125,bIG,eHG,gg)){fMG.wxVkey=2
var oPG=_n('view')
var cQG=_v()
_(oPG,cQG)
if(_oz(z,126,bIG,eHG,gg)){cQG.wxVkey=1
var lSG=_mz(z,'c',['bind:_init',127,'bind:contact',1,'bind:tap',2,'businessId',3,'class',4,'contactClass',5,'data-nav-type',6,'data-t',7,'hoverClass',8,'opacityFull',9,'openType',10,'sessionFrom',11,'style',12],[],bIG,eHG,gg)
_(cQG,lSG)
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,140,bIG,eHG,gg)){oRG.wxVkey=1
var aTG=_mz(z,'d',['bind:_init',141,'rmId',1],[],bIG,eHG,gg)
_(oRG,aTG)
}
cQG.wxXCkey=1
cQG.wxXCkey=3
oRG.wxXCkey=1
oRG.wxXCkey=3
_(fMG,oPG)
}
fMG.wxXCkey=1
fMG.wxXCkey=3
fMG.wxXCkey=3
_(oJG,oLG)
return oJG
}
aFG.wxXCkey=4
_2z(z,106,tGG,e,s,gg,aFG,'item','index','navType')
oZF.wxXCkey=1
oZF.wxXCkey=3
_(cHF,cYF)
var oTF=_v()
_(cHF,oTF)
if(_oz(z,144,e,s,gg)){oTF.wxVkey=1
var tUG=_v()
_(oTF,tUG)
var eVG=function(oXG,bWG,xYG,gg){
var f1G=_n('view')
_rz(z,f1G,'class',148,oXG,bWG,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,149,oXG,bWG,gg)){c2G.wxVkey=1
var h3G=_mz(z,'button',['bind:contact',150,'bind:tap',1,'businessId',2,'class',3,'data-nav-type',4,'data-t',5,'hoverClass',6,'openType',7,'sessionFrom',8],[],oXG,bWG,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,159,oXG,bWG,gg)){o4G.wxVkey=1
}
var c5G=_mz(z,'i',['bind:_init',160,'item',1],[],oXG,bWG,gg)
_(h3G,c5G)
o4G.wxXCkey=1
_(c2G,h3G)
}
else if(_oz(z,163,oXG,bWG,gg)){c2G.wxVkey=2
var o6G=_v()
_(c2G,o6G)
if(_oz(z,164,oXG,bWG,gg)){o6G.wxVkey=1
var l7G=_mz(z,'c',['bind:_init',165,'bind:contact',1,'bind:tap',2,'businessId',3,'class',4,'contactClass',5,'data-nav-type',6,'data-t',7,'hoverClass',8,'openType',9,'sessionFrom',10],[],oXG,bWG,gg)
var a8G=_mz(z,'i',['bind:_init',176,'item',1],[],oXG,bWG,gg)
_(l7G,a8G)
_(o6G,l7G)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
}
else{c2G.wxVkey=3
var t9G=_mz(z,'view',['bind:tap',178,'data-nav-type',1,'data-t',2],[],oXG,bWG,gg)
var e0G=_mz(z,'i',['bind:_init',181,'item',1],[],oXG,bWG,gg)
_(t9G,e0G)
_(c2G,t9G)
}
c2G.wxXCkey=1
c2G.wxXCkey=3
c2G.wxXCkey=3
c2G.wxXCkey=3
_(xYG,f1G)
return xYG
}
tUG.wxXCkey=4
_2z(z,146,eVG,e,s,gg,tUG,'item','index','navType')
}
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
}
cHF.wxXCkey=1
cHF.wxXCkey=3
cHF.wxXCkey=3
_(bCF,fGF)
}
tAF.wxXCkey=1
tAF.wxXCkey=3
eBF.wxXCkey=1
eBF.wxXCkey=3
bCF.wxXCkey=1
bCF.wxXCkey=3
}
var bAH=_mz(z,'a',['activity',183,'bind:_init',1,'bind:finished',2,'bind:update-share-status',3,'data-t',4,'featureAlias',5,'noBottom',6,'pageType',7,'showSharePop',8],[],e,s,gg)
_(l9E,bAH)
var oBH=_n('b')
_rz(z,oBH,'bind:_init',192,e,s,gg)
_(l9E,oBH)
a0E.wxXCkey=1
a0E.wxXCkey=3
_(o8E,l9E)
}
o8E.wxXCkey=1
o8E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.wxml'] = [$gwx59_XC_22, './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.wxml'] = $gwx59_XC_22( './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.js";define("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/jhn",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/jhn":function(t,e,a){a.r(e);var i=a("Fcif"),s=a("JdrY"),n=a("Tewj"),h=(a("AGZf"),a("YVLg")),o=a("PlO7"),r=a("Ix7h"),l=a("YeA1"),c=a("9ZMt"),d=a("KrsW"),p=a("/e9d"),g=a("hmrP"),v=a.n(g),u=a("2xJD"),S=a("KDJo"),f=a("qHGj"),I=a("YehF"),C=a("NY/N"),b=a("B5X6"),m=a("Pz1p"),O=a("w2Y9"),A=a.n(O),T=a("fChk"),y=a("taYb"),N=a("WKDq"),L=a("xRet"),x=a("4jn8"),P=Object(m.b)(),j=c.default.getApp(),w=v.a.isAndroid(),E=new C.a,k="https://b.yzcdn.cn/public_files/d54cce9404af18381038acb27935dafa.png",D="/public_files/2018/08/29/4dde171ddb3d829e147799fb48e2b91d.png",U={props:{customWish:{type:Boolean,default:!1},needSetWscIconController:{type:Boolean,default:!1},sourceFrom:{type:String,default:"default"}},data(){return{isShowContian:!1,active:!1,hidden:!1,typeMap:s.j,iconTextMap:s.e,liveNav:null,mainFloatingNav:{},subFloatingNavs:[],normalList:[],independentList:[],skeletonNum:0,isIphoneX:P,im:{sourceParam:"",businessId:""},isWxvideoLiveShow:!1,hasLivePop:!!this.ctx.widgets.LivePopup,hasShareActivity:!1,first:{},shareActivityIcon:0,isLine:!1,forbidShare:!1,gap:58,showPoster:!1,poster:"",showChannellive:!1,offlineId:Object(N.a)()||0,showSharePop:!1,shareBlockStyle:"",isShowFloating:!1,shareCardPageType:"",alias:"",isShowFloatingNav:!0,reserveActivity:{},tableBooking:!1}},externalClasses:["custom-class"],computed:{firstImage(){return"background-image: url("+this.first.iconUrl+")"},mainFloatBg(){return"background-image: url("+this.mainFloatingNav.foldedIconUrl+")"},mainFloatUnfoldedBg(){return"background-image: url("+this.mainFloatingNav.unfoldedIconUrl+")"},subNavNum(){return this.getSubNavNum(this.subFloatingNavs)}},watch:{active(){this.needSetWscIconController&&getApp().trigger("ranta-feature-event-floatingActive",this.active)}},created(){var t,e;if(null==(t=(e=this.ctx.lambdas).checkIsHalfScreen)||!t.call(e)){var a=this.$getPageRoute();L.d.test(a)&&(a=this.ctx.env.route.slice(1)),this.pageType=this.getPageType(a),this.initPullDownRefresh(),this.lastScrollTop=0,this.justAttached=!0,this.hasSetShare=!1,this.initScroll=!0,this.ctx.process.define("createOrUpdateIndependentIcon",t=>{this.createOrUpdateIndependentIcon(t)}),this.gap=58,n.default.on(""+(s.a.UPDATE_ICON_POSITION+this.ctx.data.random),this.handleIconPositionChange),Object(l.c)(this,["kdtId","shopMetaInfo","tableBooking"],{callback:()=>{this.initFloatNavData(),this.initLiveFloat()}}),this.ctx.watch("alias",t=>{this.alias=t}),this.showFloatingNavUnWatch=this.ctx.watch("isShowFloatingNav",t=>{void 0!==t&&(this.isShowFloatingNav=t)}),this.addBaseHeightUnWatch=this.ctx.watch("addBaseHeight",t=>{this.createOrUpdateIndependentIcon({type:"floatnav",addBaseHeight:t})}),this.unwatchSeActivity=this.ctx.watch("seActivity",t=>{t&&t.activityAlias&&(this.hasShareActivity=!0,this.checkShareGiftIcon())})}},mounted(){this.ctx.event.emit("floating:nav:init");var{activityId:t,appIdentity:e,type:a}=this.$getPageQuery();"tableBooking"===a&&(this.reserveActivity={type:a},this.shareCardPageType="micropage"),t&&(this.reserveActivity={activityId:t,appIdentity:e,type:a})},destroyed(){n.default.off(s.a.PAGE_SCROLL,this.scrollHandler),this.ctx.event.remove(s.a.ADD_CART,this.handleAddCart),this.hasSetPageScroll=!1,this.iconController&&this.iconController.destroy(this),this.unwatchOpenFloatGoods&&this.unwatchOpenFloatGoods(),this.ctx.event.remove(s.a.WISH_STATE_CHANGE,this.handleWishStateChange),this.showFloatingNavUnWatch&&this.showFloatingNavUnWatch(),this.baseHeightUnWatch&&this.this.baseHeightUnWatch(),n.default.off(s.a.CREATE_OR_UPDATE_INDEPENDENT_ICON,this.createOrUpdateIndependentIcon),n.default.off(""+(s.a.UPDATE_ICON_POSITION+this.ctx.data.random),this.handleIconPositionChange),n.default.off(s.a.PULL_DOWN,this.handlePullDownRefresh)},methods:{handleShowContian(){this.isShowContian=!getApp().isShopHq()},handleIconPositionChange(t){this.ctx.event.emit(s.a.UPDATE_ICON_POSITION,t)},initFloatNavData(t){if(void 0===t&&(t=!1),this.ctx.data.kdtId&&this.ctx.data.shopMetaInfo&&this.isShowFloatingNav){this.handleShowContian();var e,a=[o.a.getNavData(this.pageType,t,this.ctx.data.kdtId)],{shopMetaInfo:i}=this.ctx.data;if(0===Object.entries(i).length)i=null==(e=j.getShopInfoSync())?void 0:e.shopMetaInfo;!Object(u.d)(i)&&!Object(S.e)(i)||s.g.test(this.$getPageRoute())||s.l.test(this.$getPageRoute())?a.push(Promise.resolve()):a.push(...E.getExtraIconList(this.pageType,this.ctx.data.kdtId)),Promise.all(a).then(e=>{this.processNavData([e[0]],t)}).catch(t=>{})}},initLiveFloat(){var t,e,{shopMetaInfo:a}=this.ctx.data,i=Object(f.d)(a);null!=(t=(e=this.ctx.lambdas).checkIsOpenByLiveBag)&&t.call(e)?this.showChannellive=!1:i?this.showChannellive=!0:Object(b.a)().then(t=>{t&&(this.showChannellive=!0)})},onClosePoster(){this.showPoster=!1},checkShareGiftIcon(){var{subFloatingNavs:t,independentList:e,normalList:a,hasShareActivity:n}=this;if(t.find(t=>t.navType===s.j.SHARE)&&n){var h=e.findIndex(t=>t.navType===s.j.SHARE),o=a.findIndex(t=>t.navType===s.j.SHARE);if(h>-1)e[h].iconUrl.indexOf(D)>-1&&this.$set(this.independentList,h,Object(i.a)({},this.independentList[h],{iconUrl:k}));else if(o>-1){a[o].iconUrl.indexOf(D)>-1&&this.$set(this.normalList,o,Object(i.a)({},this.normalList[o],{iconUrl:k}))}}},handleShare(){this.pageType!==s.h.HOME&&this.pageType!==s.h.FEATURE||this.openSharePop(s.i[this.pageType]),this.ctx.event.emit(s.a.SHARE)},openSharePop(t){this.shareCardPageType=t,this.showSharePop=!0},updateShareStatus(){this.hasShareActivity=!0,this.checkShareGiftIcon()},hideSharePop(){this.showSharePop=!1},updateWxvideoLiveStatus(t){this.isWxvideoLiveShow=t},onContactBack(t){t&&t.path&&c.default.navigate({url:A.a.add(t.path,t.query)})},handleMainNavTap(){var{independentList:t,isLine:e,active:a,normalList:n}=this,h=t.findIndex(t=>t.navType===s.j.SHARE),o=h>-1?t[h]:null;if(e&&this.pageShowTime>0)this.changeActive(!a);else{var r={};0!==this.pageShowTime||a?a||(this.pauseShare=!0):(e&&n.find(t=>t.navType===s.j.SHARE)?t.splice(h,1):h>-1&&(o.isExtra?!e&&t.splice(h,1):o.iconUrl===s.c.iconUrl&&t.splice(h,1,Object(i.a)({},o,{iconUrl:"https://img01.yzcdn.cn/public_files/2018/08/29/4dde171ddb3d829e147799fb48e2b91d.png",isReplace:!1}))),r.independentList=t),this.changeActive(!a,r,()=>{var{independentList:t}=this;this.updateSalesManIcon(n,t,e,!a)})}},handleNavTap(t){if(t.currentTarget){var{navType:e}=t.currentTarget.dataset;if(e){var a=this.subFloatingNavs.find(t=>t.navType===Number(e)),i=Object(I.e)(this.ctx.data.shopMetaInfo);switch(e){case s.j.BACK_TO_TOP:Object(T.a)({scrollTop:0,duration:w?0:300});break;case s.j.SHARE:this.handleShare();break;case s.j.HOME:this.ctx.dmc.switchTab(s.f[e]);break;case s.j.CART:Object(x.a)({path:"/pages/goods/cart/index",fail:()=>{this.ctx.dmc.navigate(s.f[e])}});break;case s.j.USERCENTER:i?this.ctx.dmc.navigate(s.f[e+"-retail"]):Object(x.a)({path:"/pages/usercenter/dashboard/index",fail:()=>{this.ctx.dmc.navigate(s.f[e])}});break;case s.j.GUANG_LIVE:c.default.$native.navigateToMiniProgram({appId:a.appId,path:a.path});break;case s.j.GOODS_SHOWCASE:this.ctx.logger.log({et:"click",ei:"click_goods_showcase_nav",en:"点击逛一逛悬浮窗"}),this.ctx.event.emit(s.a.SHOW_GOODS_CASE);break;case s.j.SCAN:Object(p.a)();break;default:var n;if(s.j.CUSTOME.includes(+e))try{(n=y.a.toCamelCase(JSON.parse(a.extraData)))&&this.ctx.lambdas.jumpToLink(n,{kdtId:this.ctx.data.kdtId})}catch(t){this.ctx.logger&&this.ctx.logger.log(t)}}this.active&&this.changeActive(!1,{})}}},handleClosePanel(){this.changeActive(!1,{})},changeActive(t,e,a){void 0===e&&(e={}),this.batchSetData(Object(i.a)({active:t},e)),this.$nextTick(()=>{a&&a()}),this.isLine&&this.iconController&&this.iconController.setAlone(t)},handleWishStateChange(t){this.refreshCartOrWishIcon(s.j.WISH,t.isAdded)},refreshCartOrWishIcon(t,e){var a=this.subFloatingNavs.map(a=>a.navType===t?Object(i.a)({},a,{hasBadge:e}):a),{normalList:s,independentList:n,isLine:h}=this.getComputedSubNavList(a);this.batchSetData({first:a[0],normalList:s,independentList:n,isLine:h,subFloatingNavs:a})},processNavData(t,e){var[a]=t;void 0===e&&(e=!1);var{liveNav:i,mainFloatingNav:h,subFloatingNavs:r=[]}=E.processNavData(a);if(0===(r=r.filter(t=>{var{navType:e,independent:a}=t;return e!==s.j.WISH&&(e===s.j.HOME?this.pageType!==s.h.HOME:e===s.j.CART?this.pageType!==s.h.GOODS_DETAIL:(e===s.j.CONTACT&&j.getDefaultImData().then(t=>{this.im=t}),e===s.j.SHARE&&(this.hasSetShare=!0,this.shareActivityIcon=+a+1),e===s.j.GOODS_SHOWCASE&&(this.ctx.data.hasGoodsShowcase=!0),!0))})).length)return this.changeActive(!1,{hidden:!1,subFloatingNavs:[]}),n.default.off(s.a.PAGE_SCROLL,this.scrollHandler),this.hasSetPageScroll=!1,void(this.iconController&&this.iconController.setIcon({type:"floatnav",priority:100,height:0,canGoaway:!1}));2===h.floatingMode?this.hasSetPageScroll||(n.default.on(s.a.PAGE_SCROLL,this.scrollHandler,this),this.hasSetPageScroll=!0):this.hasSetPageScroll&&(n.default.off(s.a.PAGE_SCROLL,this.scrollHandler),this.hasSetPageScroll=!1),h.foldedIconUrl=this.getCdnImageUrl(h.foldedIconUrl),h.unfoldedIconUrl=this.getCdnImageUrl(h.unfoldedIconUrl);var{normalList:l,independentList:c,isLine:d}=this.getComputedSubNavList(r);this.batchSetData({hidden:!1,liveNav:i,mainFloatingNav:h,subFloatingNavs:r,first:r[0],normalList:l,independentList:c,isLine:d,skeletonNum:this.getSkeletonNum(l,d),forbidShare:s.d[this.pageType]||!1}),this.$nextTick(()=>{this.checkShareGiftIcon()}),this.whereIsCart&&(this.ctx.event.listen(s.a.ADD_CART,this.handleAddCart),o.a.getCartCount(e).then(t=>{this.refreshCartIcon(+t>0)})),this.$nextTick(()=>{var{active:t}=this;this.updateSalesManIcon(l,c,d,t)})},createOrUpdateIndependentIcon(t){var{priority:e,height:a,type:i,canGoaway:s,addBaseHeight:n}=t;this.iconController||(this.iconController=new h.a(this.$getPageRoute(),30,10,this.needSetWscIconController,this.ctx)),n&&this.iconController.addBase(n),this.iconController.setIcon({priority:e,height:a,type:i,canGoaway:s})},updateSalesManIcon(t,e,a,i){var s=e.length;a&&i&&t.length>0?s+=t.length+1:t.length>0&&s++,this.createOrUpdateIndependentIcon({priority:100,height:58*s-10,type:"floatnav"})},handleAddCart(t){void 0===t&&(t=""),"addCart"===t.type&&(o.a.addCartCount(),this.refreshCartIcon(!0))},refreshCartIcon(t){var[e,a]=this.whereIsCart;1===this.subFloatingNavs.length?(this.hidden.first&&(this.hidden.first.hasBadge=t),this.subFloatingNavs[0].hasBadge=t):this[e+"List"][a].hasBadge=t},getSubNavNum(t){var e=0,a=0;return t.forEach(t=>{var{independent:i}=t;i?e++:a++}),0===e&&1===a&&(e=1,a=0),a>0&&e++,{visible:e,hidden:a}},handlePullDownRefresh(){this.active=!1,this.justAttached&&this.pageType!==s.h.GOODS_DETAIL?this.justAttached=!1:this.iconController&&this.iconController.id===this.$getPageRoute()&&(this.ctx.event.remove(s.a.ADD_CART,this.handleAddCart),this.initFloatNavData(!0))},getComputedSubNavList(t){var e=[],a=[],i=!1;return this.whereIsCart=null,t.forEach(t=>{t.iconUrl=this.getCdnImageUrl(t.iconUrl),t.independent?a.unshift(t):e.push(t)}),e.length<=3&&(e.reverse(),i=!0),e.concat(a).some((t,a)=>t.navType===s.j.CART&&(this.whereIsCart=t.independent?["independent",a-e.length]:["normal",a],!0)),{normalList:e,independentList:a,isLine:i}},getSkeletonNum(t,e){if(e)return 0;var a=3-t.length%3;return 3===a?0:a},getVisibleNum(t,e,a){var i=e.length;return a&&t.length>0?i+=t.length:t.length>0&&i++,i},getCdnImageUrl:t=>d.a.cdnImage(t,"!150x150.png"),getPageType(t){var e=0;return Object.keys(s.k).some(a=>s.k[a].some(i=>!!i.test(t)&&(e=a,!0))),Number(e)},scrollHandler(t){this.__handleScroll||(this.__handleScroll=Object(r.a)(this.handleScroll,300)),this.__handleScroll(t)},handleScroll(t){var e=0;if("web"===c.default.getEnv()?e=window.scrollY:({scrollTop:e}=t),this.initScroll)this.initScroll=!1;else{var{active:a,hidden:i}=this,s=e-this.lastScrollTop;if(e<=50)return this.lastScrollTop=e,void(i&&(this.hidden=!1));i?(this.lastScrollTop=e,s<0&&i&&(this.hidden=!1)):s<0?this.lastScrollTop=e:s>50&&(i||(this.hidden=!0),a&&this.changeActive(!1),this.lastScrollTop=e)}},initPullDownRefresh(){n.default.on(s.a.PULL_DOWN,this.handlePullDownRefresh)},batchSetData(t){Object.entries(t).forEach(t=>{var[e,a]=t;this[e]=a})}}};e.default=c.default.component(U)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main.js");$gwx59_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_23 || [];
function gz$gwx59_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_23=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.wxml'] = [$gwx59_XC_23, './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.wxml'] = $gwx59_XC_23( './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.js";define("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("S/8J",Object.assign({},require("~/v.js").modules,{"S/8J":function(r,e,t){t.r(e);var u={props:{subBgColorStyle:{type:String,default:""}},ud:!0},s=t("9ZMt");e.default=s.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/FloatingNavBg.js");$gwx59_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_24 || [];
function gz$gwx59_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sub-item-warp'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'SHARE']]])
Z([3,'_p'])
Z(z[2])
Z([[6],[[7],[3,'im']],[3,'businessId']])
Z([a,[1,'item'],[3,' '],[1,'sub'],[3,' '],[1,'share-item'],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'independent']],[1,'independent'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'lineOnlyIndependent']],[1,'line-only-independent'],[1,'']],[3,' '],[[7],[3,'shareBlockStyle']]])
Z([[6],[[7],[3,'item']],[3,'navType']])
Z([[9],[[8],'tap',[[8],'en',[1,'handleNavTap']]],[[8],'contact',[[8],'en',[1,'onContactBack']]]])
Z([3,'none'])
Z([3,'newButton'])
Z([[2,'?:'],[[7],[3,'forbidShare']],[1,''],[1,'share']])
Z([[6],[[7],[3,'im']],[3,'sourceParam']])
Z([[7],[3,'itemBgStyle']])
Z([[7],[3,'hasShareActivity']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b1-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b9-6']]],[[2,'==='],[[7],[3,'rmId']],[1,'b7-25']]],[[2,'==='],[[7],[3,'rmId']],[1,'b0-5']]],[[2,'==='],[[7],[3,'rmId']],[1,'b10-9']]])
Z([3,'_tic'])
Z([[7],[3,'rmId']])
Z(z[15])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'navType']],[[6],[[7],[3,'typeMap']],[3,'CONTACT']]])
Z(z[14])
Z(z[15])
Z(z[2])
Z(z[2])
Z(z[4])
Z([a,[1,'asd'],z[5][2],z[5][1],z[5][2],z[5][3],z[5][2],z[5][7],z[5][2],z[5][9]])
Z(z[6])
Z(z[7])
Z(z[8])
Z([1,true])
Z([3,'contact'])
Z(z[11])
Z(z[12])
Z(z[2])
Z([a,z[5][1],z[5][2],z[5][3],z[5][2],z[5][7],z[5][2],z[5][9],z[5][2],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasBadge']],[1,'has-badge'],[1,'']],z[5][2],[[2,'||'],[[6],[[7],[3,'item']],[3,'customClass']],[1,'']]])
Z(z[6])
Z([[8],'tap',[[8],'en',[1,'handleNavTap']]])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z(z[14])
Z(z[15])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_24=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_24_1()
var fEH=_n('view')
_rz(z,fEH,'class',0,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,1,e,s,gg)){cFH.wxVkey=1
var oHH=_n('view')
var oJH=_mz(z,'button',['bind:contact',2,'bind:tap',1,'businessId',2,'class',3,'data-nav-type',4,'data-t',5,'hoverClass',6,'id',7,'openType',8,'sessionFrom',9,'style',10],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,13,e,s,gg)){lKH.wxVkey=1
}
lKH.wxXCkey=1
_(oHH,oJH)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,14,e,s,gg)){cIH.wxVkey=1
var aLH=_mz(z,'b',['bind:_init',15,'rmId',1],[],e,s,gg)
_(cIH,aLH)
}
cIH.wxXCkey=1
cIH.wxXCkey=3
_(cFH,oHH)
}
else if(_oz(z,18,e,s,gg)){cFH.wxVkey=2
var tMH=_v()
_(cFH,tMH)
if(_oz(z,19,e,s,gg)){tMH.wxVkey=1
var eNH=_mz(z,'a',['bind:_init',20,'bind:contact',1,'bind:tap',2,'businessId',3,'class',4,'data-nav-type',5,'data-t',6,'hoverClass',7,'opacityFull',8,'openType',9,'sessionFrom',10,'style',11],[],e,s,gg)
_(tMH,eNH)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
}
else{cFH.wxVkey=3
var bOH=_mz(z,'view',['bind:tap',32,'class',1,'data-nav-type',2,'data-t',3,'style',4],[],e,s,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,37,e,s,gg)){oPH.wxVkey=1
}
oPH.wxXCkey=1
_(cFH,bOH)
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,38,e,s,gg)){hGH.wxVkey=1
var xQH=_mz(z,'b',['bind:_init',39,'rmId',1],[],e,s,gg)
_(hGH,xQH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
cFH.wxXCkey=3
hGH.wxXCkey=1
hGH.wxXCkey=3
_(r,fEH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.wxml'] = [$gwx59_XC_24, './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.wxml'] = $gwx59_XC_24( './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.js";define("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("drG+",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"drG+":function(e,t,r){r.r(t);var a=r("JdrY"),n=r("9ZMt"),i={mixins:[r("KrsW").b.externalClassesMixin(["share-corner-class"])],props:{hasShareActivity:Boolean,shareActivityIcon:Number,item:{extraData:String,iconUrl:String,independent:Boolean,navType:Number,order:Number,status:Number,title:String},index:Number,forbidShare:Boolean,typeMap:a.j,gap:Number,im:{sourceParam:String,businessId:String},lineOnlyIndependent:Boolean,shareBlockStyle:{type:String,default:""}},computed:{itemBgStyle(){return"background-image: url("+this.item.iconUrl+"); transform: translateY("+n.default.style.useTpx(-this.index*this.gap)+");"},subBgColorStyle(){return"transform: translateY("+n.default.style.useTpx(-this.index*this.gap)+"); transition: all 0.24s"}},watch:{shareBlockStyle:{handler(e){e&&this.$nextTick(()=>{})},immediate:!0}},methods:{handleNavTap(e){this.$emit("handle-nav-tap",e)},onContactBack(e){this.$emit("contact",e.detail)}},ud:!0};t.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/widgets/rt/SubItem.js");$gwx59_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_25 || [];
function gz$gwx59_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_25=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.wxml'] = [$gwx59_XC_25, './packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.wxml'] = $gwx59_XC_25( './packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.js";define("packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("eofS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{eofS:function(e,r,s){s.r(r);var t=s("Rz+h"),u={created(){this.ctx.process.define("jumpToLink",t.a)},ud:!0},i=s("9ZMt");r.default=i.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main.js");$gwx59_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_26 || [];
function gz$gwx59_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasLiving']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_26=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_26_1()
var cTH=_v()
_(r,cTH)
if(_oz(z,0,e,s,gg)){cTH.wxVkey=1
}
cTH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.wxml'] = [$gwx59_XC_26, './packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.wxml'] = $gwx59_XC_26( './packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.js";define("packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("4n/K",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"4n/K":function(e,t,o){o.r(t);var i=o("bkjF"),a=o("v8e2"),s=o("9ZMt"),g=o("Pz1p"),h=Object(g.b)(),r={data:()=>({pageType:0,liveRoomId:0,logo:"",hasLiving:!1,top:80}),mounted(){this.pageType=this.getPageType(this.$getPageRoute()),this.pageType&&a.a({scene:this.pageType}).then(e=>{var t;(e.roomId&&(this.hasLiving=!0,this.liveRoomId=e.roomId,this.logo=e.headImageInfo,this.ctx.data.hasLiving=!0),e.headImageInfo)||e.headImageInfo||(this.logo=null==(t=this.ctx.data.shopInfo)?void 0:t.logo)}),this.top=this.getBasePosition()},methods:{getPageType(e){var t=0;return Object.keys(i.a).some(o=>i.a[o].some(i=>!!i.test(e)&&(t=o,!0))),Number(t)},onTap(){this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"click_live_pop",en:"直播挂件",pt:1===this.pageType?"f":"g"}),s.default.navigate({url:"/packages/weapp-live/room/index?id="+this.liveRoomId})},getBasePosition:()=>h?128:104},ud:!0};t.default=s.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-live-pop-local/rt/Main.js");$gwx59_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_27 || [];
function gz$gwx59_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'showTips']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b1-22']],[[2,'==='],[[7],[3,'rmId']],[1,'b7-45']]],[[2,'==='],[[7],[3,'rmId']],[1,'b0-22']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-17']]])
Z(z[0])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'closeTips']]])
Z([[7],[3,'imgTop']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_27=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_27_1()
var oVH=_v()
_(r,oVH)
if(_oz(z,1,e,s,gg)){oVH.wxVkey=1
var cWH=_v()
_(oVH,cWH)
if(_oz(z,2,e,s,gg)){cWH.wxVkey=1
var oXH=_mz(z,'a',['bind:_init',3,'bind:close',1,'data-t',2,'imgTop',3,'show',4],[],e,s,gg)
_(cWH,oXH)
}
cWH.wxXCkey=1
cWH.wxXCkey=3
}
oVH.wxXCkey=1
oVH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.wxml'] = [$gwx59_XC_27, './packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.wxml'] = $gwx59_XC_27( './packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.js";define("packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("MmZF",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{MmZF:function(s,t,e){e.r(t);var a=e("Fcif"),i=e("+I+c"),o=e("G0wj"),c=["options","noToast"],r={data:()=>({showTips:!1,imgTop:"25%"}),created(){var s=this;this.ctx.process.define("requestWechatSubscribeMessagePush",s=>{var{options:t,noToast:e=!0}=s,r=Object(i.a)(s,c);Object(o.a)(Object(a.a)({ctx:this.ctx,options:Object(a.a)({},t,{noToast:e,onShowTips:()=>{this.ctx.data.subscribeData={showTips:!0}},onCloseTips:()=>{this.ctx.data.subscribeData={showTips:!1}}})},r))}),this.unwatchSubscribeData=this.ctx.watch("subscribeData",function(t){void 0===t&&(t={});var{showTips:e=s.showTips,zIndex:a=s.zIndex}=t;s.showTips=e,s.zIndex=a})},destroyed(){this.unwatchSubscribeData()},ud:!0},n=e("9ZMt");t.default=n.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-subscribe-message-local/rt/Main.js");$gwx59_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_28 || [];
function gz$gwx59_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b1-12']],[[2,'==='],[[7],[3,'rmId']],[1,'b6-5']]],[[2,'==='],[[7],[3,'rmId']],[1,'b9-7']]],[[2,'==='],[[7],[3,'rmId']],[1,'b7-6']]],[[2,'==='],[[7],[3,'rmId']],[1,'b0-12']]],[[2,'==='],[[7],[3,'rmId']],[1,'b32-6']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-4']]],[[2,'==='],[[7],[3,'rmId']],[1,'b10-10']]],[[2,'==='],[[7],[3,'rmId']],[1,'b29-5']]])
Z([3,'_tic'])
Z([[7],[3,'cubeIconData']])
Z([[7],[3,'customIcon']])
Z([[7],[3,'customOptionListConfig']])
Z([[7],[3,'getShareOpportunity']])
Z([[7],[3,'goodsInfo']])
Z([[7],[3,'guideBindSourceType']])
Z([[7],[3,'iconStyle']])
Z([[7],[3,'isGuideNeedPkgShareUrl']])
Z([[7],[3,'isShareStyle']])
Z([[6],[[7],[3,'shopBaseInfo']],[3,'kdtId']])
Z([[7],[3,'needBindRelation']])
Z([[7],[3,'needSetShare']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'popCustomStyle']])
Z([3,'@wsc-tee-salesman/salesman-share-popup~YPDZkFWW'])
Z([[7],[3,'scenes']])
Z([[7],[3,'shareInfo']])
Z([[7],[3,'showGoodsDetail']])
Z([[7],[3,'sourceType']])
Z([3,'icon'])
Z([3,'custom-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_28=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_28_1()
var aZH=_v()
_(r,aZH)
if(_oz(z,0,e,s,gg)){aZH.wxVkey=1
var t1H=_mz(z,'a',['bind:_init',1,'cubeIconData',1,'customIcon',2,'customOptionListConfig',3,'getShareOpportunity',4,'goodsInfo',5,'guideBindSourceType',6,'iconStyle',7,'isGuideNeedPkgShareUrl',8,'isShareStyle',9,'kdtId',10,'needBindRelation',11,'needSetShare',12,'offlineId',13,'popCustomStyle',14,'rmId',15,'scenes',16,'shareInfo',17,'showGoodsDetail',18,'sourceType',19],[],e,s,gg)
var e2H=_n('view')
_rz(z,e2H,'slot',21,e,s,gg)
var b3H=_n('slot')
_rz(z,b3H,'name',22,e,s,gg)
_(e2H,b3H)
_(t1H,e2H)
_(aZH,t1H)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.wxml'] = [$gwx59_XC_28, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.wxml'] = $gwx59_XC_28( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("KuqZ",Object.assign({},require("~/v.js").modules,{KuqZ:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("YeA1"),o=s("5Xe+"),n=s.n(o),r=s("NHEX"),h=s.n(r),c={props:{sourceType:Number,guideBindSourceType:{type:Number,default:14},scenes:String,getShareOpportunity:String,needBindRelation:{type:Boolean,default:!0},showGoodsDetail:{type:Boolean,default:!0},popCustomStyle:{type:String,default:""},iconStyle:{type:String,default:""},isShareStyle:{type:Boolean,default:!1},customIcon:{type:Boolean,default:!1},needSetShare:{type:Boolean,default:!1}},data:()=>({goodsInfo:{},themeVars:"",shopBaseInfo:{},customOptionListConfig:{},hasInitShareData:!1,cubeIconData:{goaway:void 0,bottom:200},shareInfo:{},invokePage:"",dcPs:"",offlineId:""}),logicData:()=>({goodsActivityInfo:{},goodsBaseInfo:{},currentActivity:{},goodsPriceInfo:{},goodsSkuData:{}}),mounted(){this.initPage(),this.initData(),this.initListeners();var e=this.$getPageQuery();this.invokePage=this.$getPageRoute()+"/"+(e.alias||"");var t=this.ctx.logger.getLogParams();this.dcPs=h()(t,"context.dc_ps",""),this.initIconPosition(),setTimeout(()=>{var[e]=this.ctx.process.invoke("getFeatureAlias"),t=this.getFeatureParams(e),[s]=this.ctx.process.invoke("getSharePath"),a={alias:t.alias,page:s};this.ctx.process.invoke("setFeatureAlias",this.formatInvokeParams({dataParams:t,sceneParams:a}))},300),this.ctx.lambdas.getUserInfo?this.ctx.lambdas.getUserInfo().then(e=>{this.ctx.process.invoke("setUserInfo",this.formatInvokeParams(e))}):this.ctx.process.invoke("setUserInfo",{state:{nicknameAndAvatar:!0}})},destroyed(){this.ctx.event.remove("floating:nav:update:position",this.positionHandler),this.ctx.event.remove("salesman:share:popup:optionMenu",this.optionMenuHandler),this.ctx.event.remove("salesman:share:popup:query",this.queryHandler),this.ctx.event.remove("salesman:share:popup:close",this.closeHandler),this.ctx.event.remove("salesman:share:popup:show",this.showHandler)},methods:{getFeatureParams(e){var[t]=this.ctx.process.invoke("getCurrentPageType"),s={pageType:t,alias:e||""};return"mircopage"!==s.pageType||e||(s={pageType:"homepage",alias:""}),s},initIconPosition(){this.ctx.event.listen("floating:nav:update:position",this.positionHandler),this.ctx.process.invoke("createOrUpdateIndependentIcon",{type:"salesman",priority:90,height:50,canGoaway:!0})},tryInitShareData(){var e;null!=(e=this.ctx.lambdas)&&null!=e.checkIsHalfScreen&&e.checkIsHalfScreen()||this.shopBaseInfo.kdtId&&("created"!==this.getShareOpportunity&&this.getShareOpportunity||this.initSalesmanShareData(),"goodsData"===this.getShareOpportunity&&this.goodsBaseInfo.id&&(this.hasInitShareData=!0,this.initSalesmanShareData().then(()=>this.ctx.event.emit("share:optionMenu",!0)).catch(()=>this.ctx.event.emit("share:optionMenu",!0))))},initPage(){var{env:e}=this.ctx,t=e.getQuery(),{route:s}=e;this.ctx.process.invoke("initSalesmanSharePageInfo",this.formatInvokeParams({query:Object(a.a)({},t),route:s}))},initSalesmanShareData(){return this.ctx.process.invokePipe("initSalesmanShareData",this.formatInvokeParams({})).then(e=>{this.ctx.data.salesmanShareData=e})},initListeners(){setTimeout(()=>{this.ctx.event.listen("salesman:share:popup:optionMenu",this.optionMenuHandler),this.ctx.event.listen("salesman:share:popup:query",this.queryHandler),this.ctx.event.listen("salesman:share:popup:close",this.closeHandler),this.ctx.event.listen("salesman:share:popup:show",this.showHandler)},100)},positionHandler(e){"salesman"===e.type&&(this.cubeIconData=e)},optionMenuHandler(e){this.ctx.event.emit("share:optionMenu",e)},queryHandler(e){this.ctx.event.emit("share:query",e)},closeHandler(){this.ctx.event.emit("salesman:popup:close")},showHandler(){this.ctx.event.emit("salesman:popup:show")},initData(){Object(i.e)(this,{setShareInfo:e=>this.ctx.process.invokePipe("setSalesmanSharePopupShareInfo",this.formatInvokeParams(e)).then(e=>e).catch(()=>e)}),Object(i.b)(this,["shareInfo","themeVars","isGuideNeedPkgShareUrl","offlineId"]),Object(i.b)(this,{shopBaseInfo:e=>{this.shopBaseInfo=e,this.tryInitShareData()}}),Object(i.b)(this,{customOptionListConfig:e=>{this.customOptionListConfig=e}}),Object(i.c)(this,["currentActivity","goodsPriceInfo","goodsSkuData","goodsBaseInfo"],{callback:e=>{var{goodsPriceInfo:t,goodsBaseInfo:s,goodsSkuData:i,currentActivity:o}=e,r={};if(i&&i.discount){var{goods:h={}}=i;r=Object(a.a)({},s,{goodsPrice:n()(h,["price","oldPrice","tags","maxPrice","minPrice","minOriginPrice","maxOriginPrice","originMaxPrice","originMinPrice","oldMaxPrice","oldMinPrice","realPrice"]),goodsSkuData:i})}else r=Object(a.a)({},s,{goodsActivityInfo:o,goodsPrice:t});this.goodsInfo=r,this.hasInitShareData||this.tryInitShareData()}}),this.ctx.process.invoke("setNativeYunExtension",this.formatInvokeParams({fn:this.getPosterByYunExtension}))},handleCustomEvent(e){return this.ctx.process.invoke("customOptionHandler",e)},getPosterByYunExtension(e){try{return this.ctx.process.invokePipe("beforeGenerateSalesmanGoodsPosterEvent",e).catch(()=>Promise.resolve([]))}catch(e){return Promise.resolve([])}},formatInvokeParams(e){return Object(a.a)({},e,{invokePage:this.invokePage})}},ud:!0},p=s("9ZMt");t.default=p.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget.js");$gwx59_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_29 || [];
function gz$gwx59_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'clickOverlay',[[8],'en',[1,'closeAssistantPop']]])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z(z[5])
Z(z[0])
Z(z[1])
Z([3,'linear-gradient(45deg, #ffaa1e, #ff720d)'])
Z([3,'height: 40px;'])
Z([[8],'tap',[[8],'en',[1,'closeAssistantPop']]])
Z(z[4])
Z([3,'large'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_29=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_29_1()
var x5H=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'data-t',1,'position',2,'round',3,'show',4],[],e,s,gg)
var o6H=_v()
_(x5H,o6H)
if(_oz(z,6,e,s,gg)){o6H.wxVkey=1
var f7H=_mz(z,'b',['bind:_init',7,'bind:tap',1,'color',2,'customStyle',3,'data-t',4,'round',5,'size',6],[],e,s,gg)
_(o6H,f7H)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
_(r,x5H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.wxml'] = [$gwx59_XC_29, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.wxml'] = $gwx59_XC_29( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QqQc",Object.assign({},require("~/v.js").modules,{QqQc:function(s,e,t){t.r(e);var a={name:"AssistantPop",data:()=>({show:!1}),methods:{handleCheck(s){s.getOpenAssistantData().then(s=>{var{needGuide:e}=s;e&&(this.show=!0)})},closeAssistantPop(){this.show=!1}},ud:!0},n=t("9ZMt");e.default=n.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/assistant-pop/index.js");$gwx59_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_30 || [];
function gz$gwx59_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_30=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.wxml'] = [$gwx59_XC_30, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.wxml'] = $gwx59_XC_30( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("a1Tz",Object.assign({},require("~/v.js").modules,{a1Tz:function(t,e,o){o.r(e);var r=o("KEq0"),n=o.n(r),a={name:"EarnIcon",props:{iconUrl:String,cubeIconData:{type:Object,default:()=>({bottom:200,goaway:void 0})},customStyle:{type:String,default:""}},computed:{iconFullUrl(){return n()(this.iconUrl,"small")},iconStyle(){return"bottom:"+this.cubeIconData.bottom+"px;"+this.customStyle}},ud:!0},u=o("9ZMt");e.default=u.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/earn-icon/index.js");$gwx59_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_31 || [];
function gz$gwx59_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_31=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.wxml'] = [$gwx59_XC_31, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.wxml'] = $gwx59_XC_31( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("lFJ2",Object.assign({},require("~/v.js").modules,{lFJ2:function(t,e,i){i.r(e);var o={name:"IconOption",props:{option:{type:Object,default:{}}},methods:{handleOptionClick(){this.$emit("iconClick",this.option)}},ud:!0},n=i("9ZMt");e.default=n.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/icon-option/index.js");$gwx59_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_32 || [];
function gz$gwx59_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'left: 0;right:0;top:0;bottom:0;background-color: transparent;transform: none;'])
Z([[8],'clickOverlay',[[8],'en',[1,'handleClick']]])
Z([[7],[3,'show']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'show']],[[6],[[7],[3,'guideList']],[[7],[3,'step']]]],[[2,'==='],[[6],[[6],[[7],[3,'guideList']],[[7],[3,'step']]],[3,'component']],[1,'downward-guide']]])
Z(z[1])
Z([3,'guide-container'])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z([[6],[[7],[3,'guideList']],[[7],[3,'step']]])
Z([[2,'&&'],[[6],[[7],[3,'guideList']],[[7],[3,'step']]],[[2,'==='],[[6],[[6],[[7],[3,'guideList']],[[7],[3,'step']]],[3,'component']],[1,'upward-guide']]])
Z(z[1])
Z(z[7])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_32=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_32_1()
var cAI=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'customStyle',1,'data-t',2,'show',3],[],e,s,gg)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,5,e,s,gg)){oBI.wxVkey=1
var aDI=_mz(z,'view',['bind:tap',6,'class',1,'data-t',2],[],e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,9,e,s,gg)){tEI.wxVkey=1
}
tEI.wxXCkey=1
_(oBI,aDI)
}
var lCI=_v()
_(cAI,lCI)
if(_oz(z,10,e,s,gg)){lCI.wxVkey=1
var eFI=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],e,s,gg)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,14,e,s,gg)){bGI.wxVkey=1
}
bGI.wxXCkey=1
_(lCI,eFI)
}
oBI.wxXCkey=1
lCI.wxXCkey=1
_(r,cAI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.wxml'] = [$gwx59_XC_32, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.wxml'] = $gwx59_XC_32( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("eBGr",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{cqgp:function(i,s,n){var o=function(){return(o=Object.assign||function(i){for(var s,n=1,o=arguments.length;n<o;n++)for(var t in s=arguments[n])Object.prototype.hasOwnProperty.call(s,t)&&(i[t]=s[t]);return i}).apply(this,arguments)};s.a=function(i){var s=i.profitRange,n=void 0===s?[]:s,t=i.commissionSendType,e=void 0===t?0:t,m=i.customPointsName,a=void 0===m?"积分":m,r=i.commissionConfigDTO,c=n[0],u=n[1],d=function(i){var s=i.sendType,n=i.pointsName,o=i.config,t=i.maxCommission,e=i.minCommission,m=!!s;if(m&&o){var a=o.everyMoneyFen,r=void 0===a?0:a,c=o.points,u=void 0===c?0:c;t=parseInt(String(Math.floor(t/r)*u),10),e=parseInt(String(Math.floor(e/r)*u),10)}else t/=100,e/=100;return{maxCommissionStr:m?""+t+n:"¥"+t,minCommissionStr:m?""+e+n:"¥"+e,maxCommissionAmount:t,minCommissionAmount:e}}({sendType:e,pointsName:a,config:r,maxCommission:u=u||c,minCommission:c}),h=d.maxCommissionStr,p=d.minCommissionStr,l=d.maxCommissionAmount,g=l!==d.minCommissionAmount,f={commissionText:"分享后最高赚"+h,commissionRangeText:"分享后预计可赚 "+p+" - "+h,commissionRange:n,maxCommission:l,unit:a,maxCommissionStr:l>0?h:"",isMultiCommission:g};return o(o({},f),{compatibleCommissionText:g?f.commissionRangeText:f.commissionText,compatibleCommission:g?p+" - "+h:h})}},eBGr:function(i,s,n){n.r(s);var o=n("Fzvb"),t=n("Avd2"),e=n("bPmV"),m={name:"NewBeginPop",props:{showGoodsDetail:Boolean,customOptionListConfig:{type:Object,default:()=>({})}},data:()=>({guideList:[],step:0,assertMap:t.a,show:!1,instance:null}),methods:{handleCheck(i,s){this.instance=s;var n=Object(e.d)({shareData:s.shareData,goodsInfo:s.goodsInfo,scenes:s.scenes,runEnv:this.instance.runEnv,customOptionListConfig:this.customOptionListConfig,kdtId:this.instance.getKdtId(),buildEnv:this.instance.buildEnv});i=i||(()=>{}),this.instance.getNewBeginGuide().then(s=>{s?i():(this.guideList=Object(o.a)({iconList:n,showGoodsDetail:this.showGoodsDetail,popupHeight:600,commission:!1,instance:this.instance}),this.show=!0)}).catch(i)},handleClick(){var i;this.step<this.guideList.length-1?this.step+=1:(null==(i=this.instance)||i.completeNewBeginGuide(),this.show=!1)}},ud:!0},a=n("9ZMt");s.default=a.default.component(m)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/new-begin-pop/index.js");$gwx59_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_33 || [];
function gz$gwx59_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_33=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_33_1()
var xII=_v()
_(r,xII)
if(_oz(z,0,e,s,gg)){xII.wxVkey=1
}
xII.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.wxml'] = [$gwx59_XC_33, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.wxml'] = $gwx59_XC_33( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("opgb",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{opgb:function(e,s,t){t.r(s);var a=t("Dj8g"),o=t("AGZf"),r={name:"PosterPop",data:()=>({show:!1,posterImg:""}),methods:{showPosterImg(e){e&&(this.posterImg=e,this.show=!0)},closePop(){this.show=!1,this.$emit("open-assistant")},clickSaveImage(){o.a.loading("保存中"),Object(a.e)(this.posterImg).then(()=>{o.a.clear(),Object(o.a)({type:"success",message:"保存成功",onClose:()=>this.$emit("open-assistant")})}).catch(e=>{o.a.clear(),o.a.fail(Object(a.c)(e))})}},ud:!0},i=t("9ZMt");s.default=i.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/poster-pop/index.js");$gwx59_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_34 || [];
function gz$gwx59_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'var(--general)'])
Z([3,'我知道了'])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'240px'])
Z([3,'tip'])
Z([[7],[3,'statusList']])
Z([3,'text'])
Z([a,[1,'tip-item'],[3,' '],[[2,'?:'],[[6],[[7],[3,'tip']],[3,'state']],[1,''],[1,'error-text']]])
Z([[6],[[7],[3,'tip']],[3,'state']])
Z(z[0])
Z([3,'passed'])
Z(z[0])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_34=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_34_1()
var fKI=_mz(z,'a',['bind:_init',0,'bind:close',1,'confirmButtonColor',1,'confirmButtonText',2,'data-t',3,'show',4,'useSlot',5,'width',6],[],e,s,gg)
var cLI=_v()
_(fKI,cLI)
var hMI=function(cOI,oNI,oPI,gg){
var aRI=_n('view')
_rz(z,aRI,'class',11,cOI,oNI,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,12,cOI,oNI,gg)){tSI.wxVkey=1
var eTI=_mz(z,'b',['bind:_init',13,'name',1],[],cOI,oNI,gg)
_(tSI,eTI)
}
else{tSI.wxVkey=2
var bUI=_mz(z,'b',['bind:_init',15,'name',1],[],cOI,oNI,gg)
_(tSI,bUI)
}
tSI.wxXCkey=1
tSI.wxXCkey=3
tSI.wxXCkey=3
_(oPI,aRI)
return oPI
}
cLI.wxXCkey=4
_2z(z,9,hMI,e,s,gg,cLI,'tip','index','text')
_(r,fKI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.wxml'] = [$gwx59_XC_34, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.wxml'] = $gwx59_XC_34( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("JdsG",Object.assign({},require("~/v.js").modules,{JdsG:function(t,s,i){i.r(s);var e=i("882d"),a={name:"PromoteTip",data:()=>({show:!1,statusList:[],imgList:[]}),computed:{materialData(){return this.statusList.find(t=>"material"===t.type)},copyData(){return this.statusList.find(t=>"copy"===t.type)||{}}},methods:{handleCheck(t){this.$emit("close-main-frame");var{imgList:s,statusList:i}=t;this.statusList=i,this.imgList=s,this.show=!0},handleClose(){this.show=!1,this.$emit("open-assistant")},preview(t){Object(e.d)({urls:this.imgList,current:t})}},ud:!0},r=i("9ZMt");s.default=r.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/promote-tip/index.js");$gwx59_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_35 || [];
function gz$gwx59_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'background-color: transparent'])
Z([[8],'clickOverlay',[[8],'en',[1,'handleCloseTaxSign']]])
Z([[7],[3,'show']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_35=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_35_1()
var xWI=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'customStyle',1,'data-t',2,'show',3],[],e,s,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,5,e,s,gg)){oXI.wxVkey=1
}
oXI.wxXCkey=1
_(r,xWI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.wxml'] = [$gwx59_XC_35, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.wxml'] = $gwx59_XC_35( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("pFsv",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{cqgp:function(i,o,n){var s=function(){return(s=Object.assign||function(i){for(var o,n=1,s=arguments.length;n<s;n++)for(var t in o=arguments[n])Object.prototype.hasOwnProperty.call(o,t)&&(i[t]=o[t]);return i}).apply(this,arguments)};o.a=function(i){var o=i.profitRange,n=void 0===o?[]:o,t=i.commissionSendType,m=void 0===t?0:t,e=i.customPointsName,r=void 0===e?"积分":e,a=i.commissionConfigDTO,c=n[0],u=n[1],h=function(i){var o=i.sendType,n=i.pointsName,s=i.config,t=i.maxCommission,m=i.minCommission,e=!!o;if(e&&s){var r=s.everyMoneyFen,a=void 0===r?0:r,c=s.points,u=void 0===c?0:c;t=parseInt(String(Math.floor(t/a)*u),10),m=parseInt(String(Math.floor(m/a)*u),10)}else t/=100,m/=100;return{maxCommissionStr:e?""+t+n:"¥"+t,minCommissionStr:e?""+m+n:"¥"+m,maxCommissionAmount:t,minCommissionAmount:m}}({sendType:m,pointsName:r,config:a,maxCommission:u=u||c,minCommission:c}),p=h.maxCommissionStr,C=h.minCommissionStr,d=h.maxCommissionAmount,f=d!==h.minCommissionAmount,g={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+C+" - "+p,commissionRange:n,maxCommission:d,unit:r,maxCommissionStr:d>0?p:"",isMultiCommission:f};return s(s({},g),{compatibleCommissionText:f?g.commissionRangeText:g.commissionText,compatibleCommission:f?C+" - "+p:p})}},pFsv:function(i,o,n){n.r(o);var s=n("uA99"),t=n("bPmV"),m={name:"TaxSignPop",data:()=>({show:!1,taxSignText:""}),methods:{handleCheck(i,o){if(i=i||(()=>{}),o.shareData.isShoppingGuide)return i();o.getTaxSignInfo().then(o=>{var n=Object(t.g)(o);if(!n)return i();this.taxSignText=n,this.show=!0,this.handleCloseTaxSign=()=>{this.show=!1,i()}}).catch(i)},handleCert(){var i="https://h5.youzan.com/wscassets/cert/tax/contract?fromId=12&returnUrl="+encodeURIComponent("");this.show=!1,Object(s.a)(i)}},ud:!0},e=n("9ZMt");o.default=e.default.component(m)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/components/tax-sign-pop/index.js");$gwx59_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_36 || [];
function gz$gwx59_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'iconList'])
Z([[7],[3,'iconGroup']])
Z(z[0])
Z([3,'option'])
Z([[7],[3,'iconList']])
Z([3,'title'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'iconClick',[[8],'en',[1,'handleIconClick']]])
Z([[7],[3,'option']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_36=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_36_1()
var cZI=_v()
_(r,cZI)
var h1I=function(c3I,o2I,o4I,gg){
var a6I=_v()
_(o4I,a6I)
var t7I=function(b9I,e8I,o0I,gg){
var oBJ=_mz(z,'a',['bind:_init',7,'bind:iconClick',1,'data-t',2,'option',3],[],b9I,e8I,gg)
_(o0I,oBJ)
return o0I
}
a6I.wxXCkey=4
_2z(z,5,t7I,c3I,o2I,gg,a6I,'option','index','title')
return o4I
}
cZI.wxXCkey=4
_2z(z,2,h1I,e,s,gg,cZI,'iconList','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.wxml'] = [$gwx59_XC_36, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.wxml'] = $gwx59_XC_36( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("u+jU",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{cqgp:function(e,t,s){var i=function(){return(i=Object.assign||function(e){for(var t,s=1,i=arguments.length;s<i;s++)for(var a in t=arguments[s])Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e}).apply(this,arguments)};t.a=function(e){var t=e.profitRange,s=void 0===t?[]:t,a=e.commissionSendType,n=void 0===a?0:a,o=e.customPointsName,r=void 0===o?"积分":o,c=e.commissionConfigDTO,h=s[0],m=s[1],u=function(e){var t=e.sendType,s=e.pointsName,i=e.config,a=e.maxCommission,n=e.minCommission,o=!!t;if(o&&i){var r=i.everyMoneyFen,c=void 0===r?0:r,h=i.points,m=void 0===h?0:h;a=parseInt(String(Math.floor(a/c)*m),10),n=parseInt(String(Math.floor(n/c)*m),10)}else a/=100,n/=100;return{maxCommissionStr:o?""+a+s:"¥"+a,minCommissionStr:o?""+n+s:"¥"+n,maxCommissionAmount:a,minCommissionAmount:n}}({sendType:n,pointsName:r,config:c,maxCommission:m=m||h,minCommission:h}),p=u.maxCommissionStr,l=u.minCommissionStr,d=u.maxCommissionAmount,f=d!==u.minCommissionAmount,g={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+l+" - "+p,commissionRange:s,maxCommission:d,unit:r,maxCommissionStr:d>0?p:"",isMultiCommission:f};return i(i({},g),{compatibleCommissionText:f?g.commissionRangeText:g.commissionText,compatibleCommission:f?l+" - "+p:p})}},"u+jU":function(e,t,s){s.r(t);var i=s("+I+c"),a=s("5kn2"),n=s("9ZMt"),o=s("Q56H"),r=s("AGZf"),c=s("Dj8g"),h=s("bPmV"),m=s("w2Y9"),u=s.n(m),p=["page"],l=["page"],d={name:"CubeFooter",props:{showGoodsDetail:Boolean,shareData:{type:Object,default:()=>({})},goodsInfo:{type:Object,default:()=>({})},shareInfo:{type:Object,default:()=>({})},customOptionListConfig:{type:Object,default:()=>({})},sceneParams:{type:Object,default:()=>({})},featureDataParams:{type:Object,default:()=>({})},scenes:String,copyText:String,copyShortLink:String,hasGuideMaterial:{type:Boolean,default:!1},instanceId:String,activeTab:String,isWxShareImg:{type:Boolean,default:!1}},data:()=>({codePoster:"",zonePoster:"",tuwenPoster:"",featurePoster:"",posterType:""}),computed:{instance(){return this.ctx.instance[this.instanceId]},showTab(){return"promote"===this.activeTab},iconGroup(){var e=Object(h.d)({shareData:this.shareData,goodsInfo:this.goodsInfo,scenes:this.scenes,customOptionListConfig:this.customOptionListConfig,hasGuideMaterial:this.hasGuideMaterial,runEnv:this.instance.runEnv,kdtId:this.instance.getKdtId(),buildEnv:this.instance.buildEnv,shareInfo:this.shareInfo,shopAbilities:this.instance.shopAbilities});return this.copyShortLink?e:e.map(e=>e.filter(e=>"weappLink"!==e.id))},posterImg(){return this[this.posterType]}},methods:{handleFeaturePoster(){var{featureDataParams:e,sceneParams:t}=this,s=()=>{this.processPosterGenerate(this.instance.getFeaturePoster.bind(this.instance,e,t),"featurePoster")};if(this.isWxShareImg){this.$emit("close-main-frame");var a=a=>{var n=this.instance.generateFeaturePosterParams.bind(this.instance,e,t)(),{scene:o}=n||{},r=o||{},{page:h}=r,m=Object(i.a)(r,p),l=u.a.add(h,m);Object(c.f)({instance:this.instance,imgUrl:a,entrancePath:l,fallback:s})};this.featurePoster?a(this.featurePoster):(r.a.loading("正在生成"),this.instance.getFeaturePoster.bind(this.instance,e,t)().then(e=>{r.a.clear(),this.featurePoster=e,a(e)}).catch(e=>{r.a.clear(),r.a.fail(Object(c.c)(e))}))}else s()},handleTuwenPoster(){var e=()=>{this.processPosterGenerate(this.instance.getTuwenPoster.bind(this.instance),"tuwenPoster")};if(this.isWxShareImg){this.$emit("close-main-frame");var t=t=>{var s=this.instance.generateCreatePosterJsonParams.bind(this.instance,"tuwen")(),{scene:a}=s||{};try{var n=JSON.parse(a)||{},{page:o}=n,r=Object(i.a)(n,l),h=u.a.add(o,r);Object(c.f)({instance:this.instance,imgUrl:t,entrancePath:h,fallback:e})}catch(t){e()}};this.tuwenPoster?t(this.tuwenPoster):(r.a.loading("正在生成"),this.instance.getTuwenPoster.bind(this.instance)().then(e=>{r.a.clear(),this.tuwenPoster=e,t(e)}).catch(e=>{r.a.clear(),r.a.fail(Object(c.c)(e))}))}else e()},updateInstancePath(e){"item_promote"===this.scenes&&this.instance.update("path",e)},processPosterGenerate(e,t){var s,i,a=this.instance.path,n=(null==(s=this.goodsInfo)||null==(i=s.weappUrl)?void 0:i.split("?")[0])||"packages/goods/detail/index";return this.updateInstancePath(n),this.posterType=t,this[t]&&this.$emit("show-poster-pop",this[t]),r.a.loading("正在生成"),e().then(e=>{if(!e)return r.a.clear(),r.a.fail("生成失败");this[t]=e,this.$emit("show-poster-pop",this[t]),r.a.clear(),this.$emit("close-main-frame"),this.updateInstancePath(a)}).catch(e=>{r.a.clear(),r.a.fail(Object(c.c)(e)),this.$emit("close-main-frame"),this.updateInstancePath(a)})},handleIconClick(e){switch(e.type){case"share":this.$emit("close-main-frame"),this.instance.handleLog(a.b.nativeCustom);break;case"link":n.default.navigate({url:e.url});break;case"copy":Object(o.b)(this.copyText),this.instance.handleLog(a.b.copylink),this.$emit("close-main-frame");break;case"weappLink":Object(o.b)(this.copyShortLink),this.instance.handleLog(a.b.copyWeappLink,{shortLink:this.copyShortLink}),this.$emit("close-main-frame");break;case"code":this.processPosterGenerate(this.instance.getCodeOrQrCode.bind(this.instance),"codePoster");break;case"tuwenPoster":this.handleTuwenPoster();break;case"featurePoster":this.handleFeaturePoster();break;case"zonePoster":this.processPosterGenerate(this.instance.getZoneCodePoster.bind(this.instance),"zonePoster");break;case"custom":this.$emit("customHandle",e);}}},ud:!0};t.default=n.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/cube-footer/rt/index.js");$gwx59_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_37 || [];
function gz$gwx59_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'customStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'handleTogglePanel']]])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z(z[6])
Z([a,[1,'salesman-pop-frame__container'],[3,' '],[[2,'?:'],[[7],[3,'showGoodsDetail']],[1,'salesman-pop-frame__height'],[1,'']]])
Z([3,'cubeHeader'])
Z([[7],[3,'showGoodsDetail']])
Z([3,'cubeTab'])
Z([3,'cubeFooter'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_37=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_37_1()
var cDJ=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'customStyle',1,'data-t',2,'position',3,'round',4,'show',5],[],e,s,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,7,e,s,gg)){hEJ.wxVkey=1
var oFJ=_n('view')
_rz(z,oFJ,'class',8,e,s,gg)
var oHJ=_n('slot')
_rz(z,oHJ,'name',9,e,s,gg)
_(oFJ,oHJ)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,10,e,s,gg)){cGJ.wxVkey=1
var lIJ=_n('slot')
_rz(z,lIJ,'name',11,e,s,gg)
_(cGJ,lIJ)
}
var aJJ=_n('slot')
_rz(z,aJJ,'name',12,e,s,gg)
_(oFJ,aJJ)
cGJ.wxXCkey=1
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
_(r,cDJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.wxml'] = [$gwx59_XC_37, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.wxml'] = $gwx59_XC_37( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Ijk1",Object.assign({},require("~/v.js").modules,{Ijk1:function(e,o,a){a.r(o);var r={name:"MainFrame",props:{show:Boolean,showGoodsDetail:Boolean,customStyle:String},methods:{handleTogglePanel(){this.$emit("close-main-frame")}},ud:!0},t=a("9ZMt");o.default=t.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/main-frame/rt/index.js");$gwx59_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_38 || [];
function gz$gwx59_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_38=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.wxml'] = [$gwx59_XC_38, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.wxml'] = $gwx59_XC_38( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("DnXD",Object.assign({},require("~/v.js").modules,{DnXD:function(r,e,t){t.r(e);var u=t("9ZMt");e.default=u.default.component({ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopup.js");$gwx59_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_39 || [];
function gz$gwx59_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_39=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.wxml'] = [$gwx59_XC_39, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.wxml'] = $gwx59_XC_39( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("YlHQ",Object.assign({},require("~/v.js").modules,{YlHQ:function(r,e,t){t.r(e);var u=t("9ZMt");e.default=u.default.component({ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupCustomTabContent.js");$gwx59_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_40 || [];
function gz$gwx59_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_40=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_40_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.wxml'] = [$gwx59_XC_40, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.wxml'] = $gwx59_XC_40( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("mztP",Object.assign({},require("~/v.js").modules,{mztP:function(r,e,t){t.r(e);var u=t("9ZMt");e.default=u.default.component({ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupFooter.js");$gwx59_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_41 || [];
function gz$gwx59_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_41=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_41_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.wxml'] = [$gwx59_XC_41, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.wxml'] = $gwx59_XC_41( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("0iPm",Object.assign({},require("~/v.js").modules,{"0iPm":function(r,e,t){t.r(e);var u=t("9ZMt");e.default=u.default.component({ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupHeader.js");$gwx59_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_42 || [];
function gz$gwx59_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_42=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.wxml'] = [$gwx59_XC_42, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.wxml'] = $gwx59_XC_42( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ddWm",Object.assign({},require("~/v.js").modules,{ddWm:function(r,e,d){d.r(e);var t=d("9ZMt");e.default=t.default.component({ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CloudSalesmanSharePopupTabs.js");$gwx59_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_43 || [];
function gz$gwx59_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cube-header'])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'panel-close'])
Z([[8],'tap',[[8],'en',[1,'handleCloseMainFrame']]])
Z([3,'close'])
Z([3,'16'])
Z([3,'cube-header__title'])
Z([[6],[[7],[3,'shareMoneyRange']],[3,'length']])
Z([[7],[3,'hasHireFeeRange']])
Z([[2,'>'],[[7],[3,'shareMoney']],[1,0]])
Z([[2,'||'],[[2,'>'],[[7],[3,'shareMoney']],[1,0]],[[7],[3,'hasHireFeeRange']]])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_43=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_43_1()
var fQJ=_n('view')
_rz(z,fQJ,'class',0,e,s,gg)
var cRJ=_mz(z,'a',['bind:_init',1,'bind:tap',1,'customClass',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(fQJ,cRJ)
var hSJ=_n('view')
_rz(z,hSJ,'class',7,e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,8,e,s,gg)){oTJ.wxVkey=1
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,9,e,s,gg)){oVJ.wxVkey=1
}
oVJ.wxXCkey=1
}
else{oTJ.wxVkey=2
var lWJ=_v()
_(oTJ,lWJ)
if(_oz(z,10,e,s,gg)){lWJ.wxVkey=1
}
lWJ.wxXCkey=1
}
var cUJ=_v()
_(hSJ,cUJ)
if(_oz(z,11,e,s,gg)){cUJ.wxVkey=1
}
oTJ.wxXCkey=1
cUJ.wxXCkey=1
_(fQJ,hSJ)
_(r,fQJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.wxml'] = [$gwx59_XC_43, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.wxml'] = $gwx59_XC_43( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("F0s5",Object.assign({},require("~/v.js").modules,{F0s5:function(e,t,n){n.r(t);var s={props:{shareData:{type:Object,default:()=>({})},shareMoneyInfo:{type:Object,default:()=>({})},shareMoney:Number,cloudShareMoneyInfo:{type:Object,default:()=>({})}},computed:{shareMoneyRange(){return this.shareMoneyInfo.shareMoneyRange},maxCommissionStr(){return this.shareMoneyInfo.maxCommissionStr},hasHireFeeRange(){return!this.shareMoneyRange.every(e=>0==+e)&&this.shareMoneyRange.length&&this.maxCommissionStr},hireFeeStandardTextInfo(){return 2===this.shareMoneyRange.length?{text:"分享后预计可赚 ",commission:this.shareMoneyInfo.commissionRangeStr}:{text:"分享后预计最高赚 ",commission:this.maxCommissionStr}},hireFeeFinalTextInfo(){var e=this.hasHireFeeRange?this.hireFeeStandardTextInfo.text:"立即分享给好友";return{text:this.cloudShareMoneyInfo.profitDesc||e,commission:this.cloudShareMoneyInfo.profitText||this.hireFeeStandardTextInfo.commission}}},methods:{handleCloseMainFrame(){this.$emit("close-main-frame")}},ud:!0},r=n("9ZMt");t.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeHeader.js");$gwx59_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_44 || [];
function gz$gwx59_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activeTab']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'var(--general)'])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([3,'24'])
Z([[7],[3,'pid']])
Z([[2,'+'],[1,'cube-tab-wrap_'],[[6],[[7],[3,'salesmanPopupTabs']],[3,'length']]])
Z([3,'index'])
Z([3,'tab'])
Z([[7],[3,'salesmanPopupTabs']])
Z([3,'name'])
Z(z[1])
Z([[6],[[7],[3,'tab']],[3,'type']])
Z(z[6])
Z([[6],[[7],[3,'tab']],[3,'name']])
Z(z[1])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'type']],[1,'promote']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'@wsc-tee-salesman/salesman-share-popup~YPDZkFWW']])
Z(z[1])
Z(z[2])
Z([[8],'showPromoteTip',[[8],'en',[1,'handlePromoteTip']]])
Z([[7],[3,'goodsInfo']])
Z([[7],[3,'instanceId']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'rmId']])
Z([[7],[3,'shareData']])
Z([[7],[3,'shopRights']])
Z([[7],[3,'shortLinkPromoteUrl']])
Z([[7],[3,'shortPromoteUrl']])
Z([[7],[3,'smartTextData']])
Z(z[1])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'type']],[1,'poster']])
Z(z[18])
Z(z[1])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[9],[[9],[[9],[[9],[[9],[[8],'getPoster',[[8],'en',[1,'getPoster']]],[[8],'reGenPoster',[[8],'en',[1,'genPoster']]]],[[8],'getPosterParams',[[8],'en',[1,'getPosterParams']]]],[[8],'onSwiperChange',[[8],'en',[1,'onSwiperChange']]]],[[8],'updateAuth',[[8],'en',[1,'updateAuth']]]],[[8],'tryOpenAssistant',[[8],'en',[1,'handleOpenAssistant']]]])
Z([[7],[3,'hasAuth']])
Z([[7],[3,'imgCount']])
Z(z[23])
Z([[7],[3,'isWxShareImg']])
Z(z[24])
Z([[7],[3,'posterImgArr']])
Z([[7],[3,'posterIndex']])
Z(z[25])
Z(z[1])
Z(z[18])
Z(z[1])
Z([[7],[3,'index']])
Z(z[13])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_44=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_44_1()
var tYJ=_mz(z,'d',['active',0,'bind:_init',1,'bind:change',1,'color',2,'data-t',3,'lineWidth',4,'pid',5,'wrapClass',6],[],e,s,gg)
var eZJ=_v()
_(tYJ,eZJ)
var b1J=function(x3J,o2J,o4J,gg){
var c6J=_mz(z,'e',['bind:_init',12,'name',1,'pid',2,'title',3],[],x3J,o2J,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,17,x3J,o2J,gg)){h7J.wxVkey=1
var o8J=_v()
_(h7J,o8J)
if(_oz(z,18,x3J,o2J,gg)){o8J.wxVkey=1
var c9J=_mz(z,'b',['bind:_init',19,'bind:show-promote-tip',1,'data-t',2,'goodsInfo',3,'instanceId',4,'kdtId',5,'rmId',6,'shareData',7,'shopRights',8,'shortLinkPromoteUrl',9,'shortPromoteUrl',10,'smartTextData',11],[],x3J,o2J,gg)
_(o8J,c9J)
}
o8J.wxXCkey=1
o8J.wxXCkey=3
}
else if(_oz(z,32,x3J,o2J,gg)){h7J.wxVkey=2
var o0J=_v()
_(h7J,o0J)
if(_oz(z,33,x3J,o2J,gg)){o0J.wxVkey=1
var lAK=_mz(z,'a',['bind:_init',34,'bind:get-poster',1,'bind:get-poster-params',2,'bind:on-swiper-change',3,'bind:re-gen-poster',4,'bind:try-open-assistant',5,'bind:update-auth',6,'data-t',7,'hasAuth',8,'imgCount',9,'instanceId',10,'isWxShareImg',11,'kdtId',12,'posterImgArr',13,'posterIndex',14,'rmId',15],[],x3J,o2J,gg)
_(o0J,lAK)
}
o0J.wxXCkey=1
o0J.wxXCkey=3
}
else{h7J.wxVkey=3
var aBK=_v()
_(h7J,aBK)
if(_oz(z,51,x3J,o2J,gg)){aBK.wxVkey=1
var tCK=_mz(z,'c',['bind:_init',52,'cloudIndex',1,'cloudTabType',2,'rmId',3],[],x3J,o2J,gg)
_(aBK,tCK)
}
aBK.wxXCkey=1
aBK.wxXCkey=3
}
h7J.wxXCkey=1
h7J.wxXCkey=3
h7J.wxXCkey=3
h7J.wxXCkey=3
_(o4J,c6J)
return o4J
}
eZJ.wxXCkey=4
_2z(z,10,b1J,e,s,gg,eZJ,'tab','index','name')
_(r,tYJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.wxml'] = [$gwx59_XC_44, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.wxml'] = $gwx59_XC_44( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("RdGP",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RdGP:function(t,e,s){s.r(e);var r=s("Fcif"),a=s("NHEX"),i=s.n(a),o=(s("5kn2"),{props:{goodsInfo:Object,goodsPosterInfo:Object,shopRights:Object,shareData:Object,smartTextData:Object,shortPromoteUrl:String,shortLinkPromoteUrl:String,kdtId:[Number,String],isShareStyle:Boolean,show:Boolean,salesmanPopupTabs:Array,instanceId:String,isWxShareImg:Boolean,hasAuth:Boolean},data(){return{dcPs:"",pid:String(Math.random()),activeTab:this.salesmanPopupTabs[0].type,imgCount:1,posterIndex:0,posterImgArr:[]}},computed:{instance(){return this.ctx.instance[this.instanceId]}},watch:{show(t){this.isShareStyle&&(t&&this.hasAuth&&"poster"===this.activeTab?this.getPoster():t||(this.posterImgArr=[],this.posterIndex=0))}},mounted(){this.$emit("tab-change",this.salesmanPopupTabs[0].type);var t=this.ctx.logger.getLogParams();this.dcPs=i()(t,"context.dc_ps","")},methods:{handlePromoteTip(t){this.$emit("promote-tip",t)},handleOpenAssistant(){this.$emit("open-assistant")},onChange(t){t.name!==this.activeTab&&(this.$emit("tab-change",t.name),this.activeTab=t.name,"poster"===t.name&&this.hasAuth&&this.getPoster())},onSwiperChange(t){this.posterIndex=t},getPosterParams(t){var e,s;e=this.isShareStyle?{page:"/"+this.instance.path}:{},s={autoHeight:1};var a=this.instance.getGoodsPosterParams({scene:Object(r.a)({dcPs:this.dcPs},e),params:Object(r.a)({isSupportHideUserInfo:!0},s)});if("function"!=typeof t)return a;t.bind(this)(a)},updateTargetPoster(t,e){this.posterImgArr=this.posterImgArr.map((s,r)=>r===e?t:s)},genPoster(t){var e=this.posterImgArr[t];e.loading=!0,this.getSinglePoster(1,t).then(s=>{s?this.updateTargetPoster({image:s,loading:!1,error:void 0},t):this.updateTargetPoster(Object(r.a)({},e,{loading:!1,error:!0}),t)}).catch(s=>{this.updateTargetPoster(Object(r.a)({},e,{loading:!1,error:s}),t)})},getPoster(){var{posterItemModel:t={}}=this.goodsPosterInfo||{},{pictures:e=[{}]}=t;this.imgCount=e.length,this.posterImgArr.length?this.posterImgArr.forEach((t,e)=>{!t.loading&&t.error&&this.genPoster(e)}):(this.posterImgArr=e.map(t=>({image:t.url,loading:!0,error:void 0})),e.forEach((t,e)=>{this.genPoster(e)}))},getSinglePoster(t,e){void 0===t&&(t=1),void 0===e&&(e=0);var s,a;return s=this.isShareStyle?{page:"/"+this.instance.path}:{},a={autoHeight:1},this.instance.getGoodsPoster({scene:Object(r.a)({dcPs:this.dcPs},s),params:Object(r.a)({isSupportHideUserInfo:!0,goodsImgIndex:e},a)}).then(t=>t.imgUrl).catch(()=>{t>=1&&setTimeout(()=>{this.getSinglePoster(--t,e)},1e3)})},updateAuth(){this.$emit("handle-update-auth")}}}),n=s("9ZMt");e.default=n.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabContainer.js");$gwx59_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_45 || [];
function gz$gwx59_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cube-tab-poster'])
Z([3,'_tic'])
Z([[2,'!'],[[7],[3,'hasAuth']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'@wsc-tee-salesman/salesman-share-popup~YPDZkFWW']])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z(z[1])
Z([3,'_p'])
Z([[8],'next',[[8],'en',[1,'handleAuthorize']]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z([3,'separate'])
Z(z[1])
Z([3,'poster-authorize__btn'])
Z([1,true])
Z(z[13])
Z([3,'small'])
Z([3,'poster-box'])
Z([[6],[[7],[3,'posterImgArr']],[3,'length']])
Z(z[1])
Z(z[6])
Z([[7],[3,'posterSwipeClass']])
Z([[7],[3,'swiperOffset']])
Z([[8],'change',[[8],'en',[1,'onSwipeChange']]])
Z([3,'#999999'])
Z([1,false])
Z([[7],[3,'pid']])
Z([[2,'>'],[[6],[[7],[3,'posterImgArr']],[3,'length']],[1,1]])
Z([3,'288'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'posterImgArr']])
Z([3,'image'])
Z(z[1])
Z(z[25])
Z([[2,'+'],[[2,'+'],[1,'poster-banner__img-container '],[[7],[3,'imgMode']]],[[2,'?:'],[[2,'==='],[[7],[3,'posterIndex']],[[7],[3,'index']]],[1,' active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'loading']])
Z(z[1])
Z([3,'#fff'])
Z([[7],[3,'loadingStyle']])
Z([3,'24px'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'error']])
Z([[2,'?:'],[[7],[3,'isWxShareImg']],[1,'poster-banner__bottom'],[1,'poster-banner__bottom single-btn']])
Z([[7],[3,'isWxShareImg']])
Z(z[43])
Z(z[1])
Z(z[6])
Z(z[13])
Z([3,'poster-banner__btn'])
Z([3,'var(--main-bg, --color-main-bg, #f44)'])
Z([[8],'tap',[[8],'en',[1,'savePoster']]])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_45=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_45_1()
var bEK=_n('view')
_rz(z,bEK,'class',0,e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,2,e,s,gg)){oFK.wxVkey=1
var xGK=_v()
_(oFK,xGK)
if(_oz(z,3,e,s,gg)){xGK.wxVkey=1
var oHK=_mz(z,'a',['authTypeList',4,'bind:_init',1,'bind:next',2,'data-t',3,'kdtId',4,'rmId',5,'type',6],[],e,s,gg)
var fIK=_mz(z,'c',['bind:_init',11,'customClass',1,'plain',2,'round',3,'size',4],[],e,s,gg)
_(oHK,fIK)
_(xGK,oHK)
}
xGK.wxXCkey=1
xGK.wxXCkey=3
}
else{oFK.wxVkey=2
var cJK=_n('view')
_rz(z,cJK,'class',16,e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,17,e,s,gg)){hKK.wxVkey=1
var oLK=_mz(z,'d',['bind:_init',18,'bind:change',1,'class',2,'customOffset',3,'data-t',4,'indicatorColor',5,'loop',6,'pid',7,'showIndicators',8,'width',9],[],e,s,gg)
var cMK=_v()
_(oLK,cMK)
var oNK=function(aPK,lOK,tQK,gg){
var bSK=_mz(z,'e',['bind:_init',32,'pid',1],[],aPK,lOK,gg)
var oTK=_n('view')
_rz(z,oTK,'class',34,aPK,lOK,gg)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,35,aPK,lOK,gg)){xUK.wxVkey=1
var oVK=_mz(z,'b',['bind:_init',36,'color',1,'customStyle',2,'size',3,'vertical',4],[],aPK,lOK,gg)
_(xUK,oVK)
}
else if(_oz(z,41,aPK,lOK,gg)){xUK.wxVkey=2
}
xUK.wxXCkey=1
xUK.wxXCkey=3
_(bSK,oTK)
_(tQK,bSK)
return tQK
}
cMK.wxXCkey=4
_2z(z,30,oNK,e,s,gg,cMK,'item','index','image')
_(hKK,oLK)
}
var fWK=_n('view')
_rz(z,fWK,'class',42,e,s,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,43,e,s,gg)){cXK.wxVkey=1
}
var hYK=_v()
_(fWK,hYK)
if(_oz(z,44,e,s,gg)){hYK.wxVkey=1
}
else{hYK.wxVkey=2
var oZK=_mz(z,'c',['bind:_init',45,'bind:tap',1,'block',2,'class',3,'color',4,'data-t',5,'round',6],[],e,s,gg)
_(hYK,oZK)
}
cXK.wxXCkey=1
hYK.wxXCkey=1
hYK.wxXCkey=3
_(cJK,fWK)
hKK.wxXCkey=1
hKK.wxXCkey=3
_(oFK,cJK)
}
oFK.wxXCkey=1
oFK.wxXCkey=3
oFK.wxXCkey=3
_(r,bEK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.wxml'] = [$gwx59_XC_45, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.wxml'] = $gwx59_XC_45( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QIEd",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QIEd:function(e,t,s){s.r(t);var r=s("+I+c"),a=s("AGZf"),i=s("5kn2"),n=s("Dj8g"),o=s("9ZMt"),h=s("w2Y9"),d=s.n(h),p=s("MLLI"),g=["page"],c={name:"CubeTabPoster",props:{posterIndex:Number,posterImgArr:Array,hasAuth:Boolean,kdtId:[Number,String],imgCount:Number,isWxShareImg:Boolean,instanceId:String},data:()=>({swiperOffset:-288,imgMode:"heightFix",pid:"salesman-cube-poster-"+10*Math.random(),loadingStyle:"position: absolute;top: 0;left: 0;right: 0;bottom: 0;height: auto;background: rgba(0, 0, 0, 0.3);"}),computed:{instance(){return this.ctx.instance[this.instanceId]},posterSwipeClass(){return"poster-banner-swipe"+(this.posterIndex!==this.posterImgArr.length-1||1===this.posterImgArr.length?" offset":"")}},mounted(){var e=Object(p.b)(),t=e.windowWidth,{windowHeight:s}=e,r=s/t;this.imgMode=r>2.16||r<1.5?"widthFix":"heightFix",this.swiperOffset=t-288},methods:{onSwipeChange(e){this.$emit("on-swiper-change",e)},reGenPoster(e){var t,s;this.$emit("re-gen-poster",null==(t=e.target)||null==(s=t.dataset)?void 0:s.index)},savePoster(){var e;this.instance.handleLog(i.b.poster,{posterType:"savePoster"}),a.a.loading("保存中");var t=null==(e=this.posterImgArr[this.posterIndex])?void 0:e.image;Object(n.e)(t).then(()=>{a.a.clear(),a.a.success({message:"保存成功",type:"success",onClose:()=>this.$emit("try-open-assistant")})}).catch(a.a)},shareWechatFriends(){var e,t=null==(e=this.posterImgArr[this.posterIndex])?void 0:e.image,s=()=>{o.default.$native.previewImage({current:t,urls:[t]})};this.instance.handleLog(i.b.poster,{posterType:"wechatShareImg"}),this.isWxShareImg?this.$emit("get-poster-params",e=>{var a={};try{a=JSON.parse(decodeURIComponent(e.scene));var{page:i}=a,o=Object(r.a)(a,g),h=d.a.add(i,o);Object(n.f)({instance:this.instance,imgUrl:t,entrancePath:h,fallback:s})}catch(e){this.instance.monitor({msg:"赚字微信图片分享-JSON.parse失败",err:e}),s()}}):s()},handleAuthorize(){this.$emit("update-auth"),this.$emit("get-poster")}},ud:!0};t.default=o.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPoster.js");$gwx59_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_46 || [];
function gz$gwx59_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cube-tab__promote'])
Z([[2,'>'],[[6],[[7],[3,'imgList']],[3,'length']],[1,3]])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'showPublish']],[[7],[3,'hasPersonalSpaceAbility']]],[1,'cube-bar'],[1,'cube-bar cube-bar-right']])
Z([[2,'&&'],[[7],[3,'showPublish']],[[7],[3,'hasPersonalSpaceAbility']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'publishIconColor']])
Z([[8],'tap',[[8],'en',[1,'changePublishState']]])
Z([3,'checked'])
Z([3,'14'])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'var(--general)'])
Z([[8],'tap',[[8],'en',[1,'publish']]])
Z([1,true])
Z([3,'small'])
Z(z[4])
Z([3,'button-icon'])
Z([3,'//b.yzcdn.cn/salesman/cube/saveicon.png'])
Z([3,'14px'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_46=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_46_1()
var o2K=_n('view')
_rz(z,o2K,'class',0,e,s,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,1,e,s,gg)){l3K.wxVkey=1
}
var a4K=_n('view')
_rz(z,a4K,'class',2,e,s,gg)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,3,e,s,gg)){t5K.wxVkey=1
var b7K=_mz(z,'a',['bind:_init',4,'bind:tap',1,'color',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(t5K,b7K)
}
var e6K=_v()
_(a4K,e6K)
if(_oz(z,10,e,s,gg)){e6K.wxVkey=1
}
var o8K=_mz(z,'b',['bind:_init',11,'bind:tap',1,'color',2,'data-t',3,'round',4,'size',5],[],e,s,gg)
var x9K=_mz(z,'a',['bind:_init',17,'class',1,'name',2,'size',3],[],e,s,gg)
_(o8K,x9K)
_(a4K,o8K)
t5K.wxXCkey=1
t5K.wxXCkey=3
e6K.wxXCkey=1
_(o2K,a4K)
l3K.wxXCkey=1
_(r,o2K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.wxml'] = [$gwx59_XC_46, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.wxml'] = $gwx59_XC_46( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("hH/b",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{cqgp:function(t,i,s){var e=function(){return(e=Object.assign||function(t){for(var i,s=1,e=arguments.length;s<e;s++)for(var o in i=arguments[s])Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o]);return t}).apply(this,arguments)};i.a=function(t){var i=t.profitRange,s=void 0===i?[]:i,o=t.commissionSendType,n=void 0===o?0:o,a=t.customPointsName,r=void 0===a?"积分":a,m=t.commissionConfigDTO,h=s[0],l=s[1],c=function(t){var i=t.sendType,s=t.pointsName,e=t.config,o=t.maxCommission,n=t.minCommission,a=!!i;if(a&&e){var r=e.everyMoneyFen,m=void 0===r?0:r,h=e.points,l=void 0===h?0:h;o=parseInt(String(Math.floor(o/m)*l),10),n=parseInt(String(Math.floor(n/m)*l),10)}else o/=100,n/=100;return{maxCommissionStr:a?""+o+s:"¥"+o,minCommissionStr:a?""+n+s:"¥"+n,maxCommissionAmount:o,minCommissionAmount:n}}({sendType:n,pointsName:r,config:m,maxCommission:l=l||h,minCommission:h}),u=c.maxCommissionStr,p=c.minCommissionStr,d=c.maxCommissionAmount,g=d!==c.minCommissionAmount,b={commissionText:"分享后最高赚"+u,commissionRangeText:"分享后预计可赚 "+p+" - "+u,commissionRange:s,maxCommission:d,unit:r,maxCommissionStr:d>0?u:"",isMultiCommission:g};return e(e({},b),{compatibleCommissionText:g?b.commissionRangeText:b.commissionText,compatibleCommission:g?p+" - "+u:u})}},"hH/b":function(t,i,s){s.r(i);var e=s("Fcif"),o=s("MLLI"),n=s("Q56H"),a=s("882d"),r=s("5kn2"),m=s("bPmV"),h=s("KEq0"),l=s.n(h),c=s("Dj8g"),u=s("AGZf"),{windowWidth:p}=Object(o.b)(),d={name:"CubeTabPromote",props:{goodsInfo:{type:Object,default:()=>({})},shopRights:{type:Object,default:()=>({})},shareData:{type:Object,default:()=>({})},smartTextData:{type:Object,default:()=>({})},shortPromoteUrl:String,shortLinkPromoteUrl:String,kdtId:[Number,String],instanceId:String},data:()=>({ifPublish:!0,rangeStyle:"",hasPersonalSpaceAbility:!1}),computed:{instance(){return this.ctx.instance[this.instanceId]},promoteText(){var{cloudSalesPriceDesc:t}=this.smartTextData;if(t){var i=Object(m.f)(this.goodsInfo,this.smartTextData);return i.endsWith("\n")?""+i+t:i+"\n"+t}return Object(m.e)(this.goodsInfo,this.smartTextData)},publishIconColor(){return this.ifPublish?"var(--general)":"#ccc"},originImgList(){var t,i;return(null==(t=this.goodsInfo)||null==(i=t.pictures)?void 0:i.map(t=>t.url||t))||[]},imgList(){return this.originImgList.map(t=>l()(t,"large"))},showPublish(){return!!this.shopRights.allowMoments}},watch:{shopRights:{handler(t){t&&t.allowMoments?this.ifPublish=!0:this.ifPublish=!1},immediate:!0},kdtId:{handler(t){t&&this.instance.getShopAbility(t,"salesman_advance_personal_space_ability").then(t=>{this.hasPersonalSpaceAbility=t})},immediate:!0}},methods:{changePublishState(){this.ifPublish=!this.ifPublish},publish(){var t,i={};null!=(t=this.smartTextData)&&t.promoteText&&(i.content="aiwriting"),this.instance.handleLog(r.b.savepictures,i);var s={copy:0,image:1};u.a.loading("保存中"),Promise.all([this.publishMaterial().catch(()=>{}),Object(n.b)(this.promoteText+(this.shortLinkPromoteUrl||this.shortPromoteUrl)).then(()=>({copy:1})).catch(()=>{}),Object(c.a)(this.originImgList||[]).then(()=>({image:1})).catch(()=>({image:0}))]).then(t=>{var i=Object(e.a)({},s,t[0],t[1],t[2]);this.$emit("show-promote-tip",{statusList:Object(m.h)(i),imgList:this.imgList}),setTimeout(u.a.clear.bind(u.a),50)})},publishMaterial(){return this.ifPublish&&this.hasPersonalSpaceAbility?this.instance.publishMaterial({imageList:this.imgList.slice(0,9),recommendInfo:escape(this.promoteText),goods:Object(m.b)(this.goodsInfo)}):Promise.resolve({})},handlePreview(t){return Object(a.d)({urls:this.imgList,current:t})},onScrollComputedWidth(t){var i=t.detail.scrollLeft/(108*this.imgList.length-p+32);this.rangeStyle="left: "+28*i+"px;"}},ud:!0},g=s("9ZMt");i.default=g.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/CubeTabPromote.js");$gwx59_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_47 || [];
function gz$gwx59_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'handleIconClick']]])
Z([[7],[3,'customIcon']])
Z([3,'icon'])
Z([[7],[3,'earnIconShow']])
Z([3,'_tic'])
Z([[7],[3,'cubeIconData']])
Z([[7],[3,'iconStyle']])
Z([[6],[[7],[3,'shareData']],[3,'iconUrl']])
Z(z[5])
Z([[2,'&&'],[[7],[3,'sharePopupIsCloudSlot']],[[7],[3,'mainFrameVisible']]])
Z([[2,'==='],[[7],[3,'rmId']],[1,'@wsc-tee-salesman/salesman-share-popup~YPDZkFWW']])
Z(z[5])
Z([[7],[3,'rmId']])
Z(z[5])
Z(z[11])
Z(z[5])
Z([[7],[3,'popCustomStyle']])
Z(z[13])
Z([[7],[3,'mainFrameVisible']])
Z([[7],[3,'showGoodsDetail']])
Z([[7],[3,'sharePopupHeaderIsCloudSlot']])
Z([3,'cubeHeader'])
Z(z[11])
Z(z[5])
Z(z[13])
Z(z[5])
Z(z[11])
Z(z[5])
Z(z[0])
Z([[7],[3,'cloudShareMoneyInfo']])
Z([[8],'closeMainFrame',[[8],'en',[1,'closeMainFrame']]])
Z(z[13])
Z([[7],[3,'shareData']])
Z([[7],[3,'shareMoney']])
Z([[7],[3,'shareMoneyInfo']])
Z(z[22])
Z([[7],[3,'sharePopupTabsIsCloudSlot']])
Z([3,'cubeTab'])
Z(z[11])
Z(z[5])
Z(z[13])
Z(z[5])
Z(z[11])
Z(z[5])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z([[9],[[9],[[9],[[9],[[8],'closeMainFrame',[[8],'en',[1,'closeMainFrame']]],[[8],'openAssistant',[[8],'en',[1,'openAssistant']]]],[[8],'promoteTip',[[8],'en',[1,'showPromoteTip']]]],[[8],'tabChange',[[8],'en',[1,'handleTabChange']]]],[[8],'handleUpdateAuth',[[8],'en',[1,'handleUpdateAuth']]]])
Z([[7],[3,'goodsInfo']])
Z([[7],[3,'goodsPosterInfo']])
Z([[7],[3,'hasAuth']])
Z([[7],[3,'instanceId']])
Z([[7],[3,'isShareStyle']])
Z([[7],[3,'isWxShareImg']])
Z([[7],[3,'kdtId']])
Z(z[13])
Z([[7],[3,'salesmanPopupTabs']])
Z(z[33])
Z([[7],[3,'shopRights']])
Z([[7],[3,'shortLinkPromoteUrl']])
Z([[7],[3,'shortPromoteUrl']])
Z(z[19])
Z(z[38])
Z([[7],[3,'smartTextData']])
Z([[7],[3,'sharePopupFooterIsCloudSlot']])
Z([3,'cubeFooter'])
Z(z[11])
Z(z[5])
Z(z[13])
Z(z[5])
Z(z[11])
Z([[7],[3,'activeTab']])
Z(z[5])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z([[7],[3,'shortLinkCopyText']])
Z([[7],[3,'copyLinkText']])
Z([[7],[3,'customOptionListConfig']])
Z([[9],[[9],[[9],[[8],'customHandle',[[8],'en',[1,'handleCustomEvent']]],[[8],'closeMainFrame',[[8],'en',[1,'closeMainFrame']]]],[[8],'showPosterPop',[[8],'en',[1,'showPosterPop']]]],[[8],'shareMask',[[8],'en',[1,'showShareMask']]]])
Z([[7],[3,'dataParams']])
Z(z[51])
Z([[7],[3,'hasGuideMaterial']])
Z(z[54])
Z(z[56])
Z(z[13])
Z([[7],[3,'sceneParams']])
Z([[7],[3,'scenes']])
Z(z[33])
Z([[7],[3,'shareInfo']])
Z(z[20])
Z(z[68])
Z(z[5])
Z([3,'tax_sign_pop'])
Z(z[5])
Z(z[82])
Z([3,'new_begin_pop'])
Z(z[20])
Z(z[5])
Z([3,'assistant_pop'])
Z(z[5])
Z(z[0])
Z([3,'poster_pop'])
Z([[8],'openAssistant',[[8],'en',[1,'openAssistant']]])
Z(z[5])
Z(z[0])
Z(z[0])
Z([3,'promote_tip'])
Z([[9],[[8],'closeMainFrame',[[8],'en',[1,'closeMainFrame']]],[[8],'openAssistant',[[8],'en',[1,'openAssistant']]]])
Z(z[5])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_47=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_47_1()
var fAL=_n('view')
var hCL=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,2,e,s,gg)){oDL.wxVkey=1
var cEL=_n('slot')
_rz(z,cEL,'name',3,e,s,gg)
_(oDL,cEL)
}
else if(_oz(z,4,e,s,gg)){oDL.wxVkey=2
var oFL=_mz(z,'i',['bind:_init',5,'cubeIconData',1,'customStyle',2,'iconUrl',3],[],e,s,gg)
_(oDL,oFL)
}
oDL.wxXCkey=1
oDL.wxXCkey=3
_(fAL,hCL)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,10,e,s,gg)){cBL.wxVkey=1
var lGL=_v()
_(cBL,lGL)
if(_oz(z,11,e,s,gg)){lGL.wxVkey=1
var aHL=_mz(z,'e',['bind:_init',12,'rmId',1],[],e,s,gg)
_(lGL,aHL)
}
lGL.wxXCkey=1
lGL.wxXCkey=3
}
else{cBL.wxVkey=2
var tIL=_v()
_(cBL,tIL)
if(_oz(z,15,e,s,gg)){tIL.wxVkey=1
var eJL=_mz(z,'d',['bind:_init',16,'customStyle',1,'rmId',2,'show',3,'showGoodsDetail',4],[],e,s,gg)
var bKL=_v()
_(eJL,bKL)
if(_oz(z,21,e,s,gg)){bKL.wxVkey=1
var oNL=_n('view')
_rz(z,oNL,'slot',22,e,s,gg)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,23,e,s,gg)){fOL.wxVkey=1
var cPL=_mz(z,'f',['bind:_init',24,'rmId',1],[],e,s,gg)
_(fOL,cPL)
}
fOL.wxXCkey=1
fOL.wxXCkey=3
_(bKL,oNL)
}
else{bKL.wxVkey=2
var hQL=_v()
_(bKL,hQL)
if(_oz(z,27,e,s,gg)){hQL.wxVkey=1
var oRL=_mz(z,'a',['bind:_init',28,'bind:close-main-frame',1,'cloudShareMoneyInfo',2,'data-t',3,'rmId',4,'shareData',5,'shareMoney',6,'shareMoneyInfo',7,'slot',8],[],e,s,gg)
_(hQL,oRL)
}
hQL.wxXCkey=1
hQL.wxXCkey=3
}
var oLL=_v()
_(eJL,oLL)
if(_oz(z,37,e,s,gg)){oLL.wxVkey=1
var cSL=_n('view')
_rz(z,cSL,'slot',38,e,s,gg)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,39,e,s,gg)){oTL.wxVkey=1
var lUL=_mz(z,'g',['bind:_init',40,'rmId',1],[],e,s,gg)
_(oTL,lUL)
}
oTL.wxXCkey=1
oTL.wxXCkey=3
_(oLL,cSL)
}
else{oLL.wxVkey=2
var aVL=_v()
_(oLL,aVL)
if(_oz(z,43,e,s,gg)){aVL.wxVkey=1
var tWL=_mz(z,'b',['bind:_init',44,'bind:close-main-frame',1,'bind:handle-update-auth',2,'bind:open-assistant',3,'bind:promote-tip',4,'bind:tab-change',5,'data-t',6,'goodsInfo',7,'goodsPosterInfo',8,'hasAuth',9,'instanceId',10,'isShareStyle',11,'isWxShareImg',12,'kdtId',13,'rmId',14,'salesmanPopupTabs',15,'shareData',16,'shopRights',17,'shortLinkPromoteUrl',18,'shortPromoteUrl',19,'show',20,'slot',21,'smartTextData',22],[],e,s,gg)
_(aVL,tWL)
}
aVL.wxXCkey=1
aVL.wxXCkey=3
}
var xML=_v()
_(eJL,xML)
if(_oz(z,67,e,s,gg)){xML.wxVkey=1
var eXL=_n('view')
_rz(z,eXL,'slot',68,e,s,gg)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,69,e,s,gg)){bYL.wxVkey=1
var oZL=_mz(z,'h',['bind:_init',70,'rmId',1],[],e,s,gg)
_(bYL,oZL)
}
bYL.wxXCkey=1
bYL.wxXCkey=3
_(xML,eXL)
}
else{xML.wxVkey=2
var x1L=_v()
_(xML,x1L)
if(_oz(z,73,e,s,gg)){x1L.wxVkey=1
var o2L=_mz(z,'c',['activeTab',74,'bind:_init',1,'bind:close-main-frame',2,'bind:customHandle',3,'bind:share-mask',4,'bind:show-poster-pop',5,'copyShortLink',6,'copyText',7,'customOptionListConfig',8,'data-t',9,'featureDataParams',10,'goodsInfo',11,'hasGuideMaterial',12,'instanceId',13,'isWxShareImg',14,'rmId',15,'sceneParams',16,'scenes',17,'shareData',18,'shareInfo',19,'showGoodsDetail',20,'slot',21],[],e,s,gg)
_(x1L,o2L)
}
x1L.wxXCkey=1
x1L.wxXCkey=3
}
bKL.wxXCkey=1
bKL.wxXCkey=3
bKL.wxXCkey=3
oLL.wxXCkey=1
oLL.wxXCkey=3
oLL.wxXCkey=3
xML.wxXCkey=1
xML.wxXCkey=3
xML.wxXCkey=3
_(tIL,eJL)
}
tIL.wxXCkey=1
tIL.wxXCkey=3
}
var f3L=_mz(z,'j',['bind:_init',96,'data-ref',1],[],e,s,gg)
_(fAL,f3L)
var c4L=_mz(z,'k',['bind:_init',98,'customOptionListConfig',1,'data-ref',2,'showGoodsDetail',3],[],e,s,gg)
_(fAL,c4L)
var h5L=_mz(z,'m',['bind:_init',102,'data-ref',1],[],e,s,gg)
_(fAL,h5L)
var o6L=_mz(z,'l',['bind:_init',104,'bind:open-assistant',1,'data-ref',2,'data-t',3],[],e,s,gg)
_(fAL,o6L)
var c7L=_mz(z,'n',['bind:_init',108,'bind:close-main-frame',1,'bind:open-assistant',2,'data-ref',3,'data-t',4],[],e,s,gg)
_(fAL,c7L)
var o8L=_mz(z,'van-toast',['bind:_init',113,'data-ref',1],[],e,s,gg)
_(fAL,o8L)
cBL.wxXCkey=1
cBL.wxXCkey=3
cBL.wxXCkey=3
_(r,fAL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.wxml'] = [$gwx59_XC_47, './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.wxml'] = $gwx59_XC_47( './packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.js";define("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Pl47",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+AjT":function(e,t,s){Object.defineProperty(t,"__esModule",{value:!0}),s("bb6g").__exportStar(s("DypG"),t)},DypG:function(e,t,s){Object.defineProperty(t,"__esModule",{value:!0}),t.mergeMulPluginList=void 0;var a=s("bb6g");t.mergeMulPluginList=function(e,t,s){var i=s.key,n=new Map,o=[],r=[],h=e.reduce(function(e,t){return e[t[i]]=!0,e},{});t.forEach(function(e){var t=a.__assign({},h);e.forEach(function(e,s){var r=e[i];n.has(e)||(h[r]?t[r]=!1:(n.set(e,!0),o.push(a.__assign(a.__assign({},e),{index:s}))))}),r.push.apply(r,Object.keys(t).filter(function(e){return t[e]}))});var c=r.reduce(function(e,t){return e[t]=!0,e},{}),l=e.filter(function(e){var t=e[i];return!c[t]}),u={};return o.forEach(function(e){var t=e.index,s=a.__rest(e,["index"]);u[s[i]]||(u[s[i]]=!0,l.splice(t,0,s))}),{newList:l,delKeyList:r,addKeyList:o.map(function(e){return e[i]})}}},IORD:function(e,t,s){var a=s("9ZMt"),i=s("HbRL"),n=s("MLLI"),o=s("0hwI");t.a=()=>new Promise((e,t)=>{try{!function(){var{SDKVersion:e}=Object(n.b)();return Object(i.a)(e,"3.2.5")>=0&&!!a.default.$native.showShareImageMenu}()?e(!1):o.a.get({url:"/wscshop/showcase/share/useWxImageShare.json",data:s}).then(t=>{e(t)}).catch(()=>{e(!1)})}catch(e){t(e)}var s})},Pl47:function(e,t,s){s.r(t);var a=s("eijD"),i=s("+I+c"),n=s("Fcif"),o=s("9ZMt"),r=s("YeA1"),h=s("US/N"),c=s("Y28S"),l=s("5kn2"),u=s("bPmV"),d=s("w2Y9"),m=s.n(d),p=s("AGZf"),g=s("+AjT"),f=s("Nl8I"),S=s("Dj8g"),b=s("asvp"),v=s("IORD"),P=["invokePage"],I=["invokePage"],y=o.default.getEnv(),x=Object(S.d)(),k=[{name:"推广图文",type:"promote"},{name:"生成海报",type:"poster"}],O={props:{customIcon:Boolean,iconStyle:{type:String,default:""},cubeIconData:{type:Object,default:()=>({goaway:void 0,bottom:200})},sourceType:Number,guideBindSourceType:{type:Number,default:14},scenes:String,getShareOpportunity:String,needBindRelation:{type:Boolean,default:!0},showGoodsDetail:{type:Boolean,default:!0},popCustomStyle:{type:String,default:""},isShareStyle:{type:Boolean,default:!1},isGuideNeedPkgShareUrl:{type:Boolean,default:!1},needSetShare:{type:Boolean,default:!1},shareInfo:{type:Object,default:()=>({})},goodsInfo:{type:Object,default:()=>({})},customOptionListConfig:{type:Object,default:()=>({})},kdtId:[Number,String],offlineId:[Number,String]},data(){var e,t,s,a,i,n=!(null==(e=this.ctx.data.cloudDesignConfig)||!e.replacedSlots.includes("salesman-share-popup")),o=!(null==(t=this.ctx.data.cloudDesignConfig)||!t.replacedSlots.includes("salesman-share-popup-footer")),r=!(null==(s=this.ctx.data.cloudDesignConfig)||!s.replacedSlots.includes("salesman-share-popup-tabs")),h=!(null==(a=this.ctx.data.cloudDesignConfig)||!a.replacedSlots.includes("salesman-share-popup-header")),c=!(null==(i=this.ctx.data.cloudDesignConfig)||!i.replacedSlots.includes("salesman-share-popup-custom-tab-content")),u=String(Math.random());return this.ctx.instance[u]=new l.c({}),{shareData:{},shopRights:{},mainFrameVisible:!1,copyText:"",smartTextData:{},shortPromoteUrl:"",shortLinkPromoteUrl:"",shortLinkCopyText:"",shareMoney:0,hasGuideMaterial:!1,shareMoneyInfo:{shareMoneyRange:[],maxCommissionStr:"",commissionRangeStr:""},salesmanPopupTabs:k,cloudShareMoneyInfo:{},sharePopupIsCloudSlot:n,sharePopupFooterIsCloudSlot:o,sharePopupTabsIsCloudSlot:r,sharePopupHeaderIsCloudSlot:h,sharePopupCustomTabContentIsCloudSlot:c,instanceId:u,curPageRoute:"",activeTab:"",isWxShareImg:!1,hasWxshareRes:!1,goodsPosterInfo:void 0,hasAuth:!1,dataParams:{},sceneParams:{}}},computed:{instance(){return this.ctx.instance[this.instanceId]},copyLinkText(){var{title:e=""}=this.shareInfo||{};return e+" "+this.copyText},earnIconShow(){var e=o.default.getEnv();return("web"===e||"qq"===e||"weapp"===e)&&!this.cubeIconData.goaway&&l.c.getCubeShow(this.shareData)}},watch:{shareInfo(e){if("goods"===this.scenes){var t=e.path||e.url;t=m.a.remove(t,"sid"),t=m.a.remove(t,"isWeapp"),t=m.a.remove(t,"hide_buy_btn"),this.instance.batchUpdate({shareInfo:Object(n.a)({},e,{url:t}),query:Object(n.a)({},this.instance.query,{alias:this.goodsInfo.alias})})}if(!this.isShareStyle&&"goods"===this.scenes&&e.path){var s=/^\//,{path:a}=e,i=s.test(a)?a.replace(s,""):a;this.instance.update("path",i)}},kdtId(e){this.instance.update("kdtId",e),this.instance.rootKdtId||this.instance.update("rootKdtId",e)},goodsInfo(e,t){var s=null==t?void 0:t.alias;s&&(null==e?void 0:e.alias)!==s&&this.onGoodsInfoChange(),this.setCloudSalesmanPromoteGoodsInfo(e),this.instance.update("goodsInfo",e)}},created(){this.initSalesmanSharePopup(),this.instance.batchUpdate({nativeAjax:h.default,nativeAjaxUseCdn:h.requestUseCdn,nativeNavigate:o.default.navigate,nativeLogger:b.a,runEnv:x,buildEnv:y})},mounted(){this.initShopRights();var{fromSeller:e,sl:t,sls:s}=this.$getPageQuery()||{};this.curPageRoute=this.$getPageRoute(),this.instance.batchUpdate({guideBindSourceType:this.guideBindSourceType,fromSeller:e||t||s,scenes:this.scenes,path:this.$getPageRoute()}),void 0!==this.sourceType&&this.instance.update("st",this.sourceType),this.needBindRelation&&this.instance.bindRelation()},destroyed(){delete this.ctx.instance[this.instanceId],this.ctx.process.invoke("toggleSalesmanSharePopup",{isShow:!1})},methods:{handleUpdateAuth(){this.hasAuth=!0},initShopRights(){1154!==wx.getLaunchOptionsSync().scene&&this.instance.getShopRights().then(e=>this.shopRights=e)},initSalesmanSharePopup(){var e,t=this;Object(r.e)(this,{setFeatureAlias:e=>{var{dataParams:t,sceneParams:s,invokePage:a}=e;Object(f.g)(this,a)&&(this.dataParams=t,this.sceneParams=s)},setUserInfo:e=>{var t,{invokePage:s}=e,a=Object(i.a)(e,P);Object(f.g)(this,s)&&(this.hasAuth=null==a||null==(t=a.state)?void 0:t.nicknameAndAvatar)},updateCloudData:e=>{var{invokePage:t}=e;Object(f.g)(this,t)&&this.setCloudSalesmanPromoteGoodsInfo(this.goodsInfo)},initSalesmanSharePageInfo:e=>{var{query:t,route:s,invokePage:a}=e;Object(f.g)(this,a)&&this.instance.batchUpdate({path:s,query:t})},initSalesmanShareData:e=>{var{invokePage:t}=e;return Object(f.g)(this,t)?this.instance.getShareData().then(e=>(this.shareData=e,this.tryEmitShareData(),this.instance.setShareOption(e,this.needSetShare),this.setCloudSalesmanIdentityInfo(e),e)):this.shareData},setSalesmanSharePopupShareInfo:(e=Object(a.a)(function*(e){var{invokePage:s}=e,a=Object(i.a)(e,I);if(t.shareData.seller&&Object(f.g)(t,s)){var o={title:"[分享]"+a.title};if(a.path&&t.kdtId){var r=yield t.beforeSalesmanShareInfoSet(Object(n.a)({},o,{url:a.path}));o.path=Object(c.a)({url:r.url||a.path,kdtId:t.kdtId,sl:t.shareData.seller}),r.title&&(o.title=r.title)}t.instance.setShareOption(Object(n.a)({},a,{url:o.path}),t.needSetShare),a=Object(n.a)({},a,o)}return a}),function(t){return e.apply(this,arguments)}),setNativeYunExtension:e=>{var{fn:t,invokePage:s}=e;Object(f.g)(this,s)&&this.instance.update("nativeYunExtension",t)},toggleSalesmanSharePopup:e=>{var{isShow:t}=e;t?this.handleSalesmanPopupShow("cloud-hook"):this.closeMainFrame()}})},setCloudSalesmanIdentityInfo(e){var{salesmanName:t,share:s,seller:a,sl:i,dsKdtId:n,salesmanType:o}=e;s&&(this.ctx.data.salesmanIdentityInfo={name:t,sl:a||i,salesmanKdtId:n,salesmanType:Object(f.e)(o)})},setCloudSalesmanPromoteGoodsInfo(e){var t=Object(f.d)(e);this.ctx.data.salesmanPromoteGoodsInfo=t},handleTabChange(e){this.activeTab=e},closeMainFrame(){this.ctx.event.emit("salesman:share:popup:close"),this.mainFrameVisible&&(this.mainFrameVisible=!1,this.ctx.process.invoke("toggleSalesmanSharePopup",{isShow:!1}))},showPosterPop(e){this.$refs.poster_pop.showPosterImg(e)},showShareMask(){},openAssistant(){this.$refs.assistant_pop.handleCheck(this.instance)},showPromoteTip(e){this.$refs.promote_tip.handleCheck(e)},tryEmitShareData(){this.kdtId&&this.shareData.seller&&(this.ctx.event.emit("salesman:share:popup:query",Object(c.c)({sl:this.shareData.seller,kdtId:this.kdtId})),this.hasWxshareRes||Object(v.a)({kdtId:this.kdtId}).then(e=>{this.hasWxshareRes=!0,this.isWxShareImg=e}),this.goodsInfo.id&&!this.goodsPosterInfo&&this.updateGoodsPosterInfo())},onGoodsInfoChange(){this.updateGoodsPosterInfo()},updateGoodsPosterInfo(){this.kdtId&&this.shareData.seller&&this.instance.getGoodsPosterInfo.call(this.instance).then(e=>{this.goodsPosterInfo=e})},handleSalesmanPopupShow(e){p.a.loading({duration:5e3});var t=[this.instance.checkIconIsRecruitEntry.bind(this.instance),this.instance.subscribeMessage.bind(this.instance),this.checkTaxSign.bind(this),this.beforeSalesmanSharePopupDisplay.bind(this)],s=[this.getSmartText.bind(this),this.batchFetchPopupContentInfos.bind(this),this.batchFetchPopupFooterInfos.bind(this),this.beforeSalesmanSharePopupContentRender.bind(this),this.toggleMainFramePanel.bind(this),this.checkNewBegin.bind(this)];"click"===e?Object(S.b)([...t,...s])():"cloud-hook"===e&&Object(S.b)(s)()},handleIconClick(){this.instance.handleLog(l.b.clickShare),this.handleSalesmanPopupShow("click")},checkTaxSign(e){this.$refs.tax_sign_pop.handleCheck(e,this.instance)},checkNewBegin(e){this.$refs.new_begin_pop.handleCheck(e,this.instance)},getSmartText(e){var{goodsInfo:t,shareData:s}=this;if(t.id&&!s.isShoppingGuide){var a=this.instance.getSmartText({goodsId:t.id});return Promise.all([a,this.beforeGoodsSmartInfoGet()]).then(t=>{var[s,a]=t,i=s;a.promoteDesc&&(i.promoteText=a.promoteDesc),i.cloudSalesPriceDesc=a.salesPriceDesc,this.smartTextData=i,e()}).catch(e)}e()},batchFetchPopupContentInfos(e){return Promise.all([this.getCloudShareMoney(),this.getShareMoney(),this.checkHasGuideMaterial(),this.getShortPromoteUrl(),this.getShortLinkUrl()]).then(e).catch(e)},batchFetchPopupFooterInfos(e){return Promise.all([this.getCopyText(),this.getShortLinkText()]).then(e).catch(e)},toggleMainFramePanel(e){p.a.clear(),this.mainFrameVisible=!this.mainFrameVisible,this.mainFrameVisible&&this.ctx.event.emit("salesman:share:popup:show"),e()},checkHasGuideMaterial(){var{shareData:e}=this;if(e.isShoppingGuide)return this.instance.checkHasGuideMaterial().then(e=>{this.hasGuideMaterial=e}).catch(()=>{})},setProfit(e){var{profitRange:t,commissionSendType:s,commissionConfigDTO:a,customPointsName:i}=e,{maxCommissionStr:n,compatibleCommission:o}=Object(u.a)({profitRange:t,commissionSendType:s,commissionConfigDTO:a,customPointsName:i});this.shareMoneyInfo={shareMoneyRange:t,maxCommissionStr:n,commissionRangeStr:o}},getShareMoney(){var e,t,s,a,i,{shareData:n}=this,{id:o,goodsSkuData:r={}}=this.goodsInfo,h=(null==r||null==(e=r.goods)?void 0:e.list)||[],c=null==(t=this.goodsInfo.goodsActivityInfo)?void 0:t.type,{minPrice:l=0,maxPrice:d=0}=(null==(s=this.goodsInfo)?void 0:s.goodsPrice)||{};c&&r&&null!=(a=r[c])&&a.list&&(h=null==(i=r[c])?void 0:i.list);var{profit:m,profitRange:p}=this.goodsInfo;if(p)this.setProfit(this.goodsInfo);else if(m)this.shareMoney=m;else if(o)return n.isShoppingGuide?this.instance.getShareMoney(o,h,{minPrice:l}).then(e=>{this.shareMoney=e/100}).catch(()=>{this.shareMoney=Object(u.c)(this.goodsInfo,this.shareData)}):this.instance.getShareMoneyRange(o,h,{minPrice:l,maxPrice:d}).then(e=>{this.setProfit(e)}).catch(()=>{})},getShortPromoteUrl(){if(this.goodsInfo.id){var{smartTextData:e,offlineId:t}=this,s=Object(f.f)(e,t),a=this.isShareStyle?m.a.add(this.shareInfo.path,s):this.instance.getH5GoodsUrl(this.goodsInfo,this.shareData,s,"item_promote"!==this.scenes);return this.beforePromoteLinkGenerate(a).then(e=>this.instance.getShortUrl(e)).then(e=>{this.shortPromoteUrl=e}).catch(()=>{})}},getShortLinkUrl(){if(this.goodsInfo.id){var{smartTextData:e,offlineId:t}=this,s=Object(f.f)(e,t),a=this.instance.path;return this.beforePromoteLinkGenerate(a).then(e=>(this.instance.update("path",e),this.instance.getShortLink(s))).then(e=>{this.shortLinkPromoteUrl=e.miniProgramUrl,this.instance.update("path",a)}).catch(e=>{this.instance.update("path",a)})}},getCopyText(){var{smartTextData:{extra:e}}=this,t={st:2,share_cmpt:"copylink"};null!=e&&e.alg&&(t.alg=e.alg);var s=m.a.add(this.instance.shareInfo.url,t);return this.beforePromoteLinkGenerate(s).then(e=>this.instance.getSlUrl(e)).then(e=>{this.copyText=e}).catch(()=>{})},getShortLinkText(){var e=this.instance.path;return this.beforePromoteLinkGenerate(e).then(e=>(this.instance.update("path",e),this.instance.getShortLink())).then(t=>{this.shortLinkCopyText=t.miniProgramUrl,this.instance.update("path",e)}).catch(t=>{this.instance.update("path",e)})},handleCustomEvent(e){},beforeSalesmanShareInfoSet(e){var t=this;return Object(a.a)(function*(){var s={};if(Object(f.a)(t.curPageRoute))try{s=(yield t.ctx.cloud.invoke("beforeSalesmanShareInfoSet",{bizScene:Object(f.b)(t.scenes),title:e.title,url:e.url}))||{}}catch(e){}return s})()},beforeSalesmanSharePopupDisplay(e){var{goodsInfo:t,scenes:s}=this;if(Object(f.a)(this.curPageRoute))try{this.ctx.cloud.invoke("beforeSalesmanSharePopupDisplay",Object(n.a)({},Object(f.c)(t,s))).then(()=>{e()})}catch(e){p.a.clear()}else e()},beforeGoodsSmartInfoGet(){var e=this;return Object(a.a)(function*(){var{goodsInfo:t,scenes:s}=e;if(Object(f.a)(e.curPageRoute))try{return e.ctx.cloud.invoke("beforeGoodsSmartInfoGet",Object(n.a)({},Object(f.c)(t,s))).then(function(e){return void 0===e&&(e={}),e})}catch(e){return{}}return{}})()},getCloudShareMoney(){var e=this;return Object(a.a)(function*(){var{goodsInfo:t,scenes:s}=e;if(Object(f.a)(e.curPageRoute))try{return e.ctx.cloud.invoke("beforeShareMoneyGet",Object(n.a)({},Object(f.c)(t,s))).then(function(t){void 0===t&&(t={}),e.cloudShareMoneyInfo=t})}catch(e){}return{}})()},beforePromoteLinkGenerate(e){var t=this;return Object(a.a)(function*(){var{goodsInfo:s,scenes:a}=t;if(Object(f.a)(t.curPageRoute))try{return t.ctx.cloud.invoke("beforePromoteLinkGenerate",Object(n.a)({},Object(f.c)(s,a),{url:e})).then(t=>{var s=e;return t&&t.url&&(s=t.url),Promise.resolve(s)})}catch(t){return Promise.resolve(e)}return e})()},beforeSalesmanSharePopupContentRender(e){var t=this,{goodsInfo:s,scenes:a}=this;if(Object(f.a)(this.curPageRoute))try{return this.ctx.cloud.invoke("beforeSalesmanSharePopupContentRender",Object(n.a)({},Object(f.c)(s,a),{tabs:this.salesmanPopupTabs})).then(function(s){void 0===s&&(s=[]);var a=s.map(e=>e&&e.tabs?e.tabs:null).filter(Boolean),{newList:i}=Object(g.mergeMulPluginList)(t.salesmanPopupTabs,a,{key:"type"});t.salesmanPopupTabs=i,e()})}catch(t){e()}else e()}}};t.default=o.default.component(O)},cqgp:function(e,t,s){var a=function(){return(a=Object.assign||function(e){for(var t,s=1,a=arguments.length;s<a;s++)for(var i in t=arguments[s])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};t.a=function(e){var t=e.profitRange,s=void 0===t?[]:t,i=e.commissionSendType,n=void 0===i?0:i,o=e.customPointsName,r=void 0===o?"积分":o,h=e.commissionConfigDTO,c=s[0],l=s[1],u=function(e){var t=e.sendType,s=e.pointsName,a=e.config,i=e.maxCommission,n=e.minCommission,o=!!t;if(o&&a){var r=a.everyMoneyFen,h=void 0===r?0:r,c=a.points,l=void 0===c?0:c;i=parseInt(String(Math.floor(i/h)*l),10),n=parseInt(String(Math.floor(n/h)*l),10)}else i/=100,n/=100;return{maxCommissionStr:o?""+i+s:"¥"+i,minCommissionStr:o?""+n+s:"¥"+n,maxCommissionAmount:i,minCommissionAmount:n}}({sendType:n,pointsName:r,config:h,maxCommission:l=l||c,minCommission:c}),d=u.maxCommissionStr,m=u.minCommissionStr,p=u.maxCommissionAmount,g=p!==u.minCommissionAmount,f={commissionText:"分享后最高赚"+d,commissionRangeText:"分享后预计可赚 "+m+" - "+d,commissionRange:s,maxCommission:p,unit:r,maxCommissionStr:p>0?d:"",isMultiCommission:g};return a(a({},f),{compatibleCommissionText:g?f.commissionRangeText:f.commissionText,compatibleCommission:g?m+" - "+d:d})}}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.js'});require("packages/async-feature-ext/rt/wsc-tee-salesman-salesman-share-popup-local/widgets/rt/SalesmanSharePopup.js");$gwx59_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_48 || [];
function gz$gwx59_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'footerData']],[[2,'!'],[[6],[[7],[3,'footerData']],[3,'hideFooter']]]])
Z([3,'_p'])
Z([3,'footer'])
Z([[8],'longtap',[[8],'en',[1,'onLongTap']]])
Z([a,[3,'background-color:'],[[7],[3,'footerBgColor']]])
Z([[2,'&&'],[[7],[3,'isShowStoreInfo']],[[2,'!'],[[6],[[7],[3,'footerData']],[3,'hideQuickEntry']]]])
Z([[2,'&&'],[[6],[[7],[3,'footerData']],[3,'hidePoweredBy']],[[6],[[7],[3,'footerData']],[3,'hideCopyright']]])
Z(z[1])
Z([3,'footer-copyright'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[6],[[7],[3,'footerData']],[3,'customLogoStyle']])
Z([[2,'!'],[[6],[[7],[3,'footerData']],[3,'hidePoweredBy']]])
Z([[6],[[7],[3,'footerData']],[3,'showCustomerTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_48=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_48_1()
var a0L=_v()
_(r,a0L)
if(_oz(z,0,e,s,gg)){a0L.wxVkey=1
var tAM=_mz(z,'view',['bind:longtap',1,'class',1,'data-t',2,'style',3],[],e,s,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,5,e,s,gg)){eBM.wxVkey=1
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,6,e,s,gg)){bCM.wxVkey=1
}
else{bCM.wxVkey=2
var oDM=_mz(z,'view',['bind:tap',7,'class',1,'data-t',2,'style',3],[],e,s,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,11,e,s,gg)){xEM.wxVkey=1
}
var oFM=_v()
_(oDM,oFM)
if(_oz(z,12,e,s,gg)){oFM.wxVkey=1
}
xEM.wxXCkey=1
oFM.wxXCkey=1
_(bCM,oDM)
}
eBM.wxXCkey=1
bCM.wxXCkey=1
_(a0L,tAM)
}
a0L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.wxml'] = [$gwx59_XC_48, './packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.wxml'] = $gwx59_XC_48( './packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.js";define("packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("lZlg",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lZlg:function(t,o,e){e.r(o);var i=e("9ZMt"),a=e("YeA1"),r=e("qEWN"),s=e("/TR5"),n={props:{isShowNav:{type:Boolean,default:!0}},data:()=>({kdtId:0,buyerId:0,footerData:null,pageBgColor:"",pageStyleConfig:{},isShowStoreInfo:!1,unWatch:null}),computed:{footerBgColor(){return this.pageStyleConfig.footerBgColor||this.pageBgColor||"f7f8fa"}},created(){Object(a.b)(this,["isShowStoreInfo","pageBgColor","buyerId","miniprogram","pageStyleConfig"]),this.unWatch=this.ctx.watch("kdtId",t=>{var o,e,i=this.kdtId;this.kdtId=t;var a=null==(o=this.miniprogram)?void 0:o.isXhsApp,r=null==(e=this.miniprogram)?void 0:e.isTTApp;!t||i===t||a||r||this.getFooterData()})},destroyed(){this.unWatch()},methods:{getFooterData(){Object(r.a)(this.kdtId).then(t=>{this.ctx.inited(),this.footerData=t}).catch(()=>{this.ctx.inited()})},onLongTap(){var t=this.$getPageQuery()||{},o=this.$getPageRoute()||"";Object(s.a)({kdtId:this.kdtId,buyerId:this.buyerId,query:t,route:o,appName:"wsc",appVersion:"2.171.8"})},linkToNav(t){"FOLLOW"===t.type?this.ctx.event.emit("fullguide:show",{viewType:"follow"}):this.ctx.dmc.navigate(t.link)},linkToStoreInfo(){this.ctx.dmc.navigate("ShopInfo",{no_footer:1,no_btn:1,kdt_id:this.kdtId})},onClick(){var t=i.default.getEnv(),o="ant"===t,e="qq"===t,a="";this.footerData.hidePoweredBy||(a="https://www.youzan.com/intro/supportlogo?kdtId="+this.kdtId,o?a="https://www.youzan.com/intro/zhifubao":e&&(a="https://www.youzan.com/intro/qq"),this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"youzan_logo",en:"有赞提供技术支持",params:{from_source:"youzan_technic_yzxcx_0"},si:this.kdtId}),this.ctx.dmc.navigate(a))}},ud:!0};o.default=i.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.js'});require("packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main.js");